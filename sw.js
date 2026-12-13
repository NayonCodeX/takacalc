/* TakaCalc service worker: cache-first app shell */
var CACHE='takacalc-v1';
var FILES=['index.html','manifest.json','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{var cp=r.clone();caches.open(CACHE).then(cc=>cc.put(e.request,cp)).catch(()=>{});return r;}).catch(()=>caches.match('index.html'))));});
