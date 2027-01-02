import{e as R}from"./clocks-zQnH-5Lc.js";import{g as V}from"./worlds-C6lm4U0c.js";import{t as ke,X as xe,Y as Te,v as ge}from"./routes-CgvCk1l7.js";import{z as oe}from"./drivetrain-Bs1CCVuT.js";/* empty css                       */import{h as Ae,n as Ee,m as we}from"./photo-library-Pl1E2p5K.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";import"./world-visor-daToHH3A.js";import"./world-contact-B3yhlQPu.js";import"./three.module-DOmXh4Xo.js";import"./three.core-DTpK0bVd.js";import"./world-terrain-C9YkvDKQ.js";import"./world-shader-CgGqPSJ4.js";import"./data-Rwp0oYAE.js";import"./leo-context-BkkvI-Uz.js";import"./history-BllPPeD0.js";import"./history-images-DxLQmZaz.js";import"./data-pack-dnRDd-Oo.js";import"./world-foil-BfqRN6gi.js";import"./GLTFLoader-CWi-fgig.js";import"./world-roving-CRuPixkm.js";import"./world-gear-finish-B4flTyCA.js";import"./earth-material-BGk4cwF3.js";import"./sweep-index-uDk0Zjp5.js";/* empty css            */import"./world-seq-BEPbTsUe.js";import"./world-cabin-DOMVIPUN.js";import"./orbit-model-DeBmvTNV.js";import"./orbit-BzES-0AV.js";import"./world-hardware-BkT95Clp.js";import"./world-hardware-data-CEms7qni.js";import"./world-stereo-mNIxv7zC.js";import"./surveyor-projection-Lpihx_Lk.js";import"./mission-radio-pages-BgtSeJ2S.js";import"./local-scans-CZShSFZc.js";function Me(t,e,n){const s=t.traverses[e-1],i=n.find(a=>a.id===s.id&&a.role==="LRV");if(!i?.survey||!i.clock||i.survey.file.m!==t.m||i.start!==s.start||i.end!==s.end||Math.abs(s.km*1e3-i.total)>.01||i.survey.info.geometry.sha256!==s.geometry.sha256)throw Error("Route unavailable or version mismatch");const d=s.heights.length-1,v=i.total/d,m=a=>{const l=Math.min(i.total,Math.max(0,a)),h=Math.max(0,Math.min(d-1,Math.floor(l/v))),r=s.heights[h]/10,$=s.heights[h+1]/10,A=xe({vehicle:i,elapsed:g(l)}),k=i.point(l);return{at:l,height:r+($-r)*(l/v-h),grade:Math.atan2($-r,v)*180/Math.PI,radius:Math.hypot(k.e,k.s),vehicle:{...A,...k,speed:0,roll:0,travel:0,charge:240}}};function g(a){return a<=0?i.start:a>=i.total?i.end:Te({route:i,at:a})}function x(a){const l=s.readings.find(r=>r.t===a),h=l?a:Math.min(i.end,Math.max(i.start,a));return{t:h,call:l,p:l?.play===null?null:m(ke(i,h))}}function u(a){const l=m(a);return{t:g(l.at),call:void 0,p:l}}return{r:i,d:s,step:v,sample:m,byDistance:u,byTime:x,steep:(s.steepest-.5)*v}}function le(t,e,n){return{seconds:t*3.6/n,vehicleAh:t*e/1e3}}const{min:_,max:z,abs:$e,round:ie,hypot:ae,sin:Re,cos:De,atan2:ce,PI:ne}=Math,de=(t,e,n)=>_(n,z(e,t)),pe=t=>(360+ie(t*180/ne)%360)%360,me=t=>t>=1e3?(t/1e3).toFixed(2)+" km":ie(t)+" m";function Le(t){const{route:e,start:n,end:s}=t;if(e.role!=="LRV"||!e.pts||n<0||s>e.total||s-n<8)throw Error("Choose a longer rover section");const i=e.pts,d=i.length/2,v=new Float64Array(d);for(let r=1;r<d;r++){const $=i[2*r]-i[2*r-2],A=i[2*r+1]-i[2*r-1];v[r]=v[r-1]+ae($,A)}let m=n,g=0,x=0,u=0,a=!1;function l(r){const $=z(0,r.travel-g);if(!$||a)return;g=r.travel;const A=_(22,$*1.7+.035),k=z(n-15,m-A,0),C=_(s,m+A);let f=0,D=d-1;for(;D-f>1;){const w=D+f>>1;v[w]>k?D=w:f=w}let L=1/0,G=m;for(;f<d-1&&v[f]<=C;f++){const w=v[f],B=v[f+1],M=B-w;if(!M)continue;const P=i[2*f],o=i[2*f+1],y=(i[2*f+2]-P)/M,j=(i[2*f+3]-o)/M,I=de((r.e-P)*y+(r.s-o)*j,z(0,k-w),_(M,C-w)),H=ae(r.e-P-y*I,r.s-o-j*I);H<L&&(L=H,G=w+I)}if(!Number.isFinite(L))return;x=L,m=G,u=z(u,x);const S=e.point(s);a=s-m<=4&&ae(S.e-r.e,S.s-r.s)<=4}function h(r){l(r);const $=e.point(_(s,m+de(8+$e(r.speed)*1.7-x*.42,3,16))),A=ce($.e-r.e,r.s-$.s),k=ce(Re(A-r.yaw),De(A-r.yaw));return{at:m,miss:x,worst:u,done:a,turn:k,bearing:pe(A),heading:pe(r.yaw),travel:g,remaining:z(0,s-m)}}return{leg:t,read:h,get at(){return m}}}function Se(t){const e=ie($e(t.turn)*180/ne);return t.done?"Target reached":e<5?"Straight":(t.turn<0?"Left ":"Right ")+e+"°"}function Ie(t,e,n){const{read:s}=Le(t),i=document.createElement("button");i.id="lsPilot",i.title="EVA guidance · Open Gear for progress or to end",i.onclick=e,i.innerHTML=`<svg viewBox="0 0 56 56" aria-hidden="true">
  <circle cx="28" cy="28" r="26" fill="#12293c" stroke="#7296ae"/>
  <path d="M28 3v4M28 53v-4M3 28h4M53 28h-4" stroke="#bcd2e1"/>
  <path d="M28 10l12 30-12-6-12 6Z" fill="#ffca78" stroke="#ffdda6" id="lsArrow"/>
 </svg><span><b></b><small></small></span>`;const d=i.querySelector("#lsArrow"),v=i.querySelector("b"),m=i.querySelector("small");document.getElementById("hud").appendChild(i);let g;function x(u){if(g?.done||g?.travel===u.travel)return;g=s(u);const a=g,l=Se(a);d.setAttribute("transform","rotate("+ie(a.turn*180/ne)+" 28 28)"),a.done&&(d.setAttribute("d","M14 27l9 9 17-19 3 4-20 22-13-12Z"),d.removeAttribute("transform"),n("Practice · Target reached. Open Gear for your drive log.")),v.textContent=a.done?l:l+" · "+a.miss.toFixed(1)+" m off",m.textContent="EVA "+t.route.eva+" · "+(a.done?me(a.travel)+" driven":me(a.remaining)+" left"),i.setAttribute("aria-label",l+". Off course by "+a.miss.toFixed(1)+" metres. "+m.textContent+". Open Gear.")}return{leg:t,tick:x,get current(){return g},clear:()=>i.remove()}}const{floor:ue,round:J,min:K,max:ee,abs:Fe}=Math,c=t=>t.toFixed(1),Y=t=>(t/1e3).toFixed(2)+" km",se=t=>t>1e3?Y(t):J(t)+" m",te=t=>(t>=.05?"+":t<=-.05?"−":"")+c(Fe(t)),Ve=t=>te(t)+" km",E=(t,e)=>`<span>${t}<b>${e}</b></span>`,W=(t,e)=>{const n=t.sources[e];return V(n.url,n.name)+" · "+V(n.mirror,"Mirror")},he=(t,e)=>`<circle class="lsCursor" cx="${t}" cy="${e}" r="6"/>`,fe=(t,e,n)=>{const s=t.querySelector(".lsCursor");s.setAttribute("cx",String(e)),s.setAttribute("cy",String(n))},be=(t,e)=>ee(0,K(1,e/t.total));function Pe(t){const{r:e,d:n,step:s}=t,i=[0],d=[0],v=e.pts;for(let o=0;o<v.length;o+=2)i.push(v[o]),d.push(v[o+1]);const m=K(...i),g=ee(...i),x=K(...d),u=ee(...d),a=K(260/(g-m),142/(u-x)),l=150-(g+m)*a/2,h=92-(x+u)*a/2,r=o=>l+o*a,$=o=>h+o*a,A=i.slice(1).map((o,y)=>c(r(o))+","+c($(d[y+1]))).join(" "),k=72/a,C=10**ue(Math.log10(k)),f=[5,2,1].find(o=>o*C<=k)*C,D=ue(K(...n.heights,0)/100)*10,L=Math.ceil(ee(...n.heights,0)/100)*10,G=o=>41+300*be(e,o),S=o=>159-135*(o-D)/(L-D||1),w=n.heights.map((o,y)=>c(G(y*s))+","+c(S(o/10))).join(" "),B=n.readings.filter(o=>o.play!==null).map(o=>{const y=o.play,j=e.point(y);return{x:r(j.e),y:$(j.s),px:G(y),py:S(t.sample(y).height)}}),M=`<svg id="lsMap" role="img" aria-label="Rover traverse viewed from above, north up. The square marks the lunar module. Use the distance slider to select a point." viewBox="0 0 300 194">
  <defs><pattern id="lsGrid" width="${a*f}" height="${a*f}" x="${l}" y="${h}" patternUnits="userSpaceOnUse">
   <path d="M${a*f} 0H0V${a*f}" fill="none" stroke="#364758"/></pattern></defs>
  <rect width="300" height="194" fill="url(#lsGrid)"/>
  <polyline points="${A}" class="lsLine" />
  <polyline id="lsProgress" pathLength="1" points="${A}" class="lsLine" />
  ${B.map(o=>`<circle class="lsMark" cx="${o.x}" cy="${o.y}" r="3"/>`).join("")}
  <rect x="${l-4}" y="${h-4}" width="8" height="8" fill="#fff" stroke="#030d15"/>
  <text x="${l+(l>150?-10:10)}" y="${h+(h<35?16:-7)}" text-anchor="${l>150?"end":"start"}">LM</text>
  <path d="M18 9l5 15-5-4-5 4z" fill="#eee"/><text x="14" y="38">N</text>
  <path d="M12 176v5h${f*a}v-5" stroke="#fff" stroke-width="1.5" fill="none"/>
  <text x="${19+f*a}" y="185">${f>=1e3?f/1e3+" km":f+" m"}</text>
  ${he(0,0)}</svg>`,P=`<svg id="lsProfile" role="img" aria-label="Elevation relative to LM ground by distance, from ${D} to ${L} metres. Vertical scale is exaggerated. Use the distance slider to read the line." viewBox="0 0 354 194">
  <defs><linearGradient id="lsHill" x1="0" x2="0" y1="0" y2="1">
   <stop stop-color="#51c5ff" stop-opacity=".56"/><stop offset="1" stop-color="#195580" stop-opacity=".08"/>
  </linearGradient></defs>
  ${[D,(L+D)/2,L].map(o=>`<path d="M41 ${S(o)}h300" stroke="#344857"/>
   <text x="35" y="${S(o)+4}" text-anchor="end">${o}</text>`).join("")}
  <path d="M41 ${S(0)}h300" stroke="#96a8bb" stroke-dasharray="2 4"/>
  <path d="M41 159L${w}L341 159Z" fill="url(#lsHill)"/>
  <polyline class="lsLine" points="${w}"/>
  ${B.map(o=>`<circle class="lsMark" cx="${o.px}" cy="${o.py}" r="3.6"/>`).join("")}
  <text x="41" y="183">0 km</text><text x="341" y="183" text-anchor="end">${Y(e.total)}</text>
  <path id="lsGuide" d="M0 12V160" stroke="#ffca78" stroke-width="1.5"/>
  ${he(0,0)}</svg>`;return{html:`<div class="lsPlots">
  <div><span>Plan · North up</span>${M}</div>
  <div><span>Height · m above LM ground</span>${P}</div>
  </div>`,x:r,y:$,px:G,py:S,locate:(o,y,j)=>e.nearest({e:(o-l)/a,s:(y-h)/a},j),distance:o=>(o-41)*e.total/300}}function Ne(t,e,n){const s=t.program,i=t.independent,d=e.report;return`<div class="lsLedger">
 <h3>How far did the rover go?</h3>
 <div class="lsTriple">
   ${E("LROC line",t.mapped.toFixed(2)+" km")}
   ${E("Program report",c(s.km)+" km")}
   ${E("Odometer",i?c(i.odometer)+" km":"Unknown")}
 </div>
 <p>DERIVED · The three EVA lines add up to ${t.mapped.toFixed(2)} km, a ${Ve(t.mapped-s.km)} difference from the program summary. Adding elevation gives ${t.profile.toFixed(2)} km. Paths, resets, route coverage and wheel slip can all affect comparisons. These differences alone cannot measure slip.</p>
 <p>VERIFIED · ${W(n,"program")}<br>NASA lists ${c(s.km)} km, ${s.minutes} minutes driving and ${c(s.average)} km/h. The vehicle-only figure is ${s.rate.toFixed(2)} Ah/km. Total use of ${c(s.consumed)} Ah includes other loads.</p>
 ${i?`<p>VERIFIED · ${W(n,i.source)}<br>${t.m===15?"The preliminary science report":"The mission report"} gives ${t.m===15?"about ":""}${c(i.map)} km by map, ${c(i.odometer)} km by odometer and ${c(i.average)} km/h. ${t.m===17?`The odometer includes 1.3 km of additional driving. This table lists ${i.minutes} min and ${i.rate} Ah/km. The vehicle used ${c(i.consumed-i.relayAh)} Ah and the relay used ${i.relayAh} Ah, totaling ${c(i.consumed)} Ah.`:""}</p>`:`<p>INFERRED · The full Apollo 16 mission report table could not be verified here. Its program figure stays separate from Duke’s selected readouts.</p>
 <p>VERIFIED · Loss of rear drive power interrupted two odometer inputs on EVA 2. ${W(n,"dropout")}</p>`}
 ${d?`<p>VERIFIED · For EVA ${e.eva}, table 9-I lists ${c(d.map)} km by map and ${c(d.odometer)} km on the odometer plus ${c(d.extra)} km of additional driving. It gives ${d.minutes} min, ${c(d.vehicleAh)} Ah for the rover and ${d.rate} Ah/km.</p>
 <p>VERIFIED · Some ranges on Apollo 17 refer to the surface electrical properties transmitter. ${W(n,"sep")}</p>`:""}
 </div>`}function Ce(t,e,n){return`<details><summary>Track, clock &amp; uncertainty</summary>
 <p>DERIVED · ${e.positionCount.toLocaleString("en-US")} visible fixes and ${e.hidden} hidden. ${e.duplicate} duplicate timestamps represent coincident fixes. ${e.blank} moving intervals last at least 90 seconds. The longest spacing is ${e.maxLeg} m.</p>
 <p>DERIVED · ${e.quick} intervals imply more than 18 km/h on the raw clock. The replay adjusts the distance at ${e.adjusted} fixes by up to ${c(e.peakShift)} m. Straight interpolation at a radio time is shown separately.</p>
 <p>INFERRED · Route times can differ from the transcript. ${R(t.clock)}</p>
 <p>DERIVED · The elevation line samples the mapped path every ${e.step.toFixed(2)} m. The ${Y(e.surface)} terrain length sums the rising and falling segments. The calculation excludes game rocks, tracks and artificial surface noise.</p>
 <p>DERIVED · At ${c(e.coarse.step)} m spacing, total ascent changes from ${c(e.rise)} to ${c(e.coarse.rise)} m. The steepest climb changes from ${c(e.up)}° to ${c(e.coarse.up)}°. A local wheel slope can differ substantially.</p>
 <p>INFERRED · Driving time assumes constant speed over the plan distance. At the ${n.game.limit} km/h game limit, all three EVAs take at least ${c(t.minSeconds/60)} min. Their estimated vehicle draw is ${t.vehicleAh.toFixed(2)} Ah. No stops, turns, terrain penalties or auxiliary loads enter either estimate.</p>
 </details>
 <details><summary>Download evidence &amp; source links</summary>
 <p>${R(n.credit)} Map and height estimates have medium confidence. Timing and exact positions remain uncertain. NASA reports and journal text are linked for reference.</p>
 <p><a href="./evidence/lrv-survey.json" download>All nine profiles and radio marks · JSON</a><br>
 <a href="./surface/a${t.m}.json" download>Apollo ${t.m} fixes · JSON</a></p>
 <p>${V(t.source,"LROC")} · ${V(e.geometry.url,"EVA "+e.eva+" GeoJSON")} · ${V(t.review,"Track review")}</p>
 <p>${V(t.frameIndex.url,"Stop index")} · ${V(t.frameIndex.timing,"Frame times")}<br>
 INFERRED · The photo links require an independently indexed station, a visible crew record, a separation under 100 m from the rover position and a time gap of at most 12 minutes. Only matching EVAs qualify. AiRT minus LROC gives the difference between two published clocks.</p>
 <p>${t.heights.map((s,i)=>V(s,"Height source "+(i+1))).join(" · ")}</p>
 </details>`}function je(t,e,n,s){const[i,d]=e.pin.lines,v=n.journal+"apollo"+t.m+"/json/"+encodeURIComponent(e.pin.file)+"#L"+i+"-L"+d,m=e.panel,g=m?.reference,x=s&&g==="LM"?(J(Math.atan2(-s.e,s.s)*180/Math.PI)+360)%360:void 0,u=e.frames.map(a=>{const l=a.delta===null?"AiRT unavailable":"AiRT "+(a.delta>0?"+":"")+a.delta+" s";return`<div>${V("./photos.html#id="+a.id,a.id)}
   <span>${V(t.frameIndex.timing+"#L"+a.line,ge(a.t+t.delay)+" GET")} · ${c(a.gap)} m · ${l}</span></div>`}).join("");return`<div class="lsCall">
 <b>${R(e.label)} · ${R(e.person)} · ${R(e.stamp)} GET</b>
 <div class="lsTriple">
  ${E("Distance",e.km===null?"No reading":c(e.km)+" km")}
  ${E("Nav range",e.range===null?"—":c(e.range)+" km")}
  ${E("Replay line",e.play===null?"—":Y(e.play))}
 </div>
 ${m?`<p>${m.heading!==null?"Heading "+m.heading+"° · ":""}Bearing ${m.bearing}°${g?" to "+R(g):""}${m.ah?" · Batteries "+m.ah.join(" / ")+" Ah":""}</p>`:""}
 ${e.note?`<p>${R(e.note)}</p>`:""}
 ${x==null?"":`<p>DERIVED · At this replay position, the LM lies at ${x}° from map north.</p>`}
 ${e.bracket&&e.positionIds?`<p>DERIVED · Original clock ${Y(e.raw)} at this time. Replay shift ${te(e.play-e.raw)} m. Position IDs ${e.positionIds.map(a=>R(a??"—")).join(" and ")} span ${e.bracket[1]-e.bracket[0]} s.</p>`:`<p>DERIVED · This call falls ${e.t-t.traverses[0].end} s after the last fix. No position assigned.</p>`}
 <p>${V(e.source,"Surface Journal")} · ${V(v,"Transcript mirror")}</p>
 ${u?`<div class="lsFilms"><strong>INFERRED · Nearby photos</strong>
  <p>Estimated camera distance from this rover fix. Times follow the LROC clock. AiRT offsets show differences in timing.</p>
  ${u}</div>`:""}
 </div>`}function Oe(t,e){return`<div class="lsSeek">
  <label for="lsDistance">Distance along line <b id="lsAlong"></b></label>
  <input id="lsDistance" type="range" min="0" max="1000" step="1" aria-label="Distance along mapped line in metres">
  <div class="lsTriple" id="lsReadout"></div>
  <div class="lsButtons">
   <button id="lsFar">Farthest</button><button id="lsSteep">Max climb</button><button id="lsEnd">Last fix</button>
  </div>
 </div>
 <label for="lsSelect" class="lsSelect">Radio marks
  <select id="lsSelect">
   <option value="">${e.readings.length} ${e.readings.length===1?"call":"calls"} · Choose a time</option>
   ${e.readings.map(n=>`<option value="${n.t}">${R(n.stamp)} · ${R(n.title)}</option>`).join("")}
  </select></label>
 <div id="lsVoice" aria-live="polite"></div>
 <div id="lsAim">
  <label><input type="checkbox" id="lsFollow">Guide my drive along the line</label>
  <label id="lsGoal" for="lsLeg" hidden>Drive toward <select id="lsLeg"></select></label>
 </div>
 <div class="lsActions">
  <button id="lsReplay" class="primary" data-crew="${R(e.id)}">Replay path</button>
  <button id="lsTake">Drive from here</button>
  <a id="lsLink" target="_blank" rel="noopener" aria-label="Open a link to this selection in a new tab">Link →</a>
 </div>
 <p id="lsStatus"></p>
 <p>INFERRED · GET follows the replay clock. The square marks the lunar module (LM). Dots locate radio times along the line. Select a call, tap a plot or use the distance slider.</p>
 <div id="lsRecordings"></div>
 <div class="lsTrial">
  <h3>EVA ${e.eva} · Full traverse</h3>
  <div class="lsTriple">
   ${E("Plan distance",e.km.toFixed(2)+" km")}
   ${E("Total ascent",J(e.rise)+" m")}
   ${E("Total descent",J(e.descent)+" m")}
  </div>
  <p>DERIVED · Farthest point ${se(e.far)} from the LM. The steepest sections climb ${c(e.up)}° and descend ${c(e.down)}° on the 25 m profile. The height scale is exaggerated.</p>
  <label for="lsPace">Practice pace <b id="lsPaceText"></b></label>
  <input id="lsPace" type="range" min="3" max="16" step="1" value="10">
  <div id="lsPrediction" class="lsTriple" role="status"></div>
  <p>INFERRED · Constant speed, no stops. Vehicle use assumes ${t.program.rate.toFixed(2)} Ah/km at every speed. Only the duration changes. The program report lists actual drive times separately.</p>
 </div>`}function ve(t,e){t.onclick=n=>{const s=t.getScreenCTM();if(!s)return;const i=new DOMPoint(n.clientX,n.clientY).matrixTransform(s.inverse());e(i.x,i.y)}}function Ge(t,e,n,s){const i=u=>t.querySelector("#"+u),d=u=>i(u),v=u=>i(u);t.innerHTML=`<div class="lsTop">
 <div><small>DERIVED · APOLLO ${e.m}</small>
 <h3 id="lsTitle" tabindex="-1">Rover traverses</h3></div>
 <button data-section="8">‹ Gear</button></div>
 <div role="group" aria-label="Choose a rover traverse" class="lsTabs">${e.traverses.map(u=>`<button data-lseva="${u.eva}">EVA ${u.eva}<span>${u.km.toFixed(2)} km</span></button>`).join("")}</div>
 <div id="lsRun"></div>`;const m=t.querySelectorAll("[data-lseva]");let g=10;function x(u,a){const l=Me(e,u,s.tracks),{r:h,d:r}=l,$=Pe(l);m.forEach(p=>p.setAttribute("aria-pressed",String(Number(p.dataset.lseva)===u)));const A=e.m===17&&r.eva===3?Ae(Ee,!0):"";i("lsRun").innerHTML=$.html+Oe(e,r)+A+Ne(e,r,n)+Ce(e,r,n),s.radio(i("lsRecordings"),s.tracks.filter(p=>p.eva===r.eva));const k=v("lsDistance"),C=i("lsSelect"),f=v("lsPace"),D=i("lsMap"),L=i("lsProfile"),G=d("lsTake"),S=d("lsReplay"),w=i("lsLink"),B=v("lsFollow"),M=i("lsLeg");let P;function o(p,N){const b=N&&h.total-p>=8;if(i("lsAim").hidden=!b,i("lsGoal").hidden=!b||!B.checked,P=void 0,!b||!B.checked)return;const F=r.readings.filter(T=>T.play!=null&&T.play-p>=8&&T.play<=h.total).map(T=>({end:T.play,name:T.title+" · "+T.stamp}));h.total-p>130&&F.unshift({end:p+100,name:"100 m practice"}),F.push({end:h.total,name:"Last fix"});const Z=F.map(T=>T.name).join("/"),O=M.selectedOptions[0]?.getAttribute("data-name");M.dataset.keys!==Z&&(M.innerHTML=F.map((T,X)=>`<option value="${X}" data-name="${R(T.name)}"${O===T.name?" selected":""}>${R(T.name)}</option>`).join(""),M.dataset.keys=Z);const Q=F[M.selectedIndex];P={route:h,start:p,end:Q.end,title:Q.name}}let y=l.byTime(r.extreme),j;k.max=String(Math.ceil(h.total));function I(p,N=!1){y=p;const{p:b,t:U,call:F}=y,Z=ge(U+e.delay)+" GET",O=b?.at??h.total,Q=N?"&atLrv="+O.toFixed(3):"&get="+J(U+e.delay);w.href="./worlds.html?m="+e.m+"&study="+r.id+Q+"#gear";const T=b?Y(O)+" · "+Z:"Off route · "+Z;k.value=String(J(O)),k.setAttribute("aria-valuetext",T),i("lsAlong").textContent=T,j!==F&&(C.value=F?String(F.t):"",i("lsVoice").innerHTML=F?je(e,F,n,b?.vehicle):"",j=F);const X=!!b&&oe(b.vehicle,s.limit,s.obstacles);o(O,X),S.disabled=!b,G.disabled=!X,S.dataset.when=String(U),i("lsStatus").textContent=b?X?P?"Practice · "+se(P.end-O)+" to target. Follow the arrow and steer yourself. Sunlight uses the selected time.":"Practice starts at rest with a full battery and the selected sunlight. Your steering and power settings carry over.":"Practice needs clearance from the LM and equipment. Move along the line to start.":"Choose a mapped time to drive or replay.",i("lsReadout").innerHTML=b?E("LM range",se(b.radius))+E("Height",te(b.height)+" m")+E("Grade",te(b.grade)+"°"):"<span>LM range<b>—</b></span><span>Height<b>—</b></span><span>Grade<b>—</b></span>";for(const ye of t.querySelectorAll(".lsCursor,#lsGuide"))ye.setAttribute("visibility",b?"visible":"hidden");i("lsProgress").setAttribute("stroke-dasharray",String(be(h,O))+" 1"),b&&(fe(D,$.x(b.vehicle.e),$.y(b.vehicle.s)),fe(L,$.px(O),$.py(b.height)),i("lsGuide").setAttribute("transform","translate("+$.px(O)+")"))}we(i("lsRun"),p=>{I(l.byTime(p-e.delay)),k.focus({preventScroll:!0}),k.scrollIntoView({block:"center",behavior:"instant"})});const H=p=>I(l.byDistance(p),!0);k.oninput=()=>H(k.valueAsNumber),B.onchange=M.onchange=()=>I(y,w.href.includes("atLrv=")),d("lsFar").onclick=()=>I(l.byTime(r.extreme)),d("lsSteep").onclick=()=>H(l.steep),d("lsEnd").onclick=()=>I(l.byTime(h.end)),C.onchange=()=>C.value?I(l.byTime(+C.value)):H(y.p?.at??h.total),ve(D,(p,N)=>H($.locate(p,N,y.p?.at??h.total))),ve(L,p=>H($.distance(p))),G.onclick=()=>{const p=y.p,N=P;p&&oe(p.vehicle,s.limit,s.obstacles)&&s.drive(p.vehicle,y.t,N?(b,U)=>Ie(N,b,U):void 0)};function re(){g=f.valueAsNumber;const p=le(h.total,e.program.rate,g),N=g+" km/h";i("lsPaceText").textContent=N,f.setAttribute("aria-valuetext",N),i("lsPrediction").innerHTML=E("Drive time",c(p.seconds/60)+" min")+E("At "+n.game.limit+" km/h",c(le(h.total,e.program.rate,n.game.limit).seconds/60)+" min")+E("Vehicle use",p.vehicleAh.toFixed(2)+" Ah")}f.max=String(n.game.limit),f.value=String(g),f.oninput=re,re(),a?.metres!=null&&Number.isFinite(a.metres)?H(a.metres):a?.get!=null&&Number.isFinite(a.get)?I(l.byTime(a.get-e.delay)):I(l.byTime(r.readings.find(p=>p.km!==null&&p.label==="VERIFIED"&&p.play!=null&&p.play>h.total*.25)?.t??r.extreme))}m.forEach(u=>u.onclick=()=>x(+u.dataset.lseva)),x(s.eva??1,s),t.closest("dialog").scrollTop=0,i("lsTitle").focus({preventScroll:!0})}let q;async function Tt(t,e){q||(q=fetch("./evidence/lrv-survey.json").then(async s=>{if(!s.ok)throw Error("No data");const i=await s.json();if(i.schema!==1)throw Error("Unknown version");return i}).catch(s=>{throw q=void 0,s}));const n=await q;t.isConnected&&t.closest("dialog")?.open&&Ge(t,n.missions[e.m],n,e)}export{Tt as openSurvey};
