/**
 * Expressive passenger AI, seatbelts, meal requests, and signature comedy mechanics:
 * - Slap (R) to recover stolen cash from Shifty Character or bonk teammates
 * - Duct Tape (E) to tape unruly passengers to their seats
 * - Air Marshal auto-patrol & low-mood crew arrest (<22%)
 * - Truth Seeker sneaking to open the emergency door
 * - Cork Blaster & Megaphone gag tools
 */

import { clamp } from "./physics.js";

export function spawnPassengers(world) {
  const { layout, passengers: paxCfg } = world.config;
  const count = Math.min(layout.seats.length, world.route.passengers);
  const chosenSeats = world.rng.shuffle(layout.seats).slice(0, count);
  const archetypes = paxCfg.archetypes;

  // Guarantee fun variety: always include Shifty, Air Marshal, Truth Seeker, Nervous when count >= 6
  const orderedArchs = [];
  for (let i = 0; i < count; i++) {
    orderedArchs.push(archetypes[i % archetypes.length]);
  }
  const shuffledArchs = world.rng.shuffle(orderedArchs);

  return chosenSeats.map((seat, idx) => {
    const arch = shuffledArchs[idx];
    return {
      id: `pax_${idx + 1}`,
      archetype: arch.id,
      name: arch.name,
      note: arch.note,
      baseFare: arch.baseFare,
      shirt: arch.shirt,
      hair: arch.hair,
      skin: arch.skin,
      accessory: arch.accessory,
      unbuckleOnTurbulence: arch.unbuckleOnTurbulence,
      wanderChance: arch.wanderChance,
      seatId: seat.id,
      seatLabel: seat.label,
      seatX: seat.x,
      seatZ: seat.z,
      aisleX: seat.aisleX,
      side: seat.side,
      x: seat.x,
      z: seat.z,
      bounceY: 0,
      buckled: world.rng.chance(0.55),
      taped: false,
      wandering: false,
      wanderingTarget: null, // 'door' | 'aisle'
      mood: 84,
      expression: "happy", // happy | waiting | panic | sick | thrilled | angry
      need: null,
      needCooldown: 7 + world.rng.range(0, 14),
      slapStunTimer: 0,
      stolenCash: 0,
      stealTimer: paxCfg.rules.shiftyStealInterval,
      marshalCooldown: 6,
      lost: false,
      bubbleText: "",
      bubbleTimer: 0,
    };
  });
}

export function stepPassengers(world, dt) {
  const f = world.flight;
  const rules = world.config.passengers.rules;
  const serviceNeeds = world.config.items.serviceNeeds;
  const isAirborne = world.phase === "cruise" || world.phase === "approach";
  const hasSuction = isAirborne && (f.doorOpen || world.hazards.some((h) => h.kind === "hull_breach"));

  for (const pax of world.passengers) {
    if (pax.lost) continue;

    if (pax.slapStunTimer > 0) pax.slapStunTimer = Math.max(0, pax.slapStunTimer - dt);
    if (pax.bubbleTimer > 0) {
      pax.bubbleTimer -= dt;
      if (pax.bubbleTimer <= 0) pax.bubbleText = "";
    }

    // 1. Suction hazard: unbuckled & untaped passengers get pulled toward open door/breach!
    if (hasSuction && !pax.buckled && !pax.taped) {
      const door = world.config.layout.stations.cabinDoor;
      const dx = door.x - pax.x;
      const dz = door.z - pax.z;
      const dist = Math.hypot(dx, dz);
      pax.wandering = true;
      pax.expression = "panic";
      pax.bounceY = 0.45 + Math.abs(Math.sin(world.tick * 0.4)) * 0.45;
      if (dist < 0.75) {
        pax.lost = true;
        f.lostPassengers += 1;
        f.lawsuits += rules.lawsuitPerLostPassenger;
        world.emitEvent(
          "alarm",
          `惨剧！${pax.seatLabel} ${pax.name} 被吸出机舱！律师函诉讼费 +$${rules.lawsuitPerLostPassenger}`
        );
        continue;
      }
      pax.x += (dx / dist) * 0.95 * dt;
      pax.z += (dz / dist) * 0.95 * dt;
      continue;
    }

    // 2. Turbulence bounce for unbuckled passengers
    if (!pax.buckled && !pax.taped && f.turbulence > 0.28) {
      pax.bounceY = Math.abs(Math.sin(world.tick * 0.34 + pax.seatX * 3)) * 0.72 * f.turbulence;
      pax.expression = "panic";
      pax.mood = clamp(pax.mood - 1.9 * dt, 0, 100);
      if (pax.archetype === "sunburnt_tourist" && world.rng.chance(0.004) && world.hazards.length < 4) {
        world.spawnSpecificHazard("vomit", pax.aisleX, pax.z);
        pax.expression = "sick";
        pax.bubbleText = "呕…好晕！";
        pax.bubbleTimer = 3.5;
      }
    } else {
      pax.bounceY *= 0.78;
    }

    // 3. Archetype-specific comedic behaviors during flight
    if (isAirborne && pax.slapStunTimer <= 0) {
      // Shifty Character steals $20 when no crew is within 3m
      if (pax.archetype === "shifty_character" && !pax.taped) {
        pax.stealTimer -= dt;
        if (pax.stealTimer <= 0) {
          pax.stealTimer = rules.shiftyStealInterval;
          const crewNearby = Array.from(world.players.values()).some(
            (p) => p.zone === "cabin" && Math.hypot(p.x - pax.x, p.z - pax.z) < 3.0
          );
          if (!crewNearby) {
            pax.stolenCash += rules.shiftyStealAmount;
            f.stolenCash += rules.shiftyStealAmount;
            pax.bubbleText = "嘿嘿，顺走$20…";
            pax.bubbleTimer = 3.0;
            world.emitEvent("error", `${pax.seatLabel} 鬼祟乘客偷走了 $${rules.shiftyStealAmount}！按 [R] 扇他巴掌追回！`);
          }
        }
      }

      // Truth Seeker sneaks toward cabin door to open it mid-flight!
      if (pax.archetype === "truth_seeker" && !pax.taped) {
        if (!pax.wandering && !pax.buckled && world.rng.chance(0.005)) {
          pax.wandering = true;
          pax.wanderingTarget = "door";
          pax.bubbleText = "我要开门看看地球是不是平的！";
          pax.bubbleTimer = 4.5;
          world.emitEvent("alarm", `${pax.seatLabel} 真相追寻者正走向舱门！快拦住他！`);
        }
        if (pax.wandering && pax.wanderingTarget === "door") {
          const door = world.config.layout.stations.cabinDoor;
          const dx = door.x + 0.55 - pax.x;
          const dz = door.z - pax.z;
          const d = Math.hypot(dx, dz);
          if (d > 0.35) {
            pax.x += (dx / d) * 0.9 * dt;
            pax.z += (dz / d) * 0.9 * dt;
          } else {
            f.doorOpen = true;
            pax.wandering = false;
            pax.x = pax.seatX;
            pax.z = pax.seatZ;
            world.emitEvent("alarm", "警报！真相追寻者把登机舱门拉开了！快去关门！");
          }
        }
      }

      // Air Marshal patrols wanderers OR arrests crew if mood < 22%!
      if (pax.archetype === "air_marshal") {
        pax.marshalCooldown = Math.max(0, pax.marshalCooldown - dt);
        if (pax.marshalCooldown <= 0) {
          if (pax.mood < rules.airMarshalArrestMood) {
            const victim = Array.from(world.players.values()).find(
              (p) => !p.isBot && p.zone === "cabin" && !p.piloting && Math.hypot(p.x - pax.x, p.z - pax.z) < 2.8
            );
            if (victim) {
              victim.arrestedTimer = rules.airMarshalArrestDuration;
              pax.marshalCooldown = 25;
              pax.expression = "angry";
              pax.bubbleText = "服务太差！你被逮捕了！";
              pax.bubbleTimer = 4.5;
              world.emitEvent("alarm", `空警满意度过低，直接拷住了 ${victim.name}（定身 5 秒）！`);
            }
          } else {
            const wanderer = world.passengers.find((o) => !o.lost && o.wandering && o.id !== pax.id);
            if (wanderer) {
              wanderer.wandering = false;
              wanderer.x = wanderer.seatX;
              wanderer.z = wanderer.seatZ;
              wanderer.buckled = true;
              pax.marshalCooldown = rules.airMarshalPatrolCooldown;
              pax.bubbleText = "回座位老实待着！";
              pax.bubbleTimer = 3.0;
              world.emitEvent("chime", `便衣空警出手把 ${wanderer.seatLabel} 押回了座位！`);
            }
          }
        }
      }
    }

    // 4. Service requests
    if (pax.need) {
      pax.need.timer -= dt;
      if (pax.expression !== "panic" && pax.slapStunTimer <= 0) pax.expression = "waiting";
      if (pax.need.timer <= 0) {
        pax.mood = clamp(pax.mood - 18, 0, 100);
        pax.need = null;
        pax.needCooldown = 11 + world.rng.range(0, 10);
        pax.expression = "angry";
        world.emitEvent("error", `${pax.seatLabel} ${pax.name} 等得抓狂了！满意度下降`);
      }
    } else if (isAirborne) {
      pax.needCooldown -= dt;
      const activeNeeds = world.passengers.filter((x) => !x.lost && x.need).length;
      if (pax.needCooldown <= 0 && activeNeeds < 4) {
        // Bulk-season bro loves hot meals!
        let pick = world.rng.pick(serviceNeeds);
        if (pax.archetype === "bulk_bro" && world.rng.chance(0.65)) {
          pick = serviceNeeds.find((n) => n.kind === "hot_meal") || pick;
        }
        pax.need = { ...pick, timer: pick.duration, maxTimer: pick.duration };
        pax.expression = "waiting";
        world.emitEvent("chime", `${pax.seatLabel} ${pax.name} 呼叫：想要 ${pick.label}`);
      } else if (pax.expression !== "panic" && pax.slapStunTimer <= 0 && pax.expression !== "sick") {
        pax.expression = pax.mood >= 72 ? "happy" : "waiting";
      }
    }
  }
}

export function servePassenger(world, player, paxId) {
  const pax = world.passengers.find((x) => x.id === paxId && !x.lost);
  const item = player.held ? world.items.get(player.held) : null;
  if (!pax || !pax.need || !item) return { ok: false, message: "没有可交付的需求" };
  if (item.kind !== pax.need.kind) {
    if (item.kind === "frozen_meal" && pax.need.kind === "hot_meal") {
      return { ok: false, message: "这是冻僵的餐盒！请先放进后舱微波炉加热 7 秒！" };
    }
    return { ok: false, message: `${pax.seatLabel} 想要的是 ${pax.need.label}` };
  }
  const reward = pax.need.reward;
  world.flight.serviceEarned += reward;
  world.flight.servedCount += 1;
  pax.mood = clamp(pax.mood + 26, 0, 100);
  pax.expression = "thrilled";
  pax.bubbleText = "五星好评！";
  pax.bubbleTimer = 2.5;
  pax.need = null;
  pax.needCooldown = 14 + world.rng.range(0, 12);
  world.items.delete(item.id);
  player.held = null;
  world.emitEvent("success", `送达 ${pax.seatLabel}！获得小费 +$${reward}`);
  return { ok: true, message: `服务成功 +$${reward}` };
}

export function bucklePassenger(world, player, paxId) {
  const pax = world.passengers.find((x) => x.id === paxId && !x.lost);
  if (!pax) return { ok: false, message: "找不到乘客" };
  if (pax.buckled && !pax.wandering) return { ok: false, message: "已系好安全带" };
  pax.wandering = false;
  pax.x = pax.seatX;
  pax.z = pax.seatZ;
  pax.buckled = true;
  pax.bounceY = 0;
  pax.mood = clamp(pax.mood + 8, 0, 100);
  world.flight.serviceEarned += 20;
  world.flight.buckledCount += 1;
  world.emitEvent("click", `已为 ${pax.seatLabel} 系紧安全带 (+$20)`);
  return { ok: true, message: "安全带已扣紧 (+$20)" };
}

export function tapePassenger(world, player, paxId) {
  const pax = world.passengers.find((x) => x.id === paxId && !x.lost);
  const item = player.held ? world.items.get(player.held) : null;
  if (!pax || item?.kind !== "duct_tape") return { ok: false, message: "需要手持银色胶带" };
  if (pax.taped) return { ok: false, message: "他已经被胶带缠成木乃伊了！" };
  const penalty = world.config.passengers.rules.tapeSatisfactionPenalty;
  pax.wandering = false;
  pax.x = pax.seatX;
  pax.z = pax.seatZ;
  pax.buckled = true;
  pax.taped = true;
  pax.bounceY = 0;
  pax.mood = clamp(pax.mood - penalty, 0, 100);
  pax.expression = "panic";
  pax.bubbleText = "唔唔唔！（被胶带封座）";
  pax.bubbleTimer = 3.5;
  world.emitEvent("tape", `已用银色胶带把 ${pax.seatLabel} 彻底固定在座椅上 (-${penalty} 满意度)`);
  return { ok: true, message: "胶带封座成功！" };
}

export function slapTarget(world, player) {
  if (player.slapCooldown > 0) return { ok: false, message: "手还在发麻，稍等一下！" };
  player.slapCooldown = 0.6;
  world.flight.slapCount += 1;

  const reach = world.config.layout.slapReach;
  // 1. Check passengers in front
  for (const pax of world.passengers) {
    if (pax.lost) continue;
    const dist = Math.hypot(pax.x - player.x, pax.z - player.z);
    if (dist <= reach) {
      pax.slapStunTimer = 1.6;
      pax.wandering = false;
      pax.x = pax.seatX;
      pax.z = pax.seatZ;
      pax.buckled = true;
      if (pax.stolenCash > 0) {
        const back = pax.stolenCash;
        pax.stolenCash = 0;
        world.flight.recoveredCash += back;
        pax.expression = "panic";
        pax.bubbleText = `别打了！$${back} 还给你！`;
        pax.bubbleTimer = 3.5;
        world.emitEvent("slap", `啪！一巴掌从 ${pax.seatLabel} 鬼祟乘客手里追回 $${back}！`, {
          x: pax.x,
          y: 1.35,
          z: pax.z,
        });
        return { ok: true, message: `追回赃款 +$${back}！` };
      }
      const pen = world.config.passengers.rules.slapInnocentPenalty;
      pax.mood = clamp(pax.mood - pen, 0, 100);
      pax.expression = "angry";
      pax.bubbleText = "我要投诉 Trash Jets！";
      pax.bubbleTimer = 3.0;
      world.emitEvent("slap", `啪！你扇了 ${pax.seatLabel} 一巴掌（满意度 -${pen}）`, {
        x: pax.x,
        y: 1.35,
        z: pax.z,
      });
      return { ok: true, message: "清脆的一巴掌！" };
    }
  }

  // 2. Check teammates in front (classic co-op comedy!)
  for (const other of world.players.values()) {
    if (other.id === player.id || other.zone !== player.zone || other.overboard) continue;
    if (Math.hypot(other.x - player.x, other.z - player.z) <= reach) {
      other.slapStunTimer = 1.2;
      world.emitEvent("slap", `啪！${player.name} 给了队友 ${other.name} 一记清醒巴掌！`);
      return { ok: true, message: `扇了 ${other.name} 一巴掌！` };
    }
  }

  world.emitEvent("whoosh", null);
  return { ok: true, message: "挥空了！" };
}

export function useSpecialTool(world, player) {
  const item = player.held ? world.items.get(player.held) : null;
  if (!item) return { ok: false, message: "手里没有整活道具" };

  if (item.kind === "cork_blaster") {
    if (player.toolCooldown > 0) return { ok: false, message: "软木塞装填中…" };
    player.toolCooldown = 1.2;
    const speed = 12.0;
    world.projectiles.push({
      id: `cork_${world.tick}_${player.id}`,
      kind: "cork",
      itemId: null,
      ownerId: player.id,
      zone: player.zone,
      x: player.x - Math.sin(player.yaw) * 0.45,
      y: player.y + 1.42,
      z: player.z - Math.cos(player.yaw) * 0.45,
      vx: -Math.sin(player.yaw) * Math.cos(player.pitch) * speed,
      vy: Math.sin(player.pitch) * speed + 1.4,
      vz: -Math.cos(player.yaw) * Math.cos(player.pitch) * speed,
      age: 0,
    });
    world.emitEvent("pop", "啵！发射软木塞！");
    return { ok: true, message: "发射软木塞！" };
  }

  if (item.kind === "megaphone") {
    if (player.toolCooldown > 0) return { ok: false, message: "大喇叭冷却中…" };
    player.toolCooldown = 7.5;
    let calmed = 0;
    for (const pax of world.passengers) {
      if (pax.lost) continue;
      if (Math.hypot(pax.x - player.x, pax.z - player.z) <= 5.5) {
        if (!pax.buckled || pax.wandering) calmed++;
        pax.wandering = false;
        pax.x = pax.seatX;
        pax.z = pax.seatZ;
        pax.buckled = true;
        pax.bounceY = 0;
        pax.bubbleText = "遵命！马上坐好！";
        pax.bubbleTimer = 2.6;
      }
    }
    world.emitEvent("megaphone", `📣 大喇叭怒吼：“ALL PASSENGERS BUCKLE UP!”（震慑 ${calmed} 人坐好）`);
    return { ok: true, message: `大喇叭生效，${calmed} 人乖乖坐好！` };
  }

  return { ok: false, message: "此物品不可直接使用" };
}
