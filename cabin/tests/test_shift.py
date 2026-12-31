import math
from collections import OrderedDict, deque
from types import SimpleNamespace
from django.test import SimpleTestCase, TestCase, override_settings
from django.urls import reverse
from cabin.shift_world import ShiftWorld, CONTRACT, public_shift_layout
from cabin.realtime import CabinConsumer
from lobby.models import Pilot, Room
from lobby.tests import client_for


class ShiftAuthorityTests(SimpleTestCase):
    def setUp(self):
        self.w=ShiftWorld(1)
        for i in (1,2,3):self.w.attach(i,f'crew{i}',0)
        self.now=0.;self.aid=0

    def act(self,who,kind,**fields):
        self.aid+=1
        return self.w.action(who,{'type':kind,'runId':self.w.run_id,'actionId':self.aid,**fields})

    def cruise(self):
        f=self.w.flight;f.phase='cruise';f.altitude=600;f.speed=75;f.autopilot=True

    def steps(self,n):
        for _ in range(n):self.now+=.05;self.w.step(self.now)

    def grab(self,item,who=2):
        it=self.w.items[item];p=self.w.players[who]
        p.x,p.z,p.yaw=0,it['z'],-math.pi/2 if it['x']>0 else math.pi/2
        self.assertTrue(self.act(who,'grab',item=item)['ok'])

    def kitchen(self,who=2):
        p=self.w.players[who];p.x,p.z,p.yaw=0,5.32,-math.pi/2

    def heat(self,item='meal_1'):
        self.grab(item);self.kitchen();self.assertTrue(self.act(2,'microwave')['ok'])
        self.steps(200);self.assertEqual(self.w.microwave['state'],'ready')
        self.assertTrue(self.act(2,'microwave')['ok'])

    def serve(self,target='pax_1',who=2):
        t=self.w.passengers[target];p=self.w.players[who]
        p.x,p.z,p.yaw=0,t['z'],-math.pi/2 if t['x']>0 else math.pi/2
        return self.act(who,'serve_passenger',targetId=target)

    def repair(self,who=3):
        self.grab('wrench',who);p=self.w.players[who];p.x,p.z,p.yaw=.55,3.5,0
        return self.act(who,'repair_hazard',hazardId='leak_1')

    def full_tasks(self):
        self.cruise();self.heat();self.assertTrue(self.serve()['ok'])
        self.assertTrue(self.repair()['ok'])
        self.heat('meal_2');self.assertTrue(self.serve('pax_2')['ok'])

    def test_contract_inventory_layout_and_three_player_limit(self):
        s=self.w.snapshot();self.assertEqual((s['protocol'],s['capabilities']['revision']),(5,'flight-shift-v1.0'))
        self.assertEqual(set(self.w.items),set(CONTRACT['inventory']))
        self.assertEqual(set(s['capabilities']['actions']),set(CONTRACT['actions']))
        self.assertEqual(len(public_shift_layout()['spawns']),3)
        with self.assertRaises(ValueError):self.w.attach(4,'fourth',0)
        self.assertEqual(self.w.attach(2,'crew2',1).id,2)

    def test_all_tasks_and_landing_required_for_complete(self):
        self.full_tasks();self.assertEqual(self.w.snapshot()['mission']['state'],'active')
        self.w.flight.finish('runway');s=self.w.snapshot()
        self.assertEqual(s['mission'],{'state':'complete','landed':True,'repaired':1,'served':2,'targetRepairs':1,'targetMeals':2})
        self.assertTrue(s['flight']['report']['missionComplete'])
        self.assertEqual(s['flight']['report']['servedCount'],2)
        self.assertEqual(s['flight']['report']['hazardsFixed'],1)

    def test_partial_runway_and_failed_flight_are_not_complete(self):
        self.w.flight.finish('runway');s=self.w.snapshot();self.assertEqual(s['mission']['state'],'incomplete')
        self.assertFalse(s['flight']['report']['missionComplete'])
        self.assertTrue(self.act(1,'restart_flight')['ok']);self.full_tasks();self.w.flight.finish('water')
        s=self.w.snapshot();self.assertEqual(s['mission']['state'],'failed');self.assertFalse(s['flight']['report']['missionComplete'])
        self.assertEqual(s['flight']['report']['grade'],'F')

    def test_pause_freezes_heating_fault_trigger_and_damage_together(self):
        self.cruise();self.grab('meal_1');self.kitchen();self.act(2,'microwave');self.steps(40)
        self.w.pilot_id=1;self.w.players[1].input_at=-10;self.steps(1)
        before=(self.w.microwave['timer'],self.w.cruise_sec,self.w.flight.hull)
        self.steps(220);self.assertEqual(before,(self.w.microwave['timer'],self.w.cruise_sec,self.w.flight.hull))
        self.assertEqual(self.act(2,'microwave')['code'],'SERVICE_PAUSED')
        self.w.pilot_id=None;self.steps(160);self.assertEqual(self.w.microwave['state'],'ready');self.assertEqual(self.w.spawned,1)
        self.w.pilot_id=1;self.steps(1);hp=self.w.flight.hull;self.steps(40);self.assertEqual(hp,self.w.flight.hull)

    def test_first_approach_latches_service_closed_after_go_around(self):
        self.cruise();self.grab('meal_1');self.kitchen();self.act(2,'microwave');self.steps(40)
        self.w.flight.phase='approach';self.steps(1);timer=self.w.microwave['timer']
        self.w.flight.phase='cruise';self.w.flight.go_arounds=1;self.steps(220)
        self.assertEqual(self.w.service_window(),'closed');self.assertEqual(self.w.microwave['timer'],timer)
        self.assertEqual(self.serve()['code'],'SERVICE_CLOSED')
        self.w.flight.finish('runway');self.assertEqual(self.w.snapshot()['mission']['state'],'incomplete')

    def test_ready_retrieval_allowed_after_window_but_not_while_paused(self):
        self.cruise();self.grab('meal_1');self.kitchen();self.act(2,'microwave');self.steps(200)
        self.w.flight.phase='approach';self.w.pilot_id=1;self.w.players[1].input_at=self.now;self.steps(1)
        self.assertTrue(self.act(2,'microwave')['ok']);self.assertEqual(self.w.players[2].held,'meal_1')
        self.assertEqual(self.serve()['code'],'SERVICE_CLOSED')

    def test_meal_race_handoff_reconnect_and_safe_expiry(self):
        self.cruise();self.heat();p,q=self.w.players[2],self.w.players[3]
        p.x,p.z,p.yaw=0,4.4,0;q.x,q.z=0,3.4
        self.assertTrue(self.act(2,'give',target=3)['ok'])
        self.assertEqual(self.act(2,'grab',item='meal_1')['code'],'ITEM_TAKEN')
        self.w.detach(3,1);self.w.attach(3,'crew3',5);self.assertEqual(self.w.players[3].held,'meal_1')
        self.w.detach(3,6);self.w.step(16.1);it=self.w.items['meal_1']
        self.assertTrue(it['heated']);self.assertEqual((it['owner'],it['location']),(None,'world'))

    def test_exact_fields_old_run_and_pilot_guards(self):
        self.cruise();self.w.pilot_id=2
        for kind,fields in [('microwave',{}),('serve_passenger',{'targetId':'pax_1'}),('repair_hazard',{'hazardId':'leak_1'})]:
            self.assertEqual(self.act(2,kind,**fields)['code'],'WRONG_PHASE')
        self.assertEqual(self.w.action(3,{'type':'microwave','runId':'0'*32,'actionId':10})['code'],'STALE_RUN')
        self.assertEqual(self.act(3,'microwave',extra=True)['code'],'BAD_PACKET')
        for kind in ('slap','throw','use_tool','jump'):self.assertEqual(self.act(3,kind)['code'],'BAD_PACKET')
        packet={'type':'input','runId':self.w.run_id,'seq':1,'yaw':0,'pitch':0,'forward':0,'strafe':0,'pilotThrottle':0,'pilotPitch':0,'pilotRoll':0,'pilotBrake':False,'jump':True}
        self.assertFalse(self.w.input(3,packet))

    def test_microwave_range_occlusion_preflight_and_wrong_item(self):
        self.grab('meal_1');self.kitchen();self.assertEqual(self.act(2,'microwave')['code'],'SERVICE_NOT_OPEN')
        self.cruise();self.w.players[2].z=0;self.assertEqual(self.act(2,'microwave')['code'],'OUT_OF_REACH')
        self.kitchen();self.w.colliders=[{'x':.7,'z':5.32,'width':.2,'depth':2,'height':2.65}]
        self.assertEqual(self.act(2,'microwave')['code'],'BLOCKED')

    def test_cold_and_duplicate_serving_and_wrong_repair_tool(self):
        self.cruise();self.grab('meal_1');self.assertEqual(self.serve()['code'],'NOT_HOT')
        self.kitchen();self.act(2,'microwave');self.steps(200);self.act(2,'microwave');self.assertTrue(self.serve()['ok'])
        self.assertEqual(self.serve()['code'],'ALREADY_SERVED')
        p=self.w.players[3];p.x,p.z,p.yaw=.55,3.5,0
        self.assertEqual(self.act(3,'repair_hazard',hazardId='leak_1')['code'],'WRONG_TOOL')
        self.assertTrue(self.repair()['ok']);self.assertEqual(self.act(3,'repair_hazard',hazardId='leak_1')['code'],'ALREADY_REPAIRED')

    def test_restart_resets_all_subsystems_and_invalidates_old_run(self):
        self.full_tasks();old=self.w.run_id;self.w.flight.finish('runway')
        self.assertEqual(self.act(2,'restart_flight')['code'],'NOT_HOST');self.assertTrue(self.act(1,'restart_flight')['ok'])
        s=self.w.snapshot();self.assertNotEqual(s['runId'],old);self.assertEqual(s['mission']['state'],'preflight')
        self.assertFalse(self.w.service_closed);self.assertEqual(s['service']['completed'],0);self.assertEqual(s['maintenance']['spawned'],0)
        self.assertTrue(all(i['owner'] is None and i['location']=='world' and not i['heated'] for i in s['items']))
        self.assertEqual(self.w.action(2,{'type':'microwave','runId':old,'actionId':999})['code'],'STALE_RUN')

    def test_action_cache_exact_retries_and_cross_action_id_reuse(self):
        self.cruise();self.grab('meal_1');self.kitchen()
        peer=CabinConsumer();peer.user=SimpleNamespace(pk=2);peer.runtime=SimpleNamespace(world=self.w,peers={})
        peer.actions,peer.action_results,peer.last_action_id=deque(),OrderedDict(),0
        out=[];peer.queue_event=out.append
        pkt={'type':'microwave','runId':self.w.run_id,'actionId':1};peer.flight_action(pkt,0);peer.flight_action(pkt,.1)
        self.assertTrue(out[-1]['ok']);self.assertEqual(out[-1],out[-2]);self.assertEqual(self.w.microwave['state'],'cooking')
        peer.flight_action({**pkt,'type':'repair_hazard','hazardId':'leak_1'},.2);self.assertEqual(out[-1]['code'],'ACTION_ID_REUSED')


@override_settings(ALLOWED_HOSTS=['testserver'],HUB_FLIGHT_V5_ENABLED=True)
class ShiftAccessTests(TestCase):
    def setUp(self):
        self.user=Pilot.objects.create_user(username='shift-host',password='unit-only shift fixture 2748!',must_change_password=False)
        self.client=client_for(self.user)

    def test_solo_practice_entry_ticket_and_configuration(self):
        self.assertContains(self.client.get(reverse('home')),'创建 P5 合作短航班')
        self.client.post(reverse('create'),{'game':'flight_shift'});room=Room.objects.get()
        self.client.post(reverse('action',args=[room.pk,'ready']));self.client.post(reverse('action',args=[room.pk,'briefing']))
        self.assertEqual(self.client.post(reverse('cabin-ticket',args=[room.pk])).json()['protocol'],5)
        page=self.client.get(reverse('cabin',args=[room.pk]));self.assertContains(page,'"protocol": 5');self.assertContains(page,'"maxPlayers": 3')
        self.assertEqual(self.client.get(reverse('cabin',args=[room.pk])+'?client=legacy').status_code,409)

    def test_room_admission_caps_only_new_room_at_three(self):
        self.client.post(reverse('create'),{'game':'flight_shift'});room=Room.objects.get()
        for i in (2,3,4):
            u=Pilot.objects.create_user(username=f'shift-{i}',must_change_password=False)
            response=client_for(u).post(reverse('join'),{'code':room.code})
            self.assertEqual(response.status_code,404 if i==4 else 302)
        self.assertEqual(room.seats.count(),3)

    @override_settings(HUB_FLIGHT_V5_ENABLED=False)
    def test_disabled_room_not_offered_or_created(self):
        self.assertNotContains(self.client.get(reverse('home')),'创建 P5 合作短航班')
        self.assertEqual(self.client.post(reverse('create'),{'game':'flight_shift'}).status_code,400)
