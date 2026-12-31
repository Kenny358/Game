import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {normalizeShiftState,validateShiftLayout} from '../cabin3d/src/net/ShiftState.js';
import {normalizeFlightState} from '../cabin3d/src/net/FlightState.js';
import {normalizeCoopState} from '../cabin3d/src/net/CoopState.js';
import {normalizeMaintenanceState} from '../cabin3d/src/net/MaintenanceState.js';
import {SocketTransport} from '../cabin3d/src/net/SocketTransport.js';
import {flightInteraction} from '../cabin3d/src/net/FlightInteraction.js';
import {computeCoopMicrowaveVisual} from '../cabin3d/src/render/CoopCabin.js';
import {maintenancePresentation} from '../cabin3d/src/ui/MaintenancePresentation.js';
import {InputController} from '../cabin3d/src/input/InputController.js';
import contract from '../../docs/flight-shift.contract.json' with {type:'json'};
const fixture=n=>JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-shift/${n}.json`,import.meta.url)));
const layout=JSON.parse(fs.readFileSync(new URL('./fixtures/flight-shift-layout.json',import.meta.url)));

test('all 20 P5 authority states validate without changing frozen input',()=>{
 const files=fs.readdirSync(new URL('./fixtures/flight-shift/',import.meta.url));assert.equal(files.length,20);
 for(const file of files){const raw=fixture(file.replace('.json','')),before=JSON.stringify(raw),s=normalizeShiftState(raw);
  assert.equal(s.protocol,5);assert.equal(s.capabilities.meals,true);assert.equal(s.capabilities.maintenance,true);
  assert.deepEqual(s.mission,raw.mission);assert.deepEqual(s.flight.report,raw.flight.report);assert.equal(JSON.stringify(raw),before);
 }
 assert.equal(fixture('complete-debrief').mission.state,'complete');assert.equal(fixture('incomplete-debrief').mission.state,'incomplete');assert.equal(fixture('failed-debrief').mission.state,'failed');
});

test('P5 rejects contradictory ownership, inventory, mission, geometry and capabilities',()=>{
 const changes=[s=>s.capabilities.revision='flight-maintenance-v1.0',s=>s.capabilities.actions.push('slap'),s=>s.players.push({...s.players[0],id:404}),
  s=>s.items[0].id='parcel',s=>s.items[0].x=Infinity,s=>s.items[0].heated=true,s=>s.items[0].owner=202,
  s=>s.mission.served=2,s=>s.mission.state='complete',s=>s.mission.landed=true,s=>s.maintenance.cruiseSec=NaN,
  s=>s.hazards=[],s=>s.hazards[0].hullDps=99,s=>s.route.skyTheme='storm',s=>s.passengers[0].x=.91,
  s=>s.microwave.itemId='wrench',s=>s.flight.hull=-1,s=>s.flight.serviceEnabled=false];
 for(const change of changes){const s=fixture('leak-ready');change(s);assert.throws(()=>normalizeShiftState(s));}
 const end=fixture('complete-debrief');end.flight.report.missionComplete=false;assert.throws(()=>normalizeShiftState(end));
});

test('old adapters remain version-bound and P5 layout is independently checked',()=>{
 const s=fixture('boarding');for(const normal of [normalizeFlightState,normalizeCoopState,normalizeMaintenanceState])assert.throws(()=>normal(s));
 assert.equal(validateShiftLayout(layout),layout);assert.throws(()=>validateShiftLayout({...layout,height:4}));
 assert.throws(()=>validateShiftLayout({...layout,spawns:[...layout.spawns,[0,0]]}));
 assert.throws(()=>new SocketTransport({self:202,protocol:5,mode:'cloud-training'},{}));
});

class Sock{static OPEN=1;static instances=[];constructor(){this.readyState=0;this.bufferedAmount=0;this.sent=[];Sock.instances.push(this);}send(s){this.sent.push(JSON.parse(s));}open(){this.readyState=1;this.onopen?.();}receive(s){this.onmessage?.({data:JSON.stringify(s)});}close(){this.readyState=3;queueMicrotask(()=>this.onclose?.());}}
test('P5 handshake, exact 11 input fields and all three task actions are gated',async()=>{
 globalThis.document={querySelector:()=>({value:'unit-csrf'})};globalThis.location={protocol:'http:',host:'127.0.0.1:8000'};globalThis.WebSocket=Sock;
 globalThis.fetch=async()=>({ok:true,json:async()=>({protocol:5,ticket:'unit-ticket'})});
 const t=new SocketTransport({self:202,protocol:5,mode:'cloud-flight',ticketUrl:'/ticket/',socketPath:'/socket/',code:'UNIT'},{});
 const pending=t.connect();await new Promise(setImmediate);const sock=Sock.instances.at(-1);sock.open();sock.receive({type:'welcome',protocol:5,self:202,layout,state:fixture('leak-ready')});await pending;
 try{
  assert.equal(t.sendInput({seq:1,jump:true,pilotBoost:true}),true);assert.deepEqual(Object.keys(sock.sent.at(-1)).sort(),contract.inputFields);
  for(const action of [{type:'microwave'},{type:'serve_passenger',targetId:'pax_1'},{type:'repair_hazard',hazardId:'leak_1'}]){
   assert.equal(t.sendAction({...action,label:'UI only'}),true);assert.deepEqual(Object.keys(sock.sent.at(-1)).sort(),contract.actions[action.type].fields);
  }
  assert.equal(t.sendAction({type:'slap'}),false);assert.equal(t.sendAction({type:'throw'}),false);
  t._acceptState(fixture('restarted'));assert.equal(t.pendingActions.size,0);
 }finally{t.disconnect();}
});

test('combined repair/meal targeting and world cues follow real pause and task state',()=>{
 const repair=normalizeShiftState(fixture('repair-ready'));assert.equal(flightInteraction(repair,303,layout).type,'repair_hazard');
 repair.flight.paused=true;assert.notEqual(flightInteraction(repair,303,layout)?.type,'repair_hazard');
 const cooking=normalizeShiftState(fixture('cooking')),p=cooking.players.find(p=>p.id===202);p.pitch=Math.atan2(1.22-1.56,1.8);
 assert.match(flightInteraction(cooking,202,layout).label,/加热中/);assert.equal(computeCoopMicrowaveVisual(cooking).visible,true);
 const paused=normalizeShiftState(fixture('paused'));assert.match(computeCoopMicrowaveVisual(paused).title,/暂停/);
 const done=normalizeShiftState(fixture('all-tasks-done'));assert.equal(maintenancePresentation(done,303).leak,null);
});

test('P5 permissions do not enable slap, throw, jump or extra pilot axes',()=>{
 const target=()=>{const m=new Map();return{addEventListener:(k,f)=>{if(!m.has(k))m.set(k,new Set());m.get(k).add(f);},removeEventListener:(k,f)=>m.get(k)?.delete(f),dispatch:(k,e)=>{for(const f of m.get(k)||[])f(e);}};};
 const win=target(),doc={...target(),hidden:false},canvas={...target(),requestPointerLock(){}};globalThis.window=win;globalThis.document=doc;const calls=[];
 const input=new InputController(canvas,{onSlap:()=>calls.push('slap'),onThrow:()=>calls.push('throw'),onDrop:()=>calls.push('drop')});
 try{input.setMode('cloud-flight');input.setActionPermissions(Object.keys(contract.actions));input.setEnabled(true);
  for(const code of ['KeyR','KeyB','Space'])win.dispatch('keydown',{code,repeat:false,preventDefault(){}});
  canvas.dispatch('mousedown',{button:2,preventDefault(){}});win.dispatch('mouseup',{button:2});
  assert.deepEqual(calls,['drop']);assert.equal(Object.hasOwn(input.sampleInput(false),'jump'),false);
 }finally{input.dispose();}
});
