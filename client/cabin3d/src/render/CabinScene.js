/**
 * Three.js 3D Aircraft Scene Orchestrator.
 * Strictly read-only consumer of `snapshot` & `events[]` — zero simulation logic here.
 * Styled after ALL PASSENGERS BUCKLE UP Demo:
 * - Teal-blue & orange cockpit dashboard with live annunciator light bar, analog dials & cyan-gloved yoke
 * - Ribbed cream cabin with oval ceiling lights, chrome luggage rails, fold-down seat tray tables
 * - Dangling yellow oxygen masks that drop during turbulence or hull breach!
 * - Glowing 3D target highlight ring + hover pop for silky item pickup feedback
 */

import * as THREE from "three";
import {
  createAnnunciatorTexture,
  createCarpetTexture,
  createCockpitScreenTexture,
  createDialGaugeTexture,
  createItemLabelSprite,
  drawAnnunciatorBar,
  drawCockpitScreen,
  drawDialGauge,
} from "./TextureFactory.js";
import { buildCharacterRig, updateCrewRig, updatePassengerRig } from "./CharacterRig.js";
import { createItemMesh } from "./ItemFactory.js";
import { ViewModel } from "./ViewModel.js";
import { SkyAndRunway } from "./SkyAndRunway.js";
import { ParticlePool } from "./ParticlePool.js";
import { disposeObject3D } from "./dispose.js";
import {
  COCKPIT_BUTTON_SPECS,
  formatCockpitButtonHint,
  getCameraForward,
  getCockpitButtonSpecs,
  pickCenterRayTarget,
} from "./Targeting.js";

export class CabinScene {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.08, 450);
    this.scene.add(this.camera);

    this.viewModel = new ViewModel(this.camera);
    this.sky = new SkyAndRunway(this.scene);
    this.particles = new ParticlePool(this.scene, 160);

    this.passengerRigs = new Map();
    this.crewRigs = new Map();
    this.itemMeshes = new Map();
    this.hazardMeshes = new Map();
    this.projectileMeshes = new Map();

    this.cockpitScreen = createCockpitScreenTexture();
    this.annunciatorBar = createAnnunciatorTexture();
    this.speedDial = createDialGaugeTexture("SPD", 500);
    this.altDial = createDialGaugeTexture("ALT", 3000);

    this.engineBlades = [];
    this.cabinLights = [];
    this.oxygenMasks = [];
    this.timeSec = 0;
    this.quality = "high";
    this._tmpScaleVec = new THREE.Vector3();
    this.cockpitButtons = [];
    this._hoveredCockpitButtonId = null;
    this.allowedCockpitActions = null;

    this._setupLights();
    this._buildAircraft();
    this._buildTargetHighlight();
    window.addEventListener("resize", () => this._onResize());
    window.addEventListener("cabin:quality", (ev) => {
      if (ev?.detail?.level) this.setQuality(ev.detail.level);
    });
    try {
      if (window.localStorage?.getItem("cabin_quality_mode") === "low") {
        this.setQuality("low");
      }
    } catch {
      // ignore restricted storage
    }
  }

  getQuality() {
    return this.quality;
  }

  /**
   * Switches renderer between "high" and "low" quality.
   * Low quality cuts pixel ratio to 1, disables shadows, halves point lights, and hides
   * decorative clouds while keeping cabin geometry, items, labels, highlight ring, and
   * teammate rigs crisp for >=30 FPS on low-end devices.
   */
  setQuality(level) {
    this.quality = level === "low" ? "low" : "high";
    const isLow = this.quality === "low";
    this.renderer.setPixelRatio(isLow ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = !isLow;
    if (this.sunLight) this.sunLight.castShadow = !isLow;
    this.sky.setLowQuality(isLow);

    this.cabinLights.forEach((pt, idx) => {
      pt.visible = !isLow || idx === 1 || idx === 3;
    });
  }

  _onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  _setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 0.78);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.08);
    this.sunLight.position.set(16, 26, 12);
    this.sunLight.castShadow = true;
    this.scene.add(this.sunLight);

    for (const z of [-4.2, -0.8, 2.4, 5.2]) {
      const pt = new THREE.PointLight(0xfff7ed, 1.48, 7.8);
      pt.position.set(0, 2.38, z);
      this.scene.add(pt);
      this.cabinLights.push(pt);
    }
  }

  _buildTargetHighlight() {
    this.targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.27, 24),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.targetRing.rotation.x = -Math.PI / 2;
    this.targetRing.visible = false;
    this.scene.add(this.targetRing);
  }

  _buildAircraft() {
    const L = this.config.layout;
    // Authentic Trash Jets Demo palette
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf3efe6, roughness: 0.68 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1b494a, roughness: 0.5 });
    const dashTealMat = new THREE.MeshStandardMaterial({ color: 0x1d6f7a, roughness: 0.45 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });
    const seatBackMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.55 });
    const seatRedMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.58 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0x9a5b32, roughness: 0.64 });
    const trayMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.85 });
    const roofExtMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.4, metalness: 0.18 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0x1d7874, roughness: 0.38, metalness: 0.28 });
    const accentOrange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.38 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.42 });
    const lightPanelMat = new THREE.MeshBasicMaterial({ color: 0xfff7dd });

    // 1. Cabin floor with Trash Jets dark teal-slate double-stripe carpet
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(L.width, 0.14, L.length),
      new THREE.MeshStandardMaterial({ map: createCarpetTexture(), roughness: 0.85 })
    );
    floor.position.set(0, -0.07, 0);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // 2. Ceiling, curved cabin ribs, oval recessed light panels & walkable exterior roof deck
    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(L.width, 0.18, L.length), roofExtMat);
    ceiling.position.set(0, L.height + 0.04, 0);
    this.scene.add(ceiling);

    for (let z = -5.4; z <= 6.2; z += 1.45) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(L.width - 0.16, 0.09, 0.12), trimMat);
      rib.position.set(0, L.height - 0.05, z);
      this.scene.add(rib);
    }

    // Oval recessed ceiling light fixtures down center aisle (matching Demo screenshot!)
    for (let z = -4.2; z <= 5.4; z += 1.9) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 16), lightPanelMat);
      lamp.scale.set(0.85, 1, 1.8);
      lamp.position.set(0, L.height - 0.06, z);
      this.scene.add(lamp);
    }

    // Dangling yellow oxygen masks (hidden tucked up until turbulence/breach!)
    const cordMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
    for (const side of [-1, 1]) {
      for (const z of [-3.5, -1.6, 0.3, 2.2]) {
        const maskGrp = new THREE.Group();
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 6), cordMat);
        cord.position.y = -0.31;
        const cup = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.11, 10), yellowMat);
        cup.rotation.x = Math.PI;
        cup.position.y = -0.64;
        maskGrp.add(cord, cup);
        maskGrp.position.set(side * 1.12, L.height - 0.08, z);
        maskGrp.visible = false;
        this.scene.add(maskGrp);
        this.oxygenMasks.push(maskGrp);
      }
    }

    // Non-slip roof walkway stripe
    const walkway = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 12.2), darkMat);
    walkway.position.set(0, L.roofBounds.y - 0.02, 0.5);
    this.scene.add(walkway);

    // 3. Side walls, window frames, open chrome overhead luggage racks & wings/engines
    for (const side of [-1, 1]) {
      const wx = side * (L.width / 2 + 0.06);
      const lower = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.95, L.length - 1.2), wallMat);
      lower.position.set(wx, 0.475, 0.6);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, L.length - 1.2), wallMat);
      upper.position.set(wx, 2.24, 0.6);
      this.scene.add(lower, upper);

      // Open overhead luggage shelf with chrome tubular rail (matching Demo screenshot!)
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 9.2), wallMat);
      shelf.position.set(side * 1.48, 2.02, -0.5);
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 9.2, 8), chromeMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(side * 1.14, 2.14, -0.5);
      this.scene.add(shelf, rail);

      for (let z = -5.2; z <= 6.2; z += 1.45) {
        if (side === -1 && z > 5.0 && z < 6.8) continue;
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.92, 0.46), wallMat);
        pillar.position.set(wx, 1.39, z);
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.92, 0.08), darkMat);
        trim.position.set(wx, 1.39, z + 0.24);
        this.scene.add(pillar, trim);
      }

      // Exterior Wings + Trash Jets Teal/Orange Turbofan Engines!
      const wing = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 2.85), wingMat);
      wing.position.set(side * 3.8, L.roofBounds.y - 0.12, -0.7);
      const wingTip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.72, 1.6), accentOrange);
      wingTip.position.set(side * 5.95, L.roofBounds.y + 0.2, -0.9);
      this.scene.add(wing, wingTip);

      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.48, 1.85, 18), accentOrange);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(side * 3.85, L.roofBounds.y - 0.55, -0.8);
      this.scene.add(nacelle);

      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.08, 8), darkMat);
      fan.rotation.x = Math.PI / 2;
      fan.position.set(side * 3.85, L.roofBounds.y - 0.55, -1.72);
      this.scene.add(fan);
      this.engineBlades.push(fan);
    }

    // Back bulkhead wall
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(L.width, L.height, 0.16), wallMat);
    rearWall.position.set(0, L.height / 2, L.length / 2);
    this.scene.add(rearWall);

    // Cockpit bulkhead walls (with central 1.04m open doorway)
    for (const bw of L.bulkheadWalls) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw.width, L.height, bw.depth), trimMat);
      m.position.set(bw.x, L.height / 2, bw.z);
      this.scene.add(m);
    }

    // Cockpit front frame (panoramic windshield)
    const noseLower = new THREE.Mesh(new THREE.BoxGeometry(L.width, 1.02, 0.2), darkMat);
    noseLower.position.set(0, 0.51, -7.45);
    const noseTop = new THREE.Mesh(new THREE.BoxGeometry(L.width, 0.52, 0.2), darkMat);
    noseTop.position.set(0, 2.4, -7.45);
    const noseMidPillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.28, 0.14), darkMat);
    noseMidPillar.position.set(0, 1.6, -7.42);
    this.scene.add(noseLower, noseTop, noseMidPillar);

    // Authentic Teal-Blue Dashboard + Orange Glare-Shield Trim Lip!
    const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.94, 0.68), dashTealMat);
    consoleMesh.position.set(0, 0.47, -6.98);
    const dashLip = new THREE.Mesh(new THREE.BoxGeometry(3.36, 0.08, 0.72), accentOrange);
    dashLip.position.set(0, 0.96, -6.96);
    this.scene.add(consoleMesh, dashLip);

    // Live Top Annunciator Warning Bar (STALL | FIRE | GEAR | AUTO | BELTS | FLAPS | BRAKE | POWER | DOOR)
    const annMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.92, 0.18),
      new THREE.MeshBasicMaterial({ map: this.annunciatorBar.tex })
    );
    annMesh.position.set(0, 1.26, -6.78);
    annMesh.rotation.x = -0.18;
    this.scene.add(annMesh);

    // Central NAV & Artificial Horizon Screen
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.24, 0.62),
      new THREE.MeshBasicMaterial({ map: this.cockpitScreen.tex })
    );
    screenMesh.position.set(0, 0.92, -6.62);
    screenMesh.rotation.x = -0.26;
    this.scene.add(screenMesh);

    // Left & Right Analog Round Dial Gauges (SPD & ALT)
    const spdMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 20),
      new THREE.MeshBasicMaterial({ map: this.speedDial.tex })
    );
    spdMesh.position.set(-0.88, 0.98, -6.63);
    spdMesh.rotation.x = -0.24;
    const altMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.16, 20),
      new THREE.MeshBasicMaterial({ map: this.altDial.tex })
    );
    altMesh.position.set(0.88, 0.98, -6.63);
    altMesh.rotation.x = -0.24;
    this.scene.add(spdMesh, altMesh);

    // Chunky Cartoon Yoke with Brown Grips, Orange Caps & Cyan Pilot Hands!
    this.yokeGroup = new THREE.Group();
    this.yokeGroup.position.set(-0.42, 0.94, -6.54);
    const yokeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.34, 10), darkMat);
    yokeStem.rotation.x = Math.PI / 2;
    yokeStem.position.z = -0.15;
    const gripMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55 });
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.048, 0.048), darkMat);
    this.yokeGroup.add(yokeStem, crossBar);
    for (const sx of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.22, 10), gripMat);
      grip.position.set(sx * 0.17, 0.08, 0);
      grip.rotation.z = sx * 0.18;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.025, 10), accentOrange);
      cap.position.set(sx * 0.19, 0.19, 0);
      cap.rotation.z = sx * 0.18;
      this.yokeGroup.add(grip, cap);
    }
    // Cyan pilot hands (only shown when seated in cockpit!)
    this.pilotHands = new THREE.Group();
    const cyanHandMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.38 });
    for (const sx of [-1, 1]) {
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), cyanHandMat);
      hand.position.set(sx * 0.17, 0.08, 0.03);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.28, 6, 8), cyanHandMat);
      arm.position.set(sx * 0.25, -0.04, 0.18);
      arm.rotation.set(0.75, 0, sx * 0.35);
      this.pilotHands.add(hand, arm);
    }
    this.yokeGroup.add(this.pilotHands);
    this.scene.add(this.yokeGroup);

    // 4 Physical Backlit Cockpit Console Buttons (look down while seated to aim & toggle)
    this._buildCockpitButtons(darkMat);

    // Pilot chair
    const pSeat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.88, 0.56), trimMat);
    pSeat.position.set(-0.42, 0.44, -6.12);
    this.scene.add(pSeat);

    // 4. 16 Passenger seats (red accent headrest + grey back + fold-down white tray table + armrests!)
    for (const s of L.seats) {
      const seatGroup = new THREE.Group();
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.42, 0.52), cushionMat);
      base.position.set(0, 0.21, 0);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.72, 0.13), seatBackMat);
      back.position.set(0, 0.7, 0.22);
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.22, 0.14), seatRedMat);
      topTrim.position.set(0, 0.96, 0.22);
      // Fold-down white tray table on back of seat (visible as you walk down the cabin!)
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.025), trayMat);
      tray.position.set(0, 0.68, 0.295);
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.025, 0.03), darkMat);
      latch.position.set(0, 0.84, 0.298);
      seatGroup.add(base, back, topTrim, tray, latch);
      for (const ax of [-0.26, 0.26]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 0.46), darkMat);
        arm.position.set(ax, 0.48, 0.02);
        seatGroup.add(arm);
      }
      seatGroup.position.set(s.x, 0, s.z);
      this.scene.add(seatGroup);
    }

    // 5. Galley counters + Microwave + Fuse box
    for (const c of L.counters) {
      const counter = new THREE.Mesh(new THREE.BoxGeometry(c.width, c.height, c.depth), trimMat);
      counter.position.set(c.x, c.height / 2, c.z);
      const top = new THREE.Mesh(new THREE.BoxGeometry(c.width + 0.04, 0.06, c.depth + 0.04), wallMat);
      top.position.set(c.x, c.height + 0.02, c.z);
      this.scene.add(counter, top);
    }

    const mwPos = L.stations.microwave;
    const mwBody = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.36, 0.42), darkMat);
    mwBody.position.set(mwPos.x, mwPos.y, mwPos.z);
    this.mwDoorMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x000000,
      emissiveIntensity: 0.6,
    });
    const mwWindow = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.28), this.mwDoorMat);
    mwWindow.position.set(mwPos.x - 0.26, mwPos.y, mwPos.z);
    this.scene.add(mwBody, mwWindow);

    const fb = L.stations.fuseBox;
    const fuseMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.46, 0.36), yellowMat);
    fuseMesh.position.set(fb.x, fb.y, fb.z);
    this.scene.add(fuseMesh);

    this.cabinDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.98, 1.05), accentOrange);
    this.cabinDoorMesh.position.set(-1.92, 1.0, 6.08);
    this.scene.add(this.cabinDoorMesh);

    const ladder = new THREE.Group();
    for (const lx of [-0.22, 0.22]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.55, 8), yellowMat);
      rail.position.set(lx, 1.28, 7.18);
      ladder.add(rail);
    }
    for (let y = 0.35; y <= 2.35; y += 0.38) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.44, 8), yellowMat);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(0, y, 7.18);
      ladder.add(rung);
    }
    this.scene.add(ladder);

    this.roofHatchLid = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.92), yellowMat);
    this.roofHatchLid.position.set(0, L.roofBounds.y + 0.02, 6.4);
    this.scene.add(this.roofHatchLid);

    this.roofAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.85, 8), yellowMat);
    this.roofAntenna.position.set(0, L.roofBounds.y + 0.42, -3.8);
    this.scene.add(this.roofAntenna);
  }

  triggerSlapAnim() {
    this.viewModel.triggerSlap();
  }

  _buildCockpitButtons(darkMat) {
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });
    for (const spec of COCKPIT_BUTTON_SPECS) {
      const grp = new THREE.Group();
      grp.position.set(spec.x, spec.y, spec.z);
      grp.rotation.x = 0.24;

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.042, 0.115), darkMat);
      const capMat = new THREE.MeshStandardMaterial({
        color: spec.accentHex,
        emissive: spec.accentHex,
        emissiveIntensity: 0.35,
        roughness: 0.32,
      });
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.036, 0.084), capMat);
      cap.position.y = 0.026;

      const hoverRing = new THREE.Mesh(new THREE.RingGeometry(0.068, 0.086, 20), ringMat);
      hoverRing.rotation.x = -Math.PI / 2;
      hoverRing.position.y = 0.048;
      hoverRing.visible = false;

      const label = createItemLabelSprite(spec.shortLabel, "rgba(15,23,42,0.92)", "#f8fafc");
      label.scale.set(0.24, 0.075, 1);
      label.position.set(0, 0.095, -0.02);

      grp.add(bezel, cap, hoverRing, label);
      this.scene.add(grp);
      this.cockpitButtons.push({ spec, group: grp, cap, capMat, hoverRing, pressAnim: 0 });
    }
  }

  /**
   * Restricts visible & selectable physical cockpit buttons to a whitelist of action types
   * (e.g., ["toggle_gear", "toggle_autopilot"] in V2 cloud-flight). Pass null to show all 4.
   */
  setCockpitButtonWhitelist(actions = null) {
    this.allowedCockpitActions = actions ? new Set(actions) : null;
    for (const btn of this.cockpitButtons) {
      const visible = !this.allowedCockpitActions || this.allowedCockpitActions.has(btn.spec.actionType);
      btn.group.visible = visible;
      if (!visible) btn.hoverRing.visible = false;
    }
  }

  pressCockpitButtonVisual(actionType) {
    if (this.allowedCockpitActions && !this.allowedCockpitActions.has(actionType)) return;
    const found = this.cockpitButtons.find((b) => b.spec.actionType === actionType);
    if (found) found.pressAnim = 1.0;
  }

  /**
   * Screen-center 3D raycast selection for nearby world items so adjacent items
   * never get mixed up when the crosshair points directly at one.
   * Pass `allowedItemIds` (Set or Array) when server/transport pre-filters authoritative candidates.
   */
  getCenterAimedItem(snapshot, selfId, maxReach = 2.65, allowedItemIds = null) {
    const self = snapshot?.players?.find((p) => p.id === selfId);
    if (!self || self.piloting || self.overboard || self.held || self.zone !== "cabin") return null;
    const allowSet = allowedItemIds
      ? (allowedItemIds instanceof Set ? allowedItemIds : new Set(allowedItemIds))
      : null;
    const origin = { x: self.x, y: self.y + (self.crouching ? 1.05 : 1.56), z: self.z };
    const dir = getCameraForward(self.yaw, self.pitch);
    const candidates = [];
    for (const it of snapshot.items || []) {
      if (it.owner !== null) continue;
      if (allowSet && !allowSet.has(it.id)) continue;
      candidates.push({ id: it.id, item: it, x: it.x, y: it.y + 0.08, z: it.z, radius: 0.21 });
    }
    const hit = pickCenterRayTarget(origin, dir, candidates, { maxReach, maxAngleRad: 0.24 });
    return hit ? hit.item : null;
  }

  /**
   * Screen-center 3D raycast selection for active physical cockpit console buttons
   * when seated in the pilot chair and looking down at the dashboard.
   */
  getCenterAimedCockpitButton(snapshot, selfId) {
    const self = snapshot?.players?.find((p) => p.id === selfId);
    if (!self || !self.piloting || self.overboard) {
      this._hoveredCockpitButtonId = null;
      return null;
    }
    const activeSpecs = getCockpitButtonSpecs(this.allowedCockpitActions);
    const origin = { x: -0.42, y: 1.48, z: -6.12 };
    const camYaw = Math.max(-0.58, Math.min(0.58, self.yaw * 0.55));
    const camPitch = Math.max(-0.88, Math.min(0.45, self.pitch));
    const dir = getCameraForward(camYaw, camPitch);
    const hit = pickCenterRayTarget(origin, dir, activeSpecs, {
      maxReach: 1.35,
      maxAngleRad: 0.2,
      defaultRadius: 0.085,
    });
    this._hoveredCockpitButtonId = hit ? hit.id : null;
    return hit ? formatCockpitButtonHint(hit, snapshot?.flight) : null;
  }

  triggerUseAnim() {
    this.viewModel.triggerUse();
  }

  handleEvents(events) {
    for (const ev of events) {
      if (!ev.pos) continue;
      if (ev.sound === "slap") {
        this.particles.spawnBurst(ev.pos.x, ev.pos.y, ev.pos.z, 0xfacc15, 14, 2.8, 6.0);
      } else if (ev.sound === "spray") {
        this.particles.spawnBurst(ev.pos.x, ev.pos.y, ev.pos.z, 0xf8fafc, 22, 3.2, 1.5);
      } else if (ev.sound === "hammer") {
        this.particles.spawnBurst(ev.pos.x, ev.pos.y, ev.pos.z, 0x7dd3fc, 18, 3.4, 7.5);
      } else if (ev.sound === "boing" || ev.sound === "bonk") {
        this.particles.spawnBurst(ev.pos.x, ev.pos.y, ev.pos.z, 0xf97316, 10, 2.5, 5.0);
      } else if (ev.sound === "click") {
        this.particles.spawnBurst(ev.pos.x, ev.pos.y, ev.pos.z, 0xe2e8f0, 6, 1.4, 4.0);
      }
    }
  }

  render(snapshot, selfId, throwCharge, dt, focusedItemId = null) {
    this.timeSec += dt;
    const f = snapshot.flight;

    this.sky.applyTheme(snapshot.route?.skyTheme || "sunny", this.hemiLight, this.sunLight);
    this.sky.update(snapshot, dt);

    const baseIntensity = this.quality === "low" ? 1.95 : 1.48;
    for (const pt of this.cabinLights) {
      if (!f.powerOn) {
        pt.color.setHex(0xef4444);
        pt.intensity = 0.65 + Math.sin(this.timeSec * 8) * 0.35;
      } else {
        pt.color.setHex(0xfff7ed);
        pt.intensity = baseIntensity;
      }
    }

    // Dangling yellow oxygen masks drop during turbulence or hull breach!
    const dropMasks = f.turbulence > 0.45 || snapshot.hazards.some((h) => h.kind === "hull_breach");
    for (let i = 0; i < this.oxygenMasks.length; i++) {
      const m = this.oxygenMasks[i];
      m.visible = dropMasks;
      if (dropMasks) {
        m.rotation.z = Math.sin(this.timeSec * 4.5 + i) * 0.22;
        m.rotation.x = Math.cos(this.timeSec * 3.8 + i) * 0.14;
      }
    }

    const targetDoorZ = f.doorOpen ? 7.05 : 6.08;
    this.cabinDoorMesh.position.z += (targetDoorZ - this.cabinDoorMesh.position.z) * 0.18;

    if (f.roofHatchTorn) {
      this.roofHatchLid.visible = false;
    } else {
      this.roofHatchLid.visible = true;
      this.roofHatchLid.rotation.x = f.roofHatchOpen ? -1.35 : 0;
    }

    const antennaBroken = snapshot.hazards.some((h) => h.kind === "antenna_broken");
    this.roofAntenna.rotation.z = antennaBroken ? 1.15 : 0;

    if (snapshot.microwave.state === "cooking") this.mwDoorMat.emissive.setHex(0xf97316);
    else if (snapshot.microwave.state === "ready") this.mwDoorMat.emissive.setHex(0x22c55e);
    else if (snapshot.microwave.state === "burned") this.mwDoorMat.emissive.setHex(0xef4444);
    else this.mwDoorMat.emissive.setHex(0x000000);

    // Live cockpit instruments!
    drawCockpitScreen(this.cockpitScreen, f);
    drawAnnunciatorBar(this.annunciatorBar, f, snapshot.hazards);
    drawDialGauge(this.speedDial, f.speedKmh);
    drawDialGauge(this.altDial, f.altitudeM);

    this.yokeGroup.rotation.z = THREE.MathUtils.degToRad(-f.rollDeg * 1.4);
    this.yokeGroup.rotation.x = THREE.MathUtils.degToRad(f.pitchDeg * 0.8);

    // Update 4 physical cockpit buttons (live active glow, hover ring & press bounce)
    for (const btn of this.cockpitButtons) {
      const { actionType, accentHex } = btn.spec;
      let active = false;
      if (actionType === "toggle_gear") active = Boolean(f.gearDown);
      else if (actionType === "toggle_flaps") active = Boolean(f.flapsDown);
      else if (actionType === "toggle_autopilot") active = Boolean(f.autopilot);
      else if (actionType === "pa_announce") active = (f.paCooldown || 0) <= 0;

      const hovered = btn.spec.id === this._hoveredCockpitButtonId;
      btn.hoverRing.visible = hovered;
      if (btn.pressAnim > 0) btn.pressAnim = Math.max(0, btn.pressAnim - dt * 5.5);
      const pressOffset = Math.sin(btn.pressAnim * Math.PI) * 0.016;
      btn.cap.position.y = 0.026 + (hovered ? 0.006 : 0) - pressOffset;
      btn.capMat.color.setHex(active ? accentHex : 0x475569);
      btn.capMat.emissive.setHex(hovered ? 0xfacc15 : active ? accentHex : 0x0f172a);
      btn.capMat.emissiveIntensity = hovered ? 0.95 : active ? 0.55 : 0.12;
    }

    for (const blade of this.engineBlades) {
      blade.rotation.z += (4 + f.throttle * 28) * dt;
    }

    // 4. Sync Passengers
    const seenPax = new Set();
    for (const pax of snapshot.passengers) {
      seenPax.add(pax.id);
      let rig = this.passengerRigs.get(pax.id);
      if (!rig) {
        const cIdx =
          typeof pax.id === "number"
            ? pax.id
            : String(pax.id)
                .split("")
                .reduce((a, c) => a + c.charCodeAt(0), 0);
        rig = buildCharacterRig({
          shirt: pax.shirt,
          skin: pax.skin,
          hair: pax.hair,
          accessory: pax.accessory,
          archetype: pax.archetype,
          colourIndex: cIdx,
          bulky: pax.archetype === "bulk_bro",
        });
        this.scene.add(rig.root);
        this.passengerRigs.set(pax.id, rig);
      }
      updatePassengerRig(rig, pax, this.timeSec);
    }
    for (const [id, rig] of this.passengerRigs.entries()) {
      if (!seenPax.has(id)) {
        this.scene.remove(rig.root);
        disposeObject3D(rig.root);
        this.passengerRigs.delete(id);
      }
    }

    // 5. Sync Other Crewmates
    const itemsById = new Map(snapshot.items.map((it) => [it.id, it]));
    const seenCrew = new Set();
    let selfPlayer = null;
    for (const p of snapshot.players) {
      if (p.id === selfId) {
        selfPlayer = p;
        continue;
      }
      seenCrew.add(p.id);
      let rig = this.crewRigs.get(p.id);
      if (!rig) {
        const pal = this.config.layout.crewPalette[p.colour % this.config.layout.crewPalette.length];
        rig = buildCharacterRig({
          shirt: pal.coat,
          accessory: pal.hat,
          colourIndex: p.colour,
          isCrew: true,
        });
        this.scene.add(rig.root);
        this.crewRigs.set(p.id, rig);
      }
      updateCrewRig(rig, p, p.held ? itemsById.get(p.held) : null, this.timeSec);
    }
    for (const [id, rig] of this.crewRigs.entries()) {
      if (!seenCrew.has(id)) {
        this.scene.remove(rig.root);
        disposeObject3D(rig.root);
        this.crewRigs.delete(id);
      }
    }

    // 6. Sync World Items + 3D Target Highlight Ring & Hover Scale!
    const seenItems = new Set();
    let focusedItem = null;
    for (const it of snapshot.items) {
      if (it.owner !== null) continue;
      seenItems.add(it.id);
      let mesh = this.itemMeshes.get(it.id);
      if (!mesh) {
        mesh = createItemMesh(it.kind, it.color);
        if (it.category === "tool" || it.category === "gag" || it.category === "service") {
          const accent = it.category === "tool" ? "#facc15" : it.category === "gag" ? "#f472b6" : "#38bdf8";
          const label = createItemLabelSprite(it.name, "rgba(15,23,42,0.88)", accent);
          label.position.set(0, 0.44, 0);
          mesh.add(label);
        }
        this.scene.add(mesh);
        this.itemMeshes.set(it.id, mesh);
      }
      const isFocused = it.id === focusedItemId;
      if (isFocused) focusedItem = it;
      const targetScale = isFocused ? 1.15 + Math.sin(this.timeSec * 8) * 0.04 : 1.0;
      this._tmpScaleVec.set(targetScale, targetScale, targetScale);
      mesh.scale.lerp(this._tmpScaleVec, Math.min(1, dt * 14));
      mesh.position.set(it.x, it.y + (isFocused ? 0.04 : 0), it.z);
      mesh.rotation.y = Math.sin(this.timeSec * 1.4 + it.z) * 0.12;
    }
    for (const [id, mesh] of this.itemMeshes.entries()) {
      if (!seenItems.has(id)) {
        this.scene.remove(mesh);
        disposeObject3D(mesh);
        this.itemMeshes.delete(id);
      }
    }

    if (focusedItem) {
      this.targetRing.visible = true;
      this.targetRing.position.set(focusedItem.x, Math.max(0.03, focusedItem.y - 0.11), focusedItem.z);
      const pulse = 1 + Math.sin(this.timeSec * 9) * 0.12;
      this.targetRing.scale.setScalar(pulse);
    } else {
      this.targetRing.visible = false;
    }

    // 7. Sync Active Hazards
    const seenHaz = new Set();
    for (const h of snapshot.hazards) {
      seenHaz.add(h.id);
      let mesh = this.hazardMeshes.get(h.id);
      if (!mesh) {
        mesh = this._createHazardMesh(h.kind);
        this.scene.add(mesh);
        this.hazardMeshes.set(h.id, mesh);
      }
      mesh.position.set(h.x, h.y, h.z);
      if (h.kind.includes("fire")) {
        const s = 0.85 + Math.sin(this.timeSec * 22 + h.x) * 0.25;
        mesh.scale.set(s, s * 1.2, s);
        if (Math.random() < 0.35) {
          this.particles.spawnBurst(h.x, h.y + 0.35, h.z, 0xf97316, 1, 1.2, -1.8);
        }
      }
    }
    for (const [id, mesh] of this.hazardMeshes.entries()) {
      if (!seenHaz.has(id)) {
        this.scene.remove(mesh);
        disposeObject3D(mesh);
        this.hazardMeshes.delete(id);
      }
    }

    // 8. Sync Projectiles
    const seenProj = new Set();
    for (const pr of snapshot.projectiles) {
      seenProj.add(pr.id);
      let mesh = this.projectileMeshes.get(pr.id);
      if (!mesh) {
        mesh =
          pr.kind === "cork"
            ? new THREE.Mesh(
                new THREE.CylinderGeometry(0.05, 0.04, 0.1, 10),
                new THREE.MeshStandardMaterial({ color: 0xd97706 })
              )
            : createItemMesh(pr.kind, "#facc15");
        this.scene.add(mesh);
        this.projectileMeshes.set(pr.id, mesh);
      }
      mesh.position.set(pr.x, pr.y, pr.z);
      mesh.rotation.x += 8 * dt;
      mesh.rotation.y += 6 * dt;
    }
    for (const [id, mesh] of this.projectileMeshes.entries()) {
      if (!seenProj.has(id)) {
        this.scene.remove(mesh);
        disposeObject3D(mesh);
        this.projectileMeshes.delete(id);
      }
    }

    // 9. Camera positioning
    if (selfPlayer) {
      this.pilotHands.visible = Boolean(selfPlayer.piloting);
      const rolloutShake = snapshot.phase === "rollout" && f.speedKmh > 25 ? (f.bellyLanding ? 0.06 : 0.022) : 0;
      const shake =
        f.turbulence * 0.055 +
        rolloutShake +
        (selfPlayer.zone === "roof" && f.speedKmh > 120 ? 0.025 : 0);
      const sx = (Math.random() - 0.5) * shake;
      const sy = (Math.random() - 0.5) * shake;

      if (selfPlayer.overboard) {
        this.camera.position.set(
          Math.sin(this.timeSec * 0.4) * 9,
          6.5,
          14.5 + Math.cos(this.timeSec * 0.4) * 2
        );
        this.camera.lookAt(0, 1.5, 0);
      } else if (selfPlayer.piloting) {
        this.camera.position.set(-0.42 + sx, 1.48 + sy, -6.12);
        this.camera.rotation.order = "YXZ";
        this.camera.rotation.y = Math.max(-0.58, Math.min(0.58, selfPlayer.yaw * 0.55));
        this.camera.rotation.x = Math.max(-0.88, Math.min(0.45, selfPlayer.pitch));
        this.getCenterAimedCockpitButton(snapshot, selfId);
      } else {
        const eyeY = selfPlayer.y + (selfPlayer.crouching ? 1.05 : 1.56);
        this.camera.position.set(selfPlayer.x + sx, eyeY + sy, selfPlayer.z);
        this.camera.rotation.order = "YXZ";
        this.camera.rotation.y = selfPlayer.yaw;
        this.camera.rotation.x = selfPlayer.pitch;
      }

      const heldObj = selfPlayer.held ? itemsById.get(selfPlayer.held) : null;
      this.viewModel.update(
        heldObj,
        selfPlayer.moving,
        throwCharge,
        selfPlayer.piloting || selfPlayer.overboard,
        dt,
        this.timeSec
      );
    }

    this.particles.update(dt);
    this.renderer.render(this.scene, this.camera);
  }

  _createHazardMesh(kind) {
    const g = new THREE.Group();
    if (kind === "cabin_fire" || kind === "engine_fire") {
      const outer = new THREE.Mesh(
        new THREE.ConeGeometry(0.36, 0.85, 8),
        new THREE.MeshBasicMaterial({ color: 0xf97316 })
      );
      outer.position.y = 0.4;
      const inner = new THREE.Mesh(
        new THREE.ConeGeometry(0.2, 0.52, 8),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      inner.position.y = 0.3;
      g.add(outer, inner);
    } else if (kind === "vomit") {
      const puddle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.52, 0.04, 16),
        new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.25 })
      );
      g.add(puddle);
    } else if (kind === "wing_ice") {
      const iceMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.15, metalness: 0.2 });
      for (const ox of [-0.3, 0, 0.32]) {
        const spike = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), iceMat);
        spike.position.set(ox, 0.18, ox * 0.4);
        g.add(spike);
      }
    } else if (kind === "hull_breach") {
      const hole = new THREE.Mesh(
        new THREE.CircleGeometry(0.38, 12),
        new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.DoubleSide })
      );
      hole.rotation.y = Math.PI / 2;
      g.add(hole);
    } else {
      const beacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshBasicMaterial({ color: 0xef4444, wireframe: true })
      );
      g.add(beacon);
    }
    return g;
  }
}
