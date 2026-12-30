// Fixture-only visual verification; real WS keyboard flights use browser-flight-probe.js.
import { CabinScene } from '../cabin3d/src/render/CabinScene.js';
import { loadGameConfig, applyServerLayout } from '../cabin3d/shared/config/loader.js';
import { normalizeFlightState } from '../cabin3d/src/net/FlightState.js';
import contract from '../../docs/flight-v2.contract.json';
import boarding from './fixtures/flight-v2/boarding.json';
import approach from './fixtures/flight-v2/approach.json';
const cfg=JSON.parse(document.getElementById('cabin-config').textContent);
const p={run:document.querySelector('meta[name="browser-probe-run"]').content,self:cfg.self,mode:'r5-visual',stage:'checking',samples:[],errors:[],warnings:[],unhandled:0};
window.addEventListener('error',e=>p.errors.push(e.message));window.addEventListener('unhandledrejection',e=>{p.unhandled++;p.errors.push(String(e.reason))});
const warn=console.warn;console.warn=(...x)=>{p.warnings.push(x.map(String).join(' '));warn(...x)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
try{
 document.getElementById('cloud-entry').classList.add('hidden');document.querySelector('.hud-layer').classList.add('hidden');document.querySelector('.cloud-room-bar').classList.add('hidden');
 const config=await loadGameConfig();applyServerLayout(config,contract.layout);const scene=new CabinScene(document.getElementById('scene'),config);scene.setCockpitButtonWhitelist(['toggle_gear','toggle_autopilot']);
 const variants=[['cockpit',approach,{piloting:true,x:-.42,z:-6.15,yaw:0,pitch:-.04},'high'],['cabin',boarding,{piloting:false,x:0,z:4.0,yaw:.16,pitch:-.05},'high'],['portholes',boarding,{piloting:false,x:0,z:.2,yaw:Math.PI/2,pitch:0},'high'],['portholes-low',boarding,{piloting:false,x:0,z:.2,yaw:Math.PI/2,pitch:0},'low']];
 for(const [label,raw,pose,quality] of variants){
  const snapshot=normalizeFlightState(structuredClone(raw));const self=snapshot.players.find(x=>x.id===101);Object.assign(self,pose);snapshot.flight.turbulence=0;
  if(label==='cockpit'){snapshot.flight.pitchDeg=0;snapshot.flight.rollDeg=0;snapshot.flight.altitudeM=38;snapshot.flight.thresholdDistanceM=350}
  scene.setQuality(quality);scene.render(snapshot,101,0,.05);
  for(let i=0;i<4;i++){await new Promise(r=>requestAnimationFrame(r));scene.render(snapshot,101,0,.016)}
  p.samples.push({label,quality,visibleWidth:config.layout.width,fov:scene.camera.fov,camera:scene.camera.position.toArray(),calls:scene.renderer.info.render.calls,triangles:scene.renderer.info.render.triangles,geometries:scene.renderer.info.memory.geometries,textures:scene.renderer.info.memory.textures,rivetsVisible:scene.portholeDetails?.some(x=>x.visible) ?? false});
  const result=await fetch('/__probe__/image',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({run:p.run,self:p.self,label,png:scene.renderer.domElement.toDataURL('image/png')})});if(!result.ok)throw Error('image failed');
 }
 p.stage='R5视觉验证完成';p.image=true;
}catch(e){p.errors.push(e.message);p.stage='failed'}
await fetch('/__probe__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});
