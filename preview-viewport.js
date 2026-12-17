export function fitPhonePreview(){
  const phone=document.querySelector('#phone');
  const shell=document.createElement('div');shell.className='phone-shell';
  phone.before(shell);shell.append(phone);
  function fit(){
    // The layout viewport keeps the preview stable while the keyboard is visible.
    const {clientWidth:width,clientHeight:height}=document.documentElement;
    const scale=width<=720?Math.min(width/375,height/812,1):1;
    shell.style.setProperty('--preview-scale',String(scale));
  }
  fit();
  window.addEventListener('resize',fit);
}
