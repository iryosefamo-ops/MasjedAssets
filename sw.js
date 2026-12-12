const CACHE='masjed-assets-v7';
const CORE=['./','./index.html','./manifest.webmanifest','./assets/mosque-hero.svg','./vendor/xlsx.full.min.js','./vendor/qrcode.min.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
event.respondWith((async()=>{const cached=await caches.match(req);if(req.mode==='navigate'){try{const fresh=await fetch(req);const cache=await caches.open(CACHE);cache.put('./index.html',fresh.clone());return fresh}catch(e){return cached||caches.match('./index.html')}}if(cached)return cached;try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);cache.put(req,response.clone())}return response}catch(e){return caches.match('./index.html')}})())});
