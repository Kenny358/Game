// Served only by the loopback verification server, before the production entry.
(() => {
  const fixture = JSON.parse(document.getElementById("startup-probe-config").textContent);
  const query = new URLSearchParams(location.search);
  const series = query.get("series") || "sample";
  const storageKey = `startup-probe:${fixture.run}:${series}:${fixture.actor}`;
  const sample = Number(sessionStorage.getItem(storageKey) || 0);
  const marks = {}, errors = [], longTasks = [], stages = [];
  window.addEventListener("cabin:startup", ({ detail }) => stages.push(detail));
  let firstDraw = null, readyAt = null, finished = false;
  const mark = (name) => { marks[name] ??= performance.now(); };
  const originalFetch = window.fetch.bind(window);
  window.fetch = async (...args) => {
    const ticket = String(args[0]).endsWith("/cabin/ticket/");
    if (ticket) mark("ticketStart");
    const response = await originalFetch(...args);
    if (ticket) { mark("ticketEnd"); marks.ticketStatus = response.status; }
    return response;
  };
  const OriginalSocket = window.WebSocket;
  window.WebSocket = class extends OriginalSocket {
    constructor(...args) {
      super(...args); mark("socketStart");
      this.addEventListener("open", () => mark("socketOpen"));
      this.addEventListener("message", ({ data }) => {
        try { if (JSON.parse(data).type === "welcome") mark("welcome"); } catch { /* no payload recorded */ }
      });
    }
  };
  for (const type of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) {
    if (!type) continue;
    for (const name of ["drawElements", "drawArrays"]) {
      const original = type.prototype[name];
      type.prototype[name] = function (...args) {
        if (fixture.fault === "frame") throw new Error("Local first-frame fault");
        const result = original.apply(this, args);
        firstDraw ??= performance.now(); return result;
      };
    }
  }
  try { new PerformanceObserver((list) => { for (const e of list.getEntries()) longTasks.push({ start: e.startTime, duration: e.duration }); }).observe({ type: "longtask", buffered: true }); } catch { /* unsupported browser */ }
  window.addEventListener("error", (e) => errors.push(e.message));
  window.addEventListener("unhandledrejection", (e) => errors.push(String(e.reason?.message || e.reason)));
  async function finish(timeout = false) {
    if (finished) return;
    finished = true;
    const nav = performance.getEntriesByType("navigation")[0];
    const report = { run: fixture.run, actor: fixture.actor, series, sample, timeout, fault: fixture.fault,
      navigation: nav ? { responseStart: nav.responseStart, responseEnd: nav.responseEnd, domContentLoaded: nav.domContentLoadedEventEnd } : null,
      marks, firstDraw, readyAt, longTasks, errors, stages,
      enterDisabled: document.getElementById("cloud-enter")?.disabled,
      errorVisible: !document.getElementById("cloud-error")?.classList.contains("hidden"),
      retryVisible: !document.getElementById("cloud-retry")?.classList.contains("hidden"),
      startup: document.getElementById("cloud-startup")?.dataset.stage || null,
      resources: performance.getEntriesByType("resource").filter((e) => e.initiatorType === "script" || /\.js(?:\?|$)/.test(e.name)).map((e) => ({ path: new URL(e.name).pathname, start: e.startTime, end: e.responseEnd, transfer: e.transferSize, encoded: e.encodedBodySize })) };
    await originalFetch("/__probe__/startup-report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(report) });
    if (!timeout && !fixture.fault && sample < 2 && !errors.length) {
      sessionStorage.setItem(storageKey, String(sample + 1));
      setTimeout(() => location.reload(), 250);
    }
  }
  const timer = setInterval(() => {
    const enter = document.getElementById("cloud-enter");
    if (enter && !enter.disabled) readyAt ??= performance.now();
    if (readyAt !== null && firstDraw !== null) { clearInterval(timer); setTimeout(() => finish().catch(console.error), 100); }
    if (document.getElementById("cloud-startup")?.dataset.stage === "failed") { clearInterval(timer); setTimeout(() => finish().catch(console.error), 100); }
  }, 20);
  setTimeout(() => { clearInterval(timer); finish(true).catch(console.error); }, 45000);
})();
