// Loopback-only visual contract check, separate from the real-time WS smoke.
import { CabinScene } from "../cabin3d/src/render/CabinScene.js";
import { loadGameConfig, applyServerLayout } from "../cabin3d/shared/config/loader.js";
import { normalizeFlightState } from "../cabin3d/src/net/FlightState.js";
import contract from "../../docs/flight-v2.contract.json";
import boarding from "./fixtures/flight-v2/boarding.json";
import takeoff from "./fixtures/flight-v2/takeoff.json";
import cruise from "./fixtures/flight-v2/cruise.json";
import approach from "./fixtures/flight-v2/approach.json";
import rollout from "./fixtures/flight-v2/rollout.json";
import debrief from "./fixtures/flight-v2/debrief.json";
import awaitingPilot from "./fixtures/flight-v2/awaiting-pilot.json";
import failedDebrief from "./fixtures/flight-v2/failed-debrief.json";

const embedded = JSON.parse(document.getElementById("cabin-config").textContent);
const report = { run: document.querySelector('meta[name="browser-probe-run"]').content,
  mode: "flight-render", self: embedded.self, stage: "V2 渲染中", samples: [], errors: [], unhandled: 0, warnings: [] };
window.addEventListener("error", (e) => report.errors.push(e.message));
window.addEventListener("unhandledrejection", (e) => { report.unhandled++;report.errors.push(String(e.reason?.message || e.reason)); });
const originalWarn = console.warn;console.warn = (...args) => { report.warnings.push(args.map(String).join(" ")); originalWarn(...args); };
async function save() { await fetch("/__probe__/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(report) }); }
try {
  document.getElementById("cloud-entry").classList.add("hidden");
  const config = await loadGameConfig();applyServerLayout(config, contract.layout);
  const scene = new CabinScene(document.getElementById("scene"), config);
  for (const raw of [boarding, takeoff, cruise, awaitingPilot, approach, rollout, debrief, failedDebrief]) {
    const state = normalizeFlightState(raw);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    scene.render(state, 101, 0, 0.05, null);
    if (!scene.camera.position.toArray().every(Number.isFinite) || !scene.camera.projectionMatrix.elements.every(Number.isFinite)) throw new Error("Non-finite camera");
    report.samples.push({ phase: raw.phase, calls: scene.renderer.info.render.calls,
      geometries: scene.renderer.info.memory.geometries, textures: scene.renderer.info.memory.textures });
    if (raw.phase === "cruise") {
      const png = scene.renderer.domElement.toDataURL("image/png");
      await fetch("/__probe__/image", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ run: report.run, self: report.self, png }) });
      report.image = true;
    }
  }
  report.stage = "V2 阶段渲染通过";
} catch (error) { report.errors.push(error.message);report.stage = "V2 阶段渲染失败"; }
await save();
