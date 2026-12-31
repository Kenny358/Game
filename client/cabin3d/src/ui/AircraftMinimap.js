// Adapted from Gemini's SVG aircraft status map. Existing V2/V3/P4 snapshots only.
const SVG_NS='http://www.w3.org/2000/svg';
const COLLAPSED_STORAGE_KEY='cabin_minimap_collapsed';
const setAttr=(el,key,value)=>{const text=String(value);if(typeof el.getAttribute!=='function'||el.getAttribute(key)!==text)el.setAttribute?.(key,text)};
const setText=(el,value)=>{if(el.textContent!==value)el.textContent=value};
function svg(tag,attrs={}){const el=document.createElementNS(SVG_NS,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,String(v));return el}
function readSavedCollapsed(){
 try{return window.localStorage?.getItem(COLLAPSED_STORAGE_KEY)==='true'}catch{return false}
}
function saveCollapsed(flag){
 try{window.localStorage?.setItem(COLLAPSED_STORAGE_KEY,flag?'true':'false')}catch{}
}
export function mapWorldToMinimap(x,z,layout){
 if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(layout?.width)||layout.width<=0||!Number.isFinite(layout?.length)||layout.length<=0)return null;
 const clamp=value=>Math.max(-1,Math.min(1,value));
 return {cx:Math.round((80+clamp(x/(layout.width/2))*16)*100)/100,cy:Math.round((60+clamp(z/(layout.length/2))*46)*100)/100};
}
export class AircraftMinimap{
 constructor(container,options={}){
  this.container=container;this.layout=null;this.markers=new Map();this.connected=false;this.runId=null;
  this.onCollapseChange=typeof options?.onCollapseChange==='function'?options.onCollapseChange:null;
  this.collapsed=readSavedCollapsed();
  if(!container)return;
  container.textContent='';
  const header=document.createElement('div');header.className='minimap-heading';
  const titleEl=document.createElement('span');titleEl.className='minimap-title';titleEl.textContent='机组位置';
  const meta=document.createElement('span');meta.className='minimap-heading-right';
  this.connectionEl=document.createElement('span');this.connectionEl.className='minimap-connection';this.connectionEl.textContent='同步中';
  this.collapseBtn=document.createElement('button');this.collapseBtn.type='button';this.collapseBtn.className='minimap-toggle-btn';
  this._onCollapseClick=()=>this.toggleCollapsed();
  this.collapseBtn.addEventListener('click',this._onCollapseClick);
  meta.append(this.connectionEl,this.collapseBtn);
  header.append(titleEl,meta);
  const body=document.createElement('div');body.className='minimap-content';this.contentEl=body;
  this.svg=svg('svg',{viewBox:'0 0 160 120',class:'minimap-svg',role:'img','aria-label':'机组位置示意图，机头朝上'});
  this.bodyGroup=svg('g',{fill:'#64748b',class:'minimap-plane-shape'});
  for(const [tag,attrs]of [['rect',{x:60,y:10,width:40,height:100,rx:17}],['rect',{x:8,y:44,width:144,height:15,rx:7}],['rect',{x:40,y:94,width:80,height:10,rx:4}],['circle',{cx:47,cy:37,r:7,fill:'#94a3b8'}],['circle',{cx:113,cy:37,r:7,fill:'#94a3b8'}]])this.bodyGroup.append(svg(tag,attrs));
  this.playersLayer=svg('g',{class:'minimap-players'});this.svg.append(this.bodyGroup,this.playersLayer);
  const info=document.createElement('div');info.className='minimap-info';
  const label=document.createElement('small');label.textContent='耐久';this.hullEl=document.createElement('strong');this.hullEl.className='minimap-hull';this.hullEl.textContent='—';
  this.apEl=document.createElement('span');this.apEl.className='minimap-ap';this.apEl.textContent='AP —';
  info.append(label,this.hullEl,this.apEl);body.append(this.svg,info);container.append(header,body);
  this._applyCollapsedUi();
 }
 setLayout(layout){this.layout=layout}
 setVisible(flag){this.container?.classList.toggle('hidden',!flag)}
 setCollapsed(flag,{persist=true}={}){
  this.collapsed=Boolean(flag);
  if(persist)saveCollapsed(this.collapsed);
  this._applyCollapsedUi();
  this.onCollapseChange?.(this.collapsed);
 }
 toggleCollapsed(){this.setCollapsed(!this.collapsed)}
 _applyCollapsedUi(){
  if(!this.container)return;
  this.container.classList.toggle('is-collapsed',this.collapsed);
  if(this.collapseBtn){
   setText(this.collapseBtn,this.collapsed?'展开 [M]':'收起 [M]');
   setAttr(this.collapseBtn,'aria-expanded',String(!this.collapsed));
   setAttr(this.collapseBtn,'title',this.collapsed?'展开小地图 (快捷键 M)':'收起小地图 (快捷键 M)');
  }
 }
 setConnection(connected){
  this.connected=Boolean(connected);if(!this.container)return;
  this.container.classList.toggle('is-stale',!this.connected);
  setText(this.connectionEl,this.connected?'机头 ↑':'最后位置');
 }
 update(snapshot,selfId){
  if(!this.container||![2,3,4,5].includes(snapshot?.protocol))return;
  if(this.runId!==snapshot.runId){this.clearMarkers();this.runId=snapshot.runId}
  const f=snapshot.flight||{},hull=Number.isFinite(f.hull)&&f.hull>=0&&f.hull<=100?f.hull:null;
  setText(this.hullEl,hull===null?'—':`${Math.round(hull)}%`);
  const tone=hull===null?'unknown':hull<45?'danger':hull<75?'warn':'ok';
  this.hullEl.className=`minimap-hull ${tone}`;
  setAttr(this.bodyGroup,'fill',hull===null?'#64748b':hull<45?'#ef4444':hull<75?'#eab308':'#52b74a');
  setText(this.apEl,f.autopilot===true?'AP 开':f.autopilot===false?'AP 关':'AP —');
  this.apEl.classList.toggle('active',f.autopilot===true);
  const seen=new Set();
  for(const player of snapshot.players||[]){
   const point=mapWorldToMinimap(player.x,player.z,this.layout);
   if(!point||!Number.isSafeInteger(player.id)||player.id<=0||seen.has(player.id))continue;
   seen.add(player.id);
   let marker=this.markers.get(player.id);
   if(!marker){
    const dot=svg('circle',{'data-player-id':player.id,tabindex:'0',role:'img'}),title=svg('title');dot.append(title);this.playersLayer.append(dot);marker={dot,title};this.markers.set(player.id,marker);
   }
   const self=player.id===selfId,offline=player.connected!==true;
   const name=`${player.name}${self?'（你）':''}${offline?' · 离线，最后位置':''}`;
   setText(marker.title,name);setAttr(marker.dot,'aria-label',name);
   setAttr(marker.dot,'cx',point.cx);setAttr(marker.dot,'cy',point.cy);setAttr(marker.dot,'r',self?3.4:2.5);
   setAttr(marker.dot,'fill',offline?'#64748b':self?'#facc15':'#38bdf8');
   setAttr(marker.dot,'stroke',self?'#0f172a':'#e2e8f0');setAttr(marker.dot,'stroke-width',self?1.5:.65);
   setAttr(marker.dot,'class',`minimap-player${self?' is-self':''}${offline?' is-offline':''}`);
  }
  for(const[id,marker]of this.markers)if(!seen.has(id)){marker.dot.remove();this.markers.delete(id)}
  const validLayout=mapWorldToMinimap(0,0,this.layout)!==null;
  setText(this.connectionEl,!validLayout?'待同步布局':this.connected?'机头 ↑':'最后位置');
 }
 clearMarkers(){for(const{dot}of this.markers.values())dot.remove();this.markers.clear()}
 dispose(){this.collapseBtn?.removeEventListener?.('click',this._onCollapseClick);this.onCollapseChange=null;this.clearMarkers();if(this.container)this.container.textContent='';this.layout=null}
}
