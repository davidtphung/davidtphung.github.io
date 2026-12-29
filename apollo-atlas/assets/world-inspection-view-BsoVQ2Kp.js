import{d as fe,h as xt,a as yt,s as kt,b as St}from"./world-hardware-data-ClLzhLdi.js";import{m as Tt,w as Et,g as ke,t as We}from"./world-expedition-D6H8U1n2.js";import{e as ge}from"./clocks-BqSd7uwv.js";import{r as jt,s as ht,l as Ce,p as mt,d as Mt,f as At,a as Rt,j as Dt,b as Ct,c as It,n as nt,t as pe,e as Xe,g as Lt,h as Ft,i as Vt,k as vt,m as st,o as Nt,q as Pt}from"./world-inspection-B2w0SBHf.js";import{a as zt}from"./world-foil-CjN5uGwN.js";import{S as Ht,O as Ot,a as Bt,D as ot,H as qt,C as _t,M as Gt,b as rt,c as Wt}from"./three.core-CcVrf9U3.js";const Ve=["unfold","time","screen","drive"],Ut=["Unfold","Timeline","TV study","Steer"],Ue=["both","rear","front"],Ye=["Both axles","Rear only","Front only"],lt="./evidence/rover-deployment.json",Oe="https://github.com/charlesreid1/apollo/blob/2dcbd61a3507dc972252cc0174358ead116b8474/",z=(e,t=1)=>e.toFixed(t),Yt=e=>String(e).padStart(2,"0"),Jt=e=>(e+540)%360-180,dt=(e,t,r)=>Math.min(r,Math.max(t,e)),me=(e,t)=>`<a href="${ge(e)}" target="_blank" rel="noopener">${ge(t)}</a>`,Be=(e,t)=>e.setAttribute("aria-pressed",String(t)),Ie=(e,t,r,d,p=1)=>`<input type="range" id="dep${e}" aria-label="${t}" min="${r}" max="${d}" step="${p}">`,Zt=(e,t)=>e.journal[t.source].journal+"#"+fe(t.get).replaceAll(":",""),ft=(e,t)=>e.journal[t.source].mirror+"#L"+t.mirrorStart+"-L"+t.mirrorLine;let qe;function Kt(){return`<div class="dp-top">
  <div><small>APOLLO 15 &nbsp; / &nbsp; HADLEY</small><h3 id="depTitle" tabindex="-1">The folding rover</h3></div>
  <div class="dp-modes" role="group" aria-label="Rover activity">
   ${Ve.map((e,t)=>`<button id="depMode${e}">${Ut[t]}</button>`).join("")}
  </div>
 </div>`}function Xt(){return`<div class="dp-stage">
  <canvas id="depCanvas" role="img" aria-label="Folding rover in a studio"></canvas>
  <div class="dp-upper"><small>LRV-1 · INFERRED</small><small id="depStatus"></small></div>
  <div id="depFallback" hidden>The 3D view is unavailable. The timeline, measured points and steering comparison still work.</div>
  <div class="dp-view">
   <button id="depLeft" aria-label="Rotate left 15 degrees">↶</button>
   <button id="depRight" aria-label="Rotate right 15 degrees">↷</button>
   <button id="depTop">Top</button><button id="depSide">Side</button><button id="depReset">Reset</button>
  </div>
 </div>`}function Qt(){return`<div id="depFold" class="dp-controls">
  <div class="dp-title"><small id="depStep"></small><h3 id="depPart"></h3></div>
  <p id="depAction"></p>
  <div class="dp-fold-control">
   <div class="dp-spread"><label for="depPhase">Folded</label><span id="depValue"></span><span>Open</span></div>
   ${Ie("Phase","Demonstration progress from folded to open",0,100)}
   <div class="dp-buttons" role="group" aria-label="Deployment steps">
    ${[0,32,64,82,100].map((e,t)=>`<button data-phase="${e}">${["Stow","Aft","Front","Panel","Seats"][t]}</button>`).join("")}
   </div>
  </div>
  <div class="dp-spread">
   <div class="dp-result"><small>Aft fold</small><strong id="depAft"></strong></div>
   <div class="dp-result"><small>Front fold</small><strong id="depFore"></strong></div>
   <button id="depNext" class="primary">Next</button>
  </div>
 </div>`}function ei(){return`<div id="depDrive" class="dp-controls" hidden>
  <div class="dp-title"><small>DRIVING SIMULATOR</small><h3>Which wheels turn?</h3></div>
  <div class="dp-buttons" role="group" aria-label="Working steering linkage">
   ${Ue.map((e,t)=>`<button data-axle="${e}">${Ye[t]}</button>`).join("")}
  </div>
  <div><div class="dp-spread"><label for="depHand">Left</label><span id="depDeflect"></span><span>Right</span></div>
   ${Ie("Hand","Steering command from left to right",-100,100)}
  </div>
  <div class="dp-spread">
   <div class="dp-result"><small>Turn radius</small><strong id="depRadius"></strong></div>
   <button id="depCentre">Centre</button>
   <button id="depTry" data-practice class="primary">Drive →</button>
  </div>
  <small>Enters a practice drive with the chosen axles. Change in Gear at any time.</small>
 </div>`}function ti(e){return`<div id="depModel">
  <div class="dp-studio">${Xt()}${Qt()}${ei()}</div>
  <small class="dp-drag">Drag to rotate · The gold triangle points forward.</small>
  <details class="dp-details">
   <summary>Camera angle &amp; magnification</summary>
   <div class="dp-dials">
    <label for="depYaw">Rotate</label>${Ie("Yaw","View rotation in degrees",-180,180)}<span id="depAz"></span>
    <label for="depTilt">Tilt</label>${Ie("Tilt","View tilt in degrees",3,89)}<span id="depEl"></span>
    <label for="depZoom">Zoom</label>${Ie("Zoom","Zoom percentage",75,220)}<span id="depMag"></span>
   </div>
  </details>
  <div id="depDesign">
   <p>INFERRED · Move the slider to unfold the chassis. The centre stays level to expose each joint. The order, angles and spacing illustrate the mechanism. They have no assigned mission time.</p>
   <div class="moment">
    <button data-cue="432965">Lowering · 120:16:05</button>
    <button id="depToScreen">Measure the TV clip</button>
    <button data-fault="rear">Try the steering fault →</button>
   </div>
   <details class="dp-details">
    <summary>What the records establish</summary>
    <p>VERIFIED · The rover fitted into quadrant I of the descent stage. Both end sections folded over the centre and each wheel suspension rotated. NASA gives the open size as about 10 by 7 feet and 45 inches high. ${me(e.mechanics.source,"JSC-09423 · section 4.8.2")}</p>
    <p>VERIFIED · ${me("./photos.html#id=AS15-86-11603","AS15-86-11603")} shows the deployed rover later in EVA 1. ${me("https://airandspace.si.edu/collection-objects/lunar-roving-vehicle-qualification-test-unit/nasm_A19760746000","Smithsonian qualification vehicle")}</p>
    <p>INFERRED · Which end opened first? An ${me(ft(e,e.events[5]),"Apollo 15 editorial note")} calls the visible wheels forward. ${me(Oe+"apollo16/json/surface_08_deploying_the_rover.json#L415","Apollo 16 commentary")} corrects a similar identification to aft. ${me(Oe+"apollo17/json/surface_08_rover_deployment.json#L290","Apollo 17 reports the aft chassis out")} before ${me(Oe+"apollo17/json/surface_08_rover_deployment.json#L571","front wheel touchdown")}. The model lets you inspect the aft end first. The TV study leaves the wheel identities open.</p>
    <p>INFERRED · This cutaway omits the lander, thermal covers, reels, latches, free cables and equipment added after deployment. The studio lighting keeps the links visible.</p>
   </details>
  </div>
  <div id="depSteerInfo" hidden>
   <div class="dp-comparison">
    <svg id="depLoop" viewBox="0 0 234 148" role="img" aria-labelledby="depLoopTitle"></svg>
    <div><h3 id="depHeading"></h3>
     <p id="depNote"></p><button id="depRadio"></button>
    </div>
   </div>
   <p>DERIVED · The curves show centre paths on flat ground at the same hand input. Dashed lines mark the alternative. The turn radius grows with a single steering axle. Traction limits tight turns at speed.</p>
   <details class="dp-details"><summary>Geometry &amp; operational evidence</summary>
    <p>VERIFIED · Separate front and rear steering systems let the crew continue on one. Each wheel had its own drive. NASA gives a minimum turning radius of 122 in with both systems. ${me(e.mechanics.source,"JSC-09423 · pp. 4-100–101")}</p>
    <p>DERIVED · Let <i>L</i> be the 2.29 m model wheelbase and δ the steering angle at the axle centre. Symmetric opposing steering gives radius <i>R</i> = <i>L</i> / (2 tan |δ|). With one axle held straight the centre follows radius √((2<i>R</i>)² + (<i>L</i>/2)²). Wheel angles differ inside and outside the turn.</p>
    <p>INFERRED · The model treats 122 in as a centreline radius, centres the idle linkage and neglects compliance and slip. The practice drive starts stopped at your current game rover. Steering stays selected while the hand control returns to neutral.</p>
   </details>
  </div>
 </div>`}function ii(e){return`<div id="depTimeline" hidden>
  <p>VERIFIED · Explore ${e.events.length} speech cues from the surface journal. Ground elapsed time (GET) marks the start of each speech block.</p>
  <div class="dp-arrows">
   <button id="depPrevious" aria-label="Previous speech cue">‹</button>
   <select id="depWhen" aria-label="Select a speech cue">${e.events.map((t,r)=>`<option value="${r}">${fe(t.get)} · ${ge(t.name)}</option>`).join("")}</select>
   <button id="depFollowing" aria-label="Next speech cue">›</button>
  </div>
  <div class="dp-event">
   <div class="dp-copy">
    <div aria-live="polite"><small id="depStamp"></small><h3 id="depSpoke"></h3><p id="depText"></p></div>
    <div id="depRead"></div>
   </div>
   <svg id="depPlan" viewBox="0 0 304 211" role="img" aria-labelledby="depPlanTitle"></svg>
  </div>
  <div class="dp-spread"><small>Follow a route at this GET</small><small id="depIndex"></small></div>
  <div class="moment" id="depFollow"></div>
  <p>DERIVED · Dots show the last visible LROC position at or before the cue. The age of each fix appears beside the route. The walk interpolates between fixes. Crew tracks can disappear or pause.</p>
  <div class="moment">
   <button data-cue="433607">Saddle released</button><button data-cue="434122">First drive</button>
   <button data-cue="434149">Steering fault</button><button data-cue="515083">EVA 2</button>
  </div>
  <details class="dp-details"><summary>Fixes, timing &amp; limitations</summary>
   <div id="depFixes"></div>
   <p>DERIVED · The rover first appears in the track at ${fe(e.site.first)}. Irwin reports separation at 120:26:47. The first two different rover positions bracket ${e.site.movement.map(fe).join("–")}. The first movement report starts at 120:35:22.</p>
   <p>INFERRED · The LROC track includes estimated intervals. A time match can reflect shared evidence. A dot cannot establish a joint angle, a seat assignment or the exact moment of release.</p>
   <p>${ge(e.site.credit)} · ${me(e.site.source,"LROC traverse")} · ${me("./surface/a15.json","Atlas fixes")}</p>
  </details>
 </div>`}function ai(e){const t=e.measurement.rows,r=i=>t[i-t[0].index].ms,d=t[0].ms,p=t.at(-1).ms,f=i=>30+310*(i-d)/(p-d),a=i=>21+.871*(i-195);return`<title id="depDropsTitle">Two wheel-like edges descend in two steps. Each dot is a separate presentation.</title>
  ${e.measurement.intervals.map(({start:i,stop:$})=>`<rect x="${f(r(i))-2}" y="14" width="${f(r($))-f(r(i))+4}" height="166" rx="5" class="dp-band"/>`).join("")}
  ${[200,250,300,350].map(i=>`<path d="M30 ${a(i)}H341" class="dp-rule"/><text x="2" y="${a(i)+4}">${i}</text>`).join("")}
  ${[3,4,5,6].map(i=>`<text x="${f(i*1e3)}" y="193" text-anchor="middle">${i} s</text>`).join("")}
  ${[0,1].map(i=>`<g class="dp-series${i}">${t.map($=>`<circle cx="${z(f($.ms))}" cy="${z(a(Ce($,i)))}" r="1.65"/>`).join("")}</g>`).join("")}
  <g id="depCursor" transform="translate(30 0)"><path d="M0 10V177" stroke="white" stroke-dasharray="3 3"/>
   <circle id="depDot0" r="5" class="dp-series0" stroke="white"/><circle id="depDot1" r="5" class="dp-series1" stroke="white"/>
  </g>`}function ni(e){const t=[0,1].map(r=>{const[d,p,f]=e.centres[r],a=(d-447)*359/360,i=p-147,$=z(f);return`<g transform="translate(${z(a)} ${z(i)})">
   <circle r="${$}" class="dp-ring${r}"/><path d="M-5 0H5M0 -5V5" stroke="white" stroke-width=".8"/>
   <text x="${r?8:-9}" y="-7" class="dp-series${r}" text-anchor="${r?"start":"end"}">${r?"B":"A"}</text>
  </g>`});return`<title id="depRingsTitle">Fitted circle centres at ${z(e.ms/1e3,3)} seconds in a cropped coordinate grid.</title>
  <path d="M0 53H215M0 103H215M0 153H215M0 203H215M53 0V246M103 0V246M153 0V246M203 0V246" class="dp-rule"/>
  <path d="M${(e.centres[0][0]-447)*359/360} ${e.centres[0][1]-147}L${(e.centres[1][0]-447)*359/360} ${e.centres[1][1]-147}" stroke="#6589a1" stroke-dasharray="3 3"/>
  ${t.join("")}<path d="M9 222v4h50v-4" stroke="white" fill="none"/><text x="10" y="242">50 px</text>`}function si(e){const t=e.measurement,r=e.video;return`<div id="depTV" hidden>
  <p>DERIVED · Two ring centres descend in two steps across ${t.rows.length} presentations. Scrub the original file timestamps. The clip cannot establish a mission time or speed.</p>
  <div class="dp-plots">
   <div>
    <div class="dp-spread"><small>IMAGE ROW ↓</small><small id="depPTS"></small></div>
    <svg id="depGraph" viewBox="0 0 350 202" aria-labelledby="depDropsTitle" role="img">${ai(e)}</svg>
   </div>
   <div>
    <div class="dp-spread"><small>FIT</small><small id="depFrame"></small></div>
    <svg id="depRings" viewBox="0 0 215 246" aria-labelledby="depRingsTitle" role="img"></svg>
   </div>
  </div>
  <div class="dp-arrows">
   <button id="depEarlier" aria-label="Previous video measurement">‹</button>
   ${Ie("Sample","Video presentation index, zero based",t.rows[0].index,t.rows.at(-1).index)}
   <button id="depLater" aria-label="Next video measurement">›</button>
  </div>
  <div class="dp-readout">
   <div class="dp-result"><small><i class="dp-a">A</i> · Dark edge</small><strong id="depYA"></strong></div>
   <div class="dp-result"><small><i class="dp-b">B</i> · Bright edge</small><strong id="depYB"></strong></div>
   <div class="dp-result"><small>Separation</small><strong id="depSpace"></strong></div>
  </div>
  <div class="dp-buttons" role="group" aria-label="Measurement comparison windows">
   ${t.intervals.map((d,p)=>`<button data-sample="${Math.round((d.start+d.stop)/2)}">${["Upper hold","Lower hold","Last samples"][p]}</button>`).join("")}
  </div>
  <p>DERIVED · From the first to the last shaded interval, A shifts down ${z(t.drop[0])} px and B shifts down ${z(t.drop[1])} px. Two fixed bright patches wander at most ${z(t.maxDrift,2)} px from their median locations.</p>
  <p>INFERRED · These rings appear to move with a pair of wheels. The measurements track different edges on each ring. Neither radius gives a distance scale.</p>
  <details class="dp-details" id="depPrecision"><summary>Residuals, clock &amp; source checks</summary>
   <div id="depResiduals"></div>
   <p>DERIVED · Each fit samples the outward intensity gradient on 72 rays and rejects weak edges. Median radial RMS is ${t.medianRms.join(" and ")} px. Centre shifts reached ${t.stressMax.join(" and ")} px in ${t.stress.length} sensitivity trials varying blur and starting position. This tests repeatability. Absolute accuracy remains unknown.</p>
   <p>DERIVED · The chart subtracts the mean displacement of two reference patches. The circles use the original positions, scaled to square pixels. Shaded windows show medians in the table. The last three samples are moving.</p>
   <table><caption>Image rows after reference correction</caption><thead><tr><th scope="col">Indices</th><th scope="col">A · px</th><th scope="col">B · px</th></tr></thead>
   <tbody>${t.intervals.map(d=>`<tr><th scope="row">${d.start}–${d.stop}</th><td>${z(d.medianY[0],2)}</td><td>${z(d.medianY[1],2)}</td></tr>`).join("")}</tbody></table>
   <p>DERIVED · ${r.width} × ${r.height} · sample aspect ${r.sar} · ${r.presentations} presentations · ${z(r.durationMs/1e3,3)} s · no audio. Average encoded rate ${r.avgRate} per second. The original acquisition cadence, edits and time compression are unknown.</p>
   <p>INFERRED · A third party attributes the file to Apollo 15. The original chain of custody and reuse rights remain unresolved. No video pixels appear here.</p>
   <div class="moment">${me(r.mirror,"File studied")} · ${me(r.attribution,"Attribution")} · ${me(r.catalog,"Possible Commons source")}</div>
  </details>
 </div>`}function oi(e,t){const r=e==="both"?"rear":"both",d=p=>{const f=Math.sign(t)/ht(p,t),a=(p==="both"?0:p==="rear"?-1:1)*Math.asin(Et*.5*f);return Array.from({length:33},(i,$)=>{const j=6*$/32,w=f?(Math.cos(a)-Math.cos(a+f*j))/f:0,u=f?(Math.sin(a+f*j)-Math.sin(a))/f:j;return($?"L":"M")+z(117+w*18)+" "+z(131-u*18)}).join("")};return`<title id="depLoopTitle">Model paths over six metres for ${e} steering, solid, and ${r} steering, dashed.</title>
  <path class="dp-rule" d="M9 23H225M9 59H225M9 95H225M9 131H225M45 9V139M81 9V139M117 9V139M153 9V139M189 9V139"/>
  <path fill="none" stroke="#ffd599" stroke-dasharray="5 4" stroke-width="2" d="${d(r)}"/>
  <path fill="none" stroke="#86dcff" stroke-width="3" d="${d(e)}"/>
  <circle cx="117" cy="131" r="4.7" fill="white"/>
  <text x="8" y="16">6 m</text>`}function ri(e,t){const r=mt(e,t),d=Math.max(11,...r.map(({p:u})=>Math.abs(u[1])),...r.map(({p:u})=>Math.abs(u[2]))),p=77/d,f=u=>152+p*u,a=u=>100+p*u,i=d<13?5:d<200?50:200,$={Scott:"#88dfff",Irwin:"#ffca78",Rover:"#9be2b4"},j=t.source===9?["scott-1","irwin-1","lrv-1"].map((u,k)=>e.site.tracks[u].fixes.filter(I=>I[3]&&I[0]>=432570&&I[0]<=t.get).map(I=>`<circle cx="${z(f(I[1]))}" cy="${z(a(I[2]))}" r="1.68" fill="${Object.values($)[k]}" opacity=".47"/>`).join("")).join(""):"",w=r.map(({name:u,p:k})=>`<circle fill="${$[u]}" stroke="#08101a" stroke-width="1.3" r="5.3"
  cx="${z(f(k[1]))}" cy="${z(a(k[2]))}"/>`);return`<title id="depPlanTitle">North up. Lander at centre. Last visible fixes for ${r.map(u=>u.name).join(", ")}. Dots show earlier fixes at the landing site.</title>
  <path d="M33 0V211M73 0V211M113 0V211M152 0V211M192 0V211M232 0V211M272 0V211M0 20H304M0 60H304M0 100H304M0 140H304M0 180H304" class="dp-rule"/>
  <path d="M17 34V16M12 22L17 16L22 22M13 172v4h${z(i*p)}v-4M145 93L159 107M145 107L159 93" stroke="#fff" stroke-width="1.35" fill="none"/>
  <text x="29" y="26">N</text><text x="13" y="195">${i} m</text><text x="164" y="105">Falcon</text>
  ${j}${w.join("")}
  ${r.map(({name:u},k)=>`<circle cx="${70+k*76}" cy="190" r="4" fill="${$[u]}"/><text x="${79+k*76}" y="194">${u}</text>`).join("")}`}function li(e){return`<table><caption>DERIVED · Sample ${e.index} · uncorrected coordinates</caption>
  <thead><tr><th scope="col">Edge</th><th scope="col">x</th><th scope="col">y</th><th scope="col">RMS</th><th scope="col">Rays</th></tr></thead>
  <tbody>${e.centres.map((t,r)=>`<tr><th scope="row">${r?"B":"A"}</th><td>${t[0]}</td><td>${t[1]}</td><td>${t[3]}</td><td>${t[4]}</td></tr>`).join("")}</tbody>
 </table>`}async function di(e,t){const r=e.firstChild;if(!qe){const l=await fetch(lt);if(!l.ok)throw Error("Deployment data unavailable");qe=jt(await l.json())}const d=qe,p=e.closest("dialog");if(!p?.open||e.firstChild!==r)return;e.innerHTML=`<article class="dp" aria-labelledby="depTitle">
  ${Kt()}${ti(d)}${ii(d)}${si(d)}
  <div class="dp-refs"><button data-section="6">← EVA routes</button>
   <a id="depShare" target="_blank" rel="noopener">Link to this view</a>
   <a href="${lt}" download>Download evidence ↓</a></div>
 </article>`;const f=e.querySelector(".dp"),a=l=>f.querySelector("#dep"+l),i=l=>f.querySelector("#dep"+l),$=l=>a(l),j=l=>f.querySelectorAll(l),w=a("Canvas"),u=new URLSearchParams(location.search),k=(l,h,S,N)=>{const L=Number(u.get(l));return u.has(l)&&Number.isFinite(L)?Math.round(dt(L,h,S)):N};let x=Ve.find(l=>u.get("tool")===l)??"unfold",I=Ue.find(l=>u.get("axle")===l)??"rear";const ue=[0,32,64,82,100],H=d.events,m=$("Phase"),v=$("Hand"),y=a("When"),D=$("Yaw"),F=$("Tilt"),K=$("Zoom"),M=$("Sample");m.value=String(k("phase",0,100,47)),y.value=String(k("cue",0,H.length-1,5)),v.value=String(k("hand",-100,100,100)),D.value=String(k("yaw",-180,180,x==="drive"?86:53)),F.value=String(k("tilt",3,89,x==="drive"?80:24)),K.value=String(k("zoom",75,220,100)),M.value=String(k("frame",75,201,144));let E,q=0,le=!1,R=!1;const _=()=>!R&&f.isConnected&&p.open&&!p.hasAttribute("data-inspection"),de=()=>Number(v.value)*.01*Tt,te=()=>x==="unfold"||x==="drive";function ce(){const l=new URL("worlds.html",location.href),h={m:15,tool:x,phase:m.value,cue:y.value,frame:M.value,hand:v.value,axle:I,yaw:D.value,tilt:F.value,zoom:K.value};for(const[S,N]of Object.entries(h))l.searchParams.set(S,String(N));l.hash="tv",a("Share").href=l.href}function he(){if(q=0,!(!_()||!te()||!w.clientWidth||!w.clientHeight||le))try{if(!E){if(!t)throw Error("No WebGL renderer");E=Mt(w,t())}E.resize(),E.draw(x==="drive"?100:Number(m.value),Number(D.value),Number(F.value),Number(K.value)/100,I,x==="drive"?de():0)}catch{E?.dispose(),E=void 0,le=!0,a("Fallback").hidden=!1}}function G(){a("Az").textContent=D.value+"°",a("El").textContent=F.value+"°",a("Mag").textContent=K.value+"%",te()&&_()&&!q&&(q=requestAnimationFrame(he)),ce()}function ie(){const l=Number(m.value),h=At(l),S=ue.findIndex(L=>L>=l);a("Step").textContent=l?"STEP "+S+" / 4":"STOWED";const N=["Folded for flight","Open the aft chassis","Swing out the front","Lift the console","Raise the seat backs"][S];a("Part").textContent=N,a("Action").textContent=["Both ends turn over the centre. The wheels tuck against the folded chassis.","Watch the rear wheel arms swing away as the short aft frame opens.","The gold battery end pivots down. The front wheels rotate into their driving position.","The centre column rotates up between the foot pans. The console is unpowered.","The webbed seats swing up together. Compare the unloaded chassis with a photograph."][S],m.setAttribute("aria-valuetext",l+" percent · "+N),a("Aft").textContent=String(Math.round(h.aft.hinge))+"°",a("Fore").textContent=String(Math.round(h.fore.hinge))+"°",a("Value").textContent=m.value+"%",a("Status").textContent="MODEL · "+m.value+"%",a("Next").textContent=l===100?"Refold":"Next →";for(const L of j("[data-phase]"))Be(L,L.dataset.phase===m.value);w.setAttribute("aria-label",N+" · aft hinge "+Math.round(h.aft.hinge)+" degrees, front hinge "+Math.round(h.fore.hinge)+" degrees"),G()}function A(){const l=Ue.indexOf(I),h=ht(I,de()),S=[515083,434149,515669][l];a("Deflect").textContent=v.value+"%",a("Radius").textContent=Number.isFinite(h)?z(h)+" m":"Straight",a("Heading").textContent=["Two working linkages","The front failed","A deliberate test"][l],a("Status").textContent=Ye[l],a("Note").textContent="VERIFIED · "+["On EVA 2, Scott confirmed that steering worked again after the forward steering check.","On the first drive Scott reported no front steering. Irwin had just confirmed the rear worked.","Scott later tried switching off the rear steering and preferred that response on loose slopes."][l],a("Radio").textContent=fe(S)+" GET →",a("Radio").dataset.cue=String(S),a("Try").dataset.steering=I;for(const N of j("[data-axle]"))Be(N,N.dataset.axle===I);i("Loop").innerHTML=oi(I,de()),w.setAttribute("aria-label",Ye[l]+" steering · hand input "+v.value+" percent"),G()}function O(){const l=Number(y.value),h=d.events[l];a("Stamp").textContent=fe(h.get)+" GET  /  "+h.speaker,a("Spoke").textContent=h.name,a("Text").textContent=h.body,a("Read").innerHTML=me(Zt(d,h),"Surface journal")+" · "+me(ft(d,h),"Mirror"),a("Index").textContent=Yt(l+1)+" / "+d.events.length,a("Previous").disabled=l===0,a("Following").disabled=l===H.length-1;const S=mt(d,h),N=n=>n>=60?Math.floor(n/60)+"m "+n%60+"s":n+"s",L=S.map(n=>`<button data-crew="${n.id}" data-when="${h.get}">
   ${n.name}<small>${n.older?"Fix "+N(n.older)+" earlier":"Fix at cue"}</small></button>`);h.get>=434149&&L.push(`<button data-fault="${h.get>=515669?"front":h.get>=515083?"both":"rear"}">Test steering →</button>`),a("Follow").innerHTML=L.join(""),a("Fixes").innerHTML=S.map(n=>`<p>DERIVED · ${me(n.track.source.url,n.name)} · ${fe(n.p[0])} · ${z(Math.abs(n.p[1]))} m ${n.p[1]<0?"west":"east"}, ${z(Math.abs(n.p[2]))} m ${n.p[2]<0?"north":"south"} of Falcon. ${n.next?"Next visible fix "+fe(n.next[0])+".":""}</p>`).join(""),i("Plan").innerHTML=ri(d,h),ce()}function W(){const l=d.measurement.rows,h=l[Number(M.value)-l[0].index],S=z(h.ms/1e3,3)+" s";a("PTS").textContent=S,a("Frame").textContent="#"+h.index;const N=30+310*(h.ms-l[0].ms)/(l.at(-1).ms-l[0].ms);i("Cursor").setAttribute("transform","translate("+z(N)+" 0)");for(let n=0;n<2;n++)i("Dot"+n).setAttribute("cy",z(21+.871*(Ce(h,n)-195)));const L=Math.hypot((h.centres[0][0]-h.centres[1][0])*359/360,h.centres[0][1]-h.centres[1][1]);a("YA").textContent=z(Ce(h,0))+" px",a("YB").textContent=z(Ce(h,1))+" px",a("Space").textContent=z(L)+" px",M.setAttribute("aria-valuetext",S+" · A "+z(Ce(h,0))+" px, B "+z(Ce(h,1))+" px"),i("Rings").innerHTML=ni(h),a("Residuals").innerHTML=li(h),a("Earlier").disabled=h.index===l[0].index,a("Later").disabled=h.index===l.at(-1).index,ce()}function V(l=x==="drive"?86:53,h=x==="drive"?80:24,S=100){D.value=String(Math.round(Jt(l))),F.value=String(Math.round(dt(h,3,89))),K.value=String(Math.round(S)),G()}function oe(l,h=!1){const S=x!==l;x=l;for(const N of Ve)Be(a("Mode"+N),N===x);a("Model").hidden=!te(),a("Fold").hidden=a("Design").hidden=x!=="unfold",a("Drive").hidden=a("SteerInfo").hidden=x!=="drive",a("Timeline").hidden=x!=="time",a("TV").hidden=x!=="screen",te()&&S&&V(),x==="drive"?A():x==="time"?O():x==="screen"?W():ie(),h&&(p.scrollTop=0,a("Mode"+x).focus({preventScroll:!0}))}for(const l of Ve)a("Mode"+l).onclick=()=>oe(l);f.addEventListener("click",l=>{const h=l.target.closest("button");if(!h)return;const S=h.dataset;S.phase!=null&&(m.value=S.phase,ie()),S.axle&&(I=S.axle,A()),S.fault&&(I=S.fault,oe("drive",!0)),S.cue&&(y.value=String(H.findIndex(N=>N.get===Number(S.cue))),oe("time",!0)),S.sample&&(M.value=S.sample,W())}),a("Next").onclick=()=>{m.value=String(ue.find(l=>l>Number(m.value))??0),ie()},a("ToScreen").onclick=()=>oe("screen",!0),m.oninput=ie,v.oninput=A,M.oninput=W,y.onchange=O,a("Centre").onclick=()=>{v.value="0",A()},a("Earlier").onclick=()=>{M.stepDown(),W()},a("Later").onclick=()=>{M.stepUp(),W()},a("Previous").onclick=()=>{y.selectedIndex--,O()},a("Following").onclick=()=>{y.selectedIndex++,O()},a("Left").onclick=()=>V(Number(D.value)-15,Number(F.value),Number(K.value)),a("Right").onclick=()=>V(Number(D.value)+15,Number(F.value),Number(K.value)),a("Top").onclick=()=>V(89,89),a("Side").onclick=()=>V(90,6),a("Reset").onclick=()=>V(),D.oninput=F.oninput=K.oninput=G;let ae;w.onpointerdown=l=>{ae||l.button!==0||(w.setPointerCapture(l.pointerId),ae={id:l.pointerId,x:l.clientX,y:l.clientY,h:Number(D.value),t:Number(F.value)})},w.onpointermove=l=>{!ae||l.pointerId!==ae.id||V(ae.h+(l.clientX-ae.x)*.65,ae.t+(l.clientY-ae.y)*.47,Number(K.value))},w.onlostpointercapture=()=>{ae=void 0};const U=new AbortController,Y=new ResizeObserver(()=>{_()&&te()&&w.clientWidth&&!q&&(q=requestAnimationFrame(he))});function ve(){R||(R=!0,Y.disconnect(),we.disconnect(),U.abort(),cancelAnimationFrame(q),E?.dispose(),E=void 0,w.width=w.height=1)}const we=new MutationObserver(()=>{(!f.isConnected||!p.open)&&ve()});Y.observe(w),we.observe(e,{childList:!0}),we.observe(p,{attributes:!0,attributeFilter:["open"]}),p.addEventListener("close",()=>{p.open||ve()},{signal:U.signal}),window.addEventListener("pagehide",l=>{l.persisted||ve()},{signal:U.signal}),oe(x),location.hash!=="#tv"&&history.replaceState(null,"","#tv"),a("Title").focus({preventScroll:!0})}const zi=Object.freeze(Object.defineProperty({__proto__:null,deploymentStudy:di},Symbol.toStringTag,{value:"Module"})),gt="./evidence/flag-jumps.json",g=(e,t=2)=>e.toFixed(t),Le=e=>Math.abs(e)<.005?"0.00":(e<0?"−":"+")+g(Math.abs(e)),Fe=e=>e.map(t=>g(t)).join("–"),Z=(e,t)=>`<a href="${ge(e)}" target="_blank" rel="noopener">${ge(t)} ↗</a>`,Ne=(e,t,r,d,p=1)=>`<input type="range" id="${e}" aria-label="${t}" min="${r}" max="${d}" step="${p}">`,De=(e,t)=>e.setAttribute("aria-pressed",String(t)),ze=(e,t,r,d)=>`<circle cx="${g(e)}" cy="${g(t)}" r="${r}" class="${d}"/>`,Je=["measured","moon","earth"],Qe={measured:"Free fit",moon:"Moon",earth:"Earth"};let _e;function ci(){return`<div class="jp-top"><div><small>APOLLO 16 &nbsp; / &nbsp; EVA 1</small>
  <h3 id="jpTitle" tabindex="-1">Two jumps at the flag</h3></div>
  <div class="jp-choice" role="group" aria-label="Jump to compare">
   <button id="jpFirst">First</button><button id="jpSecond">Second</button>
  </div></div>
  <p>Change your takeoff speed to match the time off the ground.</p>`}function pi(){return`<div class="jp-match">
  <div class="jp-board">
   <div class="jp-drop">
    <div><small>TV · INFERRED</small><strong id="jpTarget"></strong></div>
    <svg id="jpMini" viewBox="0 0 188 125" role="img" aria-labelledby="jpMiniTitle"></svg>
    <small id="jpN"></small>
   </div>
   <div class="jp-scene">
    <canvas id="jpSuit" aria-label="Anonymous visitor in the jump simulation" role="img"></canvas>
    <small>GAME</small><small id="jpNow"></small>
    <div id="jpFallback" hidden>3D view unavailable</div>
   </div>
  </div>
  <div class="jp-controls">
   <div class="jp-readout">
    <div><small>Your time</small><strong id="jpHang"></strong></div>
    <div><small>Peak rise</small><strong id="jpRise"></strong></div>
    <button id="jpRun" class="primary">Jump</button>
   </div>
   <label for="jpSpeed">Takeoff speed <span id="jpV"></span></label>
   ${Ne("jpSpeed","Takeoff speed in metres per second",.35,1.8,.01)}
   <div class="jp-toolbar">
    <div class="jp-choice" role="group" aria-label="Simulation gravity">
     <button id="jpLunar">Moon</button><button id="jpEarth">Earth</button>
    </div>
    <button id="jpGame" title="Restore the takeoff speed and gravity used on the walk">Walk default</button>
   </div>
   <div class="jp-result" role="status" id="jpResult"></div>
  </div>
 </div>
 <details class="jp-extra"><summary>Rotate suit, scrub jump &amp; check the physics</summary>
  <div class="jp-params">
   <label for="jpBearing">View</label>${Ne("jpBearing","Suit rotation in degrees",-180,180)}<span id="jpAngle"></span>
   <label for="jpPlayhead">Jump</label>${Ne("jpPlayhead","Simulation time",0,1e3)}<span id="jpWhen"></span>
  </div>
  <div class="moment"><button id="jpSlow" aria-pressed="false">¼ speed</button><button id="jpPose">Peak</button>
   <button id="jpRest">Ground</button> <a id="jpShare" href="#tv" rel="noopener" target="_blank">Link to this trial ↗</a></div>
  <p>INFERRED · An anonymous game suit jumps from level ground. Its joints follow the walk animation. The jump controls change this demo only. Reduced motion shows one pose at a time.</p>
  <p>DERIVED · With upward speed <i>v</i> and constant gravity <i>g</i>, height <i>h</i> = <i>vt</i> − ½<i>gt²</i>. Flight lasts 2<i>v</i>/<i>g</i> and peak rise is <i>v²</i>/(2<i>g</i>). No air drag. The walk uses ${g(We)} m/s and ${g(ke)} m/s².</p>
  <p>VERIFIED · ${Z("https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html","Mean lunar gravity")} · ${Z("https://physics.nist.gov/cgi-bin/cuu/Value?gn","Standard gravity on Earth")}</p>
 </details>`}function ui(e){return`<div class="jp-audio">
  <div><small>NASA &nbsp; / &nbsp; ${ge(e.audio.credit)}</small>
   <div>${ge(e.audio.caption)}</div></div>
  <audio id="jpVoice" controls preload="none" aria-label="Play mission radio from the same TV excerpt" src="${e.audio.file}"></audio>
 </div>
 <div class="jp-times">
   <svg viewBox="0 0 560 48" role="img" aria-label="Radio levels with two markers at the measured TV peaks">
    <path class="jp-voice" d="${e.audio.levels.map((t,r)=>`M${r*10+5} ${24-t*.2}v${t*.4}`).join("")}"/>
    ${e.jumps.map(t=>`<path class="jp-peak" d="M${(t.measured.apex-e.audio.firstVideoSecond)/e.audio.duration*560} 0v48"/>`).join("")}
    <path id="jpCue" d="M0 0V48"/>
   </svg>
   <small id="jpSpeech" aria-label="Radio caption">Gold lines mark the fitted TV peaks.</small>
 </div>
 <div class="jp-side"><small id="jpVoiceTime">Play to follow both sets of TV measurements.</small>
  <button data-crew="duke-1" data-when="${e.sight.cues[0].get}" data-broadcast="salute">Follow Duke with radio →</button>
 </div>
 <details class="jp-extra"><summary>Read the radio transcript</summary>
  <p>DERIVED · Time from the start of this audio excerpt. The first three phrases are attributed to Duke in the ${Z(e.audio.speech,"journal transcript")}.</p>
  <div class="jp-data">${e.audio.transcript.map(([t,,r])=>re(ge(r),g(t)+" s")).join("")}</div>
 </details>
 <div class="jp-analysis">
 <div class="jp-side">
  <h3>Track the backpack</h3><div class="jp-choice" aria-label="Comparison curve" role="group">
   ${Je.map(t=>`<button id="jpFit-${t}">${Qe[t]}</button>`).join("")}
  </div>
 </div>
 <p>DERIVED · Each dot is one presentation of the TV excerpt. The flag anchors the view. Height is measured in image rows from the reference pack position.</p>
 <div class="jp-review">
  <div>
   <svg viewBox="0 0 365 211" id="jpChart" aria-labelledby="jpChartTitle" role="img"></svg>
   <div class="jp-slider">
    <button id="jpBack" aria-label="Previous video sample">−</button>
    ${Ne("jpSample","TV presentation index",0,50)}
    <button id="jpNext" aria-label="Next video sample">+</button>
   </div>
   <div class="jp-legend"><span>● Used</span><span>○ Omitted</span><span id="jpCurve">━ Free fit</span></div>
  </div>
  <div>
   <small id="jpSampleTime"></small>
   <div id="jpReadout"></div>
   <p id="jpCurveNote"></p>
  </div>
 </div>
 <details class="jp-extra"><summary>Scale, controls &amp; uncertainty</summary>
  <div id="jpAccuracy"></div>
  <p>INFERRED · The assumed ${e.constants.pack} m main pack height excludes the oxygen purge box. The seam is soft, the pack can tilt and it moves relative to the suit’s centre of mass. Foreshortening remains unresolved. ${Z(e.reference.prior,"Earlier analysis and scale source")} · ${Z(e.reference.lifeSupport,"PLSS drawing lead")}</p>
  <p>VERIFIED · ${Z(e.reference.handbook,"NASA EMU handbook")} documents the equipment. The original drawing host was unreachable at build time.</p>
 </details>
 </div>`}function hi(e){const[t,r]=e.sight.cues;return`<div class="jp-analysis"><div class="jp-side"><h3>Where was the camera?</h3>
  <div class="jp-choice" role="group" aria-label="Photographic cue">
   <button id="jpPhotoA">${t.id.slice(-5)}</button><button id="jpPhotoB">${r.id.slice(-5)}</button>
  </div></div>
 <p>DERIVED · The two fitted peaks are ${g(e.clocks.apexGap)} s apart. The photo index gives ${e.clocks.photoGap} s between frames. No single time offset can match both peaks to both photo cues.</p>
 <p>INFERRED · Both cue times also begin ${Z(e.audio.speech,"blocks of Duke’s speech")}. They may mark passages in the journal. Exact shutter times remain unresolved.</p>
 <div class="jp-review">
  <div><svg id="jpMap" role="img" viewBox="0 0 340 270" aria-labelledby="jpMapTitle"></svg>
   <div class="jp-legend"><span>━ Duke</span><span>┄ Rover</span><span>◇ Approx. flag</span></div></div>
  <div id="jpSight"></div>
 </div>
 <div class="moment jp-field" id="jpTravel"></div>
 <details class="jp-extra"><summary>Compare the first photograph with the map</summary>
  <p>VERIFIED · In ${Z(t.url,t.id)}, the lander is on the left of the flag and the suit is on the right. ${Z("https://archive.org/details/HSF-photo-as16-113-18339","NASA catalog")}</p>
  <p>INFERRED · Marking the centres of Orion and the suit in a ${Z(e.sight.scan.scan,"904 × 915 scan")} gives a horizontal span near ${g(e.sight.scan.span,1)}° if the scan covers a full 55 mm game frame behind a 60 mm lens. The gate, crop, pose and centres are approximate. No equivalent scan of ${r.id} was measured.</p>
  <p>DERIVED · Bearings from Duke’s first map position give ${g(t.span,1)}°, beyond the game’s ${g(e.sight.scan.fov,1)}° horizontal field in a level, upright view. These lines show why the traverse alone cannot place the camera precisely.</p>
  <p>INFERRED · The rover point stands in for the TV camera, the ${Z(e.sight.flagSource,"flag estimate")} may be several metres off, and the crew lines interpolate sparse fixes. No surveyed camera attitude is available here.</p>
  <div id="jpFixes"></div>
 </details></div>`}function mi(e){const t=e.video.cadence;return`<details class="jp-extra"><summary>Film, cadence &amp; source records</summary>
 <p>VERIFIED · ${Z(e.journal,"Apollo Lunar Surface Journal")} · ${Z(e.source,"Source MPEG")} · ${Z(e.mirror,"Pinned mirror")}<br>
 ${ge(e.credit)} The TV image and still photographs remain external.</p>
 <p>DERIVED · The 352 × 240 MPEG has ${e.video.count} presentations. Counts start at zero. Timestamps use 90,000 ticks per second. The header reports 30,000/1,001 fps on average. Intervals range from ${g(e.video.step[0]/90,1)} to ${g(e.video.step[1]/90,1)} ms.</p>
 <p>DERIVED · In ${t.matched} of ${t.groups} groups of five, the smallest change across the moving suit falls on the same step. Fits omit indices with remainder ${t.phase} after division by five. Times stay unchanged. The original camera cadence is unresolved.</p>
 <p>VERIFIED · NASA describes the field-sequential colour system in ${Z(e.reference.summary,"JSC-09423, section 4.9")}. See also ${Z(e.reference.television,"NASA TN D-7476")}.</p>
 <p>DERIVED · Five two-second audio windows match the source with a minimum correlation of ${g(Math.min(...e.audio.correlation),3)}. Local audio starts about ${g(e.audio.firstVideoSecond,3)} s after the first displayed video image. This tests the same excerpt only. Mission time alignment remains uncertain.</p>
 <p>MPEG SHA-256 · <code>${e.video.sha256}</code></p>
 <div class="moment">${Z(gt,"Timing, points and fits · JSON")} · ${Z(vi,"Surface tracks · JSON")} · ${Z(e.sight.source,"LROC traverse")}</div>
 </details>
 <div class="moment jp-end"><button data-section="6">All EVA paths</button><button data-visit="flag">Visit the flag</button><button data-inspect="hasselblad">Inspect the camera</button></div>`}const vi="./surface/a16.json";function fi(e,t){const r=t.points.filter(a=>a[9]),d=t.measured,p=a=>11+(a-pe(e,r[0]))/(pe(e,r.at(-1))-pe(e,r[0]))*166,f=a=>14+(d.peak-a)*4.8;return`<title id="jpMiniTitle">${t.sampleCount} retained measurements of the backpack’s rise, with free fit</title>
   <path class="jp-grid" d="M10 16H178M10 52H178M10 88H178M12 16V100M94 16V100M176 16V100"/>
   <path class="jp-real" d="M${r.map(a=>[p(pe(e,a)),f(Xe(d,pe(e,a)))]).join("L")}"/>
   ${r.map(a=>ze(p(pe(e,a)),f(a[5]),2.6,"jp-used")).join("")}
   <text x="10" y="117">${g(pe(e,r[0]))} s</text>
   <text x="178" y="117" text-anchor="end">${g(pe(e,r.at(-1)))} s</text>`}function gi(e,t,r){const d=t.points,p=t[r],f=pe(e,d[0]),a=pe(e,d.at(-1)),i=m=>44+312*(m-f)/(a-f),$=m=>r==="earth"?56-m*1.47:28-m*3.05,j=14,w=179,u=m=>i(pe(e,d[m-d[0][0]])),k=m=>`<rect class="jp-contact" x="${u(m[0])}" width="${u(m[1])-u(m[0])}" y="${j}" height="${w-j}"/>`,[x,I]=t.indexRange.map(m=>pe(e,d[m-d[0][0]])),ue=r==="earth"?[20,0,-20,-40,-60,-80]:[0,-10,-20,-30,-40],H=Array.from({length:65},(m,v)=>{const y=x+(I-x)*v/64;return[g(i(y)),g($(Xe(p,y)))]});return`<title id="jpChartTitle">${Qe[r]} and all ${d.length} rows. Estimated lift-off and landing windows shaded. ${t.sampleCount} retained fit points. Time in seconds, vertical offset in pixels.</title>
  ${k(t.lift)}${k(t.land)}
  ${ue.map(m=>`<path class="jp-grid" d="M44 ${$(m)}H356"/><text x="35" y="${$(m)+4}" text-anchor="end">${m}</text>`).join("")}
  ${[f,(f+a)/2,a].map((m,v)=>`<text text-anchor="${["start","middle","end"][v]}" x="${i(m)}" y="201">${g(m)} s</text>`).join("")}
  <text x="12" y="14">px</text>
  <path class="jp-fit" d="M${H.join("L")}"/>
  ${d.map(m=>ze(i(pe(e,m)),$(m[5]),2.7,m[9]?"jp-used":"jp-skip")).join("")}
  <g id="jpMark"><path id="jpLine" d="M0 ${j}V${w}"/><circle id="jpCircle" r="5.2"/></g>`}function re(e,t){return`<div><span>${e}</span><strong>${t}</strong></div>`}function bi(e){const t=e.stability,r=e.checks;return`<div class="jp-data">${re("Free fit",g(e.measured.a)+" px/s²")}
  ${re("Using all inner samples",g(r.all.a)+" px/s²")}
  ${re("Using the horizon",g(r.horizon.a)+" px/s²")}
  ${re("Using the lower pack",g(r.crop.a)+" px/s²")}
  ${re("With no correction",g(r.uncorrected.a)+" px/s²")}
  ${re("With uniform video time",g(r.nominalClock.a)+" px/s²")}
  ${re("Maximum flag drift",g(t.maxFlagDrift)+" px")}
  ${re("Flag vs. horizon · 95th percentile",g(t.horizonAgreement95)+" px")}
 </div>
 <p>DERIVED · The fit uses ${e.sampleCount} samples between indices ${e.indexRange.join(" and ")}. A rotating template tracks the pack from reference ${e.reference}. The median absolute step on the weak fifth phase is ${g(t.samePhaseMedian)} px versus ${g(t.otherPhaseMedian)} px otherwise.</p>
 <p>INFERRED · The shaded intervals bracket lift-off (${e.lift.join("–")}) and landing (${e.land.join("–")}). Shadows and blur obscure contact. Their difference gives ${Fe(e.airborne)} s off the ground. The chart’s fitted window is shorter than the full jump.</p>
 <p>INFERRED · At the median visible scale of ${g(e.scale.nominal)} px, the apparent downward acceleration is ${g(e.scale.assumedG)} m/s². The value ${g(ke)} m/s² would require ${g(e.scale.impliedPack)} px.</p>
 <p>DERIVED · ${t.trials} combinations of window, target, background and cadence give ${Fe(t.aRange)} px/s². Allowing ${Fe(e.scale.limits)} px for the pack widens the estimate to ${Fe(t.gRange)} m/s². This tests sensitivity. It supplies no statistical confidence interval.</p>`}function $i(e){const t=j=>[189+(j[0]+7.6)*17,148+(j[1]+10.2)*17],{position:r}=e,d=t(r.camera),p=t(r.suit),f=t(r.rover),a=t(r.flag),i=(j,w,u)=>`<path class="${u}" d="M${j}L${w}"/>`,$=(j,w,u,k,x="start")=>`<text x="${j[0]+u}" y="${j[1]+k}" text-anchor="${x}">${w}</text>`;return`<title id="jpMapTitle">North-up plan at ${fe(e.get)} GET. Duke is ${g(e.distance)} m from the suit by interpolation. Dashed rays start at the rover.</title>
  <defs><pattern id="jpGrid" width="17" height="17" patternUnits="userSpaceOnUse"><path class="jp-grid" d="M0 17V0H17"/></pattern></defs>
  <rect x="0" width="340" height="270" fill="url(#jpGrid)"/>
  <path d="M${d}L${p}L${t(r.lm)}Z" fill="#72d9ff11"/>
  ${i(d,p,"jp-real")}${i(d,t(r.lm),"jp-real")}
  ${i(f,p,"jp-dash")}${i(f,d,"jp-dash")}
  ${ze(d[0],d[1],5,"jp-used")}${ze(p[0],p[1],5,"jp-white")}
  <rect x="${f[0]-5}" y="${f[1]-5}" width="10" height="10" fill="var(--bright)" stroke="#07121f"/>
  <path d="M${a}m0 -7 6 7 -6 7 -6 -7Z" fill="#0b141f" stroke="white"/>
  ${$(d,"Duke",0,-12,"middle")}${$(p,"Suit",-10,4,"end")}
  ${$(a,"Flag",12,7)}${$(f,"Rover",12,5)}
  <text x="300" y="25" text-anchor="middle">N</text><path class="jp-arrow" d="M300 70V34m-5 9 5 -9 5 9M17 237v7h34v-7"/>
  <text x="18" y="231">2 m</text>
  <text x="258" y="239" text-anchor="middle">To Orion</text>`}function wi(e){return`<div class="jp-data">${["camera","suit","rover"].map(t=>{const r=e.support[t];return re(Z(r.source,r.id+" · "+r.endpoints.map(d=>d[3]).join(" / ")),e.position[t].map(d=>g(d)).join(", ")+" m")}).join("")}</div>
 <p>DERIVED · LROC fix identifiers and interpolated east, south offsets in metres from Orion. North is up. The rover is stationary between fixes. ${Z(e.source,"Photo time row")}</p>`}async function xi(e,t){const r=new URLSearchParams(location.search),d=e.firstChild;if(!_e){const n=await fetch(gt);if(!n.ok)throw Error("Jump data unavailable");_e=Rt(await n.json())}const p=_e,f=e.closest("dialog");if(!f?.open||d!==e.firstChild)return;e.innerHTML=`<article class="jp" aria-labelledby="jpTitle">${ci()}${pi()}${ui(p)}${hi(p)}${mi(p)}</article>`;const a=e.querySelector(".jp"),i=n=>a.querySelector("#jp"+n),$=n=>a.querySelector("#jp"+n),j=n=>i(n),w=i("Suit"),u=i("Voice"),k=matchMedia("(prefers-reduced-motion: reduce)"),x=new AbortController,I=()=>a.isConnected&&f.open&&!f.hasAttribute("data-inspection")&&!x.signal.aborted,ue=(n,C,P,T)=>{const X=r.has(n)?Number(r.get(n)):NaN;return Number.isFinite(X)&&X>=C&&X<=P?X:T};let H=ue("trial",1,2,1)===2?1:0,m="measured",v=0,y=r.get("field")==="earth"?p.constants.standard:ke;const D=()=>p.jumps[H],F=j("Sample"),K=j("Bearing"),M=j("Speed"),E=j("Playhead"),q=()=>+M.value,le=()=>It(q(),y),R=()=>D()[m];let _,de=0,te=0,ce=!1,he=!1,G=0;const ie=()=>ce&&I();K.value=String(ue("yaw",-180,180,29)),M.value=String(ue("speed",.35,1.8,We));try{t&&(_=Dt(w,t()))}catch{_=void 0}i("Fallback").hidden=!!_;function A(){const n=new URL("worlds.html",location.href);n.searchParams.set("m","16"),n.searchParams.set("trial",String(H+1)),n.searchParams.set("speed",g(q())),n.searchParams.set("field",y===ke?"moon":"earth"),n.searchParams.set("yaw",K.value),n.hash="tv",i("Share").href=n.href}function O(n){G=Math.max(0,Math.min(n,le()));const C=Ct(q(),y,G);i("Now").textContent=g(C)+" m",i("When").textContent=g(G)+" s",E.value=String(Math.round(G/le()*1e3)),E.setAttribute("aria-valuetext",g(G)+" seconds, height "+g(C)+" metres"),I()&&_?.draw(C,+K.value,G)}function W(){const n=Lt(le(),D().airborne);De(i("Lunar"),y===ke),De(i("Earth"),y===p.constants.standard),i("Hang").textContent=g(le())+" s",i("Rise").textContent=g(Ft(q(),y))+" m",i("V").textContent=g(q())+" m/s",i("Angle").textContent=K.value+"°",i("Result").dataset.match=String(n===0),i("Result").textContent=n===0?"Matched the TV range. Try the other gravity.":y!==ke?"Gravity is stronger here. Try the Moon.":(n<0?"Too short by ":"Too long by ")+(Math.abs(n)<.005?"under 0.01":g(Math.abs(n)))+" s. "+(n<0?"Increase":"Reduce")+" speed.",A()}function V(){cancelAnimationFrame(de),de=0,ce=!1,i("Run").textContent=k.matches?"Show peak":"Jump",i("Slow").hidden=k.matches}function oe(){V(),O(0),W()}function ae(n){if(!ie()||document.hidden||k.matches){V();return}te||(te=n);const C=(n-te)*(he?25e-5:.001);if(C>=le()){V(),O(le());return}O(C),de=requestAnimationFrame(ae)}function U(){if(ie()){V();return}if(!I()||!f)return;u.pause();const C=a.querySelector(".jp-board").getBoundingClientRect(),P=f.getBoundingClientRect(),T=Math.max(...["#dtop","#tabs"].map(X=>f.querySelector(X).getBoundingClientRect().bottom))+5;if((C.top<T||C.bottom>P.bottom)&&(f.scrollTop+=C.top-T),k.matches){O(le()/2);return}te=0,ce=!0,i("Run").textContent="Stop",de=requestAnimationFrame(ae)}function Y(n){const C=D(),P=C.points;v=Math.max(0,Math.min(P.length-1,n));const T=P[v],X=pe(p,T),J=pe(p,P[0]),Me=pe(p,P.at(-1)),Se=T[0]>=C.indexRange[0]&&T[0]<=C.indexRange[1],xe=44+312*(X-J)/(Me-J),ye=m==="earth"?56-T[5]*1.47:28-T[5]*3.05;F.value=String(v),F.setAttribute("aria-valuetext",`Image ${T[0]}, ${g(X,3)} seconds. ${Le(T[5])} pixels. ${T[9]?"Retained":"Omitted"}.`),$("Mark").setAttribute("transform",`translate(${xe},0)`),$("Circle").setAttribute("cy",String(ye)),i("SampleTime").textContent=`Image ${T[0]} · ${g(X,3)} s · ${T[9]?"Used":Se?"Weak repeat":"Outside"}`,i("Readout").innerHTML=`<div class="jp-data">
   ${re("Pack shift",Le(T[2])+" px")}
   ${re("Flag correction",Le(T[3])+" px")}
   ${re("Adjusted shift",Le(T[5])+" px")}
   ${re("Point error",Se?Le(T[5]-Xe(R(),X))+" px":"—")}
   ${re("Fit RMS",g(R().rms,3)+" px")}
  </div>`}function ve(){for(const C of Je)De(i("Fit-"+C),C===m);const n=R();$("Chart").innerHTML=gi(p,D(),m),Y(v),i("Curve").textContent="━ "+Qe[m],i("CurveNote").textContent=m==="measured"?`DERIVED · The free fit peaks at ${g(n.apex,3)} s and curves down at ${g(n.a,1)} px/s².`:`INFERRED · Fixing gravity at ${m==="moon"?g(ke):g(p.constants.standard,5)} m/s², then refitting only height and speed, gives ${g(n.rms,3)} px RMS error.`}function we(){const n=p.sight.cues[H],C=fe(n.get);$("Map").innerHTML=$i(n),i("Sight").innerHTML=`<small>${C} GET · DERIVED</small>
   <div class="jp-data">
    ${re("Duke to suit",g(n.distance)+" m")}
    ${re("Bearing to suit",g(n.angles.suit,1)+"°")}
    ${re("Bearing to Orion",g(n.angles.lm,1)+"°")}
    ${re("Rover to suit",g(n.tvAngles.suit,1)+"°")}
   </div>
   <p>INFERRED · The route places the lander and suit ${g(n.span,1)}° apart from Duke’s station. The positions are approximate.</p>
   ${Z(n.url,n.id)} · ${Z(n.source,"Time source")}`,i("Travel").innerHTML=`<button data-crew="duke-1" data-when="${n.get}">Duke’s route at ${C}</button>
   <button data-crew="lrv-1" data-when="${n.get}">Rover route</button>`,i("Fixes").innerHTML=wi(n)}function l(n,C=!0){C&&(u.pause(),V()),H=n;for(const T of["First","PhotoA"])De(i(T),n===0);for(const T of["Second","PhotoB"])De(i(T),n===1);const P=D();$("Mini").innerHTML=fi(p,P),i("N").textContent=P.sampleCount+" fit points",i("Target").textContent=Fe(P.airborne)+" s",F.max=String(P.points.length-1),v=nt(P.points,p.video.pts0+P.measured.apex*9e4),i("Accuracy").innerHTML=bi(P),W(),ve(),we(),C&&O(0)}function h(){if(!I()||document.hidden){u.pause();return}const n=u.currentTime+p.audio.firstVideoSecond,C=p.audio.transcript.find(([X,J])=>u.currentTime>=X&&u.currentTime<J);i("Speech").textContent=C?.[2]??"Gold lines mark the fitted TV peaks.",k.matches||$("Cue").setAttribute("transform",`translate(${u.currentTime/p.audio.duration*560},0)`);const P=p.jumps.findIndex(X=>n>=pe(p,X.points[0])&&n<=pe(p,X.points.at(-1)));if(i("VoiceTime").textContent=`TV ${g(n)} s · ${P<0?"Outside tracked intervals":P?"Second jump":"First jump"}`,P<0||k.matches)return;P!==H&&l(P,!1);const T=nt(D().points,n*9e4+p.video.pts0);T!==v&&Y(T)}i("Run").onclick=U,i("Rest").onclick=()=>{V(),O(0)},i("Pose").onclick=()=>{V(),O(le()/2)},i("Slow").onclick=()=>{V(),De(i("Slow"),he=!he)},i("Game").onclick=()=>{y=ke,M.value=String(We),oe()},i("Lunar").onclick=()=>{y=ke,oe()},i("Earth").onclick=()=>{y=p.constants.standard,oe()},i("First").onclick=i("PhotoA").onclick=()=>l(0),i("Second").onclick=i("PhotoB").onclick=()=>l(1),i("Back").onclick=()=>{u.pause(),Y(v-1)},i("Next").onclick=()=>{u.pause(),Y(v+1)};for(const n of Je)i("Fit-"+n).onclick=()=>{m=n,ve()};F.oninput=()=>{u.pause(),Y(+F.value)},M.oninput=oe,K.oninput=()=>{O(G),i("Angle").textContent=K.value+"°",A()},E.oninput=()=>{V(),O(+E.value*le()/1e3)},u.onplay=()=>{V(),h()},u.ontimeupdate=h,u.onerror=()=>{i("VoiceTime").textContent="Audio unavailable. The measured samples can still be explored."},k.addEventListener("change",oe,{signal:x.signal}),document.addEventListener("visibilitychange",()=>{document.hidden&&(V(),u.pause())},{signal:x.signal});function S(){x.signal.aborted||(x.abort(),V(),u.onplay=u.ontimeupdate=u.onerror=null,u.pause(),u.removeAttribute("src"),u.load(),N.disconnect(),L.disconnect(),_?.dispose(),_=void 0)}const N=new ResizeObserver(()=>{!I()||!_||!w.clientWidth||!w.clientHeight||(_.resize(),O(G))}),L=new MutationObserver(()=>{if(!a.isConnected||!f.open){S();return}I()||(V(),u.pause())});N.observe(w),L.observe(e,{childList:!0}),L.observe(f,{attributes:!0,attributeFilter:["open","data-inspection"]}),f.addEventListener("close",()=>{f.open||S()},{signal:x.signal}),window.addEventListener("pagehide",n=>{n.persisted||S()},{signal:x.signal}),l(H),location.hash.startsWith("#inspect-")||history.replaceState(null,"","#tv"),i("Title").focus({preventScroll:!0})}const Hi=Object.freeze(Object.defineProperty({__proto__:null,jumpStudy:xi},Symbol.toStringTag,{value:"Module"})),{hypot:yi,max:Pe,min:Ze,round:Ke}=Math,et={rotation:[-180,180,"Rotate","°"],tilt:[-90,90,"Tilt","°"],zoom:[50,400,"Zoom","%"]},bt=Object.keys(et),ki=(e,t)=>{const[r,d]=et[e];return Ze(d,Pe(r,Ke(t)))},Ge=e=>e>180||e<-180?(e%360+540)%360-180:e,je=(e,t)=>`<a href="${ge(e)}" target="_blank" rel="noopener" title="Opens in a new tab">${ge(t)}</a>`;function Si(){return bt.map(e=>{const[t,r,d,p]=et[e],f=`min="${t}" max="${r}" step="1"`;return`<div class="iv-axis">
   <label for="iv-${e}">${d}</label>
   <input type="range" id="iv-${e}" ${f}>
   <span><input type="number" id="iv-num-${e}" aria-label="${d} ${e==="zoom"?"in percent":"in degrees"}" inputmode="${t<0?"text":"numeric"}" ${f}>${p}</span>
  </div>`}).join("")}function Ti(e,t){return`<div class="iv-bar">
  <button id="ivBack" aria-label="Back to surface hardware"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>Hardware</button>
  <small id="iv-heading">Apollo ${e} <span>· Equipment</span></small>
  <a id="ivShare" href="#" aria-label="Link to this inspection" target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/></svg><span>Link</span></a>
 </div>
 <div class="iv-title">
  <small><span id="iv-index"></span> / ${String(t).padStart(2,"0")} &nbsp;·&nbsp; <span>INFERRED MODEL</span></small>
  <div class="iv-picker">
   <select id="ivKind" aria-label="Equipment model"></select>
   <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg>
   <button id="ivPrev" aria-label="Previous model"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button>
   <button id="ivNext" aria-label="Next model"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>
  </div>
 </div>`}function Ei(){return`<div id="ivStage" role="group" aria-label="3D equipment view" aria-describedby="ivHow ivDescription" tabindex="0">
  <span class="iv-orbit">Drag to rotate<span> · Pinch or scroll to zoom</span></span>
  <span class="iv-scale"><i id="ivRuler"></i><span id="ivScale"></span></span>
  <span id="ivHow">Arrow keys rotate and tilt the model. Plus and minus zoom. The Home key resets the view. Use the numeric fields to set exact view angles.</span>
 </div>
 <div class="iv-panel">
  <div class="iv-tabs" role="group" aria-label="Equipment controls">
   <button id="ivParts" aria-controls="ivDetails" data-pane="details">Details</button>
   <button id="ivAngles" aria-controls="ivSliders" data-pane="angles">Angles</button>
   <button id="ivInfo" aria-controls="ivEvidence" data-pane="source">Sources</button>
   <button id="ivHome">Reset</button>
  </div>
  <div class="iv-scroll">
   <div id="ivControls">
   <div id="ivDetails">
    <div id="ivFeatures" role="group" aria-label="Inspect a detail"></div>
    <section id="ivIris" hidden aria-label="Aperture demonstration">
     <div role="group" aria-label="Nominal f-stop">${vt.map((e,t)=>`<button data-fstop="${t}">f/${e}</button>`).join("")}</div>
     <output id="ivIrradiance"></output>
    </section>
    <section id="ivAim" hidden aria-label="Surveyor III mirror demonstration">
     <div class="iv-scope-bar">
      <button id="ivToTV">Back to TV</button>
      <label><select id="ivLens" aria-label="Surveyor lens and field angle">
       <option value="25">25 mm · 25.2°</option><option value="100">100 mm · 6.4°</option>
      </select></label>
     </div>
     <div class="iv-axis"><label for="ivAz">Hood</label>
      <input type="range" min="-179" max="179" id="ivAz"><output for="ivAz" id="ivAzText"></output></div>
     <div class="iv-axis"><label for="ivEl">Sight</label>
      <input type="range" min="-45" max="20" id="ivEl"><output for="ivEl" id="ivElText"></output></div>
     <p>DERIVED · <span id="ivPlane"></span></p>
    </section>
    <label id="ivTimeline" hidden>State <select id="ivPhase"></select></label>
    <p id="ivCaption"></p>
   </div>
   <div id="ivSliders">
    <div class="iv-actions">
     <button id="ivReset">Reset</button><button id="ivFront">Front</button><button id="ivTop">Top</button><button id="ivSide">Side</button>
    </div>
    ${Si()}
   </div>
   </div>
   <div id="ivEvidence"></div>
  </div>
  <div class="iv-primary"><button class="primary" id="ivVisit"></button></div>
 </div>`}function ji(e){switch(e?.kind){case"surveyor":return["Intact","TV removed · "+fe(kt),"Scoop removed · "+fe(St)];case"foil":return["Collector extended","Foil removed · "+fe(e.until)];default:return[]}}function Mi(e,t,r,d,p,f,a,i){const{m:$,equipment:j}=t,w=[{kind:"hasselblad",name:"Hasselblad"},...j.items.map(s=>({kind:s.kind,name:s.name,item:s}))],[u,k]=r.split("/"),x=w.findIndex(s=>s.kind===u);if(x===-1)return;const I=location.hash.startsWith("#inspect-")?"#hardware":location.hash,ue=document.activeElement,H=e.scrollTop,m=document.createElement("section");m.className="iv",m.innerHTML=Ti($,w.length)+Ei();const v=s=>m.querySelector("#iv"+s),y=v("Stage"),D=v("Kind"),F=v("Phase"),K=v("Visit"),M=v("Evidence"),E=v("Features"),q=new AbortController,le=new ResizeObserver(l),R=bt.map(s=>({axis:s,range:v("-"+s),field:v("-num-"+s)})),_=Vt(t),de=v("Az"),te=v("El"),ce=v("Lens"),he=v("Aim"),G=v("Iris"),ie={azimuth:0,elevation:0,lens:25};let A,O,W,V=[],oe=0,ae=!1,U=-1,Y=0,ve=0;function we(){if(oe=0,ae)return;if(!document.body.dataset.ready){l();return}const s=_.draw(y.getBoundingClientRect(),A,W);s&&(v("Ruler").style.width=s.pixels+"px",v("Scale").textContent="Model · "+s.label,m.dataset.drawn=w[U].kind)}function l(){!oe&&!ae&&(oe=requestAnimationFrame(we))}function h(){for(const{axis:Q,range:se,field:o}of R)se.value=String(A[Q]),se.setAttribute("aria-valuetext",A[Q]+(Q==="zoom"?" percent":" degrees")),o.value=String(A[Q]);const s=w[U].kind,c=[A.rotation,A.tilt,A.zoom,W?V.indexOf(W)+1:0,Y];he.hidden||c.push(ie.azimuth,ie.elevation,ie.lens),G.hidden||c.push(ve);const B=[O.rotation,O.tilt,O.zoom,0,0],ne="#inspect-"+s+(c.some((Q,se)=>Q!==B[se])?"/"+c.join(","):"");v("Share").href="./worlds.html?m="+$+ne,location.hash!=="#inspect-"+s&&history.replaceState(null,"","#inspect-"+s),l()}function S(s){ve=s;const{mm:c,light:B}=Pt(s);_.showPupil(s);for(const ne of G.querySelectorAll("button"))ne.setAttribute("aria-pressed",String(s===Number(ne.dataset.fstop)));v("Irradiance").textContent="DERIVED · Gold pupil "+c.toFixed(1)+" mm · "+Math.round(B*100)+"% light vs f/5.6",h()}function N(){ie.azimuth=de.valueAsNumber,ie.elevation=te.valueAsNumber,ie.lens=ce.value==="100"?100:25,v("AzText").textContent=ie.azimuth+"°",v("ElText").textContent=ie.elevation+"°",v("Plane").textContent="Mirror "+Nt(ie.elevation)+"° to vertical",_.optics(ie),h()}function L(s){W=V[s-1],A=W?{rotation:W.rotation,tilt:W.tilt,zoom:100}:{...O};const c=w[U].kind==="surveyor"&&s===4;G.hidden=w[U].kind!=="hasselblad"||s!==1,G.hidden?_.showPupil():S(0),he.hidden||_.optics(),he.hidden=!c,c&&(de.value="0",te.value="0",ce.value="25",N(),M.parentElement.scrollTop=0);for(const B of E.querySelectorAll("button"))B.setAttribute("aria-pressed",String(Number(B.dataset.spot)===s));y.setAttribute("aria-label","3D model · "+w[U].name+(W?" · "+W.label:"")),h()}function n(s){Y=s,F.selectedIndex=Y,_.phase(s);for(const c of E.querySelectorAll("button")){const B=Number(c.dataset.spot),ne=B>0&&(w[U].kind==="foil"?Y>0:B<=Y||B===4&&Y>0);c.hidden=ne}W&&(V.indexOf(W)<Y||Y>0&&!he.hidden)&&L(0),h()}function C(s){m.dataset.pane=s;for(const c of m.querySelectorAll("button[data-pane]"))c.setAttribute("aria-pressed",String(c.dataset.pane===s));M.parentElement.scrollTop=0}function P(s){U=(s+w.length)%w.length;const{item:c,name:B,kind:ne}=w[U];m.dataset.inspected=ne,D.selectedIndex=U,v("-index").textContent=String(U+1).padStart(2,"0");const Q=_.select(c);O=Q.initial,V=Q.parts,E.innerHTML=["Overall",...V.map(be=>be.label)].map((be,Ee)=>`<button data-spot="${Ee}">${ge(be)}</button>`).join("");const se=ji(c);v("Timeline").hidden=!se.length,F.replaceChildren(...se.map((be,Ee)=>new Option(be,String(Ee))));const o=c?"INFERRED · "+c.detail:"VERIFIED · 70 mm film magazine, motor drive and 60 mm lens. A bracket on the suit’s chest unit carried the camera.";v("Caption").textContent=se.length?"":o;const b=c&&xt.has(c.frame)&&c.rights!=="Link only"?c.frame:void 0,ee=c?f(c)+" · "+a($,c):je("./evidence.html?id=mr11","MSC-00171 · 11.1.4")+" · "+je("https://www.apollojournals.org/alsj/a11/a11.step.html#1092654","ALSJ · Apollo 11"),$e=c?.from==null?c?.clockNote:fe(c.from)+" GET · "+c.clockNote,Te=c?.kind==="surveyor"?" · "+je("https://www.apollojournals.org/alsj/a12/a12.surveyor.html#1342909","Scoop"):c?.kind==="foil"?" · "+je("https://www.apollojournals.org/alsj/a11/a11.clsout.html#1112011","Retrieval"):"";M.innerHTML=`${b?`<a class="iv-preview" target="_blank" rel="noopener" href="./photos.html#id=${b}"><img src="./mission/thumbs/${b}.webp" alt="NASA · ${b}${c?.context?" · scene context":""}" width="88" height="88"></a>`:""}
   <p id="ivDescription">${ge(o)}</p>
   ${c?"":`<p>INFERRED · On Apollo 11 the magazine decal suggested f/5.6, f/8 or f/11 depending on Sun direction. ${je("https://www.apollojournals.org/alsj/a11/a11.step.html#1093226","ALSJ · first panorama")}</p>
   <p>DERIVED · Gold marks the nominal entrance pupil on the glass. At fixed shutter speed, ideal irradiance varies as 1/N² for f-number N. This demonstration leaves the game camera unchanged.</p>`}
   ${ne==="surveyor"?`<p>VERIFIED · Two stepper motors turned the hood and tilted a mirror. The camera covered nearly 360° and looked from −45° to +20°. The 25 and 100 mm settings covered ${st(25)}° and ${st(100)}°. ${je("./evidence.html?id=surveyor3","Hughes 2-7 and 2-15")}</p>
   <p>DERIVED · Gold traces the line of sight, blue traces the path down to the lens. Mirror tilt from vertical is half of (90° − sight elevation). The turntable shows the camera upright. Manual control is a demonstration.</p>`:""}
   <p class="iv-citations">${ee}</p>
   ${c?`<p>${c.label} · ${yt(c)} from LM · ${je(c.source,c.basis)}</p>
    <p>INFERRED · ${je(c.clockSource,$e)}${Te}</p>`:""}
   <p class="iv-fine">INFERRED · Shape, finishes, lighting and orientation. The scale measures this model. Rotations use the model’s front.${se.length?" State changes follow approximate mission GET.":""}</p>`,y.setAttribute("aria-label","3D model · "+B),K.textContent=c?"Visit on the surface":i?"Open camera on the surface":"Back to hardware",D.dataset.length=B.length>21?"long":B.length>14?"medium":"short",C("details"),L(0),n(0)}function T(s,c){A[s]=ki(s,c),h()}function X(){ae||(ae=!0,q.abort(),cancelAnimationFrame(oe),le.disconnect(),_.dispose(),m.remove(),e.removeAttribute("data-inspection"),e.setAttribute("aria-labelledby","heading"),e.scrollTop=H,location.hash==="#inspect-"+w[U]?.kind&&history.replaceState(null,"",I||location.pathname+location.search),e.open&&ue?.isConnected&&ue.focus({preventScroll:!0}))}for(const s of w)D.add(new Option(s.name,s.kind));D.onchange=()=>P(D.selectedIndex),F.onchange=()=>n(F.selectedIndex);for(const s of G.querySelectorAll("button"))s.onclick=()=>S(Number(s.dataset.fstop));de.oninput=te.oninput=ce.onchange=N,v("ToTV").onclick=()=>{L(1),E.querySelector('button[data-spot="1"]')?.scrollIntoView({block:"nearest"}),E.querySelector('button[data-spot="1"]')?.focus({preventScroll:!0})},v("Prev").onclick=()=>P(U-1),v("Next").onclick=()=>P(U+1),v("Back").onclick=d,K.onclick=()=>{const s=w[U].kind;d(),s!=="hasselblad"?p(s):i?.()};for(const s of m.querySelectorAll("button[data-pane]"))s.onclick=()=>C(s.dataset.pane);v("Reset").onclick=v("Home").onclick=()=>L(0),v("Front").onclick=()=>{A.rotation=0,A.tilt=0,h()},v("Top").onclick=()=>{A.rotation=0,A.tilt=90,h()},v("Side").onclick=()=>{A.rotation=90,A.tilt=0,h()},E.onclick=s=>{const c=s.target.closest("button");c&&(L(Number(c.dataset.spot)),he.hidden||de.focus({preventScroll:!0}))};for(const{axis:s,field:c,range:B}of R){B.oninput=()=>T(s,B.valueAsNumber);const ne=()=>T(s,Number.isFinite(c.valueAsNumber)?c.valueAsNumber:A[s]);c.onchange=ne,c.onkeydown=Q=>{Q.key==="Enter"&&(Q.preventDefault(),ne(),c.blur())},c.onfocus=()=>c.select()}const J=new Map;function Me(){const[s,c]=J.values();return c?Pe(1,yi(s[0]-c[0],s[1]-c[1])):1}let Se=1,xe=0,ye=0;y.onpointerdown=s=>{s.button!==0||J.size>=2||(y.setPointerCapture(s.pointerId),J.set(s.pointerId,[s.clientX,s.clientY]),Se=A.zoom/Me(),xe=A.rotation,ye=A.tilt)},y.onpointermove=s=>{const c=J.get(s.pointerId);if(!c)return;const B=s.clientX-c[0],ne=s.clientY-c[1];if(c[0]=s.clientX,c[1]=s.clientY,J.size>1){T("zoom",Se*Me());return}const Q=210/Pe(240,Ze(y.clientWidth,y.clientHeight));xe=Ge(xe-B*Q),ye=Ze(90,Pe(-90,ye+ne*Q)),A.rotation=Ke(xe),A.tilt=Ke(ye),h()},y.onpointerup=y.onpointercancel=y.onlostpointercapture=s=>{J.delete(s.pointerId)},y.addEventListener("wheel",s=>{if(s.ctrlKey||s.metaKey)return;s.preventDefault();const c=s.deltaY*(s.deltaMode===1?16:s.deltaMode===2?320:1);T("zoom",A.zoom*2**(-c/467))},{passive:!1}),y.onkeydown=s=>{if(s.altKey||s.ctrlKey||s.metaKey)return;const c=s.shiftKey?15:5;switch(s.key){case"ArrowLeft":T("rotation",Ge(A.rotation-c));break;case"ArrowRight":T("rotation",Ge(A.rotation+c));break;case"ArrowDown":T("tilt",A.tilt-c);break;case"ArrowUp":T("tilt",A.tilt+c);break;case"+":case"=":T("zoom",A.zoom+10);break;case"-":T("zoom",A.zoom-10);break;case"Home":L(0);break;default:return}s.preventDefault()};const Ae={signal:q.signal};e.addEventListener("cancel",s=>{s.preventDefault(),d()},Ae),m.addEventListener("click",s=>s.stopPropagation()),window.addEventListener("resize",l,Ae),window.addEventListener("pageshow",l,Ae),document.addEventListener("visibilitychange",l,Ae);try{if(e.append(m),e.dataset.inspection="",e.setAttribute("aria-labelledby","iv-heading"),e.scrollTop=0,P(x),k&&/^-?\d{1,3},-?\d{1,3},\d{1,3},\d,\d(?:,[0-2]|,-?\d{1,3},-?\d{1,2},(?:25|100))?$/.test(k)){const[s,c,B,ne,Q,se,o,b]=k.split(",").map(Number);L(ne<=V.length?ne:0),n(Q<F.length?Q:0),T("rotation",s),T("tilt",c),T("zoom",B),!he.hidden&&b!=null&&(de.value=String(se),te.value=String(o),ce.value=String(b),N()),!G.hidden&&se!=null&&se>=0&&se<vt.length&&S(se)}return le.observe(y),v("Back").focus({preventScroll:!0}),X}catch(s){throw X(),s}}const Oi=Object.freeze(Object.defineProperty({__proto__:null,turntable:Mi},Symbol.toStringTag,{value:"Module"})),ct=[{title:"Front fittings",frame:"AS11-40-5903",crop:[947,218,800],angle:-9,elevation:2,y:1.18,z:.11,span:.48,description:"Look below the chest box. The photograph shows blue and red couplings. Part of the hose route passes behind the hand."},{title:"Pack",frame:"AS11-40-5942",crop:[332,86,341],angle:180,elevation:5,y:1.32,z:-.27,span:.57,description:"Compare the small flag above the pack, the horizontal strips and the seam near the bottom."},{title:"Sleeve",frame:"AS15-82-11145",crop:[660,180,620],angle:57,elevation:14,x:.15,y:1.17,z:.27,span:.45,cuff:!0,description:"The photograph shows an extended arm with a cuff checklist. Its position varied by wearer. The model uses the left glove."},{title:"Hose covers",frame:"AS17-134-20384",crop:[3,730,765],angle:-19,elevation:-24,y:1.36,z:.13,span:.52,description:"Compare the wrapped connections, the white chest controls and the visor rim. The film is tilted."},{title:"Bands",frame:"AS17-140-21391",crop:[261,362,1113],angle:2,elevation:-2,y:.94,z:.06,span:1.08,band:!0,description:"Look for red markings on the helmet, arms and legs. The closures and joints stay hidden under the outer fabric."},{title:"Seat",frame:"AS17-147-22526",crop:[420,303,507],angle:-34,elevation:4,y:.91,z:.14,span:.97,seat:!0,band:!0,description:"A new waist joint helped the surface crew sit in the rover. A neck joint let them tilt the helmet. The seat and rover are omitted in the model."}],pt=Wt.clamp,ut=Math.PI/180,Ai=e=>e>180||e<-180?((e+180)%360+360)%360-180:e,Ri=e=>"#id="+e.frame+(e.frame.startsWith("AS11")?"":"&scan=field");async function Di(e,t,r){const d=e.frame.startsWith("AS11")?"editions/"+e.frame+".jpg":"field/"+e.frame+".webp",p=await fetch("./"+d,{signal:r});if(!p.ok)throw Error("Detail unavailable");const f=await p.blob(),[a,i,$]=e.crop,j=Math.min(560,$);if(r.aborted)return;const w=(u,k,x,I)=>{if(r.aborted)return;const ue=t.getContext("2d",{alpha:!1});t.width=t.height=j,ue.imageSmoothingQuality="high",ue.drawImage(u,k,x,I,I,0,0,j,j)};if(typeof createImageBitmap=="function"){const u=await createImageBitmap(f,a,i,$,$,{resizeWidth:j,resizeHeight:j,resizeQuality:"high"});try{w(u,0,0,u.width)}finally{u.close()}}else{const u=new Image,k=URL.createObjectURL(f);try{u.src=k,await u.decode(),w(u,a,i,$)}finally{URL.revokeObjectURL(k)}}}function Ci(e,t,r=""){const d=e.querySelector("#suitStudy"),p=d?.querySelector("[data-suit-pane]"),f=d?.querySelector("[data-suit-open]"),a=e.closest("dialog");if(!d?.open||!p||!f||!a?.open||!e.isConnected||p.childElementCount)return;const{renderer:i,m:$,garment:j,commander:w}=t();if(!j)return;const u=$>=15,k=!!w&&$>=14,x=u?ct.slice(2):ct.slice(0,2),I=location.hash.startsWith("#suit")?"":location.hash,ue=x.findIndex(o=>o.frame===r);let H=ue>=0?ue:u?2:0,m=x[H].band&&k,v=0,y=0,D=100,F=!1;f.hidden=!0,p.innerHTML=`<div class="ev-head">
  <strong>${u?"EV-A7LB":"A7L"} · Apollo ${$}</strong>
  <button type="button" id="evDone">Close viewer</button>
 </div>
 <div class="ev-bar" role="group" aria-label="Choose a reference view">
 ${x.map((o,b)=>`<button type="button" data-ev-choice="${b}">${o.title}</button>`).join("")}
 </div>
 <div class="ev-pair">
  <div>
   <canvas width="268" height="288" id="evBody" tabindex="0" aria-describedby="evNote evGuide"></canvas>
   <small>INFERRED · 3D suit</small>
  </div>
  <a id="evFilm" target="_blank" rel="noopener">
   <img alt="" decoding="async" width="180" height="180" id="evFrame">
   <canvas id="evDetail" width="1" height="1" hidden aria-hidden="true"></canvas>
   <span id="evCredit"></span>
  </a>
 </div>
 <small id="evStatus" role="status"></small>
 <p id="evNote" aria-live="polite"></p>
 <div class="ev-bar">
  <button type="button" id="evCrop" aria-pressed="false">Photo detail</button>
  ${k?'<button type="button" aria-pressed="false" id="evBand" aria-label="CDR bands · commander markings">CDR bands</button>':""}
  <button type="button" id="evFull" aria-pressed="false">Full suit</button>
  <button type="button" id="evReset">Reset view</button>
 </div>
 <div class="ev-axes">
  ${[["Angle",-180,180],["Tilt",-70,70],["Zoom",62,215]].map(([o,b,ee])=>`<div class="ev-axis">
   <label for="ev${o}">${o}</label><input id="ev${o}" min="${b}" max="${ee}" type="range">
   <label><input type="number" min="${b}" max="${ee}" aria-label="${o} in ${o==="Zoom"?"percent":"degrees"}"
    inputmode="${o==="Zoom"?"numeric":"text"}" id="ev${o}Value">${o==="Zoom"?"%":"°"}</label>
  </div>`).join("")}
 </div>
 <small id="evGuide">Drag or use the arrow keys on the model. Pinch or use + and − to zoom. R resets the view. Photo detail loads a crop from the local scan. The pose and angles are illustrative. Each frame links to its own mission.</small>`;const K=new AbortController,M=K.signal,E=o=>p.querySelector("#ev"+o),q=["Angle","Tilt","Zoom"].map(o=>E(o)),le=["Angle","Tilt","Zoom"].map(o=>E(o+"Value")),R=E("Body"),_=R.getContext("2d",{alpha:!1}),de=new Ht,te=new Ot(-1,1,1,-1,.1,9),ce=zt($,j,!1),he=ce.body.children.find(o=>o instanceof Bt),G=w||j,ie=ce.chest.children.find(o=>o.name==="Shoulder"&&o.position.x>0),A=ie?.getObjectByName("Elbow"),O=new ot(16774110,3.38),W=new ot(14741247,1.82),V=new qt(14216703,13875599,.78);de.add(ce.body,O,W,V);const oe=new rt,ae=new rt,U=new _t,Y=i.domElement;let ve=0;function we(){if(ve=0,M.aborted||!d.open||!a.open||!R.isConnected)return;const o=x[H],b=R.clientWidth/R.clientHeight;if(!(b>0&&Number.isFinite(b)))return;const ee=i.getPixelRatio(),$e=Math.min(1.8,ee+.45,Y.width/R.clientWidth,Y.height/R.clientHeight),Te=Math.max(1,Math.floor(R.clientWidth*$e)),be=Math.max(1,Math.floor(R.clientHeight*$e));R.width!==Te&&(R.width=Te),R.height!==be&&(R.height=be);const Ee=(F?1.14:o.span)*100/D*Math.max(1,.652/b),tt=F?0:o.x??0,it=F?o.seat?.91:1:o.y,at=F?0:o.z;Object.assign(te,{top:Ee,bottom:-Ee,right:Ee*b,left:-Ee*b}),te.updateProjectionMatrix();const Re=v*ut,He=y*ut;te.position.set(tt+4*Math.sin(Re)*Math.cos(He),it+4*Math.sin(He),at+4*Math.cos(Re)*Math.cos(He)),te.lookAt(tt,it,at),O.position.set(Math.sin(Re+.95),.72,Math.cos(Re+.95)),W.position.set(-Math.sin(Re+.5),.6,-Math.cos(Re+.5)),he.geometry=m?G:j,ce.pose(.05,0,{seated:o.seat}),o.cuff&&(ie?.rotation.set(-.6,-.16,.22),A?.rotation.set(-.81,.04,-.055)),i.getViewport(oe),i.getScissor(ae),i.getClearColor(U);const $t=i.getClearAlpha(),wt=i.getScissorTest();try{i.setViewport(0,0,Te/ee,be/ee),i.setScissor(0,0,Te/ee,be/ee),i.setScissorTest(!0),i.setClearColor(1318445,1),i.clear(),i.render(de,te),_.drawImage(Y,0,Y.height-be,Te,be,0,0,Te,be)}finally{i.setClearColor(U,$t),i.setViewport(oe),i.setScissor(ae),i.setScissorTest(wt)}}function l(){!ve&&!M.aborted&&(ve=requestAnimationFrame(we))}function h(){v=Math.round(Ai(v)),y=pt(Math.round(y),-70,70),D=pt(Math.round(D),62,215);for(const[o,b]of[v,y,D].entries()){const ee=q[o],$e=b+(o===2?"%":"°");ee.value=String(b),ee.setAttribute("aria-valuetext",$e),le[o].value=String(b)}k&&E("Band").setAttribute("aria-pressed",String(!!m)),E("Full").setAttribute("aria-pressed",String(F)),R.setAttribute("aria-label",`Illustrative ${u?"EV-A7LB":"A7L"} surface suit, ${m?"commander bands":"plain suit"}, ${x[H].title}`),l()}function S(){const o=x[H];v=o.angle,y=o.elevation,D=100,m=!!o.band&&k,F=!1,h()}let N,L=!1;const n=E("Detail"),C=E("Frame");function P(){N?.abort(),n.hidden=!0,n.width=n.height=1,C.hidden=!1;const o=x[H],b=E("Crop"),ee=E("Status");if(b.setAttribute("aria-pressed",String(L)),ee.textContent=L?"Loading crop…":"",!L)return;const $e=N=new AbortController;Di(o,n,$e.signal).then(()=>{$e.signal.aborted||(C.hidden=!0,n.hidden=!1,ee.textContent="DERIVED · "+o.crop[2]+" px crop · "+(o.frame.startsWith("AS11")?"NASA JSC":"NASA · Kipp Teague / JSC"))}).catch(()=>{$e.signal.aborted||(L=!1,b.setAttribute("aria-pressed","false"),ee.textContent="Preview only. This scan is unavailable.")})}E("Crop").addEventListener("click",()=>{L=!L,P()},{signal:M});const T=Array.from(p.querySelectorAll("[data-ev-choice]"));function X(o){H=o;const b=x[H];T.forEach((ee,$e)=>ee.setAttribute("aria-pressed",String(H===$e))),E("Note").textContent="Apollo "+Number(b.frame.slice(2,4))+" · "+b.description,E("Film").href="./photos.html"+Ri(b),E("Frame").src="./mission/thumbs/"+b.frame+".webp",E("Film").setAttribute("aria-label","Open NASA photograph "+b.frame+" in a new tab"),E("Credit").textContent=b.frame+" →",history.replaceState(null,"","#suit-"+b.frame),P(),S()}T.forEach((o,b)=>o.addEventListener("click",()=>X(b),{signal:M}));for(const o of q)o.addEventListener("input",()=>{v=+q[0].value,y=+q[1].value,D=+q[2].value,h()},{signal:M});le.forEach((o,b)=>{o.addEventListener("focus",()=>o.select(),{signal:M}),o.addEventListener("change",()=>{Number.isFinite(o.valueAsNumber)&&(q[b].value=o.value),q[b].dispatchEvent(new Event("input"))},{signal:M}),o.addEventListener("keydown",ee=>{ee.key==="Enter"&&(ee.preventDefault(),o.blur(),R.focus())},{signal:M})}),k&&E("Band").addEventListener("click",()=>{m=!m,h()},{signal:M}),E("Reset").addEventListener("click",S,{signal:M}),E("Full").addEventListener("click",()=>{F=!F,D=100,h()},{signal:M}),R.addEventListener("keydown",o=>{const b=o.shiftKey?15:5;if(!(o.ctrlKey||o.altKey||o.metaKey)){switch(o.key){case"ArrowLeft":v-=b;break;case"ArrowRight":v+=b;break;case"ArrowUp":y+=b;break;case"ArrowDown":y-=b;break;case"+":case"=":D+=b;break;case"-":case"_":D-=b;break;case"r":case"R":case"Home":return S(),o.preventDefault();default:return}o.preventDefault(),o.stopPropagation(),h()}},{signal:M});const J=new Map;let Me=0,Se=0,xe=0,ye=0,Ae=0,s=0;function c(){const[o,b]=[...J.values()];return Math.max(4,Math.hypot(o.clientX-b.clientX,o.clientY-b.clientY))}function B(){if(J.size>1)Me=c(),Se=D;else if(J.size){const o=[...J.values()][0];xe=o.clientX,ye=o.clientY,Ae=v,s=y}}R.addEventListener("pointerdown",o=>{o.button!==0||J.size>=2||(J.set(o.pointerId,o),R.setPointerCapture(o.pointerId),B())},{signal:M}),R.addEventListener("pointermove",o=>{J.has(o.pointerId)&&(J.set(o.pointerId,o),J.size===2?D=Se*c()/Me:(v=Ae+(xe-o.clientX)*230/R.clientWidth,y=s+(o.clientY-ye)*115/R.clientHeight),h())},{signal:M});for(const o of["pointerup","pointercancel","lostpointercapture"])R.addEventListener(o,b=>{J.delete(b.pointerId)&&B()},{signal:M});const ne=new ResizeObserver(l);ne.observe(R);const Q=new MutationObserver(()=>{(!R.isConnected||!a.open)&&se()});Q.observe(e,{childList:!0,subtree:!0}),Q.observe(a,{attributes:!0,attributeFilter:["open"]});function se(){M.aborted||(K.abort(),N?.abort(),n.width=n.height=1,R.width=R.height=1,ve&&cancelAnimationFrame(ve),J.clear(),ne.disconnect(),Q.disconnect(),ce.body.traverse(o=>{if(o instanceof Gt){o.geometry!==j&&o.geometry!==G&&o.geometry.dispose();for(const b of Array.isArray(o.material)?o.material:[o.material])b.dispose()}}),he.skeleton.dispose(),de.clear(),p.replaceChildren(),f.hidden=!1,location.hash==="#suit-"+x[H].frame&&history.replaceState(null,"",I||location.pathname+location.search))}E("Done").addEventListener("click",()=>{se(),f.focus()},{signal:M}),d.addEventListener("toggle",()=>{d.open||se()},{signal:M}),a.addEventListener("close",()=>{a.open||se()},{signal:M}),Y.addEventListener("webglcontextrestored",l,{signal:M}),X(H),E("Done").focus({preventScroll:!0}),p.scrollIntoView({block:"start"})}const Bi=Object.freeze(Object.defineProperty({__proto__:null,studySuits:Ci},Symbol.toStringTag,{value:"Module"}));export{Hi as a,Oi as b,Bi as c,zi as w};
