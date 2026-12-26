const V='kbm-v5',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','assets/hero.jpg','assets/mascot.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kbm-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// internet dulu agar update cepat masuk, cache dipakai saat offline
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
