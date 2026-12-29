// Local test entry only. The production build still enters cabin3d/src/main.js.
import { CabinScene } from "../cabin3d/src/render/CabinScene.js";
import { InputController } from "../cabin3d/src/input/InputController.js";
import { SocketTransport } from "../cabin3d/src/net/SocketTransport.js";
import { HudController } from "../cabin3d/src/ui/HudController.js";

const config = JSON.parse(document.getElementById("cabin-config").textContent);
const run = document.querySelector('meta[name="browser-probe-run"]').content;
const probe = { self: config.self, stage: "等待进入机舱", receiver: false, cycles: 0, errors: [], samples: [], presence: [], unhandled: 0, mutations: 0, layouts: [] };
const panel = document.createElement("section"); panel.id = "probe-panel";
const title = document.createElement("strong"); title.textContent = "本地浏览器验收";
const result = document.createElement("pre"); result.id = "probe-results";
panel.append(title); document.body.append(panel);
function button(id, label, action) {
  const element = document.createElement("button"); element.id = id; element.textContent = label;
  element.addEventListener("click", () => Promise.resolve().then(action).catch(fail));
  panel.append(element); return element;
}
function snapshot() {
  return { run, mode: new URLSearchParams(location.search).get("auto"), self: probe.self, stage: probe.stage, cycles: probe.cycles, returns: probe.returns || 0,
    memory: probe.memory, samples: probe.samples, presence: probe.presence, hud: probe.hudResult,
    rejoin: probe.rejoinResult, pointer: probe.pointerResult, layouts: probe.layouts, image: probe.image,
    warnings: probe.warnings || [], unhandled: probe.unhandled, errors: probe.errors };
}
function update() { result.textContent = JSON.stringify(snapshot(), null, 2); }
async function save() {
  update();
  await fetch("/__probe__/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot()) });
}
function fail(error) { probe.stage = "失败"; probe.errors.push(error.message); save().catch(() => {}); }
window.addEventListener("unhandledrejection", (event) => { probe.unhandled++; probe.errors.push(String(event.reason?.message || event.reason)); update(); });
window.addEventListener("error", (event) => { probe.errors.push(event.message); update(); });
const warn = console.warn;
console.warn = (...args) => { (probe.warnings ||= []).push(args.map(String).join(" ")); warn.apply(console, args); };
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function until(predicate, label, timeout = 10000) {
  const start = performance.now();
  while (!predicate()) { if (performance.now() - start > timeout) throw new Error(`等待超时: ${label}`); await pause(20); }
}
const me = () => probe.transport?.lastSnapshot?.players.find((p) => p.id === probe.self);
const others = () => probe.transport?.lastSnapshot?.players.filter((p) => p.id !== probe.self && p.connected) || [];
const cup = () => probe.transport?.lastSnapshot?.items.find((it) => it.id === "cup");
function key(code) {
  window.dispatchEvent(new KeyboardEvent("keydown", { code, bubbles: true }));
  window.dispatchEvent(new KeyboardEvent("keyup", { code, bubbles: true }));
}
function look(target) {
  const self = me(); probe.input.yaw = Math.atan2(-(target.x - self.x), -(target.z - self.z));
}
const inputBind = InputController.prototype._bind;
InputController.prototype._bind = function () { probe.input = this; return inputBind.call(this); };
const connect = SocketTransport.prototype.connect;
SocketTransport.prototype.connect = function (...args) { probe.transport = this; return connect.apply(this, args); };
const hudUpdate = HudController.prototype.update;
const hudMode = HudController.prototype.setMode;
HudController.prototype.setMode = function (...args) { probe.hud = this; return hudMode.apply(this, args); };
HudController.prototype.update = function (...args) { probe.hud = this; return hudUpdate.apply(this, args); };
const render = CabinScene.prototype.render;
const highlight = CabinScene.prototype._buildTargetHighlight;
CabinScene.prototype._buildTargetHighlight = function (...args) { highlight.apply(this, args); probe.scene = this; };
let lastRigCount = null;
CabinScene.prototype.render = function (...args) {
  render.apply(this, args); probe.scene = this;
  probe.memory = { geometries: this.renderer.info.memory.geometries, textures: this.renderer.info.memory.textures };
  if (lastRigCount !== this.crewRigs.size) {
    lastRigCount = this.crewRigs.size;
    probe.presence.push({ rigs: lastRigCount, ...probe.memory });
    save().catch(() => {});
  }
  if (probe.capture && !probe.capturing) {
    probe.capturing = true; probe.capture = false;
    const png = this.renderer.domElement.toDataURL("image/png");
    fetch("/__probe__/image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ run, self: probe.self, png }) })
      .then((r) => { if (!r.ok) throw new Error("保存渲染画面失败"); probe.image = true; }).catch(fail);
  }
};
new MutationObserver(() => probe.mutations++).observe(document.getElementById("task-list"), { childList: true });
setInterval(() => {
  if (probe.input) {
    document.getElementById("probe-yaw").textContent = `视角 ${probe.input.yaw.toFixed(3)}`;
  }
  if (probe.receiver && me()?.held === "cup" && !probe.returning && others().length === 1 && probe.input?.enabled) {
    probe.returning = true;
    (async () => {
      await pause(200); look(others()[0]); key("KeyG");
      await until(() => !me()?.held, "归还纸杯"); probe.returns = (probe.returns || 0) + 1;
      await pause(150); probe.returning = false; update();
    })().catch(fail);
  }
}, 60);
button("probe-receiver", "启用接收归还", () => { probe.receiver = true; probe.stage = "接收归还已启用"; update(); });
async function oneRound() {
  await until(() => me() && !me().held && cup()?.owner === null && others().length === 1 && !others()[0].held, "双方空手");
  look(cup()); key("KeyE"); await until(() => me().held === "cup", "拿取纸杯"); await pause(180);
  const other = others()[0]; look(other); key("KeyG");
  await until(() => cup().owner === other.id, "纸杯递达队友");
  await until(() => me().held === "cup", "队友归还"); await pause(180);
  key("KeyQ"); await until(() => cup().owner === null && !me().held, "放下纸杯"); await pause(250);
}
button("probe-cycles", "执行20轮交互", async () => {
  if (!probe.input?.enabled) throw new Error("请先进入机舱");
  probe.stage = "预热"; update();
  for (let i = 0; i < 8; i++) await oneRound();
  await pause(10000);
  probe.samples = [{ phase: "baseline", ...probe.memory }]; probe.cycles = 0;
  for (let i = 1; i <= 20; i++) {
    probe.stage = `交互 ${i}/20`; await oneRound(); probe.cycles = i;
    probe.samples.push({ phase: `cycle-${i}`, ...probe.memory });
    if (i % 5 === 0) await save();
  }
  probe.stage = "20轮交互完成"; await save();
});
button("probe-hud", "检查HUD静置5秒", async () => {
  if (others().length !== 1 || me()?.held || others()[0].held) throw new Error("需双人在线且空手");
  await pause(300); const before = probe.mutations;
  probe.stage = "HUD观察中"; update();
  const previous = probe.input.yaw;
  for (let i = 0; i < 50; i++) { probe.input.yaw = previous + Math.sin(i / 7) * .1; await pause(100); }
  probe.hudResult = { seconds: 5, childListMutations: probe.mutations - before };
  probe.stage = "HUD观察完成"; await save();
});
button("probe-rejoins", "执行5次退出重进", async () => {
  if (sessionStorage.getItem("probe-rejoins") !== null) throw new Error("重进测试正在进行");
  sessionStorage.setItem("probe-rejoins", "5"); await leaveAndReload(5);
});
async function leaveAndReload(left) {
  probe.stage = `退出等待清理，剩余 ${left}`; await save();
  probe.transport.disconnect(); await pause(11200);
  sessionStorage.setItem("probe-rejoins", String(left - 1)); location.reload();
}
button("probe-pointer", "模拟拒绝指针锁定", () => {
  const canvas = document.getElementById("scene");
  if (document.pointerLockElement) document.exitPointerLock();
  probe.pointerBefore = probe.input.yaw;
  canvas.requestPointerLock = () => Promise.reject(new DOMException("local test denied", "NotAllowedError"));
  probe.stage = "拒绝模拟已启用，请拖动画布"; update();
});
button("probe-pointer-result", "记录拖动结果", async () => {
  probe.pointerResult = { yawBefore: probe.pointerBefore, yawAfter: probe.input.yaw, unhandled: probe.unhandled };
  await save();
});
button("probe-sample", "记录资源", save);
button("probe-hide", "隐藏测试面板", () => panel.classList.add("probe-hidden"));
const yaw = document.createElement("span"); yaw.id = "probe-yaw"; panel.append(yaw, result);
await import("../cabin3d/src/main.js");
await until(() => probe.scene && probe.input && probe.transport?.welcomed && !document.getElementById("cloud-enter").disabled, "正常客户端启动及首帧");
probe.stage = "客户端已就绪"; update();
const left = sessionStorage.getItem("probe-rejoins");
if (left !== null) {
  document.getElementById("cloud-enter").click();
  await pause(1800);
  if (Number(left) > 0) await leaveAndReload(Number(left));
  else { sessionStorage.removeItem("probe-rejoins"); sessionStorage.setItem("probe-rejoins-done", "yes"); probe.rejoinResult = { completed: 5 }; probe.stage = "5次退出重进完成"; await save(); }
}

// This optional route-driven runner belongs only to the local verification tool.
// It exercises the production bootstrap and normal authenticated WebSocket actions.
async function coordinate() { return (await fetch("/__probe__/coord?run=" + run)).json(); }
async function layoutChecks() {
  for (const width of [900, 560]) {
    const frame = document.createElement("iframe"); frame.className = "probe-layout-frame";
    frame.width = String(width); frame.height = "720";
    const loaded = new Promise((resolve, reject) => { frame.onload = resolve; frame.onerror = reject; });
    frame.src = "/__probe__/layout"; document.body.append(frame); await loaded;
    const doc = frame.contentDocument, clone = document.body.cloneNode(true);
    clone.querySelectorAll("#probe-panel, #session-form, #cabin-config, script, iframe").forEach((node) => node.remove());
    doc.body.replaceWith(doc.importNode(clone, true));
    await Promise.all([...doc.querySelectorAll('link[rel="stylesheet"]')].map((link) => new Promise((resolve, reject) => {
      link.onload = resolve; link.onerror = reject;
      const url = new URL(link.href); url.searchParams.set("probe", run + Date.now()); link.href = url.href;
    })));
    await pause(200);
    const selectors = [".top-bar", ".bottom-dock", ".side-panel", "#training-pill", "#quality-btn", "#mute-btn", "#help-btn", "#held-item", "#controls-training", ".cloud-room-bar"];
    const boxes = selectors.map((selector) => {
      const element = doc.querySelector(selector), rect = element?.getBoundingClientRect();
      const visible = element && frame.contentWindow.getComputedStyle(element).display !== "none" && rect.width > 0 && rect.height > 0;
      const hit = visible ? doc.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2) : null;
      return { selector, visible: Boolean(visible), x: rect?.x, y: rect?.y, right: rect?.right, bottom: rect?.bottom,
        inside: Boolean(visible && rect.x >= -1 && rect.right <= width + 1 && rect.y >= -1 && rect.bottom <= 721),
        clickable: !selector.endsWith("-btn") || Boolean(hit && (hit === element || element.contains(hit))) };
    });
    const groups = boxes.filter((b) => [".top-bar", ".bottom-dock", ".side-panel", ".cloud-room-bar"].includes(b.selector));
    const overlaps = [];
    for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
      const a = groups[i], b = groups[j];
      if (Math.min(a.right, b.right) - Math.max(a.x, b.x) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.y, b.y) > 1) overlaps.push([a.selector, b.selector]);
    }
    probe.layouts.push({ width: frame.contentWindow.innerWidth, height: frame.contentWindow.innerHeight, hudMode: doc.body.dataset.hudMode, boxes, overlaps });
    frame.remove();
  }
}
async function automatic(role) {
  document.getElementById("cloud-enter").click();
  if (!probe.hud.muted) document.getElementById("mute-btn").click();
  if (role === "layout") {
    await until(() => others().length === 1, "双人布局场景", 30000);
    look(cup()); key("KeyE"); await until(() => me().held === "cup", "界面拿取");
    await until(() => document.getElementById("task-list").textContent.includes("空纸杯"), "成员栏显示拿取");
    const afterGrab = probe.mutations;
    key("KeyQ"); await until(() => !me().held, "界面放下");
    await until(() => !document.getElementById("task-list").textContent.includes("空纸杯"), "成员栏显示空手");
    probe.hudResult = { updatedAfterGrab: true, updatedAfterDrop: true, mutationsAfterGrab: afterGrab, mutationsAfterDrop: probe.mutations };
    await layoutChecks(); probe.stage = "布局验收完成"; await save(); return;
  }
  if (role === "b") {
    probe.receiver = true; probe.stage = "自动接收归还就绪"; await save();
    if (sessionStorage.getItem("probe-rejoins-done")) return;
    while (sessionStorage.getItem("probe-rejoins") === null) {
      const status = await coordinate();
      if (Object.values(status).some((r) => r.stage === "请求退出重进")) {
        sessionStorage.setItem("probe-rejoins", "5"); await leaveAndReload(5); return;
      }
      await pause(500);
    }
    return;
  }
  await until(() => others().length === 1, "第二名玩家上线", 120000);
  for (;;) {
    const status = await coordinate();
    if (Object.values(status).some((r) => r.self !== probe.self && r.stage === "自动接收归还就绪")) break;
    await pause(250);
  }
  document.getElementById("probe-cycles").click();
  await until(() => probe.cycles === 20 && probe.stage === "20轮交互完成", "20轮交互结束", 120000);
  document.getElementById("probe-hud").click();
  await until(() => Boolean(probe.hudResult), "HUD统计", 12000);
  probe.stage = "请求退出重进"; await save();
  for (;;) {
    const status = await coordinate();
    if (Object.values(status).some((r) => r.self !== probe.self && r.rejoin?.completed === 5)) break;
    if (probe.errors.length) throw new Error(probe.errors.at(-1));
    await pause(500);
  }
  await pause(800); probe.samples.push({ phase: "after-five-rejoins", ...probe.memory });
  const canvas = document.getElementById("scene"), originalLock = canvas.requestPointerLock;
  const before = probe.input.yaw;
  canvas.requestPointerLock = () => Promise.reject(new DOMException("local test denied", "NotAllowedError"));
  canvas.dispatchEvent(new MouseEvent("mousedown", { button: 0, clientX: 300, clientY: 350, bubbles: true }));
  window.dispatchEvent(new MouseEvent("mousemove", { clientX: 400, clientY: 350, bubbles: true }));
  window.dispatchEvent(new MouseEvent("mouseup", { button: 0, bubbles: true }));
  await pause(100);
  probe.pointerResult = { yawBefore: before, yawAfter: probe.input.yaw, unhandled: probe.unhandled };
  canvas.requestPointerLock = originalLock;
  await layoutChecks();
  if (others()[0]) look(others()[0]);
  probe.capture = true; await until(() => probe.image, "渲染截图");
  probe.stage = "自动验收完成"; await save();
}
const role = new URLSearchParams(location.search).get("auto");
if (["a", "b", "layout"].includes(role) && sessionStorage.getItem("probe-rejoins") === null && !probe.rejoinResult) automatic(role).catch(fail);
