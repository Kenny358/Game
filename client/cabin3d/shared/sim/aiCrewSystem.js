/**
 * Helpful solo-mode AI crewmate ("AI副乘 · 小航") who walks the aisle,
 * buckles passengers during turbulence, flips tripped breakers, and serves drinks.
 */

export function stepAiCrew(world, bot, dt) {
  if (!bot.connected || bot.zone !== "cabin" || bot.overboard) return;
  if (bot.slapStunTimer > 0) {
    bot.slapStunTimer = Math.max(0, bot.slapStunTimer - dt);
    bot.forward = 0;
    return;
  }
  if (bot.botCooldown > 0) {
    bot.botCooldown -= dt;
    bot.forward = 0;
    return;
  }

  let targetX = 0;
  let targetZ = 3.2;
  let onArrive = null;

  // Priority 1: Flip power breaker if cabin lost power
  const powerHaz = world.hazards.find((h) => h.kind === "power_out");
  if (powerHaz) {
    targetX = -0.6;
    targetZ = 6.2;
    onArrive = () => world.performAction(bot.id, { type: "fix_hazard", targetId: powerHaz.id });
  }

  // Priority 2: Unbuckled passenger during turbulence or wandering Truth Seeker
  if (!onArrive) {
    const urgentPax = world.passengers.find(
      (p) => !p.lost && (p.wandering || (!p.buckled && world.flight.turbulence > 0.25))
    );
    if (urgentPax) {
      targetX = urgentPax.aisleX;
      targetZ = urgentPax.z;
      onArrive = () => world.performAction(bot.id, { type: "buckle_passenger", targetId: urgentPax.id });
    }
  }

  // Priority 3: Serve cold drinks or pillows (leave hot meals/exterior repairs for player fun!)
  if (!onArrive) {
    const needy = world.passengers.find(
      (p) => !p.lost && p.need && ["coffee", "soda", "pillow"].includes(p.need.kind)
    );
    if (needy) {
      const heldItem = bot.held ? world.items.get(bot.held) : null;
      if (!heldItem || heldItem.kind !== needy.need.kind) {
        if (heldItem) world.performAction(bot.id, { type: "drop" });
        const src = world.config.items.items.find((it) => it.kind === needy.need.kind);
        if (src) {
          targetX = src.x > 0 ? 0.45 : -0.45;
          targetZ = src.z;
          onArrive = () => world.performAction(bot.id, { type: "grab", item: src.id });
        }
      } else {
        targetX = needy.aisleX;
        targetZ = needy.z;
        onArrive = () => world.performAction(bot.id, { type: "serve_passenger", targetId: needy.id });
      }
    }
  }

  const dx = targetX - bot.x;
  const dz = targetZ - bot.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 0.42) {
    bot.yaw = Math.atan2(-dx, -dz);
    bot.forward = 0.78;
    bot.strafe = 0;
  } else {
    bot.forward = 0;
    bot.strafe = 0;
    if (onArrive) {
      onArrive();
      bot.botCooldown = 1.45;
    }
  }
}
