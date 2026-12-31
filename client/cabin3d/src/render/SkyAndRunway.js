/**
 * Dynamic exterior world around the locally-stationary aircraft:
 * sky themes (sunny, sunset, storm, arctic, night_storm), scrolling clouds,
 * mountain peaks, oncoming birds/balloons, and glowing 3D approach runway
 * with GREEN target braking zone & RED overrun crash barriers!
 */

import * as THREE from "three";

const THEMES = {
  sunny: { sky: 0x60a5fa, fog: 0x93c5fd, sun: 0xfffbeb, ambient: 0.72 },
  sunset: { sky: 0xf97316, fog: 0xfdba74, sun: 0xfef08a, ambient: 0.65 },
  storm: { sky: 0x334155, fog: 0x475569, sun: 0xcbd5e1, ambient: 0.48 },
  arctic: { sky: 0x94a3b8, fog: 0xcbd5e1, sun: 0xe0f2fe, ambient: 0.68 },
  night_storm: { sky: 0x0f172a, fog: 0x1e293b, sun: 0x64748b, ambient: 0.36 },
};

export class SkyAndRunway {
  constructor(scene) {
    this.scene = scene;
    this.worldPivot = new THREE.Group();
    scene.add(this.worldPivot);

    this.clouds = [];
    this.mountains = [];
    this.currentTheme = null;
    this.lowQuality = false;

    this._buildClouds();
    this._buildMountains();
    this._buildRunway();
    this._buildSkyHazardMeshes();
  }

  setLowQuality(isLow) {
    this.lowQuality = Boolean(isLow);
    for (const c of this.clouds) c.visible = !this.lowQuality;
    for (const m of this.mountains) {
      if (this.lowQuality) m.visible = false;
    }
  }

  _buildClouds() {
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
    for (let i = 0; i < 36; i++) {
      const puff = new THREE.Group();
      const s1 = new THREE.Mesh(new THREE.DodecahedronGeometry(3.5 + (i % 4), 1), mat);
      const s2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.6, 1), mat);
      s2.position.set(2.8, -0.6, 0.5);
      const s3 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 1), mat);
      s3.position.set(-2.6, -0.4, -0.4);
      puff.add(s1, s2, s3);

      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (12 + (i * 17) % 65);
      const y = -8 + ((i * 13) % 34);
      const z = -260 + (i * 15);
      puff.position.set(x, y, z);
      this.worldPivot.add(puff);
      this.clouds.push(puff);
    }
  }

  _buildMountains() {
    const matRock = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
    const matSnow = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Group();
      const h = 34 + (i % 5) * 14;
      const base = new THREE.Mesh(new THREE.ConeGeometry(24, h, 7), matRock);
      base.position.y = h / 2;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(8.5, h * 0.34, 7), matSnow);
      cap.position.y = h * 0.84;
      m.add(base, cap);
      const side = i % 2 === 0 ? -1 : 1;
      m.position.set(side * (35 + (i % 4) * 26), -62, -280 + i * 32);
      this.worldPivot.add(m);
      this.mountains.push(m);
    }
  }

  _buildRunway() {
    // Runway local Z: 0 = threshold, -220 = end of runway (scaled visually to runwayLengthM)
    this.runwayGroup = new THREE.Group();
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(520, 560),
      new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -2.25, -110);
    this.runwayGroup.add(ground);

    const tarmac = new THREE.Mesh(
      new THREE.BoxGeometry(24, 0.25, 240),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    tarmac.position.set(0, -2.1, -110);
    this.runwayGroup.add(tarmac);

    // Threshold piano keys at z = 0
    const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let x = -9; x <= 9; x += 3) {
      const key = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 7.5), stripeMat);
      key.position.set(x, -1.94, -4);
      this.runwayGroup.add(key);
    }

    // Glowing GREEN target braking zone (from z = -32 to -185)
    const greenZone = new THREE.Mesh(
      new THREE.PlaneGeometry(21, 150),
      new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.32 })
    );
    greenZone.rotation.x = -Math.PI / 2;
    greenZone.position.set(0, -1.93, -108);
    this.greenZone = greenZone;
    this.runwayGroup.add(greenZone);

    // RED overrun danger zone + Crash barrier at end of runway (z = -220)
    const redZone = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 34),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.48 })
    );
    redZone.rotation.x = -Math.PI / 2;
    redZone.position.set(0, -1.93, -203);
    this.runwayGroup.add(redZone);

    const barrierRed = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.45 });
    const barrierWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    for (let i = 0; i < 8; i++) {
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(3.0, 2.2, 1.4),
        i % 2 === 0 ? barrierRed : barrierWhite
      );
      block.position.set(-10.5 + i * 3.0, -0.9, -221);
      this.runwayGroup.add(block);
    }

    // Center dashed markings + glowing edge beacons (green in target zone, red at end!)
    const amberBeacon = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const greenBeacon = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
    const redBeacon = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    for (let z = -216; z <= 0; z += 14) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 6.5), stripeMat);
      stripe.position.set(0, -1.92, z);
      this.runwayGroup.add(stripe);

      const bMat = z < -185 ? redBeacon : z < -30 ? greenBeacon : amberBeacon;
      for (const sx of [-11.5, 11.5]) {
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.48, 8, 8), bMat);
        light.position.set(sx, -1.65, z);
        this.runwayGroup.add(light);
      }
    }
    this.worldPivot.add(this.runwayGroup);
  }

  _buildSkyHazardMeshes() {
    this.balloon = new THREE.Group();
    const env = new THREE.Mesh(
      new THREE.SphereGeometry(3.4, 16, 14),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 })
    );
    const basket = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.1, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x92400e })
    );
    basket.position.y = -4.6;
    this.balloon.add(env, basket);
    this.balloon.visible = false;
    this.worldPivot.add(this.balloon);

    this.birds = new THREE.Group();
    const bMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    for (let i = 0; i < 8; i++) {
      const bird = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 5), bMat);
      bird.rotation.x = Math.PI / 2;
      bird.position.set((i - 3.5) * 1.4, Math.sin(i) * 1.2, (i % 3) * 1.5);
      this.birds.add(bird);
    }
    this.birds.visible = false;
    this.worldPivot.add(this.birds);
  }

  applyTheme(themeName, hemiLight, sunLight) {
    if (this.currentTheme === themeName) return;
    this.currentTheme = themeName;
    const t = THEMES[themeName] || THEMES.sunny;
    this.scene.background = new THREE.Color(t.sky);
    this.scene.fog = new THREE.FogExp2(t.fog, themeName.includes("storm") ? 0.0085 : 0.0042);
    if (hemiLight) hemiLight.intensity = t.ambient;
    if (sunLight) sunLight.color.setHex(t.sun);
  }

  update(snapshot, dt) {
    const f = snapshot.flight;
    const speedMps = (f.speedKmh / 3.6) * 0.65;

    this.worldPivot.rotation.z = THREE.MathUtils.degToRad(-f.rollDeg * 0.65);
    this.worldPivot.rotation.x = THREE.MathUtils.degToRad(-f.pitchDeg * 0.65);

    if (!this.lowQuality) {
      for (const c of this.clouds) {
        c.position.z += Math.max(3, speedMps) * dt;
        if (c.position.z > 60) c.position.z = -260;
      }
    }

    const hasMountains = !this.lowQuality && (snapshot.route?.mountainHeightM || 0) > 0;
    for (const m of this.mountains) {
      m.visible = hasMountains && f.altitudeM > 80;
      if (m.visible) {
        m.position.z += Math.max(5, speedMps * 0.7) * dt;
        m.position.y = -20 - f.altitudeM * 0.035;
        if (m.position.z > 80) m.position.z = -290;
      }
    }

    // Runway visibility: boarding/takeoff, final 9km approach, and live on-runway braking rollout!
    if ([2, 3, 4, 5].includes(snapshot.protocol)) {
      // Same metre scale on all axes: 220 visual units = full authoritative runway.
      const scale = 220 / f.runwayLengthM;
      const widthScale = (snapshot.route.runwayWidthM * scale) / 24;
      this.runwayGroup.scale.set(widthScale, 1, 1);
      const start = f.brakeZoneStartM * scale, end = f.brakeZoneEndM * scale;
      this.greenZone.scale.y = (end - start) / 150;
      this.greenZone.position.z = -(start + end) / 2;
      this.runwayGroup.visible = snapshot.phase !== "cruise" && snapshot.phase !== "debrief";
      const ground = snapshot.phase === "boarding" || snapshot.phase === "takeoff";
      const z = ground ? f.runwayPosM * scale + 15 : -f.thresholdDistanceM * scale;
      this.runwayGroup.position.set(-f.lateralOffsetM * scale, -f.altitudeM * scale, z);
    } else if (snapshot.phase === "boarding" || snapshot.phase === "takeoff") {
      this.runwayGroup.visible = true;
      this.runwayGroup.position.set(0, -f.altitudeM * 0.2, 20 + ((f.elapsedSec * speedMps) % 28));
    } else if (snapshot.phase === "rollout") {
      this.runwayGroup.visible = true;
      const ratio = f.runwayPosM / Math.max(1, f.runwayLengthM);
      // Scroll runway smoothly under the aircraft toward the red barrier at z = -220
      const scrollZ = ratio * 220;
      const offX = -f.headingOffsetKm * 9;
      this.runwayGroup.position.set(offX, 0, scrollZ);
    } else if (snapshot.phase === "approach" || f.distanceRemainingKm <= 9.0) {
      this.runwayGroup.visible = true;
      const distZ = -f.distanceRemainingKm * 28;
      const offX = -f.headingOffsetKm * 12;
      this.runwayGroup.position.set(offX, -f.altitudeM * 0.09, distZ);
    } else {
      this.runwayGroup.visible = false;
    }

    if (f.skyHazard) {
      const progress = 1 - f.skyHazard.timer / f.skyHazard.maxTimer;
      const hzZ = -130 + progress * 125;
      this.birds.visible = f.skyHazard.kind === "BIRDS";
      this.balloon.visible = f.skyHazard.kind === "BALLOON";
      this.birds.position.set(0, 1.5, hzZ);
      this.balloon.position.set(2.5, 2.0, hzZ);
    } else {
      this.birds.visible = false;
      this.balloon.visible = false;
    }
  }
}
