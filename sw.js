// Cache only content-addressed files. HTML always goes through normal HTTP validation.
const store='babycare-mobile-v1';
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const request=event.request, base=self.registration.scope;
 if(request.method!=='GET'||!request.url.startsWith(base)||request.headers.has('range'))return;
 const path=request.url.slice(base.length);
 if(!/^(assets\/fast\/[a-f0-9]{14}\.(?:webp|svg)|release\/[\w-]+-[a-f0-9]{14}\.js)$/.test(path))return;
 event.respondWith((async()=>{
  const cache=await caches.open(store).catch(()=>null);
  if(!cache)return fetch(request);
  const hit=await cache.match(request).catch(()=>null);
  if(hit)return hit;
  const response=await fetch(request);
  if(response.ok){
   const copy=response.clone();
   event.waitUntil(cache.put(request,copy).then(async()=>{
    const keys=await cache.keys();
    if(keys.length>190)await Promise.all(keys.slice(0,keys.length-160).map(key=>cache.delete(key)));
   }).catch(()=>{}));
  }
  return response;
 })());
});
