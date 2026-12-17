// Same prototype hint contract as the current device-binding flow: 550 ms.
(()=>{
 const stage=document.querySelector('#stage');
 const layer=document.createElement('div');layer.setAttribute('aria-hidden','true');
 Object.assign(layer.style,{position:'absolute',inset:'0',zIndex:'200',pointerEvents:'none',opacity:'0',overflow:'hidden'});stage.append(layer);
 const targets='button:not(:disabled),input:not(:disabled),a[href]';
 let origin=null,moved=false,animation=null;
 function clear(){animation?.cancel();layer.replaceChildren();}
 stage.addEventListener('pointerdown',e=>{clear();origin={x:e.clientX,y:e.clientY};moved=false;},true);
 stage.addEventListener('pointermove',e=>{if(origin&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>8)moved=true;},true);
 stage.addEventListener('pointercancel',()=>{moved=true;origin=null;},true);
 stage.addEventListener('scroll',()=>{moved=true;clear();},true);
 stage.addEventListener('click',e=>{
  if(moved||e.target.closest(targets))return;
  const modal=document.querySelector('#modal');
  const screen=modal&&!modal.hidden?modal:document.querySelector('.screen:not([hidden])');
  if(!screen)return;
  clear();const bounds=stage.getBoundingClientRect(),scale=bounds.width/375;
  screen.querySelectorAll(targets).forEach(el=>{
   if(el.closest('[hidden]'))return;
   const b=el.getBoundingClientRect(),style=getComputedStyle(el);
   if(!b.width||!b.height||style.visibility==='hidden'||style.display==='none')return;
   const marker=document.createElement('span');
   Object.assign(marker.style,{position:'absolute',left:`${(b.left-bounds.left)/scale}px`,top:`${(b.top-bounds.top)/scale}px`,width:`${b.width/scale}px`,height:`${b.height/scale}px`,borderRadius:style.borderRadius,background:'rgba(225,0,66,.24)',border:'1px solid rgba(225,0,66,.4)',pointerEvents:'none'});layer.append(marker);
  });
  animation=layer.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.55},{opacity:0}],{duration:550,easing:'ease-out'});
 });
 new MutationObserver(clear).observe(stage,{subtree:true,attributes:true,attributeFilter:['hidden']});
})();
