import json
import math
from pathlib import Path
from django.test import SimpleTestCase

from cabin.flight import Flight
from cabin.flight_world import FlightWorld
from cabin.flight_layout import public_flight_layout
from cabin.engine import World, COLLIDERS
from cabin.tests.flight_pilot import controls
from tools.export_flight_contract import generate


class FlightTests(SimpleTestCase):
    def setUp(self):
        self.world = FlightWorld(1)
        self.player = self.world.attach(1, "host", 0)
        self.other = self.world.attach(2, "friend", 0)
        self.player.x, self.player.z = -0.32, -5.7
        self.action_id = self.seq = 0

    def action(self, kind, who=1, **fields):
        self.action_id += 1
        return self.world.action(who, {"type": kind, "actionId": self.action_id, "runId": self.world.run_id, **fields})

    def packet(self, **values):
        self.seq += 1
        return {"type": "input", "runId": self.world.run_id, "seq": self.seq, "yaw": 0, "pitch": 0,
                "forward": 0, "strafe": 0, "pilotThrottle": 0, "pilotPitch": 0, "pilotRoll": 0, "pilotBrake": False, **values}

    def test_full_flight_controls_reach_real_runway_and_freeze_report(self):
        samples = generate()
        self.assertEqual({"boarding", "takeoff", "cruise", "approach", "rollout", "debrief"} - samples.keys(), set())
        report = samples["debrief"]["flight"]["report"]
        self.assertEqual((report["outcome"], report["grade"]), ("runway", "A"))
        self.assertTrue(110 <= report["runwayPosM"] <= 773)
        self.assertTrue(130 <= report["elapsedSec"] <= 180)
        self.assertFalse(report["serviceEnabled"])

    def test_v2_geometry_matches_prediction_without_changing_v1(self):
        self.assertEqual(self.world.colliders, public_flight_layout()["colliders"])
        self.assertEqual(World().colliders, COLLIDERS)
        self.assertNotEqual(self.world.colliders, COLLIDERS)

    def test_seat_is_exclusive_and_distance_checked(self):
        self.assertEqual(self.action("enter_cockpit", 2)["code"], "OUT_OF_REACH")
        self.other.x, self.other.z = 0.32, -5.7
        self.assertTrue(self.action("enter_cockpit")["ok"])
        self.assertEqual(self.action("enter_cockpit", 2)["code"], "SEAT_OCCUPIED")
        self.assertEqual(self.action("toggle_gear", 2)["code"], "NOT_PILOT")

    def test_nonpilot_malformed_and_stale_inputs_cannot_control_flight(self):
        for values in ({"pilotThrottle": 1}, {"pilotPitch": math.nan}, {"pilotBrake": 1},
                       {"pilotRoll": 2}, {"runId": "0" * 32}, {"throttle": 1}):
            self.assertFalse(self.world.input(2, self.packet(**values), 0.05), values)
        self.assertEqual(self.world.flight.throttle, 0)
        self.assertFalse(self.world.action(1, {"type": []})["ok"])

    def test_stale_axes_clear_then_unresponsive_pilot_pauses(self):
        self.action("enter_cockpit")
        f = self.world.flight
        f.phase, f.altitude, f.speed = "cruise", 300, 70
        self.assertTrue(self.world.input(1, self.packet(pilotThrottle=1), 0))
        self.world.step(0.3)
        self.assertEqual(self.player.pilot_throttle, 0)
        before = f.elapsed
        self.world.step(1.1)
        self.assertEqual(f.pause_reason, "pilot_unresponsive")
        self.assertEqual(f.elapsed, before)

    def test_disconnect_reserves_seat_and_expiry_allows_takeover(self):
        self.action("enter_cockpit")
        f = self.world.flight
        f.phase, f.altitude = "cruise", 300
        self.world.detach(1, 0)
        self.world.step(0.05)
        self.assertEqual(f.pause_reason, "pilot_disconnected")
        self.assertEqual(self.world.pilot_id, 1)
        self.world.step(10.1)
        self.assertIsNone(self.world.pilot_id)
        self.assertNotIn(1, self.world.players)
        self.other.x, self.other.z = 0.32, -5.7
        self.assertTrue(self.action("enter_cockpit", 2)["ok"])

    def test_ap_unoccupied_at_approach_holds_for_human_takeover(self):
        f = self.world.flight
        f.phase, f.altitude, f.speed, f.autopilot, f.threshold = "cruise", 600, 80, True, 4001
        self.world.step(0.05)
        self.assertEqual((f.phase, f.pause_reason, f.threshold), ("approach", "awaiting_pilot", 4000))
        before = f.elapsed
        self.world.step(0.1)
        self.assertEqual(f.elapsed, before)
        self.assertTrue(self.action("enter_cockpit")["ok"])
        self.world.input(1, self.packet(), 0.15)
        self.world.step(0.15)
        self.assertFalse(f.paused)
        self.assertFalse(f.autopilot)

    def test_takeoff_requires_closed_door_and_airborne_door_is_locked(self):
        self.action("enter_cockpit")
        self.world.input(1, self.packet(pilotThrottle=1), 0.05)
        self.world.step(0.05)
        self.assertEqual((self.world.flight.phase, self.world.flight.speed), ("boarding", 0))
        self.world.flight.phase = "cruise"
        self.assertEqual(self.action("toggle_door")["code"], "WRONG_PHASE")

    def test_touching_ground_before_runway_is_failure(self):
        f = Flight(phase="approach", altitude=0.1, pitch=-1, speed=58, threshold=1500)
        f.step(0.05, (0, -1, 0, False), True)
        self.assertEqual(f.report["outcome"], "water")

    def test_hard_touchdown_and_rollout_overrun_fail(self):
        f = Flight(phase="approach", altitude=0.1, pitch=-10, speed=58, threshold=-100)
        f.step(0.05, (0, -1, 0, False), True)
        self.assertEqual(f.report["outcome"], "crash")
        f = Flight(phase="rollout", runway_pos=919, speed=30)
        f.step(0.05, (0, 0, 0, False), True)
        self.assertEqual(f.report["outcome"], "overrun")

    def test_one_go_around_then_failure_and_timeout(self):
        f = Flight(phase="approach", altitude=80, speed=58, threshold=-921)
        f.step(0.05, (0, 0, 0, False), True)
        self.assertEqual((f.go_arounds, f.threshold), (1, 3500))
        f.threshold = -921
        f.step(0.05, (0, 0, 0, False), True)
        self.assertEqual(f.report["outcome"], "missed_approach")
        f = Flight(phase="cruise", elapsed=359.99, altitude=300)
        f.step(0.05, (0, 0, 0, False), True)
        self.assertEqual(f.report["outcome"], "timeout")

    def test_host_only_restart_keeps_epoch_tick_sequence_and_rejects_old_run(self):
        old = self.world.run_id
        self.world.flight.finish("crash")
        self.assertEqual(self.action("restart_flight", 2)["code"], "NOT_HOST")
        epoch, tick = self.world.epoch, self.world.tick
        self.player.seq = self.player.ack = 12
        result = self.action("restart_flight")
        self.assertTrue(result["ok"])
        self.assertEqual((self.world.epoch, self.world.tick, self.player.seq), (epoch, tick, 12))
        self.assertNotEqual(self.world.run_id, old)
        self.assertFalse(self.world.input(1, self.packet(runId=old), 1))
        self.assertEqual(self.world.flight.phase, "boarding")

    def test_meals_are_explicitly_reserved_not_fake_completed(self):
        self.assertEqual(self.action("microwave")["code"], "NOT_AVAILABLE")
        self.assertFalse(self.world.snapshot()["capabilities"]["meals"])
        self.assertEqual(self.world.snapshot()["flight"]["targetServeCount"], 0)

    def test_snapshot_does_not_share_mutable_report(self):
        self.world.flight.finish("crash")
        snapshot = self.world.snapshot()
        snapshot["flight"]["report"]["grade"] = "S"
        self.assertEqual(self.world.flight.report["grade"], "F")
