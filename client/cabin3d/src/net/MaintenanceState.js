// Independent P4 schema. Common driving validation is reused without widening V2.
import contract from '../../../../docs/flight-maintenance.contract.json' with {type:'json'};
import {normalizeFlightState} from './FlightState.js';

export const MAINTENANCE_REVISION = contract.revision;
export const MAINTENANCE_ACTIONS = new Set(Object.keys(contract.actions));
const fail = () => {throw new Error('维修实验协议不兼容，请刷新或返回机组室');};
const finite = (v,min,max) => typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const count = v => Number.isInteger(v)&&v>=0&&v<=1;

export function validateMaintenanceLayout(layout){
 if(!layout||Object.keys(contract.layout).some(k=>layout[k]!==contract.layout[k])
    ||!Array.isArray(layout.colliders)||layout.colliders.length>64||!layout.stations)fail();
 for(const b of layout.colliders){
  if(!finite(b.x,-2.5,2.5)||!finite(b.z,-7.5,7.5)||!finite(b.width,.01,5)||!finite(b.depth,.01,15))fail();
 }
 for(const key of ['pilotSeat','cabinDoor','microwave']){
  const s=layout.stations[key];if(!s||!finite(s.x,-2.5,2.5)||!finite(s.y,0,2.65)
      ||!finite(s.z,-7.5,7.5)||!finite(s.reach,.1,3))fail();
 }
 return layout;
}

export function normalizeMaintenanceState(raw){
 const cap=raw?.capabilities, m=raw?.maintenance, f=raw?.flight;
 if(raw?.protocol!==4||cap?.revision!==MAINTENANCE_REVISION||cap.driving!==true||cap.maintenance!==true
    ||cap.meals!==false||cap.crewModels!==false||!Array.isArray(cap.actions)
    ||cap.actions.length!==MAINTENANCE_ACTIONS.size||new Set(cap.actions).size!==cap.actions.length
    ||cap.actions.some(a=>!MAINTENANCE_ACTIONS.has(a))
    ||Object.keys(cap).some(k=>!['driving','maintenance','meals','crewModels','revision','actions'].includes(k))
    ||raw.route?.id!==contract.routeId||raw.route?.skyTheme!=='sunny'||raw.route?.distanceKm!==12
    ||!m||m.planned!==1||!count(m.spawned)||!count(m.repaired)||m.repaired>m.spawned
    ||m.triggerSec!==10||!finite(m.cruiseSec,0,10)||(m.spawned===1&&m.cruiseSec!==10)
    ||(m.spawned===0&&m.cruiseSec>=10)||!f||f.maintenanceEnabled!==true
    ||f.hazardsFixed!==m.repaired||f.hazardsTotal!==m.spawned||f.plannedHazards!==1
    ||f.serviceEnabled!==false||f.servedCount!==0||f.targetServeCount!==0
    ||raw.microwave?.state!=='idle'||raw.microwave?.timer!==0
    ||!Array.isArray(raw.passengers)||raw.passengers.length!==0||!Array.isArray(raw.events)||raw.events.length!==0
    ||!Array.isArray(raw.hazards)||raw.hazards.length!==m.spawned-m.repaired
    ||!Array.isArray(raw.items)||raw.items.length!==6||!Array.isArray(raw.players))fail();
 const expected=m.repaired?'repaired':raw.phase==='debrief'?'ended':m.spawned?'active':'waiting';
 if(m.state!==expected)fail();
 for(const h of raw.hazards){
  if(!h||Object.keys(contract.hazard).some(k=>h[k]!==contract.hazard[k]))fail();
 }
 const common=normalizeFlightState({...raw,protocol:2,capabilities:{...cap,actions:cap.actions.filter(a=>a!=='repair_hazard')}});
 const players=new Map(raw.players.map(p=>[p.id,p]));
 const items=new Map();
 for(const it of raw.items){
  if(!it||!Object.hasOwn(contract.inventory,it.id)||items.has(it.id)||it.kind!==contract.inventory[it.id]
     ||typeof it.name!=='string'||!it.name.length||it.name.length>80
     ||!finite(it.x,-2.3,2.3)||!finite(it.z,-7.3,7.3)||!finite(it.y,0,2.65)
     ||!['world','held'].includes(it.location)
     ||!(it.owner===null||Number.isSafeInteger(it.owner)&&players.has(it.owner))
     ||(it.owner!==null)!==(it.location==='held'))fail();
  items.set(it.id,it);
 }
 for(const p of raw.players){
  if(typeof p.name!=='string'||p.name.length>150||typeof p.connected!=='boolean'||p.y!==0
     ||!finite(p.x,-2.3,2.3)||!finite(p.z,-7.3,7.3)
     ||!Number.isSafeInteger(p.ack)||p.ack<0||p.ack>=2**31
     ||!(p.held===null||items.has(p.held))||(p.held!==null&&items.get(p.held).owner!==p.id))fail();
 }
 for(const it of items.values()){
  const holders=raw.players.filter(p=>p.held===it.id);
  if(holders.length!==(it.owner===null?0:1)||(it.owner!==null&&holders[0]?.id!==it.owner))fail();
 }
 if(raw.phase==='debrief'){
  const r=f.report;
  if(f.paused||r?.maintenanceEnabled!==true||r.hazardsFixed!==m.repaired
     ||r.hazardsTotal!==m.spawned||r.plannedHazards!==1)fail();
 }else if(f.report!==null)fail();
 return {...common,protocol:4,capabilities:cap,maintenance:{...m},hazards:raw.hazards.map(h=>({...h}))};
}
