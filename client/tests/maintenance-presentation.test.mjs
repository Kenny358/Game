import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createItemMesh } from "../cabin3d/src/render/ItemFactory.js";
import { normalizeMaintenanceState } from "../cabin3d/src/net/MaintenanceState.js";
import { AircraftMinimap } from "../cabin3d/src/ui/AircraftMinimap.js";
import {normalizeShiftState} from '../cabin3d/src/net/ShiftState.js';
import { HudController } from "../cabin3d/src/ui/HudController.js";

const fixture = (name) =>
  JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-maintenance/${name}.json`, import.meta.url), "utf8"));
const layout = JSON.parse(
  fs.readFileSync(new URL("./fixtures/flight-maintenance-layout.json", import.meta.url), "utf8")
);

function makeEl(id = "") {
  const classes = new Set();
  const attrs = {};
  const listeners = new Map();
  let content = '';
  return {
    id,
    className: "",
    get textContent() { return content; },
    set textContent(value) { content=String(value);this.children.length=0; },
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
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] ?? null; },
    removeAttribute(k) { delete attrs[k]; },
    remove() {},
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
    dispatch(type, ev = {}) { for (const fn of listeners.get(type) || []) fn(ev); },
    append(...nodes) { this.children.push(...nodes); },
    appendChild(node) { this.children.push(node); return node; },
  };
}

function withFakeDom(fn) {
  const prevDoc = globalThis.document;
  const prevWin = globalThis.window;
  const ids = new Map();
  const storage = new Map();
  const winListeners = new Map();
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
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, new Set());
      winListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) { winListeners.get(type)?.delete(fn); },
    dispatch(type, ev = {}) { for (const fn of winListeners.get(type) || []) fn(ev); },
    dispatchEvent() {},
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
    },
  };
  try {
    return fn({ ids, storage, win: globalThis.window });
  } finally {
    globalThis.document = prevDoc;
    globalThis.window = prevWin;
  }
}

test("ItemFactory builds a dedicated multi-part 3D wrench model instead of the fallback cube", () => {
  const wrench = createItemMesh("wrench", "#94a3b8");
  const fallback = createItemMesh("unknown_kind", "#94a3b8");
  assert.equal(fallback.children.length, 1);
  let meshCount = 0;
  wrench.traverse((obj) => { if (obj.isMesh) meshCount += 1; });
  assert.ok(meshCount >= 6, `expected multi-part wrench with >=6 meshes, got ${meshCount}`);
});

test("AircraftMinimap supports user collapse/expand with localStorage persistence and preserves contract fields", () => {
  withFakeDom(({ ids, storage }) => {
    const root = ids.get("aircraft-minimap") || globalThis.document.getElementById("aircraft-minimap");
    const map = new AircraftMinimap(root);
    map.setLayout(layout);
    assert.equal(map.collapsed, false);
    assert.equal(root.classList.contains("is-collapsed"), false);
    assert.equal(map.fuelEl, undefined);
    assert.equal(map.hazardLayer, undefined);

    map.toggleCollapsed();
    assert.equal(map.collapsed, true);
    assert.equal(root.classList.contains("is-collapsed"), true);
    assert.equal(storage.get("cabin_minimap_collapsed"), "true");
    map.setConnection(true);
    const active=normalizeMaintenanceState(fixture('leak-active'));
    map.update(active,202);
    assert.equal(map.markers.size,3);
    const marker=map.markers.get(202).dot;
    const oldX=marker.getAttribute('cx');
    active.players.find(p=>p.id===202).x=-.5;map.update(active,202);
    assert.notEqual(marker.getAttribute('cx'),oldX,'collapsed markers must keep receiving authority');
    const oldButton=map.collapseBtn;map.dispose();oldButton.dispatch('click');
    assert.equal(map.collapsed,true,'disposed button listener must be removed');

    // Re-instantiating reads persisted collapsed preference
    const map2 = new AircraftMinimap(root);
    assert.equal(map2.collapsed, true);
    assert.equal(root.classList.contains("is-collapsed"), true);
    map2.setCollapsed(false);
    assert.equal(storage.get("cabin_minimap_collapsed"), "false");
    map2.dispose();
  });
});

test("HudController [M] hotkey & #minimap-btn toggle minimap in cloud-flight only and clean up on dispose", () => {
  withFakeDom(({ ids, win }) => {
    const hud = new HudController();
    hud.setMode("cloud-flight", { roomCode: "P40001", isHost: true, layout });
    hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 28 });

    assert.equal(hud.minimap.collapsed, false);
    win.dispatch("keydown", { code: "KeyM", repeat: false });
    assert.equal(hud.minimap.collapsed, true);
    win.dispatch('keydown',{code:'KeyM',repeat:true});
    assert.equal(hud.minimap.collapsed,true,'key repeat must not retrigger');
    assert.match(ids.get("minimap-btn").textContent, /显示小地图/);

    // Input focus ignores M hotkey
    win.dispatch("keydown", { code: "KeyM", repeat: false, target: { tagName: "INPUT" } });
    assert.equal(hud.minimap.collapsed, true);

    // Top-bar button expands minimap
    ids.get("minimap-btn").dispatch("click");
    assert.equal(hud.minimap.collapsed, false);
    assert.match(ids.get("minimap-btn").textContent, /收起小地图/);

    // Non-cloud-flight ignores M hotkey
    hud.setMode("cloud-training");
    win.dispatch("keydown", { code: "KeyM", repeat: false });
    assert.equal(hud.minimap.collapsed, false);
    hud.dispose();
    // Listener removed cleanly after dispose
    hud.mode = "cloud-flight";
    win.dispatch("keydown", { code: "KeyM", repeat: false });
    assert.equal(hud.minimap.collapsed, false);
    ids.get('minimap-btn').dispatch('click');
    assert.equal(hud.minimap.collapsed,false,'disposed toolbar listener must be removed');
  });
});

test("HudController renders free-role shared task board & piloting dataset cleanly across all 14 frozen P4 fixtures", () => {
  withFakeDom(({ ids }) => {
    const hud = new HudController();
    hud.setMode("cloud-flight", { roomCode: "P40001", isHost: false, layout });
    hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 32 });

    const files = fs
      .readdirSync(new URL("./fixtures/flight-maintenance/", import.meta.url))
      .filter((f) => f.endsWith(".json"));
    assert.equal(files.length, 14);

    for (const file of files) {
      const snap = normalizeMaintenanceState(fixture(file.replace(".json", "")));
      hud.update(snap, 202, null, 0);
      const rows = ids.get("task-list").children.map((row) =>
        row.children.map((c) => c.textContent).join(" ")
      );
      const joined = rows.join(" | ");
      assert.ok(rows.length >= 2, `${file}: expected shared task board rows`);
      assert.ok(!joined.includes("undefined") && !joined.includes("NaN"), `${file}: no undefined/NaN`);
      assert.match(joined, /当前驾驶|驾驶席空缺/, `${file}: should always display shared cockpit status`);
    }

    // Walking in cabin sets data-piloting="false"; seated pilot sets data-piloting="true"
    const active = normalizeMaintenanceState(fixture("leak-active"));
    hud.update(active, 202, null, 0);
    assert.equal(globalThis.document.body.dataset.piloting, "false");
    const cabinText = ids.get("task-list").children.map((r) => r.children.map((c) => c.textContent).join(" ")).join(" | ");
    assert.match(cabinText, /当前驾驶 机长（样例）/);
    assert.match(cabinText, /客舱管路漏水/);

    hud.update(active, 101, null, 0);
    assert.equal(globalThis.document.body.dataset.piloting, "true");
    assert.match(ids.get("held-item").textContent, /驾驶中/);

    // Holding wrench shows concise wrench guidance
    const held = normalizeMaintenanceState(fixture("wrench-held"));
    hud.update(held, 202, null, 0);
    assert.match(ids.get("held-item").textContent, /🔧 维修扳手/);

    hud.dispose();
  });
});

// P5 shares the same pause semantics; a reserved pilot seat is not vacant.
test('P5 input pause uses the actual pilot reason in the shared board',()=>{
 withFakeDom(({ids})=>{
  const raw=JSON.parse(fs.readFileSync(new URL('./fixtures/flight-shift/paused.json',import.meta.url)));
  raw.flight.pauseReason='pilot_unresponsive';raw.players.find(p=>p.id===raw.flight.pilotId).connected=true;
  const hud=new HudController();hud.setMode('cloud-flight',{roomCode:'P5',layout});hud.setNetStatus({connected:true,label:'connected'});
  hud.update(normalizeShiftState(raw),202,null,0);
  const text=ids.get('task-list').children.map(r=>r.children.map(c=>c.textContent).join(' ')).join(' | ');
  assert.match(text,/驾驶输入中断/);assert.doesNotMatch(text,/驾驶席为空/);
  const held=JSON.parse(fs.readFileSync(new URL('./fixtures/flight-shift/cold-held.json',import.meta.url)));
  held.phase='cruise';held.mission.state='active';held.flight.paused=true;held.service.window='paused';
  hud.update(normalizeShiftState(held),202,null,0);assert.match(ids.get('held-item').textContent,/配餐暂停/);
  held.phase='approach';held.flight.paused=false;held.service.window='closed';
  hud.update(normalizeShiftState(held),202,null,0);assert.match(ids.get('held-item').textContent,/已结束/);hud.dispose();
 });
});
