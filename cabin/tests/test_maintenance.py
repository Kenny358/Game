import math
from collections import OrderedDict, deque
from types import SimpleNamespace

from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import reverse

from cabin.maintenance_world import MaintenanceWorld, LEAK
from cabin.maintenance_layout import walkable, public_maintenance_layout
from cabin.realtime import CabinConsumer
from cabin.flight_world import FlightWorld
from cabin.coop_world import CoopWorld
from lobby.models import Pilot, Room
from lobby.tests import client_for


class MaintenanceAuthorityTests(SimpleTestCase):
    def setUp(self):
        self.w = MaintenanceWorld(1)
        self.w.attach(1, 'pilot', 0)
        self.w.attach(2, 'mechanic', 0)
        self.w.attach(3, 'runner', 0)
        self.aid = 0

    def act(self, who, kind, **fields):
        self.aid += 1
        return self.w.action(who, {'type': kind, 'runId': self.w.run_id, 'actionId': self.aid, **fields})

    def active(self):
        self.w.flight.phase = 'cruise'
        self.w.flight.altitude = 600
        self.w.flight.autopilot = True
        for i in range(200):
            self.w.step((i+1)*.05)
        self.assertEqual(self.w.spawned, 1)

    def wrench(self, who=2):
        p=self.w.players[who]
        p.x,p.z,p.yaw=1.,3.92,-math.pi/2
        self.assertTrue(self.act(who,'grab',item='wrench')['ok'])

    def face_leak(self, who=2):
        p=self.w.players[who]
        p.x,p.z,p.yaw=LEAK['x'],3.5,0

    def test_isolated_inventory_route_layout_and_capabilities(self):
        s=self.w.snapshot()
        self.assertEqual(s['protocol'],4)
        self.assertEqual(s['route']['id'],'flatville')
        self.assertEqual(public_maintenance_layout()['width'],5.)
        self.assertEqual(set(self.w.items),{'coffee','water','meal','parcel','pillow','wrench'})
        self.assertEqual(s['capabilities']['revision'],'flight-maintenance-v1.0')
        self.assertFalse(s['capabilities']['meals'])
        self.assertIn('repair_hazard',s['capabilities']['actions'])
        for cls in (FlightWorld,CoopWorld):
            w=cls(1);w.attach(1,'old',0)
            self.assertNotIn('repair_hazard',w.snapshot()['capabilities']['actions'])
            self.assertEqual(w.action(1,{'type':'repair_hazard','runId':w.run_id,'actionId':1,'hazardId':'leak_1'})['code'],'BAD_PACKET')

    def test_timer_does_not_run_on_ground_and_spawns_exactly_once(self):
        for i in range(220):self.w.step(i*.05)
        self.assertEqual(self.w.cruise_sec,0)
        self.active()
        self.assertEqual(self.w.snapshot()['hazards'],[LEAK])
        for i in range(300):self.w.step(12+i*.05)
        self.assertEqual(self.w.spawned,1)
        self.assertEqual(len(self.w.snapshot()['hazards']),1)

    def test_repair_handoff_duplicate_and_independent_landing_report(self):
        self.wrench()
        self.active()
        p,q=self.w.players[2],self.w.players[3]
        p.x,p.z,p.yaw=.3,3.5,0
        q.x,q.z=-.3,2.7
        self.assertTrue(self.act(2,'give',target=3)['ok'])
        self.face_leak(3)
        r=self.act(3,'repair_hazard',hazardId='leak_1')
        self.assertTrue(r['ok'])
        self.assertEqual(self.w.players[3].held,'wrench')
        self.assertEqual(self.w.snapshot()['hazards'],[])
        self.assertEqual(self.act(3,'repair_hazard',hazardId='leak_1')['code'],'ALREADY_REPAIRED')
        self.w.flight.finish('water')
        s=self.w.snapshot()
        self.assertEqual(s['flight']['report']['outcome'],'water')
        self.assertEqual(s['flight']['report']['grade'],'F')
        self.assertEqual(s['flight']['report']['hazardsFixed'],1)

    def test_wrong_tool_unknown_target_range_facing_and_occlusion(self):
        self.active();self.face_leak()
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'WRONG_TOOL')
        self.assertEqual(self.act(2,'repair_hazard',hazardId='unknown')['code'],'HAZARD_NOT_FOUND')
        self.wrench();self.face_leak()
        self.w.players[2].z=6
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'OUT_OF_REACH')
        self.face_leak();self.w.players[2].yaw=math.pi
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'OUT_OF_REACH')
        self.face_leak()
        self.w.colliders=[{'x':.55,'z':3.1,'width':1.,'depth':.2,'height':2.65}]
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'BLOCKED')

    def test_pause_freezes_timer_damage_and_rejects_repair(self):
        self.w.flight.phase='cruise';self.w.flight.altitude=600
        self.w.pilot_id=1
        before=self.w.flight.hull
        for i in range(60):self.w.step(2+i*.05)
        self.assertTrue(self.w.flight.paused)
        self.assertEqual(self.w.cruise_sec,0)
        self.assertEqual(self.w.flight.hull,before)
        self.w.pilot_id=None;self.w.flight.autopilot=True
        self.active();self.wrench();self.face_leak()
        self.w.pilot_id=1
        self.w.step(25)
        hp=self.w.flight.hull
        for i in range(30):self.w.step(26+i*.05)
        self.assertEqual(self.w.flight.hull,hp)
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'MAINTENANCE_PAUSED')

    def test_phase_pilot_old_run_and_extra_inputs_rejected(self):
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'MAINTENANCE_NOT_OPEN')
        self.active();self.w.pilot_id=2
        self.assertEqual(self.act(2,'repair_hazard',hazardId='leak_1')['code'],'WRONG_PHASE')
        self.assertEqual(self.w.action(3,{'type':'repair_hazard','actionId':99,'runId':'0'*32,'hazardId':'leak_1'})['code'],'STALE_RUN')
        packet={'type':'input','runId':self.w.run_id,'seq':1,'yaw':0,'pitch':0,'forward':0,'strafe':0,'pilotThrottle':0,'pilotPitch':0,'pilotRoll':0,'pilotBrake':False,'jump':True}
        self.assertFalse(self.w.input(3,packet))
        for kind in ('slap','throw','use_tool','toggle_seatbelt'):
            self.assertEqual(self.act(3,kind)['code'],'BAD_PACKET')

    def test_wrench_race_reconnect_expiry_and_recoverable_drop(self):
        self.wrench()
        p=self.w.players[3];p.x,p.z,p.yaw=.7,3.92,-math.pi/2
        self.assertFalse(self.act(3,'grab',item='wrench')['ok'])
        self.w.detach(2,1);self.w.attach(2,'mechanic',5)
        self.assertEqual(self.w.players[2].held,'wrench')
        self.w.detach(2,6);self.w.step(16.1)
        self.assertNotIn(2,self.w.players)
        item=self.w.items['wrench']
        self.assertIsNone(item['owner']);self.assertEqual(item['location'],'world')
        self.assertTrue(walkable(item['x'],item['z'],colliders=self.w.colliders))

    def test_restart_host_only_new_run_and_reset(self):
        self.wrench();self.active();self.face_leak()
        self.assertTrue(self.act(2,'repair_hazard',hazardId='leak_1')['ok'])
        old=self.w.run_id
        self.w.flight.finish('runway')
        self.assertEqual(self.act(2,'restart_flight')['code'],'NOT_HOST')
        self.assertTrue(self.act(1,'restart_flight')['ok'])
        self.assertNotEqual(self.w.run_id,old)
        self.assertEqual(self.w.snapshot()['maintenance']['state'],'waiting')
        self.assertTrue(all(i['owner'] is None and i['location']=='world' for i in self.w.items.values()))
        self.assertEqual(self.w.flight.hull,100)

    def test_repair_action_cache_and_reused_id_are_shared(self):
        self.wrench();self.active();self.face_leak()
        peer=CabinConsumer();peer.user=SimpleNamespace(pk=2)
        peer.runtime=SimpleNamespace(world=self.w,peers={})
        peer.actions,peer.action_results,peer.last_action_id=deque(),OrderedDict(),0
        out=[];peer.queue_event=out.append
        pkt={'type':'repair_hazard','runId':self.w.run_id,'actionId':1,'hazardId':'leak_1'}
        peer.flight_action(pkt,0);peer.flight_action(pkt,.1)
        self.assertTrue(out[-1]['ok']);self.assertEqual(out[-1],out[-2])
        peer.flight_action({**pkt,'hazardId':'other'},.2)
        self.assertEqual(out[-1]['code'],'ACTION_ID_REUSED')
        peer.flight_action({**pkt,'actionId':2,'extra':True},.3)
        self.assertEqual(out[-1]['code'],'BAD_PACKET')


@override_settings(ALLOWED_HOSTS=['testserver'],HUB_FLIGHT_V4_ENABLED=True)
class MaintenanceAccessTests(TestCase):
    def setUp(self):
        self.user=Pilot.objects.create_user(username='repair-test',password='unit-only fixture 34825!',must_change_password=False)
        self.client=client_for(self.user)

    def test_explicit_room_solo_briefing_ticket_and_legacy_rejection(self):
        self.assertContains(self.client.get(reverse('home')),'创建 P4 维修实验房')
        self.client.post(reverse('create'),{'game':'flight_maintenance'})
        room=Room.objects.get();self.assertEqual(room.game,'flight_maintenance')
        self.client.post(reverse('action',args=[room.pk,'ready']))
        self.client.post(reverse('action',args=[room.pk,'briefing']))
        self.assertEqual(self.client.post(reverse('cabin-ticket',args=[room.pk])).json()['protocol'],4)
        page=self.client.get(reverse('cabin',args=[room.pk]))
        self.assertContains(page,'"protocol": 4')
        self.assertContains(page,'"width": 5.0')
        self.assertEqual(self.client.get(reverse('cabin',args=[room.pk])+'?client=legacy').status_code,409)

    @override_settings(HUB_FLIGHT_V4_ENABLED=False)
    def test_disabled_mode_not_offered_or_created(self):
        self.assertNotContains(self.client.get(reverse('home')),'创建 P4 维修实验房')
        self.assertEqual(self.client.post(reverse('create'),{'game':'flight_maintenance'}).status_code,400)
