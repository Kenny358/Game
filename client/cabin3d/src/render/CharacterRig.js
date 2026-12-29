/**
 * ALL PASSENGERS BUCKLE UP signature 3D "Muppet-Bean / Pill-Crew" Character Rig!
 * Faithful to the original Demo's beloved visual charm:
 * - Chunky glossy pill-bean body in saturated skin colors (orange, green, purple, teal, coral, gold)
 * - HUGE bulging 3D spherical cartoon eyeballs + glossy pupils + expressive 3D eyelids & brows!
 * - Sculpted 3D mouth cavity + tongue + optional curly handlebar mustache!
 * - Iconic Trash Jets teal-green pilot caps with cream brims, gold braid & orange TJ emblem!
 * - White collared uniform shirts with orange ties & teal epaulettes, plus distinct passenger outfits!
 */

import * as THREE from "three";
import {
  createBubbleSprite,
  getClothingTexture,
  updateBubbleSprite,
} from "./TextureFactory.js";
import { createItemMesh } from "./ItemFactory.js";
import { disposeChildren } from "./dispose.js";

const BEAN_SKINS = ["#f97316", "#22c55e", "#7c3aed", "#0ea5e9", "#ec4899", "#eab308"];

function addAccessory(headGroup, accessory, isCrew) {
  const matDark = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.32 });
  const matTeal = new THREE.MeshStandardMaterial({ color: "#1d7874", roughness: 0.42 });
  const matCream = new THREE.MeshStandardMaterial({ color: "#fef3c7", roughness: 0.45 });
  const matGold = new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.25, metalness: 0.78 });
  const matOrange = new THREE.MeshStandardMaterial({ color: "#f97316", roughness: 0.38 });

  if (accessory === "captain" || isCrew) {
    // Iconic Trash Jets teal pilot cap with cream visor, gold braid & orange TJ wings!
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.215, 0.17, 22), matTeal);
    crown.position.set(0, 0.29, -0.01);
    crown.rotation.x = -0.08;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.222, 0.222, 0.045, 22), matCream);
    band.position.set(0, 0.215, 0);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.26, 0.024, 18, 1, false, -0.9, 1.8), matDark);
    brim.position.set(0, 0.195, 0.11);
    brim.rotation.x = 0.16;
    const tjBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.022, 16), matOrange);
    tjBadge.rotation.x = Math.PI / 2;
    tjBadge.position.set(0, 0.295, 0.235);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.018), matGold);
    wingL.position.set(-0.08, 0.295, 0.23);
    wingL.rotation.z = 0.18;
    const wingR = wingL.clone();
    wingR.position.x = 0.08;
    wingR.rotation.z = -0.18;
    headGroup.add(crown, band, brim, tjBadge, wingL, wingR);
    return;
  }

  if (accessory === "glasses") {
    for (const sx of [-0.095, 0.095]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.012, 8, 20), matDark);
      rim.position.set(sx, 0.04, 0.265);
      headGroup.add(rim);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.014, 0.014), matDark);
    bridge.position.set(0, 0.04, 0.265);
    headGroup.add(bridge);
  } else if (accessory === "shades") {
    for (const sx of [-0.095, 0.095]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.095, 0.03), matDark);
      lens.position.set(sx, 0.04, 0.27);
      headGroup.add(lens);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.025), matGold);
    bar.position.set(0, 0.08, 0.27);
    headGroup.add(bar);
  } else if (accessory === "tinfoil") {
    const foilMat = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.16, metalness: 0.92 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 9), foilMat);
    cone.position.set(0, 0.34, 0);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 7, 14), foilMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 0.18, 0);
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6), foilMat);
    ant.position.set(0, 0.54, 0);
    headGroup.add(cone, rim, ant);
  } else if (accessory === "fedora") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.026, 20), matDark);
    brim.position.set(0, 0.2, 0);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.16, 16), matDark);
    crown.position.set(0, 0.28, 0);
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.205, 0.036, 16),
      new THREE.MeshStandardMaterial({ color: "#dc2626" })
    );
    band.position.set(0, 0.225, 0);
    headGroup.add(brim, crown, band);
  } else if (accessory === "cap") {
    const capMat = new THREE.MeshStandardMaterial({ color: "#a855f7", roughness: 0.48 });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.245, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      capMat
    );
    dome.position.set(0, 0.12, 0);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.028, 0.2), capMat);
    visor.position.set(0, 0.13, 0.22);
    visor.rotation.x = 0.14;
    headGroup.add(dome, visor);
  } else if (accessory === "headband") {
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.032, 8, 22),
      new THREE.MeshStandardMaterial({ color: "#ef4444", roughness: 0.65 })
    );
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.15, 0);
    headGroup.add(band);
  }
}

export function buildCharacterRig({
  shirt = "#1d7874",
  skin = null,
  hair = "#1e293b",
  accessory = null,
  archetype = null,
  isCrew = false,
  colourIndex = 0,
  bulky = false,
}) {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Authentic vibrant pill-bean skin tones!
  const beanSkin = isCrew
    ? BEAN_SKINS[colourIndex % BEAN_SKINS.length]
    : skin || BEAN_SKINS[(colourIndex + 2) % BEAN_SKINS.length];

  const skinMat = new THREE.MeshStandardMaterial({ color: beanSkin, roughness: 0.45, metalness: 0.04 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.48 });
  const tieMat = new THREE.MeshStandardMaterial({ color: "#ea580c", roughness: 0.42 });
  const goldMat = new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.28, metalness: 0.72 });
  const darkMat = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.35 });
  const pantMat = new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.7 });

  let clothStyle = isCrew ? "uniform" : "solid";
  if (archetype === "sunburnt_tourist") clothStyle = "hawaiian";
  else if (archetype === "nervous_flyer") clothStyle = "knit";

  const shirtColor = isCrew ? "#1d7874" : shirt;
  const shirtMat = new THREE.MeshStandardMaterial({
    map: getClothingTexture(clothStyle, shirtColor),
    roughness: 0.56,
  });

  // 1. Iconic Chunky Pill-Bean Body (continuous rounded bean silhouette!)
  const rad = bulky ? 0.265 : 0.23;
  const beanBody = new THREE.Mesh(new THREE.CapsuleGeometry(rad, 0.72, 14, 24), skinMat);
  beanBody.position.y = 0.96;
  beanBody.castShadow = true;
  bodyGroup.add(beanBody);

  // 2. Tailored Uniform / Outfit wrapped cleanly around lower half of bean
  const jacket = new THREE.Mesh(
    new THREE.CylinderGeometry(rad * 1.03, rad * 1.01, 0.48, 22),
    shirtMat
  );
  jacket.position.y = 0.68;
  bodyGroup.add(jacket);

  // Crisp V-collar + Orange Trash Jets Tie!
  const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.09, 0.04), whiteMat);
  collarL.position.set(-0.075, 0.91, rad * 0.95);
  collarL.rotation.z = -0.45;
  const collarR = collarL.clone();
  collarR.position.x = 0.075;
  collarR.rotation.z = 0.45;
  bodyGroup.add(collarL, collarR);

  if (isCrew || archetype === "air_marshal") {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.26, 0.032), tieMat);
    tie.position.set(0, 0.77, rad * 1.01);
    const knot = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), tieMat);
    knot.position.set(0, 0.9, rad * 1.02);
    bodyGroup.add(tie, knot);

    for (const sx of [-1, 1]) {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.028, 0.07), goldMat);
      ep.position.set(sx * (rad * 0.95), 0.93, 0);
      ep.rotation.z = -sx * 0.22;
      bodyGroup.add(ep);
    }
  }

  // 3. HUGE Bulging 3D Muppet-Bean Eyeballs + Expressive 3D Eyelids & Brows!
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.24, 0);
  bodyGroup.add(headGroup);

  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.18 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.12, metalness: 0.1 });
  const lidMat = new THREE.MeshStandardMaterial({ color: beanSkin, roughness: 0.45 });
  const browMat = new THREE.MeshStandardMaterial({ color: hair, roughness: 0.7 });

  const makeEye = (side) => {
    const eyePivot = new THREE.Group();
    eyePivot.position.set(side * 0.095, 0.04, rad * 0.86);

    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 16), eyeWhiteMat);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), pupilMat);
    pupil.position.set(0, 0, 0.072);
    const shine = new THREE.Mesh(
      new THREE.SphereGeometry(0.013, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#ffffff" })
    );
    shine.position.set(0.014, 0.018, 0.098);

    // Upper 3D eyelid shell that rotates down for blinking/angry/waiting!
    const lid = new THREE.Mesh(
      new THREE.SphereGeometry(0.093, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      lidMat
    );
    lid.rotation.x = -0.75; // open by default

    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.085, 5, 8), browMat);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(0, 0.115, 0.02);

    eyePivot.add(ball, pupil, shine, lid, brow);
    headGroup.add(eyePivot);
    return { eyePivot, pupil, lid, brow };
  };

  const leftEye = makeEye(-1);
  const rightEye = makeEye(1);

  // 3D Sculpted Mouth + Pink Tongue
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.11, rad * 0.96);
  const mouthCavity = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 14, 12),
    new THREE.MeshStandardMaterial({ color: "#7f1d1d", roughness: 0.7 })
  );
  mouthCavity.scale.set(1.25, 0.65, 0.45);
  const tongue = new THREE.Mesh(
    new THREE.SphereGeometry(0.034, 10, 8),
    new THREE.MeshStandardMaterial({ color: "#fb7185", roughness: 0.5 })
  );
  tongue.position.set(0, -0.02, 0.012);
  mouthGroup.add(mouthCavity, tongue);
  headGroup.add(mouthGroup);

  // Signature curly mustache on Shifty Character & Purple Crew!
  if (archetype === "shifty_character" || (isCrew && colourIndex === 2)) {
    for (const sx of [-1, 1]) {
      const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.075, 5, 8), darkMat);
      stache.rotation.z = sx * 1.15;
      stache.position.set(sx * 0.055, -0.055, rad * 1.02);
      headGroup.add(stache);
    }
  }

  addAccessory(headGroup, accessory, isCrew);

  // 4. Bendy Rubbery Bean Arms with Plump Cartoon Hands!
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * (rad + 0.04), 0.88, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.14, 12), shirtMat);
    sleeve.position.y = -0.06;
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 8, 12), skinMat);
    arm.position.y = -0.22;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), skinMat);
    hand.position.y = -0.38;
    pivot.add(sleeve, arm, hand);
    bodyGroup.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // 5. Stubby Articulated Legs + Chunky Shoes
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.11, 0.42, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.2, 6, 10), pantMat);
    leg.position.y = -0.15;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.21), darkMat);
    shoe.position.set(0, -0.34, 0.045);
    pivot.add(leg, shoe);
    bodyGroup.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // Duct tape wrap bands
  const tapeGroup = new THREE.Group();
  const tapeMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.2, metalness: 0.82 });
  for (const ty of [0.64, 0.78, 0.92]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(rad + 0.035, 0.026, 8, 22), tapeMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = ty;
    tapeGroup.add(band);
  }
  tapeGroup.visible = false;
  bodyGroup.add(tapeGroup);

  // Seatbelt strap
  const beltMesh = new THREE.Mesh(
    new THREE.BoxGeometry(rad * 2.2, 0.055, 0.06),
    new THREE.MeshStandardMaterial({ color: "#facc15", roughness: 0.4 })
  );
  beltMesh.position.set(0, 0.62, rad * 0.88);
  beltMesh.visible = false;
  bodyGroup.add(beltMesh);

  // Held item mount
  const heldMount = new THREE.Group();
  heldMount.position.set(0, 0.82, 0.42);
  bodyGroup.add(heldMount);

  const bubble = createBubbleSprite();
  bubble.position.set(0, 2.02, 0);
  root.add(bubble);

  return {
    root,
    bodyGroup,
    headGroup,
    leftEye,
    rightEye,
    mouthGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    tapeGroup,
    beltMesh,
    heldMount,
    bubble,
    blinkPhase: Math.random() * 5,
    currentHeldKind: null,
  };
}

function animateFace3D(rig, expr, timeSec) {
  const blink = (timeSec + rig.blinkPhase) % 3.8 > 3.65;

  if (expr === "panic") {
    rig.leftEye.lid.rotation.x = -1.2;
    rig.rightEye.lid.rotation.x = -1.2;
    rig.leftEye.pupil.scale.setScalar(0.65);
    rig.rightEye.pupil.scale.setScalar(0.65);
    rig.leftEye.brow.rotation.z = Math.PI / 2 + 0.35;
    rig.rightEye.brow.rotation.z = Math.PI / 2 - 0.35;
    rig.mouthGroup.scale.set(1.3, 1.9 + Math.sin(timeSec * 24) * 0.25, 1);
  } else if (expr === "angry") {
    rig.leftEye.lid.rotation.x = -0.35;
    rig.rightEye.lid.rotation.x = -0.35;
    rig.leftEye.pupil.scale.setScalar(0.95);
    rig.rightEye.pupil.scale.setScalar(0.95);
    rig.leftEye.brow.rotation.z = Math.PI / 2 - 0.42;
    rig.rightEye.brow.rotation.z = Math.PI / 2 + 0.42;
    rig.mouthGroup.scale.set(1.2, 0.5, 1);
  } else if (expr === "sick") {
    rig.leftEye.lid.rotation.x = -0.2;
    rig.rightEye.lid.rotation.x = -0.2;
    rig.leftEye.pupil.position.x = Math.sin(timeSec * 8) * 0.025;
    rig.rightEye.pupil.position.x = -Math.sin(timeSec * 8) * 0.025;
    rig.mouthGroup.scale.set(0.8, 1.2, 1);
  } else {
    const lidOpen = blink ? 0.35 : expr === "waiting" ? -0.45 : -0.82;
    rig.leftEye.lid.rotation.x = lidOpen;
    rig.rightEye.lid.rotation.x = lidOpen;
    rig.leftEye.pupil.scale.setScalar(1);
    rig.rightEye.pupil.scale.setScalar(1);
    rig.leftEye.pupil.position.x = 0;
    rig.rightEye.pupil.position.x = 0;
    rig.leftEye.brow.rotation.z = Math.PI / 2;
    rig.rightEye.brow.rotation.z = Math.PI / 2;
    rig.mouthGroup.scale.set(expr === "thrilled" ? 1.35 : 0.95, expr === "thrilled" ? 1.25 : 0.65, 1);
  }
}

export function updatePassengerRig(rig, pax, timeSec) {
  if (pax.lost) {
    rig.root.visible = false;
    return;
  }
  rig.root.visible = true;

  const seatedY = pax.wandering ? 0 : -0.22;
  rig.root.position.set(pax.x, seatedY + pax.bounceY, pax.z);
  rig.root.rotation.y = pax.wandering ? Math.atan2(pax.aisleX - pax.x, 1) : Math.PI;

  rig.bodyGroup.scale.y = 1 + Math.sin(timeSec * 2.8 + rig.blinkPhase) * 0.018;
  animateFace3D(rig, pax.expression || "happy", timeSec);

  rig.tapeGroup.visible = Boolean(pax.taped);
  rig.beltMesh.visible = Boolean(pax.buckled && !pax.wandering && !pax.taped);

  if (pax.slapStunTimer > 0) {
    rig.headGroup.rotation.z = Math.sin(timeSec * 38) * 0.45;
    rig.headGroup.rotation.y = Math.cos(timeSec * 30) * 0.55;
  } else {
    rig.headGroup.rotation.z = Math.sin(timeSec * 1.4 + rig.blinkPhase) * 0.04;
    rig.headGroup.rotation.y = Math.sin(timeSec * 1.5 + pax.seatX) * 0.16;
  }

  if (pax.bounceY > 0.08 || pax.expression === "panic") {
    rig.leftArm.rotation.x = -2.55 + Math.sin(timeSec * 19) * 0.52;
    rig.rightArm.rotation.x = -2.55 - Math.sin(timeSec * 19) * 0.52;
  } else if (pax.wandering) {
    const s = Math.sin(timeSec * 9.5);
    rig.leftArm.rotation.x = s * 0.72;
    rig.rightArm.rotation.x = -s * 0.72;
    rig.leftLeg.rotation.x = -s * 0.62;
    rig.rightLeg.rotation.x = s * 0.62;
  } else {
    rig.leftArm.rotation.x = -0.52;
    rig.rightArm.rotation.x = -0.52;
    rig.leftLeg.rotation.x = -1.25;
    rig.rightLeg.rotation.x = -1.25;
  }

  if (pax.bubbleText) {
    updateBubbleSprite(rig.bubble, pax.bubbleText, `${pax.seatLabel} ${pax.name}`, "#f43f5e", null);
  } else if (pax.need) {
    const ratio = Math.max(0, pax.need.timer / pax.need.maxTimer);
    updateBubbleSprite(
      rig.bubble,
      `${pax.need.icon} ${pax.need.label}`,
      `${pax.seatLabel} ${pax.name} (+$${pax.need.reward})`,
      "#38bdf8",
      ratio
    );
  } else if (pax.stolenCash > 0) {
    updateBubbleSprite(rig.bubble, `💰 偷了 $${pax.stolenCash}!`, "按 [R] 扇巴掌追回", "#f59e0b", null);
  } else if (!pax.buckled && !pax.taped) {
    updateBubbleSprite(rig.bubble, "🔓 未系安全带", `${pax.seatLabel} 按 [E] 扣紧`, "#facc15", null);
  } else {
    updateBubbleSprite(rig.bubble, "", "", "#38bdf8", null);
  }
}

export function updateCrewRig(rig, player, heldItemObj, timeSec) {
  rig.root.visible = player.connected && !player.overboard;
  if (!rig.root.visible) return;

  rig.root.position.set(player.x, player.y + (player.crouching ? -0.25 : 0), player.z);
  rig.root.rotation.y = player.yaw + Math.PI;
  rig.bodyGroup.scale.y = 1 + Math.sin(timeSec * 3.0 + rig.blinkPhase) * 0.018;
  animateFace3D(rig, player.slapStunTimer > 0 ? "panic" : "happy", timeSec);

  const swing = player.moving ? Math.sin(timeSec * 12) * 0.68 : 0;
  rig.leftLeg.rotation.x = swing;
  rig.rightLeg.rotation.x = -swing;

  if (player.held) {
    rig.leftArm.rotation.x = -1.2;
    rig.rightArm.rotation.x = -1.2;
  } else {
    rig.leftArm.rotation.x = -swing * 0.8;
    rig.rightArm.rotation.x = swing * 0.8;
  }

  if (player.slapStunTimer > 0) {
    rig.headGroup.rotation.z = Math.sin(timeSec * 36) * 0.45;
  } else {
    rig.headGroup.rotation.z = 0;
  }

  const heldKind = heldItemObj ? heldItemObj.kind : null;
  if (rig.currentHeldKind !== heldKind) {
    rig.currentHeldKind = heldKind;
    disposeChildren(rig.heldMount);
    if (heldItemObj) {
      rig.heldMount.add(createItemMesh(heldItemObj.kind, heldItemObj.color));
    }
  }

  updateBubbleSprite(rig.bubble, player.name, player.isBot ? "AI 副乘队友" : "机组队友", "#22c55e", null);
}
