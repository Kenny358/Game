import test from "node:test";
import assert from "node:assert/strict";
import { InputController } from "../src/input/InputController.js";

function createMockInputEnv() {
  const winListeners = new Map();
  const docListeners = new Map();
  const canvasListeners = new Map();

  const makeTarget = (map) => ({
    addEventListener(ev, fn) {
      if (!map.has(ev)) map.set(ev, new Set());
      map.get(ev).add(fn);
    },
    removeEventListener(ev, fn) {
      map.get(ev)?.delete(fn);
    },
    dispatch(ev, payload = {}) {
      for (const fn of map.get(ev) || []) fn(payload);
    },
  });

  const win = makeTarget(winListeners);
  const doc = { ...makeTarget(docListeners), hidden: false, pointerLockElement: null };
  const canvas = { ...makeTarget(canvasListeners), requestPointerLock: () => {} };

  globalThis.window = win;
  globalThis.document = doc;
  return { win, doc, canvas, winListeners, docListeners, canvasListeners };
}

test("InputController cloud-flight mode enables 4 pilot axes + brake and disables boost/slap/throw/flaps/PA", () => {
  const { win, doc, canvas } = createMockInputEnv();
  const called = [];
  const input = new InputController(canvas, {
    onInteract: () => called.push("interact"),
    onGive: () => called.push("give"),
    onDrop: () => called.push("drop"),
    onAutopilot: () => called.push("autopilot"),
    onGear: () => called.push("gear"),
    onSlap: () => called.push("slap"),
    onFlapsOrHatch: () => called.push("flaps"),
    onBroadcast: () => called.push("pa"),
    onThrow: () => called.push("throw"),
  });

  input.setMode("cloud-flight");
  assert.equal(input.mode, "cloud-flight");
  input.setEnabled(true);

  // Allowed V2 keys fire
  win.dispatch("keydown", { code: "KeyE", repeat: false });
  win.dispatch("keydown", { code: "KeyG", repeat: false });
  win.dispatch("keydown", { code: "KeyQ", repeat: false });
  win.dispatch("keydown", { code: "KeyP", repeat: false });
  win.dispatch("keydown", { code: "KeyL", repeat: false });

  // Disallowed keys in V2 must be ignored
  win.dispatch("keydown", { code: "KeyR", repeat: false });
  win.dispatch("keydown", { code: "KeyF", repeat: false });
  win.dispatch("keydown", { code: "KeyB", repeat: false });

  assert.deepEqual(called, ["interact", "give", "drop", "autopilot", "gear"]);

  // Right-click in cloud-flight drops immediately and never charges throw
  canvas.dispatch("mousedown", { button: 2 });
  assert.equal(input.getThrowCharge(), 0);
  win.dispatch("mouseup", { button: 2 });
  assert.deepEqual(called, ["interact", "give", "drop", "autopilot", "gear", "drop"]);

  // Hold Shift + S + D + Space while piloting: 4 pilot axes active, pilotBoost MUST be false
  win.dispatch("keydown", { code: "ShiftLeft", repeat: false });
  win.dispatch("keydown", { code: "KeyS", repeat: false });
  win.dispatch("keydown", { code: "KeyD", repeat: false });
  win.dispatch("keydown", { code: "Space", repeat: false, preventDefault() {} });

  const pilotSample = input.sampleInput(true);
  assert.equal(pilotSample.forward, 0);
  assert.equal(pilotSample.strafe, 0);
  assert.equal(pilotSample.pilotThrottle, 1);
  assert.equal(pilotSample.pilotPitch, 1);
  assert.equal(pilotSample.pilotRoll, 1);
  assert.equal(pilotSample.pilotBrake, true);
  assert.equal(pilotSample.pilotBoost, false);

  // When not piloting, pilot axes are 0 and crouch is disabled in cloud-flight
  win.dispatch("keydown", { code: "KeyC", repeat: false });
  const walkSample = input.sampleInput(false);
  assert.equal(walkSample.forward, -1);
  assert.equal(walkSample.strafe, 1);
  assert.equal(walkSample.crouching, false);
  assert.equal(walkSample.pilotThrottle, 0);
  assert.equal(walkSample.pilotBrake, false);

  // Window blur clears all held pilot axes
  win.dispatch("blur");
  const afterBlur = input.sampleInput(true);
  assert.equal(afterBlur.pilotThrottle, 0);
  assert.equal(afterBlur.pilotPitch, 0);
  assert.equal(afterBlur.pilotRoll, 0);
  assert.equal(afterBlur.pilotBrake, false);

  // Tab hidden (visibilitychange) also clears held pilot axes
  win.dispatch("keydown", { code: "ShiftLeft", repeat: false });
  doc.hidden = true;
  doc.dispatch("visibilitychange");
  assert.equal(input.sampleInput(true).pilotThrottle, 0);

  input.dispose();
});
