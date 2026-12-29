/**
 * Cabin & exterior hazards, 7s microwave cooking (+12.5s fire!),
 * high-speed open roof hatch 3s tear-off, and tool-based repair logic.
 */

import { clamp } from "./physics.js";

export function createMicrowaveState() {
  return {
    state: "idle", // idle | cooking | ready | burned
    timer: 0,
  };
}

export function stepMicrowave(world, dt) {
  const mw = world.microwave;
  const cfg = world.config.items.microwave;
  if (mw.state === "cooking") {
    mw.timer += dt;
    if (mw.timer >= cfg.cookSeconds) {
      mw.state = "ready";
      world.emitEvent("ding", "微波炉“叮！”热航空餐出炉了，快取出来否则会烧着！");
    }
  } else if (mw.state === "ready") {
    mw.timer += dt;
    if (mw.timer >= cfg.burnSeconds) {
      mw.state = "burned";
      const pos = world.config.layout.stations.microwave;
      world.spawnSpecificHazard("cabin_fire", pos.x - 0.35, pos.z);
      world.emitEvent("alarm", "糟了！航空餐烤焦了，微波炉着火了！快拿【灭火器】！");
    }
  }
}

export function interactMicrowave(world, player) {
  const mw = world.microwave;
  const item = player.held ? world.items.get(player.held) : null;

  if (mw.state === "burned") {
    const fireNear = world.hazards.some((h) => h.kind === "cabin_fire");
    if (fireNear) return { ok: false, message: "微波炉正在着火！请先用灭火器扑灭！" };
    mw.state = "idle";
    mw.timer = 0;
  }

  if (mw.state === "idle") {
    if (item?.kind !== "frozen_meal") {
      return { ok: false, message: "请先拿一份【冷冻航空餐】放进微波炉加热" };
    }
    world.items.delete(item.id);
    player.held = null;
    mw.state = "cooking";
    mw.timer = 0;
    world.emitEvent("click", "冷冻餐已放入微波炉（7秒加热，别忘取出！）");
    return { ok: true, message: "加热中 (7s)…" };
  }

  if (mw.state === "cooking") {
    const left = Math.max(0, world.config.items.microwave.cookSeconds - mw.timer);
    return { ok: false, message: `还在加热中，剩余 ${left.toFixed(1)} 秒…` };
  }

  if (mw.state === "ready") {
    if (player.held) return { ok: false, message: "双手空着才能取出热航空餐！" };
    const id = `hot_meal_${world.tick}_${player.id}`;
    world.items.set(id, {
      id,
      kind: "hot_meal",
      name: "热航空餐",
      category: "service",
      infinite: false,
      owner: player.id,
      x: player.x,
      y: 1.0,
      z: player.z,
      color: "#f97316",
    });
    player.held = id;
    mw.state = "idle";
    mw.timer = 0;
    world.emitEvent("pickup", "取出热腾腾的【热航空餐】！");
    return { ok: true, message: "已取出热航空餐！" };
  }

  return { ok: false, message: "微波炉不可用" };
}

export function spawnHazard(world, kind, customX = null, customZ = null) {
  const def = world.config.hazards.types[kind];
  if (!def) return null;

  // Prevent stacking identical single-spot hazards
  if (["power_out", "antenna_broken"].includes(kind) && world.hazards.some((h) => h.kind === kind)) {
    return null;
  }

  const roofY = world.config.layout.roofBounds.y;
  let x = customX;
  let y = 0.08;
  let z = customZ;

  if (kind === "cabin_fire") {
    x = x ?? 0.85;
    y = 0.85;
    z = z ?? 5.1;
  } else if (kind === "vomit") {
    x = x ?? world.rng.range(-0.35, 0.35);
    y = 0.04;
    z = z ?? world.rng.range(-2.6, 2.6);
  } else if (kind === "hull_breach") {
    const side = world.rng.chance(0.5) ? -1 : 1;
    x = side * 1.78;
    y = 1.25;
    z = world.rng.pick([-2.8, -0.9, 1.0]);
  } else if (kind === "power_out") {
    const fb = world.config.layout.stations.fuseBox;
    x = fb.x;
    y = fb.y;
    z = fb.z;
    world.flight.powerOn = false;
  } else if (kind === "engine_fire") {
    const side = world.rng.chance(0.5) ? -1 : 1;
    x = side * 3.85;
    y = roofY + 0.1;
    z = -0.7;
  } else if (kind === "wing_ice") {
    const side = world.rng.chance(0.5) ? -1 : 1;
    x = side * 3.5;
    y = roofY + 0.08;
    z = -0.55;
  } else if (kind === "antenna_broken") {
    x = 0.0;
    y = roofY + 0.35;
    z = -3.8;
  }

  const hazard = {
    id: `haz_${world.tick}_${Math.floor(world.rng.next() * 1000)}`,
    kind,
    label: def.label,
    zone: def.zone,
    tool: def.tool,
    toolLabel: def.toolLabel,
    x,
    y,
    z,
    createdTick: world.tick,
  };
  world.hazards.push(hazard);

  const zoneTip = def.zone === "roof" ? "请爬上机顶检修梯处理！" : "";
  world.emitEvent("alarm", `突发故障：${def.label}！需【${def.toolLabel}】${zoneTip}`);
  return hazard;
}

export function stepHazards(world, dt) {
  const f = world.flight;
  const hCfg = world.config.hazards;
  const isAirborne = world.phase === "cruise" || world.phase === "approach";

  // 1. Microwave timer
  stepMicrowave(world, dt);

  // 2. High-altitude open roof hatch 3s tear-off rule!
  const tear = hCfg.roofHatchTear;
  if (f.roofHatchOpen && !f.roofHatchTorn && f.altitudeM > tear.minAltitudeM && f.speedKmh > tear.minSpeedKmh) {
    f.roofHatchOpenSec += dt;
    if (f.roofHatchOpenSec >= tear.tearSeconds) {
      f.roofHatchTorn = true;
      f.hull = Math.max(5, f.hull - 6);
      world.emitEvent("alarm", "糟糕！高空忘记关机顶舱盖，舱盖被狂风撕飞了！船体 -6%！");
    }
  } else if (!f.roofHatchOpen) {
    f.roofHatchOpenSec = 0;
  }

  // 3. Ongoing damage from active hazards
  for (const h of world.hazards) {
    const def = hCfg.types[h.kind];
    if (!def) continue;
    if (def.hullDps) {
      f.hull = Math.max(0, f.hull - def.hullDps * dt);
    }
    if (def.moodDps) {
      for (const pax of world.passengers) {
        if (!pax.lost) pax.mood = clamp(pax.mood - def.moodDps * dt, 0, 100);
      }
    }
  }

  // 4. Random hazard generator during flight (capped by crew size so solo isn't unfair)
  const humanCount = Array.from(world.players.values()).filter((p) => !p.isBot).length;
  const maxConcurrent = Math.min(4, Math.max(2, humanCount + 1));
  if (isAirborne && world.hazards.length < maxConcurrent && world.rng.chance(0.0017 * world.route.hazardRate)) {
    const pool = ["vomit", "cabin_fire", "hull_breach", "power_out", "engine_fire", "antenna_broken"];
    if (world.route.skyTheme === "arctic" || world.route.danger >= 3) {
      pool.push("wing_ice", "wing_ice");
    }
    const pick = world.rng.pick(pool);
    spawnHazard(world, pick);
  }
}

export function fixHazard(world, player, hazardId) {
  const idx = world.hazards.findIndex((h) => h.id === hazardId);
  if (idx === -1) return { ok: false, message: "该故障已排除" };
  const h = world.hazards[idx];
  const def = world.config.hazards.types[h.kind];
  const item = player.held ? world.items.get(player.held) : null;

  if (def.tool !== null && item?.kind !== def.tool) {
    return { ok: false, message: `需要手持【${def.toolLabel}】才能处理 ${h.label}！` };
  }

  world.hazards.splice(idx, 1);
  if (h.kind === "power_out") {
    world.flight.powerOn = true;
  }
  if (h.kind === "cabin_fire" && world.microwave.state === "burned") {
    world.microwave.state = "idle";
    world.microwave.timer = 0;
  }

  world.flight.repairedCount += 1;
  world.flight.serviceEarned += def.reward;
  const snd = h.kind.includes("fire") ? "spray" : h.kind === "wing_ice" ? "hammer" : "success";
  world.emitEvent(snd, `成功排除【${h.label}】！维修奖励 +$${def.reward}`, { x: h.x, y: h.y, z: h.z });
  return { ok: true, message: `已排除 ${h.label} (+$${def.reward})` };
}
