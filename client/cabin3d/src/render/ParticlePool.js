/**
 * Lightweight pooled 3D particle system for fire, extinguisher foam,
 * slap gold coins, ice shards, and high-altitude roof wind streaks.
 */

import * as THREE from "three";

export class ParticlePool {
  constructor(scene, maxCount = 140) {
    this.particles = [];
    const geo = new THREE.DodecahedronGeometry(0.08, 0);
    for (let i = 0; i < maxCount; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      scene.add(mesh);
      this.particles.push({
        mesh,
        active: false,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 1,
        gravity: 0,
      });
    }
  }

  spawnBurst(x, y, z, colorHex, count = 12, speed = 2.4, gravity = 5.0) {
    let spawned = 0;
    for (const p of this.particles) {
      if (p.active) continue;
      p.active = true;
      p.mesh.visible = true;
      p.mesh.position.set(x, y, z);
      p.mesh.material.color.setHex(colorHex);
      p.mesh.material.opacity = 0.95;
      p.mesh.scale.setScalar(0.6 + Math.random() * 0.9);
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.65) * speed;
      p.vx = Math.cos(ang) * spd;
      p.vy = (0.4 + Math.random() * 0.9) * speed;
      p.vz = Math.sin(ang) * spd;
      p.life = 0;
      p.maxLife = 0.45 + Math.random() * 0.45;
      p.gravity = gravity;
      if (++spawned >= count) break;
    }
  }

  update(dt) {
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.material.opacity = 1 - p.life / p.maxLife;
    }
  }
}
