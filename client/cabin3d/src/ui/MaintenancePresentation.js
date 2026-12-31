// Read-only presentation derived from frozen authority. Never dispatches an action.
export function cockpitStatus(snapshot) {
  const f=snapshot.flight||{};
  if(snapshot.phase==='debrief')return {left:'✈️ 当前驾驶',right:'本趟已结束',urgent:false};
  const pilot=snapshot.players?.find(p=>p.id===f.pilotId);
  if(pilot)return {left:'✈️ 当前驾驶',right:`${pilot.name}${pilot.connected===false?' · 离线':''}`,urgent:pilot.connected===false};
  if(f.autopilot===true&&snapshot.phase==='cruise'&&!f.paused)
    return {left:'🟢 当前驾驶',right:'AP 巡航 · 空手可接管',urgent:false};
  return {left:'⚠ 驾驶席空缺',right:'空手靠近驾驶位 [E]',urgent:f.paused===true||['takeoff','approach','rollout'].includes(snapshot.phase)};
}

export function maintenancePresentation(snapshot,selfId) {
  if(!((snapshot?.protocol===4&&snapshot.capabilities?.revision==='flight-maintenance-v1.0')||(snapshot?.protocol===5&&snapshot.capabilities?.revision==='flight-shift-v1.0'))
      ||snapshot.capabilities.maintenance!==true||snapshot.flight?.maintenanceEnabled!==true||!snapshot.maintenance)return null;
  const m=snapshot.maintenance,f=snapshot.flight,self=snapshot.players?.find(p=>p.id===selfId);
  const tool=snapshot.items?.find(i=>i.id==='wrench'),holder=snapshot.players?.find(p=>p.id===tool?.owner);
  const hasTool=self?.held==='wrench'&&tool?.owner===selfId;
  const ended=snapshot.phase==='debrief'||m.state==='ended',paused=f.paused===true;
  let toolLeft='🔧 扳手位置',toolRight='等待同步';
  if(tool?.location==='world'&&tool.owner===null){
    toolLeft=tool.y<.3?'🔧 扳手在地面黄标':'🔧 扳手在右后工具台';toolRight='空手对准 [E]';
  }else if(holder){
    toolLeft='🔧 扳手持有人';toolRight=`${holder.name}${holder.connected===false?' · 离线':''}`;
  }
  const rows=[{left:'🔧 本趟维修',right:`${m.repaired} / ${m.planned}`,urgent:m.state==='active'&&!ended}];
  if(m.state==='repaired')rows.push({left:'✅ 漏水已修复',right:ended?'本趟已结束':'准备落地'});
  else if(ended)rows.push({left:'本轮检修结束',right:m.spawned?'漏水未修复':'未触发故障'});
  else {
    rows.push({left:m.state==='active'?(paused?'⏸ 维修暂停':'💧 客舱管路漏水'):'巡航后一次漏水',
      right:m.state==='active'?(paused?'恢复驾驶后维修':self?.piloting?'请队友用扳手':hasTool?'靠近对准管路 [E]':'需维修扳手'):'可先取扳手',urgent:m.state==='active'});
    rows.push({left:toolLeft,right:toolRight});
  }
  const handHint=!hasTool?null:ended?'🔧 维修扳手 · 本趟已结束':m.state==='repaired'?'🔧 维修扳手 · 漏水已修复 · [Q] 放下'
    :paused?'🔧 维修扳手 · 等待恢复驾驶 · [G] 递交 · [Q] 放下'
    :m.state==='active'?'🔧 维修扳手 · 对准漏水 [E] · [G] 递交 · [Q] 放下'
    :'🔧 维修扳手 · 巡航后使用 · [G] 递交 · [Q] 放下';
  const leak=snapshot.hazards?.some(h=>h.id==='leak_1')?{
    title:ended?'漏水 · 本趟已结束':paused?'漏水 · 已暂停':'💧 客舱管路漏水',
    subtitle:ended?'本趟未修复':paused?'恢复驾驶后再维修':self?.piloting?'请队友持扳手维修':hasTool?'持扳手靠近对准管路'
      :holder?(holder.connected===false?'持扳手队友离线 · 等待':'请持扳手队友 [G] 递交')
      :tool?.y<.3?'先找地面黄标扳手':'先拿右后工具台扳手',
    accent:ended?'#94a3b8':paused?'#fbbf24':'#7dd3fc',animate:!ended&&!paused,
  }:null;
  return {rows,handHint,leak,toolKey:`${tool?.owner}:${tool?.location}:${tool?.y<.3}:${holder?.connected}:${holder?.name}`};
}
