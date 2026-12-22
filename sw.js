'use strict';
const base=self.registration.scope, name='andalusia:'+base+'v3';
const items=['./','./index.html','./app.js','./style.css','./app.webmanifest','./viaggio.json','./icona-192.png','./icona-512.png','./sole.svg','./cartoline.webp','./andalusia.webp','./Fraunces_700Bold.woff','./Fraunces_400Regular.woff','./DMSans_400Regular.woff','./DMSans_700Bold.woff'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(items)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(base))return;
 let a=items.find(f=>new URL(f,base).href===u.origin+u.pathname);if(!a)return;
 e.respondWith((async()=>{
  let c=await caches.open(name),prev=await c.match(a);
  if(prev&&/\.(?:woff|webp|svg|png)$/.test(a))return prev;
  try{
   let res=await fetch(e.request);
   if(res.ok)await c.put(a,res.clone());
   return res.ok||!prev?res:prev
  }catch{if(prev)return prev;throw new Error('Percorso non disponibile offline')}
 })())
});
