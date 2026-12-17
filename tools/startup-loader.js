(async function prepareStartup() {
  const dialog = document.getElementById('media-startup');
  const root = new URL('/* project root */', location.href);
  // The onboarding entry already offered this gate before handing off to the app.
  const from = document.referrer.split(/[?#]/)[0];
  if (location.pathname === root.pathname + 'index.html' &&
      ([root.href+'onboarding/',root.href+'onboarding/index.html'].includes(from) || !location.hash)) {
    dialog.remove();
    return;
  }
  let stopped = false;
  const controller = new AbortController();
  const close = () => {
    stopped = true;
    controller.abort();
    dialog.remove();
  };
  dialog.querySelector('button').onclick = close;
  dialog.addEventListener('cancel', close);
  const bar = dialog.querySelector('progress');
  const percent = dialog.querySelector('span');
  const {items, name} = startupMedia(root);
  const total = items.reduce((sum, item) => sum + item.bytes, 0);
  let prepared = 0;
  function advance(bytes) {
    clearTimeout(deadline);
    if (!stopped) deadline = setTimeout(close, 45000);
    prepared += bytes;
    const value = Math.floor(100 * prepared / total);
    bar.value = value;
    percent.textContent = value + '%';
  }
  // A fast cache check on repeat visits does not need a visible loading screen.
  function showLoader() {
    if (stopped || dialog.open) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  let previouslyReady = false;
  try { previouslyReady = localStorage.getItem(name) === 'ready'; } catch {}
  if (!previouslyReady) showLoader();
  const reveal = setTimeout(showLoader, 180);
  let deadline = setTimeout(close, 45000);
  try {
    let cache;
    try { cache = await window.caches.open(name); } catch {}
    let cached = new Set();
    if (cache) {
      try { cached = new Set((await cache.keys()).map(request => request.url)); } catch {}
    }
    const missing = items.filter(item => !cached.has(item.key));
    advance(total - missing.reduce((sum, item) => sum + item.bytes, 0));
    let index = 0;
    async function loadNext() {
      while (!stopped && index < missing.length) {
        const item = missing[index++];
        try {
          const response = await fetch(item.url, {
            signal: controller.signal, headers: {'X-Babycare-Preload': '1'},
            cache: cache && !item.url.includes('/assets/fast/') ? 'no-cache' : 'default'
          });
          if (!response.ok) continue;
          // Resolve only after the body has arrived, including when storage is unavailable.
          const body = await response.blob();
          if (body.size !== item.bytes) continue;
          if (cache) await cache.put(item.key, new Response(body, {
            headers: {'Content-Type': body.type || 'application/octet-stream'}
          })).catch(() => {});
          advance(item.bytes);
        } catch {}
      }
    }
    if (missing.length) showLoader();
    await Promise.all([loadNext(), loadNext(), loadNext()]);
    if (!stopped && cache && prepared === total) {
      try { localStorage.setItem(name, 'ready'); } catch {}
    }
    if (!stopped) {
      const screen = Array.from(document.querySelectorAll('.screen:not([hidden])'))
        .find(el => el.getClientRects().length);
      const image = screen?.querySelector('img[src]');
      if (image?.decode) await image.decode().catch(() => {});
    }
  } finally {
    clearTimeout(reveal);
    clearTimeout(deadline);
    close();
  }
})().catch(() => document.getElementById('media-startup')?.remove());
