// Protocol 3 validates its own state, then reuses unchanged V2 driving validation.
import {normalizeFlightState} from './FlightState.js';
export const COOP_REVISION='flight-coop-v1.0';
const fail=()=>{throw new Error('配餐实验协议不兼容，请刷新或返回机组室');};
const finite=v=>typeof v==='number'&&Number.isFinite(v);
export function normalizeCoopState(raw){
  if(raw?.protocol!==3||raw.capabilities?.revision!==COOP_REVISION||raw.capabilities.meals!==true
    ||raw.flight?.serviceEnabled!==true||raw.flight.targetServeCount!==2
    ||!Array.isArray(raw.items)||raw.items.length!==6||!Array.isArray(raw.passengers)||raw.passengers.length!==2
    ||!raw.service||!['preflight','open','paused','closed'].includes(raw.service.window)
    ||raw.service.ordersTotal!==2||!Number.isInteger(raw.service.completed)||raw.service.completed<0||raw.service.completed>2)fail();
  const state=normalizeFlightState({...raw,protocol:2});
  const players=new Map(state.players.map(p=>[p.id,p]));
  const ids=new Set();const meals=[];
  for(const item of state.items){
    if(typeof item.id!=='string'||ids.has(item.id)||!['world','held','microwave','served'].includes(item.location)
      ||typeof item.heated!=='boolean'||![item.x,item.y,item.z].every(finite)
      ||!(item.owner===null||players.has(item.owner))
      ||(item.location==='held'?(item.owner===null||players.get(item.owner)?.held!==item.id):item.owner!==null))fail();
    ids.add(item.id);
    if(['meal_1','meal_2'].includes(item.id)){
      if(item.kind!==(item.heated?'hot_meal':'meal'))fail();
      meals.push(item);
    }else if(['microwave','served'].includes(item.location)||item.heated)fail();
  }
  if(meals.length!==2||state.players.some(p=>p.held!==null&&!state.items.some(i=>i.id===p.held&&i.owner===p.id)))fail();
  const mw=raw.microwave;
  if(mw.durationSec!==10||!finite(mw.timer)||mw.timer<0||mw.timer>10||!finite(mw.remainingSec)||mw.remainingSec<0||mw.remainingSec>10)fail();
  const ovenMeals=meals.filter(it=>it.location==='microwave');
  if(mw.state==='idle'){
    if(mw.itemId!==null||mw.timer!==0||mw.remainingSec!==0||ovenMeals.length)fail();
  }else{
    if(ovenMeals.length!==1||ovenMeals[0].id!==mw.itemId)fail();
    if(mw.state==='cooking'&&(ovenMeals[0].heated||Math.abs(mw.remainingSec-(10-mw.timer))>1e-6))fail();
    if(mw.state==='ready'&&(!ovenMeals[0].heated||mw.timer!==10||mw.remainingSec!==0))fail();
  }
  const paxIds=new Set();
  for(const p of raw.passengers){
    if(!['pax_1','pax_2'].includes(p.id)||paxIds.has(p.id)||typeof p.served!=='boolean'
      ||![p.x,p.y,p.z,p.reach].every(finite)||p.reach!==1.85
      ||(p.served?p.need!==null:p.need?.kind!=='hot_meal'))fail();
    paxIds.add(p.id);
  }
  const completed=raw.passengers.filter(p=>p.served).length;
  if(completed!==raw.service.completed||completed!==raw.flight.servedCount||completed!==meals.filter(it=>it.location==='served').length)fail();
  if(raw.phase==='debrief'&&(raw.flight.report?.servedCount!==completed||raw.flight.report?.targetServeCount!==2||raw.flight.report?.serviceEnabled!==true))fail();
  return {...state,protocol:3,
    items:state.items.map(it=>({...it,kind:it.kind==='meal'?'frozen_meal':it.kind})),
    passengers:raw.passengers.map(p=>({...p,bounceY:0,seatX:p.x,wandering:false,lost:false,buckled:true,
      taped:false,slapStunTimer:0,stolenCash:0,expression:p.served?'happy':'neutral',
      bubbleText:p.served?`✅ ${p.seatLabel} 已送达`:`🍱 ${p.seatLabel} 等热餐`}))};
}
