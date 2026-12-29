"""Real HTTP + six real WebSocket clients, isolated temporary database and loopback server.

Run: python tools/realtime_smoke.py
Never uses the user's accounts, room database, or public network.
"""
import asyncio
import contextlib
import http.cookiejar
import io
import json
import math
import os
from pathlib import Path
import secrets
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE))


class Browser:
    def __init__(self, base, username, password):
        self.base, self.jar = base, http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
        self.get("/login/")
        self.post("/login/", {"username": username, "password": password})

    def get(self, path):
        return self.opener.open(self.base + path, timeout=5)

    def post(self, path, data=None):
        csrf = next(c.value for c in self.jar if c.name == "csrftoken")
        request = urllib.request.Request(self.base + path, data=urllib.parse.urlencode(data or {}).encode(),
                    headers={"Origin": self.base, "X-CSRFToken": csrf})
        return self.opener.open(request, timeout=5)

    def cookie(self):
        return "; ".join(c.name + "=" + c.value for c in self.jar)

    def ticket(self, room):
        with self.post(f"/rooms/{room}/cabin/ticket/") as response:
            return json.load(response)["ticket"]


class Pilot:
    def __init__(self, browser, room, base):
        self.browser, self.room, self.base = browser, room, base
        self.state = None
        self.seq = 0
        self.results, self.pongs = asyncio.Queue(), []
        self.snapshots = 0

    async def connect(self):
        from websockets.asyncio.client import connect
        self.token = await asyncio.to_thread(self.browser.ticket, self.room)
        self.ws = await connect(self.base.replace("http", "ws", 1) + f"/ws/cabin/{self.room}/",
                    origin=self.base, additional_headers={"Cookie": self.browser.cookie()})
        await self.send({"type": "hello", "protocol": 1, "ticket": self.token})
        packet = json.loads(await asyncio.wait_for(self.ws.recv(), 4))
        assert packet["type"] == "welcome", packet
        self.id, self.state, self.seq = packet["self"], packet["state"], 0
        self.endings = asyncio.Queue()
        self.listener = asyncio.create_task(self.listen(self.ws, self.endings))

    async def listen(self, connection, endings):
        from websockets.exceptions import ConnectionClosed
        try:
            async for text in connection:
                packet = json.loads(text)
                if packet["type"] == "session_end":
                    endings.put_nowait(packet)
                    await connection.close()
                    return
                if connection is not self.ws:
                    continue
                if packet["type"] == "state":
                    self.state, self.snapshots = packet, self.snapshots + 1
                elif packet["type"] == "result":
                    self.results.put_nowait(packet)
                elif packet["type"] == "pong":
                    self.pongs.append(time.time() * 1000 - packet["time"])
        except ConnectionClosed:
            pass

    async def send(self, packet):
        await self.ws.send(json.dumps(packet))

    def player(self, who=None):
        return next(p for p in self.state["players"] if p["id"] == (who or self.id))

    async def input(self, yaw=0, forward=0, strafe=0):
        self.seq += 1
        await self.send({"type": "input", "seq": self.seq, "forward": forward,
                         "strafe": strafe, "yaw": yaw, "pitch": 0})

    async def look(self, x, z):
        player = self.player()
        await self.input(yaw=math.atan2(-(x - player["x"]), -(z - player["z"])))

    async def action(self, packet):
        await self.send(packet)
        return await asyncio.wait_for(self.results.get(), 3)

    async def close(self):
        await self.ws.close()
        await self.listener


async def wait_until(condition, timeout=4):
    limit = time.monotonic() + timeout
    while not condition():
        if time.monotonic() >= limit:
            raise AssertionError("Condition timed out")
        await asyncio.sleep(0.02)


async def exercise(browsers, room, base):
    from websockets.asyncio.client import connect
    from websockets.exceptions import ConnectionClosed, InvalidStatus
    pilots = [Pilot(browser, room, base) for browser in browsers]
    checks = []
    try:
        await asyncio.gather(*(p.connect() for p in pilots))
        await wait_until(lambda: all(len(p.state["players"]) == 6 for p in pilots))
        checks.append("six authenticated clients share the same cabin")
        item = next(i for i in pilots[0].state["items"] if i["id"] == "meal")
        contenders = sorted(pilots, key=lambda p: math.hypot(p.player()["x"] - item["x"], p.player()["z"] - item["z"]))[:2]
        await asyncio.gather(*(p.look(item["x"], item["z"]) for p in contenders))
        outcomes = await asyncio.gather(*(p.action({"type": "grab", "item": "meal"}) for p in contenders))
        assert sum(outcome["ok"] for outcome in outcomes) == 1, outcomes
        winner = contenders[next(i for i, result in enumerate(outcomes) if result["ok"])]
        recipient = next(p for p in contenders if p is not winner)
        await wait_until(lambda: winner.player()["held"] == "meal")
        checks.append("simultaneous grab has exactly one winner")
        target = winner.player(recipient.id)
        await winner.look(target["x"], target["z"])
        result = await winner.action({"type": "give", "target": recipient.id})
        assert result["ok"], result
        await wait_until(lambda: all(next(i for i in p.state["items"] if i["id"] == "meal")["owner"] == recipient.id for p in pilots))
        checks.append("handoff ownership is consistent on all six clients")

        start = {p.id: dict(p.player()) for p in pilots}
        for _ in range(36):
            await asyncio.gather(*(p.input(forward=1) for p in pilots))
            await asyncio.sleep(0.05)
        await asyncio.gather(*(p.input() for p in pilots))
        await wait_until(lambda: all(p.player()["ack"] >= p.seq and not p.player()["moving"] for p in pilots))
        for p in pilots:
            distance = math.hypot(p.player()["x"] - start[p.id]["x"], p.player()["z"] - start[p.id]["z"])
            assert 2.5 <= distance <= 4.8, (p.id, distance)
        checks.append("six clients move concurrently with server speed limits")

        old_position = dict(recipient.player())
        await recipient.close()
        await asyncio.sleep(0.35)
        await recipient.connect()
        assert recipient.player()["held"] == "meal"
        assert math.hypot(recipient.player()["x"] - old_position["x"], recipient.player()["z"] - old_position["z"]) < 0.15
        assert sum(p["id"] == recipient.id for p in recipient.state["players"]) == 1
        checks.append("reconnection restores the same position and held item")

        before_replacement = recipient.ws
        before_listener = recipient.listener
        before_endings = recipient.endings
        await recipient.connect()
        assert (await asyncio.wait_for(before_endings.get(), 3))["reason"] == "replaced"
        await asyncio.wait_for(before_replacement.wait_closed(), 3)
        await before_listener
        assert recipient.player()["held"] == "meal"
        assert sum(p["id"] == recipient.id for p in recipient.state["players"]) == 1
        checks.append("a second tab replaces the old socket without duplicating the player")

        dropped = await recipient.action({"type": "drop"})
        assert dropped["ok"], dropped
        await wait_until(lambda: all(next(i for i in p.state["items"] if i["id"] == "meal")["owner"] is None for p in pilots))
        floor_item = next(i for i in recipient.state["items"] if i["id"] == "meal")
        await recipient.look(floor_item["x"], floor_item["z"])
        picked = await recipient.action({"type": "grab", "item": "meal"})
        assert picked["ok"], picked
        await wait_until(lambda: all(next(i for i in p.state["items"] if i["id"] == "meal")["owner"] == recipient.id for p in pilots))
        checks.append("drop and re-pick preserve a single consistent owner on all clients")

        url = base.replace("http", "ws", 1) + f"/ws/cabin/{room}/"
        replay = await connect(url, origin=base, additional_headers={"Cookie": recipient.browser.cookie()})
        await replay.send(json.dumps({"type": "hello", "protocol": 1, "ticket": recipient.token}))
        denied = json.loads(await asyncio.wait_for(replay.recv(), 3))
        assert denied == {"type": "session_end", "reason": "access_denied"}, denied
        await replay.close()
        checks.append("single-use admission ticket cannot be replayed")
        for origin, cookie in [("http://evil.invalid", recipient.browser.cookie()), (base, "")]:
            try:
                connection = await connect(url, origin=origin, additional_headers={"Cookie": cookie})
                await connection.close()
                raise AssertionError("Unauthorized handshake accepted")
            except InvalidStatus as error:
                assert error.response.status_code == 403
        checks.append("foreign origin and anonymous WebSocket handshakes rejected")

        for _ in range(50):
            await asyncio.gather(*(p.send({"type": "ping", "time": time.time() * 1000}) for p in pilots))
            await asyncio.sleep(0.2)
        assert all(p.snapshots > 50 for p in pilots), [p.snapshots for p in pilots]
        rtts = sorted(value for p in pilots for value in p.pongs)
        checks.append("six-client idle sync stays live without state divergence")

        revoked = pilots[5]
        await asyncio.to_thread(revoked.browser.post, "/logout/")
        assert (await asyncio.wait_for(revoked.endings.get(), 3))["reason"] == "access_denied"
        await asyncio.wait_for(revoked.ws.wait_closed(), 3)
        checks.append("logout revokes authorized play and notifies the live socket")
        return {"checks": checks, "clients": 6, "snapshots_received": sum(p.snapshots for p in pilots),
                "local_rtt_p50_ms": round(rtts[len(rtts)//2], 2),
                "local_rtt_p95_ms": round(rtts[int(len(rtts)*.95)], 2)}
    finally:
        await asyncio.gather(*(p.close() for p in pilots if hasattr(p, "ws")), return_exceptions=True)


def main():
    with tempfile.TemporaryDirectory(prefix="cabin-smoke-") as data:
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        base = f"http://127.0.0.1:{port}"
        os.environ.update(DJANGO_SETTINGS_MODULE="hub.settings", HUB_DATA_DIR=data,
                          HUB_PORT=str(port), HUB_WS_ORIGINS=base)
        import django
        django.setup()
        from django.core.management import call_command
        from lobby.models import Pilot as PilotModel
        call_command("migrate", verbosity=0, stdout=io.StringIO())
        password = secrets.token_urlsafe(24)
        for i in range(6):
            PilotModel.objects.create_user(username=f"smoke{i}", password=password, must_change_password=False)
        log = tempfile.TemporaryFile(mode="w+")
        process = subprocess.Popen([sys.executable, "run_cabin.py"], cwd=BASE, env=dict(os.environ), stdout=log, stderr=log)
        try:
            for _ in range(80):
                try:
                    urllib.request.urlopen(base + "/login/", timeout=0.3).close()
                    break
                except (OSError, urllib.error.URLError):
                    if process.poll() is not None:
                        raise RuntimeError("ASGI server exited")
                    time.sleep(0.1)
            else:
                raise RuntimeError("ASGI server did not become ready")
            browsers = [Browser(base, f"smoke{i}", password) for i in range(6)]
            with browsers[0].post("/rooms/create/") as response:
                room = urllib.parse.urlparse(response.url).path.split("/")[2]
            from lobby.models import Room
            code = Room.objects.get(pk=room).code
            for browser in browsers[1:]:
                browser.post("/join/", {"code": code}).close()
            for browser in browsers:
                browser.post(f"/rooms/{room}/ready/").close()
            browsers[0].post(f"/rooms/{room}/briefing/").close()
            report = asyncio.run(exercise(browsers, room, base))
            print(json.dumps(report, ensure_ascii=False, indent=2))
        except BaseException:
            log.seek(0)
            print(log.read()[-9000:], file=sys.stderr)
            raise
        finally:
            process.terminate()
            process.wait(timeout=8)
            log.close()


if __name__ == "__main__":
    main()
