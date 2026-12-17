import {artwork} from './embedded-art.js';
const im=(file,cls='',alt='')=>`<img loading="lazy" decoding="async" src="${artwork('assets/'+file)}" class="${cls}" alt="${alt}">`;
function nav(active){return `<footer class="bottom"><nav aria-label="主导航">${[['dashboard','首页','51dd4.svg'],['scenes','智能场景',active==='scenes'?'346af.svg':'64626.svg'],['ai','AI 频道','7c0b0.svg'],['profile','个人中心',active==='profile'?'29c87.svg':'bf386.svg']].map(([route,label,icon])=>`<a href="#${route}" aria-label="${label}" ${active===route?'class="selected" aria-current="page"':''}>${im(icon)}</a>`).join('')}</nav><div class="home-indicator"></div></footer>`;}
const tinyProducts=`<div class="scene-mini-products"><div class="scene-mini-camera">${im('115c6.svg')}<div>${im('0cbeb.png')}</div>${im('9a9c7.svg','mini-camera-mark')}</div><div class="scene-mini-dog">${im('115c6.svg')}${im('dcd52.png','mini-dog')}</div><div class="scene-mini-cat">${im('443d4.svg')}<div>${im('3fb59.webp')}</div></div></div>`;
const deviceStrip=`<div class="scene-device-strip"><div class="scene-strip-first"><div class="scene-mini-camera">${im('115c6.svg')}<div>${im('0cbeb.png')}</div>${im('9a9c7.svg','mini-camera-mark')}</div>${im('5e39e.svg','strip-dots')}${im('53293.svg','strip-arrow')}</div><div class="scene-mini-dog">${im('115c6.svg')}${im('dcd52.png','mini-dog')}</div><div class="strip-warmer">${im('115c6.svg')}${im('f8ed2.png','warmer-photo')}</div><div class="strip-seat-group"><div class="strip-seat">${im('115c6.svg')}<div>${im('34e02.png')}</div>${im('bb765.svg','seat-mini-mark')}</div>${im('5e39e.svg','strip-dots')}</div></div>`;
const sceneCopy={center:['安心入睡','睡前开启安抚与看护，陪宝宝慢慢进入...','152','sleep'],right:['安心外出准备','恒温水杯、智能婴儿车、便携小风扇已...','120','outing'],left:['舒适洗护时间','播放音乐，陪伴宝宝快乐洗护','192','wash']};
function updatedStrip(kind){
 if(kind==='sleep')return `<div class="updated-scene-strip updated-strip-sleep"><span class="updated-strip-start"><img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-sleep-monitor.png" alt="看护器">${im('5e39e.svg','updated-strip-dots')}${im('53293.svg','updated-strip-arrow')}</span><img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-sleep-cat.png" alt="AI玩具猫"><img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-sleep-warmer.png" alt="温奶器"><span class="updated-strip-end"><img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-sleep-seat.png" alt="安全座椅">${im('5e39e.svg','updated-strip-dots')}</span></div>`;
 const first=kind==='outing'?'seat':'monitor';
 return `<div class="updated-scene-strip updated-strip-${kind}"><img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-device-${first}.png" alt="${first==='seat'?'安全座椅':'看护器'}">${kind==='outing'?im('5e39e.svg','updated-strip-dots'):''}${im('53293.svg','updated-strip-arrow')}<img loading="lazy" decoding="async" class="updated-strip-device" src="assets/updated-device-cat.png" alt="AI玩具猫"></div>`;
}
function banner(side,file){const [title,description,users,kind]=sceneCopy[side];return `<article class="scene-banner scene-art-${side} ${side}"><div class="scene-banner-photo">${im(file,'',title)}</div><h2>${title}</h2><p>${description}</p><span class="scene-users">${users}人已使用</span>${updatedStrip(kind)}</article>`;}
export function mountTabScreens(){
 const scene=`<section id="scenes" class="screen" data-node-id="1:5816" aria-label="智能场景空状态" hidden><div class="tab-scroll"><div class="scenes-content">${im('scene-bg-source.png','tab-bg')}<h1 class="scenes-title">智能场景</h1><span class="scene-plus" aria-label="添加场景（展示）">${im('f029f.svg')}</span>${banner('left','8e289.webp')}${banner('right','bfdce.webp')}${banner('center','91b8e.png')}<div class="scene-page-indicator"></div><section class="my-scenes"><h2>我的场景</h2><div class="scene-empty-art">${im('ddbb5.svg','empty-shadow-one')}${im('60aaa.svg','empty-shadow-two')}${im('77804.svg','empty-bin')}${im('b62ec.svg','empty-bubble')}${im('2465d.svg','empty-plus-disc')}<span class="empty-plus"></span>${im('4f49a.svg','empty-bin-edge')}${im('2f5d2.svg','empty-bin-mark')}</div><p>点击右上角“+”<br>把常用的照护方式，变成一个场景吧</p></section></div></div>${nav('scenes')}</section>`;
 const profile=`<section id="profile" class="screen" data-node-id="1:5976" aria-label="个人中心默认状态" hidden><div class="tab-scroll"><div class="profile-content">${im('profile-bg-source.png','tab-bg')}<div class="profile-account"><div class="profile-avatar">${im('bee35.png','avatar-photo','小壳宝头像')}${im('130cb.svg','avatar-border')}<div class="member-badge">${im('16a8a.svg')}<span>黑卡</span>${im('eb0df.svg','badge-plus')}</div></div><div class="profile-identity"><h1>小壳宝${im('e52df.svg')}</h1><p>会员积分 <strong>69</strong><span>/ 500</span></p><div class="points-track"><span></span>${im('fe3e2.svg')}</div></div></div><span class="profile-notice" aria-label="通知（展示）">${im('28899.svg')}</span><div class="profile-membership">${im('membership-bg-source.png','member-background')}<div class="membership-title">${im('27359.svg')}${im('8b25b.svg')}</div><p>尊享专属权益，守护更进一步</p></div><section class="profile-stats" aria-label="个人数据">${[['2','我的宝宝'],['4','家庭成员'],['3','我的设备']].map(([n,t])=>`<div><strong>${n}</strong><span>${t}</span></div>`).join('')}</section><section class="profile-menu" aria-label="个人中心功能">${[['母婴好物','b0c8f.svg','bag'],['育儿交流','profile-chat-source.svg','chat'],['客服','319f6.svg','service'],['帮助Q&A','9d423.svg','help'],['意见反馈','2248d.svg','feedback'],['设置','44544.svg','settings']].map(([t,f,c])=>`<div class="profile-menu-row"><span class="menu-icon icon-${c}">${im(f)}</span><span>${t}</span>${im('0df10.svg','menu-chevron')}</div>`).join('')}</section></div></div>${nav('profile')}</section>`;
 document.querySelector('.status-bar').insertAdjacentHTML('beforebegin',scene+profile);
 // Keep the unbound tab fixtures separate so their Home links preserve binding state.
 for(const [source,id,nodeID] of [['scenes','scenes-empty','46:7716'],['profile','profile-empty','46:7876']]){
  const clone=document.getElementById(source).cloneNode(true);clone.id=id;clone.dataset.nodeId=nodeID;
  clone.querySelector('a[href="#dashboard"]').href='#home';
  clone.querySelector('a[href="#scenes"]').href='#scenes-empty';
  clone.querySelector('a[href="#profile"]').href='#profile-empty';
  clone.querySelectorAll('.profile-stats strong').forEach(el=>el.textContent='0');
  document.querySelector('.status-bar').before(clone);
 }
 const homeNav=document.querySelector('#home .bottom nav');
 homeNav.innerHTML=nav('dashboard').match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
 homeNav.querySelector('a[href="#dashboard"]').href='#home';
 homeNav.querySelector('a[href="#scenes"]').href='#scenes-empty';
 homeNav.querySelector('a[href="#profile"]').href='#profile-empty';
 homeNav.querySelector('a[aria-current] img').src=artwork('assets/5826d.svg');
 document.querySelector('#dashboard .bottom').outerHTML=nav('dashboard');
 // Dashboard's selected home icon uses its original light-on-dark source.
 document.querySelector('#dashboard .bottom a[aria-current] img').src=artwork('assets/5826d.svg');
 document.querySelectorAll('#scenes,#scenes-empty').forEach(mountSceneCarousel);
 document.querySelector('.preview-controls nav').insertAdjacentHTML('beforeend','<a href="#scenes">智能场景 · 空状态</a><a href="#profile">个人中心</a>');
}

export function mountSceneCarousel(page){
 const content=page.querySelector('.scenes-content'),cards=['left','center','right'].map(role=>content.querySelector(`.scene-art-${role}`));
 const carousel=document.createElement('div');carousel.className='scene-carousel';carousel.tabIndex=0;carousel.setAttribute('role','region');carousel.setAttribute('aria-label','场景卡片，左右滑动切换');
 const old=content.querySelector('.scene-carousel');content.append(carousel);cards.forEach(card=>{carousel.append(card);card.querySelectorAll('img').forEach(im=>im.draggable=false);});
 old?.remove();const indicator=page.querySelector('.scene-page-indicator');indicator.setAttribute('role','status');indicator.setAttribute('aria-live','polite');
 let position=1,selected=1,origin=null,frame=0;
 const step=10*Math.PI/180,radius=305/Math.sin(step),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 cards.forEach((card, i) => {
  card.style.left = '47px';
  card.style.top = '16px';
  card.setAttribute('aria-label', `场景卡片 ${i+1} / 3`);
 });
 function layout(){
  cards.forEach((card,i)=>{
   const d=((i-position+1.5)%3+3)%3-1.5,angle=d*step;
   const side=Math.abs(d)<.5?'center':d<0?'left':'right';
   if(!card.classList.contains(side)){card.classList.remove('left','center','right');card.classList.add(side);}
   Object.assign(card.style,{transform:`translate3d(${radius*Math.sin(angle)}px, ${radius*(1-Math.cos(angle))}px, 0) rotate(${angle}rad)`,zIndex:String(10-Math.round(Math.abs(d)*3))});

  });
  if (carousel.dataset.selected === String(selected)) return;
  carousel.dataset.selected=String(selected);indicator.setAttribute('aria-label',`场景卡片 ${selected+1} / 3`);indicator.style.setProperty('--scene-indicator-x',`${selected*5.5}px`);
 }
 function settle(target,instant=false){
  cancelAnimationFrame(frame);selected=((Math.round(target)%3)+3)%3;
  if(instant||reduced.matches){position=target;layout();return;}
  const start=position,started=performance.now();
  function tick(now){const t=Math.min((now-started)/280,1),eased=1-Math.pow(1-t,3);position=start+(target-start)*eased;layout();if(t<1)frame=requestAnimationFrame(tick);}
  frame=requestAnimationFrame(tick);
 }
 function move(delta,instant=false){settle(Math.round(position)+delta,instant);}
 carousel.addEventListener('pointerdown',e=>{if(e.button!==0)return;cancelAnimationFrame(frame);frame=0;carousel.dataset.dragged='false';origin={x:e.clientX,y:e.clientY,id:e.pointerId,axis:null,start:position,scale:carousel.getBoundingClientRect().width/375};});
 carousel.addEventListener('pointermove',e=>{if(!origin)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(!origin.axis&&Math.hypot(dx,dy)>8)origin.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';if(origin.axis==='x'){carousel.dataset.dragged='true';if (!carousel.hasPointerCapture(e.pointerId)) carousel.setPointerCapture(e.pointerId);
   position=origin.start-Math.max(-305,Math.min(305,dx/origin.scale))/305;
   if (!frame) frame=requestAnimationFrame(()=>{frame=0;layout();});}});
 function release(e){if(!origin)return;const dx=e.clientX-origin.x,axis=origin.axis,start=origin.start;origin=null;const target=axis==='x'&&Math.abs(dx)>35?Math.round(start)+(dx<0?1:-1):Math.round(start);settle(target);}
 carousel.addEventListener('pointerup',release);carousel.addEventListener('pointercancel',()=>{if(!origin)return;const target=Math.round(origin.start);origin=null;settle(target);});
 carousel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1,true);}});
 let wheelAt=0;carousel.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>10){e.preventDefault();if(performance.now()-wheelAt>350){wheelAt=performance.now();move(e.deltaX>0?1:-1);}}},{passive:false});
 layout();
}
