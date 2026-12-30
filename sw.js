self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.pathname.startsWith('/_vercel')||!(u.origin==location.origin||u.hostname=='cdn.jsdelivr.net'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('gz-v1').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
