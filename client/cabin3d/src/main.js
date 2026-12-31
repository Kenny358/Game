import "./ui/styles.css";
import { loadGameConfig, applyServerLayout } from "../shared/config/loader.js";
import { LocalTransport } from "./net/LocalTransport.js";
import { SocketTransport } from "./net/SocketTransport.js";
import { CabinScene } from "./render/CabinScene.js";
import { InputController } from "./input/InputController.js";
import { SoundEngine } from "./audio/SoundEngine.js";
import { HudController } from "./ui/HudController.js";
import { flightInteraction, flightGiveHint } from "./net/FlightInteraction.js";
import { startupStage, startupFailure } from "./Startup.js";

async function bootstrap() {
  const embedded = document.getElementById("cabin-config");
  const cloud = Boolean(embedded);
  // Invalid embedded configuration must fail visibly, never fall back to a local game.
  const cabinCfg = cloud ? JSON.parse(embedded.textContent) : null;
  if (cloud) startupStage("config");
  const cloudFlight = cloud && [2, 3, 4, 5].includes(cabinCfg.protocol);
  const mode = cloud ? (cloudFlight ? "cloud-flight" : "cloud-training") : "local";
  const config = await loadGameConfig();
  if (cloud) applyServerLayout(config, cabinCfg.layout);
  const canvas = document.getElementById("scene");
  canvas.tabIndex = 0;
  const sound = new SoundEngine();
  const transport = cloud ? new SocketTransport(cabinCfg, config) : new LocalTransport(config, "机长 · 你");
  let scene = null, latestSnapshot = null, selfId = cabinCfg?.self ?? 1;
  let connected = !cloud, entered = !cloud, running = true;
  let firstFrame = true;
  let lastTime = performance.now(), inputAcc = 0;
  let fpsAt = lastTime, frames = 0, fps = 0, summaryText = "";
  const entry = document.getElementById("cloud-entry");
  const enter = document.getElementById("cloud-enter");
  const failure = document.getElementById("cloud-error");
  const reason = document.getElementById("cloud-error-message");

  const hud = new HudController({
    onSelectRoute: (routeId, aiCrewEnabled) => { sound.unlock(); act({ type: "start_route", routeId, aiCrewEnabled }); },
    onRestartFlight: () => act({ type: "restart_flight" }),
    onContinueDebrief: () => act({ type: "continue_debrief" }),
    onMuteToggle: (muted) => sound.setMuted(muted),
  });
  hud.setMode(mode, { roomCode: cabinCfg?.code, isHost: cabinCfg?.hostId === selfId, layout: cabinCfg?.layout });
  const currentHint = () => cloudFlight
    ? (transport.canSendInput() ? flightInteraction(transport.getRenderState(0, input), selfId, transport.layout, scene) : null)
    : transport.getInteractionHint(input);
  const interact = () => {
    const hint = currentHint();
    if (hint && hint.type !== "hint" && (!cloudFlight || hint.type !== "give")) act(hint);
    else if (cloud) hud.showToast("靠近并面向物品，再按 E；递交时请面向空手队友");
  };
  const input = new InputController(canvas, {
    onUserGesture: () => sound.unlock(),
    onInteract: interact,
    onPrimaryUse: () => {
      const self = latestSnapshot?.players.find((p) => p.id === selfId);
      const held = latestSnapshot?.items.find((it) => it.id === self?.held);
      if (!cloud && ["cork_blaster", "megaphone"].includes(held?.kind)) act({ type: "use_tool" });
      else interact();
    },
    onGive: () => {
      const hint = cloudFlight ? flightGiveHint(transport.getRenderState(0, input), selfId) : currentHint();
      if (hint?.type === "give") act(hint);
      else hud.showToast("靠近并面向一名空手队友，再按 G");
    },
    onDrop: () => act({ type: "drop" }),
    onSlap: () => { if (!cloud) { scene?.triggerSlapAnim(); act({ type: "slap" }); } },
    onThrow: (charge) => { if (!cloud) act({ type: "throw", charge }); },
    onAutopilot: () => { if (!cloud || cloudFlight) act({ type: "toggle_autopilot" }); },
    onGear: () => { if (!cloud || cloudFlight) act({ type: "toggle_gear" }); },
    onFlapsOrHatch: () => {
      if (cloud) return;
      const self = latestSnapshot?.players.find((p) => p.id === selfId);
      act({ type: self?.piloting ? "toggle_flaps" : "close_roof_hatch" });
    },
    onBroadcast: () => { if (!cloud) act({ type: "pa_announce" }); },
    onToggleHelp: () => hud.toggleHelp(),
  });

  input.setMode(mode);

  const syncEnabled = () => input.setEnabled(connected && entered && latestSnapshot && !["briefing", "debrief"].includes(latestSnapshot.phase));
  function sendInput() {
    if (cloud && !transport.canSendInput()) return;
    const self = latestSnapshot?.players.find((p) => p.id === selfId);
    const packet = input.sampleInput(Boolean(self?.piloting));
    if (!input.enabled || document.hidden) {
      input.resetAxes();
      Object.assign(packet, { forward: 0, strafe: 0, pilotThrottle: 0, pilotPitch: 0, pilotRoll: 0, pilotBrake: false });
    }
    const sent = transport.sendInput(packet);
    if (cloud && !sent) input.seq--;
  }
  function act(packet) {
    if (!connected || !entered) return;
    if (cloud) sendInput(); // Rotation reaches the server before the action on this socket.
    const sent = transport.sendAction(packet);
    if (cloud && !sent) hud.showToast("暂时无法操作，请等待同步或重新连接");
    if (!cloud) scene?.triggerUseAnim();
  }

  transport.onStatus((status) => {
    if (cloud && status.startupStage) startupStage(status.startupStage);
    connected = Boolean(status.connected);
    hud.setNetStatus(status);
    syncEnabled();
    if (cloud && !connected) {
      if (enter) enter.disabled = true;
      if (entered && reason) {
        reason.textContent = status.label;
        failure?.classList.remove("hidden");
        document.getElementById("cloud-retry")?.classList.toggle("hidden", Boolean(status.terminal));
      }
    }
  });
  transport.onResult((result) => {
    hud.showActionResult(result);
    if (cloud && result.ok) {
      scene?.triggerUseAnim();
      if (["toggle_gear", "toggle_autopilot"].includes(result.actionType)) scene?.pressCockpitButtonVisual(result.actionType);
      if (!cloudFlight || ["grab", "give", "drop"].includes(result.actionType)) sound.play("pickup");
    }
  });
  transport.onState((snapshot) => {
    if (cloud) input.setActionPermissions(snapshot.capabilities?.actions || ["grab", "drop", "give"]);
    const previous = latestSnapshot;
    if (cloudFlight && previous && (snapshot.runId !== previous.runId || snapshot.players.find((p) => p.id === selfId)?.piloting !== previous.players.find((p) => p.id === selfId)?.piloting)) {
      input.resetAxes();
      const self = snapshot.players.find((p) => p.id === selfId);
      input.yaw = self?.yaw ?? 0; input.pitch = self?.pitch ?? -0.04;
    }
    latestSnapshot = snapshot;
    syncEnabled();
    // Authoritative phase/host/offline UI must update even when a background tab has no WebGL frames.
    if (cloudFlight) {
      hud.update(snapshot, selfId, currentHint(), 0);
      hud.updateMinimap(snapshot, selfId); // Raw authority; no render prediction on the minimap.
      hud.updateRouteProgress(snapshot); // ETA uses raw authoritative route state, never render prediction.
    }
    for (const event of snapshot.events || []) {
      scene?.handleEvents([event]);
      if (event.sound) sound.play(event.sound);
      if (event.toast) hud.showToast(event.toast);
    }
  });

  document.getElementById("cloud-retry")?.addEventListener("click", () => location.reload());
  enter?.addEventListener("click", () => {
    if (!connected || !scene) return;
    entered = true;
    entry.classList.add("hidden");
    sound.unlock();
    syncEnabled();
    // Pointer lock is optional: the input controller also supports click-drag look.
    canvas.focus();
    canvas.requestPointerLock?.()?.catch?.(() => {});
  });
  window.addEventListener("pagehide", () => { running = false; transport.disconnect(); input.dispose(); hud.dispose(); sound.dispose?.(); }, { once: true });
  window.addEventListener("pageshow", (event) => { if (event.persisted) location.reload(); });

  let info;
  try { info = await transport.connect(); }
  catch (error) {
    if (reason) reason.textContent = error.message;
    entry?.classList.add("hidden");
    failure?.classList.remove("hidden");
    throw error;
  }
  selfId = info.selfId;
  const self = latestSnapshot?.players.find((p) => p.id === selfId);
  if (cloud) {
    applyServerLayout(config, info.layout);
    input.seq = self?.ack ?? 0;
    input.yaw = self?.yaw ?? 0;
    input.pitch = self?.pitch ?? -0.05;
  }
  if (cloud) {
    startupStage("scene");
    // Yield before synchronous scene creation so the stage can reach the screen.
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  try {
    scene = new CabinScene(canvas, config);
    if (cloud) scene.setCockpitButtonWhitelist(cloudFlight ? ["toggle_gear", "toggle_autopilot"] : []);
  }
  catch (error) { transport.disconnect(); throw error; }
  if (cloud) startupStage("frame");
  syncEnabled();

  function frame(now) {
    if (!running) return;
    frames++;
    if (now - fpsAt >= 1000) { fps = Math.round(frames * 1000 / (now - fpsAt)); frames = 0; fpsAt = now; }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (latestSnapshot) {
      inputAcc += dt;
      if (inputAcc >= 0.05) { inputAcc %= 0.05; sendInput(); }
      const snapshot = cloud ? transport.getRenderState(dt, input) : latestSnapshot;
      const self = snapshot.players.find((p) => p.id === selfId);
      sound.updateAmbience({ throttle: snapshot.flight.throttle, turbulence: snapshot.flight.turbulence,
        onRoof: self?.zone === "roof", doorOpen: snapshot.flight.doorOpen, airborne: ["cruise", "approach"].includes(snapshot.phase) });
      const charge = cloud ? 0 : input.getThrowCharge();
      const hint = currentHint();
      hud.update(snapshot, selfId, hint, charge);
      const count = snapshot.players.filter((p) => p.connected).length;
      const summary = document.getElementById("cloud-summary");
      const nextSummary = `${count} / ${cabinCfg?.maxPlayers || 6} 人在线 · ${snapshot.transfers} 次成功递交 · ${fps || "—"} FPS`;
      if (summary && nextSummary !== summaryText) { summary.textContent = nextSummary; summaryText = nextSummary; }
      try { scene.render(snapshot, selfId, charge, dt, hint?.type === "grab" ? hint.item : null); }
      catch (error) {
        if (!firstFrame || !cloud) throw error;
        running = false; transport.disconnect();
        startupFailure("3D 画面初始化失败，请重试或更换支持 WebGL 的浏览器。");
        return;
      }
      if (firstFrame) {
        firstFrame = false;
        if (cloud && connected) {
          startupStage("ready");
          if (enter) { enter.disabled = false; enter.textContent = "进入 3D 机舱"; }
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

bootstrap().catch((error) => {
  console.error("机舱启动失败:", error.message);
  const status = document.getElementById("net-status");
  if (status) status.textContent = `启动失败：${error.message}`;
  startupFailure(error.message);
});
