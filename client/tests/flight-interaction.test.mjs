import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { flightInteraction, flightGiveHint } from '../cabin3d/src/net/FlightInteraction.js';
const read=()=>JSON.parse(fs.readFileSync(new URL('./fixtures/flight-v2/boarding.json',import.meta.url)));
test('flight seat targeting respects bulkhead occlusion and hands; E does not become a hidden meal action',()=>{
 const s=read(),self=s.players[0], id=self.id;
 const layout={stations:{pilotSeat:{x:-.42,y:.95,z:-6.15,reach:1.95}},colliders:[{x:-1.21,z:-5.35,width:1.38,depth:.24,height:2.65}]};
 Object.assign(self,{x:-1.21,z:-4.9,yaw:-.56,pitch:-.4,held:null,piloting:false});s.flight.pilotId=null;s.items=[];
 assert.equal(flightInteraction(s,id,layout,null),null);
 Object.assign(self,{x:0,z:-4.9,yaw:.324,pitch:-.433});
 assert.equal(flightInteraction(s,id,layout,null)?.type,'enter_cockpit');
 self.held='cup';assert.equal(flightInteraction(s,id,layout,null),null);
});
test('one aimed item determines action; give excludes the occupied pilot seat',()=>{
 const s=read(),self=s.players[0],id=self.id;Object.assign(self,{x:0,z:0,yaw:0,pitch:-.4,held:null,piloting:false});
 s.items=[{id:'near-left',name:'Left',x:-.2,y:1.02,z:-1.3,owner:null},{id:'center',name:'Center',x:0,y:1.02,z:-1.3,owner:null}];
 const hint=flightInteraction(s,id,{stations:{},colliders:[]},null);assert.equal(hint.item,'center');
 self.held='center';s.players.push({id:999,x:0,z:-1,connected:true,held:null,piloting:true,name:'Pilot'});assert.equal(flightGiveHint(s,id),null);
 s.players.at(-1).piloting=false;assert.equal(flightGiveHint(s,id)?.target,999);
});
