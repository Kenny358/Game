import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  CLOUD_FLIGHT_DISTANCE_MULTIPLIER,
  RouteProgressBar,
  formatRouteProgressReadout,
} from "../cabin3d/src/ui/RouteProgressBar.js";

const FIXTURE_DIR = new URL("./fixtures/flight-v2/", import.meta.url).pathname;

function loadFixture(name) {
  const p = path.join(FIXTURE_DIR, name);
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function makeFakeElement(tag = "div") {
  const classes = new Set();
  const el = {
    tagName: tag.toUpperCase(),
    className: "",
    textContent: "",
    style: {},
    attrs: {},
    setAttribute(k,v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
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
  };
  return el;
}

function withFakeDom(fn) {
  const prevDoc = globalThis.document;
  globalThis.document = {
    createElement(tag) {
      return makeFakeElement(tag);
    },
  };
  try {
    return fn();
  } finally {
    globalThis.document = prevDoc;
  }
}

test("RouteProgressBar aligns V2 ETA strictly with 1.45x multiplier and explicit 预计到跑道入口 label on official fixtures", () => {
  const cruise = loadFixture("cruise.json");
  const r = formatRouteProgressReadout(cruise);

  assert.equal(r.visible, true);
  assert.equal(r.distanceMultiplier, CLOUD_FLIGHT_DISTANCE_MULTIPLIER);
  assert.equal(r.isEstimate, true);
  assert.match(r.etaText, /^预计到跑道入口 \d+:\d{2}$/);

  const remKm = cruise.flight.thresholdDistanceM / 1000;
  const expectedSec = Math.round((remKm / (cruise.flight.speedKmh * 1.45)) * 3600);
  assert.equal(r.etaSec, expectedSec);
  assert.ok(r.progressRatio >= 0 && r.progressRatio <= 1);

  const approach = loadFixture("approach.json");
  const ra = formatRouteProgressReadout(approach);
  assert.equal(ra.distanceMultiplier, 1.45);
  assert.match(ra.etaText, /^预计到跑道入口 \d+:\d{2}$/);

  const rollout = loadFixture("rollout.json");
  const rr = formatRouteProgressReadout(rollout);
  assert.equal(rr.progressRatio, 1);
  assert.equal(rr.distText, "跑道内");
  assert.equal(rr.etaText, "跑道滑跑中");
  assert.equal(rr.etaSec, null);
  assert.equal(rr.isEstimate, false);

  const boarding = loadFixture("boarding.json");
  const rb = formatRouteProgressReadout(boarding);
  assert.equal(rb.progressRatio, 0);
  assert.equal(rb.etaText, "待起飞");
});

test("RouteProgressBar separates approach-past-threshold, rollout, success debrief, failed debrief, and go-around rollback", () => {
  // 1) Approach past runway threshold while still airborne: NOT 0:00 and NOT 已抵达跑道
  const pastApproach = formatRouteProgressReadout({
    protocol: 2,
    phase: "approach",
    route: { name: "海湾机场", distanceKm: 12 },
    flight: { thresholdDistanceM: -140, speedKmh: 195, autopilot: false },
  });
  assert.equal(pastApproach.pastThreshold, true);
  assert.equal(pastApproach.etaSec, null);
  assert.equal(pastApproach.etaText, "已越过跑道入口");
  assert.equal(pastApproach.distText, "已过入口 140 m");

  // 2) Official successful debrief (outcome = runway)
  const okDebrief = loadFixture("debrief.json");
  const rOk = formatRouteProgressReadout(okDebrief);
  assert.equal(rOk.visible, false);
  assert.equal(rOk.outcomeState, "success");
  assert.equal(rOk.etaText, "已安全停稳");
  assert.equal(rOk.progressRatio, 1);

  // 3) Official failed debrief (outcome = crash) MUST NOT show 已抵达跑道 or fake 100%
  const failDebrief = loadFixture("failed-debrief.json");
  const rFail = formatRouteProgressReadout(failDebrief);
  assert.equal(rFail.visible, false);
  assert.equal(rFail.outcomeState, "failed");
  assert.equal(rFail.etaText, "坠机迫降");
  assert.notEqual(rFail.etaText, "已抵达跑道");
  assert.notEqual(rFail.etaText, "已安全停稳");
  assert.notEqual(rFail.progressRatio, 1);

  // 4) Other failure outcomes (water, overrun, missed_approach, timeout)
  for (const [outcome, label] of [
    ["water", "海上迫降"],
    ["overrun", "冲出跑道"],
    ["missed_approach", "进近失败"],
    ["timeout", "航程超时"],
  ]) {
    const r = formatRouteProgressReadout({
      protocol: 2,
      phase: "debrief",
      route: { name: "海湾机场", distanceKm: 12 },
      flight: { report: { outcome } },
    });
    assert.equal(r.outcomeState, "failed");
    assert.equal(r.etaText, label);
    assert.equal(r.progressRatio, null);
  }

  // 5) Go-around / non-monotonic progress: progress moves backward naturally when distance increases
  const near = formatRouteProgressReadout({
    protocol: 2,
    phase: "approach",
    route: { name: "海湾机场", distanceKm: 12 },
    flight: { thresholdDistanceM: 1200, speedKmh: 210, autopilot: false },
  });
  const goAround = formatRouteProgressReadout({
    protocol: 2,
    phase: "cruise",
    route: { name: "海湾机场", distanceKm: 12 },
    flight: { thresholdDistanceM: 4800, speedKmh: 240, autopilot: false },
  });
  assert.ok(near.progressRatio > goAround.progressRatio);
  assert.ok(Math.abs(goAround.progressRatio - 0.6) < 1e-9);
});

test("RouteProgressBar shows 已暂停 on paused V2 snapshots instead of a fake countdown", () => {
  const pausedAwaiting = loadFixture("awaiting-pilot.json");
  const r1 = formatRouteProgressReadout(pausedAwaiting);
  assert.equal(r1.paused, true);
  assert.equal(r1.etaText, "已暂停");
  assert.equal(r1.etaSec, null);

  const pausedDisc = loadFixture("pilot-disconnected.json");
  const r2 = formatRouteProgressReadout(pausedDisc);
  assert.equal(r2.paused, true);
  assert.equal(r2.etaText, "已暂停");
});

test("RouteProgressBar handles missing distance with valid speed defensively and preserves legal zero values", () => {
  // Missing distance + valid speed MUST NOT show 预计 0:00 or 100%
  const missingDist = formatRouteProgressReadout({
    protocol: 2,
    phase: "cruise",
    route: { name: "测试机场", distanceKm: 12 },
    flight: { speedKmh: 240, thresholdDistanceM: undefined, distanceRemainingKm: undefined, autopilot: undefined },
  });
  assert.equal(missingDist.distText, "—");
  assert.equal(missingDist.etaText, "预计到跑道入口 —");
  assert.equal(missingDist.etaSec, null);
  assert.equal(missingDist.progressRatio, null);
  assert.equal(missingDist.apText, "自动驾驶: —");
  assert.equal(missingDist.isMissingData, true);

  // Legal zero values: thresholdDistanceM = 0 in approach -> 0 m + 已越过跑道入口, autopilot false -> 关闭
  const legalZero = formatRouteProgressReadout({
    protocol: 2,
    phase: "approach",
    route: { name: "海湾机场", distanceKm: 12 },
    flight: { thresholdDistanceM: 0, speedKmh: 200, autopilot: false },
  });
  assert.equal(legalZero.distText, "0 m");
  assert.equal(legalZero.progressRatio, 1);
  assert.equal(legalZero.etaSec, null);
  assert.equal(legalZero.etaText, "已越过跑道入口");
  assert.equal(legalZero.apText, "自动驾驶: 关闭");
});

test("RouteProgressBar DOM lifecycle: dedupes writes, handles offline/debrief/V1 hiding, XSS-safe textContent, and dispose", () => {
  withFakeDom(() => {
    const container = makeFakeElement("div");
    const bar = new RouteProgressBar(container);
    bar.setConnection(true);

    const snap = {
      protocol: 2,
      phase: "cruise",
      currentAirport: "阳光岛",
      route: { name: "<img src=x onerror=alert(1)>", distanceKm: 12 },
      flight: { thresholdDistanceM: 6000, speedKmh: 240, autopilot: true },
    };
    bar.update(snap);
    assert.equal(container.classList.contains("hidden"), false);
    assert.equal(bar._el.routeTitle.textContent, "起点 → <img src=x onerror=alert(1)> · 距入口 6.0 km");
    assert.equal(bar._el.fill.style.width, "50.0%");
    assert.equal(bar._el.apPill.textContent, "自动驾驶: 开启");
    assert.equal(bar._el.apPill.classList.contains("active"), true);

    // Offline dims and annotates without faking live countdown
    bar.setConnection(false);
    assert.equal(container.classList.contains("offline"), true);
    assert.match(bar._el.etaSpan.textContent, /连接中断/);
    assert.doesNotMatch(bar._el.etaSpan.textContent, /预计/);
    assert.match(bar._el.apPill.textContent, /最后状态/);

    // Debrief hides bar automatically
    bar.setConnection(true);
    bar.update({ ...snap, phase: "debrief" });
    assert.equal(container.classList.contains("hidden"), true);

    // V1 training mode hides bar via setVisible(false)
    bar.setVisible(false);
    bar.update(snap);
    assert.equal(container.classList.contains("hidden"), true);

    // Dispose cleans DOM safely
    bar.dispose();
    assert.equal(container.textContent, "");
    assert.equal(container.classList.contains("hidden"), true);
  });
});

test("unknown route length, invalid numbers and ground takeoff do not invent a countdown or progress", () => {
  const flight = { thresholdDistanceM: 6000, speedKmh: 240, autopilot: false };
  const unknown = formatRouteProgressReadout({protocol:2,phase:"cruise",flight});
  assert.equal(unknown.progressRatio,null);
  assert.match(unknown.etaText,/预计到跑道入口/);
  const fallback = formatRouteProgressReadout({protocol:2,phase:"cruise",flight:{...flight,totalDistanceKm:12}});
  assert.equal(fallback.progressRatio,.5);
  for (const speedKmh of [0,15,NaN,Infinity,"240",null]) {
    const r = formatRouteProgressReadout({protocol:2,phase:"cruise",flight:{...flight,speedKmh}});
    assert.equal(r.etaSec,null);
  }
  const invalid = formatRouteProgressReadout({protocol:2,phase:"cruise",route:{distanceKm:12},flight:{distanceRemainingKm:-1,speedKmh:240}});
  assert.equal(invalid.progressRatio,null);
  assert.equal(invalid.etaSec,null);
  const takeoff = formatRouteProgressReadout({...loadFixture("takeoff.json"),flight:{...flight}});
  assert.equal(takeoff.etaText,"起飞中");
  assert.equal(takeoff.etaSec,null);
});

test("offline ETA is suppressed and unknown progress has no marker or numeric ARIA value", () => {
  withFakeDom(() => {
    const bar = new RouteProgressBar(makeFakeElement());
    bar.setConnection(true);
    bar.update(loadFixture("cruise.json"));
    assert.match(bar._el.etaSpan.textContent,/预计/);
    bar.setConnection(false);
    assert.equal(bar._el.etaSpan.textContent,"连接中断 · 最后状态");
    assert.equal(bar._el.apPill.classList.contains("active"),false);
    bar.setConnection(true);
    bar.update({protocol:2,phase:"cruise",route:{distanceKm:12},flight:{speedKmh:240}});
    assert.equal(bar._el.plane.classList.contains("hidden"),true);
    assert.equal(bar._el.track.attrs["aria-valuenow"],undefined);
    assert.equal(bar._el.track.attrs["aria-valuetext"],"航程未知");
    bar.update(loadFixture("boarding.json"));
    assert.equal(bar._el.track.attrs["aria-valuenow"],"0.0");
    assert.equal(bar._el.plane.classList.contains("hidden"),false);
    bar.update(loadFixture("failed-debrief.json"));
    bar.setVisible(false);bar.setVisible(true);
    assert.equal(bar.container.classList.contains("hidden"),true);
    bar.dispose();bar.update(loadFixture("cruise.json"));
    assert.equal(bar._el,null);
  });
});

test("missing HUD containers are safe without a document", () => {
  const before = globalThis.document;
  delete globalThis.document;
  try {const bar=new RouteProgressBar(null);bar.setVisible(true);bar.update(loadFixture("cruise.json"));bar.dispose();}
  finally {globalThis.document=before;}
});
