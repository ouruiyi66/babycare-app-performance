import {artwork,withIcons} from './embedded-art.js';
import {typePreset} from './typing-effect.js';
import {createAssistantConversation} from './assistant-conversation.js';
import templates from './assistant-templates.js?v=mobile-opt-1';
import {specs} from './assistant-map.js?v=review-1203-r3';
const screens=specs.filter(spec=>!['09','10','10-1'].includes(spec.name));
const byRoute=new Map(screens.map(s=>[`assistant-${s.name}`,s])),routes=Object.fromEntries(screens.map(s=>[s.id,`assistant-${s.name}`]));
const node=(root,id)=>root.querySelector(`[data-node-id="${id}"]`);
let timer=null,playerData=null,players=new Map(),voiceReady=null,voiceAnimations=[],transitionToken=0,typingTimer=null,photoTypeCancel=()=>{};
const voiceDuration=2000;
let conversation,voiceOrigin='assistant-03',voiceRecording;
const assistantScroll=page=>page.querySelector('.assistant-thread')||page.querySelector('.assistant-scroll');
let sidebarOrigin='assistant-07',sidebarSnapshot=null,sidebarScroll=0;
export function getAssistantSidebarOrigin(){return sidebarOrigin;}
export function syncAssistantSidebar(from,to){
 const sidebarRoutes=['assistant-19','assistant-20','assistant-21','assistant-22'];
 if(to==='assistant-19'&&!sidebarRoutes.includes(from)){
  const origin=document.getElementById(from);if(origin){sidebarOrigin=from;sidebarScroll=assistantScroll(origin)?.scrollTop||0;sidebarSnapshot=origin.cloneNode(true);sidebarSnapshot.hidden=false;sidebarSnapshot.inert=true;sidebarSnapshot.setAttribute('aria-hidden','true');const src=origin.querySelectorAll('*'),dst=sidebarSnapshot.querySelectorAll('*');src.forEach((el,i)=>{if(el.scrollTop&&dst[i])dst[i].scrollTop=el.scrollTop;});}
 }
 if(['assistant-19','assistant-20','assistant-22'].includes(to)&&sidebarSnapshot){const page=document.getElementById(to),base=page?.querySelector('.assistant-sidebar-base');if(base){const copy=sidebarSnapshot.cloneNode(true);copy.classList.add('assistant-sidebar-snapshot');copy.style.translate='-85px 0';base.replaceChildren(copy);const scroll=assistantScroll(copy);if(scroll)scroll.scrollTop=sidebarScroll;}}
 if(to==='assistant-21'&&from==='assistant-20'){const underlay=node(document.getElementById(to),'131:41889'),source=document.getElementById(from)?.firstElementChild;if(underlay&&source){const copy=source.cloneNode(true);copy.inert=true;copy.setAttribute('aria-hidden','true');underlay.replaceChildren(copy);const scroll=assistantScroll(copy);if(scroll)scroll.scrollTop=sidebarScroll;}}
 if(sidebarRoutes.includes(from)&&to===sidebarOrigin){const page=document.getElementById(to);if(page)page.dataset.sidebarRestoreScroll=String(sidebarScroll);}
}
const labelMap={'03':'点击说话','06':'新建对话','07':'选择输入','11':'发送问题','12':'添加照片','13':'选择照片','14':'选择宝宝照片','15':'使用所选照片','16':'输入照片问题','17':'发送照片问题','18':'查看对话记录','20':'删除对话','21':'确认删除'};
function action(el,target,label){el.dataset.assistantRoute=target;el.dataset.hotspot='';el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',label);el.classList.add('assistant-action');}
function setupVoiceComposer(page){
 const panel=node(page,'131:41417');
 panel.style.zIndex='4';
 panel.classList.add('assistant-voice-hold');
 let startY,pointerId;
 panel.addEventListener('pointerdown',event=>{
  if(!event.isPrimary)return;
  pointerId=event.pointerId;
  startY=event.clientY;
  panel.setPointerCapture(pointerId);
 });
 panel.addEventListener('pointermove',event=>{
  if(event.pointerId!==pointerId||!voiceRecording)return;
  const scale=panel.getBoundingClientRect().width/panel.offsetWidth||1;
  if(startY-event.clientY<44*scale)return;
  pointerId=undefined;
  stopVoiceInput();
  location.replace('#'+voiceOrigin);
 });
 const release=()=>{pointerId=undefined;};
 panel.addEventListener('lostpointercapture',release);
 voiceReady=setupVoiceWave(page).catch(()=>null);
}
const toolbarButtons=[
 {iconId:'node-1_215',asset:'assistant-toolbar-history-figma.png',route:'assistant-19',label:'历史对话'},
 {iconId:'node-1_220',asset:'assistant-toolbar-new-chat-figma.png',route:'assistant-07',label:'新建对话'},
];
function mountAssistantToolbar(page,interactive=true){
 const entryButtons=page.id==='ai'?page.querySelectorAll('.ai-top .pill'):null;
 toolbarButtons.forEach(({iconId,asset,route,label},index)=>{
  const button=entryButtons?.[index]??page.querySelector(`[id="${iconId}"]`)?.parentElement;
  if(!button)return;
  const image=document.createElement('img');
  image.src=`assets/${asset}`;
  image.alt='';
  image.draggable=false;
  image.className='assistant-toolbar-art';
  button.classList.add('assistant-toolbar-button');
  button.replaceChildren(image);
  if(interactive)action(button,route,label);
 });
}
function hit(page,b,spec,target,label,sourceId){const existing=sourceId?node(page,sourceId):null;if(existing&&!['描边','底色'].includes(existing.dataset.name)){action(existing,target,label);existing.dataset.sourceNodeId=sourceId;return existing;}const el=document.createElement('div');el.className='assistant-hit';Object.assign(el.style,{left:`${b.x-spec.b.x}px`,top:`${b.y-spec.b.y}px`,width:`${b.width}px`,height:`${b.height}px`});el.dataset.sourceNodeId=sourceId||'';if(existing&&['描边','底色'].includes(existing.dataset.name))el.style.borderRadius='32px';action(el,target,label);const origin=page.querySelector('.assistant-origin');if(origin&&b.y-spec.b.y>=119&&b.y-spec.b.y+b.height<=684)origin.append(el);else page.append(el);return el;}
function normalize(root){
 root.querySelectorAll('p,h1,h2,h3').forEach(p=>p.style.margin='0');
 root.querySelectorAll('[data-name]').forEach(el=>{const name=el.dataset.name||'';if(/Status Bar|Home Indicator|顶部导航/.test(name))el.style.visibility='hidden';});
 root.querySelectorAll('img').forEach(img=>img.draggable=false);
 root.querySelectorAll('[class~="bg-[red]"]').forEach(el=>el.remove());
}
const scrollPages=new Set(['02','03','04','05','06','12','18']);
function makeScroll(page,root,spec){
 if(!scrollPages.has(spec.name))return;
 const rows=spec.children.filter(c=>c.visible&&!/AI背景|AI频道顶部|ai-语音|输入中/.test(c.name)&&(!/^Rectangle/.test(c.name)||(spec.name==='18'&&c.id==='131:40635')));
 const content=rows.map(r=>node(root,r.id)).filter(Boolean);if(!content.length)return;
 const base=Math.min(119,...rows.map(r=>r.b.y-spec.b.y)),bottom=Math.max(684,...rows.map(r=>r.b.y-spec.b.y+r.b.height));
 const scroll=document.createElement('div'),plane=document.createElement('div'),origin=document.createElement('div');scroll.className='assistant-scroll';scroll.setAttribute('aria-label','对话内容，可上下滚动');scroll.tabIndex=0;
 scroll.style.bottom='128px';plane.className='assistant-plane';plane.style.height=`${bottom-base+16}px`;origin.className='assistant-origin';origin.style.top=`${-base}px`;content.forEach(el=>origin.append(el));plane.append(origin);scroll.append(plane);root.append(scroll);page.dataset.initialScroll=String(119-base);
}
function longPress(page,spec,link){
 hit(page,link.b,spec,'assistant-20','点击管理AI玩具猫对话',link.id);
}
function swipeBack(page,spec,link){
 const el=hit(page,link.b,spec,'','遮罩区域向右滑动返回',link.id);delete el.dataset.assistantRoute;el.removeAttribute('role');el.removeAttribute('tabindex');el.classList.add('assistant-swipe');let start=null;
 el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);start={x:e.clientX,y:e.clientY};});el.addEventListener('pointermove',e=>{if(!start)return;const scale=document.querySelector('#phone').getBoundingClientRect().width/375,dx=(e.clientX-start.x)/scale,dy=(e.clientY-start.y)/scale;if(dx>45&&dx>Math.abs(dy)*1.3){start=null;e.preventDefault();location.hash=sidebarOrigin;}});el.addEventListener('pointerup',()=>start=null);el.addEventListener('pointercancel',()=>start=null);
}
const sidebarParts={
 '19':{base:'131:41629',dim:'131:41673',content:'131:41675'},
 '20':{base:'131:41842',dim:'131:41886',content:'131:41761'},
 '22':{base:'169:62861',dim:'169:62905',content:'169:62907'}
};
function setupSidebar(page,spec){
 const parts=sidebarParts[spec.name];if(!parts)return;
 const root=page.firstElementChild,base=node(page,parts.base),dim=node(page,parts.dim),panel=document.createElement('div');
 base.classList.add('assistant-sidebar-base');dim.classList.add('assistant-sidebar-dim');
 root.append(dim);
 if(spec.name==='22'){let start=null;dim.style.touchAction='pan-y';dim.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};});dim.addEventListener('pointermove',e=>{if(!start)return;const scale=document.querySelector('#phone').getBoundingClientRect().width/375,dx=(e.clientX-start.x)/scale,dy=(e.clientY-start.y)/scale;if(dx>45&&dx>Math.abs(dy)*1.3){start=null;e.preventDefault();location.hash=sidebarOrigin;}});dim.addEventListener('pointerup',()=>{start=null;});dim.addEventListener('pointercancel',()=>{start=null;});}
 panel.className='assistant-sidebar-panel';panel.setAttribute('aria-label',spec.name==='22'?'对话记录面板，向右滑动返回首页':'对话记录面板');
 const ids=new Set(spec.children.filter(c=>c.id!==parts.base&&!/顶部导航|Home Indicator/.test(c.name)).map(c=>c.id));
 [...root.children].filter(c=>ids.has(c.dataset.nodeId)).forEach(c=>{const row=spec.children.find(r=>r.id===c.dataset.nodeId);c.style.left=`${row.b.x-spec.b.x-85}px`;c.style.right='auto';panel.append(c);});root.append(panel);
 const content=node(page,parts.content);if(content){content.style.maxHeight='550px';content.style.overflowY='auto';content.style.scrollbarWidth='none';}
}
function setupLoading(page,name){const slot=node(page,name==='02'?'131:40483':'131:41420');if(!slot)return;slot.replaceChildren();slot.classList.add('assistant-lottie');slot.setAttribute('aria-label','加载中');slot.setAttribute('role','status');slot.dataset.animation='assistant-loading';}
function setupTextInput(page){
 const slot=node(page,'152:61046'),text=document.createElement('span');text.className='assistant-typed-question';text.textContent='睡觉出汗多是缺钙吗？';slot.replaceChildren(text);node(page,'152:61047')?.remove();
}
function typeQuestion(page){
 const text=page.querySelector('.assistant-typed-question'),send=page.querySelector('[data-assistant-route="send-text"]'),chars=[...'睡觉出汗多是缺钙吗？'];let i=0;text.textContent='';page.dataset.typing='true';page.setAttribute('aria-busy','true');send.setAttribute('aria-disabled','true');
 function tick(){if(page.hidden)return;text.textContent=chars.slice(0,++i).join('');if(i<chars.length)typingTimer=setTimeout(tick,85);else{page.inert=false;delete page.dataset.typing;page.removeAttribute('aria-busy');send.removeAttribute('aria-disabled');}}
 typingTimer=setTimeout(tick,140);
}
function anchorAiBackgrounds(page){
 const root=page.firstElementChild;for(const bg of root.querySelectorAll('[data-name="AI背景"]')){if(bg.closest('.assistant-scroll'))root.prepend(bg);if(bg.parentElement===root)bg.classList.add('assistant-anchored-background');}
}
const composerIds={
 '03':'I131:40522;6247:39755',
 '06':'1:3171',
 '07':'I131:40438;6247:38006',
 '12':'I131:40600;6247:38006',
 '18':'1:3195'
};
const replyBabyRows={
 '06':'131:41364','12':'131:40577','13':'131:40652',
 '14':'131:40866','15':'131:41085','18':'131:40614'
};
function wireComposer(page,name){
 const input=node(page,composerIds[name]);
 if(!input)return;
 const voiceMode=Boolean(node(input,'1:3127'));
 const plus=input.querySelector('[data-name="icon_36px添加"]');
 action(plus,'assistant-13','添加照片');
 if(voiceMode)input.querySelector('p').textContent='点击说话';

 // The left field follows its label. The right switch follows the icon drawn in this variant.
 for(const [position,target,label] of [
  ['field',voiceMode?'assistant-04':'assistant-08',voiceMode?'点击说话':'文字输入'],
  ['switch',voiceMode?'assistant-08':'assistant-04',voiceMode?'切换文字输入':'语音输入']
 ]){
  const button=document.createElement('button');
  button.type='button';
  button.className='assistant-composer-'+position;
  action(button,target,label);
  input.append(button);
 }
}
async function setupVoiceWave(page){
 const slot=node(page,'131:41420'),text=await fetch('assets/b2939.svg').then(r=>r.text()),svg=new DOMParser().parseFromString(text,'image/svg+xml').documentElement,ns='http://www.w3.org/2000/svg';
 const create=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
 const bars=svg.querySelector('g'),defs=svg.querySelector('defs'),mask=create('mask',{id:'assistant-voice-mask',maskUnits:'userSpaceOnUse',x:0,y:-18,width:266,height:50,style:'mask-type:alpha'});mask.append(bars);defs.append(mask);
 const gradient=create('linearGradient',{id:'assistant-voice-gradient',x1:'0%',y1:'0%',x2:'100%',y2:'0%'});for(const [offset,color]of [['0%','#fcb585'],['50%','#cb8de5'],['100%','#358af8']])gradient.append(create('stop',{offset,'stop-color':color}));defs.append(gradient);
 svg.append(create('rect',{x:0,y:-18,width:266,height:50,fill:'url(#assistant-voice-gradient)',mask:'url(#assistant-voice-mask)'}));svg.classList.add('assistant-wave-svg');slot.replaceChildren(svg);slot.setAttribute('aria-label','正在录音，声波动效');slot.setAttribute('role','status');slot.dataset.animation='figma-voice-wave';return slot;
}
function stopVoiceInput(){
 clearTimeout(voiceRecording?.timer);
 voiceRecording=undefined;
 voiceAnimations.forEach(animation=>animation.cancel());
 voiceAnimations=[];
}
function startVoiceInput(page){
 const deadline=performance.now()+voiceDuration;
 const recording={timer:setTimeout(()=>{
  if(page.hidden||location.hash!=='#assistant-04'||page.hasAttribute('data-overlay-closing'))return;
  conversation.send('voice');
  location.replace('#assistant-06');
 },voiceDuration)};
 voiceRecording=recording;
 voiceReady.then(slot=>{
  if(!slot||voiceRecording!==recording||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const duration=deadline-performance.now();
  if(duration<=0)return;
  slot.querySelectorAll('mask rect').forEach((bar,i)=>{
   bar.style.transformBox='fill-box';
   bar.style.transformOrigin='center';
   const frames=Array.from({length:9},(_,k)=>{
    const scale=k===0?1:k===8?.12:.55+.9*(.5+.5*Math.sin(k*1.8+i*.67));
    return {transform:`scaleY(${scale})`};
   });
   voiceAnimations.push(bar.animate(frames,{duration,easing:'ease-in-out',fill:'forwards'}));
  });
 });
}
function styleTextComposer(composer, background){
 composer.classList.add('assistant-text-composer');
 const [backdrop,glow]=composer.querySelectorAll('img');
 backdrop.src=artwork(background);
 glow.src=artwork('assets/assistant-text-input-glow.svg');
}
function setupPhotoComposers(){
 const empty=document.getElementById('assistant-16'),filled=document.getElementById('assistant-17');
 const filledInput=node(filled,'131:40843');
 const emptyInput=filledInput.cloneNode(true);
 emptyInput.querySelector('p').textContent='';
 node(empty,'I131:40778;6247:37744').replaceWith(emptyInput);
 action(emptyInput,'assistant-17','输入照片问题');
 action(node(empty,'131:40779'),'assistant-17','键盘输入照片问题');

 const sendIcon=node(filledInput,'1:3148');
 const send=document.createElement('button');
 send.type='button';
 send.className='assistant-photo-send';
 sendIcon.replaceWith(send);
 send.append(sendIcon);
 action(send,'send-photo','发送照片问题');

 const textPage=document.getElementById('assistant-08');
 for(const [page,composer,attachment,oldContext] of [
  [empty,'131:40778','131:40772','131:40741'],
  [filled,'131:40823','131:40817','131:40786']
 ]){
  styleTextComposer(node(page,composer),'assets/assistant-photo-input-background.svg');
  node(page,attachment).classList.add('assistant-photo-attachment');
  node(page,oldContext).remove();
  const suggestions=document.createElement('div');
  suggestions.className='assistant-photo-suggestions';
  for(const id of ['131:41508','131:41498','131:41501']){
   suggestions.append(node(textPage,id).cloneNode(true));
  }
  suggestions.firstElementChild.setAttribute('aria-hidden','true');
  page.firstElementChild.append(suggestions);
 }
}
export function mountAssistant(onClose){
 // These Figma frames contain the consultation switch above the text or photo composer.
 const consultationSwitch={'08':'131:41483','11':'152:61034','13':'131:40727','16':'I131:40778;4641:70904','17':'131:40835'};
 for(const spec of screens){
  const page=document.createElement('section');page.className='screen assistant-page';page.id=`assistant-${spec.name}`;page.hidden=true;page.dataset.nodeId=spec.id;page.setAttribute('aria-label',`AI助手频道 · ${spec.name}`);page.innerHTML=withIcons(templates[spec.name]).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');const root=page.firstElementChild;root.classList.add('assistant-root');normalize(root);for(const child of root.children){if(child.className.includes('h-[119px]'))child.classList.add('assistant-fixed-header');if(child.className.includes('bottom-0')&&child.className.includes('h-[128px]'))child.classList.add('assistant-fixed-footer');}makeScroll(page,root,spec);
  if(consultationSwitch[spec.name])node(page,consultationSwitch[spec.name])?.remove();
  if(replyBabyRows[spec.name])node(page,replyBabyRows[spec.name])?.remove();
  const textComposer={'08':'131:41472','11':'152:61023'}[spec.name];
  if(textComposer)styleTextComposer(node(page,textComposer),'assets/assistant-text-input-background.svg');
  if(spec.name==='08'){
   action(node(page,'131:41491'),'assistant-11','输入问题');
   action(node(page,'131:41471'),'assistant-11','键盘输入问题');
  }
  for(const link of spec.links){for(const reaction of link.reactions){if(reaction.trigger?.type!=='ON_CLICK'||['03','07','12','16','17'].includes(spec.name))continue;const to=(reaction.actions||[reaction.action]).find(a=>a?.destinationId);if(!routes[to?.destinationId])continue;if(spec.name==='22')continue;if(spec.name==='19'){if(link.id==='131:41673')swipeBack(page,spec,link);else if(link.id==='131:41695')longPress(page,spec,link);continue;}hit(page,link.b,spec,routes[to.destinationId],labelMap[spec.name]||'继续',link.id);}}
  const galleryId={'13':'131:40710','14':'131:40953','15':'131:41167'}[spec.name];if(galleryId){const gallery=node(page,galleryId);gallery.style.width='335px';gallery.style.maxHeight=spec.name==='13'?'217px':'676px';gallery.style.overflowY='auto';gallery.style.scrollbarWidth='none';gallery.style.overscrollBehavior='contain';}
  if(spec.name==='11'){
   setupTextInput(page);
   page.querySelector('[data-assistant-route="assistant-12"]').dataset.assistantRoute='send-text';
  }
  if(spec.name==='02')setupLoading(page,spec.name);
  if(spec.name==='04')setupVoiceComposer(page);
  if(['14','15'].includes(spec.name)){node(page,spec.name==='14'?'131:40945':'131:41164').style.zIndex='10';node(page,spec.name==='14'?'131:40946':'131:41165').style.zIndex='20';}
  if(spec.name==='14'){
   page.querySelectorAll('[data-assistant-route]').forEach(el=>{delete el.dataset.assistantRoute;delete el.dataset.hotspot;el.removeAttribute('role');el.removeAttribute('tabindex');el.removeAttribute('aria-label');});
   const gallery=node(page,'131:40953');gallery?.querySelectorAll(':scope > div > div').forEach((photo,index)=>action(photo,'assistant-15',`选择第${index+1}张照片`));
   let down=null,moved=false;
   page.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};moved=false;},true);
   page.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>8)moved=true;},true);
   page.addEventListener('pointercancel',()=>{moved=true;down=null;},true);
   page.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();}down=null;},true);
  }
  if(spec.name==='15'){page.querySelectorAll('[data-assistant-route="assistant-16"]').forEach(el=>{delete el.dataset.assistantRoute;delete el.dataset.hotspot;el.removeAttribute('role');el.removeAttribute('tabindex');el.removeAttribute('aria-label');});const done=document.createElement('button');done.className='assistant-photo-confirm';action(done,'assistant-16','使用所选照片');page.append(done);}
  const sidebar=['19','20','21','22'].includes(spec.name);
  mountAssistantToolbar(page,!sidebar);
  if(!sidebar){
   const photoPanel=spec.name==='14'?node(page,'131:40946'):spec.name==='15'?node(page,'131:41165'):null;
   for(const icon of page.querySelectorAll('[id="node-1_212"]')){
    const closesPhoto=photoPanel?.contains(icon);
    if(photoPanel&&!closesPhoto)continue;
    const close=icon;
    close.dataset.assistantExit=closesPhoto?'assistant-13':'';
    close.dataset.hotspot='';
    close.setAttribute('role','button');
    close.setAttribute('aria-label',closesPhoto?'关闭照片选择':'关闭 AI 频道');
    close.tabIndex=0;
   }
  }
  wireComposer(page,spec.name);
  if(spec.name==='07')action(node(page,'131:40434'),'assistant-02','看看能帮助做什么');
  if(spec.name==='13')action(node(page,'1:3118'),'assistant-04','语音输入');
  anchorAiBackgrounds(page);
  setupSidebar(page,spec);
  if(spec.name==='21')node(page,'131:41889').style.isolation='isolate';
  document.querySelector('.status-bar').before(page);
 }
 setupPhotoComposers();
 const entry=[...document.querySelectorAll('#ai .suggestions>div')].find(el=>el.textContent.includes('看看能帮助做什么'));action(entry,'assistant-02','看看能帮助做什么');
 const ai=document.querySelector('#ai');
 mountAssistantToolbar(ai);
 action(ai.querySelector('.chat-input'),'assistant-08','文字输入');
 action(ai.querySelector('.input-plus'),'assistant-13','添加照片');
 action(ai.querySelector('.mic'),'assistant-04','语音输入');
 const baby=[...ai.querySelectorAll('.suggestions section > div')].find(el=>el.textContent.includes('创建宝宝档案'));
 if(baby)action(baby,'profile-63249','创建宝宝档案');
 conversation=createAssistantConversation();
 const phone=document.querySelector('#phone');
 phone.addEventListener('click',e=>{
  if(e.target.closest('[data-assistant-exit]'))return;
  const el=e.target.closest('[data-assistant-route]');
  if(!el||el.closest('[inert], [hidden]')||(el.closest('[data-typing]')&&!el.closest('.assistant-fixed-header'))||el.getAttribute('aria-disabled')==='true'||e.defaultPrevented)return;
  const target=el.dataset.assistantRoute;
  if(target==='send-text'||target==='send-photo'){
   conversation.send(target.slice(5));
   location.hash=target==='send-text'?'assistant-12':'assistant-18';
   return;
  }
  if(target==='assistant-04')voiceOrigin=el.closest('.screen').id;
  if(target==='assistant-07'&&el.classList.contains('assistant-toolbar-button'))conversation.reset();
  location.hash=target;
 });
 phone.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-assistant-route]')&&e.target.tagName!=='BUTTON'){e.preventDefault();e.target.click();}});
 phone.addEventListener('click',e=>{const close=e.target.closest('[data-assistant-exit]');if(close&&!close.closest('[inert], [hidden]'))onClose?.(close.dataset.assistantExit||undefined);});
 phone.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-assistant-exit]')){e.preventDefault();e.target.click();}});
 playerData=Promise.all([
  fetch('assets/assistant-loading.json').then(r=>r.json()),
  new Promise((resolve,reject)=>{if(window.lottie)return resolve();const script=document.createElement('script');script.onload=resolve;script.onerror=reject;script.src='assets/lottie.min.js';document.head.append(script);})
 ]).then(([data])=>data).catch(()=>null);
}
async function animateLoading(page){const slot=page.querySelector('.assistant-lottie');if(!slot)return;const data=await playerData;if(page.hidden||!data||!window.lottie)return;let player=players.get(page.id);if(!player){player=window.lottie.loadAnimation({container:slot,renderer:'svg',loop:true,autoplay:false,animationData:structuredClone(data),rendererSettings:{preserveAspectRatio:'xMidYMid slice'}});player.setSubframe(false);player.addEventListener('enterFrame',e=>slot.dataset.frame=String(Math.floor(e.currentTime)));players.set(page.id,player);}if(matchMedia('(prefers-reduced-motion: reduce)').matches)player.goToAndStop(0,true);else player.goToAndPlay(0,true);}
export function enterAssistantScreen(route){
 clearTimeout(timer);clearTimeout(typingTimer);photoTypeCancel();document.querySelectorAll('.assistant-page[data-typing]').forEach(p=>{p.inert=false;delete p.dataset.typing;p.removeAttribute('aria-busy');});document.querySelectorAll('.assistant-page[data-typing]').forEach(p=>delete p.dataset.typing);stopVoiceInput();for(const [id,p]of players)if(id!==route)p.pause();
 conversation.seed(route);
 const usesThread=['ai','assistant-03','assistant-04','assistant-06','assistant-07','assistant-08','assistant-11','assistant-12','assistant-13','assistant-16','assistant-17','assistant-18'].includes(route);
 const page=document.getElementById(route);
 conversation.show(usesThread?page:null);
 const spec=byRoute.get(route);
 if(!spec)return;
 const scroll=assistantScroll(page),restored=page.dataset.sidebarRestoreScroll!==undefined;
 if(page.classList.contains('assistant-has-conversation')){
  if(restored&&scroll)scroll.scrollTop=Number(page.dataset.sidebarRestoreScroll);
  delete page.dataset.sidebarRestoreScroll;
 }else if(scroll){scroll.scrollTop=Number(page.dataset.sidebarRestoreScroll??page.dataset.initialScroll??0);delete page.dataset.sidebarRestoreScroll;if(spec.name==='03'){const last=node(page,'131:40520'),plane=scroll.querySelector('.assistant-plane');if(last&&plane){const scale=document.querySelector('#phone').getBoundingClientRect().width/375;const bottom=(last.getBoundingClientRect().bottom-scroll.getBoundingClientRect().top)/scale+scroll.scrollTop;plane.style.height=`${Math.max(scroll.clientHeight,bottom+20)}px`;plane.style.overflow='hidden';if(!restored)scroll.scrollTop=scroll.scrollHeight;}}}
 if(scroll&&!page.classList.contains('assistant-has-conversation')&&['06','12','18'].includes(spec.name)){
  const plane=scroll.querySelector('.assistant-plane'),bounds=scroll.getBoundingClientRect(),scale=document.querySelector('#phone').getBoundingClientRect().width/375||1;
  const text=[...scroll.querySelectorAll('p')].filter(el=>{const rect=el.getBoundingClientRect();return rect.width&&rect.height&&getComputedStyle(el).visibility!=='hidden';});
  if(plane&&text.length){const last=Math.max(...text.map(el=>el.getBoundingClientRect().bottom)),end=(last-bounds.top)/scale+scroll.scrollTop+29;plane.style.height=`${Math.max(scroll.clientHeight,end)}px`;plane.style.overflow='hidden';if(!restored)scroll.scrollTop=scroll.scrollHeight;}
 }
 if(spec.name==='02')animateLoading(page);if(spec.name==='04')startVoiceInput(page);if(spec.name==='11')typeQuestion(page);
 if(spec.name==='17'){const text=node(page,'131:40847')?.querySelector('p');if(text){page.dataset.typing='true';photoTypeCancel=typePreset({text:'宝宝脚尖走路正常吗？',write:value=>{text.textContent=value;},done:()=>{delete page.dataset.typing;}});}}
 const timed=spec.links.flatMap(l=>l.reactions).find(r=>r.trigger?.type==='AFTER_TIMEOUT');if(timed&&spec.name!=='04'){const to=(timed.actions||[timed.action]).find(a=>a?.destinationId);timer=setTimeout(()=>{if(!page.hidden&&!page.hasAttribute('data-overlay-closing'))location.hash=routes[to.destinationId];},timed.trigger.timeout*1000);}
 if(spec.name==='03'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const reply=node(page,'131:40496');reply?.animate([{opacity:0,clipPath:'inset(0 0 86% 0)',transform:'translateY(5px)'},{opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateY(0)'}],{duration:520,easing:'cubic-bezier(.2,.65,.2,1)'});}

}
function bubbles(page){return [...page.querySelectorAll('div')].filter(el=>el.classList.contains('rounded-tl-[4px]')||el.classList.contains('rounded-tr-[4px]'));}
function bubbleKey(el){return el.textContent.replace(/\s+/g,'').trim();}
function moveIn(el,fromY,{duration=300,delay=0,bounce=false}={}){if(!el)return;const frames=bounce?[{translate:`0 ${fromY}px`,opacity:.2},{translate:'0 -5px',opacity:1,offset:.82},{translate:'0 0',opacity:1}]:[{translate:`0 ${fromY}px`,opacity:0},{translate:'0 0',opacity:1}];el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.25,1)'});}
const sidebarMotion={duration:220,easing:'cubic-bezier(.22,.72,.22,1)',fill:'both'};
function sidebarTransition(from,to,swap){
 const opening=(byRoute.has(from)||from==='ai')&&!['assistant-19','assistant-20','assistant-21','assistant-22'].includes(from)&&to==='assistant-19',closing=['assistant-19','assistant-22'].includes(from)&&(byRoute.has(to)||to==='ai')&&!['assistant-19','assistant-20','assistant-21','assistant-22'].includes(to),deleting=from==='assistant-21'&&to==='assistant-22';
 if(!opening&&!closing&&!deleting)return false;
 if(deleting){swap();return true;}
 const old=document.getElementById(from),ghost=old.cloneNode(true);ghost.id='assistant-transition-ghost';ghost.classList.add('assistant-page','assistant-transition-ghost');ghost.hidden=false;ghost.inert=true;ghost.setAttribute('aria-hidden','true');document.querySelector('#assistant-transition-ghost')?.remove();document.querySelector('#phone').append(ghost);
 if(opening){const scroll=assistantScroll(old);if(scroll)old.dataset.sidebarScroll=String(scroll.scrollTop);}
 swap();const page=document.getElementById(to);page.setAttribute('aria-busy','true');let animation;
 if(closing&&page.dataset.sidebarScroll!==undefined){const scroll=assistantScroll(page);if(scroll)scroll.scrollTop=Number(page.dataset.sidebarScroll);delete page.dataset.sidebarScroll;}
 if(opening){ghost.remove();page.querySelector('.assistant-sidebar-snapshot')?.animate([{translate:'0 0'},{translate:'-85px 0'}],sidebarMotion);page.querySelector('.assistant-sidebar-panel').animate([{translate:'290px 0'},{translate:'0 0'}],sidebarMotion);animation=page.querySelector('.assistant-sidebar-dim').animate([{opacity:0},{opacity:1}],sidebarMotion);}
 else if(closing){const offset=Number(old.dataset.swipeOffset||0);delete old.dataset.swipeOffset;const panel=ghost.querySelector('.assistant-sidebar-panel'),dim=ghost.querySelector('.assistant-sidebar-dim');ghost.querySelector('.assistant-sidebar-snapshot')?.animate([{translate:'-85px 0'},{translate:'0 0'}],sidebarMotion);panel.animate([{translate:`${offset}px 0`},{translate:'290px 0'}],sidebarMotion);animation=dim.animate([{opacity:1-offset/290},{opacity:0}],sidebarMotion);for(const el of [old.querySelector('.assistant-sidebar-panel'),old.querySelector('.assistant-sidebar-base')])el.style.translate='';old.querySelector('.assistant-sidebar-dim').style.opacity='';}
 else animation=ghost.animate([{opacity:1},{opacity:0}],{...sidebarMotion,duration:300});
 animation.finished.finally(()=>{ghost.remove();page.removeAttribute('aria-busy');});return true;
}
function transitionPhotoReply(from,to,swap){
 if(from!=='assistant-17'||to!=='assistant-18')return false;
 const old=document.getElementById(from),scale=document.querySelector('#phone').getBoundingClientRect().width/375;
 const sent=[['131:40847','131:40603'],['131:40821','131:40635']].map(([source,target])=>({target,rect:node(old,source)?.getBoundingClientRect()}));
 const ghost=old.cloneNode(true);ghost.id='assistant-transition-ghost';ghost.classList.add('assistant-page','assistant-transition-ghost');ghost.hidden=false;ghost.inert=true;ghost.setAttribute('aria-hidden','true');document.querySelector('#assistant-transition-ghost')?.remove();document.querySelector('#phone').append(ghost);
 // Clear the composer as its contents become the outgoing message.
 for(const id of ['131:40847','131:40821','131:40848']){const el=node(ghost,id);if(el)el.style.visibility='hidden';}
 node(ghost,'131:40850')?.animate([{translate:'0 0'},{translate:'0 336px'}],{duration:300,easing:'ease-in'});
 swap();const page=document.getElementById(to);
 const question=page.querySelector('.assistant-turn:last-child .assistant-question');
 for(const [index,{target,rect}]of sent.entries()){
  const el=question?question.querySelector(index===0?'p':'img'):node(page,target);
  if(!el||!rect)continue;
  const end=el.getBoundingClientRect();
  el.animate([{translate:`${(rect.x-end.x)/scale}px ${(rect.y-end.y)/scale}px`,opacity:.7,scale:'.96'},{translate:'0 0',opacity:1,scale:'1'}],{duration:380,easing:'cubic-bezier(.2,.75,.25,1)'});
 }
 const fade=ghost.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out'});fade.finished.finally(()=>ghost.remove());
 if(question)return true;
 const reply=node(page,'131:40606');reply.animate([{opacity:0,clipPath:'inset(0 0 96% 0)',translate:'0 14px'},{opacity:1,clipPath:'inset(0 0 0 0)',translate:'0 0'}],{delay:420,duration:620,fill:'backwards',easing:'cubic-bezier(.2,.65,.2,1)'});
 // Thinking header, answer, and list rows arrive in order.
 const parts=[node(page,'131:40608'),node(page,'131:40622'),node(page,'131:40624'),...node(page,'131:40625').children,node(page,'131:40626'),node(page,'131:40631')];
 parts.forEach((el,i)=>moveIn(el,8,{duration:360,delay:460+i*90}));
 return true;
}
export function transitionAssistantScreens(from,to,swap){
 if((!byRoute.has(from)&&from!=='ai')||(!byRoute.has(to)&&to!=='ai')||from===to||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 if(from==='assistant-02'&&to==='assistant-03'){const bubble=node(document.getElementById(from),'131:40482'),anim=bubble?.animate([{opacity:1},{opacity:0}],{duration:130,fill:'forwards'});if(!anim)return false;anim.finished.then(()=>{anim.cancel();if(location.hash==='#assistant-03')swap();});return true;}
 if(transitionPhotoReply(from,to,swap))return true;
 if(sidebarTransition(from,to,swap))return true;
 const eligible=new Set(['03>04','04>05','04>06','05>06','06>07','07>08','08>11','11>12','13>14']);
 const pair=from.slice(10)+'>'+to.slice(10);if(!eligible.has(pair))return false;
 if(pair==='07>08'){swap();return true;}
 const old=document.getElementById(from),bounds=new Map(bubbles(old).map(el=>[bubbleKey(el),el.getBoundingClientRect()])),ghost=old.cloneNode(true);ghost.id='assistant-transition-ghost';ghost.classList.add('assistant-page','assistant-transition-ghost');ghost.hidden=false;ghost.inert=true;ghost.setAttribute('aria-hidden','true');
 const before=old.querySelectorAll('*'),after=ghost.querySelectorAll('*');
 const token=++transitionToken;document.querySelector('#assistant-transition-ghost')?.remove();document.querySelector('#phone').append(ghost);before.forEach((el,i)=>{if(el.scrollTop)after[i].scrollTop=el.scrollTop;});swap();const page=document.getElementById(to),scale=document.querySelector('#phone').getBoundingClientRect().width/375;
 const fade=ghost.animate([{opacity:1},{opacity:0}],{duration:pair==='07>08'?180:300,easing:pair==='06>07'?'linear':'ease-out',fill:'forwards'});fade.finished.finally(()=>{ghost.remove();if(token===transitionToken)page.removeAttribute('aria-busy');});
 if(['03>04','04>05','05>06','11>12'].includes(pair))for(const el of bubbles(page)){const start=bounds.get(bubbleKey(el)),end=el.getBoundingClientRect();if(start){el.animate([{translate:`${(start.x-end.x)/scale}px ${(start.y-end.y)/scale}px`},{translate:'0 0'}],{duration:300,easing:'ease-out'});}else moveIn(el,14);}
 if(pair==='03>04')moveIn(node(page,'131:41417'),32);
 if(pair==='06>07'){for(const [i,id]of ['131:40397','131:40412','131:40434','131:40424','131:40427'].entries())moveIn(node(page,id),12,{duration:300,delay:i*30});}
 if(pair==='07>08'){for(const [i,id]of ['131:41508','131:41498','131:41501'].entries())moveIn(node(page,id),358,{duration:430,delay:i*45,bounce:true});moveIn(node(page,'131:41472'),312,{duration:450,delay:70,bounce:true});moveIn(node(page,'131:41471'),336,{duration:380,delay:130});}
 if(pair==='13>14'){moveIn(node(page,'131:40946'),756);}
 return true;
}
