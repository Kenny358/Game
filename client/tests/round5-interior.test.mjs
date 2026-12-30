import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from 'three';
import { buildMetallicPortholeWall, getCockpitViewPose } from '../cabin3d/src/render/CabinInterior.js';
import { CabinScene } from '../cabin3d/src/render/CabinScene.js';
import { COCKPIT_BUTTON_SPECS, getCameraForward } from '../cabin3d/src/render/Targeting.js';
const contract=JSON.parse(fs.readFileSync(new URL('../../docs/flight-v2.contract.json',import.meta.url)));
function wall(side){return buildMetallicPortholeWall(contract.layout,side,{wallMat:new THREE.MeshStandardMaterial(),chromeMat:new THREE.MeshStandardMaterial(),glassMat:new THREE.MeshStandardMaterial({transparent:true,opacity:.16,side:THREE.DoubleSide})})}
function hits(group,y,z,side){group.updateMatrixWorld(true);return new THREE.Raycaster(new THREE.Vector3(0,y,z),new THREE.Vector3(side,0,0)).intersectObjects(group.children.filter(x=>x.name==='porthole-panel'||!x.isInstancedMesh),false)}
test('both metallic side panels have real circular openings and preserve server width',()=>{
 for(const side of [-1,1]){
  const group=wall(side);
  assert.equal(group.userData.authoritativeWidth,contract.layout.width);
  assert.equal(group.userData.windowCenters.length,7);
  for(const c of group.userData.windowCenters){
   assert.equal(Math.abs(c.x),contract.layout.width/2+.06);
   assert.equal(hits(group,c.y,c.z,side).length,0,'window center must see outside');
   assert.ok(hits(group,c.y+.23,c.z+.23,side).length>0,'diagonal outside circle must remain solid');
  }
 }
});
test('rear-left door aperture stays open and window rivets use bounded instancing',()=>{
 const group=wall(-1),door=contract.layout.stations.cabinDoor;
 assert.equal(hits(group,1.4,door.z,-1).length,0);
 const rivets=group.getObjectByName('porthole-rivets');assert.ok(rivets.isInstancedMesh);assert.equal(rivets.count,56);
 assert.ok(group.children.length<14,'no per-rivet draw calls');
});
test('panoramic pilot view and cockpit interaction share the exact eye and rotation',()=>{
 for(const spec of COCKPIT_BUTTON_SPECS.filter(x=>['toggle_gear','toggle_autopilot'].includes(x.actionType))){
  const player={id:101,piloting:true,yaw:0,pitch:0,overboard:false};const flight={rollDeg:12,gearDown:true,autopilot:false};
  const origin=getCockpitViewPose(player,flight).origin;
  const dx=spec.x-origin.x,dz=spec.z-origin.z;
  player.yaw=Math.atan2(-dx,-dz)/.72;player.pitch=Math.atan2(spec.y-origin.y,Math.hypot(dx,dz));
  const pose=getCockpitViewPose(player,flight);const camera=new THREE.PerspectiveCamera(74,1,0.08,450);
  camera.position.set(pose.origin.x,pose.origin.y,pose.origin.z);camera.rotation.order='YXZ';camera.rotation.set(pose.pitch,pose.yaw,.04,'YXZ');camera.updateMatrixWorld(true);
  const actual=camera.getWorldDirection(new THREE.Vector3()),expected=getCameraForward(pose.yaw,pose.pitch);
  assert.ok(actual.distanceTo(new THREE.Vector3(expected.x,expected.y,expected.z))<1e-10);
  const context={allowedCockpitActions:new Set(['toggle_gear','toggle_autopilot'])};
  const hint=CabinScene.prototype.getCenterAimedCockpitButton.call(context,{players:[player],flight},101);
  assert.equal(hint.type,spec.actionType);
 }
});
