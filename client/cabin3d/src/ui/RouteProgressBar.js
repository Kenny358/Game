/**
 * Standalone, zero-dependency Route Progress & Estimated Threshold ETA HUD component
 * aligned with frozen `flight-v2.0` (`protocol: 2`) authoritative snapshots.
 *
 * Design principles (matching FlightReadouts.js & AircraftMinimap.js):
 * - Pure presentation: zero client-side flight physics, zero internal timers/polling.
 * - Strict structured DOM / textContent only (zero innerHTML).
 * - Aligns V2 ETA with the server's 1.45x horizontal route progression multiplier and
 *   always labels airborne countdowns explicitly as "预计到跑道入口 M:SS" (never promising
 *   stop-on-runway time or guaranteed arrival).
 * - Separates boarding, paused, approach-past-threshold, rollout, successful runway stop,
 *   and failed debrief outcomes (reading `flight.report.outcome`).
 * - Stateless per snapshot so go-arounds / increasing remaining distance naturally move
 *   progress backward without assuming monotonic progression.
 * - Defensive missing-data handling ("—" instead of faking 0 m / 100% / AP ON), while
 *   preserving legal zero values.
 */

export const CLOUD_FLIGHT_DISTANCE_MULTIPLIER = 1.45;
export const MIN_ETA_SPEED_KMH = 15;

const FAILED_OUTCOME_LABELS = {
  crash: "坠机迫降",
  water: "海上迫降",
  overrun: "冲出跑道",
  missed_approach: "进近失败",
  timeout: "航程超时",
};

function toFiniteNumber(val) {
  return typeof val === "number" && Number.isFinite(val) ? val : null;
}

function formatMmSs(totalSec) {
  const s = Math.max(0, Math.round(totalSec));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function formatDistanceText(thresholdM, remainingKm) {
  if (thresholdM !== null) {
    if (thresholdM < 0) return `已过入口 ${Math.abs(Math.round(thresholdM))} m`;
    if (thresholdM === 0) return "0 m";
    if (thresholdM < 1000) return `${Math.round(thresholdM)} m`;
    return `${(thresholdM / 1000).toFixed(1)} km`;
  }
  if (remainingKm !== null) {
    if (remainingKm <= 0) return "0 m";
    if (remainingKm < 1) return `${Math.round(remainingKm * 1000)} m`;
    return `${remainingKm.toFixed(1)} km`;
  }
  return "—";
}

/**
 * Pure, stateless readout transformer for the route progress bar.
 * Consumes only frozen authoritative snapshot fields.
 */
export function formatRouteProgressReadout(snapshot) {
  if (!snapshot || typeof snapshot !== "object") {
    return {
      visible: false,
      originLabel: "起点",
      destLabel: "目的地",
      totalKm: null,
      remainingKm: null,
      progressRatio: null,
      progressPctText: "—",
      distText: "—",
      etaSec: null,
      etaText: "预计到跑道入口 —",
      isEstimate: true,
      paused: false,
      pastThreshold: false,
      outcomeState: null,
      autopilot: null,
      apText: "自动驾驶: —",
      distanceMultiplier: 1.0,
      isMissingData: true,
    };
  }

  const f = snapshot.flight && typeof snapshot.flight === "object" ? snapshot.flight : {};
  const route = snapshot.route && typeof snapshot.route === "object" ? snapshot.route : {};
  const phase = typeof snapshot.phase === "string" ? snapshot.phase : null;
  const visible = ["boarding", "takeoff", "cruise", "approach", "rollout"].includes(phase);

  // V2's adapter uses currentAirport for the destination name. The frozen
  // route has no origin airport, so never present that derived name as origin.
  const originLabel = String(route.origin || "起点");
  const destLabel = String(route.name || route.airportCode || "目的地");

  const thresholdM = toFiniteNumber(f.thresholdDistanceM);
  const candidateKm = toFiniteNumber(f.distanceRemainingKm);
  const rawDistKm = candidateKm !== null && candidateKm >= 0 ? candidateKm : null;
  const hasThreshold = thresholdM !== null;
  const hasRemaining = hasThreshold || rawDistKm !== null;

  const remainingKm = hasThreshold
    ? Math.max(0, thresholdM / 1000)
    : rawDistKm !== null
      ? Math.max(0, rawDistKm)
      : null;

  const routeDistKm = toFiniteNumber(route.distanceKm);
  const flightDistKm = toFiniteNumber(f.totalDistanceKm);
  const totalKm = routeDistKm !== null && routeDistKm > 0 ? routeDistKm
    : flightDistKm !== null && flightDistKm > 0 ? flightDistKm : null;

  const speedKmh = toFiniteNumber(f.speedKmh);
  const isV2 = snapshot.protocol === 2 || hasThreshold;
  const distanceMultiplier = isV2 ? CLOUD_FLIGHT_DISTANCE_MULTIPLIER : 1.0;
  const paused = f.paused === true;
  const pastThreshold =
    phase === "approach" && hasThreshold && thresholdM <= 0;

  let progressRatio = null;
  let distText = formatDistanceText(thresholdM, remainingKm);
  let etaSec = null;
  let etaText = "预计到跑道入口 —";
  let isEstimate = true;
  let outcomeState = null;

  if (phase === "boarding" || phase === "briefing") {
    progressRatio = 0;
    etaSec = null;
    etaText = "待起飞";
    isEstimate = false;
  } else if (phase === "debrief") {
    const outcome = typeof f.report?.outcome === "string" ? f.report.outcome : null;
    isEstimate = false;
    etaSec = null;
    if (outcome === "runway") {
      outcomeState = "success";
      progressRatio = 1;
      distText = "已停稳";
      etaText = "已安全停稳";
    } else if (outcome) {
      outcomeState = "failed";
      progressRatio = null;
      distText = "—";
      etaText = FAILED_OUTCOME_LABELS[outcome] || "航程未完成";
    } else {
      outcomeState = "pending";
      progressRatio = null;
      distText = "—";
      etaText = "结算中";
    }
  } else if (phase === "rollout") {
    progressRatio = 1;
    distText = "跑道内";
    etaSec = null;
    etaText = paused ? "已暂停" : "跑道滑跑中";
    isEstimate = false;
  } else {
    // Active airborne phases: takeoff / cruise / approach (or go-around)
    if (remainingKm !== null && totalKm !== null && totalKm > 0) {
      progressRatio = Math.max(0, Math.min(1, 1 - remainingKm / totalKm));
    }

    if (paused) {
      etaSec = null;
      etaText = "已暂停";
      isEstimate = false;
    } else if (phase === "takeoff") {
      etaText = "起飞中";
      isEstimate = false;
    } else if (pastThreshold) {
      etaSec = null;
      etaText = "已越过跑道入口";
      isEstimate = false;
    } else if (remainingKm !== null && speedKmh !== null && speedKmh > MIN_ETA_SPEED_KMH) {
      const effectiveSpeedKmh = speedKmh * distanceMultiplier;
      const estimate = (remainingKm / effectiveSpeedKmh) * 3600;
      if (Number.isFinite(estimate)) {
        etaSec = Math.max(0, Math.round(estimate));
        etaText = `预计到跑道入口 ${formatMmSs(etaSec)}`;
      }
      isEstimate = true;
    } else {
      etaSec = null;
      etaText = "预计到跑道入口 —";
      isEstimate = true;
    }
  }

  const progressPctText =
    progressRatio !== null ? `${(progressRatio * 100).toFixed(1)}%` : "—";

  const autopilot = typeof f.autopilot === "boolean" ? f.autopilot : null;
  const apText =
    autopilot === true
      ? "自动驾驶: 开启"
      : autopilot === false
        ? "自动驾驶: 关闭"
        : "自动驾驶: —";

  return {
    visible,
    originLabel,
    destLabel,
    totalKm,
    remainingKm,
    progressRatio,
    progressPctText,
    distText,
    etaSec,
    etaText,
    isEstimate,
    paused,
    pastThreshold,
    outcomeState,
    distanceLabel: pastThreshold || phase === "rollout" || phase === "debrief" ? "" : "距入口",
    goAround: Number.isInteger(f.goArounds) && f.goArounds > 0,
    autopilot,
    apText,
    distanceMultiplier,
    isMissingData:
      !hasRemaining &&
      phase !== "boarding" &&
      phase !== "briefing" &&
      phase !== "rollout" &&
      !(phase === "debrief" && outcomeState === "success"),
  };
}

export class RouteProgressBar {
  constructor(container) {
    this.container = container || null;
    this.visible = true;
    this.connected = false;
    this._lastKey = "";
    this._lastSnapshot = null;
    this._el = this._buildDom(this.container);
  }

  _buildDom(container) {
    if (!container || typeof document === "undefined" || typeof document.createElement !== "function") return null;
    container.textContent = "";

    const card = document.createElement("div");
    card.className = "route-progress-card";

    const header = document.createElement("div");
    header.className = "route-progress-header";

    const routeTitle = document.createElement("span");
    routeTitle.className = "route-progress-title";
    routeTitle.textContent = "起点 → 目的地";

    const etaSpan = document.createElement("span");
    etaSpan.className = "route-progress-eta";
    etaSpan.textContent = "待起飞";

    header.append(routeTitle, etaSpan);

    const trackRow = document.createElement("div");
    trackRow.className = "route-track-row";

    const originPin = document.createElement("span");
    originPin.className = "route-pin";
    originPin.textContent = "●";

    const track = document.createElement("div");
    track.className = "route-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "到跑道入口的航程进度");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");

    const fill = document.createElement("div");
    fill.className = "route-track-fill";

    const plane = document.createElement("span");
    plane.className = "route-plane-marker";
    plane.textContent = "✈";

    track.append(fill, plane);

    const destPin = document.createElement("span");
    destPin.className = "route-pin";
    destPin.textContent = "📍";

    trackRow.append(originPin, track, destPin);
    card.append(header, trackRow);

    const apPill = document.createElement("div");
    apPill.className = "route-ap-pill";
    apPill.textContent = "自动驾驶: —";

    trackRow.append(apPill);
    container.append(card);
    return { container, card, routeTitle, etaSpan, track, fill, plane, apPill };
  }

  setVisible(visible) {
    this.visible = Boolean(visible);
    if (this.container?.classList) {
      this.container.classList.toggle("hidden", !this.visible);
    }
    this._lastKey = "";
    if (this.visible) this.update(this._lastSnapshot);
  }

  setConnection(connected) {
    const next = Boolean(connected);
    if (this.connected === next) return;
    this.connected = next;
    if (this.container?.classList) {
      this.container.classList.toggle("offline", !this.connected);
    }
    this._lastKey = "";
    if (this._lastSnapshot && this.visible) {
      this.update(this._lastSnapshot);
    }
  }

  update(snapshot) {
    this._lastSnapshot = snapshot || null;
    const ui = this._el;
    if (!ui || !this.visible) return;

    const r = formatRouteProgressReadout(snapshot);
    const shouldShow = this.visible && r.visible;
    ui.container.classList?.toggle("hidden", !shouldShow);
    if (!shouldShow) {
      this._lastKey = "HIDDEN";
      return;
    }

    const titleText = `${r.goAround ? "复飞 · " : ""}${r.originLabel} → ${r.destLabel} · ${r.distanceLabel ? r.distanceLabel + " " : ""}${r.distText}`;
    const etaDisplay = this.connected ? r.etaText : "连接中断 · 最后状态";
    const widthPct = r.progressRatio !== null ? `${(r.progressRatio * 100).toFixed(1)}%` : "0%";
    const apState = r.autopilot === true ? "1" : r.autopilot === false ? "0" : "u";
    const key = `${titleText}|${etaDisplay}|${widthPct}|${r.progressRatio === null ? "m" : "k"}|${apState}|${r.paused ? 1 : 0}|${this.connected ? 1 : 0}`;
    if (key === this._lastKey) return;
    this._lastKey = key;

    ui.routeTitle.textContent = titleText;
    ui.routeTitle.setAttribute("title", titleText);
    ui.etaSpan.textContent = etaDisplay;
    ui.etaSpan.classList?.toggle("paused", r.paused);
    ui.etaSpan.classList?.toggle("offline", !this.connected);

    if (ui.fill.style) ui.fill.style.width = widthPct;
    ui.fill.classList.toggle("hidden", r.progressRatio === null);
    ui.plane.classList.toggle("hidden", r.progressRatio === null);
    if (r.progressRatio === null) ui.track.removeAttribute("aria-valuenow");
    else ui.track.setAttribute("aria-valuenow", (r.progressRatio * 100).toFixed(1));
    ui.track.setAttribute("aria-valuetext", r.progressRatio === null ? "航程未知" : `${r.progressPctText}，${r.distanceLabel ? r.distanceLabel + " " : ""}${r.distText}，${etaDisplay}`);
    if (ui.plane.style) {
      ui.plane.style.left = widthPct;
      ui.plane.style.opacity = r.progressRatio === null ? "0.4" : "1";
    }

    ui.apPill.textContent = this.connected ? r.apText : `${r.apText} · 最后状态`;
    ui.apPill.classList?.toggle("active", this.connected && r.autopilot === true);
    ui.container.classList?.toggle("offline", !this.connected);
  }

  dispose() {
    this._lastKey = "";
    this._lastSnapshot = null;
    if (this.container) {
      this.container.textContent = "";
      this.container.classList?.add("hidden");
      this.container.classList?.remove("offline");
    }
    this._el = null;
  }
}
