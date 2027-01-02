const name='mars-atlas-pages-v1-2f18d9a8c1fa3125',paths=["./archive/PIA16122.webp","./archive/PIA23140.webp","./archive/index.json","./assets/coverage-D44LEECO.js","./assets/curiosity-web-Btu_pzKZ.glb","./assets/expedition-BEAUpHfh.js","./assets/horizon-BglULUx1.js","./assets/index-CNiGpyv2.js","./assets/index-CQ6pGCCk.css","./assets/inter-latin-wght-normal-mZ-sDnym.woff2","./assets/landing-Nrthpd9T.js","./assets/landing-fswW1oLn.css","./assets/mer-BM9RpVd0.glb","./assets/pilot-Ci5PAJUl.css","./assets/pilot-DLz7mREQ.js","./assets/pilot-RyiiumgY.js","./assets/registry-CBakouH_.js","./assets/regolith-BbJ2mx33.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/rover-aEJtdgne.glb","./assets/skyline-670-BJs-REnF.webp","./assets/studies-Cy7pECmW.js","./assets/terrain-DuTQQJ-p.js","./assets/tracks-DrtzG004.js","./feeds/LICENSE.txt","./feeds/snapshot.json","./index.html","./jezero/LICENSE.txt","./jezero/PIA24422.jpg","./jezero/height.png","./jezero/meta.json","./jezero/relief.png","./licenses.txt","./manifest.json","./manifest.webmanifest","./mark.svg","./planet/mars.jpg","./planet/mola.png","./stations/MarsRaw-LICENSE.txt","./stations/analysis.json","./stations/crosscheck.json","./stations/gale-left-compare.webp","./stations/gale-left-range.png","./stations/gale-left.jpg","./stations/gale-left.json","./stations/gale-right-compare.webp","./stations/gale-right-range.png","./stations/gale-right.jpg","./stations/gale-right.json","./stations/index.json","./stations/jezero-2022-compare.webp","./stations/jezero-2022.json","./stations/jezero-2022.webp","./stations/jezero-670-compare.webp","./stations/jezero-670.json","./stations/jezero-670.webp","./stations/jezero-731-compare.webp","./stations/jezero-731.json","./stations/jezero-731.webp"]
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