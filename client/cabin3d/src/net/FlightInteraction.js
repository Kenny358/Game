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
  if (!other) return null;
  const heldItem = snapshot.items?.find(it => it.id === self.held) || null;
  const meals = [3,5].includes(snapshot.protocol) && snapshot.capabilities?.meals === true && snapshot.flight?.serviceEnabled === true;
  const isMealId = (id) => /^meal_\d+$/.test(id || "");
  if (meals && heldItem && isMealId(heldItem.id)) {
    const tag = heldItem.heated ? "🔥 " : "🧊 ";
    return { type: "give", target: other.id, label: `按 [G] 递交 ${tag}${heldItem.name} 给 ${other.name}` };
  }
  return { type: "give", target: other.id, label: `按 [G] 递给 ${other.name}` };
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
  const meals = [3,5].includes(snapshot.protocol) && snapshot.capabilities.meals === true && f.serviceEnabled === true;
  const isMealId = id => /^meal_[12]$/.test(id || "");
  const heldItem = self.held ? snapshot.items.find(it => it.id === self.held) || null : null;
  if ([4,5].includes(snapshot.protocol) && snapshot.capabilities.maintenance === true && !f.paused
      && ['cruise','approach'].includes(snapshot.phase) && enabled('repair_hazard')) {
    for (const h of snapshot.hazards || []) {
      if (facing(self,h,h.reach) && visibleStation(self,h,layout.colliders))
        candidates.push({...h,type:'repair_hazard',hazardId:h.id,radius:.35});
    }
  }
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
  if (hit.type === "repair_hazard") return {type:"repair_hazard",hazardId:hit.hazardId,label:heldItem?.id === "wrench" ? "按 [E] 用扳手修复客舱漏水" : "客舱漏水 · 先拿维修扳手，再按 [E]"};
  if (hit.type === "microwave") {
    const mw = snapshot.microwave || { state: "idle", remainingSec: 0 };
    const win = snapshot.service?.window || "preflight";
    const isMeal = Boolean(heldItem && isMealId(heldItem.id));
    let label = "按 [E] 将冷餐放入微波炉";
    if (mw.state === "ready") {
      label = self.held ? "需空手按 [E] 取出热餐（先按 Q 放下）" : "按 [E] 取出热餐";
    } else if (mw.state === "cooking") {
      const rem = Number.isFinite(mw.remainingSec) ? Math.max(0, Math.ceil(mw.remainingSec)) : null;
      label = rem !== null ? `微波炉加热中（服务器剩余 ${rem}s）` : "微波炉加热中";
    } else if (win === "preflight") {
      label = "配餐微波炉（巡航后开放加热）";
    } else if (win === "closed") {
      label = "配餐窗口已结束（准备降落）";
    } else if (isMeal && !heldItem.heated) {
      label = "按 [E] 放入微波炉加热（10s）";
    } else if (isMeal && heldItem.heated) {
      label = "热餐已就绪，请送给等待热餐的乘客";
    } else {
      label = "需手持冷餐按 [E] 加热";
    }
    return { type: "microwave", label };
  }
  if (hit.type === "serve_passenger") {
    const isMeal = Boolean(heldItem && isMealId(heldItem.id));
    const label = heldItem?.heated
      ? `按 [E] 送热餐给 ${hit.seatLabel}`
      : isMeal
        ? `${hit.seatLabel} 需要热餐（请先加热）`
        : `${hit.seatLabel} 需要热航空餐`;
    return { type: "serve_passenger", targetId: hit.targetId, label };
  }
  if (hit.type === "grab") {
    const mealTag = meals && isMealId(hit.item)
      ? (hit.heated ? "🔥 " : "🧊 ")
      : "";
    return { type: "grab", item: hit.item, label: `按 [E] 拿起 ${mealTag}${hit.name}` };
  }
  const label = hit.type === "grab" ? `按 [E] 拿起 ${hit.name}` : hit.type === "enter_cockpit" ? "按 [E] 进入驾驶席" : `按 [E] ${f.doorOpen ? "关闭" : "打开"}后登机门`;
  return {type:hit.type,...(hit.type === "grab" ? {item:hit.item} : {}),label};
}
