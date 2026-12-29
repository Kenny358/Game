/**
 * Flight aerodynamics, NAV deviation fines, Autopilot 7-condition disengage,
 * oncoming hazards (birds/balloons), manual approach, touchdown validation,
 * and on-runway braking rollout (stop in green zone or overrun crash!).
 * Pure JS, zero DOM or Three.js dependencies.
 */

import { clamp } from "./physics.js";

export function createFlightState(route, day, cycleFlight, currentAirport) {
  const runwayLengthM = route.runwayLengthM || 840;
  return {
    day,
    cycleFlight,
    originAirport: currentAirport,
    destAirport: route.name,
    routeId: route.id,
    doorOpen: true,
    roofHatchOpen: false,
    roofHatchOpenSec: 0,
    roofHatchTorn: false,
    throttle: 0.0,
    boost: false,
    braking: false,
    engineHeat: 0,
    speedKmh: 0,
    altitudeM: 0,
    verticalSpeedMps: 0,
    pitchDeg: 0,
    rollDeg: 0,
    headingOffsetKm: 0,
    offCourseSec: 0,
    distanceRemainingKm: route.distanceKm,
    totalDistanceKm: route.distanceKm,
    // Runway rollout & braking state
    runwayLengthM,
    runwayPosM: 0,
    brakeZoneStartM: 110,
    brakeZoneEndM: Math.round(runwayLengthM * 0.84),
    bellyLanding: false,
    touchdownSpeedKmh: 0,
    fuel: 100,
    hull: 100,
    autopilot: false,
    gearDown: true,
    flapsDown: true,
    seatbeltSign: true,
    powerOn: true,
    turbulence: 0,
    turbulenceTimer: 0,
    skyHazard: null, // { kind: 'BIRDS' | 'BALLOON', timer, maxTimer, dodged }
    warning: null,
    warningTimer: 0,
    paCooldown: 0,
    lastPaText: "",
    // Economy ledger
    upfrontFreight: route.upfrontFreight,
    deliveryFreight: route.deliveryFreight,
    serviceEarned: 0,
    fines: 0,
    stolenCash: 0,
    recoveredCash: 0,
    lawsuits: 0,
    lostPassengers: 0,
    servedCount: 0,
    buckledCount: 0,
    repairedCount: 0,
    slapCount: 0,
    elapsedSec: 0,
    report: null,
  };
}

export function checkAutopilotDisengage(world) {
  const f = world.flight;
  if (!f.powerOn) return "全舱断电，自动驾驶已断开！";
  if (world.hazards.some((h) => h.kind === "antenna_broken")) return "机顶天线折断，自动驾驶失效！";
  if (world.hazards.some((h) => h.kind === "engine_fire")) return "引擎起火，自动驾驶强制断开！";
  if (world.hazards.some((h) => h.kind === "wing_ice")) return "机翼严重结冰，自动驾驶断开！";
  if (f.turbulence > 0.86 || (f.altitudeM > 150 && f.speedKmh < 155)) return "强气流或低速失速，自动驾驶断开！";
  if (Math.abs(f.rollDeg) > 40 || Math.abs(f.headingOffsetKm) > 4.6) return "坡度过大或严重偏航，自动驾驶断开！";
  if (f.distanceRemainingKm <= 9.0) return "距离跑道不足 9km，请手动进近降落！";
  return null;
}

export function toggleAutopilot(world, player) {
  const f = world.flight;
  if (!player.piloting) return { ok: false, message: "请先入座驾驶位" };
  if (world.phase === "rollout") return { ok: false, message: "已在跑道滑行，请按 Ctrl/Space 刹车！" };
  if (f.autopilot) {
    f.autopilot = false;
    world.emitEvent("chime", "已切回手动驾驶");
    return { ok: true, message: "自动驾驶 OFF" };
  }
  if (world.phase === "boarding" || f.altitudeM < 220) {
    return { ok: false, message: "需爬升至 220m 以上才能开启自动驾驶" };
  }
  const blockReason = checkAutopilotDisengage(world);
  if (blockReason) {
    return { ok: false, message: blockReason };
  }
  f.autopilot = true;
  world.emitEvent("chime", "自动驾驶已开启！现在可离座去照顾客舱");
  return { ok: true, message: "自动驾驶 ON" };
}

export function toggleGear(world, player) {
  if (!player.piloting) return { ok: false, message: "请在驾驶位操作起落架" };
  if (world.phase === "rollout" || world.phase === "boarding") {
    return { ok: false, message: "地面滑行时无法收放起落架" };
  }
  world.flight.gearDown = !world.flight.gearDown;
  world.emitEvent("click", world.flight.gearDown ? "起落架已放下 (GEAR DOWN)" : "起落架已收起 (GEAR UP)");
  return { ok: true, message: world.flight.gearDown ? "起落架已放下" : "起落架已收起" };
}

export function toggleFlaps(world, player) {
  if (!player.piloting) return { ok: false, message: "请在驾驶位操作襟翼" };
  world.flight.flapsDown = !world.flight.flapsDown;
  world.emitEvent("click", world.flight.flapsDown ? "襟翼已展开 (FLAPS ON)" : "襟翼已收回 (FLAPS OFF)");
  return { ok: true, message: world.flight.flapsDown ? "襟翼已展开" : "襟翼已收回" };
}

export function triggerCabinAnnouncement(world, player) {
  const f = world.flight;
  if (!player.piloting) return { ok: false, message: "请在驾驶位按 B 发起机长广播" };
  if (f.paCooldown > 0) {
    return { ok: false, message: `机长广播冷却中 (${Math.ceil(f.paCooldown)}s)` };
  }
  const line = world.rng.pick(world.config.routes.paLines);
  f.paCooldown = 20;
  f.lastPaText = line;
  for (const pax of world.passengers) {
    if (!pax.lost) pax.mood = clamp(pax.mood + 4, 0, 100);
  }
  world.emitEvent("pa", `📢 机长广播：${line}`);
  return { ok: true, message: "已广播全舱 (+4 满意度)" };
}

export function stepFlight(world, dt) {
  const f = world.flight;
  const route = world.route;
  const costs = world.config.hazards.costs;

  f.elapsedSec += dt;
  if (f.paCooldown > 0) f.paCooldown = Math.max(0, f.paCooldown - dt);
  if (f.warningTimer > 0) {
    f.warningTimer -= dt;
    if (f.warningTimer <= 0) f.warning = null;
  }

  const pilot = Array.from(world.players.values()).find((p) => p.piloting);
  const hasEngineFire = world.hazards.some((h) => h.kind === "engine_fire");
  const hasWingIce = world.hazards.some((h) => h.kind === "wing_ice");

  // Phase: ON-RUNWAY ROLLOUT & BRAKING (authentic landing sequence!)
  if (world.phase === "rollout") {
    f.altitudeM = 0;
    f.verticalSpeedMps = 0;
    f.pitchDeg += (0 - f.pitchDeg) * 5 * dt;
    f.rollDeg += (0 - f.rollDeg) * 6 * dt;
    f.autopilot = false;

    const brakingInput = Boolean(pilot && (pilot.pilotThrottle < 0 || pilot.pilotBrake));
    f.braking = brakingInput;
    if (pilot && pilot.pilotThrottle > 0) {
      f.throttle = clamp(f.throttle + pilot.pilotThrottle * 0.6 * dt, 0, 1);
    } else if (brakingInput) {
      f.throttle = Math.max(0, f.throttle - 1.8 * dt);
    } else {
      f.throttle = Math.max(0, f.throttle - 0.5 * dt);
    }

    // Gentle steering on runway
    if (pilot) {
      f.headingOffsetKm = clamp(f.headingOffsetKm + (pilot.pilotRoll || 0) * 0.16 * dt, -3.5, 3.5);
    }

    // Icy arctic runway reduces braking power!
    const isIcy = route.skyTheme === "arctic";
    const brakeDecel = brakingInput ? (isIcy ? 36 : 62) : 11;
    const bellyFriction = f.bellyLanding ? 24 : 0;
    const accel = f.throttle * 55 - brakeDecel - bellyFriction;
    f.speedKmh = Math.max(0, f.speedKmh + accel * dt);

    // Advance along runway in meters
    f.runwayPosM += (f.speedKmh / 3.6) * dt;
    f.distanceRemainingKm = Math.max(0, (f.runwayLengthM - f.runwayPosM) / 1000);

    // Belly landing scrape damage while moving fast
    if (f.bellyLanding && f.speedKmh > 30 && world.tick % 10 === 0) {
      f.hull = Math.max(0, f.hull - 2);
    }

    // Runway excursion off side
    if (Math.abs(f.headingOffsetKm) > 1.85 && f.speedKmh > 40) {
      f.hull = Math.max(0, f.hull - 35);
      evaluateLanding(world, "crash");
      return;
    }

    // Overshot the end of the runway!
    if (f.runwayPosM >= f.runwayLengthM) {
      if (f.speedKmh > 22) {
        f.hull = Math.max(0, f.hull - 55);
        evaluateLanding(world, "overrun");
      } else {
        evaluateLanding(world, "runway");
      }
      return;
    }

    // Came to a complete stop on the runway!
    if (f.speedKmh <= 3.5) {
      evaluateLanding(world, "runway");
      return;
    }
    return;
  }

  f.braking = false;

  if (pilot) {
    f.throttle = clamp(f.throttle + (pilot.pilotThrottle || 0) * 0.55 * dt, 0, 1);
    f.boost = Boolean(pilot.pilotBoost && f.throttle > 0.85 && f.fuel > 2 && world.phase !== "approach");
    if (!f.autopilot) {
      const targetPitch = (pilot.pilotPitch || 0) * 15;
      const targetRoll = (pilot.pilotRoll || 0) * 28;
      f.pitchDeg += (targetPitch - f.pitchDeg) * 3.8 * dt;
      f.rollDeg += (targetRoll - f.rollDeg) * 4.2 * dt;
    }
  } else {
    f.boost = false;
    if (!f.autopilot) {
      f.rollDeg *= 1 - 1.2 * dt;
    }
  }

  // Autopilot check & stabilization
  if (f.autopilot) {
    const reason = checkAutopilotDisengage(world);
    if (reason) {
      f.autopilot = false;
      f.warning = "AP_OFF";
      f.warningTimer = 4.0;
      world.emitEvent("alarm", reason);
    } else {
      const targetAlt = Math.max(1500, (route.mountainHeightM || 0) + 450);
      const altErr = targetAlt - f.altitudeM;
      f.pitchDeg += (clamp(altErr * 0.025, -8, 8) - f.pitchDeg) * 2.5 * dt;
      const courseCorr = clamp(-f.headingOffsetKm * 10, -14, 14);
      f.rollDeg += (courseCorr - f.rollDeg) * 2.4 * dt;
      f.throttle = clamp(f.throttle + (0.72 - f.throttle) * dt, 0, 1);
    }
  }

  // Engine overheat from Boost
  if (f.boost) {
    f.engineHeat += 18 * dt;
    if (f.engineHeat >= 100 && !hasEngineFire) {
      f.engineHeat = 0;
      world.spawnSpecificHazard("engine_fire");
    }
  } else {
    f.engineHeat = Math.max(0, f.engineHeat - 10 * dt);
  }

  // Speed calculation
  const drag =
    (f.gearDown ? 0.14 : 0) +
    (f.flapsDown ? 0.11 : 0) +
    (hasWingIce ? 0.22 : 0) +
    (hasEngineFire ? 0.24 : 0);
  const thrustPower = f.fuel > 0 ? f.throttle * (f.boost ? 550 : 440) : 0;
  const targetSpeed = Math.max(0, thrustPower * (1 - drag) - f.pitchDeg * 3.5);
  f.speedKmh += (targetSpeed - f.speedKmh) * 0.85 * dt;

  // Phase: boarding -> takeoff
  if (world.phase === "boarding" && f.throttle > 0.22) {
    world.phase = "takeoff";
    if (f.doorOpen) {
      f.warning = "DOOR_OPEN";
      f.warningTimer = 4.0;
      world.emitEvent("alarm", "警告：后登机舱门没关就开始滑跑了！");
    } else {
      world.emitEvent("chime", "跑道加速中！达到 220 km/h 后按 S 拉起机头起飞！");
    }
  }

  // Phase: takeoff -> cruise
  if (world.phase === "takeoff") {
    if (f.speedKmh >= 210 && f.pitchDeg > 2.2) {
      f.verticalSpeedMps = Math.max(12, f.pitchDeg * 8.5);
      f.altitudeM += f.verticalSpeedMps * dt;
    } else {
      f.verticalSpeedMps = 0;
    }
    if (f.altitudeM >= 180) {
      world.phase = "cruise";
      world.emitEvent("chime", "起飞成功！按 L 收起落架、F 收襟翼、P 开启自动驾驶去照顾客舱！");
    }
  }

  // Phase: cruise & approach
  if (world.phase === "cruise" || world.phase === "approach") {
    const stallSpeed = f.flapsDown ? 132 : 158;
    const stallPenalty = f.speedKmh < stallSpeed ? 26 : 0;
    if (stallPenalty > 0 && f.altitudeM > 30) {
      f.warning = "STALL";
      f.warningTimer = 1.0;
    }
    const climbRate = f.pitchDeg * 9.8 - (hasWingIce ? 12 : 0) - stallPenalty;
    f.verticalSpeedMps = climbRate;
    f.altitudeM = clamp(f.altitudeM + climbRate * dt, 0, 4200);

    // Authentic 2.5 - 4 minute flight pacing (1.45x scale instead of ultra-short 3.4x)
    const kmPerSec = (f.speedKmh / 3600) * 1.45;
    f.distanceRemainingKm = Math.max(0, f.distanceRemainingKm - kmPerSec * dt);

    // Lateral drift
    const windDrift = f.turbulence * Math.sin(world.tick * 0.045) * 0.14;
    f.headingOffsetKm = clamp(f.headingOffsetKm + (f.rollDeg * 0.011 + windDrift) * dt, -7.2, 7.2);

    // Fuel consumption (Boost burns much faster)
    const fuelRate = (0.035 + f.throttle * 0.11) * (f.boost ? 6.0 : 1.0);
    f.fuel = Math.max(0, f.fuel - fuelRate * dt);

    // NAV off-course fines (>2.2km -> $20/12s, >5km -> $40/12s; paused while turning back)
    const absOff = Math.abs(f.headingOffsetKm);
    const turningBack =
      (f.headingOffsetKm > 0 && f.rollDeg < -4) || (f.headingOffsetKm < 0 && f.rollDeg > 4);
    if (absOff > 2.2 && !turningBack) {
      f.offCourseSec += dt;
      if (f.offCourseSec >= 12) {
        f.offCourseSec = 0;
        const fine = absOff > 5.0 ? costs.offCourseFineFar : costs.offCourseFineNear;
        f.fines += fine;
        f.warning = "OFF_COURSE";
        f.warningTimer = 3.0;
        world.emitEvent("alarm", `偏离 NAV 航线！空管罚款 -$${fine}`);
      }
    } else {
      f.offCourseSec = Math.max(0, f.offCourseSec - dt * 2);
    }

    // Mountain terrain warning in first half of mountainous routes
    if (
      route.mountainHeightM > 0 &&
      f.distanceRemainingKm < route.distanceKm * 0.78 &&
      f.distanceRemainingKm > route.distanceKm * 0.32 &&
      f.altitudeM < route.mountainHeightM
    ) {
      f.warning = "TERRAIN";
      f.warningTimer = 1.5;
      if (world.tick % 40 === 0) {
        world.emitEvent("alarm", `TERRAIN！前方山脉高度 ${route.mountainHeightM}m，快拉升！`);
      }
      if (f.altitudeM < route.mountainHeightM - 280 && world.tick % 60 === 0) {
        f.hull = Math.max(5, f.hull - 8);
        world.emitEvent("thud", "机腹擦撞山脊！船体受损 -8%！");
      }
    }

    // Oncoming Birds / Hot Air Balloons (11s dodge window)
    if (f.skyHazard) {
      f.skyHazard.timer -= dt;
      const dodged = Math.abs(f.rollDeg) > 12 || f.pitchDeg > 6;
      if (dodged) {
        f.skyHazard.dodged = true;
      }
      if (f.skyHazard.timer <= 0) {
        if (!f.skyHazard.dodged) {
          f.hull = Math.max(5, f.hull - 12);
          world.emitEvent("thud", `撞上了${f.skyHazard.kind === "BIRDS" ? "飞鸟群" : "热气球"}！船体 -12%！`);
          if (world.rng.chance(0.55)) world.spawnSpecificHazard("engine_fire");
        } else {
          world.emitEvent("success", "漂亮规避前方空中障碍！");
        }
        f.skyHazard = null;
      }
    } else if (
      world.phase === "cruise" &&
      f.distanceRemainingKm > 10 &&
      world.rng.chance(0.0009 * route.hazardRate)
    ) {
      const kind = world.rng.chance(0.6) ? "BIRDS" : "BALLOON";
      f.skyHazard = { kind, timer: 11.0, maxTimer: 11.0, dodged: false };
      f.warning = kind === "BIRDS" ? "BIRDS AHEAD" : "TRAFFIC AHEAD";
      f.warningTimer = 4.0;
      world.emitEvent(
        "alarm",
        kind === "BIRDS"
          ? "BIRDS AHEAD！11秒内转向(A/D)或爬升(S)规避鸟群！"
          : "前方热气球闯入航道！请立即转向规避！"
      );
    }

    // Transition to approach at 9 km
    if (world.phase === "cruise" && f.distanceRemainingKm <= 9.0) {
      world.phase = "approach";
      f.autopilot = false;
      world.emitEvent(
        "chime",
        "进入最后 9km 进近！请回驾驶位：按 [L] 放起落架、[F] 放襟翼、[Ctrl] 减油门、[W] 缓慢下降对准跑道！"
      );
    }

    // Hull destroyed mid-air
    if (f.hull <= 0) {
      evaluateLanding(world, "crash");
      return;
    }

    // Reached runway threshold while still way too high -> Go-Around!
    if (world.phase === "approach" && f.distanceRemainingKm <= 0.05 && f.altitudeM > 65) {
      if (f.fuel > 6) {
        f.distanceRemainingKm = 5.5;
        f.fines += 60;
        f.warning = "GO AROUND";
        f.warningTimer = 4.0;
        world.emitEvent("alarm", "进近高度过高错过跑道！自动复飞盘旋 (+5.5km，燃油/误点 -$60)！");
        return;
      }
      evaluateLanding(world, "crash");
      return;
    }

    // Touchdown! (altitude reaches ground during approach, or at threshold <= 65m)
    const touchedGround =
      (world.phase === "approach" && f.altitudeM <= 10) ||
      (world.phase === "approach" && f.distanceRemainingKm <= 0.08 && f.altitudeM <= 65);

    if (touchedGround) {
      // Too far before runway -> forced water/field landing!
      if (f.distanceRemainingKm > 2.2) {
        evaluateLanding(world, "water");
        return;
      }
      // Severely misaligned with runway -> excursion crash!
      if (Math.abs(f.headingOffsetKm) > 1.75) {
        f.hull = Math.max(0, f.hull - 45);
        evaluateLanding(world, "crash");
        return;
      }
      // Steep dive or extreme bank angle -> hard crash!
      if (f.verticalSpeedMps < -26 || Math.abs(f.rollDeg) > 38) {
        f.hull = Math.max(0, f.hull - 60);
        evaluateLanding(world, "crash");
        return;
      }

      // Enter ON-RUNWAY ROLLOUT & BRAKING PHASE!
      f.touchdownSpeedKmh = Math.round(f.speedKmh);
      f.runwayPosM = clamp((1.2 - f.distanceRemainingKm) * 140, 0, Math.round(f.runwayLengthM * 0.35));
      f.altitudeM = 0;

      if (!f.gearDown) {
        f.bellyLanding = true;
        f.hull = Math.max(0, f.hull - 32);
        if (f.hull <= 0 || f.speedKmh > 300) {
          evaluateLanding(world, "crash");
          return;
        }
        world.phase = "rollout";
        world.emitEvent(
          "alarm",
          "💥 忘了放起落架！机腹火花四溅擦地滑行！立即按住 [Ctrl] 或 [Space] 死踩刹车！"
        );
      } else {
        if (f.speedKmh > 275 || f.verticalSpeedMps < -16) {
          f.hull = Math.max(10, f.hull - 10);
          world.emitEvent("thud", "重着陆接地！快按住 [Ctrl] 或 [Space] 刹车停在绿色区域内！");
        } else {
          world.emitEvent("thud", "主轮接地！按住 [Ctrl] 或 [Space] 刹车，稳稳停在跑道绿色停机区！");
        }
        world.phase = "rollout";
      }
      return;
    }

    // Crashed into sea/ground during cruise
    if (world.phase === "cruise" && f.altitudeM <= 8 && f.elapsedSec > 18) {
      evaluateLanding(world, "water");
      return;
    }
  }

  // Turbulence waves
  if (f.turbulenceTimer > 0) {
    f.turbulenceTimer -= dt;
    if (f.turbulenceTimer <= 0) f.turbulence = 0;
  } else if (
    (world.phase === "cruise" || world.phase === "approach") &&
    world.rng.chance(0.0016 * route.hazardRate)
  ) {
    f.turbulence = 0.52 + world.rng.next() * 0.48 * route.turbulenceStrength;
    f.turbulenceTimer = 7 + world.rng.next() * 6;
    world.emitEvent("alarm", "强气流气穴来袭！检查全舱乘客安全带！");
    for (const pax of world.passengers) {
      if (!pax.lost && !pax.taped && pax.buckled) {
        if (world.rng.chance(pax.unbuckleOnTurbulence)) {
          pax.buckled = false;
        }
      }
    }
  }
}

export function evaluateLanding(world, outcome = "runway") {
  const f = world.flight;
  const route = world.route;
  const costs = world.config.hazards.costs;

  let grade = "丝滑着陆 S";
  let landingBonus = 260;
  let deliveryFreightPaid = f.deliveryFreight;
  let wreckFee = 0;
  let waterRescue = 0;
  let faresEarned = 0;

  for (const pax of world.passengers) {
    if (pax.lost) continue;
    const moodFactor = pax.mood >= 50 ? 1.0 : 0.45;
    faresEarned += Math.round(pax.baseFare * route.baseMultiplier * moodFactor);
  }

  if (outcome === "crash" || outcome === "overrun") {
    grade = outcome === "overrun" ? "冲出跑道坠毁 F (刹车太晚!)" : "坠机迫降 F";
    landingBonus = 0;
    deliveryFreightPaid = 0;
    faresEarned = 0;
    wreckFee = costs.crashWreckFee + world.passengers.length * 60;
  } else if (outcome === "water") {
    grade = "海上迫降 D (救援队出动)";
    landingBonus = 0;
    deliveryFreightPaid = 0;
    waterRescue = costs.waterRescueFee;
    faresEarned = Math.round(faresEarned * 0.4);
  } else {
    const inGreenZone = f.runwayPosM >= f.brakeZoneStartM && f.runwayPosM <= f.brakeZoneEndM;
    const aligned = Math.abs(f.headingOffsetKm) <= 1.1;
    if (f.bellyLanding) {
      grade = "机腹迫降 C (忘了放起落架!)";
      landingBonus = 0;
    } else if (inGreenZone && aligned && f.touchdownSpeedKmh <= 265) {
      grade = "精准停靠绿区 S+";
      landingBonus = 280;
    } else if (inGreenZone) {
      grade = "稳妥着陆 A";
      landingBonus = 180;
    } else {
      grade = "偏离停机区着陆 B";
      landingBonus = 90;
    }
  }

  const hullDamagePct = Math.round(100 - f.hull);
  const repairCost = hullDamagePct * costs.hullRepairPerPercent;
  const fuelCost = Math.round((100 - f.fuel) * 0.55);
  const netSteal = Math.max(0, f.stolenCash - f.recoveredCash);

  const totalIn = f.upfrontFreight + deliveryFreightPaid + faresEarned + f.serviceEarned + landingBonus;
  const totalOut = repairCost + fuelCost + f.fines + f.lawsuits + wreckFee + waterRescue + netSteal;
  const netFlightProfit = totalIn - totalOut;

  world.bankCash += netFlightProfit;
  if (outcome === "runway") {
    world.currentAirport = route.name;
  }

  const cycleEnded = world.cycleFlight >= world.config.routes.flightsPerCycle;
  const quotaMet = world.bankCash >= world.quota;

  f.report = {
    outcome,
    grade,
    upfrontFreight: f.upfrontFreight,
    deliveryFreightPaid,
    faresEarned,
    serviceEarned: f.serviceEarned,
    landingBonus,
    repairCost,
    hullDamagePct,
    fuelCost,
    fines: f.fines,
    lawsuits: f.lawsuits,
    lostPassengers: f.lostPassengers,
    wreckFee,
    waterRescue,
    netSteal,
    totalIn,
    totalOut,
    netFlightProfit,
    bankCash: world.bankCash,
    quota: world.quota,
    cycleFlight: world.cycleFlight,
    flightsPerCycle: world.config.routes.flightsPerCycle,
    cycleEnded,
    quotaMet,
  };

  world.phase = "debrief";
  for (const p of world.players.values()) {
    p.piloting = false;
    p.overboard = false;
    p.zone = "cabin";
    p.y = 0;
  }
  world.emitEvent("thud", `本趟航班结算完成：${grade}`);
}
