/**
 * Safe DOM HUD Controller (uses textContent / structured element creation — zero raw HTML injection).
 *
 * Supports two explicit modes:
 * - "local" (default): Full standalone flight & cabin chaos HUD.
 * - "cloud-training": V1 multiplayer training HUD (room, connection, real RTT, online count,
 *   held item, grab/drop/give controls & authoritative server feedback; hides unsupported
 *   flight, quota, route, hazard, slap, and throw UI/copy).
 *
 * All DOM accesses are null-safe so simplified Django templates never throw on omitted elements.
 */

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
      quotaText: document.getElementById("quota-text"),
      netStatus: document.getElementById("net-status"),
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
      qualityBtn: document.getElementById("quality-btn"),
      muteBtn: document.getElementById("mute-btn"),
      helpBtn: document.getElementById("help-btn"),
      closeHelpBtn: document.getElementById("close-help-btn"),
    };

    this.mode = "local";
    this.roomCode = "";
    this.isOnline = true;
    this.netStatusLabel = "";
    this.lastLatencyMs = null;

    this.toastTimer = null;
    this.lastPhase = null;
    this.lastRouteKey = "";
    this.lastTrainingPanelKey = "";
    this.muted = false;
    this.quality = readSavedQuality();

    this.el.continueBtn?.addEventListener("click", () => this.cb.onContinueDebrief?.());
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

    this._syncQualityUi();
    this.setMode("local");
  }

  /**
   * Switches HUD between "local" (full standalone game) and "cloud-training" (V1 multiplayer).
   * GPT can call `hud.setMode("cloud-training", { roomCode: cabinCfg.code })` at startup.
   */
  setMode(mode, meta = {}) {
    this.mode = mode === "cloud-training" ? "cloud-training" : "local";
    if (meta.roomCode) this.roomCode = String(meta.roomCode);
    this.lastTrainingPanelKey = "";

    if (document.body) {
      document.body.dataset.hudMode = this.mode;
    }

    const isTraining = this.mode === "cloud-training";
    if (this.el.briefingOverlay && isTraining) this.el.briefingOverlay.classList.add("hidden");
    if (this.el.debriefOverlay && isTraining) this.el.debriefOverlay.classList.add("hidden");
    if (this.el.throwBar && isTraining) this.el.throwBar.classList.add("hidden");

    if (this.el.sidePanelTitle) {
      this.el.sidePanelTitle.textContent = isTraining ? "👥 在线机组与交互指引" : "📋 客舱实时突发清单";
    }
    if (this.el.helpTitle) {
      this.el.helpTitle.textContent = isTraining ? "📖 云端训练操作说明 (V1)" : "📖 机组操作与彩蛋手册";
    }
    this.el.helpLocalBody?.classList.toggle("hidden", isTraining);
    this.el.helpTrainingBody?.classList.toggle("hidden", !isTraining);

    if (isTraining) {
      this.isOnline = false;
      if (this.el.trRoom) this.el.trRoom.textContent = this.roomCode || "--";
      if (this.el.quotaText) {
        this.el.quotaText.textContent = this.roomCode
          ? `云端联机训练 · 房间 ${this.roomCode}`
          : "云端联机训练 · V1 多人机舱";
      }
    }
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
    this.netStatusLabel = status.label || "";
    this.lastLatencyMs = typeof status.latencyMs === "number" ? status.latencyMs : null;

    if (this.el.netStatus) {
      const lat = this.lastLatencyMs !== null ? ` (${this.lastLatencyMs}ms)` : "";
      this.el.netStatus.textContent = `${this.netStatusLabel}${lat}`;
    }

    if (this.mode === "cloud-training") {
      if (this.el.trRtt) {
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
    if (!result || !result.message) return;
    if (this.mode === "cloud-training" && !this.isOnline) {
      this.showToast("当前已离线，操作未送达服务端", "err");
      return;
    }
    const ok = Boolean(result.ok);
    const prefix = ok ? "✅ " : "⚠ ";
    this.showToast(`${prefix}${result.message}`, ok ? "ok" : "err");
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
    if (this.mode === "cloud-training") {
      this._updateCloudTraining(snapshot, selfId, hint);
      return;
    }
    this._updateLocal(snapshot, selfId, hint, throwCharge);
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
