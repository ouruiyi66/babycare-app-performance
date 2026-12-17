(()=>{
  const onboarding=location.pathname.includes('/onboarding/');
  const retryPrefix='babycare-reset-retry:';

  function clearTestData(){
    let complete=true;
    for(const name of ['sessionStorage','localStorage']){
      try{
        const storage=window[name];
        const keys=[];
        for(let i=0;i<storage.length;i++){
          const key=storage.key(i);
          if(key==='prototype-cat-bound'||key==='scene-channel-complete'||key?.startsWith('babycare-test:'))keys.push(key);
        }
        for(const key of keys){
          try{storage.removeItem(key);}
          catch{complete=false;}
        }
      }catch{
        complete=false;
      }
    }
    return complete;
  }

  const nav=document.createElement('nav');
  nav.setAttribute('aria-label','预览快捷操作');
  nav.className='preview-shortcuts';
  const reset=document.createElement('a');
  reset.href='#';
  reset.textContent='重新开始';
  reset.addEventListener('click',event=>{
    event.preventDefault();
    if(!window.confirm('重新开始将还原测试数据，并返回手机桌面。确定继续吗？'))return;
    const destination=new URL(onboarding?'./':'./onboarding/',location.href);
    if(!clearTestData()){
      // Carry the confirmed retry in this tab without writing to Web Storage.
      window.name=retryPrefix+window.name;
      destination.searchParams.set('reset','retry');
    }
    location.href=destination.href;
  });

  const current=new URL(location.href);
  if(onboarding&&current.searchParams.get('reset')==='retry'){
    let complete=false;
    if(window.name.startsWith(retryPrefix)){
      window.name=window.name.slice(retryPrefix.length);
      complete=clearTestData();
    }
    if(!complete){
      const status=document.createElement('div');
      status.className='preview-reset-status';
      status.setAttribute('role','status');
      status.textContent='已回到手机桌面，部分测试数据未能清除。';
      nav.append(status);
    }
    current.searchParams.delete('reset');
    history.replaceState(history.state,'',current.href);
  }

  nav.append(reset);document.body.append(nav);
  const style=document.createElement('style');
  style.textContent=`
    .preview-shortcuts{position:fixed;right:24px;bottom:24px;display:flex;flex-direction:column;align-items:flex-end;gap:8px;z-index:9999}
    .preview-shortcuts a,.preview-reset-status{font:14px -apple-system,BlinkMacSystemFont,sans-serif;color:#333;background:#fff;border:1px solid #ddd;box-shadow:0 4px 16px #00000012}
    .preview-shortcuts a{text-decoration:none;border-radius:999px;padding:10px 16px}
    .preview-reset-status{max-width:calc(100vw - 32px);padding:8px 12px;border-radius:12px;line-height:1.4}
    .preview-shortcuts a:hover{background:#f4f4f4}
    .preview-shortcuts a:focus-visible{outline:2px solid #e10042;outline-offset:2px}
    @media(max-width:720px){.preview-shortcuts{right:8px;bottom:8px}.preview-shortcuts a{font-size:12px;padding:8px 10px}}
  `;
  document.head.append(style);
})();
