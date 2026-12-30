import test from "node:test";
import assert from "node:assert/strict";
import {
  COCKPIT_BUTTON_SPECS,
  CLOUD_FLIGHT_COCKPIT_ACTIONS,
  formatCockpitButtonHint,
  getCameraForward,
  getCockpitButtonSpecs,
  pickCenterRayTarget,
} from "../src/render/Targeting.js";

test("pickCenterRayTarget accurately distinguishes two items 20cm apart by screen-center 3D ray", () => {
  const origin = { x: 0, y: 1.56, z: 0 };
  const items = [
    { id: "meal_left", x: -0.10, y: 0.96, z: -1.40, radius: 0.18 },
    { id: "meal_right", x: 0.10, y: 0.96, z: -1.40, radius: 0.18 },
  ];

  // Aim at left item
  const aimLeft = { x: -0.10, y: 0.96 - 1.56, z: -1.40 };
  const hitLeft = pickCenterRayTarget(origin, aimLeft, items, { maxReach: 1.85 });
  assert.equal(hitLeft?.id, "meal_left");

  // Aim at right item
  const aimRight = { x: 0.10, y: 0.96 - 1.56, z: -1.40 };
  const hitRight = pickCenterRayTarget(origin, aimRight, items, { maxReach: 1.85 });
  assert.equal(hitRight?.id, "meal_right");
});

test("pickCenterRayTarget respects authoritative maxReach (e.g. V1 1.85m) and pre-filtered candidates", () => {
  const origin = { x: 0, y: 1.56, z: 0 };
  const dir = getCameraForward(0, -0.35);
  const farItem = { id: "far_meal", x: 0, y: 0.90, z: -2.20, radius: 0.21 };
  const nearItem = { id: "near_meal", x: 0.04, y: 0.95, z: -1.45, radius: 0.21 };

  // Under V1 authoritative 1.85m reach, farItem (2.3m) is excluded
  const hit = pickCenterRayTarget(origin, dir, [farItem, nearItem], { maxReach: 1.85 });
  assert.equal(hit?.id, "near_meal");

  // Only farItem present under 1.85m reach returns null
  assert.equal(pickCenterRayTarget(origin, dir, [farItem], { maxReach: 1.85 }), null);
});

test("V2 cloud-flight cockpit button whitelist exposes only GEAR and AUTO (excludes FLAPS and PA)", () => {
  assert.equal(COCKPIT_BUTTON_SPECS.length, 4);

  const v2Specs = getCockpitButtonSpecs(CLOUD_FLIGHT_COCKPIT_ACTIONS);
  assert.deepEqual(
    v2Specs.map((s) => s.actionType),
    ["toggle_gear", "toggle_autopilot"]
  );

  // Pilot seated eye origin looking directly at each button
  const eye = { x: -0.42, y: 1.48, z: -6.12 };
  const gearSpec = COCKPIT_BUTTON_SPECS.find((s) => s.actionType === "toggle_gear");
  const flapsSpec = COCKPIT_BUTTON_SPECS.find((s) => s.actionType === "toggle_flaps");
  const autoSpec = COCKPIT_BUTTON_SPECS.find((s) => s.actionType === "toggle_autopilot");
  const paSpec = COCKPIT_BUTTON_SPECS.find((s) => s.actionType === "pa_announce");

  const aimAt = (s) => ({ x: s.x - eye.x, y: s.y - eye.y, z: s.z - eye.z });

  const hitGear = pickCenterRayTarget(eye, aimAt(gearSpec), v2Specs, { maxReach: 1.35, maxAngleRad: 0.2, defaultRadius: 0.085 });
  assert.equal(hitGear?.actionType, "toggle_gear");
  assert.ok(formatCockpitButtonHint(hitGear, { gearDown: false }).label.includes("放下起落架"));

  const hitAuto = pickCenterRayTarget(eye, aimAt(autoSpec), v2Specs, { maxReach: 1.35, maxAngleRad: 0.2, defaultRadius: 0.085 });
  assert.equal(hitAuto?.actionType, "toggle_autopilot");
  assert.ok(formatCockpitButtonHint(hitAuto, { autopilot: true }).label.includes("关闭自动驾驶"));

  // Aiming directly at disabled PA button returns null when V2 whitelist is active
  const hitPaInV2 = pickCenterRayTarget(eye, aimAt(paSpec), v2Specs, { maxReach: 1.35, maxAngleRad: 0.14, defaultRadius: 0.085 });
  assert.equal(hitPaInV2, null);

  // Aiming directly at FLAPS in local mode (no whitelist) still hits FLAPS
  const hitFlapsLocal = pickCenterRayTarget(eye, aimAt(flapsSpec), getCockpitButtonSpecs(null), {
    maxReach: 1.35,
    maxAngleRad: 0.2,
    defaultRadius: 0.085,
  });
  assert.equal(hitFlapsLocal?.actionType, "toggle_flaps");
});
