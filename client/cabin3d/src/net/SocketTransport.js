/** Cloud V1 adapter. Server snapshots remain authoritative. */
import {normalizeShiftState,validateShiftLayout,SHIFT_ACTIONS} from "./ShiftState.js";
import { BaseTransport } from "./Transport.js";
import { normalizeCoopState } from "./CoopState.js";
import { normalizeFlightState, FLIGHT_ACTIONS } from "./FlightState.js";
import { normalizeMaintenanceState, validateMaintenanceLayout, MAINTENANCE_ACTIONS } from "./MaintenanceState.js";

const REASONS = { replaced: "账号已在其他窗口进入机舱，请每人使用独立账号", access_denied: "登录或房间权限已失效，请返回机组室", unavailable: "认证服务暂不可用，请稍后重试" };
const STEP = 0.05;

export class SocketTransport extends BaseTransport {
  constructor(cabinConfig, gameConfig, options = {}) {
    super();
    this.cabinConfig = cabinConfig;
    this.gameConfig = gameConfig;
    this.connectTimeoutMs = options.connectTimeoutMs ?? 8000;
    this.ticketTimeoutMs = options.ticketTimeoutMs ?? 20000;
    this.selfId = cabinConfig.self;
    this.protocol = cabinConfig.protocol ?? (cabinConfig.mode === "cloud-flight" ? 2 : 1);
    if ([3,4,5].includes(this.protocol) && cabinConfig.mode !== "cloud-flight") throw new Error("实验房配置不兼容");
    if (![1, 2, 3, 4, 5].includes(this.protocol) || (cabinConfig.mode && cabinConfig.mode !== (this.protocol !== 1 ? "cloud-flight" : "cloud-training"))) throw new Error("房间与客户端版本不兼容");
    this.nextActionId = 1;
    this.pendingActions = new Map();
    this.ws = null;
    this.ended = false;
    this.welcomed = false;
    this.lastSnapshot = null;
    this.pending = [];
    this.predicted = null;
    this.rendered = new Map();
  }

  _status(label, connected = false, extra = {}) {
    this._emitStatus({ mode: "cloud", connected, label, latencyMs: null, ...extra });
  }

  async connect() {
    if (this.ws || this.ticketController) throw new Error("请刷新页面后重新连接");
    this._status("正在申请登机票据…", false, { startupStage: "ticket" });
    this.ticketController = new AbortController();
    const timer = setTimeout(() => this.ticketController.abort(), this.ticketTimeoutMs);
    let credentials;
    try {
      const csrf = document.querySelector("#session-form input[name=csrfmiddlewaretoken]")?.value;
      if (!csrf) throw new Error("缺少登录验证信息，请返回机组室");
      const res = await fetch(this.cabinConfig.ticketUrl, {
        method: "POST", credentials: "same-origin", redirect: "error",
        headers: { "X-CSRFToken": csrf }, signal: this.ticketController.signal,
      });
      if (!res.ok) throw new Error(`登机验证失败 (${res.status})，请返回机组室重试`);
      credentials = await res.json();
      if (credentials.protocol !== this.protocol || typeof credentials.ticket !== "string") throw new Error("联机版本不兼容，请刷新页面");
    } catch (error) {
      this.ended = true;
      const message = error.name === "AbortError" ? "登机验证超时，请重试" : error.message;
      this._status(message);
      throw new Error(message);
    } finally { clearTimeout(timer); }
    if (this.ended) throw new Error("连接已取消");

    return new Promise((resolve, reject) => {
      let settled = false;
      const fail = (message) => {
        if (settled) return;
        settled = true;
        this.ended = true;
        this._clearTimers();
        this._status(message);
        this.ws?.close();
        reject(new Error(message));
      };
      this.cancelConnect = () => fail("连接已取消");
      this.connectTimer = setTimeout(() => fail("机舱握手超时，请重试"), this.connectTimeoutMs);
      const scheme = location.protocol === "https:" ? "wss:" : "ws:";
      this._status("正在建立联机连接…", false, { startupStage: "socket" });
      this.ws = new WebSocket(`${scheme}//${location.host}${this.cabinConfig.socketPath}`);
      this.ws.onopen = () => {
        if (this.ended) return;
        this._status("正在连接同舱机组…", false, { startupStage: "handshake" });
        this.ws.send(JSON.stringify({ type: "hello", protocol: this.protocol, ticket: credentials.ticket }));
      };
      this.ws.onmessage = ({ data }) => {
        let msg;
        try { msg = JSON.parse(data); } catch { return; }
        if (!msg || typeof msg !== "object" || this.ended) return;
        if (msg.type === "session_end") {
          this.endReason = msg.reason || "ended";
          const label = REASONS[this.endReason] || "本次连接已结束，请返回机组室";
          if (!settled) { fail(label); return; }
          this.ended = true;
          this._clearTimers();
          this.pending = [];
          this._status(label, false, { terminal: true, reason: this.endReason });
          this.ws.close();
          return;
        }
        if (msg.type === "welcome" && !settled) {
          if (msg.protocol !== this.protocol || msg.self !== this.selfId || !msg.layout || !Array.isArray(msg.state?.players) || !Array.isArray(msg.state?.items)) {
            fail("机舱数据或版本不兼容，请刷新重试"); return;
          }
          if ([4,5].includes(this.protocol)) {
            try { (this.protocol===5?validateShiftLayout:validateMaintenanceLayout)(msg.layout); }
            catch (error) { fail(error.message); return; }
          }
          this.layout = msg.layout;
          try { this._acceptState(msg.state); }
          catch (error) { fail(error.message); return; }
          this.welcomed = true;
          settled = true;
          clearTimeout(this.connectTimer);
          this._status(this._roomLabel(), true);
          this._startPing();
          resolve({ selfId: this.selfId, layout: this.layout, protocol: this.protocol });
          return;
        }
        if (!this.welcomed) return;
        if (msg.type === "state" && Array.isArray(msg.players) && Array.isArray(msg.items)) {
          try { this._acceptState(msg); }
          catch (error) { this._status(error.message); this.disconnect(); }
        }
        else if (msg.type === "result") {
          if (this.protocol === 1 || msg.actionId === null) this._emitResult(msg);
          else {
            const pending = this.pendingActions.get(msg.actionId);
            if (pending && pending.runId === msg.runId && pending.type === msg.actionType) {
              this.pendingActions.delete(msg.actionId); this._emitResult(msg);
            }
          }
        }
        else if (msg.type === "pong" && msg.time === this.pingSentAt) {
          this._status(this._roomLabel(), true, { latencyMs: Math.max(0, Math.round(performance.now() - msg.time)) });
        }
      };
      this.ws.onerror = () => { if (!settled) fail("机舱连接失败，请重试"); };
      this.ws.onclose = () => {
        this._clearTimers();
        if (!settled) { fail("连接在登机完成前中断，请重试"); return; }
        this.ended = true;
        this.pending = [];
        if (!this.endReason) this._status("连接已断开，点击重新连接");
      };
    });
  }

  _clearTimers() { clearTimeout(this.connectTimer); clearInterval(this.pingTimer); }
  _roomLabel() { return `${this.protocol === 5 ? "合作短航班" : this.protocol === 4 ? "维修实验" : this.protocol === 3 ? "配餐实验" : this.protocol === 2 ? "短途航班" : "云端训练"} · 房间 ${this.cabinConfig.code}`; }

  _startPing() {
    const ping = () => {
      if (this.ended) return;
      if (performance.now() - this.lastStateAt > 8000) {
        this.endReason = "stale";
        this._status("同步超时，已暂停操作，请重新连接");
        this.disconnect();
        return;
      }
      this.pingSentAt = performance.now();
      this._send({ type: "ping", time: this.pingSentAt });
    };
    ping();
    this.pingTimer = setInterval(ping, 3000);
  }

  _send(packet) {
    if (this.ended || !this.welcomed || this.ws?.readyState !== WebSocket.OPEN || this.ws.bufferedAmount >= 32768) return false;
    this.ws.send(JSON.stringify(packet));
    return true;
  }

  canSendInput() { return !this.ended && this.welcomed && performance.now() - this.lastStateAt < 1200; }

  sendInput(packet) {
    if (!this.canSendInput()) return false;
    const command = { type: "input", seq: packet.seq, forward: packet.forward ?? 0, strafe: packet.strafe ?? 0, yaw: packet.yaw ?? 0, pitch: packet.pitch ?? 0 };
    if (this.protocol !== 1) Object.assign(command, { runId: this.lastSnapshot.runId,
      pilotThrottle: packet.pilotThrottle ?? 0, pilotPitch: packet.pilotPitch ?? 0,
      pilotRoll: packet.pilotRoll ?? 0, pilotBrake: packet.pilotBrake ?? false });
    if (!this._send(command)) return false;
    this.pending.push(command);
    if (this.pending.length > 100) this.pending.shift();
    this._predict(this.predicted, command);
    return true;
  }

  sendAction(packet) {
    if (!this.canSendInput()) return false;
    if (this.protocol !== 1) {
      if (!(this.protocol === 5 ? SHIFT_ACTIONS : this.protocol === 4 ? MAINTENANCE_ACTIONS : FLIGHT_ACTIONS).has(packet.type) || !this.lastSnapshot.capabilities.actions.includes(packet.type)
          || this.pendingActions.size >= 64 || this.nextActionId >= 2**31) return false;
      const command = { type: packet.type, actionId: this.nextActionId, runId: this.lastSnapshot.runId };
      if (packet.type === "grab") { if (typeof packet.item !== "string") return false; command.item = packet.item; }
      if (packet.type === "give") { if (!Number.isInteger(packet.target)) return false; command.target = packet.target; }
      if (packet.type === "serve_passenger") { if (typeof packet.targetId !== "string") return false; command.targetId = packet.targetId; }
      if (packet.type === "repair_hazard") { if (typeof packet.hazardId !== "string" || packet.hazardId.length < 1 || packet.hazardId.length > 64) return false; command.hazardId = packet.hazardId; }
      if (!this._send(command)) return false;
      this.pendingActions.set(command.actionId, command); this.nextActionId++; return true;
    }
    if (packet.type === "grab" && typeof packet.item === "string") return this._send({ type: "grab", item: packet.item });
    if (packet.type === "drop") return this._send({ type: "drop" });
    if (packet.type === "give" && Number.isInteger(packet.target)) return this._send({ type: "give", target: packet.target });
    return false;
  }

  _acceptState(raw) {
    if (this.protocol !== 1 && this.lastSnapshot && raw.runId !== this.lastSnapshot.runId) {
      this.pending = []; this.rendered.clear(); this.pendingActions.clear();
    }
    this.lastStateAt = performance.now();
    this.lastSnapshot = this._normalizeState(raw);
    const self = this.lastSnapshot.players.find((p) => p.id === this.selfId);
    if (self) {
      this.predicted = { x: self.x, z: self.z };
      this.pending = this.pending.filter((command) => command.seq > self.ack);
      for (const command of this.pending) this._predict(this.predicted, command);
    }
    this._emitState(this.lastSnapshot);
  }

  _predict(pos, command) {
    if (!pos || !this.layout) return;
    if (this.protocol !== 1 && this.lastSnapshot?.players.find((p) => p.id === this.selfId)?.piloting) return;
    const L = this.layout, radius = L.radius;
    const walkable = (x, z) => {
      if (Math.abs(x) > L.width / 2 - radius - 0.06 || Math.abs(z) > L.length / 2 - radius - 0.16) return false;
      for (const b of L.colliders) {
        const nx = Math.max(b.x - b.width / 2, Math.min(x, b.x + b.width / 2));
        const nz = Math.max(b.z - b.depth / 2, Math.min(z, b.z + b.depth / 2));
        if ((x - nx) ** 2 + (z - nz) ** 2 < radius ** 2) return false;
      }
      return !this.lastSnapshot.players.some((p) => p.id !== this.selfId && (x - p.x) ** 2 + (z - p.z) ** 2 < (radius * 2) ** 2);
    };
    const speed = L.speed * STEP / Math.max(1, Math.hypot(command.forward, command.strafe));
    const dx = (-Math.sin(command.yaw) * command.forward + Math.cos(command.yaw) * command.strafe) * speed;
    const dz = (-Math.cos(command.yaw) * command.forward - Math.sin(command.yaw) * command.strafe) * speed;
    if (walkable(pos.x + dx, pos.z)) pos.x += dx;
    if (walkable(pos.x, pos.z + dz)) pos.z += dz;
  }

  getRenderState(dt, view) {
    if (!this.lastSnapshot) return null;
    const players = this.lastSnapshot.players.map((p) => {
      const target = p.id === this.selfId ? this.predicted || p : p;
      let smooth = this.rendered.get(p.id);
      if (!smooth || Math.hypot(smooth.x - target.x, smooth.z - target.z) > 1.5) smooth = { x: target.x, z: target.z };
      const blend = Math.min(1, dt * 18);
      smooth.x += (target.x - smooth.x) * blend;
      smooth.z += (target.z - smooth.z) * blend;
      this.rendered.set(p.id, smooth);
      return { ...p, ...smooth, ...(p.id === this.selfId && view ? { yaw: view.yaw, pitch: view.pitch } : {}) };
    });
    for (const id of this.rendered.keys()) if (!players.some((p) => p.id === id)) this.rendered.delete(id);
    return { ...this.lastSnapshot, players };
  }

  getInteractionHint(view = null) {
    if (!this.canSendInput() || !this.lastSnapshot) return null;
    const self = this.lastSnapshot.players.find((p) => p.id === this.selfId);
    if (!self) return null;
    const yaw = view?.yaw ?? self.yaw;
    const facing = (o, reach) => {
      const dx = o.x - self.x, dz = o.z - self.z, distance = Math.hypot(dx, dz);
      return distance <= reach && (distance < 0.2 || (-Math.sin(yaw) * dx - Math.cos(yaw) * dz) / distance >= 0.25);
    };
    if (self.held) {
      const target = this.lastSnapshot.players.filter((p) => p.id !== self.id && p.connected && !p.held && facing(p, 1.7))
        .sort((a, b) => Math.hypot(a.x - self.x, a.z - self.z) - Math.hypot(b.x - self.x, b.z - self.z))[0];
      return target ? { type: "give", target: target.id, label: `按 [G] 递给 ${target.name}` } : null;
    }
    const item = this.lastSnapshot.items.filter((it) => it.owner === null && facing(it, 1.85))
      .sort((a, b) => Math.hypot(a.x - self.x, a.z - self.z) - Math.hypot(b.x - self.x, b.z - self.z))[0];
    return item ? { type: "grab", item: item.id, label: `按 [E] 拿起 ${item.name}` } : null;
  }

  _normalizeState(raw) {
    if (this.protocol === 5) return normalizeShiftState(raw);
    if (this.protocol === 4) return normalizeMaintenanceState(raw);
    if (this.protocol === 3) return normalizeCoopState(raw);
    if (this.protocol === 2) return normalizeFlightState(raw);
    if (!raw || raw.flight) return raw;

    const defaultRoute = this.gameConfig?.routes?.airports?.[0] || {
      id: "flatville",
      name: "云端联机测试机舱",
      shortName: "Cloud Cabin",
      skyTheme: "sunny",
      distanceKm: 24,
      runwayLengthM: 920,
      mountainHeightM: 0,
    };

    const items = (raw.items || []).map((it) => ({
      kind: it.kind || it.id || "pillow",
      category: it.category || "tool",
      color: it.color || "#facc15",
      ...it,
    }));

    const players = (raw.players || []).map((p) => ({
      y: 0,
      zone: "cabin",
      piloting: false,
      overboard: false,
      crouching: false,
      isBot: false,
      arrestedTimer: 0,
      slapStunTimer: 0,
      ...p,
    }));

    return {
      type: "state",
      epoch: raw.epoch || "",
      tick: raw.tick || 0,
      phase: "boarding",
      day: 1,
      cycleFlight: 1,
      bankCash: 0,
      quota: this.gameConfig?.routes?.quotas?.[0] || 1500,
      currentAirport: defaultRoute.name,
      routeChoices: [],
      route: defaultRoute,
      microwave: { state: "idle", timer: 0 },
      flight: {
        doorOpen: false,
        roofHatchOpen: false,
        roofHatchOpenSec: 0,
        roofHatchTorn: false,
        throttle: 0,
        boost: false,
        braking: false,
        speedKmh: 0,
        altitudeM: 0,
        verticalSpeedMps: 0,
        pitchDeg: 0,
        rollDeg: 0,
        headingOffsetKm: 0,
        distanceRemainingKm: defaultRoute.distanceKm,
        totalDistanceKm: defaultRoute.distanceKm,
        runwayLengthM: defaultRoute.runwayLengthM,
        runwayPosM: 0,
        brakeZoneStartM: 110,
        brakeZoneEndM: 760,
        bellyLanding: false,
        fuel: 100,
        hull: 100,
        autopilot: false,
        gearDown: true,
        flapsDown: false,
        seatbeltSign: true,
        powerOn: true,
        turbulence: 0,
        skyHazard: null,
        warning: null,
        elapsedSec: (raw.tick || 0) * 0.05,
        report: null,
      },
      players,
      items,
      passengers: [],
      hazards: [],
      projectiles: [],
      transfers: raw.transfers || 0,
      revision: raw.revision || 0,
      events: [],
    };
  }

  disconnect() {
    this.ended = true;
    this.pending = [];
    this.pendingActions.clear();
    this._clearTimers();
    this.ticketController?.abort();
    this.cancelConnect?.();
    if (this.ws && this.ws.readyState < WebSocket.CLOSING) this.ws.close();
  }
}
