import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { normalizeCoopState } from "../cabin3d/src/net/CoopState.js";
import { flightGiveHint, flightInteraction } from "../cabin3d/src/net/FlightInteraction.js";
import { computeCoopMicrowaveVisual } from "../cabin3d/src/render/CoopCabin.js";
import { HudController } from "../cabin3d/src/ui/HudController.js";
import contract from "../../docs/flight-coop.contract.json" with { type: "json" };

const fixture = (name) =>
  JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-coop/${name}.json`, import.meta.url), "utf8"));
const layout = JSON.parse(
  fs.readFileSync(new URL("../../docs/flight-v2.contract.json", import.meta.url), "utf8")
).layout;

function makeEl(id = "") {
  const classes = new Set();
  return {
    id,
    className: "",
    textContent: "",
    disabled: false,
    dataset: {},
    style: { setProperty() {} },
    children: [],
    classList: {
      add(...cs) { cs.forEach((c) => classes.add(c)); },
      remove(...cs) { cs.forEach((c) => classes.delete(c)); },
      toggle(c, force) {
        if (force === undefined) {
          if (classes.has(c)) classes.delete(c);
          else classes.add(c);
        } else if (force) classes.add(c);
        else classes.delete(c);
      },
      contains(c) { return classes.has(c); },
    },
    setAttribute() {},
    removeAttribute() {},
    remove() {},
    addEventListener() {},
    append(...nodes) { this.children.push(...nodes); },
    appendChild(node) { this.children.push(node); return node; },
  };
}

function withFakeDom(fn) {
  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  const ids = new Map();
  const getById = (id) => {
    if (!ids.has(id)) ids.set(id, makeEl(id));
    return ids.get(id);
  };
  globalThis.document = {
    body: makeEl("body"),
    documentElement: makeEl("html"),
    getElementById: getById,
    querySelector: () => null,
    createElement: (tag) => makeEl(tag),
    createElementNS: (_ns, tag) => makeEl(tag),
  };
  globalThis.window = {
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
    localStorage: { getItem: () => null, setItem() {} },
  };
  try {
    return fn(ids);
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
  }
}

test("computeCoopMicrowaveVisual covers all 13 coop fixtures, paused cooking, and ready retrieval after window closes", () => {
  const files = fs.readdirSync(new URL("./fixtures/flight-coop/", import.meta.url)).filter((f) => f.endsWith(".json"));
  assert.equal(files.length, 13);
  for (const f of files) {
    const snap = normalizeCoopState(fixture(f.replace(".json", "")));
    const vis = computeCoopMicrowaveVisual(snap);
    assert.equal(vis.visible, true, `${f}: microwave visual should be visible in protocol 3`);
    assert.ok(vis.title.length > 0 && !vis.title.includes("undefined"), `${f}: valid title`);
    assert.ok(!vis.sub.includes("NaN") && !vis.sub.includes("undefined"), `${f}: valid sub`);
  }

  const cooking = normalizeCoopState(fixture("cooking"));
  const vCook = computeCoopMicrowaveVisual(cooking);
  assert.equal(vCook.title, "🔥 加热中");
  assert.match(vCook.sub, /服务器剩余 8s/);
  assert.equal(vCook.pulse, true);

  const paused = normalizeCoopState(fixture("paused"));
  const vPaused = computeCoopMicrowaveVisual(paused);
  assert.equal(vPaused.title, "⏸ 配餐已暂停");
  assert.match(vPaused.sub, /剩余 8s/);
  assert.equal(vPaused.pulse, false);

  // Ready meal retrieval remains clearly prompted even if service window closed (approach)
  const readyClosed = normalizeCoopState(fixture("ready"));
  readyClosed.service.window = "closed";
  readyClosed.phase = "approach";
  const vReadyClosed = computeCoopMicrowaveVisual(readyClosed);
  assert.equal(vReadyClosed.title, "🔔 热餐就绪");
  assert.match(vReadyClosed.sub, /取出/);
  assert.equal(vReadyClosed.accent, "#22c55e");

  // In approach, the service window stays closed while the flight may pause for a pilot.
  // A ready meal must not advertise retrieval until the authoritative flight resumes.
  readyClosed.flight.paused = true;
  const vReadyClosedPaused = computeCoopMicrowaveVisual(readyClosed);
  assert.equal(vReadyClosedPaused.title, "⏸ 配餐已暂停");
  assert.match(vReadyClosedPaused.sub, /恢复后取出/);
  assert.notEqual(vReadyClosedPaused.accent, "#22c55e");

  // V2 non-coop stays completely hidden
  const v2 = JSON.parse(fs.readFileSync(new URL("./fixtures/flight-v2/cruise.json", import.meta.url), "utf8"));
  assert.equal(computeCoopMicrowaveVisual(v2).visible, false);
});

test("FlightInteraction shows clear cold/hot meal, microwave, give, and passenger labels without changing action types", () => {
  // Cold meal held aiming at idle microwave in open cruise
  const cruise = normalizeCoopState(fixture("cruise"));
  const p = cruise.players.find((pl) => pl.id === 202);
  p.x = 0; p.z = 5.32; p.yaw = -Math.PI / 2; p.pitch = Math.atan2(1.22 - 1.56, 1.28);
  const hPut = flightInteraction(cruise, 202, layout);
  assert.equal(hPut.type, "microwave");
  assert.match(hPut.label, /放入微波炉加热/);

  const hotAtOven = normalizeCoopState(fixture("hot-held"));
  Object.assign(hotAtOven.players.find(pl => pl.id === 202), {
    x: 0, z: 5.32, yaw: -Math.PI / 2, pitch: Math.atan2(1.22 - 1.56, 1.28),
  });
  const hotHint = flightInteraction(hotAtOven, 202, layout);
  assert.equal(hotHint.type, "microwave");
  assert.match(hotHint.label, /热餐已就绪/);
  assert.doesNotMatch(hotHint.label, /放入.*加热/);

  // Cooking microwave shows server remaining seconds
  const cooking = normalizeCoopState(fixture("cooking"));
  const pc = cooking.players.find((pl) => pl.id === 202);
  pc.x = 0; pc.z = 5.32; pc.yaw = -Math.PI / 2; pc.pitch = Math.atan2(1.22 - 1.56, 1.28);
  const hCook = flightInteraction(cooking, 202, layout);
  assert.equal(hCook.type, "microwave");
  assert.match(hCook.label, /服务器剩余 8s/);

  // Ready microwave empty-handed vs holding another item
  const ready = normalizeCoopState(fixture("ready"));
  const pr = ready.players.find((pl) => pl.id === 202);
  pr.x = 0; pr.z = 5.32; pr.yaw = -Math.PI / 2; pr.pitch = Math.atan2(1.22 - 1.56, 1.28);
  assert.equal(flightInteraction(ready, 202, layout).label, "按 [E] 取出热餐");
  pr.held = "meal_2";
  assert.match(flightInteraction(ready, 202, layout).label, /需空手/);

  // Passenger hint distinguishes hot meal vs cold meal
  const hot = normalizeCoopState(fixture("hot-held"));
  const ph = hot.players.find((pl) => pl.id === 202);
  ph.x = 0; ph.z = 0.1; ph.yaw = -Math.PI / 2; ph.pitch = Math.atan2(1.18 - 1.56, 0.91);
  const hServeHot = flightInteraction(hot, 202, layout);
  assert.equal(hServeHot.type, "serve_passenger");
  assert.equal(hServeHot.targetId, "pax_1");
  assert.match(hServeHot.label, /送热餐给 3C/);

  const cold = normalizeCoopState(fixture("cold-held"));
  cold.service.window = "open";
  const pCold = cold.players.find((pl) => pl.id === 202);
  pCold.x = 0; pCold.z = 0.1; pCold.yaw = -Math.PI / 2; pCold.pitch = Math.atan2(1.18 - 1.56, 0.91);
  const hServeCold = flightInteraction(cold, 202, layout);
  assert.equal(hServeCold.type, "serve_passenger");
  assert.match(hServeCold.label, /请先加热/);

  // Give hint annotates hot vs cold meal (player 202 holding hot meal facing empty-handed 303)
  const hotGive = normalizeCoopState(fixture("hot-held"));
  const pGive = hotGive.players.find((pl) => pl.id === 202);
  const pRecv = hotGive.players.find((pl) => pl.id === 303);
  pGive.x = 0; pGive.z = 5.0; pRecv.x = 0; pRecv.z = 4.0; pGive.yaw = 0;
  const gHint = flightGiveHint(hotGive, 202);
  assert.equal(gHint.type, "give");
  assert.match(gHint.label, /🔥/);
});

test("HudController handles all 9 coop error codes, cold/hot held bar, paused microwave side panel, and offline guard", () => {
  withFakeDom((ids) => {
    const hud = new HudController();
    hud.setMode("cloud-flight", { roomCode: "COOP01", isHost: false });
    hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 42 });

    // Every new error code in flight-coop.contract.json produces a non-empty fallback toast
    for (const code of contract.newErrors) {
      hud.showActionResult({ ok: false, code });
      assert.ok(ids.get("toast").textContent.startsWith("⚠ "), `${code}: should prefix warning`);
      assert.ok(ids.get("toast").textContent.length > 4, `${code}: should map to readable Chinese fallback`);
    }

    // Offline guard refuses faking success
    hud.setNetStatus({ connected: false, label: "断开" });
    hud.showActionResult({ ok: true, code: "OK", message: "已送达" });
    assert.match(ids.get("toast").textContent, /离线/);

    // Online cold vs hot held item bar & paused microwave panel
    hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 35 });
    const coldSnap = normalizeCoopState(fixture("cold-held"));
    hud.update(coldSnap, 202, null, 0);
    assert.match(ids.get("held-item").textContent, /🧊.*冷餐.*微波炉加热/);

    const hotSnap = normalizeCoopState(fixture("hot-held"));
    hud.update(hotSnap, 202, null, 0);
    assert.match(ids.get("held-item").textContent, /🔥.*热餐.*送给未服务乘客/);

    const pausedSnap = normalizeCoopState(fixture("paused"));
    hud.update(pausedSnap, 202, null, 0);
    const panelText = ids.get("task-list").children.map((row) => row.children.map((c) => c.textContent).join(" ")).join(" | ");
    assert.match(panelText, /⏸ 微波炉已暂停/);
    assert.match(panelText, /剩余 8s/);

    hud.dispose();
  });
});
