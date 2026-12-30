// Presentation only: authoritative range/facing prefilter, then one shared center target.
import { getCameraForward, pickCenterRayTarget } from "../render/Targeting.js";

export function facing(self, target, reach) {
  const dx = target.x - self.x, dz = target.z - self.z, d = Math.hypot(dx, dz);
  return d <= reach && (d < 0.2 || (-Math.sin(self.yaw) * dx - Math.cos(self.yaw) * dz) / d >= 0.25);
}
export function visibleStation(self, target, boxes = []) {
  const origin = [self.x, 1.56, self.z];
  const delta = [target.x - self.x, target.y - 1.56, target.z - self.z];
  for (const b of boxes) {
    const bounds = [[b.x - b.width / 2, b.x + b.width / 2], [0, b.height ?? (b.z < -6 ? 1.15 : 1.1)], [b.z - b.depth / 2, b.z + b.depth / 2]];
    let low = 0, high = 1;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(delta[i]) < 1e-9) { if (origin[i] < bounds[i][0] || origin[i] > bounds[i][1]) high = -1; }
      else { const values = bounds[i].map(v => (v - origin[i]) / delta[i]).sort((a,b) => a-b); low = Math.max(low, values[0]); high = Math.min(high, values[1]); }
    }
    if (low <= high && high > 0.02 && low < 0.98) return false;
  }
  return true;
}
export function flightGiveHint(snapshot, selfId) {
  const self = snapshot?.players.find(p => p.id === selfId);
  if (!self?.held || self.piloting || snapshot.phase === "debrief") return null;
  const other = snapshot.players.filter(p => p.id !== selfId && p.connected && !p.held && !p.piloting && facing(self, p, 1.7))
    .sort((a,b) => Math.hypot(a.x-self.x,a.z-self.z)-Math.hypot(b.x-self.x,b.z-self.z))[0];
  return other ? { type: "give", target: other.id, label: `按 [G] 递给 ${other.name}` } : null;
}
export function flightInteraction(snapshot, selfId, layout, scene) {
  const self = snapshot?.players.find(p => p.id === selfId), f = snapshot?.flight;
  if (!self || !layout || snapshot.phase === "debrief") return null;
  const enabled = name => snapshot.capabilities.actions.includes(name);
  if (self.piloting) {
    const button = scene?.getCenterAimedCockpitButton(snapshot, selfId);
    if (button && enabled(button.type)) return button;
    if ((snapshot.phase === "boarding" && f.speedKmh < 1) || (snapshot.phase === "cruise" && f.autopilot))
      return {type:"leave_cockpit",label:"按 [E] 离开驾驶席"};
    return {type:"hint",label:"Shift 加油门 · W 压低 / S 拉起 · P 自动驾驶 · L 起落架"};
  }
  const candidates = [];
  const meals = snapshot.protocol === 3 && snapshot.capabilities.meals === true && f.serviceEnabled === true;
  if (meals && !f.paused) {
    const station=layout.stations.microwave;
    if(station&&enabled('microwave')&&facing(self,station,station.reach)&&visibleStation(self,station,layout.colliders))
      candidates.push({...station,type:'microwave',radius:.28});
    if(snapshot.service?.window==='open'&&self.held)for(const p of snapshot.passengers){
      if(!p.served&&enabled('serve_passenger')&&facing(self,p,p.reach)&&visibleStation(self,p,layout.colliders))
        candidates.push({...p,type:'serve_passenger',targetId:p.id,radius:.3});
    }
  }
  for (const [name,type] of [["pilotSeat","enter_cockpit"],["cabinDoor","toggle_door"]]) {
    const target = layout.stations[name];
    if (!target || !enabled(type) || (type === "enter_cockpit" && (self.held || f.pilotId !== null)) || (type === "toggle_door" && snapshot.phase !== "boarding")) continue;
    if (facing(self,target,target.reach) && visibleStation(self,target,layout.colliders)) candidates.push({...target,type,radius:0.3});
  }
  if (!self.held) for (const item of snapshot.items) {
    if (item.owner === null && (!meals || item.location === 'world') && facing(self,item,1.85)) candidates.push({...item,y:item.y+0.08,type:"grab",item:item.id,radius:0.21});
  }
  const hit = pickCenterRayTarget({x:self.x,y:1.56,z:self.z},getCameraForward(self.yaw,self.pitch),candidates,{maxReach:2.65,maxAngleRad:0.24});
  if (!hit) return flightGiveHint(snapshot,selfId);
  if(hit.type==='microwave')return {type:'microwave',label:snapshot.microwave.state==='ready'?'按 [E] 取出热餐':snapshot.microwave.state==='cooking'?'按 [E] 查看炉内状态':'按 [E] 将冷餐放入微波炉'};
  if(hit.type==='serve_passenger')return {type:'serve_passenger',targetId:hit.targetId,label:`按 [E] 送餐给 ${hit.seatLabel}`};
  const label = hit.type === "grab" ? `按 [E] 拿起 ${hit.name}` : hit.type === "enter_cockpit" ? "按 [E] 进入驾驶席" : `按 [E] ${f.doorOpen ? "关闭" : "打开"}后登机门`;
  return {type:hit.type,...(hit.type === "grab" ? {item:hit.item} : {}),label};
}
