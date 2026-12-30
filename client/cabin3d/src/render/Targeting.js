/**
 * Screen-center 3D ray targeting for precise directional selection of nearby items
 * and physical cockpit console buttons.
 *
 * Pure JS (zero DOM or Three.js dependencies) so it can be unit-tested in Node
 * and shared cleanly between CabinScene (visual highlight) and interaction resolvers.
 */

/**
 * Computes unit 3D forward vector matching Three.js YXZ Euler camera convention
 * (yaw around +Y where yaw=0 faces -Z, pitch around +X where pitch<0 looks down).
 */
export function getCameraForward(yaw = 0, pitch = 0) {
  const cosP = Math.cos(pitch);
  return {
    x: -Math.sin(yaw) * cosP,
    y: Math.sin(pitch),
    z: -Math.cos(yaw) * cosP,
  };
}

/**
 * Picks the single best 3D target aligned with the screen-center ray.
 *
 * Unlike 2D horizontal distance scoring, this projects every candidate onto the
 * exact 3D camera center ray and ranks primarily by angular deviation from center,
 * so two adjacent items on a counter or floor never fight each other when the
 * crosshair points directly at one of them.
 *
 * @param {object} origin - { x, y, z } camera world position
 * @param {object} dir - { x, y, z } normalized 3D camera forward vector
 * @param {Array<object>} candidates - items with { id, x, y, z, radius? }
 * @param {object} [opts]
 * @param {number} [opts.maxReach=2.65] - max 3D distance from origin
 * @param {number} [opts.maxAngleRad=0.26] - max angular cone (~15 deg) from screen center
 * @param {number} [opts.defaultRadius=0.22] - hit sphere radius for ray-inside-target check
 * @returns {object|null} winning candidate or null
 */
export function pickCenterRayTarget(origin, dir, candidates, opts = {}) {
  if (!origin || !dir || !Array.isArray(candidates) || candidates.length === 0) {
    return null;
  }

  const maxReach = opts.maxReach ?? 2.65;
  const maxAngleRad = opts.maxAngleRad ?? 0.26; // ~14.9 degrees
  const defaultRadius = opts.defaultRadius ?? 0.22;

  const dirLen = Math.hypot(dir.x, dir.y, dir.z) || 1;
  const dx = dir.x / dirLen;
  const dy = dir.y / dirLen;
  const dz = dir.z / dirLen;

  let best = null;
  let bestScore = Infinity;

  for (const c of candidates) {
    if (!c) continue;
    const vx = c.x - origin.x;
    const vy = c.y - origin.y;
    const vz = c.z - origin.z;
    const dist = Math.hypot(vx, vy, vz);
    if (dist > maxReach || dist < 1e-4) continue;

    // Forward projection along center ray
    const proj = vx * dx + vy * dy + vz * dz;
    if (proj <= 0.02) continue;

    // Perpendicular distance from center ray to target center
    const px = vx - dx * proj;
    const py = vy - dy * proj;
    const pz = vz - dz * proj;
    const perpDist = Math.hypot(px, py, pz);

    const radius = c.radius ?? defaultRadius;
    const angleRad = Math.atan2(perpDist, proj);

    // Must either intersect target hit-sphere directly OR lie inside tight center cone
    const directHit = perpDist <= radius * 1.15;
    if (!directHit && angleRad > maxAngleRad) continue;

    // Prioritize exact screen-center angle first; direct hits get a clean edge over grazing neighbors
    const score = angleRad + (directHit ? 0 : 0.08) + dist * 0.012;
    if (score < bestScore) {
      bestScore = score;
      best = c;
    }
  }

  return best;
}

/**
 * Standard 4 physical cockpit console buttons (positions in aircraft world coordinates)
 * placed right below the pilot's windshield so looking down lets you aim & click each one.
 */
export const COCKPIT_BUTTON_SPECS = [
  {
    id: "btn_gear",
    actionType: "toggle_gear",
    shortLabel: "GEAR",
    title: "起落架",
    x: -0.74,
    y: 1.015,
    z: -6.70,
    radius: 0.085,
    accentHex: 0x22c55e,
  },
  {
    id: "btn_flaps",
    actionType: "toggle_flaps",
    shortLabel: "FLAPS",
    title: "襟翼",
    x: -0.53,
    y: 1.015,
    z: -6.70,
    radius: 0.085,
    accentHex: 0x38bdf8,
  },
  {
    id: "btn_autopilot",
    actionType: "toggle_autopilot",
    shortLabel: "AUTO",
    title: "自动驾驶",
    x: -0.32,
    y: 1.015,
    z: -6.70,
    radius: 0.085,
    accentHex: 0xfacc15,
  },
  {
    id: "btn_pa",
    actionType: "pa_announce",
    shortLabel: "PA",
    title: "机长广播",
    x: -0.11,
    y: 1.015,
    z: -6.70,
    radius: 0.085,
    accentHex: 0xf97316,
  },
];

/**
 * V2 cloud-flight cockpit button whitelist: only GEAR and AUTO are active;
 * FLAPS and PA are hidden/disabled in V2 so players never get fake success feedback.
 */
export const CLOUD_FLIGHT_COCKPIT_ACTIONS = ["toggle_gear", "toggle_autopilot"];

/**
 * Returns cockpit button specs filtered by an optional whitelist of action types.
 */
export function getCockpitButtonSpecs(allowedActions = null) {
  if (!allowedActions) return COCKPIT_BUTTON_SPECS;
  const allowSet = allowedActions instanceof Set ? allowedActions : new Set(allowedActions);
  return COCKPIT_BUTTON_SPECS.filter((spec) => allowSet.has(spec.actionType));
}

/**
 * Formats an actionable HUD prompt for a hovered cockpit button given current flight state.
 */
export function formatCockpitButtonHint(btn, flight = null) {
  if (!btn) return null;
  if (btn.actionType === "toggle_gear") {
    const down = flight ? Boolean(flight.gearDown) : true;
    return {
      type: "toggle_gear",
      buttonId: btn.id,
      label: down ? "按 [E / 左键] 收起起落架 (GEAR UP)" : "按 [E / 左键] 放下起落架 (GEAR DOWN)",
    };
  }
  if (btn.actionType === "toggle_flaps") {
    const down = flight ? Boolean(flight.flapsDown) : true;
    return {
      type: "toggle_flaps",
      buttonId: btn.id,
      label: down ? "按 [E / 左键] 收回襟翼 (FLAPS OFF)" : "按 [E / 左键] 展开襟翼 (FLAPS ON)",
    };
  }
  if (btn.actionType === "toggle_autopilot") {
    const on = flight ? Boolean(flight.autopilot) : false;
    return {
      type: "toggle_autopilot",
      buttonId: btn.id,
      label: on ? "按 [E / 左键] 关闭自动驾驶 (AP OFF)" : "按 [E / 左键] 开启自动驾驶 (AP ON)",
    };
  }
  if (btn.actionType === "pa_announce") {
    const cd = flight?.paCooldown > 0 ? ` (冷却 ${Math.ceil(flight.paCooldown)}s)` : "";
    return {
      type: "pa_announce",
      buttonId: btn.id,
      label: `按 [E / 左键] 发起机长广播 (PA)${cd}`,
    };
  }
  return null;
}
