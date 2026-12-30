// V2 wire validation and presentation defaults. No flight integration or scoring here.
const phases = new Set(["boarding", "takeoff", "cruise", "approach", "rollout", "debrief"]);
const outcomes = new Set(["runway", "crash", "water", "overrun", "missed_approach", "timeout"]);
const numeric = ["throttle", "speedKmh", "altitudeM", "verticalSpeedMps", "pitchDeg", "rollDeg",
  "headingOffsetKm", "lateralOffsetM", "distanceRemainingKm", "thresholdDistanceM", "totalDistanceKm",
  "runwayLengthM", "runwayPosM", "brakeZoneStartM", "brakeZoneEndM", "hull", "elapsedSec",
  "servedCount", "targetServeCount", "goArounds"];
const boolean = ["doorOpen", "braking", "autopilot", "gearDown", "flapsDown", "bellyLanding", "paused", "serviceEnabled"];
export const FLIGHT_ACTIONS = new Set(["grab", "drop", "give", "enter_cockpit", "leave_cockpit",
  "toggle_door", "toggle_autopilot", "toggle_gear", "restart_flight", "microwave", "serve_passenger"]);

export function normalizeFlightState(raw) {
  const f = raw?.flight;
  if (raw?.protocol !== 2 || !/^[a-f0-9]{32}$/.test(raw?.runId || "") || typeof raw?.epoch !== "string"
      || !phases.has(raw.phase) || !Number.isSafeInteger(raw.tick) || raw.tick < 0
      || !Number.isSafeInteger(raw.revision) || raw.revision < 0
      || !Array.isArray(raw.players) || raw.players.length > 6 || !Array.isArray(raw.items)
      || !raw.route || typeof raw.route.id !== "string" || !f
      || numeric.some((key) => typeof f[key] !== "number" || !Number.isFinite(f[key]))
      || boolean.some((key) => typeof f[key] !== "boolean")
      || !raw.capabilities || !Array.isArray(raw.capabilities.actions)
      || raw.capabilities.actions.some((name) => !FLIGHT_ACTIONS.has(name))
      || !Array.isArray(raw.passengers) || !Array.isArray(raw.events)
      || !raw.microwave || !["idle", "cooking", "ready"].includes(raw.microwave.state)
      || !Number.isFinite(raw.microwave.timer)) throw new Error("V2 机舱状态不兼容，请刷新页面");
  const ids = new Set();
  for (const p of raw.players) {
    if (!Number.isSafeInteger(p.id) || p.id <= 0 || ids.has(p.id) || typeof p.piloting !== "boolean"
        || ![p.x, p.z, p.yaw, p.pitch].every(Number.isFinite)) throw new Error("V2 成员状态不兼容");
    ids.add(p.id);
  }
  if (!(f.pilotId === null || ids.has(f.pilotId))
      || raw.players.some((p) => p.piloting !== (p.id === f.pilotId))) throw new Error("V2 驾驶席状态不兼容");
  if (raw.phase === "debrief" && (!f.report || !outcomes.has(f.report.outcome)
      || !["S", "A", "B", "F"].includes(f.report.grade))) throw new Error("V2 结算不完整");
  return { ...raw, routeChoices: [], currentAirport: raw.route.name, day: 1, cycleFlight: 1,
    bankCash: 0, quota: 0, hazards: [], projectiles: [],
    players: raw.players.map((p) => ({ y: 0, zone: "cabin", crouching: false, isBot: false,
      overboard: false, arrestedTimer: 0, slapStunTimer: 0, ...p })),
    items: raw.items.map((item) => ({ category: "tool", color: "#facc15", ...item })),
    flight: { roofHatchOpen: false, roofHatchTorn: false, roofHatchOpenSec: 0,
      boost: false, turbulence: 0, skyHazard: null, powerOn: true, seatbeltSign: true, ...f } };
}
