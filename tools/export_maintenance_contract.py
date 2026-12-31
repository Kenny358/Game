"""Export authority snapshots for unit/presentation tests, not live-flight acceptance.

Fixtures set explicit phase/position setup. Real acceptance uses ordinary HTTP/WS inputs.
"""
from pathlib import Path
import json
import math
import sys

P=Path(__file__).absolute().parents[1]
sys.path.insert(0,str(P))
from cabin.maintenance_world import MaintenanceWorld
from cabin.maintenance_layout import public_maintenance_layout

OUT=P/'client/tests/fixtures/flight-maintenance'
OUT.mkdir(parents=True,exist_ok=True)
def save(name,w):(OUT/(name+'.json')).write_text(json.dumps(w.snapshot(),ensure_ascii=False,indent=2)+'\n')
def base():
    w=MaintenanceWorld(101)
    for i,name in ((101,'机长（样例）'),(202,'机务（样例）'),(303,'接力员（样例）')):w.attach(i,name,0)
    return w
def grab(w):
    p=w.players[202];p.x,p.z,p.yaw=1,3.92,-math.pi/2
    assert w.action(202,{'type':'grab','runId':w.run_id,'actionId':1,'item':'wrench'})['ok']
def cruise(w):
    w.flight.phase='cruise';w.flight.altitude=600;w.flight.speed=75;w.flight.throttle=.8;w.flight.autopilot=True
    p=w.players[101];p.x,p.z=-.42,-6.15;w.pilot_id=101
def active(w):
    cruise(w)
    for i in range(200):
        t=(i+1)*.05;w.players[101].input_at=t;w.step(t)
    assert w.spawned==1

w=base();save('boarding',w)
grab(w);save('wrench-held',w)
p,q=w.players[202],w.players[303];p.x,p.z,p.yaw=.3,3.5,0;q.x,q.z=-.3,2.7
assert w.action(202,{'type':'give','runId':w.run_id,'actionId':2,'target':303})['ok'];save('handoff',w)
w=base();cruise(w);save('cruise-waiting',w)
active(w);save('leak-active',w)
w.step(12);save('leak-paused',w)
w.players[101].input_at=12.05;w.step(12.05);grab(w)
p=w.players[202];p.x,p.z,p.yaw=.55,3.5,0;p.pitch=-.9;save('repair-ready',w)
w.detach(202,12.1);save('held-disconnected',w);w.attach(202,'机务（样例）',12.2)
assert w.action(202,{'type':'repair_hazard','runId':w.run_id,'actionId':3,'hazardId':'leak_1'})['ok'];save('repaired',w)
w.flight.phase='approach';save('approach',w)
w.flight.runway_pos=350;w.flight.finish('runway');w.pilot_id=None;save('repaired-debrief',w)
w.action(101,{'type':'restart_flight','runId':w.run_id,'actionId':4});save('restarted',w)
w=base();active(w);w.flight.finish('water');w.pilot_id=None;save('failed-debrief',w)
w=base();grab(w);assert w.drop(w.players[202]);save('tool-dropped',w)
(P/'client/tests/fixtures/flight-maintenance-layout.json').write_text(json.dumps(public_maintenance_layout(),indent=2)+'\n')
print('Exported',len(list(OUT.glob('*.json'))),'authority state fixtures and layout.')
