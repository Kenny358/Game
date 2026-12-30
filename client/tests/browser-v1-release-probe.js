// Isolated V1 regression. All commands are production keyboard/mouse DOM events.
import { InputController } from '../cabin3d/src/input/InputController.js';
import { SocketTransport } from '../cabin3d/src/net/SocketTransport.js';
import { CabinScene } from '../cabin3d/src/render/CabinScene.js';
const cfg=JSON.parse(document.getElementById('cabin-config').textContent),run=document.querySelector('meta[name="browser-probe-run"]').content;
const role=new URLSearchParams(location.search).get('auto'),p={run,mode:'training',self:cfg.self,stage:'boot',errors:[],unhandled:0,hud:{},samples:[]};
let input,t,scene;const b=InputController.prototype._bind;InputController.prototype._bind=function(){input=this;return b.call(this)};
const c=SocketTransport.prototype.connect;SocketTransport.prototype.connect=function(...a){t=this;this.onResult(r=>(p.hud.results||=[]).push(r));return c.apply(this,a)};
const r=CabinScene.prototype.render;CabinScene.prototype.render=function(...a){scene=this;return r.apply(this,a)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),me=()=>t.lastSnapshot.players.find(x=>x.id===cfg.self),other=()=>t.lastSnapshot.players.find(x=>x.id!==cfg.self&&x.connected),cup=()=>t.lastSnapshot.items.find(x=>x.id==='cup');
async function save(){await fetch('/__probe__/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})}
function fail(e){p.stage='failed';p.errors.push(e.message);save().catch(()=>{})}window.addEventListener('unhandledrejection',e=>{p.unhandled++;fail(e.reason)});window.addEventListener('error',e=>fail(Error(e.message)));
async function until(f,label,ms=30000){const end=performance.now()+ms;while(!f()){if(performance.now()>end)throw Error('timeout '+label);await sleep(50)}}
function tap(code){for(const type of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true}))}
const canvas=document.getElementById('scene');function aim(o){const self=me(),yaw=Math.atan2(-(o.x-self.x),-(o.z-self.z));canvas.dispatchEvent(new MouseEvent('mousedown',{button:0,clientX:200,clientY:300,bubbles:true}));window.dispatchEvent(new MouseEvent('mousemove',{clientX:200-(yaw-input.yaw)/.0045,clientY:300,bubbles:true}));window.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true}))}
await import('../cabin3d/src/main.js');
(async()=>{await until(()=>scene&&input&&t?.welcomed&&!document.getElementById('cloud-enter').disabled,'ready');document.getElementById('mute-btn').click();document.getElementById('cloud-enter').click();canvas.requestPointerLock=()=>Promise.reject(new DOMException('test','NotAllowedError'));
 if(cfg.protocol!==1||document.body.dataset.hudMode!=='cloud-training')throw Error('V1 mode changed');p.hud.mode='cloud-training';if(document.getElementById('aircraft-minimap').getBoundingClientRect().height!==0)throw Error('V1 minimap exposed');p.hud.minimapHidden=true;p.hud.cockpitButtons=scene.allowedCockpitActions?.size;if(p.hud.cockpitButtons!==0)throw Error('V1 flight buttons visible');
 p.stage='ready';await save();await until(()=>other(),'second user',60000);
 if(role==='b'){await until(()=>me().held==='cup','receive cup');p.hud.received=true;aim(other());tap('KeyG');await until(()=>p.hud.results?.length>=1,'return result');if(!p.hud.results[0].ok)throw Error('return rejected');p.hud.returned=true;p.stage='自动验收完成';await save();return}
 aim(cup());tap('KeyE');await until(()=>me().held==='cup','grab cup');p.hud.grabbed=true;aim(other());tap('KeyG');await until(()=>p.hud.results?.length>=2,'give result');if(!p.hud.results[1].ok)throw Error('give rejected');p.hud.given=true;await until(()=>me().held==='cup','returned cup');tap('KeyQ');await until(()=>cup().owner===null&&!me().held,'drop cup');p.hud.dropped=true;
 aim({x:me().x,z:me().z-3});const before={x:me().x,z:me().z};window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',bubbles:true}));await sleep(600);window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',bubbles:true}));await sleep(250);p.hud.moved=Math.hypot(me().x-before.x,me().z-before.z)>.6;if(!p.hud.moved)throw Error('walking failed');
 tap('KeyP');tap('KeyL');await sleep(100);if(t.lastSnapshot.flight.pilotId)throw Error('V1 flight enabled');p.stage='自动验收完成';await save();})().catch(fail);
