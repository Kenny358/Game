/**
 * Safe DOM HUD Controller (uses textContent / structured element creation — zero raw HTML injection).
 *
 * Supports three explicit modes:
 * - "local" (default): Full standalone flight & cabin chaos HUD.
 * - "cloud-training": V1 multiplayer training HUD (room, connection, real RTT, online count,
 *   held item, grab/drop/give controls & authoritative server feedback; hides unsupported
 *   flight, quota, route, hazard, slap, and throw UI/copy).
 * - "cloud-flight": V2 minimal short-flight multiplayer HUD (1 route, 1 cockpit, hot-meal co-op,
 *   debrief + restart_flight).
 *
 * All DOM accesses are null-safe so simplified Django templates never throw on omitted elements.
 */

import { AircraftMinimap } from "./AircraftMinimap.js";
import { computeFlightReadouts } from "./FlightReadouts.js";
import { RouteProgressBar } from "./RouteProgressBar.js";
import {cockpitStatus,maintenancePresentation} from './MaintenancePresentation.js';

const QUALITY_STORAGE_KEY = "cabin_quality_mode";

function readSavedQuality() {
  try {
    return window.localStorage?.getItem(QUALITY_STORAGE_KEY) === "low" ? "low" : "high";
  } catch {
    return "high";
  }
}

function saveQuality(level) {
  try {
    window.localStorage?.setItem(QUALITY_STORAGE_KEY, level);
  } catch {
    // ignore storage errors in restricted environments
  }
}

export class HudController {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.el = {
      topBar: document.querySelector?.(".top-bar") ?? null,
      bottomDock: document.querySelector?.(".bottom-dock") ?? null,
      crosshair: document.querySelector?.(".crosshair") ?? null,
      quotaText: document.getElementById("quota-text"),
      netStatus: document.getElementById("net-status"),
      throttle: document.getElementById("m-throttle"),
      vs: document.getElementById("m-vs"),
      lat: document.getElementById("m-lat"),
      speed: document.getElementById("m-speed"),
      alt: document.getElementById("m-alt"),
      dist: document.getElementById("m-dist"),
      hull: document.getElementById("m-hull"),
      fuel: document.getElementById("m-fuel"),
      ap: document.getElementById("m-ap"),
      gear: document.getElementById("m-gear"),
      trRoom: document.getElementById("tr-room"),
      trOnline: document.getElementById("tr-online"),
      trRtt: document.getElementById("tr-rtt"),
      trTransfers: document.getElementById("tr-transfers"),
      sidePanelTitle: document.getElementById("side-panel-title"),
      taskList: document.getElementById("task-list"),
      warningBanner: document.getElementById("warning-banner"),
      prompt: document.getElementById("interaction-prompt"),
      toast: document.getElementById("toast"),
      heldItem: document.getElementById("held-item"),
      throwBar: document.getElementById("throw-bar"),
      throwFill: document.getElementById("throw-fill"),
      briefingOverlay: document.getElementById("briefing-overlay"),
      briefingSub: document.getElementById("briefing-sub"),
      routeGrid: document.getElementById("route-grid"),
      aiToggle: document.getElementById("ai-toggle"),
      debriefOverlay: document.getElementById("debrief-overlay"),
      receiptBox: document.getElementById("receipt-box"),
      continueBtn: document.getElementById("continue-btn"),
      helpOverlay: document.getElementById("help-overlay"),
      helpTitle: document.getElementById("help-title"),
      helpLocalBody: document.getElementById("help-local-body"),
      helpTrainingBody: document.getElementById("help-training-body"),
      helpCloudFlightBody: document.getElementById("help-cloud-flight-body"),
      minimapBtn: document.getElementById("minimap-btn"),
      qualityBtn: document.getElementById("quality-btn"),
      muteBtn: document.getElementById("mute-btn"),
      helpBtn: document.getElementById("help-btn"),
      closeHelpBtn: document.getElementById("close-help-btn"),
    };

    this.minimap = new AircraftMinimap(document.getElementById("aircraft-minimap"), {
      onCollapseChange: () => this._syncMinimapBtnUi(),
    });
    this.routeProgress = new RouteProgressBar(document.getElementById("route-progress-hud"));
    this.mode = "local";
    this.roomCode = "";
    this.isHost = false;
    this.isOnline = true;
    this.netStatusLabel = "";
    this.lastLatencyMs = null;

    this.toastTimer = null;
    this.lastPhase = null;
    this.lastRouteKey = "";
    this.lastTrainingPanelKey = "";
    this.lastCloudFlightPanelKey = "";
    this.lastDebriefKey = "";
    this.muted = false;
    this.quality = readSavedQuality();
    this._layoutObserver = null;
    this._onWindowResize = () => this._syncHudLayoutOffsets();
    this._onWindowKeyDown = (e) => {
      if (this.mode !== "cloud-flight" || !e || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) return;
      if (e.code === "KeyM") this.toggleMinimap();
    };

    this.el.continueBtn?.addEventListener("click", () => {
      if (this.mode === "cloud-flight") {
        if (this.isHost && this.isOnline) {
          this.cb.onRestartFlight?.();
        }
      } else {
        this.cb.onContinueDebrief?.();
      }
    });
    this._onMinimapClick = () => this.toggleMinimap();
    this.el.minimapBtn?.addEventListener("click", this._onMinimapClick);
    this.el.muteBtn?.addEventListener("click", () => {
      this.muted = !this.muted;
      if (this.el.muteBtn) this.el.muteBtn.textContent = this.muted ? "🔇 静音" : "🔊 音效";
      this.cb.onMuteToggle?.(this.muted);
    });
    this.el.qualityBtn?.addEventListener("click", () => {
      this.setQuality(this.quality === "low" ? "high" : "low");
    });
    this.el.helpBtn?.addEventListener("click", () => this.toggleHelp());
    this.el.closeHelpBtn?.addEventListener("click", () => this.toggleHelp(false));

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("resize", this._onWindowResize);
      window.addEventListener("keydown", this._onWindowKeyDown);
    }
    if (typeof ResizeObserver === "function") {
      this._layoutObserver = new ResizeObserver(() => this._syncHudLayoutOffsets());
      if (this.el.topBar) this._layoutObserver.observe(this.el.topBar);
      if (this.el.bottomDock) this._layoutObserver.observe(this.el.bottomDock);
    }

    this._syncQualityUi();
    this._syncMinimapBtnUi();
    this.setMode("local");
  }

  _syncHudLayoutOffsets() {
    const rootStyle = document?.documentElement?.style;
    if (!rootStyle || typeof rootStyle.setProperty !== "function") return;

    const topRect = this.el.topBar?.getBoundingClientRect?.();
    if (topRect && Number.isFinite(topRect.bottom) && topRect.height > 0) {
      rootStyle.setProperty("--hud-top-offset", `${Math.ceil(topRect.bottom + 8)}px`);
    }

    const bottomRect = this.el.bottomDock?.getBoundingClientRect?.();
    if (bottomRect && Number.isFinite(bottomRect.height) && bottomRect.height > 0) {
      rootStyle.setProperty("--hud-bottom-offset", `${Math.ceil(bottomRect.height + 24)}px`);
    }
  }

  updateMinimap(snapshot, selfId) {
    if (this.mode === "cloud-flight") this.minimap.update(snapshot, selfId);
  }

  toggleMinimap(force = null) {
    if (force === null) this.minimap.toggleCollapsed();
    else this.minimap.setCollapsed(Boolean(force));
    this._syncMinimapBtnUi();
  }

  _syncMinimapBtnUi() {
    if (!this.el.minimapBtn) return;
    const collapsed = Boolean(this.minimap?.collapsed);
    this.el.minimapBtn.textContent = collapsed ? "🗺 显示小地图 [M]" : "🗺 收起小地图 [M]";
    this.el.minimapBtn.classList.toggle("active", !collapsed);
    this.el.minimapBtn.title = collapsed ? "点击或按 M 展开小地图" : "点击或按 M 收起小地图";
    this.el.minimapBtn.setAttribute?.('aria-expanded',String(!collapsed));
    this.el.minimapBtn.setAttribute?.('aria-controls','aircraft-minimap');
  }

  updateRouteProgress(snapshot) {
    if (this.mode === "cloud-flight") this.routeProgress.update(snapshot);
  }

  dispose() {
    this.el.minimapBtn?.removeEventListener?.('click',this._onMinimapClick);
    this.minimap.dispose();
    this.routeProgress.dispose();
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this._layoutObserver) {
      this._layoutObserver.disconnect();
      this._layoutObserver = null;
    }
    if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
      window.removeEventListener("resize", this._onWindowResize);
      window.removeEventListener("keydown", this._onWindowKeyDown);
    }
  }

  /**
   * Switches HUD between "local" (full standalone game), "cloud-training" (V1 multiplayer),
   * and "cloud-flight" (V2 short-flight multiplayer: 1 route, 1 cockpit, hot-meal co-op, 1 debrief).
   */
  setMode(mode, meta = {}) {
    if (mode === "cloud-training" || mode === "cloud-flight") this.mode = mode;
    else this.mode = "local";
    if (meta.roomCode) this.roomCode = String(meta.roomCode);
    if (typeof meta.isHost === "boolean") this.isHost = meta.isHost;
    this.lastTrainingPanelKey = "";
    this.lastCloudFlightPanelKey = "";
    this.lastDebriefKey = "";
    this.lastPhase = null;
    if (this.el.continueBtn) this.el.continueBtn.disabled = false;

    if (document.body) {
      document.body.dataset.hudMode = this.mode;
      document.body.dataset.coopMeals = 'false';
      document.body.dataset.maintenance = 'false';
      document.body.dataset.piloting = 'false';
    }

    const isTraining = this.mode === "cloud-training";
    document.getElementById('maintenance-controls')?.classList.add('hidden');
    document.getElementById('shift-controls')?.classList.add('hidden');
    const isCloudFlight = this.mode === "cloud-flight";
    const isCloud = isTraining || isCloudFlight;
    if (meta.layout) this.minimap.setLayout(meta.layout);
    this.minimap.setVisible(isCloudFlight);
    this.routeProgress.setVisible(isCloudFlight);

    if (this.el.briefingOverlay && isCloud) this.el.briefingOverlay.classList.add("hidden");
    if (this.el.debriefOverlay && isTraining) this.el.debriefOverlay.classList.add("hidden");
    if (this.el.throwBar && isCloud) this.el.throwBar.classList.add("hidden");

    if (this.el.sidePanelTitle) {
      this.el.sidePanelTitle.textContent = isTraining
        ? "👥 在线机组与交互指引"
        : isCloudFlight
          ? "✈️ 短途航班目标与机组"
          : "📋 客舱实时突发清单";
    }
    if (this.el.helpTitle) {
      this.el.helpTitle.textContent = isTraining
        ? "📖 云端训练操作说明 (V1)"
        : isCloudFlight
          ? "📖 云端短途航班说明 (V2)"
          : "📖 机组操作与彩蛋手册";
    }
    this.el.helpLocalBody?.classList.toggle("hidden", isCloud);
    this.el.helpTrainingBody?.classList.toggle("hidden", !isTraining);
    this.el.helpCloudFlightBody?.classList.toggle("hidden", !isCloudFlight);

    if (isCloud) {
      this.isOnline = false;
      if (this.el.trRoom) this.el.trRoom.textContent = this.roomCode || "--";
      if (this.el.quotaText) {
        this.el.quotaText.textContent = isCloudFlight
          ? (this.roomCode ? `云端短途航班 V2 · 房间 ${this.roomCode}` : "云端短途航班 · V2")
          : (this.roomCode ? `云端联机训练 · 房间 ${this.roomCode}` : "云端联机训练 · V1 多人机舱");
      }
    }

    this._syncHudLayoutOffsets();
  }

  setQuality(level) {
    this.quality = level === "low" ? "low" : "high";
    saveQuality(this.quality);
    this._syncQualityUi();
    this.cb.onQualityToggle?.(this.quality);
    window.dispatchEvent(new CustomEvent("cabin:quality", { detail: { level: this.quality } }));
  }

  _syncQualityUi() {
    if (!this.el.qualityBtn) return;
    const isLow = this.quality === "low";
    this.el.qualityBtn.textContent = isLow ? "⚡ 低画质" : "✨ 标准画质";
    this.el.qualityBtn.classList.toggle("active", isLow);
    this.el.qualityBtn.title = isLow
      ? "当前为低画质（已关闭阴影并降分辨率以保障流畅度），点击切换回标准画质"
      : "点击切换到低画质（关闭阴影并降分辨率，提升低配设备帧率）";
  }

  toggleHelp(force = null) {
    if (!this.el.helpOverlay) return;
    const show = force !== null ? force : this.el.helpOverlay.classList.contains("hidden");
    this.el.helpOverlay.classList.toggle("hidden", !show);
  }

  setNetStatus(status) {
    if (!status) return;
    this.isOnline = Boolean(status.connected);
    this.minimap.setConnection(this.isOnline);
    this.routeProgress.setConnection(this.isOnline);
    this.netStatusLabel = status.label || "";
    this.lastLatencyMs = typeof status.latencyMs === "number" ? status.latencyMs : null;

    if (this.el.netStatus) {
      const lat = this.lastLatencyMs !== null ? ` (${this.lastLatencyMs}ms)` : "";
      this.el.netStatus.textContent = `${this.netStatusLabel}${lat}`;
    }

    if (this.mode === "cloud-training" || this.mode === "cloud-flight") {
      if (this.mode === "cloud-training" && this.el.trRtt) {
        if (!this.isOnline) {
          this.el.trRtt.textContent = "已断开";
          this.el.trRtt.className = "danger";
        } else if (this.lastLatencyMs === null) {
          this.el.trRtt.textContent = "测量中…";
          this.el.trRtt.className = "warn";
        } else {
          this.el.trRtt.textContent = `${this.lastLatencyMs} ms`;
          this.el.trRtt.className =
            this.lastLatencyMs > 180 ? "danger" : this.lastLatencyMs > 90 ? "warn" : "ok";
        }
      }
      if (!this.isOnline) {
        this.el.prompt?.classList.add("hidden");
        if (this.el.warningBanner) {
          this.el.warningBanner.textContent = `⚠ 云端连接已断开：${this.netStatusLabel || "连接中断"}（操作已暂停，请刷新或重连）`;
          this.el.warningBanner.classList.remove("hidden");
        }
      }
    }
  }

  /**
   * Authoritative server result feedback (recommended for GPT's `transport.onResult`).
   * Distinguishes confirmed success vs rejected failure, and never fakes success when offline.
   */
  showActionResult(result) {
    if (!result) return;
    if ((this.mode === "cloud-training" || this.mode === "cloud-flight") && !this.isOnline) {
      this.showToast("当前已离线，操作未送达服务端", "err");
      return;
    }
    const ok = Boolean(result.ok);
    const code = result.code || (ok ? "OK" : "ERROR");
    const fallbackByCode = {
      OK: "操作已确认",
      STALE_RUN: "航班已切换，旧指令已忽略",
      ACTION_ID_REUSED: "重复动作参数冲突，已拒绝",
      ACTION_ID_OLD: "动作序号已过期",
      NOT_HOST: "仅房主可执行此操作",
      NOT_PILOT: "仅驾驶员可执行此操作",
      SEAT_OCCUPIED: "驾驶席已被占用",
      OUT_OF_REACH: "距离过远，请靠近再试",
      BLOCKED: "视线被遮挡，请调整站位",
      HANDS_FULL: "双手已满，请先按 Q 放下物品",
      SERVICE_NOT_OPEN: "巡航阶段才开放配餐加热与送餐",
      SERVICE_PAUSED: "航班暂停中，配餐同步暂停",
      SERVICE_CLOSED: "已进入进近，配餐窗口已关闭",
      MICROWAVE_BUSY: "微波炉正在加热中，请稍候",
      MICROWAVE_EMPTY: "微波炉内目前为空",
      ITEM_TAKEN: "物品已被拿走、入炉或送达",
      WRONG_ITEM: "请确认手持物品与目标匹配",
      NOT_HOT: "餐盒尚未加热，请先放入微波炉",
      ALREADY_SERVED: "该乘客已收到热餐",
      MAINTENANCE_NOT_OPEN: "巡航或进近阶段才可维修",
      MAINTENANCE_PAUSED: "航班暂停，恢复后再维修",
      HAZARD_NOT_FOUND: "故障尚未出现或不存在",
      WRONG_TOOL: "请先拿维修扳手，或请队友递交",
      ALREADY_REPAIRED: "漏水已修复，不会重复计数",
    };
    const text = result.message || fallbackByCode[code];
    if (!text) return;
    const prefix = ok ? "✅ " : "⚠ ";
    this.showToast(`${prefix}${text}`, ok ? "ok" : "err");
  }

  showToast(msg, tone = "info") {
    if (!msg || !this.el.toast) return;
    this.el.toast.textContent = msg;
    this.el.toast.classList.remove("hidden", "ok", "err");
    if (tone === "ok") this.el.toast.classList.add("ok");
    else if (tone === "err") this.el.toast.classList.add("err");

    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.el.toast?.classList.add("hidden"), 3200);
  }

  update(snapshot, selfId, hint, throwCharge) {
    if (!snapshot) return;
    const isCloud = this.mode === "cloud-training" || this.mode === "cloud-flight";
    const locked = Boolean(
      hint &&
        hint.type &&
        hint.type !== "hint" &&
        (!isCloud || this.isOnline) &&
        snapshot.phase !== "briefing" &&
        snapshot.phase !== "debrief"
    );
    this.el.crosshair?.classList?.toggle("locked", locked);
    if (this.mode === "cloud-training") {
      this._updateCloudTraining(snapshot, selfId, hint);
      return;
    }
    if (this.mode === "cloud-flight") {
      this._updateCloudFlight(snapshot, selfId, hint);
      return;
    }
    this._updateLocal(snapshot, selfId, hint, throwCharge);
  }

  _formatPauseReason(reason) {
    const map = {
      pilot_unresponsive: "驾驶输入中断，航班已暂停；回到画面恢复操控",
      pilot_disconnected: "驾驶员已断线（10s 宽限期内保留席位，等待重连或接管）",
      awaiting_pilot: "已进入 4km 进近接管点，驾驶席为空（请尽快入座接管）",
      empty_cabin: "全员离线，航班推进已暂停",
    };
    return map[reason] || (reason ? String(reason) : "航班推进已暂停，等待驾驶员接管");
  }

  _updateCloudFlight(snapshot, selfId, hint) {
    const f = snapshot.flight || {};
    const maintenance = [4,5].includes(snapshot.protocol) && snapshot.capabilities?.maintenance === true && f.maintenanceEnabled === true;
    if (document.body?.dataset) document.body.dataset.maintenance = String(maintenance);
    document.getElementById('maintenance-controls')?.classList.toggle('hidden', !maintenance || snapshot.protocol===5);
    if (maintenance && this.el.sidePanelTitle) this.el.sidePanelTitle.textContent = '📋 共享任务板 · 自由协作';
    const coopMeals = [3,5].includes(snapshot.protocol) && snapshot.capabilities?.meals === true && f.serviceEnabled === true;
    if (document.body?.dataset && document.body.dataset.coopMeals !== String(coopMeals)) document.body.dataset.coopMeals = String(coopMeals);
    if (coopMeals && this.el.sidePanelTitle) this.el.sidePanelTitle.textContent = '📋 共享任务板 · 配餐协作';
    document.getElementById('coop-controls')?.classList.toggle('hidden', !coopMeals || snapshot.protocol===5);
    document.getElementById('shift-controls')?.classList.toggle('hidden', snapshot.protocol!==5);
    if(snapshot.protocol===5&&this.el.sidePanelTitle)this.el.sidePanelTitle.textContent='📋 完整短航班 · 共享任务';
    const players = snapshot.players || [];
    const items = snapshot.items || [];
    const selfPlayer = players.find((p) => p.id === selfId);
    const onlinePlayers = players.filter((p) => p.connected !== false);
    if (document.body?.dataset) {
      const pilotingStr = String(Boolean(selfPlayer?.piloting));
      if (document.body.dataset.piloting !== pilotingStr) {
        document.body.dataset.piloting = pilotingStr;
        this._syncHudLayoutOffsets();
      }
    }

    if (snapshot.hostId !== undefined && snapshot.hostId !== null) {
      this.isHost = snapshot.hostId === selfId;
    } else if (typeof selfPlayer?.isHost === "boolean") {
      this.isHost = selfPlayer.isHost;
    }

    const lat = this.lastLatencyMs !== null ? ` · ${this.lastLatencyMs}ms` : "";
    if (this.el.quotaText) {
      const roomPart = this.roomCode ? `房间 ${this.roomCode}` : "短途联机 V2";
      const pausedPart = f.paused ? " · ⏸ 暂停" : "";
      this.el.quotaText.textContent = `${roomPart} · ${onlinePlayers.length} 人在线${lat}${pausedPart}`;
    }
    const read = computeFlightReadouts(snapshot);
    for (const [element, value] of [[this.el.throttle, read.throttle], [this.el.vs, read.verticalSpeed], [this.el.lat, read.lateral]]) {
      if (element) {
        if (element.textContent !== value.text) element.textContent = value.text;
        if (element.className !== value.tone) element.className = value.tone;
      }
    }
    if (this.el.speed) this.el.speed.textContent = `${Math.round(f.speedKmh || 0)} km/h`;
    if (this.el.alt) this.el.alt.textContent = `${Math.round(f.altitudeM || 0)} m`;
    if (this.el.dist) {
      this.el.dist.textContent = Number.isFinite(f.distanceRemainingKm)
        ? `${Number(f.distanceRemainingKm).toFixed(1)} km`
        : "--";
    }
    if (this.el.hull) {
      const hullVal = Number.isFinite(f.hull) ? Math.round(f.hull) : null;
      this.el.hull.textContent = hullVal !== null ? `${hullVal}%` : "--";
      this.el.hull.className = hullVal === null ? "" : hullVal < 45 ? "danger" : hullVal < 75 ? "warn" : "ok";
    }
    if (this.el.ap) {
      this.el.ap.textContent = f.autopilot ? "ON" : "OFF";
      this.el.ap.className = f.autopilot ? "ok" : "warn";
    }
    if (this.el.gear) {
      this.el.gear.textContent = f.gearDown ? "放下" : "收起";
      this.el.gear.className = f.gearDown ? "warn" : "ok";
    }

    const heldObj = selfPlayer?.held ? items.find((it) => it.id === selfPlayer.held) : null;
    if (this.el.heldItem) {
      if (!this.isOnline) {
        this.el.heldItem.textContent = "连接已断开";
      } else if (selfPlayer?.piloting) {
        this.el.heldItem.textContent = "✈️ 驾驶中 · Space 刹车 · 巡航 AP 后 [E] 离座";
      } else if (heldObj) {
        const isMeal = coopMeals && /^meal_[12]$/.test(heldObj.id);
        const isWrench = maintenance && heldObj.kind === "wrench";
        const shiftMealHint=isMeal&&snapshot.protocol===5
          ? snapshot.phase==='debrief' ? `${heldObj.name} · 本趟已结束`
            : f.paused ? `${heldObj.name} · 配餐暂停，等待恢复驾驶 · [G] 递交 · [Q] 放下`
            : snapshot.service?.window==='closed' ? `${heldObj.name} · 配餐窗口已结束 · [Q] 放下` : null
          : null;
        this.el.heldItem.textContent = shiftMealHint || (isMeal
          ? heldObj.heated
            ? `🔥 ${heldObj.name}（热餐） · [E] 送给未服务乘客 · [G] 递交队友 · [Q] 放下`
            : `🧊 ${heldObj.name}（冷餐） · [E] 放入微波炉加热 · [G] 递交队友 · [Q] 放下`
          : isWrench
            ? maintenancePresentation(snapshot,selfId)?.handHint || heldObj.name
            : `${heldObj.name} · [Q] 放下 · [G] 递交`);
      } else {
        this.el.heldItem.textContent = "空手 · 对准目标按 [E]";
      }
    }

    this.el.throwBar?.classList.add("hidden");
    this.el.briefingOverlay?.classList.add("hidden");

    if (this.el.prompt) {
      if (this.isOnline && hint && hint.label && snapshot.phase !== "debrief") {
        this.el.prompt.textContent = hint.label;
        this.el.prompt.classList.remove("hidden");
      } else {
        this.el.prompt.classList.add("hidden");
      }
    }

    if (this.el.warningBanner) {
      const warnings = [];
      if (!this.isOnline) {
        warnings.push(`⚠ 云端连接已断开：${this.netStatusLabel || "连接中断"}（请刷新或重连）`);
      } else if (f.paused) {
        warnings.push(`⏸ 航班已暂停：${this._formatPauseReason(f.pauseReason)}`);
      } else if (snapshot.phase === "rollout") {
        const inGreen = (f.runwayPosM || 0) >= (f.brakeZoneStartM || 110) && (f.runwayPosM || 0) <= (f.brakeZoneEndM || 773);
        const remM = Math.max(0, Math.round((f.runwayLengthM || 920) - (f.runwayPosM || 0)));
        warnings.push(`🛑 跑道刹车！按住 [Ctrl / Space] | ${inGreen ? "✅ 绿区内" : "冲向绿区"} | 距尽头 ${remM}m`);
      } else if (snapshot.phase === "approach") {
        warnings.push(`🛬 进近降落 | 起落架:${f.gearDown ? "✅已放" : "❌快放下!"} | 高度 ${Math.round(f.altitudeM || 0)}m | 横偏 ${read.lateral.text} | W 压低 / S 拉起`);
      }
      if (this.isOnline && f.warning) {
        const warning = { CLOSE_DOOR: "先关闭后登机门", STALL: "失速：增加油门并控制姿态", RETURN_TO_COCKPIT: "距跑道 6km，请回驾驶席准备接管", GO_AROUND: "已复飞，请重新对正进近", close_door: "先关闭后登机门", rotate: "速度足够，按 S 抬头起飞", return_to_cockpit: "距跑道 6km，请回驾驶席准备接管", take_over: "手动接管进近", gear: "按 L 放下起落架" };
        warnings.push(`⚠ ${warning[f.warning] || f.warning}`);
      }
      if (warnings.length > 0 && snapshot.phase !== "debrief") {
        this.el.warningBanner.textContent = warnings.join("  |  ");
        this.el.warningBanner.classList.remove("hidden");
      } else {
        this.el.warningBanner.classList.add("hidden");
      }
    }

    this._renderCloudFlightSidePanel(snapshot, onlinePlayers, items, selfId);

    const showDebrief = snapshot.phase === "debrief";
    this.el.debriefOverlay?.classList.toggle("hidden", !showDebrief);
    if (showDebrief) {
      const r = f.report || null;
      const debriefKey = [
        snapshot.runId ?? "",
        this.isHost ? "1" : "0",
        this.isOnline ? "1" : "0",
        r?.grade ?? "",
        r?.outcome ?? "",
        r?.servedCount ?? "",
        r?.missionState ?? "",
        r?.hazardsFixed ?? "",
      ].join("|");
      if (debriefKey !== this.lastDebriefKey) {
        this.lastDebriefKey = debriefKey;
        this._renderCloudFlightDebrief(r, f);
      }
    } else {
      this.lastDebriefKey = "";
    }
    this.lastPhase = snapshot.phase;
  }

  _renderCloudFlightSidePanel(snapshot, onlinePlayers, items, selfId) {
    const list = this.el.taskList;
    if (!list) return;

    const f = snapshot.flight || {};
    const mw = snapshot.microwave || { state: "idle", timer: 0 };
    const passengers = snapshot.passengers || [];
    const served = f.servedCount || 0;
    const targetServe = f.targetServeCount ?? 0;
    const meals = snapshot.capabilities?.meals === true && f.serviceEnabled === true;

    const itemById = new Map();
    for (const it of items) itemById.set(it.id, it);

    const pilotPlayer = snapshot.players?.find((p) => p.id===f.pilotId) || null;
    const maintenance = maintenancePresentation(snapshot,selfId);
    const parts = [
      this.isOnline ? "1" : "0",
      snapshot.phase || "boarding",
      f.doorOpen ? "1" : "0",
      f.paused ? `P:${f.pauseReason || ""}` : "R",
      f.autopilot ? "AP1" : "AP0",
      f.gearDown ? "1" : "0",
      pilotPlayer ? String(pilotPlayer.id) : "none",
      `${served}/${targetServe}`,
      [4,5].includes(snapshot.protocol) ? `${snapshot.maintenance?.state}:${snapshot.maintenance?.spawned}:${snapshot.maintenance?.repaired}:${Math.ceil(snapshot.maintenance?.cruiseSec || 0)}` : "",
      maintenance?.toolKey || '',
      `${mw.state}:${Math.ceil(mw.remainingSec || 0)}`,
      snapshot.service?.window || '',
      ...passengers.map((px) => `${px.id}:${px.served ? 1 : 0}:${px.need ? px.need.kind : ""}`),
      ...(snapshot.players||[]).map((p) => `${p.id}:${p.name}:${p.connected}:${p.piloting ? 1 : 0}:${p.held || ""}:${itemById.get(p.held)?.heated ? 1 : 0}`),
    ];
    const key = parts.join("|");
    if (key === this.lastCloudFlightPanelKey) return;
    this.lastCloudFlightPanelKey = key;

    list.textContent = "";
    const addRow = (left, right, urgent = false) => {
      const div = document.createElement("div");
      div.className = urgent ? "task-item urgent" : "task-item";
      const s1 = document.createElement("span");
      s1.textContent = left;
      const s2 = document.createElement("strong");
      s2.textContent = right;
      div.append(s1, s2);
      list.appendChild(div);
    };

    // Free-role shared cockpit status (visible to every crew member)
    const cockpit=cockpitStatus(snapshot);
    addRow(cockpit.left,cockpit.right,cockpit.urgent);
    if(snapshot.protocol===5&&snapshot.mission){
      const m=snapshot.mission;
      const status={complete:'全部目标完成',incomplete:'安全落地 · 仍有缺项',failed:'航班失败',preflight:'落地 + 修1次 + 餐2份'};
      addRow('🧩 本趟合作',status[m.state]||`修 ${m.repaired}/1 · 餐 ${m.served}/2`,m.state==='failed'||m.state==='incomplete');
    }

    if (f.paused) {
      addRow("⏸ 航班暂停等待接管", f.pauseReason === "pilot_disconnected" ? "驾驶员断线" :
        [3,4,5].includes(snapshot.protocol) && f.pauseReason === "pilot_unresponsive" ? "驾驶输入中断" : "驾驶席为空", true);
    }

    if(maintenance)for(const row of maintenance.rows)addRow(row.left,row.right,row.urgent);

    if (snapshot.phase === "boarding") {
      addRow(f.doorOpen ? "🚪 关闭后登机门" : "✅ 登机门已锁", "准备起飞", Boolean(f.doorOpen));
      addRow("✈️ 进驾驶舱 Shift 加速", "S 抬轮", false);
    } else if (snapshot.phase === "takeoff") {
      addRow("🛫 跑道滑跑爬升", "进入巡航", false);
    } else if (snapshot.phase === "approach") {
      addRow("🛬 对准跑道进近", f.gearDown ? "起落架✅" : "快放起落架!", !f.gearDown);
    } else if (snapshot.phase === "rollout") {
      addRow("🛑 按住 Ctrl/Space 刹车", "停在绿区", true);
    }

    if (meals) {
      const win = snapshot.service?.window || "preflight";
      const paused = f.paused === true || win === "paused";
      addRow("🍱 有限热餐协作", `${served} / ${targetServe}`, served < targetServe && win === "open");
      const windowText = { preflight: "巡航后开始", open: "加热与送餐开放", paused: "随航班暂停", closed: "已结束 · 准备降落" };
      addRow("配餐窗口", windowText[win] || "等待同步", paused);
      if (mw.state === "cooking") {
        const secLabel = Number.isFinite(mw.remainingSec) ? `${Math.max(0, Math.ceil(mw.remainingSec))}s` : "—";
        addRow(paused ? "⏸ 微波炉已暂停" : win === "closed" ? "加热已停止" : "🔥 微波炉加热中", paused ? `剩余 ${secLabel}` : `剩 ${secLabel}`, paused);
      } else if (mw.state === "ready") {
        addRow("🔔 热餐已出炉", snapshot.phase === "debrief" ? "本趟已结束" : paused ? "恢复后取出" : "空手 [E] 取出", !paused);
      }

      for (const pax of passengers) {
        if (pax.need) {
          addRow(`🍽 ${pax.seatLabel || pax.id} 等热餐`, pax.need.label || "热航空餐", win === "open");
        } else if (pax.served === true) {
          addRow(`✅ ${pax.seatLabel || pax.id}`, "热餐已送达");
        }
      }
    }

    for (const p of onlinePlayers) {
      const held = p.held ? itemById.get(p.held) : null;
      const heldName = held
        ? (meals && /^meal_[12]$/.test(held.id) ? `${held.heated ? "🔥 " : "🧊 "}${held.name}` : held.name)
        : (p.held ? String(p.held) : null);
      const tag = p.id === selfId ? `${p.name} (你)` : p.name;
      const status = p.piloting ? "✈️ 驾驶中" : heldName ? `手持: ${heldName}` : "空手";
      addRow(`🧑‍✈️ ${tag}`, status, false);
    }
  }

  _renderCloudFlightDebrief(r, f) {
    const box = this.el.receiptBox;
    if (!box) return;
    box.textContent = "";

    const h2 = document.createElement("h2");
    if (!r || !r.outcome) {
      h2.textContent = "短途航班结算 · 等待权威结果";
      box.appendChild(h2);
      const pendingRow = document.createElement("div");
      pendingRow.className = "receipt-row";
      const s = document.createElement("span");
      s.textContent = "尚未收到服务端完整结算数据（不默认判定成功）";
      pendingRow.appendChild(s);
      box.appendChild(pendingRow);
    } else {
      h2.textContent = r.missionEnabled===true ? `合作短航班 · ${r.missionState==='complete'?'任务全部完成':r.missionState==='incomplete'?'安全落地，任务有缺项':'航班失败'} · 驾驶 ${r.grade||'--'}` : `短途航班结算 · 评级 ${r.grade || "--"}`;
      box.appendChild(h2);

      const row = (label, val, cls = "") => {
        const d = document.createElement("div");
        d.className = cls === "total" ? "receipt-row total" : "receipt-row";
        const s1 = document.createElement("span");
        s1.textContent = label;
        const s2 = document.createElement("span");
        s2.textContent = val;
        if (cls === "pos" || cls === "neg") s2.className = cls;
        d.append(s1, s2);
        box.appendChild(d);
      };

      const outcomeMap = {
        runway: "安全停稳",
        overrun: "冲出跑道",
        crash: "坠机迫降",
        water: "海上迫降",
        timeout: "超出有效飞行时限",
        missed_approach: "超过复飞次数上限",
      };
      const okLanding = r.outcome === "runway";
      const hasSec = Number.isFinite(r.elapsedSec) || Number.isFinite(f?.elapsedSec);
      const sec = hasSec ? Math.max(0, Math.round(r.elapsedSec ?? f.elapsedSec)) : null;
      const timeStr = sec !== null ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}` : "--";

      const gearLabel =
        typeof r.bellyLanding === "boolean"
          ? (r.bellyLanding ? "未放（机腹迫降）" : "正常放下")
          : "--";
      const gearCls = typeof r.bellyLanding === "boolean" ? (r.bellyLanding ? "neg" : "pos") : "";

      const servedVal = Number.isFinite(r.servedCount) ? r.servedCount : (Number.isFinite(f?.servedCount) ? f.servedCount : null);
      const targetVal = Number.isFinite(r.targetServeCount) ? r.targetServeCount : (Number.isFinite(f?.targetServeCount) ? f.targetServeCount : null);
      const mealStr = servedVal !== null && targetVal !== null ? `${servedVal} / ${targetVal}` : "--";

      const hullVal = Number.isFinite(r.hull) ? Math.round(r.hull) : (Number.isFinite(f?.hull) ? Math.round(f.hull) : null);

      if(r.missionEnabled===true)row('整趟合作目标',r.missionComplete?'全部完成':'未全部完成',r.missionComplete?'pos':'neg');
      row("着陆结果", outcomeMap[r.outcome] || String(r.outcome), okLanding ? "pos" : "neg");
      row("起落架状态", gearLabel, gearCls);
      if (r.serviceEnabled === true && f?.serviceEnabled === true) row("热餐协作完成", mealStr, servedVal >= targetVal ? "pos" : "");
      if (r.maintenanceEnabled === true && f?.maintenanceEnabled === true) row("工具维修完成", `${r.hazardsFixed} / ${r.plannedHazards}`, r.hazardsFixed === r.plannedHazards ? "pos" : "");
      if (Number.isFinite(r.runwayPosM)) row("停稳位置", `${Math.round(r.runwayPosM)} m`);
      row("剩余船体耐久", hullVal !== null ? `${hullVal}%` : "--");
      row("本趟有效用时", timeStr, "total");
    }

    if (this.el.continueBtn) {
      if (!this.isOnline) {
        this.el.continueBtn.disabled = true;
        this.el.continueBtn.textContent = "⚠ 已断开连接（请先重连）";
      } else if (this.isHost) {
        this.el.continueBtn.disabled = false;
        this.el.continueBtn.textContent = "🔄 再来一趟 (返回登机)";
      } else {
        this.el.continueBtn.disabled = true;
        this.el.continueBtn.textContent = "⏳ 等待房主再开一趟";
      }
    }
  }

  _updateCloudTraining(snapshot, selfId, hint) {
    const players = snapshot.players || [];
    const items = snapshot.items || [];
    const selfPlayer = players.find((p) => p.id === selfId);
    const onlinePlayers = players.filter((p) => p.connected !== false);

    if (this.el.trRoom) this.el.trRoom.textContent = this.roomCode || "--";
    if (this.el.trOnline) {
      this.el.trOnline.textContent = `${onlinePlayers.length} 人`;
      this.el.trOnline.className = onlinePlayers.length >= 2 ? "ok" : "warn";
    }
    if (this.el.trTransfers) {
      this.el.trTransfers.textContent = String(snapshot.transfers || 0);
    }
    if (this.el.quotaText) {
      this.el.quotaText.textContent = this.roomCode
        ? `云端联机训练 · 房间 ${this.roomCode}`
        : "云端联机训练 · V1 多人机舱";
    }

    // Held item copy (strictly reflects supported V1 actions + offline guard)
    const heldObj = selfPlayer?.held ? items.find((it) => it.id === selfPlayer.held) : null;
    if (this.el.heldItem) {
      if (!this.isOnline) {
        this.el.heldItem.textContent = "连接已断开（离线状态下无法拿取或递交）";
      } else if (heldObj) {
        this.el.heldItem.textContent = `${heldObj.name}  ·  [Q / 右键] 放下  ·  面向空手队友按 [G] 递交`;
      } else {
        this.el.heldItem.textContent = "双手空空（靠近并面向物品按 [E] 拿取）";
      }
    }

    // Never show throw charge or local overlays in cloud-training
    this.el.throwBar?.classList.add("hidden");
    this.el.briefingOverlay?.classList.add("hidden");
    this.el.debriefOverlay?.classList.add("hidden");

    // Interaction prompt (hidden when offline so player never sees fake actionable hints)
    if (this.el.prompt) {
      if (this.isOnline && hint && hint.label) {
        this.el.prompt.textContent = hint.label;
        this.el.prompt.classList.remove("hidden");
      } else {
        this.el.prompt.classList.add("hidden");
      }
    }

    // Offline warning banner
    if (this.el.warningBanner) {
      if (!this.isOnline) {
        this.el.warningBanner.textContent = `⚠ 云端连接已断开：${this.netStatusLabel || "连接中断"}（操作已暂停，请刷新或重连）`;
        this.el.warningBanner.classList.remove("hidden");
      } else {
        this.el.warningBanner.classList.add("hidden");
      }
    }

    // Side panel: online crew list + concise distance/facing rules
    this._renderTrainingSidePanel(onlinePlayers, items, selfId);
  }

  _renderTrainingSidePanel(onlinePlayers, items, selfId) {
    const list = this.el.taskList;
    if (!list) return;

    const itemNameById = new Map();
    for (const it of items) {
      itemNameById.set(it.id, it.name);
    }

    const parts = [this.isOnline ? "1" : "0", String(selfId ?? "")];
    for (const p of onlinePlayers) {
      const heldName = p.held ? itemNameById.get(p.held) || String(p.held) : "";
      parts.push(`${p.id}:${p.name}:${p.held || ""}:${heldName}`);
    }
    const panelKey = parts.join("|");
    if (panelKey === this.lastTrainingPanelKey) return;
    this.lastTrainingPanelKey = panelKey;

    list.textContent = "";

    const addRow = (left, right, urgent = false) => {
      const div = document.createElement("div");
      div.className = urgent ? "task-item urgent" : "task-item";
      const s1 = document.createElement("span");
      s1.textContent = left;
      const s2 = document.createElement("strong");
      s2.textContent = right;
      div.append(s1, s2);
      list.appendChild(div);
    };

    for (const p of onlinePlayers) {
      const heldName = p.held ? itemNameById.get(p.held) || String(p.held) : null;
      const tag = p.id === selfId ? `${p.name} (你)` : p.name;
      addRow(`🧑‍✈️ ${tag}`, heldName ? `手持: ${heldName}` : "空手", false);
    }

    if (onlinePlayers.length === 0) {
      addRow("等待机组加入…", "0 人", !this.isOnline);
    }

    addRow("拿取距离/朝向", "≤1.85m 且正对", false);
    addRow("递交距离/朝向", "≤1.70m 且队友空手", false);
  }

  _updateLocal(snapshot, selfId, hint, throwCharge) {
    const f = snapshot.flight;
    const selfPlayer = snapshot.players.find((p) => p.id === selfId);

    if (this.el.quotaText) {
      this.el.quotaText.textContent = `Day ${snapshot.day} · 第 ${Math.max(1, snapshot.cycleFlight)}/3 趟 · 资金 $${snapshot.bankCash} / 配额 $${snapshot.quota}`;
    }
    if (this.el.speed) this.el.speed.textContent = `${Math.round(f.speedKmh)} km/h`;
    if (this.el.alt) this.el.alt.textContent = `${Math.round(f.altitudeM)} m`;
    if (this.el.dist) this.el.dist.textContent = `${f.distanceRemainingKm.toFixed(1)} km`;

    if (this.el.hull) {
      this.el.hull.textContent = `${Math.round(f.hull)}%`;
      this.el.hull.className = f.hull < 45 ? "danger" : f.hull < 75 ? "warn" : "ok";
    }
    if (this.el.fuel) {
      this.el.fuel.textContent = `${Math.round(f.fuel)}%`;
      this.el.fuel.className = f.fuel < 20 ? "danger" : f.fuel < 45 ? "warn" : "";
    }
    if (this.el.ap) {
      this.el.ap.textContent = f.autopilot ? "ON" : "OFF";
      this.el.ap.className = f.autopilot ? "ok" : "warn";
    }
    if (this.el.gear) {
      this.el.gear.textContent = f.gearDown ? "放下" : "收起";
      this.el.gear.className = f.gearDown ? "warn" : "ok";
    }

    const heldObj = selfPlayer?.held ? snapshot.items.find((it) => it.id === selfPlayer.held) : null;
    if (this.el.heldItem) {
      this.el.heldItem.textContent = heldObj
        ? `${heldObj.name}  ·  [Q / 右键短按] 放下  ·  [右键长按] 抛出`
        : "双手空空（按 [E] 拾取 · 按 [R] 扇巴掌）";
    }

    if (this.el.throwBar && this.el.throwFill) {
      if (throwCharge > 0.02) {
        this.el.throwBar.classList.remove("hidden");
        this.el.throwFill.style.width = `${Math.round(throwCharge * 100)}%`;
      } else {
        this.el.throwBar.classList.add("hidden");
      }
    }

    if (this.el.prompt) {
      if (hint && snapshot.phase !== "briefing" && snapshot.phase !== "debrief") {
        this.el.prompt.textContent = hint.label;
        this.el.prompt.classList.remove("hidden");
      } else {
        this.el.prompt.classList.add("hidden");
      }
    }

    if (this.el.warningBanner) {
      const warnings = [];
      if (snapshot.phase === "rollout") {
        const inGreen = f.runwayPosM >= f.brakeZoneStartM && f.runwayPosM <= f.brakeZoneEndM;
        const remM = Math.max(0, Math.round(f.runwayLengthM - f.runwayPosM));
        warnings.push(
          `🛑 跑道刹车！按住 [Ctrl / Space] | ${inGreen ? "✅ 已进入绿色停机区" : "冲向绿区"} | 距尽头护栏 ${remM}m | 速度 ${Math.round(f.speedKmh)} km/h`
        );
      } else if (snapshot.phase === "approach") {
        warnings.push(
          `🛬 进近降落 | 起落架:${f.gearDown ? "✅已放" : "❌快按L放下!"} | 襟翼:${f.flapsDown ? "✅已放" : "❌按F展开"} | 高度 ${Math.round(f.altitudeM)}m | 偏航 ${f.headingOffsetKm.toFixed(1)}km`
        );
      }
      if (f.warning) warnings.push(`⚠ ${f.warning}`);
      if (f.doorOpen && (snapshot.phase === "takeoff" || snapshot.phase === "cruise" || snapshot.phase === "approach")) {
        warnings.push("后舱门敞开！");
      }
      if (f.roofHatchOpen && !f.roofHatchTorn && f.altitudeM > 60 && f.speedKmh > 270) {
        warnings.push(`机顶舱盖即将被吹飞 (${(3 - f.roofHatchOpenSec).toFixed(1)}s)`);
      }
      if (f.skyHazard) {
        warnings.push(`${f.skyHazard.kind === "BIRDS" ? "BIRDS AHEAD" : "热气球碰撞预警"} ${f.skyHazard.timer.toFixed(1)}s`);
      }
      if (warnings.length > 0 && snapshot.phase !== "briefing" && snapshot.phase !== "debrief") {
        this.el.warningBanner.textContent = warnings.join("  |  ");
        this.el.warningBanner.classList.remove("hidden");
      } else {
        this.el.warningBanner.classList.add("hidden");
      }
    }

    this._renderTasks(snapshot);

    const showBriefing = snapshot.phase === "briefing";
    const showDebrief = snapshot.phase === "debrief";
    this.el.briefingOverlay?.classList.toggle("hidden", !showBriefing);
    this.el.debriefOverlay?.classList.toggle("hidden", !showDebrief);

    if (showBriefing) this._renderRouteBoard(snapshot);
    if (showDebrief && this.lastPhase !== "debrief" && f.report) {
      this._renderDebriefReceipt(f.report);
    }
    this.lastPhase = snapshot.phase;
  }

  _renderTasks(snapshot) {
    const list = this.el.taskList;
    if (!list) return;
    list.textContent = "";

    const addRow = (left, right, urgent = false) => {
      const div = document.createElement("div");
      div.className = urgent ? "task-item urgent" : "task-item";
      const s1 = document.createElement("span");
      s1.textContent = left;
      const s2 = document.createElement("strong");
      s2.textContent = right;
      div.append(s1, s2);
      list.appendChild(div);
    };

    if (snapshot.phase === "boarding") {
      addRow(snapshot.flight.doorOpen ? "🚪 关闭后登机门" : "✅ 登机门已锁", "必备", snapshot.flight.doorOpen);
      addRow("✈️ 进驾驶舱 Shift 加速", "220km/h S抬轮", false);
    }
    for (const h of snapshot.hazards || []) {
      addRow(`🔥 ${h.label}`, h.zone === "roof" ? "上机顶!" : h.toolLabel, true);
    }
    if (snapshot.microwave?.state === "ready") {
      addRow("🍱 微波炉热餐出炉", "快取出防起火!", true);
    }
    for (const pax of snapshot.passengers || []) {
      if (pax.lost) continue;
      if (pax.stolenCash > 0) {
        addRow(`💰 ${pax.seatLabel} 偷钱 $${pax.stolenCash}`, "按 R 扇巴掌", true);
      } else if (pax.need) {
        addRow(`${pax.need.icon} ${pax.seatLabel} ${pax.need.label}`, `${Math.ceil(pax.need.timer)}s`, pax.need.timer < 12);
      } else if (!pax.buckled && !pax.taped && snapshot.flight.turbulence > 0.25) {
        addRow(`🔓 ${pax.seatLabel} 没系安全带`, "快扣紧", true);
      }
    }
    if (list.children.length === 0) {
      addRow("✨ 客舱暂时太平", "盯紧航线", false);
    }
  }

  _renderRouteBoard(snapshot) {
    if (!this.el.routeGrid || !this.el.briefingSub) return;
    const key = `${snapshot.day}_${snapshot.cycleFlight}_${snapshot.currentAirport}`;
    if (this.lastRouteKey === key) return;
    this.lastRouteKey = key;

    this.el.briefingSub.textContent = `当前停靠：${snapshot.currentAirport}  |  本周期配额：$${snapshot.bankCash} / $${snapshot.quota}（剩余 ${3 - snapshot.cycleFlight} 趟）`;
    this.el.routeGrid.textContent = "";

    for (const r of snapshot.routeChoices || []) {
      const card = document.createElement("div");
      card.className = "route-card";

      const h3 = document.createElement("h3");
      h3.textContent = r.name;

      const mult = document.createElement("div");
      mult.className = "mult";
      mult.textContent = `票价倍率 x${r.baseMultiplier.toFixed(2)}`;

      const danger = document.createElement("div");
      danger.className = "danger-row";
      danger.textContent = `危险等级：${"☠️".repeat(r.danger)}  ·  ${r.weatherLabel}`;

      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = `航程 ${r.distanceKm} km · 乘客 ${r.passengers} 人 · 预付货运 +$${r.upfrontFreight} · ${r.runwayNote}`;

      const btn = document.createElement("button");
      btn.className = "primary-btn";
      btn.type = "button";
      btn.textContent = "签派起飞 ↗";
      btn.addEventListener("click", () => {
        const aiOn = Boolean(this.el.aiToggle?.checked);
        this.cb.onSelectRoute?.(r.id, aiOn);
      });

      card.append(h3, mult, danger, meta, btn);
      this.el.routeGrid.appendChild(card);
    }
  }

  _renderDebriefReceipt(r) {
    const box = this.el.receiptBox;
    if (!box) return;
    box.textContent = "";

    const h2 = document.createElement("h2");
    h2.textContent = `TRASH JETS 结算小票 · ${r.grade}`;
    box.appendChild(h2);

    const row = (label, val, cls = "") => {
      const d = document.createElement("div");
      d.className = cls === "total" ? "receipt-row total" : "receipt-row";
      const s1 = document.createElement("span");
      s1.textContent = label;
      const s2 = document.createElement("span");
      s2.textContent = val;
      if (cls === "pos" || cls === "neg") s2.className = cls;
      d.append(s1, s2);
      box.appendChild(d);
    };

    row("预付货运 (坠机不退!)", `+$${r.upfrontFreight}`, "pos");
    row("送达货运尾款", `+$${r.deliveryFreightPaid}`, "pos");
    row("乘客票价收入", `+$${r.faresEarned}`, "pos");
    row("客舱服务与维修小费", `+$${r.serviceEarned}`, "pos");
    row("着陆评级奖金", `+$${r.landingBonus}`, "pos");
    row(`船体维修 (${r.hullDamagePct}% 损伤)`, `-$${r.repairCost}`, "neg");
    row("燃油补给费", `-$${r.fuelCost}`, "neg");
    if (r.fines > 0) row("偏航空管罚款", `-$${r.fines}`, "neg");
    if (r.lawsuits > 0) row(`乘客吸出诉讼费 (${r.lostPassengers}人)`, `-$${r.lawsuits}`, "neg");
    if (r.netSteal > 0) row("鬼祟乘客未追回失窃", `-$${r.netSteal}`, "neg");
    if (r.wreckFee > 0) row("坠机残骸与赔偿费", `-$${r.wreckFee}`, "neg");
    if (r.waterRescue > 0) row("海上迫降救援费", `-$${r.waterRescue}`, "neg");

    row("本趟净收益", `${r.netFlightProfit >= 0 ? "+" : "-"}$${Math.abs(r.netFlightProfit)}`, "total");
    row(`公司账户 / 周期配额 (${r.cycleFlight}/${r.flightsPerCycle})`, `$${r.bankCash} / $${r.quota}`, "total");

    if (this.el.continueBtn) {
      if (r.cycleEnded) {
        this.el.continueBtn.textContent = r.quotaMet
          ? "🎉 达成配额！晋级下一周期 ↗"
          : "💸 未达配额破产！重回 Day 1 ↻";
      } else {
        this.el.continueBtn.textContent = "前往下一趟航线签派 ↗";
      }
    }
  }
}
