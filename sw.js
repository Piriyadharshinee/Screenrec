// Latest version when online, saved copy when offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.open('rec-v1').then(async c=>{
    try{const r=await fetch(e.request); if(r.ok) c.put(e.request,r.clone()); return r}
    catch(err){return (await c.match(e.request))||Response.error()}
  }));
});
