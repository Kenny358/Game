"""V2 room authority: seat ownership, fixed-step flight, bounded original inventory."""
import time
import uuid

from .engine import World, STEP, ITEMS, SPAWNS, number, walkable
from .flight import Flight, ROUTE, ACTIVE_PHASES
from .flight_layout import STATIONS, FLIGHT_COLLIDERS, visible_station
from .protocol import ACTION_FIELDS, capabilities

INPUT_FIELDS = {"type", "runId", "seq", "yaw", "pitch", "forward", "strafe",
                "pilotThrottle", "pilotPitch", "pilotRoll", "pilotBrake"}
AXIS_FIELDS = ("pilot_throttle", "pilot_pitch", "pilot_roll")


class FlightWorld(World):
    def __init__(self, host_id):
        super().__init__()
        self.colliders = FLIGHT_COLLIDERS
        self.host_id, self.pilot_id = host_id, None
        self.run_id, self.flight = uuid.uuid4().hex, Flight()

    def clear_axes(self, player):
        for name in AXIS_FIELDS:
            setattr(player, name, 0.0)
        player.pilot_brake = False

    def attach(self, user_id, name, now=None):
        player = super().attach(user_id, name, now)
        self.clear_axes(player)
        return player

    def detach(self, user_id, now=None, immediate=False):
        if user_id in self.players:
            self.clear_axes(self.players[user_id])
        super().detach(user_id, now, immediate)

    def remove(self, user_id):
        if self.pilot_id == user_id:
            self.pilot_id = None
        super().remove(user_id)

    def input(self, user_id, packet, now=None):
        if set(packet) != INPUT_FIELDS or packet["runId"] != self.run_id:
            return False
        axes = [packet[k] for k in ("pilotThrottle", "pilotPitch", "pilotRoll")]
        if not all(number(value, -1, 1) for value in axes) or type(packet["pilotBrake"]) is not bool:
            return False
        piloting = self.pilot_id == user_id
        if (not piloting and (any(axes) or packet["pilotBrake"])) or (piloting and (packet["forward"] or packet["strafe"])):
            return False
        if self.flight.phase == "debrief" and (any(axes) or packet["pilotBrake"] or packet["forward"] or packet["strafe"]):
            return False
        base = {key: packet[key] for key in ("type", "seq", "yaw", "pitch", "forward", "strafe")}
        if not super().input(user_id, base, now):
            return False
        player = self.players[user_id]
        for key, value in zip(AXIS_FIELDS, axes):
            setattr(player, key, value)
        player.pilot_brake = packet["pilotBrake"]
        return True

    def _station_error(self, player, name):
        target = STATIONS[name]
        if not self.facing(player, target["x"], target["z"], target["reach"]):
            return "OUT_OF_REACH", "靠近并面向目标，再试一次。"
        if not visible_station(player, target, self.colliders):
            return "BLOCKED", "目标被遮挡，请换个位置。"
        return None

    def _reset_flight(self):
        self.run_id, self.flight, self.pilot_id = uuid.uuid4().hex, Flight(), None
        self.items = {item["id"]: dict(item, owner=None) for item in ITEMS}
        self.transfers = 0
        for index, player in enumerate(self.players.values()):
            player.x, player.z = SPAWNS[index]
            player.yaw = player.pitch = player.forward = player.strafe = 0.0
            player.held = None
            self.clear_axes(player)
        self.revision += 1

    def result(self, packet, ok, code="OK", message="操作完成。"):
        action_id = packet.get("actionId")
        return {"type": "result", "actionId": action_id if type(action_id) is int else None,
                "actionType": packet.get("type") if isinstance(packet.get("type"), str) and len(packet["type"]) <= 32 else None,
                "runId": packet.get("runId") if isinstance(packet.get("runId"), str) and len(packet["runId"]) == 32 else None,
                "currentRunId": self.run_id, "ok": ok, "code": code,
                "message": message, "revision": self.revision}

    def action(self, user_id, packet):
        finish = lambda ok, code="OK", message="操作完成。": self.result(packet, ok, code, message)
        kind = packet.get("type")
        if not isinstance(kind, str) or kind not in ACTION_FIELDS or set(packet) != {"type", "runId", "actionId"} | ACTION_FIELDS[kind]:
            return finish(False, "BAD_PACKET", "动作格式不兼容。")
        if packet.get("runId") != self.run_id:
            return finish(False, "STALE_RUN", "航班已更新，请等待同步。")
        if type(packet.get("actionId")) is not int or not 1 <= packet["actionId"] < 2**31:
            return finish(False, "BAD_PACKET", "动作序号无效。")
        if user_id not in self.players or not self.players[user_id].connected:
            return finish(False, "TARGET_UNAVAILABLE", "连接已结束。")
        if kind in {"microwave", "serve_passenger"}:
            return finish(False, "NOT_AVAILABLE", "本轮先验证驾驶，热餐任务尚未开放。")
        f, player = self.flight, self.players[user_id]
        if kind == "restart_flight":
            if user_id != self.host_id:
                return finish(False, "NOT_HOST", "等待房主再开一趟。")
            if f.phase != "debrief":
                return finish(False, "WRONG_PHASE", "航班尚未结算。")
            self._reset_flight()
            return finish(True, message="新航班已准备，返回登机阶段。")
        if f.phase == "debrief":
            return finish(False, "WRONG_PHASE", "本趟已结算，等待房主重开。")
        if kind == "enter_cockpit":
            if self.pilot_id is not None:
                return finish(False, "SEAT_OCCUPIED", "驾驶席已有人或正在等待重连。")
            if player.held:
                return finish(False, "HANDS_FULL", "先放下手里的物品。")
            error = self._station_error(player, "pilotSeat")
            if error:
                return finish(False, *error)
            self.pilot_id = user_id
            seat = STATIONS["pilotSeat"]
            player.x, player.z, player.yaw, player.pitch = seat["x"], seat["z"], 0.0, -0.04
            player.forward = player.strafe = 0.0
            self.clear_axes(player)
            if f.phase == "approach":
                f.autopilot = False
        elif kind == "leave_cockpit":
            if self.pilot_id != user_id:
                return finish(False, "NOT_PILOT", "你不在驾驶席。")
            if not ((f.phase == "boarding" and f.speed < 1) or (f.phase == "cruise" and f.autopilot)):
                return finish(False, "AUTOPILOT_REQUIRED", "巡航开启自动驾驶后才能离座。")
            candidates = [(x, z) for z in (-5.65, -5.1, -4.6) for x in (0, -0.5, 0.5)]
            exit_point = next((p for p in candidates if walkable(*p, self.players.values(), user_id, self.colliders)), None)
            if exit_point is None:
                return finish(False, "NO_SAFE_EXIT", "驾驶舱出口被占用，请队友让一让。")
            player.x, player.z = exit_point
            self.pilot_id = None
            self.clear_axes(player)
        elif kind == "toggle_door":
            if f.phase != "boarding":
                return finish(False, "WRONG_PHASE", "滑跑开始后舱门保持锁闭。")
            error = self._station_error(player, "cabinDoor")
            if error:
                return finish(False, *error)
            f.door_open = not f.door_open
        elif kind in {"toggle_gear", "toggle_autopilot"}:
            if self.pilot_id != user_id:
                return finish(False, "NOT_PILOT", "请先入座驾驶席。")
            if kind == "toggle_gear":
                if f.phase not in {"takeoff", "cruise", "approach"}:
                    return finish(False, "WRONG_PHASE", "地面阶段不能收放起落架。")
                f.gear_down = not f.gear_down
            else:
                if f.phase != "cruise" or f.altitude < 180 or f.threshold <= 4000:
                    return finish(False, "WRONG_PHASE", "巡航到 180m 以上且距跑道超过 4km 才可操作 AP。")
                f.autopilot = not f.autopilot
                self.clear_axes(player)
        else:
            if self.pilot_id == user_id or (kind == "give" and packet.get("target") == self.pilot_id):
                return finish(False, "WRONG_PHASE", "驾驶时请先专心操作飞机。")
            base = {key: value for key, value in packet.items() if key not in {"runId", "actionId"}}
            ok, message = super().action(user_id, base)
            return finish(ok, "OK" if ok else "ITEM_UNAVAILABLE", message)
        self.revision += 1
        return finish(True)

    def step(self, now=None):
        now = time.monotonic() if now is None else now
        super().step(now)
        f = self.flight
        pilot = self.players.get(self.pilot_id)
        for player in self.players.values():
            if now - player.input_at > 0.25:
                self.clear_axes(player)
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
        if f.phase in ACTIVE_PHASES:
            self.revision += 1
        if f.phase == "debrief" and previous != "debrief":
            self.pilot_id = None
            for player in self.players.values():
                player.forward = player.strafe = 0.0
                self.clear_axes(player)
            self.revision += 1

    def snapshot(self):
        base = super().snapshot()
        players = [{**p, "y": 0, "zone": "cabin", "piloting": p["id"] == self.pilot_id} for p in base["players"]]
        return {**base, "protocol": 2, "runId": self.run_id, "phase": self.flight.phase,
                "hostId": self.host_id, "capabilities": capabilities(), "route": dict(ROUTE),
                "players": players, "flight": self.flight.snapshot(self.pilot_id),
                "microwave": {"state": "idle", "timer": 0}, "passengers": [], "events": []}
