const CACHE='leon-static-v1';
const CORE=['./','./index.html','./home.html','./fast.html','./manifest.webmanifest','./assets/leon-aura.css','./assets/lightweight-mobile.css','./assets/wings-dark-red.svg','./assets/leon-enhancements.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await Promise.allSettled(CORE.map(x=>c.add(x)));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('leon-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
if(e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await fetch(e.request);const c=await caches.open(CACHE);c.put(e.request,r.clone());return r}catch(_){return (await caches.match(e.request))||(await caches.match('./index.html'))}})());return}
e.respondWith((async()=>{const hit=await caches.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);if(r.ok){const c=await caches.open(CACHE);c.put(e.request,r.clone())}return r}catch(_){return hit||Response.error()}})())});
