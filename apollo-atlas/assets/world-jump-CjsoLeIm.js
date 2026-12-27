import{f as D,i as De,j as Ve,k as oe,e as je}from"./worlds-CUDrqyH8.js";import{e as G}from"./clocks-XoRLx6C_.js";import{k as Fe,O as Ie,m as ve,H as Pe,C as we,P as Ne,f as $e,e as Le,M as ke,a5 as ye,b2 as He,ag as Be,ab as Oe,a1 as be}from"./three.module--7FZ5kN_.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./preload-helper-PPVm8Dsz.js";import"./sweep-index-C9Mpqn8Z.js";/* empty css            */import"./GLTFLoader-C5lEdDW-.js";import"./orbit-model-DM_ebhM2.js";import"./orbit-CS1iMdWm.js";import"./data-BRp7yjAt.js";import"./leo-context-BWXD8MZ9.js";import"./data-pack-WTBqUTpI.js";import"./fflate.module-C6rg_abw.js";import"./earth-material-ClTZ17pL.js";import"./world-terrain-Beshja1v.js";import"./surveyor-projection-t4YF3h4b.js";import"./field-film-a7YFcExB.js";import"./sites-DB7n4vyz.js";import"./mission-radio-pages-DpZIyqeJ.js";import"./links-only-PCa1T69J.js";import"./local-scans-CZShSFZc.js";const T=(e,t)=>(t[1]-e.video.pts0)/9e4,re=(e,t)=>e.peak-.5*e.a*(t-e.apex)**2,Te=(e,t)=>2*e/t,Ge=(e,t)=>e**2/(2*t);function qe(e,t,i){return i<=0||i>=Te(e,t)?0:t===D?De(0,e,i,0).y:i*(e-.5*t*i)}function ze(e,[t,i]){return e<t?e-t:e>i?e-i:0}function xe(e,t){let i=0,c=e.length-1;for(;i<c;){const n=i+c>>1;e[n][1]<t?i=n+1:c=n}return i&&t-e[i-1][1]<e[i][1]-t?i-1:i}function Ue(e){if(e?.schema!==1||e?.mission!==16||e.constants.lunar!==D||e.audio.file!=="./sound/radio/salute.mp3"||e.jumps?.length!==2||e.jumps.some(t=>!t.points.length||t.points.filter(i=>i[9]).length!==t.sampleCount))throw Error("Unsupported TV data");return e}function We(){const e=new Ne(12,8,120,76);e.rotateX(-Math.PI/2);const t=e.attributes.position,i=new Float32Array(t.count*3);let c=481;const n=()=>((c=Math.imul(c,1664525)+1013904223)>>>0)/4294967296,{sin:l,cos:p,abs:s,min:w,max:u}=Math;for(let $=0;$<t.count;$++){const h=t.getX($),r=t.getZ($),x=n(),M=u(0,w(1,(Math.hypot(h,r)-.53)/1.3)),V=.31+.12*l(2.2*h+1.2)+.05*p(4.9*h)+.032*l(h*9.7);t.setY($,M*(.022*(x-.5)+.018*l(3*h)*p(r*7)+u(0,-r-2.85)**2*V));const m=(.26+.06*l(3*h+.7*r)+.13*x)*(1-.14*s(r));i.set([m*1.02,m,m*.98],3*$)}e.setAttribute("color",new $e(i,3)),e.computeVertexNormals();const S=new Le({vertexColors:!0,roughness:.99}),d=new ke(e,S);d.receiveShadow=!0;const v=new ye(new He(1),S,100),k=new Be,E=new we;for(let $=0;$<v.count;$++){const h=(n()<.5?-1:1)*(.5+n()*3.6),r=(n()-.5)*4.8,x=.013+.074*n()**4;k.position.set(h,.005,r),k.rotation.set(n(),4*n(),.4*n()),k.scale.set(x*1.15,x*(.35+n()*.55),x),k.updateMatrix(),v.setMatrixAt($,k.matrix),v.setColorAt($,E.setScalar(.16+n()*.24))}return v.geometry.setAttribute("color",new $e(new Float32Array(v.geometry.attributes.position.count*3).fill(1),3)),v.receiveShadow=v.castShadow=!0,{surface:d,chips:v}}function Je(e,{renderer:t,garment:i}){const c=e.getContext("2d",{alpha:!1}),n=new Fe,l=new Ie(-2,2,1.7,-1.7,.1,20),p=Ve(16,i,!1),{surface:s,chips:w}=We(),u=new ve(16773339,3.85);u.position.set(-3.6,2.65,3.1),u.castShadow=!0,Object.assign(u.shadow.camera,{top:2.5,bottom:-2.5,left:-3,right:3,near:.4,far:14}),u.shadow.camera.updateProjectionMatrix(),u.shadow.mapSize.setScalar(512),u.shadow.bias=-31e-5,u.shadow.normalBias=.004;const S=new ve(11983611,.86);S.position.set(.9,2,-4);const d=new Pe(13821183,14136728,.92);n.add(u,S,d,p.body,s,w),l.position.set(0,2.13,7),l.lookAt(0,1.34,0);const v=new be,k=new be,E=new we,$=t.domElement;let h=0,r=0;function x(){const m=Math.min(devicePixelRatio,1.75,t.getPixelRatio()+.25);h=Math.min($.width,Math.max(1,Math.round(e.clientWidth*m))),r=Math.min($.height,Math.max(1,Math.round(e.clientHeight*m))),l.right=l.top*h/r,l.left=-l.right,l.updateProjectionMatrix(),e.width!==h&&(e.width=h),e.height!==r&&(e.height=r)}function M(m,F,B){(!h||!r||$.width<h||$.height<r)&&x();const P=t.getPixelRatio(),H=t.getScissorTest(),A=t.getClearAlpha();t.getViewport(v),t.getScissor(k),t.getClearColor(E),p.pose(B,0,{air:m}),p.body.position.set(0,m,0),p.body.rotation.y=F*Math.PI/180;try{t.setViewport(0,0,h/P,r/P),t.setScissor(0,0,h/P,r/P),t.setScissorTest(!0),t.setClearColor(396050,1),t.clear(),t.render(n,l),c.drawImage($,0,$.height-r,h,r,0,0,h,r)}finally{t.setViewport(v),t.setScissor(k),t.setScissorTest(H),t.setClearColor(E,A)}}function V(){n.traverse(m=>{if(m instanceof Oe&&m.skeleton.dispose(),m instanceof ye&&m.dispose(),m instanceof ke&&(m.geometry!==i&&m.geometry.dispose(),m!==w))for(const F of Array.isArray(m.material)?m.material:[m.material])F.dispose()}),u.shadow.dispose(),n.clear()}return{resize:x,draw:M,dispose:V}}const Se="./evidence/flag-jumps.json",o=(e,t=2)=>e.toFixed(t),U=e=>Math.abs(e)<.005?"0.00":(e<0?"−":"+")+o(Math.abs(e)),W=e=>e.map(t=>o(t)).join("–"),b=(e,t)=>`<a href="${G(e)}" target="_blank" rel="noopener">${G(t)} ↗</a>`,Y=(e,t,i,c,n=1)=>`<input type="range" id="${e}" aria-label="${t}" min="${i}" max="${c}" step="${n}">`,O=(e,t)=>e.setAttribute("aria-pressed",String(t)),K=(e,t,i,c)=>`<circle cx="${o(e)}" cy="${o(t)}" r="${i}" class="${c}"/>`,ne=["measured","moon","earth"],le={measured:"Free fit",moon:"Moon",earth:"Earth"};let se;function Ze(){return`<div class="jp-top"><div><small>APOLLO 16 &nbsp; / &nbsp; EVA 1</small>
  <h3 id="jpTitle" tabindex="-1">Two jumps at the flag</h3></div>
  <div class="jp-choice" role="group" aria-label="Jump to compare">
   <button id="jpFirst">First</button><button id="jpSecond">Second</button>
  </div></div>
  <p>Change your takeoff speed to match the time off the ground.</p>`}function _e(){return`<div class="jp-match">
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
   ${Y("jpSpeed","Takeoff speed in metres per second",.35,1.8,.01)}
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
   <label for="jpBearing">View</label>${Y("jpBearing","Suit rotation in degrees",-180,180)}<span id="jpAngle"></span>
   <label for="jpPlayhead">Jump</label>${Y("jpPlayhead","Simulation time",0,1e3)}<span id="jpWhen"></span>
  </div>
  <div class="moment"><button id="jpSlow" aria-pressed="false">¼ speed</button><button id="jpPose">Peak</button>
   <button id="jpRest">Ground</button> <a id="jpShare" href="#tv" rel="noopener" target="_blank">Link to this trial ↗</a></div>
  <p>INFERRED · An anonymous game suit jumps from level ground. Its joints follow the walk animation. The jump controls change this demo only. Reduced motion shows one pose at a time.</p>
  <p>DERIVED · With upward speed <i>v</i> and constant gravity <i>g</i>, height <i>h</i> = <i>vt</i> − ½<i>gt²</i>. Flight lasts 2<i>v</i>/<i>g</i> and peak rise is <i>v²</i>/(2<i>g</i>). No air drag. The walk uses ${o(oe)} m/s and ${o(D)} m/s².</p>
  <p>VERIFIED · ${b("https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html","Mean lunar gravity")} · ${b("https://physics.nist.gov/cgi-bin/cuu/Value?gn","Standard gravity on Earth")}</p>
 </details>`}function Xe(e){return`<div class="jp-audio">
  <div><small>NASA &nbsp; / &nbsp; ${G(e.audio.credit)}</small>
   <div>${G(e.audio.caption)}</div></div>
  <audio id="jpVoice" controls preload="none" aria-label="Play mission radio from the same TV excerpt" src="${e.audio.file}"></audio>
 </div>
 <div class="jp-times">
   <svg viewBox="0 0 560 48" role="img" aria-label="Radio levels with two markers at the measured TV peaks">
    <path class="jp-voice" d="${e.audio.levels.map((t,i)=>`M${i*10+5} ${24-t*.2}v${t*.4}`).join("")}"/>
    ${e.jumps.map(t=>`<path class="jp-peak" d="M${(t.measured.apex-e.audio.firstVideoSecond)/e.audio.duration*560} 0v48"/>`).join("")}
    <path id="jpCue" d="M0 0V48"/>
   </svg>
   <small id="jpSpeech" aria-label="Radio caption">Gold lines mark the fitted TV peaks.</small>
 </div>
 <div class="jp-side"><small id="jpVoiceTime">Play to follow both sets of TV measurements.</small>
  <button data-crew="duke-1" data-when="${e.sight.cues[0].get}" data-broadcast="salute">Follow Duke with radio →</button>
 </div>
 <details class="jp-extra"><summary>Read the radio transcript</summary>
  <p>DERIVED · Time from the start of this audio excerpt. The first three phrases are attributed to Duke in the ${b(e.audio.speech,"journal transcript")}.</p>
  <div class="jp-data">${e.audio.transcript.map(([t,,i])=>y(G(i),o(t)+" s")).join("")}</div>
 </details>
 <div class="jp-analysis">
 <div class="jp-side">
  <h3>Track the backpack</h3><div class="jp-choice" aria-label="Comparison curve" role="group">
   ${ne.map(t=>`<button id="jpFit-${t}">${le[t]}</button>`).join("")}
  </div>
 </div>
 <p>DERIVED · Each dot is one presentation of the TV excerpt. The flag anchors the view. Height is measured in image rows from the reference pack position.</p>
 <div class="jp-review">
  <div>
   <svg viewBox="0 0 365 211" id="jpChart" aria-labelledby="jpChartTitle" role="img"></svg>
   <div class="jp-slider">
    <button id="jpBack" aria-label="Previous video sample">−</button>
    ${Y("jpSample","TV presentation index",0,50)}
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
  <p>INFERRED · The assumed ${e.constants.pack} m main pack height excludes the oxygen purge box. The seam is soft, the pack can tilt and it moves relative to the suit’s centre of mass. Foreshortening remains unresolved. ${b(e.reference.prior,"Earlier analysis and scale source")} · ${b(e.reference.lifeSupport,"PLSS drawing lead")}</p>
  <p>VERIFIED · ${b(e.reference.handbook,"NASA EMU handbook")} documents the equipment. The original drawing host was unreachable at build time.</p>
 </details>
 </div>`}function Ye(e){const[t,i]=e.sight.cues;return`<div class="jp-analysis"><div class="jp-side"><h3>Where was the camera?</h3>
  <div class="jp-choice" role="group" aria-label="Photographic cue">
   <button id="jpPhotoA">${t.id.slice(-5)}</button><button id="jpPhotoB">${i.id.slice(-5)}</button>
  </div></div>
 <p>DERIVED · The two fitted peaks are ${o(e.clocks.apexGap)} s apart. The photo index gives ${e.clocks.photoGap} s between frames. No single time offset can match both peaks to both photo cues.</p>
 <p>INFERRED · Both cue times also begin ${b(e.audio.speech,"blocks of Duke’s speech")}. They may mark passages in the journal. Exact shutter times remain unresolved.</p>
 <div class="jp-review">
  <div><svg id="jpMap" role="img" viewBox="0 0 340 270" aria-labelledby="jpMapTitle"></svg>
   <div class="jp-legend"><span>━ Duke</span><span>┄ Rover</span><span>◇ Approx. flag</span></div></div>
  <div id="jpSight"></div>
 </div>
 <div class="moment jp-field" id="jpTravel"></div>
 <details class="jp-extra"><summary>Compare the first photograph with the map</summary>
  <p>VERIFIED · In ${b(t.url,t.id)}, the lander is on the left of the flag and the suit is on the right. ${b("https://archive.org/details/HSF-photo-as16-113-18339","NASA catalog")}</p>
  <p>INFERRED · Marking the centres of Orion and the suit in a ${b(e.sight.scan.scan,"904 × 915 scan")} gives a horizontal span near ${o(e.sight.scan.span,1)}° if the scan covers a full 55 mm game frame behind a 60 mm lens. The gate, crop, pose and centres are approximate. No equivalent scan of ${i.id} was measured.</p>
  <p>DERIVED · Bearings from Duke’s first map position give ${o(t.span,1)}°, beyond the game’s ${o(e.sight.scan.fov,1)}° horizontal field in a level, upright view. These lines show why the traverse alone cannot place the camera precisely.</p>
  <p>INFERRED · The rover point stands in for the TV camera, the ${b(e.sight.flagSource,"flag estimate")} may be several metres off, and the crew lines interpolate sparse fixes. No surveyed camera attitude is available here.</p>
  <div id="jpFixes"></div>
 </details></div>`}function Ke(e){const t=e.video.cadence;return`<details class="jp-extra"><summary>Film, cadence &amp; source records</summary>
 <p>VERIFIED · ${b(e.journal,"Apollo Lunar Surface Journal")} · ${b(e.source,"Source MPEG")} · ${b(e.mirror,"Pinned mirror")}<br>
 ${G(e.credit)} The TV image and still photographs remain external.</p>
 <p>DERIVED · The 352 × 240 MPEG has ${e.video.count} presentations. Counts start at zero. Timestamps use 90,000 ticks per second. The header reports 30,000/1,001 fps on average. Intervals range from ${o(e.video.step[0]/90,1)} to ${o(e.video.step[1]/90,1)} ms.</p>
 <p>DERIVED · In ${t.matched} of ${t.groups} groups of five, the smallest change across the moving suit falls on the same step. Fits omit indices with remainder ${t.phase} after division by five. Times stay unchanged. The original camera cadence is unresolved.</p>
 <p>VERIFIED · NASA describes the field-sequential colour system in ${b(e.reference.summary,"JSC-09423, section 4.9")}. See also ${b(e.reference.television,"NASA TN D-7476")}.</p>
 <p>DERIVED · Five two-second audio windows match the source with a minimum correlation of ${o(Math.min(...e.audio.correlation),3)}. Local audio starts about ${o(e.audio.firstVideoSecond,3)} s after the first displayed video image. This tests the same excerpt only. Mission time alignment remains uncertain.</p>
 <p>MPEG SHA-256 · <code>${e.video.sha256}</code></p>
 <div class="moment">${b(Se,"Timing, points and fits · JSON")} · ${b(Qe,"Surface tracks · JSON")} · ${b(e.sight.source,"LROC traverse")}</div>
 </details>
 <div class="moment jp-end"><button data-section="6">All EVA paths</button><button data-visit="flag">Visit the flag</button><button data-inspect="hasselblad">Inspect the camera</button></div>`}const Qe="./surface/a16.json";function et(e,t){const i=t.points.filter(p=>p[9]),c=t.measured,n=p=>11+(p-T(e,i[0]))/(T(e,i.at(-1))-T(e,i[0]))*166,l=p=>14+(c.peak-p)*4.8;return`<title id="jpMiniTitle">${t.sampleCount} retained measurements of the backpack’s rise, with free fit</title>
   <path class="jp-grid" d="M10 16H178M10 52H178M10 88H178M12 16V100M94 16V100M176 16V100"/>
   <path class="jp-real" d="M${i.map(p=>[n(T(e,p)),l(re(c,T(e,p)))]).join("L")}"/>
   ${i.map(p=>K(n(T(e,p)),l(p[5]),2.6,"jp-used")).join("")}
   <text x="10" y="117">${o(T(e,i[0]))} s</text>
   <text x="178" y="117" text-anchor="end">${o(T(e,i.at(-1)))} s</text>`}function tt(e,t,i){const c=t.points,n=t[i],l=T(e,c[0]),p=T(e,c.at(-1)),s=r=>44+312*(r-l)/(p-l),w=r=>i==="earth"?56-r*1.47:28-r*3.05,u=14,S=179,d=r=>s(T(e,c[r-c[0][0]])),v=r=>`<rect class="jp-contact" x="${d(r[0])}" width="${d(r[1])-d(r[0])}" y="${u}" height="${S-u}"/>`,[k,E]=t.indexRange.map(r=>T(e,c[r-c[0][0]])),$=i==="earth"?[20,0,-20,-40,-60,-80]:[0,-10,-20,-30,-40],h=Array.from({length:65},(r,x)=>{const M=k+(E-k)*x/64;return[o(s(M)),o(w(re(n,M)))]});return`<title id="jpChartTitle">${le[i]} and all ${c.length} rows. Estimated lift-off and landing windows shaded. ${t.sampleCount} retained fit points. Time in seconds, vertical offset in pixels.</title>
  ${v(t.lift)}${v(t.land)}
  ${$.map(r=>`<path class="jp-grid" d="M44 ${w(r)}H356"/><text x="35" y="${w(r)+4}" text-anchor="end">${r}</text>`).join("")}
  ${[l,(l+p)/2,p].map((r,x)=>`<text text-anchor="${["start","middle","end"][x]}" x="${s(r)}" y="201">${o(r)} s</text>`).join("")}
  <text x="12" y="14">px</text>
  <path class="jp-fit" d="M${h.join("L")}"/>
  ${c.map(r=>K(s(T(e,r)),w(r[5]),2.7,r[9]?"jp-used":"jp-skip")).join("")}
  <g id="jpMark"><path id="jpLine" d="M0 ${u}V${S}"/><circle id="jpCircle" r="5.2"/></g>`}function y(e,t){return`<div><span>${e}</span><strong>${t}</strong></div>`}function it(e){const t=e.stability,i=e.checks;return`<div class="jp-data">${y("Free fit",o(e.measured.a)+" px/s²")}
  ${y("Using all inner samples",o(i.all.a)+" px/s²")}
  ${y("Using the horizon",o(i.horizon.a)+" px/s²")}
  ${y("Using the lower pack",o(i.crop.a)+" px/s²")}
  ${y("With no correction",o(i.uncorrected.a)+" px/s²")}
  ${y("With uniform video time",o(i.nominalClock.a)+" px/s²")}
  ${y("Maximum flag drift",o(t.maxFlagDrift)+" px")}
  ${y("Flag vs. horizon · 95th percentile",o(t.horizonAgreement95)+" px")}
 </div>
 <p>DERIVED · The fit uses ${e.sampleCount} samples between indices ${e.indexRange.join(" and ")}. A rotating template tracks the pack from reference ${e.reference}. The median absolute step on the weak fifth phase is ${o(t.samePhaseMedian)} px versus ${o(t.otherPhaseMedian)} px otherwise.</p>
 <p>INFERRED · The shaded intervals bracket lift-off (${e.lift.join("–")}) and landing (${e.land.join("–")}). Shadows and blur obscure contact. Their difference gives ${W(e.airborne)} s off the ground. The chart’s fitted window is shorter than the full jump.</p>
 <p>INFERRED · At the median visible scale of ${o(e.scale.nominal)} px, the apparent downward acceleration is ${o(e.scale.assumedG)} m/s². The value ${o(D)} m/s² would require ${o(e.scale.impliedPack)} px.</p>
 <p>DERIVED · ${t.trials} combinations of window, target, background and cadence give ${W(t.aRange)} px/s². Allowing ${W(e.scale.limits)} px for the pack widens the estimate to ${W(t.gRange)} m/s². This tests sensitivity. It supplies no statistical confidence interval.</p>`}function at(e){const t=u=>[189+(u[0]+7.6)*17,148+(u[1]+10.2)*17],{position:i}=e,c=t(i.camera),n=t(i.suit),l=t(i.rover),p=t(i.flag),s=(u,S,d)=>`<path class="${d}" d="M${u}L${S}"/>`,w=(u,S,d,v,k="start")=>`<text x="${u[0]+d}" y="${u[1]+v}" text-anchor="${k}">${S}</text>`;return`<title id="jpMapTitle">North-up plan at ${je(e.get)} GET. Duke is ${o(e.distance)} m from the suit by interpolation. Dashed rays start at the rover.</title>
  <defs><pattern id="jpGrid" width="17" height="17" patternUnits="userSpaceOnUse"><path class="jp-grid" d="M0 17V0H17"/></pattern></defs>
  <rect x="0" width="340" height="270" fill="url(#jpGrid)"/>
  <path d="M${c}L${n}L${t(i.lm)}Z" fill="#72d9ff11"/>
  ${s(c,n,"jp-real")}${s(c,t(i.lm),"jp-real")}
  ${s(l,n,"jp-dash")}${s(l,c,"jp-dash")}
  ${K(c[0],c[1],5,"jp-used")}${K(n[0],n[1],5,"jp-white")}
  <rect x="${l[0]-5}" y="${l[1]-5}" width="10" height="10" fill="var(--bright)" stroke="#07121f"/>
  <path d="M${p}m0 -7 6 7 -6 7 -6 -7Z" fill="#0b141f" stroke="white"/>
  ${w(c,"Duke",0,-12,"middle")}${w(n,"Suit",-10,4,"end")}
  ${w(p,"Flag",12,7)}${w(l,"Rover",12,5)}
  <text x="300" y="25" text-anchor="middle">N</text><path class="jp-arrow" d="M300 70V34m-5 9 5 -9 5 9M17 237v7h34v-7"/>
  <text x="18" y="231">2 m</text>
  <text x="258" y="239" text-anchor="middle">To Orion</text>`}function st(e){return`<div class="jp-data">${["camera","suit","rover"].map(t=>{const i=e.support[t];return y(b(i.source,i.id+" · "+i.endpoints.map(c=>c[3]).join(" / ")),e.position[t].map(c=>o(c)).join(", ")+" m")}).join("")}</div>
 <p>DERIVED · LROC fix identifiers and interpolated east, south offsets in metres from Orion. North is up. The rover is stationary between fixes. ${b(e.source,"Photo time row")}</p>`}async function Mt(e,t){const i=new URLSearchParams(location.search),c=e.firstChild;if(!se){const a=await fetch(Se);if(!a.ok)throw Error("Jump data unavailable");se=Ue(await a.json())}const n=se,l=e.closest("dialog");if(!l?.open||c!==e.firstChild)return;e.innerHTML=`<article class="jp" aria-labelledby="jpTitle">${Ze()}${_e()}${Xe(n)}${Ye(n)}${Ke(n)}</article>`;const p=e.querySelector(".jp"),s=a=>p.querySelector("#jp"+a),w=a=>p.querySelector("#jp"+a),u=a=>s(a),S=s("Suit"),d=s("Voice"),v=matchMedia("(prefers-reduced-motion: reduce)"),k=new AbortController,E=()=>p.isConnected&&l.open&&!l.hasAttribute("data-inspection")&&!k.signal.aborted,$=(a,f,j,g)=>{const R=i.has(a)?Number(i.get(a)):NaN;return Number.isFinite(R)&&R>=f&&R<=j?R:g};let h=$("trial",1,2,1)===2?1:0,r="measured",x=0,M=i.get("field")==="earth"?n.constants.standard:D;const V=()=>n.jumps[h],m=u("Sample"),F=u("Bearing"),B=u("Speed"),P=u("Playhead"),H=()=>+B.value,A=()=>Te(H(),M),Q=()=>V()[r];let N,J=0,Z=0,ee=!1,te=!1,L=0;const ce=()=>ee&&E();F.value=String($("yaw",-180,180,29)),B.value=String($("speed",.35,1.8,oe));try{t&&(N=Je(S,t()))}catch{N=void 0}s("Fallback").hidden=!!N;function de(){const a=new URL("worlds.html",location.href);a.searchParams.set("m","16"),a.searchParams.set("trial",String(h+1)),a.searchParams.set("speed",o(H())),a.searchParams.set("field",M===D?"moon":"earth"),a.searchParams.set("yaw",F.value),a.hash="tv",s("Share").href=a.href}function I(a){L=Math.max(0,Math.min(a,A()));const f=qe(H(),M,L);s("Now").textContent=o(f)+" m",s("When").textContent=o(L)+" s",P.value=String(Math.round(L/A()*1e3)),P.setAttribute("aria-valuetext",o(L)+" seconds, height "+o(f)+" metres"),E()&&N?.draw(f,+F.value,L)}function pe(){const a=ze(A(),V().airborne);O(s("Lunar"),M===D),O(s("Earth"),M===n.constants.standard),s("Hang").textContent=o(A())+" s",s("Rise").textContent=o(Ge(H(),M))+" m",s("V").textContent=o(H())+" m/s",s("Angle").textContent=F.value+"°",s("Result").dataset.match=String(a===0),s("Result").textContent=a===0?"Matched the TV range. Try the other gravity.":M!==D?"Gravity is stronger here. Try the Moon.":(a<0?"Too short by ":"Too long by ")+(Math.abs(a)<.005?"under 0.01":o(Math.abs(a)))+" s. "+(a<0?"Increase":"Reduce")+" speed.",de()}function C(){cancelAnimationFrame(J),J=0,ee=!1,s("Run").textContent=v.matches?"Show peak":"Jump",s("Slow").hidden=v.matches}function q(){C(),I(0),pe()}function ue(a){if(!ce()||document.hidden||v.matches){C();return}Z||(Z=a);const f=(a-Z)*(te?25e-5:.001);if(f>=A()){C(),I(A());return}I(f),J=requestAnimationFrame(ue)}function Me(){if(ce()){C();return}if(!E()||!l)return;d.pause();const f=p.querySelector(".jp-board").getBoundingClientRect(),j=l.getBoundingClientRect(),g=Math.max(...["#dtop","#tabs"].map(R=>l.querySelector(R).getBoundingClientRect().bottom))+5;if((f.top<g||f.bottom>j.bottom)&&(l.scrollTop+=f.top-g),v.matches){I(A()/2);return}Z=0,ee=!0,s("Run").textContent="Stop",J=requestAnimationFrame(ue)}function z(a){const f=V(),j=f.points;x=Math.max(0,Math.min(j.length-1,a));const g=j[x],R=T(n,g),X=T(n,j[0]),Ee=T(n,j.at(-1)),ge=g[0]>=f.indexRange[0]&&g[0]<=f.indexRange[1],Ce=44+312*(R-X)/(Ee-X),Ae=r==="earth"?56-g[5]*1.47:28-g[5]*3.05;m.value=String(x),m.setAttribute("aria-valuetext",`Image ${g[0]}, ${o(R,3)} seconds. ${U(g[5])} pixels. ${g[9]?"Retained":"Omitted"}.`),w("Mark").setAttribute("transform",`translate(${Ce},0)`),w("Circle").setAttribute("cy",String(Ae)),s("SampleTime").textContent=`Image ${g[0]} · ${o(R,3)} s · ${g[9]?"Used":ge?"Weak repeat":"Outside"}`,s("Readout").innerHTML=`<div class="jp-data">
   ${y("Pack shift",U(g[2])+" px")}
   ${y("Flag correction",U(g[3])+" px")}
   ${y("Adjusted shift",U(g[5])+" px")}
   ${y("Point error",ge?U(g[5]-re(Q(),R))+" px":"—")}
   ${y("Fit RMS",o(Q().rms,3)+" px")}
  </div>`}function he(){for(const f of ne)O(s("Fit-"+f),f===r);const a=Q();w("Chart").innerHTML=tt(n,V(),r),z(x),s("Curve").textContent="━ "+le[r],s("CurveNote").textContent=r==="measured"?`DERIVED · The free fit peaks at ${o(a.apex,3)} s and curves down at ${o(a.a,1)} px/s².`:`INFERRED · Fixing gravity at ${r==="moon"?o(D):o(n.constants.standard,5)} m/s², then refitting only height and speed, gives ${o(a.rms,3)} px RMS error.`}function Re(){const a=n.sight.cues[h],f=je(a.get);w("Map").innerHTML=at(a),s("Sight").innerHTML=`<small>${f} GET · DERIVED</small>
   <div class="jp-data">
    ${y("Duke to suit",o(a.distance)+" m")}
    ${y("Bearing to suit",o(a.angles.suit,1)+"°")}
    ${y("Bearing to Orion",o(a.angles.lm,1)+"°")}
    ${y("Rover to suit",o(a.tvAngles.suit,1)+"°")}
   </div>
   <p>INFERRED · The route places the lander and suit ${o(a.span,1)}° apart from Duke’s station. The positions are approximate.</p>
   ${b(a.url,a.id)} · ${b(a.source,"Time source")}`,s("Travel").innerHTML=`<button data-crew="duke-1" data-when="${a.get}">Duke’s route at ${f}</button>
   <button data-crew="lrv-1" data-when="${a.get}">Rover route</button>`,s("Fixes").innerHTML=st(a)}function _(a,f=!0){f&&(d.pause(),C()),h=a;for(const g of["First","PhotoA"])O(s(g),a===0);for(const g of["Second","PhotoB"])O(s(g),a===1);const j=V();w("Mini").innerHTML=et(n,j),s("N").textContent=j.sampleCount+" fit points",s("Target").textContent=W(j.airborne)+" s",m.max=String(j.points.length-1),x=xe(j.points,n.video.pts0+j.measured.apex*9e4),s("Accuracy").innerHTML=it(j),pe(),he(),Re(),f&&I(0)}function me(){if(!E()||document.hidden){d.pause();return}const a=d.currentTime+n.audio.firstVideoSecond,f=n.audio.transcript.find(([R,X])=>d.currentTime>=R&&d.currentTime<X);s("Speech").textContent=f?.[2]??"Gold lines mark the fitted TV peaks.",v.matches||w("Cue").setAttribute("transform",`translate(${d.currentTime/n.audio.duration*560},0)`);const j=n.jumps.findIndex(R=>a>=T(n,R.points[0])&&a<=T(n,R.points.at(-1)));if(s("VoiceTime").textContent=`TV ${o(a)} s · ${j<0?"Outside tracked intervals":j?"Second jump":"First jump"}`,j<0||v.matches)return;j!==h&&_(j,!1);const g=xe(V().points,a*9e4+n.video.pts0);g!==x&&z(g)}s("Run").onclick=Me,s("Rest").onclick=()=>{C(),I(0)},s("Pose").onclick=()=>{C(),I(A()/2)},s("Slow").onclick=()=>{C(),O(s("Slow"),te=!te)},s("Game").onclick=()=>{M=D,B.value=String(oe),q()},s("Lunar").onclick=()=>{M=D,q()},s("Earth").onclick=()=>{M=n.constants.standard,q()},s("First").onclick=s("PhotoA").onclick=()=>_(0),s("Second").onclick=s("PhotoB").onclick=()=>_(1),s("Back").onclick=()=>{d.pause(),z(x-1)},s("Next").onclick=()=>{d.pause(),z(x+1)};for(const a of ne)s("Fit-"+a).onclick=()=>{r=a,he()};m.oninput=()=>{d.pause(),z(+m.value)},B.oninput=q,F.oninput=()=>{I(L),s("Angle").textContent=F.value+"°",de()},P.oninput=()=>{C(),I(+P.value*A()/1e3)},d.onplay=()=>{C(),me()},d.ontimeupdate=me,d.onerror=()=>{s("VoiceTime").textContent="Audio unavailable. The measured samples can still be explored."},v.addEventListener("change",q,{signal:k.signal}),document.addEventListener("visibilitychange",()=>{document.hidden&&(C(),d.pause())},{signal:k.signal});function ie(){k.signal.aborted||(k.abort(),C(),d.onplay=d.ontimeupdate=d.onerror=null,d.pause(),d.removeAttribute("src"),d.load(),fe.disconnect(),ae.disconnect(),N?.dispose(),N=void 0)}const fe=new ResizeObserver(()=>{!E()||!N||!S.clientWidth||!S.clientHeight||(N.resize(),I(L))}),ae=new MutationObserver(()=>{if(!p.isConnected||!l.open){ie();return}E()||(C(),d.pause())});fe.observe(S),ae.observe(e,{childList:!0}),ae.observe(l,{attributes:!0,attributeFilter:["open","data-inspection"]}),l.addEventListener("close",()=>{l.open||ie()},{signal:k.signal}),window.addEventListener("pagehide",a=>{a.persisted||ie()},{signal:k.signal}),_(h),location.hash.startsWith("#inspect-")||history.replaceState(null,"","#tv"),s("Title").focus({preventScroll:!0})}export{Mt as jumpStudy};
