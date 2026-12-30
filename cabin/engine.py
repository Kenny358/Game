"""Authoritative, deterministic fixed-step simulation; no networking or database I/O."""
import math
import time
import uuid
from dataclasses import dataclass, field

from .layout import COLLIDERS, ITEMS, LENGTH, RADIUS, SPAWNS, SPEED, WIDTH

STEP = 0.05
GRACE = 10.0
REACH = 1.85
GIVE_REACH = 1.7


def number(value, lower, upper):
    return type(value) in (int, float) and math.isfinite(value) and lower <= value <= upper


def walkable(x, z, players=(), ignore=None, colliders=COLLIDERS):
    if abs(x) > WIDTH / 2 - RADIUS - 0.06 or abs(z) > LENGTH / 2 - RADIUS - 0.16:
        return False
    for box in colliders:
        near_x = max(box["x"] - box["width"] / 2, min(x, box["x"] + box["width"] / 2))
        near_z = max(box["z"] - box["depth"] / 2, min(z, box["z"] + box["depth"] / 2))
        if (x - near_x) ** 2 + (z - near_z) ** 2 < RADIUS ** 2:
            return False
    for player in players:
        if player.id != ignore and (x - player.x) ** 2 + (z - player.z) ** 2 < (RADIUS * 2) ** 2:
            return False
    return True


def moved(x, z, yaw, forward, strafe, dt, players=(), ignore=None, colliders=COLLIDERS):
    scale = max(1.0, math.hypot(forward, strafe))
    dx = (-math.sin(yaw) * forward + math.cos(yaw) * strafe) * SPEED * dt / scale
    dz = (-math.cos(yaw) * forward - math.sin(yaw) * strafe) * SPEED * dt / scale
    if walkable(x + dx, z, players, ignore, colliders):
        x += dx
    if walkable(x, z + dz, players, ignore, colliders):
        z += dz
    return x, z


@dataclass
class Player:
    id: int
    name: str
    x: float
    z: float
    yaw: float = 0.0
    pitch: float = 0.0
    forward: float = 0.0
    strafe: float = 0.0
    seq: int = 0
    ack: int = 0
    input_at: float = 0.0
    connected: bool = True
    disconnected_at: float = 0.0
    held: str | None = None
    colour: int = 0


@dataclass
class World:
    colliders = COLLIDERS
    epoch: str = field(default_factory=lambda: uuid.uuid4().hex)
    players: dict = field(default_factory=dict)
    items: dict = field(default_factory=lambda: {item["id"]: dict(item, owner=None) for item in ITEMS})
    tick: int = 0
    transfers: int = 0
    revision: int = 0

    def attach(self, user_id, name, now=None):
        now = time.monotonic() if now is None else now
        if user_id in self.players:
            player = self.players[user_id]
            player.connected, player.seq, player.ack = True, 0, 0
            player.forward = player.strafe = 0
            player.input_at = now
            return player
        if len(self.players) >= 6:
            raise ValueError("机舱已满，请稍后再试。")
        for x, z in SPAWNS:
            if walkable(x, z, self.players.values(), colliders=self.colliders):
                player = Player(user_id, name, x, z, input_at=now, colour=user_id % 6)
                self.players[user_id] = player
                return player
        raise ValueError("暂时没有安全的出生位置。")

    def detach(self, user_id, now=None, immediate=False):
        player = self.players.get(user_id)
        if player:
            player.connected = False
            player.forward = player.strafe = 0
            player.disconnected_at = time.monotonic() if now is None else now
            if immediate:
                self.remove(user_id)

    def remove(self, user_id):
        player = self.players.get(user_id)
        if player:
            self.drop(player)
            del self.players[user_id]

    def input(self, user_id, packet, now=None):
        player = self.players[user_id]
        if set(packet) != {"type", "seq", "forward", "strafe", "yaw", "pitch"}:
            return False
        seq = packet.get("seq")
        if type(seq) is not int or not player.seq < seq <= min(player.seq + 200, 2**31 - 1):
            return False
        if not (number(packet.get("forward"), -1, 1) and number(packet.get("strafe"), -1, 1)
                and number(packet.get("yaw"), -100000, 100000) and number(packet.get("pitch"), -1.3, 1.3)):
            return False
        player.seq, player.yaw, player.pitch = seq, packet["yaw"] % math.tau, packet["pitch"]
        player.forward, player.strafe = packet["forward"], packet["strafe"]
        player.input_at = time.monotonic() if now is None else now
        return True

    def step(self, now=None):
        now = time.monotonic() if now is None else now
        self.tick += 1
        for player in list(self.players.values()):
            if not player.connected:
                if now - player.disconnected_at >= GRACE:
                    self.remove(player.id)
                continue
            if now - player.input_at > 0.25:
                player.forward = player.strafe = 0
            player.x, player.z = moved(player.x, player.z, player.yaw, player.forward, player.strafe,
                                       STEP, self.players.values(), player.id, self.colliders)
            player.ack = player.seq

    def facing(self, player, x, z, reach):
        dx, dz = x - player.x, z - player.z
        distance = math.hypot(dx, dz)
        return distance <= reach and (distance < 0.2 or (-math.sin(player.yaw) * dx - math.cos(player.yaw) * dz) / distance >= 0.25)

    def drop(self, player):
        if not player.held:
            return False
        item = self.items[player.held]
        x = player.x - math.sin(player.yaw) * 0.65
        z = player.z - math.cos(player.yaw) * 0.65
        if not walkable(x, z, colliders=self.colliders):
            x, z = player.x, player.z
        item.update(owner=None, x=x, y=0.08, z=z)
        player.held = None
        self.revision += 1
        return True

    def action(self, user_id, packet):
        player = self.players[user_id]
        action = packet.get("type")
        if action == "grab" and set(packet) == {"type", "item"}:
            key = packet.get("item")
            item = self.items.get(key) if isinstance(key, str) else None
            if player.held:
                return False, "双手已经拿着东西了。"
            if not item or item["owner"] is not None:
                return False, "这件物品已经被其他人拿走了。"
            if not self.facing(player, item["x"], item["z"], REACH):
                return False, "靠近物品并面向它，再试一次。"
            item["owner"], player.held = user_id, item["id"]
            self.revision += 1
            return True, f"拿起了{item['name']}"
        if action == "drop" and set(packet) == {"type"}:
            return (True, "物品已放下") if self.drop(player) else (False, "手里没有物品。")
        if action == "give" and set(packet) == {"type", "target"}:
            target_id = packet.get("target")
            target = self.players.get(target_id) if type(target_id) is int else None
            if not player.held:
                return False, "先拿起一件物品。"
            if not target or target.id == user_id or not target.connected:
                return False, "队友暂时无法接收物品。"
            if target.held:
                return False, "队友的手里已经有东西了。"
            if not self.facing(player, target.x, target.z, GIVE_REACH):
                return False, "靠近并面向队友，再递交。"
            item = self.items[player.held]
            target.held, player.held, item["owner"] = player.held, None, target.id
            self.transfers += 1
            self.revision += 1
            return True, f"已递给 {target.name}"
        return False, "未知操作。"

    def snapshot(self):
        players = [{"id": p.id, "name": p.name, "x": round(p.x, 4), "z": round(p.z, 4),
                    "yaw": round(p.yaw, 4), "pitch": round(p.pitch, 4), "ack": p.ack,
                    "connected": p.connected, "held": p.held, "colour": p.colour,
                    "moving": bool(p.forward or p.strafe)} for p in self.players.values()]
        return {"type": "state", "epoch": self.epoch, "tick": self.tick, "players": players,
                "items": [dict(item) for item in self.items.values()], "transfers": self.transfers, "revision": self.revision}
