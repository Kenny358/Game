// Pure presentation for protocol 3 (flight-coop-v1.0) microwave & hot-meal feedback.
// Strictly consumes server-authoritative fields; zero client timers or scoring.
import { createBubbleSprite, updateBubbleSprite } from "./TextureFactory.js";

export function computeCoopMicrowaveVisual(snapshot) {
  const enabled =
    [3,5].includes(snapshot?.protocol) &&
    snapshot?.capabilities?.meals === true &&
    snapshot?.flight?.serviceEnabled === true;

  if (!enabled) {
    return {
      visible: false,
      title: "",
      sub: "",
      accent: "#94a3b8",
      emissiveHex: 0x000000,
      emissiveIntensity: 0,
      pulse: false,
    };
  }

  const mw = snapshot.microwave || { state: "idle", remainingSec: 0 };
  const win = snapshot.service?.window || "preflight";
  const remSec = Number.isFinite(mw.remainingSec) ? Math.max(0, Math.ceil(mw.remainingSec)) : null;

  const paused = snapshot.flight?.paused === true || win === "paused";

  // Ready retrieval is allowed in any unpaused non-debrief phase (including after window closes).
  if (mw.state === "ready" && !paused && snapshot.phase !== "debrief") {
    return {
      visible: true,
      title: "🔔 热餐就绪",
      sub: "空手按 [E] 取出",
      accent: "#22c55e",
      emissiveHex: 0x22c55e,
      emissiveIntensity: 0.78,
      pulse: false,
    };
  }

  if (paused) {
    const sub =
      mw.state === "cooking"
        ? `剩余 ${remSec !== null ? `${remSec}s` : "—"} · 暂停中`
        : mw.state === "ready"
          ? "热餐就绪 · 恢复后取出"
          : "随航班暂停";
    return {
      visible: true,
      title: "⏸ 配餐已暂停",
      sub,
      accent: "#f59e0b",
      emissiveHex: mw.state === "cooking" || mw.state === "ready" ? 0x92400e : 0x000000,
      emissiveIntensity: mw.state === "cooking" || mw.state === "ready" ? 0.35 : 0,
      pulse: false,
    };
  }

  if (win === "closed") {
    return {
      visible: true,
      title: "配餐窗口结束",
      sub: "准备进近降落",
      accent: "#94a3b8",
      emissiveHex: 0x000000,
      emissiveIntensity: 0,
      pulse: false,
    };
  }

  if (win === "preflight") {
    return {
      visible: true,
      title: "配餐微波炉",
      sub: "巡航后开放加热",
      accent: "#94a3b8",
      emissiveHex: 0x000000,
      emissiveIntensity: 0,
      pulse: false,
    };
  }

  if (mw.state === "cooking") {
    return {
      visible: true,
      title: "🔥 加热中",
      sub: remSec !== null ? `服务器剩余 ${remSec}s` : "服务器加热中",
      accent: "#f97316",
      emissiveHex: 0xf97316,
      emissiveIntensity: 0.58,
      pulse: true,
    };
  }

  return {
    visible: true,
    title: "配餐微波炉",
    sub: "持冷餐按 [E] 加热 (10s)",
    accent: "#38bdf8",
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    pulse: false,
  };
}

export function updateCoopCabin(scene, snapshot, dt = 0) {
  const vis = computeCoopMicrowaveVisual(snapshot);
  if (!vis.visible) {
    if (scene.coopMicrowaveStatus) scene.coopMicrowaveStatus.visible = false;
    return vis;
  }

  if (!scene.coopMicrowaveStatus) {
    const p = scene.config.layout.stations.microwave;
    scene.coopMicrowaveStatus = createBubbleSprite();
    scene.coopMicrowaveStatus.scale.set(0.76, 0.3, 1);
    scene.coopMicrowaveStatus.position.set(p.x - 0.08, p.y + 0.44, p.z);
    scene.scene.add(scene.coopMicrowaveStatus);
  }

  updateBubbleSprite(scene.coopMicrowaveStatus, vis.title, vis.sub, vis.accent);

  if (scene.mwDoorMat) {
    scene.mwDoorMat.emissive.setHex(vis.emissiveHex);
    scene.mwDoorMat.emissiveIntensity = vis.pulse
      ? vis.emissiveIntensity + Math.sin((scene.timeSec || 0) * 6) * 0.18
      : vis.emissiveIntensity;
  }

  // Gentle visual steam above world-placed hot meals (standard quality only, zero timers).
  if (scene.quality !== "low" && scene.particles && snapshot.phase !== "debrief" && dt > 0) {
    for (const it of snapshot.items || []) {
      if (it.location === "world" && it.heated === true && Math.random() < Math.min(0.35, dt * 4.2)) {
        scene.particles.spawnBurst(it.x, it.y + 0.14, it.z, 0xf8fafc, 1, 0.32, -0.8);
      }
    }
  }

  return vis;
}
