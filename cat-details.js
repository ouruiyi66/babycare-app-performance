import {artwork,withIcons} from './embedded-art.js';
import templates from './detail-templates.js?v=mobile-opt-1';
const names={ 'cat-entry':'AI玩具猫详情首次进入','cat-detail':'AI玩具猫详情','cat-end':'AI玩具猫详情已回应','cat-preview':'AI玩具猫详情预览','cat-upgrade':'成长升级弹窗','cat-diary':'心情日记今日','cat-pet':'摸一摸回应','cat-calendar':'心情日记日期选择','cat-history':'心情日记历史记录','cat-growth':'Ta的成长档案','cat-personality':'性格变化总览','cat-share':'分享成长档案'};
const catOverviewRoutes=['cat-entry','cat-detail','cat-end','cat-preview'];
const specs={
 'cat-entry':['32:2261',1175,'32:2296','dashboard'],
 'cat-detail':['32:2123',1175,'32:2159','dashboard'],
 'cat-end':['32:2123',1142,'32:2159','dashboard'],
 'cat-diary':['32:2885',1400,'32:3141','cat-detail'],
 'cat-pet':['32:2399',1400,'32:2606','cat-end'],
 'cat-history':['32:3142',1400,'32:3345','cat-end'],
 'cat-growth':['32:3346',1338,'32:3544','cat-end'],
};
const node=(parent,id)=>parent.querySelector(`[data-node-id="${id}"]`);
function updateGrowthName(root) {
 const name=sessionStorage.getItem('babycare-test:cat-name')||'松果';
 root.querySelectorAll('[data-node-id="32:3369"], [data-node-id="32:4193"]').forEach(el=>{el.textContent=name;});
 root.querySelectorAll('[data-node-id="32:3542"] span:first-child').forEach(el=>{el.textContent=`${name}在听到你叫Ta时，更常`;});
}
const petMotionDurations={look:5088,pet:5547};
let catIntroTimer=0;
let petMotionSerial=0,pendingPetResponse=false;
const petMotionLoading=new Map(),petMotionStates=new Map();
const petMotionURL=kind=>kind==='look'?'assets/cat-idle-look-mobile-v3.webp':'assets/cat-pet-smile-mobile-v3.webp';
const isCatPreviewHash=hash=>hash==='#cat-preview'||hash==='#profile-64016';
function isActiveCatPage(page){
 return !page.hidden&&(location.hash==='#'+page.id||(page.id==='cat-preview'&&isCatPreviewHash(location.hash)));
}
function preparePetMotion(index='pet'){
 if(!petMotionLoading.has(index)){const task=fetch(petMotionURL(index)).then(response=>{if(!response.ok)throw new Error('pet motion unavailable');return response.blob();}).catch(()=>{petMotionLoading.delete(index);throw new Error('pet motion unavailable');});petMotionLoading.set(index,task);}
 return petMotionLoading.get(index);
}
function stopPetMotion(page){const state=petMotionStates.get(page);if(!state)return;clearTimeout(state.timer);clearTimeout(state.noticeTimer);clearTimeout(state.bubbleTimer);state.bubbles?.forEach(el=>el.classList.remove('cat-bubble-faded'));state.notice?.remove();state.nextImage?.remove();state.image?.remove();if(state.objectURL)URL.revokeObjectURL(state.objectURL);if(state.original)state.original.style.visibility=state.visibility;petMotionStates.delete(page);}
function playPetMotion(page,kind='pet',hideBubbles=false,onComplete=null){
 clearTimeout(catIntroTimer);
 if(!page)return;stopPetMotion(page);const cat=node(page,page.id==='cat-entry'?'32:2384':'32:2247'),original=cat?.querySelector('.cat-motion-idle')||cat?.querySelector('img');if(!cat||!original)return;
 const bubbleIds=page.id==='cat-entry'?['32:2392','32:2394','32:2395','32:2396','32:2397']:['32:2255','32:2257','32:2258','32:2259','32:2260'];
 const bubbles=bubbleIds.map(id=>node(page,id)).filter(Boolean);if(hideBubbles)bubbles.forEach(el=>{el.classList.add('cat-bubble-transition','cat-bubble-faded');});
 const state={original,visibility:original.style.visibility,image:null,nextImage:null,timer:null,bubbleTimer:null,bubbles,notice:null,noticeTimer:null};petMotionStates.set(page,state);
 const isCurrent=()=>petMotionStates.get(page)===state&&isActiveCatPage(page);
 const clearNotice=()=>{clearTimeout(state.noticeTimer);state.notice?.remove();state.notice=null;};
 const showNoticeLater=()=>{clearNotice();state.noticeTimer=setTimeout(()=>{if(!isCurrent())return;const notice=document.createElement('span');state.notice=notice;notice.textContent='小猫正在准备动作…';notice.setAttribute('role','status');Object.assign(notice.style,{position:'absolute',left:'50%',bottom:'8px',transform:'translateX(-50%)',padding:'7px 12px',borderRadius:'16px',background:'rgba(45,45,45,.78)',color:'#fff',font:'12px/18px "PingFang SC",sans-serif',whiteSpace:'nowrap',pointerEvents:'none',zIndex:'3'});cat.append(notice);},500);};
 
 const showPart=index=>{
  if(!isCurrent())return;
  preparePetMotion(kind).then(blob=>{
   if(!isCurrent())return;
   const image=document.createElement('img');state.nextImage=image;image.alt='';image.draggable=false;image.className='cat-pet-motion';
   Object.assign(image.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'contain',maxWidth:'none',pointerEvents:'none',visibility:'hidden',transform:'translate(7%,-6%) scale(.96)',transformOrigin:'50% 100%'});
   image.onload=()=>{if(!isCurrent()){image.remove();return;}clearNotice();original.style.visibility='hidden';state.image?.remove();image.style.visibility='visible';state.image=image;state.nextImage=null;state.bubbleTimer=setTimeout(()=>{if(isCurrent())bubbles.forEach(el=>el.classList.remove('cat-bubble-faded'));},Math.max(0,petMotionDurations[kind]-900));state.timer=setTimeout(()=>{stopPetMotion(page);onComplete?.();},petMotionDurations[kind]);};
   image.onerror=()=>{const current=isCurrent();stopPetMotion(page);if(current)onComplete?.();};cat.append(image);state.objectURL=URL.createObjectURL(blob);image.src=state.objectURL;
  }).catch(()=>{if(petMotionStates.get(page)===state){const current=isCurrent();stopPetMotion(page);if(current)onComplete?.();}});
 };
 showPart(0);
}
function action(el,target,label){
 if(!el)throw Error(`Missing detail action: ${label}`);
 el.style.pointerEvents='auto';el.dataset.detailRoute=target;el.setAttribute('data-hotspot','');el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',label);el.classList.add('detail-action');
}
function normalize(root){
 root.querySelectorAll('div:empty').forEach(el=>{el.style.pointerEvents='none';});
 root.querySelectorAll('[data-name]').forEach(el=>{
  const name=el.getAttribute('data-name');
  if(name.includes('Status Bar'))el.style.visibility='hidden';
  if(name.includes('Home Indicator'))el.style.visibility='hidden';
 });
 root.querySelectorAll('.cursor-pointer').forEach(el=>el.classList.remove('cursor-pointer'));
 root.querySelectorAll('img').forEach(el=>{el.draggable=false;});
}
function applyCatArt(content){
 const art=(id,src)=>{const el=node(content,id);if(!el)return;const image=document.createElement('img');image.src=src.startsWith('data:')?src:`assets/${src}`;image.alt='';image.draggable=false;Object.assign(image.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'contain',maxWidth:'none'});el.replaceChildren(image);};
 for(const id of ['32:2170','32:2307'])art(id,'cat-new-avatar.png');
 for(const id of ['32:3012','32:2519'])art(id,'cat-new-diary.png');
 art('32:3364','cat-new-growth.png');art('32:3395','cat-new-growth-head.png');art('32:3537','cat-new-weekly.png');
 art('32:1929','cat-new-growth-head.png');art('32:3834','cat-new-growth.png');art('32:4190','cat-new-growth.png');art('32:4476',/* cat upgrade artwork */'cat-upgrade-user.png');
 for(const id of ['32:2247','32:2384']){const el=node(content,id);if(!el)continue;art(id,'cat-new-main.png');Object.assign(el.style,{left:'48px',top:'240px',width:'280px',height:'400px'});}
 const bubbles=[
  [['32:2255','32:2392'],67,192,'得瑟',1],
  [['32:2256','32:2393'],226,231.0946,'摸摸头',5],
  [['32:2259','32:2396'],19.7247,381,'碎碎念',2],
  [['32:2258','32:2395'],40,561,'走路',4],
  [['32:2257','32:2394'],290.4063,465.089,'摇尾巴',3],
  [['32:2260','32:2397'],211.9219,597,'···',null],
 ];
 for(const [index,[ids,x,y,label,icon]] of bubbles.entries())for(const id of ids){const el=node(content,id);if(!el)continue;
  el.classList.add('cat-bubble-float');el.style.animationDelay=`${-index*.7}s`;
  Object.assign(el.style,{left:`${x}px`,top:`${y}px`,width:'68px',height:'90px',filter:'drop-shadow(0 4px 12px #d9d2c24d)'});
  const bg=document.createElement('img');bg.src=artwork('assets/cat-bubble-0.svg');bg.alt='';Object.assign(bg.style,{position:'absolute',inset:'0',width:'68px',height:'90px',pointerEvents:'none'});
  const body=document.createElement('div');Object.assign(body.style,{position:'absolute',left:'16px',top:'22px',width:'36px',display:'flex',flexDirection:'column',alignItems:'center',gap:'8px'});
  if(icon!==null){const graphic=document.createElement('img');graphic.src=artwork(`assets/cat-bubble-${icon}.svg`);graphic.alt='';Object.assign(graphic.style,{width:'28px',height:'28px'});body.append(graphic);}
  else Object.assign(body.style,{height:'54px',justifyContent:'center'});
  const text=document.createElement('span');text.textContent=label;Object.assign(text.style,{color:'#666',font:icon===null?'500 18px/1.4 "PingFang SC",sans-serif':'400 12px/18px "PingFang SC",sans-serif',textAlign:'center',whiteSpace:'nowrap'});body.append(text);el.replaceChildren(bg,body);
 }
}
function base(id,height){
 const content=document.createElement('div');content.className='detail-content';content.style.height=`${height}px`;content.innerHTML=withIcons(templates[id]).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');normalize(content);applyCatArt(content);return content;
}
function section(route,source){const page=document.createElement('section');page.id=route;page.className='screen detail-page';page.hidden=true;page.setAttribute('aria-label',names[route]);page.dataset.nodeId=source;return page;}
const indicator=()=>{const el=document.createElement('div');el.className='home-indicator detail-home-indicator';return el;};
function page(route){
 const readOnly=route==='cat-preview',isOverview=catOverviewRoutes.includes(route);
 const [id,height,headerID,back]=specs[readOnly?'cat-detail':route],page=section(route,id),scroll=document.createElement('div');scroll.className='detail-scroll';scroll.setAttribute('aria-label',names[route]+'可滚动内容');scroll.tabIndex=0;
 const content=base(id,height);if(isOverview){const stageId=route==='cat-entry'?'I32:2271;930:19589':'I32:2133;930:19589';const stage=node(content,stageId);const syncStage=()=>{if(stage)stage.textContent=sessionStorage.getItem('babycare-test:cat-upgrade-seen')==='1'?'成年期':'幼年期';};syncStage();addEventListener('hashchange',()=>{if(location.hash==='#'+route)syncStage();});}if(route==='cat-growth'){const stage=node(content,'I32:3379;930:19589');if(stage)stage.textContent='成年期';const progress=node(content,'32:3394'),head=node(content,'32:3395');if(progress)progress.style.width='309px';if(head)head.style.marginLeft='273px';const adult=node(content,'32:3408');if(adult){const sides=adult.querySelectorAll('img');if(sides[0])sides[0].src='assets/708e9.svg';if(sides[1])sides[1].src='assets/4d0c1.svg';const bg=node(adult,'I32:3408;930:19586'),label=node(adult,'I32:3408;930:19589');if(bg)bg.style.background='rgba(229,222,209,.5)';if(label)label.style.color='#7b685a';}}scroll.append(content);page.append(scroll);
 const header=node(content,headerID);header.classList.add('detail-header');page.append(header);
 if(isOverview){const title=header.querySelector('[data-name="Top标题"] p');const update=()=>{if(title)title.textContent=sessionStorage.getItem('babycare-test:cat-name')||'松果';};update();addEventListener('hashchange',()=>{if(location.hash==='#'+route)update();});}
 if(isOverview||['cat-diary','cat-pet','cat-history','cat-growth'].includes(route)){page.classList.add('cat-device-detail');const updateHeader=()=>page.classList.toggle('is-scrolled',scroll.scrollTop>0);scroll.addEventListener('scroll',updateHeader,{passive:true});updateHeader();}
 const backTarget=header.querySelector('[data-name="icon_24px/箭头"]');
 if(readOnly)action(backTarget,'profile-63523','返回我的设备');
 else if(back)action(backTarget,back,back==='dashboard'?'返回设备首页':'返回猫详情');
 backTarget.classList.add('detail-back-icon');const backImage=backTarget.querySelector('img');if(backImage)backImage.src=artwork('assets/dfd2c.svg');const backParent=backTarget.parentElement;if(backParent?.classList.contains('-scale-y-100'))backParent.style.transform='none';
 page.append(indicator());
 if(readOnly){
  page.addEventListener('click',event=>{
   if(backTarget.contains(event.target)||event.target.closest('[data-prototype-back]'))return;
   event.preventDefault();
   event.stopPropagation();
  });
  return page;
 }
 if(route==='cat-entry'||route==='cat-detail'||route==='cat-end'){
  if(route==='cat-end'||route==='cat-detail'){
   action(node(page,'32:2127'),'cat-growth','查看成长阶段');
   action(node(page,'32:2160'),'cat-growth','查看成长档案');
  } else { action(node(page,'32:2265'),'cat-growth','查看成长阶段'); action(node(page,'32:2297'),'cat-growth','查看成长档案'); }
  const diaryHit=document.createElement('button');diaryHit.type='button';diaryHit.className='detail-diary-hit';diaryHit.dataset.sourceNodeId='32:2225';content.append(diaryHit);action(diaryHit,route==='cat-end'?'cat-pet':'cat-diary','查看Ta的心情日记');
  if(route!=='cat-end'){const pet=document.createElement('button');pet.type='button';pet.className='detail-pet-hit';content.append(pet);action(pet,'cat-end','摸一摸Ta');}
  const head=node(content,route==='cat-entry'?'32:2393':'32:2256');if(head){head.dataset.hotspot='';head.setAttribute('role','button');head.tabIndex=0;head.setAttribute('aria-label','摸摸头');const play=()=>playPetMotion(page,'pet',true);head.addEventListener('click',play);head.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play();}});}
  if(route==='cat-end'){
   page.dataset.nodeId='46:8640';node(page,'32:2124').style.height='1142px';
   node(page,'32:2241').remove();
   const reply=document.createElement('div');reply.className='detail-end-reply';reply.innerHTML='<span class="detail-end-responded" data-node-id="46:8992">已回应</span><img class="detail-end-paws" src="assets/detail-end-paws.svg" alt=""><span class="detail-end-bubble" data-node-id="46:9004">你的摸摸，MI 收到啦～</span>';content.append(reply);
  }
 }
 if(route==='cat-diary')action(node(page,'32:3009'),'cat-pet','摸一摸Ta');
 if(route==='cat-pet')action(node(page,'32:2490'),'cat-calendar','选择日记日期');
 if(route==='cat-history'){
  const historyLayout=node(content,'32:3230');new ResizeObserver(()=>{if(!page.hidden)content.style.height=(historyLayout.offsetTop+historyLayout.offsetHeight+24)+'px';}).observe(historyLayout);
  action(node(page,'32:3237'),'cat-pet','回到今天');
  action(node(page,'32:3247'),'cat-pet','查看今天日记');
 }
 if(route==='cat-growth'){
  const update=()=>updateGrowthName(page);update();addEventListener('hashchange',()=>{if(location.hash==='#cat-growth')update();});
  action(node(page,'32:3427'),'cat-personality','查看性格变化总览');
  action(node(page,'I32:3544;3645:78479'),'cat-share','分享成长档案');
 }
 return page;
}
function modal(route,source,underlay,overlay,rect){
 const page=section(route,source),back=base(underlay,812);back.classList.add('detail-underlay');back.inert=true;page.append(back);
 const dim=document.createElement('div');dim.className='detail-modal-dim';page.append(dim);
 const panel=document.createElement('div');panel.className='detail-modal-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',names[route]);
 if(rect)Object.assign(panel.style,{left:`${rect[0]}px`,top:`${rect[1]}px`,width:`${rect[2]}px`,height:`${rect[3]}px`});
 panel.innerHTML=withIcons(templates[overlay]).replace(/<img\b(?![^>]*\bloading\s*=)/gi,'<img loading="lazy" decoding="async"');normalize(panel);applyCatArt(panel);page.append(panel,indicator());return page;
}
export function mountCatDetails(){
 const fragment=document.createDocumentFragment();
 for(const route of [...Object.keys(specs),'cat-preview'])fragment.append(page(route));
 const upgrade=modal('cat-upgrade','32:4254','32:2261','32:4392');
 const updateUpgradeTitle=()=>{const title=node(upgrade,'32:4466');if(title)title.textContent=`一眨眼，${sessionStorage.getItem('babycare-test:cat-name')||'松果'}成年啦！`;};
 updateUpgradeTitle();addEventListener('hashchange',()=>{if(location.hash==='#cat-upgrade')updateUpgradeTitle();});
 action(node(upgrade,'I32:4475;3581:73311'),'cat-detail','继续陪伴Ta');fragment.append(upgrade);
 const calendar=modal('cat-calendar','32:2607','32:2399','32:2816',[32,174,311,464]);
 const confirm=node(calendar,'I32:2884;3581:73324');action(confirm,'cat-pet','确认日记日期');
 const day4=node(calendar,'32:2853'),day5=node(calendar,'32:2854');const chooseDay=day=>{calendar.dataset.selectedDay=day;const mood=day4.querySelector('img');if(mood)mood.src=day==='4'?'assets/3bf81.svg':'assets/38795.svg';confirm.dataset.detailRoute=day==='4'?'cat-history':'cat-pet';day4.setAttribute('aria-pressed',String(day==='4'));day5.setAttribute('aria-pressed',String(day==='5'));};
 for(const [el,day] of [[day4,'4'],[day5,'5']]){el.setAttribute('role','button');el.tabIndex=0;el.dataset.hotspot='';el.setAttribute('aria-label',day==='4'?'选择8月4日':'选择今天8月5日');el.addEventListener('click',()=>chooseDay(day));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();chooseDay(day);}});}
 chooseDay('5');addEventListener('hashchange',()=>{if(location.hash==='#cat-calendar')chooseDay('5');});fragment.append(calendar);
 const personality=modal('cat-personality','32:3550','32:3346','32:3752');
 const close=document.createElement('button');close.type='button';close.className='personality-close';close.innerHTML='<img src="assets/detail-modal-close.svg" alt="">';action(close,'cat-growth','关闭性格变化总览');personality.append(close);fragment.append(personality);
 const share=modal('cat-share','32:3881','32:3346','32:4083');const shareStage=node(share,'I32:4203;3817:62827');if(shareStage)shareStage.textContent='成年期';const shareBaseStage=node(share,'I32:3379;930:19589');if(shareBaseStage)shareBaseStage.textContent='成年期';action(share.querySelector('.detail-modal-panel [data-name="icon_32px/叉"]'),'cat-growth','关闭分享弹窗');fragment.append(share);
 const updateGrowthModals=()=>{updateGrowthName(personality);updateGrowthName(share);};updateGrowthModals();addEventListener('hashchange',()=>{if(['#cat-personality','#cat-share'].includes(location.hash))updateGrowthModals();});
 document.querySelector('.status-bar').before(fragment);
 for(const route of catOverviewRoutes){
  const page=document.getElementById(route),cat=node(page,route==='cat-entry'?'32:2384':'32:2247'),original=cat?.querySelector('img');
  if(!cat||!original)continue;
  const idle=document.createElement('img');idle.className='cat-motion-idle';idle.loading='lazy';idle.decoding='async';idle.alt='';idle.draggable=false;
  Object.assign(idle.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'contain',maxWidth:'none',pointerEvents:'none',visibility:'hidden',transform:'translate(7%,-6%) scale(.96)',transformOrigin:'50% 100%'});
  idle.onload=()=>{original.style.visibility='hidden';idle.style.visibility=petMotionStates.has(page)?'hidden':'visible';};
  idle.src='assets/cat-motion-idle-smooth-v2.webp';
  cat.append(idle);
 }

 document.querySelector('.preview-controls nav')?.insertAdjacentHTML('beforeend','<a href="#cat-entry">AI玩具猫详情</a>');
}
function showCatHeadGuide(page){
 if(!page||page.hidden||location.hash!==`#${page.id}`||sessionStorage.getItem('babycare-test:cat-head-guide-seen')==='1')return;
 const head=node(page,page.id==='cat-entry'?'32:2393':'32:2256'),phone=document.querySelector('#phone');if(!head||!phone)return;
 const scroll=page.querySelector('.detail-scroll'),box=head.getBoundingClientRect(),canvas=phone.getBoundingClientRect(),scale=canvas.width/375;
 const x=(box.left-canvas.left)/scale,y=(box.top-canvas.top)/scale;
 const guide=document.createElement('div');guide.className='cat-head-guide';guide.setAttribute('role','dialog');guide.setAttribute('aria-label','摸摸头互动引导');
 const content=document.createElement('div');content.className='cat-head-guide-content';content.style.left=`${x}px`;content.style.top=`${y}px`;
 const spot=document.createElement('button');spot.type='button';spot.className='cat-head-guide-spot';spot.setAttribute('aria-label','摸摸头');
 const spotlightImage=document.createElement('img');spotlightImage.src='assets/cat-guide/head.png';spotlightImage.alt='';spot.append(spotlightImage);
 const label=document.createElement('div');label.className='cat-head-guide-label';const name=sessionStorage.getItem('babycare-test:cat-name')||'松果';
 const prompt=document.createElement('span');prompt.textContent=`试着摸摸${name}，`;const line=document.createElement('span');line.textContent='解锁互动～';label.append(prompt,line);
 const sparkle=document.createElement('img');sparkle.className='cat-head-guide-sparkle';sparkle.src='assets/cat-guide/sparkle.svg';sparkle.alt='';
 const underline=document.createElement('img');underline.className='cat-head-guide-underline';underline.src='assets/cat-guide/underline.svg';underline.alt='';label.append(sparkle,underline);
 const hand=document.createElement('div');hand.className='cat-head-guide-hand';hand.innerHTML='<img src="assets/cat-guide/hand.png" alt="">';
 const next=document.createElement('button');next.type='button';next.className='cat-head-guide-next';next.innerHTML='下一步 <img src="assets/cat-guide/arrow.svg" alt="">';
 const skip=document.createElement('button');skip.type='button';skip.className='cat-head-guide-skip';skip.textContent='跳过引导';
 const oldOverflow=scroll?.style.overflowY;if(scroll)scroll.style.overflowY='hidden';
 const close=()=>{sessionStorage.setItem('babycare-test:cat-head-guide-seen','1');if(scroll)scroll.style.overflowY=oldOverflow;guide.remove();};
 guide.dismissGuide=close;const interact=()=>{close();head.click();};spot.addEventListener('click',interact);next.addEventListener('click',interact);skip.addEventListener('click',close);
 content.append(spot,label,hand,next);guide.append(content,skip);page.append(guide);
}
export function wireCatDetails(){
 let previousPetRoute='';
 const diaryResponse=document.getElementById('cat-pet');
 const preview=document.getElementById('cat-preview');
 const previewLook=()=>{
  if(!isActiveCatPage(preview)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  preparePetMotion('look').then(()=>{
   if(!isActiveCatPage(preview))return;
   playPetMotion(preview,'look',false,()=>{
    if(isActiveCatPage(preview))catIntroTimer=setTimeout(previewLook,1400);
   });
  }).catch(()=>{});
 };
 const updatePetRoute=()=>{
  const current=location.hash;
  diaryResponse.classList.toggle('diary-response-arriving',
   current==='#cat-pet'&&(!previousPetRoute||previousPetRoute==='#cat-diary'));
  clearTimeout(catIntroTimer);document.querySelectorAll('.cat-head-guide').forEach(guide=>{if(guide.closest('.detail-page')?.id!==current.slice(1))guide.dismissGuide?.();});
  for(const page of petMotionStates.keys())if(!isActiveCatPage(page))stopPetMotion(page);
  if(isCatPreviewHash(current))catIntroTimer=setTimeout(previewLook,400);
  if(['#cat-entry','#cat-detail','#cat-end','#cat-upgrade'].includes(current)){preparePetMotion('look').then(()=>preparePetMotion('pet')).catch(()=>{});}
  const fromUpgrade=current==='#cat-detail'&&previousPetRoute==='#cat-upgrade';
  const shouldLook=current==='#cat-entry'||fromUpgrade;
  if(shouldLook){catIntroTimer=setTimeout(()=>{
   if(location.hash!==current||(current==='#cat-entry'&&sessionStorage.getItem('babycare-test:cat-upgrade-seen')!=='1'))return;
   const page=document.querySelector(current),complete=fromUpgrade?()=>showCatHeadGuide(page):null;
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)complete?.();else playPetMotion(page,'look',false,complete);
  },400);}
  previousPetRoute=current;
  if(pendingPetResponse){pendingPetResponse=false;if(current==='#cat-end')requestAnimationFrame(()=>playPetMotion(document.querySelector('#cat-end')));}
 };
 addEventListener('hashchange',updatePetRoute);updatePetRoute();
 document.querySelector('#phone').addEventListener('click',e=>{
  const target=e.target.closest('[data-detail-route]');if(!target||target.closest('[inert]'))return;
  let next=target.dataset.detailRoute;
  if(next==='dashboard'&&['cat-entry','cat-detail','cat-end'].includes(target.closest('.detail-page')?.id)){next=sessionStorage.getItem('babycare-test:cat-entry-return')||next;sessionStorage.removeItem('babycare-test:cat-entry-return');}
  if(target.classList.contains('detail-pet-hit')){
   const page=target.closest('.detail-page'),content=page?.querySelector('.detail-content');
   if(content&&!content.querySelector('.detail-end-reply')){node(content,page.id==='cat-entry'?'32:2378':'32:2241')?.remove();const diary=content.querySelector('.detail-diary-hit');if(diary)diary.dataset.detailRoute='cat-pet';const reply=document.createElement('div');reply.className='detail-end-reply is-arriving';reply.setAttribute('aria-live','polite');reply.innerHTML='<span class="detail-end-responded">已回应</span><img class="detail-end-paws" src="assets/detail-end-paws.svg" alt=""><span class="detail-end-bubble">你的摸摸，MI 收到啦～</span>';content.append(reply);target.remove();}
   playPetMotion(page);return;
  }
  location.hash=next;
 });
 document.querySelector('#phone').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-detail-route]')){e.preventDefault();e.target.click();}});
}
