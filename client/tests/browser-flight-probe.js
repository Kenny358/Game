// Loopback-only acceptance entry. Controls are DOM events through production main.
// Observes snapshots and controller state; never assigns controls/positions or calls transport actions.
import { CabinScene } from "../cabin3d/src/render/CabinScene.js";
import { InputController } from "../cabin3d/src/input/InputController.js";
import { SocketTransport } from "../cabin3d/src/net/SocketTransport.js";
import { getCockpitViewPose } from "../cabin3d/src/render/CabinInterior.js";
import { COCKPIT_BUTTON_SPECS } from "../cabin3d/src/render/Targeting.js";
import { HudController } from "../cabin3d/src/ui/HudController.js";
const cfg=JSON.parse(document.getElementById('cabin-config').textContent);
const run=document.querySelector('meta[name="browser-probe-run"]').content;
const role=new URLSearchParams(location.search).get('auto');
const p={run,mode:'flight',self:cfg.self,stage:'boot',samples:[],presence:[],hud:{results:[],phases:[],keyEvents:0,mouseDrags:0},layouts:[],errors:[],warnings:[],unhandled:0};
let input,transport,scene,hud,capture=false;
const bind=InputController.prototype._bind;
InputController.prototype._bind=function(){input=this;return bind.call(this)};
const connect=SocketTransport.prototype.connect;
SocketTransport.prototype.connect=function(...a){transport=this;this.onResult(r=>p.hud.results.push(r));return connect.apply(this,a)};
const render=CabinScene.prototype.render;
CabinScene.prototype.render=function(...a){scene=this;render.apply(this,a);if(capture){capture=false;fetch('/__probe__/image',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({run,self:cfg.self,png:this.renderer.domElement.toDataURL('image/png')})}).then(()=>p.image=true).catch(fail)}};
const update=HudController.prototype.update;
HudController.prototype.update=function(...a){
 hud=this;const returned=update.apply(this,a);
 if(this.mode==='cloud-flight'){
  const f=a[0].flight,actual=['m-throttle','m-vs','m-lat'].map(id=>document.getElementById(id).textContent);
  const vs=Math.round(f.verticalSpeedMps*10)/10||0,offset=Math.round(f.lateralOffsetM*10)/10||0;
  const expected=[`${Math.round(f.throttle*100)}%`,`${vs>0?'+':''}${vs.toFixed(1)} m/s`,offset===0?'中线 0.0 m':`${offset>0?'右':'左'} ${Math.abs(offset).toFixed(1)} m`];
  if(actual.some((x,i)=>x!==expected[i]))throw Error('HUD readouts differ from authoritative state');
  const reads=p.hud.readouts||={checked:0,minVs:Infinity,maxVs:-Infinity,phases:[]};reads.checked++;reads.minVs=Math.min(reads.minVs,f.verticalSpeedMps);reads.maxVs=Math.max(reads.maxVs,f.verticalSpeedMps);if(!reads.phases.includes(a[0].phase))reads.phases.push(a[0].phase);
 }
 return returned;
};
const mapUpdate=HudController.prototype.updateMinimap;
HudController.prototype.updateMinimap=function(snapshot,selfId){
 const returned=mapUpdate.call(this,snapshot,selfId);
 if(this.mode==='cloud-flight'){
  const map=this.minimap,layout=map.layout,marks=[...map.markers.entries()];
  if(marks.length!==snapshot.players.length)throw Error('map player count differs');
  for(const player of snapshot.players){
   const dot=map.markers.get(player.id)?.dot;
   const cx=Math.round((80+Math.max(-1,Math.min(1,player.x/(layout.width/2)))*16)*100)/100;
   const cy=Math.round((60+Math.max(-1,Math.min(1,player.z/(layout.length/2)))*46)*100)/100;
   if(!dot||Number(dot.getAttribute('cx'))!==cx||Number(dot.getAttribute('cy'))!==cy)throw Error('map differs from raw authoritative position');
  }
  if(map.hullEl.textContent!==`${Math.round(snapshot.flight.hull)}%`||map.apEl.textContent!==(snapshot.flight.autopilot?'AP 开':'AP 关'))throw Error('map flight status differs');
  const stats=p.hud.minimap||={checked:0,firstRun:snapshot.runId,positions:{},sawTeammateMoveDuringBoarding:false,apStates:[]};stats.checked++;
  for(const player of snapshot.players){
   const prev=stats.positions[player.id];
   if(snapshot.runId===stats.firstRun&&snapshot.phase==='boarding'&&player.id!==selfId&&prev&&Math.hypot(prev.x-player.x,prev.z-player.z)>.02)stats.sawTeammateMoveDuringBoarding=true;
   stats.positions[player.id]={x:player.x,z:player.z};
  }
  if(!stats.apStates.includes(snapshot.flight.autopilot))stats.apStates.push(snapshot.flight.autopilot);
 }
 return returned;
};
const state=()=>transport?.lastSnapshot,me=()=>state()?.players.find(x=>x.id===cfg.self);
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function save(){await fetch('/__probe__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})}
function fail(e){p.errors.push(String(e.message||e));p.stage='failed';save().catch(()=>{});keys([])}
window.addEventListener('error',e=>{p.errors.push(e.message);save().catch(()=>{})});
window.addEventListener('unhandledrejection',e=>{p.unhandled++;p.errors.push(String(e.reason?.message||e.reason));save().catch(()=>{})});
const warn=console.warn;console.warn=(...a)=>{p.warnings.push(a.map(String).join(' '));warn(...a)};
async function until(test,label,ms=15000){const end=performance.now()+ms;while(!test()){if(p.errors.length)throw Error(p.errors.at(-1));if(performance.now()>end)throw Error('timeout '+label);await pause(40)}}
let held=new Set();
function event(type,code){window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));p.hud.keyEvents++}
function keys(list){const next=new Set(list);for(const code of held)if(!next.has(code))event('keyup',code);for(const code of next)if(!held.has(code)||!input?.keys.has(code))event('keydown',code);held=next}
function tap(code){event('keydown',code);event('keyup',code)}
const canvas=document.getElementById('scene');
function drag(yaw,pitch){const dyaw=yaw-input.yaw;const dp=pitch-input.pitch;
 canvas.dispatchEvent(new MouseEvent('mousedown',{button:0,clientX:300,clientY:300,bubbles:true}));
 window.dispatchEvent(new MouseEvent('mousemove',{clientX:300-dyaw/.0045,clientY:300-dp/.0042,bubbles:true}));
 window.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true}));p.hud.mouseDrags++;
}
function aim(target){const self=me(),dx=target.x-self.x,dz=target.z-self.z;drag(Math.atan2(-dx,-dz),Math.atan2((target.y??1.1)-1.56,Math.hypot(dx,dz)))}
async function interact(type,label){await until(()=>!document.getElementById('interaction-prompt').classList.contains('hidden'),label+' hint');tap('KeyE');await until(()=>p.hud.results.some(r=>r.actionType===type&&r.ok),label)}
async function layouts(){
 for(const width of [900,560]){
  const f=document.createElement('iframe');f.width=width;f.height=720;f.className='probe-layout-frame';const ready=new Promise(r=>f.onload=r);f.src='/__probe__/layout';document.body.append(f);await ready;
  const doc=f.contentDocument,clone=document.body.cloneNode(true);clone.querySelectorAll('iframe,script,#session-form,#cabin-config').forEach(n=>n.remove());doc.body.replaceWith(doc.importNode(clone,true));
  doc.body.classList.remove('hidden');doc.getElementById('debrief-overlay')?.classList.add('hidden');doc.getElementById('cloud-entry')?.classList.add('hidden');
  // Each viewport runs the actual HUD measurement against its own DOM and ResizeObserver.
  const ownDoc=globalThis.document; // pure measurements replicated without changing parent globals
  await pause(250);
  const top=doc.querySelector('.top-bar').getBoundingClientRect(),bottom=doc.querySelector('.bottom-dock').getBoundingClientRect();
  doc.documentElement.style.setProperty('--hud-top-offset',`${Math.ceil(top.bottom+8)}px`);doc.documentElement.style.setProperty('--hud-bottom-offset',`${Math.ceil(bottom.height+24)}px`);await pause(100);
  const boxes=['.top-bar','.bottom-dock','.side-panel','.cloud-room-bar','#controls-flight','#quality-btn','#mute-btn','#help-btn'].map(sel=>{const el=doc.querySelector(sel),r=el.getBoundingClientRect();return {sel,x:r.x,y:r.y,right:r.right,bottom:r.bottom,inside:r.x>=-1&&r.y>=-1&&r.right<=width+1&&r.bottom<=721}});
  const overlaps=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=boxes[i],b=boxes[j];if(Math.min(a.right,b.right)>Math.max(a.x,b.x)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.y,b.y)+1)overlaps.push([a.sel,b.sel])}
  p.layouts.push({width,boxes,overlaps});f.remove();
 }
}
let lastPhase='';let logged=0;
setInterval(()=>{if(!state())return;if(state().phase!==lastPhase){lastPhase=state().phase;p.hud.phases.push(lastPhase);p.samples.push({phase:lastPhase,runId:state().runId,flight:state().flight});save().catch(()=>{})}if(Date.now()-logged>3000){logged=Date.now();p.hud.current={phase:state().phase,flight:state().flight};save().catch(()=>{})}},200);
await import('../cabin3d/src/main.js');
(async()=>{
 await until(()=>scene&&input&&transport?.welcomed&&!document.getElementById('cloud-enter').disabled,'ready');
 document.getElementById('mute-btn').click();document.getElementById('cloud-enter').click();await until(()=>input.enabled,'enabled');
 const originalLock=canvas.requestPointerLock;canvas.requestPointerLock=()=>Promise.reject(new DOMException('Local drag fallback check','NotAllowedError'));
 if(input.enabled){const yaw0=input.yaw;drag(yaw0+.3,-.1);if(Math.abs(input.yaw-yaw0)<.29)throw Error('drag did not reach input');p.pointer={fallback:true,before:yaw0,after:input.yaw};}
 if(role==='b'){
  p.stage='observer-ready';await save();await until(()=>state().phase==='debrief','observer debrief',260000);
  await until(()=>!document.getElementById('debrief-overlay').classList.contains('hidden'),'observer rendered report');p.hud.report=state().flight.report;p.hud.nonHostRestartDisabled=document.getElementById('continue-btn').disabled;
  p.hud.receipt=document.getElementById('receipt-box').textContent;
  if(!p.hud.nonHostRestartDisabled)throw Error('non-host restart enabled');const old=state().runId;p.stage='observer-report';await save();
  await until(()=>state().runId!==old&&state().phase==='boarding','observer restart',50000);
  p.hud.newRun=state().runId;p.stage='V2浏览器驾驶完成';await save();return;
 }
 await until(()=>state().players.filter(x=>x.connected).length===2,'two players',90000);
 // Close the real rear door with mouse aim + E, then walk the aisle using W.
 aim(transport.layout.stations.cabinDoor);await interact('toggle_door','rear door');
 drag(0,-.04);keys(['KeyW']);await until(()=>me().z<=-4.75,'walk to cockpit',18000);keys([]);await pause(200);
 p.hud.walkedTo={x:me().x,z:me().z};aim(transport.layout.stations.pilotSeat);await interact('enter_cockpit','pilot seat');await until(()=>me().piloting,'seat state');
 // Blur clears held controls before flight, without directly touching controller state.
 keys(['ShiftLeft','KeyS','KeyD','Space']);window.dispatchEvent(new Event('blur'));if(input.keys.size)throw Error('blur left stale keys');keys([]);p.hud.blurNeutral=true;
 drag(0,-.04);p.stage='keyboard-flight';await save();
 let apRequested=false,gearUp=false,gearDown=false,shot=false,pitchAccumulator=0;
 const start=performance.now();
 while(state().phase!=='debrief'){
  if(performance.now()-start>230000)throw Error('flight time limit');
  const s=state(),f=s.flight,list=[];
  if(['boarding','takeoff'].includes(s.phase)){list.push('ShiftLeft');if(f.speedKmh>205)list.push('KeyS')}
  else if(s.phase==='cruise'){
   if(!apRequested&&f.altitudeM>=185){tap('KeyP');apRequested=true}
   if(!gearUp&&f.altitudeM>=200){
    const spec=COCKPIT_BUTTON_SPECS.find(x=>x.actionType==='toggle_gear');
    const origin=getCockpitViewPose(me(),f).origin,dx=spec.x-origin.x,dz=spec.z-origin.z;
    drag(Math.atan2(-dx,-dz)/.72,Math.atan2(spec.y-origin.y,Math.hypot(dx,dz)));
    await until(()=>document.getElementById('interaction-prompt').textContent.includes('起落架'),'aimed cockpit gear prompt');
    tap('KeyE');await until(()=>p.hud.results.some(r=>r.actionType==='toggle_gear'&&r.ok),'aimed gear action');
    p.hud.cockpitAimedGear=true;drag(0,-.04);gearUp=true;
   }
   if(!f.autopilot&&!apRequested)list.push('KeyS');
   if(!shot&&f.autopilot&&f.altitudeM>350){capture=true;shot=true}
  }else if(s.phase==='approach'){
   if(!f.gearDown&&!gearDown){tap('KeyL');gearDown=true}
   const targetThrottle=58/(110*.86);
   if(f.throttle<targetThrottle-.012)list.push('ShiftLeft');else if(f.throttle>targetThrottle+.012)list.push('ControlLeft');
   const targetAlt=f.thresholdDistanceM>0?Math.max(3,f.thresholdDistanceM*.105+3):-2;
   const vertical=Math.max(-18,Math.min(12,(targetAlt-f.altitudeM)*.9-f.verticalSpeedMps*.12));
   // Pulse density translates desired descent into real binary keys at the input tick.
   pitchAccumulator+=vertical/24;
   if(pitchAccumulator>=.5){list.push('KeyS');pitchAccumulator-=1}
   else if(pitchAccumulator<=-.5){list.push('KeyW');pitchAccumulator+=1}
   const roll=Math.max(-15,Math.min(15,-f.lateralOffsetM*.6));if(f.rollDeg<roll-1)list.push('KeyD');else if(f.rollDeg>roll+1)list.push('KeyA');
  }else if(s.phase==='rollout')list.push('ControlLeft','Space');
  keys(list);await pause(50);
 }
 keys([]);await until(()=>!document.getElementById('debrief-overlay').classList.contains('hidden'),'host rendered report');p.hud.report=state().flight.report;p.hud.receipt=document.getElementById('receipt-box').textContent;
 if(p.hud.report.outcome!=='runway')throw Error('not a safe landing: '+p.hud.report.outcome);
 const old=state().runId;p.hud.oldRun=old;p.hud.hostRestartEnabled=!document.getElementById('continue-btn').disabled;
 const end=performance.now()+35000;let observer;
 while(performance.now()<end){const all=await(await fetch('/__probe__/coord?run='+run)).json();observer=Object.values(all).find(x=>x.self!==cfg.self&&x.stage==='observer-report');if(observer)break;await pause(500)}
 if(!observer)throw Error('observer report missing');if(JSON.stringify(observer.hud.report)!==JSON.stringify(p.hud.report))throw Error('crew reports diverged');
 p.hud.identicalReports=true;await layouts();capture=true;await pause(300);
 document.getElementById('continue-btn').click();await until(()=>state().runId!==old&&state().phase==='boarding','host restart');
 p.hud.newRun=state().runId;p.hud.axesAfterRestart=input.sampleInput(false);if(input.keys.size)throw Error('restart stale keys');
 p.stage='V2浏览器驾驶完成';await save();canvas.requestPointerLock=originalLock;
})().catch(fail);
