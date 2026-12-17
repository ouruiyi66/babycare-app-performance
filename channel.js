import {artwork} from './embedded-art.js';
import {typePreset} from './typing-effect.js';
import {markSceneTemplateCreated,markSceneCustomCreated,sceneGuideStage} from './prototype-state.js?v=scene-guide-overlay-1';
import {channelFrames,channelAssets,channelHidden,channelLinks} from './channel-source.js?v=review-1203-r3';
import {mountSceneCarousel} from './tabs.js?v=mobile-opt-1';
const ids=['94:28252','94:28271','94:28295','94:28407','94:28518','94:28639','94:28670','94:28703','94:28749','94:28791','94:28803','94:28826','94:28849','94:28864','94:28871','94:28878','94:28922','94:28966','94:29012','94:29058','94:29108','94:29158','94:29208','94:29258','94:33496'];
const names=['recommend','template','template-toast','template-home','add-menu','create','named','condition-sheet','condition','devices','state-selected','device-state','action-sheet','notification','notification-filled','confirm','detail','edit','reordered','create-toast','created-home','save-toast','saved-home','run-toast','experienced'];
const routes=Object.fromEntries(ids.map((id,i)=>[id,`scene-${names[i]}`]));routes['1:5816']='scenes';
const assetMap=new Map(channelAssets.map(a=>[a.id,a])),hidden=new Set(channelHidden),getFrame=id=>channelFrames.find(f=>f.id===id);
const deviceArtwork=/* scene device artwork */{};
let typeCancel=()=>{};
let sceneNameTypeCancel=()=>{};
const sceneStoreKey='babycare-test:scene-data';
const sleepTemplateName='安心入睡';
function readSceneData(){try{return JSON.parse(localStorage.getItem(sceneStoreKey)||'{}');}catch{return {};}}
function saveSceneData(patch){localStorage.setItem(sceneStoreKey,JSON.stringify({...readSceneData(),...patch}));}
let activeSceneId=sessionStorage.getItem('babycare-test:active-scene')||'legacy';
function removeRapidDuplicates(records){
 const kept=[];
 for(const record of records){
  const time=Number(/^scene-(\d+)-/.exec(record.id||'')?.[1]);
  const {id,...content}=record;
  const duplicate=time&&kept.some(other=>{const otherTime=Number(/^scene-(\d+)-/.exec(other.id||'')?.[1]);const {id:otherId,...otherContent}=other;return otherTime&&Math.abs(time-otherTime)<=1000&&JSON.stringify(content)===JSON.stringify(otherContent);});
  if(!duplicate)kept.push(record);
 }
 return kept;
}
const storedScenes=readSceneData();if(Array.isArray(storedScenes.scenes)){const distinct=removeRapidDuplicates(storedScenes.scenes);if(distinct.length!==storedScenes.scenes.length)saveSceneData({scenes:distinct});}
function sceneRecords(data=readSceneData()){if(Array.isArray(data.scenes))return data.scenes;if(data.deleted)return [];const hasLegacy=Boolean(data.condition||data.mode||data.actions||data.order);return hasLegacy?[{...data,id:'legacy'}]:[];}
function activeSceneData(){const data=readSceneData();return sceneRecords(data).find(scene=>scene.id===activeSceneId)||data;}
function writeSceneRecord(patch,create=false){const data=readSceneData(),records=sceneRecords(data);if(create){activeSceneId=`scene-${Date.now()}-${Math.random().toString(36).slice(2,7)}`;records.unshift({...patch,id:activeSceneId});sessionStorage.setItem('babycare-test:active-scene',activeSceneId);}else{const index=records.findIndex(scene=>scene.id===activeSceneId);if(index<0)records.unshift({...patch,id:activeSceneId});else records[index]={...records[index],...patch};}saveSceneData({...patch,scenes:records});}
let complete=sceneGuideStage()===2,timer=null,order=readSceneData().order||['music','delay','notice'],dragReordered=false,runReturn='scene-created-home';
const sceneConditions=['检测到宝宝醒了','检测到宝宝哭声','检测到宝宝口鼻遮罩','看护器进入夜视模式','看护器退出夜视模式','有人进入围栏','有人离开围栏'];
let selectedCondition=readSceneData().condition||sceneConditions[0];
let selectedMode=readSceneData().mode||'auto';
let selectedFamily=readSceneData().family||'我的家庭';
let selectedDelay=readSceneData().delay||'10分钟后';
let selectedPeriod=readSceneData().period||'全天';
let selectedDeviceActions=Array.isArray(readSceneData().deviceActions)?[...readSceneData().deviceActions]:[];
let selectedDeviceMusic=readSceneData().deviceMusic||'舒缓摇篮曲';
let draftSceneName='';
let templateDraftReady=false,templateAddingCondition=false,templatePrimaryCondition='',templateAdditionalConditions=[];
let actionReturn='scene-confirm',conditionReturn='scene-condition',preserveSceneDraft=false,editingActionIndex=-1;
let lastChannelRoute=null,confirmBackRoute='scene-named';
const monitorActions=['唤醒','休眠','录制并上传视频','开启隐私模式','播放安抚音乐'];
function restoredActions(saved){if(Array.isArray(saved.actions))return saved.actions.map(a=>({...a}));const defaults={music:{type:'music',label:'播放安抚音乐-摇篮曲'},delay:{type:'delay',label:saved.delay||'10分钟后'},notice:{type:'notice',label:'通知“兜兜宝宝醒啦”'}};return (saved.order||['music','delay','notice']).filter(key=>defaults[key]).map(key=>({...defaults[key]})).concat((saved.deviceActions||[]).map(label=>({type:'device',label})))}
let draftActions=restoredActions(readSceneData()),selectedActionIndexes=new Set();
const sceneModeFrames=[['94:28639','94:28645','94:28646','94:28647','94:28659',null],['94:28670','94:28678','94:28679','94:28680','94:28692',null],['94:28749','94:28761','94:28762','94:28763','94:28775','94:28785'],['94:28878','94:28890','94:28891','94:28892','94:28904','94:28916'],['94:28922','94:28934','94:28935','94:28936','94:28948','94:28960']];
function paintSceneMode(){for(const [frame,manual,automatic,condition,actions,period] of sceneModeFrames){document.querySelectorAll(`.screen[data-node-id="${frame}"], .channel-underlay[data-node-id="${frame}"]`).forEach(page=>{for(const [id,mode] of [[manual,'manual'],[automatic,'auto']]){const el=page.querySelector(`[data-node-id="${id}"]`);if(el){el.classList.toggle('scene-mode-selected',selectedMode===mode);el.setAttribute('aria-pressed',String(selectedMode===mode));}}const cond=page.querySelector(`[data-node-id="${condition}"]`),action=page.querySelector(`[data-node-id="${actions}"]`),effective=period&&page.querySelector(`[data-node-id="${period}"]`);if(cond)cond.style.display=selectedMode==='manual'?'none':'';if(action)action.style.transform=selectedMode==='manual'?'translateY(-144px)':'';if(effective)effective.style.display=selectedMode==='manual'?'none':'';});}}
function setupSceneModes(built){for(const [frame,manual,automatic] of sceneModeFrames){const data=built.get(frame);if(!data)continue;for(const [id,mode,label] of [[manual,'manual','手动运行'],[automatic,'auto','自动运行']]){const el=data.elements.get(id);if(!el)continue;el.classList.add('scene-mode-tab');el.dataset.hotspot='';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);const select=e=>{e.stopPropagation();selectedMode=mode;paintSceneMode();paintSavedConditionExtras();};el.addEventListener('click',select);el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(e);}});}}const add=built.get('94:28670')?.elements.get('94:28695');if(add)wire(add,'scene-action-sheet','添加操作');}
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
function wire(el,target,label='继续'){if(!el)return;el.dataset.channelRoute=target;el.dataset.hotspot='';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label);}
function build(frame){
 const root=document.createElement('div');root.className='channel-canvas';root.dataset.nodeId=frame.id;root.style.height=`${Math.max(812,frame.h,...frame.rows.filter(r=>r.name==='透明').map(r=>r.b.height))}px`;decorate(root,frame.rows[0]);const elements=new Map([[frame.rows[0].id,root]]),rows=new Map(frame.rows.map(r=>[r.id,r]));
 for(const r of frame.rows.slice(1)){
  if(frame.id==='94:28703'&&r.id==='94:28734')continue;
  if(hidden.has(r.id)||/Status Bar|Home Indicator/.test(r.name)||r.id==='94:28850')continue;
  const parent=elements.get(r.parent);if(!parent)continue;
  const a=assetMap.get(r.id),pr=rows.get(r.parent),el=document.createElement(r.type==='TEXT'?'p':'div'),b=r.visual&&a?.file?a.render:r.b;
  el.className='channel-node';el.dataset.nodeId=r.id;el.dataset.name=r.name;
  Object.assign(el.style,{left:`${b.x-pr.b.x}px`,top:`${b.y-pr.b.y}px`,width:`${Math.max(1,b.width)}px`,height:`${Math.max(1,b.height)}px`});
  if(r.visual&&a?.file){
   const img=document.createElement('img');
   const devicePicture=r.name==='详情页设备选择';
   img.loading=devicePicture?'eager':'lazy';
   img.decoding=devicePicture?'sync':'async';
   img.src=deviceArtwork[a.file]||artwork(a.file);img.alt='';img.draggable=false;el.append(img);
  }
  else if(r.type==='TEXT'){typeStyle(el,r);if(r.opacity!==undefined)el.style.opacity=r.opacity;el.style.textAlign=(r.textAlignHorizontal||'LEFT').toLowerCase();el.textContent=r.text;}
  else if(!r.visual)decorate(el,r);
  for(const reaction of ['94:28746','94:28861'].includes(r.id)?[]:r.reactions||[]){if(reaction.trigger?.type!=='ON_CLICK')continue;const action=(reaction.actions||[reaction.action]).find(a=>a?.destinationId);if(routes[action?.destinationId])wire(el,routes[action.destinationId],r.name==='返回热区'?'关闭弹层':r.name);}
  parent.append(el);elements.set(r.id,el);
 }
 return {root,elements};
}
function installPage(frame){
 const page=document.createElement('section');page.id=routes[frame.id];page.className='screen channel-page';page.hidden=true;page.dataset.nodeId=frame.id;page.setAttribute('aria-label',`场景频道 · ${frame.id==='94:28703'?'12.添加触发条件':frame.name}`);
 const built=build(frame),scroll=document.createElement('div');scroll.className='channel-scroll';scroll.append(built.root);page.append(scroll);
 for(const row of frame.rows.slice(1).filter(r=>r.parent===frame.id&&(/顶部导航|底部固定操作区/.test(r.name)||['94:29007','94:29053'].includes(r.id)))){const el=built.elements.get(row.id);if(!el)continue;el.classList.add('channel-fixed');if(/顶部导航/.test(row.name))el.classList.add('channel-header');else el.classList.add('channel-footer');page.append(el);}
 if(frame.id==='94:28849'){const native=build(getFrame('94:28749')).root;native.inert=true;native.classList.add('channel-underlay');built.root.prepend(native);const dim=document.createElement('div');dim.className='channel-dim';dim.setAttribute('role','button');dim.setAttribute('aria-label','关闭添加操作');dim.tabIndex=0;dim.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dim.click();}});native.after(dim);}
 for(const link of channelLinks.filter(l=>l.root===frame.id&&!['94:28746','94:28861'].includes(l.id))){
  const action=link.reactions.flatMap(r=>r.actions||[r.action]).find(a=>a?.destinationId),target=routes[action?.destinationId];
  if(!target||built.elements.get(link.id)?.dataset.channelRoute)continue;
  const hit=document.createElement('div'),b=link.b,origin=frame.rows[0].b;
  hit.className='channel-source-hit';Object.assign(hit.style,{left:`${b.x-origin.x}px`,top:`${b.y-origin.y}px`,width:`${b.width}px`,height:`${b.height}px`});
  wire(hit,target,b.y-origin.y<90?(b.x-origin.x>200?'确认选择':'返回'):'继续');
  if(target==='scene-save-toast')hit.setAttribute('aria-label','完成并保存排序');if(b.y-origin.y<90)page.append(hit);else built.root.append(hit);
 }
 const indicator=document.createElement('div');indicator.className='home-indicator channel-indicator';page.append(indicator);
 document.querySelector('.status-bar').before(page);return {page,...built};
}
function homePage(route,kind){
 const page=document.getElementById('scenes').cloneNode(true);page.id=route;page.hidden=true;page.classList.add('channel-home');page.setAttribute('aria-label','智能场景 · '+(kind==='experienced'?'已体验状态':'我的场景'));page.querySelector('.scene-carousel').removeAttribute('data-hotspot');
 const list=page.querySelector('.my-scenes');list.replaceChildren();const title=document.createElement('h2');title.textContent='我的场景';list.append(title);
 const cards=kind==='template'?['I94:29156']:kind==='experienced'?['94:34974','I94:34999']:['94:29131','I94:29156'];
 cards.forEach((id,i)=>{const {root}=build(getFrame(id));root.classList.add('channel-home-card');root.dataset.sceneCard=i===0&&(kind==='created'||kind==='saved')?'created':'template';root.style.height='116px';root.style.top=`${34+i*128}px`;root.style.left='0';root.style.width='343px';list.append(root);
  if(kind==='saved'&&i===0){const strip=root.querySelector('[data-node-id="94:29139"] img'),source={'scene-save-toast':'94-29188','scene-saved-home':'94-29239','scene-run-toast':'94-29375'}[route];if(strip&&source)strip.src=`assets/saved-strip-${source}.png`;} 
  if(i===0&&(kind==='created'||kind==='saved'))wire(root,'scene-detail','查看宝宝醒来自动安抚');
  const start=[...root.querySelectorAll('p')].find(p=>p.textContent==='启动')?.parentElement;if(start){if(kind==='template'||((kind==='saved'||kind==='created')&&i===1))wire(start,'scene-run-toast','启动安心入睡');else if((kind==='saved'||kind==='created')&&i===0){start.dataset.sceneManualStart='';wire(start,'scene-run-toast','启动宝宝醒来自动安抚');}else if(kind==='experienced'&&i===0){start.style.display='none';} }
 });
 list.style.height=`${34+cards.length*128}px`;page.querySelector('.scenes-content').style.minHeight=cards.length>1?'884px':'812px';
 const plus=page.querySelector('.scene-plus');wire(plus,'scene-add-menu','添加场景');
 mountSceneCarousel(page);bindBanner(page);
 document.querySelector('.status-bar').before(page);return page;
}
function unwire(el){if(!el)return;delete el.dataset.channelRoute;delete el.dataset.hotspot;el.removeAttribute('role');el.removeAttribute('tabindex');el.removeAttribute('aria-label');}
function lockTabs(page){page.querySelectorAll('.bottom a').forEach(a=>{a.removeAttribute('href');a.removeAttribute('tabindex');a.setAttribute('aria-disabled','true');});}
function bindBanner(page){const card=page.querySelector('.scene-art-center');wire(card,'scene-recommend','查看安心入睡场景');card.addEventListener('click',e=>{if(card.closest('.scene-carousel').dataset.dragged==='true'){e.stopPropagation();e.preventDefault();}});}
function openSceneMenu(page){
 let overlay=page.querySelector('.scene-inline-menu');
 if(!overlay){
  overlay=document.createElement('div');overlay.className='scene-inline-menu';
  const dismiss=document.createElement('div');dismiss.className='channel-menu-dismiss';dismiss.setAttribute('aria-label','关闭添加场景菜单');dismiss.addEventListener('click',()=>overlay.remove());
  const panel=build(getFrame('94:28631')).root;panel.classList.add('channel-add-panel');Object.assign(panel.style,{left:'215px',top:'125px',width:'144px',height:'124px'});
  overlay.append(dismiss,panel);page.append(overlay);
 }
}
function toastPage(route,home,text,withCheck=false){const page=homePage(route,home);page.classList.add('channel-toast-page');page.querySelectorAll('[data-channel-route]').forEach(unwire);const toast=document.createElement('div');toast.className=`channel-toast${withCheck?' with-check':''}`;toast.setAttribute('role','status');toast.textContent=text;if(withCheck){const tick=document.createElement('span');tick.className='channel-check';tick.textContent='✓';toast.prepend(tick);}page.append(toast);return page;}
function showRunToast(page){if(!page)return;page.querySelector('.channel-live-toast')?.remove();const toast=document.createElement('div');toast.className='channel-toast with-check channel-live-toast';toast.setAttribute('role','status');toast.innerHTML='<span class="channel-check">✓</span>场景已成功执行';page.append(toast);const animation=toast.animate([{opacity:1,offset:0},{opacity:1,offset:.75},{opacity:0,offset:1}],{duration:1000,fill:'forwards'});animation.finished.catch(()=>{}).finally(()=>toast.remove());}
function reorder(page){
 const parent=page.querySelector('[data-node-id="94:28988"]');
 parent.setAttribute('role','list');parent.setAttribute('aria-label','依次运行操作');
 const ids={music:'94:28989',delay:'94:28991',notice:'94:28997'},cards=Object.fromEntries(Object.entries(ids).map(([key,id])=>[key,page.querySelector(`[data-node-id="${id}"]`)]));
 const paint=()=>order.forEach((key,index)=>{if(cards[key])cards[key].style.top=`${index*84}px`;});page._paintSceneOrder=paint;paint();
 for(const [key,card] of Object.entries(cards)){if(!card)continue;unwire(card);card.dataset.hotspot='';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`调整${key==='music'?'播放安抚音乐':key==='delay'?'延时':'通知'}顺序`);card.classList.add('channel-sort-card');let drag=null;
  const reset=()=>{card.classList.remove('is-dragging');card.style.transform='';drag=null;};
  card.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.stopPropagation();drag={id:e.pointerId,y:e.clientY,scale:document.querySelector('#phone').getBoundingClientRect().width/375,from:order.indexOf(key),offset:0};card.setPointerCapture(e.pointerId);card.classList.add('is-dragging');});
  card.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;drag.offset=Math.max(-drag.from*84,Math.min((2-drag.from)*84,(e.clientY-drag.y)/drag.scale));card.style.transform=`translateY(${drag.offset}px)`;e.preventDefault();});
  card.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const target=Math.max(0,Math.min(2,drag.from+Math.round(drag.offset/84)));if(target!==drag.from){order.splice(drag.from,1);order.splice(target,0,key);paint();syncSavedOrder();}reset();});
  card.addEventListener('pointercancel',reset);card.addEventListener('lostpointercapture',()=>{if(drag)reset();});card.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();});
  card.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const from=order.indexOf(key),to=Math.max(0,Math.min(2,from+(e.key==='ArrowDown'?1:-1)));if(from!==to){order.splice(from,1);order.splice(to,0,key);paint();syncSavedOrder();}});
 }
}
function syncSavedOrder(){const detail=document.getElementById('scene-detail');const cards={music:'94:28952',delay:'94:28954',notice:'94:28956'};order.forEach((k,i)=>{const el=detail.querySelector(`[data-node-id="${cards[k]}"]`);if(el)el.style.top=`${i*84}px`;});}
function paintSceneCondition(){for(const [route,id] of [['scene-condition','I94:28770;4441:144704'],['scene-confirm','I94:28899;4441:144704'],['scene-detail','I94:28943;4441:144704'],['scene-edit','I94:28984;4506:174970'],['scene-reordered','I94:29030;4506:174970']]){const el=document.getElementById(route)?.querySelector(`[data-node-id="${id}"]`);if(el)el.textContent=selectedCondition||'添加条件';}document.querySelectorAll('[data-scene-condition]').forEach(el=>{const selected=el.dataset.sceneCondition===selectedCondition;el.setAttribute('aria-checked',String(selected));const icon=el.querySelector('[data-name="icon_16px/select"] img');if(icon)icon.src=selected?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';});}
const conditionIconOriginals=new WeakMap();
function paintConditionIcon(card,label){const icon=card?.querySelector('[data-name="详情页设备选择"]');if(!icon)return;if(!conditionIconOriginals.has(icon))conditionIconOriginals.set(icon,icon.innerHTML);if(/\d{1,2}:\d{2}/.test(label)){const image=document.createElement('img');image.src='assets/scene-condition-time-figma.png';image.alt='';Object.assign(image.style,{position:'absolute',inset:'0',width:'32px',height:'32px'});icon.replaceChildren(image);}else icon.innerHTML=conditionIconOriginals.get(icon);}
function paintSavedConditionExtras(){
 const saved=activeSceneData(),extra=Array.isArray(saved.additionalConditions)?saved.additionalConditions:[];
 for(const [route,groupId,cardId,actionsId,periodId,labelId] of [
  ['scene-detail','94:28936','94:28943','94:28948','94:28960','I94:28943;4441:144704'],
  ['scene-edit','94:28978','94:28984','94:28985',null,'I94:28984;4506:174970']
 ]){
  const page=document.getElementById(route),root=page?.querySelector('.channel-canvas'),group=page?.querySelector(`[data-node-id="${groupId}"]`),card=page?.querySelector(`[data-node-id="${cardId}"]`),actions=page?.querySelector(`[data-node-id="${actionsId}"]`),period=periodId&&page?.querySelector(`[data-node-id="${periodId}"]`);
  if(!root||!group||!card||!actions)continue;
  group.querySelectorAll('.channel-extra-condition').forEach(el=>el.remove());
  const visible=selectedMode==='auto'?extra:[],shift=visible.length*84;
  paintConditionIcon(card,'');const original=card.cloneNode(true);paintConditionIcon(card,selectedCondition);
  for(const [index,label] of visible.entries()){
   const clone=original.cloneNode(true),text=clone.querySelector(`[data-node-id="${labelId}"]`);if(text)text.textContent=label;paintConditionIcon(clone,label);
   clone.classList.add('channel-extra-condition');clone.style.left='0px';clone.style.top=`${124+index*84}px`;clone.style.width='343px';clone.style.height='72px';
   for(const el of [clone,...clone.querySelectorAll('*')]){el.removeAttribute('data-node-id');el.removeAttribute('data-channel-route');el.removeAttribute('data-hotspot');el.removeAttribute('role');el.removeAttribute('tabindex');}
   group.append(clone);
  }
  if(!actions.dataset.conditionBaseTop)actions.dataset.conditionBaseTop=actions.style.top;
  actions.style.top=`${parseFloat(actions.dataset.conditionBaseTop)+shift}px`;
  if(period){if(!period.dataset.conditionBaseTop)period.dataset.conditionBaseTop=period.style.top;period.style.top=`${parseFloat(period.dataset.conditionBaseTop)+shift}px`;}
  if(!root.dataset.conditionBaseHeight)root.dataset.conditionBaseHeight=root.style.height;
  root.style.height=`${parseFloat(root.dataset.conditionBaseHeight)+shift}px`;group.style.overflow='visible';
 }
}
function setupSceneConditions(built){const groups=[['94:28826',['94:28833','94:28835','94:28837','94:28839','94:28841','94:28843','94:28845']],['94:28803',['94:28810','94:28812','94:28814','94:28816','94:28818','94:28820','94:28822']]];for(const [frame,ids] of groups){const data=built.get(frame);const parent=data.elements.get(ids[0])?.parentElement;parent?.setAttribute('role','radiogroup');parent?.setAttribute('aria-label','选择设备状态');ids.forEach((id,index)=>{const el=data.elements.get(id);if(!el)return;unwire(el);el.dataset.sceneCondition=sceneConditions[index];el.dataset.hotspot='';el.tabIndex=0;el.setAttribute('role','radio');el.setAttribute('aria-label',sceneConditions[index]);const select=event=>{event.stopPropagation();selectedCondition=sceneConditions[index];paintSceneCondition();if(frame==='94:28826')location.hash='scene-state-selected';};el.addEventListener('click',select);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select(event);}});});}}
function mountSceneTime(){
 const page=document.createElement('section');page.id='scene-time';page.className='screen channel-page scene-time-page';page.hidden=true;page.setAttribute('aria-label','定时');
 page.innerHTML=`<header class="scene-time-header"><button data-time-back aria-label="返回"><img src="assets/seat-settings-back.svg" alt=""></button><button data-time-done aria-label="确认时间">✓</button></header><div class="scene-time-body"><h1>定时</h1><div class="scene-time-card"><button data-time-open>时间 <span data-time-value>08:00　›</span></button></div><h2>重复设置</h2><div class="scene-time-card scene-repeat-list">${['仅一次','每天','法定工作日','法定节假日','自定义'].map(x=>`<button data-time-repeat="${x}">${x}<img src="assets/seat-baby-unselected.svg" alt=""></button>`).join('')}</div></div><div class="scene-time-overlay" hidden><div class="scene-time-shade"></div><div class="scene-time-sheet"><h2>时间</h2><div class="scene-time-wheels"><div data-time-wheel="hour"></div><div data-time-wheel="minute"></div></div><div class="scene-time-actions"><button data-wheel-cancel>取消</button><button data-wheel-confirm>确认</button></div></div></div><div class="home-indicator channel-indicator"></div>`;
 document.querySelector('.status-bar').before(page);
 const savedCondition=readSceneData().condition||'',savedDays=['周一','周二','周三','周四','周五','周六','周日'].filter(day=>savedCondition.includes(day));let time=savedCondition.includes(':')?savedCondition.slice(-5):'08:00',repeat=savedDays.length?'自定义':(['仅一次','每天','法定工作日','法定节假日'].find(value=>savedCondition.startsWith(value))||''),days=[...savedDays],draftDays=[];const overlay=page.querySelector('.scene-time-overlay'),wheels=[...page.querySelectorAll('[data-time-wheel]')];page.querySelector('[data-time-value]').textContent=`${time}　›`;
 const custom=document.createElement('div');custom.className='scene-custom-overlay';custom.hidden=true;custom.innerHTML=`<div class="scene-custom-shade"></div><div class="scene-custom-sheet"><h2>自定义</h2><div class="scene-time-card">${['周一','周二','周三','周四','周五','周六','周日'].map(day=>`<button data-weekday="${day}">${day}<input type="checkbox" tabindex="-1" aria-hidden="true"></button>`).join('')}</div><div class="scene-time-actions"><button data-custom-cancel>取消</button><button data-custom-confirm>确认</button></div></div>`;page.append(custom);
 const paintDays=()=>custom.querySelectorAll('[data-weekday]').forEach(button=>{const selected=draftDays.includes(button.dataset.weekday);button.querySelector('input').checked=selected;button.setAttribute('aria-pressed',String(selected));});
 wheels.forEach((wheel,index)=>{const count=index?60:24;wheel.innerHTML=Array.from({length:count},(_,i)=>`<button data-value="${String(i).padStart(2,'0')}">${String(i).padStart(2,'0')}${index?'分':'时'}</button>`).join('');wheel.addEventListener('click',event=>{const item=event.target.closest('[data-value]');if(item)item.scrollIntoView({block:'center',behavior:'smooth'});});});
 page._syncTime=()=>{const match=selectedCondition.match(/(\d{1,2}:\d{2})$/);if(match){time=match[1].padStart(5,'0');page.querySelector('[data-time-value]').textContent=`${time}　›`;}const chosen=['仅一次','每天','法定工作日','法定节假日'].find(value=>selectedCondition.startsWith(value));if(chosen)repeat=chosen;paintRepeat();};
 const paintRepeat=()=>page.querySelectorAll('[data-time-repeat]').forEach(button=>{const chosen=button.dataset.timeRepeat===repeat;button.querySelector('img').src=chosen?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';button.setAttribute('aria-pressed',String(chosen));});paintRepeat();
 page.addEventListener('click',event=>{const button=event.target.closest('button');if(event.target.classList.contains('scene-custom-shade')||button?.hasAttribute('data-custom-cancel')){custom.hidden=true;return;}if(event.target.classList.contains('scene-time-shade')||button?.hasAttribute('data-wheel-cancel')){overlay.hidden=true;return;}if(!button)return;if(button.dataset.weekday){const day=button.dataset.weekday;draftDays=draftDays.includes(day)?draftDays.filter(x=>x!==day):[...draftDays,day];paintDays();return;}if(button.hasAttribute('data-custom-confirm')){if(!draftDays.length)return;days=['周一','周二','周三','周四','周五','周六','周日'].filter(day=>draftDays.includes(day));repeat=days.length===7?'每天':'自定义';paintRepeat();custom.hidden=true;return;}if(button.hasAttribute('data-time-back')){location.hash=conditionReturn==='scene-template'?'scene-template':'scene-condition-sheet';return;}if(button.hasAttribute('data-time-open')){overlay.hidden=false;const values=time.split(':');wheels.forEach((wheel,i)=>{wheel.scrollTop=Number(values[i])*42;});return;}if(button.hasAttribute('data-wheel-confirm')){time=wheels.map(w=>String(Math.max(0,Math.min(w.children.length-1,Math.round(w.scrollTop/42)))).padStart(2,'0')).join(':');page.querySelector('[data-time-value]').textContent=`${time}　›`;overlay.hidden=true;return;}if(button.dataset.timeRepeat){if(button.dataset.timeRepeat==='自定义'){draftDays=[...days];paintDays();custom.hidden=false;}else{repeat=button.dataset.timeRepeat;paintRepeat();}return;}if(button.hasAttribute('data-time-done')){selectedCondition=`${repeat==='自定义'?days.join('、'):(repeat||'仅一次')} ${time}`;paintSceneCondition();preserveSceneDraft=conditionReturn==='scene-detail';location.hash=conditionReturn;}});
}
function mountSceneFamily(page,trigger){
 if(!page||!trigger)return;unwire(trigger);trigger.dataset.hotspot='';trigger.tabIndex=0;trigger.setAttribute('role','button');trigger.setAttribute('aria-label','使用模板');
 const overlay=document.createElement('div');overlay.className='scene-family-overlay';overlay.hidden=true;overlay.innerHTML=`<div class="scene-family-shade"></div><div class="scene-family-sheet" role="dialog" aria-modal="true" aria-label="选择使用家庭"><h2>选择使用家庭</h2><p>该场景可在多个家庭中使用，请选择创建场景的家庭</p><div class="scene-time-card"><button data-family="我的家庭">我的家庭<img alt=""></button><button data-family="Lio的家庭">Lio的家庭<img alt=""></button></div><button class="scene-family-confirm">确认</button></div>`;page.append(overlay);let draft=selectedFamily;
 const paint=()=>overlay.querySelectorAll('[data-family]').forEach(button=>{const selected=button.dataset.family===draft;button.querySelector('img').src=selected?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';button.setAttribute('aria-pressed',String(selected));});
 const open=e=>{e.stopPropagation();draft=selectedFamily;paint();overlay.hidden=false;};trigger.addEventListener('click',open);trigger.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(e);}});
 overlay.addEventListener('click',e=>{e.stopPropagation();const button=e.target.closest('button');if(e.target.classList.contains('scene-family-shade')){overlay.hidden=true;return;}if(button?.dataset.family){draft=button.dataset.family;paint();return;}if(button?.classList.contains('scene-family-confirm')){selectedFamily=draft;overlay.hidden=true;prepareTemplateDraft();location.hash='scene-template';}});
}
function paintSceneDelay(){for(const [route,id] of [['scene-confirm','I94:28910;4441:144704'],['scene-detail','I94:28954;4441:144704'],['scene-edit','94:28994'],['scene-reordered','94:29038']]){const el=document.getElementById(route)?.querySelector(`[data-node-id="${id}"]`);if(el)el.textContent=selectedDelay;}}
function paintScenePeriod(){for(const [route,id] of [['scene-condition','I94:28788;4646:73413'],['scene-confirm','I94:28919;4646:73413'],['scene-detail','I94:28963;4646:73413']]){const el=document.getElementById(route)?.querySelector(`[data-node-id="${id}"]`);if(el)el.textContent=selectedPeriod;}paintTemplatePage();}
function paintSceneName(){for(const [route,ids] of [['scene-detail',['94:28927','94:28931']],['scene-edit',['94:28970','94:28974']]])for(const id of ids){const el=document.getElementById(route)?.querySelector(`[data-node-id="${id}"]`);if(el)el.textContent=draftSceneName;}}
function persistTemplateDraft(){if(templateDraftReady)sessionStorage.setItem('babycare-test:scene-template-draft',JSON.stringify({name:draftSceneName,condition:selectedCondition,additionalConditions:templateAdditionalConditions,mode:selectedMode,period:selectedPeriod,deviceActions:selectedDeviceActions,deviceMusic:selectedDeviceMusic,actions:draftActions,family:selectedFamily}));}
function prepareTemplateDraft(){templateDraftReady=true;templateAddingCondition=false;templateAdditionalConditions=[];draftSceneName=sleepTemplateName;selectedCondition='20:00';selectedMode='manual';selectedPeriod='全天';selectedDeviceActions=['开启睡眠监测'];selectedDeviceMusic='舒缓摇篮曲';draftActions=[{type:'cat',label:'播放睡前故事'},{type:'device',label:'开启睡眠监测'}];paintTemplatePage();}
function paintTemplatePage(){
 const page=document.getElementById('scene-template'),body=page?.querySelector('.scene-template-body');if(!body)return;persistTemplateDraft();
 const name=body.querySelector('[data-template-name]');if(name&&document.activeElement!==name)name.value=draftSceneName;const invalid=/[^\p{L}\p{N}\s]/u.test(draftSceneName),error=body.querySelector('.scene-template-name-error');if(error)error.hidden=!invalid;if(name)name.setAttribute('aria-invalid',String(invalid));body.querySelectorAll('[data-template-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.templateMode===selectedMode)));
 body.querySelector('[data-template-conditions]').hidden=selectedMode==='manual';body.querySelector('[data-template-period]').hidden=selectedMode==='manual';
 body.querySelector('[data-template-time-value]').textContent=selectedCondition||'添加条件';body.querySelector('[data-template-period-value]').textContent=selectedPeriod;const extra=body.querySelector('[data-template-extra-conditions]');extra.replaceChildren();for(const label of templateAdditionalConditions){const row=document.createElement('button');row.type='button';row.className='scene-template-action';row.setAttribute('aria-label',label);const text=document.createElement('span');text.textContent=label;row.append(text);extra.append(row);}
 const list=body.querySelector('[data-template-actions]');list.replaceChildren();
 draftActions.forEach((action,index)=>{const row=document.createElement('button');row.className='scene-template-action';row.dataset.templateAction=String(index);row.setAttribute('aria-label',action.label);const img=document.createElement('img');img.src=action.type==='cat'?'assets/scene-template-cat.svg':'assets/scene-template-monitor.svg';img.alt='';row.append(img);if(action.type==='delay'||action.type==='notice'){const icon=document.createElement('img');icon.className='scene-template-action-icon';icon.src=action.type==='delay'?'assets/channel-1878008657.svg':'assets/channel-248259457.svg';icon.alt='';row.append(icon);}const original=action.type==='cat'?'播放睡前故事':'唤醒';const label=action.type==='device'&&action.label==='播放安抚音乐'?`播放安抚音乐-${selectedDeviceMusic}`:action.label;if(label!==original){const text=document.createElement('span');text.textContent=label;row.append(text);}list.append(row);});
 const add=document.createElement('button');add.className='scene-template-action';add.dataset.templateAdd='';add.setAttribute('aria-label','添加操作');add.innerHTML='<img src="assets/scene-template-add-action.svg" alt="">';list.append(add);
}
function mountTemplateSorting(scroll){
 const list=scroll.querySelector('[data-template-actions]');let drag=null,holdTimer=0,autoFrame=0,suppressClick=false;
 const rows=()=>[...list.querySelectorAll('[data-template-action]')];
 const stopAuto=()=>{cancelAnimationFrame(autoFrame);autoFrame=0;};
 function paintDrag(){
  if(!drag?.active)return;const scale=document.querySelector('#phone').getBoundingClientRect().width/375;
  const delta=(drag.y-drag.startY)/scale+scroll.scrollTop-drag.startScroll;
  drag.target=Math.max(0,Math.min(drag.rows.length-1,drag.from+Math.round(delta/84)));
  drag.rows.forEach((row,i)=>{let shift=0;if(i===drag.from)shift=delta;else if(drag.from<drag.target&&i>drag.from&&i<=drag.target)shift=-84;else if(drag.from>drag.target&&i>=drag.target&&i<drag.from)shift=84;row.style.transform=`translateY(${shift}px)`;});
 }
 function autoScroll(){if(!drag?.active)return;const bounds=scroll.getBoundingClientRect(),edge=60;const velocity=drag.y<bounds.top+edge?-6:drag.y>bounds.bottom-edge?6:0;if(velocity){scroll.scrollTop+=velocity;paintDrag();}autoFrame=requestAnimationFrame(autoScroll);}
 function begin(row,y,id,kind){if(drag||draftActions.length<2)return;drag={row,from:Number(row.dataset.templateAction),target:Number(row.dataset.templateAction),startY:y,y,startScroll:scroll.scrollTop,id,kind,active:false,rows:rows()};holdTimer=setTimeout(()=>{if(!drag)return;drag.active=true;drag.row.classList.add('is-dragging');if(kind==='mouse')drag.row.setPointerCapture(id);suppressClick=true;autoScroll();},400);}
 function move(y){if(!drag)return;drag.y=y;if(!drag.active){if(Math.abs(y-drag.startY)>9){clearTimeout(holdTimer);drag=null;}return;}paintDrag();}
 function end(cancelled=false){clearTimeout(holdTimer);stopAuto();if(!drag)return;const current=drag;drag=null;if(!current.active)return;current.row.classList.remove('is-dragging');current.rows.forEach(row=>row.style.removeProperty('transform'));if(!cancelled&&current.from!==current.target){const [action]=draftActions.splice(current.from,1);draftActions.splice(current.target,0,action);paintTemplatePage();}setTimeout(()=>{suppressClick=false;},500);}
 list.addEventListener('touchstart',event=>{const row=event.target.closest('[data-template-action]');if(row&&event.touches.length===1){const touch=event.changedTouches[0];begin(row,touch.clientY,touch.identifier,'touch');}},{passive:true});
 list.addEventListener('touchmove',event=>{if(!drag||drag.kind!=='touch')return;const touch=[...event.changedTouches].find(item=>item.identifier===drag.id);if(!touch)return;if(drag.active&&event.cancelable)event.preventDefault();move(touch.clientY);},{passive:false});
 list.addEventListener('touchend',event=>{if(drag?.kind==='touch'&&[...event.changedTouches].some(item=>item.identifier===drag.id))end();});
 list.addEventListener('touchcancel',()=>{if(drag?.kind==='touch')end(true);});
 list.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'||event.button!==0)return;const row=event.target.closest('[data-template-action]');if(row)begin(row,event.clientY,event.pointerId,'mouse');});
 list.addEventListener('pointermove',event=>{if(drag?.kind==='mouse'&&event.pointerId===drag.id)move(event.clientY);});
 list.addEventListener('pointerup',event=>{if(drag?.kind==='mouse'&&event.pointerId===drag.id)end();});
 list.addEventListener('pointercancel',()=>{if(drag?.kind==='mouse')end(true);});
 window.addEventListener('pointerup',event=>{if(drag?.kind==='mouse'&&event.pointerId===drag.id)end();});
 list.addEventListener('click',event=>{if(suppressClick){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}},true);
 list.addEventListener('keydown',event=>{const row=event.target.closest('[data-template-action]');if(!row||!event.altKey||!['ArrowUp','ArrowDown'].includes(event.key))return;const from=Number(row.dataset.templateAction),to=Math.max(0,Math.min(draftActions.length-1,from+(event.key==='ArrowUp'?-1:1)));if(from===to)return;event.preventDefault();const [action]=draftActions.splice(from,1);draftActions.splice(to,0,action);paintTemplatePage();rows()[to]?.focus();});
}
function mountTemplatePage(page){
 if(!page)return;const scroll=page.querySelector('.channel-scroll');if(!scroll)return;scroll.innerHTML=`<div class="scene-template-body"><div><div class="scene-template-title"><input data-template-name aria-label="场景名称" placeholder="请输入场景名称" value="${sleepTemplateName}"><button data-template-name-edit aria-label="编辑场景名称"><img src="assets/scene-template-edit.svg" alt=""></button><button type="button" data-template-name-clear aria-label="清空场景名称"><img src="assets/scene-name-clear.svg" alt=""></button></div><p class="scene-template-name-error" hidden>名称不能包含特殊字符</p></div><div class="scene-template-modes"><button data-template-mode="manual"><strong>手动运行</strong><small>手动点击，开启运行</small></button><button data-template-mode="auto"><strong>自动运行</strong><small>满足条件后，自动完成</small></button></div><section data-template-conditions><h2>当以下情况发生</h2><button class="scene-template-action" data-template-time aria-label="设置触发时间"><img src="assets/scene-template-condition.svg" alt=""><span data-template-time-value>20:00</span></button><div data-template-extra-conditions></div><button class="scene-template-action" data-template-condition-add aria-label="添加条件"><img src="assets/scene-template-add.svg" alt=""></button></section><section><h2>依次运行操作</h2><div data-template-actions></div></section><button class="scene-template-period" data-template-period><span>生效时间段</span><span><b data-template-period-value>全天</b>　›</span></button></div>`;
 mountTemplateSorting(scroll);const period=scroll.querySelector('[data-template-period]');mountScenePeriod(page,period);const name=scroll.querySelector('[data-template-name]'),error=scroll.querySelector('.scene-template-name-error');name.addEventListener('input',()=>{draftSceneName=name.value;persistTemplateDraft();const invalid=/[^\p{L}\p{N}\s]/u.test(name.value);error.hidden=!invalid;name.setAttribute('aria-invalid',String(invalid));});
 if(location.hash==='#scene-template'){let saved;try{saved=JSON.parse(sessionStorage.getItem('babycare-test:scene-template-draft')||'null');}catch{}if(saved&&Array.isArray(saved.actions)){templateDraftReady=true;draftSceneName=saved.name==='安心入眠'?sleepTemplateName:(saved.name??sleepTemplateName);selectedCondition=saved.condition||'20:00';templateAdditionalConditions=Array.isArray(saved.additionalConditions)?saved.additionalConditions:[];selectedMode=saved.mode||'auto';selectedPeriod=saved.period||'全天';selectedDeviceActions=saved.deviceActions||[];selectedDeviceMusic=saved.deviceMusic||'舒缓摇篮曲';draftActions=saved.actions;selectedFamily=saved.family||selectedFamily;}else prepareTemplateDraft();}
 scroll.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.hasAttribute('data-template-name-edit')){name.focus();name.select();return;}if(button.hasAttribute('data-template-name-clear')){name.value='';name.dispatchEvent(new Event('input',{bubbles:true}));name.focus();return;}if(button.dataset.templateMode){selectedMode=button.dataset.templateMode;paintTemplatePage();return;}if(button.hasAttribute('data-template-time')){conditionReturn='scene-template';location.hash='scene-time';return;}if(button.hasAttribute('data-template-condition-add')){templatePrimaryCondition=selectedCondition;templateAddingCondition=true;conditionReturn='scene-template';location.hash='scene-condition-sheet';return;}if(button.hasAttribute('data-template-add')||button.hasAttribute('data-template-action')){actionReturn='scene-template';location.hash='scene-action-sheet';}});
}
function mountFinalRecommendation(page){
 const scroll=page?.querySelector('.channel-scroll');if(!scroll)return;
 scroll.innerHTML=`<div class="scene-recommend-final"><div class="scene-recommend-final-hero"><h1>安心入眠</h1><p>睡前开启安抚与看护，陪宝宝慢慢进入梦乡</p></div><div class="scene-recommend-final-panel"><section><h2>当以下情况发生</h2><img src="assets/scene-recommend-condition.svg" alt="20:00"></section><section><h2>依次运行操作</h2><img src="assets/scene-recommend-monitor.svg" alt="唤醒"><img class="scene-recommend-final-connector" src="assets/scene-template-connector.svg" alt=""><img src="assets/scene-recommend-cat.svg" alt="播放睡前故事"></section></div></div>`;
}
function paintDeviceActions(){
 const definitions=[['scene-confirm','94:28907',['94:28908','94:28910','94:28912'],'94:28915','94:28916'],['scene-detail','94:28951',['94:28952','94:28954','94:28956'],'94:28959','94:28960'],['scene-edit','94:28988',['94:28989','94:28991','94:28997'],'94:29004',null]];
 const count=document.querySelector('#scene-edit [data-node-id="I94:29006;4506:172837;3644:78076"]');if(count)count.textContent=`已选中${selectedActionIndexes.size}项`;
 for(const [route,parentId,ids,addId,periodId] of definitions){
  const page=document.getElementById(route),parent=page?.querySelector(`[data-node-id="${parentId}"]`),add=page?.querySelector(`[data-node-id="${addId}"]`),period=periodId&&page?.querySelector(`[data-node-id="${periodId}"]`);if(!parent||!add)continue;
  parent.querySelectorAll('[data-rendered-action], [data-rendered-connector]').forEach(el=>el.remove());parent.querySelectorAll('[data-name="依次运行连接"]').forEach(el=>{el.style.display='none';});const templates=ids.map(id=>page.querySelector(`[data-node-id="${id}"]`));templates.forEach(el=>{if(el)el.style.display='none';});
  draftActions.forEach((action,index)=>{const typeIndex=action.type==='delay'?1:action.type==='notice'?2:0,template=templates[typeIndex];if(!template)return;const card=template.cloneNode(true);card.style.display='';card.style.top=`${index*84}px`;card.removeAttribute('data-node-id');card.dataset.renderedAction=String(index);card.querySelectorAll('[data-channel-route]').forEach(unwire);unwire(card);const label=card.querySelector('p');if(label){label.textContent=action.type==='device'&&action.label==='播放安抚音乐'?`播放安抚音乐-${selectedDeviceMusic}`:action.label;label.style.width='231px';}
   if(action.type==='device'||action.type==='cat'){
    const icon=card.querySelector('[data-name="详情页设备选择"] img');
    const source=action.type==='cat'?'assets/updated-device-cat.png':'assets/channel-1937051174.png';
    if(icon)icon.src=deviceArtwork[source]||source;
   }
   if(route==='scene-detail'){
    card.dataset.hotspot='';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`修改${action.label}，长按调整顺序`);
    let pressTimer=0,pressStart=null,longPressed=false;
    const cancelPress=()=>{clearTimeout(pressTimer);pressTimer=0;};
    card.addEventListener('pointerdown',e=>{if(e.button!==0)return;longPressed=false;pressStart={x:e.clientX,y:e.clientY};cancelPress();pressTimer=setTimeout(()=>{longPressed=true;selectedActionIndexes.clear();preserveSceneDraft=true;paintDeviceActions();location.hash='scene-edit';},500);});
    card.addEventListener('pointermove',e=>{if(pressStart&&Math.hypot(e.clientX-pressStart.x,e.clientY-pressStart.y)>8)cancelPress();});
    card.addEventListener('pointerup',e=>{cancelPress();pressStart=null;if(longPressed)e.preventDefault();});card.addEventListener('pointercancel',cancelPress);card.addEventListener('contextmenu',e=>e.preventDefault());
    card.addEventListener('click',e=>{e.stopPropagation();if(longPressed){e.preventDefault();longPressed=false;return;}actionReturn='scene-detail';preserveSceneDraft=true;editingActionIndex=index;if(action.type==='notice'){location.hash='scene-notification';return;}location.hash='scene-action-sheet';const id=action.type==='delay'?'94:28858':action.type==='device'?'94:28857':null;if(id)setTimeout(()=>{if(location.hash==='#scene-action-sheet')document.querySelector(`#scene-action-sheet [data-node-id="${id}"]`)?.click();},350);});
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
   }
   if(route==='scene-edit'){card.classList.add('channel-sort-card');card.setAttribute('aria-pressed',String(selectedActionIndexes.has(index)));const check=card.querySelector('[data-name="icon_16px/select"] img');if(check)check.src=selectedActionIndexes.has(index)?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';card.addEventListener('click',e=>{e.stopPropagation();if(selectedActionIndexes.has(index))selectedActionIndexes.delete(index);else selectedActionIndexes.add(index);paintDeviceActions();});card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`调整${label?.textContent||'操作'}顺序`);let drag=null;card.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={y:e.clientY,id:e.pointerId,scale:document.querySelector('#phone').getBoundingClientRect().width/375};card.setPointerCapture(e.pointerId);card.classList.add('is-dragging');});card.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.id){card.style.transform=`translateY(${(e.clientY-drag.y)/drag.scale}px)`;e.preventDefault();}});card.addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const to=Math.max(0,Math.min(draftActions.length-1,index+Math.round((e.clientY-drag.y)/drag.scale/84)));drag=null;if(to!==index){const [item]=draftActions.splice(index,1);draftActions.splice(to,0,item);selectedActionIndexes.clear();paintDeviceActions();}else{card.style.transform='';card.classList.remove('is-dragging');}});card.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const to=Math.max(0,Math.min(draftActions.length-1,index+(e.key==='ArrowDown'?1:-1)));if(to!==index){const [item]=draftActions.splice(index,1);draftActions.splice(to,0,item);selectedActionIndexes.clear();paintDeviceActions();}});}
   parent.append(card);
  });
  for(let index=0;index<draftActions.length;index++){const line=document.createElement('img');line.dataset.renderedConnector='';line.src='assets/scene-template-connector.svg';line.alt='';Object.assign(line.style,{position:'absolute',left:'0',top:`${index*84+72}px`,width:'343px',height:'12px',pointerEvents:'none'});parent.append(line);}
  add.style.top=`${draftActions.length*84}px`;parent.style.height=`${(draftActions.length+1)*84-12}px`;
  if(period){if(!period.dataset.deviceBaseTop)period.dataset.deviceBaseTop=period.style.top;period.style.top=`${parseFloat(period.dataset.deviceBaseTop)+(draftActions.length-3)*84}px`;}
 }
 paintTemplatePage();
}
function mountDeviceActionPicker(page,trigger){
 if(!page||!trigger)return;
 const overlay=document.createElement('div');overlay.className='scene-device-picker';overlay.hidden=true;
 const choice=build(getFrame('94:28791')).root;choice.classList.add('scene-device-choice');
 choice.querySelectorAll('[data-channel-route]').forEach(unwire);
 choice.querySelectorAll('p').forEach(p=>{if(p.textContent==='设备发生变化时'){p.textContent='选择要控制的设备';p.style.width='343px';p.style.whiteSpace='nowrap';}});
 const monitor=choice.querySelector('[data-node-id="94:28798"]');if(monitor){monitor.tabIndex=0;monitor.setAttribute('role','button');monitor.setAttribute('aria-label','智能婴儿看护器');}
 const back=document.createElement('button');back.className='scene-device-back';back.setAttribute('aria-label','返回');back.innerHTML='<img src="assets/seat-settings-back.svg" alt="">';choice.append(back);
 const actions=document.createElement('div');actions.className='scene-device-actions';actions.hidden=true;
 actions.innerHTML=`<header><button data-device-back aria-label="返回"><img src="assets/seat-settings-back.svg" alt=""></button><button data-device-done aria-label="确认操作">✓</button></header><main><h1>智能婴儿看护器</h1><div role="radiogroup" aria-label="选择看护器操作">${monitorActions.map((action,index)=>`<button data-device-action="${index}" role="radio" aria-checked="false"><span>${action}</span><i></i></button>`).join('')}</div></main>`;
 const music=document.createElement('div');music.className='scene-device-music';music.hidden=true;music.innerHTML=`<div class="scene-device-music-shade"></div><div class="scene-device-music-sheet"><h2>安抚音乐</h2><div class="scene-time-card">${['随机播放','舒缓摇篮曲','欢快儿歌','睡前小故事'].map(name=>`<button data-device-music="${name}">${name}<img alt=""></button>`).join('')}</div></div>`;actions.append(music);
 overlay.append(choice,actions);page.append(overlay);
 let draft=[],draftMusic=selectedDeviceMusic;
 const paint=()=>actions.querySelectorAll('[data-device-action]').forEach(button=>{const action=monitorActions[Number(button.dataset.deviceAction)],selected=draft[0]===action;button.setAttribute('aria-checked',String(selected));const old=button.querySelector('[data-edit-device-music]');old?.remove();if(action==='播放安抚音乐'&&selected){const edit=document.createElement('span');edit.dataset.editDeviceMusic='';edit.textContent=draftMusic;button.insertBefore(edit,button.querySelector('i'));}});
 const open=event=>{event.stopPropagation();draft=editingActionIndex>=0?(draftActions[editingActionIndex]?.type==='device'?[draftActions[editingActionIndex].label]:[]):[];draftMusic=selectedDeviceMusic;paint();overlay.hidden=false;choice.hidden=false;actions.hidden=true;};
 trigger.dataset.hotspot='';trigger.tabIndex=0;trigger.setAttribute('role','button');trigger.setAttribute('aria-label','设备控制');trigger.addEventListener('click',open);trigger.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open(event);}});
 monitor?.addEventListener('click',event=>{event.stopPropagation();choice.hidden=true;actions.hidden=false;});
 back.addEventListener('click',event=>{event.stopPropagation();overlay.hidden=true;});
 actions.addEventListener('click',event=>{event.stopPropagation();const button=event.target.closest('button');if(event.target.classList.contains('scene-device-music-shade')){music.hidden=true;return;}if(!button)return;if(button.dataset.deviceMusic){draftMusic=button.dataset.deviceMusic;draft=['播放安抚音乐'];paint();music.hidden=true;return;}if(button.hasAttribute('data-device-back')){choice.hidden=false;actions.hidden=true;return;}if(button.hasAttribute('data-device-done')){if(!draft.length)return;selectedDeviceMusic=draftMusic;const action={type:'device',label:draft[0]};if(editingActionIndex>=0)draftActions.splice(editingActionIndex,1,action);else draftActions.push(action);selectedDeviceActions=draftActions.filter(item=>item.type==='device').map(item=>item.label);editingActionIndex=-1;paintDeviceActions();overlay.hidden=true;preserveSceneDraft=actionReturn==='scene-detail';location.hash=actionReturn;return;}if(button.dataset.deviceAction!==undefined){const action=monitorActions[Number(button.dataset.deviceAction)];if(action==='播放安抚音乐'&&(draft[0]!==action||event.target.closest('[data-edit-device-music]'))){music.querySelectorAll('[data-device-music]').forEach(option=>{option.querySelector('img').src=option.dataset.deviceMusic===draftMusic?'assets/seat-baby-selected.svg?v=2':'assets/seat-baby-unselected.svg';});music.hidden=false;return;}draft=[action];paint();}});
}
function mountScenePeriod(page,trigger){
 if(!page||!trigger)return;trigger.dataset.hotspot='';trigger.tabIndex=0;trigger.setAttribute('role','button');trigger.setAttribute('aria-label','选择生效时间段');const overlay=document.createElement('div');overlay.className='scene-period-overlay';overlay.hidden=true;overlay.innerHTML=`<div class="scene-period-shade"></div><div class="scene-period-sheet" role="dialog" aria-modal="true" aria-label="生效时间段"><h2>生效时间段</h2><div class="scene-time-card"><button data-period-clock="start">开始时间 <span data-period-start>00:00　›</span></button><button data-period-clock="end">结束时间 <span data-period-end>23:59　›</span></button><button data-period-all>全天 <span class="scene-period-switch"><i></i></span></button></div><button class="scene-family-confirm" data-period-confirm>确认</button></div><div class="scene-period-wheel" hidden><div class="scene-period-wheel-shade"></div><div class="scene-time-sheet"><h2>选择时间</h2><div class="scene-time-wheels"><div data-period-wheel="hour"></div><div data-period-wheel="minute"></div></div><div class="scene-time-actions"><button data-period-wheel-cancel>取消</button><button data-period-wheel-confirm>确认</button></div></div></div>`;page.append(overlay);
 let start='00:00',end='23:59',allDay=true,editing='start';const picker=overlay.querySelector('.scene-period-wheel'),wheels=[...overlay.querySelectorAll('[data-period-wheel]')],toggle=overlay.querySelector('[data-period-all]');wheels.forEach((wheel,index)=>{wheel.innerHTML=Array.from({length:index?60:24},(_,i)=>`<button data-period-value="${i}">${String(i).padStart(2,'0')}${index?'分':'时'}</button>`).join('');wheel.addEventListener('click',event=>{const item=event.target.closest('[data-period-value]');if(item)item.scrollIntoView({block:'center',behavior:'smooth'});});});
 const paint=()=>{overlay.querySelector('[data-period-start]').textContent=`${start}　›`;overlay.querySelector('[data-period-end]').textContent=`${end}　›`;toggle.setAttribute('aria-pressed',String(allDay));};
 const open=event=>{event.stopPropagation();allDay=selectedPeriod==='全天';if(!allDay&&selectedPeriod.includes('-'))[start,end]=selectedPeriod.split('-').map(value=>value.padStart(5,'0'));else{start='00:00';end='23:59';}paint();overlay.hidden=false;};trigger.addEventListener('click',open);trigger.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open(event);}});
 overlay.addEventListener('click',event=>{event.stopPropagation();const button=event.target.closest('button');if(event.target.classList.contains('scene-period-wheel-shade')||button?.hasAttribute('data-period-wheel-cancel')){picker.hidden=true;return;}if(event.target.classList.contains('scene-period-shade')){overlay.hidden=true;return;}if(!button)return;if(button.dataset.periodClock){editing=button.dataset.periodClock;picker.hidden=false;const values=(editing==='start'?start:end).split(':');wheels.forEach((wheel,i)=>{wheel.scrollTop=Number(values[i])*42;});return;}if(button.hasAttribute('data-period-wheel-confirm')){const value=wheels.map(w=>String(Math.max(0,Math.min(w.children.length-1,Math.round(w.scrollTop/42)))).padStart(2,'0')).join(':');if(editing==='start')start=value;else end=value;allDay=false;paint();picker.hidden=true;return;}if(button.hasAttribute('data-period-all')){allDay=!allDay;paint();return;}if(button.hasAttribute('data-period-confirm')){if(!allDay&&start===end)return;selectedPeriod=allDay?'全天':`${start}-${end}`;paintScenePeriod();overlay.hidden=true;}});
}
function mountSceneDelay(page,trigger){
 if(!page||!trigger)return;trigger.dataset.hotspot='';trigger.tabIndex=0;trigger.setAttribute('role','button');trigger.setAttribute('aria-label','延时执行');const overlay=document.createElement('div');overlay.className='scene-delay-overlay';overlay.hidden=true;overlay.innerHTML=`<div class="scene-time-shade"></div><div class="scene-delay-sheet" role="dialog" aria-modal="true" aria-label="延时执行"><h2>延时执行</h2><div class="scene-time-wheels"><div data-delay-wheel="hour"></div><div data-delay-wheel="minute"></div><div data-delay-wheel="second"></div></div><div class="scene-time-actions"><button data-delay-cancel>取消</button><button data-delay-confirm>确认</button></div></div>`;page.append(overlay);const wheels=[...overlay.querySelectorAll('[data-delay-wheel]')];wheels.forEach((wheel,index)=>{wheel.innerHTML=Array.from({length:index?60:24},(_,i)=>`<button data-delay-value="${i}">${String(i).padStart(2,'0')}${['时','分','秒'][index]}</button>`).join('');wheel.addEventListener('click',e=>{const item=e.target.closest('[data-delay-value]');if(item)item.scrollIntoView({block:'center',behavior:'smooth'});});});
 const open=e=>{e.stopPropagation();overlay.hidden=false;const values=['小时','分钟','秒'].map(unit=>Number(selectedDelay.match(new RegExp(`(\\d+)${unit}`))?.[1]||0));wheels.forEach((wheel,index)=>{wheel.scrollTop=values[index]*42;});};trigger.addEventListener('click',open);trigger.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(e);}});
 overlay.addEventListener('click',e=>{e.stopPropagation();const button=e.target.closest('button');if(e.target.classList.contains('scene-time-shade')||button?.hasAttribute('data-delay-cancel')){overlay.hidden=true;return;}if(!button?.hasAttribute('data-delay-confirm'))return;const values=wheels.map(w=>Math.max(0,Math.min(w.children.length-1,Math.round(w.scrollTop/42))));selectedDelay=(values.map((value,i)=>value?`${value}${['小时','分钟','秒'][i]}`:'').join('')||'0秒')+'后';paintSceneDelay();const existing=editingActionIndex>=0?draftActions[editingActionIndex]:draftActions.find(item=>item.type==='delay');if(existing){existing.type='delay';existing.label=selectedDelay;}else draftActions.push({type:'delay',label:selectedDelay});editingActionIndex=-1;paintDeviceActions();overlay.hidden=true;preserveSceneDraft=actionReturn==='scene-detail';location.hash=actionReturn;});
}
function refreshSceneCards(){
 const records=sceneRecords(),source=document.querySelector('#scene-created-home [data-scene-card="created"]');if(!source)return;
 document.querySelectorAll('.channel-home').forEach(page=>{const list=page.querySelector('.my-scenes');if(!list)return;list.querySelectorAll('[data-scene-record]').forEach(card=>card.remove());list.querySelectorAll('[data-scene-card="created"]').forEach(card=>{card.hidden=true;card.style.display='none';});let visible=0;
 for(const record of records){
  const card=source.cloneNode(true);card.hidden=false;card.style.display='';card.dataset.sceneRecord=record.id;card.dataset.sceneCard='record';card.style.top=`${34+visible++*128}px`;
  const name=record.name||'宝宝醒来自动安抚',title=card.querySelector('[data-node-id="94:29136"]');if(title)title.textContent=name;
  wire(card,'scene-detail',`查看${name}`);
  const strip=card.querySelector('[data-node-id="94:29139"] img');
  const originalSwitch=card.querySelector('[data-node-id="94:29153"]');
  if(originalSwitch&&record.mode==='manual'){
   if(strip)strip.src='assets/channel--1425869930.png';
   const start=document.createElement('button');start.type='button';start.className='scene-record-start';start.textContent='启动';start.dataset.sceneManualStart='';wire(start,'scene-run-toast',`启动${name}`);originalSwitch.replaceWith(start);
  }else if(originalSwitch){
   const toggle=document.createElement('button');toggle.type='button';toggle.className='scene-record-switch';toggle.setAttribute('role','switch');toggle.setAttribute('aria-label',`启用${name}`);toggle.setAttribute('aria-checked',String(record.enabled!==false));toggle.innerHTML='<span></span>';originalSwitch.replaceWith(toggle);
   toggle.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const updated=sceneRecords().map(item=>item.id===record.id?{...item,enabled:item.enabled===false}:item);saveSceneData({scenes:updated});const enabled=updated.find(item=>item.id===record.id)?.enabled!==false;document.querySelectorAll('[data-scene-record]').forEach(copy=>{if(copy.dataset.sceneRecord===record.id)copy.querySelector('.scene-record-switch')?.setAttribute('aria-checked',String(enabled));});});
  }
  if(page.classList.contains('channel-toast-page')){unwire(card);card.querySelectorAll('[data-channel-route]').forEach(unwire);}list.append(card);
 }
 for(const card of list.querySelectorAll('[data-scene-card="template"]')){const show=records.length===0;card.hidden=!show;card.style.display=show?'':'none';if(show)card.style.top=`${34+visible++*128}px`;}
 list.style.height=`${34+visible*128}px`;const content=page.querySelector('.scenes-content');if(content)content.style.minHeight=`${Math.max(812,484+34+visible*128+100)}px`;
 });
}
function mountSceneDelete(){const page=document.getElementById('scene-detail');if(!page)return;const button=document.createElement('button');button.className='channel-delete-scene';button.setAttribute('aria-label','删除场景');button.innerHTML='<img src="assets/scene-delete-figma.svg" alt="">';const dialog=document.createElement('div');dialog.className='channel-delete-dialog';dialog.hidden=true;dialog.innerHTML='<div class="channel-delete-shade"></div><div class="channel-delete-panel" role="dialog" aria-modal="true" aria-label="确认删除此场景"><p>确认删除此场景？</p><div><button data-delete-cancel>取消</button><button data-delete-confirm>确认</button></div></div>';page.append(button,dialog);button.addEventListener('click',()=>{dialog.hidden=false;});dialog.addEventListener('click',event=>{if(event.target.matches('[data-delete-cancel],.channel-delete-shade'))dialog.hidden=true;if(event.target.matches('[data-delete-confirm]')){const data=readSceneData(),records=sceneRecords(data).filter(scene=>scene.id!==activeSceneId);saveSceneData({scenes:records,deleted:records.length===0});dialog.hidden=true;refreshSceneCards();location.hash='scene-created-home';}});}
export function mountChannel(){
 const built=new Map();for(const frame of channelFrames.slice(0,16)){const b=installPage(frame);built.set(frame.id,b);}
 setupSceneConditions(built);setupSceneModes(built);
 const named=built.get('94:28670'),nameNode=named?.elements.get('94:28674');
 if(nameNode){const input=document.createElement('input');input.type='text';input.className='channel-scene-name-input';input.setAttribute('aria-label','场景名称');input.placeholder='请输入场景名称';input.maxLength=40;input.autocomplete='off';input.value=draftSceneName;nameNode.replaceWith(input);named.elements.get('94:28675')?.remove();named.elements.get('94:28676')?.remove();const wrap=input.parentElement,error=document.createElement('span'),clear=document.createElement('button');error.className='channel-scene-name-error';error.textContent='名称不能包含特殊字符';error.hidden=true;clear.type='button';clear.className='channel-scene-name-clear';clear.setAttribute('aria-label','清空场景名称');clear.innerHTML='<img src="assets/scene-name-clear.svg" alt="">';clear.hidden=false;wrap.append(error,clear);const paint=()=>{const invalid=/[^\p{L}\p{N}\s]/u.test(input.value);draftSceneName=input.value;error.hidden=!invalid;input.setAttribute('aria-invalid',String(invalid));};input.addEventListener('beforeinput',()=>sceneNameTypeCancel());input.addEventListener('compositionstart',()=>sceneNameTypeCancel());input.addEventListener('keydown',()=>sceneNameTypeCancel());input.addEventListener('pointerdown',()=>sceneNameTypeCancel());input.addEventListener('input',paint);input.addEventListener('focus',paint);input.addEventListener('blur',()=>setTimeout(paint,100));clear.addEventListener('pointerdown',e=>e.preventDefault());clear.addEventListener('click',e=>{e.stopPropagation();sceneNameTypeCancel();input.value='';input.focus();paint();});named.page._sceneNameInput=input;}

 for(const [frame,id] of [['94:28878','94:28915'],['94:28922','94:28959']])wire(built.get(frame)?.elements.get(id),'scene-action-sheet','添加操作');
 for(const [frame,id] of [['94:28878','94:28899'],['94:28922','94:28943']])wire(built.get(frame)?.elements.get(id),'scene-condition-sheet','选择触发条件');
 mountSceneTime();mountTemplatePage(built.get('94:28271').page);wire(built.get('94:28703').elements.get('94:28744'),'scene-time','特定时间');
 mountSceneDelay(built.get('94:28849').page,built.get('94:28849').elements.get('94:28858'));
 mountDeviceActionPicker(built.get('94:28849').page,built.get('94:28849').elements.get('94:28857'));
 for(const [frame,id] of [['94:28749','94:28788'],['94:28878','94:28919'],['94:28922','94:28963']])mountScenePeriod(built.get(frame).page,built.get(frame).elements.get(id));
 const recommendation=built.get('94:28252');
 const title=recommendation.elements.get('94:28258');if(title)title.textContent=sleepTemplateName;
 const useTemplate=recommendation.elements.get('I94:28270;404:9727');if(useTemplate){unwire(useTemplate);useTemplate.dataset.hotspot='';useTemplate.tabIndex=0;useTemplate.setAttribute('role','button');useTemplate.setAttribute('aria-label','使用模板');useTemplate.addEventListener('click',event=>{event.stopPropagation();prepareTemplateDraft();location.hash='scene-template';});useTemplate.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();useTemplate.click();}});}
 // Back controls with no prototype link still return to the preceding native view.
 const back={'94:28791':'scene-condition-sheet','94:28826':'scene-devices','94:28803':'scene-devices','94:28864':'scene-condition','94:28871':'scene-condition'};
 for(const [id,target] of Object.entries(back)){const page=built.get(id).page,header=page.querySelector('.channel-header');if(header){const hit=document.createElement('button');hit.className='channel-back';hit.setAttribute('aria-label','返回');wire(hit,target,'返回');header.append(hit);}}
 const editor=built.get('94:28966');const deleteActions=editor.elements.get('94:29008');if(deleteActions){deleteActions.dataset.hotspot='';deleteActions.tabIndex=0;deleteActions.setAttribute('role','button');deleteActions.setAttribute('aria-label','删除选中操作');deleteActions.addEventListener('click',event=>{event.stopPropagation();draftActions=draftActions.filter((_,index)=>!selectedActionIndexes.has(index));selectedDeviceActions=draftActions.filter(item=>item.type==='device').map(item=>item.label);selectedActionIndexes.clear();paintDeviceActions();});}
 const confirmPage=built.get('94:28878').page,confirmBack=document.createElement('button');
 confirmBack.type='button';confirmBack.className='channel-back scene-confirm-back';confirmBack.setAttribute('aria-label','返回上一页');confirmBack.dataset.hotspot='';
 confirmBack.addEventListener('click',event=>{event.stopPropagation();preserveSceneDraft=true;location.hash=confirmBackRoute;});confirmPage.append(confirmBack);
 const detail=built.get('94:28922'),detailFooter=detail.elements.get('94:28965'),detailFooterText=detail.page.querySelector('[data-node-id="I94:28965;404:9727;404:9683"]');
 if(detailFooterText)detailFooterText.textContent='保存';wire(detailFooter,'scene-save-toast','保存场景');
 editor.page.querySelectorAll('[data-channel-route="scene-save-toast"]').forEach(unwire);
 reorder(editor.page);
 const editDone=document.createElement('button');editDone.className='channel-done';wire(editDone,'scene-save-toast','完成并保存排序');editor.page.append(editDone);
 const ref=built.get('94:29012');ref.page.querySelectorAll('[data-channel-route="scene-save-toast"]').forEach(unwire);
 // Keep the source checkmark, with a dedicated topmost touch target on the completed state only.
 const done=document.createElement('button');done.className='channel-done';wire(done,'scene-save-toast','完成并保存排序');ref.page.append(done);
 homePage('scene-template-home','template');homePage('scene-created-home','created');homePage('scene-saved-home','saved');homePage('scene-experienced','experienced');
 toastPage('scene-template-toast','template','创建成功，可在“我的场景”查看');toastPage('scene-create-toast','created','创建成功');toastPage('scene-save-toast','saved','保存成功');toastPage('scene-run-toast','saved','场景已成功执行',true);
 mountSceneDelete();refreshSceneCards();syncSavedOrder();paintSceneCondition();paintSceneMode();paintSceneDelay();paintScenePeriod();paintDeviceActions();
 const menu=homePage('scene-add-menu','template'),dim=document.createElement('div');dim.className='channel-menu-dismiss';wire(dim,'scene-template-home','关闭添加场景菜单');menu.append(dim);const panel=build(getFrame('94:28631')).root;panel.classList.add('channel-add-panel');Object.assign(panel.style,{left:'215px',top:'125px',width:'144px',height:'124px'});menu.append(panel);refreshSceneCards();
 document.querySelectorAll('#scenes,#scenes-empty').forEach(bindBanner);
 wire(document.querySelector('#scenes .scene-plus'),'scene-add-menu','添加场景');
 const phone=document.querySelector('#phone');phone.addEventListener('click',e=>{const el=e.target.closest('[data-channel-route]');if(!el||el.closest('[inert], [data-typing]')||e.defaultPrevented)return;e.stopPropagation();let target=el.dataset.channelRoute;if(['scene-template-toast','scene-create-toast'].includes(target)&&el.closest('.screen')?.id!==location.hash.slice(1))return;if(target==='scene-add-menu'&&el.closest('.channel-home,#scenes')){openSceneMenu(el.closest('.channel-home,#scenes'));return;}el.closest('.scene-inline-menu')?.remove();if(target==='scene-condition-sheet')conditionReturn=el.closest('#scene-detail')?'scene-detail':el.closest('#scene-confirm')||draftActions.length?'scene-confirm':'scene-condition';if(target==='scene-condition'&&selectedCondition&&conditionReturn!=='scene-condition'){target=conditionReturn;preserveSceneDraft=target==='scene-detail';}if(target==='scene-create'){templateDraftReady=false;draftSceneName='';draftActions=[];selectedDeviceActions=[];selectedCondition='';selectedMode='auto';selectedPeriod='全天';paintSceneCondition();paintSceneMode();paintScenePeriod();paintDeviceActions();}if(target==='scene-detail'){const record=el.closest('[data-scene-record]');if(record){activeSceneId=record.dataset.sceneRecord;sessionStorage.setItem('babycare-test:active-scene',activeSceneId);}}if(target==='scene-edit'){selectedActionIndexes.clear();preserveSceneDraft=true;paintDeviceActions();}if(target==='scene-confirm'&&el.closest('#scene-notification-filled')){if(!draftActions.some(item=>item.type==='notice'))draftActions.push({type:'notice',label:'通知“兜兜宝宝醒啦”'});paintDeviceActions();if(actionReturn!=='scene-confirm'){preserveSceneDraft=actionReturn==='scene-detail';target=actionReturn;}}if(target==='scene-action-sheet'){editingActionIndex=-1;actionReturn=el.closest('#scene-detail')?'scene-detail':'scene-confirm';}if(target==='scene-save-toast'){writeSceneRecord({name:draftSceneName,order,condition:selectedCondition,mode:selectedMode,delay:selectedDelay,period:selectedPeriod,deviceActions:selectedDeviceActions,deviceMusic:selectedDeviceMusic,actions:draftActions});syncSavedOrder();refreshSceneCards();if(el.closest('#scene-edit,#scene-reordered')){preserveSceneDraft=true;location.hash='scene-detail';return;}}if(target==='scene-create-toast'&&(!draftSceneName.trim()||/[^\p{L}\p{N}\s]/u.test(draftSceneName))){location.hash='scene-named';return;}if(target==='scene-create-toast'&&selectedMode==='auto'&&!selectedCondition){conditionReturn='scene-confirm';location.hash='scene-condition-sheet';return;}if(target==='scene-create-toast'&&!draftActions.length){location.hash='scene-action-sheet';return;}if(target==='scene-create-toast'){writeSceneRecord({deleted:false,name:draftSceneName,order,condition:selectedCondition,mode:selectedMode,delay:selectedDelay,period:selectedPeriod,deviceActions:selectedDeviceActions,deviceMusic:selectedDeviceMusic,actions:draftActions},true);markSceneCustomCreated();refreshSceneCards();}if(target==='scene-template-toast'&&(!draftSceneName.trim()||/[^\p{L}\p{N}\s]/u.test(draftSceneName))){const name=document.querySelector('#scene-template [data-template-name]');name?.focus();return;}if(target==='scene-template-toast'){draftSceneName=draftSceneName.trim();writeSceneRecord({deleted:false,name:draftSceneName,family:selectedFamily,condition:selectedCondition,additionalConditions:templateAdditionalConditions,mode:selectedMode,period:selectedPeriod,deviceActions:selectedDeviceActions,deviceMusic:selectedDeviceMusic,actions:draftActions},true);markSceneTemplateCreated();paintSceneName();paintSceneMode();paintDeviceActions();refreshSceneCards();}if(target==='scene-run-toast'){sessionStorage.setItem('babycare-test:scene-started','1');showRunToast(el.closest('.screen'));return;}location.hash=target;});phone.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-channel-route]')){e.preventDefault();e.target.click();}});
}
export function resolveChannelRoute(route){return complete&&['scenes','scenes-empty'].includes(route)?'scene-created-home':route;}
export function preserveSceneBackDraft(from,to){
 if(from.startsWith('scene-')&&['scene-detail','scene-edit','scene-reordered'].includes(to))preserveSceneDraft=true;
}
export function enterChannelScreen(route,resumingOverlay=false){
 const previousChannelRoute=lastChannelRoute;sceneNameTypeCancel();
 if(!resumingOverlay&&route==='scene-confirm'&&lastChannelRoute&&lastChannelRoute!==route&&!lastChannelRoute.includes('toast'))confirmBackRoute=lastChannelRoute;
 if(route!==lastChannelRoute)lastChannelRoute=route;
 clearTimeout(timer);typeCancel();document.querySelectorAll('.channel-page[data-typing]').forEach(page=>delete page.dataset.typing);
 if((route==='scene-detail'||route==='scene-edit')&&!preserveSceneDraft){const saved=activeSceneData();draftSceneName=saved.name||'宝宝醒来自动安抚';paintSceneName();order=[...(saved.order||['music','delay','notice'])];selectedCondition=saved.condition||sceneConditions[0];selectedMode=saved.mode||'auto';selectedDelay=saved.delay||'10分钟后';selectedPeriod=saved.period||'7:00-22:00';selectedDeviceActions=Array.isArray(saved.deviceActions)?[...saved.deviceActions]:[];selectedDeviceMusic=saved.deviceMusic||'舒缓摇篮曲';draftActions=restoredActions(saved);paintSceneCondition();paintSceneMode();paintSavedConditionExtras();paintSceneDelay();paintScenePeriod();paintDeviceActions();syncSavedOrder();document.getElementById('scene-edit')?._paintSceneOrder?.();}
 preserveSceneDraft=false;
 if(route==='scene-action-sheet'){
  const sheet=document.querySelector('#scene-action-sheet .channel-canvas'), original=sheet?.querySelector(':scope > .channel-underlay'), source=document.getElementById(actionReturn);
  if(original&&source&&source!==sheet.closest('.screen')){const copy=source.cloneNode(true);copy.removeAttribute('id');copy.hidden=false;copy.inert=true;copy.setAttribute('aria-hidden','true');copy.classList.add('channel-underlay');copy.style.pointerEvents='none';const before=source.querySelector('.channel-scroll'),after=copy.querySelector('.channel-scroll');if(before&&after)after.scrollTop=before.scrollTop;original.replaceWith(copy);}
 }
 if(route==='scene-template'){if(templateAddingCondition){if(!resumingOverlay&&selectedCondition&&selectedCondition!==templatePrimaryCondition&&!templateAdditionalConditions.includes(selectedCondition))templateAdditionalConditions.push(selectedCondition);selectedCondition=templatePrimaryCondition;templateAddingCondition=false;}paintTemplatePage();const scroll=document.querySelector('#scene-template .channel-scroll');if(scroll)scroll.scrollTop=0;}if(route==='scene-time')document.getElementById('scene-time')?._syncTime?.();
 if(route==='scene-named'){const input=document.getElementById(route)?._sceneNameInput;if(input){input.value=draftSceneName;input.setAttribute('aria-invalid','false');if(!resumingOverlay)requestAnimationFrame(()=>{if(location.hash!=='#scene-named')return;input.focus({preventScroll:true});if(previousChannelRoute==='scene-create'&&!draftSceneName){const write=text=>{input.value=text;draftSceneName=text;input.setSelectionRange(text.length,text.length);};if(matchMedia('(prefers-reduced-motion: reduce)').matches)write('宝宝醒来自动安抚');else sceneNameTypeCancel=typePreset({text:'宝宝醒来自动安抚',write});}});}}
 const presets={'scene-notification-filled':['I94:28872;3577:48269','兜兜宝宝醒啦']};
 if(presets[route]){const page=document.getElementById(route),[id,value]=presets[route],node=page?.querySelector(`[data-node-id="${id}"]`);const counter=page?.querySelector('[data-node-id="I94:28872;3577:48273"]');if(node){page.dataset.typing='true';typeCancel=typePreset({text:value,write:text=>{node.textContent=text;if(counter)counter.textContent=`${[...text].length}/200字`;},done:()=>{delete page.dataset.typing;}});}}
const timed={'scene-template-toast':[1000,'scene-template-home'],'scene-create-toast':[1000,'scene-created-home'],'scene-save-toast':[1000,'scene-saved-home'],'scene-run-toast':[1000,runReturn]};if(sceneGuideStage()===2)complete=true;if(timed[route]){const [delay,next]=timed[route];document.querySelector(`#${route} .channel-toast`).animate([{opacity:1,offset:0},{opacity:1,offset:.75},{opacity:0,offset:1}],{duration:delay,fill:'both'});timer=setTimeout(()=>location.hash=next,delay);}if(route==='scene-reordered'){order=['delay','music','notice'];syncSavedOrder();if(!dragReordered&&!matchMedia('(prefers-reduced-motion: reduce)').matches){for(const [id,offset] of [['94:29035',84],['94:29041',-84]])document.querySelector(`#scene-reordered [data-node-id="${id}"]`)?.animate([{transform:`translateY(${offset}px)`},{transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.2,.65,.3,1)'});}dragReordered=false;}}
