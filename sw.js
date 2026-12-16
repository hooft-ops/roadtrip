// Onze reis: altijd de nieuwste versie als er bereik is, anders de bewaarde versie.
const C='onze-reis-v2',F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const live=u.pathname.endsWith('version.txt');
 e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(r=>{if(r.ok&&!live){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>live?new Response('offline'):caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
