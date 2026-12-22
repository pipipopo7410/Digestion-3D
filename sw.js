const prefix='bio-digestion-3d-',version=prefix+'1.0.0';
const root=self.registration.scope;
const files=['index.html','home-button.js','manifest.webmanifest','icon.svg'];
const urls=files.map(path=>new URL(path,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);u.search='';u.hash='';
 const key=u.href===root?urls[0]:u.href;
 if(!urls.includes(key))return;
 event.respondWith(caches.open(version).then(async c=>(await c.match(key))||fetch(req)));
});
