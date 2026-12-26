const name='apollo-atlas-1798268310231',files=["/","/MASTER_PROMPT.md","/agc.json","/art1.json","/art2.json","/atlas.pack","/atlas.webmanifest","/bearings.json","/compare.html","/compare.json","/film.html","/frame-map.json","/index.html","/mark.svg","/moon-license.txt","/moon.jpg","/orbit.html","/photos.html","/photos.json","/preview.jpg","/profiles.html","/quality.json","/replay.html","/rocks.html","/rocks.json","/rover.html","/sample-links.json","/scan-albums.json","/scans.json","/science.html","/science.json","/small.png","/sources.json","/spectra.json","/sql-wasm.wasm","/touch.png","/assets/400-feoXuZRI.css","/assets/OrbitControls-CGrObhaW.js","/assets/barlow-condensed-latin-600-normal-BFJEwTuo.woff","/assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2","/assets/barlow-condensed-latin-ext-600-normal-18ESti3H.woff2","/assets/barlow-condensed-latin-ext-600-normal-Clv9cIcR.woff","/assets/barlow-condensed-vietnamese-600-normal-A5AYRdjN.woff2","/assets/barlow-condensed-vietnamese-600-normal-CNlPk46_.woff","/assets/clock-9o4ljmHe.js","/assets/collection-aqpiZeci.css","/assets/compare-CxxK-ja2.css","/assets/compare-DxFQ-Up9.js","/assets/film-CfbnaNDy.css","/assets/film-zdj0D17S.js","/assets/frame-context-De1ImWAi.js","/assets/frame-context-Dkb8B-ft.css","/assets/ibm-plex-mono-cyrillic-400-normal-BPCjvrD2.woff","/assets/ibm-plex-mono-cyrillic-400-normal-DLZYduzh.woff2","/assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff","/assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2","/assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","/assets/ibm-plex-mono-latin-400-normal-VQZwGNOI.woff","/assets/ibm-plex-mono-latin-ext-400-normal-BAy4Vx0-.woff2","/assets/ibm-plex-mono-latin-ext-400-normal-C-AVHoYA.woff","/assets/ibm-plex-mono-symbols2-400-normal-CfHJle3d.woff2","/assets/ibm-plex-mono-symbols2-400-normal-zcgetLsW.woff","/assets/ibm-plex-mono-vietnamese-400-normal-B9pY-CC4.woff2","/assets/ibm-plex-mono-vietnamese-400-normal-BZawu-6i.woff","/assets/index-BrDVZa8v.js","/assets/index-DRaUs2fc.css","/assets/modulepreload-polyfill-B5Qt9EMX.js","/assets/orbit-BYsZLJdV.css","/assets/orbit-Bqy5kQhe.js","/assets/orbit-LZTu9hI9.js","/assets/photos-BQVCdwAL.css","/assets/photos-K0ky2OSJ.js","/assets/profiles-BRqFQVma.js","/assets/profiles-KSMrlG34.css","/assets/replay-D1qixY3c.css","/assets/replay-DNzXTesY.js","/assets/rocks-D7a1SJ64.js","/assets/rocks-MSO0_hBQ.css","/assets/rover-BHY1ovTT.js","/assets/science-4hnLWe5h.css","/assets/science-C-2Q4T_Z.js","/assets/sites-BO19VWVK.js","/assets/three.module-BmAYVc7s.js","/assets/util-D8j-0gGK.js","/extra/film.json","/film/AS11-40-5847.jpg","/film/AS11-40-5863.jpg","/film/AS11-40-5869.jpg","/film/AS11-40-5872.jpg","/film/AS11-40-5875.jpg","/film/AS11-40-5886.jpg","/film/AS11-40-5902.jpg","/film/AS11-40-5903.jpg","/film/AS11-40-5915.jpg","/flash/AS08-16-2650.jpg","/flash/AS08-16-2651.jpg","/flash/AS08-16-2652.jpg","/flash/as08-16-2650hr.jpg","/flash/crop-AS08-16-2648.jpg","/flash/crop-AS08-16-2649.jpg","/flash/crop-AS08-16-2650.jpg","/flash/crop-AS08-16-2651.jpg","/flash/crop-AS08-16-2652.jpg","/flash/crop-AS08-16-2654.jpg","/flash/crop-AS08-16-2655.jpg","/flash/crop-AS08-16-2656.jpg","/lunar/LICENSE.txt","/lunar/gazetteer.json","/lunar/lroc-color-4k.jpg","/media/AS11-40-5961.jpg","/media/AS11-40-5962.jpg","/media/boot.jpg","/media/earth.jpg","/media/heights.bin","/media/landing.mp3","/media/lm.glb","/media/manifest.json","/media/meta.json","/media/onesmallstep.mp3","/media/saturn.glb","/media/site12.bin","/media/site14.bin","/media/site15.bin","/media/site16.bin","/media/site17.bin","/media/soyuz.glb","/media/surface.jpg","/replay/11.json","/replay/13.json","/replay/17.json","/replay/operations.json"].map(p=>new URL(p.slice(1),self.registration.scope).pathname);
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('apollo-atlas-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET')return
 if(!files.includes(u.pathname)){
  const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)
  if(!['mission/tiles/','mission/thumbs/','mission/data/','mission/sites/','mission/pans/','lunar/'].some(prefix=>path.startsWith(prefix)))return
  e.respondWith((async()=>{
   const cache=await caches.open(name),hit=await cache.match(e.request)
   if(hit)return hit
   const response=await fetch(e.request)
   if(response.ok&&response.status===200)await cache.put(e.request,response.clone()).catch(()=>{})
   return response
  })())
  return
 }
 e.respondWith((async()=>{
 const r=await caches.match(e.request,{ignoreSearch:true})
 if(!r)return fetch(e.request)
 const range=/^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('Range')||'')
 if(!range)return r
 const bytes=await r.arrayBuffer(),start=+range[1],end=Math.min(bytes.byteLength-1,range[2]?+range[2]:Infinity)
 if(start>end)return new Response(null,{status:416})
 return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Content-Length':String(end-start+1),'Content-Type':r.headers.get('Content-Type')||'audio/mpeg'}})
 })())
}