import {withIcons} from './embedded-art.js';
const BOUND='prototype-cat-bound',EXPERIENCED='scene-channel-complete';
const SCENE_STAGE='babycare-test:scene-guide-stage';
export function sceneGuideStage(){const template=localStorage.getItem('babycare-test:scene-task-template')==='1',custom=localStorage.getItem('babycare-test:scene-task-custom')==='1';if(template&&custom)return 2;return template||localStorage.getItem(SCENE_STAGE)==='1'?1:0;}
const SCENE_TASK_TEMPLATE='babycare-test:scene-task-template',SCENE_TASK_CUSTOM='babycare-test:scene-task-custom',SCENE_TASK_PENDING='babycare-test:scene-task-guide-pending';
function sceneTaskDone(key){if(localStorage.getItem(key)==='1')return true;const stage=sceneGuideStage();return stage===2||(key===SCENE_TASK_TEMPLATE&&stage===1);}
function markSceneTask(key,other){
 if(sceneTaskDone(key))return;
 const otherDone=sceneTaskDone(other);localStorage.setItem(key,'1');
 if(otherDone){localStorage.setItem(other,'1');localStorage.setItem(SCENE_STAGE,'2');sessionStorage.setItem(EXPERIENCED,'1');sessionStorage.removeItem(SCENE_TASK_PENDING);}
 else {if(key===SCENE_TASK_TEMPLATE)localStorage.setItem(SCENE_STAGE,'1');sessionStorage.setItem(SCENE_TASK_PENDING,other===SCENE_TASK_CUSTOM?'create':'template');}
}
export function markSceneTemplateCreated(){markSceneTask(SCENE_TASK_TEMPLATE,SCENE_TASK_CUSTOM);}
export function markSceneCustomCreated(){markSceneTask(SCENE_TASK_CUSTOM,SCENE_TASK_TEMPLATE);}
export function showSceneTaskGuide(route){
 const pending=sessionStorage.getItem(SCENE_TASK_PENDING);
 if(!pending||!['scene-template-home','scene-created-home','scene-saved-home','scene-experienced','scenes'].includes(route))return;
 const phone=document.querySelector('#phone'),page=document.getElementById(route);if(!phone||!page||page.hidden||phone.querySelector('.first-device-guide,.scene-task-guide'))return;
 const target=page.querySelector(pending==='create'?'.scene-plus':'.scene-art-center');if(!target)return;
 const guide=document.createElement('div');guide.className='first-device-guide scene-task-guide';guide.setAttribute('role','dialog');guide.setAttribute('aria-modal','true');
 const message=pending==='create'?'试着创建一个专属场景吧～':'试试「安心入睡」场景吧～';guide.setAttribute('aria-label',message);
 guide.innerHTML=withIcons('<div class="first-device-guide-content"><p>'+message+'</p><img class="first-device-guide-underline" src="assets/home-guide-underline.svg" alt=""><button type="button">我知道了</button></div>');
 phone.append(guide);guide.querySelector('button').addEventListener('click',()=>{sessionStorage.removeItem(SCENE_TASK_PENDING);guide.remove();});
}
export function overallState(){return sessionStorage.getItem(BOUND)!=='1'?0:sceneGuideStage()===2?2:1;}
export function notePrototypeRoute(route){}
export function resolvePrototypeRoute(route){
 const state=overallState();
 if(route==='profile-64016')return 'cat-preview';
 if(route==='home'||route==='dashboard')return state>0?'dashboard':'home';
 if(route==='scenes'||route==='scenes-empty')return state>0?'scenes':'scenes-empty';
 if(route==='profile'||route==='profile-empty')return state>=1?'profile':'profile-empty';
 return route;
}
const originals=new WeakMap();
function readonly(scope,locked){if(!scope)return;scope.toggleAttribute('data-prototype-locked',locked);scope.querySelectorAll('a[href],button,input,textarea,select,[role="button"],[data-hotspot],[data-assistant-route]').forEach(el=>{if(locked){if(!originals.has(el))originals.set(el,{disabled:el.getAttribute('aria-disabled'),tabindex:el.getAttribute('tabindex')});el.setAttribute('aria-disabled','true');el.tabIndex=-1;}else if(originals.has(el)){const old=originals.get(el);for(const [attr,value]of [['aria-disabled',old.disabled],['tabindex',old.tabindex]]){if(value===null)el.removeAttribute(attr);else el.setAttribute(attr,value);}originals.delete(el);}});}
export function applyPrototypeState(){
 const state=overallState();
 const phone=document.querySelector('#phone');phone.dataset.overallState=String(state);
 phone.querySelectorAll('.screen').forEach(page=>{
  const id=page.id;
  const scene=id==='scenes'||id==='scenes-empty'||id.startsWith('scene-');
  const ai=id==='ai';
  const profile=id==='profile'||id==='profile-empty'||id.startsWith('profile-');
  page.toggleAttribute('data-prototype-locked', state===0&&(scene||profile||ai));
 });
 phone.querySelectorAll('.screen .bottom nav a').forEach(a=>{a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');});
}
const homeGuidePending='babycare-test:home-guide-pending';
const homeGuideSeen='babycare-test:home-guide-seen';
const homeGuideStep='babycare-test:home-guide-step';
let cancelHomeGuideReveal=()=>{};
const homeGuideChrome=`
  <div class="home-guide-chrome" aria-hidden="true">
    <img class="home-guide-time" src="assets/home-guide-status-time.svg" alt="">
    <img class="cellular" src="assets/home-guide-status-cellular.svg" alt="">
    <img class="wifi" src="assets/home-guide-status-wifi.svg" alt="">
    <img class="battery" src="assets/home-guide-status-battery-outline.svg" alt="">
    <img class="capacity" src="assets/home-guide-status-battery-fill.svg" alt="">
    <img class="cap" src="assets/home-guide-status-battery-cap.svg" alt="">
    <span class="home-guide-indicator"></span>
  </div>`;
const homeGuideHotspots=`
  ${homeGuideChrome}
  <span class="hotspot-marker home-guide-spot home-guide-cat-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-scenes-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-ai-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-profile-spot"></span>
  <img class="home-guide-mask" src="assets/home-guide-hotspots-mask.svg" alt="">
  <p id="home-guide-title">浅蓝色区域代表功能可点击</p>
  <img class="home-guide-arrow-card" src="assets/home-guide-hotspots-arrow-card.svg" alt="">
  <span class="home-guide-arrow-tabs"><img src="assets/home-guide-hotspots-arrow-tabs.svg" alt=""></span>
  <button class="home-guide-next" type="button" aria-label="继续新手引导"></button>`;
const homeGuideConnect=`
  ${homeGuideChrome}
  <img class="home-guide-mask" src="assets/home-guide-connect-mask.svg" alt="">
  <div class="home-guide-connect-copy">
    <p id="home-guide-title">点击卡片</p>
    <p id="home-guide-description">连接你的第一台智能设备</p>
  </div>
  <span class="home-guide-arrow-connect"><img src="assets/home-guide-connect-arrow.svg" alt=""></span>
  <button class="home-guide-bind" type="button" aria-label="连接 AI 智能玩具猫"></button>`;

export function showFirstDeviceGuide(route,onConnect,centerCatCard){
 const home=document.querySelector('#home');
 const phone=document.querySelector('#phone');
 const existing=phone.querySelector('.home-guide');
 const eligible=route==='home'&&overallState()===0&&
   sessionStorage.getItem(homeGuidePending)==='1'&&sessionStorage.getItem(homeGuideSeen)!=='1';
 if(!eligible){
  cancelHomeGuideReveal();
  if(existing){
   existing.remove();
   home.inert=false;
   delete home.dataset.guideArt;
  }
  return;
 }
 if(existing)return;
 const guide=document.createElement('div');
 guide.className='home-guide';
 guide.tabIndex=-1;
 guide.setAttribute('role','dialog');
 guide.setAttribute('aria-modal','true');
 guide.setAttribute('aria-labelledby','home-guide-title');
 home.querySelector('.scroll-content').scrollTop=0;
 guide.hidden=true;
 phone.append(guide);

 function showGuide(step){
  if(guide.hidden){
   home.querySelector('.scroll-content').scrollTop=0;
   centerCatCard();
  }
  home.dataset.guideArt=step;
  home.inert=true;
  guide.dataset.step=step;
  guide.hidden=false;
 }

 function showConnect(){
  showGuide('connect');
  guide.innerHTML=withIcons(homeGuideConnect);
  guide.setAttribute('aria-describedby','home-guide-description');
  const bind=guide.querySelector('button');
  bind.addEventListener('click',()=>{
   sessionStorage.setItem(homeGuideSeen,'1');
   sessionStorage.removeItem(homeGuidePending);
   sessionStorage.removeItem(homeGuideStep);
   guide.remove();
   home.inert=false;
   delete home.dataset.guideArt;
   onConnect();
  });
  bind.focus({preventScroll:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   home.querySelector('.device-card[data-device="cat"][data-position="0"]')?.animate(
    [{scale:'1'},{scale:'1.025',offset:.48},{scale:'1'}],
    {duration:360,easing:'ease-in-out'}
   );
  }
 }

 if(sessionStorage.getItem(homeGuideStep)==='connect')showConnect();
 else{
  guide.dataset.step='hotspots';
  guide.innerHTML=withIcons(homeGuideHotspots);
  const next=guide.querySelector('button');
  next.addEventListener('click',()=>{
   sessionStorage.setItem(homeGuideStep,'connect');
   showConnect();
  });
  function revealAfterPreview(){
   const timer=setTimeout(()=>{
    cancelHomeGuideReveal=()=>{};
    showGuide('hotspots');
    guide.focus({preventScroll:true});
   },500);
   cancelHomeGuideReveal=()=>clearTimeout(timer);
  }

  // Start the delay when the homepage is no longer covered by the loader.
  const startup=document.getElementById('media-startup');
  if(startup){
   const observer=new MutationObserver(()=>{
    if(startup.isConnected)return;
    observer.disconnect();
    revealAfterPreview();
   });
   observer.observe(startup.parentNode,{childList:true});
   cancelHomeGuideReveal=()=>observer.disconnect();
  }else revealAfterPreview();
 }
}
export function mountPrototypeState(){
 const phone=document.querySelector('#phone');
 if(sceneGuideStage()<2)sessionStorage.removeItem(EXPERIENCED);
 let toastTimer=0;const showConnectToast=(message='先回首页连接设备，其他功能马上解锁哦～')=>{let toast=phone.querySelector('.connect-device-toast');if(!toast){toast=document.createElement('div');toast.className='connect-device-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');phone.append(toast);}toast.textContent=message;toast.classList.remove('is-visible');void toast.offsetWidth;toast.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),3600);};
 const lockedPage=e=>{
  const page=e.target.closest('.screen[data-prototype-locked]');
  return page && !e.target.closest('.bottom nav, [data-prototype-back]') &&
    !(page.id==='ai' && e.target.closest('.close'));
 };
 const blockedControl=e=>lockedPage(e)&&e.target.closest('a,button,input,textarea,select,[role="button"],[data-hotspot],[data-assistant-route],[data-channel-route]');
 const preventLockedAction=e=>{
  e.preventDefault();
  e.stopImmediatePropagation();
  showConnectToast();
 };
 phone.addEventListener('pointerdown',e=>{if(blockedControl(e))e.stopPropagation();},true);
 phone.addEventListener('click',e=>{if(lockedPage(e))preventLockedAction(e);},true);
 phone.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&blockedControl(e))preventLockedAction(e);},true);
}
