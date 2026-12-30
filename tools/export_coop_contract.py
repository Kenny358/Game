"""Protocol-3 examples from the actual authority; stage setup is fixture-only."""
from pathlib import Path
import json
import math
import sys
ROOT = Path(__file__).absolute().parent.parent
sys.path.insert(0, str(ROOT))
from cabin.coop_world import CoopWorld


def generate():
    w=CoopWorld(101);w.epoch="coop-fixture-epoch";w.run_id="3"*32
    a=w.attach(101,"机长（样例）",0);b=w.attach(202,"厨师（样例）",0);c=w.attach(303,"接力员（样例）",0)
    now=0.0;ids={101:0,202:0,303:0};samples={"boarding":w.snapshot()}
    def act(who,kind,**fields):
        ids[who]+=1
        result=w.action(who,{"type":kind,"runId":w.run_id,"actionId":ids[who],**fields})
        assert result["ok"],result
    def kitchen():b.x,b.z,b.yaw=0,5.3,-math.pi/2
    def steps(count):
        nonlocal now
        for _ in range(count):
            now+=.05;a.input_at=now;w.step(now)
    kitchen();act(202,"grab",item="meal_1");samples["cold-held"]=w.snapshot()
    # Only export fixtures use direct stage setup; WS acceptance flies normally.
    w.flight.phase="cruise";w.flight.altitude=600;w.flight.speed=90;w.flight.autopilot=True;w.flight.door_open=False
    w.pilot_id=101;a.x,a.z=-.42,-6.15
    samples["cruise"]=w.snapshot();act(202,"microwave");steps(40);samples["cooking"]=w.snapshot()
    w.detach(101,now);steps(20);samples["paused"]=w.snapshot();w.attach(101,"机长（样例）",now)
    steps(160);samples["ready"]=w.snapshot();act(202,"microwave");samples["hot-held"]=w.snapshot()
    b.x,b.z,b.yaw=0,4.4,0;c.x,c.z=0,3.4;act(202,"give",target=303);samples["handoff"]=w.snapshot()
    c.x,c.z,c.yaw=0,.1,-math.pi/2;act(303,"serve_passenger",targetId="pax_1");samples["served-one"]=w.snapshot()
    kitchen();b.yaw=math.pi/2;act(202,"grab",item="meal_2");kitchen();act(202,"microwave");steps(200);act(202,"microwave")
    b.x,b.z,b.yaw=0,-1.8,math.pi/2;act(202,"serve_passenger",targetId="pax_2");samples["served-two"]=w.snapshot()
    w.flight.phase="approach";steps(1);samples["closed"]=w.snapshot()
    w.flight.finish("crash");samples["debrief"]=w.snapshot();act(101,"restart_flight")
    w.run_id="4"*32;samples["restarted"]=w.snapshot()
    return samples


if __name__=="__main__":
    out=ROOT/"client/tests/fixtures/flight-coop";out.mkdir(exist_ok=True)
    for name,state in generate().items():
        (out/(name+".json")).write_text(json.dumps(state,ensure_ascii=False,indent=2)+"\n")
    print("Exported authority-generated protocol 3 examples (fixture stage setup only).")
