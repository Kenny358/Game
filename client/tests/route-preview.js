// Loopback fixture viewer: state buttons exercise product HUD/ResizeObserver.
// No synthetic keyboard/mouse, input monkey-patching, or transport mutation.
import {HudController} from '../cabin3d/src/ui/HudController.js';
import {formatRouteProgressReadout} from '../cabin3d/src/ui/RouteProgressBar.js';
import boarding from './fixtures/flight-v2/boarding.json';
import takeoff from './fixtures/flight-v2/takeoff.json';
import cruise from './fixtures/flight-v2/cruise.json';
import approach from './fixtures/flight-v2/approach.json';
import rollout from './fixtures/flight-v2/rollout.json';
import debrief from './fixtures/flight-v2/debrief.json';
import failed from './fixtures/flight-v2/failed-debrief.json';
import contract from '../../docs/flight-v2.contract.json';
const copy = x=>structuredClone(x);
const cases={boarding,takeoff,cruise,approach,rollout,debrief,failed};
cases.paused=copy(cruise);Object.assign(cases.paused.flight,{paused:true,pauseReason:'awaiting_pilot'});
cases.offline=copy(cruise);
cases['past-entry']=copy(approach);cases['past-entry'].flight.thresholdDistanceM=-140;
cases['at-entry']=copy(approach);cases['at-entry'].flight.thresholdDistanceM=0;
cases['missing-distance']=copy(cruise);delete cases['missing-distance'].flight.thresholdDistanceM;delete cases['missing-distance'].flight.distanceRemainingKm;
cases['unknown-ap']=copy(cruise);delete cases['unknown-ap'].flight.autopilot;
cases['ap-on']=copy(cruise);cases['ap-on'].flight.autopilot=true;
cases['go-around']=copy(cruise);Object.assign(cases['go-around'].flight,{goArounds:1,thresholdDistanceM:4800});
cases['six-crew']=copy(approach);
for(let i=cases['six-crew'].players.length;i<6;i++)cases['six-crew'].players.push({...cases['six-crew'].players[0],id:700+i,name:'联合测试机组成员'+i,piloting:false,held:null});
cases['long-name']=copy(cruise);cases['long-name'].route.name='很长的目的地机场名称用于确认窄屏不会挤出预计时间和仪表读数';
cases['damaged']=copy(approach);cases['damaged'].flight.hull=38;
const hud=new HudController();
document.getElementById('cloud-entry').classList.add('hidden');
const tools=document.querySelector('.cloud-room-bar');tools.id='route-test-tools';tools.replaceChildren();
const label=document.createElement('label');label.textContent='状态 ';label.htmlFor='route-case';
const select=document.createElement('select');select.id='route-case';select.setAttribute('aria-label','测试状态');
for(const name of Object.keys(cases)){const option=document.createElement('option');option.value=name;option.textContent=name;select.append(option);}
for(const name of ['v1','local']){const option=document.createElement('option');option.value=name;option.textContent=name;select.append(option);}
const apply=document.createElement('button');apply.textContent='应用状态';
const matrix=document.createElement('button');matrix.textContent='验证全部布局';
const status=document.createElement('output');status.id='route-test-status';status.textContent='待验证';
tools.append(label,select,apply,matrix,status);
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
function show(name){
  const mode=name==='v1'?'cloud-training':name==='local'?'local':'cloud-flight';
  const s=cases[name]||boarding;
  hud.setMode(mode,{layout:contract.layout,isHost:true,roomCode:'LOCALTEST'});
  hud.setNetStatus({connected:name!=='offline',label:name==='offline'?'连接中断':'本地状态样例',latencyMs:36});
  hud.update(s,s.hostId,{type:'hint',label:'按 [E] 互动 · 对准物品或驾驶位'},0);
  hud.updateMinimap(s,s.hostId);hud.updateRouteProgress(s);
  return {s,mode};
}
apply.addEventListener('click',()=>{show(select.value);status.textContent=select.value;});
const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};
const visible=el=>el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0;
const overlap=(a,b)=>Math.min(a.right,b.right)>Math.max(a.x,b.x)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.y,b.y)+1;
matrix.addEventListener('click',async()=>{
  matrix.disabled=true;
  const report={width:innerWidth,height:innerHeight,cases:[],errors:[],method:'Product HUD/CSS and real ResizeObserver; fixture state selection through local page controls'};
  try{
    for(const name of [...Object.keys(cases),'v1','local']){
      const {s,mode}=show(name);await frame();
      const sels=['.top-bar','.side-panel','.warning-banner','.bottom-dock','.crosshair','#interaction-prompt','.cloud-room-bar'];
      const boxes=sels.filter(sel=>visible(document.querySelector(sel))).map(sel=>({sel,...rect(document.querySelector(sel))}));
      const overlaps=[];for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(overlap(boxes[i],boxes[j]))overlaps.push([boxes[i].sel,boxes[j].sel]);
      const clipped=boxes.filter(r=>r.x<0||r.y<0||r.right>innerWidth+1||r.bottom>innerHeight+1).map(r=>r.sel);
      const route=document.getElementById('route-progress-hud'),expected=mode==='cloud-flight'&&formatRouteProgressReadout(s).visible;
      if(visible(route)!==expected)report.errors.push(name+': wrong route visibility');
      if(overlaps.length||clipped.length)report.errors.push(name+': overlap/clipping');
      const card=rect(route),header=rect(document.querySelector('.top-bar'));
      if(expected&&(card.x<header.x||card.y<header.y||card.right>header.right+1||card.bottom>header.bottom+1))report.errors.push(name+': route outside header');
      if(expected){const eta=route.querySelector('.route-progress-eta');if(eta.scrollWidth>eta.clientWidth+1)report.errors.push(name+': clipped ETA');}
      report.cases.push({name,mode,boxes,overlaps,clipped,routeVisible:visible(route),routeText:route.textContent,card});
    }
    report.gatePassed=!report.errors.length;
    await fetch('/__route__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});
    status.textContent=report.gatePassed?`通过 ${report.cases.length}项 · ${innerWidth}×${innerHeight}`:'失败 '+report.errors.join('; ');
    show(select.value);
  }catch(e){status.textContent='失败 '+e.message;}finally{matrix.disabled=false;}
});
show('cruise');select.value='cruise';
