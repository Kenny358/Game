// Local-only real DOM/ResizeObserver checks in 560/900px browsing contexts.
import {HudController} from '../cabin3d/src/ui/HudController.js';
import approach from './fixtures/flight-v2/approach.json';
import cruise from './fixtures/flight-v2/cruise.json';
import boarding from './fixtures/flight-v2/boarding.json';
import rollout from './fixtures/flight-v2/rollout.json';
import contract from '../../docs/flight-v2.contract.json';
const run=document.querySelector('meta[name="browser-probe-run"]').content;
const cfg=JSON.parse(document.getElementById('cabin-config').textContent);
const tick=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const report={run,self:cfg.self,mode:'readouts-layout',stage:'checking',layouts:[],hud:{},errors:[],warnings:[],unhandled:0};
window.addEventListener('error',e=>report.errors.push(e.message));window.addEventListener('unhandledrejection',e=>{report.unhandled++;report.errors.push(String(e.reason))});
const rect=el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,width:r.width,height:r.height}};
const visible=el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0};
const intersects=(a,b)=>Math.min(a.right,b.right)>Math.max(a.x,b.x)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.y,b.y)+1;
async function frameChecks(){
 document.getElementById('cloud-entry').classList.add('hidden');const hud=new HudController();hud.setMode('cloud-flight',{layout:contract.layout});hud.setNetStatus({connected:true,label:'短途航班 · 房间 ABCDE23456',latencyMs:36});
 const cases=[['boarding',boarding],['cruise',cruise],['approach',approach],['rollout',rollout],['left',approach],['right',approach],['missing',approach],['pause',cruise],['offline',approach],['six-crew',approach],['minimap-damage',approach],['minimap-ap',cruise],['minimap-offline-peer',boarding],['minimap-one-player',boarding]];
 const results=[];
 for(const [name,raw]of cases){
  const s=structuredClone(raw);hud.setNetStatus({connected:name!=='offline',label:name==='offline'?'连接中断':'短途航班 · 房间 ABCDE23456',latencyMs:36});
  if(name==='left')Object.assign(s.flight,{throttle:.615,verticalSpeedMps:-7.2,lateralOffsetM:-12.2});
  if(name==='right')Object.assign(s.flight,{throttle:.8,verticalSpeedMps:12.3,lateralOffsetM:26});
  if(name==='missing'){delete s.flight.throttle;delete s.flight.verticalSpeedMps;delete s.flight.lateralOffsetM;delete s.flight.hull;delete s.flight.autopilot}
  if(name==='pause'){s.flight.paused=true;s.flight.pauseReason='awaiting_pilot'}
  if(name==='six-crew'){for(let i=s.players.length;i<6;i++)s.players.push({...s.players[0],id:700+i,name:'联合测试机组成员'+i,held:null,piloting:false,connected:true})}
  if(name==='minimap-damage')Object.assign(s.flight,{hull:38,autopilot:false});
  if(name==='minimap-ap')s.flight.autopilot=true;
  if(name==='minimap-offline-peer')s.players[1].connected=false;
  if(name==='minimap-one-player')s.players=s.players.slice(0,1);
  hud.updateMinimap(s,s.hostId);
  hud.update(s,s.hostId,{type:'hint',label:'按 [E] 互动 · 先确认周围队友与物品'},0);await tick();
  const selectors=['.top-bar','.side-panel','.warning-banner','.bottom-dock','.cloud-room-bar','.crosshair','#interaction-prompt'];
  const boxes=selectors.filter(sel=>visible(document.querySelector(sel))).map(sel=>({sel,...rect(document.querySelector(sel))}));
  const overlaps=[];for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++)if(intersects(boxes[i],boxes[j]))overlaps.push([boxes[i].sel,boxes[j].sel]);
  const reads=['m-throttle','m-vs','m-lat'].map(id=>{const el=document.getElementById(id);return {id,text:el.textContent,tone:el.className,...rect(el)}});
  if(reads.some(x=>x.width<=0||x.height<=0))throw Error('readouts hidden in V2');
  for(const x of [...boxes,...reads])if(x.x<0||x.y<0||x.right>innerWidth+1||x.bottom>innerHeight+1)throw Error(name+' clipped '+(x.id||x.sel));
  if(name==='left'&&(reads[0].text!=='62%'||reads[1].text!=='-7.2 m/s'||reads[2].text!=='左 12.2 m'))throw Error('left values differ');
  if(name==='right'&&(reads[1].text!=='+12.3 m/s'||reads[2].text!=='右 26.0 m'||reads[2].tone!=='danger'))throw Error('right values differ');
  if(name==='missing'&&reads.some(x=>x.text!=='—'))throw Error('missing data became valid');
  const map=document.getElementById('aircraft-minimap'),mapBox=rect(map),panelBox=rect(document.querySelector('.side-panel'));
  if(mapBox.width<=0||mapBox.height<=0||mapBox.x<panelBox.x||mapBox.right>panelBox.right||mapBox.y<panelBox.y||mapBox.bottom>panelBox.bottom)throw Error('map outside panel');
  const markers=[...map.querySelectorAll('[data-player-id]')].map(el=>({id:Number(el.getAttribute('data-player-id')),x:Number(el.getAttribute('cx')),y:Number(el.getAttribute('cy')),label:el.getAttribute('aria-label'),class:el.getAttribute('class')}));
  if(markers.length!==s.players.length)throw Error('minimap crew count differs');
  if(name==='minimap-one-player'&&markers.length!==1)throw Error('old minimap peer persisted');
  if(name==='minimap-offline-peer'&&!markers.find(x=>x.id===s.players[1].id).class.includes('is-offline'))throw Error('offline peer not marked');
  const hull=map.querySelector('.minimap-hull').textContent,ap=map.querySelector('.minimap-ap').textContent;
  if(name==='minimap-damage'&&(hull!=='38%'||ap!=='AP 关'))throw Error('map damage state differs');
  if(name==='minimap-ap'&&ap!=='AP 开')throw Error('map AP state differs');
  if(name==='missing'&&(hull!=='—'||ap!=='AP —'))throw Error('map invented missing status');
  if(map.querySelector('.minimap-fuel,.minimap-hazards'))throw Error('unsupported map data visible');
  results.push({name,reads,boxes,overlaps,minimap:{box:mapBox,hull,ap,markers,stale:map.classList.contains('is-stale')}});
 }
 hud.setMode('cloud-training');await tick();const hidden=['m-throttle','m-vs','m-lat'].every(id=>!visible(document.getElementById(id)));
 const mapHidden=!visible(document.getElementById('aircraft-minimap'));if(!hidden||!mapHidden)throw Error('V1 shows flight-only map/readouts');hud.dispose();
 return {width:innerWidth,height:innerHeight,cases:results,v1ReadoutsHidden:hidden,v1MinimapHidden:mapHidden};
}
try{
 if(parent!==window){
  const result=await frameChecks();parent.postMessage({type:'readout-layout-result',run,result},location.origin);
 }else{
  document.getElementById('cloud-entry').classList.add('hidden');document.querySelector('.hud-layer').classList.add('hidden');document.querySelector('.cloud-room-bar').classList.add('hidden');
  for(const width of [900,560]){
   const frame=document.createElement('iframe');frame.className='probe-layout-frame';frame.width=width;frame.height=720;
   const result=new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('frame timeout '+width)),25000);const listener=e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.type==='readout-layout-result'&&e.data.run===run){clearTimeout(timer);removeEventListener('message',listener);resolve(e.data.result)}};addEventListener('message',listener)});
   const loaded=new Promise(resolve=>frame.onload=resolve);frame.src='/__probe__/layout';document.body.append(frame);await loaded;
   const doc=frame.contentDocument,clone=document.body.cloneNode(true);
   clone.querySelectorAll('iframe,#session-form,script:not([type="application/json"])').forEach(n=>n.remove());
   doc.body.replaceWith(doc.importNode(clone,true));doc.querySelector('.hud-layer').classList.remove('hidden');doc.querySelector('.cloud-room-bar').classList.remove('hidden');
   doc.head.append(doc.importNode(document.querySelector('meta[name="browser-probe-run"]'),true));
   const module=doc.createElement('script');module.type='module';module.src='/__probe__/probe.js?frame='+width;doc.head.append(module);
   const received=await result;if(received.error)throw Error(received.error);if(received.cases.length!==14)throw Error('incomplete layout cases');report.layouts.push(received);frame.remove();
  }
  const overlaps=report.layouts.flatMap(x=>x.cases.flatMap(c=>c.overlaps.map(pair=>({width:x.width,case:c.name,pair}))));
  if(overlaps.length)throw Error('layout overlaps '+JSON.stringify(overlaps));report.stage='读数HUD验证完成';
 }
}catch(e){report.errors.push(e.message);report.stage='failed';if(parent!==window)parent.postMessage({type:'readout-layout-result',run,result:{width:innerWidth,error:e.message,cases:[]}},location.origin)}
if(parent===window)await fetch('/__probe__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});
