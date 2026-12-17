import {artwork} from './embedded-art.js';
import rawGeometry from './seat-raw-geometry.js?v=seat6';
import {seatFrames,seatAssets} from './seat-source.js?v=seat1';
const routeMap={'52:23858':'seat-detail','52:23368':'seat-vent','52:23394':'seat-vent-on','52:23485':'seat-heat','52:23512':'seat-heat-on','52:23666':'seat-rotate','52:23714':'seat-rotate-set','52:23762':'seat-tilt','52:23793':'seat-tilting','52:23824':'seat-tilt-set','52:23551':'seat-climate','52:23567':'seat-balance','52:23583':'seat-welcome','52:23637':'seat-welcome-prompt','52:23610':'seat-welcome-set','52:24212':'seat-position','52:24243':'seat-position-selected','52:24274':'seat-marking','52:24297':'seat-marked','52:23979':'seat-buckle-alert','52:24091':'seat-leg-alert','1:5742':'dashboard'};
const seatArtwork=/* seat artwork */{};
const tiltSources=/* tilt artwork */[];
const assetMap=new Map(seatAssets.map(a=>[a.id,a]));
const color=(c,a=1)=>`rgba(${Math.round(c.r*255)},${Math.round(c.g*255)},${Math.round(c.b*255)},${a})`;
function fill(paint,w=1,h=1){
 if(!paint||paint.visible===false)return '';
 if(paint.type==='SOLID')return color(paint.color,paint.opacity??1);
 if(paint.type.startsWith('GRADIENT')){
  const stops=paint.gradientStops.map(s=>`${color(s.color,(s.color.a??1)*(paint.opacity??1))} ${s.position*100}%`).join(',');
  if(paint.type==='GRADIENT_RADIAL')return `radial-gradient(ellipse at 50% 50%,${stops})`;
  const t=paint.gradientTransform,det=t[0][0]*t[1][1]-t[0][1]*t[1][0];
  const dx=t[1][1]/det*w,dy=-t[1][0]/det*h;
  return `linear-gradient(${Math.atan2(dx,-dy)*180/Math.PI}deg,${stops})`;
 }
 return '';
}
function typeStyle(el,r){
 const family=r.fontName?.family||'PingFang SC';
 el.style.fontFamily=family.includes('FZLanTingHei')?'DesignMedium,"PingFang SC",sans-serif':`"${family}","PingFang SC",-apple-system,sans-serif`;
 el.style.fontWeight=family.includes('FZLanTingHei')?'600':String(r.fontWeight||400);
 el.style.fontSize=`${r.fontSize||14}px`;
 el.style.lineHeight=r.lineHeight?.unit==='PIXELS'?`${r.lineHeight.value}px`:r.lineHeight?.unit==='PERCENT'?String(r.lineHeight.value/100):'1.4';
 if(r.letterSpacing?.value)el.style.letterSpacing=r.letterSpacing.unit==='PIXELS'?`${r.letterSpacing.value}px`:`${r.letterSpacing.value/100}em`;
 el.style.color=fill(r.fills?.find(f=>f.visible!==false))||'#111';
}
function decorate(el,r){
 const paints=(r.fills||[]).filter(f=>f.visible!==false).map(f=>fill(f,r.b.width,r.b.height)).filter(Boolean);
 if(paints.length)el.style.background=paints.reverse().map(c=>c.startsWith('rgba')?`linear-gradient(${c},${c})`:c).join(',');
 if(r.opacity!==undefined)el.style.opacity=r.opacity;
 if(typeof r.cornerRadius==='number')el.style.borderRadius=`${r.cornerRadius}px`;
 const stroke=r.strokes?.find(s=>s.visible!==false);if(stroke)el.style.boxShadow=`inset 0 0 0 ${r.strokeWeight||1}px ${fill(stroke)}`;
 const shadows=[];for(const e of r.effects||[]){if(e.visible===false)continue;if(e.type==='BACKGROUND_BLUR')el.style.backdropFilter=`blur(${e.radius}px)`;if(e.type==='DROP_SHADOW'||e.type==='INNER_SHADOW')shadows.push(`${e.type==='INNER_SHADOW'?'inset ':''}${e.offset.x}px ${e.offset.y}px ${e.radius}px ${e.spread||0}px ${color(e.color,e.color.a)}`);}
 if(shadows.length)el.style.boxShadow=shadows.join(',');
 if(r.clipsContent)el.style.overflow='hidden';
}
function wire(el,target,label){el.dataset.seatRoute=target;el.dataset.hotspot='';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);el.classList.add('seat-action');}
function labelFor(r,frame){
 const labels={'52:23884':'查看支撑腿告警','52:23885':'查看安全卡扣告警','52:23895':'打开通风控制','52:23901':'打开加热控制','52:23908':'打开旋转控制','52:23926':'打开倾斜控制','52:23934':'打开智能温控','52:23943':'打开动态平衡','52:23950':'打开迎宾模式','52:23388':'开启一档通风','52:23506':'开启一档加热','52:23671':'设置反向','52:23698':'快速设置旋转','52:23767':'向下倾斜','52:23586':'开启迎宾模式','52:24237':'选择右侧座舱'};
 if(labels[r.id])return labels[r.id];
 if(r.name==='返回热区')return '返回汽座详情区域';
 if(r.name==='Frame 2116769094')return '返回上一页';
 const inside=frame.rows.filter(n=>n.type==='TEXT'&&n.b.x>=r.b.x&&n.b.y>=r.b.y&&n.b.x+n.b.width<=r.b.x+r.b.width+1&&n.b.y+n.b.height<=r.b.y+r.b.height+1).map(n=>n.text).join('');
 return inside||'继续';
}
function rawProduct(el,key){
 const geometry=rawGeometry[key];if(!geometry)return false;
 el.style.mixBlendMode='normal';el.style.overflow='hidden';
 if(key==='52:23490')el.style.maskImage='linear-gradient(to bottom,#000 74%,transparent 84%)';
 if(['52:23802','52:23834'].includes(key))el.style.maskImage='linear-gradient(to bottom,#000 72%,transparent 80%)';
 const combined = {'52:23963':'assets/seat-layer-detail.webp','52:23490':'assets/seat-layer-front.webp'}[key];
 if (combined) {
  const image = new Image();
  image.alt = '';
  image.decoding = 'async';
  image.src = combined;
  el.append(image);
  return true;
 }
 for(const part of geometry){const box=document.createElement('div'),im=document.createElement('img'),m=part.fill.imageTransform,t=part.t;
 im.loading='lazy';im.decoding='async';
 Object.assign(box.style,{position:'absolute',left:'0',top:'0',width:`${part.w}px`,height:`${part.h}px`,overflow:'hidden',transformOrigin:'0 0',transform:`matrix(${t[0][0]},${t[1][0]},${t[0][1]},${t[1][1]},${t[0][2]},${t[1][2]})`});
 im.src=seatArtwork[part.fill.imageHash]||`assets/seat-raw-${part.fill.imageHash}.png`;im.alt='';im.draggable=false;Object.assign(im.style,{position:'absolute',maxWidth:'none',width:`${part.w/m[0][0]}px`,height:`${part.h/m[1][1]}px`,left:`${-m[0][2]*part.w/m[0][0]}px`,top:`${-m[1][2]*part.h/m[1][1]}px`});box.append(im);el.append(box);}
 return true;
}
// Boolean SUBTRACT source regions: full viewport minus image and control rectangles.
const returnHoles={
 '52:25752':[[46,164,273,378],[28,598,322,101]],
 '52:25764':[[46,164,273,378],[28,598,322,101]],
 '52:25776':[[6,169,353,459],[16,667,342,60]],
 '52:25797':[[46,164,273,323],[28,598,322,101],[16,516,343,70]],
};
function returnClip(id){const rect=([x,y,w,h])=>`M${x} ${y}h${w}v${h}h${-w}Z`;return `path(evenodd, '${[[0,0,375,812],...returnHoles[id]].map(rect).join(' ')}')`;}
function scene(frame,{overlay=false}={}){
 const rowsById = new Map(frame.rows.map(row => [row.id, row]));
 const rootRow=frame.rows[0],root=document.createElement('div');root.className='seat-canvas';root.style.height=`${frame.id==='52:23858'?1090:frame.h}px`;decorate(root,rootRow);
 const elements=new Map([[frame.id,root]]);
 for(const r of frame.rows.slice(1)){
  if(r.id==='I52:23672;2156:44240')continue;
  if(/Status Bar/.test(r.name)||r.visual&&r.b.height<=50&&/底部固定操作区|Frame 2053139518/.test(r.name))continue;
  const parent=elements.get(r.parent);if(!parent)continue;
  let a=assetMap.get(r.id);
  if(r.id==='52:23911')a={file:'assets/seat-rotate-figma.svg',render:r.b};
  if(r.id==='52:23929')a={file:'assets/seat-recline-updated.svg',render:r.b};
  if(r.id==='I52:23672;2156:44232')a={file:'assets/seat-cancel-updated.svg',render:{...r.b,x:r.b.x-20,y:r.b.y-10,width:157,height:88}};
  if(['52:23942','52:23949'].includes(r.id))a={file:'assets/seat-source-switch.svg',render:r.b};
  if(r.id==='52:23951')a={file:'assets/seat-source-welcome-card.svg',render:r.b};
  if(r.id==='52:23955')a={file:'assets/e4f6d.svg',render:r.b};
  if(r.visual&&!r.reactions.length&&(r.empty||a?.empty||!a))continue;
  const pr=rowsById.get(r.parent),el=document.createElement(r.type==='TEXT'?'p':'div');el.dataset.nodeId=r.id;el.dataset.name=r.name;el.className='seat-node';
  const b=r.visual&&a?.render&&!a.empty?a.render:r.b;
  if(r.id==='52:23951'){el.style.borderRadius='24px';el.style.overflow='hidden';}
  Object.assign(el.style,{left:`${b.x-pr.b.x}px`,top:`${b.y-pr.b.y}px`,width:`${Math.max(b.width,1)}px`,height:`${Math.max(b.height,1)}px`});
  if(r.visual){const rawKey=a?.key==='1773044060'?'52:23963':['1215750995','1032537727'].includes(a?.key)?'52:23490':a?.key==='917978676'?'52:23802':a?.key==='-589682046'?'52:23834':a?.key==='1260735845'?'52:23839':null;if(rawKey){rawProduct(el,rawKey);}else if(a&&!a.empty){const im=document.createElement('img');im.loading='lazy';im.decoding='async';im.src=artwork(a.file);im.alt='';im.draggable=false;if(['52:23911','52:23929'].includes(r.id))Object.assign(im.style,{inset:'6px',width:'32px',height:'32px'});el.append(im);}}
  else if(r.type==='TEXT'){
   typeStyle(el,r);el.style.textAlign=(r.textAlignHorizontal||'LEFT').toLowerCase();el.style.whiteSpace='pre-wrap';
   if(r.segments){for(const segment of r.segments){const span=document.createElement('span');typeStyle(span,segment);span.textContent=segment.characters;el.append(span);}}else el.textContent=r.text;
  }else decorate(el,r);
  for(const reaction of r.reactions){if(reaction.trigger?.type!=='ON_CLICK')continue;const a=(reaction.actions||[reaction.action]).find(a=>a?.destinationId);if(a&&routeMap[a.destinationId])wire(el,routeMap[a.destinationId],labelFor(r,frame));}
  if(r.name==='返回热区'){el.classList.add('seat-return-area');if(returnHoles[r.id]){el.style.clipPath=returnClip(r.id);el.dataset.returnHoles=JSON.stringify(returnHoles[r.id]);}}
  if(r.id==='52:24295')el.classList.add('seat-spinner');
  parent.append(el);elements.set(r.id,el);
 }
 // Keep fixed headers and indicators clear while the main detail canvas scrolls.
 if(frame.id==='52:23858'&&!overlay){const header=elements.get('52:23968');header.classList.add('seat-fixed-header');}
 return {root,elements};
}
const getFrame=id=>seatFrames.find(f=>f.id===id);
const seatStateKey='babycare-test:seat-controls';
function readSeatControls(){try{return JSON.parse(localStorage.getItem(seatStateKey)||'{}');}catch{return {};}}
function writeSeatControls(changes){localStorage.setItem(seatStateKey,JSON.stringify({...readSeatControls(),...changes}));}
function readSeatSwitches(){try{return JSON.parse(localStorage.getItem('babycare-test:seat-switches')||'{}');}catch{return {};}}
function refreshSeatSwitches(){const state=readSeatSwitches();document.querySelectorAll('[data-seat-switch]').forEach(button=>{button.setAttribute('aria-checked',String(state[button.dataset.seatSwitch]===true));});document.querySelector('#seat-detail [data-node-id="52:23934"]')?.classList.toggle('seat-climate-enabled',state.climate===true);}
function addSeatSwitch(root,row,key,frame){
 const button=document.createElement('button'),thumb=document.createElement('span');button.type='button';button.className='seat-node seat-action seat-external-switch';thumb.className='seat-switch-thumb';button.dataset.seatSwitch=key;button.setAttribute('role','switch');button.setAttribute('aria-label',key==='climate'?'智能温控':'动态平衡');
 const bounds=assetMap.get(row.id)?.render||row.b;
 Object.assign(button.style,{left:`${bounds.x-frame.rows[0].b.x}px`,top:`${bounds.y-frame.rows[0].b.y}px`,width:`${bounds.width}px`,height:`${bounds.height}px`});
 button.addEventListener('click',event=>{event.stopPropagation();const state=readSeatSwitches();state[key]=state[key]!==true;localStorage.setItem('babycare-test:seat-switches',JSON.stringify(state));refreshSeatSwitches();});button.append(thumb);root.append(button);
}
const levelFrames={
 '52:23368':{key:'vent',ids:['52:23388','52:23390','52:23392'],icon:'52:23383',on:'seat-vent-on'},
 '52:23394':{key:'vent',ids:['52:23416','52:23418','52:23420'],icon:'52:23409',glow:'52:23422',on:'seat-vent-on',badge:'52:23413'},
 '52:23485':{key:'heat',ids:['52:23506','52:23508','52:23510'],icon:'52:23500',on:'seat-heat-on'},
 '52:23512':{key:'heat',ids:['52:23534','52:23536','52:23538'],icon:'52:23527',glow:'52:23540',on:'seat-heat-on',badge:'52:23531'}
};
function revealSeatClimate(route){
 const page=document.getElementById(route),key=page?.dataset.seatLevelKey;
 const image=page?.querySelector('.seat-climate-effect > img');
 if(!image)return;
 image.style.visibility='';
 image.getAnimations().forEach(animation=>animation.cancel());
 if(!readSeatControls()[key]||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const keyframes=key==='vent'
  ? [{opacity:0,transform:'translateY(3px) scale(.97)'},{opacity:1,transform:'translateY(0) scale(1)'}]
  : [{opacity:0},{opacity:1}];
 image.animate(keyframes,{duration:650,easing:'cubic-bezier(.2,.7,.25,1)'});
}
function paintSeatLevels(){const state=readSeatControls();for(const page of document.querySelectorAll('[data-seat-level-key]')){const level=Number(state[page.dataset.seatLevelKey]||0),previous=page.querySelector('.seat-level-selected'),next=page.querySelector(`[data-seat-level="${level}"]`);let delta=0;if(previous&&next&&previous!==next&&!page.hidden){const a=previous.getBoundingClientRect(),b=next.getBoundingClientRect();if(b.width)delta=(a.left-b.left)*next.offsetWidth/b.width;}page.querySelectorAll('[data-seat-level]').forEach(el=>{const selected=Number(el.dataset.seatLevel)===level;el.classList.toggle('seat-level-selected',selected);el.setAttribute('aria-pressed',String(selected));});if(delta&&!matchMedia('(prefers-reduced-motion: reduce)').matches)next.animate([{transform:`translateX(${delta}px)`},{transform:'translateX(0)'}],{duration:260,easing:'cubic-bezier(.2,.7,.25,1)',pseudoElement:'::before'});const badge=page.querySelector('[data-seat-level-badge]');if(badge){badge.textContent=level?String(level):'';badge.style.visibility=level?'visible':'hidden';}const glow=page.querySelector('.seat-climate-effect');if(glow)glow.style.opacity=level?'1':'0';const toggle=page.querySelector('[data-seat-climate-toggle]');if(toggle){toggle.setAttribute('aria-pressed',String(level>0));toggle.setAttribute('aria-label',`${level?'关闭':'开启'}${page.dataset.seatLevelKey==='vent'?'通风':'加热'}`);}}}
function setupSeatLevels(frame,built,page){const config=levelFrames[frame.id];if(!config)return;page.dataset.seatLevelKey=config.key;
 config.ids.forEach((id,index)=>{const el=built.elements.get(id);if(!el)return;delete el.dataset.seatRoute;el.dataset.seatLevel=String(index+1);el.classList.add('seat-action','seat-level-option');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',`${config.key==='vent'?'通风':'加热'}${index+1}档`);const activate=event=>{event.stopPropagation();const state=readSeatControls(),level=index+1;writeSeatControls({[config.key]:level,...(level?{[`${config.key}Last`]:level}:{})});paintSeatLevels();if(level&&page.id!==config.on)location.replace('#'+config.on);else if(level&&!Number(state[config.key]||0))revealSeatClimate(page.id);};el.addEventListener('click',activate);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(event);}});});
 if(config.badge){const badge=built.elements.get(config.badge);if(badge)badge.dataset.seatLevelBadge='';}
 if(config.glow)built.elements.get(config.glow)?.classList.add('seat-climate-effect');
 const toggle=built.elements.get(config.icon);if(toggle){delete toggle.dataset.seatRoute;toggle.dataset.seatClimateToggle='';toggle.classList.add('seat-action');toggle.tabIndex=0;toggle.setAttribute('role','button');const activate=event=>{event.stopPropagation();const state=readSeatControls(),current=Number(state[config.key]||0),level=current?0:1;writeSeatControls({[config.key]:level,...(current?{[`${config.key}Last`]:current}:{})});paintSeatLevels();if(level&&page.id!==config.on)location.replace('#'+config.on);else if(level&&!Number(state[config.key]||0))revealSeatClimate(page.id);};toggle.addEventListener('click',activate);toggle.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(event);}});}
}
const directions={forward:0,left:90,reverse:180,right:-90};
let seatDirectionAngle=directions[readSeatControls().direction]??0;
function paintSeatDirection(animate=false){const direction=readSeatControls().direction||null,target=directions[direction]??0;if(animate){let delta=((target-seatDirectionAngle)%360+360)%360;if(delta>180)delta-=360;seatDirectionAngle+=delta;}else seatDirectionAngle=target;document.querySelectorAll('[data-seat-direction-page]').forEach(page=>{const product=page.querySelector('[data-name="产品主视觉"] > img');if(product){product.src='assets/seat--1162526026.png';product.style.transition=animate?'transform .45s ease-in-out':'none';product.style.transform=`rotate(${seatDirectionAngle}deg)`;}page.querySelectorAll('[data-seat-direction]').forEach(el=>{const active=el.dataset.seatDirection===direction;el.classList.toggle('seat-direction-selected',active);el.setAttribute('aria-pressed',String(active));const label=el.querySelector(':scope > .seat-direction-label');if(label)label.textContent=active?'取消':el.dataset.directionLabel;});const quick=page.querySelector('.seat-rotation-quick');if(quick){const isSet=direction==='reverse';quick.classList.toggle('is-set',isSet);quick.setAttribute('aria-disabled',String(isSet));quick.setAttribute('aria-label',isSet?'已设置':'快速设置');quick.querySelector('p').textContent=isSet?'已设置':'快速设置';}});}
function setupSeatDirections(frame,built,page){const ids=frame.id==='52:23666'?[['52:23671','reverse','反向'],['52:23672','forward','正向'],['52:23674','right','右向'],['52:23675','left','左向']]:frame.id==='52:23714'?[['52:23719','reverse','反向'],['52:23720','forward','正向'],['52:23722','right','右向'],['52:23723','left','左向']]:null;if(!ids)return;page.dataset.seatDirectionPage='';
 const quick=built.elements.get(frame.id==='52:23666'?'52:23698':'52:23746');if(quick){delete quick.dataset.seatRoute;quick.classList.add('seat-action','seat-rotation-quick');quick.tabIndex=0;quick.setAttribute('role','button');const activate=event=>{event.stopPropagation();if(readSeatControls().direction==='reverse')return;writeSeatControls({direction:'reverse'});paintSeatDirection(true);};quick.addEventListener('click',activate);quick.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(event);}});}
 for(const [id,direction,label] of ids){const el=built.elements.get(id);if(!el)continue;delete el.dataset.seatRoute;el.dataset.seatDirection=direction;el.dataset.directionLabel=label;el.classList.add('seat-action','seat-direction-option');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);const text=document.createElement('span');text.className='seat-direction-label';el.append(text);const activate=event=>{event.stopPropagation();writeSeatControls({direction:readSeatControls().direction===direction?null:direction});paintSeatDirection(true);};el.addEventListener('click',activate);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(event);}});}
}
const seatFrameByRoute = new Map(seatFrames.map(frame => [routeMap[frame.id], frame]));
const builtSeatPages = new Set();

export function activateSeatPage(route) {
  const frame = seatFrameByRoute.get(route);
  if (!frame || !route.startsWith('seat-') || builtSeatPages.has(route)) return;
  const page=document.createElement('section');page.id=routeMap[frame.id];page.className='screen seat-page';page.hidden=true;page.dataset.nodeId=frame.id;page.setAttribute('aria-label',`安全汽座 · ${frame.name}`);
  const scroll=document.createElement('div');scroll.className='seat-scroll';const built=scene(frame);scroll.append(built.root);page.append(scroll);
  const settingsIcon=frame.rows.find(row=>row.name==='Frame 1321321931'&&row.b.y-frame.rows[0].b.y<100);
  if(settingsIcon&&built.elements.get(settingsIcon.id))wire(built.elements.get(settingsIcon.id),'seat-settings','汽座设置');
  if(['52:23368','52:23485','52:23551','52:23567','52:23666','52:23714','52:23762','52:23793','52:23824'].includes(frame.id)){
   const back=frame.rows.find(row=>row.name==='Frame 2116769094');
   if(back&&built.elements.get(back.id))wire(built.elements.get(back.id),'seat-detail','返回汽座详情');
  }
  if(frame.id==='52:23858'){
   const header=built.elements.get('52:23968');page.append(header);scroll.addEventListener('scroll',()=>page.classList.toggle('is-scrolled',scroll.scrollTop>0),{passive:true});
   const buckle=built.elements.get('52:23885');
   if(buckle&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const animation=document.createElement('img');animation.src='assets/seat-safety-buckle.gif';animation.alt='';animation.className='seat-safety-motion-image';buckle.classList.add('seat-safety-motion');buckle.replaceChildren(animation);}
   for(const [id,key] of [['52:23942','climate'],['52:23949','balance']]){
    built.elements.get(id)?.remove();addSeatSwitch(built.root,frame.rows.find(item=>item.id===id),key,frame);
   }
  }
  if(frame.id==='52:23551'||frame.id==='52:23567'){const key=frame.id==='52:23551'?'climate':'balance';const id=frame.id==='52:23551'?'I52:23556;4865:175957':'I52:23572;4865:175957';const row=frame.rows.find(item=>item.id===id);built.elements.get(id)?.remove();addSeatSwitch(built.root,row,key,frame);}
  setupSeatLevels(frame,built,page);setupSeatDirections(frame,built,page);
  const tiltButtons=tiltButtonNodes[frame.id];
  if(tiltButtons)tiltButtons.forEach((id,index)=>wireTiltButton(built.elements.get(id),page.id,index?'down':'up'));
  if(frame.id==='52:23637'){
   const dim=built.elements.get('52:23664');
   const modal=built.elements.get('52:23665');
   const cancel=built.elements.get('I52:23665;3581:73330;3581:73319');
   for(const child of built.root.children){if(child!==dim&&child!==modal)child.inert=true;}
   dim.classList.add('seat-action');
   dim.dataset.hotspot='';
   modal.style.pointerEvents='auto';
   modal.setAttribute('role','dialog');
   modal.setAttribute('aria-modal','true');
   wire(cancel,'seat-welcome','暂不开启');
   cancel.dataset.overlayDismiss='';
  }
  const indicator=document.createElement('div');indicator.className='home-indicator seat-indicator';page.append(indicator);
  document.querySelector('.status-bar').before(page);
  builtSeatPages.add(route);
}

export function mountSeatDetails(){
 const fragment=document.createDocumentFragment();
 // The safety alerts use the detail screen underneath the dialog.
 activateSeatPage('seat-detail');
 activateSeatPage('seat-buckle-alert');
 activateSeatPage('seat-leg-alert');
 for(const [source,panelID,route,name] of [['52:23979','52:24090','seat-buckle-alert','安全卡扣告警'],['52:24091','52:24202','seat-leg-alert','支撑腿告警']]){
  const page=document.createElement('section');page.id=route;page.className='screen seat-page';page.hidden=true;page.dataset.nodeId=source;page.setAttribute('aria-label',name);
  if(route!=='seat-buckle-alert'){const underlay=scene(getFrame('52:23858'),{overlay:true}).root;underlay.inert=true;page.append(underlay);}
  const dim=document.createElement('div');dim.className='seat-dim';page.append(dim);
  const f=getFrame(panelID),panel=scene(f).root;panel.classList.add('seat-dialog');Object.assign(panel.style,{left:'32px',top:panelID==='52:24090'?'304.5px':'294px',width:'311px',height:`${f.h}px`});panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',name);page.append(panel);fragment.append(page);
 }
 const settingPage=document.createElement('section');settingPage.id='seat-settings';settingPage.className='screen seat-page seat-settings-page';settingPage.hidden=true;settingPage.setAttribute('aria-label','汽座设置');
 settingPage.innerHTML=`<div class="seat-settings-header"><button data-seat-settings-back aria-label="返回汽座详情"><img src="assets/seat-settings-back.svg" alt=""></button><b>设置</b></div><div class="seat-settings-scroll"><div class="seat-settings-card"><button data-seat-settings-target="seat-settings-baby">设备名称 <span>智能安全座椅 <i>›</i></span></button><button data-seat-settings-target="seat-settings-baby">关联宝宝 <span data-seat-baby-name>兜兜 <i>›</i></span></button><div>设备共享 <span>›</span></div></div><div class="seat-settings-card"><button data-seat-settings-target="seat-settings-alert">宝宝遗忘提醒 <span>›</span></button><button data-seat-settings-target="seat-settings-age">适龄使用建议 <span data-seat-age-status>已启用 <i>›</i></span></button></div><div class="seat-settings-card"><div>固件版本 <span>V2.6.1　›</span></div><div>重启设备 <span>›</span></div><div>设备信息 <span>›</span></div></div><div class="seat-settings-card"><div>帮助Q&A <span>›</span></div><div>意见反馈 <span>›</span></div></div><div class="seat-unbind">解除绑定</div></div><div class="home-indicator seat-indicator"></div>`;
 settingPage.querySelectorAll('.seat-settings-card > * > span').forEach(span=>{if(span.children.length)return;const text=span.textContent.trim();if(text.endsWith('›')){span.textContent=text.slice(0,-1).trim();const arrow=document.createElement('i');arrow.textContent='›';span.append(arrow);}});
 {const name=settingPage.querySelector('[data-seat-settings-target="seat-settings-baby"]');const label=document.createElement('div');label.innerHTML=name.innerHTML;label.querySelector('i')?.remove();name.replaceWith(label);}fragment.append(settingPage);
 for(const [id,title,content] of [
  ['seat-settings-baby','关联宝宝',`<h2>松松的家庭</h2><div class="seat-settings-card baby-options"><button data-seat-baby="兜兜"><img class="seat-baby-avatar" src="assets/seat-baby-doudou.png" alt=""><span class="seat-baby-copy">兜兜 <small>女·3个月27天</small></span><img class="seat-baby-check" alt=""></button><button data-seat-baby="小壳宝"><img class="seat-baby-avatar" src="assets/seat-baby-xiaoke.png" alt=""><span class="seat-baby-copy">小壳宝 <small>男·1岁27天</small></span><img class="seat-baby-check" alt=""></button><div class="seat-baby-add"><span>＋</span>添加宝宝</div></div><div class="seat-baby-footer"><p class="seat-settings-hint">将根据宝宝信息更新适用的乘坐建议</p><button class="seat-settings-confirm">确认</button></div>`],
  ['seat-settings-alert','安全状态提醒',`<p class="seat-settings-description">在设备中应用联系人，当紧急事件发生时，将通过短信/电话通知联系人</p><div class="seat-settings-card"><div>安全状态提醒 <button class="seat-settings-toggle" data-seat-setting-toggle="alert" aria-label="安全状态提醒" role="switch" aria-checked="true"><span></span></button><small>宝宝入座期间设备意外断开连接时</small></div></div><div class="seat-settings-card"><div>妈妈 <span>›</span><small>138****8888</small></div><div>月嫂 <span>›</span><small>138****8888</small></div><div>爸爸 <span>›</span><small>138****8888</small></div><div>奶奶 <span>›</span><small>138****8888</small></div></div>`],
  ['seat-settings-age','适龄使用建议',`<p class="seat-settings-description">根据宝宝的年龄阶段，提供座椅方向和躺角建议</p><div class="seat-settings-card"><div>适龄使用建议 <button class="seat-settings-toggle" data-seat-setting-toggle="age" aria-label="适龄使用建议" role="switch" aria-checked="true"><span></span></button><small>宝宝进入新的年龄阶段后，主动提醒最佳使用方式</small></div></div><p class="seat-settings-description small">*使用建议根据宝宝生日计算年龄阶段，身高范围仅供参考。APP暂不采集宝宝实际身高，请结合宝宝实际情况及产品说明使用。</p>`]
 ]){const p=document.createElement('section');p.id=id;p.hidden=true;p.className='screen seat-page seat-settings-page';p.setAttribute('aria-label',title);p.innerHTML=`<div class="seat-settings-header"><button data-seat-settings-back aria-label="返回设置"><img src="assets/seat-settings-back.svg" alt=""></button><b>${title}</b></div><div class="seat-settings-scroll">${content}</div><div class="home-indicator seat-indicator"></div>`;fragment.append(p);}
 document.querySelector('.status-bar').before(fragment);
 document.querySelectorAll('.seat-settings-page [data-seat-setting-toggle]').forEach(el=>el.setAttribute('aria-checked',String(localStorage.getItem(`babycare-test:seat-${el.dataset.seatSettingToggle}`)!=='false')));
 const paintAgeStatus=()=>{const el=document.querySelector('[data-seat-age-status]');if(el)el.innerHTML=`${localStorage.getItem('babycare-test:seat-age')==='false'?'已关闭':'已启用'} <i>›</i>`;};paintAgeStatus();
 let settingsReturn='seat-detail',pendingBaby=localStorage.getItem('babycare-test:seat-baby')||'兜兜';
 const paintBaby=()=>{document.querySelectorAll('[data-seat-baby]').forEach(el=>{const selected=el.dataset.seatBaby===pendingBaby;el.querySelector('.seat-baby-check').src=selected?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';el.setAttribute('aria-pressed',String(selected));});document.querySelector('[data-seat-baby-name]').innerHTML=`${pendingBaby} <i>›</i>`;};paintBaby();
 document.querySelector('#phone').addEventListener('click',event=>{const target=event.target.closest('[data-seat-settings-target],[data-seat-settings-back],[data-seat-baby],.seat-settings-confirm,[data-seat-setting-toggle]');if(!target)return;event.stopPropagation();if(target.dataset.seatSettingsTarget){location.hash=target.dataset.seatSettingsTarget;return;}if(target.hasAttribute('data-seat-settings-back')){location.hash=target.closest('#seat-settings')?settingsReturn:'seat-settings';return;}if(target.dataset.seatBaby){pendingBaby=target.dataset.seatBaby;paintBaby();return;}if(target.classList.contains('seat-settings-confirm')){localStorage.setItem('babycare-test:seat-baby',pendingBaby);location.hash='seat-settings';return;}if(target.dataset.seatSettingToggle){const enabled=target.getAttribute('aria-checked')!=='true';target.setAttribute('aria-checked',String(enabled));localStorage.setItem(`babycare-test:seat-${target.dataset.seatSettingToggle}`,String(enabled));if(target.dataset.seatSettingToggle==='age')paintAgeStatus();}});
 refreshSeatSwitches();paintSeatLevels();paintSeatDirection();paintTiltSelection();
 document.querySelector('#phone').addEventListener('click',e=>{const el=e.target.closest('[data-seat-route]');if(!el||el.closest('[inert]'))return;
  let route=el.dataset.seatRoute;const state=readSeatControls();if(route==='seat-settings')settingsReturn=location.hash.slice(1)||'seat-detail';
  if(route==='seat-vent'&&state.vent)route='seat-vent-on';
  if(route==='seat-heat'&&state.heat)route='seat-heat-on';
  if(location.hash==='#seat-rotate'&&route==='seat-rotate-set'){writeSeatControls({direction:'reverse'});paintSeatDirection(true);}
  location.hash=route;});
 document.querySelector('#phone').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-seat-route]')){e.preventDefault();e.target.click();}});
}
// The shared router waits for a short exit sequence, swaps live pages, then reveals
// the destination in order. Background and shared title stay stable.
const controlRoutes=new Set(['seat-vent','seat-vent-on','seat-heat','seat-heat-on','seat-rotate','seat-rotate-set','seat-tilt','seat-tilting','seat-tilt-set']);
const tiltEntryDuration=920;
let motionToken=0,motionTarget=null,routeAnimations=[],tiltEntryUrl=null;
function motionParts(route){
 const page=document.getElementById(route),bounds=document.querySelector('#phone').getBoundingClientRect();
 return [...page.querySelector('.seat-canvas').children].filter(el=>{
  const name=el.dataset.name||'',b=el.getBoundingClientRect();
  return !el.classList.contains('seat-return-area')&&!/背景|顶部导航/.test(name)&&b.bottom>bounds.top+44&&b.top<bounds.bottom&&b.width>0&&b.height>0&&(el.querySelector('p')||name==='产品主视觉'||b.width>180&&b.height>100&&el.querySelector('img'));
 }).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top);
}
function clearRouteMotion(){routeAnimations.forEach(a=>a.cancel());routeAnimations=[];document.querySelectorAll('.seat-tilt-entry-frame').forEach(el=>el.remove());if(tiltEntryUrl){URL.revokeObjectURL(tiltEntryUrl);tiltEntryUrl=null;}motionTarget=null;const phone=document.querySelector('#phone');phone.classList.remove('seat-transitioning');delete phone.dataset.seatMotion;phone.removeAttribute('aria-busy');}
export function transitionSeatScreens(from,to,swap){
 if(motionTarget&&motionTarget!==to){++motionToken;clearRouteMotion();}
 const eligible=(from==='seat-detail'&&controlRoutes.has(to))||(to==='seat-detail'&&controlRoutes.has(from));
 if(!eligible)return false;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  if(from!=='seat-detail'||to!=='seat-tilt')return false;
  const frame=getTiltFrame(tiltIndex);
  if(frame.complete&&frame.naturalWidth)return false;
  const current=++motionToken;
  motionTarget=to;
  frame.decode().catch(()=>{}).then(()=>{
   if(current!==motionToken||location.hash.slice(1)!==to)return;
   motionTarget=null;
   swap();
  });
  return true;
 }
 const current=++motionToken;clearRouteMotion();motionTarget=to;
 const phone=document.querySelector('#phone');phone.classList.add('seat-transitioning');phone.setAttribute('aria-busy','true');phone.dataset.seatMotion='exiting';
 const fade=async(route,enter)=>{
  const wholePage=to==='seat-detail';
  const parts=wholePage?[document.getElementById(route)]:motionParts(route);const animations=parts.map((el,i)=>{
   const opacity=Number(getComputedStyle(el).opacity);const animation=el.animate(wholePage?[{opacity:enter?0:opacity},{opacity:enter?opacity:0}]:enter?[{opacity:0,transform:'translateY(8px)'},{opacity,transform:'translateY(0)'}]:[{opacity,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:wholePage?340:enter?360:240,delay:wholePage?0:i*60,easing:enter?'cubic-bezier(.2,.65,.3,1)':'ease-in',fill:'both'});routeAnimations.push(animation);return animation;
  });await Promise.all(animations.map(a=>a.finished.catch(()=>{})));
 };
 (async()=>{try{
  if(from==='seat-detail'&&to==='seat-tilt'&&tiltIndex===tiltLimits.down){
   const landing=getTiltFrame(tiltLimits.down);
   const [response]=await Promise.all([fetch('assets/seat-tilt-entry.webp?v=continuous-turn'),landing.decode()]);
   if(!response.ok)throw new Error('Seat entry animation unavailable');
   const blob=await response.blob();if(current!==motionToken||location.hash.slice(1)!==to)return;
   const image=new Image();
   tiltEntryUrl=URL.createObjectURL(blob);
   image.src=tiltEntryUrl;
   image.className='seat-tilt-frame seat-tilt-entry-frame';
   image.alt='';
   await image.decode();
   if(current!==motionToken||location.hash.slice(1)!==to)return;
   swap();phone.dataset.seatMotion='entering';
   const product=document.querySelector('#seat-tilt [data-name="产品主视觉"]');
   if(!product)throw new Error('Seat artwork unavailable');
   product.replaceChildren(image);
   const controls=motionParts(to).filter(el=>el!==product&&!el.contains(product));
   for(const el of controls){
    const opacity=Number(getComputedStyle(el).opacity);
    routeAnimations.push(el.animate([{opacity:0},{opacity}],{delay:100,duration:280,fill:'both',easing:'ease-out'}));
   }
   await new Promise(resolve=>setTimeout(resolve,tiltEntryDuration));
   if(current!==motionToken||location.hash.slice(1)!==to)return;
   // The original turn ends on the same pose and canvas as the interactive still.
   image.src=landing.src;
   image.classList.remove('seat-tilt-entry-frame');
  }else{await fade(from,false);if(current!==motionToken||location.hash.slice(1)!==to)return;swap();phone.dataset.seatMotion='entering';const image=document.querySelector(`#${to} .seat-climate-effect > img`);if(image&&readSeatControls()[document.getElementById(to)?.dataset.seatLevelKey])image.style.visibility='hidden';await fade(to,true);}
 }catch(error){console.warn('Seat transition failed:',error);if(current===motionToken&&location.hash.slice(1)===to&&document.getElementById(to).hidden)swap();}finally{if(current===motionToken){clearRouteMotion();if(location.hash.slice(1)===to)revealSeatClimate(to);}}})();
 return true;
}
let timer=null,token=0;
// Remove the dark semi-transparent fringe left by the source cutout on every tilt frame.
function ensureTiltEdgeFilter(){
 if(document.getElementById('seat-tilt-edge-cleanup'))return;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');
 svg.style.position='absolute';svg.innerHTML='<filter id="seat-tilt-edge-cleanup" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncA type="linear" slope="2" intercept="-0.75"/></feComponentTransfer></filter>';
 document.body.append(svg);
}
const tiltFrames=new Map();function getTiltFrame(index){if(!tiltFrames.has(index)){const image=new Image();image.src=tiltSources[index]||`assets/seat-tilt-recline/${String(index+1).padStart(3,'0')}.png`;tiltFrames.set(index,image);}return tiltFrames.get(index);}
const tiltLimits={down:0,up:30};
const tiltButtonNodes={'52:23762':['52:23766','52:23767'],'52:23793':['52:23797','52:23798'],'52:23824':['52:23828','52:23829']};
let tiltIndex=Math.max(tiltLimits.down,Math.min(tiltLimits.up,Math.round(Number(readSeatControls().tiltIndex)||0)));
let tiltPress=null;
function paintTiltSelection(){
 document.querySelectorAll('.seat-tilt-option').forEach(button=>{
  const disabled=tiltIndex===tiltLimits[button.dataset.tiltDirection];
  button.setAttribute('aria-disabled',String(disabled));
  button.classList.toggle('is-pressed',!disabled&&tiltPress?.button===button);
  button.tabIndex=disabled?-1:0;
 });
}
function wireTiltButton(button,route,direction){
 if(!button)return;
 const target=tiltLimits[direction];
 delete button.dataset.seatRoute;
 button.classList.add('seat-action','seat-tilt-option');
 button.dataset.tiltDirection=direction;
 button.dataset.hotspot='';
 button.setAttribute('role','button');
 button.setAttribute('aria-label',direction==='up'?'按住上倾':'按住下倾');
 button.addEventListener('pointerdown',event=>{
  if(event.button!==0||!event.isPrimary)return;
  event.preventDefault();
  if(startSeatTilt(button,route,target,event.pointerId))button.setPointerCapture(event.pointerId);
 });
 const endPointer=event=>{if(tiltPress?.button===button&&tiltPress.input===event.pointerId)stopSeatTilt();};
 for(const name of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(name,endPointer);
 button.addEventListener('keydown',event=>{
  if(event.key!=='Enter'&&event.key!==' ')return;
  event.preventDefault();
  if(!event.repeat)startSeatTilt(button,route,target,event.key);
 });
 button.addEventListener('keyup',event=>{
  if(tiltPress?.button===button&&tiltPress.input===event.key){event.preventDefault();stopSeatTilt();}
 });
 button.addEventListener('blur',()=>{if(tiltPress?.button===button)stopSeatTilt();});
 button.addEventListener('contextmenu',event=>event.preventDefault());
 button.addEventListener('click',event=>event.stopPropagation());
}
function showTiltFrame(route,index){
 ensureTiltEdgeFilter();
 const container=document.querySelector(`#${route} [data-name="产品主视觉"]`);if(!container)return;
 container.dataset.pendingTiltFrame=String(index);const frame=getTiltFrame(index);
 const direction = tiltPress ? tiltPress.step : index === tiltLimits.up ? -1 : 1;
 for (let offset = 1; offset <= 4; offset++) {
  const next = index + direction * offset;
  if (next >= tiltLimits.down && next <= tiltLimits.up) getTiltFrame(next);
 }
 const paint=()=>{if(container.dataset.pendingTiltFrame!==String(index))return;let image=container.querySelector('.seat-tilt-frame');if(!image){container.replaceChildren();image=document.createElement('img');image.className='seat-tilt-frame';image.alt='';container.append(image);}container.style.maskImage="url('assets/seat-tilt-mask-figma.svg')";container.style.maskSize='100% 100%';container.style.maskRepeat='no-repeat';container.style.webkitMaskImage=container.style.maskImage;container.style.webkitMaskSize='100% 100%';container.style.webkitMaskRepeat='no-repeat';image.src=frame.src;};
 if(frame.complete&&frame.naturalWidth)paint();else frame.addEventListener('load',paint,{once:true});
}
function updateSeatTilt(route,index){
 const availabilityChanged=tiltIndex!==index&&[tiltIndex,index].some(value=>value===tiltLimits.up||value===tiltLimits.down);
 tiltIndex=index;
 showTiltFrame(route,index);
 if(availabilityChanged)paintTiltSelection();
}
function stopSeatTilt(){
 if(!tiltPress)return;
 const {frame}=tiltPress;
 tiltPress=null;
 cancelAnimationFrame(frame);
 paintTiltSelection();
 writeSeatControls({tiltIndex});
}
function startSeatTilt(button,route,target,input){
 if(tiltPress||tiltIndex===target)return false;
 const startIndex=tiltIndex,step=Math.sign(target-startIndex),distance=Math.abs(target-startIndex);
 let start=null;
 const press={button,route,input,step,frame:0};
 tiltPress=press;
 paintTiltSelection();
 const tick=now=>{
  if(tiltPress!==press)return;
  if(location.hash!==`#${route}`){stopSeatTilt();return;}
  // Accept holds as soon as the controls appear and start moving after the intro hands off the seat image.
  if(motionTarget===route){press.frame=requestAnimationFrame(tick);return;}
  start??=now;
  const frames=Math.min(distance,1+Math.floor(Math.max(0,now-start)*15/1000));
  const index=startIndex+step*frames;
  if(index!==tiltIndex)updateSeatTilt(route,index);
  if(index===target)stopSeatTilt();
  else press.frame=requestAnimationFrame(tick);
 };
 tick(performance.now());
 return tiltPress===press;
}

let lastSeatClimateRoute=null;
const markingMessages=['标记中，请稍候','正在确认座椅的位置','让座椅准确找到车门方向','开门自动转向\n抱放宝宝更轻松','即将完成，请稍候'];
export function enterSeatScreen(route){
 clearTimeout(timer);const current=++token;
 if(tiltPress&&tiltPress.route!==route)stopSeatTilt();
 if(!route.startsWith('seat-')){tiltFrames.clear();return;}
 refreshSeatSwitches();paintSeatLevels();if(route!==lastSeatClimateRoute&&!document.querySelector('#phone').classList.contains('seat-transitioning'))revealSeatClimate(route);lastSeatClimateRoute=route;if(route==='seat-rotate'||route==='seat-rotate-set')paintSeatDirection();
 if(route==='seat-detail')getTiltFrame(tiltIndex);
 if(route==='seat-tilt'||route==='seat-tilt-set'){showTiltFrame(route,tiltIndex);paintTiltSelection();}
 if(route==='seat-marking'){
  const text=document.querySelector('#seat-marking [data-node-id="52:24296"]'),toast=document.querySelector('#seat-marking [data-node-id="52:24294"]');
  toast.getAnimations().forEach(a=>a.cancel());toast.classList.add('seat-toast');text.classList.add('seat-toast-copy');
  for(const key of ['top','left','width','height']){toast.style.removeProperty(key);text.style.removeProperty(key);}
  const start=performance.now(),trace=[];let lastIndex=-1;toast.dataset.trace='[]';
  toast.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
  text.setAttribute('role','status');text.setAttribute('aria-live','polite');
  const update=async(index)=>{
   const exit=index?text.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-2px)'}],{duration:100,fill:'forwards'}):null;
   if(exit)await exit.finished.catch(()=>{});
   if(current!==token){exit?.cancel();return;}
   text.textContent=markingMessages[index];toast.style.height=`${16+32+8+text.scrollHeight+16}px`;
   trace.push({index,text:markingMessages[index],elapsed:Math.round(performance.now()-start)});toast.dataset.trace=JSON.stringify(trace);toast.dataset.step=String(index);exit?.cancel();
   if(index)text.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
  };
  const tick=()=>{if(current!==token)return;const elapsed=performance.now()-start,index=Math.min(4,Math.floor(elapsed/2000));if(index!==lastIndex){lastIndex=index;update(index);}toast.dataset.elapsed=String(Math.round(elapsed));if(elapsed>=10000){toast.animate([{opacity:1},{opacity:0}],{duration:280,easing:'ease-in',fill:'forwards'}).finished.then(()=>{if(current===token)location.hash='seat-marked';});return;}timer=setTimeout(tick,Math.min(100,10000-elapsed));};tick();
 }else if(route==='seat-marked'){const success=document.querySelector('#seat-marked [data-node-id="52:24318"]');success.getAnimations().forEach(a=>a.cancel());success.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});timer=setTimeout(()=>{success.animate([{opacity:1},{opacity:0}],{duration:280,fill:'forwards',easing:'ease-in'}).finished.then(()=>{if(current===token)location.hash='seat-welcome-set';});},1720);}
 else if(route==='seat-tilting'){
  showTiltFrame('seat-tilting',0);
  let begin;
  const tick=()=>{
   if(current!==token)return;
   const elapsed=performance.now()-begin;
   showTiltFrame('seat-tilting',Math.min(30,Math.floor(elapsed*15/1000)));
   if(elapsed>=2067){updateSeatTilt('seat-tilting',tiltLimits.up);writeSeatControls({tiltIndex});location.hash='seat-tilt-set';}
   else timer=setTimeout(tick,50);
  };
  if(current===token){begin=performance.now();tick();}
 }

}
