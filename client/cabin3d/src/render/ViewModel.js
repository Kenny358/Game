/**
 * First-person stylized bean-crew hands & held-item viewmodel attached to the camera.
 * Features spring-damped pickup swoosh, smooth inertia sway, throw charge pullback,
 * and slap/use swing pulses for responsive, juicy tactile feedback!
 */

import * as THREE from "three";
import { createItemMesh } from "./ItemFactory.js";
import { disposeChildren } from "./dispose.js";

export class ViewModel {
  constructor(camera) {
    this.group = new THREE.Group();
    camera.add(this.group);

    this.itemMount = new THREE.Group();
    this.itemMount.position.set(0.32, -0.28, -0.52);
    this.group.add(this.itemMount);

    // Stylized cyan bean-crew right hand gripping the held item (matching original Demo!)
    const handMat = new THREE.MeshStandardMaterial({ color: "#38bdf8", roughness: 0.4 });
    const sleeveMat = new THREE.MeshStandardMaterial({ color: "#1d7874", roughness: 0.5 });
    this.holdHand = new THREE.Group();
    const gripPalm = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), handMat);
    const gripArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.24, 6, 10), handMat);
    gripArm.position.set(0.05, -0.16, 0.08);
    gripArm.rotation.set(0.45, 0, -0.25);
    const gripCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.12, 10), sleeveMat);
    gripCuff.position.set(0.08, -0.26, 0.15);
    gripCuff.rotation.set(0.45, 0, -0.25);
    this.holdHand.add(gripPalm, gripArm, gripCuff);
    this.holdHand.position.set(0.04, -0.06, 0.05);
    this.holdHand.visible = false;
    this.itemMount.add(this.holdHand);

    this.itemSlot = new THREE.Group();
    this.itemMount.add(this.itemSlot);

    // Stylized gloved right hand for slap animation
    const gloveMat = new THREE.MeshStandardMaterial({ color: "#38bdf8", roughness: 0.4 });
    this.slapHand = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.045), gloveMat);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.14, 10), sleeveMat);
    cuff.position.y = -0.14;
    this.slapHand.add(palm, cuff);
    this.slapHand.position.set(0.45, -0.35, -0.46);
    this.slapHand.visible = false;
    this.group.add(this.slapHand);

    this.currentKind = null;
    this.slapAnim = 0;
    this.useAnim = 0;
    this.equipAnim = 0; // 1 -> 0 spring-up swoosh on pickup!
    this.smoothX = 0.32;
    this.smoothY = -0.28;
    this.smoothZ = -0.52;
  }

  triggerSlap() {
    this.slapAnim = 1.0;
  }

  triggerUse() {
    this.useAnim = 1.0;
  }

  update(heldItem, moving, throwCharge, piloting, dt, timeSec) {
    this.group.visible = !piloting;
    if (piloting) return;

    const kind = heldItem ? heldItem.kind : null;
    if (kind !== this.currentKind) {
      this.currentKind = kind;
      disposeChildren(this.itemSlot);
      if (heldItem) {
        const mesh = createItemMesh(heldItem.kind, heldItem.color);
        mesh.scale.setScalar(1.06);
        this.itemSlot.add(mesh);
        this.holdHand.visible = true;
        this.equipAnim = 1.0; // Trigger juicy pickup spring swoosh!
      } else {
        this.holdHand.visible = false;
      }
    }

    if (this.equipAnim > 0) {
      this.equipAnim = Math.max(0, this.equipAnim - dt * 4.8);
    }
    // Elastic ease-out drop-in offset
    const equipDropY = -Math.pow(this.equipAnim, 2) * 0.36;
    const equipTilt = Math.pow(this.equipAnim, 2) * 0.75;

    const bobX = moving ? Math.cos(timeSec * 9.5) * 0.02 : 0;
    const bobY = moving ? Math.abs(Math.sin(timeSec * 9.5)) * 0.022 : Math.sin(timeSec * 2.2) * 0.005;

    if (this.useAnim > 0) this.useAnim = Math.max(0, this.useAnim - dt * 4.6);
    const thrustZ = Math.sin(this.useAnim * Math.PI) * -0.15;
    const chargeBack = throwCharge * 0.19;

    const targetX = 0.32 + bobX;
    const targetY = -0.28 + bobY + equipDropY + throwCharge * 0.06;
    const targetZ = -0.52 + thrustZ + chargeBack;

    // Smooth spring-like damping for organic hand feel
    const lerp = Math.min(1, dt * 16);
    this.smoothX += (targetX - this.smoothX) * lerp;
    this.smoothY += (targetY - this.smoothY) * lerp;
    this.smoothZ += (targetZ - this.smoothZ) * lerp;

    this.itemMount.position.set(this.smoothX, this.smoothY, this.smoothZ);
    this.itemMount.rotation.set(
      throwCharge * 0.55 - this.useAnim * 0.32 - equipTilt,
      0.24 + bobX * 0.8,
      -bobX * 1.1
    );

    // Slap sweep animation across screen!
    if (this.slapAnim > 0) {
      this.slapAnim = Math.max(0, this.slapAnim - dt * 4.2);
      this.slapHand.visible = true;
      const p = 1 - this.slapAnim;
      this.slapHand.position.set(0.45 - Math.sin(p * Math.PI) * 0.85, -0.16, -0.48);
      this.slapHand.rotation.set(0.15, -0.5 + p * 1.4, 0.4 - p * 0.9);
    } else {
      this.slapHand.visible = false;
    }
  }
}
