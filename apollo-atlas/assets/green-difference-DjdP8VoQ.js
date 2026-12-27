const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./green-downsun-DWCY-g2E.js","./green-downsun-BFvT5StZ.css"])))=>i.map(i=>d[i]);
import{_ as H}from"./preload-helper-PPVm8Dsz.js";function c(t){return(t<0?"−":t>0?"+":"")+Math.abs(t).toFixed(1)}const _=t=>t>10?"#ffb958":t<-10?"#76e0ff":"#f5f6f9",P=["Ledge","Lower face","Right","Left","Above","Face","Ridge","Lower left"],V="./green/change.json";function G(t){if(t.version!==1||t.target!=="AS15-86-11660"||t.frames.length!==4||t.frames.some(({file:o,sourceId:a},l)=>a!=="AS15-86-"+(11658+l)||o!=="field/"+a+".webp")||t.zones.length!==8||t.zones.some((o,a)=>o.name!==P[a]||o.outline.length!==4)||t.variants.length!==5||t.grid.samples.length!==t.variants[0].n||t.grid.columns!==132||t.grid.rows!==86||t.grid.step!==7)throw Error("Unexpected Green boulder study")}function Z(t,o){G(o);const{grid:a,zones:l,variants:s,frames:v}=o,u=s[0],[y,m]=o.windowHalfPx;t.innerHTML=`
  <div class="gcOptions">
   <label>Region <select id="gcZone">${l.map((e,n)=>`<option value="${n}">${n+1} · ${e.name}</option>`).join("")}</select></label>
   <button id="gcOther" type="button" aria-pressed="false">Other pair</button>
   <button id="gcZoom" type="button" aria-pressed="false">2×</button>
  </div>
  <div id="gcCrops">
   ${v.map(({sourceId:e},n)=>`<figure hidden>
    <div class="gcPhoto"><svg role="img" aria-label="${e}, ${n<2?"before":"after"} sampling" preserveAspectRatio="xMidYMid slice">
     <image width="1600" height="1597" href="./field/${e}.webp"/>
     <path class="gcOutline" fill="none" vector-effect="non-scaling-stroke"/>
    </svg></div>
    <figcaption><b>${n<2?"Before":"After"}</b><a href="./photos.html#id=${e}&amp;scan=field" aria-label="Open ${e} in the photo archive">${e.slice(-5)} ↗</a></figcaption>
   </figure>`).join("")}
  </div>
  <p class="gcCropMissing" role="status" hidden>One or more photographs could not load. The depth results below remain available.</p>
  <div id="gcReading" aria-live="polite" aria-atomic="true"></div>
  <div class="gcMain">
   <div>
    <div class="gcLine"><h3>Depth change</h3><button id="gcOverlay" type="button" aria-pressed="true">Show data</button></div>
    <div id="gcField">
     <svg viewBox="0 0 924 602" preserveAspectRatio="none" aria-hidden="true">
      <image width="1600" height="1597" href="./field/AS15-86-11660.webp" x="-636.5" y="-596.5"/>
     </svg>
     <canvas width="924" height="602" aria-hidden="true"></canvas>
     <svg viewBox="0 0 924 602" preserveAspectRatio="none" aria-hidden="true">
      <rect width="${y*2}" height="${m*2}" fill="none" vector-effect="non-scaling-stroke"/>
     </svg>
    </div>
    <div class="gcLegend"><span>− Nearer</span><span>±10 mm</span><span>+ Farther</span></div>
    <p>DERIVED · Dots mark ${u.n.toLocaleString("en-US")} matched rays on frame 11660. Gaps have no accepted measurement. Tap for the nearest region or choose one above.</p>
   </div>
   <div>
    <h3>What changed?</h3>
    <p>VERIFIED · The crew collected green soil and a fragment of breccia here. <a href="https://ntrs.nasa.gov/citations/19720015164" target="_blank" rel="noopener noreferrer">NASA SP-289, table 5-IV</a></p>
    <p>INFERRED · Part of the ledge appears to have broken away. The lower face appears closer, a weaker signal. Shadows and newly exposed surfaces can also change the stereo match.</p>
    <p>The boxes follow the same viewing rays at each pair’s estimated depth. They cannot identify a particular sample or its volume.</p>
   </div>
  </div>
  <details>
   <summary>Check the eight regions</summary>
   <p>DERIVED · The table gives the middle 80% of matched depths in each region. These ranges describe variation across nearby rays. Overlapping image patches share pixels.</p>
   <table>
    <thead><tr><th scope="col">Region</th><th scope="col">Rays</th><th scope="col">Median<br>mm</th><th scope="col">10–90%<br>mm</th></tr></thead>
    <tbody>${l.map((e,n)=>`<tr><th scope="row"><button type="button" data-zone="${n}">${e.name}</button></th><td>${e.n}</td><td>${c(e.shiftMM[1])}</td><td>${c(e.shiftMM[0])} to ${c(e.shiftMM[2])}</td></tr>`).join("")}</tbody>
   </table>
   <p>INFERRED · The two candidate regions and six nearby checks were selected after inspecting the differences. They are exploratory. The six checks have medians from ${c(Math.min(...u.medianMM.slice(2)))} to ${c(Math.max(...u.medianMM.slice(2)))} mm. A nominal focal length raises one to ${c(Math.max(...s.flatMap(e=>e.medianMM.slice(2))))} mm.</p>
  </details>
  <details>
   <summary>Test the method</summary>
   <p>DERIVED · Two stereo pairs independently estimate the surface before and after collection. They share the camera fit and a scale based on the rover’s 2.286 m wheelbase. The grid samples the optical axis depth every seven pixels. At each point, twelve depth samples must fall within seven pixels in both pairs. Their median absolute deviation must be below 5 mm.</p>
   <p id="gcCorrelation"></p>
   <p>Median changes in millimeters across three stereo grid scales and two lens fits</p>
   <table>
    <thead><tr><th scope="col">Lens fit</th><th scope="col">Grid px</th><th scope="col">Ledge</th><th scope="col">Lower</th></tr></thead>
    <tbody>${s.map((e,n)=>`<tr><th scope="row">${n<3?"Fitted":"Nominal"}</th><td>${e.focalPx}</td><td>${c(e.medianMM[0])}</td><td>${c(e.medianMM[1])}</td></tr>`).join("")}</tbody>
   </table>
   <p>INFERRED · Grid scale is the rectified stereo focal length in pixels. A nominal lens uses six réseau intervals. The fitted model uses 6.341. Shifting hub picks by two pixels changed the fitted scale by −12% to +6%.</p>
  </details>
  <footer>NASA · AS15-86-11658–11661 · Kipp Teague / JSC<br>
   <a href="https://github.com/charlesreid1/apollo/blob/2dcbd61a3507dc972252cc0174358ead116b8474/apollo15/json/surface_29_the_green_boulder_at_station_6a.json#L1223-L1378" target="_blank" rel="noopener noreferrer">Crew account ↗</a>
   <a href="./green/model.json" download="green-model.json">Camera fits</a>
   <a href="./green/change.json" download="green-change.json">Measurements</a>
  </footer>`;const h=e=>t.querySelector("#"+e),i=h("gcField"),p=i.querySelector("canvas"),w=p.getContext("2d"),$=i.querySelector("rect"),S=h("gcZone"),O=Array.from(t.querySelectorAll("figure")),j=t.querySelector(".gcCropMissing");for(const e of t.querySelectorAll("image"))e.addEventListener("error",()=>{j.hidden=!1});for(const[e,n]of a.samples){const r=n*a.unitMM;w.fillStyle=_(r),w.globalAlpha=Math.abs(r)>10?.95:.62,w.fillRect(e%a.columns*a.step+.6,Math.floor(e/a.columns)*a.step+.6,5.8,5.8)}let T=0,C=!1,A=0;function x(){const e=l[A],n=e.shiftMM[1],r=_(n);S.value=String(A);for(const[d,f]of O.entries()){if(f.hidden=![1-T,2+T].includes(d),f.hidden)continue;const R=f.querySelector("svg"),I=R.querySelector("path"),L=e.outline[d],q=L.reduce((M,k)=>M+k[0]/4,0),F=L.reduce((M,k)=>M+k[1]/4,0),b=C?166:332,B=Math.max(0,Math.min(q-b/2,1600-b)),N=Math.max(0,Math.min(F-b/2,1597-b));R.setAttribute("viewBox",[B,N,b,b].join(" ")),I.setAttribute("d","M"+L.map(M=>M.join(" ")).join("L")+"Z"),I.setAttribute("stroke",r),R.setAttribute("aria-label",v[d].sourceId+", "+(d<2?"before":"after")+" sampling, "+e.name)}$.setAttribute("x",String(e.center[0]-a.x-y+a.step/2)),$.setAttribute("y",String(e.center[1]-a.y-m+a.step/2)),$.setAttribute("stroke",r);const g=s.map(d=>d.medianMM[A]);h("gcReading").innerHTML=`<div><small>DERIVED · ${e.name}</small><b style="color:${r}">${c(n)} mm</b></div>
   <div>Median depth change along ${e.n} rays. ${n>0?"Positive means farther from":"Negative means closer to"} the camera.<br>
   Five fits span ${c(Math.min(...g))} to ${c(Math.max(...g))} mm.</div>`,h("gcCorrelation").textContent=`DERIVED · ${e.name} has ${e.n} passing rays out of ${e.tested} depth matches. Each 13 × 13 patch must have normalized correlation above 0.68 in both pairs. Median correlations are ${e.ncc[0][0].toFixed(2)} before and ${e.ncc[1][0].toFixed(2)} after. Assigning the other pair’s depth gives ${e.ncc[0][1].toFixed(2)} and ${e.ncc[1][1].toFixed(2)}. This checks consistency on the same film.`}function D(e){A=e,x()}function E(e,n){const r=h(e);r.onclick=()=>{const g=r.getAttribute("aria-pressed")!=="true";r.setAttribute("aria-pressed",String(g)),n(g)}}E("gcOther",e=>{T=e?1:0,x()}),E("gcZoom",e=>{C=e,x()}),E("gcOverlay",e=>{p.hidden=!e}),S.onchange=()=>D(Number(S.value)),i.onclick=e=>{const n=i.getBoundingClientRect(),r=(e.clientX-n.left)/n.width*p.width+a.x-a.step/2,g=(e.clientY-n.top)/n.height*p.height+a.y-a.step/2,d=l.map(f=>Math.hypot(f.center[0]-r,f.center[1]-g));D(d.indexOf(Math.min(...d)))};for(const e of t.querySelectorAll("button[data-zone]"))e.onclick=()=>{D(Number(e.dataset.zone)),S.focus({preventScroll:!0}),t.closest("dialog")?.scrollTo(0,0)};x()}async function Y(){if(document.getElementById("gcStudy"))return;const t=document.getElementById("greenChange"),o=document.createElement("dialog");o.id="gcStudy",o.setAttribute("aria-labelledby","gcHeading"),o.innerHTML=`<div class="gcBar"><div><small>APOLLO 15 · STATION 6A</small><h2 id="gcHeading">Before and after sampling</h2></div>
  <button type="button" autofocus>Done</button></div>
  <div class="gcMode" role="group" aria-label="Station 6A study">
   <button type="button" id="gcCompare" aria-controls="gcBody" aria-pressed="true">Sampling</button>
   <button type="button" id="gcDownSun" aria-controls="gcDown" aria-pressed="false">3D relief</button>
  </div>
  <div id="gcDown" hidden></div><div id="gcBody" aria-busy="true">Loading depth measurements…</div>`,document.body.append(o);const a=o.querySelector("#gcBody"),l=new AbortController,s=o.querySelector("#gcDown"),v=o.querySelector("#gcCompare"),u=o.querySelector("#gcDownSun");let y,m=!1;async function h(i){if(o.scrollTop=0,v.setAttribute("aria-pressed",String(!i)),u.setAttribute("aria-pressed",String(i)),o.querySelector("#gcHeading").textContent=i?"The down-Sun pair":"Before and after sampling",a.hidden=i,s.hidden=!i,!(!i||m)){m=!0,s.textContent="Loading the stereo points…",s.setAttribute("aria-busy","true");try{const{showDownSun:p}=await H(async()=>{const{showDownSun:w}=await import("./green-downsun-DWCY-g2E.js");return{showDownSun:w}},__vite__mapDeps([0,1]),import.meta.url);o.open&&(y=await p(s,l.signal))}catch{o.open&&(m=!1,s.innerHTML='<p role="status">The depth study could not load. Open <a href="./photos.html#id=AS15-90-12199&amp;scan=field">12199</a> or <a href="./photos.html#id=AS15-90-12200&amp;scan=field">12200</a> to inspect the original photographs.</p>')}finally{s.removeAttribute("aria-busy")}}}v.onclick=()=>h(!1),u.onclick=()=>h(!0),o.querySelector("button").onclick=()=>o.close(),o.onclose=()=>{l.abort(),y?.(),o.remove(),t?.isConnected&&t.focus({preventScroll:!0})},o.showModal();try{const i=await fetch(V,{signal:l.signal});if(!i.ok)throw Error("Depth data unavailable");const p=await i.json();o.open&&Z(a,p)}catch{o.open&&(a.innerHTML='<p role="status">The comparison could not load. You can still inspect <a href="./photos.html#id=AS15-86-11660&amp;scan=field">the flight photographs</a>.</p>')}finally{a.removeAttribute("aria-busy")}}export{Y as showGreenChange};
