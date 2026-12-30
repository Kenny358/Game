"""Real-time V2 HTTP/WS acceptance. Isolated SQLite, loopback, six fixture accounts."""
import asyncio
import contextlib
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
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from tools.realtime_smoke import Browser, wait_until
from cabin.tests.flight_pilot import controls


class Client:
    def __init__(self, browser, room, base):
        self.browser, self.room, self.base = browser, room, base
        self.state, self.command, self.snapshots, self.rtts = None, {}, 0, []
        self.input_errors = []

    async def connect(self):
        from websockets.asyncio.client import connect
        with await asyncio.to_thread(self.browser.post, f"/rooms/{self.room}/cabin/ticket/") as response:
            credentials = json.load(response)
        assert credentials["protocol"] == 2
        self.token = credentials["ticket"]
        self.ws = await connect(self.base.replace("http", "ws", 1) + f"/ws/cabin/{self.room}/",
            origin=self.base, additional_headers={"Cookie": self.browser.cookie()})
        await self.ws.send(json.dumps({"type": "hello", "protocol": 2, "ticket": self.token}))
        welcome = json.loads(await asyncio.wait_for(self.ws.recv(), 5))
        assert welcome["type"] == "welcome" and welcome["protocol"] == 2, welcome
        self.state, self.id, self.layout = welcome["state"], welcome["self"], welcome["layout"]
        self.seq, self.action_id, self.command = 0, 0, {}
        self.results = asyncio.Queue()
        self.listener = asyncio.create_task(self.listen())
        self.ticker = asyncio.create_task(self.tick())

    def player(self):
        return next(p for p in self.state["players"] if p["id"] == self.id)

    async def listen(self):
        from websockets.exceptions import ConnectionClosed
        try:
            async for text in self.ws:
                message = json.loads(text)
                if message["type"] == "state":
                    self.state, self.snapshots = message, self.snapshots + 1
                elif message["type"] == "result":
                    if message["actionId"] is None: self.input_errors.append(message)
                    else: self.results.put_nowait(message)
                elif message["type"] == "pong":
                    self.rtts.append(time.monotonic() * 1000 - message["time"])
                elif message["type"] == "session_end":
                    raise AssertionError("Unexpected end: " + message["reason"])
        except ConnectionClosed:
            pass

    async def input(self, **extra):
        self.seq += 1
        packet = {"type": "input", "seq": self.seq, "runId": self.state["runId"],
                  "forward": 0, "strafe": 0, "yaw": 0, "pitch": 0,
                  "pilotThrottle": 0, "pilotPitch": 0, "pilotRoll": 0, "pilotBrake": False,
                  **self.command, **extra}
        await self.ws.send(json.dumps(packet))

    async def tick(self):
        count = 0
        while True:
            await self.input()
            count += 1
            if count % 60 == 1:
                await self.ws.send(json.dumps({"type": "ping", "time": time.monotonic() * 1000}))
            await asyncio.sleep(0.05)

    async def request(self, packet):
        await self.ws.send(json.dumps(packet))
        while True:
            result = await asyncio.wait_for(self.results.get(), 5)
            if result["actionId"] == packet["actionId"]: return result

    async def action(self, kind, **fields):
        self.action_id += 1
        packet = {"type": kind, "runId": self.state["runId"], "actionId": self.action_id, **fields}
        return await self.request(packet)

    async def look(self, x, z):
        p = self.player()
        self.command = {"yaw": math.atan2(-(x-p["x"]), -(z-p["z"]))}
        await self.input()
        target_seq = self.seq
        await wait_until(lambda: self.player()["ack"] >= target_seq, 3)

    async def close(self):
        if hasattr(self, "ticker"):
            self.ticker.cancel()
            await asyncio.gather(self.ticker, return_exceptions=True)
        if hasattr(self, "ws"):
            await self.ws.close()
        if hasattr(self, "listener"):
            await self.listener


async def exercise(browsers, room, base):
    clients = [Client(browser, room, base) for browser in browsers]
    checks, phases = [], []
    start = time.monotonic()
    try:
        await asyncio.gather(clients[0].connect(), clients[1].connect())
        door = clients[0].layout["stations"]["cabinDoor"]
        await clients[0].look(door["x"], door["z"])
        assert (await clients[0].action("toggle_door"))["ok"]
        await wait_until(lambda: not clients[0].state["flight"]["doorOpen"])
        for client in clients[:2]: client.command = {"forward": 1}
        limit = time.monotonic() + 9
        while any(c.player()["z"] > -5.0 for c in clients[:2]):
            for client in clients[:2]:
                if client.player()["z"] <= -5.0: client.command = {}
            assert time.monotonic() < limit, "Walking to cockpit timed out"
            await asyncio.sleep(0.02)
        for client in clients[:2]: client.command = {}
        seat = clients[0].layout["stations"]["pilotSeat"]
        await asyncio.gather(*(c.look(seat["x"], seat["z"]) for c in clients[:2]))
        results = await asyncio.gather(*(c.action("enter_cockpit") for c in clients[:2]))
        assert sum(r["ok"] for r in results) == 1, results
        pilot = clients[next(i for i, r in enumerate(results) if r["ok"])]
        helper = next(c for c in clients[:2] if c is not pilot)
        await wait_until(lambda: pilot.player()["piloting"])
        checks.append("two authenticated clients walk to cockpit; simultaneous seat claim has one winner")
        await asyncio.gather(*(c.connect() for c in clients[2:]))
        await wait_until(lambda: all(len(c.state["players"]) == 6 for c in clients))
        result = await helper.action("toggle_gear")
        assert result["code"] == "NOT_PILOT"
        result = await helper.action("microwave")
        assert result["code"] == "NOT_AVAILABLE"
        await helper.input(pilotThrottle=1)
        await wait_until(lambda: any(r["code"] == "INPUT_INVALID" for r in helper.input_errors))
        checks.append("six clients share V2; nonpilot controls and deferred meal actions rejected")
        active_pilot, cruise_setup, takeover = pilot, False, False
        deadline = time.monotonic() + 220
        while clients[0].state["phase"] != "debrief":
            state = clients[0].state
            phase, f = state["phase"], state["flight"]
            if phase not in phases:
                phases.append(phase)
                print(json.dumps({"phase": phase, "wallElapsedSec": round(time.monotonic()-start, 2)}), flush=True)
            if phase == "cruise" and not cruise_setup:
                cruise_setup = True
                pilot.command = {}
                assert (await pilot.action("toggle_autopilot"))["ok"]
                pilot.action_id += 1
                packet = {"type": "toggle_gear", "runId": pilot.state["runId"], "actionId": pilot.action_id}
                first = await pilot.request(packet)
                again = await pilot.request(packet)
                assert first == again and first["ok"]
                conflict = await pilot.request({**packet, "type": "toggle_autopilot"})
                assert conflict["code"] == "ACTION_ID_REUSED"
                await wait_until(lambda: not helper.state["flight"]["gearDown"])
                checks.append("one actionId toggles gear once; conflicting reuse rejected")
                await pilot.close()
                await wait_until(lambda: helper.state["flight"]["pauseReason"] == "pilot_disconnected")
                frozen = helper.state["flight"]["elapsedSec"]
                await asyncio.sleep(0.4)
                assert helper.state["flight"]["elapsedSec"] == frozen
                assert (await helper.action("enter_cockpit"))["code"] == "SEAT_OCCUPIED"
                await pilot.connect()
                await wait_until(lambda: not helper.state["flight"]["paused"])
                assert pilot.player()["piloting"]
                assert (await pilot.action("leave_cockpit"))["ok"]
                await wait_until(lambda: helper.state["flight"]["pilotId"] is None)
                active_pilot = None
                checks.append("pilot disconnect freezes flight and reserves seat; reconnect clears axes, AP permits leaving")
            if phase == "approach" and f["paused"] and not takeover:
                assert f["pauseReason"] == "awaiting_pilot" and abs(f["thresholdDistanceM"]-4000) < 0.1
                frozen = f["elapsedSec"]
                await asyncio.sleep(0.2)
                assert clients[0].state["flight"]["elapsedSec"] == frozen
                await helper.look(seat["x"], seat["z"])
                assert (await helper.action("enter_cockpit"))["ok"]
                await wait_until(lambda: helper.player()["piloting"])
                assert (await helper.action("toggle_gear"))["ok"]
                active_pilot, takeover = helper, True
                checks.append("unoccupied AP pauses exactly at 4km; another crew member takes over and lowers gear")
            if active_pilot is not None:
                active_pilot.command = controls(active_pilot.state)
            assert time.monotonic() < deadline, "Full flight timed out"
            await asyncio.sleep(0.05)
        for client in clients: client.command = {}
        await wait_until(lambda: all(c.state["phase"] == "debrief" for c in clients))
        report = clients[0].state["flight"]["report"]
        assert report["outcome"] == "runway" and report["grade"] == "A", report
        assert 110 <= report["runwayPosM"] <= 773
        assert all(c.state["flight"]["report"] == report for c in clients)
        checks.append("real-time takeoff, cruise, manual approach and braking produce one identical runway report on six clients")
        nonhost = next(c for c in clients if c.id != clients[0].state["hostId"])
        assert (await nonhost.action("restart_flight"))["code"] == "NOT_HOST"
        host = clients[0]
        old_run, old_tick, old_epoch = host.state["runId"], host.state["tick"], host.state["epoch"]
        host.action_id += 1
        restart = {"type": "restart_flight", "runId": old_run, "actionId": host.action_id}
        assert (await host.request(restart))["ok"]
        await wait_until(lambda: all(c.state["runId"] != old_run and c.state["phase"] == "boarding" for c in clients))
        new_run = host.state["runId"]
        assert host.state["tick"] >= old_tick and host.state["epoch"] == old_epoch
        assert (await host.request(restart))["code"] == "STALE_RUN"
        await host.input(runId=old_run)
        await wait_until(lambda: any(e["code"] == "STALE_RUN" for e in host.input_errors))
        assert host.state["runId"] == new_run
        checks.append("only host restarts; runId changes without resetting connection/epoch/tick; old restart and input rejected")
        # Binding checks use a fresh unused ticket; incumbent connections must remain.
        from websockets.asyncio.client import connect
        with await asyncio.to_thread(host.browser.post, f"/rooms/{room}/cabin/ticket/") as response:
            ticket = json.load(response)["ticket"]
        bad = await connect(base.replace("http", "ws", 1) + f"/ws/cabin/{room}/", origin=base,
                            additional_headers={"Cookie": host.browser.cookie()})
        await bad.send(json.dumps({"type": "hello", "protocol": 1, "ticket": ticket}))
        denied = json.loads(await asyncio.wait_for(bad.recv(), 3))
        assert denied["type"] == "session_end" and denied["reason"] == "access_denied"
        await bad.close()
        checks.append("V1 hello cannot enter a V2 room or replace an admitted V2 client")
        rtts = sorted(value for c in clients for value in c.rtts)
        return {"checks": checks, "clients": 6, "phases": [*phases, "debrief"], "report": report,
                "wallElapsedSec": round(time.monotonic()-start, 2), "snapshots": sum(c.snapshots for c in clients),
                "localRttP50Ms": round(rtts[len(rtts)//2], 2), "localRttP95Ms": round(rtts[int(len(rtts)*0.95)], 2)}
    finally:
        await asyncio.gather(*(c.close() for c in clients if hasattr(c, "ws")), return_exceptions=True)


def main():
    if os.environ.get("HUB_ENV", "local") != "local":
        raise SystemExit("Flight smoke is local-only.")
    with tempfile.TemporaryDirectory(prefix="flight-v2-smoke-") as data:
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0)); port = sock.getsockname()[1]
        base = f"http://127.0.0.1:{port}"
        os.environ.update(DJANGO_SETTINGS_MODULE="hub.settings", HUB_ENV="local", HUB_DATA_DIR=data,
                          HUB_PORT=str(port), HUB_WS_ORIGINS=base, HUB_FLIGHT_V2_ENABLED="1")
        import django
        django.setup()
        from django.core.management import call_command
        from lobby.models import Pilot, Room
        call_command("migrate", verbosity=0, stdout=io.StringIO())
        password = secrets.token_urlsafe(30)
        for i in range(6):
            Pilot.objects.create_user(username=f"flight{i}", password=password, must_change_password=False)
        log = tempfile.TemporaryFile(mode="w+")
        process = subprocess.Popen([sys.executable, "run_cabin.py"], cwd=ROOT, env=dict(os.environ), stdout=log, stderr=log)
        try:
            for _ in range(80):
                try:
                    urllib.request.urlopen(base + "/login/", timeout=0.3).close(); break
                except OSError:
                    if process.poll() is not None: raise RuntimeError("ASGI server exited")
                    time.sleep(0.1)
            else: raise RuntimeError("ASGI did not start")
            browsers = [Browser(base, f"flight{i}", password) for i in range(6)]
            with browsers[0].post("/rooms/create/", {"game": "flight_mvp"}) as response:
                room = response.url.split("/rooms/", 1)[1].split("/", 1)[0]
            code = Room.objects.get(pk=room).code
            for browser in browsers[1:]: browser.post("/join/", {"code": code}).close()
            for browser in browsers: browser.post(f"/rooms/{room}/ready/").close()
            browsers[0].post(f"/rooms/{room}/briefing/").close()
            report = asyncio.run(exercise(browsers, room, base))
            target = Path(sys.argv[1]) if len(sys.argv) > 1 else None
            if target: target.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
            print(json.dumps(report, ensure_ascii=False, indent=2), flush=True)
        except BaseException:
            log.seek(0); print(log.read()[-5000:], file=sys.stderr); raise
        finally:
            process.terminate(); process.wait(timeout=10); log.close()


if __name__ == "__main__":
    main()
