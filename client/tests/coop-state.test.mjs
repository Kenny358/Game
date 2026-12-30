import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {normalizeCoopState} from '../cabin3d/src/net/CoopState.js';
import {normalizeFlightState} from '../cabin3d/src/net/FlightState.js';
import {flightInteraction} from '../cabin3d/src/net/FlightInteraction.js';
import contract from '../../docs/flight-coop.contract.json' with {type:'json'};
const fixture=name=>JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-coop/${name}.json`,import.meta.url)));
const layout=JSON.parse(fs.readFileSync(new URL('../../docs/flight-v2.contract.json',import.meta.url))).layout;

test('all protocol 3 fixtures validate without altering the frozen driving adapter',()=>{
  const files=fs.readdirSync(new URL('./fixtures/flight-coop/',import.meta.url));assert.equal(files.length,13);
  for(const f of files){const raw=fixture(f.replace('.json','')),before=JSON.stringify(raw),s=normalizeCoopState(raw);
    assert.equal(JSON.stringify(raw),before);assert.equal(s.protocol,3);assert.equal(s.capabilities.revision,contract.revision);
    assert.throws(()=>normalizeFlightState(raw));
  }
  const old=JSON.parse(fs.readFileSync(new URL('./fixtures/flight-v2/cruise.json',import.meta.url)));
  assert.equal(normalizeFlightState(old).protocol,2);assert.throws(()=>normalizeCoopState(old));
});

test('reject forged ownership, duplicate inventory, missing revision and inconsistent orders',()=>{
  for(const change of [
    s=>s.capabilities.revision='flight-v2.0',s=>s.capabilities.meals=false,
    s=>s.items[0].owner=999,s=>s.items[0].location='microwave',s=>s.items[0].id=s.items[1].id,
    s=>s.service.completed=2,s=>s.flight.targetServeCount=3,s=>s.passengers[0].served=true,
    s=>s.items.push({...s.items[0],id:'extra'})]){
    const s=fixture('cruise');change(s);assert.throws(()=>normalizeCoopState(s));
  }
});

test('oven occupancy and server heat progress must agree',()=>{
  const ready=normalizeCoopState(fixture('ready'));
  assert.equal(ready.microwave.remainingSec,0);assert.equal(ready.microwave.durationSec,10);
  assert.equal(ready.items.find(i=>i.id===ready.microwave.itemId).heated,true);
  for(const change of [s=>s.microwave.remainingSec=9,s=>s.microwave.itemId='meal_2',s=>s.microwave.timer=NaN,s=>s.microwave.durationSec=7]){
    const s=fixture('cooking');change(s);assert.throws(()=>normalizeCoopState(s));
  }
});

test('cold, hot and served items and passenger rendering are authority derived',()=>{
  const cold=normalizeCoopState(fixture('cold-held'));assert.equal(cold.items.find(i=>i.id==='meal_1').kind,'frozen_meal');
  const hot=normalizeCoopState(fixture('hot-held'));assert.equal(hot.items.find(i=>i.id==='meal_1').kind,'hot_meal');
  const done=normalizeCoopState(fixture('served-two'));assert.equal(done.flight.servedCount,2);
  assert.ok(done.passengers.every(p=>p.bubbleText.includes('已送达')&&p.need===null));
  assert.ok(done.passengers.every(p=>p.bounceY===0&&p.buckled));
});

test('center targeting exposes oven and passenger actions only in the experiment',()=>{
  const s=normalizeCoopState(fixture('cruise')),p=s.players.find(p=>p.id===202);
  p.x=0;p.z=5.32;p.yaw=-Math.PI/2;p.pitch=Math.atan2(1.22-1.56,1.28);
  assert.equal(flightInteraction(s,202,layout)?.type,'microwave');
  const ovenId=s.items.find(i=>i.id==='meal_1');ovenId.location='microwave';ovenId.owner=null;p.held=null;
  assert.notEqual(flightInteraction(s,202,layout)?.type,'grab');
  p.x=0;p.z=.1;p.pitch=Math.atan2(1.18-1.56,.91);p.held='meal_1';
  const target=flightInteraction(s,202,layout);assert.equal(target.type,'serve_passenger');assert.equal(target.targetId,'pax_1');
  s.service.window='closed';assert.notEqual(flightInteraction(s,202,layout)?.type,'serve_passenger');
  s.protocol=2;s.capabilities.meals=false;s.flight.serviceEnabled=false;
  assert.notEqual(flightInteraction(s,202,layout)?.type,'serve_passenger');
});
