/**
 * Authoritative FlightWorld container.
 * Coordinates all pure simulation subsystems and exposes clean command/snapshot APIs.
 */

import { createRng } from "./rng.js";
import { clamp, facing, movePlayer, stepProjectiles, walkableCabin } from "./physics.js";
import {
  createFlightState,
  stepFlight,
  toggleAutopilot,
  toggleFlaps,
  toggleGear,
  triggerCabinAnnouncement,
} from "./flightSystem.js";
import {
  bucklePassenger,
  servePassenger,
  slapTarget,
  spawnPassengers,
  stepPassengers,
  tapePassenger,
  useSpecialTool,
} from "./passengerSystem.js";
import {
  createMicrowaveState,
  fixHazard,
  interactMicrowave,
  spawnHazard,
  stepHazards,
} from "./hazardSystem.js";
import { stepAiCrew } from "./aiCrewSystem.js";

export class FlightWorld {
  constructor(config, seed = Date.now() & 0xffffffff) {
    this.config = config;
    this.rng = createRng(seed);
    this.epoch = Math.floor(this.rng.next() * 1e9).toString(16);
    this.tick = 0;
    this.revision = 0;
    this.transfers = 0;

    this.players = new Map();
    this.items = new Map();
    this.passengers = [];
    this.hazards = [];
    this.projectiles = [];
    this.events = [];

    this.phase = "briefing"; // briefing | boarding | takeoff | cruise | approach | debrief
    this.day = 1;
    this.cycleIndex = 0;
    this.cycleFlight = 0; // 1..3 inside a cycle
    this.bankCash = 0;
    this.quota = config.routes.quotas[0];
    this.currentAirport = config.routes.startAirport;
    this.routeChoices = this._rollRouteChoices();
    this.route = this.routeChoices[0];
    this.aiCrewEnabled = true;

    this.microwave = createMicrowaveState();
    this.flight = createFlightState(this.route, this.day, 1, this.currentAirport);
    this._resetItems();
  }

  _rollRouteChoices() {
    const all = this.config.routes.airports;
    // Always offer 1 easier, 1 medium, 1 spicy route (avoiding currentAirport if possible)
    const candidates = all.filter((a) => a.name !== this.currentAirport);
    const pool = candidates.length >= 3 ? candidates : all;
    const sorted = [...pool].sort((a, b) => a.danger - b.danger);
    const easy = sorted[0];
    const mid = sorted[Math.floor(sorted.length / 2)];
    const hard = sorted[sorted.length - 1];
    return [easy, mid, hard].map((a) => ({ ...a }));
  }

  _resetItems() {
    this.items.clear();
    for (const item of this.config.items.items) {
      this.items.set(item.id, {
        ...item,
        owner: null,
        homeX: item.x,
        homeY: item.y,
        homeZ: item.z,
      });
    }
  }

  emitEvent(sound, toast = null, pos = null) {
    this.events.push({ sound, toast, pos, tick: this.tick });
    if (this.events.length > 24) this.events.shift();
  }

  spawnSpecificHazard(kind, x = null, z = null) {
    return spawnHazard(this, kind, x, z);
  }

  attachPlayer(id, name, isBot = false) {
    if (this.players.has(id)) {
      const p = this.players.get(id);
      p.connected = true;
      return p;
    }
    const spawns = this.config.layout.spawns;
    const [sx, sz] = spawns[this.players.size % spawns.length];
    const player = {
      id,
      name,
      isBot,
      x: sx,
      y: 0,
      z: sz,
      yaw: 0,
      pitch: 0,
      forward: 0,
      strafe: 0,
      crouching: false,
      pilotThrottle: 0,
      pilotPitch: 0,
      pilotRoll: 0,
      pilotBoost: false,
      pilotBrake: false,
      seq: 0,
      ack: 0,
      connected: true,
      held: null,
      colour: id % this.config.layout.crewPalette.length,
      zone: "cabin", // cabin | roof
      piloting: false,
      overboard: false,
      arrestedTimer: 0,
      slapCooldown: 0,
      slapStunTimer: 0,
      toolCooldown: 0,
      botCooldown: 0,
    };
    this.players.set(id, player);
    return player;
  }

  detachPlayer(id) {
    const p = this.players.get(id);
    if (!p) return;
    p.connected = false;
    p.piloting = false;
    if (p.held) this.performAction(id, { type: "drop" });
  }

  startRoute(routeId, aiCrewEnabled = true) {
    const found =
      this.routeChoices.find((r) => r.id === routeId) ||
      this.config.routes.airportsById[routeId] ||
      this.routeChoices[0];
    this.route = { ...found };
    this.aiCrewEnabled = aiCrewEnabled;
    this.cycleFlight = Math.min(this.config.routes.flightsPerCycle, this.cycleFlight + 1);
    this.phase = "boarding";
    this.hazards = [];
    this.projectiles = [];
    this.microwave = createMicrowaveState();
    this.flight = createFlightState(this.route, this.day, this.cycleFlight, this.currentAirport);
    this._resetItems();

    // Place crew in rear cabin
    let idx = 0;
    const spawns = this.config.layout.spawns;
    for (const p of this.players.values()) {
      const [sx, sz] = spawns[idx % spawns.length];
      p.x = sx;
      p.y = 0;
      p.z = sz;
      p.yaw = 0;
      p.pitch = 0;
      p.held = null;
      p.zone = "cabin";
      p.piloting = false;
      p.overboard = false;
      p.arrestedTimer = 0;
      idx++;
    }

    if (aiCrewEnabled && !this.players.has(99)) {
      this.attachPlayer(99, "AI副乘 · 小航", true);
    } else if (!aiCrewEnabled && this.players.has(99)) {
      this.players.delete(99);
    }

    this.passengers = spawnPassengers(this);
    this.emitEvent(
      "chime",
      `第 ${this.cycleFlight}/3 趟：飞往 ${this.route.shortName}！预付货运 +$${this.route.upfrontFreight} 已入账，快关舱门起飞！`
    );
    this.revision++;
  }

  continueFromDebrief() {
    if (this.phase !== "debrief") return;
    const r = this.flight.report;
    if (r && r.cycleEnded) {
      if (r.quotaMet) {
        this.cycleIndex += 1;
        const quotas = this.config.routes.quotas;
        this.quota =
          this.cycleIndex < quotas.length
            ? quotas[this.cycleIndex]
            : Math.round(this.quota * 1.45);
        this.cycleFlight = 0;
        this.day += 1;
        this.emitEvent("success", `恭喜达成配额！晋级下一周期，新目标 $${this.quota}！`);
      } else {
        // Missed quota -> back to Day 1!
        this.day = 1;
        this.cycleIndex = 0;
        this.cycleFlight = 0;
        this.bankCash = 0;
        this.quota = this.config.routes.quotas[0];
        this.currentAirport = this.config.routes.startAirport;
        this.emitEvent("error", "未完成周期配额，Trash Jets 破产重组！回到 Day 1！");
      }
    } else {
      this.day += 1;
    }
    this.routeChoices = this._rollRouteChoices();
    this.phase = "briefing";
    this.revision++;
  }

  applyInput(userId, packet) {
    const p = this.players.get(userId);
    if (!p) return false;
    p.seq = packet.seq ?? p.seq + 1;
    if (typeof packet.yaw === "number" && Number.isFinite(packet.yaw)) p.yaw = packet.yaw;
    if (typeof packet.pitch === "number" && Number.isFinite(packet.pitch)) {
      p.pitch = clamp(packet.pitch, -1.28, 1.28);
    }
    p.forward = clamp(packet.forward ?? 0, -1, 1);
    p.strafe = clamp(packet.strafe ?? 0, -1, 1);
    p.crouching = Boolean(packet.crouching);
    p.pilotThrottle = clamp(packet.pilotThrottle ?? 0, -1, 1);
    p.pilotPitch = clamp(packet.pilotPitch ?? 0, -1, 1);
    p.pilotRoll = clamp(packet.pilotRoll ?? 0, -1, 1);
    p.pilotBoost = Boolean(packet.pilotBoost);
    p.pilotBrake = Boolean(packet.pilotBrake);
    return true;
  }

  getBestInteraction(userId) {
    const p = this.players.get(userId);
    if (!p || p.overboard) return null;
    if (p.arrestedTimer > 0) {
      return { type: "hint", label: `你被便衣空警拷住了！剩余 ${p.arrestedTimer.toFixed(1)} 秒` };
    }
    if (p.piloting) {
      if (this.phase === "rollout") {
        return {
          type: "leave_cockpit",
          label: "🛑 跑道滑行中！按住 [Ctrl / Space] 刹车停在绿色区域 · [A/D] 微调方向",
        };
      }
      return {
        type: "leave_cockpit",
        label: "[E] 离座 · [Shift/Ctrl] 油门 · [W/S/A/D] 姿态 · [P] 自动驾驶 · [L] 起落架 · [F] 襟翼 · [B] 广播",
      };
    }

    const st = this.config.layout.stations;
    const reach = this.config.layout.reach;
    const heldItem = p.held ? this.items.get(p.held) : null;
    let fallbackHint = null;
    const setHint = (label) => {
      if (!fallbackHint) fallbackHint = { type: "hint", label };
    };

    // Helper: find best aimed grabbable item (supports looking down at aisle floor!)
    const findBestGrab = () => {
      if (p.held || p.zone !== "cabin") return null;
      const itemReach = Math.max(reach, 2.65);
      const fwdX = -Math.sin(p.yaw);
      const fwdZ = -Math.cos(p.yaw);
      let best = null;
      let bestScore = Infinity;
      for (const item of this.items.values()) {
        if (item.owner !== null) continue;
        const dx = item.x - p.x;
        const dz = item.z - p.z;
        const d = Math.hypot(dx, dz);
        if (d > itemReach) continue;
        const dot = d < 0.05 ? 1 : (fwdX * dx + fwdZ * dz) / d;
        // Generous feet-range pickup so aisle floor tools are always grabbable
        if (d >= 0.95 && dot < 0.12) continue;
        const score = d - dot * 1.45;
        if (score < bestScore) {
          bestScore = score;
          best = { item, d, dot };
        }
      }
      return best;
    };

    const bestGrab = findBestGrab();

    // 1. Active hazards in same zone (only return early when player CAN actually fix it!)
    for (const h of this.hazards) {
      if (h.zone !== p.zone) continue;
      if (facing(p, h.x, h.z, 2.45)) {
        if (h.tool === null || heldItem?.kind === h.tool) {
          return { type: "fix_hazard", targetId: h.id, label: `按 [E] 处理：${h.label}` };
        }
        setHint(`需手持【${h.toolLabel}】处理 ${h.label}`);
      }
    }

    // 1b. If player is empty-handed and looking down at / aiming straight at a nearby floor/counter item,
    // let them grab it immediately so adjacent passengers or stains never block tool pickup!
    if (bestGrab && (p.pitch < -0.32 || (bestGrab.dot > 0.72 && bestGrab.d < 1.85))) {
      return { type: "grab", item: bestGrab.item.id, label: `按 [E] 拿起 ${bestGrab.item.name}` };
    }

    // 2. Roof hatch (climb up / down or close hatch)
    if (facing(p, st.roofHatch.x, st.roofHatch.z, st.roofHatch.reach)) {
      if (p.zone === "roof") {
        return { type: "toggle_roof", label: "按 [E] 爬回客舱内部" };
      }
      return {
        type: "toggle_roof",
        label: this.flight.roofHatchOpen
          ? "按 [E] 爬上机顶/机翼检修（[F] 关闭舱盖防风撕）"
          : "按 [E] 打开舱盖并爬上机顶/机翼",
      };
    }

    if (p.zone === "roof") {
      return fallbackHint || { type: "hint", label: "按住 [C] 蹲下防侧风吹飞 · 沿机身/机翼走到红标故障处维修" };
    }

    // 3. Pilot seat
    if (facing(p, st.pilotSeat.x, st.pilotSeat.z, st.pilotSeat.reach)) {
      return { type: "enter_cockpit", label: "按 [E] 坐上驾驶位控制飞机" };
    }

    // 4. Cabin door
    if (facing(p, st.cabinDoor.x, st.cabinDoor.z, st.cabinDoor.reach)) {
      return {
        type: "toggle_door",
        label: this.flight.doorOpen ? "按 [E] 关闭登机舱门" : "按 [E] 打开登机舱门",
      };
    }

    // 5. Microwave
    if (facing(p, st.microwave.x, st.microwave.z, st.microwave.reach)) {
      if (this.microwave.state === "ready") {
        return { type: "microwave", label: "按 [E] 取出热腾腾的【热航空餐】！" };
      }
      if (this.microwave.state === "cooking") {
        const left = Math.max(0, this.config.items.microwave.cookSeconds - this.microwave.timer);
        setHint(`微波炉加热中… 剩余 ${left.toFixed(1)}s`);
      } else if (heldItem?.kind === "frozen_meal") {
        return { type: "microwave", label: "按 [E] 将冷冻航空餐放入微波炉 (7s)" };
      }
    }

    // 6. Passengers (serve, tape, buckle, or slap hint)
    for (const pax of this.passengers) {
      if (pax.lost) continue;
      if (facing(p, pax.x, pax.z, 2.05)) {
        if (pax.need && heldItem && heldItem.kind === pax.need.kind) {
          return {
            type: "serve_passenger",
            targetId: pax.id,
            label: `按 [E] 给 ${pax.seatLabel} ${pax.name} 送上 ${pax.need.label} (+$${pax.need.reward})`,
          };
        }
        if (heldItem?.kind === "duct_tape" && !pax.taped) {
          return {
            type: "tape_passenger",
            targetId: pax.id,
            label: `按 [E] 用银色胶带把 ${pax.seatLabel} ${pax.name} 缠死在座位上`,
          };
        }
        if (!pax.buckled || pax.wandering) {
          return {
            type: "buckle_passenger",
            targetId: pax.id,
            label: `按 [E] 为 ${pax.seatLabel} ${pax.name} 系紧安全带 (+$20)`,
          };
        }
        if (pax.stolenCash > 0) {
          setHint(`${pax.seatLabel} 鬼祟乘客藏了 $${pax.stolenCash}！按 [R] 扇他巴掌追回！`);
        }
      }
    }

    // 7. Give item to teammate
    if (p.held) {
      for (const other of this.players.values()) {
        if (
          other.id !== p.id &&
          !other.held &&
          other.zone === p.zone &&
          !other.overboard &&
          facing(p, other.x, other.z, this.config.layout.giveReach)
        ) {
          return {
            type: "give",
            target: other.id,
            label: `按 [G] 把 ${heldItem.name} 递给 ${other.name}`,
          };
        }
      }
    }

    // 8. Grab item from counter/floor (always takes precedence over passive hints!)
    if (bestGrab) {
      return { type: "grab", item: bestGrab.item.id, label: `按 [E] 拿起 ${bestGrab.item.name}` };
    }

    return fallbackHint;
  }

  performAction(userId, packet) {
    const p = this.players.get(userId);
    if (!p) return { ok: false, message: "玩家不在机舱" };
    const type = packet.type;

    if (type === "start_route") {
      this.startRoute(packet.routeId, packet.aiCrewEnabled ?? this.aiCrewEnabled);
      return { ok: true, message: "航线已开启" };
    }
    if (type === "continue_debrief") {
      this.continueFromDebrief();
      return { ok: true, message: "进入下一阶段" };
    }
    if (p.overboard) return { ok: false, message: "你已掉出机外，观战至本趟降落！" };
    if (p.arrestedTimer > 0) return { ok: false, message: "被空警拷住中，暂时动弹不得！" };

    if (type === "toggle_autopilot") return toggleAutopilot(this, p);
    if (type === "toggle_gear") return toggleGear(this, p);
    if (type === "toggle_flaps") return toggleFlaps(this, p);
    if (type === "pa_announce") return triggerCabinAnnouncement(this, p);
    if (type === "slap") return slapTarget(this, p);
    if (type === "use_tool") return useSpecialTool(this, p);

    if (type === "enter_cockpit") {
      if (Array.from(this.players.values()).some((o) => o.id !== p.id && o.piloting)) {
        return { ok: false, message: "驾驶位已有人就座！" };
      }
      const seat = this.config.layout.stations.pilotSeat;
      p.piloting = true;
      p.x = seat.x;
      p.z = seat.z;
      p.yaw = 0;
      p.pitch = -0.04;
      return { ok: true, message: "已就座驾驶位！Shift 加速，S 抬轮，P 自动驾驶" };
    }

    if (type === "leave_cockpit") {
      p.piloting = false;
      p.x = 0;
      p.z = -5.65;
      return { ok: true, message: "已离开驾驶位" };
    }

    if (type === "toggle_door") {
      this.flight.doorOpen = !this.flight.doorOpen;
      this.emitEvent("thud", this.flight.doorOpen ? "登机舱门已打开！" : "登机舱门已锁闭！");
      return { ok: true, message: this.flight.doorOpen ? "舱门已打开" : "舱门已锁闭" };
    }

    if (type === "close_roof_hatch") {
      if (this.flight.roofHatchTorn) return { ok: false, message: "舱盖已被狂风撕飞了！" };
      this.flight.roofHatchOpen = false;
      this.flight.roofHatchOpenSec = 0;
      this.emitEvent("click", "已随手关闭机顶舱盖！");
      return { ok: true, message: "机顶舱盖已关闭" };
    }

    if (type === "toggle_roof") {
      if (p.zone === "cabin") {
        this.flight.roofHatchOpen = true;
        p.zone = "roof";
        p.x = 0;
        p.z = 5.4;
        p.y = this.config.layout.roofBounds.y;
        this.emitEvent("whoosh", "已爬上机顶！按 [F] 随手关舱盖，按住 [C] 蹲下防侧风！");
      } else {
        p.zone = "cabin";
        p.x = 0;
        p.z = 6.0;
        p.y = 0;
        if (!this.flight.roofHatchTorn) this.flight.roofHatchOpen = false;
        this.emitEvent("click", "已安全爬回客舱并顺手关好舱盖！");
      }
      return { ok: true, message: p.zone === "roof" ? "到达机顶" : "返回客舱" };
    }

    if (type === "microwave") return interactMicrowave(this, p);
    if (type === "serve_passenger") return servePassenger(this, p, packet.targetId);
    if (type === "buckle_passenger") return bucklePassenger(this, p, packet.targetId);
    if (type === "tape_passenger") return tapePassenger(this, p, packet.targetId);
    if (type === "fix_hazard") return fixHazard(this, p, packet.targetId);

    if (type === "grab") {
      if (p.held) return { ok: false, message: "双手已经拿着东西了" };
      const item = this.items.get(packet.item);
      if (!item || item.owner !== null) return { ok: false, message: "物品已被拿走" };
      if (item.infinite) {
        const instId = `${item.id}_${this.tick}_${userId}`;
        this.items.set(instId, { ...item, id: instId, infinite: false, owner: userId });
        p.held = instId;
      } else {
        item.owner = userId;
        p.held = item.id;
      }
      this.emitEvent("pickup");
      this.revision++;
      return { ok: true, message: `拿起了 ${item.name}` };
    }

    if (type === "drop") {
      if (!p.held) return { ok: false, message: "手里没有物品" };
      const item = this.items.get(p.held);
      if (item) {
        const dx = p.x - Math.sin(p.yaw) * 0.68;
        const dz = p.z - Math.cos(p.yaw) * 0.68;
        let placedOnCounter = null;
        if (p.zone === "cabin") {
          for (const c of this.config.layout.counters) {
            if (
              Math.abs(dx - c.x) <= c.width / 2 + 0.2 &&
              Math.abs(dz - c.z) <= c.depth / 2 + 0.2
            ) {
              placedOnCounter = c;
              break;
            }
          }
        }
        item.owner = null;
        if (placedOnCounter) {
          item.x = clamp(dx, placedOnCounter.x - placedOnCounter.width / 2 + 0.1, placedOnCounter.x + placedOnCounter.width / 2 - 0.1);
          item.y = placedOnCounter.height + 0.08;
          item.z = clamp(dz, placedOnCounter.z - placedOnCounter.depth / 2 + 0.1, placedOnCounter.z + placedOnCounter.depth / 2 - 0.1);
        } else if (p.zone === "cabin" && walkableCabin(dx, dz, this.config.layout)) {
          item.x = dx;
          item.y = 0.16;
          item.z = dz;
        } else if (p.zone === "cabin") {
          item.x = p.x;
          item.y = 0.16;
          item.z = p.z;
        } else {
          item.x = item.homeX;
          item.y = item.homeY;
          item.z = item.homeZ;
        }
        const looseService = Array.from(this.items.values()).filter(
          (it) => it.category === "service" && !it.infinite && it.owner === null
        );
        if (looseService.length > 18) {
          this.items.delete(looseService[0].id);
        }
        this.emitEvent("click", `已放下 ${item.name}`, { x: item.x, y: item.y, z: item.z });
      }
      p.held = null;
      this.revision++;
      return { ok: true, message: "物品已放下" };
    }

    if (type === "throw") {
      if (!p.held) return { ok: false, message: "手里没有可投掷物品" };
      const item = this.items.get(p.held);
      const power = clamp(packet.charge ?? 0.6, 0.25, 1.0) * 9.5;
      p.held = null;
      if (item) {
        item.owner = -1; // in-flight projectile
        this.projectiles.push({
          id: `proj_${this.tick}_${userId}`,
          kind: item.kind,
          itemId: item.id,
          ownerId: userId,
          zone: p.zone,
          x: p.x - Math.sin(p.yaw) * 0.45,
          y: p.y + 1.38,
          z: p.z - Math.cos(p.yaw) * 0.45,
          vx: -Math.sin(p.yaw) * Math.cos(p.pitch) * power,
          vy: Math.sin(p.pitch) * power + 2.4,
          vz: -Math.cos(p.yaw) * Math.cos(p.pitch) * power,
          age: 0,
        });
        this.emitEvent("whoosh", `抛出了 ${item.name}！`);
      }
      return { ok: true, message: "已投掷" };
    }

    if (type === "give") {
      const target = this.players.get(packet.target);
      if (!p.held) return { ok: false, message: "手里没有物品" };
      if (!target || target.id === userId || target.held || target.overboard) {
        return { ok: false, message: "队友暂时无法接收" };
      }
      const item = this.items.get(p.held);
      target.held = p.held;
      p.held = null;
      item.owner = target.id;
      this.transfers++;
      this.revision++;
      this.emitEvent("success", `已将 ${item.name} 递给 ${target.name}`);
      return { ok: true, message: `已递给 ${target.name}` };
    }

    return { ok: false, message: "未知操作" };
  }

  step() {
    this.tick++;
    const dt = this.config.layout.step;

    // 1. Cooldowns & AI Crew
    for (const p of this.players.values()) {
      if (p.slapCooldown > 0) p.slapCooldown = Math.max(0, p.slapCooldown - dt);
      if (p.slapStunTimer > 0) p.slapStunTimer = Math.max(0, p.slapStunTimer - dt);
      if (p.toolCooldown > 0) p.toolCooldown = Math.max(0, p.toolCooldown - dt);
      if (p.arrestedTimer > 0) p.arrestedTimer = Math.max(0, p.arrestedTimer - dt);
    }

    if (
      this.aiCrewEnabled &&
      this.players.has(99) &&
      this.phase !== "briefing" &&
      this.phase !== "debrief"
    ) {
      stepAiCrew(this, this.players.get(99), dt);
    }

    // 2. Player movement & roof overboard check
    const allPlayers = Array.from(this.players.values());
    for (const p of allPlayers) {
      const res = movePlayer(p, dt, this.config.layout, this.flight, allPlayers, this.tick);
      if (res.fellOff && !p.overboard) {
        p.overboard = true;
        if (p.held) this.performAction(p.id, { type: "drop" });
        this.emitEvent("alarm", `惨了！${p.name} 被高空狂风吹下机翼！进入外部观战视角直至落地！`);
      }
      p.ack = p.seq;
    }

    // 3. Thrown items & cork blaster projectiles
    stepProjectiles(this, dt);

    if (this.phase === "briefing" || this.phase === "debrief") return;

    // 4. Flight, Passengers, Hazards
    stepFlight(this, dt);
    if (this.phase !== "debrief") {
      stepPassengers(this, dt);
      stepHazards(this, dt);
    }
  }

  snapshot() {
    const outEvents = this.events.splice(0, this.events.length);
    return {
      type: "state",
      epoch: this.epoch,
      tick: this.tick,
      phase: this.phase,
      day: this.day,
      cycleFlight: this.cycleFlight,
      bankCash: this.bankCash,
      quota: this.quota,
      currentAirport: this.currentAirport,
      routeChoices: this.routeChoices,
      route: this.route,
      microwave: { ...this.microwave },
      flight: { ...this.flight },
      players: Array.from(this.players.values()).map((p) => ({
        id: p.id,
        name: p.name,
        isBot: p.isBot,
        x: Number(p.x.toFixed(4)),
        y: Number(p.y.toFixed(4)),
        z: Number(p.z.toFixed(4)),
        yaw: Number(p.yaw.toFixed(4)),
        pitch: Number(p.pitch.toFixed(4)),
        crouching: p.crouching,
        ack: p.ack,
        connected: p.connected,
        held: p.held,
        colour: p.colour,
        zone: p.zone,
        piloting: p.piloting,
        overboard: p.overboard,
        arrestedTimer: Number(p.arrestedTimer.toFixed(2)),
        slapStunTimer: Number(p.slapStunTimer.toFixed(2)),
        moving: Boolean(p.forward || p.strafe),
      })),
      items: Array.from(this.items.values()).map((it) => ({ ...it })),
      passengers: this.passengers.map((px) => ({ ...px, need: px.need ? { ...px.need } : null })),
      hazards: this.hazards.map((h) => ({ ...h })),
      projectiles: this.projectiles.map((pr) => ({ ...pr })),
      transfers: this.transfers,
      revision: this.revision,
      events: outEvents,
    };
  }
}
