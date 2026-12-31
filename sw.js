const C='mushaf-v1',HOSTS=['api.quran.com','api.alquran.cloud','quranenc.com','verses.quran.foundation','cdn.jsdelivr.net'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
const keep=async(req,res)=>{if(res.ok||res.type==='opaque'){try{await (await caches.open(C)).put(req,res.clone())}catch(e){}}return res};
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith(fetch(r).then(x=>keep(r,x)).catch(()=>caches.match(r,{ignoreSearch:true})));
  else if(HOSTS.includes(u.hostname))e.respondWith(caches.match(r).then(c=>c||fetch(r).then(x=>keep(r,x))));
});
