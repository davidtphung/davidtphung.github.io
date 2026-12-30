import{e as F,b as N,h as f,d as _,g as J}from"./clocks-D6Hg8nb6.js";import{_ as dt}from"./preload-helper-PPVm8Dsz.js";const Je="./observations/baseline.json",Ge=Math.PI/180,j=e=>e.toFixed(2),X=e=>e.toFixed(1)+"°",K=e=>j(e)+" m",Ue=([e,t])=>j(e)+"–"+j(t),rt=(e,t,a)=>Math.max(0,Math.min(a-t,e-t/2)),It=e=>(Math.round(e)%360+360)%360,Oe=(e,t,a)=>e&&/^\d{1,3}$/.test(e)&&Number(e)<=t?Number(e):a,ge=e=>e?"B":"A",ht=e=>e?"Schmitt":"Cernan",Ke=e=>`<image href="${F(e.file)}" width="${e.width}" height="${e.height}"/>`,oe=e=>`<p class="caption">${F(e)}</p>`;async function Ft(e,t,a){const r=await fetch(Je);if(!r.ok)throw Error("Baseline unavailable");const i=await r.json();if(i.version!==1||i.views[1].sha256!==a||i.marks.length!==7)throw Error("Unexpected stereo calibration");return()=>zt(e,t,i)}function Ze(e,t,a){const r=t*Ge,i=a*Ge,s=Math.cos(r),n=Math.sin(r),o=Math.cos(i),l=Math.sin(i),c=([T,b,u])=>[s*T-n*b,-l*(n*T+s*b)-o*u],d=T=>{const b=e.map(u=>c(u)[T]);return[Math.min(...b),Math.max(...b)]},[p,m]=d(0),[$,h]=d(1),w=Math.min(548/(m-p),247/(h-$),46);return{scale:w,project:T=>{const[b,u]=c(T);return[330+(b-(p+m)*.5)*w,163+(u-($+h)*.5)*w]}}}function Pt(e,t,a,r){const[i,s]=e.views.map(A=>A.cameraENU),[n,o,l,c,d,p,m]=e.marks.map(A=>A.enu),$=([A,x])=>[A,x,0],h=[i,s,n,o,l,c,d,p,m],{scale:w,project:y}=Ze([...h,...h.map($)],a,r),T=A=>y(A).map(j).join(" "),b=(A,...x)=>`<path class="${A}" d="M${x.map(T).join("L")}"/>`,u=(A,x,P)=>{const[V,q]=y(x);return`<circle class="${A}" cx="${V}" cy="${q}" r="${P}"/>`},M=(A,x)=>{const[P,V]=y(A);return`<g class="eye${x}" transform="translate(${j(P)} ${j(V)})"><circle r="15"/><text y="7">${ge(x)}</text></g>`},E=[l[0],l[1],l[2]-o[2]+c[2]],k=[];for(let A=-6;A<=6;A+=2)k.push(b("line",[A,-16,0],[A,8,0]));for(let A=-16;A<=8;A+=2)k.push(b("line",[-6,A,0],[6,A,0]));const v=w>18?2:4,[R,g]=y(n),[D,S]=y([0,1,0]),I=Math.hypot(D-R,S-g)>.05?Math.atan2(D-R,g-S)/Ge:null,C=I==null?"":`<g class="compass" transform="translate(53 53)">
  <circle r="39"/><g transform="rotate(${j(I)})"><path d="M0 -21L7 8 0 4 -7 8Z"/>
  <text y="-25" transform="rotate(${j(-I)} 0 -31)">N</text></g></g>`,B=t.id==="dark"?"question":"target";return`<svg viewBox="0 0 660 345" role="img" aria-label="${F(t.title)}. Lines join each camera to the estimated point. View toward ${X(a)}, ${X(r)} above the ground.">
  <g class="construction">${k.join("")}</g>
  ${h.map(A=>b("height",A,$(A))).join("")}
  ${b("arm",n,o,l)}${b("loose",l,E,c)}
  ${b("axle",m,d)}${b("rover",d,p)}
  ${b("baseline",i,s)}
  ${b("rayA",i,t.enu)}${b("rayB",s,t.enu)}
  ${e.marks.map(A=>u(A.id==="dark"?"question":"dot",A.enu,4)).join("")}
  ${u(B,t.enu,11)}
  ${M(i,0)}${M(s,1)}
  <g class="ruler" transform="translate(24 321)"><path d="M0 -6V3H${j(v*w)}V-6"/>
   <text x="${j(v*w+10)}" y="6">${v} m</text></g>
  ${C}
 </svg>`}function jt(e,t,a){return e.views.map((r,i)=>{const[s,n]=t.xy[i].map(M=>M+.5),o=a?r.width:i?340:160,l=a?r.height:o*.71,c=rt(s,o,r.width),d=rt(n,l,r.height),[p,m,$]=t.line[i],h=p*(s-.5)+m*(n-.5)+$,w=s-p*h,y=n-m*h,T=o*(a?.041:.056),b=`M${w-m*o*2} ${y+p*o*2}L${w+m*o*2} ${y-p*o*2}`,u=r.id.slice(-5);return`<figure>
   <svg role="img" aria-label="Camera ${ge(i)} · ${u} · ${F(t.title)}" viewBox="${c} ${d} ${o} ${l}">
    ${Ke(r)}
    <path class="ridgeModel" d="${b}"/>
    <circle class="ridgeRead" cx="${s}" cy="${n}" r="${T}"/>
    <circle fill="#87fff0" cx="${s}" cy="${n}" r="${o*.005}"/>
   </svg>
   <figcaption><b>${ge(i)} · ${u}</b><br>${j(t.missPx[i])} px</figcaption>
  </figure>`}).join("")}function Ct(e){const t=e.vehicle.views;return`<p>INFERRED · The visible tire edge is hard to place. The ground hides part of the tire. The fender covers the top and the load can change its shape.</p>
 <div class="plateTwin">${e.views.map((r,i)=>{const s=i?"2 1140 265 198":"492 440 236 147",n=(c,d)=>`<polyline class="${d}" points="${c.map(([p,m])=>p+.5+","+(m+.5)).join(" ")}"/>`,o=t[i],l=(c,d)=>`<circle class="${d}" cx="${c[0]+.5}" cy="${c[1]+.5}" r="7"/>`;return`<figure>
   <svg role="img" aria-label="${r.id} · visible wheel height and comparison diameter" viewBox="${s}">
    ${Ke(r)}${n(o.visibleXY,"ridgeRead")}${n(o.unloadedXY,"ridgeModel")}
    ${o.frontPick?l(o.frontPick,"ridgeRead")+l(o.frontXY,"ridgeModel"):""}
   </svg><figcaption>${ge(i)} · ${j(o.visiblePx)} vs ${j(o.unloadedPx)} px</figcaption>
  </figure>`}).join("")}</div>
 <div class="azKey"><span>Visible span</span><span>Unloaded model</span></div>
 <p>DERIVED · A text extraction of Apollo 15’s report gives 81.5 cm as the unloaded diameter. If the same diameter applies here, a vertical line of that length through the reconstructed rear hub looks taller than the visible wheel in both views.</p>
 <p>VERIFIED · NASA’s Apollo 17 press kit drawing gives 72 in (1.83 m) between the tire centers and a 90 in (2.29 m) wheelbase. Each tire is 9 in wide.</p>
 <p>INFERRED · If the dark patch marks the opposite hub, the rear hubs would be ${K(e.metrics.hubSpanM)} apart. That exceeds the nominal spacing. Moving one coordinate by 5 px at a time gives ${Ue(e.tests.far.hubSpanM)} m. The far hub is unreliable.</p>
 <p>DERIVED · The dashed circle in A uses that axle estimate. It assumes a level wheelbase perpendicular to the axle. It misses our front hub pick by ${j(t[0].discrepancyPx)} px. We leave the rover’s direction unresolved.</p>
 ${N(f("Press kit · PDF 124","./observations/sky/kit17-124.png"),f("SP-4029 · table",e.refs.vehicle.url),f("SP-289 · text",e.refs.wheel.url),f("NTRS",e.refs.wheel.source))}`}function Nt(e){const t=e.map,a=t.rover,[r,i]=t.cameras,s=([d,p])=>j(-d)+" W · "+j(-p)+" N",n=t.cameras.map((d,p)=>[ge(p)+" · "+ht(p),s(d.projectedES),s(d.routeES),K(d.offsetM)]);n.push(["Rover¹",s(a.hubES),s(a.routeES),K(a.offsetM)]);const o=([d,p])=>[354+d*18,480+p*18],l=(d,p,m=!1)=>{const[$,h]=o(d);return`<g transform="translate(${$} ${h})" class="${m?"routeMark":"fitMark"}">
   <circle r="12"/><text y="5">${p}</text>
  </g>`},c=[...t.cameras,{projectedES:a.hubES,routeES:a.routeES}].map((d,p)=>{const m=["A","B","R"][p];return[`<path d="M${o(d.projectedES).join(" ")}L${o(d.routeES).join(" ")}"/>`,l(d.routeES,m,!0)+l(d.projectedES,m)]});return`<p>INFERRED · Set the pole foot at the registered flag location, ${s(t.flagES)} m from the lunar module. That places the cameras about ${j(r.offsetM)} m and ${j(i.offsetM)} m from the interpolated crew positions.</p>
 <figure class="routeCompare">
  <svg viewBox="0 0 420 510" role="img" aria-label="North up. The two camera positions fall east of the crew’s estimated route. R compares different points on the rover.">
   <path class="rule" d="M57 23v141m-6 -131l6 -10 6 10"/>
   <text x="57" y="18">N</text>
   <path class="rule" d="M34 462v8h90v-8"/><text x="79" y="492">5 m</text>
   ${[0,1].map(d=>c.map(p=>p[d]).join("")).join("")}${l(t.flagES,"F")}${l([0,0],"LM")}
  </svg>
  <figcaption class="azKey"><span>Photo fit</span><span>Route</span></figcaption>
 </figure>
 ${_(["Reference","Photo fit · m","Route · m","Gap"],n,"Horizontal coordinates relative to the lunar module")}
 ${oe("F marks the flag. LM marks the lunar module. A and B mark the two cameras. ¹ R compares a rear wheel to the rover track. Its reference point is unclear. Dashed lines show discrepancies.")}
 <p>DERIVED · Route fixes around A are ${r.bracket[1][0]-r.bracket[0][0]} seconds apart. Those around B are ${i.bracket[1][0]-i.bracket[0][0]} seconds apart. At those interpolated positions the flag would lie at ${X(r.routeFlagAz)} and ${X(i.routeFlagAz)}. The photo rays give ${X(r.stereoFlagAz)} and ${X(i.stereoFlagAz)}.</p>
 <p>INFERRED · The estimated camera heights above the terrain grid are ${K(r.groundHeightM)} and ${K(i.groundHeightM)}. The triangulated rear hub is just ${K(a.groundHeightM)} above it. Terrain resolution, clocks and map registration limit these comparisons. We keep the route unchanged.</p>
 ${oe("Traverse · "+t.credit)}
 ${N(f("LROC",t.source),f("Route files",t.local),f("Rover fixes",a.source),f("Flag map",t.catalog),f("Haase data",t.registration.source))}`}function Vt(e){const t=e.tests,a=e.metrics,r=(i,s)=>[i,j(s.armDeg)+"°",K(s.baselineM),...s.heldRms.map(j)];return`<p>DERIVED · We used each skyline to aim that camera. The two lines from the cameras through one matching feature should lie in a common plane. Three flag matches give three planes. The line that best lies in all three sets the direction between cameras. The midpoint of each pair of closest rays gives a point in space.</p>
 ${_(["View","Heading","Ridge RMS","Columns"],e.views.map((i,s)=>[ge(s),X(i.pose[0]),j(i.held.rmsPx)+" px",i.held.n]),"Orientation from withheld skyline columns")}
 <p>DERIVED · In A we identified five grid crosses. Predicting each from the other four gives ${j(e.skyA.grid.looRMS)} px RMS. We tested every third 27-pixel band separately. Both fits initially use the terrain skyline from B’s route position.</p>
 <p>The dashed lines in the paired photographs show where a point in one image should fall in the other. The error is the shortest distance to that line in each copy’s pixels. Retracing a reconstructed point instead measures a different error, shown in the data file.</p>
 ${_(["Mark","Role","A · px","B · px","Ray angle"],e.marks.map(i=>[i.title,i.use,...i.missPx.map(j),X(i.angleDeg)]),"Distance of each pick from its predicted line and angle between rays")}
 <p>DERIVED · The lower tie, rear hub and curved support are outside the final fit. Their RMS errors are ${j(a.heldRms[0])} and ${j(a.heldRms[1])} px. We inspected these points during development. This tests consistency, without establishing survey accuracy. Substituting the northern fit for B sends at least one ray of every pair behind a camera. We reject that particular combination.</p>
 ${_(["Terrain or lens","Crossbar","Separation","A · px","B · px"],[r("Initial",a),r("Route per camera",t.route),r("Photo positions",t.relocated),r("Six grid intervals",t.fixedPitch)],"Sensitivity of the recovered direction, camera spacing and three test errors")}
 <p>DERIVED · Moving one coordinate of a fitting mark at a time by ±2 px gives ${Ue(t.perturb[1].armDeg)}° for the crossbar and ${Ue(t.perturb[1].baselineM)} m for camera separation. These ranges cover only those changes. Fixing a different focal length in both scans changes the result much more than moving the terrain origin.</p>
 ${N(f("Measurements",Je),f("Skyline data","./observations/attitudes.json"))}`}function Lt(e){const t=e.refs,a=e.creditA;return`<p>VERIFIED · NASA’s index lists the lunar module pilot, rover, flag and lunar module for 20382. It lists the commander, flag and rover for 20386. The entry for 20385 names South Massif, but the entry for 20386 names no ridge.</p>
 ${_(["Camera","Replay GET","Route GET","From launch"],e.map.cameras.map((r,i)=>[ge(i)+" · "+ht(i),J(r.replayGet),J(r.routeGet),J(r.elapsed)]),"Estimated exposure cues on the adjusted mission clock and elapsed time")}
 <p>DERIVED · The camera assignments come from the route and Replay indexes. Subtracting the 160-minute clock advance from each Replay cue gives the elapsed times. Exact shutter times remain unknown.</p>
 ${N(f("Index · p. 32",t.index.file),f("Replay cues",t.replay.url),f("Route cues",t.cues.url),f("Clock notes",t.notes.url))}
 <p>VERIFIED · Apollo 11’s science report gives a cloth size of 36 × 61 in. The crew discuss the flag’s earlier home in Mission Control.</p>
 <p>DERIVED · The Apollo 17 report text calls this the Apollo 11 backup. The printed voice transcript puts the dedication in Cernan’s turn. The Surface Journal and Replay name Schmitt. We leave the speaker open. ${f("Compare the transcripts","#id=a17-flag","txt")}</p>
 <p>INFERRED · We assume the suspended width equals 61 in (${e.scale.armM.toFixed(4)} m). Folds or an incompletely extended crossbar could shorten the span. Distances change in direct proportion. The lower tie falls ${K(e.metrics.tieM)} from the hinge, close to the 36 in (${j(.9144)} m) cloth dimension.</p>
 ${N(f("SP-214 · Fig. 4-8",t.flag.url),f("NASA catalog",t.flag.source),f("Crew transcript",t.transcript.file),f("SP-330 · text",t.caption.url))}
 <p>${F(a.rightsLabel)} · ${F(a.credit)} · ${F(a.rights)}. A uses the 900 × 675 crop, B the 1,594 × 1,600 WebP above.</p>
 ${N(f("20382 JPEG",e.views[0].file),f("NASA",a.source),f("Image credit",a.citation),f("20382 mirror",a.mirror),f("20386 WebP",e.views[1].file))}
 ${oe("SHA-256 · 20382")}<code>${F(e.views[0].sha256)}</code>`}function Ht(e){const t=e.lander,a=e.refs,[r,i]=t.cases,s=(n,o)=>a[n].url+"#page="+o;return`<p class="edgeResult">VERIFIED · Two sections of the Apollo 17 mission report give different angles for Challenger after landing. Can the landing gear in Cernan’s photograph help?</p>
  <div class="azActions" id="legPick">
   <label>Attitude <select id="landFit" aria-label="Source for the lander angles">
    ${t.cases.map((n,o)=>`<option value="${o}">${F(n.name)} · ${X(n.pitch)} / ${X(n.left)}</option>`).join("")}
    <option value="6">Map position</option>
   </select></label>
   <button id="predictPads" class="secondary">Test each mark</button>
  </div>
  <figure id="landingPads"></figure><div id="landResult" aria-live="polite"></div>
  ${oe("The two angles are pitch up and roll left. Test each mark refits the model four times, each time predicting one marker from the other three.")}
  <p>VERIFIED · The structures section gives 5.3° up and 2.6° left. The crew account estimates 4–5° up with zero roll and near-zero yaw. It describes the rear leg resting in a crater.</p>
  ${N(f("Structures · 8-1",s("lander",125)),f("Crew · 10-12",s("lander",158)),f("NASA catalog",a.lander.source))}
  <p>VERIFIED · The technical transcript gives about 5° up and 2° left at elapsed 110:30:14. It labels the speaker as the lunar module pilot. On the surface, the commander later described the rear strut near the eastern side of a crater.</p>
  <p>DERIVED · With the clock advance the first call falls at 113:10:14 GET. The Surface Journal assigns it to Cernan. Replay also lists the commander, three seconds later. We leave that attribution open.</p>
  ${N(f("Call · p. 594",s("calls",594)),f("Surface · p. 670",s("calls",670)),f("Journal text",a.journal.url),f("Replay index",a.after.url),f("Crater description",a.crater.url),f("Replay · 113:10:17","./replay.html#m=17&t=407417"))}
  <p>DERIVED · At each fixed pitch and roll we fit the lander’s heading and position to two pad centers and two strut joints. The camera stays fixed. The map check uses the structures angles and allows only heading to change.</p>
  ${_(["Source","Pitch","Left","Fit · px","Test · px"],[...t.cases,{...t.mapOnly,name:"Map",pitch:r.pitch,left:r.left}].map(n=>[n.name,X(n.pitch),X(n.left),j(n.rmsPx),j(n.looRMS)]),"Lunar module fit and leave-one-out test errors")}
  <p>DERIVED · Test error is ${j(r.looRMS)} px for the structures figures and ${j(i.looRMS)} px for the radio call. Moving one coordinate at a time by 2 px reverses their fit ranking in ${t.trials.preferred} of ${t.trials.n} tests. The photograph cannot distinguish the two reliably.</p>
  <p>INFERRED · We treat the left leg in the photograph as the rear leg and the other visible leg as the one on the pilot’s right when facing forward. The ground hides part of each foot. We use an unstroked gear model with a 167.57 in pad radius from the vehicle axis and upper joints estimated from the Atlas mesh.</p>
  <p>DERIVED · Using the mesh’s shorter radius raises the structures fit error to ${j(t.rawRadius.rmsPx)} px. Taking the reported approximate ten-foot strut length literally instead gives ${j(t.tenFoot.rmsPx)} px. The local photo fits leave the walk map and vehicle unchanged.</p>
  ${N(f("Pad centers · p. 6",s("gear",13)),f("Strut · p. 46",s("gear",53)),f("Pads · p. 50",s("gear",57)),f("NASA model",a.model.url),f("Measurements",Je))}`}function Bt(e,t,a,r){const i=t.xy,s=r?a.looXY:a.prediction,n=(o,l)=>o.map(([c,d])=>`<circle cx="${c+.5}" cy="${d+.5}" r="5.7" class="${l}"/>`).join("");return`<svg role="img" aria-label="AS17-134-20382. Two feet and two upper strut attachments. ${r?"Each prediction uses the other three marks.":"Fit using all four marks."}" viewBox="-14 248 306 298">
  ${Ke(e)}
  ${i.map(([o,l],c)=>`<line x1="${o+.5}" y1="${l+.5}" x2="${s[c][0]+.5}" y2="${s[c][1]+.5}"/>`).join("")}
  ${n(i,"ridgeRead")}${n(s,"ridgeModel")}
 </svg><figcaption class="azKey"><span>Hand pick</span><span>${r?"Left out":"Fit"}</span></figcaption>`}function zt(e,t,a){const r=g=>e.querySelector("#"+g),i=[[126,28],[0,90],[90,0]];e.querySelector("#stereoView")||(e.innerHTML=`<p class="edgeResult">DERIVED · Cernan photographed Schmitt. About a minute later Schmitt photographed Cernan. The flag and rover appear from two angles.</p>
   <div class="aotBar" role="group" aria-label="3D viewpoint">
    <button data-angle="0">Oblique</button><button data-angle="1">Above</button><button data-angle="2">Side</button>
   </div>
   <figure>
    <div id="stereoView"></div>
    <figcaption id="stereoKey"><span>A · Cernan</span><span>B · Schmitt</span><span>Flag</span><span>Rover</span></figcaption>
   </figure>
   ${oe("Drag to rotate or use the sliders. The level grid passes through the pole foot. Dashed edges on the flag and rover are illustrative.")}
   <div class="stereoAngles">
    <label>Look toward <span id="turnOut"></span>
     <input id="turnPair" type="range" min="0" max="359" step="1" aria-label="Viewing direction clockwise from north"></label>
    <label>View from <span id="liftOut"></span>
     <input id="liftPair" type="range" min="0" max="90" step="1" aria-label="Viewing elevation"></label>
   </div>
   <div class="azActions" id="pairPicker">
    <label>Point <select id="pairMark" aria-label="Point to triangulate">
     ${a.marks.map(g=>`<option value="${F(g.id)}">${F(g.title)}</option>`).join("")}
    </select></label>
    <button class="secondary" id="widePair">Full frames</button>
   </div>
   <div id="pairImages" class="plateTwin"></div>
   <div class="azKey"><span>Hand pick</span><span>Predicted line</span></div>
   <div id="pointResult" aria-live="polite"></div>
   ${oe("The dashed line shows where the other camera predicts this point. Smaller gaps mean the two views agree more closely. A uses 20382. B always uses the best WebP fit of 20386.")}
   <p>DERIVED · The crossbar points ${X(a.metrics.armDeg)} clockwise from north. Its tip slopes down by ${X(-a.metrics.armElevDeg)}.</p>
   <p>INFERRED · If the crossbar spans 61 inches, the cameras were ${K(a.metrics.baselineM)} apart and the pole rose ${K(a.marks[1].enu[2])} above its foot. This scale comes from Apollo 11. The deployed width on Apollo 17 is uncertain.</p>
   ${N(f("Visit the flag","./worlds.html?m=17&view=1#hardware-flag"),f("Replay · 20382","./replay.html#m=17&t="+a.map.cameras[0].replayGet))}
   <details id="pairRoute"><summary>Where were the cameras?</summary>${Nt(a)}</details>
   <details id="pairWheels"><summary>Check the rover dimensions</summary>${Ct(a)}</details>
   <details id="pairLander"><summary>How far did Challenger tilt?</summary>${Ht(a)}</details>
   <details id="pairPad"><summary>Did the rear leg compress?</summary><div id="padStudy"></div></details>
   <details id="pairError"><summary>How do the rays meet?</summary>${Vt(a)}</details>
   <details id="pairCredit"><summary>Timing, scale and sources</summary>${Lt(a)}</details>`);const s=r("turnPair"),n=r("liftPair"),o=r("pairMark"),l=r("widePair"),c=r("stereoView"),d=e.querySelectorAll("[data-angle]"),p=r("pairLander"),m=r("landFit"),$=r("predictPads"),h=r("pairPad"),w=r("padStudy");let y=!1,T;async function b(){if(!(!h.open||y)){y=!0;try{if(!T){w.innerHTML='<p role="status">Opening the landing gear close-up…</p>';const{readPad:g}=await dt(async()=>{const{readPad:D}=await Promise.resolve().then(()=>Pa);return{readPad:D}},void 0,import.meta.url);w.isConnected&&(T=await g())}w.isConnected&&h.open&&t.pair==="on"&&T?.(w,t)}catch{if(!w.isConnected)return;w.innerHTML=oe("Pad measurements unavailable. Retry online or open the research pack.")+'<button class="secondary">Retry measurement</button>',w.querySelector("button").onclick=()=>{b()}}finally{y=!1}}}h.open=!!t.pad,h.ontoggle=()=>{h.open?t.pad||(t.pad="rim",b()):(delete t.pad,delete t.tilt)},h.open&&b();function u(){if(!p.open){delete t.lander,delete t.predict;return}t.lander=m.value;const g=t.predict!=="off",D=Number(m.value),S=a.lander,I=S.cases[D]??S.mapOnly;t.predict=g?"on":"off",$.setAttribute("aria-pressed",String(g)),r("landingPads").innerHTML=Bt(a.views[0],S,I,g);const[C,B,A]=I.shiftENU,x=D===6?"Position fixed to the registered map and terrain.":"Full fit moves the lander "+j(-C)+" m west, "+j(Math.abs(B))+" m "+(B>0?"north":"south")+" and "+j(-A)+" m down from the map and terrain.";r("landResult").innerHTML=`<div class="fieldTitle"><strong>${j(g?I.looRMS:I.rmsPx)} px ${g?"test":"fit"} RMS</strong>
   <span>Full fit · ${X(I.heading)}</span></div>${oe("DERIVED · "+x)}`}m.value=String(Oe(t.lander,6,0)),p.open=!!t.lander&&/^[0-6]$/.test(t.lander),p.ontoggle=m.onchange=u,$.onclick=()=>{t.predict=t.predict==="off"?"on":"off",u()},p.open&&u();const M=()=>a.marks.find(g=>g.id===o.value)??a.marks[0];function E(){const g=s.valueAsNumber,D=n.valueAsNumber;t.turn3=s.value,t.lift3=n.value,r("turnOut").textContent=g+"°",r("liftOut").textContent=D+"°",s.setAttribute("aria-valuetext",g+" degrees clockwise from north"),n.setAttribute("aria-valuetext",D+" degrees above ground"),d.forEach((S,I)=>S.setAttribute("aria-pressed",String(i[I][0]===g&&i[I][1]===D))),c.innerHTML=Pt(a,M(),g,D)}function k(g,D){s.value=String(It(g)),n.value=String(Math.max(0,Math.min(90,Math.round(D)))),E()}function v(){const g=M(),D=t.crops==="full";t.mark=g.id,t.crops=D?"full":"detail",l.setAttribute("aria-pressed",String(D)),r("pairImages").innerHTML=jt(a,g,D);const[S,I,C]=g.enu,B=g.use==="fit"?"Used for the fit":g.use==="test"?"Left out of the fit":"Uncertain · hidden in shadow";r("pointResult").innerHTML=`<div class="fieldTitle"><strong>${F(g.title)}</strong><span>${B}</span></div>
   <dl class="plateStats">
    <div><dt>${S<0?"West":"East"}</dt><dd>${K(Math.abs(S))}</dd></div>
    <div><dt>${I<0?"South":"North"}</dt><dd>${K(Math.abs(I))}</dd></div>
    <div><dt>${C<0?"Below":"Above"}</dt><dd>${K(Math.abs(C))}</dd></div>
   </dl>
   ${oe("INFERRED · From the pole foot at the assumed scale. The two rays differ by "+X(g.angleDeg)+" and pass "+(g.rayGapM<.001?"within 1 mm":Math.round(g.rayGapM*1e3)+" mm apart")+".")}`,E()}s.oninput=n.oninput=E,o.onchange=v,l.onclick=()=>{t.crops=t.crops==="full"?"detail":"full",v()},d.forEach((g,D)=>g.onclick=()=>k(i[D][0],i[D][1]));let R;c.onpointerdown=g=>{g.button||!g.isPrimary||(R={id:g.pointerId,x:g.clientX,y:g.clientY,turn:s.valueAsNumber,lift:n.valueAsNumber},c.setPointerCapture(g.pointerId))},c.onpointermove=g=>{R?.id===g.pointerId&&k(R.turn+(g.clientX-R.x)*260/c.clientWidth,R.lift+(g.clientY-R.y)*90/c.clientHeight)},c.onlostpointercapture=c.onpointerup=c.onpointercancel=()=>{R=void 0},o.value=a.marks.some(g=>g.id===t.mark)?t.mark:"hub",s.value=String(Oe(t.turn3,359,i[0][0])),n.value=String(Oe(t.lift3,90,i[0][1])),v()}const Wt=Object.freeze(Object.defineProperty({__proto__:null,baseline:Ft,diagram:Ze},Symbol.toStringTag,{value:"Module"})),pt="./observations/antenna.json",se=Math.PI/180,Fe=e=>e.toFixed(2),Z=e=>Fe(e)+" px",U=e=>Fe(e)+"°",De=e=>Fe(Math.min(...e))+"–"+U(Math.max(...e)),_e=e=>`<p class="caption">${F(e)}</p>`,fe=e=>e.slice(-5),Ve=e=>e.map(([t,a])=>Fe(t+.5)+","+Fe(a+.5)).join(" "),ne=(e,t)=>[Math.sin(e*se)*Math.cos(t*se),Math.cos(e*se)*Math.cos(t*se),Math.sin(t*se)],ke=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function Qe(e,t){const[a,r,i,s,n,o]=t,[l,c,d,p]=e.pose,[m,$,h]=e.matrix,w=ne(l+90,0),y=ne(l,c+90),T=ne(l,c),b=Math.cos(d*se),u=Math.sin(d*se),M=ne(s-90,0),E=ne(s,n-90);return Array.from({length:12},(k,v)=>{const R=(o+v*30)*se,g=M.map((A,x)=>A*Math.cos(R)+E[x]*Math.sin(R)),D=ke(w,g),S=ke(y,g),I=a+D*b+S*u,C=r+D*u-S*b,B=p/(i+ke(T,g));return[h[0]+B*(I*m[0]+C*$[0]),h[1]+B*(I*m[1]+C*$[1])]})}function mt(e,t){const[a,r]=e,i=ne(t[3],t[4]),s=ke(i,ne(a+90,0)),n=ke(i,ne(a,r+90)),o=Math.hypot(s,n),l=o<1e-10?0:Math.atan2(o,ke(i,ne(a,r)))/se/o;return[s*l,-n*l]}function Ot(e,t){const a=e.dish.best.offset<3?2:12,r=o=>{const[l,c]=mt(e.earth,o.pose);return[127+95*l/a,113+95*c/a]},[i,s]=r(t),n=e.dish.held.map(o=>{const[l,c]=r(o);return`<circle cx="${l}" cy="${c}" r="2.6" fill="#70e9de"/>`}).join("");return`<svg class="aimPlot" viewBox="0 0 254 239" role="img" aria-label="Offset from Earth center ${U(t.offset)}. Outer ring ${a} degrees. Up is increasing elevation and right is increasing bearing.">
 <g fill="none" stroke="#6c859b9c">
  <circle cx="127" cy="113" r="95"/><circle cx="127" cy="113" r="47.5" stroke-dasharray="3 4"/>
  <path d="M127 18V208M32 113H222"/>
 </g>
 <circle cx="127" cy="113" r="${95*e.diameter/(2*a)}" stroke="#82c3ff" stroke-width="1.5" fill="#4595f549"/>
 <path d="M121 113h12M127 107v12" stroke="#d1ebff"/>
 <g>${n}</g>
 <path d="M127 113L${i} ${s}" stroke="#ffd177" stroke-dasharray="4 3"/>
 <path d="M${i} ${s-6}l6 6-6 6-6-6Z" stroke="#080e18" stroke-width="1.5" fill="#ffca63"/>
 <text x="127" y="12">Higher</text><text x="127" y="228">${a}° radius</text>
 <text x="238" y="116">+</text><text x="16" y="116">−</text>
 <text x="127" y="${a===2?177:91}">Earth</text>
 </svg>`}function _t(e,t,a,r,i,s){const n=a==="flag",o=a==="full",l=fe(e.id),c=o?"0 0 1590 1600":n?"120 360 700 795":l==="21385"?"567 304 826 500":l==="21386"?"921 326 668 422":"1065 198 525 565",[d,p]=c.split(" ").slice(-2).map(Number),m=d>1e3?8:4,$=Qe(t.sky,r.pose);let h="";if(n){const[y,T,b,u]=t.flag.projected,M=t.flag.xy;h=`<polyline points="${Ve([y,T,b])}" class="simulated"/>
    <circle class="estimate" cx="${b[0]+.5}" cy="${b[1]+.5}" r="9"/>
    <circle class="estimate" cx="${u[0]+.5}" cy="${u[1]+.5}" r="9"/>
    <g>${M.map(E=>E?`<circle class="fieldDot" cx="${E[0]+.5}" cy="${E[1]+.5}" r="5"/>`:"").join("")}</g>`}else{o&&(h=t.sky.lines.map(y=>`<polyline class="ridge" points="${Ve(y.measured)}"/>
   <polyline class="simulated" points="${Ve(y.fitted)}"/>`).join(""));for(let y=0;y<12;y++){const[T,b]=$[y],u=$[(y+1)%12],M=t.dish.xy[y];if(h+=`<polyline class="simulated${!M||!t.dish.xy[(y+1)%12]?" gap":""}" points="${Ve([[T,b],u])}"/>`,!M)continue;const[E,k]=M;if(h+=`<circle class="fieldDot" cx="${E+.5}" cy="${k+.5}" r="${m}"/>`,y===i){const v=k<p*.82+Number(c.split(" ")[1])?k+42:k-24;h+=`<circle class="estimate" cx="${T+.5}" cy="${b+.5}" r="${m*2.3}"/>
     <circle class="omitted" cx="${E+.5}" cy="${k+.5}" r="${m*4}"/>
     ${o?"":`<text x="${Math.min(E,d+Number(c.split(" ")[0])-20)}" y="${v}">${y+1}</text>`}`}}}const w=s?n?"Cyan · visible points. Gold · EVA 1 prediction.":i!==-1?"White ring · omitted rib. Gold · prediction.":"Cyan · measured. Gold · model. Faint segments fill gaps.":"NASA · "+e.id;return`<svg viewBox="${c}" role="img" aria-label="${F(e.id+". "+e.alt+" "+w)}">
  <image href="${F(e.file)}" width="${e.width}" height="${e.height}"/>
  ${s?h:""}
 </svg><figcaption>${F(w)}</figcaption>`}function qt(e,t){const a=t.dish,r=t.sky.pose,i=e.views,[s,n,o]=e.common,l=i.map(c=>[fe(c.id),String(c.dish.held.length),U(c.dish.best.offset),Z(c.dish.heldPx)]);return`<details><summary>Do both pairs agree?</summary>
  <p>DERIVED · The first two photos show Schmitt and the last two show Cernan. We fit each rim separately, then repeat with one orientation per pair and finally with one common orientation.</p>
  ${_(["Frame","Ribs","Offset","Held RMS"],l,"Distance of the fitted axis from Earth center and held-out on-image residuals")}
  <p>DERIVED · Sharing orientation within each pair leaves on-image residuals of ${Z(s.rmsPx)} and ${Z(n.rmsPx)} RMS. With one shared orientation across four views the residual rises to ${Z(o.rmsPx)}. Each fit can still shift the rim center.</p>
  <p>DERIVED · Restricting 21386 to the same eight ribs visible in the last two frames gives a ${U(i[1].dish.partial.offset)} offset. In that test, cropping alone fails to reproduce the difference.</p>
  <p>INFERRED · A change of aim could explain this pattern. We cannot rule out shape, camera or identification errors. The two late photographs have almost the same viewpoint. Their errors may be shared.</p>
  <p>VERIFIED · Houston noted possible loss of communication during the exchange. Cernan later mentioned moving a mode switch. The transcripts below give no basis for attributing the interruption to the dish.</p>
  ${N(f("Replay · 164:11:49","./replay.html#m=17&t=591109"),f("After contact · 164:12:24","./replay.html#m=17&t=591144"))}
 </details>
 <details><summary>How reliable is this direction?</summary>
  <p>INFERRED · Model the dish rim as twelve equally spaced rib ends on a circle. Only visible ends enter the fit. We infer a direction perpendicular to the plane of the rim. Manufacturing tolerances, damage, lens distortion or a missed rib can bias it.</p>
  <p>DERIVED · Predict each of the ${a.held.length} visible ribs in turn from the others. These refits give ${De(a.held.map(c=>c.offset))} from Earth and ${Z(a.heldPx)} RMS on the omitted points. Moving a single coordinate by 2 px in either direction gives ${De(a.pickRange2px)}.</p>
  <p>DERIVED · At the route cue, the camera looks ${U(r[0])} clockwise from north. We trace a ridge in ${t.sky.held.n} columns and withhold every third group of 48 columns in turn. The resulting on-image residual is ${Z(t.sky.held.rmsPx)} RMS. The ${t.sky.calibration.marks.length} camera grid marks give ${Z(t.sky.calibration.looRMS)} when withheld individually.</p>
  <p>DERIVED · The inferred focal scale is ${r[3].toFixed(3)} grid intervals. Fixing it at 6 or 6.5 gives offsets of ${a.controls.slice(0,2).map(c=>U(c.offset)).join(" and ")}. Moving the terrain viewpoint 30 m north, south, east or west gives ${De(a.controls.slice(2,6).map(c=>c.offset))}.</p>
  <p>INFERRED · These are sensitivity tests. They leave other errors unmeasured and do not define a confidence interval. A small on-image residual does not establish accurate antenna pointing.</p>
  ${N(f("Measurements",pt),f("Terrain sources","./observations/attitudes.json"),f("Flight model","./flights.html#m=17"))}
 </details>
 <details><summary>Is Earth visible here?</summary>
  <p>DERIVED · Earth’s center lies ${U(a.fromLensDeg)} from this camera’s forward axis, behind the camera. The dish faces approximately back toward the observer. A mirror caption mentions Earth in 21386, but the direct view in this model excludes it.</p>
  <p>DERIVED · The modeled Earth spans ${U(t.diameter)} at bearing ${U(t.earth[0])}, elevation ${U(t.earth[1])}. Using all three photo time cues moves its direction by at most ${t.clockMotion.toFixed(5)}°. NASA’s photo index gives a Sun elevation of 36°. The flight model gives ${U(t.sun[1])} here.</p>
  ${N(f("Earth in EVA 1 photos","#id=a17-flag"))}
 </details>`}function Gt(e){return`<p>INFERRED · Use only the foot and hinge of the earlier pole to place this camera. The tie and upper corner test the result. The tip of the crossbar is hidden in 21385.</p>
 <p>DERIVED · With no earlier direction imposed, two later stereo pairs place the upper edge nearer east than the EVA 1 estimate of ${U(e.previous.bearing)}. Each uses 21386 and a second view. The bottom tie is held out.</p>
 ${_(["Pair","Bearing","±2 px test","Tip rays"],e.pairs.map(t=>[t.indices.map(a=>fe(e.views[a].id)).join(" / "),U(t.base.azimuth),De(t.pickRange2px),U(t.base.crossing)]),"Flag crossbar direction and ray crossing angles for three frame pairs")}
 <p>INFERRED · The last two pictures are so close in perspective that a 2 px shift in one coordinate can reverse the conclusion. We exclude that pair. The first two results also share one photograph and use the same terrain model.</p>
 <p>INFERRED · We assume the foot, hinge, upper tip and lower tie are identifiable in each view. Folds and small perspective differences matter. These results cannot establish physical movement or its cause.</p>
 ${N(f("Triangulate EVA 1","#id=a17-salute&pair=on&mark=corner"),f("EVA 1 data",e.previous.file))}`}async function Ut(e,t,a){const r=await fetch(pt);if(!r.ok)throw Error("No antenna study");const i=await r.json(),s=t.plates;if(i.version!==1||i.views.length!==4||i.views.some(($,h)=>s[h].sha256!==$.sha256||s[h].id!==$.id))throw Error("Antenna study version mismatch");if(!e.isConnected)return;e.innerHTML=`<section class="surfaceSheet aimStudy">
  <div class="aotBar plates" role="group" aria-label="EVA 3 portrait">
   ${s.map($=>`<button data-aimg="${fe($.id)}">${fe($.id)}</button>`).join("")}
  </div>
  <div class="fieldTitle" id="aimTitle"></div>
  <div class="aotBar" role="group" aria-label="Detail">
   <button data-aim-view="full">Full frame</button>
   <button data-aim-view="dish">Dish</button>
   <button data-aim-view="flag">Flag</button>
  </div>
  <div class="aimMain">
   <figure id="dishPhoto"></figure>
   <div class="aimAside">
    <div id="dishChart"></div>
    <div>
     <div id="dishOffset" aria-live="polite"></div>
     <button class="secondary" id="dishMarks">Hide marks</button>
    </div>
   </div>
  </div>
  <div id="dishOptions">
   <div class="aotBar" role="group" aria-label="Fit to compare">
    <button data-aim-fit="measured">Fit rim</button>
    <button data-aim-fit="earth">Aim at Earth</button>
    <button data-aim-fit="omit">Omit a rib</button>
   </div>
   <div id="ribChoice" hidden>
    <label for="omitRib">Rib withheld <output for="omitRib" id="ribNumber"></output></label>
    <input id="omitRib" type="range" min="1" step="1">
   </div>
  </div>
  <p class="edgeResult" id="dishResult" aria-live="polite"></p>
  <div id="dishLegend"></div>
  <div id="dishActions"></div>
 </section>
 <div id="dishDetails"></div>
 <details id="armComparison"><summary>Compare the flag across two moonwalks</summary>${Gt(i)}</details>
 <div id="dishCredit"></div>`;const n=$=>e.querySelector("#"+$),o=e.dataset,l=n("omitRib"),c=n("dishMarks"),d=Array.from(e.querySelectorAll("button[data-aimg],button[data-aim-view],button[data-aim-fit]"));let p=-1;function m(){const $=i.views.findIndex(S=>fe(S.id)===o.plate),h=$<0?1:$,w=i.views[h],y=s[h],T=w.dish,b=o.focus=["full","flag"].includes(o.focus??"")?o.focus:"dish",u=o.aim=["earth","omit"].includes(o.aim??"")?o.aim:"measured",M=b==="flag",E=o.marks==="off",k=!M&&u==="omit",v=T.held.find(S=>String(S.k+1)===o.rib)??T.held.reduce((S,I)=>S.errorPx>I.errorPx?S:I),R=k?v:!M&&u==="earth"?T.earthFit:T.best;o.plate=fe(y.id),o.marks=E?"off":"on",k?o.rib=String(v.k+1):delete o.rib,c.setAttribute("aria-pressed",String(!E)),c.textContent=E?"Show marks":"Hide marks";for(const S of d){const I=S.dataset;S.setAttribute("aria-pressed",String(I.aimg===o.plate||I.aimView===b||I.aimFit===u))}n("dishOptions").hidden=M,n("ribChoice").hidden=!k,l.max=String(T.held.length),l.value=String(T.held.indexOf(v)+1),l.setAttribute("aria-valuetext","Rib "+(v.k+1)+" of 12"),n("ribNumber").textContent=String(v.k+1)+" / 12",n("aimTitle").innerHTML=`<strong>${y.id}</strong><span>${y.subject?.split(" ").at(-1)} · ${J(y.elapsed+9600)} GET</span>`,n("dishPhoto").innerHTML=_t(y,w,b,R,k?v.k:-1,!E);const g=w.flag.missPx,D=M?g[2]===null?"Hidden":Z(g[2]):U(R.offset);if(n("dishChart").innerHTML=M?`<p>DERIVED · The earlier pole predicts the lower tie to within ${Z(g[3])}.</p>`:Ot(w,R),n("dishOffset").innerHTML=`<span>${M?"Tip residual":u==="earth"?"Forced aim":"From Earth"}</span><strong>${D}</strong>`,n("dishResult").textContent=M?"DERIVED · Gold shows the flag projected from EVA 1, about 46 hours earlier. The tip differs where visible. The cause remains uncertain.":u==="earth"?"DERIVED · Point the rim exactly at Earth, then refit its center and rotation. The on-image residual is "+Z(R.rmsPx)+" RMS, compared with "+Z(T.best.rmsPx)+" for the free fit.":k?"DERIVED · Without rib "+(v.k+1)+" the model predicts its position to within "+Z(v.errorPx)+". The other "+(T.held.length-1)+" ribs determine this direction.":"DERIVED · "+T.held.length+" of 12 rib ends are visible. Withhold each in turn and the estimated offset spans "+De(T.held.map(S=>S.offset))+".",n("dishLegend").innerHTML=M?"":_e("Blue disk · modeled Earth. Diamond · selected aim. Cyan dots · fits leaving out one rib at a time. The scale changes for the cropped pair.")+_e("DERIVED · The selected axis points "+U(R.pose[3])+" clockwise from north and "+U(R.pose[4])+" above the local horizontal.")+_e("INFERRED · The first pair points close to Earth. The last pair, with four rib ends out of view, differs by about 10°. Neither pair measures radio performance."),h!==p){p=h,n("dishActions").innerHTML=N(f("Open scan",y.file),f("Photo record","./photos.html#id="+y.id),f("Replay · "+J(y.elapsed+9600),"./replay.html#m=17&t="+(y.elapsed+9600)));const S=n("dishDetails"),I=Array.from(S.querySelectorAll("details"),C=>C.open);S.innerHTML=qt(i,w),S.querySelectorAll("details").forEach((C,B)=>C.open=I[B]??!1),n("dishCredit").innerHTML=a(y)}}for(const $ of d)$.onclick=()=>{const h=$.dataset;h.aimg?o.plate=h.aimg:h.aimView?o.focus=h.aimView:h.aimFit&&(o.aim=h.aimFit,o.marks="on"),m()};c.onclick=()=>{o.marks=o.marks==="off"?"on":"off",m()},l.oninput=()=>{o.rib=String(i.views[p].dish.held[l.valueAsNumber-1].k+1),o.marks="on",m()},e.addEventListener("plate-settings",m),m()}const Na=Object.freeze(Object.defineProperty({__proto__:null,aim:mt,antenna:Ut,ribs:Qe},Symbol.toStringTag,{value:"Module"})),ut="./observations/hadley.json",ae=Math.PI/180,ce=e=>e.toFixed(2),L=e=>ce(e)+" px",G=e=>ce(e)+"°",me=e=>ce(e)+" m",Pe=(e,t=2)=>Math.min(...e).toFixed(t)+"–"+Math.max(...e).toFixed(t),le=e=>e.slice(-5),Be=([e,t,a],[r,i,s])=>[e+r,t+i,a+s],Xe=([e,t,a],r)=>[e*r,t*r,a*r],Te=(e,t)=>[Math.sin(e*ae)*Math.cos(t*ae),Math.cos(e*ae)*Math.cos(t*ae),Math.sin(t*ae)],qe=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Xt=([e,t],[a,r])=>Math.hypot(e-a,t-r),Ae=e=>`<p class="caption">${F(e)}</p>`,Yt=e=>e.map(ce).join(" / "),ot={wheel:"Wheelbase",dish:"Dish diameter",compact:"Unextended arm",cloth:"Full fabric",staff:"Buried staff"},st=[["full","View"],["flag","Flag"],["cloth","Stripes"],["dish","Dish"],["wheel","Tires"]],et=(e,t)=>Be(e.flag.xyz[1],Te(t,e.flag.elevation));function tt(e,t){const[a,r,i,s]=e.sky.pose,[n,o,l]=e.sky.matrix,c=Be(t,Xe(e.center,-1)),d=qe(Te(a+90,0),c),p=qe(Te(a,r+90),c),m=qe(Te(a,r),c),$=Math.sin(i*ae),h=Math.cos(i*ae),w=d*h+p*$,y=d*$-p*h;return[l[0]+s*(n[0]*w+o[0]*y)/m,l[1]+s*(n[1]*w+o[1]*y)/m]}const Jt=([e,t])=>ce(e+.5)+","+ce(t+.5),de=(e,t="")=>`<polyline class="${t}" points="${e.map(Jt).join(" ")}"/>`,ie=([e,t],a,r="pick")=>`<circle class="${r}" cx="${e+.5}" cy="${t+.5}" r="${a}"/>`;function Kt(e,t,a){const{mode:r,i,angle:s,stripe:n}=a,o=t.views[i],l=o.dish,c=t.cloth,d=r==="full",[p,m]=o.predicted,$=tt(o,et(t,s));let h="",w="",y=[0,0,e.width,e.height];if(d||r==="flag"){if(d)h=o.sky.lines.map(b=>de(b.measured,"ridge")+de(b.fitted,"ridgeFit")).join(""),w="Dashed line · terrain. Dots · flag. ";else{const b=i?56:86,u=[...o.xy,$].map(v=>v[0]),M=[...o.xy,$].map(v=>v[1]),E=Math.max(Math.max(...u)-Math.min(...u),Math.max(...M)-Math.min(...M))+b*2,k=(v,R)=>Math.max(0,Math.min(R-E,(Math.max(...v)+Math.min(...v)-E)/2));y=[k(u,e.width),k(M,e.height),E,E]}h+=de([p,m,$])+ie($,d?23:11,"trial"),d||(h+=o.predicted.slice(3).map(b=>ie(b,9,"trial")).join("")),h+=o.xy.slice(0,d?3:5).map(b=>ie(b,d?10:4)).join(""),w+=d?"Gold · crossbar.":"Gold ring · projected tip. Small rings · tie and blue panel checks."}else if(r==="cloth"){const b=c.xy[i],u=c.predicted[i];y=[[837,258,253,253],[536,276,187,187],[503,523,217,217]][i],h=de(b,"ridge")+de(u)+b.map(M=>ie(M,1.55)).join(""),h+=de([b[n],u[n]],"cut")+ie(u[n],3.5,"trial")+ie(b[n],7.5,"cut"),w="White ring · selected stripe boundary. Gold · from both monochrome frames."}else if(r==="dish"&&l){y=i===1?[1214,170,363,213]:[1238,438,352,222];const b=Qe(o.sky,l[a.face].pose);for(const[u,M]of b.entries()){const E=(u+1)%b.length;h+=de([M,b[E]],l.omitted.includes(u)||l.omitted.includes(E)?"hiddenTip":""),l.omitted.includes(u)||(h+=ie(l.xy[u],2.1))}w="Dots · ten selected rib ends. Dashed segments · gaps in the fit."}else if(r==="wheel"&&l){y=i===1?[970,403,608,290]:[983,682,607,330];const b=t.scale.wheelPrediction[i-1];h=de(b)+b.map(u=>ie(u,12,"trial")).join("")+t.scale.wheelXY[i-1].map(u=>ie(u,4)).join(""),w="Two tire contacts on the same side. The farther contact is difficult to locate."}const T=a.marks?w:e.caption+" · NASA";return`<svg viewBox="${y.join(" ")}" role="img" aria-label="${F(e.id+". "+e.alt+" "+T)}">
  <image width="${e.width}" height="${e.height}" href="${F(e.file)}"/>
  ${a.marks?h:""}</svg><figcaption>${F(T)}</figcaption>`}function Zt(e,t,a,r,i){const[s,n]=e.flag.xyz,o=e.views.map(H=>H.center),l=et(e,t.angle),c=e.scale.wheelXYZ,[d,p,m,$,h,w,y]=e.common.back.pose,T=Te(h-90,0),b=Te(h,w-90),u=Array.from({length:13},(H,W)=>{const Y=(y+30*W)*ae;return Be([d,p,m],Be(Xe(T,$*Math.cos(Y)),Xe(b,$*Math.sin(Y))))}),M=t.mode==="cloth"?e.cloth.xyz[t.stripe]:t.mode==="dish"?[d,p,m]:t.mode==="wheel"?c[0]:l,E=([H,W])=>[H,W,0],k=[...o,...c,n,s,l,...u,...e.cloth.xyz],{project:v,scale:R}=Ze([...k,...k.map(E)],r,i),g=H=>v(H).map(ce).join(","),D=(H,...W)=>`<polyline class="${H}" points="${W.map(g).join(" ")}"/>`,S=(H,W,Y=5)=>`<circle class="${W}" cx="${v(H)[0]}" cy="${v(H)[1]}" r="${Y}"/>`,I=(H,W)=>{const Y=W===t.i,[be,Re]=v(H),z=D(Y?"selected":"beam",H,M);return`${t.mode!=="dish"&&t.mode!=="wheel"||W>0?z:""}${S(H,Y?"lit":"cam",Y?9:6)}
   <text x="${be}" y="${Re-15}">${"ABC"[W]}</text>`},C=[...o,...c,s].map(E),B=D("base",C[0],C[1],C[2],C[0],s,C[3],C[4],s),A=R/a.armM,x=-r*ae,P=Math.sin(x),V=-Math.sin(i*ae)*Math.cos(x),q=Math.hypot(P,V)>.15?`<g transform="translate(600 281)">
  <path d="M0 0L${P*30} ${V*30}"/><text x="${P*47}" y="${V*47+6}">N</text>
  <circle cx="0" cy="0" r="3" fill="#d5e4f9"/></g>`:"";return`<svg viewBox="0 0 660 345" role="img" aria-label="Three inferred camera positions. Scott backs away from A to B. The color photograph C is taken between them and farther east.">
  ${B}${o.map(H=>D("base",H,E(H))).join("")}
  ${q}${D("vehicle",...u)}${D("vehicle",...c)}${c.map(H=>S(H,"vehicle")).join("")}
  ${D("staff",s,n,l)}${S(s,"tip")}${S(l,"tip")}
  ${t.mode==="cloth"?D("stripeEdge",...e.cloth.xyz)+S(M,"tip"):""}
  ${o.map(I).join("")}
  <path d="M28 317h${A}M28 311v12m${A} -12v12"/>
  <text x="${A+68}" y="323">1 m</text>
 </svg>`}function Qt(e,t){const a=e.scale,r={wheel:`Assume the tire contacts were ${a.baseM.toFixed(3)} m apart and the rover did not move. Shifting a single contact coordinate by 5 px gives an exposed staff of ${Pe(a.poleRange)} m.`,dish:`Assume the reflector spans three feet and its center and orientation stayed fixed. Removing the same rib from both views in turn gives ${Pe(a.dishRange,3)} m for the flag arm. This narrow range ignores possible movement and dimensional error.`,compact:"Use the 47 in unextended arm from the Apollo 11 drawing. Its extension on Apollo 15 is uncertain.",cloth:"Set the arm to the 61 in width of the Apollo 11 fabric. This would leave more pole exposed than the total length of the earlier staff. The assumptions conflict.",staff:"Subtract the estimated 51 cm penetration before hammering from the Apollo 11 staff length. This is an upper bound only if both missions used the same pole and that initial depth is accurate."};return`<div class="hadleyMetrics">${[["Arm",t.armM],["Exposed pole",t.poleM],["A to B",t.retreatM]].map(([i,s])=>`<div>${i}<strong>${me(Number(s))}</strong></div>`).join("")}</div>
  <p class="caption">INFERRED · Low confidence. ${r[t.id]}</p>`}function ea(e){const t=e.flag,{pairs:a,controls:r,ranges:i,post:s,reversed:n}=e.trials,o=a.map(l=>[l.indices.map(c=>le(e.views[c].id)).join(" + "),G(l.azimuth),G(l.elevation),L(l.testRms)]);return`<details id="hadleyFit"><summary>How strong is the crossbar fit?</summary>
 <p>DERIVED · First fit each camera to the horizon. Then find the positions of the three cameras, the hinge and the end of the crossbar from three marked points per photograph. Fix the foot at the origin and call the arm one unit long. Its bearing is ${G(t.azimuth)} clockwise from lunar north. The arm slopes down ${G(-t.elevation)}. The pole leans ${G(t.lean)} from vertical.</p>
 <p>The three points used to place the cameras have an on-image root mean square (RMS) residual of ${L(t.rmsPx)}. For the lower tie and the lower right corner of the blue panel, intersecting rays without changing those cameras gives ${L(t.testRms)} RMS. These residuals measure image agreement.</p>
 ${_(["Pair","Bearing","Elevation","Checks"],o,"Repeat the fit with each pair of photographs")}
 <p>DERIVED · Withholding one frame changes the bearing to between ${Pe(a.map(l=>l.azimuth))}°. Moving one input coordinate by 2 px in either direction gives ${Pe(i.azimuth)}° across ${e.trials.moved} fits. Calibration, terrain and identification errors can affect all three frames. These are sensitivity tests.</p>
 <p>INFERRED · The later ${s}° estimate comes from a secondary account of television after liftoff. Which end of the arm it starts from is uncertain. Reversing it to ${G(n.azimuth)} and refitting the cameras gives ${L(n.rmsPx)} RMS. The slider keeps the cameras fixed. Neither comparison establishes movement.</p>
 ${_(["Change","Bearing","Slope","RMS"],r.map(l=>[l.name,G(l.azimuth),G(l.elevation),L(l.rmsPx)]),"Sensitivity to focal length and assumed camera locations")}
 <p class="caption">The two focal tests set the focal length in grid intervals. Each position test shifts the terrain viewpoint before refitting. The final row uses the mapped pole and wheelbase scale below.</p>
 </details>`}function ta(e){const[t,a]=e.map.distanceBearing;return`<details><summary>Fit the mountains and compare the walk</summary>
 <p>DERIVED · The calibration crosses define two axes on the scan. We fit an affine grid, rejecting centers displaced at least 2.5 px in one pass. We then match selected sky edges to the terrain model, solving for heading, pitch, roll and focal length in grid intervals. Cyan traces the image and dashed gold traces the terrain.</p>
 ${_(["Frame","Crosses","Excluded","Grid RMS¹","Heading","Pitch","Roll","Focal"],e.views.map(r=>[le(r.id),r.sky.calibration.marks.length,r.sky.calibration.rejected.length,L(r.sky.calibration.looRMS),...r.sky.pose.slice(0,3).map(G),r.sky.pose[3].toFixed(3)]),"Terrain and grid calibration")}
 ${Ae("¹ Each retained cross is left out once. The terrain test withholds groups of "+e.blockPixels+" image columns. Adjacent samples share the same landscape. Low residuals cannot establish a precise camera location.")}
 ${_(["Frame","Columns","Ridge RMS","Route gap"],e.views.map(r=>[le(r.id),r.sky.held.n,L(r.sky.held.rmsPx),me(r.routeGapM)]),"Held sky errors and offsets")}
 <p>INFERRED · The terrain match starts at Scott’s reconstructed path, with a 1.2 m camera height. The last column compares this path with camera positions obtained by putting the pole ${t} m from Falcon at ${a}° and applying the wheelbase scale. Both assumptions are uncertain. We keep this discrepancy visible and leave the mapped walk unchanged.</p>
 ${_(["Frame","Camera E / N / U¹","Map E / S²","Route E / S²"],e.views.map(r=>[le(r.id),Yt(r.center),r.cameraES.map(ce).join(" / "),r.sky.location.offset.slice(0,2).map(ce).join(" / ")]),"Camera locations in two local reference systems")}
 ${Ae("¹ East, north and up from the flag foot, in crossbar lengths. ² East and south from the landing reference, in meters.")}
 ${N(f("Route estimates","./surface/a15.json"),f("Terrain reference","./mission/sites/a15/meta.json"),f("Calculations",ut))}
 </details>`}function aa(e){const t=e.cloth;return`<details><summary>Do the stripes line up the next day?</summary>
 <p>DERIVED · At the loose edge, we marked the heights of twelve stripe boundaries by eye. A brightness transition picks the horizontal position near a hand-drawn guide, using the red channel for the color image. The two monochrome views yield an RMS error of ${L(t.inputRms)} on those marks.</p>
 <p>Project them onto the color film without using its stripes. The twelve checks miss by ${L(t.colorRms)} RMS. The top four miss by ${L(t.upper)} and the lowest four by ${L(t.lower)}. The color frame still helps place that camera via the rigid flag controls. A similar prediction misses the lower tie by ${L(t.controlPx[0])} and blue panel corner by ${L(t.controlPx[1])}.</p>
 <p>Moving any one source coordinate by 2 px shifts the prediction by at most ${L(Math.max(...t.maxShift2px))}. Folded edges, uncertain stripe picks and systematic errors can matter together. These data cannot establish physical motion or recover individual folds.</p>
 ${_(["Boundary","12444","12447","11866"],t.xy[0].map((a,r)=>[r+1,...t.residual.map(i=>L(i[r]))]),"Stripe boundary residuals by frame")}
 </details>`}function ia(e){const{back:t,front:a}=e.common,r=e.scale,i=e.views.slice(1).flatMap(s=>{const n=s.dish;return[n.back,n.front].map((o,l)=>[le(s.id),l?"Front":"Back",G(o.offset),L(o.rmsPx),L(o.heldPx),Pe(o.range)+"°"])});return`<details><summary>Which side of the dish is visible?</summary>
 <p>DERIVED · We marked ten of the twelve rib ends on the rover’s television antenna. The other two are uncertain. A tilted circle can project to a similar oval in two orientations. Fit both without using Earth, then compare their upward axes to the modeled direction.</p>
 ${_(["Frame","Side","Offset","Fit RMS","Held RMS","Held offset"],i,"Two antenna tilts and rib sensitivity")}
 <p>For each held test we leave out one rib at a time. The front view fits 12447 slightly better, but points much farther from Earth. The back view fits 11866 better. Holding the antenna center, orientation and rib positions fixed between photographs gives ${L(t.rmsPx)} RMS from the back or ${L(a.rmsPx)} from the front. Leaving the same rib out of both images gives ${L(t.heldPx)} RMS for the back.</p>
 <p>INFERRED · We assume a circular rim with equally spaced ribs. A successful fit cannot establish signal strength, sight alignment or whether the rover moved between visits. The wheel rays intersect at ${r.crossing.map(G).join(" and ")}. A wheelbase estimate from these contacts is especially sensitive to small errors.</p>
 ${N(f("Compare Apollo 17","#id=a17-antenna&plate=21386&focus=dish"),f("Rover dimensions","./observations/sky/kit15-84.png"))}
 </details>`}function ra(e){const t=e.earthSizes;return`<details id="hadleyEarth"><summary>How big did Earth look from the Moon?</summary>
 <p>VERIFIED · Two NASA press kits say Earth spans half a degree. The third says two degrees. Both numbers describe a view from the lunar surface. Open the original pages below.</p>
 <figure class="hadleyEarth">
  <svg viewBox="0 0 450 186" role="img" aria-label="Gold rings show the press kit figures and blue disks show the model. Only the Apollo 17 figures nearly agree.">
   ${t.map((a,r)=>`<g transform="translate(${75+r*150} 77)">
    <circle class="ephem" r="${30*a.diameter}"/><circle class="kit" r="${30*a.kit.diameter}"/>
    <text y="93">Apollo ${a.m}</text></g>`).join("")}
  </svg><figcaption>Gold ring · press kit. Blue disk · Earth model.</figcaption>
 </figure>
 ${_(["Frame","Kit","Model","Range, km"],t.map(a=>[a.id,a.kit.diameter+"°",a.diameter.toFixed(3)+"°",Math.round(a.rangeKm).toLocaleString("en-US")]),"Published and calculated angular diameters")}
 <p>DERIVED · At each photograph’s estimated time, use the distance from the landing area to Earth’s center. Twice the arcsine of 6,378.137 km divided by that distance gives the angular diameter for a spherical Earth. The two-degree figure is the closer approximation. Earth need not appear in a photograph for this calculation.</p>
 <p>All three kits describe a three-foot dish. Apollo 16 also says 0.76 m. Three feet convert to 0.9144 m. Our Apollo 15 scale comparison uses the imperial figure.</p>
 ${N(...t.map(a=>f("Apollo "+a.m+" · PDF "+a.kit.page,a.kit.url)),f("Apollo 17 · Earth on film","#id=a17-flag"))}
 </details>`}function oa(e,t){const{i:a,mode:r,stripe:i,face:s}=t,n=e.views[a],o=e.flag,l=e.scale;if(r==="full")return["Camera heading",G(n.sky.pose[0]),"DERIVED · The terrain fit misses the withheld skyline by "+L(n.sky.held.rmsPx)+" RMS. Select Flag to turn the crossbar or Stripes to compare its fabric."];if(r==="flag"){const c=Xt(n.xy[2],tt(n,et(e,t.angle)));return["Tip residual",L(c),"DERIVED · All three photographs together put the arm at "+G(o.azimuth)+" clockwise from north. Turn it with the cameras fixed. The tip residual measures the gap to the mark on this photograph."]}if(r==="cloth")return[a===2?"Next-day miss":"Input residual",L(e.cloth.residual[a][i]),"DERIVED · The two black-and-white photographs predict boundary "+(i+1)+" in 11866 with a miss of "+L(e.cloth.residual[2][i])+". The lower stripes diverge more. The reason is uncertain."];if(r==="dish"&&n.dish){const c=n.dish[s];return[s==="forced"?"Fit residual":"From Earth",s==="forced"?L(c.rmsPx):G(c.offset),s==="forced"?"DERIVED · Aim exactly at Earth, refit the center and rotation, and compare the on-image RMS to "+L(n.dish.back.rmsPx)+" for the free back view.":"DERIVED · This direction is "+G(c.axis[0])+" clockwise from north and "+G(c.axis[1])+" above horizontal. It fits the ten marked ends to "+L(c.rmsPx)+" RMS. The image alone leaves two possible tilts."]}return["Wheelbase",me(l.baseM),"INFERRED · The same two tire contacts in both photographs would put the crossbar at "+me(l.scenarios[0].armM)+". Compare that with "+me(l.scenarios[1].armM)+" from the dish. Both require a stationary rover."]}const Le=(e,t,a,r)=>e&&/^\d{1,3}$/.test(e)&&+e>=t&&+e<=a?+e:r,He=(e,t,a,r)=>`<label for="${e}" class="wipeLabel">${t}<span id="${e}Value"></span></label>
 <input type="range" id="${e}" min="${a}" max="${r}" step="1">`;async function sa(e,t,a){const r=await fetch(ut);if(!r.ok)throw Error("No Hadley measurements");const i=await r.json(),s=t.plates;if(i.version!==1||i.views.length!==3||i.views.some((x,P)=>x.id!==s[P].id||x.sha256!==s[P].sha256||x.elapsed!==s[P].elapsed))throw Error("Hadley photographs do not match");if(!e.isConnected)return;const n=i.flag.azimuth;e.innerHTML=`<section class="surfaceSheet hadleyStudy">
  <div class="aotBar hadleyFilm" role="group" aria-label="Choose a photograph">
   ${s.map((x,P)=>`<button data-hframe="${le(x.id)}" aria-label="${F(x.id+" · "+x.caption)}"><span>${["A · Near","B · Wide","C · Color"][P]}</span>${le(x.id)}</button>`).join("")}
  </div>
  <div class="fieldTitle" id="hadleyTitle"></div>
  <div class="aotBar hadleyModes" role="group" aria-label="Choose a detail">
   ${st.map(([x,P])=>`<button data-hdetail="${x}">${P}</button>`).join("")}
  </div>
  <div class="hadleyView">
   <figure id="hadleyPhoto"></figure>
   <div class="hadleySide">
    <div id="hadleyValue" aria-live="polite"></div>
    <div class="hadleyActions">
     <button id="hadleyMarks" class="secondary">Hide marks</button>
     <button id="hadleyOpen" class="secondary" aria-controls="hadleyScene">Explore 3D</button>
    </div>
   </div>
  </div>
  <div id="hadleyBearing">
   ${He("armAngle","Arm bearing",0,359)}
   <div class="aotBar" role="group" aria-label="Try a direction for the arm">
    <button data-arm="fit">Fit · ${G(n)}</button><button data-arm="67">Later · 67°</button><button data-arm="247">Reverse · 247°</button>
   </div>
   ${Ae("INFERRED · The 67° value is a later, secondary interpretation of television after liftoff. Its convention is uncertain. These photographs predate liftoff.")}
  </div>
  <div id="hadleyBoundary">${He("stripeNumber","Stripe boundary",1,12)}</div>
  <div id="hadleyFace" class="aotBar" role="group" aria-label="Rover antenna orientation">
   <button data-hface="back">Back view</button><button data-hface="front">Front view</button><button data-hface="forced">Aim at Earth</button>
  </div>
  <p class="edgeResult" id="hadleyNote"></p>
  <div id="hadleyLinks"></div>
 </section>
 <details id="hadleyScene" class="hadleyStudy">
  <summary>Rotate the scene in 3D</summary>
  ${Ae("DERIVED · Drag to orbit or use the sliders. White marks the selected camera. Dotted lines show sight lines to one feature.")}
  <figure id="hadleyModel"></figure>
  <div class="hadleyAngles">
   <div>${He("hadleyTurn","Heading",0,359)}</div>
   <div>${He("hadleyLift","Elevation",0,90)}</div>
  </div>
  <div class="aotBar" role="group" aria-label="Choose a viewpoint">
   <button data-hangle="reset">Oblique</button><button data-hangle="plan">North up</button><button data-hangle="side">Side</button>
  </div>
  <label id="hadleySize">Scale from
   <select id="hadleyScale">${i.scale.scenarios.map(x=>`<option value="${x.id}">${ot[x.id]}</option>`).join("")}</select>
  </label>
  <div id="hadleyInterpret" aria-live="polite"></div>
  ${Ae("Gold · pole and arm. Violet · inferred dish rim and tire contacts. White · selected camera. A to B is the straight line between the first two camera positions. The pole length follows its lean.")}
  ${_(["Assumption","Arm","Pole","A to B"],i.scale.scenarios.map(x=>[ot[x.id],me(x.armM),me(x.poleM),me(x.retreatM)]),"Conditional dimensions from five assumed scales")}
 </details>
 ${ea(i)}${aa(i)}${ia(i)}${ra(i)}${ta(i)}
 <div id="hadleyCredits"></div>`;const o=x=>e.querySelector("#"+x),l=x=>o(x),c=x=>Array.from(e.querySelectorAll("button[data-"+x+"]")),d=c("hframe"),p=c("hdetail"),m=c("hface"),$=c("arm"),h=c("hangle"),w=l("armAngle"),y=l("stripeNumber"),T=l("hadleyTurn"),b=l("hadleyLift"),u=o("hadleyScale"),M=o("hadleyMarks"),E=o("hadleyScene"),k=o("hadleyModel"),v=e.dataset,R=(x,P)=>x.setAttribute("aria-pressed",String(P));let g,D=-1;function S(){if(!E.open)return;v.turn3=T.value,v.lift3=b.value,v.scale=u.value;const x=i.scale.scenarios.find(V=>V.id===u.value);o("hadleyTurnValue").textContent=T.value+"°",o("hadleyLiftValue").textContent=b.value+"°";for(const V of[T,b])V.setAttribute("aria-valuetext",V.value+" degrees");const P=+T.value==0&&+b.value==90?"plan":+T.value==90&&+b.value==0?"side":+T.value==110&&+b.value==29?"reset":"";for(const V of h)R(V,V.dataset.hangle===P);k.innerHTML=Zt(i,g,x,+T.value,+b.value),o("hadleyInterpret").dataset.scale!==x.id&&(o("hadleyInterpret").dataset.scale=x.id,o("hadleyInterpret").innerHTML=Qt(i,x))}function I(){const x=s.findIndex(z=>le(z.id)===v.plate),P=x<0?2:x,V=s[P];let q=st.find(([z])=>z===v.focus)?.[0]??"full";!P&&(q==="dish"||q==="wheel")&&(q="full");const H=v.aim==="front"||v.aim==="forced"?v.aim:"back",W=q==="flag"?Le(v.bearing,0,359,n):n;g={i:P,mode:q,face:H,angle:W,stripe:Le(v.stripe,1,12,11)-1,marks:v.marks!=="off"},v.plate=le(V.id),v.focus=q,v.marks=g.marks?"on":"off",q==="dish"?v.aim=H:delete v.aim,q==="flag"&&W!==n?v.bearing=String(W):delete v.bearing,q==="cloth"?v.stripe=String(g.stripe+1):delete v.stripe;for(const z of d)R(z,z.dataset.hframe===v.plate);for(const z of p)R(z,z.dataset.hdetail===q),z.disabled=!P&&(z.dataset.hdetail==="wheel"||z.dataset.hdetail==="dish"),z.title=z.disabled?"Choose frame B or C to see the rover.":"";for(const z of m)R(z,z.dataset.hface===H);for(const z of $)R(z,z.dataset.arm==="fit"?W===n:Number(z.dataset.arm)===W);o("hadleyFace").hidden=q!=="dish",o("hadleyBearing").hidden=q!=="flag",o("hadleyBoundary").hidden=q!=="cloth",w.value=String(Math.round(W)),w.setAttribute("aria-valuetext",G(W)+" clockwise from north"),o("armAngleValue").textContent=G(W),y.value=String(g.stripe+1),o("stripeNumberValue").textContent=y.value+" of 12",M.textContent=g.marks?"Hide marks":"Show marks",R(M,g.marks);const[Y,be,Re]=oa(i,g);o("hadleyValue").innerHTML=`<span>${Y}</span><strong>${be}</strong>`,o("hadleyNote").textContent=Re,o("hadleyPhoto").innerHTML=Kt(V,i,g),P!==D&&(D=P,o("hadleyTitle").innerHTML=`<strong>${F(V.id)}</strong><span>EVA ${P===2?3:2} · ≈ ${J(V.elapsed)}</span>`,o("hadleyLinks").innerHTML=N(f("Open scan",V.file),f("Photo record","./photos.html#id="+V.id),f("Walk · EVA "+(P===2?3:2),"./mission/walk.html#a15~eva="+(P===2?3:2)+"&t="+V.elapsed)),o("hadleyCredits").innerHTML=a(V)),S()}function C(){T.value=String(Le(v.turn3,0,359,110)),b.value=String(Le(v.lift3,0,90,29)),u.value=i.scale.scenarios.find(x=>x.id===v.scale)?.id??"dish",E.open=!!(v.turn3||v.lift3||v.scale),I()}E.ontoggle=()=>{if(E.open)S();else for(const x of["turn3","lift3","scale"])delete v[x]},o("hadleyOpen").onclick=()=>{E.open=!0,S(),E.querySelector("summary").focus({preventScroll:!0}),E.scrollIntoView({block:"start"})};for(const x of d)x.onclick=()=>{v.plate=x.dataset.hframe,I()};for(const x of p)x.onclick=()=>{v.focus=x.dataset.hdetail,I()};for(const x of m)x.onclick=()=>{v.aim=x.dataset.hface,I()};for(const x of $)x.onclick=()=>{v.bearing=x.dataset.arm,I()};for(const x of h)x.onclick=()=>{const P=x.dataset.hangle;T.value=P==="side"?"90":P==="plan"?"0":"110",b.value=P==="side"?"0":P==="plan"?"90":"29",S()};M.onclick=()=>{v.marks=v.marks==="off"?"on":"off",I()},y.oninput=()=>{v.stripe=y.value,I()},w.oninput=()=>{v.bearing=w.value,I()},T.oninput=b.oninput=u.onchange=S;let B=[0,0],A=[0,0];k.onpointerdown=x=>{x.isPrimary&&x.button===0&&(B=[x.clientX,x.clientY],A=[+T.value,+b.value],k.setPointerCapture(x.pointerId))},k.onpointermove=x=>{if(!k.hasPointerCapture(x.pointerId))return;const P=Math.round((x.clientX-B[0])*250/k.clientWidth);T.value=String(((A[0]+P)%360+360)%360),b.value=String(Math.round(A[1]+(x.clientY-B[1])*90/k.clientHeight)),S()},e.addEventListener("plate-settings",C),C()}const Va=Object.freeze(Object.defineProperty({__proto__:null,hadley:sa,hadleyPixel:tt},Symbol.toStringTag,{value:"Module"})),ft="./observations/attitudes.json",Q=Math.PI/180,O=(e,t=1)=>e.toFixed(t)+"°",ee=e=>e.toFixed(2),na=e=>Math.cos(e*Q)>0?"right":"left",nt=e=>Math.asin(Math.sin(e*Q))/Q,at=e=>e.map(([t,a])=>ee(t+.5)+","+ee(a+.5)).join(" "),la=(e,t)=>t.map((a,r)=>[e[0]+r,a]),je=e=>`<image href="${F(e.file)}" width="${e.width}" height="${e.height}"/>`,it=e=>`<polyline class="ridgeModel" points="${at(e)}"/>`,gt=(e,t)=>`<polyline class="ridgeRead" points="${at(la(e,t))}"/>`,ca=(e,t)=>`<div class="fieldTitle"><strong>${F(e)}</strong><span>${F(t)}</span></div>`,ye=e=>`<p class="caption">${F(e)}</p>`;function vt(e,t,a,r){const i=a*Q,s=r*Q,n=[Math.cos(s)*Math.sin(i),Math.cos(s)*Math.cos(i),Math.sin(s)],[o,l,c]=t.basis.map(([T,b,u])=>n[0]*T+n[1]*b+n[2]*u);if(c<=.05)return null;const[[d,p],[m,$],[h,w]]=e,y=t.pose[3]/c;return[h+y*(o*d+l*m),w+y*(o*p+l*$)]}function ze(e,t,a){const r=[],i=a.step,s=a.degrees.length,n=Math.round(t.pose[0]/i),o=Math.ceil(60/i);for(let l=(n-o)*4;l<=(n+o)*4;l++){const c=Math.floor(l/4),d=l/4-c,p=a.degrees[(s+c)%s]*(1-d)+a.degrees[(s+c+1)%s]*d,m=vt(e.matrix,t,l/4*i,p);m&&r.push(m)}return r}function da(e,t){const[a,r]=t,i=(p,m)=>[105+m*Math.sin(p*Q),103-m*Math.cos(p*Q)],s=(p,m)=>i(p,m).map(ee).join(" "),[n,o]=e.azimuth,[l,c]=[i(n,73),i(o,73)],d=[a,r].map((p,m)=>{const[$,h]=i(p.azimuth,p.distanceKm*4.5);return`<circle cx="${$}" cy="${h}" r="4.5" fill="${m?"#ffce70":"#c7e8ff"}"/>
   <text x="${$+9}" y="${h+3.5}">${F(p.name)}</text>`}).join("");return`<svg class="attCompass" viewBox="0 0 210 206" role="img" aria-label="Heading ${O(e.pose[0])}. North and South Massif catalog centers are at ${O(a.azimuth)} and ${O(r.azimuth)}.">
  <g class="rose">
   <path d="M105 32v142M34 103h142"/>
   <circle cx="105" cy="103" r="45"/><circle cx="105" cy="103" r="72"/>
   ${Array.from({length:36},(p,m)=>`<path d="M${s(m*10,68)}L${s(m*10,72)}"/>`).join("")}
  </g>
  <path class="wedge" d="M105 103L${l.join(" ")}A73 73 0 0 1 ${c.join(" ")}Z"/>
  <path d="M105 103L${s(e.pose[0],76)}" stroke="#ffd476" stroke-width="1.7"/>
  <circle cx="105" cy="103" r="3" fill="#f8f9fa"/>
  <g class="cardinal"><text x="105" y="21">N</text><text x="105" y="194">S</text>
  <text x="19" y="107">W</text><text x="191" y="107">E</text></g>
  ${d}</svg>`}function bt(e,t,a){const[r,i]=e,s=t*Q,n=Math.cos(s)*a,o=Math.sin(s)*a;return`<path class="ridgeModel" d="${`M${r-n} ${i-o}l${n*2} ${o*2}m${-.38*n+.25*o} ${-.38*o-.25*n}l${.38*n-.25*o} ${.38*o+.25*n}l${-.38*n-.25*o} ${-.38*o+.25*n}`}"/>`}function ha(e,t){const a=e.shadow,[r,i]=a.window,s=i-r,[n,o]=a.center,l=`${r-s*.28} ${o-.66*s} ${s*1.56} ${s*1.36}`,c=na(t.shadow);return`<figure class="castDetail"><svg viewBox="${l}" role="img" aria-label="Dark trace at pole base. The modeled shadow points ${c}.">
  ${je(e)}
  <polyline class="ridgeRead" points="${at(a.samples)}"/>
  ${bt([n,o+.37*s],t.shadow,.5*s)}
 </svg><figcaption>At the base of the flagstaff</figcaption></figure>
 <div><p>DERIVED · The dark line extends to the right, about ${O(-a.angle)} above the image horizontal.</p>
 <p>The Sun and this camera orientation predict a level-ground shadow pointing <b>${c}</b>, ${O(Math.abs(nt(t.shadow)))} ${nt(t.shadow)<0?"above":"below"} horizontal.</p></div>`}function pa(e,t,a){const r=e.scans[t],i=r.fits[a],s=[Math.atan2(e.sun[0],e.sun[1])/Q,Math.asin(e.sun[2])/Q],n=e.scans[0].fits.best.locationTests.map(c=>c.pose[0]),o=e.scans[0].fits.best.nominal,l=e.scans.flatMap((c,d)=>[c.fits.best,c.fits.north].map((p,m)=>[d?"JPEG":"WebP",m?"North":"Best",ee(p.held.rmsPx),O(p.pose[0],2),p.held.n,O(p.held.rmsDegree,3),ee(p.held.maxPx)]));return`<p>DERIVED · We measured the ridge in three unobstructed stretches, then tried headings every half degree. In each of 24 sectors we refined one camera pose. The northern comparison uses the best result within 45° of north. Other solutions may exist.</p>
  ${_(["Copy","Search","RMS px","Heading","Columns","RMS °","Max px"],l,"Heading and withheld skyline residuals")}
  <p>The colored lines use all measurements. For the accuracy test we split the photograph into bands ${r.blockPixels} pixels wide and left every third band out of the fit. Repeating this three times tests every column once. The error is the root mean square (RMS) of the gaps between measured rays and terrain at the same bearing. Nearby columns share errors.</p>
  <p>INFERRED · Pitch and roll are limited to ±26°. We allowed 5.7 to 6.9 calibration grid intervals for focal length. The axis passes through the center mark. The tests treat the scans as flat pinhole projections.</p>
  <p>DERIVED · This copy has ${r.grid.marks.length} usable crosses. Predicting each from the others gives ${ee(r.grid.looRMS)} px RMS. The selected fit has pitch ${O(i.pose[1],2)}, roll ${O(i.pose[2],2)} and focal length ${i.pose[3].toFixed(3)} grid intervals. The northern fits reach the upper focal limit. Holding the first copy to six intervals and refitting near the best solution gives ${O(o.pose[0])} with ${O(o.rmsDegree,3)} RMS on the training measurements.</p>
  <p>INFERRED · The camera sits 1.2 m above the ground at the interpolated traverse cue, ${ee(-e.location.offset[0])} m west and ${ee(-e.location.offset[1])} m north of the landing-site reference. Moving 15 m in each cardinal direction or 0.5 m vertically and refitting nearby gives headings from ${O(Math.min(...n),2)} to ${O(Math.max(...n),2)} for the first copy. This range is a sensitivity test.</p>
  <p>DERIVED · The skyline uses elevations sampled out to 54 km every 0.25° of bearing with lunar curvature. The clock gives a Sun at azimuth ${O(s[0])}, elevation ${O(s[1])}. We measured the darkest pixels in ${r.shadow.samples.length} adjacent columns near the pole foot. The shadow test projects the horizontal direction away from the Sun. Uneven ground, shadow blur and pole tilt affect the angle.</p>
  <p>DERIVED · From the landing site, the catalog centers lie at ${e.names.map(c=>F(c.name)+" "+O(c.azimuth)+" ("+ee(c.distanceKm)+" km)").join(" and ")}. The crest we see can be nearer than the center.</p>
  ${N(f("Traverse",e.location.source),f("Flight model",e.trajectory),f("Camera results",ft),...e.names.map(c=>f(c.name,c.url)))}
  ${N(...e.terrain.sources.map(c=>f(c.split("/").at(-1),c)))}`}function ma(e,t){const[a,r]=e.window,i=Math.min(...e.trace),s=r-a,[n,o]=e.sensitivity.rmsRange,l=e.id.slice(-5),c=Math.max(88,Math.max(...e.trace)-i+52),d=Math.max(s+16,c*1.22);return`<figure><svg viewBox="${[(a+r-d)*.5,Math.min(i-32,e.height-c),d,c].join(" ")}" role="img" aria-label="${e.id} ridge detail, ${e.ridge.n} measured columns">
   ${je(e)}${it(ze(e,e,t))}${gt(e.window,e.trace)}
  </svg>
  <figcaption>${l} · ${O(e.pose[0])} · ${ee(e.ridge.rmsPx)} px RMS</figcaption>
  <p>${e.ridge.n} columns give ${O(e.ridge.rmsDegree,3)} RMS. The ${e.sensitivity.n} threshold combinations span ${O(n,3)} to ${O(o,3)}.</p>
  ${f("See frame "+l,"#id=a17-flag&plate="+l,"txt")}
 </figure>`}function ua(e,t){const a=e,[r,i]=a.center,[s,n]=a.window,o=Math.max(0,Math.min(...a.trace)-22);return`<svg viewBox="0 0 ${a.width} ${a.height}" role="img" aria-label="Earth and the small measured ridge in ${a.id}">
  ${je(a)}
  <circle cx="${r+.5}" cy="${i+.5}" r="96" class="ridgeRead"/>
  ${bt([r+Math.cos(a.litAngle*Q)*170,i+Math.sin(a.litAngle*Q)*170],a.litAngle,50)}
  ${it(ze(a,a,t))}
  <rect x="${s-12}" y="${o}" width="${n-s+24}" height="${a.height-o-1}" class="ridgeRead"/>
  </svg>`}async function fa(e,t,a){const r=await fetch(ft);if(!r.ok)throw Error("Camera comparisons unavailable");const i=await r.json(),s=t.plates[0];if(!e.isConnected)return;if(i.version!==1||i.id!==s.id||s.sha256!==i.scans[0].sha256||i.other.sha256!==i.scans[1].sha256)throw Error("Camera scan mismatch");const n=e.dataset;e.innerHTML=`<section class="surfaceSheet" id="mountain">
  <div class="aotBar" role="group" aria-label="Camera direction">
   <button data-facing="best">Best match</button><button data-facing="north">Test north</button>
  </div>
  <div id="angleHead"></div>
  <div class="azPair">
   <figure id="angleView"></figure>
   <div class="azInfo"><div id="angleCompass"></div><div id="angleError" aria-live="polite"></div></div>
  </div>
  <div class="azActions"><button class="secondary" id="hideSky">Skyline overlay</button>
   <label>Scan <select aria-label="Scan version" id="angleCopy">
    <option value="field">WebP · ${i.scans[0].width} px</option><option value="jpeg">JPEG · ${i.scans[1].width} px</option>
   </select></label></div>
  <div id="azWords"></div>
  <details id="ridgeCut"><summary>Inspect the ridge</summary>
   <div class="aotBar" role="group" aria-label="Skyline detail">
    <button data-slice="left">Left</button><button data-slice="middle">Middle</button><button data-slice="right">Right</button>
   </div>
   <figure id="azDetail"></figure>
  </details>
  <details id="solarCheck"><summary>Follow the flagpole’s shadow</summary>
   <div class="solarPair" id="castRay"></div>
   ${ye("INFERRED · We interpret this line as the shadow of the pole. The arrow below it uses the Sun direction and fitted camera, independent of the line measurement.")}
  </details>
  <details id="angleMethod"><summary>How reliable is the fit?</summary><div id="fitChecks"></div></details>
  <div id="angleLinks"></div>
 </section>
 <details id="flagPair"><summary>Triangulate the flag and rover</summary>
  <div id="baselineLab"></div>
 </details>
 <details id="nearEarth"><summary>Can Earth tell us where the camera pointed?</summary>
  <p>DERIVED · AS17-134-20384 and 20387 include Earth. Its center gives one direction. The lit side points toward the Sun. Together they let us estimate where each camera was aimed, without fitting either skyline.</p>
  <div id="azPortraits"></div>
 </details>
 ${a}
 <details id="alternateCredit"><summary>Second copy · NASA JPEG</summary>
  <p>${F(i.other.credit)} · ${F(i.other.method)} ${F(i.other.rightsLabel)} · ${F(i.other.rights)}</p>
  <p>The two copies show the same film exposure. They may share earlier processing.</p>
  ${N(f("NASA Science",i.other.source),f("Mirror",i.other.mirror),f("Credits",i.other.citation))}
  ${ye("SHA-256")}<code>${F(i.other.sha256)}</code>
 </details>`;const o=R=>e.querySelector("#"+R),l=o("angleCopy"),c=o("nearEarth"),d=o("flagPair"),p=o("baselineLab");let m=!1,$;async function h(R=!1){if(!(!d.open||m)){m=!0;try{if(!$){p.innerHTML='<p role="status">Opening both camera views…</p>';const{baseline:g}=await dt(async()=>{const{baseline:D}=await Promise.resolve().then(()=>Wt);return{baseline:D}},void 0,import.meta.url);p.isConnected&&($=await g(p,n,i.scans[0].sha256))}if(!d.open||!p.isConnected)return;$?.(),R&&(d.querySelector("#pairPad[open]")??d.querySelector("#pairLander[open]")??d).scrollIntoView({block:"start"})}catch{if(!p.isConnected)return;p.innerHTML=ye("Two-camera measurements unavailable. Reconnect or open the research pack.")+'<button class="secondary">Retry comparison</button>',p.querySelector("button").onclick=()=>{h()}}finally{m=!1}}}const w=o("solarCheck"),y=o("ridgeCut"),T=o("hideSky"),b=e.querySelectorAll("button[data-facing]"),u=e.querySelectorAll("button[data-slice]"),M=["left","middle","right"];function E(){const R=l.value==="jpeg"?1:0,g=i.scans[R],D=n.facing==="north"?"north":"best",S=g.fits[D],I=n.marks!=="off";n.marks=I?"on":"off",n.facing=D,n.copy=l.value;const C=Math.max(0,M.indexOf(n.slice??"")),B=g.windows[C],A=g.traces[C];for(const $e of b)$e.setAttribute("aria-pressed",String($e.dataset.facing===D));for(const[$e,We]of Array.from(u).entries())We.setAttribute("aria-pressed",String($e===C));T.setAttribute("aria-pressed",String(I));const x=D==="north"?"Northern fit":"Southwest fit",P=F(s.alt+" "+x+".");o("angleHead").innerHTML=ca(s.id,J(s.elapsed+9600)+" GET");const V=it(ze(g,S,i.terrain)),q=g.windows.map(($e,We)=>gt($e,g.traces[We])).join(""),H=I?V+q:"",W='<figcaption class="azKey"><span>Measured edge</span><span>Model</span></figcaption>';o("angleView").innerHTML=`<svg viewBox="0 0 ${g.width} ${g.height}" role="img" aria-label="${P}">
   ${je(g)}${H}
   ${w.open?`<circle cx="${g.shadow.center[0]}" cy="${g.shadow.center[1]}" r="48" class="ridgeRead"/>`:""}
  </svg>${I?W:"<figcaption>NASA · AS17-134-20386</figcaption>"}`,o("angleCompass").innerHTML=da(S,i.names),o("angleError").innerHTML=`<dl class="plateStats">
   <div><dt>Heading</dt><dd>${O(S.pose[0])}</dd></div>
   <div><dt>Test error</dt><dd>${ee(S.held.rmsPx)} px</dd></div></dl>`,o("azWords").innerHTML=`<p class="edgeResult">DERIVED · ${D==="best"?"The ridge lines up toward South Massif. The visible crest in the model lies about 11–12 km away. The flag and astronaut hide parts of the skyline.":"This is the closest fit we found within 45° of north. It misses the ridge by much more than the southwest view. Look at the edges of the photograph."}</p>
   ${ye("The wedge spans the measured ridge. Dots mark the mountain centers. We tested all "+S.held.n+" measured columns by leaving each one out of the fit once. A smaller error means a closer match.")}`;const Y=B[1]-B[0]+26,be=Math.max(Y*.56,Math.max(...A)-Math.min(...A)+146),Re=(Math.min(...A)+Math.max(...A)-be)/2,z=[Math.min(Math.max(0,B[0]-13),g.width-Y),Re,Y,be].join(" ");o("azDetail").innerHTML=`<svg viewBox="${z}" role="img" aria-label="Ridge detail · ${M[C]} · ${x}">
   ${je(g)}${V}${q}
  </svg>${W}${ye("The measured segments stop at obstructions. The model continues behind them.")}`,o("castRay").innerHTML=ha(g,S),o("fitChecks").innerHTML=pa(i,R,D),o("angleLinks").innerHTML=N(f("Open scan · "+g.width+" × "+g.height,g.file),f("Photo record","./photos.html#id="+s.id),f("Other portraits","#id=a17-flag"),f("Follow a reflected ray","#id=a17-flag&mirror=20386"))}function k(){!c.open||o("azPortraits").childElementCount||(o("azPortraits").innerHTML=`<div class="plateTwin">${i.portraits.map(R=>ua(R,i.terrain)).join("")}</div>
   ${ye("Arrows indicate the illuminated side of Earth. The boxes mark exposed parts of the ridge.")}
   <div class="plateTwin">${i.portraits.map(R=>ma(R,i.terrain)).join("")}</div>
   <p>INFERRED · The test uses the first scan’s recovered focal scale from 20386. A change in focus between frames can shift these estimates. The ridge fragments are too short to fix camera attitude on their own.</p>
   <p>DERIVED · We fit the center at gray level 75. Within 50–89% of the disk radius, the average direction of samples at least as bright as 90 gives the angle to the illuminated side. Six edge levels and three brightness cutoffs test sensitivity. The model and photograph differ most on 20387.</p>`)}function v(){l.value=n.copy==="jpeg"?"jpeg":"field",y.open=M.includes(n.slice??""),w.open=n.cast==="on",c.open=n.near==="on",d.open=n.pair==="on",E(),k(),d.open&&h(!0)}for(const R of b)R.onclick=()=>{n.facing=R.dataset.facing,E()};for(const R of u)R.onclick=()=>{n.slice=R.dataset.slice,E()};l.onchange=E,T.onclick=()=>{n.marks=n.marks==="on"?"off":"on",E()},w.ontoggle=()=>{w.open?n.cast="on":delete n.cast,E()},y.ontoggle=()=>{y.open?M.includes(n.slice??"")||(n.slice="left"):delete n.slice,E()},c.ontoggle=()=>{c.open?n.near="on":delete n.near,k()},d.ontoggle=()=>{if(d.open){if(n.pair==="on")return;n.pair="on",h()}else for(const R of["pair","turn3","lift3","mark","crops","lander","predict","pad","tilt"])delete n[R]},e.addEventListener("plate-settings",v),v()}const La=Object.freeze(Object.defineProperty({__proto__:null,project:vt,renderAttitudes:fa,silhouette:ze},Symbol.toStringTag,{value:"Module"})),$t="./observations/reflections.json",yt="./observations/attitudes.json",ve=Math.PI/180,ue=e=>e.toFixed(2),pe=e=>e.toFixed(2)+"°",Ce=e=>(e%360+360)%360,we=e=>Ce(e+.05)<.1?"0.0°":Ce(e).toFixed(1)+"°",wt=e=>ue(e)+" m",he=e=>(e*100).toFixed(1)+" cm",ga=e=>`<p class="caption">${F(e)}</p>`,va=e=>J(e.plate.elapsed+9600),te=e=>e.plate.id.slice(-5),Me=([e,t,a])=>{const r=Math.hypot(e,t,a);return[e/r,t/r,a/r]},re=(e,t,a=1)=>[e[0]+a*t[0],e[1]+a*t[1],e[2]+a*t[2]],Ee=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ba=(e,t)=>{const a=e*ve,r=t*ve;return[Math.cos(r)*Math.sin(a),Math.cos(r)*Math.cos(a),Math.sin(r)]},Ne=e=>e.map(([t,a])=>ue(t)+" "+ue(a)).join("L"),lt=e=>[e[0]+.5,e[1]+.5],$a=(e,t,a)=>Math.max(t,Math.min(a,e)),ya=(e,t,a,r)=>e&&/^\d{1,3}$/.test(e)&&Number(e)>=t&&Number(e)<=a?Number(e):r;function xt(e,t){const a=e.scans[0],r=e.portraits.find(i=>i.sha256===t.plate.sha256)??{...a,...a.fits.best};if(r.sha256!==t.plate.sha256)throw Error("No matching calibration");return r}function Mt(e,t){const[[a,r],[i,s],[n,o]]=e.matrix,[l,c,d]=e.basis,p=e.pose[3],m=(a*s-r*i)*p,$=([u,M])=>{const E=((u-n)*s-(M-o)*i)/m,k=((M-o)*a-(u-n)*r)/m;return Me(re(re(d,l,E),c,k))},h=u=>{const M=p/Ee(d,u),E=Ee(l,u)*M,k=Ee(c,u)*M;return[n+E*a+k*i,o+E*r+k*s]},w=t.axis,y=t.radiusFraction;return{ray:$,pixel:h,spot:u=>{let M=w;for(let E=0;E<9;E++)M=Me(re(w,Me(re(u,M,-1)),y));return h(M)},outgoing:u=>{const M=$(u),E=Ee(M,w),k=E*E+y*y-1;if(k<=0||E<0)return null;const v=re([0,0,0],M,E-Math.sqrt(k)),R=Me(re(v,w,-1)),g=Me(re(M,R,-2*Ee(M,R)));return{hit:v,reflected:g}}}}function Et(e,t){const a=Ce(t)/e.step,r=Math.floor(a)%e.degrees.length,i=a-Math.floor(a);return{el:e.degrees[r]*(1-i)+e.degrees[(r+1)%e.degrees.length]*i,distance:e.rangeM[Math.round(a)%e.degrees.length]}}function kt(e,t,a){return t.trace.map((r,i)=>{const s=[t.config.area[0]+i,r],{reflected:n}=a.outgoing(s),o=Math.atan2(n[0],n[1])/ve,l=Et(e,o);return{xy:s,bearing:o,el:Math.asin(n[2])/ve,model:l.el,distance:l.distance}})}function Tt(e){const t=Math.floor(Math.min(...e.map(n=>n.bearing)))-4,a=Math.ceil(Math.max(...e.map(n=>n.bearing)))+4,r=20,i=0,s=400;return{left:t,right:a,width:s,height:Math.round(s*(r-i)/(a-t)),upper:r,lower:i}}const Ye=({left:e,right:t,upper:a,lower:r,width:i,height:s},n,o)=>[i*(n-e)/(t-e),s*(a-o)/(a-r)];function Rt({left:e,right:t,upper:a,lower:r,width:i,height:s},n){const l=Math.ceil(i/4)+1,c=Math.ceil(s/4)+1,d=new Float64Array(l*c*2);for(let p=0;p<c;p++)for(let m=0;m<l;m++){const $=e+(t-e)*(4*m+.5)/i,h=a+(r-a)*(4*p+.5)/s;d.set(n.spot(ba($,h)),2*(l*p+m))}return(p,m)=>{const $=p/4,h=m/4,w=Math.floor($),y=Math.floor(h),T=$-w,b=h-y,u=2*(y*l+w),M=u+l*2,E=k=>(d[u+k]*(1-T)+d[u+k+2]*T)*(1-b)+(d[M+k]*(1-T)+d[M+k+2]*T)*b;return[E(0),E(1)]}}function St(e,t,a,r){const{width:i,height:s}=e,[n,o,l,c]=r,d=Rt(e,t),p=new Uint8ClampedArray(i*s*4);for(let m=0;m<s;m++)for(let $=0;$<i;$++){const[h,w]=d($,m),y=Math.floor(h)-n,T=Math.floor(w)-o;if(y<0||y+1>=l||T<0||T+1>=c)continue;const b=h-n-y,u=w-o-T,M=(m*i+$)*4;for(let E=0;E<3;E++){const k=4*(T*l+y)+E;p[M+E]=(a[k]*(1-b)+a[k+4]*b)*(1-u)+(a[k+l*4]*(1-b)+a[k+l*4+4]*b)*u}p[M+3]=255}return p}function wa(e,t){const a=new Image;return a.src=e.file,a.decode().then(()=>{const[r,i,s,n]=t;if(a.naturalWidth!==e.width||a.naturalHeight!==e.height)throw Error("Unexpected image size");const o=document.createElement("canvas");o.width=s,o.height=n;const l=o.getContext("2d");return l.drawImage(a,r,i,s,n,0,0,s,n),l.getImageData(0,0,s,n).data})}async function ct(e){const t=await fetch(e);if(!t.ok)throw Error("File unavailable");return t.json()}async function xa(e,t){const[a,r]=await Promise.all([ct($t),ct(yt)]);if(a.version!==1||r.version!==1||a.views.length!==3||r.terrain.degrees.length!==1440)throw Error("Missing measurements");const i=new Map;return()=>Da(e,t,a,r,i)}function Ma(e,t){const[a,r,i]=[e.camera.cameraENU,e.geometry.centerENU,t.cornerENU],s=e.geometry.hitENU,n=re(s,e.geometry.sourceENU,e.geometry.segmentM),o=([p,m])=>[38+85*p,210-85*m],l=(p,m,$,h)=>{const[w,y]=o(p);return`<circle cx="${w}" cy="${y}" r="5"/><text x="${w+$}" y="${y+h}">${m}</text>`},[c,d]=o(r);return`<svg class="raySketch" viewBox="0 0 470 340" role="img"
   aria-label="Top view of the ray from the free end of the flag to the mirror and the camera. North up.">
  <path class="rayGrid" d="M38 19v294M123 19v294M208 19v294M293 19v294M378 19v294M20 40h430M20 125h430M20 210h430M20 295h430"/>
  <path d="M38 210L${o(i).join(" ")}" class="flagLine"/>
  <circle cx="${c}" cy="${d}" r="${e.geometry.radiusM*85}" class="ball"/>
  <path d="M${Ne([o(n),o(s),o(a)])}" class="pathLine"/>
  <g class="rayNote">
   ${l([0,0,0],"Pole",0,-16)}${l(i,"Tip",-11,-18)}${l(a,"Camera",-16,-20)}
   ${l(r,"Mirror",42,29)}
   <text x="44" y="64">N</text><path d="M44 125V77l-6 10 6 -10 6 10" class="rule"/>
   <path d="M333 288v7h85v-7" class="rule"/><text x="375" y="320">1 m</text>
  </g>
 </svg>`}function Ea(e,t,a){const r=Math.acos($a(Ee(e,t),-1,1)),i=Math.sin(r),s=Math.cos(r),n=Math.min(156/i,134/s),o=i*n,l=s*n,c=(m,$)=>{const h=220-m*o,w=196-Math.abs(m)*l;return`M${h-12*i-7*s} ${w-12*$*s+7*$*i}L${h} ${w}l${-12*i+7*s} ${-12*$*s-7*$*i}`},d=(m,$,h)=>[220+m*$*i,196-h*$*s],p=pe(r/ve);return`<svg class="raySketch" viewBox="0 0 440 275" role="img" aria-label="${a} ray reflected through equal angles of ${p} to the normal.">
  <circle class="ball" cx="220" cy="374" r="178"/>
  <path class="rule" d="M220 38V245" stroke-dasharray="4 5"/>
  <path class="pathLine" d="M${Ne([d(-1,n,1),[220,196],d(1,n,1)])}
   ${c(.63,1)}${c(-.64,-1)}"/>
  <path class="flagLine" d="M${d(-1,50,1).join(" ")}A50 50 0 0 1 ${d(1,50,1).join(" ")}"/>
  <g class="rayNote">
   <circle cx="220" cy="196" r="5"/>
   <text x="220" y="26">Normal</text>
   <text x="${Math.min(146,220-o)}" y="${183-l}">${a}</text>
   <text x="${Math.max(294,220+o)}" y="${183-l}">Camera</text>
   <text x="154" y="244">${p}</text>
   <text x="286" y="244">${p}</text>
  </g>
 </svg>`}function ka(e,t){const a=e.plate,r=e.highlight,i=t.map(n=>lt(n.xy)),s=(n,o)=>`<circle class="${n}" cx="${o[0]+.5}" cy="${o[1]+.5}" r="7"/>`;return`<svg viewBox="${e.config.crop.join(" ")}" role="img" aria-label="Curved skyline and flag tip in ${a.id}. The open white ring shows a predicted solar glint.">
  <image href="${F(a.file)}" width="${a.width}" height="${a.height}"/>
  <g class="glassMarks">
   <path d="M${Ne(i)}" class="ridgeLine"/>
   ${s("predictedSun",r.prediction)}
   ${r.maxXY?s("observedSun",r.maxXY):""}
   <path class="flagLine" d="M${lt(e.config.tip).join(" ")}m0 -7 7 7 -7 7 -7 -7Z"/>
   <circle class="rayPick" id="spotPick" r="5"/>
  </g>
 </svg>`}function Ta(e,t,a,r){const i=a.map(o=>Ye(e,o.bearing,o.el)),s=Array.from({length:201},(o,l)=>{const c=e.left+(e.right-e.left)*l/200;return Ye(e,c,Et(r,c).el)}),n=`<svg viewBox="0 0 ${e.width} ${e.height}" role="img" aria-label="Terrain trace and measured reflection, reprojected in order of increasing bearing.">
   <g class="glassMarks">
    <path class="prediction" d="M${Ne(s)}"/>
    <path class="ridgeLine" d="M${Ne(i)}"/>
    <line id="skyColumn" class="rayPick" y1="0" y2="${e.height}"/>
   </g>
  </svg>`;return`<div class="reflectionBand" id="mirrorStrip">
  <canvas width="${e.width}" height="${e.height}" aria-label="Estimated angular view from the curved reflection in ${t.plate.id}"></canvas>
  ${n}
 </div>
 <div class="rimTicks"><span>${Ce(e.left)}°</span><span class="northTick" style="left:${100*-e.left/(e.right-e.left)}%">N</span><span>${Ce(e.right)}°</span></div>`}function Ra(e,t){const a=te(t),r=t.fit.terrain.testDeg,i=e.views.map(s=>[te(s),...[s.fit.terrain,s.fit.turned,s.fit.level].map(n=>pe(n.testDeg)+(n.atBoundary?"*":""))]);return`<p>DERIVED · In ${a}, we fit the sphere to ${t.trace.length} columns. The elevation error is ${pe(t.fit.terrain.fitDeg)} RMS on the full arc and ${pe(r)} when we test omitted columns.</p>
  ${_(["Frame","Terrain","Rotated","Flat"],i,"Skyline elevation errors on omitted columns")}
  <p>INFERRED · The terrain comes from the Apollo 17 landing area. The rotated test turns its skyline by 180°. The flat test fits a single elevation from 0° to 20°. We refit the sphere for each test. A star means the full fit reached a search limit. Wider bounds could change the ranking.</p>
  <p>DERIVED · We use the strongest rise in brightness in each column of a selected window and refine it between pixels. Each solve uses ${e.starts} starting points, with center coordinates within 45 px of a hand estimate. The angular radius range in this frame is ${t.config.limits.join("–")}°. Each test omits every third group of ${e.step} columns. We rotate the omitted group through all three positions.</p>
  <p>INFERRED · Nearby samples share film blur and processing. We inspected these windows while developing the model. The errors measure consistency and cannot prove which ridge was reflected. In particular, 20384 has too short a clear arc to distinguish the terrain well.</p>`}function Sa(e,t){const a=t.geometry,r=e.comparison.separationM,i=te(t)==="20386"?"The camera comes from the earlier two-image triangulation. It uses the same three flag points.":"Earth and the direction of sunlight set the camera attitude. To estimate where the camera stood, we use the flag outside the visor. The free corner and "+(te(t)==="20384"?"hinge":"seam where the stars meet the stripes")+" constrain the position.";return`<p>INFERRED · Look for a pale dot at the tip of the flag in each visor. Assuming it is the free end of the crossbar, we can estimate the size of the reflector.</p>
  <figure>${Ma(t,e)}<figcaption>From above · height omitted · north up</figcaption></figure>
  <p>DERIVED · The reflected ray and the reference tip come within ${he(a.gapM)} at the fitted scale. That small gap comes from fitting the tip itself. The camera is ${wt(a.rangeM)} from the fitted center. The implied radius is ${he(a.radiusM)}.</p>
  <p>INFERRED · ${i} The reference crossbar spans ${ue(e.spanM)} m under the assumed 61 in flag width. All linear results scale with that assumption.</p>
  ${_(["Frame","Camera from pole · m","Flag RMS","Radius"],e.views.map(s=>[te(s),s.camera.cameraENU.map(ue).join(", "),ue(s.camera.rmsPx)+" px",he(s.geometry.radiusM)]),"East, north and up from the foot of the pole, flag projection error and assumed reflector radius")}
  <p>DERIVED · Camera positions are east, north and up from the pole foot. The flag error measures image residuals on the fitting points. The two Cernan fits put the mirror centers ${he(r)} apart. The Replay index places these frames ${e.comparison.seconds} s apart. Shutter times are uncertain.</p>
  <p>DERIVED · Moving one tip coordinate by ±2 px at a time gives radii from ${he(a.perturbM.radius[0])} to ${he(a.perturbM.radius[1])} on this image.</p>
  <p>INFERRED · The test cannot recover the visor’s true shape, confirm the suit dimensions or measure crew motion. Refraction, overlapping surfaces, folds in the flag and scan distortion remain unresolved.</p>
  ${N(f("Triangulate the flag","#id=a17-salute&pair=on&mark=corner"),f("Camera orientation","#id=a17-salute&near=on"))}`}function Da(e,t,a,r,i){e.innerHTML=`<div class="aotBar" id="mirrorFrames" role="group" aria-label="Photograph">
  ${a.views.map(u=>`<button data-mirror="${te(u)}">${te(u)}<br><span>${F(u.plate.subject.split(" ").at(-1))}</span></button>`).join("")}
 </div>
 <div id="mirrorSummary" aria-live="polite"></div>
 <div class="reflectionViews">
  <figure id="visorRaw"></figure>
  <figure id="visorStrip"></figure>
 </div>
 <div class="fieldControls">
  <label for="mirrorRay">Follow the ridge <span id="rayNumber"></span></label>
  <input type="range" id="mirrorRay" min="1" step="1">
  <button id="mirrorMarks" class="secondary">Overlay</button>
 </div>
 <div id="mirrorRead" aria-live="polite"></div>
 <div class="aotBar" id="rayChoice" role="group" aria-label="Trace a light path">
  <button data-path="ridge">Ridge</button>
  <button data-path="sun">Sun</button>
  <button data-path="tip">Flag tip</button>
 </div>
 <div class="reflectionViews" id="mirrorPaths">
  <figure id="bounceView"></figure>
  <div id="bounceText"></div>
 </div>
 <p class="caption" id="stripError" role="status" hidden>Unable to sample the scan. The recorded trace and measurements remain available.</p>
 <details id="mirrorTest"><summary>Can we tell one ridge from another?</summary><div id="mirrorScores"></div></details>
 <details id="mirrorSpace"><summary>Where were the camera and visor?</summary><div id="mirrorMap"></div></details>
 <details id="mirrorMethod"><summary>Optics and sources</summary><div id="mirrorSources"></div></details>`;const s=u=>e.querySelector("#"+u),n=e.querySelectorAll("[data-mirror]"),o=e.querySelectorAll("[data-path]"),l=s("mirrorRay"),c=s("mirrorMarks");let d,p,m,$,h=0;function w(){const u=t.rings!=="off";e.classList.toggle("clearGlass",!u),c.setAttribute("aria-pressed",String(u))}function y(){const u=l.valueAsNumber-1,M=m[u],E=te(d);t.ray=l.value;const k=t.bounce=["tip","sun"].includes(t.bounce??"")?t.bounce:"ridge";o.forEach(x=>x.setAttribute("aria-pressed",String(k===x.dataset.path))),s("rayNumber").textContent=u+1+" / "+m.length,l.setAttribute("aria-valuetext","Column "+(u+1)+" of "+m.length+", bearing "+we(M.bearing));const v=d.highlight,R=k==="ridge"?M.xy:k==="tip"?d.config.tip:v.prediction,g=s("spotPick");g.setAttribute("cx",String(R[0]+.5)),g.setAttribute("cy",String(R[1]+.5));const D=s("skyColumn"),S=String(Ye($,M.bearing,0)[0]);D.setAttribute("x1",S),D.setAttribute("x2",S),D.style.display=k==="ridge"?"":"none";const I=p.outgoing(R),C=Me(re(I.hit,d.axis,-1)),B=k==="ridge"?"Ridge":k==="tip"?"Flag":"Sun",A=k==="ridge"?[["Bearing",we(M.bearing)],["Reflection",pe(M.el)],["Terrain",pe(M.model)]]:k==="tip"?[["Radius",he(d.geometry.radiusM)],["To tip",wt(d.geometry.segmentM)],["Miss",he(d.geometry.gapM)]]:[["Solar bearing",we(Math.atan2(d.sun[0],d.sun[1])/ve)],["Sun elevation",pe(Math.asin(d.sun[2])/ve)],["Spot gap",v.gapPx?ue(v.gapPx)+" px":"Occluded"]];s("mirrorRead").innerHTML=`<dl class="plateStats">${A.map(([x,P])=>`<div><dt>${x}</dt><dd>${P}</dd></div>`).join("")}</dl>`,s("bounceView").innerHTML=Ea(I.reflected,C,B)+"<figcaption>DERIVED · Plane of reflection · angles from the normal</figcaption>",s("bounceText").innerHTML=k==="ridge"?`<p>DERIVED · The terrain crest in this direction lies about ${(M.distance/1e3).toFixed(1)} km away. Its elevation differs from the reflected ray by ${pe(Math.abs(M.model-M.el))}.</p>`:k==="tip"?"<p>INFERRED · The diamond marks a possible reflection of the flag tip. We use it to set the size of the sphere. Open the camera diagram below to see the assumption.</p>":`<p>INFERRED · The white ring marks the predicted position of a reflection of the Sun. ${E==="20386"?"The glove and visor edge obstruct this area. We skip the brightness comparison.":"The yellow ring marks a peak in the smoothed brightness. It is "+ue(v.gapPx)+" px from the prediction. Glare and film response limit this test."}</p>`}async function T(){const u=++h,M=te(d);s("stripError").hidden=!0;const E=e.querySelector("#mirrorStrip canvas");try{let k=i.get(M);if(!k){const g=await wa(d.plate,d.config.crop);if(u!==h||!E.isConnected)return;k=St($,p,g,d.config.crop),i.set(M,k)}const v=E.getContext("2d"),R=v.createImageData($.width,$.height);R.data.set(k),v.putImageData(R,0,0)}catch{u===h&&E.isConnected&&(s("stripError").hidden=!1)}}function b(u,M=!1){d=a.views.find(g=>te(g)===u)??a.views[2],p=Mt(xt(r,d),d),m=kt(r.terrain,d,p),$=Tt(m);const E=t.mirror=te(d);n.forEach(g=>g.setAttribute("aria-pressed",String(E===g.dataset.mirror)));const k=E==="20384"?"The short arc fits a level horizon nearly as well. The predicted glint misses the bright spot by 41 px.":E==="20386"?"The glove blocks the predicted glint. This arc fits the terrain better than a level horizon.":"The terrain fits better than a level horizon. The predicted glint is 12 px from the bright spot.",v=d.plate;s("mirrorSummary").innerHTML=`<p><strong>INFERRED · Low confidence.</strong> ${k}</p>`,s("visorRaw").innerHTML=ka(d,m)+`<figcaption>NASA · ${v.id} · ${va(d)} GET</figcaption>`,s("visorStrip").innerHTML=Ta($,d,m,r.terrain)+'<figcaption><b>DERIVED</b> · Elevation 0–20° · Tap to trace<br><span class="lineColor">Measured arc</span> · <span class="dashColor">Modeled crest</span></figcaption>',s("mirrorStrip").onclick=g=>{const D=s("mirrorStrip").getBoundingClientRect(),S=$.left+(g.clientX-D.left)/D.width*($.right-$.left),I=m.reduce((C,B,A)=>Math.abs(B.bearing-S)<Math.abs(m[C].bearing-S)?A:C,0);l.value=String(I+1),t.bounce="ridge",t.rings="on",w(),y()},l.max=String(m.length),l.value=String(M?ya(t.ray,1,m.length,Math.ceil(m.length/2)):Math.ceil(m.length/2)),w(),y(),s("mirrorScores").innerHTML=Ra(a,d),s("mirrorMap").innerHTML=Sa(a,d);const[R]=r.names;s("mirrorSources").innerHTML=`<p>INFERRED · Interpret the brown curve as the boundary between sky and terrain on an ideal spherical reflector. The curved stripe and the pale dot could be the flag. Camera grid marks and scratches remain in the scans.</p>
   <p>DERIVED · The camera ray <i>v</i> meets the front of the sphere. The unit vector <i>n</i> points from the center to that point. Trace light back toward its source with <i>v − 2(v · n)n</i>. We compare its elevation with the terrain skyline at that bearing.</p>
   <p>DERIVED · The strip samples the original crop in order of increasing bearing and uses bilinear interpolation without filling gaps. Blurring is expected from ${m.length} measured columns. The fitted rays sweep from ${we(d.span[0])} to ${we(d.span[1])} through north. The catalog center of North Massif lies at ${we(R.azimuth)}.</p>
   <p>INFERRED · The time comes from the Replay index. It may differ from other catalog times. ${F(v.rights)}</p>
   ${N(f("Photo record","./photos.html#id="+v.id),f("Scan",v.file),f("Credit",v.credit),f("Mirror",v.mirror),f("Replay","./replay.html#m=17&t="+(v.elapsed+9600)),f("North Massif",R.url),f("Camera and terrain",yt),f("Measurements",$t),f("Stereo points","./observations/baseline.json"))}
   ${ga("SHA-256 · "+v.id)}<code>${F(v.sha256)}</code>`,T()}for(const u of n)u.onclick=()=>b(u.dataset.mirror);for(const u of o)u.onclick=()=>{t.bounce=u.dataset.path,y()};l.oninput=()=>{t.bounce="ridge",y()},c.onclick=()=>{t.rings=t.rings==="off"?"on":"off",w()},b(t.mirror??"",!0)}const Ha=Object.freeze(Object.defineProperty({__proto__:null,cameraFor:xt,optics:Mt,rayGrid:Rt,rectify:St,reflectedRidge:kt,reflections:xa,region:Tt},Symbol.toStringTag,{value:"Module"})),Dt="./observations/pad.json",Ie=e=>e.toFixed(2),Se=e=>Ie(e)+" m",xe=e=>Ie(e)+" px",Aa=e=>`<p class="caption">${F(e)}</p>`;function At(e,t){const[[a,r],[i,s],[n,o]]=e.matrix,[l,c,d]=t.normal,p=Math.hypot(l,c),m=[-c/p,l/p,0],$=[-d*l/p,-d*c/p,p];return Array.from({length:180},(h,w)=>{const y=w*Math.PI/90,[T,b,u]=t.center.map((M,E)=>M+e.radiusM*(m[E]*Math.cos(y)+$[E]*Math.sin(y)));return[n+e.focal*(T*a+b*i)/u,o+e.focal*(T*r+b*s)/u]})}async function Ia(){const e=await fetch(Dt);if(!e.ok)throw Error("No pad study");const t=await e.json();if(t.version!==1||t.plate.id!=="AS17-134-20388"||t.xy.length!==35)throw Error("Incomplete pad data");return(a,r)=>Fa(a,r,t)}function Fa(e,t,a){const r=a.refs,i=a.plate,[s]=a.solutions,n=a.clocks,o=(h,w)=>r[h].url+"#page="+w,l=h=>{const w=a.blocks.map(y=>y[h]);return Ie(Math.min(...w))+"–"+Se(Math.max(...w))};e.innerHTML=`<p>INFERRED · Schmitt’s close-up shows folded insulation. A single photograph cannot settle how much the shock absorber moved or which foot touched first.</p>
  <div class="aotBar" role="group" aria-label="View the rear landing gear">
   <button data-pad-view="all">Full frame</button>
   <button data-pad-view="rim">Rim</button>
   <button data-pad-view="fold">Folds</button>
  </div>
  <figure id="padPhoto"></figure>
  <div class="aotBar" role="group" aria-label="Fit of the circular rim" id="padModes">
   <button data-pad-fit="a">Tilt A</button><button data-pad-fit="b">Tilt B</button>
   <button data-pad-fit="none">Hide marks</button>
  </div>
  <p class="edgeResult" id="padChoice" aria-live="polite"></p>
  <details><summary>What did the crew report?</summary>
   <p>VERIFIED · In the technical transcript Schmitt suggests the rear may have hit first. The crew report in JSC-07904 assumes a pivot on the front leg. Figure 10-3 shows the rear gear in a small crater.</p>
   ${N(f("Transcript · p. 716",o("tec",716)),f("Report · p. 10-12",o("report",158)),f("Figure 10-3",o("report",159)))}
   <p>VERIFIED · The technical transcript records 04 19 50 03 at Schmitt’s initial report. Both the transcript and NASA commentary assign the later remark about orange insulation to Cernan. The commentary changes tapes mid-exchange.</p>
   <p>DERIVED · Elapsed ${J(n.technical)} converts to ${J(n.get)} GET. The Replay index puts the first report one second later. Replay and the Surface Journal assign the remark on folds to Schmitt. We leave the speaker unsettled.</p>
   ${N(f("Commentary · p. 707",o("pao",707)),f("Next tape",o("pao",708)),f("Journal",r.journal.url),f("Radio index",r.radio.url))}
   <p>DERIVED · An extraction of NASA SP-330 discusses possible compression of 1–2 cm. We have not checked that passage against the printed page.</p>
   ${N(f("SP-330 · text",r.science.url),f("NASA catalog","https://ntrs.nasa.gov/citations/19740010315"))}
  </details>
  <details><summary>What can the circle tell us?</summary>
   <p>VERIFIED · NASA specifies a 37 in diameter dish, about 7 in deep, free to rotate on its ball joint after touchdown.</p>
   ${N(f("TN D-6850 · p. 50",o("gear",57)),f("Footpad drawing",o("gear",58)),f("Photo index",r.index.file))}
   <p>INFERRED · Model the uneven edge as a perfect circle. Fit its center and plane to 35 hand picks, allowing each mark to slide along the projected rim. Foil, soil and shadow obscure the metal edge. The pad can tilt independently of the lander.</p>
   <p>DERIVED · The same projected circle allows two plane tilts. The camera lies ${Se(s.rangeM)} from the modeled center and ${Se(s.heightM)} perpendicular to its plane. The viewing angle to the plane is ${Ie(s.elevation)}°. These are conditional dimensions with no fixed horizon or compass direction.</p>
   <p>DERIVED · The on-image residual is ${xe(s.rmsPx)} RMS across all picks. Withholding five adjacent marks at a time raises it to ${xe(a.heldRmsPx)}. The seven fits span ${l("rangeM")} in range and ${l("heightM")} in perpendicular distance.</p>
   ${_(["Focal scale","Range","Above plane","Fit RMS"],a.scaleTests.map(h=>[h.focal.toFixed(4),Se(h.rangeM),Se(h.heightM),xe(h.rmsPx)]),"Alternative focal lengths in grid intervals")}
   <p>DERIVED · Predicting each of ${a.grid.marks.length} grid crosses from the rest gives ${xe(a.grid.looRMS)} RMS. We borrow the middle focal scale from 20386. The controls change range while leaving the same fit on film.</p>
   <p>INFERRED · At this modeled depth 1 cm parallel to the film spans about ${xe(a.oneCmPx)}. This comparison gives image scale only. We have no prelanding view from the same camera position and no fixed stroke marker.</p>
   ${N(f("Projection data",Dt),f("Calibration","./observations/attitudes.json"))}
  </details>
  <details><summary>Which photo time?</summary>
   <p>DERIVED · The journal image index gives ${J(n.photoIndex)} GET. The route gives ${J(n.route)}. The Replay photo index gives ${J(n.replay)}. The shutter time remains uncertain.</p>
   ${N(f("Journal image time",r.halo.url),f("Route",r.cue.url),f("Replay index",r.caption.url))}
   <p>INFERRED · ${F(i.rights)}</p>
   ${N(f("Credit",i.credit),f("Mirror",i.mirror),f("Journal",i.url))}
   ${Aa("SHA-256")}<code>${F(i.sha256)}</code>
  </details>
  ${N(f("View 20388",i.file),f("Replay · "+J(n.transcript),"./replay.html#m=17&t="+n.transcript))}`;const c=e.querySelector("#padPhoto"),d=e.querySelectorAll("[data-pad-view]"),p=e.querySelectorAll("[data-pad-fit]"),m=e.querySelector("#padChoice");function $(){const h=t.pad=["all","fold"].includes(t.pad)?t.pad:"rim",w=h==="fold",y=t.tilt=["b","none"].includes(t.tilt)?t.tilt:"a";d.forEach(k=>k.setAttribute("aria-pressed",String(h===k.dataset.padView))),p.forEach(k=>{k.disabled=w,k.setAttribute("aria-pressed",String(!w&&y===k.dataset.padFit))});const T=a.solutions[y==="b"?1:0],b=w?"545 410 365 430":h==="all"?"0 0 1594 1600":"519 686 694 438",u=y!=="none"&&!w,M=k=>k.map(v=>Ie(v+.5)).join(" "),E=a.xy.map(([k,v])=>`<circle cx="${k+.5}" cy="${v+.5}" r="${h==="all"?8:4}"/>`).join("");c.innerHTML=`<svg viewBox="${b}" role="img" aria-label="${i.id}. ${w?"Folded orange insulation.":"Rear landing gear pad."}">
   <image href="${F(i.file)}" width="${i.width}" height="${i.height}"/>
   ${u?`<g>${E}</g><path d="M${At(a,T).map(M).join("L")}Z" class="ridgeModel"/>
    <path d="M${M(T.xy)}L${M(T.halfXY)}" class="depth"/>
    <circle cx="${T.xy[0]+.5}" cy="${T.xy[1]+.5}" r="11" class="depth"/>`:""}
  </svg><figcaption>NASA · ${F(i.id)}${u?" · cyan picks · gold circle":""}</figcaption>`,m.textContent=w?"INFERRED · The folds in the lower covering suggest compression, but wrinkles alone cannot measure it.":u?"INFERRED · The white ring is the rim center. The line points halfway down the assumed dish. Both tilts fit the same edge with a "+xe(T.rmsPx)+" on-image residual.":h==="all"?"NASA · Complete hosted scan.":"NASA · Cropped from the original frame. Switch to Full frame for context."}d.forEach(h=>h.onclick=()=>{t.pad=h.dataset.padView,$()}),p.forEach(h=>h.onclick=()=>{t.tilt=h.dataset.padFit,$()}),$()}const Pa=Object.freeze(Object.defineProperty({__proto__:null,readPad:Ia,ring:At},Symbol.toStringTag,{value:"Module"}));export{Va as a,La as b,Ha as c,Na as o};
