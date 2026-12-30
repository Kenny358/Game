"""Export deterministic fixtures from the real authority, not a second flight model."""
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from cabin.flight_world import FlightWorld, INPUT_FIELDS
from cabin.flight_layout import public_flight_layout
from cabin.protocol import V2_REVISION, ACTION_FIELDS, ERROR_CODES, capabilities
from cabin.tests.flight_pilot import controls


def generate():
    world = FlightWorld(101)
    world.epoch, world.run_id = "fixture-room-epoch", "1" * 32
    host = world.attach(101, "机长（测试角色）", 0)
    world.attach(202, "乘务（测试角色）", 0)
    # Fixture setup places the host next to the seat; HTTP/WS smoke walks there.
    host.x, host.z = -0.32, -5.7
    action_id = 0
    def act(kind):
        nonlocal action_id
        action_id += 1
        return world.action(101, {"type": kind, "runId": world.run_id, "actionId": action_id})
    world.flight.door_open = False
    act("enter_cockpit")
    samples = {"boarding": world.snapshot()}
    now = 0.0
    for tick in range(8000):
        now += 0.05
        snapshot = world.snapshot()
        f = snapshot["flight"]
        if snapshot["phase"] == "cruise" and not f["autopilot"]:
            act("toggle_autopilot")
            if f["gearDown"]: act("toggle_gear")
        if snapshot["phase"] == "approach" and not f["gearDown"]:
            act("toggle_gear")
        world.input(101, {"type": "input", "runId": world.run_id, "seq": tick + 1,
                         "yaw": 0, "pitch": 0, "forward": 0, "strafe": 0, **controls(snapshot)}, now)
        world.step(now)
        phase = world.flight.phase
        if phase not in samples:
            samples[phase] = world.snapshot()
        if world.flight.report:
            break
    assert world.flight.report["outcome"] == "runway", world.flight.report
    samples["result-restart"] = act("restart_flight")
    # Fix only identifiers in the generated fixture; runtime uses fresh UUIDs.
    new_id = "2" * 32
    samples["result-restart"]["currentRunId"] = new_id
    world.run_id = new_id
    samples["restarted"] = world.snapshot()
    world.flight.phase = "cruise"
    world.flight.altitude = 300
    world.pilot_id = 101
    world.detach(101, now)
    world.step(now + 0.05)
    samples["pilot-disconnected"] = world.snapshot()
    world.pilot_id = None
    world.flight.phase, world.flight.altitude = "cruise", 600
    world.flight.speed, world.flight.autopilot, world.flight.threshold = 80, True, 4001
    world.step(now + 0.10)
    samples["awaiting-pilot"] = world.snapshot()
    failed = FlightWorld(101)
    failed.epoch, failed.run_id = "fixture-room-epoch", "3" * 32
    failed.attach(101, "机长（测试角色）", 0)
    failed.pilot_id = 101
    failed.flight.phase, failed.flight.altitude, failed.flight.speed = "approach", 0.1, 58
    failed.flight.pitch, failed.flight.threshold = -10, -100
    failed.input(101, {"type": "input", "runId": failed.run_id, "seq": 1, "yaw": 0, "pitch": 0,
                      "forward": 0, "strafe": 0, "pilotThrottle": 0, "pilotPitch": -1,
                      "pilotRoll": 0, "pilotBrake": False}, 0)
    failed.step(0.05)
    assert failed.flight.report["outcome"] == "crash"
    samples["failed-debrief"] = failed.snapshot()
    samples["result-stale-run"] = world.result({"type": "toggle_gear", "runId": "1" * 32, "actionId": 99},
                                                False, "STALE_RUN", "航班已更新，请等待同步。")
    return samples


def main():
    fixtures = ROOT / "client/tests/fixtures/flight-v2"
    fixtures.mkdir(parents=True, exist_ok=True)
    samples = generate()
    for name, state in samples.items():
        (fixtures / (name + ".json")).write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n")
    contract = {"revision": V2_REVISION, "protocol": 2, "roomGame": "flight_mvp", "mode": "cloud-flight",
                "stage": "driving", "inputFields": sorted(INPUT_FIELDS),
                "actions": {key: {"fields": sorted({"type", "runId", "actionId"} | fields),
                                   "enabled": key in capabilities()["actions"]} for key, fields in ACTION_FIELDS.items()},
                "resultFields": ["type", "actionId", "actionType", "runId", "currentRunId", "ok", "code", "message", "revision"],
                "errorCodes": ["OK", *ERROR_CODES], "capabilities": capabilities(),
                "layout": public_flight_layout(), "fixtures": str(fixtures.relative_to(ROOT))}
    (ROOT / "docs").mkdir(exist_ok=True)
    (ROOT / "docs/flight-v2.contract.json").write_text(json.dumps(contract, ensure_ascii=False, indent=2) + "\n")
    print(f"Exported flight-v2.0 contract and {len(samples)} authority-generated fixtures.")


if __name__ == "__main__":
    main()
