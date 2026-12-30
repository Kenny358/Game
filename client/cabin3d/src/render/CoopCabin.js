// Small, gated extraction of Gemini's microwave status presentation. No clocks.
import {createBubbleSprite,updateBubbleSprite} from './TextureFactory.js';
export function updateCoopCabin(scene,snapshot){
  const enabled=snapshot.protocol===3&&snapshot.capabilities?.meals===true&&snapshot.flight.serviceEnabled===true;
  if(!enabled){if(scene.coopMicrowaveStatus)scene.coopMicrowaveStatus.visible=false;return;}
  if(!scene.coopMicrowaveStatus){
    const p=scene.config.layout.stations.microwave;
    scene.coopMicrowaveStatus=createBubbleSprite();
    scene.coopMicrowaveStatus.scale.set(.76,.30,1);
    scene.coopMicrowaveStatus.position.set(p.x-.08,p.y+.44,p.z);
    scene.scene.add(scene.coopMicrowaveStatus);
  }
  const mw=snapshot.microwave,window=snapshot.service.window;
  const title=window==='closed'?'配餐窗口结束':window==='paused'?'配餐已暂停':mw.state==='cooking'?'🔥 加热中':mw.state==='ready'?'🔔 热餐就绪':'配餐微波炉';
  const sub=mw.state==='cooking'?`服务器剩余 ${Math.ceil(mw.remainingSec)}s`:mw.state==='ready'?'空手按 [E] 取出':'拿冷餐，巡航时按 [E]';
  updateBubbleSprite(scene.coopMicrowaveStatus,title,sub,mw.state==='ready'?'#22c55e':'#f59e0b');
}
