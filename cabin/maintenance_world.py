"""Protocol 4: one fixed route, one authority-owned leak, one reusable wrench."""
import math
import time

from .engine import ITEMS, STEP, Player
from .flight import ACTIVE_PHASES
from .flight_layout import visible_station
from .flight_world import FlightWorld
from .maintenance_layout import MAINT_COLLIDERS, MAINT_SPAWNS, MAINT_STATIONS, moved, walkable
from .maintenance_protocol import ACTION_FIELDS, capabilities

LEAK = {"id": "leak_1", "kind": "cabin_leak", "label": "客舱管路漏水", "tool": "wrench",
        "toolLabel": "扳手", "x": .55, "y": .6, "z": 2.75, "reach": 2., "hullDps": .2}
TRIGGER_SEC = 10.


class MaintenanceWorld(FlightWorld):
    action_fields = ACTION_FIELDS

    def __init__(self, host_id):
        super().__init__(host_id)
        self.colliders = MAINT_COLLIDERS
        self._reset_maintenance()

    def _reset_maintenance(self):
        self.items = {}
        for base in ITEMS:
            if base["id"] == "cup":
                item = {"id": "wrench", "kind": "wrench", "name": "维修扳手", "x": 1.82,
                        "y": 1.02, "z": 3.92, "category": "tool", "color": "#94a3b8"}
            else:
                item = dict(base, x=1.78 if base["x"] > 0 else -1.78)
            self.items[item["id"]] = dict(item, owner=None, location="world")
        self.cruise_sec = 0.
        self.spawned = self.repaired = 0

    def attach(self, user_id, name, now=None):
        if user_id in self.players:
            return super().attach(user_id, name, now)
        now = time.monotonic() if now is None else now
        if len(self.players) < 6:
            for x, z in MAINT_SPAWNS:
                if walkable(x, z, self.players.values(), colliders=self.colliders):
                    p = Player(user_id, name, x, z, input_at=now, colour=user_id % 6)
                    self.clear_axes(p)
                    self.players[user_id] = p
                    return p
        raise ValueError("机舱没有可用出生位置。")

    def _reset_flight(self):
        super()._reset_flight()
        for p, pos in zip(self.players.values(), MAINT_SPAWNS):
            p.x, p.z = pos
        self._reset_maintenance()

    def _station_error(self, player, name):
        target = MAINT_STATIONS[name]
        if not self.facing(player, target["x"], target["z"], target["reach"]):
            return "OUT_OF_REACH", "靠近并面向目标，再试一次。"
        if not visible_station(player, target, self.colliders):
            return "BLOCKED", "目标被遮挡，请从过道靠近。"

    def drop(self, player):
        if not player.held:
            return False
        item = self.items[player.held]
        x, z = player.x - math.sin(player.yaw) * .65, player.z - math.cos(player.yaw) * .65
        if not walkable(x, z, colliders=self.colliders):
            x, z = player.x, player.z
        item.update(owner=None, location="world", x=x, y=.08, z=z)
        player.held = None
        self.revision += 1
        return True

    def action(self, user_id, packet):
        finish = lambda ok, code="OK", message="操作完成。": self.result(packet, ok, code, message)
        kind = packet.get("type")
        if (not isinstance(kind, str) or kind not in ACTION_FIELDS
                or set(packet) != {"type", "runId", "actionId"} | ACTION_FIELDS[kind]
                or type(packet.get("actionId")) is not int or not 1 <= packet["actionId"] < 2**31):
            return finish(False, "BAD_PACKET", "动作格式或序号无效。")
        if packet.get("runId") != self.run_id:
            return finish(False, "STALE_RUN", "航班已更新，请等待同步。")
        p = self.players.get(user_id)
        if not p or not p.connected:
            return finish(False, "TARGET_UNAVAILABLE", "连接已结束。")
        if kind == "repair_hazard":
            if self.pilot_id == user_id or self.flight.phase == "debrief":
                return finish(False, "WRONG_PHASE", "驾驶或结算时无法维修。")
            if self.flight.phase not in {"cruise", "approach"}:
                return finish(False, "MAINTENANCE_NOT_OPEN", "巡航或进近阶段才可维修。")
            if self.flight.paused:
                return finish(False, "MAINTENANCE_PAUSED", "航班暂停，恢复后再维修。")
            if packet.get("hazardId") != LEAK["id"] or not self.spawned:
                return finish(False, "HAZARD_NOT_FOUND", "该故障尚未出现或不存在。")
            if self.repaired:
                return finish(False, "ALREADY_REPAIRED", "故障已修复，不会重复计数。")
            if not self.facing(p, LEAK["x"], LEAK["z"], LEAK["reach"]):
                return finish(False, "OUT_OF_REACH", "靠近并面向漏水点，再维修。")
            if not visible_station(p, LEAK, self.colliders):
                return finish(False, "BLOCKED", "故障点被遮挡，请从过道维修。")
            tool = self.items.get(p.held)
            if not tool or tool["id"] != "wrench" or tool["owner"] != user_id:
                return finish(False, "WRONG_TOOL", "先拿起维修扳手，或请队友按 G 递交。")
            self.repaired = 1
            self.revision += 1
            return finish(True, message="客舱漏水已修复，扳手仍在手中。")
        if kind in {"grab", "give"} and self.flight.phase != "debrief":
            if kind == "grab":
                it = self.items.get(packet.get("item")) if isinstance(packet.get("item"), str) else None
                target = dict(it, y=it["y"] + .08) if it else None
            else:
                peer = self.players.get(packet.get("target")) if type(packet.get("target")) is int else None
                target = {"x": peer.x, "y": 1.3, "z": peer.z} if peer else None
            if target and not visible_station(p, target, self.colliders):
                return finish(False, "BLOCKED", "目标被遮挡，请从过道操作。")
        result = super().action(user_id, packet)
        if result["ok"] and kind in {"grab", "give"}:
            for it in self.items.values():
                if it["owner"] is not None:
                    it["location"] = "held"
        return result

    def step(self, now=None):
        # Same fixed-step flight and pause rules as FlightWorld; independent wider walking bounds.
        now = time.monotonic() if now is None else now
        self.tick += 1
        for p in list(self.players.values()):
            if not p.connected:
                if now - p.disconnected_at >= 10:
                    self.remove(p.id)
                continue
            if now - p.input_at > .25:
                p.forward = p.strafe = 0
                self.clear_axes(p)
            if p.id != self.pilot_id:
                p.x, p.z = moved(p.x, p.z, p.yaw, p.forward, p.strafe, STEP,
                                  self.players.values(), p.id, self.colliders)
            p.ack = p.seq
        f = self.flight
        pilot = self.players.get(self.pilot_id)
        reason = None
        if not any(p.connected for p in self.players.values()):
            reason = "empty_cabin"
        elif pilot and not pilot.connected:
            reason = "pilot_disconnected"
        elif f.phase in ACTIVE_PHASES:
            if pilot is None and not (f.phase == "cruise" and f.autopilot):
                reason = "awaiting_pilot"
            elif pilot and now - pilot.input_at > 1:
                reason = "pilot_unresponsive"
        f.paused = bool(reason) and f.phase != "debrief"
        f.pause_reason = reason if f.paused else None
        if f.paused:
            f.braking = False
        axes = (pilot.pilot_throttle, pilot.pilot_pitch, pilot.pilot_roll, pilot.pilot_brake) if pilot and pilot.connected else (0, 0, 0, False)
        previous = f.phase
        f.step(STEP, axes, bool(pilot and pilot.connected))
        if f.phase == "cruise" and not f.paused and not self.spawned:
            self.cruise_sec = min(TRIGGER_SEC, self.cruise_sec + STEP)
            if self.cruise_sec >= TRIGGER_SEC - 1e-8:
                self.cruise_sec = TRIGGER_SEC
                self.spawned = 1
        if self.spawned and not self.repaired and not f.paused and f.phase != "debrief":
            f.hull = max(0., f.hull - LEAK["hullDps"] * STEP)
            if f.hull <= 0:
                f.finish("crash")
        if f.phase in ACTIVE_PHASES:
            self.revision += 1
        if f.phase == "debrief" and previous != "debrief":
            self.pilot_id = None
            for p in self.players.values():
                p.forward = p.strafe = 0
                self.clear_axes(p)
            self.revision += 1

    def snapshot(self):
        s = super().snapshot()
        state = "repaired" if self.repaired else "ended" if self.flight.phase == "debrief" else "active" if self.spawned else "waiting"
        s.update(protocol=4, capabilities=capabilities(), hazards=[dict(LEAK)] if self.spawned and not self.repaired else [],
                 maintenance={"state": state, "planned": 1, "spawned": self.spawned, "repaired": self.repaired,
                              "cruiseSec": round(self.cruise_sec, 4), "triggerSec": TRIGGER_SEC})
        counters = {"maintenanceEnabled": True, "hazardsFixed": self.repaired,
                    "hazardsTotal": self.spawned, "plannedHazards": 1}
        s["flight"].update(counters)
        if s["flight"]["report"]:
            s["flight"]["report"].update(counters)
        return s
