// Local fixture UI, controlled by CUA clicks; never mutates a live world.
import {HudController} from '../cabin3d/src/ui/HudController.js';
import {normalizeCoopState} from '../cabin3d/src/net/CoopState.js';
import layoutContract from '../../docs/flight-v2.contract.json';
import boarding from './fixtures/flight-coop/boarding.json';
import cold from './fixtures/flight-coop/cold-held.json';
import cruise from './fixtures/flight-coop/cruise.json';
import cooking from './fixtures/flight-coop/cooking.json';
import paused from './fixtures/flight-coop/paused.json';
import ready from './fixtures/flight-coop/ready.json';
import hot from './fixtures/flight-coop/hot-held.json';
import handoff from './fixtures/flight-coop/handoff.json';
import one from './fixtures/flight-coop/served-one.json';
import two from './fixtures/flight-coop/served-two.json';
import closed from './fixtures/flight-coop/closed.json';
import debrief from './fixtures/flight-coop/debrief.json';
import restarted from './fixtures/flight-coop/restarted.json';
import legacy from './fixtures/flight-v2/cruise.json';
const cases={boarding,cold,cruise,cooking,paused,ready,hot,handoff,one,two,closed,debrief,restarted,v1:legacy,v2:legacy};
const hud=new HudController();document.getElementById('cloud-entry').classList.add('hidden');
const bar=document.querySelector('.cloud-room-bar');bar.id='coop-test-tools';bar.replaceChildren();
const select=document.createElement('select');select.setAttribute('aria-label','配餐测试状态');
for(const name of Object.keys(cases)){const o=document.createElement('option');o.value=name;o.textContent=name;select.append(o);}
const apply=document.createElement('button');apply.textContent='应用配餐状态';
const run=document.createElement('button');run.textContent='验证配餐布局';
const output=document.createElement('output');output.textContent='待验证';bar.append(select,apply,run,output);
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
function show(name){
 const s=name==='v1'||name==='v2'?cases[name]:normalizeCoopState(cases[name]);
 hud.setMode(name==='v1'?'cloud-training':'cloud-flight',{roomCode:'COOPFIXTURE',layout:layoutContract.layout,isHost:false});
 hud.setNetStatus({connected:true,label:name==='v1'?'训练房':name==='v2'?'驾驶房':'配餐实验',latencyMs:36});
 hud.update(s,202,{type:'hint',label:'按 [E] 互动 · 拿餐 / 加热 / 送餐'},0);hud.updateMinimap(s,202);hud.updateRouteProgress(s);return s;
}
apply.addEventListener('click',()=>{show(select.value);output.textContent=select.value;});
const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};};
const visible=e=>e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
const intersects=(a,b)=>Math.min(a.right,b.right)>Math.max(a.x,b.x)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.y,b.y)+1;
run.addEventListener('click',async()=>{
 run.disabled=true;const report={width:innerWidth,height:innerHeight,cases:[],errors:[]};
 try{
  for(const name of Object.keys(cases)){
   const s=show(name);await frame();
   const selectors=['.top-bar','.side-panel','.warning-banner','.bottom-dock','.crosshair','#interaction-prompt','.cloud-room-bar'];
   const boxes=selectors.filter(x=>visible(document.querySelector(x))).map(sel=>({sel,...rect(document.querySelector(sel))}));
   const overlaps=[];for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(intersects(boxes[i],boxes[j]))overlaps.push([boxes[i].sel,boxes[j].sel]);
   const clipped=boxes.filter(b=>b.x<0||b.y<0||b.right>innerWidth+1||b.bottom>innerHeight+1).map(b=>b.sel);
   const coop=s.protocol===3,controls=visible(document.getElementById('coop-controls'));
   if(controls!==coop)report.errors.push(name+': controls gating');
   const text=document.getElementById('task-list').textContent;
   if(coop&&!text.includes(`${s.service.completed} / 2`))report.errors.push(name+': order count');
   if(!coop&&text.includes('有限热餐'))report.errors.push(name+': leaked meals');
   const map=document.getElementById('aircraft-minimap');if(coop&&(!visible(map)||map.querySelector('.minimap-hull').textContent==='—'))report.errors.push(name+': missing minimap');
   const panel=document.querySelector('.side-panel'),scrollable=getComputedStyle(panel).overflowY==='auto';
   if(innerWidth===560&&coop&&!scrollable)report.errors.push(name+': orders cannot scroll');
   if(overlaps.length||clipped.length)report.errors.push(name+': overlap/clipping');
   report.cases.push({name,boxes,overlaps,clipped,controls,scrollable,orders:s.service?.completed??null});
  }
  report.gatePassed=!report.errors.length;
  await fetch('/__coop__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});
  output.textContent=report.gatePassed?`通过15项 ${innerWidth}×${innerHeight}`:'失败 '+report.errors.join(';');show(select.value);
 }catch(e){output.textContent='失败 '+e.message;}finally{run.disabled=false;}
});
show('cooking');select.value='cooking';
