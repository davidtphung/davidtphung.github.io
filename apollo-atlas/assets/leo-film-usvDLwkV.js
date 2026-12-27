import{e as z,h as te,g as oe}from"./clocks-ULZXHqcU.js";function se(t,e,n,a){const[m,l,p,o,b,v,r,u,k,y,c,h]=n.sweep[a+10],[f,g]=t.center;return t.coast[e].map(([w,d,T])=>{const A=w-m,S=d-l,D=T-p,C=n.f/(y*A+c*S+h*D);return[f+C*(o*A+b*S+v*D),g+C*(r*A+u*S+k*D)]})}function ae(t,e,n){const[a,m,l,p,o,b,v,r,u,k,y,c]=e.sweep[n+10],[h,f]=t.center,g=t.shape[0],w=6378.137,d=6356.752314245,T=a/w,A=m/w,S=l/d,D=T*T+A*A+S*S-1,C=(L,j)=>{const x=L-h,I=j-f,R=(p*x+v*I+k*e.f)/w,W=(o*x+r*I+y*e.f)/w,$=(b*x+u*I+c*e.f)/d;return(T*R+A*W+S*$)**2-D*(R*R+W*W+$*$)},H=[];for(let L=40;L<g-18;L+=8){let j=4,x=640;if(!(C(L,j)>0||C(L,x)<0)){for(let I=0;I<16;I++){const R=(j+x)/2;C(L,R)<0?j=R:x=R}H.push([L,(j+x)/2])}}return H}function ie([t,e],n){let a=1/0,m=[0,0];for(let l=1;l<n.length;l++){const[p,o]=n[l-1],b=n[l][0]-p,v=n[l][1]-o,r=Math.max(0,Math.min(1,((t-p)*b+(e-o)*v)/(b*b+v*v||1))),u=p+b*r,k=o+v*r,y=(u-t)**2+(k-e)**2;y<a&&(a=y,m=[u,k])}return{distance:Math.sqrt(a),point:m}}function J(t){const e=t.slice().sort((m,l)=>m-l),n=e.length,a=m=>{const l=(n-1)*m,p=Math.floor(l);return e[p]+(e[Math.ceil(l)]-e[p])*(l-p)};return{n,median:a(.5),p90:a(.9),rms:Math.sqrt(e.reduce((m,l)=>m+l*l,0)/n),max:e[n-1]}}function ne(t,e,n,a=0){const m=[],l=[],p=e.observations.map(([o,b,v])=>{const r=se(t,o,n,a),u=v.map(k=>{const y=ie(k,r);return(b?m:l).push(y.distance),{pixel:k,match:y.point}});return{key:o,training:b,line:r,checks:u}});return{fit:J(m),test:J(l),traces:p}}const U=["AS07-11-2000","AS07-11-2003","AS07-11-2007","AS07-11-2008","AS07-11-2009","AS07-11-2010"],K=t=>!!(t&&U.includes(t)),Q="./flights/leo-film7.json",M=t=>t.toFixed(2),_=t=>oe(Math.round(t)),Y=([t,e])=>`${M(Math.abs(t))}° ${t<0?"S":"N"} · ${M(Math.abs(e))}° ${e<0?"W":"E"}`,X=t=>t.slice(-4),E=(t,e)=>te(t,e,"lf-link"),O=(t,e)=>`<details><summary>${z(t)}</summary>${e}</details>`;function re(){return`<div class="lf-header">
    <div><p id="lf-label">Apollo 7  /  Magazine 11</p><h2 id="lf-title">Check the camera</h2></div>
    <button type="button" class="lf-close" aria-label="Close camera study">×</button>
  </div>
  <div class="lf-scroll">
    <div class="lf-stage">
      <div class="lf-frames" aria-label="Select a film frame" role="group">${U.map(t=>`<button type="button" data-frame="${t}" aria-label="Frame ${t}">${X(t)}</button>`).join("")}</div>
      <div class="lf-plane">
        <div class="lf-film">
          <img alt="" width="979" height="1024">
          <canvas width="979" height="1024" aria-hidden="true"></canvas>
        </div>
        <div class="lf-zoom" aria-label="Photo zoom" role="group">
          <button type="button" aria-label="Zoom out" data-zoom="-1">−</button>
          <button type="button" aria-label="Fit full frame" data-zoom="0">1×</button>
          <button type="button" aria-label="Zoom in" data-zoom="1">+</button>
        </div>
        <span class="lf-picError" role="status" hidden></span>
      </div>
      <div class="lf-options" role="group" aria-label="Photograph overlays">
        <button type="button" data-switch="shore" aria-pressed="true"><span aria-hidden="true">━</span> Coast</button>
        <button type="button" data-switch="train" aria-pressed="false"><span aria-hidden="true">●</span> Fit</button>
        <button type="button" data-switch="test" aria-pressed="true"><span aria-hidden="true">◇</span> Check</button>
        <button type="button" data-switch="more" aria-pressed="false" hidden></button>
      </div>
      <div class="lf-timer">
        <label for="lf-slide">Shutter <output for="lf-slide">0 s</output></label>
        <input id="lf-slide" type="range" value="0" min="-10" max="10" step="1" disabled>
        <button type="button" class="lf-reset">Reset</button>
      </div>
    </div>
    <article class="lf-report">
      <div class="lf-note" role="status">Loading camera data…</div>
      <div class="lf-actions"></div>
      <div class="lf-body"></div>
    </article>
  </div>`}function le(t,e,n,a,m,l,p){const o=t.getContext("2d"),[b,v]=e.shape;o.clearRect(0,0,b,v);const r=(c,h,f=[])=>{o.strokeStyle=o.fillStyle=c,o.lineWidth=h*p,o.setLineDash(f.map(g=>g*p))},u=c=>{o.beginPath(),c.forEach(([h,f],g)=>g===0?o.moveTo(h,f):o.lineTo(h,f)),o.stroke()},k=([c,h],f,g,w=4)=>{const d=w*p;o.beginPath(),f==="diamond"?(o.moveTo(c,h-d),o.lineTo(c+d,h),o.lineTo(c,h+d),o.lineTo(c-d,h),o.closePath()):f==="circle"?o.arc(c,h,d,0,Math.PI*2):(o.moveTo(c-d,h),o.lineTo(c+d,h),o.moveTo(c,h-d),o.lineTo(c,h+d)),o.setLineDash([]),o.lineWidth=3.6*p,o.strokeStyle="#061925",o.stroke(),o.strokeStyle=o.fillStyle=g,o.lineWidth=1.7*p,f==="circle"?o.fill():o.stroke()},y=ne(e,n,a,m);if(o.save(),o.translate(.5,.5),o.lineJoin="round",o.beginPath(),o.rect(31,5,936,974),o.clip(),l.shore)for(const c of y.traces)r("#08192eb0",3),u(c.line),r("#64f1ff",1.25),u(c.line);if(l.more&&n.limb)r("#fff4ac",1.5,[6,3]),u(ae(e,a,m)),r("#a4ffbd",1.5),u(n.limb.blue);else if(l.more)for(const c of e.pairs){if(c.a!==n.id&&c.b!==n.id)continue;const h=c.a===n.id;for(const[f,[g,w,d,T]]of c.matches.entries()){if(!h&&m===0){const[A,S]=c.residuals[f];r("#ffe494",1),u([[d,T],[d+A,T+S]])}k(h?[g,w]:[d,T],"cross",c.train?"#b7ff9d":"#ffb2ef",3)}}for(const c of y.traces)if(c.training?l.train:l.test)for(const{pixel:h,match:f}of c.checks){const g=c.training?"#fcfffc":"#ffcb75";r("#132135",2.6),u([h,f]),r(g,1.25),u([h,f]),k(h,c.training?"circle":"diamond",g,3.15)}return o.restore(),y}function ce(t,e){if(e.limb)return O("Check the blue edge",`<p>DERIVED · In this frame the blue gradient peaks at a median tangent height of ${e.limb.percentiles[1]} km. The middle 80% span ${e.limb.percentiles[0]} to ${e.limb.percentiles[2]} km.</p>
    <p>Turn on Limb. The solid green line follows the change in blue. The dashed yellow line marks the geometric WGS84 horizon.</p>
    <p>${z(e.limb.method)}</p>`);if(!t.pairs.some(a=>a.a===e.id||a.b===e.id))return"";const n=t.pairs.find(a=>!a.train).summary;return O("Test the three-frame fit",`<p>DERIVED · Turn on Ties to see candidate matches across the canal. Green crosses helped fit the cameras. Pink crosses mark the reserved 2007–2009 pair. Yellow lines in the second photo of each pair connect observed and predicted pixels at zero offset.</p>
    <p>Red-channel RootSIFT matches were checked in both directions. A position counted at most once per 12 px tile in the earlier frame. The test pair stayed out of the fit, along with ${t.suppressed} adjacent-pair matches within 6 px of its positions.</p>
    ${t.pairs.map(a=>`<p><strong>${X(a.a)} → ${X(a.b)} · ${a.train?"fit":"check"}</strong><br>${B(a.summary)}</p>`).join("")}
    <p>One ${M(n.max)} px miss pulls the test RMS far above its median. These are unfiltered geometric errors, including possible false matches and terrain above the ellipsoid.</p>`)}function B(t){return`${t.n} points · ${M(t.median)} px median · ${M(t.rms)} px RMS · ${M(t.max)} px worst`}function de(t,e,n){const a=n.camera,m=e.id,l=t.frames.find(r=>r.clock)?.clock,p=e.singles.find(r=>Math.abs(r.t-n.t)<120),o=t.pairs.some(r=>r.a===m||r.b===m),b=e.clock?`The NASA caption gives GET ${z(e.clock.printed)} to the minute. The camera fit falls inside that minute. The caption stays on the timeline.`:"This frame has no independent exposure clock in this study. Its model time is approximate.";return`<p class="lf-grade">${`INFERRED · ${n.confidence} confidence`}</p>
    <p>${b}${o?" Three frames share a fitted lens scale.":""}</p>
    ${e.rival?"<p>The later orbit fits the training marks more closely. Its lake and coastal checks fall much farther away. Switch passes to compare.</p>":""}
    <p class="lf-legend">Move the shutter by up to ten seconds. The camera keeps the same orientation in space. The film stays fixed.</p>
    <div class="lf-links">${E("3D flight","./mission/#/flight?m=a7&t="+Math.round(n.t))}
      ${E("Photograph","./photos.html#id="+m)}${E("Open JPEG","./"+e.edition)}</div>
    ${ce(t,e)}
    ${O("Camera and residuals",`<p>DERIVED · At the fitted time, a reconstructed spacecraft state maps to the following WGS84 positions.</p>
      <dl><dt>Below the CSM</dt><dd>${Y([a.lat,a.lon])}</dd>
      <dt>Altitude</dt><dd>${M(a.km)} km</dd>
      <dt>Inertial speed</dt><dd>${a.kmps.toFixed(3)} km/s</dd>
      <dt>Optical axis on Earth</dt><dd>${Y(n.center)}</dd>
      ${e.subject?`<dt>Catalog target</dt><dd>${Y(e.subject)}</dd>`:""}
      <dt>Lens scale</dt><dd>${M(n.f)} px</dd></dl>
      <p>White circles were used to fit the shore. Orange diamonds were set aside. Each line joins a click to the nearest point on its assigned shoreline.</p>
      <p><strong>Fit</strong><br>${B(n.train)}</p>
      <p><strong>Check</strong><br>${B(n.test)}</p>
      <p>The orbit comes from the Apollo 7 report and a force model. Shifting the assumed lens scale or center moved this estimate by up to ${M(Math.max(...n.stress.map(r=>Math.abs(r.dt))))} s on the selected orbit. This test excludes systematic clock, map and trajectory errors.</p>
      <p>Modern coastlines differ from 1968. The model uses WGS84 at sea level and −400 m at the Dead Sea. It ignores relief, clouds, refraction, film and lens distortion.</p>`)}
    ${O("Compare six orbital passes",`<p>DERIVED · Shoreline-only RMS in pixels for six candidate passes near the early caption times. Each row fits a single camera to its own training marks at a fixed 1,328 px lens scale.${o?" The selected model also uses matches between photographs.":""}</p>
      <table><thead><tr><th scope="col">GET</th><th scope="col">Fit</th><th scope="col">Check</th></tr></thead>
      <tbody>${e.singles.map(r=>`<tr ${r===p?'class="lf-selected"':""}><th scope="row">${_(r.t)}${r.visible?"":"*"}</th><td>${M(r.fit)}</td><td>${M(r.test)}</td></tr>`).join("")}</tbody></table>
      ${e.singles.some(r=>!r.visible)?"<p>* At least one guide point is out of sight.</p>":""}
      <p>The highlighted row is on the selected orbit. The search considers chronology, visible geometry and the 2008 caption. Reserved errors informed the review. Other days and orientations may also fit.</p>`)}
    ${O("Sources and rights",`<p>${z(e.credit)} · ${z(e.rightsLabel)} · ${z(e.rights)}. This 979 × 1,024 copy is a reduced scan.</p>
      <div class="lf-links">${E("Photo archive",e.archive)}${E("Scan mirror",e.mirror)}${E("Frame index",e.index)}
        ${e.subjectSource?E("NASA subject",e.subjectSource):""}
        ${E("1999 clock",t.clock.source)}${l?E("2008 clock",l.source):""}</div>
      <p>Natural Earth · Public-domain 1:10 million coastline and lakes. Pixel measurements and camera solutions are derived for the Atlas.</p>
      <div class="lf-links">${E("Natural Earth terms",t.rightsSource)}
        ${E("Coast",t.sources.coastline.url)}${E("Lakes",t.sources.lakes.url)}
        ${E("Camera data",Q)}${E("Trajectory sources","./flights/leo7.json")}</div>`)}`}let G,V;function fe(t){if(!K(t))return;V?.close();const e=document.createElement("dialog"),n=new AbortController;V=e,e.className="leo-film",e.setAttribute("aria-labelledby","lf-title lf-label"),e.innerHTML=re();const a=s=>e.querySelector(s),m=a(".lf-plane"),l=a(".lf-film"),p=a(".lf-note"),o=a(".lf-picError"),b=a(".lf-actions"),v=a("img"),r=a("canvas"),u=a("#lf-slide"),k={shore:!0,train:!1,test:!0,more:!1},y=a("[data-switch=more]"),c=new URLSearchParams(location.hash.slice(1)),h=location.pathname.endsWith("/flights.html")&&c.get("m")==="7";let f=1,g=!1,w,d,T;const A=Array.from(e.querySelectorAll("[data-frame]")),S=Array.from(e.querySelectorAll("[data-zoom]")),D=Array.from(e.querySelectorAll("[data-switch]")),C=()=>e.close();a(".lf-close").onclick=C,c.delete("fit");let H=location.hash;function L(s){if(!h||location.hash!==H)return;const i=new URLSearchParams(c);s&&i.set("fit",s),history.replaceState(history.state,"","#"+i.toString()),H=location.hash}function j(){u.value="0",x()}function x(){if(!d||!T||!e.open)return;const s=u.valueAsNumber,i=Math.min(2.4,Math.max(.75,r.width/Math.max(1,l.offsetWidth))),P=le(r,w,d,T,s,k,i),F=s>0?"+"+s:String(s);a("output").textContent=F+" s";const ee=_(T.t+s);u.setAttribute("aria-valuetext",`${F} seconds. Check error ${M(P.test.median)} pixels.`),p.innerHTML=`<h3>${z(d.title)}</h3>
      <p class="lf-time">${s===0?"Fitted":"Trial"} GET <strong>${ee}</strong></p>
      <dl class="lf-score">
        <div><dt>Fit · ${P.fit.n}</dt><dd>${M(P.fit.median)} px</dd></div>
        <div><dt>Check · ${P.test.n}</dt><dd>${M(P.test.median)} px</dd></div>
      </dl>
      <small>Median distance to shore · DERIVED</small>`}function I(s){const i=a(".lf-lens"),P=(i.scrollLeft+i.clientWidth/2)/Math.max(1,i.scrollWidth),F=(i.scrollTop+i.clientHeight/2)/Math.max(1,i.scrollHeight);f=Math.max(1,Math.min(5,s)),l.style.width=f*100+"%",i.scrollLeft=P*i.scrollWidth-i.clientWidth/2,i.scrollTop=F*i.scrollHeight-i.clientHeight/2,i.tabIndex=f>1?0:-1,i.classList.toggle("zoomed",f>1),S[0].disabled=f===1,S[1].textContent=f+"×",S[2].disabled=f===5,x()}function R(s){if(g=s&&!!d.rival,T=g?d.rival:d.pose,b.innerHTML="",d.rival){const i=document.createElement("button");i.type="button",i.className="lf-rival",i.textContent=g?"Show earlier pass":"Show later pass",i.onclick=()=>{R(!g),a(".lf-rival").focus({preventScroll:!0})},b.append(i)}a(".lf-body").innerHTML=de(w,d,T),j()}function W(s){d=w.frames.find(i=>i.id===s),!(!d||!e.open)&&(L(s),A.forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.frame===s))),a("#lf-title").textContent=s,o.hidden=!0,v.alt=s+" · "+d.title+" · NASA photograph",v.src="./"+d.edition,r.hidden=!1,y.hidden=!d.limb&&!w.pairs.some(i=>i.a===s||i.b===s),y.innerHTML=`<span aria-hidden="true">${d.limb?"⌒":"+"}</span> ${d.limb?"Limb":"Ties"}`,y.setAttribute("aria-pressed","false"),k.more=!1,a(".lf-report").scrollTop=0,u.disabled=!1,R(!1),I(1))}v.onerror=()=>{o.textContent="Scan unavailable. Reconnect or download the early photographs in Offline.",o.hidden=!1,r.hidden=!0},v.onload=()=>{o.hidden=!0,r.hidden=!1};const $=document.createElement("div");$.className="lf-lens",$.setAttribute("role","region"),$.setAttribute("aria-label","Zoomed film. Pan by scrolling or using the arrow keys."),m.insertBefore($,l),$.append(l);let N;$.onpointerdown=s=>{f===1||s.pointerType!=="mouse"||s.button!==0||(s.preventDefault(),$.setPointerCapture(s.pointerId),N={x:$.scrollLeft+s.clientX,y:$.scrollTop+s.clientY})},$.onpointermove=s=>{!N||!$.hasPointerCapture(s.pointerId)||($.scrollLeft=N.x-s.clientX,$.scrollTop=N.y-s.clientY)},$.onlostpointercapture=()=>{N=void 0},u.oninput=x,a(".lf-reset").onclick=j,D.forEach(s=>s.onclick=()=>{const i=s.dataset.switch;s.setAttribute("aria-pressed",String(k[i]=!k[i])),x()}),A.forEach(s=>s.onclick=()=>{w&&W(s.dataset.frame)}),S.forEach(s=>s.onclick=()=>{const i=Number(s.dataset.zoom);I(i?f+i:1)});const Z=new ResizeObserver(x);Z.observe(l),e.addEventListener("keydown",s=>s.stopPropagation()),e.addEventListener("click",s=>{if(s.target!==e)return;const i=e.getBoundingClientRect();(s.clientX<i.left||s.clientX>i.right||s.clientY<i.top||s.clientY>i.bottom)&&C()}),e.addEventListener("close",()=>{V===e&&(K(new URLSearchParams(location.hash.slice(1)).get("fit")||"")&&L(),V=void 0),Z.disconnect(),n.abort(),e.remove()},{once:!0}),addEventListener("hashchange",C,{signal:n.signal}),document.body.append(e),e.showModal();async function q(){try{if(!G){const s=await fetch(Q,{signal:n.signal});if(!s.ok)throw new Error("Frame record unavailable");const i=await s.json();if(!U.every(P=>i.frames.some(F=>F.id===P&&F.edition==="contacts/"+P+".jpg")))throw new Error("Incomplete camera set");G=i}if(n.signal.aborted||!e.open)return;w=G,W(t)}catch{n.signal.aborted||(G=void 0,p.textContent="Camera data unavailable. Reconnect or download Flight records in Offline.",b.innerHTML='<button type="button" class="lf-retry">Retry</button>',a(".lf-retry").onclick=()=>{b.innerHTML="",q()})}}q()}export{J as d,K as h,ie as n,fe as o};
