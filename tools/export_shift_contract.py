"""Explicit fixture setup only; live acceptance uses ordinary HTTP/WS and server clock."""
import json,math,sys
from pathlib import Path
P=Path(__file__).absolute().parents[1];sys.path.insert(0,str(P))
from cabin.shift_world import ShiftWorld,public_shift_layout

def generate():
    samples={};now=0.;aid=0
    def base():
        w=ShiftWorld(101)
        for i,n in ((101,'机长（样例）'),(202,'厨师（样例）'),(303,'机务（样例）')):w.attach(i,n,0)
        return w
    def save(name,w):samples[name]=w.snapshot()
    def act(w,who,kind,**fields):
        nonlocal aid;aid+=1
        r=w.action(who,{'type':kind,'runId':w.run_id,'actionId':aid,**fields});assert r['ok'],r
    def grab(w,who,item):
        it=w.items[item];p=w.players[who];p.x,p.z,p.yaw=0,it['z'],-math.pi/2 if it['x']>0 else math.pi/2
        act(w,who,'grab',item=item)
    def kitchen(w):w.players[202].x,w.players[202].z,w.players[202].yaw=0,5.32,-math.pi/2
    def cruise(w):
        w.flight.phase='cruise';w.flight.altitude=600;w.flight.speed=75;w.flight.throttle=.8;w.flight.autopilot=True;w.flight.door_open=False
        w.pilot_id=101;w.players[101].x,w.players[101].z=-.42,-6.15
    def steps(w,n):
        nonlocal now
        for _ in range(n):
            now+=.05;w.players[101].input_at=now;w.step(now)
    def serve(w,who,target):
        p=w.players[who];t=w.passengers[target];p.x,p.z,p.yaw=0,t['z'],-math.pi/2 if t['x']>0 else math.pi/2
        act(w,who,'serve_passenger',targetId=target)
    w=base();save('boarding',w);grab(w,202,'meal_1');save('cold-held',w)
    cruise(w);kitchen(w);act(w,202,'microwave');steps(w,40);save('cooking',w)
    w.detach(101,now);steps(w,5);save('paused',w);w.attach(101,'机长（样例）',now)
    steps(w,160);save('leak-ready',w)
    grab(w,303,'wrench');p=w.players[303];p.x,p.z,p.yaw,p.pitch=.55,3.5,0,math.atan2(-.96,.75);save('repair-ready',w)
    act(w,303,'repair_hazard',hazardId='leak_1');save('repaired',w)
    act(w,303,'drop');save('tool-dropped',w)
    kitchen(w);act(w,202,'microwave');save('hot-held',w)
    w.detach(202,now);save('held-disconnected',w);w.attach(202,'厨师（样例）',now)
    p,q=w.players[202],w.players[303];p.x,p.z,p.yaw=0,4.4,0;q.x,q.z=0,3.4
    act(w,202,'give',target=303);save('handoff',w);serve(w,303,'pax_1');save('served-one',w)
    grab(w,202,'meal_2');kitchen(w);act(w,202,'microwave');steps(w,200);act(w,202,'microwave');serve(w,202,'pax_2');save('all-tasks-done',w)
    w.flight.phase='approach';steps(w,1);save('approach',w)
    w.flight.runway_pos=350;w.flight.finish('runway');w.pilot_id=None;save('complete-debrief',w)
    act(w,101,'restart_flight');save('restarted',w)
    w=base();w.flight.finish('runway');save('incomplete-debrief',w)
    w=base();cruise(w);steps(w,200);w.flight.finish('water');w.pilot_id=None;save('failed-debrief',w)
    w=base();grab(w,202,'meal_1');cruise(w);kitchen(w);act(w,202,'microwave');steps(w,40)
    w.flight.phase='approach';steps(w,1);save('closed-cooking',w)
    w.flight.phase='cruise';w.flight.go_arounds=1;steps(w,1);save('go-around-closed',w)
    return samples

if __name__=='__main__':
    out=P/'client/tests/fixtures/flight-shift';out.mkdir(parents=True,exist_ok=True)
    states=generate()
    for n,s in states.items():(out/(n+'.json')).write_text(json.dumps(s,ensure_ascii=False,indent=2)+'\n')
    (out.parent/'flight-shift-layout.json').write_text(json.dumps(public_shift_layout(),indent=2)+'\n')
    print('Exported',len(states),'P5 authoritative state fixtures and layout')
