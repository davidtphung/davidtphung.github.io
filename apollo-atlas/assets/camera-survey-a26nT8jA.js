import{g as $,a as U}from"./worlds-C6lm4U0c.js";import{e as v,c as ie,g as se,D as me}from"./clocks-zQnH-5Lc.js";import{j as pe,g as fe}from"./data-Rwp0oYAE.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";import"./world-visor-daToHH3A.js";import"./routes-CgvCk1l7.js";import"./drivetrain-Bs1CCVuT.js";import"./three.core-DTpK0bVd.js";import"./world-contact-B3yhlQPu.js";import"./three.module-DOmXh4Xo.js";import"./world-terrain-C9YkvDKQ.js";import"./world-shader-CgGqPSJ4.js";import"./world-foil-BfqRN6gi.js";import"./GLTFLoader-CWi-fgig.js";import"./world-roving-CRuPixkm.js";import"./world-gear-finish-B4flTyCA.js";import"./earth-material-BGk4cwF3.js";import"./sweep-index-uDk0Zjp5.js";/* empty css            */import"./world-seq-BEPbTsUe.js";import"./world-cabin-DOMVIPUN.js";import"./orbit-model-DeBmvTNV.js";import"./orbit-BzES-0AV.js";import"./world-hardware-BkT95Clp.js";import"./world-hardware-data-CEms7qni.js";import"./world-stereo-mNIxv7zC.js";import"./surveyor-projection-Lpihx_Lk.js";import"./data-pack-dnRDd-Oo.js";import"./photo-library-Pl1E2p5K.js";import"./mission-radio-pages-BgtSeJ2S.js";import"./local-scans-CZShSFZc.js";import"./leo-context-BkkvI-Uz.js";import"./history-BllPPeD0.js";import"./history-images-DxLQmZaz.js";const G=t=>t.toFixed(1),w=t=>t.toFixed(2),ne=(t,e,i)=>w(Math.abs(t))+" m "+(t<0?i:e),ue=t=>G(t)+"° "+["N","NE","E","SE","S","SW","W","NW"][Math.round(t/45)%8],j=(t,e=0)=>(t<0?"−":t>0?"+":"")+Math.abs(t).toFixed(e),W=t=>t.slice(-4),te=t=>"#survey-"+t,$e={e:0,s:0},{abs:ae,max:ce,round:ee,hypot:oe,sin:le,cos:ve}=Math;let de;async function ge(){const t=U+"sites/a12/",i=(await pe(t+"relief.json")).tiles.find(f=>f.file==="relief-site.bin"),o=await fe(t+i.file,i.width,i.scale,i.zRef);if(o.length!==i.width*i.height)throw Error("Truncated height data");const{step:s,x0:p,z0:r,width:u}=i,b=-620,g=-360,n=document.createElement("canvas");n.width=ee(1160/s),n.height=ee(820/s);const c=n.getContext("2d"),h=c.createImageData(n.width,n.height),d=ee((g-r)/s)*u+ee((b-p)/s);for(let f=0,x=0;f<n.height;++f)for(let L=0;L<n.width;++L){const y=d+f*u+L,I=o[y+1]-o[y-1],N=o[y+u]-o[y-u],T=33+ie((I+N)/(2*s),-.4,.4)*78;h.data[x++]=T*.71,h.data[x++]=T*1.16,h.data[x++]=T*1.52,h.data[x++]=255}return c.putImageData(h,0,0),{canvas:n,west:b-s/2,north:g-s/2,step:s,source:i.catalog}}function ye(){return de??=ge().catch(t=>{throw de=void 0,t})}const X=[{name:"Site",spacing:50},{name:"Station",spacing:10},{name:"Close",spacing:2}],xe=200,C=480,k=408,D="#ffca70",H="#92e9ff",re="#e3c4ff",M="#eaf7ff",be=["ALSEP","S3-1","BK-1","HO-SV-2"];function Z(t,e,i,o,s,p=15,r="left"){t.save(),t.font=`600 ${p}px system-ui,sans-serif`,t.lineWidth=4,t.lineJoin="round",t.textAlign=r,t.strokeStyle="#07121ee0",t.strokeText(e,i,o),t.fillStyle=s,t.fillText(e,i,o),t.restore()}function S(t,e,i,o,s=1){t.strokeStyle=o,t.lineWidth=s,t.beginPath(),t.moveTo(e.x,e.y),t.lineTo(i.x,i.y),t.stroke()}function we(t,e,i,o){t.fillStyle=o,t.strokeStyle="#081421",t.lineWidth=1.3,t.fillRect(e.x-i,e.y-i,2*i,2*i),t.strokeRect(e.x-i,e.y-i,2*i,2*i)}function Y(t,e,i,o,s,p=1){t.beginPath(),t.arc(e.x,e.y,i,0,Math.PI*2),t.fillStyle=s,t.fill(),t.strokeStyle=o,t.lineWidth=p,t.stroke()}function Ee(t,e,i,o,s,p){const r=t.getContext("2d"),u=X[o].spacing,b=o===0,g=b?{e:10,s:35}:i,n=xe/(u*4),c=({e:a,s:l})=>({x:C*.5+(a-g.e)*n,y:k*.5+(l-g.s)*n}),h=({x:a,y:l},m=0)=>a>=m&&a<=C-m&&l>=m&&l<=k-m,d=c($e),f=c(i);if(r.setTransform(t.width/C,0,0,t.height/k,0,0),r.fillStyle="#0c1e30",r.fillRect(0,0,C,k),p){const a=c({e:p.west,s:p.north});r.globalAlpha=.8,r.drawImage(p.canvas,a.x,a.y,p.canvas.width*p.step*n,p.canvas.height*p.step*n),r.globalAlpha=1}const x=u*n;r.setLineDash([2,4]);for(let a=d.x%x;a<C;a+=x)S(r,{x:a,y:0},{x:a,y:k},"#d9efff49");for(let a=d.y%x;a<k;a+=x)S(r,{x:0,y:a},{x:C,y:a},"#d9efff49");r.setLineDash([]);const L=(s?.tracks||[]).slice().sort((a,l)=>+(a.id===i.route?.track)-+(l.id===i.route?.track));for(const a of L){const l=a.id===i.route?.track,m=a.fixes.filter(E=>!a.suppressed.includes(E[0]));r.beginPath();for(let E=0;E<m.length;E++){const[A,O,V,_]=m[E],q=c({e:O,s:V});E&&_&&m[E-1][3]&&m[E-1][0]<A?r.lineTo(q.x,q.y):r.moveTo(q.x,q.y)}r.strokeStyle=l?"#ecf7ffbd":"#ceebff4a",r.lineWidth=l?1.8:1,r.stroke()}const y=[];for(const a of e){const l=c(a);h(l)&&(y.push({...l,frame:a}),a!==i&&Y(r,l,b?3.5:4,a.src?"#0a1d2d":M,a.src?H:"#162737",1.25))}const I=t.clientWidth<395?17:14;if(b)for(const a of be){const l=y.filter(V=>V.frame.route?.station===a);if(!l.length)continue;const m=l.reduce((V,_)=>V+_.x,0)/l.length,E=l.reduce((V,_)=>V+_.y,0)/l.length,A=m>C*.68?"right":"left";Z(r,a,m+(A==="right"?-1:1)*22,E-12,"#dce7f2",I,A)}h(d,7)&&(Y(r,d,7,H,"#102c36",2),S(r,{x:d.x-5,y:d.y},{x:d.x+5,y:d.y},H,2),S(r,{x:d.x,y:d.y-5},{x:d.x,y:d.y+5},H,2),(oe(d.x-f.x,d.y-f.y)>26||b)&&Z(r,"Intrepid",d.x+17,d.y+23,H,I));const N=i.route,z=i.agreement;if(N){const a=c(N);r.setLineDash([4,3]),S(r,f,a,D,2),r.setLineDash([]),we(r,a,5,M)}if(z){const a=c(z);S(r,f,a,re,1.5),Y(r,a,6,re,"#1f142e",2)}const T=i.heading*me,F=(a,l=0)=>({x:f.x+a*le(T+l),y:f.y-a*ve(T+l)}),J=F(b?37:55);S(r,f,J,"#162131",6),S(r,f,J,D,3);const K=F(b?24:41,-.19),P=F(b?24:41,.19);r.fillStyle=D,r.beginPath(),r.moveTo(J.x,J.y),r.lineTo(K.x,K.y),r.lineTo(P.x,P.y),r.fill(),Y(r,f,9,D,"#081825",2.75),Y(r,f,4,D,D);const Q=f.y>46?f.y-16:f.y+23,B=le(T)>.25?"right":"left";Z(r,W(i.id),f.x+(B==="left"?14:-14),Q,D,I+2,B);const R=C-26;Z(r,"N",R,27,M,15,"center"),S(r,{x:R,y:36},{x:R,y:57},M,2),S(r,{x:R,y:36},{x:R-6,y:44},M,2),S(r,{x:R,y:36},{x:R+6,y:44},M,2),Z(r,u+" m",18,k-32,M,I);for(const a of[18,18+x])S(r,{x:a,y:k-24},{x:a,y:k-17},M,2);return S(r,{x:18,y:k-18},{x:18+x,y:k-18},M,2),t.setAttribute("aria-label",`${X[o].name} map, north up. ${i.id}, ${ue(i.heading)}. ${y.length} positions in view. Use arrow keys or the frame menu to move.`),y}function De(t){const{summary:e,optics:i}=t;return`<div class="surveyCredit">
  <p>Camera measurements by ${$(t.dataset,"Vladislav-Veniamin Pustynski")} via
   ${$(t.project,"RaunakDune / Shared-Yaw")} · ${$(t.license,t.rights)}</p>
  <small>DERIVED · Axis conversion, frame IDs and route comparisons by Apollo Atlas.</small>
 </div>
 <details class="surveyMethod">
  <summary>Sources, comparisons and limits</summary>
  <p>INFERRED · ${v(t.limits)} The route origin is ${ae(t.datum.lat)}° S, ${ae(t.datum.lon)}° W. ${v(t.datum.note)}</p>
  <p>DERIVED · ${v(t.changes)} ${e.direct} full identifiers and ${e.uniqueSuffix} unique suffixes match the photo index.
  ${e.previews} previews and ${e.scans} full scans cover ${e.local} distinct photos. The remaining records link to the archive.
  The statistics below describe that original survey. <a href="#survey-AS12-47-6897">Frame 6897 →</a> has a second fit using the JSC copy.</p>
  <p>${$(t.source,"Camera table")} · ${$(t.basis,"Axis convention")} ·
   ${$(t.attribution,"Credit and licensing")} · ${$(t.paper,"Study")} ·
   ${$("./photo-control.json","Data and checksums")}</p>
  <p>DERIVED · ${e.separationM.count} LROC route positions differ from the survey by a median of ${w(e.separationM.median)} m.
   The 90th percentile is ${w(e.separationM.p90)} m and the largest gap is ${w(e.separationM.maximum)} m.
   ${e.noRoute} photographs have no route match. Lines connect published positions, with gaps where observations are missing.</p>
  <p>DERIVED · ${e.clock.sharedCue} times reuse the route cue. Of ${e.clock.distinctSources} times from separate sources, ${e.clock.disagreements} differ by over five seconds. Neither clock establishes the shutter time.</p>
  <p>DERIVED · For ${e.turnsDifferenceDeg.count} neighboring pairs, the median absolute change in heading between the survey and the relative photo fit differs by ${w(e.turnsDifferenceDeg.median)}°.
   For the ${e.beanSeparationM.count} photos in Bean’s panorama, the median position difference is ${w(e.beanSeparationM.median)} m and the median absolute bearing difference is ${w(e.beanDifferenceDeg.median)}°.</p>
  <p>DERIVED · Repeating the fit at ${i.lensMm} mm instead of ${i.primaryMm} mm gives a median bearing difference of ${w(i.differenceDeg.median)}°.
   ${i.holdoutInliers} of ${i.holdout} held-out matches fall within 4 px. The original ${i.primaryMm} mm fit stays in the panorama.
   The ${$(i.source,"alternate focal length")} comes from a secondary source. No calibration for this exact camera was obtained.</p>
  <p>DERIVED · ${t.tilt.accepted} of ${t.tilt.attempted} additional photos passed a conditional tilt test against the
   ${$(t.tilt.source,"NAC terrain model")}. ${t.tilt.ambiguous} had a nearly equivalent solution at another heading or on a flat horizon.
   ${v(t.tilt.method)}</p>
  <p>${v(t.tilt.selection)}</p>
  <p>${v(t.tilt.limits)}</p>
  <p>${v(t.access)}</p>
  <p>${v(t.imageCredit)} ${v(t.routeCredit)} · ${$(t.routeSource,"Surface tracks")} ·
   ${$(U+"sites/a12/relief.json","Elevation data and credits")}</p>
  <p>DERIVED · The relief layer shades the local 2 m NAC_DTM_APOLLO12 height grid from the northwest to make slopes readable. The lighting is illustrative. Terrain between grid points is interpolated.</p>
 </details>`}function Se(t,e){const i=t.tilt.probe,o=i.point,s=n=>36+31*(n.e-114.8),p=n=>65+31*(n.s-102),r=n=>[s(n).toFixed(2),p(n).toFixed(2)].join(","),u=i.observations.map(n=>({q:n,st:t.frames[n.id]})),b=u.map(({q:n,st:c},h)=>{const d=c===e,f=[329,329,67,323,323,320][h],x=[240,271,344,157,126,73][h];return`<path d="M${r(o)}L${r(c)}" stroke="${d?D:H}" opacity="${d?1:.55}" stroke-width="${d?3:1.5}"/>
  <path d="M${r(c)}L${f-7},${x-6}" stroke="#d7e8f58f" stroke-dasharray="3 3"/>
  <circle cx="${s(c)}" cy="${p(c)}" r="${d?6:3}" fill="${d?D:H}"/>
  <text x="${f}" y="${x}" style="fill:${d?D:M}">${W(n.id)}</text>`}).join(""),g=u.map(({q:n,st:c})=>`<a href="${te(c.id)}" ${c===e?'aria-current="true"':""}>
  ${c.preview?`<img src="${U}thumbs/${c.id}.webp" alt="" loading="lazy">`:"<span>JPEG</span>"}
  <span>${W(n.id)}<small>${w(n.holdoutAt180)} px</small></span></a>`).join("");return`<div class="surveyProbe">
 <h4>Surveyor III from six cameras</h4>
 <div><svg role="img" aria-label="North-up plot of the six Surveyor observations and their shared estimated target, in metres east and south of Intrepid" viewBox="0 0 385 362">
  <rect width="385" height="362" fill="#061525"/>
  <path d="M42,28h62M42,24v8M104,24v8" stroke="white" stroke-width="2"/>
  <text x="116" y="32">2 m</text><text x="322" y="32">N ↑</text>
  ${b}
  <circle cx="${s(o)}" cy="${p(o)}" r="7" stroke="${D}" stroke-width="3" fill="#0e2030"/>
  <text x="18" y="66" style="fill:${D}">Pivot</text>
  <path d="M${r(i.reference)}m-5,-5h10v10h-10Z" fill="${M}"/>
  <text x="119" y="129">NAC</text>
 </svg>
 <div class="surveySources">${g}</div></div>
 <p>INFERRED · The six marks identify a support near the panel pivot. Select a frame to inspect that sight line. The map connects each camera to the fitted point.</p>
 <p>DERIVED · The six rays place that point ${G(o.e)} m east and ${G(o.s)} m south of Intrepid, about ${G(o.heightM)} m above the terrain model.
  The ${$(i.reference.source,"NAC location")} refers to the spacecraft, ${w(i.reference.separationM)} m away in plan view.</p>
 <p>DERIVED · The number beside each photo gives its error when fitting only the other five views. Median ${w(i.testMedianAt180)} px, maximum ${w(i.testMaxAt180)} px at a common 180 px long side.
  The same camera survey underlies all six measurements. Shared position errors can persist.</p>
 </div>`}function ke(t,e){const i=e.fit,o=t.tilt.probe.observations.find(g=>g.id===e.id),s=(g,n)=>{const c=i.w/180;return`<circle cx="${g[0]+.5}" cy="${g[1]+.5}" r="${c*7}" fill="none" stroke="${n}" stroke-width="${c*1.25}"/>`},p=`<svg viewBox="0 0 ${i.w} ${i.h}" aria-label="${e.id}, showing the held-out skyline measurements${o?" and the inferred probe marker":""}" role="img">
   <image href="${e.preview?U+"thumbs/"+e.id+".webp":v(e.scan)}" width="${i.w}" height="${i.h}"/>
   ${i.horizon.map(([g,n])=>`<circle cx="${g+.5}" cy="${n+.5}" r="${i.w/180}" fill="${H}"/>`).join("")}
   ${i.lander?s(i.lander.pixel,re):""}
   ${o?s(o.pixel,D):""}
   ${e.comparison?s(e.comparison.edition.pixel,D):""}
  </svg>`,r=e.preview||e.reduced?p:`<button type="button" data-full-overlay>Load ${i.w} px JPEG and measurements</button>
  <template>${p}</template>`,u=ce(.5,Math.ceil(ce(...i.horizon.map(([,g,n])=>ae(g-n)))*2)/2),b=i.horizon.map(([g,n,c])=>{const h=37+(g+.5)*303/i.w,d=46+(n-c)*32/u;return`<line x1="${h}" y1="46" x2="${h}" y2="${d}" stroke="${D}" stroke-width="2"/>
   <circle cx="${h}" cy="${d}" fill="${D}" r="1.6"/>`}).join("");return`<div class="surveyTilt"><div>
  <figure>
   ${r}
   <figcaption>Blue · Held horizon${i.lander?" / Lilac · Intrepid":""}${o?" / Gold · Probe":""}${e.comparison?" / Gold · Pole base":""}</figcaption>
  </figure>
  <svg viewBox="0 0 350 92" role="img" aria-label="Vertical error across the held columns, with positive errors down">
   <path d="M37 14H340M37 78H340" stroke="#ffffff45" stroke-dasharray="3 5"/>
   <path d="M37 46H340" stroke="#cfe4ff99"/>
   <text x="31" y="18" text-anchor="end">−${u}</text><text x="30" y="50" text-anchor="end">0</text>
   <text x="31" y="82" text-anchor="end">+${u}</text>
   ${b}
  </svg>
  <div>Measured minus predicted y, in pixels</div></div>
  <div>
   <small>DERIVED · HORIZON FIT</small>
   <p>Pitch ${j(i.pitch,2)}° · Roll ${j(i.roll,2)}°<br>Vertical field ${G(i.fov)}° · Eye ${i.eye} m</p>
   <p>${i.train} columns for fitting and ${i.holdout} for testing. The median test error is ${w(i.holdoutMedianPx)} px on this ${i.w} × ${i.h} image. The 90th percentile is ${w(i.holdoutP90Px)} px.</p>
   <p>INFERRED · Position and heading are fixed to the camera table. ${i.ambiguous?"A flat or rotated horizon gave a similar or smaller error.":"None of the eight control horizons fit as closely."}</p>
   ${i.grid?`<p>DERIVED · Focal length ${G(i.focalPx)} px from the scanned crosses. RMS grid error ${w(i.grid.testRmsPx)} px on ${i.grid.test} held marks in the JPEG.</p>`:"<p>INFERRED · The calculation assumes a 55 mm visible film span.</p>"}
   ${i.lander?`<p>DERIVED · Intrepid’s apparent bearing differs by ${j(i.lander.errorDeg,2)}° from the direction to the map origin.</p>`:""}
  </div>
 </div>${o?Se(t,e):""}`}function Te(t){const e=t.comparison;return t.id!=="AS12-47-6897"?"":e?`<div class="flagComparison">
  <h4>Which side of the flag?</h4>
  <p>DERIVED · These files show the same exposure with left and right reversed. The JSC copy places the pole on the right. After accounting for the reversal, 64 of 66 test features agree within 3.5 px on a 360 × 360 grid.</p>
  <p>DERIVED · The ${$(e.reference.source,"mapped flag")} lies at ${w(e.reference.bearingDeg)}° from the survey camera.</p>
  <div>${[[e.edition,"JSC copy",t.scan],[e.preview,"Archive preview",U+"thumbs/"+t.id+".webp"]].map(i=>{const o=i[0];return`<a href="${v(String(i[2]))}" target="_blank" rel="noopener">
    <img src="${v(String(i[2]))}" loading="lazy" alt="${i[1]}, pole ${o===e.edition?"right":"left"}">
    <b>${i[1]} →</b><span>${w(o.observedDeg)}° · ${j(o.errorDeg,2)}°</span></a>`}).join("")}</div>
  <p>INFERRED · We favor the JSC orientation. Angles show the pole bearing and its difference from the map. The pole base was picked by eye. The camera and map have uncertain origins.</p>
  <p>${$("./editions/flag.json","Pole measurements")} · <a href="./photos.html#id=${t.id}">Compare the scans →</a></p>
 </div>`:"<p>DERIVED · The archive preview is reversed relative to the JSC copy. The position comparison is unavailable offline.</p>"}function Re(t,e){const i=e.route,o=e.agreement,s=i&&t.tracks[i.track],p=t.turns.filter(u=>u.from===e.id||u.to===e.id),r=se(e.cue)+(e.tentative?" (tentative)":"");return`<div class="surveyRows">
  <h4>${v(e.id)} · Evidence</h4>
  ${Te(e)}
  ${e.fit?ke(t,e):!o?.from&&e.src?"<p>INFERRED · The photograph opens over a level view at the table bearing. The vertical angle is unknown.</p>":""}
  <p>INFERRED · Low confidence. ${o?"The comparison below checks this bearing against a second estimate.":"An independently calibrated bearing is unavailable here."}
   ${$(e.source,"Camera row "+e.sourceId)} · ${$(e.record,"Project Apollo Archive")}</p>
  ${o?`<p>DERIVED · The ${o.from==="bean"?'<a href="#bean-'+e.id+'~map">Bean panorama →</a>':$(o.url,"USGS panorama")} places this camera ${w(o.separationM)} m from the survey,
   facing ${G(o.heading)}° (${j(o.deltaDeg,2)}° relative to the survey).
   ${o.from==="usgs"?`The USGS source position has ±${o.positionPriorM} m uncertainty and its heading has ±${o.headingPriorDeg}° uncertainty.`:""}</p>`:""}
  ${p.map(u=>`<p>DERIVED · <a href="${te(u.from)}">${W(u.from)}</a> to <a href="${te(u.to)}">${W(u.to)}</a> turns ${j(u.surveyDeg,2)}° in the table and ${j(u.stripDeg,2)}° in the
   <a href="#review-strip-${u.sweep}">relative photo fit →</a> (${j(u.deltaDeg,2)}° difference).</p>`).join("")}
  ${i&&s?`<p>DERIVED · The route point interpolates ${$(s.geometry,s.name+" fixes "+i.fixes.join(" and "))} over ${i.gapSec} seconds.
  ${i.sharedCue?"The archive uses this same route cue.":`The route clock differs from the archive by ${j(i.deltaSec)} s.`}</p>`:"<p>No route cue links this photograph to a crew position.</p>"}
  <div class="surveyClocks"><div><small>${v(e.timeLabel)} · ${v(e.timeConfidence)}</small>
   ${$(e.timeSource,r)}<span>${v(e.timeBasis)}</span></div>
  ${i?`<div><small>DERIVED · low</small>${$(i.source,se(i.routeTime))}<span>${v(s.name)} · LROC cue</span></div>`:""}</div>
  <p>${i?"Both times use":"Time uses"} mission elapsed time. Exact shutter time unknown.</p>
  ${e.src?`<p>Public domain · ${v(t.imageCredit)}
   ${e.previewSource?$(e.previewSource,"Archive source"):""}
   ${e.nasa?" · "+$(e.nasa,"NASA JPEG"):""}${e.scanSource?" · "+$(e.scanSource,"Scan mirror"):""}</p>`:""}
 </div>`}function Ie(t,e,i,o){const s=e.route,p=e.agreement,r=s&&t.tracks[s.track],u=i.findIndex(x=>x.id===e.id),b=oe(e.e,e.s)>=4,g=!!e.fit||p?.from==="bean",n=i.findIndex(x=>x.relative?.frames.some(L=>L.id===e.id)),c=e.preview?U+"thumbs/"+e.id+".webp":e.reduced?e.scan:void 0,h=e.scan||e.record,d=c?`<img src="${v(c)}" width="${e.w}" height="${e.h}" alt="NASA frame ${e.id}">`:e.scan?`Open full scan<br>${e.w} × ${e.h} →`:"See archive<br>photo →",f=s&&r?`${v(r.name)} · EVA ${s.eva}${s.station?" · "+v(s.station):""}`:"No track cue";return`<div class="surveyFrame">
  <a class="surveyPic" target="_blank" rel="noopener" href="${v(h)}" aria-label="Open ${e.id} ${e.reduced?"reduced JSC JPEG":e.scan?"full JPEG":"in the photo archive"} in a new tab">${d}</a>
  <div>
   <small>${f}</small>
   <h4>${e.id}</h4>
   <dl class="surveyReadout">
    <div><dt>Heading</dt><dd>${ue(e.heading)}</dd></div>
    <div><dt>Position</dt><dd>${ne(e.e,"E","W")}<br>${ne(e.s,"S","N")}</dd></div>
    <div><dt>Route gap</dt><dd>${s?w(s.separationM)+" m":"Unknown"}</dd></div>
   </dl>
  </div>
 </div>
 <div class="surveyActions">
  ${u>=0?`<button data-photo="${u}" class="primary">${g?"Compare in 3D":"Photo · level estimate"}</button>`:""}
  ${b?`<a class="surveyStand" href="#stand-${e.id}">Stand here →</a>`:""}
  ${p?.from==="usgs"?`<button data-align="${e.id}">USGS fit</button>`:""}
  ${s&&r&&o?`<button data-crew="${v(s.track)}" data-when="${s.routeTime}">Follow ${v(r.name)}</button>`:""}
  ${n>=0&&p?.from!=="bean"?`<button data-photo="${n}" data-tile="${e.id}">Photo sweep</button>`:""}
  ${p?.from==="bean"?`<a href="#bean-${e.id}~map">Bean’s panorama →</a>`:""}
  <a href="./photos.html#id=${e.id}${e.scan&&!e.reduced?"&amp;scan=local":""}">Photo record →</a>
  ${e.scan&&c?$(e.scan,e.reduced?"JSC copy":"Full JPEG"):""}
 </div>`}let he;function Ae(){return he??=fetch("./photo-control.json").then(async t=>{if(!t.ok)throw Error("Missing camera table");return await t.json()}).catch(t=>{throw he=void 0,t})}async function pt(t,e,i){const[o,s]=await Promise.all([Ae(),pe("./surface/a12.json").catch(()=>{})]);if(!t.isConnected)return;const p=e.find(a=>a.id==="AS12-47-6897")?.control,r=p?.reduced&&p.comparison&&p.fit?{...o,frames:{...o.frames,[p.id]:p}}:o,u=Object.values(r.frames).sort((a,l)=>Number(W(a.id))-Number(W(l.id))),b=[["all","All frames",()=>!0],["hosted","Hosted photos",a=>!!a.src],["scan","Full scans",a=>!!a.scan&&!a.reduced],["matched","Bearing checks",a=>!!a.agreement],["tilt","Terrain fits",a=>!!a.fit],["probe","Surveyor views",a=>r.tilt.probe.observations.some(l=>l.id===a.id)],["eva1","EVA 1",a=>a.route?.eva===1],["eva2","EVA 2",a=>a.route?.eva===2],["unplaced","No route",a=>!a.route]],g=i.slice(7),n=Object.hasOwn(r.frames,g)?r.frames[g]:void 0;let c=n||r.frames["AS12-47-6988"],h=u,d=0,f,x=[];const L=!!n||!g;t.innerHTML=`<div class="surveyTop">
    <h3>Camera map</h3><small>INFERRED · LOW CONFIDENCE</small>
   </div>
   ${L?"":`<p role="alert">This photo has no camera record here. Showing ${c.id}.</p>`}
   <div class="surveyLayout">
    <div class="surveyMap">
     <canvas id="surveyPlot" width="${C*2}" height="${k*2}" tabindex="0" role="img" aria-describedby="surveyKeys"></canvas>
     <div class="surveyZoom" role="group" aria-label="Map scale">${X.map((a,l)=>`<button data-level="${l}">${a.name}</button>`).join("")}</div>
     <div id="surveyKeys">Tap a point or use arrow keys. Tap again to zoom in.</div>
     <div class="surveyLegend">
      <span>Hosted</span><span>Archive</span><span>Heading</span>
      <span data-route-key>Route cue</span><span data-match-key>Photo fit</span>
     </div>
    </div>
    <div class="surveyPanel">
     <div class="surveyControls">
      <select id="surveyFilter" aria-label="Filter camera positions">${b.map(([a,l,m])=>`<option value="${a}">${l} · ${u.filter(m).length}</option>`).join("")}</select>
      <div class="surveySwitch">
       <button data-step="-1" aria-label="Previous photograph">‹</button>
       <select id="surveyChoose" aria-label="Select photograph by frame number"></select>
       <button data-step="1" aria-label="Next photograph">›</button>
      </div>
      <div class="surveyRail"><span></span><input id="surveyLine" type="range" min="0" step="1" aria-label="Photograph in film order"></div>
     </div>
     <div id="surveyShot" aria-live="polite" aria-atomic="true"></div>
    </div>
   </div>
   <div class="surveyNotice"></div>
   <div id="surveyDetails"></div>
   ${De(r)}
   <div class="surveyActions"><a href="#bean">Explore Bean’s panorama →</a><a href="#light">Light and sky →</a></div>`;const y=a=>t.querySelector(a),I=y("#surveyChoose"),N=y("#surveyLine"),z=y("#surveyFilter"),T=y("#surveyPlot"),F=a=>y(`[data-step="${a}"]`),J=t.querySelectorAll("[data-level]"),K=()=>{for(const a of J)a.setAttribute("aria-pressed",String(Number(a.dataset.level)===d));x=Ee(T,h,c,d,s,f),y("[data-match-key]").hidden=!c.agreement,y("[data-route-key]").hidden=!c.route},P=(a,l=!0)=>{c=a;const m=h.indexOf(a);I.value=a.id,N.value=String(m),N.setAttribute("aria-valuetext",a.id),y(".surveyRail span").textContent=`${m+1} / ${h.length}`,F(-1).disabled=!m,F(1).disabled=m===h.length-1,y("#surveyShot").innerHTML=Ie(r,a,e,!!s),y("#surveyDetails").innerHTML=Re(r,a);const E=t.querySelector("[data-full-overlay]");E&&(E.onclick=()=>{const A=E.nextElementSibling;E.replaceWith(A.content.cloneNode(!0))}),l&&history.replaceState(null,"",te(a.id)),K()},Q=(a=!0)=>{h=u.filter(b.find(m=>m[0]===z.value)[2]),I.innerHTML=h.map(m=>`<option value="${m.id}">${W(m.id)} · ${m.id.slice(5,7)}${m.route?.station?" · "+v(m.route.station):""}</option>`).join(""),N.max=String(h.length-1);const l=h.find(m=>m.preview)||h[0];P(h.includes(c)?c:l,a)},B=a=>{d=ie(a,0,X.length-1),K()},R=a=>P(h[ie(h.indexOf(c)+a,0,h.length-1)]);z.onchange=()=>Q(),I.onchange=()=>P(r.frames[I.value]),N.oninput=()=>P(h[Number(N.value)]),F(-1).onclick=()=>R(-1),F(1).onclick=()=>R(1);for(const a of J)a.onclick=()=>B(Number(a.dataset.level));T.onkeydown=a=>{if(!(a.ctrlKey||a.metaKey||a.altKey)){switch(a.key){case"ArrowRight":case"ArrowDown":R(1);break;case"ArrowLeft":case"ArrowUp":R(-1);break;case"Home":P(h[0]);break;case"End":P(h[h.length-1]);break;case"=":case"+":B(d+1);break;case"-":B(d-1);break;default:return}a.preventDefault()}},T.onclick=a=>{const l=T.getBoundingClientRect(),m=(a.clientX-l.left)*C/l.width,E=(a.clientY-l.top)*k/l.height,A=x.map(O=>({q:O.frame,d:oe(O.x-m,O.y-E)})).sort((O,V)=>O.d-V.d);!A[0]||A[0].d>20*C/l.width||(A[0].q===c&&d<X.length-1?B(d+1):P(A[0].q))},Q(!1),ye().then(a=>{t.isConnected&&(f=a,K(),y(".surveyNotice").innerHTML="DERIVED · "+$(a.source,"2 m relief")+(s?" · "+$(r.routeSource,"LROC tracks"):" · Tracks unavailable"))}).catch(()=>{t.isConnected&&(y(".surveyNotice").textContent="Terrain shading unavailable. The grid is measured in metres.")})}export{pt as openSurvey};
