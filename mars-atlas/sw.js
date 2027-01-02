const name='mars-atlas-pages-v1-14879eaf980006e3',paths=["./archive/PIA16122.webp","./archive/PIA23140.webp","./archive/index.json","./assets/coverage-BZX3fz_G.js","./assets/index-CQ6pGCCk.css","./assets/index-CaPUQpSs.js","./assets/inter-latin-wght-normal-mZ-sDnym.woff2","./assets/pilot-l7H0vCh8.js","./assets/registry-CBakouH_.js","./assets/skyline-670-BJs-REnF.webp","./assets/terrain-C4v3w2US.js","./assets/tracks-DrtzG004.js","./feeds/LICENSE.txt","./feeds/snapshot.json","./index.html","./jezero/LICENSE.txt","./jezero/PIA24422.jpg","./jezero/height.png","./jezero/meta.json","./jezero/relief.png","./licenses.txt","./manifest.json","./manifest.webmanifest","./mark.svg","./planet/mars.jpg","./planet/mola.png","./stations/MarsRaw-LICENSE.txt","./stations/analysis.json","./stations/crosscheck.json","./stations/gale-left-compare.webp","./stations/gale-left-range.png","./stations/gale-left.jpg","./stations/gale-left.json","./stations/gale-right-compare.webp","./stations/gale-right-range.png","./stations/gale-right.jpg","./stations/gale-right.json","./stations/index.json","./stations/jezero-2022-compare.webp","./stations/jezero-2022.json","./stations/jezero-2022.webp","./stations/jezero-670-compare.webp","./stations/jezero-670.json","./stations/jezero-670.webp","./stations/jezero-731-compare.webp","./stations/jezero-731.json","./stations/jezero-731.webp"]
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 for(let i=0;i<paths.length;i+=5)await cache.addAll(paths.slice(i,i+5))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('mars-atlas-pages-v1-')&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const base=new URL(self.registration.scope),url=new URL(req.url)
 const key=url.pathname===base.pathname?'./index.html':'./'+url.pathname.slice(base.pathname.length)
 if(!paths.includes(key))return
 e.respondWith(caches.open(name).then(c=>c.match(key)).then(r=>r||fetch(req)))
})