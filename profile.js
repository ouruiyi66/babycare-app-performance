import {withIcons} from './embedded-art.js';
import templates from './profile-templates.js?v=mobile-opt-1';
import {profileSpecs} from './profile-map.js?v=review-1203-r3';
const rootId='169:63076',catId='169:64016',byId=new Map(profileSpecs.map(s=>[s.id,s]));
const routeFor=id=>id===rootId?'profile':id===catId?'cat-preview':byId.has(id)?'profile-'+id.split(':')[1]:({'94:33407':'dashboard','94:33496':'scenes','94:33524':'ai'}[id]);
const babyList = 'profile-63201';
const addedBabyList = 'profile-63273';
const babyDetail = 'profile-63283';
const deleteBabyDialog = 'profile-63295';
const familyMembers = 'profile-63359';
const inviteDialog = 'profile-63463';
const inviteMethods = 'profile-63479';
const addedBabyKey = 'babycare-test:profile-added-baby';
const babySetupRoutes = new Set(['profile-63209', 'profile-63229', 'profile-63249', 'profile-63261']);
const hasAddedBaby = () => localStorage.getItem(addedBabyKey) === '1';

export function resolveProfileRoute(route) {
  if (babySetupRoutes.has(route)) return hasAddedBaby() ? addedBabyList : route;
  if (route === babyList || route === addedBabyList) return hasAddedBaby() ? addedBabyList : babyList;
  if (route === babyDetail || route === deleteBabyDialog) return hasAddedBaby() ? babyDetail : babyList;
  return route;
}

const node=(p,id)=>p.querySelector(`[data-node-id="${id}"]`);
function wire(el,route,label){el.dataset.profileRoute=route;el.dataset.hotspot='';el.setAttribute('role','button');el.setAttribute('aria-label',label);el.tabIndex=0;el.classList.add('profile-action');}
function normalize(root){root.querySelectorAll('p,h1,h2,h3').forEach(p=>p.style.margin='0');root.querySelectorAll('img').forEach(i=>i.draggable=false);root.querySelectorAll('[data-name="icon_24px/箭头"]').forEach(el=>{if(!/(?:size-|w-\[|h-\[)/.test(el.className)){el.style.width='24px';el.style.height='24px';el.style.transform='scaleX(-1)';}});root.querySelectorAll('[data-name]').forEach(el=>{if(/Status Bar|Home Indicator/.test(el.dataset.name))el.style.visibility='hidden';});root.querySelectorAll('[class~="bg-[red]"]').forEach(el=>el.remove());}
function layout(page,root,spec){
 const overlay=spec.children.some(c=>c.visible&&c.name==='Rectangle 346242081'),isHome=spec.id===rootId;
 for(const child of [...root.children]){const meta=spec.children.find(c=>c.id===child.dataset.nodeId);if(!meta)continue;
  if(meta.visible===false){child.hidden=true;continue;}
  if(meta.name==='顶部导航'||meta.name==='Top标题'){child.classList.add('profile-pinned-header');child.style.top='0';}
  if(meta.name==='底部固定操作区'){child.classList.add('profile-pinned-footer');child.style.top='auto';child.style.bottom='0';}
  if(meta.name==='我的背景'||meta.name==='背景-AI猫')child.classList.add('profile-background');
  if(!child.children.length&&!child.textContent.trim()&&!meta.name.startsWith('Rectangle')){child.style.pointerEvents='none';}
 }
 if(overlay){
  const dim=spec.children.find(c=>c.name==='Rectangle 346242081'),dimEl=node(page,dim.id);dimEl.style.zIndex='20';
  for(const c of root.children){const m=spec.children.find(r=>r.id===c.dataset.nodeId);if(!m)continue;if(m.id===dim.id)continue;if(m.b.y-spec.b.y>200)c.style.zIndex='30';else c.style.isolation='isolate';}
  return;
 }
 const rows=spec.children.filter(c=>c.visible&&!/顶部导航|Top标题|底部固定操作区|我的背景|背景-AI猫|^bottom$/.test(c.name)).filter(c=>{const el=node(page,c.id);return el&&(el.children.length||el.textContent.trim());});
 const footer=spec.children.find(c=>c.name==='底部固定操作区'),bottom=isHome?102:Math.min(102,footer?.b.height||34),top=isHome?0:88;
 const scroll=document.createElement('div'),plane=document.createElement('div'),origin=document.createElement('div');scroll.className='profile-scroll'+(isHome?' tab-scroll':'');scroll.setAttribute('aria-label',spec.name+'，可上下滚动');plane.className='profile-plane';origin.className='profile-origin';scroll.style.top=top+'px';scroll.style.bottom=bottom+'px';const end=Math.max(812-bottom,...rows.map(c=>c.b.y-spec.b.y+c.b.height));plane.style.height=(end-top+16)+'px';origin.style.top=-top+'px';rows.forEach(c=>origin.append(node(page,c.id)));plane.append(origin);scroll.append(plane);root.append(scroll);
}
const profileByRoute = new Map(profileSpecs.map(spec => [routeFor(spec.id), spec]));
profileByRoute.delete('cat-preview');
profileByRoute.delete(deleteBabyDialog);
const builtProfiles = new Set();
let profileFooter;

function renderBabyLimit(page) {
  const footer = node(page, '169:63282');
  const target = node(footer, 'I169:63282;404:9727');
  const add = document.createElement('button');
  add.type = 'button';
  add.disabled = true;
  add.className = 'profile-baby-limit-button';
  add.textContent = target.textContent.trim();
  target.replaceWith(add);

  const hint = document.createElement('p');
  hint.className = 'profile-baby-limit-note';
  hint.textContent = '最多可添加3个宝宝';
  footer.append(hint);
  footer.style.bottom = '4px';
}

export function activateProfilePage(route) {
  const spec = profileByRoute.get(route);
  if (!spec || builtProfiles.has(route)) return;
  const isHome=spec.id===rootId,page=isHome?document.getElementById('profile'):document.createElement('section');page.className='screen profile-page';page.id=routeFor(spec.id);page.hidden=true;page.dataset.nodeId=spec.id;page.setAttribute('aria-label',spec.name);page.innerHTML=withIcons(templates[spec.id.replace(':','-')]).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');const root=page.firstElementChild;root.classList.add('profile-root');normalize(root);
  if(isHome){node(page,'169:63200')?.remove();const art=node(page,'169:63114');art.replaceChildren();const bg=document.createElement('img');bg.src='assets/membership-bg-source.png';bg.alt='';Object.assign(bg.style,{position:'absolute',left:'0',top:'0',width:'343px',height:'88px'});art.append(bg);page.append(profileFooter);}
  if(spec.id==='169:63273') {
   const avatar=node(page,'52:9999');
   if(avatar){const image=document.createElement('img');image.src='data:image/png;base64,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';image.alt='宝宝头像';Object.assign(image.style,{display:'block',width:'100%',height:'100%',objectFit:'cover'});avatar.replaceChildren(image);}
  }
  if(spec.id==='169:63523')node(page,'169:63554')?.remove();
  if(page.id===babyDetail){page.querySelectorAll('[data-node-id="52:9999"]').forEach(el=>{const inner=el.querySelector('[data-node-id="52:10000"]');if(!inner)return;const size=el.className.includes('size-[46px]')?46:32;Object.assign(inner.style,{display:'block',position:'absolute',left:'0',top:'0',width:'40px',height:'40px',transform:`scale(${size/40})`,transformOrigin:'top left'});});}
  if(page.id===babyDetail)node(page,'169:63285').remove();
  layout(page,root,spec);
  if(page.id===addedBabyList)renderBabyLimit(page);
  page.querySelectorAll('.profile-pinned-header [data-name="icon_24px/箭头"]').forEach(arrow=>{const image=arrow.querySelector('img');if(image)image.src='assets/dfd2c.svg';arrow.style.transform='scaleX(-1)';if(arrow.parentElement?.classList.contains('-scale-y-100'))arrow.parentElement.style.transform='none';});
  for(const link of spec.links){
   // The shared back button covers the arrow. Its wider layout column is decorative.
   if(page.id===babyList && link.id==='I169:63202;3645:78431'){
    node(page,link.id)?.classList.remove('cursor-pointer');
    continue;
   }
   if(isHome&&link.id.startsWith('I169:63200;'))continue;const dest=link.reactions.flatMap(r=>r.actions||[r.action]).find(a=>a?.destinationId)?.destinationId,route=routeFor(dest);if(!route||route===deleteBabyDialog)continue;let target=node(page,link.id);if(!target&&link.name==='page_textarea')target=node(page,'52:26152');if(!target){target=document.createElement('div');target.className='profile-hit';Object.assign(target.style,{left:link.b.x-spec.b.x+'px',top:link.b.y-spec.b.y+'px',width:link.b.width+'px',height:link.b.height+'px'});page.append(target);}const targetSpec=byId.get(dest);wire(target,route,link.name==='page_textarea'?'填写详细描述':targetSpec?.name||'返回');}
  if (page.id === inviteDialog) {
    const cancel = page.querySelector('[id="node-1_52"]');
    wire(cancel, familyMembers, '取消');
    cancel.dataset.overlayDismiss = '';
  }
  if(spec.id==='169:63523')node(page,'169:63525')?.setAttribute('aria-label','打开智能玩具猫详情');
   if (!isHome) document.querySelector('.status-bar').before(page);
  builtProfiles.add(route);
}

export function mountProfile(){
 profileFooter = document.querySelector('#profile .bottom').cloneNode(true);
 const phone = document.querySelector('#phone');
 phone.addEventListener('click', event => {
   const target = event.target.closest('[data-profile-route]');
   if (!target || event.defaultPrevented || target.closest('[inert]') || target.getAttribute('aria-disabled') === 'true') return;
   const from = target.closest('.profile-page')?.id;
   const to = target.dataset.profileRoute;
   if (from === inviteDialog && to === inviteMethods) {
     // Browser Back should return to the family that opened the confirmation.
     location.replace('#' + to);
     return;
   }
   if (from === 'profile-63261' && to === addedBabyList) localStorage.setItem(addedBabyKey, '1');
   location.hash = to;
 });
 phone.addEventListener('keydown',e=>{if([' ','Enter'].includes(e.key)&&e.target.matches('[data-profile-route]')){e.preventDefault();e.target.click();}});
}
export function enterProfile(route){
 if(route==='profile'){
  node(document.getElementById('profile'),'I169:63150;1089:37323').textContent=hasAddedBaby()?'3':'2';
  return;
 }
 if(!route.startsWith('profile-')||route==='profile-empty')return;
 document.getElementById(route)?.querySelector('.profile-scroll')?.scrollTo(0,0);
}

export function transitionProfileScreens(from,to,swap){
 if((from==='profile-63209'&&to==='profile-63229')||(from==='profile-63249'&&to==='profile-63261')||(['profile-63331','profile-63344'].includes(from)&&['profile-63331','profile-63344'].includes(to))){swap();return true;}
 if(from===to||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 const source=profileSpecs.find(s=>routeFor(s.id)===from),target=profileSpecs.find(s=>routeFor(s.id)===to);if(!source||!target)return false;
 const action=source.links.flatMap(l=>l.reactions).flatMap(r=>r.actions||[r.action]).find(a=>routeFor(a?.destinationId)===to&&a?.transition);if(!action)return false;
 const duration=Math.round(action.transition.duration*1000),old=document.getElementById(from),ghost=old.cloneNode(true);ghost.id='profile-transition-ghost';ghost.className='profile-page profile-transition-ghost';ghost.hidden=false;ghost.inert=true;ghost.setAttribute('aria-hidden','true');document.querySelector('#profile-transition-ghost')?.remove();document.querySelector('#phone').append(ghost);const before=old.querySelectorAll('*'),after=ghost.querySelectorAll('*');before.forEach((e,i)=>{if(e.scrollTop)after[i].scrollTop=e.scrollTop;});swap();
 const page=document.getElementById(to),drawer=target.children.find(c=>c.visible&&(/抽屉|是否替换设备/.test(c.name)));if(drawer)node(page,drawer.id)?.animate([{translate:'0 36px',opacity:0},{translate:'0 0',opacity:1}],{duration,easing:'ease-out'});
 const fade=ghost.animate([{opacity:1},{opacity:0}],{duration,easing:'ease-out'});fade.finished.finally(()=>ghost.remove());return true;
}
