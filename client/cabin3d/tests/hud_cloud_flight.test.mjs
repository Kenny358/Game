import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { HudController } from "../src/ui/HudController.js";

const fixtures = JSON.parse(
  fs.readFileSync(new URL("./fixtures/flight_v2_samples.json", import.meta.url), "utf8")
);

function createMockHudDom() {
  function makeEl(id = "", tag = "div") {
    const classes = new Set();
    const listeners = new Map();
    let _text = "";
    return {
      id,
      tagName: tag.toUpperCase(),
      disabled: false,
      get textContent() {
        return _text;
      },
      set textContent(v) {
        _text = String(v);
        if (_text === "") {
          this.clearCount += 1;
          this.children = [];
        }
      },
      clearCount: 0,
      className: "",
      style: { setProperty(k, v) { this[k] = v; } },
      dataset: {},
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
      append(...nodes) { this.children.push(...nodes); },
      appendChild(child) { this.children.push(child); return child; },
      addEventListener(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, []);
        listeners.get(ev).push(fn);
      },
      dispatch(ev) {
        for (const fn of listeners.get(ev) || []) fn();
      },
      getBoundingClientRect() {
        return { top: 0, bottom: 88, height: 88 };
      },
    };
  }

  const ids = [
    "quota-text", "net-status", "m-speed", "m-alt", "m-dist", "m-hull", "m-fuel",
    "m-ap", "m-gear", "m-throttle", "m-vs", "m-lat", "tr-room", "tr-online", "tr-rtt", "tr-transfers",
    "side-panel-title", "task-list", "warning-banner", "interaction-prompt", "toast",
    "held-item", "throw-bar", "throw-fill", "briefing-overlay", "briefing-sub",
    "route-grid", "ai-toggle", "debrief-overlay", "receipt-box", "continue-btn",
    "help-overlay", "help-title", "help-local-body", "help-training-body",
    "help-cloud-flight-body", "quality-btn", "mute-btn", "help-btn", "close-help-btn",
  ];
  const byId = new Map(ids.map((id) => [id, makeEl(id)]));
  const topBar = makeEl("top-bar");
  const bottomDock = makeEl("bottom-dock");
  const crosshair = makeEl("crosshair");
  const body = makeEl("body", "body");
  const docEl = makeEl("html", "html");

  globalThis.ResizeObserver = undefined;
  globalThis.document = {
    body,
    documentElement: docEl,
    getElementById: (id) => byId.get(id) || null,
    querySelector: (sel) => {
      if (sel === ".top-bar") return topBar;
      if (sel === ".bottom-dock") return bottomDock;
      if (sel === ".crosshair") return crosshair;
      return null;
    },
    createElement: (tag) => makeEl("", tag),
  };
  globalThis.window = {
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
  };

  return { byId, crosshair, body };
}

test("cloud-flight HUD renders cruise, pause states, and skips redundant side-panel DOM rebuilds", () => {
  const { byId, crosshair, body } = createMockHudDom();
  const hud = new HudController();
  hud.setMode("cloud-flight", { roomCode: fixtures.roomCode, isHost: true });
  hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 36 });

  assert.equal(body.dataset.hudMode, "cloud-flight");
  assert.equal(byId.get("help-cloud-flight-body").classList.contains("hidden"), false);
  assert.equal(byId.get("help-local-body").classList.contains("hidden"), true);

  hud.update(fixtures.cruise, "p1", { type: "toggle_autopilot", label: "[E] 关闭自动驾驶" }, 0);
  assert.equal(byId.get("m-speed").textContent, "310 km/h");
  assert.equal(byId.get("m-alt").textContent, "1200 m");
  assert.equal(byId.get("m-dist").textContent, "7.4 km");
  assert.equal(byId.get("m-ap").textContent, "ON");
  assert.equal(crosshair.classList.contains("locked"), true);
  assert.equal(byId.get("task-list").clearCount, 1);

  // Identical state must NOT rebuild side panel DOM
  hud.update(fixtures.cruise, "p1", { type: "toggle_autopilot", label: "[E] 关闭自动驾驶" }, 0);
  assert.equal(byId.get("task-list").clearCount, 1);

  // AP takeover pause displays explicit pause banner & side panel row
  hud.update(fixtures.paused_ap_takeover, "p1", null, 0);
  assert.equal(byId.get("warning-banner").classList.contains("hidden"), false);
  assert.ok(byId.get("warning-banner").textContent.includes("暂停"));
  assert.ok(byId.get("warning-banner").textContent.includes("4km"));
  assert.equal(byId.get("task-list").clearCount, 2);

  // Pilot disconnect pause displays disconnect grace notice
  hud.update(fixtures.paused_pilot_disconnect, "p2", null, 0);
  assert.ok(byId.get("warning-banner").textContent.includes("驾驶员已断线"));

  // Rollout phase displays green zone braking banner
  hud.update(fixtures.rollout, "p1", null, 0);
  assert.ok(byId.get("warning-banner").textContent.includes("跑道刹车"));
  assert.ok(byId.get("warning-banner").textContent.includes("绿区内"));

  hud.dispose();
});

test("cloud-flight debrief enforces host-only restart and never defaults missing fields to success/A", () => {
  const { byId } = createMockHudDom();
  let restartCalls = 0;
  const hud = new HudController({
    onRestartFlight: () => { restartCalls += 1; },
  });
  hud.setMode("cloud-flight", { roomCode: fixtures.roomCode });
  hud.setNetStatus({ connected: true, label: "已连接", latencyMs: 28 });

  // 1. Missing report fields must NOT render default grade A or success
  hud.update(fixtures.debrief_missing_fields, "p1", null, 0);
  const missingHeading = byId.get("receipt-box").children[0].textContent;
  assert.ok(!missingHeading.includes("评级 A"));
  assert.ok(missingHeading.includes("等待权威结果"));

  // 2. Non-host (p2) sees disabled restart button & clicking does not fire callback
  hud.update(fixtures.debrief_success_s, "p2", null, 0);
  assert.equal(byId.get("continue-btn").disabled, true);
  assert.equal(byId.get("continue-btn").textContent, "⏳ 等待房主再开一趟");
  byId.get("continue-btn").dispatch("click");
  assert.equal(restartCalls, 0);

  // 3. Host (p1) sees enabled restart button & clicking triggers onRestartFlight
  hud.update(fixtures.debrief_success_s, "p1", null, 0);
  assert.equal(byId.get("continue-btn").disabled, false);
  assert.equal(byId.get("continue-btn").textContent, "🔄 再来一趟 (返回登机)");
  byId.get("continue-btn").dispatch("click");
  assert.equal(restartCalls, 1);

  // 4. Failure debrief renders F & overrun outcome clearly
  hud.update(fixtures.debrief_failure_overrun, "p1", null, 0);
  const failHeading = byId.get("receipt-box").children[0].textContent;
  assert.ok(failHeading.includes("评级 F"));

  // 5. Offline guard disables restart & blocks offline action toast
  hud.setNetStatus({ connected: false, label: "连接中断", latencyMs: null });
  hud.update(fixtures.debrief_success_s, "p1", null, 0);
  assert.equal(byId.get("continue-btn").disabled, true);
  byId.get("continue-btn").dispatch("click");
  assert.equal(restartCalls, 1);

  hud.showActionResult({ ok: true, message: "should be blocked" });
  assert.ok(byId.get("toast").textContent.includes("离线"));

  hud.dispose();
});

test("frozen server fixtures show driving only, translated pause and no meal score", () => {
  const { byId } = createMockHudDom();
  const hud = new HudController();
  hud.setMode("cloud-flight");hud.setNetStatus({connected:true,label:"online"});
  const read = name => JSON.parse(fs.readFileSync(new URL(`../../tests/fixtures/flight-v2/${name}.json`, import.meta.url)));
  const text = el => [el.textContent,...el.children.map(text)].join(" ");
  for (const name of ["boarding","takeoff","cruise","approach","rollout"]) {
    const s=read(name);hud.update(s,s.hostId,null,0);
    assert.doesNotMatch(text(byId.get("task-list")),/热餐|微波炉|点单/);
  }
  const paused=read("awaiting-pilot");hud.update(paused,paused.hostId,null,0);
  assert.match(byId.get("warning-banner").textContent,/4km.*驾驶席为空/);
  paused.flight.pauseReason="pilot_unresponsive";hud.update(paused,paused.hostId,null,0);
  assert.match(byId.get("warning-banner").textContent,/输入中断/);
  const debrief=read("debrief");hud.update(debrief,debrief.hostId,null,0);
  assert.doesNotMatch(text(byId.get("receipt-box")),/热餐|0 \/ 0/);
  assert.match(text(byId.get("receipt-box")),/安全停稳/);
  const failure=read("failed-debrief");failure.flight.report.outcome="missed_approach";hud.update(failure,failure.hostId,null,0);
  assert.match(text(byId.get("receipt-box")),/复飞次数/);hud.dispose();
});


test("V2 HUD binds server readouts and preserves their signs across phase updates", () => {
  const {byId}=createMockHudDom();const hud=new HudController();hud.setMode("cloud-flight");hud.setNetStatus({connected:true});
  const s=JSON.parse(fs.readFileSync(new URL("../../tests/fixtures/flight-v2/approach.json",import.meta.url)));
  Object.assign(s.flight,{throttle:.615,verticalSpeedMps:-7.2,lateralOffsetM:26});
  hud.update(s,s.hostId,null,0);assert.equal(byId.get("m-throttle").textContent,"62%");assert.equal(byId.get("m-vs").textContent,"-7.2 m/s");assert.equal(byId.get("m-vs").className,"danger");assert.equal(byId.get("m-lat").textContent,"右 26.0 m");assert.equal(byId.get("m-lat").className,"danger");
  s.phase="boarding";Object.assign(s.flight,{throttle:0,verticalSpeedMps:0,lateralOffsetM:0});hud.update(s,s.hostId,null,0);
  assert.equal(byId.get("m-throttle").textContent,"0%");assert.equal(byId.get("m-vs").textContent,"0.0 m/s");assert.equal(byId.get("m-vs").className,"");assert.equal(byId.get("m-lat").textContent,"中线 0.0 m");hud.dispose();
});
