import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {normalizeMaintenanceState,validateMaintenanceLayout} from '../cabin3d/src/net/MaintenanceState.js';
import {normalizeFlightState} from '../cabin3d/src/net/FlightState.js';
import {normalizeCoopState} from '../cabin3d/src/net/CoopState.js';
import {flightInteraction} from '../cabin3d/src/net/FlightInteraction.js';
import {SocketTransport} from '../cabin3d/src/net/SocketTransport.js';
import {InputController} from '../cabin3d/src/input/InputController.js';
import {getCockpitButtonSpecs,COCKPIT_BUTTON_SPECS} from '../cabin3d/src/render/Targeting.js';
import contract from '../../docs/flight-maintenance.contract.json' with {type:'json'};
const fixture=n=>JSON.parse(fs.readFileSync(new URL(`./fixtures/flight-maintenance/${n}.json`,import.meta.url),'utf8'));
const layout=JSON.parse(fs.readFileSync(new URL('./fixtures/flight-maintenance-layout.json',import.meta.url),'utf8'));

test('14 authoritative maintenance fixtures validate with the independent revision',()=>{
 const names=fs.readdirSync(new URL('./fixtures/flight-maintenance/',import.meta.url));assert.equal(names.length,14);
 for(const name of names){const raw=fixture(name.replace('.json',''));const s=normalizeMaintenanceState(raw);
  assert.equal(s.protocol,4);assert.deepEqual(s.maintenance,raw.maintenance);assert.deepEqual(s.flight.report,raw.flight.report);
  assert.equal(s.capabilities.meals,false);assert.equal(s.items.length,6);
 }
});

test('P4 rejects candidate revision, unbounded values and contradictory authority',()=>{
 const cases=[s=>s.capabilities.revision='flight-full-v1.0',s=>s.capabilities.actions.push('slap'),
  s=>s.maintenance.cruiseSec=NaN,s=>s.maintenance.repaired=1,s=>s.hazards[0].x=Infinity,
  s=>s.hazards[0].tool='mop',s=>s.hazards=[],s=>s.flight.hazardsTotal=0,s=>s.route.skyTheme='storm',
  s=>s.items[0].owner=202,s=>s.items.push(s.items[0]),s=>s.players[1].held='wrench',
  s=>s.players[0].piloting=false,s=>s.capabilities.jump=true];
 for(const change of cases){const s=fixture('leak-active');change(s);assert.throws(()=>normalizeMaintenanceState(s));}
 const s=fixture('repaired-debrief');s.flight.report.hazardsFixed=0;assert.throws(()=>normalizeMaintenanceState(s));
});

test('V2 and V3 adapters do not accept the maintenance wire protocol',()=>{
 const s=fixture('boarding');assert.throws(()=>normalizeFlightState(s));assert.throws(()=>normalizeCoopState(s));
 assert.throws(()=>new SocketTransport({self:101,protocol:4,mode:'cloud-training'},{}));
 assert.deepEqual(getCockpitButtonSpecs(s.capabilities.actions).map(x=>x.actionType),['toggle_gear','toggle_autopilot']);
 assert.equal(COCKPIT_BUTTON_SPECS.length,4);
 assert.equal(validateMaintenanceLayout(layout),layout);
 assert.throws(()=>validateMaintenanceLayout({...layout,width:3.8}));
});

test('repair ray target uses actual tool, phase and authoritative pause',()=>{
 const s=normalizeMaintenanceState(fixture('repair-ready'));
 Object.assign(s.players.find(p=>p.id===202),{x:.55,z:3.5,yaw:0,pitch:Math.atan2(.6-1.56,.75)});
 const h=flightInteraction(s,202,layout);assert.equal(h.type,'repair_hazard');assert.equal(h.hazardId,'leak_1');assert.match(h.label,/用扳手修复/);
 s.players.find(p=>p.id===202).held=null;assert.match(flightInteraction(s,202,layout).label,/先拿维修扳手/);
 s.flight.paused=true;assert.notEqual(flightInteraction(s,202,layout)?.type,'repair_hazard');
 s.flight.paused=false;s.phase='debrief';assert.equal(flightInteraction(s,202,layout),null);
});

class Sock{
 static OPEN=1;static instances=[];
 constructor(){this.readyState=0;this.bufferedAmount=0;this.sent=[];Sock.instances.push(this);}
 send(s){this.sent.push(JSON.parse(s));}open(){this.readyState=1;this.onopen?.();}
 receive(s){this.onmessage?.({data:JSON.stringify(s)});}close(){this.readyState=3;queueMicrotask(()=>this.onclose?.());}
}
test('P4 handshake, exact input/action and run reset preserve existing transport rules',async()=>{
 globalThis.document={querySelector:()=>({value:'unit-csrf'})};globalThis.location={protocol:'http:',host:'127.0.0.1:8000'};
 globalThis.WebSocket=Sock;globalThis.fetch=async()=>({ok:true,json:async()=>({protocol:4,ticket:'unit-ticket'})});
 const t=new SocketTransport({self:202,protocol:4,mode:'cloud-flight',ticketUrl:'/ticket/',socketPath:'/socket/',code:'UNIT'},{});
 const pending=t.connect();await new Promise(setImmediate);const sock=Sock.instances.at(-1);sock.open();
 sock.receive({type:'welcome',protocol:4,self:202,layout,state:fixture('repair-ready')});await pending;
 try{
  assert.equal(sock.sent[0].protocol,4);
  assert.equal(t.sendInput({seq:1,jump:true,pilotBoost:true}),true);
  assert.deepEqual(Object.keys(sock.sent.at(-1)).sort(),contract.inputFields);
  assert.equal(t.sendAction({type:'slap'}),false);assert.equal(t.sendAction({type:'throw',charge:1}),false);
  assert.equal(t.sendAction({type:'repair_hazard',hazardId:'leak_1',label:'UI only'}),true);
  assert.deepEqual(Object.keys(sock.sent.at(-1)).sort(),contract.actions.repair_hazard.fields);
  const next=fixture('restarted');t._acceptState(next);assert.equal(t.pendingActions.size,0);assert.equal(t.lastSnapshot.runId,next.runId);
 }finally{t.disconnect();}
});

test('network permission gate keeps R/B/throw/jump disabled in all old and maintenance rooms',()=>{
 const target=()=>{const m=new Map();return{addEventListener:(k,f)=>{if(!m.has(k))m.set(k,new Set());m.get(k).add(f);},removeEventListener:(k,f)=>m.get(k)?.delete(f),dispatch:(k,e)=>{for(const f of m.get(k)||[])f(e);}};};
 const win=target(),doc={...target(),hidden:false},canvas={...target(),requestPointerLock(){}};
 globalThis.window=win;globalThis.document=doc;const calls=[];
 const input=new InputController(canvas,{onSlap:()=>calls.push('slap'),onSeatbelt:()=>calls.push('seatbelt'),onThrow:()=>calls.push('throw'),onDrop:()=>calls.push('drop'),onGear:()=>calls.push('gear')});
 try{
  for(const mode of ['cloud-training','cloud-flight']){
   input.setMode(mode);input.setActionPermissions(Object.keys(contract.actions));input.setEnabled(true);
   for(const code of ['KeyR','KeyB','Space'])win.dispatch('keydown',{code,repeat:false,preventDefault(){}});
   canvas.dispatch('mousedown',{button:2,preventDefault(){}});win.dispatch('mouseup',{button:2});
   assert.deepEqual(calls.splice(0),['drop']);assert.equal(input.getThrowCharge(),0);
   assert.equal(Object.hasOwn(input.sampleInput(false),'jump'),false);
   win.dispatch('blur',{});assert.equal(input.keys.size,0);
  }
  input.setMode('cloud-flight');input.setActionPermissions([]);
  win.dispatch('keydown',{code:'KeyL'});assert.deepEqual(calls,[]);
  input.setMode('local');win.dispatch('keydown',{code:'KeyR'});assert.deepEqual(calls,['slap']);
 }finally{input.dispose();}
});
