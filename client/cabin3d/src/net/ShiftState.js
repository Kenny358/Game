// P5 validates its own contract, then projects only the common V3 driving/service data.
import contract from '../../../../docs/flight-shift.contract.json' with {type:'json'};
import {normalizeCoopState} from './CoopState.js';
import {validateMaintenanceLayout} from './MaintenanceState.js';
export const SHIFT_REVISION=contract.revision;
export const SHIFT_ACTIONS=new Set(Object.keys(contract.actions));
const fail=()=>{throw new Error('合作短航班协议不兼容，请刷新或返回机组室');};
const finite=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const count=v=>Number.isInteger(v)&&v>=0&&v<=1;
export function validateShiftLayout(layout){
  validateMaintenanceLayout(layout);
  if(Object.keys(contract.layout).some(k=>layout[k]!==contract.layout[k])||!Array.isArray(layout.spawns)||layout.spawns.length!==3)fail();
  for(const [name,spec] of Object.entries(contract.stations))if(Object.keys(spec).some(k=>layout.stations[name]?.[k]!==spec[k]))fail();
  if(layout.spawns.some(p=>!Array.isArray(p)||p.length!==2||!finite(p[0],-2.3,2.3)||!finite(p[1],-7.3,7.3)))fail();
  return layout;
}

export function normalizeShiftState(raw){
  const cap=raw?.capabilities,m=raw?.maintenance,f=raw?.flight,mission=raw?.mission;
  if(raw?.protocol!==5||!cap||Object.keys(contract.capabilities).some(k=>cap[k]!==contract.capabilities[k])
      ||Object.keys(cap).some(k=>!Object.hasOwn(contract.capabilities,k)&&k!=='actions')
      ||!Array.isArray(cap.actions)||cap.actions.length!==SHIFT_ACTIONS.size||new Set(cap.actions).size!==cap.actions.length||cap.actions.some(a=>!SHIFT_ACTIONS.has(a))
      ||raw.route?.id!==contract.routeId||raw.route?.distanceKm!==12||raw.route?.skyTheme!=='sunny'
      ||!Array.isArray(raw.players)||raw.players.length>3||!Array.isArray(raw.items)||raw.items.length!==6
      ||!Array.isArray(raw.events)||raw.events.length!==0||!Array.isArray(raw.hazards)
      ||!m||m.planned!==1||!count(m.spawned)||!count(m.repaired)||m.repaired>m.spawned
      ||m.triggerSec!==10||!finite(m.cruiseSec,0,10)||(m.spawned===1&&m.cruiseSec!==10)||(m.spawned===0&&m.cruiseSec>=10)
      ||!f||f.maintenanceEnabled!==true||f.missionEnabled!==true||f.hazardsFixed!==m.repaired||f.hazardsTotal!==m.spawned||f.plannedHazards!==1
      ||f.serviceEnabled!==true||f.targetServeCount!==2||!finite(f.hull,0,100)||!finite(f.throttle,0,1)
      ||!mission||mission.targetRepairs!==1||mission.targetMeals!==2||mission.repaired!==m.repaired||mission.served!==f.servedCount)fail();
  const expectedMaintenance=m.repaired?'repaired':raw.phase==='debrief'?'ended':m.spawned?'active':'waiting';
  if(m.state!==expectedMaintenance||raw.hazards.length!==m.spawned-m.repaired)fail();
  for(const h of raw.hazards)if(Object.keys(contract.hazard).some(k=>h[k]!==contract.hazard[k]))fail();
  const ids=new Set();
  for(const it of raw.items){
    if(!it||!Object.hasOwn(contract.inventory,it.id)||ids.has(it.id)||typeof it.name!=='string'||it.name.length<1||it.name.length>80
        ||!finite(it.x,-2.3,2.3)||!finite(it.y,0,2.65)||!finite(it.z,-7.3,7.3))fail();
    const meal=['meal_1','meal_2'].includes(it.id);
    if(it.kind!==(meal?(it.heated?'hot_meal':'meal'):contract.inventory[it.id]))fail();
    ids.add(it.id);
  }
  for(const p of raw.players)if(typeof p.name!=='string'||p.name.length>150||typeof p.connected!=='boolean'||p.y!==0
      ||!finite(p.x,-2.3,2.3)||!finite(p.z,-7.3,7.3)||!Number.isSafeInteger(p.ack)||p.ack<0||p.ack>=2**31)fail();
  if(!Array.isArray(raw.passengers)||raw.passengers.length!==2)fail();
  for(const spec of contract.passengers){
    const p=raw.passengers.find(p=>p.id===spec.id);
    if(!p||Object.keys(spec).some(k=>p[k]!==spec[k])||(p.served?p.need!==null:p.need?.label!=='热航空餐'))fail();
    const matches=raw.items.filter(i=>i.location==='served'&&i.x===spec.x&&i.z===spec.z&&i.y===.7);
    if(matches.length!==(p.served?1:0))fail();
  }
  const window=raw.service?.window;
  if(['boarding','takeoff'].includes(raw.phase)&&window!=='preflight'
      ||['approach','rollout','debrief'].includes(raw.phase)&&window!=='closed'
      ||raw.phase==='cruise'&&(window==='preflight'||window==='paused'&&!f.paused||window==='open'&&f.paused||window==='closed'&&f.goArounds<1))fail();
  const landed=raw.phase==='debrief'&&f.report?.outcome==='runway';
  const expected=raw.phase==='debrief'?(landed?(m.repaired===1&&f.servedCount===2?'complete':'incomplete'):'failed')
    :['boarding','takeoff'].includes(raw.phase)?'preflight':'active';
  if(mission.state!==expected||mission.landed!==landed)fail();
  if(raw.phase==='debrief'){
    const r=f.report;
    if(f.paused||r?.maintenanceEnabled!==true||r.missionEnabled!==true||r.missionState!==expected||r.missionComplete!==(expected==='complete')
        ||r.hazardsFixed!==m.repaired||r.hazardsTotal!==m.spawned||r.plannedHazards!==1)fail();
  }else if(f.report!==null)fail();
  const common=normalizeCoopState({...raw,protocol:3,capabilities:{...cap,revision:'flight-coop-v1.0',actions:cap.actions.filter(a=>a!=='repair_hazard')}});
  return {...common,protocol:5,capabilities:cap,maintenance:{...m},mission:{...mission},hazards:raw.hazards.map(h=>({...h}))};
}
