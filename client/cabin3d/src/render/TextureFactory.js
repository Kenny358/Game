/**
 * Procedural Canvas2D texture factory for high-detail stylized character faces (512x512),
 * patterned clothing (Hawaiian shirt, knit sweater), floating request bubbles,
 * tool floor/counter labels, cockpit NAV/horizon screen, and cabin carpet.
 */

import * as THREE from "three";

const faceCache = new Map();
const clothCache = new Map();

export function getFaceTexture(expression = "happy", skin = "#ffdbac", isSick = false, blink = false) {
  const key = `${expression}_${skin}_${isSick ? 1 : 0}_${blink ? 1 : 0}`;
  if (faceCache.has(key)) return faceCache.get(key);

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Warm radial skin shading
  const baseSkin = isSick || expression === "sick" ? "#b7e48f" : skin;
  const grad = ctx.createRadialGradient(256, 220, 40, 256, 256, 300);
  grad.addColorStop(0, baseSkin);
  grad.addColorStop(1, baseSkin);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft rosy cheeks (or green dizzy blush)
  for (const cx of [136, 376]) {
    const cg = ctx.createRadialGradient(cx, 300, 6, cx, 300, 52);
    if (expression === "sick") {
      cg.addColorStop(0, "rgba(74, 222, 128, 0.58)");
      cg.addColorStop(1, "rgba(74, 222, 128, 0)");
    } else {
      cg.addColorStop(0, "rgba(244, 114, 182, 0.45)");
      cg.addColorStop(1, "rgba(244, 114, 182, 0)");
    }
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, 300, 52, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#1e293b";
  ctx.fillStyle = "#1e293b";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawBlinkingEyes = () => {
    for (const cx of [176, 336]) {
      ctx.beginPath();
      ctx.arc(cx, 232, 26, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  };

  if (blink && expression !== "panic" && expression !== "sick") {
    drawBlinkingEyes();
  } else if (expression === "happy" || expression === "thrilled") {
    if (expression === "thrilled") {
      for (const cx of [176, 336]) {
        ctx.beginPath();
        ctx.arc(cx, 240, 30, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      }
    } else {
      for (const cx of [176, 336]) {
        // Expressive glossy cartoon eye with iris + dual highlights
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.ellipse(cx, 226, 24, 30, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.arc(cx, 236, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx - 8, 214, 9, 0, Math.PI * 2);
        ctx.arc(cx + 8, 232, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Warm smile
    ctx.strokeStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(256, 294, 52, 0.16 * Math.PI, 0.84 * Math.PI);
    ctx.stroke();
    if (expression === "thrilled") {
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(256, 332, 22, 0, Math.PI);
      ctx.fill();
    }
  } else if (expression === "waiting") {
    for (const cx of [176, 336]) {
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.ellipse(cx, 228, 20, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx - 6, 220, 6, 0, Math.PI * 2);
      ctx.fill();
      // Slight half-lid impatient look
      ctx.strokeStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(cx - 28, 202);
      ctx.lineTo(cx + 28, 202);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(214, 330);
    ctx.quadraticCurveTo(256, 318, 298, 330);
    ctx.stroke();
  } else if (expression === "panic") {
    for (const cx of [176, 336]) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, 222, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx, 222, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.ellipse(256, 344, 42, 54, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Tongue inside screaming mouth
    ctx.fillStyle = "#fb7185";
    ctx.beginPath();
    ctx.ellipse(256, 376, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    // Cartoon sweat drop
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(426, 130);
    ctx.quadraticCurveTo(456, 184, 426, 202);
    ctx.quadraticCurveTo(396, 184, 426, 130);
    ctx.fill();
  } else if (expression === "sick") {
    for (const cx of [176, 336]) {
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 4.5; a += 0.22) {
        const r = a * 2.8;
        const px = cx + Math.cos(a) * r;
        const py = 224 + Math.sin(a) * r;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(188, 340);
    ctx.bezierCurveTo(222, 306, 242, 368, 274, 326);
    ctx.bezierCurveTo(294, 304, 310, 358, 328, 334);
    ctx.stroke();
  } else if (expression === "angry") {
    for (const cx of [176, 336]) {
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(cx, 236, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx - 5, 230, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Sharp V brows
    ctx.beginPath();
    ctx.moveTo(126, 178);
    ctx.lineTo(214, 212);
    ctx.moveTo(386, 178);
    ctx.lineTo(298, 212);
    ctx.stroke();
    // Gritted teeth
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(194, 318, 124, 42, 12);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(194, 339);
    ctx.lineTo(318, 339);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData.shared = true;
  faceCache.set(key, tex);
  return tex;
}

export function getClothingTexture(style = "solid", baseColor = "#2563eb") {
  const key = `${style}_${baseColor}`;
  if (clothCache.has(key)) return clothCache.get(key);

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  if (style === "hawaiian") {
    // Tropical floral pattern for sunburnt tourist
    const colors = ["#fde047", "#38bdf8", "#ffffff", "#4ade80"];
    for (let i = 0; i < 28; i++) {
      const fx = ((i * 67) % 240) + 8;
      const fy = ((i * 93) % 240) + 8;
      ctx.fillStyle = colors[i % colors.length];
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(fx, fy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (style === "knit") {
    // Subtle diamond knit sweater pattern
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 3;
    for (let y = 0; y < 256; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x + 16, y);
        ctx.lineTo(x + 32, y + 16);
        ctx.lineTo(x + 16, y + 32);
        ctx.lineTo(x, y + 16);
        ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (style === "uniform") {
    // Crisp aviation jacket seam + subtle buttons
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData.shared = true;
  clothCache.set(key, tex);
  return tex;
}

export function createBubbleSprite() {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.15, 0.46, 1);
  sprite.userData = { canvas, ctx, tex, lastKey: "" };
  return sprite;
}

export function updateBubbleSprite(sprite, title, subtitle, accent = "#38bdf8", ratio = null) {
  const { canvas, ctx, tex } = sprite.userData;
  const key = `${title}|${subtitle}|${accent}|${ratio !== null ? Math.round(ratio * 20) : -1}`;
  if (sprite.userData.lastKey === key) return;
  sprite.userData.lastKey = key;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!title) {
    sprite.visible = false;
    return;
  }
  sprite.visible = true;

  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(10, 10, 300, 96, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(148, 106);
  ctx.lineTo(172, 106);
  ctx.lineTo(160, 124);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 28px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title.slice(0, 14), 160, 50);

  if (subtitle) {
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "20px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText(subtitle.slice(0, 18), 160, 80);
  }

  if (ratio !== null) {
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(28, 88, 264, 10);
    ctx.fillStyle = ratio < 0.3 ? "#ef4444" : accent;
    ctx.fillRect(28, 88, Math.max(0, Math.min(264, 264 * ratio)), 10);
  }

  tex.needsUpdate = true;
}

export function createItemLabelSprite(text, bg = "rgba(15,23,42,0.85)", accent = "#facc15") {
  const canvas = document.createElement("canvas");
  canvas.width = 220;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = bg;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(6, 6, 208, 52, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 26px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, 110, 41);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(0.56, 0.16, 1);
  return sprite;
}

export function createCarpetTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  // Signature deep teal-green cabin carpet with crisp twin double-white aisle stripes (ref screenshot)
  ctx.fillStyle = "#1c545b";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#205f66";
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 16) {
      if (((x + y) / 16) % 2 === 0) ctx.fillRect(x, y, 8, 8);
    }
  }
  // Twin double-white aisle stripes
  ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
  ctx.fillRect(82, 0, 3, 256);
  ctx.fillRect(89, 0, 3, 256);
  ctx.fillRect(164, 0, 3, 256);
  ctx.fillRect(171, 0, 3, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  ctx.closePath?.();
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDiamondPlateTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  // Rear cargo hold metallic dark-slate diamond-plate steel floor (ref screenshot)
  ctx.fillStyle = "#2b303a";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(226, 232, 240, 0.42)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 256; x += 32) {
      const diag = ((x + y) / 32) % 2 === 0;
      ctx.beginPath();
      if (diag) {
        ctx.moveTo(x - 7, y - 7);
        ctx.lineTo(x + 7, y + 7);
      } else {
        ctx.moveTo(x + 7, y - 7);
        ctx.lineTo(x - 7, y + 7);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCockpitScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex };
}

export function drawCockpitScreen(screenObj, flight) {
  const { ctx, tex } = screenObj;
  ctx.fillStyle = "#090f1d";
  ctx.fillRect(0, 0, 512, 256);

  if (!flight.powerOn) {
    ctx.fillStyle = "#ef4444";
    ctx.font = "bold 30px monospace";
    ctx.textAlign = "center";
    ctx.fillText("NO POWER / CHECK BREAKER", 256, 134);
    tex.needsUpdate = true;
    return;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(14, 16, 224, 224);
  ctx.clip();
  ctx.translate(126, 128);
  ctx.rotate((-flight.rollDeg * Math.PI) / 180);
  const pitchShift = flight.pitchDeg * 4.5;
  ctx.fillStyle = "#0284c7";
  ctx.fillRect(-200, -220 + pitchShift, 400, 220);
  ctx.fillStyle = "#92400e";
  ctx.fillRect(-200, pitchShift, 400, 220);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-180, pitchShift);
  ctx.lineTo(180, pitchShift);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(94, 128);
  ctx.lineTo(118, 128);
  ctx.moveTo(134, 128);
  ctx.lineTo(158, 128);
  ctx.stroke();

  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 2;
  ctx.strokeRect(256, 16, 242, 224);

  ctx.strokeStyle = "#22c55e";
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(377, 26);
  ctx.lineTo(377, 154);
  ctx.stroke();
  ctx.setLineDash([]);

  const offPx = Math.max(-90, Math.min(90, (Number.isFinite(flight.lateralOffsetM) ? flight.lateralOffsetM / 25 * 90 : flight.headingOffsetKm * 18)));
  ctx.fillStyle = (Number.isFinite(flight.lateralOffsetM) ? Math.abs(flight.lateralOffsetM) > 25 : Math.abs(flight.headingOffsetKm) > 2.2) ? "#ef4444" : "#38bdf8";
  ctx.beginPath();
  ctx.moveTo(377 + offPx, 95);
  ctx.lineTo(366 + offPx, 118);
  ctx.lineTo(388 + offPx, 118);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 20px monospace";
  ctx.textAlign = "left";
  ctx.fillText(`SPD ${Math.round(flight.speedKmh)} km/h`, 270, 184);
  ctx.fillText(`ALT ${Math.round(flight.altitudeM)} m`, 270, 210);
  ctx.fillStyle = flight.autopilot ? "#4ade80" : "#facc15";
  ctx.fillText(`AP:${flight.autopilot ? "ON" : "OFF"}  DST:${flight.distanceRemainingKm.toFixed(1)}km`, 270, 234);

  tex.needsUpdate = true;
}

export function createAnnunciatorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 72;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex, lastKey: "" };
}

export function drawAnnunciatorBar(barObj, flight, hazards) {
  const hasFire = hazards.some((h) => h.kind.includes("fire"));
  const isStall = flight.warning === "STALL";
  const lights = [
    { label: "STALL", on: isStall, color: "#ef4444" },
    { label: "FIRE", on: hasFire, color: "#ef4444" },
    { label: "GEAR", on: flight.gearDown, color: "#22c55e" },
    { label: "AUTO", on: flight.autopilot, color: "#38bdf8" },
    { label: "BELTS", on: flight.seatbeltSign, color: "#facc15" },
    { label: "FLAPS", on: flight.flapsDown, color: "#facc15" },
    { label: "BRAKE", on: flight.braking, color: "#f97316" },
    { label: "POWER", on: flight.powerOn, color: "#22c55e" },
    { label: "DOOR", on: flight.doorOpen, color: "#ef4444" },
  ];
  const key = lights.map((l) => (l.on ? "1" : "0")).join("");
  if (barObj.lastKey === key) return;
  barObj.lastKey = key;

  const { ctx, tex } = barObj;
  ctx.fillStyle = "#0b1220";
  ctx.fillRect(0, 0, 768, 72);

  const w = 78;
  const gap = 6;
  lights.forEach((l, idx) => {
    const x = 10 + idx * (w + gap);
    ctx.fillStyle = l.on ? l.color : "#1e293b";
    ctx.beginPath();
    ctx.roundRect(x, 12, w, 48, 8);
    ctx.fill();
    ctx.fillStyle = l.on ? "#090f1d" : "#475569";
    ctx.font = "bold 17px monospace";
    ctx.textAlign = "center";
    ctx.fillText(l.label, x + w / 2, 42);
  });
  tex.needsUpdate = true;
}

export function createDialGaugeTexture(title, maxVal) {
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, tex, title, maxVal, lastVal: -999 };
}

export function drawDialGauge(dialObj, value) {
  const v = Math.round(value);
  if (Math.abs(v - dialObj.lastVal) < 2) return;
  dialObj.lastVal = v;
  const { ctx, tex, title, maxVal } = dialObj;
  ctx.clearRect(0, 0, 160, 160);

  // Outer bezel + dark face
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(80, 80, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Colored green/yellow/red arc
  const drawArc = (a0, a1, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(80, 80, 56, a0, a1);
    ctx.stroke();
  };
  drawArc(Math.PI * 0.75, Math.PI * 1.45, "#22c55e");
  drawArc(Math.PI * 1.45, Math.PI * 1.9, "#facc15");
  drawArc(Math.PI * 1.9, Math.PI * 2.25, "#ef4444");

  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "center";
  ctx.fillText(title, 80, 56);
  ctx.fillStyle = "#f8fafc";
  ctx.font = "bold 20px monospace";
  ctx.fillText(String(v), 80, 128);

  const ratio = Math.max(0, Math.min(1, value / maxVal));
  const ang = Math.PI * 0.75 + ratio * Math.PI * 1.5;
  ctx.strokeStyle = "#f97316";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(80, 80);
  ctx.lineTo(80 + Math.cos(ang) * 52, 80 + Math.sin(ang) * 52);
  ctx.stroke();

  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.arc(80, 80, 7, 0, Math.PI * 2);
  ctx.fill();
  tex.needsUpdate = true;
}

