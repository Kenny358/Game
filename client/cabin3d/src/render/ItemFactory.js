/**
 * Detailed 3D Props & Tools inspired by ALL PASSENGERS BUCKLE UP:
 * multi-part fire extinguisher with hose/gauge, fluffy stranded mop,
 * divided aviation meal tray, curved-pick ice hammer, brass cork blaster, etc.
 */

import * as THREE from "three";

export function createItemMesh(kind, colorHex = "#ffffff") {
  const group = new THREE.Group();
  const matMain = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.42, metalness: 0.12 });
  const matWhite = new THREE.MeshStandardMaterial({ color: "#f8fafc", roughness: 0.48 });
  const matCream = new THREE.MeshStandardMaterial({ color: "#fef3c7", roughness: 0.55 });
  const matDark = new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.38, metalness: 0.3 });
  const matMetal = new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.22, metalness: 0.78 });
  const matWood = new THREE.MeshStandardMaterial({ color: "#b45309", roughness: 0.72 });
  const matGold = new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.28, metalness: 0.65 });

  if (kind === "coffee") {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.048, 0.16, 16), matCream);
    cup.position.y = 0.085;
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.058, 0.065, 16), matMain);
    sleeve.position.y = 0.085;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.009, 8, 18), matWhite);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.165;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.074, 0.022, 16), matDark);
    lid.position.y = 0.175;
    group.add(cup, sleeve, rim, lid);
  } else if (kind === "soda") {
    const can = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.145, 16), matMain);
    can.position.y = 0.078;
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.0495, 0.0495, 0.036, 16), matWhite);
    stripe.position.y = 0.08;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.018, 16), matMetal);
    top.position.y = 0.156;
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.042, 0.014, 16), matMetal);
    bot.position.y = 0.007;
    group.add(can, stripe, top, bot);
  } else if (kind === "frozen_meal" || kind === "hot_meal") {
    const isHot = kind === "hot_meal";
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.22), matDark);
    tray.position.y = 0.025;
    const foil = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.025, 0.18),
      new THREE.MeshStandardMaterial({
        color: isHot ? "#fbbf24" : "#93c5fd",
        roughness: 0.35,
        metalness: isHot ? 0.2 : 0.4,
        emissive: isHot ? "#ea580c" : "#000000",
        emissiveIntensity: isHot ? 0.28 : 0,
      })
    );
    foil.position.y = 0.05;
    // Divided food items on tray (steak + green broccoli + bread roll!)
    const entree = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.035, 0.09),
      new THREE.MeshStandardMaterial({ color: isHot ? "#9a3412" : "#60a5fa", roughness: 0.6 })
    );
    entree.position.set(-0.06, 0.072, 0);
    const veg = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.038, 0),
      new THREE.MeshStandardMaterial({ color: "#16a34a", roughness: 0.7 })
    );
    veg.position.set(0.07, 0.075, -0.03);
    const roll = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 8),
      new THREE.MeshStandardMaterial({ color: "#f59e0b", roughness: 0.65 })
    );
    roll.scale.set(1.1, 0.7, 1);
    roll.position.set(0.07, 0.072, 0.045);
    group.add(tray, foil, entree, veg, roll);
  } else if (kind === "pillow") {
    // Plush rounded neck/cabin pillow with stitched seam
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), matMain);
    body.scale.set(1.15, 0.45, 0.9);
    body.position.y = 0.085;
    const seam = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 20), matWhite);
    seam.rotation.x = Math.PI / 2;
    seam.scale.set(1.12, 0.88, 1);
    seam.position.y = 0.085;
    group.add(body, seam);
  } else if (kind === "extinguisher") {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.36, 18), matMain);
    tank.position.y = 0.19;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 10), matMain);
    dome.position.y = 0.37;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.1, 18), matWhite);
    label.position.y = 0.22;
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.07, 10), matMetal);
    valve.position.y = 0.46;
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.035), matDark);
    lever.position.set(-0.05, 0.49, 0);
    lever.rotation.z = 0.22;
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.14, 12), matDark);
    horn.position.set(0.11, 0.41, 0);
    horn.rotation.z = -1.1;
    const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 12), matGold);
    gauge.rotation.x = Math.PI / 2;
    gauge.position.set(0, 0.45, 0.045);
    group.add(tank, dome, label, valve, lever, horn, gauge);
  } else if (kind === "mop") {
    // Wooden mop handle + clamp + fluffy multi-strand mop head!
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.88, 12), matWood);
    pole.position.y = 0.48;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.14, 12), matMain);
    grip.position.y = 0.86;
    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.07), matMetal);
    clamp.position.y = 0.09;
    group.add(pole, grip, clamp);
    const strandMat = new THREE.MeshStandardMaterial({ color: "#38bdf8", roughness: 0.85 });
    for (let i = -3; i <= 3; i++) {
      const strand = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.08, 5, 8), strandMat);
      strand.position.set(i * 0.036, 0.04, (i % 2) * 0.035);
      strand.rotation.z = i * 0.12;
      group.add(strand);
    }
  } else if (kind === "ice_hammer") {
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.42, 12), matWood);
    handle.position.y = 0.21;
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 12), matMain);
    grip.position.y = 0.08;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.07), matMetal);
    collar.position.y = 0.41;
    const pick = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.16, 8), matMetal);
    pick.rotation.z = -Math.PI / 2 - 0.18;
    pick.position.set(0.1, 0.4, 0);
    const flat = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.06), matMetal);
    flat.position.set(-0.08, 0.41, 0);
    group.add(handle, grip, collar, pick, flat);
  } else if (kind === "duct_tape") {
    const roll = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.04, 14, 24), matMetal);
    roll.rotation.x = Math.PI / 2;
    roll.position.y = 0.045;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.075, 18, 1, true), matWood);
    core.position.y = 0.045;
    group.add(roll, core);
  } else if (kind === "cork_blaster") {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.34, 14), matGold);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(0, 0.17, -0.06);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.15, 0.075), matWood);
    grip.position.set(0, 0.075, 0.04);
    grip.rotation.x = 0.2;
    const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.03, 0.07, 12), matWood);
    cork.rotation.x = Math.PI / 2;
    cork.position.set(0, 0.17, -0.25);
    group.add(barrel, grip, cork);
  } else if (kind === "megaphone") {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 18, 1, true), matMain);
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(0, 0.17, -0.06);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.015, 8, 20), matWhite);
    rim.position.set(0, 0.17, -0.21);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), matDark);
    body.rotation.x = Math.PI / 2;
    body.position.set(0, 0.17, 0.1);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.14, 0.055), matDark);
    handle.position.set(0, 0.07, 0.08);
    handle.rotation.x = 0.2;
    group.add(cone, rim, body, handle);
  } else if (kind === "wrench") {
    // High-contrast mechanic combination wrench (chrome I-beam shaft, orange grip, open C-jaw & closed box-end)
    const matChrome = new THREE.MeshStandardMaterial({
      color: "#e2e8f0",
      roughness: 0.18,
      metalness: 0.85,
      emissive: "#334155",
      emissiveIntensity: 0.14,
    });
    const matGrip = new THREE.MeshStandardMaterial({
      color: "#f59e0b",
      roughness: 0.45,
      metalness: 0.1,
      emissive: "#b45309",
      emissiveIntensity: 0.18,
    });
    const wrenchRoot = new THREE.Group();
    wrenchRoot.position.y = 0.048;

    // Central steel shaft + recessed dark I-beam groove
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.022, 0.34), matChrome);
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.024, 0.24), matDark);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.032, 0.13), matGrip);
    grip.position.z = 0.02;

    // Open-end C-jaw head (front -Z)
    const jawHub = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.026, 14), matChrome);
    jawHub.position.set(0, 0, -0.185);
    const jawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.078), matChrome);
    jawLeft.position.set(-0.034, 0, -0.228);
    jawLeft.rotation.y = 0.22;
    const jawRight = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.078), matChrome);
    jawRight.position.set(0.034, 0, -0.228);
    jawRight.rotation.y = -0.22;

    // Closed box-end ring head (rear +Z)
    const boxRing = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.014, 10, 18), matChrome);
    boxRing.rotation.x = Math.PI / 2;
    boxRing.position.set(0, 0, 0.205);
    const hexAccent = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 6), matDark);
    hexAccent.position.set(0, 0, 0.205);

    wrenchRoot.add(shaft, groove, grip, jawHub, jawLeft, jawRight, boxRing, hexAccent);
    wrenchRoot.rotation.y = 0.35;
    group.add(wrenchRoot);
  } else {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), matMain);
    box.position.y = 0.09;
    group.add(box);
  }

  return group;
}
