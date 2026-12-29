import{e as R}from"./clocks-BqSd7uwv.js";import{g as V}from"./worlds-0y7-L3nM.js";import{t as be,v as ke,l as xe,c as ve}from"./world-tracks-C-YQlDyA.js";import{v as re}from"./world-expedition-BvCZKZza.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";import"./world-hardware-klLBUjmY.js";import"./world-contact-PpwZxYbN.js";import"./three.module-CZxIu9l3.js";import"./three.core-B3qQh21W.js";import"./world-terrain-DPiQSAe0.js";import"./world-shader-BCnOFjrm.js";import"./data-CdeGFrXx.js";import"./leo-context-DKXKZuLO.js";import"./history-qkMqbWqG.js";import"./history-images-DxLQmZaz.js";import"./data-pack-Dc0k9Jkr.js";import"./fflate.module-C6rg_abw.js";import"./world-foil-gUq7g6Ee.js";import"./GLTFLoader-BQQqmgIx.js";import"./world-replay-BZLi7mDH.js";import"./world-gear-finish-fRZYzAfy.js";import"./world-hardware-data-ClLzhLdi.js";import"./sweep-index-uDk0Zjp5.js";/* empty css            */import"./world-cabin-CtIUthfw.js";import"./orbit-model-C6UOkEyZ.js";import"./orbit-CuZStdp-.js";import"./earth-material-Ckp7jb3Z.js";import"./world-stereo-DIqLHhsu.js";import"./surveyor-projection-Cbu9fGy4.js";import"./photo-library-DEcSzRzQ.js";import"./mission-radio-pages-B3oLVTxU.js";import"./local-scans-CZShSFZc.js";function Ae(t,e,n){const s=t.traverses[e-1],i=n.find(a=>a.id===s.id&&a.role==="LRV");if(!i?.survey||!i.clock||i.survey.file.m!==t.m||i.start!==s.start||i.end!==s.end||Math.abs(s.km*1e3-i.total)>.01||i.survey.info.geometry.sha256!==s.geometry.sha256)throw Error("Route unavailable or version mismatch");const d=s.heights.length-1,v=i.total/d,p=a=>{const l=Math.min(i.total,Math.max(0,a)),u=Math.max(0,Math.min(d-1,Math.floor(l/v))),o=s.heights[u]/10,$=s.heights[u+1]/10,b=ke({vehicle:i,elapsed:g(l)}),x=i.point(l);return{at:l,height:o+($-o)*(l/v-u),grade:Math.atan2($-o,v)*180/Math.PI,radius:Math.hypot(x.e,x.s),vehicle:{...b,...x,speed:0,roll:0,travel:0,charge:240}}};function g(a){return a<=0?i.start:a>=i.total?i.end:xe({route:i,at:a})}function k(a){const l=s.readings.find(o=>o.t===a),u=l?a:Math.min(i.end,Math.max(i.start,a));return{t:u,call:l,p:l?.play===null?null:p(be(i,u))}}function m(a){const l=p(a);return{t:g(l.at),call:void 0,p:l}}return{r:i,d:s,step:v,sample:p,byDistance:m,byTime:k,steep:(s.steepest-.5)*v}}function oe(t,e,n){return{seconds:t*3.6/n,vehicleAh:t*e/1e3}}const{min:_,max:U,abs:ge,round:ie,hypot:ae,sin:Ee,cos:Te,atan2:le,PI:ne}=Math,ce=(t,e,n)=>_(n,U(e,t)),de=t=>(360+ie(t*180/ne)%360)%360,pe=t=>t>=1e3?(t/1e3).toFixed(2)+" km":ie(t)+" m";function we(t){const{route:e,start:n,end:s}=t;if(e.role!=="LRV"||!e.pts||n<0||s>e.total||s-n<8)throw Error("Choose a longer rover section");const i=e.pts,d=i.length/2,v=new Float64Array(d);for(let o=1;o<d;o++){const $=i[2*o]-i[2*o-2],b=i[2*o+1]-i[2*o-1];v[o]=v[o-1]+ae($,b)}let p=n,g=0,k=0,m=0,a=!1;function l(o){const $=U(0,o.travel-g);if(!$||a)return;g=o.travel;const b=_(22,$*1.7+.035),x=U(n-15,p-b,0),P=_(s,p+b);let f=0,D=d-1;for(;D-f>1;){const E=D+f>>1;v[E]>x?D=E:f=E}let L=1/0,G=p;for(;f<d-1&&v[f]<=P;f++){const E=v[f],N=v[f+1],I=N-E;if(!I)continue;const H=i[2*f],r=i[2*f+1],T=(i[2*f+2]-H)/I,w=(i[2*f+3]-r)/I,j=ce((o.e-H)*T+(o.s-r)*w,U(0,x-E),_(I,P-E)),Z=ae(o.e-H-T*j,o.s-r-w*j);Z<L&&(L=Z,G=E+j)}if(!Number.isFinite(L))return;k=L,p=G,m=U(m,k);const S=e.point(s);a=s-p<=4&&ae(S.e-o.e,S.s-o.s)<=4}function u(o){l(o);const $=e.point(_(s,p+ce(8+ge(o.speed)*1.7-k*.42,3,16))),b=le($.e-o.e,o.s-$.s),x=le(Ee(b-o.yaw),Te(b-o.yaw));return{at:p,miss:k,worst:m,done:a,turn:x,bearing:de(b),heading:de(o.yaw),travel:g,remaining:U(0,s-p)}}return{leg:t,read:u,get at(){return p}}}function Me(t){const e=ie(ge(t.turn)*180/ne);return t.done?"Target reached":e<5?"Straight":(t.turn<0?"Left ":"Right ")+e+"°"}function Re(t,e,n){const{read:s}=we(t),i=document.createElement("button");i.id="lsPilot",i.title="EVA guidance · Open Gear for progress or to end",i.onclick=e,i.innerHTML=`<svg viewBox="0 0 56 56" aria-hidden="true">
  <circle cx="28" cy="28" r="26" fill="#12293c" stroke="#7296ae"/>
  <path d="M28 3v4M28 53v-4M3 28h4M53 28h-4" stroke="#bcd2e1"/>
  <path d="M28 10l12 30-12-6-12 6Z" fill="#ffca78" stroke="#ffdda6" id="lsArrow"/>
 </svg><span><b></b><small></small></span>`;const d=i.querySelector("#lsArrow"),v=i.querySelector("b"),p=i.querySelector("small");document.getElementById("hud").appendChild(i);let g;function k(m){if(g?.done||g?.travel===m.travel)return;g=s(m);const a=g,l=Me(a);d.setAttribute("transform","rotate("+ie(a.turn*180/ne)+" 28 28)"),a.done&&(d.setAttribute("d","M14 27l9 9 17-19 3 4-20 22-13-12Z"),d.removeAttribute("transform"),n("Practice · Target reached. Open Gear for your drive log.")),v.textContent=a.done?l:l+" · "+a.miss.toFixed(1)+" m off",p.textContent="EVA "+t.route.eva+" · "+(a.done?pe(a.travel)+" driven":pe(a.remaining)+" left"),i.setAttribute("aria-label",l+". Off course by "+a.miss.toFixed(1)+" metres. "+p.textContent+". Open Gear.")}return{leg:t,tick:k,get current(){return g},clear:()=>i.remove()}}const{floor:me,round:z,min:K,max:ee,abs:De}=Math,c=t=>t.toFixed(1),J=t=>(t/1e3).toFixed(2)+" km",se=t=>t>1e3?J(t):z(t)+" m",te=t=>(t>=.05?"+":t<=-.05?"−":"")+c(De(t)),Le=t=>te(t)+" km",M=(t,e)=>`<span>${t}<b>${e}</b></span>`,W=(t,e)=>{const n=t.sources[e];return V(n.url,n.name)+" · "+V(n.mirror,"Mirror")},ue=(t,e)=>`<circle class="lsCursor" cx="${t}" cy="${e}" r="6"/>`,he=(t,e,n)=>{const s=t.querySelector(".lsCursor");s.setAttribute("cx",String(e)),s.setAttribute("cy",String(n))},$e=(t,e)=>ee(0,K(1,e/t.total));function Se(t){const{r:e,d:n,step:s}=t,i=[0],d=[0],v=e.pts;for(let r=0;r<v.length;r+=2)i.push(v[r]),d.push(v[r+1]);const p=K(...i),g=ee(...i),k=K(...d),m=ee(...d),a=K(260/(g-p),142/(m-k)),l=150-(g+p)*a/2,u=92-(k+m)*a/2,o=r=>l+r*a,$=r=>u+r*a,b=i.slice(1).map((r,T)=>c(o(r))+","+c($(d[T+1]))).join(" "),x=72/a,P=10**me(Math.log10(x)),f=[5,2,1].find(r=>r*P<=x)*P,D=me(K(...n.heights,0)/100)*10,L=Math.ceil(ee(...n.heights,0)/100)*10,G=r=>41+300*$e(e,r),S=r=>159-135*(r-D)/(L-D||1),E=n.heights.map((r,T)=>c(G(T*s))+","+c(S(r/10))).join(" "),N=n.readings.filter(r=>r.play!==null).map(r=>{const T=r.play,w=e.point(T);return{x:o(w.e),y:$(w.s),px:G(T),py:S(t.sample(T).height)}}),I=`<svg id="lsMap" role="img" aria-label="Rover traverse viewed from above, north up. The square marks the lunar module. Use the distance slider to select a point." viewBox="0 0 300 194">
  <defs><pattern id="lsGrid" width="${a*f}" height="${a*f}" x="${l}" y="${u}" patternUnits="userSpaceOnUse">
   <path d="M${a*f} 0H0V${a*f}" fill="none" stroke="#364758"/></pattern></defs>
  <rect width="300" height="194" fill="url(#lsGrid)"/>
  <polyline points="${b}" class="lsLine" />
  <polyline id="lsProgress" pathLength="1" points="${b}" class="lsLine" />
  ${N.map(r=>`<circle class="lsMark" cx="${r.x}" cy="${r.y}" r="3"/>`).join("")}
  <rect x="${l-4}" y="${u-4}" width="8" height="8" fill="#fff" stroke="#030d15"/>
  <text x="${l+(l>150?-10:10)}" y="${u+(u<35?16:-7)}" text-anchor="${l>150?"end":"start"}">LM</text>
  <path d="M18 9l5 15-5-4-5 4z" fill="#eee"/><text x="14" y="38">N</text>
  <path d="M12 176v5h${f*a}v-5" stroke="#fff" stroke-width="1.5" fill="none"/>
  <text x="${19+f*a}" y="185">${f>=1e3?f/1e3+" km":f+" m"}</text>
  ${ue(0,0)}</svg>`,H=`<svg id="lsProfile" role="img" aria-label="Elevation relative to LM ground by distance, from ${D} to ${L} metres. Vertical scale is exaggerated. Use the distance slider to read the line." viewBox="0 0 354 194">
  <defs><linearGradient id="lsHill" x1="0" x2="0" y1="0" y2="1">
   <stop stop-color="#51c5ff" stop-opacity=".56"/><stop offset="1" stop-color="#195580" stop-opacity=".08"/>
  </linearGradient></defs>
  ${[D,(L+D)/2,L].map(r=>`<path d="M41 ${S(r)}h300" stroke="#344857"/>
   <text x="35" y="${S(r)+4}" text-anchor="end">${r}</text>`).join("")}
  <path d="M41 ${S(0)}h300" stroke="#96a8bb" stroke-dasharray="2 4"/>
  <path d="M41 159L${E}L341 159Z" fill="url(#lsHill)"/>
  <polyline class="lsLine" points="${E}"/>
  ${N.map(r=>`<circle class="lsMark" cx="${r.px}" cy="${r.py}" r="3.6"/>`).join("")}
  <text x="41" y="183">0 km</text><text x="341" y="183" text-anchor="end">${J(e.total)}</text>
  <path id="lsGuide" d="M0 12V160" stroke="#ffca78" stroke-width="1.5"/>
  ${ue(0,0)}</svg>`;return{html:`<div class="lsPlots">
  <div><span>Plan · North up</span>${I}</div>
  <div><span>Height · m above LM ground</span>${H}</div>
  </div>`,x:o,y:$,px:G,py:S,locate:(r,T,w)=>e.nearest({e:(r-l)/a,s:(T-u)/a},w),distance:r=>(r-41)*e.total/300}}function Ie(t,e,n){const s=t.program,i=t.independent,d=e.report;return`<div class="lsLedger">
 <h3>How far did the rover go?</h3>
 <div class="lsTriple">
   ${M("LROC line",t.mapped.toFixed(2)+" km")}
   ${M("Program report",c(s.km)+" km")}
   ${M("Odometer",i?c(i.odometer)+" km":"Unknown")}
 </div>
 <p>DERIVED · The three EVA lines add up to ${t.mapped.toFixed(2)} km, a ${Le(t.mapped-s.km)} difference from the program summary. Adding elevation gives ${t.profile.toFixed(2)} km. Paths, resets, route coverage and wheel slip can all affect comparisons. These differences alone cannot measure slip.</p>
 <p>VERIFIED · ${W(n,"program")}<br>NASA lists ${c(s.km)} km, ${s.minutes} minutes driving and ${c(s.average)} km/h. The vehicle-only figure is ${s.rate.toFixed(2)} Ah/km. Total use of ${c(s.consumed)} Ah includes other loads.</p>
 ${i?`<p>VERIFIED · ${W(n,i.source)}<br>${t.m===15?"The preliminary science report":"The mission report"} gives ${t.m===15?"about ":""}${c(i.map)} km by map, ${c(i.odometer)} km by odometer and ${c(i.average)} km/h. ${t.m===17?`The odometer includes 1.3 km of additional driving. This table lists ${i.minutes} min and ${i.rate} Ah/km. The vehicle used ${c(i.consumed-i.relayAh)} Ah and the relay used ${i.relayAh} Ah, totaling ${c(i.consumed)} Ah.`:""}</p>`:`<p>INFERRED · The full Apollo 16 mission report table could not be verified here. Its program figure stays separate from Duke’s selected readouts.</p>
 <p>VERIFIED · Loss of rear drive power interrupted two odometer inputs on EVA 2. ${W(n,"dropout")}</p>`}
 ${d?`<p>VERIFIED · For EVA ${e.eva}, table 9-I lists ${c(d.map)} km by map and ${c(d.odometer)} km on the odometer plus ${c(d.extra)} km of additional driving. It gives ${d.minutes} min, ${c(d.vehicleAh)} Ah for the rover and ${d.rate} Ah/km.</p>
 <p>VERIFIED · Some ranges on Apollo 17 refer to the surface electrical properties transmitter. ${W(n,"sep")}</p>`:""}
 </div>`}function Fe(t,e,n){return`<details><summary>Track, clock &amp; uncertainty</summary>
 <p>DERIVED · ${e.positionCount.toLocaleString("en-US")} visible fixes and ${e.hidden} hidden. ${e.duplicate} duplicate timestamps represent coincident fixes. ${e.blank} moving intervals last at least 90 seconds. The longest spacing is ${e.maxLeg} m.</p>
 <p>DERIVED · ${e.quick} intervals imply more than 18 km/h on the raw clock. The replay adjusts the distance at ${e.adjusted} fixes by up to ${c(e.peakShift)} m. Straight interpolation at a radio time is shown separately.</p>
 <p>INFERRED · Route times can differ from the transcript. ${R(t.clock)}</p>
 <p>DERIVED · The elevation line samples the mapped path every ${e.step.toFixed(2)} m. The ${J(e.surface)} terrain length sums the rising and falling segments. The calculation excludes game rocks, tracks and artificial surface noise.</p>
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
 </details>`}function Ve(t,e,n,s){const[i,d]=e.pin.lines,v=n.journal+"apollo"+t.m+"/json/"+encodeURIComponent(e.pin.file)+"#L"+i+"-L"+d,p=e.panel,g=p?.reference,k=s&&g==="LM"?(z(Math.atan2(-s.e,s.s)*180/Math.PI)+360)%360:void 0,m=e.frames.map(a=>{const l=a.delta===null?"AiRT unavailable":"AiRT "+(a.delta>0?"+":"")+a.delta+" s";return`<div>${V("./photos.html#id="+a.id,a.id)}
   <span>${V(t.frameIndex.timing+"#L"+a.line,ve(a.t+t.delay)+" GET")} · ${c(a.gap)} m · ${l}</span></div>`}).join("");return`<div class="lsCall">
 <b>${R(e.label)} · ${R(e.person)} · ${R(e.stamp)} GET</b>
 <div class="lsTriple">
  ${M("Distance",e.km===null?"No reading":c(e.km)+" km")}
  ${M("Nav range",e.range===null?"—":c(e.range)+" km")}
  ${M("Replay line",e.play===null?"—":J(e.play))}
 </div>
 ${p?`<p>${p.heading!==null?"Heading "+p.heading+"° · ":""}Bearing ${p.bearing}°${g?" to "+R(g):""}${p.ah?" · Batteries "+p.ah.join(" / ")+" Ah":""}</p>`:""}
 ${e.note?`<p>${R(e.note)}</p>`:""}
 ${k==null?"":`<p>DERIVED · At this replay position, the LM lies at ${k}° from map north.</p>`}
 ${e.bracket&&e.positionIds?`<p>DERIVED · Original clock ${J(e.raw)} at this time. Replay shift ${te(e.play-e.raw)} m. Position IDs ${e.positionIds.map(a=>R(a??"—")).join(" and ")} span ${e.bracket[1]-e.bracket[0]} s.</p>`:`<p>DERIVED · This call falls ${e.t-t.traverses[0].end} s after the last fix. No position assigned.</p>`}
 <p>${V(e.source,"Surface Journal")} · ${V(v,"Transcript mirror")}</p>
 ${m?`<div class="lsFilms"><strong>INFERRED · Nearby photos</strong>
  <p>Estimated camera distance from this rover fix. Times follow the LROC clock. AiRT offsets show differences in timing.</p>
  ${m}</div>`:""}
 </div>`}function Pe(t,e){return`<div class="lsSeek">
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
   ${M("Plan distance",e.km.toFixed(2)+" km")}
   ${M("Total ascent",z(e.rise)+" m")}
   ${M("Total descent",z(e.descent)+" m")}
  </div>
  <p>DERIVED · Farthest point ${se(e.far)} from the LM. The steepest sections climb ${c(e.up)}° and descend ${c(e.down)}° on the 25 m profile. The height scale is exaggerated.</p>
  <label for="lsPace">Practice pace <b id="lsPaceText"></b></label>
  <input id="lsPace" type="range" min="3" max="16" step="1" value="10">
  <div id="lsPrediction" class="lsTriple" role="status"></div>
  <p>INFERRED · Constant speed, no stops. Vehicle use assumes ${t.program.rate.toFixed(2)} Ah/km at every speed. Only the duration changes. The program report lists actual drive times separately.</p>
 </div>`}function fe(t,e){t.onclick=n=>{const s=t.getScreenCTM();if(!s)return;const i=new DOMPoint(n.clientX,n.clientY).matrixTransform(s.inverse());e(i.x,i.y)}}function Ne(t,e,n,s){const i=m=>t.querySelector("#"+m),d=m=>i(m),v=m=>i(m);t.innerHTML=`<div class="lsTop">
 <div><small>DERIVED · APOLLO ${e.m}</small>
 <h3 id="lsTitle" tabindex="-1">Rover traverses</h3></div>
 <button data-section="8">‹ Gear</button></div>
 <div role="group" aria-label="Choose a rover traverse" class="lsTabs">${e.traverses.map(m=>`<button data-lseva="${m.eva}">EVA ${m.eva}<span>${m.km.toFixed(2)} km</span></button>`).join("")}</div>
 <div id="lsRun"></div>`;const p=t.querySelectorAll("[data-lseva]");let g=10;function k(m,a){const l=Ae(e,m,s.tracks),{r:u,d:o}=l,$=Se(l);p.forEach(h=>h.setAttribute("aria-pressed",String(Number(h.dataset.lseva)===m))),i("lsRun").innerHTML=$.html+Pe(e,o)+Ie(e,o,n)+Fe(e,o,n),s.radio(i("lsRecordings"),s.tracks.filter(h=>h.eva===o.eva));const b=v("lsDistance"),x=i("lsSelect"),P=v("lsPace"),f=i("lsMap"),D=i("lsProfile"),L=d("lsTake"),G=d("lsReplay"),S=i("lsLink"),E=v("lsFollow"),N=i("lsLeg");let I;function H(h,C){const y=C&&u.total-h>=8;if(i("lsAim").hidden=!y,i("lsGoal").hidden=!y||!E.checked,I=void 0,!y||!E.checked)return;const F=o.readings.filter(A=>A.play!=null&&A.play-h>=8&&A.play<=u.total).map(A=>({end:A.play,name:A.title+" · "+A.stamp}));u.total-h>130&&F.unshift({end:h+100,name:"100 m practice"}),F.push({end:u.total,name:"Last fix"});const Y=F.map(A=>A.name).join("/"),O=N.selectedOptions[0]?.getAttribute("data-name");N.dataset.keys!==Y&&(N.innerHTML=F.map((A,X)=>`<option value="${X}" data-name="${R(A.name)}"${O===A.name?" selected":""}>${R(A.name)}</option>`).join(""),N.dataset.keys=Y);const Q=F[N.selectedIndex];I={route:u,start:h,end:Q.end,title:Q.name}}let r=l.byTime(o.extreme),T;b.max=String(Math.ceil(u.total));function w(h,C=!1){r=h;const{p:y,t:B,call:F}=r,Y=ve(B+e.delay)+" GET",O=y?.at??u.total,Q=C?"&atLrv="+O.toFixed(3):"&get="+z(B+e.delay);S.href="./worlds.html?m="+e.m+"&study="+o.id+Q+"#gear";const A=y?J(O)+" · "+Y:"Off route · "+Y;b.value=String(z(O)),b.setAttribute("aria-valuetext",A),i("lsAlong").textContent=A,T!==F&&(x.value=F?String(F.t):"",i("lsVoice").innerHTML=F?Ve(e,F,n,y?.vehicle):"",T=F);const X=!!y&&re(y.vehicle,s.limit,s.obstacles);H(O,X),G.disabled=!y,L.disabled=!X,G.dataset.when=String(B),i("lsStatus").textContent=y?X?I?"Practice · "+se(I.end-O)+" to target. Follow the arrow and steer yourself. Sunlight uses the selected time.":"Practice starts at rest with a full battery and the selected sunlight. Your steering and power settings carry over.":"Practice needs clearance from the LM and equipment. Move along the line to start.":"Choose a mapped time to drive or replay.",i("lsReadout").innerHTML=y?M("LM range",se(y.radius))+M("Height",te(y.height)+" m")+M("Grade",te(y.grade)+"°"):"<span>LM range<b>—</b></span><span>Height<b>—</b></span><span>Grade<b>—</b></span>";for(const ye of t.querySelectorAll(".lsCursor,#lsGuide"))ye.setAttribute("visibility",y?"visible":"hidden");i("lsProgress").setAttribute("stroke-dasharray",String($e(u,O))+" 1"),y&&(he(f,$.x(y.vehicle.e),$.y(y.vehicle.s)),he(D,$.px(O),$.py(y.height)),i("lsGuide").setAttribute("transform","translate("+$.px(O)+")"))}const j=h=>w(l.byDistance(h),!0);b.oninput=()=>j(b.valueAsNumber),E.onchange=N.onchange=()=>w(r,S.href.includes("atLrv=")),d("lsFar").onclick=()=>w(l.byTime(o.extreme)),d("lsSteep").onclick=()=>j(l.steep),d("lsEnd").onclick=()=>w(l.byTime(u.end)),x.onchange=()=>x.value?w(l.byTime(+x.value)):j(r.p?.at??u.total),fe(f,(h,C)=>j($.locate(h,C,r.p?.at??u.total))),fe(D,h=>j($.distance(h))),L.onclick=()=>{const h=r.p,C=I;h&&re(h.vehicle,s.limit,s.obstacles)&&s.drive(h.vehicle,r.t,C?(y,B)=>Re(C,y,B):void 0)};function Z(){g=P.valueAsNumber;const h=oe(u.total,e.program.rate,g),C=g+" km/h";i("lsPaceText").textContent=C,P.setAttribute("aria-valuetext",C),i("lsPrediction").innerHTML=M("Drive time",c(h.seconds/60)+" min")+M("At "+n.game.limit+" km/h",c(oe(u.total,e.program.rate,n.game.limit).seconds/60)+" min")+M("Vehicle use",h.vehicleAh.toFixed(2)+" Ah")}P.max=String(n.game.limit),P.value=String(g),P.oninput=Z,Z(),a?.metres!=null&&Number.isFinite(a.metres)?j(a.metres):a?.get!=null&&Number.isFinite(a.get)?w(l.byTime(a.get-e.delay)):w(l.byTime(o.readings.find(h=>h.km!==null&&h.label==="VERIFIED"&&h.play!=null&&h.play>u.total*.25)?.t??o.extreme))}p.forEach(m=>m.onclick=()=>k(+m.dataset.lseva)),k(s.eva??1,s),t.closest("dialog").scrollTop=0,i("lsTitle").focus({preventScroll:!0})}let q;async function gt(t,e){q||(q=fetch("./evidence/lrv-survey.json").then(async s=>{if(!s.ok)throw Error("No data");const i=await s.json();if(i.schema!==1)throw Error("Unknown version");return i}).catch(s=>{throw q=void 0,s}));const n=await q;t.isConnected&&t.closest("dialog")?.open&&Ne(t,n.missions[e.m],n,e)}export{gt as openSurvey};
