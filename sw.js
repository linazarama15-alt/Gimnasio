// Guarda la página en el dispositivo para que abra sin señal. No toca los datos ni GitHub.
const C='mis-pesos-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mis-pesos-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(r.mode==='navigate'&&u.origin===location.origin)e.respondWith((async()=>{const c=await caches.open(C);
    const net=fetch(r).then(x=>{if(x.ok)c.put('./',x.clone());return x});e.waitUntil(net.catch(()=>{}));
    const old=await c.match('./');if(!old)return net;
    return Promise.race([net.then(x=>x.ok?x:old),new Promise(f=>setTimeout(()=>f(old),3500))]).catch(()=>old)})());
  else if(/^fonts\.g/.test(u.hostname))e.respondWith(caches.open(C).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})))});
