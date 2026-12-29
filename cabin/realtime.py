"""One ASGI worker owns all rooms. State is intentionally ephemeral in this phase."""
import asyncio
import contextlib
import json
import logging
import time
from collections import deque

from channels.generic.websocket import AsyncWebsocketConsumer
from django.conf import settings
from django.db import DatabaseError

from .auth import consume_ticket, heartbeat, validate_access
from .engine import STEP, World
from .layout import public_layout

PROTOCOL = 1
logger = logging.getLogger(__name__)


class RoomRuntime:
    def __init__(self, room_id):
        self.room_id, self.world, self.peers = room_id, World(), {}
        self.last_used = time.monotonic()
        self.task = asyncio.create_task(self.run())

    async def run(self):
        try:
            while True:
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
        self.last_message = time.monotonic()
        if settings.PRODUCTION and self.scope.get("scheme") != "wss":
            await self.close(code=4403)
            return
        if not self.user.is_authenticated or not self.session_key or not await validate_access(self.session_key, self.room_id, self.user.pk):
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
                    or type(packet["protocol"]) is not int or packet["protocol"] != PROTOCOL
                    or not await consume_ticket(packet["ticket"], self.session_key, self.room_id, self.user.pk)
                    or not await validate_access(self.session_key, self.room_id, self.user.pk)):
                await self.end_session("access_denied", 4403)
                return
            if self.room_id not in runtimes:
                if len(runtimes) >= 32:
                    await self.close(code=4429)
                    return
                runtimes[self.room_id] = RoomRuntime(self.room_id)
            runtime = runtimes[self.room_id]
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
            self.queue_event({"type": "welcome", "protocol": PROTOCOL, "self": self.user.pk,
                              "layout": public_layout(), "state": runtime.world.snapshot()})
            self.monitor = asyncio.create_task(self.access_monitor())
            return
        if self.runtime.peers.get(self.user.pk) is not self:
            await self.end_session("replaced", 4409)
            return
        if self.user.pk not in self.runtime.world.players:
            await self.end_session("access_denied", 4403)
            return
        if packet.get("type") == "input":
            if not self.runtime.world.input(self.user.pk, packet, now):
                self.queue_event({"type": "result", "ok": False, "message": "输入无效，请重新连接。"})
            return
        if packet.get("type") == "ping" and set(packet) == {"type", "time"}:
            timestamp = packet["time"]
            if type(timestamp) in (int, float) and 0 <= timestamp < 10**16:
                self.queue_event({"type": "pong", "time": timestamp})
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
