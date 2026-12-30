import test from 'node:test';
import assert from 'node:assert/strict';
import {computeFlightReadouts} from '../cabin3d/src/ui/FlightReadouts.js';
const state=(flight,phase='approach',width=50)=>({phase,route:{runwayWidthM:width},flight});
test('readouts show actual throttle, signed vertical speed and left/right metres',()=>{
 const s=state({throttle:.615,verticalSpeedMps:-6.5,lateralOffsetM:-12.2});const before=JSON.stringify(s);
 assert.deepEqual(computeFlightReadouts(s),{throttle:{text:'62%',tone:''},verticalSpeed:{text:'-6.5 m/s',tone:'danger'},lateral:{text:'左 12.2 m',tone:'warn'}});
 const positive=computeFlightReadouts(state({throttle:1,verticalSpeedMps:24,lateralOffsetM:2.9},'takeoff'));
 assert.equal(positive.throttle.text,'100%');assert.equal(positive.verticalSpeed.text,'+24.0 m/s');assert.equal(positive.lateral.text,'右 2.9 m');
 assert.equal(JSON.stringify(s),before);
});
test('missing and invalid values remain unknown, while legitimate zero is visible',()=>{
 for(const f of [{},{throttle:'0.5',verticalSpeedMps:NaN,lateralOffsetM:Infinity},{throttle:2,verticalSpeedMps:null,lateralOffsetM:null}]){
  assert.deepEqual(Object.values(computeFlightReadouts(state(f))).map(x=>x.text),['—','—','—']);
 }
 const r=computeFlightReadouts(state({throttle:0,verticalSpeedMps:-.03,lateralOffsetM:-.01},'boarding'));
 assert.equal(r.throttle.text,'0%');assert.equal(r.verticalSpeed.text,'0.0 m/s');assert.equal(r.lateral.text,'中线 0.0 m');
});
test('lateral reference uses the server runway width, never an invented fixed boundary',()=>{
 assert.equal(computeFlightReadouts(state({lateralOffsetM:25})).lateral.tone,'warn');
 assert.equal(computeFlightReadouts(state({lateralOffsetM:25.1})).lateral.tone,'danger');
 assert.equal(computeFlightReadouts(state({lateralOffsetM:12},'approach',20)).lateral.tone,'danger');
 assert.equal(computeFlightReadouts(state({lateralOffsetM:26},'approach',null)).lateral.tone,'warn');
});
