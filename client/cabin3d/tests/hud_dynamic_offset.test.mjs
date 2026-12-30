import test from "node:test";
import assert from "node:assert/strict";
import { HudController } from "../src/ui/HudController.js";

function createMinimalDom({ topBottom = 148, bottomHeight = 88, includeBars = true } = {}) {
  const cssProps = new Map();
  let topRect = { bottom: topBottom, height: topBottom };
  let bottomRect = { height: bottomHeight };
  const resizeListeners = new Set();
  const observed = new Set();
  let observerDisconnected = false;

  class MockResizeObserver {
    constructor(cb) {
      this.cb = cb;
    }
    observe(el) {
      observed.add(el);
    }
    disconnect() {
      observerDisconnected = true;
      observed.clear();
    }
  }

  const topBar = includeBars ? { getBoundingClientRect: () => topRect } : null;
  const bottomDock = includeBars ? { getBoundingClientRect: () => bottomRect } : null;

  globalThis.ResizeObserver = MockResizeObserver;
  globalThis.document = {
    body: { dataset: {} },
    documentElement: {
      style: {
        setProperty(k, v) {
          cssProps.set(k, v);
        },
      },
    },
    getElementById: () => null,
    querySelector: (sel) => {
      if (sel === ".top-bar") return topBar;
      if (sel === ".bottom-dock") return bottomDock;
      return null;
    },
    createElement: () => ({ className: "", textContent: "", append() {}, appendChild() {} }),
  };
  globalThis.window = {
    addEventListener(ev, fn) {
      if (ev === "resize") resizeListeners.add(fn);
    },
    removeEventListener(ev, fn) {
      if (ev === "resize") resizeListeners.delete(fn);
    },
    dispatchEvent() {},
  };

  return {
    cssProps,
    resizeListeners,
    observed,
    isDisconnected: () => observerDisconnected,
    setTopHeight(h) {
      topRect = { bottom: h, height: h };
    },
    setBottomHeight(h) {
      bottomRect = { height: h };
    },
  };
}

test("HudController dynamically computes --hud-top-offset and --hud-bottom-offset across modes", () => {
  const env = createMinimalDom({ topBottom: 148, bottomHeight: 88 });
  const hud = new HudController();

  assert.equal(env.cssProps.get("--hud-top-offset"), "156px");
  assert.equal(env.cssProps.get("--hud-bottom-offset"), "112px");
  assert.equal(env.observed.size, 2);
  assert.equal(env.resizeListeners.size, 1);

  // Switch to shorter cloud-training top bar
  env.setTopHeight(92);
  env.setBottomHeight(64);
  hud.setMode("cloud-training", { roomCode: "TRN1" });
  assert.equal(env.cssProps.get("--hud-top-offset"), "100px");
  assert.equal(env.cssProps.get("--hud-bottom-offset"), "88px");

  // dispose() cleans up ResizeObserver & resize listener
  hud.dispose();
  assert.equal(env.isDisconnected(), true);
  assert.equal(env.resizeListeners.size, 0);
});

test("HudController dynamic offset is null-safe when .top-bar and .bottom-dock are omitted", () => {
  const env = createMinimalDom({ includeBars: false });
  const hud = new HudController();
  assert.equal(env.cssProps.size, 0);
  assert.equal(env.observed.size, 0);
  hud.setMode("cloud-flight", { roomCode: "NULL" });
  hud.dispose();
  assert.equal(env.isDisconnected(), true);
});
