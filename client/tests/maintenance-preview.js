// Local state-fixture UI. No live-world mutation and no production HTTP routes.
import {loadGameConfig,applyServerLayout} from '../cabin3d/shared/config/loader.js';
import {CabinScene} from '../cabin3d/src/render/CabinScene.js';
import {HudController} from '../cabin3d/src/ui/HudController.js';
import {normalizeMaintenanceState} from '../cabin3d/src/net/MaintenanceState.js';
import {normalizeCoopState} from '../cabin3d/src/net/CoopState.js';
import maintenanceLayout from './fixtures/flight-maintenance-layout.json';
import drivingContract from '../../docs/flight-v2.contract.json';
import oldV2 from './fixtures/flight-v2/cruise.json';
import oldV3 from './fixtures/flight-coop/cooking.json';
import p0 from './fixtures/flight-maintenance/approach.json';
import p1 from './fixtures/flight-maintenance/boarding.json';
import p2 from './fixtures/flight-maintenance/cruise-waiting.json';
import p3 from './fixtures/flight-maintenance/failed-debrief.json';
import p4 from './fixtures/flight-maintenance/handoff.json';
import p5 from './fixtures/flight-maintenance/held-disconnected.json';
import p6 from './fixtures/flight-maintenance/leak-active.json';
import p7 from './fixtures/flight-maintenance/leak-paused.json';
import p8 from './fixtures/flight-maintenance/repair-ready.json';
import p9 from './fixtures/flight-maintenance/repaired.json';
import p10 from './fixtures/flight-maintenance/repaired-debrief.json';
import p11 from './fixtures/flight-maintenance/restarted.json';
import p12 from './fixtures/flight-maintenance/tool-dropped.json';
import p13 from './fixtures/flight-maintenance/wrench-held.json';
const cases={'approach':p0,'boarding':p1,'cruise-waiting':p2,'failed-debrief':p3,'handoff':p4,'held-disconnected':p5,'leak-active':p6,'leak-paused':p7,'repair-ready':p8,'repaired':p9,'repaired-debrief':p10,'restarted':p11,'tool-dropped':p12,'wrench-held':p13,v1:oldV2,v2:oldV2,v3:oldV3};
let viewState=null;
const config=await loadGameConfig();applyServerLayout(config,maintenanceLayout);
const scene=new CabinScene(document.getElementById('scene'),config);
const hud=new HudController();document.getElementById('cloud-entry').classList.add('hidden');
const bar=document.querySelector('.cloud-room-bar');bar.id='coop-test-tools';bar.replaceChildren();
const select=document.createElement('select');select.setAttribute('aria-label','维修测试状态');
for(const name of Object.keys(cases)){const o=document.createElement('option');o.value=name;o.textContent=name;select.append(o);}
const apply=document.createElement('button');apply.textContent='应用维修状态';
const run=document.createElement('button');run.textContent='验证维修布局';
const output=document.createElement('output');output.textContent='待验证';bar.append(select,apply,run,output);
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
let selfId=202;
function show(name,asPilot=false,mapCollapsed=false){
 const raw=cases[name], isP4=raw.protocol===4;
 const s=isP4?normalizeMaintenanceState(raw):name==='v3'?normalizeCoopState(raw):raw;
 selfId=asPilot?(s.flight.pilotId??101):202;
 const layout=isP4?maintenanceLayout:drivingContract.layout;
 hud.setMode(name==='v1'?'cloud-training':'cloud-flight',{roomCode:'MAINTFIXTURE',layout,isHost:false});
 hud.setNetStatus({connected:true,label:isP4?'维修实验':name==='v3'?'配餐实验':'旧房型',latencyMs:36});
 hud.minimap.setCollapsed(mapCollapsed,{persist:false});
 hud.update(s,selfId,{type:'hint',label:isP4?'对准漏水点，持扳手按 [E] 维修':'联机互动'},0);
 hud.updateMinimap(s,selfId);hud.updateRouteProgress(s);viewState=isP4?s:null;document.getElementById('scene').style.visibility=isP4?'visible':'hidden';return s;
}

apply.addEventListener('click',()=>{show(select.value);output.textContent=select.value;});
const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};};
const visible=e=>e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
const intersects=(a,b)=>Math.min(a.right,b.right)>Math.max(a.x,b.x)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.y,b.y)+1;
run.addEventListener('click',async()=>{
 run.disabled=true;const report={width:innerWidth,height:innerHeight,cases:[],errors:[]};
 try{
  for(const name of Object.keys(cases))for(const asPilot of [false,true])for(const mapCollapsed of [false,true]){
   const s=show(name,asPilot,mapCollapsed);await frame();
   const selectors=['.top-bar','.side-panel','.warning-banner','.bottom-dock','.crosshair','#interaction-prompt','.cloud-room-bar'];
   const boxes=selectors.filter(x=>visible(document.querySelector(x))).map(sel=>({sel,...rect(document.querySelector(sel))}));
   const overlaps=[];for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(intersects(boxes[i],boxes[j]))overlaps.push([boxes[i].sel,boxes[j].sel]);
   const clipped=boxes.filter(b=>b.x<0||b.y<0||b.right>innerWidth+1||b.bottom>innerHeight+1).map(b=>b.sel);
   const p4=s.protocol===4,controls=visible(document.getElementById('maintenance-controls'));
   if(controls!==p4)report.errors.push(name+': controls gating');
   const text=document.getElementById('task-list').textContent;
   if(p4&&!text.includes(`${s.maintenance.repaired} / 1`))report.errors.push(name+': repair count');
   if(!p4&&text.includes('本趟维修'))report.errors.push(name+': leaked maintenance');
   const map=document.getElementById('aircraft-minimap');
   if(p4&&(!visible(map)||map.querySelector('.minimap-hull').textContent==='—'))report.errors.push(name+': missing minimap');
   const panel=document.querySelector('.side-panel'),scrollable=getComputedStyle(panel).overflowY==='auto';
   if(innerWidth===560&&p4&&!scrollable)report.errors.push(name+': tasks cannot scroll');
   if(overlaps.length||clipped.length)report.errors.push(name+': overlap/clipping');
   const pilotExpected=name!=='v1'&&Boolean(s.players.find(p=>p.id===selfId)?.piloting);
   if(visible(document.getElementById('telemetry-pill'))!==pilotExpected)report.errors.push(name+': telemetry role gating');
   if(name!=='v1'&&visible(map.querySelector('.minimap-content'))===mapCollapsed)report.errors.push(name+': minimap collapse');
   if(!text.includes('当前驾驶')&&name!=='v1'&&!text.includes('驾驶席空缺'))report.errors.push(name+': shared cockpit missing');
   report.cases.push({name,asPilot,mapCollapsed,pilotExpected,boxes,overlaps,clipped,controls,scrollable,repairs:s.maintenance?.repaired??null});
  }
  report.gatePassed=!report.errors.length;
  await fetch('/__maintenance__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});
  output.textContent=report.gatePassed?`通过68项 ${innerWidth}×${innerHeight}`:'失败 '+report.errors.join(';');show(select.value);
 }catch(e){output.textContent='失败 '+e.message;}finally{run.disabled=false;}
});
show('leak-active');select.value='leak-active';

// A read-only WebGL fixture viewer, independent of the ordinary live room test.
let last=performance.now();function draw(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(viewState)scene.render(viewState,selfId,0,dt);requestAnimationFrame(draw);}requestAnimationFrame(draw);
