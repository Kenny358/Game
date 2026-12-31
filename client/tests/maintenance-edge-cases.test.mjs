import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import {cockpitStatus,maintenancePresentation} from '../cabin3d/src/ui/MaintenancePresentation.js';
import {createItemMesh} from '../cabin3d/src/render/ItemFactory.js';
import {disposeObject3D} from '../cabin3d/src/render/dispose.js';
const fixture=n=>JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-maintenance/${n}.json`,import.meta.url)));

test('all 14 frozen states drive presentation without mutation or fabricated leaks',()=>{
  for(const file of fs.readdirSync(new URL('./fixtures/flight-maintenance/',import.meta.url))){
    const s=fixture(file.replace('.json','')),before=JSON.stringify(s),view=maintenancePresentation(s,202);
    assert.equal(Boolean(view.leak),s.hazards.length>0);
    assert.equal(view.rows[0].right,`${s.maintenance.repaired} / 1`);
    if(s.phase==='debrief')assert.doesNotMatch(view.rows.map(r=>r.left+r.right).join(''),/\[E\]/);
    if(s.flight.paused||s.phase==='debrief'){
      if(view.leak){assert.equal(view.leak.animate,false);assert.doesNotMatch(view.leak.subtitle,/\[E\]/);}
      if(view.handHint)assert.doesNotMatch(view.handHint,/\[E\]/);
    }
    assert.equal(JSON.stringify(s),before);
    for(const protocol of [1,2,3])assert.equal(maintenancePresentation({...s,protocol},202),null);
  }
});

test('tool location and handoff guidance follow authoritative ownership including disconnect',()=>{
  const s=fixture('leak-active'),tool=s.items.find(i=>i.id==='wrench');
  assert.match(maintenancePresentation(s,202).rows[2].left,/右后工具台/);
  tool.y=.08;assert.match(maintenancePresentation(s,202).rows[2].left,/地面/);
  tool.owner=303;tool.location='held';const peer=s.players.find(p=>p.id===303);peer.held='wrench';
  assert.equal(maintenancePresentation(s,202).rows[2].right,peer.name);
  assert.doesNotMatch(maintenancePresentation(s,202).leak.subtitle,/工具台/);
  peer.connected=false;assert.match(maintenancePresentation(s,202).rows[2].right,/离线/);
  const done=fixture('repaired');done.flight.paused=true;
  assert.match(maintenancePresentation(done,202).handHint,/已修复/);
});

test('reserved offline cockpit and debrief do not falsely advertise a vacant seat',()=>{
  const s=fixture('leak-active'),p=s.players.find(p=>p.id===s.flight.pilotId);
  p.connected=false;s.flight.paused=true;s.flight.pauseReason='pilot_disconnected';
  assert.match(cockpitStatus(s).right,/离线/);assert.doesNotMatch(cockpitStatus(s).right,/可接管|\[E\]/);
  const ended=fixture('repaired-debrief');assert.match(cockpitStatus(ended).right,/已结束/);
  assert.doesNotMatch(cockpitStatus(ended).right,/\[E\]|接管/);
  s.flight.pilotId=null;s.flight.paused=false;assert.match(cockpitStatus(s).right,/AP 巡航/);
  s.phase='approach';assert.doesNotMatch(cockpitStatus(s).right,/AP 巡航/);
});

test('wrench remains small enough for the frozen counter and owns disposable geometry',()=>{
  const g=createItemMesh('wrench');const size=new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());
  assert.ok(size.x<.35&&size.y<.15&&size.z<.65);
  let count=0,disposed=0;g.traverse(o=>{if(o.geometry){count++;o.geometry.addEventListener('dispose',()=>disposed++);}});
  disposeObject3D(g);assert.equal(disposed,count);
});
