import math
from copy import deepcopy
from collections import OrderedDict, deque
from types import SimpleNamespace

from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import reverse

from cabin.coop_world import CoopWorld, HEAT_SECONDS
from cabin.flight_world import FlightWorld
from cabin.realtime import CabinConsumer
from lobby.models import Pilot, Room
from lobby.tests import client_for


class CoopWorldTests(SimpleTestCase):
    def setUp(self):
        self.w = CoopWorld(1)
        self.a = self.w.attach(1, "pilot", 0)
        self.b = self.w.attach(2, "chef", 0)
        self.c = self.w.attach(3, "runner", 0)
        self.ids = {1: 0, 2: 0, 3: 0}
        self.now = 0.0

    def act(self, who, kind, **fields):
        self.ids[who] += 1
        return self.w.action(who, {"type": kind, "runId": self.w.run_id,
                                  "actionId": self.ids[who], **fields})

    def kitchen(self, player=None):
        player = player or self.b
        player.x, player.z, player.yaw = 0, 5.3, -math.pi / 2

    def cruise(self):
        self.w.flight.phase = "cruise"
        self.w.flight.altitude = 600
        self.w.flight.speed = 90
        self.w.flight.autopilot = True

    def steps(self, count):
        for _ in range(count):
            self.now += .05
            self.w.step(self.now)

    def heat(self, item="meal_1"):
        self.cruise()
        self.kitchen()
        if item == "meal_2":
            self.b.yaw = math.pi / 2
        self.assertTrue(self.act(2, "grab", item=item)["ok"])
        self.kitchen()
        self.assertTrue(self.act(2, "microwave")["ok"])
        self.steps(200)
        self.assertEqual(self.w.microwave["state"], "ready")
        self.assertTrue(self.act(2, "microwave")["ok"])

    def serve(self, target="pax_1", who=2):
        p = self.w.players[who]
        t = self.w.passengers[target]
        p.x, p.z = 0, t["z"]
        p.yaw = -math.pi / 2 if t["x"] > 0 else math.pi / 2
        return self.act(who, "serve_passenger", targetId=target)

    def test_protocol_isolated_inventory_and_original_v2_disabled(self):
        s = self.w.snapshot()
        self.assertEqual((s["protocol"], s["capabilities"]["revision"]), (3, "flight-coop-v1.0"))
        self.assertEqual(len(s["items"]), 6)
        self.assertEqual([it["id"] for it in s["items"] if it["kind"] == "meal"], ["meal_1", "meal_2"])
        old = FlightWorld(1)
        old.attach(1, "old", 0)
        self.assertFalse(old.snapshot()["capabilities"]["meals"])
        self.assertEqual(old.action(1, {"type": "microwave", "runId": old.run_id, "actionId": 1})["code"], "NOT_AVAILABLE")

    def test_complete_two_order_loop_with_hot_handoff(self):
        self.heat()
        self.b.x, self.b.z, self.b.yaw = 0, 4.4, 0
        self.c.x, self.c.z = 0, 3.4
        self.assertTrue(self.act(2, "give", target=3)["ok"])
        self.assertEqual(self.c.held, "meal_1")
        self.assertTrue(self.w.items["meal_1"]["heated"])
        self.assertTrue(self.serve(who=3)["ok"])
        self.heat("meal_2")
        self.assertTrue(self.serve("pax_2")["ok"])
        s = self.w.snapshot()
        self.assertEqual(s["service"]["completed"], 2)
        self.assertEqual(sum(it["location"] == "served" for it in s["items"]), 2)
        self.assertTrue(all(p["need"] is None for p in s["passengers"]))
        self.w.flight.finish("runway")
        r = self.w.snapshot()["flight"]["report"]
        self.assertEqual((r["servedCount"], r["targetServeCount"], r["grade"]), (2, 2, "B"))

    def test_same_item_can_only_be_grabbed_once(self):
        self.kitchen(self.b);self.kitchen(self.c)
        self.assertTrue(self.act(2, "grab", item="meal_1")["ok"])
        self.assertEqual(self.act(3, "grab", item="meal_1")["code"], "ITEM_TAKEN")

    def test_cold_wrong_item_unknown_target_and_duplicate_order(self):
        self.cruise();self.kitchen()
        self.assertTrue(self.act(2, "grab", item="meal_1")["ok"])
        self.assertEqual(self.serve()["code"], "NOT_HOT")
        self.assertEqual(self.act(2, "serve_passenger", targetId="absent")["code"], "TARGET_UNAVAILABLE")
        self.act(2, "drop");self.w.items["meal_1"].update(x=1.26,y=.99,z=5.25)
        self.heat();self.assertTrue(self.serve()["ok"])
        self.assertEqual(self.serve()["code"], "ALREADY_SERVED")
        self.assertEqual(self.w.snapshot()["service"]["completed"], 1)

    def test_preflight_cannot_heat_and_station_requires_range(self):
        self.kitchen()
        self.act(2, "grab", item="meal_1")
        self.assertEqual(self.act(2, "microwave")["code"], "SERVICE_NOT_OPEN")
        self.cruise();self.b.z = -4
        self.assertEqual(self.act(2, "microwave")["code"], "OUT_OF_REACH")

    def test_empty_wrong_item_busy_full_hands_and_reserved_grab(self):
        self.cruise();self.kitchen()
        self.assertEqual(self.act(2, "microwave")["code"], "MICROWAVE_EMPTY")
        self.w.items["water"].update(x=1.26,z=5.25)
        self.act(2, "grab", item="water")
        self.assertEqual(self.act(2, "microwave")["code"], "WRONG_ITEM")
        self.act(2, "drop");self.kitchen();self.act(2, "grab", item="meal_1");self.act(2, "microwave")
        self.assertEqual(self.act(2, "microwave")["code"], "MICROWAVE_BUSY")
        self.assertEqual(self.act(2, "grab", item="meal_1")["code"], "ITEM_TAKEN")
        self.steps(200);self.kitchen();self.b.yaw=math.pi/2
        self.act(2, "grab", item="meal_2");self.kitchen()
        self.assertEqual(self.act(2, "microwave")["code"], "HANDS_FULL")

    def test_pause_freezes_heat_and_resume_keeps_progress(self):
        self.cruise();self.kitchen();self.act(2,"grab",item="meal_1");self.act(2,"microwave")
        self.steps(40);before=self.w.microwave["timer"]
        self.w.pilot_id=1;self.a.connected=False;self.a.disconnected_at=self.now
        self.steps(40)
        self.assertEqual(self.w.microwave["timer"],before)
        self.assertEqual(self.w.snapshot()["service"]["window"],"paused")
        self.assertEqual(self.act(2,"microwave")["code"],"SERVICE_PAUSED")
        self.w.attach(1,"pilot",self.now);self.a.input_at=self.now
        self.steps(1)
        self.assertGreater(self.w.microwave["timer"],before)

    def test_closed_window_stays_closed_on_goaround_and_freezes_oven(self):
        self.cruise();self.kitchen();self.act(2,"grab",item="meal_1");self.act(2,"microwave")
        self.steps(20);timer=self.w.microwave["timer"]
        self.w.flight.phase="approach";self.steps(1)
        self.cruise();self.steps(20)
        self.assertEqual(self.w.service_window(),"closed")
        self.assertEqual(self.w.microwave["timer"],timer)
        self.assertEqual(self.serve()["code"],"SERVICE_CLOSED")

    def test_disconnect_reconnect_and_expiry_release_preserve_temperature(self):
        self.heat();self.w.detach(2,self.now)
        self.assertEqual(self.w.attach(2,"chef",self.now+.2).held,"meal_1")
        self.w.detach(2,self.now);self.now+=10.1;self.w.step(self.now)
        self.assertNotIn(2,self.w.players)
        self.assertEqual(self.w.items["meal_1"]["location"],"world")
        self.assertTrue(self.w.items["meal_1"]["heated"])

    def test_heat_survives_cooks_disconnect_and_restart_clears_everything(self):
        self.cruise();self.kitchen();self.act(2,"grab",item="meal_1");self.act(2,"microwave")
        self.w.detach(2,self.now);self.steps(30)
        self.assertGreater(self.w.microwave["timer"],0)
        old=self.w.run_id;self.w.flight.finish("crash")
        self.assertEqual(self.act(3,"restart_flight")["code"],"NOT_HOST")
        self.assertTrue(self.act(1,"restart_flight")["ok"])
        self.assertNotEqual(self.w.run_id,old)
        self.assertEqual(self.w.microwave["state"],"idle")
        self.assertEqual(self.w.service_window(),"preflight")
        self.assertEqual(self.w.snapshot()["service"]["completed"],0)
        self.assertEqual(self.w.action(1,{"type":"microwave","runId":old,"actionId":100})["code"],"STALE_RUN")

    def test_walls_block_grab_give_and_serve(self):
        self.cruise();self.kitchen()
        self.w.colliders=[{"x":.6,"z":5.3,"width":.1,"depth":1,"height":2.65}]
        self.assertEqual(self.act(2,"grab",item="meal_1")["code"],"BLOCKED")
        self.w.colliders=[{"x":0,"z":4.8,"width":1,"depth":.1,"height":2.65}]
        self.c.x,self.c.z=0,4.3;self.b.yaw=0
        self.assertEqual(self.act(2,"give",target=3)["code"],"BLOCKED")
        self.w.colliders=[{"x":.4,"z":.1,"width":.1,"depth":1,"height":2.65}]
        self.assertEqual(self.serve()["code"],"BLOCKED")

    def test_action_replay_cache_prevents_double_load_and_different_packet_reuse(self):
        self.cruise();self.kitchen();self.act(2,"grab",item="meal_1")
        peer=CabinConsumer();peer.user=SimpleNamespace(pk=2)
        peer.runtime=SimpleNamespace(world=self.w,peers={2:peer})
        peer.actions,peer.action_results,peer.last_action_id=deque(),OrderedDict(),0
        results=[];peer.queue_event=results.append;peer.queue_state=lambda _:None
        packet={"type":"microwave","runId":self.w.run_id,"actionId":100}
        peer.flight_action(packet,0);self.steps(20);timer=self.w.microwave["timer"]
        peer.flight_action(packet,2)
        self.assertEqual(results[-1],results[-2]);self.assertEqual(self.w.microwave["timer"],timer)
        peer.flight_action({**packet,"type":"drop"},3)
        self.assertEqual(results[-1]["code"],"ACTION_ID_REUSED")


@override_settings(ALLOWED_HOSTS=["testserver"], HUB_COOP_ENABLED=True)
class CoopAccessTests(TestCase):
    def setUp(self):
        self.u=Pilot.objects.create_user(username="coop_access",password="unit only safe passphrase 829!",must_change_password=False)
        self.client=client_for(self.u)

    def test_explicit_third_room_and_single_entry_protocol_three(self):
        self.assertContains(self.client.get(reverse("home")),"创建配餐实验房")
        self.client.post(reverse("create"),{"game":"flight_coop"});r=Room.objects.get()
        for action in ("ready","briefing"):self.client.post(reverse("action",args=[r.pk,action]))
        r.refresh_from_db();self.assertEqual((r.game,r.state),("flight_coop","briefing"))
        self.assertEqual(self.client.post(reverse("cabin-ticket",args=[r.pk])).json()["protocol"],3)
        self.assertContains(self.client.get(reverse("cabin",args=[r.pk])),'"protocol": 3')
        self.assertEqual(self.client.get(reverse("cabin",args=[r.pk])+"?client=legacy").status_code,409)

    @override_settings(HUB_COOP_ENABLED=False)
    def test_disabled_experiment_cannot_create_or_issue_ticket(self):
        self.assertNotContains(self.client.get(reverse("home")),"创建配餐实验房")
        self.assertEqual(self.client.post(reverse("create"),{"game":"flight_coop"}).status_code,400)
        r=Room.objects.create(host=self.u,game="flight_coop",state="briefing")
        from lobby.models import Membership
        Membership.objects.create(user=self.u,room=r)
        self.assertEqual(self.client.post(reverse("cabin-ticket",args=[r.pk])).status_code,403)
