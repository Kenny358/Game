"""One ASGI worker owns all rooms. State is intentionally ephemeral in this phase."""
import asyncio
import contextlib
import json
import logging
import time
from collections import deque, OrderedDict

from channels.generic.websocket import AsyncWebsocketConsumer
from django.conf import settings
from django.db import DatabaseError

from .auth import consume_ticket, heartbeat, validate_access, room_context
from .engine import STEP, World
from .layout import public_layout
from .flight_layout import public_flight_layout
from .flight_world import FlightWorld
from .coop_world import CoopWorld
from .maintenance_world import MaintenanceWorld
from .shift_world import ShiftWorld, public_shift_layout
from .maintenance_layout import public_maintenance_layout
from .protocol import game_spec, ACTION_FIELDS

PROTOCOL = 1
logger = logging.getLogger(__name__)


class RoomRuntime:
    def __init__(self, room_id, game="flight", host_id=None):
        self.room_id, self.game, self.peers = room_id, game, {}
        self.protocol = game_spec(game)["protocol"]
        self.world = ShiftWorld(host_id) if self.protocol == 5 else MaintenanceWorld(host_id) if self.protocol == 4 else CoopWorld(host_id) if self.protocol == 3 else FlightWorld(host_id) if self.protocol == 2 else World()
        self.layout = public_shift_layout() if self.protocol == 5 else public_maintenance_layout() if self.protocol == 4 else public_flight_layout() if self.protocol in {2, 3} else public_layout()
        self.loop = asyncio.get_running_loop()
        self.invalidated = False
        self.last_used = time.monotonic()
        self.task = asyncio.create_task(self.run())

    async def run(self):
        try:
            while True:
                if self.invalidated:
                    await asyncio.gather(*(p.end_session("access_denied", 4403) for p in list(self.peers.values())), return_exceptions=True)
                    if runtimes.get(self.room_id) is self:
                        runtimes.pop(self.room_id, None)
                    return
                started = time.monotonic()
                self.world.step(started)
                if self.world.tick % 2 == 0:
                    snapshot = self.world.snapshot()
                    for peer in list(self.peers.values()):
                        peer.queue_state(snapshot)
                if not self.peers and started - self.last_used > 300:
                    runtimes.pop(self.room_id, None)
                    return
                # No unbounded catch-up after a stalled event loop.
                await asyncio.sleep(max(0.001, STEP - (time.monotonic() - started)))
        except asyncio.CancelledError:
            pass

runtimes = {}


def invalidate_room(room_id):
    """Called after a committed lobby transition; mutation runs on the ASGI loop."""
    runtime = runtimes.get(str(room_id))
    if runtime and not runtime.loop.is_closed():
        runtime.loop.call_soon_threadsafe(setattr, runtime, "invalidated", True)


class CabinConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.runtime = None
        self.writer = self.monitor = self.deadline = None
        self.outbox, self.latest, self.wakeup = deque(), None, asyncio.Event()
        self.ending, self.terminal = False, None
        self.terminal_sent = asyncio.Event()
        self.room_id = str(self.scope["url_route"]["kwargs"]["room_id"])
        self.user = self.scope["user"]
        self.session_key = self.scope["session"].session_key
        self.messages = deque()
        self.actions = deque()
        self.action_results, self.last_action_id = OrderedDict(), 0
        self.last_message = time.monotonic()
        if settings.PRODUCTION and self.scope.get("scheme") != "wss":
            await self.close(code=4403)
            return
        if not self.user.is_authenticated or not self.session_key or not await validate_access(self.session_key, self.room_id, self.user.pk):
            await self.close(code=4403)
            return
        self.context = await room_context(self.room_id)
        if self.context is None:
            await self.close(code=4403)
            return
        await self.accept()
        self.writer = asyncio.create_task(self.write_loop())
        self.deadline = asyncio.create_task(self.hello_deadline())

    async def hello_deadline(self):
        await asyncio.sleep(5)
        if not self.runtime:
            await self.close(code=4408)

    def queue_state(self, snapshot):
        if self.ending:
            return
        self.latest = snapshot
        self.wakeup.set()

    def queue_event(self, message):
        if self.ending and message is not self.terminal:
            return
        if len(self.outbox) >= 8:
            asyncio.create_task(self.close(code=4429))
            return
        self.outbox.append(message)
        self.wakeup.set()

    async def end_session(self, reason, code):
        if getattr(self, "ending", False):
            return
        self.ending = True
        if getattr(self, "writer", None):
            self.latest = None
            self.outbox.clear()
            self.terminal = {"type": "session_end", "reason": reason}
            self.queue_event(self.terminal)
            with contextlib.suppress(asyncio.TimeoutError):
                await asyncio.wait_for(self.terminal_sent.wait(), timeout=2)
        with contextlib.suppress(RuntimeError):
            await self.close(code=code)

    async def write_loop(self):
        try:
            while True:
                await self.wakeup.wait()
                self.wakeup.clear()
                while self.outbox:
                    message = self.outbox.popleft()
                    await asyncio.wait_for(self.send(text_data=json.dumps(message, ensure_ascii=False, allow_nan=False)), timeout=2)
                    if message is self.terminal:
                        self.terminal_sent.set()
                        return
                if self.latest:
                    snapshot, self.latest = self.latest, None
                    await asyncio.wait_for(self.send(text_data=json.dumps(snapshot, ensure_ascii=False, allow_nan=False)), timeout=2)
        except (asyncio.TimeoutError, ConnectionError, RuntimeError):
            with contextlib.suppress(RuntimeError):
                await self.close(code=4408)
        except asyncio.CancelledError:
            pass

    async def receive(self, text_data=None, bytes_data=None):
        if self.ending:
            return
        if bytes_data is not None or text_data is None or len(text_data.encode()) > 2048:
            await self.close(code=4400)
            return
        now = time.monotonic()
        while self.messages and now - self.messages[0] > 1:
            self.messages.popleft()
        if len(self.messages) >= 60:
            await self.close(code=4429)
            return
        self.messages.append(now)
        self.last_message = now
        try:
            packet = json.loads(text_data, parse_constant=lambda _: None)
        except (ValueError, RecursionError):
            await self.close(code=4400)
            return
        if not isinstance(packet, dict):
            await self.close(code=4400)
            return
        if not self.runtime:
            if (set(packet) != {"type", "protocol", "ticket"} or packet["type"] != "hello"
                    or type(packet["protocol"]) is not int or packet["protocol"] != self.context["protocol"]
                    or not await consume_ticket(packet["ticket"], self.session_key, self.room_id, self.user.pk)
                    or not await validate_access(self.session_key, self.room_id, self.user.pk)
                    or await room_context(self.room_id) != self.context):
                await self.end_session("access_denied", 4403)
                return
            if self.room_id not in runtimes or runtimes[self.room_id].invalidated:
                if self.room_id not in runtimes and len(runtimes) >= 32:
                    await self.close(code=4429)
                    return
                runtimes[self.room_id] = RoomRuntime(self.room_id, self.context["game"], self.context["hostId"])
            runtime = runtimes[self.room_id]
            if runtime.game != self.context["game"]:
                await self.end_session("access_denied", 4403)
                return
            try:
                runtime.world.attach(self.user.pk, self.user.username)
            except ValueError:
                await self.close(code=4429)
                return
            old = runtime.peers.get(self.user.pk)
            runtime.peers[self.user.pk] = self
            self.runtime = runtime
            runtime.last_used = now
            if old and old is not self:
                await old.end_session("replaced", 4409)
            if self.deadline:
                self.deadline.cancel()
            self.queue_event({"type": "welcome", "protocol": runtime.protocol, "self": self.user.pk,
                              "layout": runtime.layout, "state": runtime.world.snapshot()})
            self.monitor = asyncio.create_task(self.access_monitor())
            return
        if self.runtime.invalidated:
            await self.end_session("access_denied", 4403)
            return
        if self.runtime.peers.get(self.user.pk) is not self:
            await self.end_session("replaced", 4409)
            return
        if self.user.pk not in self.runtime.world.players:
            await self.end_session("access_denied", 4403)
            return
        if packet.get("type") == "input":
            if not self.runtime.world.input(self.user.pk, packet, now):
                if self.runtime.protocol in {2, 3, 4, 5}:
                    code = "STALE_RUN" if packet.get("runId") != self.runtime.world.run_id else "INPUT_INVALID"
                    self.queue_event(self.runtime.world.result(packet, False, code, "输入无效，请等待同步或重新连接。"))
                else:
                    self.queue_event({"type": "result", "ok": False, "message": "输入无效，请重新连接。"})
            return
        if packet.get("type") == "ping" and set(packet) == {"type", "time"}:
            timestamp = packet["time"]
            if type(timestamp) in (int, float) and 0 <= timestamp < 10**16:
                self.queue_event({"type": "pong", "time": timestamp})
            return
        if self.runtime.protocol in {2, 3, 4, 5}:
            self.flight_action(packet, now)
            return
        while self.actions and now - self.actions[0] > 1:
            self.actions.popleft()
        if len(self.actions) >= 6:
            self.queue_event({"type": "result", "ok": False, "message": "操作太快，请稍等。"})
            return
        self.actions.append(now)
        ok, message = self.runtime.world.action(self.user.pk, packet)
        self.queue_event({"type": "result", "ok": ok, "message": message})
        snapshot = self.runtime.world.snapshot()
        for peer in list(self.runtime.peers.values()):
            peer.queue_state(snapshot)

    def flight_action(self, packet, now):
        world = self.runtime.world
        kind, action_id = packet.get("type"), packet.get("actionId")
        action_fields = getattr(world, "action_fields", ACTION_FIELDS)
        shape_ok = (isinstance(kind, str) and kind in action_fields
                    and set(packet) == {"type", "runId", "actionId"} | action_fields[kind]
                    and type(action_id) is int and 1 <= action_id < 2**31)
        if kind == "grab":
            shape_ok = shape_ok and isinstance(packet.get("item"), str) and 1 <= len(packet["item"]) <= 64
        if kind == "give":
            shape_ok = shape_ok and type(packet.get("target")) is int and packet["target"] > 0
        if kind == "serve_passenger":
            shape_ok = shape_ok and isinstance(packet.get("targetId"), str) and 1 <= len(packet["targetId"]) <= 64
        if kind == "repair_hazard":
            shape_ok = shape_ok and isinstance(packet.get("hazardId"), str) and 1 <= len(packet["hazardId"]) <= 64
        if not shape_ok:
            self.queue_event(world.result(packet, False, "BAD_PACKET", "动作格式或字段无效。"))
            return
        if packet.get("runId") != world.run_id:
            self.queue_event(world.result(packet, False, "STALE_RUN", "航班已更新，请等待同步。"))
            return
        canonical = json.dumps(packet, sort_keys=True, separators=(",", ":"), allow_nan=False)
        if action_id in self.action_results:
            original, result = self.action_results[action_id]
            self.queue_event(result if canonical == original else world.result(packet, False, "ACTION_ID_REUSED", "动作序号不可用于不同操作。"))
            return
        if action_id <= self.last_action_id:
            self.queue_event(world.result(packet, False, "ACTION_ID_OLD", "动作序号已过期。"))
            return
        while self.actions and now - self.actions[0] > 1:
            self.actions.popleft()
        if len(self.actions) >= 6:
            self.queue_event(world.result(packet, False, "RATE_LIMITED", "操作太快，请稍等。"))
            return
        self.actions.append(now)
        result = world.action(self.user.pk, packet)
        self.last_action_id = action_id
        self.action_results[action_id] = (canonical, result)
        if len(self.action_results) > 128:
            self.action_results.popitem(last=False)
        self.queue_event(result)
        snapshot = world.snapshot()
        for peer in list(self.runtime.peers.values()):
            peer.queue_state(snapshot)

    async def access_monitor(self):
        count = 0
        try:
            while True:
                await asyncio.sleep(1)
                if time.monotonic() - self.last_message > 15 or not await validate_access(self.session_key, self.room_id, self.user.pk):
                    if self.runtime and self.runtime.peers.get(self.user.pk) is self:
                        self.runtime.world.detach(self.user.pk, immediate=True)
                    await self.end_session("access_denied", 4403)
                    return
                count += 1
                if count % 10 == 0:
                    await heartbeat(self.user.pk, self.room_id)
        except asyncio.CancelledError:
            pass
        except DatabaseError:
            # Authorization refresh failures must not silently stop the monitor
            # while leaving a formerly authorized game connection running.
            logger.warning("Closing cabin connection: authorization storage unavailable")
            if self.runtime and self.runtime.peers.get(self.user.pk) is self:
                self.runtime.world.detach(self.user.pk, immediate=True)
            with contextlib.suppress(RuntimeError):
                await self.end_session("unavailable", 1011)

    async def disconnect(self, close_code):
        for task in (self.writer, self.monitor, self.deadline):
            if task and task is not asyncio.current_task():
                task.cancel()
                with contextlib.suppress(asyncio.CancelledError):
                    await task
        if self.runtime and self.runtime.peers.get(self.user.pk) is self:
            self.runtime.peers.pop(self.user.pk, None)
            self.runtime.world.detach(self.user.pk)
            self.runtime.last_used = time.monotonic()
