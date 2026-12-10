// Nuestra cena · service worker: la app abre aunque no haya señal.
const CACHE='nc-v11';
const SHELL=['./','index.html','base.css','app.css','app.js','ideas.js','config.js','vendor/supabase.js','manifest.webmanifest',
 'fonts/instrument-serif-latin-400-normal.woff2','fonts/instrument-serif-latin-400-italic.woff2','fonts/manrope-latin-400-normal.woff2','fonts/manrope-latin-500-normal.woff2','fonts/manrope-latin-600-normal.woff2','fonts/manrope-latin-700-normal.woff2',
 'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  // Fotos de Supabase: primero caché, para verlas sin señal.
  if(u.pathname.includes('/storage/v1/object/public/fotos/')){
    e.respondWith(caches.open(CACHE+'-fotos').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}));return}
  if(u.origin!==location.origin)return;
  // Archivos de la app: red primero (para recibir mejoras), caché si no hay señal.
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
