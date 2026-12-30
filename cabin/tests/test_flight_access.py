from collections import deque, OrderedDict
from types import SimpleNamespace
from unittest.mock import patch

from django.test import TestCase, SimpleTestCase, override_settings
from django.urls import reverse

from lobby.models import Pilot, Membership, Room
from lobby.tests import client_for
from cabin.flight_world import FlightWorld
from cabin.realtime import CabinConsumer


@override_settings(ALLOWED_HOSTS=["testserver"], HUB_FLIGHT_V2_ENABLED=True)
class FlightAccessTests(TestCase):
    def setUp(self):
        self.user = Pilot.objects.create_user(username="flighttest", password="unit-only passphrase 34920!", must_change_password=False)
        self.client = client_for(self.user)

    def test_home_offers_explicit_v1_and_v2_and_keeps_default_v1(self):
        page = self.client.get(reverse("home"))
        self.assertContains(page, "创建 V1 训练房")
        self.assertContains(page, 'name="game" value="flight_mvp"')
        self.client.post(reverse("create"), {"game": "flight_mvp"})
        room = Room.objects.get()
        self.assertEqual(room.game, "flight_mvp")
        state_url = reverse("state", args=[room.pk])
        self.assertFalse(self.client.get(state_url).json()["can_start"])
        self.client.post(reverse("action", args=[room.pk, "ready"]))
        self.assertTrue(self.client.get(state_url).json()["can_start"])
        self.client.post(reverse("action", args=[room.pk, "briefing"]))
        room.refresh_from_db()
        self.assertEqual(room.state, "briefing")
        self.assertTrue(room.locked)
        self.assertContains(self.client.get(reverse("room", args=[room.pk])), "V2 短途航班")
        self.assertEqual(self.client.post(reverse("cabin-ticket", args=[room.pk])).json()["protocol"], 2)
        self.assertContains(self.client.get(reverse("cabin", args=[room.pk])), '"mode": "cloud-flight"')

    @override_settings(HUB_FLIGHT_V2_ENABLED=False)
    def test_home_hides_v2_when_release_flag_is_off(self):
        page = self.client.get(reverse("home"))
        self.assertContains(page, "创建 V1 训练房")
        self.assertNotContains(page, 'name="game" value="flight_mvp"')

    def test_default_room_is_v1_and_unknown_mode_rejected(self):
        self.assertEqual(self.client.post(reverse("create"), {"game": "unknown"}).status_code, 400)
        self.assertEqual(Room.objects.count(), 0)
        self.client.post(reverse("create"))
        self.assertEqual(Room.objects.get().game, "flight")

    @override_settings(HUB_FLIGHT_V2_ENABLED=False)
    def test_disabled_v2_cannot_create_or_issue_tickets(self):
        self.assertEqual(self.client.post(reverse("create"), {"game": "flight_mvp"}).status_code, 400)
        room = Room.objects.create(host=self.user, game="flight_mvp", state="briefing")
        Membership.objects.create(user=self.user, room=room)
        self.assertEqual(self.client.post(reverse("cabin-ticket", args=[room.pk])).status_code, 403)

    def test_v2_ticket_page_and_legacy_are_mode_bound(self):
        self.client.post(reverse("create"), {"game": "flight_mvp"})
        room = Room.objects.get()
        room.state = "briefing"
        room.save()
        response = self.client.post(reverse("cabin-ticket", args=[room.pk]))
        self.assertEqual(response.json()["protocol"], 2)
        page = self.client.get(reverse("cabin", args=[room.pk]))
        self.assertContains(page, '"mode": "cloud-flight"')
        self.assertContains(page, '"protocol": 2')
        self.assertEqual(page["Cache-Control"], "no-store")
        self.assertEqual(self.client.get(reverse("cabin", args=[room.pk]) + "?client=legacy").status_code, 409)

    def test_back_invalidates_old_world_after_transaction_commits(self):
        room = Room.objects.create(host=self.user, game="flight_mvp", state="briefing")
        Membership.objects.create(user=self.user, room=room)
        with patch("cabin.realtime.invalidate_room") as invalidate:
            with self.captureOnCommitCallbacks(execute=True):
                self.client.post(reverse("action", args=[room.pk, "back"]))
            invalidate.assert_called_once_with(room.pk)


class FlightActionCacheTests(SimpleTestCase):
    def setUp(self):
        self.world = FlightWorld(1)
        player = self.world.attach(1, "pilot", 0)
        player.x, player.z = -0.32, -5.7
        self.world.action(1, {"type": "enter_cockpit", "runId": self.world.run_id, "actionId": 1})
        self.world.flight.phase, self.world.flight.altitude = "cruise", 300
        self.peer = CabinConsumer()
        self.peer.user = SimpleNamespace(pk=1)
        self.peer.runtime = SimpleNamespace(world=self.world, peers={1: self.peer})
        self.peer.actions, self.peer.action_results, self.peer.last_action_id = deque(), OrderedDict(), 0
        self.output = []
        self.peer.queue_event = self.output.append
        self.peer.queue_state = lambda state: None

    def packet(self, kind="toggle_gear", action_id=1, **extra):
        return {"type": kind, "runId": self.world.run_id, "actionId": action_id, **extra}

    def test_same_action_does_not_toggle_twice_and_conflicting_id_is_rejected(self):
        packet = self.packet()
        self.peer.flight_action(packet, 0)
        first = dict(self.output[-1])
        self.peer.flight_action(packet, 0.1)
        self.assertEqual(self.output[-1], first)
        self.assertFalse(self.world.flight.gear_down)
        self.peer.flight_action(self.packet("toggle_autopilot"), 0.2)
        self.assertEqual(self.output[-1]["code"], "ACTION_ID_REUSED")
        self.assertFalse(self.world.flight.autopilot)

    def test_cache_bound_and_old_ids_cannot_execute(self):
        for action_id in range(1, 132):
            self.peer.flight_action(self.packet(action_id=action_id), action_id * 1.1)
        self.assertEqual(len(self.peer.action_results), 128)
        self.peer.flight_action(self.packet(action_id=1), 200)
        self.assertEqual(self.output[-1]["code"], "ACTION_ID_OLD")

    def test_old_restart_cannot_restart_new_run(self):
        self.world.flight.finish("crash")
        packet = self.packet("restart_flight")
        old_run = self.world.run_id
        self.peer.flight_action(packet, 0)
        self.assertTrue(self.output[-1]["ok"])
        new_run = self.world.run_id
        self.assertNotEqual(old_run, new_run)
        self.peer.flight_action(packet, 0.1)
        self.assertEqual(self.output[-1]["code"], "STALE_RUN")
        self.assertEqual(self.world.run_id, new_run)

    def test_packet_shape_types_and_unauthorized_driver_rejected(self):
        for packet in ({"type": []}, self.packet(item="extra"), self.packet(action_id=True), self.packet("give", target=True)):
            self.peer.flight_action(packet, 0)
            self.assertEqual(self.output[-1]["code"], "BAD_PACKET")
