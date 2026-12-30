// Round 5 interior geometry adapted from Gemini's circular-wall design.
// Only presentation: width, door anchors and all movement remain server-owned.
import * as THREE from "three";

export function getCockpitViewPose(player, flight = {}) {
  const leanX = Math.max(-0.08, Math.min(0.08, ((flight.rollDeg || 0) / 35) * 0.06));
  return {
    origin: { x: -0.42 + leanX, y: 1.56, z: -6.10 },
    yaw: Math.max(-0.85, Math.min(0.85, player.yaw * 0.72)),
    pitch: Math.max(-1.15, Math.min(0.45, player.pitch)),
  };
}

export function buildMetallicPortholeWall(layout, side, { wallMat, chromeMat, glassMat }) {
  const group = new THREE.Group();
  group.name = side < 0 ? "porthole-wall-left" : "porthole-wall-right";
  const wx = side * (layout.width / 2 + 0.06);
  const startZ = -5.6, endZ = layout.length / 2;
  const centerY = 1.4, height = 1.04, radius = 0.30;
  const doorZ = layout.stations.cabinDoor.z, doorHalfWidth = 1.05 / 2;
  const spans = side < 0 ? [[startZ, doorZ - doorHalfWidth], [doorZ + doorHalfWidth, endZ]] : [[startZ, endZ]];
  const centers = [];
  for (let z = -4.6; z <= Math.min(4.6, endZ - 0.5); z += 1.52) centers.push(z);
  for (const [start, end] of spans) {
    if (end <= start) continue;
    const length = end - start;
    // Full band with true holes; splitting the left wall also preserves the open door.
    const shape = new THREE.Shape();
    shape.moveTo(0,0);shape.lineTo(length,0);shape.lineTo(length,height);shape.lineTo(0,height);shape.closePath();
    for (const z of centers.filter(z => z > start + radius && z < end - radius)) {
      const hole = new THREE.Path();hole.absarc(z-start,height/2,radius,0,Math.PI*2,true);shape.holes.push(hole);
    }
    const geometry = new THREE.ExtrudeGeometry(shape,{depth:0.14,bevelEnabled:false,curveSegments:20,steps:1});
    geometry.rotateY(-Math.PI/2);
    const panel = new THREE.Mesh(geometry,wallMat);
    // The same centered X transform on both sides avoids a 14cm left-wall offset.
    panel.position.set(wx+0.07,centerY-height/2,start);
    panel.name = "porthole-panel";group.add(panel);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.14,0.90,length),wallMat);
    lower.position.set(wx,0.45,(start+end)/2);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.16,0.06,length),chromeMat);
    belt.position.set(wx,0.90,(start+end)/2);
    group.add(lower,belt);
  }
  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.14,0.78,endZ-startZ),wallMat);
  upper.position.set(wx,2.28,(startZ+endZ)/2);group.add(upper);
  const bezelMat = new THREE.MeshStandardMaterial({color:0x1e293b,roughness:0.35,metalness:0.68});
  const parts = [
    [new THREE.TorusGeometry(radius+0.055,0.048,10,24),bezelMat,-side*0.065,"porthole-bezels"],
    [new THREE.TorusGeometry(radius+0.012,0.024,8,24),chromeMat,-side*0.075,"porthole-rings"],
    [new THREE.CircleGeometry(radius-0.01,20),glassMat,0,"porthole-glass"],
  ];
  const dummy = new THREE.Object3D();
  for (const [geo,mat,offset,name] of parts) {
    const mesh = new THREE.InstancedMesh(geo,mat,centers.length);mesh.name=name;
    centers.forEach((z,i)=>{dummy.position.set(wx+offset,centerY,z);dummy.rotation.set(0,Math.PI/2,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});
    mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh);
  }
  // One draw per side, rather than eight separate meshes per window.
  const rivets = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012,6,6),chromeMat,centers.length*8);
  rivets.name="porthole-rivets";
  centers.forEach((z,i)=>{for(let r=0;r<8;r++){const angle=r/8*Math.PI*2;dummy.position.set(wx-side*0.105,centerY+Math.sin(angle)*(radius+0.055),z+Math.cos(angle)*(radius+0.055));dummy.rotation.set(0,0,0);dummy.updateMatrix();rivets.setMatrixAt(i*8+r,dummy.matrix)}});
  rivets.instanceMatrix.needsUpdate=true;rivets.computeBoundingSphere();group.add(rivets);
  group.userData.detailMeshes=[rivets];
  group.userData.windowCenters=centers.map(z=>({x:wx,y:centerY,z}));
  group.userData.authoritativeWidth=layout.width;
  return group;
}
