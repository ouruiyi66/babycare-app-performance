import {withIcons} from './embedded-art.js';
const BOUND='prototype-cat-bound',EXPERIENCED='scene-channel-complete';
const SCENE_STAGE='babycare-test:scene-guide-stage',SCENE_GUIDE_PENDING='babycare-test:scene-completion-guide-pending';
export function sceneGuideStage(){const template=localStorage.getItem('babycare-test:scene-task-template')==='1',custom=localStorage.getItem('babycare-test:scene-task-custom')==='1';if(template&&custom)return 2;return template||localStorage.getItem(SCENE_STAGE)==='1'?1:0;}
const SCENE_TASK_TEMPLATE='babycare-test:scene-task-template',SCENE_TASK_CUSTOM='babycare-test:scene-task-custom',SCENE_TASK_PENDING='babycare-test:scene-task-guide-pending';
function sceneTaskDone(key){if(localStorage.getItem(key)==='1')return true;const stage=sceneGuideStage();return stage===2||(key===SCENE_TASK_TEMPLATE&&stage===1);}
function markSceneTask(key,other){
 if(sceneTaskDone(key))return;
 const otherDone=sceneTaskDone(other);localStorage.setItem(key,'1');
 if(otherDone){localStorage.setItem(other,'1');localStorage.setItem(SCENE_STAGE,'2');sessionStorage.setItem(EXPERIENCED,'1');sessionStorage.removeItem(SCENE_TASK_PENDING);sessionStorage.setItem(SCENE_GUIDE_PENDING,'1');}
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
const homeGuideHotspots=`
  <img class="home-guide-mask" src="assets/home-guide-hotspots-mask.svg" alt="">
  <span class="hotspot-marker home-guide-spot home-guide-cat-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-scenes-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-ai-spot"></span>
  <span class="hotspot-marker home-guide-spot home-guide-profile-spot"></span>
  <p id="home-guide-title">浅蓝色区域代表功能可点击</p>
  <img class="home-guide-arrow-card" src="assets/home-guide-hotspots-arrow-card.svg" alt="">
  <img class="home-guide-arrow-tabs" src="assets/home-guide-hotspots-arrow-tabs.svg" alt="">
  <button class="home-guide-next" type="button" aria-label="继续新手引导"></button>`;
const homeGuideConnect=`
  <img class="home-guide-mask" src="assets/home-guide-connect-mask.svg" alt="">
  <p id="home-guide-title">连接第一台设备</p>
  <p id="home-guide-description">开启设备控制与智能场景体验</p>
  <img class="home-guide-underline" src="assets/home-guide-connect-underline.svg" alt="">
  <img class="home-guide-sparkle" src="assets/home-guide-connect-sparkle.svg" alt="">
  <img class="home-guide-arrow-connect" src="assets/home-guide-connect-arrow.svg" alt="">
  <button class="home-guide-bind" type="button" aria-label="连接 AI 智能玩具猫"></button>`;

export function showFirstDeviceGuide(route,onConnect){
 const home=document.querySelector('#home');
 const phone=document.querySelector('#phone');
 const existing=phone.querySelector('.home-guide');
 const eligible=route==='home'&&overallState()===0&&
   sessionStorage.getItem(homeGuidePending)==='1'&&sessionStorage.getItem(homeGuideSeen)!=='1';
 if(!eligible){
  if(existing){existing.remove();home.inert=false;}
  return;
 }
 if(existing)return;
 const guide=document.createElement('div');
 guide.className='home-guide';
 guide.setAttribute('role','dialog');
 guide.setAttribute('aria-modal','true');
 guide.setAttribute('aria-labelledby','home-guide-title');
 home.querySelector('.scroll-content').scrollTop=0;
 home.inert=true;
 phone.append(guide);

 function showConnect(){
  guide.dataset.step='connect';
  guide.innerHTML=withIcons(homeGuideConnect);
  guide.setAttribute('aria-describedby','home-guide-description');
  const bind=guide.querySelector('button');
  bind.addEventListener('click',()=>{
   sessionStorage.setItem(homeGuideSeen,'1');
   sessionStorage.removeItem(homeGuidePending);
   sessionStorage.removeItem(homeGuideStep);
   guide.remove();
   home.inert=false;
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
  next.focus({preventScroll:true});
 }
}
export function showSceneCompletionGuide(route){
 if(!route||route.endsWith('-toast')||sessionStorage.getItem(SCENE_GUIDE_PENDING)!=='1')return;
 const phone=document.querySelector('#phone');if(!phone||phone.querySelector('.first-device-guide'))return;
 const guide=document.createElement('div');guide.className='first-device-guide';guide.setAttribute('role','dialog');guide.setAttribute('aria-modal','true');guide.setAttribute('aria-label','探索更多功能');
 guide.innerHTML=withIcons('<div class="first-device-guide-content"><p>试着和AI助手聊一聊，<br>或前往「我的」看看吧</p><img class="first-device-guide-underline" src="assets/home-guide-underline.svg" alt=""><button type="button">我知道了</button></div>');
 phone.append(guide);guide.querySelector('button').addEventListener('click',()=>{sessionStorage.removeItem(SCENE_GUIDE_PENDING);guide.remove();});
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
