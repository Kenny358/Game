import test from 'node:test';
import assert from 'node:assert/strict';
import {AircraftMinimap,mapWorldToMinimap} from '../cabin3d/src/ui/AircraftMinimap.js';
class El{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this._text='';this.parent=null;this.dataset={};this.style={setProperty(){}};this.classList={add:(...x)=>this.className=[...new Set([...this.className.split(' '),...x])].join(' '),remove:(...x)=>this.className=this.className.split(' ').filter(k=>!x.includes(k)).join(' '),contains:x=>this.className.split(' ').includes(x),toggle:(x,on)=>{const has=this.classList.contains(x);(on??!has)?this.classList.add(x):this.classList.remove(x)}}}
 get className(){return this.attrs.class||''}set className(x){this.attrs.class=x}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join('')}set textContent(x){this._text=String(x);this.children=[]}
 append(...nodes){for(const x of nodes){x.parent=this;this.children.push(x)}}appendChild(x){this.append(x);return x}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}
 setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]??null}
 addEventListener(){}getBoundingClientRect(){return {height:88,bottom:88}}
}
function dom(){const container=new El('section');globalThis.document={createElement:tag=>new El(tag),createElementNS:(_,tag)=>new El(tag),getElementById:id=>id==='aircraft-minimap'?container:null,querySelector:()=>null,body:new El('body'),documentElement:new El('html')};globalThis.window={addEventListener(){},removeEventListener(){}};globalThis.ResizeObserver=undefined;return container}
const layout={width:3.8,length:15};
const snapshot=(players,flight={hull:100,autopilot:false},runId='first')=>({protocol:2,runId,players,flight});
const peers=[{id:1,name:'Captain',x:0,z:-7.5,connected:true},{id:2,name:'<img src=x onerror=bad>',x:1.9,z:7.5,connected:true}];
test('protocol 3 crew uses the same authoritative minimap projection',()=>{
 const root=dom(),map=new AircraftMinimap(root);map.setLayout(layout);map.update({...snapshot(peers),protocol:3},1);
 assert.equal(map.markers.size,2);assert.equal(map.hullEl.textContent,'100%');assert.equal(map.apEl.textContent,'AP 关');
});
test('position projection uses authenticated cabin dimensions and does not invent unknown coordinates',()=>{
 assert.deepEqual(mapWorldToMinimap(0,-7.5,layout),{cx:80,cy:14});assert.deepEqual(mapWorldToMinimap(1.9,7.5,layout),{cx:96,cy:106});
 assert.deepEqual(mapWorldToMinimap(1.9,7.5,{width:7.6,length:30}),{cx:88,cy:83});
 assert.equal(mapWorldToMinimap(undefined,0,layout),null);assert.equal(mapWorldToMinimap(0,0,null),null);
});
test('each authoritative peer gets a stable marker; departures and restart clear stale entries',()=>{
 const map=new AircraftMinimap(dom());map.setLayout(layout);map.update(snapshot(peers),1);assert.equal(map.markers.size,2);
 const old=map.markers.get(2).dot;assert.equal(old.getAttribute('cx'),'96');assert.equal(map.markers.get(2).title.textContent,peers[1].name);
 map.update(snapshot([peers[0],{...peers[1],x:0,connected:false}]),1);assert.equal(map.markers.get(2).dot,old);assert.equal(old.getAttribute('cx'),'80');assert.ok(old.getAttribute('class').includes('is-offline'));
 map.update(snapshot([peers[0]]),1);assert.equal(map.markers.size,1);assert.equal(old.parent,null);
 const own=map.markers.get(1).dot;map.update(snapshot([peers[0]],undefined,'second'),1);assert.notEqual(map.markers.get(1).dot,own);map.update(snapshot([]),1);assert.equal(map.markers.size,0);
});
test('hull/AP reflect actual data, including zero and unknown; no fuel or hazards are created',()=>{
 const root=dom(),map=new AircraftMinimap(root);map.setLayout(layout);map.update(snapshot(peers,{hull:0,autopilot:false,fuel:100,hazards:[{}]}),1);
 assert.equal(map.hullEl.textContent,'0%');assert.equal(map.apEl.textContent,'AP 关');assert.equal(map.bodyGroup.getAttribute('fill'),'#ef4444');
 map.update(snapshot(peers,{hull:68,autopilot:true}),1);assert.equal(map.hullEl.textContent,'68%');assert.ok(map.apEl.classList.contains('active'));
 map.update(snapshot(peers,{}),1);assert.equal(map.hullEl.textContent,'—');assert.equal(map.apEl.textContent,'AP —');assert.equal(map.fuelEl,undefined);assert.equal(map.hazardLayer,undefined);
});
test('local disconnection explicitly marks last positions and hide/dispose release map nodes',()=>{
 const root=dom(),map=new AircraftMinimap(root);map.setLayout(layout);map.update(snapshot(peers),1);map.setConnection(false);assert.ok(root.classList.contains('is-stale'));assert.equal(map.connectionEl.textContent,'最后位置');
 map.setConnection(true);assert.equal(map.connectionEl.textContent,'机头 ↑');map.setVisible(false);assert.ok(root.classList.contains('hidden'));map.dispose();assert.equal(map.markers.size,0);assert.equal(root.children.length,0);
});
test('HUD only exposes the minimap in V2 and accepts raw snapshot updates separately from render frames',async()=>{
 const root=dom();const {HudController}=await import('../cabin3d/src/ui/HudController.js');const hud=new HudController();
 hud.setMode('cloud-flight',{layout});hud.setNetStatus({connected:true});hud.updateMinimap(snapshot(peers),1);assert.equal(hud.minimap.markers.size,2);assert.equal(root.classList.contains('hidden'),false);
 hud.setMode('cloud-training');hud.updateMinimap(snapshot([]),1);assert.equal(root.classList.contains('hidden'),true);assert.equal(hud.minimap.markers.size,2);hud.dispose();assert.equal(root.children.length,0);
});
