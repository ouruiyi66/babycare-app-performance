import {artwork} from './embedded-art.js';
import {typePreset} from './typing-effect.js';
const A='assets/';
const img=(file,cls='',alt='')=>`<img loading="lazy" decoding="async" class="${cls}" src="${artwork(A+file)}" alt="${alt}">`;
const indicator='<div class="home-indicator"></div>';
const back=(route)=>`<button class="flow-back" data-route="${route}" aria-label="返回上一步">${img('dfd2c.svg')}</button>`;
const title=(text,sub='')=>`<header class="flow-title"><h1>${text}</h1>${sub?`<p>${sub}</p>`:''}</header>`;
const footer=(text,route,id='')=>`<footer class="flow-footer"><button class="primary" ${route?`data-route="${route}"`:''} ${id?`id="${id}"`:''}>${text}</button>${indicator}</footer>`;
const catFront=()=>`<div class="found-cat"><div>${img('3fb59.webp','','AI智能玩具猫')}</div></div>`;
const greeting=()=>`<div class="cat-greeting">${img('a317e.svg')}<span>MI<small>～</small></span></div>`;
const tiltedCat=()=>`<div class="tilted-cat"><div class="tilted-cat-inner"><div class="cat-reflection">${img('c573c.png')}</div><div class="cat-shadow">${img('6c973.svg')}</div>${img('4fdce.lossless.webp','tilted-original','歪头打招呼的玩具猫')}<div class="cat-highlight">${img('400e9.lossless.webp')}</div></div></div>${greeting()}`;

export function mountBindingScreens(){
  const html=`
  <section id="scan" class="screen flow-screen scan-screen" data-node-id="1:3601" aria-label="扫码识别" hidden>
    <div class="flow-scroll"><div class="flow-canvas"><div class="scan-photo">${img('714b7.webp','','设备二维码示意图')}</div>${img('6a300.svg','scan-dim')}<div class="scan-frame">${img('f84c9.svg')}</div><div class="scan-line"></div><p class="scan-instruction">请扫描设备或说明书上的二维码</p><div class="manual-add">没有二维码，手动添加${img('53053.svg')}</div><div class="scan-tool album"><div>${img('ec6fb.svg')}${img('4fbc4.svg','tool-icon')}</div><p>相册</p></div><div class="scan-tool flashlight"><div>${img('ec6fb.svg')}${img('e71ff.svg','tool-icon')}</div><p>手电筒</p></div><button class="scan-hit" data-route="found" aria-label="识别当前二维码，进入发现设备" data-node-id="1:3637"></button>${back('prepare')}</div></div>
  </section>
  <section id="found" class="screen flow-screen" data-node-id="1:3638" aria-label="识别设备成功" hidden>
    <div class="flow-scroll"><div class="flow-canvas">${back('scan')}${title('发现可用设备')}${catFront()}<div class="found-description"><h2>AI智能玩具猫</h2><p class="serial">SN DBA0605002263</p></div></div></div>
    <footer class="flow-footer with-retry"><button class="primary" data-route="connecting">开始绑定</button><span class="retry">不是这个，重新搜索</span>${indicator}</footer>
  </section>
  <section id="connecting" class="screen flow-screen" data-node-id="1:3662" aria-label="正在连接4G网络" hidden>
    <div class="flow-scroll"><div class="flow-canvas">${back('found')}${title('正在连接4G网络','请保持设备开机并放在信号良好的位置')}<div class="network-rings" aria-hidden="true"><svg viewBox="0 0 343 343" width="343" height="343"><circle class="network-ring network-ring-large" cx="171.5" cy="171.5" r="171.5" fill="#EFDDBB" fill-opacity="0.1"/><circle class="network-ring network-ring-medium" cx="171.5" cy="171.5" r="135.5" fill="#EFDDBB" fill-opacity="0.15"/><g class="network-ring network-ring-small"><circle cx="171.5" cy="171.5" r="99.5" fill="#EFDDBB" fill-opacity="0.2"/><circle cx="171.5" cy="171.5" r="63.5" fill="#EFDDBB" fill-opacity="0.5"/></g></svg></div><div class="network-badge"><span>4G</span>${img('47ed7.svg')}</div><div class="network-cat"><div class="network-reflection">${img('53f2e.webp')}</div><div class="network-shadow">${img('ca8df.svg')}</div><div class="network-original">${img('55cd5.webp','','正在联网的玩具猫')}</div></div><div class="network-description" role="status"><p class="serial">SN DBA0605002263</p><h2>正在通过4G建立连接...</h2><p>请保持设备开机<br>并放在信号良好的位置</p></div><span class="wifi-setup">手动设置WIFI${img('53053.svg')}</span></div></div>${indicator}
  </section>
  <section id="family" class="screen flow-screen" data-node-id="1:3712" aria-label="选择设备归属家庭" hidden>
    <div class="flow-scroll"><div class="flow-canvas">${back('found')}${title('选择一起使用的人')}${tiltedCat()}<fieldset class="family-options"><legend class="sr-only">选择一起使用的人</legend><label data-hotspot><span>和 <b>我的家人</b> 一起使用</span><input type="radio" name="family" value="shared" checked aria-label="和 我的家人 一起使用"><span class="radio-art">${img('80516.svg','checked-radio')}${img('9e11a.svg','unchecked-radio')}</span></label>${img('6f543.svg','family-separator')}<label data-hotspot><span>仅自己使用</span><input type="radio" name="family" value="solo" aria-label="仅自己使用"><span class="radio-art">${img('80516.svg','checked-radio')}${img('9e11a.svg','unchecked-radio')}</span></label></fieldset></div></div>${footer('下一步','name')}
  </section>
  <section id="name" class="screen flow-screen" data-node-id="1:3750" aria-label="设置设备名称" hidden>
    <div class="flow-scroll"><div class="flow-canvas">${back('family')}${title('想怎么称呼<span>Ta</span>？')}${tiltedCat()}<form id="name-form" class="name-form"><label class="name-field" data-hotspot><span class="sr-only">设备新称呼</span><input id="pet-name" type="text" value="松果" maxlength="12" autocomplete="off" spellcheck="false" aria-describedby="name-help" enterkeyhint="done"><span class="name-count"><b id="name-length">2</b>/12</span></label><p id="name-help">0–12个字符，支持中英文和数字，不支持特殊符号</p></form></div></div>${footer('确认Ta的新称呼','', 'confirm-name')}
  </section>
  <section id="welcome" class="screen flow-screen" data-node-id="1:3789" aria-label="绑定成功去认识Ta" hidden>
    <div class="flow-scroll"><div class="flow-canvas">${back('name')}<div class="wave-cat"><div>${img('cat-welcome-transparent.webp','wave-poster','挥手打招呼的玩具猫')}<img class="wave-animation" alt="" aria-hidden="true" decoding="async"></div></div><div class="wave-greeting">${greeting()}</div><h1 class="welcome-pet"><span id="welcome-name">松果</span>终于见到你啦～</h1></div></div>${footer('去认识<span>Ta</span>','dashboard')}
  </section>
  <section id="dashboard" class="screen" data-node-id="1:5742" aria-label="已绑定设备首页" hidden>
    <div class="dashboard-scroll"><div class="dashboard-content">${img('22c16.svg','home-bg')}<header class="home-header">${img('3c783.png','brand','Babycare')}<div class="header-actions"><span class="pill" aria-label="通知（展示）">${img('28899.svg')}</span><span class="pill" aria-label="添加（展示）">${img('f029f.svg')}</span></div></header>
      <section class="concern">${img('4ef70.svg','concern-shadow')}${img('a9991.svg','concern-surface')}<div class="concern-glass"></div><div class="concern-label">${img('b805e.svg')}<span>你可能关心</span></div>${img('eb8f4.svg','concern-arrow')}<div class="concern-mascot"><div class="mascot-reflection">${img('8522b.png')}</div><div class="mascot-shadow-one">${img('c627b.svg')}</div><div class="mascot-shadow-two">${img('a6f1c.svg')}</div>${img('1dabe.png','mascot-base')}${img('f1d20.png','mascot-overlay')}</div><p>宝宝最近夜醒变频繁，一起来找找原因～</p></section>
      <section class="device-overview" aria-label="设备列表"><article class="monitor-card">${img('de35f.webp','baby-photo','安睡的宝宝')}<div class="photo-shade"></div><div class="monitor-heading"><div class="tiny-camera">${img('115c6.svg')}<div>${img('0cbeb.png')}</div>${img('9a9c7.svg','camera-mark')}</div><div><h2>智能婴儿看护器</h2><span class="monitor-online">${img('da4fc.svg')}在线</span></div>${img('b16ef.svg','monitor-arrow')}</div><div class="monitor-controls" aria-label="设备操作展示"><span>${img('9b7c7.svg')}</span><span>${img('1e0cd.svg')}</span><span>${img('47814.svg')}</span><span>${img('source-expand.svg')}</span></div></article>
      <div class="device-small-cards"><article class="overview-cat"><h2>AI智能玩具猫</h2><div class="online-tag">${img('93455.svg')}<span>${img('86a8e.svg')}在线</span>${img('259bb.svg','tag-end')}</div><div class="mini-dashboard-cat"><div>${img('3fb59.webp','','AI智能玩具猫')}</div></div><p class="battery-level">100<span>%</span></p></article><article class="overview-seat"><h2>儿童安全汽座</h2><div class="seat-connected-tag" aria-label="蓝牙已连接">${img('seat-bluetooth-connected.svg')}<span>已连接</span></div><div class="dashboard-seat"><div>${img('34e02.png','','儿童安全汽座')}</div>${img('b1e88.svg','dashboard-seat-mark')}</div></article></div></section>
    </div></div>
  </section>`;
  document.querySelector('.status-bar').insertAdjacentHTML('beforebegin',html);
  const bottom=document.querySelector('#home .bottom').cloneNode(true);bottom.querySelector('a[aria-label="首页"]').href='#dashboard';document.querySelector('#dashboard').append(bottom);
  document.querySelector('.preview-controls nav').insertAdjacentHTML('beforeend','<a href="#scan">扫码识别</a><a href="#family">选择家庭</a><a href="#name">设置名称</a><a href="#welcome">绑定成功</a><a href="#dashboard">已绑定首页</a>');
}

let connectionTimer=0,nameTypeCancel=()=>{},nameEdited=false,nameAnimated=false;
const PET_NAME_KEY='babycare-test:cat-name';
let petName=sessionStorage.getItem(PET_NAME_KEY)||'松果';
const defaultHelp='0–12个字符，支持中英文和数字，不支持特殊符号';
function validateName(){const input=document.querySelector('#pet-name'),value=input.value;const valid=/^[\p{Script=Han}A-Za-z0-9]*$/u.test(value)&&[...value].length<=12;document.querySelector('#name-length').textContent=[...value].length;input.setAttribute('aria-invalid',String(!valid));document.querySelector('#name-help').textContent=valid?defaultHelp:'仅支持中英文和数字，最多12个字符';document.querySelector('#name-help').classList.toggle('invalid',!valid);document.querySelector('#confirm-name').disabled=!valid;return valid;}
export function wireBindingScreens(){
  const waveAnimation=document.querySelector('#welcome .wave-animation');
  waveAnimation.addEventListener('load',()=>{waveAnimation.classList.add('is-ready');document.querySelector('#welcome .wave-poster').style.visibility='hidden';});
  document.querySelector('#phone').addEventListener('click',e=>{const action=e.target.closest('[data-route]');if(action){location.hash=action.dataset.route;}});
  document.querySelector('#prepare .search').onclick=()=>{location.hash='scan';};
  const nameInput=document.querySelector('#pet-name');
  nameInput.value=petName;
  validateName();
  nameInput.addEventListener('input',()=>{nameTypeCancel();nameEdited=true;validateName();});
  nameInput.addEventListener('focus',()=>{if(nameEdited||nameAnimated)return;nameAnimated=true;nameTypeCancel=typePreset({text:petName,write:value=>{nameInput.value=value;validateName();}});});
  const confirm=()=>{if(!validateName())return;nameTypeCancel();petName=document.querySelector('#pet-name').value||'AI智能玩具猫';sessionStorage.setItem(PET_NAME_KEY,petName);document.querySelector('#welcome-name').textContent=petName;document.querySelector('#pet-name').blur();sessionStorage.setItem('prototype-cat-bound','1');location.hash='welcome';};
  document.querySelector('#confirm-name').onclick=confirm;
  document.querySelector('#name-form').onsubmit=e=>{e.preventDefault();confirm();};
}
export function enterBindingScreen(route){
  clearTimeout(connectionTimer);
  if(route!=='name'){nameTypeCancel();if(nameAnimated&&!nameEdited){document.querySelector('#pet-name').value=petName;validateName();}}
  document.querySelector('#phone').classList.toggle('scan-active',route==='scan');
  if(route==='scan'&&!new URLSearchParams(location.search).has('freeze'))connectionTimer=setTimeout(()=>{if(location.hash==='#scan')location.hash='found';},2500);
  if(route==='connecting'&&!new URLSearchParams(location.search).has('freeze'))connectionTimer=setTimeout(()=>{if(location.hash==='#connecting')location.hash='family';},2000);
  if(route!=='welcome'){
    const wave=document.querySelector('#welcome .wave-animation');
    if(wave.hasAttribute('src')){wave.removeAttribute('src');wave.classList.remove('is-ready');document.querySelector('#welcome .wave-poster').style.visibility='';}
  }
  if(route==='welcome'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const wave=document.querySelector('#welcome .wave-animation');if(!wave.getAttribute('src'))wave.src='assets/cat-welcome-wave-24fps.webp';}
  if(route==='welcome')document.querySelector('#welcome-name').textContent=petName;
  if(route==='dashboard')document.querySelector('#dashboard .overview-cat h2').textContent=petName;
}
