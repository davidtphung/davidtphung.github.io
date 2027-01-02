const name='mars-atlas-pages-v1-0c4befe7336514ce',paths=["./archive/PIA16122.webp","./archive/PIA23140.webp","./archive/index.json","./assets/GLTFLoader-BKlE-Rck.js","./assets/coverage-qquLUf1A.js","./assets/curiosity-web-Btu_pzKZ.glb","./assets/expedition-BEAUpHfh.js","./assets/gps-C1VURcKA.js","./assets/gps-DRBCe98Z.css","./assets/horizon-CMjFJuOm.js","./assets/index-CuFMSAGG.js","./assets/index-ticzZzFG.css","./assets/inter-latin-wght-normal-mZ-sDnym.woff2","./assets/landing-Bwq_x1Z4.js","./assets/landing-fswW1oLn.css","./assets/mer-BM9RpVd0.glb","./assets/meshopt_decoder.module-Cra5bE7F.js","./assets/pilot-Bo2fqh-S.js","./assets/pilot-Ci5PAJUl.css","./assets/pilot-Dwaq7fFr.js","./assets/position-ZZDVHx5p.js","./assets/registry-CBakouH_.js","./assets/regolith-DIriG719.js","./assets/rolldown-runtime-P3Pd_6ND.js","./assets/rover-aEJtdgne.glb","./assets/skyline-670-BJs-REnF.webp","./assets/studies-Cy7pECmW.js","./assets/terrain-C1r7JaJ5.js","./assets/tracks-BY6qT_bt.js","./assets/tracks-DbPUQyIm.js","./feeds/LICENSE.txt","./feeds/snapshot.json","./gale/local.png","./gale/meta.json","./gale/regional.png","./gale/wide.json","./gale/wide.png","./gps.html","./index.html","./jezero/LICENSE.txt","./jezero/PIA24422.jpg","./jezero/height.png","./jezero/jezero-detail.json","./jezero/jezero-detail.png","./jezero/meta.json","./jezero/regional.png","./jezero/relief.png","./licenses.txt","./manifest.json","./manifest.webmanifest","./mark.svg","./planet/mars.jpg","./planet/mola.png","./stations/MarsRaw-LICENSE.txt","./stations/analysis.json","./stations/crosscheck.json","./stations/gale-left-compare.webp","./stations/gale-left-range.png","./stations/gale-left.jpg","./stations/gale-left.json","./stations/gale-right-compare.webp","./stations/gale-right-range.png","./stations/gale-right.jpg","./stations/gale-right.json","./stations/index.json","./stations/jezero-2022-compare.webp","./stations/jezero-2022.json","./stations/jezero-2022.webp","./stations/jezero-670-compare.webp","./stations/jezero-670.json","./stations/jezero-670.webp","./stations/jezero-731-compare.webp","./stations/jezero-731.json","./stations/jezero-731.webp"]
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