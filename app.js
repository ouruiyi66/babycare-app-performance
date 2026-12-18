import {animateTabChange} from './tab-motion.js';
import {mountPrototypeState,notePrototypeRoute,resolvePrototypeRoute,applyPrototypeState,showFirstDeviceGuide,showSceneTaskGuide} from './prototype-state.js?v=feedback-20261214-1';
import {mountBindingScreens,wireBindingScreens,enterBindingScreen} from './binding.js?v=welcome-wave-1';
import {mountTabScreens} from './tabs.js?v=scene-copy-restore-1';
import {fitPhonePreview} from './preview-viewport.js?v=viewport-restore-1';
import {readMonitorState,updateMonitorState} from './monitor-state.js';
import {createRouteHistory,mountTopBack} from './prototype-back.js';
import {mountOverlayDismiss,hasOverlayMotion,animateOverlayEntry,overlayReturnRoutes} from './overlay-dismiss.js';
mountBindingScreens();
mountTabScreens();
document.querySelector('.preview-controls')?.remove();
fitPhonePreview();
let screens=[...document.querySelectorAll('.screen')];
let route='home', savedScroll=0,aiReturn='home', hasRendered=false;
const mainChannels=new Set(['home','dashboard','scenes','scenes-empty','ai','profile','profile-empty']);
const navigation=createRouteHistory();
let overlayReturn;
const overlayScroll=new WeakMap();
const previewScrollAreas='.scroll-content,.tab-scroll,.monitor-scroll,.profile-scroll,.assistant-scroll,.channel-scroll,.detail-scroll,.seat-scroll';
mountOverlayDismiss(from=>{
 const destinations=overlayReturnRoutes(from,features.ai?.getAssistantSidebarOrigin()||'assistant-07');
 const target=navigation.previous(undefined,destinations);
 const destination=navigation.routeAt(target)||destinations[0];
 overlayReturn={from,destination};
 features.scene?.preserveSceneBackDraft(from,destination);
 if(from.startsWith('monitor-guide-'))updateMonitorState({guideSeen:true});
 if(!navigation.back(target,{replaceHash:true}))navigation.replace(destination);
});
mountPrototypeState();
const updateTopBack=mountTopBack(document.getElementById('phone'),navigation,
 (from,to)=>features.scene?.preserveSceneBackDraft(from,to));
let renderedEntry=-1;
let cancelConnectionFade=null;
let assistantExit=null, assistantExitGhost=null;
function closeAssistant(to=aiReturn){
 if(location.hash===`#${to}`)return;
 assistantExit={from:route,to};
 location.hash=to;
}
import {anticipate} from './route-preload.js';
const loaders={
 monitor:()=>import('./monitor-pages.js'),seat:()=>import('./seat-details.js'),cat:()=>import('./cat-details.js'),
 scene:()=>import('./channel.js'),profile:()=>import('./profile.js'),ai:()=>import('./assistant.js')
};
const features={},pending={},parked=new Map();
let warmMonitor=null;
const group=id=>id==='ai'||id.startsWith('assistant-')?'ai':id.startsWith('scene')?'scene':id==='profile-empty'?'':id.split('-')[0];
function prepareFeature(key){
 if(!pending[key])pending[key]=loaders[key]().catch(error=>{delete pending[key];throw error;});
 return pending[key];
}
function mount(key,module){
 switch(key){
  case 'monitor': module.mountMonitorPages();break;
  case 'seat': module.mountSeatDetails();break;
  case 'cat': module.mountCatDetails();module.wireCatDetails();break;
  case 'profile': module.mountProfile();break;
  case 'scene': module.mountChannel();break;
  case 'ai': module.mountAssistant(closeAssistant);break;
 }
 features[key]=module;
}
let releaseTimer, warmTimer, loadId=0;
function parkInactive(current){
 const active=group(current);
 features.monitor?.parkMonitorPages(current);
 clearTimeout(releaseTimer);
 if(active!=='monitor'&&(features.monitor||warmMonitor)){
  releaseTimer=setTimeout(()=>{(features.monitor||warmMonitor)?.disposeMonitorPages();warmMonitor=null;delete features.monitor;},12000);
 }
 for(const page of screens){
  const key=group(page.id);
  if(!features[key]||key===active||key==='monitor'||!page.hidden||!page.isConnected||['ai','profile','scenes','scenes-empty'].includes(page.id))continue;
  if(!parked.has(key))parked.set(key,document.createDocumentFragment());
  parked.get(key).append(page);
 }
 // Do not retain monitor nodes through the screen list when the module is evicted.
 screens=screens.filter(page=>page.isConnected);
}
function warmNext(current){
 anticipate(current);clearTimeout(warmTimer);
 if(navigator.connection?.saveData)return;
 const next={family:['cat','ai'],welcome:['cat','ai'],dashboard:['monitor','ai','seat','scene'],'cat-detail':['monitor','ai','scene'],'cat-entry':['monitor'],'seat-detail':['ai'],'monitor-detail':['ai'],'scenes':['ai','profile'],'scene-created-home':['ai','profile']}[current]||[];
 async function warm(){
  if(route!==current||document.hidden||!next.length)return;
  const key=next.shift();
  try{
   const module=await prepareFeature(key);
   if(route===current&&key==='monitor'&&!features.monitor){
    warmMonitor=module;
    module.warmMonitorPages(()=>route===current&&!features.monitor&&warmMonitor===module);
    clearTimeout(releaseTimer);
    releaseTimer=setTimeout(()=>{if(!features.monitor){warmMonitor?.disposeMonitorPages();warmMonitor=null;}},12000);
   }
  }catch{}
  if(route===current)warmTimer=setTimeout(warm,450);
 }
 warmTimer=setTimeout(warm,250);
}
const loadNotice=document.createElement('button');
loadNotice.className='route-notice';loadNotice.hidden=true;document.getElementById('phone').append(loadNotice);
function requestFeature(key,requested){
 const id=++loadId;
 const delay=setTimeout(()=>{if(id===loadId){loadNotice.textContent='正在打开，点此取消';loadNotice.hidden=false;loadNotice.onclick=()=>{location.hash=route;};}},450);
 prepareFeature(key).then(module=>{
  if(id!==loadId||location.hash.slice(1)!==requested)return;
  if(!features[key])mount(key,module);
  render();
 }).catch(error=>{
  if(id!==loadId)return;
  console.error(error);loadNotice.hidden=false;loadNotice.textContent='打开失败，点击重试';
  loadNotice.onclick=()=>{location.reload();};
 }).finally(()=>clearTimeout(delay));
}
function render(afterSeatExit=false){
  if(['#assistant-09','#assistant-10','#assistant-10-1'].includes(location.hash)){
    location.replace('#assistant-08');
    return;
  }
  if(['#scene-edit','#scene-reordered'].includes(location.hash)){
    location.replace('#scene-detail');
    return;
  }
  if(location.hash==='#monitor-event-more'){
    location.replace('#monitor-events');
    return;
  }
  const entry=navigation.sync();
  let requested=location.hash.slice(1)||'home';notePrototypeRoute(requested);
  if(requested==='monitor-privacy')requested='monitor-detail';
  if(requested==='scenes'&&sessionStorage.getItem('prototype-cat-bound')==='1'&&sessionStorage.getItem('scene-channel-complete')!=='1'){const savedScene=sessionStorage.getItem('babycare-test:scene-route');if(['scene-template-home','scene-created-home','scene-saved-home','scene-experienced'].includes(savedScene))requested=savedScene;}
  ++loadId;loadNotice.hidden=true;
  const target=resolvePrototypeRoute(requested),key=group(target);
  if(!hasRendered&&target!=='home')document.getElementById('home').hidden=true;
  if(Object.hasOwnProperty.call(loaders,key)&&!features[key]){requestFeature(key,location.hash.slice(1));return;}
  if(parked.has(key)){document.getElementById('phone').append(parked.get(key));parked.delete(key);}
  const next=key==='profile'?features.profile.resolveProfileRoute(target):features.scene?.resolveChannelRoute(target)||target;
  if (key === 'profile') features.profile.activateProfilePage(next);
  if (key === 'seat') features.seat.activateSeatPage(next);
  if(key==='monitor')features.monitor.activateMonitorPage(next);
  screens=[...document.querySelectorAll('#phone > .screen[id]')];
  if(!screens.some(x=>x.id===next)){location.hash='home';return;}
  const dismissingOverlay=overlayReturn?.from===route&&[requested,next].includes(overlayReturn.destination);
  overlayReturn=null;
  const closingAssistant=assistantExit?.from===route&&assistantExit.to===requested;
  if(!dismissingOverlay&&afterSeatExit!==true&&features.profile?.transitionProfileScreens(route,next,()=>render(true)))return;
  if(!dismissingOverlay&&!closingAssistant&&afterSeatExit!==true&&features.ai?.transitionAssistantScreens(route,next,()=>render(true)))return;
  assistantExit=null;
  if(next==='ai'&&route!=='ai'&&!route.startsWith('assistant-'))aiReturn=route;
  if(afterSeatExit!==true&&features.seat?.transitionSeatScreens(route,next,()=>render(true)))return;
  const priorPage=screens.find(x=>x.id===route);
  if(priorPage&&route!==next&&hasOverlayMotion(next)&&!dismissingOverlay){
    overlayScroll.set(priorPage,[...priorPage.querySelectorAll(previewScrollAreas)].map(area=>[area,area.scrollLeft,area.scrollTop]));
  }
  features.ai?.syncAssistantSidebar(route,next);
  const returning=entry<renderedEntry||navigation.routeAt(navigation.previous(renderedEntry))===next;
  let ghost=null;
  const special=hasOverlayMotion(next)||hasOverlayMotion(route)||next.startsWith('monitor-')||route.startsWith('monitor-')||next==='monitor-fullscreen'||route==='monitor-fullscreen'||next==='cat-upgrade'||route==='cat-upgrade'||route.startsWith('seat-tilt')&&next.startsWith('seat-tilt')||Boolean(priorPage?.querySelector('video'));
  const bindingSteps=['found','connecting','family','name','welcome'];
  // Family/name and AI navigation outside the close button retain their slide transitions.
  const bindingSlide=(route==='family'&&next==='name')||(route==='name'&&next==='family');
  const aiEntry=next==='ai'&&mainChannels.has(route)&&route!=='ai';
  const aiChannelSlide=!closingAssistant&&(route==='ai'||route.startsWith('assistant-'))&&mainChannels.has(next)&&next!=='ai';
  const canAnimate=!dismissingOverlay&&hasRendered&&next!==route&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const connectionFade=canAnimate&&afterSeatExit!==true&&route==='connecting'&&next==='family';
  const assistantFade=canAnimate&&closingAssistant;
  const slide=canAnimate&&afterSeatExit!==true&&(bindingSlide||aiChannelSlide)&&!special;
  if(next!==route){
    cancelConnectionFade?.();
    assistantExitGhost?.remove();
    assistantExitGhost=null;
  }
  if((slide||connectionFade||assistantFade)&&priorPage){
    ghost=priorPage.cloneNode(true);
    ghost.removeAttribute('id');
    ghost.inert=true;
    ghost.setAttribute('aria-hidden','true');
    ghost.style.pointerEvents='none';
    ghost.style.zIndex=bindingSlide||connectionFade?'10':'45';
    if(connectionFade){
      const rings=priorPage.querySelectorAll('.network-ring');
      ghost.querySelectorAll('.network-ring').forEach((ring,index)=>{
        ring.style.animation='none';
        ring.style.opacity=getComputedStyle(rings[index]).opacity;
      });
    }
    if(assistantFade){
      ghost.dataset.assistantExitFrame=route;
      document.querySelector('#assistant-transition-ghost')?.remove();
    }
    priorPage.parentElement.append(ghost);
    if(connectionFade) ghost.querySelector('.flow-scroll').scrollTop=priorPage.querySelector('.flow-scroll').scrollTop;
    if(assistantFade){
      const copies=ghost.querySelectorAll('*');
      priorPage.querySelectorAll('*').forEach((element,index)=>{
        if(element.scrollTop)copies[index].scrollTop=element.scrollTop;
        if(element.scrollLeft)copies[index].scrollLeft=element.scrollLeft;
      });
    }
  }
  navigation.record(next);
  renderedEntry=entry;
  if(route==='home')savedScroll=document.querySelector('.scroll-content').scrollTop;
  const tabFrom=route;
  route=next;screens.forEach(x=>{const shouldHide=x.id!==route;if(x.hidden!==shouldHide)x.hidden=shouldHide;if(shouldHide&&x.hasAttribute('data-overlay-closing'))delete x.dataset.overlayClosing;});
  const seatDetail=document.getElementById('seat-detail');const buckleOverlay=route==='seat-buckle-alert';if(seatDetail){seatDetail.inert=buckleOverlay;if(buckleOverlay)seatDetail.hidden=false;}
  const page=screens.find(x=>x.id===route);
  page.toggleAttribute('data-route-overlay',hasOverlayMotion(route));
  if(hasRendered && tabFrom==='monitor-detail' && route==='monitor-fullscreen' && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const fromFloating=document.querySelector('#monitor-detail').dataset.fullscreenFrom==='floating';
    page.animate([{transform:`rotate(-90deg) scale(${fromFloating ? .38 : .55})`,opacity:.75},{transform:'rotate(0deg) scale(1)',opacity:1}],{duration:420,easing:'cubic-bezier(.22,.8,.25,1)'});
  } else if(hasRendered&&aiEntry&&afterSeatExit!==true&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    page.animate([{opacity:0},{opacity:1}],{duration:520,easing:'cubic-bezier(.22,.61,.36,1)'});
  } else if(assistantFade&&ghost){
    assistantExitGhost=ghost;
    const animation=ghost.animate([{opacity:1},{opacity:0}],{
      duration:260,easing:'ease-in-out',fill:'forwards'
    });
    const clearExit=()=>{
      ghost.remove();
      if(assistantExitGhost===ghost)assistantExitGhost=null;
    };
    animation.finished.then(clearExit,clearExit);
  } else if(connectionFade&&ghost){
    // Keep the shared background and back button visible between the two foregrounds.
    ghost.style.background='transparent';
    ghost.querySelector('.flow-back').style.visibility='hidden';
    const outgoing=ghost.animate([{opacity:1},{opacity:.12,offset:.75},{opacity:0}],{
      duration:160,easing:'ease-in-out',fill:'both'
    });
    const foreground=page.querySelectorAll(':scope > .flow-scroll > .flow-canvas > :not(.flow-back), :scope > .flow-footer');
    const incoming=[...foreground].map(element=>element.animate([{opacity:0},{opacity:1}],{
      delay:128,duration:212,easing:'cubic-bezier(.25,.55,.3,1)',fill:'backwards'
    }));
    const clearFade=()=>{
      ghost.remove();
      outgoing.cancel();
      incoming.forEach(animation=>animation.cancel());
      if(cancelConnectionFade===clearFade) cancelConnectionFade=null;
    };
    cancelConnectionFade=clearFade;
    outgoing.finished.then(()=>ghost.remove(),()=>{});
    Promise.all(incoming.map(animation=>animation.finished)).then(clearFade,()=>{});
  } else if(slide&&bindingSlide&&ghost){
    const sign=bindingSteps.indexOf(route)>bindingSteps.indexOf(tabFrom)?1:-1;
    const options={duration:300,easing:'cubic-bezier(.22,.61,.36,1)',fill:'both'};
    const content=screen=>[...screen.querySelectorAll(':scope > .flow-scroll > .flow-canvas, :scope > .flow-footer > :not(.home-indicator)')];
    ghost.style.background='transparent';ghost.querySelectorAll('.flow-footer').forEach(footer=>footer.style.background='transparent');ghost.querySelectorAll('.home-indicator').forEach(indicator=>indicator.style.visibility='hidden');
    content(page).forEach(el=>el.animate([{translate:`${sign*375}px 0`},{translate:'0 0'}],options));
    const exits=content(ghost).map(el=>el.animate([{translate:'0 0'},{translate:`${-sign*375}px 0`}],options));
    Promise.all(exits.map(animation=>animation.finished.catch(()=>{}))).then(()=>ghost.remove());
  } else if(slide){
    const sign=next==='ai'?-1:(tabFrom==='ai'||tabFrom.startsWith('assistant-'))?1:(returning?-1:1),options={duration:280,easing:'cubic-bezier(.22,.7,.25,1)'};
    page.animate([{translate:`${sign*24}px 0`,opacity:.84},{translate:'0 0',opacity:1}],options);
    if(ghost){const animation=ghost.animate([{translate:'0 0',opacity:1},{translate:`${-sign*12}px 0`,opacity:0}],options);animation.finished.catch(()=>{}).finally(()=>ghost.remove());}
  }
  if(canAnimate && !slide && !connectionFade && bindingSteps.includes(route) && (bindingSteps.includes(tabFrom)||route==='found')){
    page.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
  }
  // The privacy sheet opens from a hashchange event. Only a literal true signals a completed transition.
  const animateEntry=route==='monitor-privacy-select'?afterSeatExit!==true:!afterSeatExit;
  if(!dismissingOverlay&&hasRendered&&tabFrom!==route&&animateEntry)animateOverlayEntry(page,route);
  hasRendered=true;
  if(route==='cat-entry'&&sessionStorage.getItem('babycare-test:cat-upgrade-seen')!=='1'){
    setTimeout(()=>{if(location.hash==='#cat-entry'&&sessionStorage.getItem('babycare-test:cat-upgrade-seen')!=='1'){sessionStorage.setItem('babycare-test:cat-upgrade-seen','1');location.hash='cat-upgrade';}},250);
  }
  if(route==='cat-upgrade'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    page.querySelector('.detail-modal-panel')?.animate([{opacity:0,translate:'0 16px',scale:'.96'},{opacity:1,translate:'0 0',scale:'1'}],{duration:300,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
  if(['scene-template-home','scene-created-home','scene-saved-home','scene-experienced'].includes(route))sessionStorage.setItem('babycare-test:scene-route',route);
  if(!dismissingOverlay)animateTabChange(tabFrom,route);
  document.querySelectorAll('.preview-controls a').forEach(a=>{if(a.hash===`#${route}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  document.title=`Babycare · ${screens.find(x=>x.id===route).getAttribute('aria-label')}`;
  if(route==='home')document.querySelector('.scroll-content').scrollTop=savedScroll;
  if(isGuideRoute())startAnimation();else stopAnimation();
  enterBindingScreen(route);
  if(key==='seat'||group(tabFrom)==='seat')features.seat?.enterSeatScreen(route);
  features.monitor?.enterMonitorScreen(route);
  if(key==='scene'||group(tabFrom)==='scene')features.scene?.enterChannelScreen(route,dismissingOverlay);
  if(key==='ai'||group(tabFrom)==='ai')features.ai?.enterAssistantScreen(route);
  features.profile?.enterProfile(route);
  if(dismissingOverlay){
    for(const [area,left,top] of overlayScroll.get(page)||[])area.scrollTo({left,top,behavior:'instant'});
    overlayScroll.delete(page);
  }
  parkInactive(route);
  warmNext(route);
  applyPrototypeState();
  updateTopBack(page,hasOverlayMotion(route));
  if(route!=='home')document.querySelector('.first-device-guide')?.remove();
  showFirstDeviceGuide(route,openCatBinding,centerHomeGuideCat);
  showSceneTaskGuide(route);
}
addEventListener('hashchange',render);
const dashboardMonitor=document.querySelector('#dashboard .monitor-card');dashboardMonitor.dataset.hotspot='';dashboardMonitor.setAttribute('role','button');dashboardMonitor.setAttribute('aria-label','查看智能婴儿看护器');dashboardMonitor.tabIndex=0;dashboardMonitor.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dashboardMonitor.click();}});dashboardMonitor.addEventListener('click',()=>{const state=readMonitorState();location.hash=state.sleeping?'monitor-sleep':'monitor-detail';});
const catCard=document.querySelector('#dashboard .overview-cat');
catCard.dataset.hotspot='';catCard.tabIndex=0;catCard.setAttribute('role','button');catCard.setAttribute('aria-label','打开AI玩具猫详情');
catCard.onclick=()=>{sessionStorage.removeItem('babycare-test:cat-entry-return');location.hash='cat-entry'};catCard.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();catCard.click()}};
const dashboardSeat=document.querySelector('#dashboard .overview-seat');dashboardSeat.dataset.hotspot='';dashboardSeat.setAttribute('role','button');dashboardSeat.setAttribute('aria-label','打开儿童安全汽座详情');dashboardSeat.tabIndex=0;dashboardSeat.addEventListener('click',()=>{location.hash='seat-detail';});dashboardSeat.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();dashboardSeat.click();}});
document.querySelector('#ai .close').onclick=()=>closeAssistant();
document.querySelector('.back').onclick=()=>{location.hash='home';};
const carousel=document.querySelector('#carousel'), originals=[...carousel.querySelectorAll('.device-card')];
const cardNames=originals.map(card=>card.querySelector('h2').textContent);
const carouselCards=[];
// Nine positions allow the same three cards to enter from either side without crossing the centre.
for(let slot=0;slot<9;slot++){
  const card=slot<3?originals[slot]:originals[slot%3].cloneNode(true);
  if(slot>=3){card.removeAttribute('id');carousel.append(card);}
  card.dataset.carouselSlot=slot; card.dataset.item=slot%3;card.dataset.hotspot='';card.setAttribute('role','button');if(!card.hasAttribute('aria-label'))card.setAttribute('aria-label',`选择${cardNames[slot%3]}`);card.tabIndex=0;
  carouselCards.push(card);
}
const catCards=carouselCards.filter(card=>card.dataset.device==='cat');
const STEP=153, DRAG_THRESHOLD=30;
let carouselPosition=4, targetPosition=4, down=null, suppressClick=false, carouselAnimation=0;
const modulo=(value,divisor)=>((value%divisor)+divisor)%divisor;
function offsetFor(slot,position){return modulo(slot-position+4.5,9)-4.5;}
function renderCarousel(){
  carouselCards.forEach(card=>{
    const offset=offsetFor(Number(card.dataset.carouselSlot),carouselPosition);
    const distance=Math.abs(offset), side=Math.min(1,distance);
    if(distance>1.9&&card.style.opacity==='0')return;
    const angle=Math.max(-1,Math.min(1,offset))*10;
    const scale=1-(1-200/230)*side;
    const fade=Math.max(0,Math.min(1,(1.85-distance)/.35));
    card.style.transform=`translate(${offset*STEP}px,${side*11.315}px) rotate(${angle}deg) scale(${scale})`;
    card.style.opacity=String(fade);
    card.style.zIndex=String(100-Math.round(distance*10));
    const slotPosition = String(Math.round(offset));
    if (card.dataset.position !== slotPosition) card.dataset.position = slotPosition;
    const visible=fade>0;
    const actionable=visible&&card.dataset.device==='cat';
    if(card.hasAttribute('data-hotspot')!==actionable){card.toggleAttribute('data-hotspot',actionable);if(actionable){card.setAttribute('role','button');card.tabIndex=0;}else{card.removeAttribute('role');card.tabIndex=-1;}}
    if(card instanceof HTMLButtonElement){if(card.disabled)card.disabled=false;if(card.getAttribute('aria-disabled')!==String(!actionable))card.setAttribute('aria-disabled',String(!actionable));}
    // Keep the original touch target alive throughout a drag on mobile Safari.
    if ((!down || visible) && card.inert === visible) card.inert = !visible;
    if(card.getAttribute('aria-hidden')!==String(!visible))card.setAttribute('aria-hidden',String(!visible));
    if(card.getAttribute('aria-current')!==String(visible && distance<.5))card.setAttribute('aria-current',String(visible && distance<.5));
  });
  const item=modulo(Math.round(targetPosition),3);
  const status=document.querySelector('#carousel-status');
  if(status.dataset.item===String(item))return;
  status.dataset.item=item;status.textContent=`${cardNames[item]}，${item+1} / 3`;
}
let dragPaint = 0;
function queueDragPaint() {
  if (dragPaint) return;
  dragPaint = requestAnimationFrame(() => {
    dragPaint = 0;
    renderCarousel();
  });
}
function animateCarousel(to){
  cancelAnimationFrame(dragPaint);
  dragPaint = 0;
  cancelAnimationFrame(carouselAnimation);
  targetPosition=to;
  const from=carouselPosition, distance=to-from;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distance)<.001){carouselPosition=to;renderCarousel();return;}
  const started=performance.now(), duration=210;
  function tick(now){
    const t=Math.min(1,(now-started)/duration), eased=1-Math.pow(1-t,3);
    carouselPosition=from+distance*eased; renderCarousel();
    if(t<1) carouselAnimation=requestAnimationFrame(tick);
    else {carouselPosition=modulo(to,9);targetPosition=carouselPosition;renderCarousel();}
  }
  carouselAnimation=requestAnimationFrame(tick);
}
function move(direction){if(direction)animateCarousel(Math.round(targetPosition)+(direction>0?1:-1));}
function settleDrag(event,cancelled=false){
  if(!down || (event?.pointerId!==undefined && event.pointerId!==down.id)) return;
  const gesture=down;down=null;
  const scale=gesture.scale;
  const finalX=event?.clientX ?? gesture.lastX;
  const finalDx=(finalX-gesture.x)/scale;
  const dx=finalDx;
  const dy=((event?.clientY ?? gesture.lastY)-gesture.y)/scale;
  carousel.classList.remove('dragging');
  // A short gesture can end without a touchmove; use the end position too.
  const horizontal=gesture.axis==='x'||(!gesture.axis&&Math.abs(dx)>Math.abs(dy));
  if(Math.hypot(dx,dy)>4)suppressClick=true;
  const next=!cancelled&&horizontal&&Math.abs(dx)>=DRAG_THRESHOLD
    ? gesture.start+(dx<0?1:-1):Math.round(cancelled?carouselPosition:gesture.origin);
  animateCarousel(next);
}
carousel.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch'||event.button!==0 || down)return;
  cancelAnimationFrame(carouselAnimation);
  const start=Math.round(carouselPosition);targetPosition=carouselPosition;
  down={scale:document.querySelector('#phone').getBoundingClientRect().width/375 || 1,id:event.pointerId,x:event.clientX,y:event.clientY,lastX:event.clientX,lastY:event.clientY,start,origin:carouselPosition,axis:null,movedHorizontally:false};
  suppressClick=false;
});
carousel.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch'||!down || event.pointerId!==down.id)return;
  if(event.pointerType==='mouse' && event.buttons===0){settleDrag(event);return;}
  down.lastX=event.clientX;down.lastY=event.clientY;
  const scale=down.scale;
  const dx=(event.clientX-down.x)/scale,dy=(event.clientY-down.y)/scale;
  if(Math.hypot(dx,dy)>4)suppressClick=true;
  if(down.axis!=='x' && Math.abs(dx)>=4 && Math.abs(dx)>=Math.abs(dy)*.5)down.axis='x';
  else if(!down.axis && Math.abs(dy)>=12 && Math.abs(dy)>Math.abs(dx)/.5)down.axis='y';
  if(down.axis==='x'){
    if(!carousel.hasPointerCapture(event.pointerId))carousel.setPointerCapture(event.pointerId);
    carousel.classList.add('dragging');
    down.movedHorizontally=true;
    carouselPosition=down.origin-Math.max(-1,Math.min(1,dx/STEP));queueDragPaint();
  }
});
// Touches are tracked on the window so moving a card out from under a finger
// cannot interrupt the gesture when that card becomes inert during the animation.
carousel.addEventListener('touchstart',event=>{
  if(down||event.touches.length!==1)return;
  const touch=event.changedTouches[0];if(!touch)return;
  cancelAnimationFrame(carouselAnimation);
  const start=Math.round(carouselPosition);targetPosition=carouselPosition;
  down={scale:document.querySelector('#phone').getBoundingClientRect().width/375 || 1,id:touch.identifier,x:touch.clientX,y:touch.clientY,lastX:touch.clientX,lastY:touch.clientY,start,origin:carouselPosition,axis:null,movedHorizontally:false,source:'touch'};
  suppressClick=false;
},{passive:true});
window.addEventListener('touchmove',event=>{
  if(!down||down.source!=='touch')return;
  const touch=[...event.changedTouches].find(item=>item.identifier===down.id);if(!touch)return;
  down.lastX=touch.clientX;down.lastY=touch.clientY;
  const scale=down.scale,dx=(touch.clientX-down.x)/scale,dy=(touch.clientY-down.y)/scale;
  if(Math.hypot(dx,dy)>4)suppressClick=true;
  if(!down.axis&&Math.hypot(dx,dy)>=4)down.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
  if(down.axis==='x'){
    if(event.cancelable)event.preventDefault();
    carousel.classList.add('dragging');down.movedHorizontally=true;
    carouselPosition=down.origin-Math.max(-1,Math.min(1,dx/STEP));queueDragPaint();
  }
},{capture:true,passive:false});
function finishCarouselTouch(event,cancelled=false){
  if(!down||down.source!=='touch')return;
  const touch=[...event.changedTouches].find(item=>item.identifier===down.id);if(!touch)return;
  const moved=down.movedHorizontally||Math.hypot(touch.clientX-down.x,touch.clientY-down.y)>4;
  if(moved&&event.cancelable)event.preventDefault();
  settleDrag({pointerId:touch.identifier,clientX:touch.clientX,clientY:touch.clientY},cancelled);
}
window.addEventListener('touchend',event=>finishCarouselTouch(event),{capture:true,passive:false});
window.addEventListener('touchcancel',event=>finishCarouselTouch(event,true),{capture:true,passive:false});
window.addEventListener('pointerup',event=>{if(event.pointerType!=='touch')settleDrag(event);},true);
window.addEventListener('pointercancel',event=>{if(event.pointerType!=='touch')settleDrag(event,true);},true);
carousel.addEventListener('lostpointercapture',event=>{
  // Safari releases a card's implicit touch capture before dispatching touchend.
  if(event.target===carousel&&down?.source!=='touch')settleDrag(event,true);
});
window.addEventListener('blur',()=>settleDrag(null,true));
carousel.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}else if(['Enter',' '].includes(event.key)){const card=event.target.closest('.device-card');if(card&&card.tagName!=='BUTTON'&&card.hasAttribute('data-hotspot')){event.preventDefault();card.click();}}});
carousel.addEventListener('wheel',event=>{if(Math.abs(event.deltaX)>Math.abs(event.deltaY)&&Math.abs(event.deltaX)>15){event.preventDefault();if(!carousel.wheelLocked){move(event.deltaX>0?1:-1);carousel.wheelLocked=true;setTimeout(()=>carousel.wheelLocked=false,350);}}},{passive:false});
function centerHomeGuideCat(){
  cancelAnimationFrame(carouselAnimation);
  carousel.classList.remove('dragging');
  down=null;
  carouselPosition=targetPosition=4;
  renderCarousel();
}
function openCatBinding(){location.hash='prepare';}
carousel.addEventListener('click',event=>{
  const card=event.target.closest('.device-card');if(!card || !carousel.contains(card))return;
  event.stopPropagation();
  if(suppressClick){suppressClick=false;return;}
  if(card.dataset.device==='cat'&&card.hasAttribute('data-hotspot'))openCatBinding();
});
renderCarousel();
// Shared prototype hint: every active screen exposes all of its actionable targets.
// Native controls are automatic; custom targets can opt in with data-hotspot.
const hotspotSelector='a[href],button:not(:disabled),input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),[role="button"],[data-hotspot]';
const hintLayer=document.createElement('div');
hintLayer.className='hotspot-layer';hintLayer.setAttribute('aria-hidden','true');document.querySelector('#phone').append(hintLayer);
const hintFrames=[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.55},{opacity:0}];
const hintTiming={duration:550,easing:'ease-out'};
let tapOrigin=null,tapMoved=false,hintAnimation=null,catHints=[];
function clearHints(){
  hintAnimation?.cancel();hintAnimation=null;hintLayer.replaceChildren();
  catHints.forEach(marker=>marker.remove());catHints=[];
}
function interactiveTarget(target){return target.closest(hotspotSelector);}
function showHints(screen){
  clearHints();
  const phoneBounds=document.querySelector('#phone').getBoundingClientRect();
  const screenBounds=screen.getBoundingClientRect();
  const scale=phoneBounds.width/375;
  const fragments=document.createDocumentFragment();
  screen.querySelectorAll(hotspotSelector).forEach(target=>{
    if(carousel.contains(target))return;
    if(target.closest('[hidden],[inert],[aria-disabled="true"]'))return;
    const style=getComputedStyle(target),bounds=target.getBoundingClientRect();
    if(style.display==='none'||style.visibility==='hidden'||bounds.width===0||bounds.height===0)return;
    if(bounds.right<=screenBounds.left||bounds.left>=screenBounds.right||bounds.bottom<=screenBounds.top||bounds.top>=screenBounds.bottom)return;
    const cx=(Math.max(bounds.left,screenBounds.left)+Math.min(bounds.right,screenBounds.right))/2,cy=(Math.max(bounds.top,screenBounds.top)+Math.min(bounds.bottom,screenBounds.bottom))/2;
    const topmost=document.elementFromPoint(cx,cy);if(!topmost||!(target===topmost||target.contains(topmost)))return;
    const marker=document.createElement('span');marker.className='hotspot-marker';marker.dataset.hintFor=target.getAttribute('aria-label')||target.dataset.nodeId||target.textContent.trim().slice(0,30);
    Object.assign(marker.style,{left:`${(bounds.left-phoneBounds.left)/scale}px`,top:`${(bounds.top-phoneBounds.top)/scale}px`,width:`${bounds.width/scale}px`,height:`${bounds.height/scale}px`,borderRadius:style.borderRadius,clipPath:style.clipPath});
    fragments.append(marker);
  });
  hintLayer.append(fragments);
  if(hintLayer.childElementCount)hintAnimation=hintLayer.animate(hintFrames,hintTiming);
  if(screen.id==='home'){
    // Keep the hint inside each moving card so it shares the card's transform and clipping.
    catHints=catCards.map(card=>{
      const marker=document.createElement('span');
      marker.className='hotspot-marker device-card-hint';
      marker.dataset.hintFor=card.getAttribute('aria-label');
      marker.setAttribute('aria-hidden','true');
      card.append(marker);
      marker.animate(hintFrames,hintTiming);
      return marker;
    });
  }
}
const phone=document.querySelector('#phone');
phone.addEventListener('pointerdown',e=>{clearHints();tapOrigin={x:e.clientX,y:e.clientY};tapMoved=false;},{capture:true});
phone.addEventListener('pointermove',e=>{if(tapOrigin&&Math.hypot(e.clientX-tapOrigin.x,e.clientY-tapOrigin.y)>8)tapMoved=true;},{capture:true});
phone.addEventListener('pointercancel',()=>{tapMoved=true;tapOrigin=null;},{capture:true});
phone.addEventListener('scroll',()=>{tapMoved=true;clearHints();},{capture:true,passive:true});
phone.addEventListener('click',e=>{
  const screen=e.target.closest('.screen');
  if(!screen||screen.hidden||tapMoved||interactiveTarget(e.target)||e.defaultPrevented)return;
  showHints(screen);
});
addEventListener('hashchange',clearHints);
addEventListener('resize',clearHints);
// Same transparent 24 fps sequence as the welcome page. Let the native decoder
// handle timing and release it on exit, with the first frame always available.
const guide=document.querySelector('#guide-animation'),animationStage=guide.parentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function isGuideRoute(){return route==='ai'||route==='assistant-07';}
function startAnimation(){
 const host=route==='assistant-07'?document.querySelector('#assistant-07 [data-name="IP+云"]'):null;
 if(host){host.style.pointerEvents='none';host.append(animationStage)}else document.querySelector('#ai .ai-bg').after(animationStage);
 if(document.hidden||reduced.matches){stopAnimation();return}
 const still=animationStage.querySelector('.guide-still');
 guide.onload=()=>{guide.hidden=false;still.style.visibility='hidden'};guide.onerror=()=>{guide.hidden=true;still.style.visibility=''};
 guide.src='onboarding/assets/intro-animation.webp';
}
function stopAnimation(){animationStage.querySelector('.guide-still').style.visibility='';guide.onload=null;guide.hidden=true;guide.removeAttribute('src');}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAnimation();else if(isGuideRoute())startAnimation();});
reduced.addEventListener('change',()=>{if(isGuideRoute())startAnimation();});
wireBindingScreens();
render();

// Avoid a second visible layer on transparent artwork after the main image arrives.
function markArtwork(img){
 if(img instanceof HTMLImageElement&&img.naturalWidth)img.classList.add('art-ready');
}
document.addEventListener('load',event=>markArtwork(event.target),true);
document.querySelectorAll('img[src]').forEach(markArtwork);
