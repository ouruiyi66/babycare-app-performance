import {artwork} from './embedded-art.js';
// Each main screen has its own bar, so carry the indicator position between them.
const tabRoutes={home:0,dashboard:0,'scenes-empty':1,scenes:1,'scene-template-home':1,'scene-created-home':1,'scene-saved-home':1,'scene-experienced':1,'profile-empty':3,profile:3};
const normal=['51dd4.svg','64626.svg','7c0b0.svg','bf386.svg'];
const selected=['5826d.svg','346af.svg',null,'29c87.svg'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let currentMotion=null;
function currentIndex(fallback){
 if(!currentMotion||currentMotion.to!==fallback)return fallback;
 const {animation,from,to}=currentMotion;
 const progress=animation.effect?.getComputedTiming().progress;
 return progress===null||progress===undefined?to:from+(to-from)*progress;
}
export function animateTabChange(from,to){
 const oldIndex=tabRoutes[from],newIndex=tabRoutes[to];
 if(oldIndex===undefined||newIndex===undefined||oldIndex===newIndex)return;
 const nav=document.querySelector(`#${to} .bottom nav`);
 if(!nav)return;
 const links=[...nav.querySelectorAll('a')];
 if(links.length!==4)return;
 const start=reduce.matches?newIndex:currentIndex(oldIndex);
 currentMotion?.animation.cancel();currentMotion=null;
 nav.querySelector('.tab-motion-pill')?.remove();
 nav.querySelectorAll('.tab-motion-icon').forEach(el=>el.remove());
 const pill=document.createElement('span');pill.className='tab-motion-pill';
 Object.assign(pill.style,{position:'absolute',top:`${links[newIndex].offsetTop}px`,left:`${links[newIndex].offsetLeft}px`,width:`${links[newIndex].offsetWidth}px`,height:`${links[newIndex].offsetHeight}px`,borderRadius:'40px',background:'#2f2f2f',pointerEvents:'none',zIndex:'0'});
 nav.insertBefore(pill,nav.firstChild);nav.classList.add('tab-motion-ready');
 const options={duration:340,easing:'cubic-bezier(.2,.75,.25,1)',fill:'both'};
 links.forEach((link,i)=>{
  link.style.position='relative';link.style.zIndex='1';
  const img=link.querySelector('img');if(!img)return;
  img.src=artwork('assets/'+normal[i]);
  if(!selected[i])return;
  const overlay=img.cloneNode();overlay.className='tab-motion-icon';overlay.src=artwork('assets/'+selected[i]);
  Object.assign(overlay.style,{position:'absolute',pointerEvents:'none'});link.append(overlay);
  const initial=Math.max(0,1-Math.abs(start-i)),final=i===newIndex?1:0;
  if(reduce.matches)overlay.style.opacity=String(final);
  else overlay.animate([{opacity:initial},{opacity:final}],options);
 });
 if(!reduce.matches){
  const interval=links[1].offsetLeft-links[0].offsetLeft;
  const animation=pill.animate([{transform:`translateX(${(start-newIndex)*interval}px)`},{transform:'translateX(0)'}],options);
  currentMotion={animation,from:start,to:newIndex};
 }
}
