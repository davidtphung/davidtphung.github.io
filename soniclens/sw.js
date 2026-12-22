const prefix='sonic-vinyl:'+self.registration.scope+':', name=prefix+'3784922ff582efb5'
const files=["./","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./mark.svg","./vinyl.webp","./assets/index-BqXD1BNW.css","./assets/index-UnzVI49F.js","./assets/jsQR-Cm66wgrr.js","./assets/pixels.worker-BYOEQf0m.js","./assets/scan.worker-BFb6jfFD.js"]
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
})