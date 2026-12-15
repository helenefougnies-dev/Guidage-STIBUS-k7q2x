/* Guidage STIBUS - service worker (version 1.0.0) */
const VER='1.1.0';
const SHELL='stibus-shell-'+VER;
const TILES='stibus-tiles-v1';
const FILES=['./','index.html','data.json','traces.json','manifest.webmanifest','icon-192.png','icon-512.png','version.json','suivi.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('stibus-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
async function trimTiles(){
  const c=await caches.open(TILES);const ks=await c.keys();
  if(ks.length>6000){for(const k of ks.slice(0,ks.length-5000))await c.delete(k)}
}
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.hostname==='tile.openstreetmap.org'){
    e.respondWith(caches.open(TILES).then(async c=>{
      const hit=await c.match(req);
      if(hit)return hit;
      try{const r=await fetch(req);if(r&&r.ok){c.put(req,r.clone());if(Math.random()<0.02)trimTiles()}return r}
      catch(err){return new Response('',{status:504})}
    }));return}
  if(u.origin===location.origin){
    // réseau d'abord (pour recevoir les mises à jour), cache en secours
    e.respondWith((async()=>{
      const c=await caches.open(SHELL);
      try{
        const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),6000);
        const r=await fetch(req,{signal:ctl.signal,cache:'no-store'});clearTimeout(t);
        if(r&&r.ok)c.put(req,r.clone());return r;
      }catch(err){
        const hit=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):null);
        return hit||new Response('Hors ligne',{status:503});
      }
    })());
  }
});
