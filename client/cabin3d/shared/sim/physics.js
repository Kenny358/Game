/**
 * Zone-aware collision, movement, roof wind push, facing checks, and thrown/cork projectiles.
 * Pure JS, zero DOM or Three.js dependencies.
 */

export function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

export function isOnRoofSurface(x, z, roofBounds) {
  const f = roofBounds.fuselage;
  const w = roofBounds.wings;
  const onFuselage = x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ;
  const onWings = x >= w.minX && x <= w.maxX && z >= w.minZ && z <= w.maxZ;
  return onFuselage || onWings;
}

export function walkableCabin(x, z, layout, players = [], ignoreId = null) {
  const r = layout.radius;
  if (Math.abs(x) > layout.width / 2 - r - 0.06 || Math.abs(z) > layout.length / 2 - r - 0.16) {
    return false;
  }
  for (const box of layout.colliders) {
    const nearX = clamp(x, box.x - box.width / 2, box.x + box.width / 2);
    const nearZ = clamp(z, box.z - box.depth / 2, box.z + box.depth / 2);
    if ((x - nearX) ** 2 + (z - nearZ) ** 2 < r * r) {
      return false;
    }
  }
  for (const p of players) {
    if (p.id !== ignoreId && p.connected && p.zone === "cabin" && !p.piloting && !p.overboard) {
      if ((x - p.x) ** 2 + (z - p.z) ** 2 < (r * 1.8) ** 2) {
        return false;
      }
    }
  }
  return true;
}

export function movePlayer(player, dt, layout, flight, players, tick) {
  if (player.overboard || player.piloting) {
    return { fellOff: false };
  }
  if (player.arrestedTimer > 0) {
    return { fellOff: false };
  }

  const fwd = clamp(player.forward || 0, -1, 1);
  const str = clamp(player.strafe || 0, -1, 1);
  const scale = Math.max(1.0, Math.hypot(fwd, str));

  let baseSpeed = player.zone === "roof" ? layout.roofSpeed : layout.speed;
  if (player.crouching) baseSpeed = layout.crouchSpeed;

  let windPushX = 0;
  if (player.zone === "roof" && flight.speedKmh > 120) {
    const gust = Math.sin(tick * 0.09) * 0.65 + Math.cos(tick * 0.04) * 0.35;
    windPushX = gust * (0.45 + flight.turbulence * 0.95) * (player.crouching ? 0.25 : 1.0);
  }

  const dx = (((-Math.sin(player.yaw) * fwd + Math.cos(player.yaw) * str) * baseSpeed) / scale + windPushX) * dt;
  const dz = (((-Math.cos(player.yaw) * fwd - Math.sin(player.yaw) * str) * baseSpeed) / scale) * dt;

  if (player.zone === "roof") {
    const nx = player.x + dx;
    const nz = player.z + dz;
    if (isOnRoofSurface(nx, nz, layout.roofBounds)) {
      player.x = nx;
      player.z = nz;
      player.y = layout.roofBounds.y;
      return { fellOff: false };
    }
    // Slight safety cushion if player is crouching at the edge; otherwise blown overboard!
    if (player.crouching) {
      if (isOnRoofSurface(nx, player.z, layout.roofBounds)) player.x = nx;
      if (isOnRoofSurface(player.x, nz, layout.roofBounds)) player.z = nz;
      return { fellOff: false };
    }
    player.x = nx;
    player.z = nz;
    return { fellOff: true };
  }

  if (walkableCabin(player.x + dx, player.z, layout, players, player.id)) {
    player.x += dx;
  }
  if (walkableCabin(player.x, player.z + dz, layout, players, player.id)) {
    player.z += dz;
  }
  player.y = 0;
  return { fellOff: false };
}

export function facing(player, tx, tz, reach) {
  const dx = tx - player.x;
  const dz = tz - player.z;
  const dist = Math.hypot(dx, dz);
  if (dist > reach) return false;
  if (dist < 0.45) return true;
  const dot = (-Math.sin(player.yaw) * dx - Math.cos(player.yaw) * dz) / dist;
  return dot >= 0.16;
}

export function stepProjectiles(world, dt) {
  const { layout } = world.config;
  const gravity = 9.8;

  for (let i = world.projectiles.length - 1; i >= 0; i--) {
    const proj = world.projectiles[i];
    proj.age += dt;
    proj.vy -= gravity * dt;
    proj.x += proj.vx * dt;
    proj.y += proj.vy * dt;
    proj.z += proj.vz * dt;

    // Check hit against passengers (hilarious bonk / cork blaster pushback!)
    let hit = false;
    for (const pax of world.passengers) {
      if (pax.lost) continue;
      const distXZ = Math.hypot(proj.x - pax.x, proj.z - pax.z);
      if (distXZ < 0.55 && proj.y >= 0.25 && proj.y <= 1.9) {
        hit = true;
        if (proj.kind === "cork") {
          pax.wandering = false;
          pax.x = pax.seatX;
          pax.z = pax.seatZ;
          pax.buckled = true;
          pax.slapStunTimer = 1.6;
          pax.expression = "panic";
          world.emitEvent("boing", `软木塞精准命中 ${pax.seatLabel} ${pax.name}！瞬间老实坐好！`, {
            x: pax.x,
            y: 1.3,
            z: pax.z,
          });
        } else {
          pax.slapStunTimer = 1.2;
          pax.expression = "panic";
          pax.mood = clamp(pax.mood - 6, 0, 100);
          world.emitEvent("bonk", `${pax.seatLabel} 被飞来的物品砸到：“哎哟！”`, {
            x: pax.x,
            y: 1.3,
            z: pax.z,
          });
        }
        break;
      }
    }

    // Check mid-air catch by an empty-handed teammate
    if (!hit && proj.itemId) {
      for (const p of world.players.values()) {
        if (p.id === proj.ownerId || p.held || p.piloting || p.overboard || p.zone !== proj.zone) continue;
        if (Math.hypot(proj.x - p.x, proj.z - p.z) < 0.65 && proj.y >= 0.4 && proj.y <= 1.8) {
          const item = world.items.get(proj.itemId);
          if (item) {
            item.owner = p.id;
            p.held = item.id;
            world.transfers++;
            world.emitEvent("success", `${p.name} 空中稳稳接住了 ${item.name}！`);
          }
          hit = true;
          proj.caught = true;
          break;
        }
      }
    }

    // Floor or wall bounds landing
    const floorY = proj.zone === "roof" ? layout.roofBounds.y + 0.08 : 0.12;
    const outOfBounds = Math.abs(proj.x) > layout.width / 2 - 0.15 || Math.abs(proj.z) > layout.length / 2 - 0.2;
    if (hit || proj.y <= floorY || outOfBounds || proj.age > 3.5) {
      if (proj.itemId && !proj.caught) {
        const item = world.items.get(proj.itemId);
        if (item) {
          if (item.category === "service") {
            world.items.delete(item.id);
          } else {
            // Tools never permanently lost: if out of bounds or on roof, return to galley rack!
            const safeFloor = !outOfBounds && proj.zone === "cabin" && walkableCabin(proj.x, proj.z, layout);
            item.owner = null;
            item.x = safeFloor ? proj.x : item.homeX;
            item.y = safeFloor ? floorY : item.homeY;
            item.z = safeFloor ? proj.z : item.homeZ;
          }
        }
      }
      world.projectiles.splice(i, 1);
    }
  }
}
