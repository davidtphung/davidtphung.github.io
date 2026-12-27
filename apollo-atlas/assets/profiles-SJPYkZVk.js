const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./mission-radio-artemis-BmA3TRc6.js","./clocks-ULZXHqcU.js","./mission-radio-pages-BfQ_tCHY.js","./mission-radio-DS0Ce_xf.js","./mission-radio-6Jm7JSCh.css","./mission-radio-artemis-BNJdbzd4.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as un}from"./preload-helper-PPVm8Dsz.js";import{J as Dt,O as pn,I as At,P as fn,f as Re,t as mn,e as ze,o as gn,Q as It,i as bn,H as yn,R as Rt,K as vn,s as wn,L as Sn,w as xn,S as kn,T as En,G as $n,N as Mn,M as Tn,U as Dn,g as An,C as In,A as Rn,B as Cn}from"./frame-context-U8ixGzWx.js";import{e as g,g as $e,r as bt,c as ee}from"./clocks-ULZXHqcU.js";import{c as M,Q as Gt,U as Ln,F as Ct,X as dt,Y as Se,Z as Fn,v as Qe,I as qt,S as Pn,_ as He,$ as Wt,V as _n,a0 as Ge,M as Ye,a1 as Ue,a2 as Nn,d as ht,z as Un,W as jn,k as zn,l as On,o as Jt,q as yt,T as Vn,n as Bn}from"./three.module--7FZ5kN_.js";import{c as fe,t as Ze,e as Kt,r as Pe,m as Hn,d as Gn,f as qn,a as Wn,g as Jn}from"./orbit-3d9jf5S3.js";import{c as Kn,h as Xn,l as Qn}from"./leo-context-DhKgzpx1.js";/* empty css            *//* empty css                   */import{M as Yn,t as Zn}from"./mission-radio-DS0Ce_xf.js";import{u as ei,m as Xt,s as ti}from"./observation-links-BYVfOq7R.js";import{O as ni}from"./OrbitControls-CUXcBqNd.js";import{R as Qt,A as ii}from"./data-DvTNvwlc.js";import{f as Lt,c as Yt}from"./data-pack-WTBqUTpI.js";import"./field-film-a7YFcExB.js";import"./local-scans-CZShSFZc.js";import"./stereo8-DvmouOzj.js";import"./flight-plates-BQc14Y5T.js";import"./mission-radio-pages-BfQ_tCHY.js";import"./fflate.module-C6rg_abw.js";const ae=t=>["a4","a5","a6","astp"].includes(t),si=t=>t==="a5"||t==="astp",Zt={a4:"Entry and heat shield",a5:"Lunar module staging",a6:"Earth survey",astp:"Two spacecraft, two clocks"};function se(t){if(!t)throw Error("Inconsistent early mission track")}function ai(t,e){const{id:i,launch_jd:n,span:s,knots:l}=t;se(ae(i)&&e.byteLength===t.bytes&&e.byteLength%4===0&&e.byteLength>16&&new DataView(e).getUint32(0)===1161909297&&s[0]===0&&s[1]>0&&t.sky>=2&&t.sky*3600>=s[1]+3600);const o=new Float32Array(e,4);if(new Uint8Array(new Uint32Array([1]).buffer)[0]!==1){const b=new DataView(e,4);for(let S=0;S<o.length;S++)o[S]=b.getFloat32(4*S,!0)}se(o.every(Number.isFinite));let r=0,c=0,a;const h=[],m=l[0].hi,u=i==="a4"?29968.54:i==="a6"?34709:i==="astp"?781740:s[1]+1,d={insertion:m,entry:u,restart:i==="astp"?780840:u,splash:s[1]};for(const{lo:b,hi:S,count:k,extra:T}of l){se(!a&&(T||c===b)&&S>b&&b>=0&&S<=s[1]&&Number.isInteger(k)&&k>1&&r+k*7<=o.length);const A=[],E=[],C=[];for(let p=0;p<k;p++,r+=7){const F=p===k-1?S:p===0?b:b+o[r];se(Math.abs(F-(b+o[r]))<.1&&(p===0||F>A[p-1])),A.push(F),E.push(o[r+1],o[r+2],o[r+3]),C.push(o[r+4],o[r+5],o[r+6])}if(T){a={t:A,xyz:E,v:C};continue}const he=h.at(-1);se(!he||Math.hypot(...he.xyz.slice(-3).map((p,F)=>p-E[F]))<.005),h.push({t:A,xyz:E,v:C,phase:S<=m?"launch":b>=u?"recovery":"earth-orbit"}),c=S}se(c===s[1]&&!!a===si(i)&&r+t.sky*17===o.length);const y=(b,S)=>{const k=[];for(let T=r+b;T<o.length;T+=17)for(let A=0;A<S;A++)k.push(o[T+A]);return k},w={step:3600,xyz:y(0,3),v:y(3,3),sun:y(6,3),quat:y(9,4),earth:y(13,4)};return{id:i,launch_jd:n,arcs:h,orbit:null,span:s,moon:w,report:{early:t,companion:a,phase:d}}}async function oi(t,e="./"){if(!ae(t))throw Error("Unknown early mission");const i=e+"early/"+t,[n,s]=await Promise.all([".json",".bin"].map(r=>fetch(i+r)));if(!n.ok||!s.ok)throw Error("Mission reconstruction unavailable. Check connectivity or install the flight pack.");const l=await n.json(),o=await s.arrayBuffer();if(se(l.id===t),globalThis.crypto?.subtle){const r=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",o)),c=>c.toString(16).padStart(2,"0")).join("");se(r===l.hash)}return ai(l,o)}const O=t=>document.getElementById(t),Je=O("seqEvent"),en=O("seqTime"),Ft=()=>Number(en.value);let re,z=[],H=-1,vt=0,tn;function Pt(t,e){if(re=t,H=-1,vt=0,z=[],en.value="0",O("moments").hidden=!t?.duration_s,!(!t?.duration_s||!e)){if(tn=e,z=t.events.filter(i=>i.t!=null&&i.t>=0&&i.t<=t.duration_s).sort((i,n)=>i.t-n.t),!z.length){O("moments").hidden=!0;return}Je.innerHTML=z.map((i,n)=>`<option value="${n}">${g(i.get||$e(i.t))} · ${g(i.label)}</option>`).join(""),O("seqShare").textContent="Copy time link"}}function wt(t){const e=z[t];!re||!e||(tn(e.t),history.replaceState(null,"","#"+re.id+"?elapsed="+e.t+"&event="+e.id),St(e.t,e.id))}Je.onchange=()=>wt(Je.selectedIndex);O("rewindEvent").onclick=()=>wt(H-1);O("advanceEvent").onclick=()=>wt(H+1);O("seqShare").onclick=async()=>{if(!re)return;const t=new URL(location.href);t.hash=re.id+"?elapsed="+Number(vt.toFixed(2));try{await navigator.clipboard.writeText(t.href),O("seqShare").textContent="Link copied"}catch{history.replaceState(null,"",t.href),O("seqShare").textContent="Link in address bar"}};let _t=-1;function St(t,e){if(!re||!z.length)return;vt=t;const i=Math.floor(t+1e-6);if(H>=0&&!e&&i===_t&&z[H].t<=t+1e-6&&(!z[H+1]||z[H+1].t>t+1e-6))return;_t=i,O("seqStamp").textContent="GET "+$e(bt(+re.id.slice(1),i));let n=z.length-1;for(;n>0&&z[n].t>t+1e-6;)n--;if(e&&(n=z.findIndex(o=>o.id===e&&Math.abs(o.t-t)<.01)),n<0&&(n=0),!e&&H>=0&&z[n].t===z[H].t&&(n=H),H===n)return;H=n,Je.selectedIndex=n;const s=z[n],l=O("seqSource");l.href=s.url||re.url,l.textContent=(s.status||"INFERRED")+" ↗",l.title=s.label+(s.note?" · "+s.note:""),O("rewindEvent").disabled=!n,O("advanceEvent").disabled=n===z.length-1}const ue=["#9deaff","#ffbb74","#abe6b7","#d9baff"],R=(t,e=1)=>t.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),te=t=>{const e=Math.round(t*100);return $e(Math.floor(e/100))+(e%100?"."+String(e%100).padStart(2,"0").replace(/0$/,""):"")},Nt=t=>String(t).padStart(2,"0"),qe=t=>R(Math.abs(t[0]),2)+"°"+(t[0]<0?"S":"N")+" · "+R(Math.abs(t[1]),2)+"°"+(t[1]<0?"W":"E"),q=(t,e)=>`<a href="${g(t)}" target="_blank" rel="noopener">${g(e)} ↗</a>`,$=(t,e)=>`<button class="eJump" data-time="${t}">${g(e)}</button>`,ri=t=>t<0?"−":"+",B=(t,e)=>`<div><strong>${g(t)}</strong><small>${g(e)}</small></div>`,li={a4:"Launch to recovery",a5:"LM-1 altitude",a6:"Test ellipse",astp:"Apollo altitude"};function nn(t,e,i=!1){const n=i?Ze(t.report.companion,e,new M):fe(t,e,new M);n.applyQuaternion(Kt(t,e,new Gt).invert()).multiplyScalar(1e3);const s=Math.hypot(n.x,n.z),l=1/298.257223563,o=l*(2-l);let r=Math.atan2(n.y,s),c=0;for(let a=0;a<5;a++)c=6378.137/Math.sqrt(1-o*Math.sin(r)**2),r=Math.atan2(n.y+o*c*Math.sin(r),s);return[r*180/Math.PI,Math.atan2(-n.z,n.x)*180/Math.PI,s/Math.cos(r)-c]}function ci(t){const{id:e,span:i}=t,n=t.report.early,s=n.model,l=[0,i[1]],o=[],r=Array.from({length:e==="astp"?2901:601},(c,a)=>{const h=i[1]*a/(e==="astp"?2900:600);return[h,Math.max(0,nn(t,h)[2])]});if(o.push({key:"coast",title:li[e],unit:"km",rows:r,range:l,note:"INFERRED · Height above the WGS 84 ellipsoid at evenly spaced model times. The vertical scale varies with this flight."}),e==="a4"){const c=[29968.54,30726],a=(h,m,u=1)=>h.filter(d=>d[m]!=null).map(d=>[d[0],d[m]*u]);o.push({key:"skip",title:"Entry",unit:"km",rows:[...a(s.heating,1,3048e-7),...a(s.grid.filter(h=>h[0]>30520),3,.3048)],range:c,note:"DERIVED · The capsule descends to about 56 km, rises to 74 km under lift, then falls again. Ried et al., table I and Hillje, figure 7a. The table’s anomalous 28,970 s row is omitted."},{key:"load",title:"Deceleration",unit:"g",rows:s.load,range:c,places:2,color:ue[1],rule:[.2,"0.2 g"],note:"DERIVED · Read from NASA figure 7c. VERIFIED · During UPCONTROL the load stayed above the 0.2 g threshold, so guidance bypassed KEPLER and went to final entry. TN D-5399, pp. 6–7."},{key:"heat",title:"Heating",unit:"Btu/ft²·s",rows:a(s.heating,6),range:[29968,30520],color:"#ff9868",note:"DERIVED · Calculated cold-wall convective heat flux at S/R = 0.732. This is a local flux, distinct from capsule temperature. Ried et al., TM X-58091, table I."},{key:"pressure",title:"Dynamic pressure",unit:"kPa",rows:a(s.heating,7,.001),range:[3e4,30520],places:2,color:ue[2],note:"DERIVED · q = ½ρV², with relative speed in m/s and calculated free-stream density in kg/m³. A different quantity, stagnation pressure, was measured at the shield."},{key:"relative",title:"Relative speed",unit:"km/s",rows:a(s.heating,2,3048e-7),range:[29968,30520],places:3,color:ue[3],note:"DERIVED · Speed relative to the rotating Earth. Near entry the two reference frames differ by about 0.4 km/s. See table I in TM X-58091 and figure 7b in TN D-5399."},{key:"mach",title:"Mach",unit:"M",rows:a(s.mass,1),range:[29968.54,30680],note:"VERIFIED · Sixteen printed values from table II. DERIVED · The first weight and mass columns imply a different conversion than 32.174 ft/s². Both printed values are preserved, including this discrepancy."})}else if(e==="a5"){const c=t.report.companion;o.push({key:"stage",title:"Separation",unit:"km",range:[c.t[0],i[1]],color:ue[1],rows:c.t.map(a=>[a,fe(t,a,new M).distanceTo(Ze(c,a,new M))*1e3]),note:"INFERRED · Straight-line distance between the two modeled stages. Burn directions, orbital phase and separation rate are uncertain."})}else if(e==="a6"){const c=s.photos.filter(a=>a.residual!=null);for(const[a,h,m,u]of[["west","Atlantic to Africa",850,1053],["east","North America",1430,1486]]){const d=c.filter(y=>+y.id.split("-")[2]>=m&&+y.id.split("-")[2]<=u).map(y=>[y.t,y.residual]);o.push({key:a,title:h,unit:"km",range:[d[0][0],d.at(-1)[0]],rows:d,color:ue[1],note:"DERIVED · Ground separation at the fitted exposure time for catalog scenes. JSC coordinates are often rounded to half a degree. The curve joins discrete observations."})}}else{const c=s.photos.filter(a=>a.place).map(a=>[a.t,a.missKm]);o.push({key:"cities",title:"Sight lines",unit:"km",range:[c[0][0],c.at(-1)[0]],rows:c,color:ue[1],note:"DERIVED · From the estimated subpoint to one named city or nearby settlement. A city can be near the edge of the frame. City coordinates come from GeoNames."})}return o}function di(t){const{range:[e,i],rows:n,rule:s}=t,l=h=>1e3*(h-e)/(i-e),o=Math.max(...n.map(h=>h[1]))*1.07||1,r=h=>189-h*180/o,c=n.map(([h,m],u)=>(u?"L":"M")+l(h).toFixed(2)+" "+r(m).toFixed(2)).join(""),a=t.color||ue[0];return`<div class="eScale"><span>${R(o,t.places??(o<100?1:0))} ${t.unit}</span><span>${s?s[1]+" threshold":""}</span></div>
 <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="eFade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${a}" stop-opacity=".32"/><stop offset="1" stop-color="${a}" stop-opacity=".025"/></linearGradient></defs>
 <path d="M0 9H1000M0 54H1000M0 99H1000M0 144H1000M0 189H1000M250 9V189M500 9V189M750 9V189" fill="none" stroke="#304254" stroke-width="1"/>
 <path d="${c}L${l(n.at(-1)[0])} 189L${l(n[0][0])} 189Z" fill="url(#eFade)"/>
 <path d="${c}" stroke="${a}" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke" fill="none"/>
 ${n.length<=135?n.map(([h,m])=>`<path d="M${l(h)} ${r(m)}h.01" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke="${a}" stroke-width="5"/>`).join(""):""}
 ${s?`<path d="M0 ${r(s[0])}h1000" stroke="#ffb888" stroke-dasharray="9 5" stroke-width="1.5"/>`:""}
 <path id="eMarker" d="M0 0V200" stroke="#fff" vector-effect="non-scaling-stroke" stroke-width="1.5"/>
 </svg>
 <input id="eRange" type="range" min="${e}" max="${i}" step="any" aria-label="Scrub ${g(t.title)} by elapsed time">
 <div class="eScale"><span>${te(e)}</span><span>GET</span><span>${te(i)}</span></div>`}function hi(t){const e=t.model.stats;switch(t.id){case"a4":return`<div class="eNumbers">${B("36,545 ft/s","Inertial speed at entry")+B("−6.93°","Inertial flight angle")+B("214 Btu/ft²·s","Peak tabulated heat flux")}</div>
 <p><b>VERIFIED</b> · NASA timed entry at 29,968.54 seconds. <b>DERIVED</b> · The guidance system sent the capsule through two peaks of deceleration. The tabulated convective heat flux peaks five seconds before the first peak g time in table I.</p>
 <div class="eButtons">${$(20809.5,"Apogee")+$(29968.54,"Entry")+$(30040,"Heating peak")+$(30045,"First peak g")+$(30253,"Final entry")+$(30431,"Second peak g")+$(30725.8,"Main chutes")}</div>`;case"a5":return`<div class="eNumbers">${B("LM-1","Uncrewed flight")+B("4 s","First descent burn")+B("383 s","Second ascent burn")}</div>
 <p><b>INFERRED</b> · Follow the test vehicle to staging. The amber marker follows the discarded descent stage. The other path continues with the ascent stage, through a final braking impulse. No crew or command module flew.</p>
 <div class="eButtons">${$(3230,"LM separation")+$(14382,"Short burn")+$(22334,"Stage")+$(e.apogee,"Modeled apogee")+$(27853,"Final burn")}</div>`;case"a6":return`<div class="eNumbers">${B("132","Distinct frame records")+B("8.62 s","Fitted frame interval")+B(e.median+" km","Median for 85 checks")}</div>
 <p><b>INFERRED</b> · A continuous frame sequence traces Africa and North America. The analysis compares 127 published scene locations with seven detailed JSC captions. Two of those captions refer to frames already in the location list.</p>
 <div class="eButtons">${$(125,"Pogo")+$(413,"Engine loss")+$(6928.4,"Senegal")+$(11221.1,"Gulf of California")+$(11614,"Failed restart")+$(e.trajectory.apogee,"Apogee")+$(34709,"Entry")}</div>`;default:return`<div class="eNumbers">${B("7 h 30 m","Launch offset")+B("44:19:09","Apollo clock at docking")+B("19 of 20","Caption clocks agree")}</div>
 <p><b>DERIVED</b> · Subtract 7½ hours from the report’s Soyuz clock to obtain the Apollo clock. <b>INFERRED</b> · The amber marker shows Soyuz approaching the same orbit. The markers merge at globe scale before contact. This view cannot resolve the final meters.</p>
 <div class="eButtons">${$(158160,"Braking")+$(159549,"First capture")+$(170820,"Hatch opens")+$(317600,"Undocking")+$(319419,"Redock")+$(329772,"Final separation")+$(781740,"Entry")}</div>`}}function ui(t){const{stats:e}=t.model;return t.id==="a4"?`<details class="eReport"><summary>NASA report · 12 scanned pages</summary>
  <p><b>VERIFIED</b> · NASA TN D-5399, PDF page numbers. US government work. Charts are turned for reading. Open a sheet to enlarge. <a href="./documents.html#id=NASA_TN_D_5399&amp;page=31">Read all 81 pages →</a></p>
  <div class="eProof">${[[31,"Entry clock"],[32,"Mass and Mach"],[34,"Launch"],[35,"Injection"],[36,"Entry sequence"],[43,"Ground track"],[44,"Speed and angles"],[45,"Acceleration"],[13,"Mission"],[14,"Entry control"],[15,"Guidance"],[23,"Final entry"]].map(([n,s])=>`<a href="./early/d5399-${n}.webp" target="_blank" rel="noopener">
  <img loading="lazy" src="./early/d5399-${n}.webp" alt=""><small>${n} · ${s}</small></a>`).join("")}</div></details>
  <details><summary>Entry computer, mass and pressure</summary>
  <p><b>VERIFIED</b> · Table I uses a separate guidance computer clock where marked. Program 66 was bypassed. The prose on printed p. 15 gives approximately 30,263 s for final entry, while the table gives 30,253 s.</p>
  <div class="eList">${t.model.events.map(([n,s,l,o])=>$(n,te(n)+" · "+s+(l?" · P"+l:"")+(o?" · AGC time":""))).join("")}</div>
  <p><b>VERIFIED</b> · Table II retains the printed weights and masses. The entry row gives 369.7 slugs and 11,959 lb. <b>DERIVED</b> · Multiplication by 32.174 ft/s² gives about 11,895 lbf. The discrepancy remains open.</p>
  <table><thead><tr><th>GET · s</th><th>Mach</th><th>Slugs</th><th>lb</th></tr></thead>
  <tbody>${t.model.mass.map(([n,s,,,l,o])=>`<tr><td>${$(n,String(n))}</td><td>${s}</td><td>${l}</td><td>${R(o,0)}</td></tr>`).join("")}</tbody></table>
  <p><b>DERIVED</b> · A separate transcription gives 44 retained TM X-58091 samples. At 30,044 s, ρ = 3.44 × 10⁻⁵ lbm/ft³ and V = 31,280 ft/s give q ≈ 25.04 kPa. The measured stagnation pressure is 7.25 psia. The original heating PDF was unavailable for a fresh reading.</p></details>
  <details><summary>Model and checks · Height, heading and two burns</summary>
  <p><b>INFERRED</b> · A turning launch plane meets a parking orbit, then a two-body coast through the reported 9,769 nmi apogee. Restart and the short first SPS burn share one model impulse at ${R(e.t1)} s. The second burn uses ${R(e.t2,0)} s. Impulses approximate the maneuver and do not replace ignition times.</p>
  <p><b>DERIVED</b> · Propagating backward from entry gives a ${e.inc}° coast and a formal perigee ${Math.abs(e.peri)} km below a 6,374 km reference radius. This is the unflown continuation of an Earth-intersecting ellipse. Varying the last impulse by ±60 s and azimuth between 67° and 68° gives the photo sensitivity values.</p>
  <p><b>DERIVED</b> · Relative heading and speed are integrated on WGS 84, starting from the first map point. Across 20 other points read from figure 7a the median miss is ${e.groundMedianKm} km, maximum ${e.groundMaxKm} km. Across ${e.heightN} height checks the median difference is ${e.heightMedianFt} ft. The sources share underlying trajectory data. Splashdown drift after 30,700 s is interpolated.</p>
  <p><b>VERIFIED</b> · Figure 1b shows 03:11:26.6 for restart. The reading 03:31:26.6 in the text extraction is wrong.</p></details>`:t.id==="a5"?`<details open><summary>Flight test · From the pad to staging</summary>
 <p><b>VERIFIED</b> · NASA SP-4206, chapter 11, describes AS-204’s reuse for the uncrewed lunar module and confirms successful separation. <b>INFERRED</b> · The first descent burn stopped early when measured acceleration lagged behind guidance expectations. Mission control switched to a backup test sequence.</p>
 <table><thead><tr><th>GCAT</th><th>Vehicle</th><th>Orbit · km</th></tr></thead><tbody>
 <tr><td>S03108</td><td>S-IVB</td><td>162 × 214</td></tr><tr><td>S03107</td><td>Descent</td><td>167 × 336</td></tr><tr><td>S03106</td><td>Ascent</td><td>171 × 980</td></tr></tbody></table>
 <p><b>INFERRED</b> · The descent orbit uses the UN registration reproduced in GCAT. A later catalog gives 169 × 338 km. Different epochs and missing orientation angles make a unique track impossible. The ascent model uses the listed −620 × 222 km disposal ellipse from the middle of the last reported 383 s burn. The chosen plane stays at 31.6°. The mission clock stops before a modeled impact.</p>
 <p>${q(t.sources[8].url,"UN registration in GCAT")} · ${q(t.sources[7].url,"SP-4206, chapter 11")}</p></details>`:t.id==="a6"?`<details><summary>Photo clocks and ground-track checks</summary>
 <p><b>INFERRED</b> · 42 scene centers constrain a low Earth orbit with Earth’s oblateness included to first order. Its fitted inclination is ${R(e.orbit[1],3)}°. The nominal frame interval is ${R(e.orbit[7],3)} seconds. Five caption heights constrain the altitude. The two caption clocks for 1436 and 1485 set the sequence time. The orbit also uses a weak prior from a secondary parking-orbit account.</p>
 <p><b>DERIVED</b> · At the fitted times the other 85 scene positions miss by a median ${e.median} km, 95th percentile ${e.p95} km, maximum ${e.maxKm} km. For the seven detailed targets, reading the last two digits as arcminutes lowers the median nearest-pass miss from ${e.crossDecimal} km to ${e.crossMinutes} km. The catalog values remain available. A center of view can differ from the point below the spacecraft.</p>
 <p><b>INFERRED</b> · The first printing for frame 938 dates it April 6. Flight records give April 4. Its elapsed time and that of 1462 are several minutes or more than a minute earlier than the fitted sequence. The alternate fit uses the April 12 S-IVB catalog orbit as a prior. Its change in position is one sensitivity test.</p></details>
 <details><summary>Two estimates of apogee</summary>
 <p><b>INFERRED</b> · After the failed S-IVB restart a single equivalent service engine impulse at ${R(e.injection)} s puts the modeled capsule on a 33 × 22,209 km ellipse and meets a provisional 34,709 s entry time. The 442 s and 422 s burn durations conflict. SP-4206 mentions multiple firings. The source for the individual ignition times still needs confirmation.</p>
 <p><b>DERIVED</b> · Substituting GCAT’s 22,533 km apogee at the same impulse time gives a 400,000 ft crossing ${R(e.branch.entry-e.trajectory.entry)} s later. Entry speed changes from ${R(e.trajectory.entryFps,0)} to ${R(e.branch.entryFps,0)} ft/s. Descent to the Pacific uses a schematic curve.</p></details>`:`<details><summary>Rendezvous and reentry clock conversion</summary>
 <p><b>DERIVED</b> · First docking was at 16:09:09 UTC on 17 July. Both columns are elapsed time. Select an Apollo time to jump there. The descent transcription ends 24 s after the rounded catalog duration.</p>
 <table><thead><tr><th>Event</th><th>Apollo</th><th>Soyuz</th></tr></thead><tbody>
 ${e.events.map(([i,n])=>`<tr><td>${g(n)}</td><td>${i<=t.span[1]?$(i,te(i)):te(i)}</td><td>${te(i+27e3)}</td></tr>`).join("")}</tbody></table>
 <p><b>INFERRED</b> · The 8 s between retraction and latch closure is a working interpretation. The transcribed report gives about 0.25 m/s closing speed at contact. Captions for 053 and 056 place the spacecraft 10 m and 9 m apart earlier. The estimated orbital paths do not resolve these ranges. ${q(t.sources[7].url,"Report excerpts")}</p></details>
 <details><summary>Photo positions, staging and uncertainty</summary>
 <p><b>INFERRED</b> · Five terrestrial landmarks constrain three mean angular rates, a node correction and a launch direction. Five other locations are checks. Earth’s oblateness enters the mean orbit rates. The displayed altitude follows separate catalog and caption controls. The plotted ground points are approximate and can diverge by thousands of kilometers. A named city or nearby town is a broad location reference. The ground point directly below the camera can be far away.</p>
 <p><b>DERIVED</b> · A Baikonur orbit with effective mean altitude ${e.soyuzKm} km can reach the same phase, with a ${e.nodeError}° correction to its node. The model stops plotting a separate Soyuz at first docking. The two undockings are timeline events. The last Apollo descent interpolates a report transcription and the catalog splashdown.</p>
 <p><b>INFERRED</b> · AST-27-2341 prints an invalid GMT hour of 31. The separate elapsed reading is retained. AST-13-797 has a semicolon between the hour and minute. Reading it as a separator reconciles its clocks.</p></details>`}function pi(t,e){const i=t.t??t.get,n=t.target||t.dm||t.place?.slice(2),s=t.place?q("https://www.geonames.org/"+t.place[0]+"/",t.place[1]):n?"Catalog scene":"",l=e.id==="a4"?`Caption ${R(t.height,0)} km · model ${R(t.computed)} km`:t.name||t.id,o=e.id!=="a6"||t.thumb,r=o?`<a class="ePreview" href="./photos.html#id=${g(t.id)}"><img src="./mission/thumbs/${g(t.id)}.webp" alt="Open ${g(t.id)} photograph"></a>`:"";let c="";if(e.id==="a4"){const h=t.computed-t.height;c=`<p><b>DERIVED</b> · Model minus caption ${ri(h)}${R(Math.abs(h))} km. Alternative geometry moves this point by up to ${t.uncertainty} km. The caption places the exposure within about a minute. SO-368 Ektachrome · 76 mm lens.</p>`+(t.id.endsWith("200")?`<p>${q(e.sources[11].url,"Another caption")} gives 9,060 nmi. The linked catalog uses 9,042 nmi.</p>`:t.id.endsWith("580")?"<p>The caption mentions 1969. The mission is dated 1967.</p>":"")}else e.id==="a6"?(t.printed&&(c=`<p><b>INFERRED</b> · Printed ${qe(t.printed)}. Reading the final digits as minutes gives ${qe(t.dm)}. Closest pass misses ${t.decimalMiss} km and ${t.dmMiss} km respectively.</p>
    <p>Caption ${t.altMi} mi · model ${R(t.altitude)} km. Alternate model moves the spacecraft ${t.alternativeShift} km at this time.</p>`),t.clock!=null&&(c+=`<p><b>DERIVED</b> · ${q(e.sources[8].url+"#L"+t.line,"Caption clock")} ${$e(t.clock)}. The sequence places it ${R(Math.abs(i-t.clock))} s ${i>t.clock?"later":"earlier"}. ${$(t.clock,"Use caption")}</p>`),t.catalog&&(c+=`<p><b>DERIVED</b> · ${g(t.feature||"")} · ${t.cloud}% cloud. ${t.check==="held"?"Held out of location fit":"Used for location fit"} · ${t.residual} km at sequence time, ${t.offset} km at closest approach.</p>`)):(c=`<p><b>DERIVED</b> · Revolution ${t.rev}. GMT ${t.day}:${Nt(t.hour)}${t.separator?";":":"}${Nt(t.minute)} · ${t.match?"agrees with GET":"invalid GMT hour, using GET"}. Caption altitude ${t.altitude} km. Model ${t.computed} km.</p>`,t.place&&(c+=`<p><b>INFERRED</b> · ${t.check==="held"?"Held-out location":"Location used in fit"}. The reference town is ${R(t.missKm,0)} km from the modeled subpoint. The closest local pass is ${t.minimumKm} km away, ${Math.abs(t.offset)} s ${t.offset<0?"earlier":"later"}.</p>`),t.distance&&(c+=`<p>The caption gives ${t.distance} m of separation. This reading has no independent range check here.</p>`));const a=t.url?q(t.url,"NASA caption"):q(e.sources[9].url+"#L"+(t.catalog+1),"JSC index row");return`${r}<div><h4>${g(l)}</h4>${n?`<p>${s} · ${qe(n)}</p>`:""}${c}
 <div class="eButtons">${$(i,(e.id==="a6"?"Fit ":"GET ")+te(i))}${a}${o||e.id==="a6"?`<a href="./photos.html#id=${g(t.id)}">Photo record →</a>`:`<a href="https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=AS06&amp;roll=2&amp;frame=${t.id.split("-").at(-1)}" target="_blank" rel="noopener">JSC lookup ↗</a>`}</div></div>`}function fi(t,e,i,n,s){const l=i.report.early,o=l.model.photos,r=ci(i),c=r.find(p=>p.key===s.get("trace")),a=o.findIndex(p=>p.id===s.get("frame")||p.id===s.get("photo"));let h=a<0?e.id==="a6"?o.findIndex(p=>p.id.endsWith("938")):0:a,m=0,u=c||(e.id==="a4"&&s.get("report")==="on"&&a<0&&(!s.has("elapsed")||Number(s.get("elapsed"))>=29968.54)?r[1]:r[0]);t.hidden=!1,t.innerHTML=`<div class="eTop"><div><small>INFERRED · FLIGHT STUDY</small><h3>${Zt[e.id]}</h3></div>
 <a href="./early/${e.id}.json" download>Data ↓</a></div>
 <div class="eColumns">
 <div class="ePanel">
 <div class="eTools"><select id="eVariable" aria-label="Quantity to plot">${r.map(p=>`<option value="${p.key}">${p.title}</option>`).join("")}</select><output id="eValue"></output></div>
 <div id="eChart"></div>
 <p class="eLegend" id="eLegend"></p>
 <div class="eTools"><button id="eFocus">Show interval</button><button id="eReturn">View in 3D ↑</button></div>
 </div>
 <div class="eSummary">${hi(l)}</div>
 </div>
 <section class="ePanel eReader" ${o.length?"":"hidden"} aria-label="Photograph checks">
 <div class="eTools"><h4>${o.length} frame checks</h4><span id="eTarget"></span></div>
 <div class="eChoose"><button id="ePrev" aria-label="Previous catalog scene">←</button><select id="ePhoto" aria-label="Select a frame for comparison">${o.map((p,F)=>`<option value="${F}">${g(p.id)}${p.name?" · "+g(p.name):""}</option>`).join("")}</select><button id="eNext" aria-label="Next catalog scene">→</button></div>
 <div class="eDetail" id="eDetail"></div></section>
 ${ui(l)}
 <details><summary>Sources, rights and model files</summary>
 <p><b>INFERRED</b> · Motion between reported controls is approximate. The estimates give mission context. They cannot establish exact shutter times, lens pose or relative range.</p>
 <p><b>DERIVED</b> · J2000 vectors in kilometers with seconds since Apollo launch. Earth orientation from IERS, Earth–Moon geometry from JPL DE421. Maximum sampled midpoint change after compression is ${R(Math.max(...l.knots.map(p=>p.maxKm))*1e3)} m. This checks the file representation only.</p>
 <p>Orbital elements adapted from ${q("https://planet4589.org/space/gcat/","Jonathan McDowell, GCAT")}, ${q("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}. Open sources individually for their terms. External catalog records are links.</p>
 <ul>${l.sources.map(p=>`<li>${q(p.url,p.title)} <small>${p.label} · ${g(p.confidence)} · ${g(p.rights)}</small></li>`).join("")}</ul>
 <a href="./early/${e.id}.bin" download>Orbit vectors ↓</a> <code>SHA-256 ${l.hash}</code>
 ${l.model.reportSHA?`<code>TN D-5399 PDF · SHA-256 ${l.model.reportSHA}</code>`:""}
 </details>`;const d=p=>t.querySelector("#"+p),y=d("eVariable"),w=d("ePhoto"),b=d("eValue");let S,k,T=-1;function A(p,F=!1){if(m=p,!F&&T>=0&&Math.abs(T-p)<.09)return;T=p;const[_,W]=u.range,hn=ee((p-_)/(W-_),0,1);S.setAttribute("transform","translate("+1e3*hn+" 0)"),S.style.visibility=p>=_-.01&&p<=W+.01?"visible":"hidden",k.value=String(ee(p,_,W));const we=u.rows;let Ae=0,Ie=we.length-1;for(;Ie-Ae>1;){const nt=Ae+Ie>>1;p>=we[nt][0]?Ae=nt:Ie=nt}const Mt=p-we[Ae][0]<=we[Ie][0]-p?we[Ae]:we[Ie],Tt=R(Mt[1],u.places??1)+" "+u.unit,tt=p>=_-.01&&p<=W+.01;b.textContent=tt?Tt+" · "+te(Mt[0]):"Outside interval",k.setAttribute("aria-valuetext",te(ee(p,_,W))+(tt?" · nearest sample "+Tt:"")),d("eFocus").textContent=tt?"Restart interval":"Show interval"}function E(p=!1){const F=new URLSearchParams({elapsed:String(Number(m.toFixed(2))),trace:u.key,report:"on"});p&&o[h]&&F.set("frame",o[h].id),history.replaceState(null,"","#"+e.id+"?"+F)}function C(){d("eChart").innerHTML=di(u),S=t.querySelector("#eMarker"),k=d("eRange"),y.value=u.key,k.oninput=()=>n(Number(k.value)),k.onchange=()=>E(),d("eLegend").textContent=u.note+" Readout follows the nearest sample.",A(m,!0)}function he(p,F){if(!o.length)return;h=ee(p,0,o.length-1),w.selectedIndex=h;const _=o[h],W=_.t??_.get;d("eDetail").innerHTML=pi(_,l),d("eTarget").textContent="Modeled subpoint · "+qe(nn(i,W)),d("ePrev").disabled=!h,d("eNext").disabled=h===o.length-1,F&&((W<u.range[0]||W>u.range[1])&&(u=r[0],C()),n(W),E(!0))}return y.onchange=()=>{u=r.find(p=>p.key===y.value),C(),(m<u.range[0]||m>u.range[1])&&n(u.rows[0][0]),E()},w.onchange=()=>he(w.selectedIndex,!0),d("ePrev").onclick=()=>he(h-1,!0),d("eNext").onclick=()=>he(h+1,!0),d("eFocus").onclick=()=>{n(u.rows[0][0]),E()},d("eReturn").onclick=()=>{const p=document.getElementById("sky");p.scrollIntoView({block:"center"}),p.focus({preventScroll:!0})},t.onclick=p=>{const F=p.target.closest("[data-time]");if(!F)return;const _=Number(F.dataset.time);l.id==="a4"&&_>=29968.54&&(_>u.range[1]||_<u.range[0]||u.key==="coast")&&(u=r[1],C()),(_<u.range[0]||_>u.range[1])&&(u=r[0],C()),n(_),E(!!F.closest(".eDetail"))},C(),he(h,!1),p=>A(p)}const Ce=384;function mi(){const t=new Float32Array((Ce+1)*3),e=new M,i=new M;let n=0,s=0,l=-1e6,o;const r={line:t,lo:n,hi:s,cursor:0,update(c,a,h=!1){const m=h||c!==o||Math.abs(a-l)>75||a<n||a>s;if(m){const u=c.report.phase,d=Math.min(u.restart-80,Math.max(u.insertion+80,a));fe(c,d+.5,e),fe(c,d-.5,i).sub(e);const y=398600.4418,w=1/(2/(fe(c,d,e).length()*1e3)-i.lengthSq()*1e6/y),b=Math.max(4400,Math.min(8400,Math.PI*2*Math.sqrt(w**3/y)||5400)),S=c.span[1];n=Math.max(0,Math.min(S-b,a-b*.5)),s=Math.min(S,n+b);for(let k=0;k<=Ce;k++)fe(c,n+(s-n)*k/Ce,e).toArray(t,k*3);l=a,o=c,r.lo=n,r.hi=s}return r.cursor=Math.max(0,Math.min(Ce,Math.floor(Ce*(a-n)/(s-n)))),m}};return r}const Ut=new Qe,Oe=new M;class sn extends Ln{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ct(e,3)),this.setAttribute("uv",new Ct(i,2))}applyMatrix4(e){const i=this.attributes.instanceStart,n=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(e),n.applyMatrix4(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const n=this.attributes.instanceStart;if(n!==void 0&&n.count===i.length/6)n.data.array=i,n.data.needsUpdate=!0;else{const s=new dt(i,6,1);this.setAttribute("instanceStart",new Se(s,3,0)),this.setAttribute("instanceEnd",new Se(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let i;e instanceof Float32Array?i=e:Array.isArray(e)&&(i=new Float32Array(e));const n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===i.length/6)n.data.array=i,n.data.needsUpdate=!0;else{const s=new dt(i,6,1);this.setAttribute("instanceColorStart",new Se(s,3,0)),this.setAttribute("instanceColorEnd",new Se(s,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Fn(e.geometry)),this}fromLineSegments(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;e!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ut.setFromBufferAttribute(i),this.boundingBox.union(Ut))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(e!==void 0&&i!==void 0){const n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let l=0,o=e.count;l<o;l++)Oe.fromBufferAttribute(e,l),s=Math.max(s,n.distanceToSquared(Oe)),Oe.fromBufferAttribute(i,l),s=Math.max(s,n.distanceToSquared(Oe));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Ge.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new _n},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};He.line={uniforms:Wt.merge([Ge.common,Ge.fog,Ge.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class xt extends Pn{constructor(e){super({type:"LineMaterial",uniforms:Wt.clone(He.line.uniforms),vertexShader:He.line.vertexShader,fragmentShader:He.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const it=new Ue,jt=new M,zt=new M,N=new Ue,U=new Ue,J=new Ue,st=new M,at=new ht,j=new Nn,Ot=new M,Ve=new Qe,Be=new qt,K=new Ue;let X,be;function Vt(t,e,i){return K.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),K.multiplyScalar(1/K.w),K.x=be/i.width,K.y=be/i.height,K.applyMatrix4(t.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}function gi(t,e){const i=t.matrixWorld,n=t.geometry,s=n.attributes.instanceStart,l=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let r=0,c=o;r<c;r++){j.start.fromBufferAttribute(s,r),j.end.fromBufferAttribute(l,r),j.applyMatrix4(i);const a=new M,h=new M;X.distanceSqToSegment(j.start,j.end,h,a),h.distanceTo(a)<be*.5&&e.push({point:h,pointOnLine:a,distance:X.origin.distanceTo(h),object:t,face:null,faceIndex:r,uv:null,uv1:null})}}function bi(t,e,i){const n=e.projectionMatrix,l=t.material.resolution,o=t.matrixWorld,r=t.geometry,c=r.attributes.instanceStart,a=r.attributes.instanceEnd,h=Math.min(r.instanceCount,c.count),m=-e.near;X.at(1,J),J.w=1,J.applyMatrix4(e.matrixWorldInverse),J.applyMatrix4(n),J.multiplyScalar(1/J.w),J.x*=l.x/2,J.y*=l.y/2,J.z=0,st.copy(J),at.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,d=h;u<d;u++){if(N.fromBufferAttribute(c,u),U.fromBufferAttribute(a,u),N.w=1,U.w=1,N.applyMatrix4(at),U.applyMatrix4(at),N.z>m&&U.z>m)continue;if(N.z>m){const T=N.z-U.z,A=(N.z-m)/T;N.lerp(U,A)}else if(U.z>m){const T=U.z-N.z,A=(U.z-m)/T;U.lerp(N,A)}N.applyMatrix4(n),U.applyMatrix4(n),N.multiplyScalar(1/N.w),U.multiplyScalar(1/U.w),N.x*=l.x/2,N.y*=l.y/2,U.x*=l.x/2,U.y*=l.y/2,j.start.copy(N),j.start.z=0,j.end.copy(U),j.end.z=0;const w=j.closestPointToPointParameter(st,!0);j.at(w,Ot);const b=Un.lerp(N.z,U.z,w),S=b>=-1&&b<=1,k=st.distanceTo(Ot)<be*.5;if(S&&k){j.start.fromBufferAttribute(c,u),j.end.fromBufferAttribute(a,u),j.start.applyMatrix4(o),j.end.applyMatrix4(o);const T=new M,A=new M;X.distanceSqToSegment(j.start,j.end,A,T),i.push({point:A,pointOnLine:T,distance:X.origin.distanceTo(A),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class yi extends Ye{constructor(e=new sn,i=new xt({color:Math.random()*16777215})){super(e,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,i=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*i.count);for(let o=0,r=0,c=i.count;o<c;o++,r+=2)jt.fromBufferAttribute(i,o),zt.fromBufferAttribute(n,o),s[r]=r===0?0:s[r-1],s[r+1]=s[r]+jt.distanceTo(zt);const l=e.attributes.instanceDistanceStart;if(l!==void 0&&l.count===i.count)l.data.array=s,l.data.needsUpdate=!0;else{const o=new dt(s,2,1);e.setAttribute("instanceDistanceStart",new Se(o,1,0)),e.setAttribute("instanceDistanceEnd",new Se(o,1,1))}return this}raycast(e,i){const n=this.material.worldUnits,s=e.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const l=e.params.Line2!==void 0&&e.params.Line2.threshold||0;X=e.ray;const o=this.matrixWorld,r=this.geometry,c=this.material;be=c.linewidth+l,r.boundingSphere===null&&r.computeBoundingSphere(),Be.copy(r.boundingSphere).applyMatrix4(o);let a;if(n)a=be*.5;else{const m=Math.max(s.near,Be.distanceToPoint(X.origin));a=Vt(s,m,c.resolution)}if(Be.radius+=a,X.intersectsSphere(Be)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),Ve.copy(r.boundingBox).applyMatrix4(o);let h;if(n)h=be*.5;else{const m=Math.max(s.near,Ve.distanceToPoint(X.origin));h=Vt(s,m,c.resolution)}Ve.expandByScalar(h),X.intersectsBox(Ve)!==!1&&(n?gi(this,i):bi(this,s,i))}onBeforeRender(e){const i=this.material.uniforms;i&&i.resolution&&(e.getViewport(it),this.material.uniforms.resolution.value.set(it.z,it.w))}}class an extends sn{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const i=e.length-3,n=new Float32Array(2*i);for(let s=0;s<i;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setPositions(n),this}setColors(e){const i=e.length-3,n=new Float32Array(2*i);for(let s=0;s<i;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setColors(n),this}setFromPoints(e){const i=e.length-1,n=new Float32Array(6*i);for(let s=0;s<i;s++)n[6*s]=e[s].x,n[6*s+1]=e[s].y,n[6*s+2]=e[s].z||0,n[6*s+3]=e[s+1].x,n[6*s+4]=e[s+1].y,n[6*s+5]=e[s+1].z||0;return super.setPositions(n),this}fromLine(e){const i=e.geometry;return this.setPositions(i.attributes.position.array),this}}class vi extends yi{constructor(e=new an,i=new xt({color:Math.random()*16777215})){super(e,i),this.isLine2=!0,this.type="Line2"}}let Bt;const wi=()=>Bt??=Promise.all([In(),Yt("photos.json").then(Rn)]).catch(t=>{throw Bt=void 0,t}),x=t=>document.getElementById(t);class Si{constructor(e,i,n){this.cam=e,this.sky=i,this.pause=n;const s=x("frameFilter");for(const[r,c]of Object.entries({sequences:"Film sequences",fits:"Earth • camera studies",route:"Crew routes",passes:"Earth orbit · viewing passes",leo:"Earth orbit · caption times",disc8:"A8 Earth limb tests",roll8:"A8 magazine 16/A",camera:"Camera views",map:"Lunar centers",workbook:"A11 workbook",index16:"A16 provisional index",sight16:"A16 sightlines",limb16:"A16 limb conflicts",jsc:"A17 JSC index",crew:"Photographer leads",inventory:"Dimensions",media:"NASA records",review:"Discrepancies"}))s.add(new Option(c,r));x("rollPanel").querySelector("details")?.insertAdjacentHTML("beforeend"," "+Lt("frame-coverage.json","Timing coverage")+" "+Lt("frame-evidence.json","Time comparisons and JSC index")+' <a href="./flight-index16.json" target="_blank" rel="noopener">Apollo 16 time and sightline tests →</a>'),x("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),x("scanPanel").replaceChildren()};let o=[0,0];i.addEventListener("pointerdown",r=>o=[r.clientX,r.clientY]),i.addEventListener("pointerup",r=>{if(!this.visible||!this.dots.length||Math.hypot(r.clientX-o[0],r.clientY-o[1])>6)return;const c=i.getBoundingClientRect();let a=r.pointerType==="touch"?20:12,h,m=1/0;for(const u of this.dots){const d=Math.hypot(u.x+c.left-r.clientX,u.y+c.top-r.clientY),y=Math.abs(u.r.p.t-this.latest);(d<a-.3||d<=a+.3&&y<m)&&(a=d,h=u.r,m=y)}h&&this.choose(h,!0)}),x("pinsToggle").onclick=()=>{this.visible=!this.visible,this.marksChanged=!0,x("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},x("priorFrame").onclick=()=>this.move(-1),x("nextFrame").onclick=()=>this.move(1),x("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=r=>{r.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const r=this.shown[this.select.selectedIndex];r&&this.choose(r,!0)},x("followFrames").onclick=()=>this.follow(!0),this.density.onclick=r=>{const c=(r.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;if(this.timed.length)this.choose(this.nearest(c),!0);else{const a=this.shown.find(h=>h.p.from!=null&&h.p.from<=c&&c<h.p.to);a&&this.choose(a,!0)}}}cam;sky;pause;index;chosen;altOption;timed=[];bars=document.createElement("canvas");marksChanged=!0;viewMatrix=new ht;lastView=new ht;projection=new Map;records=[];current;shown=[];overlay=x("exposures");density=x("density");visible=!0;dots=[];segment=[];spans=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=x("flightScan");async inspect(){const e=this.current;if(!e)return;this.pause();const{id:i,photo:n}=e,s="./photos.html#id="+encodeURIComponent(i);if(!n||!n.scans?.length&&!Dt(n)&&!n.hosted){location.href=s;return}const l=x("scanPanel");this.dialog.querySelector("strong").textContent=i,this.dialog.querySelector("a").href=s,l.textContent="Loading catalog…",this.dialog.showModal();try{const[o,r]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(c=>Yt(c+".json"))));this.dialog.open&&this.current===e&&(this.release=pn(l,n,o,r,null,()=>{}))}catch{this.savedCatalog=void 0,l.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return x("frameSelect")}get search(){return x("frameSearch")}clear(){this.marksChanged=!0,this.generation++,this.dialog.open&&this.dialog.close(),x("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.index=void 0,this.chosen=void 0,this.altOption=void 0,this.projection.clear(),this.latest=0,this.search.value="",x("frameFilter").value="";for(const e of["exposures","rollPanel","pinsToggle","density","openFrame"])x(e).hidden=!0}async load(e,i,n,s){const l=this.generation,[o,r]=await wi();if(l!==this.generation)return;this.index=o;const c=e.id==="astp"?75:+e.id.slice(1),a=new Map(r.filter(b=>b.m===c).map(b=>[b.id,b]));if(this.records=Object.entries(o.frames).filter(([,b])=>b.m===c).map(([b,S])=>({id:b,p:S,photo:a.get(b)})),!this.records.length)return;this.active=e,this.point=i,this.jump=n,this.duration=e.duration_s||0,this.records.sort((b,S)=>(b.p.t??b.p.from??1/0)-(S.p.t??S.p.from??1/0)||b.id.localeCompare(S.id));const h=this.records.filter(b=>b.p.from!=null&&b.p.t==null),m=this.records.reduce((b,S)=>b+(S.photo?.scans?.length||0),0);x("rollStats").textContent=this.records.length.toLocaleString()+" records · "+m.toLocaleString()+" scans · "+this.records.filter(b=>b.p.t!=null).length.toLocaleString()+" timed · "+h.length.toLocaleString()+" intervals"+(o.evidence?c===16&&!o.index16?" · A16 editorial index unavailable":"":" · Base catalog only"),x("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,x("pinsToggle").hidden=!this.duration,this.filter(!1);const u=new URLSearchParams(location.hash.split("?")[1]),d=u.get("frame")===s&&!u.has("photo"),y=u.get("cue")||(d?"pass":""),w=this.records.find(b=>b.id===s);w?this.choose(w,!d,!1,y):this.follow(!1)}nearest(e){let i=0,n=this.timed.length;for(;i<n;){const s=i+n>>1;this.timed[s].p.t<e?i=s+1:n=s}return i&&(!this.timed[i]||e-this.timed[i-1].p.t<=this.timed[i].p.t-e)&&i--,this.timed[i]}follow(e){if(this.timed.length)this.choose(this.nearest(this.latest),e);else if(this.shown.length){const i=this.shown.find(n=>n.p.from!=null&&n.p.from<=this.latest&&n.p.to>=this.latest);this.choose(i||this.shown[0],!1)}}filter(e=!0){const i=x("frameFilter").value,n=this.search.value.toLowerCase().trim();this.shown=this.records.filter(s=>{const{p:l,photo:o}=s;return i==="timed"&&l.t==null||i==="window"&&(l.t!=null||l.from==null)||i==="other"&&(l.t!=null||l.from!=null)||i==="scan"&&!o?.scans?.length||At(l,i)===!1?!1:!n||[s.id,o?.caption,fn(l),...o?.scans||[]].join(" ").toLowerCase().includes(n)}),this.timed=this.shown.filter(s=>s.p.t!=null&&s.p.t>=0&&s.p.t<=this.duration&&s.p.kind!=="ground"),this.density.hidden=!this.duration||!this.timed.length&&!this.shown.some(s=>s.p.from!=null),x("followFrames").hidden=!this.timed.length,this.density.title=this.timed.length?"Timed photographs. Select the nearest frame.":"Overlapping intervals. Select a record covering that time.",this.key="",this.buildDensity(),this.project(!1),this.altOption=void 0,this.select.innerHTML=this.shown.map(({id:s,p:l})=>`<option value="${g(s)}">${g(s)} · ${Re(l)}</option>`).join(""),e&&(this.shown.length?this.choose(this.shown[0],!0):(x("frameDetails").textContent="No records match this search.",this.current=void 0,this.chosen=void 0,x("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(e){const i=this.shown[this.select.selectedIndex+e];i&&this.choose(i,!0)}refresh(){const e=this.select.selectedIndex;x("priorFrame").toggleAttribute("disabled",e<=0),x("nextFrame").toggleAttribute("disabled",e<0||e>=this.shown.length-1),this.marksChanged=!0,this.draw(),this.paintDensity()}choose(e,i,n=!0,s=""){if(!this.active)return;this.shown.includes(e)||(this.search.value="",x("frameFilter").value="",this.filter(!1)),this.altOption&&this.current&&(this.altOption.textContent=this.current.id+" · "+Re(this.current.p)),this.altOption=void 0,this.current=e,this.select.value=e.id;const{id:l,photo:o}=e,r=mn(this.index,e.p),c=r.find(E=>E.key===s)||r[0],a=this.chosen=c.frame;a!==e.p&&(this.altOption=this.select.selectedOptions[0],this.altOption.textContent=l+" · "+Re(a));const h=this.active.events.find(E=>E.id===a.event),m=Rt(l),u=o?Dt(o)||(o.contact?"./"+o.contact.file:o.field?"./"+o.field.file:""):"",d=o?.hosted?"Open hosted scan":o?.scans?.length?"Open original"+(o.scans.length>1?"s":""):"Photo record",y=a.kind==="surface"?"Landing area":a.kind==="ground"?"Ground record":a.kind==="flight"?"Flight":"Unlocated",w=x("openFrame");w.hidden=!1,w.innerHTML=(u?'<img alt="" src="'+u+'">':"")+"<span>"+g(l)+"<small>"+d+" →</small></span>";const b=c.key==="stereo8"||c.key.startsWith("test")?"Geometry test only. The exposure time is unknown.":ze(a)?"Lunar module. The command module marker shows a different vehicle.":gn(a)?"Camera fit on the modeled flight path. The actual shutter time is unknown.":a.kind==="ground"?"Ground record. No spacecraft location assigned.":a.t!=null?(a.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":It(a).length>1?"Separate bands show candidate passes. Choose a pass to compare the view.":a.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",S=a.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+a.m+'">Photo walk</a>':"",k=a.track?.map(([E,C])=>`<a class="btn" href="${g(bn(a.m,E,C))}">Play ${g(E[0].toUpperCase()+E.split("-")[0].slice(1))} · EVA ${E.at(-1)} →</a>`).join("")||"",T=yn(a)?`<a class="btn" href="${g(Rt(l,!0))}">${vn(a)||(At(a,"camera")?"Camera view":"Overhead map")} →</a>`:"",A=r.length>1?`<label class="compareCues">Time source<select aria-label="Compare time references for this frame" id="cueSelect">
   ${r.map(E=>`<option value="${g(E.key)}"${E===c?" selected":""}>${g(E.frame.basis)} · ${Re(E.frame)}</option>`).join("")}
   </select></label>`:"";if(x("frameDetails").innerHTML=`<a href="${m}" class="frameImage">${u?'<img src="'+u+'" alt="'+g(l)+'">':"<span>"+g(l.split("-").at(-1))+"</span>"}</a>
   <div><strong>${g(l)}</strong> <span class="cue">${Re(a)}</span>
   <p>${g(a.label)} · ${g(a.basis)} · ${y}${a.conflict?" · Check sources":""}</p>
   ${a.study?`<p>INFERRED · ${g(a.study.title)}. ${a.study.inherited?"Alignment uses frame 2650. ":""}<a class="btn" href="${g(wn(a.study))}">Compare alignment →</a></p>`:""}
   ${Sn(l,a)}
   ${xn(a,"path")}
   ${a.leo?`<p>${g(Kn(a.leo,a.earlier?.target))} <a class="btn" href="${g(a.leo.sourceUrl)}">NASA record</a></p>`:""}
   ${a.disc8?`<p>${g(a.disc8.subject)} · ${a.basis===kn?"Radius-based time rounded to a minute. ":""}Low confidence. ${g(a.disc8.note)}</p>`:""}
   ${a.index16?`<p>${g(a.index16.caption)} · INFERRED</p>`:""}
   <p>${b} ${g(En(a))} ${h?"Prior event · "+g(h.label):""}</p>
   ${A}
   <a class="btn" href="${m}">${d} →</a>${T}${o?.station2?` <a class="btn" href="./photos.html#m=17&type=station2&id=${g(l)}&view=stereo">3D boulder →</a>`:""}${$n(l)?` <a class="btn" href="./photos.html#m=12&type=surveyor&id=${g(l)}&view=stereo">3D Surveyor III →</a>`:""}${k}${S}${Mn(a,l)}${Tn(l)}${a.disc8?.fit?` <a class="btn" href="${g(Dn(l))}">Measure the disc →</a>`:""}${o?.plate||o?.edition?.earth?` <a class="btn" href="./earth.html#${g(l)}">Earth lab →</a>`:""}
   <a href="${g(a.source)}" target="_blank" rel="noopener">Evidence →</a></div>`,A){const E=x("cueSelect");E.onchange=()=>{this.choose(e,!0,!0,E.value),x("cueSelect").focus({preventScroll:!0})}}this.range(),i&&this.duration&&(a.t!=null||a.from!=null)&&this.jump?.(a.t??a.from),n&&i&&history.replaceState(null,"",An(l,a.m,c.key)),this.refresh()}range(){this.segment=[];const e=this.chosen;if(this.spans=e?It(e):[],this.density.dataset.windows=String(this.spans.length),!(!e||ze(e)||e.t!=null||e.from==null||e.to==null||!this.point||!this.duration))for(const{from:i,to:n}of this.spans){const s=this.active&&Qt[this.active.id]?Math.min(n-i,Pe(this.active.id)):n-i,l=[],o=this.spans.length===1?480:120;for(let r=0;r<=o;r++)l.push(this.point(i+s*r/o,e.kind==="surface"));this.segment.push(l)}}project(e=!0){!this.active||!this.point||!this.duration||(this.marksChanged=!0,e&&this.projection.clear(),this.dots=this.timed.filter(i=>!ze(i.p)).map(i=>{const n=i.p.kind+i.p.t;return this.projection.has(n)||this.projection.set(n,this.point(i.p.t,i.p.kind==="surface")),{r:i,v:this.projection.get(n),x:-1e5,y:-1e5}}),e&&(this.range(),this.paintDensity(),this.draw()))}tick(e,i){if(this.latest=e,!this.active||!this.duration||i&&performance.now()-this.lastFollow<150)return;const n=x("photoClock");if(n.textContent="T+ "+$e(e)+" · GET "+$e(bt(this.active.id==="a17"?17:0,e)),this.lastFollow=performance.now(),this.timed.length){const s=this.nearest(e);this.key!==s.id&&(x("followFrames").textContent="Nearest · "+s.id,this.key=s.id)}this.paintDensity()}buildDensity(){if(this.density.hidden)return;const e=this.bars,i=600,n=28;e.width=i,e.height=n;const s=e.getContext("2d"),l=new Uint16Array(i);for(const r of this.timed)l[Math.min(i-1,Math.floor(r.p.t/this.duration*i))]++;if(!this.timed.length){const r=new Int32Array(i+1);for(const{p:a}of this.shown)a.from!=null&&a.to!=null&&(r[Math.floor(a.from/this.duration*i)]++,r[Math.ceil(a.to/this.duration*i)]--);let c=0;for(let a=0;a<i;a++)c+=r[a],l[a]=c}const o=Math.log1p(Math.max(...l));s.fillStyle=this.timed.length?"#8abdd2":"#334e69",l.forEach((r,c)=>{r&&s.fillRect(c,n,1,-(4+(n-4)*Math.log1p(r)/o))})}paintDensity(){if(this.density.hidden)return;const e=this.density,i=this.bars.width,n=this.bars.height;(e.width!==i||e.height!==n)&&(e.width=i,e.height=n);const s=e.getContext("2d");s.clearRect(0,0,i,n),s.drawImage(this.bars,0,0);const l=this.chosen;if(l)if(s.fillStyle="#ffb95494",l.t!=null)s.fillRect(l.t/this.duration*i-1,0,3,n);else for(const{from:o,to:r}of this.spans)s.fillRect(o/this.duration*i,0,Math.max(1.5,(r-o)/this.duration*i),n);s.fillStyle="#fff",s.fillRect(this.latest/this.duration*i,0,1.5,n)}draw(){const e=this.overlay;if(e.hidden)return;const i=e.clientWidth,n=e.clientHeight,s=Math.min(2,devicePixelRatio);(e.width!==Math.round(i*s)||e.height!==Math.round(n*s))&&(e.width=Math.round(i*s),e.height=Math.round(n*s),this.marksChanged=!0);const l=this.viewMatrix.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(!this.marksChanged&&this.lastView.equals(l))return;this.lastView.copy(l),this.marksChanged=!1;const o=e.getContext("2d");if(o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,i,n),!this.visible)return;const r=new M,c=h=>(r.copy(h).applyMatrix4(l),r.x=(r.x+1)*i/2,r.y=(1-r.y)*n/2,Math.abs(r.z)<1);for(const h of this.segment){let m=!1;o.beginPath();for(const u of h){if(!c(u)){m=!1;continue}m?o.lineTo(r.x,r.y):o.moveTo(r.x,r.y),m=!0}o.strokeStyle="#ffbb55ac",o.lineWidth=6,o.stroke(),this.chosen?.kind==="surface"&&c(h[0])&&(o.beginPath(),o.arc(r.x,r.y,14,0,Math.PI*2),o.lineWidth=3,o.stroke())}o.fillStyle="#ffc675be";for(const h of this.dots){if(!c(h.v)){h.x=h.y=-1e5;continue}h.x=r.x,h.y=r.y,o.fillRect(r.x-1.5,r.y-1.5,3,3)}const a=this.chosen;if(a?.t!=null&&!ze(a)&&a.kind!=="ground"&&this.point&&c(this.projection.get(a.kind+a.t)||this.point(a.t,a.kind==="surface"))){const{x:h,y:m}=r;o.strokeStyle="#ffbd55",o.lineWidth=2.5,o.beginPath(),o.arc(h,m,13,0,Math.PI*2),o.stroke()}}}const v=t=>document.getElementById(t),_e=v("scrub"),kt=Cn((await(await fetch("./mission/data/core.json")).json()).missions),xi=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],ot="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",ut=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",ot],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",ot],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",ot]],rt=[...kt.map((t,e)=>({id:t.id,name:t.name,title:xi[e]})),...ut.map(([t,e],i)=>({id:"art"+(i+1),name:"Artemis "+t,title:e}))],ce=v("sky"),Et=new jn({canvas:ce,antialias:!0,alpha:!0});Et.setPixelRatio(Math.min(2,devicePixelRatio));const De=new zn,G=new On(38,1,.001,8e3),me=new ni(G,ce),V=new Yn(v("radio"),(t,e,i,n)=>{if(ne(!1),t!=null&&le(t/D),e)history.replaceState(null,"","#"+f+"?clip="+encodeURIComponent(e));else if(n!=null)history.replaceState(null,"","#"+f+"?reel="+n);else if(i&&t!=null){const s=i==="guide"?"radio=guide":"record="+encodeURIComponent(i);history.replaceState(null,"","#"+f+"?"+s+"&elapsed="+Math.round(t)),v("plot").scrollIntoView({block:"start"}),_e.focus({preventScroll:!0})}}),ke=new Si(G,ce,()=>{V.pause(),ne(!1)});me.enablePan=!1;const ki=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=ce;!t||!e||(Et.setSize(t,e,!1),G.aspect=t/e,G.updateProjectionMatrix(),$t())});ki.observe(ce);function on(t){const e=new Vn().load(t,()=>et());e.colorSpace=Bn;const i=new Ye(new Jt(1,64,48),new yt({map:e}));return De.add(i),i}const Me=on("./media/earth.jpg"),ye=on("./moon.jpg"),de=new Ye(new Jt(1,24,18),new yt({depthTest:!1}));de.renderOrder=2;De.add(de);const Q=new Ye(de.geometry,new yt({color:"#ffc376",depthTest:!1}));Q.renderOrder=3;Q.visible=!1;De.add(Q);let Le,pt;const We=[Me,ye,de,Q].map((t,e)=>{const i=document.createElement("span");return v("labels").append(i),i.className=e===2?"craft":"",i.textContent=["Earth","Moon","Orion"][e],{target:t,label:i}});let ft,Ee,L=!0,ie=!0,oe=1,Ne=new M,je=!1,f="",Ke="",Te=!1,mt=0,Y=0,D=0,Z=0,P=0,xe,ve,I;const Fe=mi();let ge;const gt=69184,lt=new Gt,pe=[];function et(){if(!je)return;G.updateMatrixWorld();const t=ce.clientWidth,e=ce.clientHeight,i=[];for(const n of[2,3,1,0]){const{target:s,label:l}=We[n],o=s.position.clone().project(G);if(!s.visible||Math.max(Math.abs(o.z),Math.abs(o.x),Math.abs(o.y))>1){l.hidden=!0;continue}const r=Math.round(8+(l.textContent?.length||0)*3.68),c=ee((o.x+1)*t*.5,r+1,t-r-1),a=(1-o.y)*e*.5;l.hidden=!0;for(const h of n===2?[-25,25,-52,52]:[25,-25,52,-52]){const m=a+h;if(!(m<12||m>e-12||i.some(([u,d,y])=>Math.abs(c-u)<y+r+6&&Math.abs(m-d)<26))){l.hidden=!1,l.style.left=c+"px",l.style.top=m+"px",i.push([c,m,r]);break}}}Et.render(De,G),ke.draw()}me.addEventListener("change",et);function $t(){if(!je)return;const t=L&&ie?oe*Math.max(.95,1.88/G.aspect):oe*(L?1.68:1.82)/Math.min(1,G.aspect*1.07);me.target.copy(Ne),me.minDistance=.15,me.maxDistance=t*5,G.position.copy(Ne).add(new M(0,.96,L?.22:.44).normalize().multiplyScalar(t)),me.update(),et()}ce.onkeydown=t=>{const e=G.position.clone().sub(Ne);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new M(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),G.position.copy(Ne).add(e),me.update()};function Xe(t,e){if(!ie||!L)return e;if(I)return qn(I,t,e);const i=ve(t),n=i.length(),s=ve(Math.max(0,t-900)).cross(ve(Math.min(t+900,D))).normalize();return i.normalize(),new M(e.dot(i),e.dot(s),-e.dot(s.cross(i))).multiplyScalar(384.4/n)}function ct(t,e){const i=new an().setPositions(pe.flatMap(s=>s.toArray())),n=new vi(i,new xt({color:t,linewidth:e}));return n.frustumCulled=!1,De.add(n),n}function rn(t,e=!1){if(Fe.update(I,t,e)){for(const n of[ft,Ee])if(n&&!e){const s=n.geometry.getAttribute("instanceStart"),l=n.geometry.getAttribute("instanceEnd");for(let o=0;o<s.count;o++){const r=Fe.line,c=3*o;s.setXYZ(o,r[c],r[c+1],r[c+2]),l.setXYZ(o,r[c+3],r[c+4],r[c+5])}s.needsUpdate=!0,l.needsUpdate=!0}}Ee&&!e&&(Ee.geometry.instanceCount=Fe.cursor)}function ln(){for(const i of[ft,Ee,Le])i&&(De.remove(i),i.material.dispose(),i.geometry.dispose());pe.length=0;const t=I?.report?.companion;if(Le=void 0,t&&f==="a5"){for(let i=0;i<=200;i++)pe.push(Ze(t,t.t[0]+(D-t.t[0])*i/200,new M));Le=ct("#f3b25b",1.8),Le.material.transparent=!0,Le.material.opacity=.68,pe.length=0}if(I?.report?.leo||f==="astp"){rn(P*D,!0);for(let i=0;i<Fe.line.length;i+=3)pe.push(new M().fromArray(Fe.line,i))}else for(let i=0;i<=3e3;i++){const n=(I||L?D:Pe(f))*i/3e3;pe.push(Xe(n,xe(n)))}ft=ct("#607d98",2),Ee=ct(Ke,3.5);const e=new Qe().setFromPoints(pe).expandByPoint(new M);L&&ie&&e.expandByPoint(new M(384.4,0,0)),e.getCenter(Ne),oe=Math.max(...e.getSize(new M).toArray(),15),Me.scale.setScalar(L?oe*.036:6.378137),!L&&I&&(Me.scale.y=6.356752),ye.scale.setScalar(oe*.015),ye.visible=L,de.scale.setScalar(oe*.009),de.material.color.set(Ke),Q.scale.setScalar(oe*.007),We[3].label.className="otherCraft",We[3].label.textContent=f==="astp"?"Soyuz 19":"Descent stage",We[2].label.textContent=f.startsWith("art")?"Orion":f==="astp"?"Apollo CSM":f==="a5"?"Ascent stage":kt.find(i=>i.id===f).name,v("frame").hidden=!L,v("frame").textContent=ie?"Moon fixed":"Earth centered",v("frame").setAttribute("aria-pressed",String(ie)),je=!0,$t(),le(P),ke.project()}function le(t){P=ee(t,0,1),t=P;const e=D*t,i=xe(e),n=Math.round(i.length()*1e3);de.position.copy(Xe(e,i)),L&&ye.position.copy(Xe(e,ve(e))),I&&(Kt(I,e,Me.quaternion),Wn(I,e,ye.quaternion),ie&&L&&(Jn(I,e,lt),Me.quaternion.premultiply(lt),ye.quaternion.premultiply(lt))),Q.visible=!1;const s=I?.report?.companion;s&&e>=s.t[0]&&e<=s.t.at(-1)&&(Ze(s,e,Q.position),Q.visible=de.position.distanceTo(Q.position)>oe*.0165),St(e),pt?.(e),I?.report?.leo||f==="astp"?rn(e):Ee.geometry.instanceCount=Math.floor((L||I?t:e%Pe(f)/Pe(f))*3e3);const l=new Date(Z+e*1e3).toISOString().slice(0,16).replace("T"," "),o=Z+e*1e3-gt,r=f==="art2"?new Date(o).toISOString().slice(0,19).replace("T"," ")+" UTC · "+new Date(Z+e*1e3).toISOString().slice(11,19)+" TDB":l+" UTC";v("reading").innerHTML="<span>"+r+"</span><span>"+n.toLocaleString()+" km from Earth center</span>",ge?.clock(o),_e.value=String(Math.round(t*1e4)),_e.setAttribute("aria-valuetext",v("reading").innerText),ke.tick(e,Te),ei(e);const c=v("replay"),a=v("sync");a&&(a.href="./replay.html#m="+f.slice(1)+"&t="+Math.round(bt(+f.slice(1),e))),c&&(c.href="./mission/#/flight?m="+f+"&t="+Math.round(e)),et()}function ne(t){Te=t,mt=performance.now(),v("start").innerHTML=Zn(t),v("start").setAttribute("aria-label",t?"Pause trajectory":"Play trajectory"),t&&(V.pause(),ge?.pause(),P>=1&&le(0),requestAnimationFrame(cn))}function cn(t){if(!Te||!je)return;const e=Math.max(0,Math.min(.1,(t-mt)/1e3));mt=t,le(Math.min(1,P+e*(Ft()?Ft()/D:1/(L?45:Math.max(25,D/Pe(f)*5))))),P>=1?ne(!1):requestAnimationFrame(cn)}v("reset").onclick=$t;v("start").onclick=()=>{ne(!Te),Te||V.near(P*D)};_e.oninput=()=>{V.pause(),ge?.pause(),ne(!1),le(+_e.value/1e4),V.near(P*D)};v("frame").onclick=()=>{ie=!ie,ln()};function Ht(t,e,i){const n=t?.id==="astp"?75:t?.id.slice(1);Xt(Number(n));const s=t?t.url:ut[e][3],l=t?.crew.map(h=>h.name).join(" · "),o=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:ut[e][2],r=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",c=f==="a13"?"The Earth-centered track follows the lunar flyby continuously from translunar injection through the PC+2 return burn.":"The command module follows a lunar orbit fitted to mission report data using GRGM900C gravity and DE421 tides."+(f==="a15"?" Two intervals also use JPL tracking solutions.":""),a=t?I?.report?.leo?"DERIVED · This Earth-centered view follows the command module through one moving revolution at a time. The full slider spans launch through recovery. The orbit is fitted to reported states and burns. The time printed on a photograph can be much less precise than the plotted track.":ae(f)?"INFERRED · The path estimates spacecraft position between historical controls. Motion through burns, flight angles, entry and staging includes assumptions. Review the source checks and uncertainties above.":f==="a1"?"Ground test record.":`DERIVED · ${c} Near Earth, the model uses EGM96 gravity and estimated thrust in parking orbit. Midcourse arcs are fitted. Powered flight and entry use interpolation. JPL DE421 supplies Moon and Sun positions.`:["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments. The April 2026 clock uses TDB ≈ UTC + 69.184 s, ignoring a periodic difference under 2 ms. Recording and photograph clocks can differ by seconds."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";v("about").innerHTML=`<h3>${g(i)}</h3><p>${g(r)}</p><p>${g(o)}</p>${l?"<p>"+g(l)+"</p>":""}
 ${f==="art2"?'<a class="btn primary" href="./earth.html#art2">Flyby photographs →</a>':""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${f}">${f==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${Number(n)>=1&&Number(n)<=17?`<a class="btn" href="./documents.html#m=${n}&amp;id=JSC_09423">Program report</a>`:""}
 ${t.id==="a4"?'<a class="btn" href="./documents.html#m=4">Entry report</a>':""}
 ${Number(n)>=7&&Number(n)<=17?`<a class="btn" href="./documents.html#m=${n}">Transcripts & press kit</a>`:""}
 ${t.landing?`<a class="btn" href="./worlds.html?m=${n}">Play world</a><a class="btn" href="./photos.html#pans=${f}">Photo walk</a>`:""}
 ${I?.report?.leo?`<a class="btn" href="./flights.html#m=${n}&amp;group=earth">Caption times and positions →</a>`:""}
 ${t.trajectory?`<a class="btn" href="./orbit.html#m=${n}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${n}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(n))?`<a class="btn" id="sync" href="./replay.html#m=${n}">Mission replay</a>`:""}
 ${t.landing?`<a class="btn" href="./film.html#m=${n}">Film rolls</a><a class="btn" href="./rocks.html#m=${n}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(n))?`<a class="btn" href="./science.html#${n}-${n==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(n)>=7&&Number(n)<=17?`<a class="btn" href="./compare.html#a=${n}&b=${n==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${n}">Photos</a>`:""}
 ${ti(f)}
 <details><summary>Method &amp; sources</summary>${a} ${L&&t?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${g(s)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function Ei(){const t=++Y;V.reset(),ne(!1),je=!1,ge?.dispose(),ge=void 0,v("orion").hidden=!0,v("orion").replaceChildren(),Xt(),I=void 0,Pt(),Q.visible=!1,pt=void 0,v("early").hidden=!0,v("early").replaceChildren(),Me.quaternion.identity(),ye.quaternion.identity(),ke.clear();const[e,i]=location.hash.slice(1).split("?"),n=new URLSearchParams(i),s=n.get("photo"),l=rt.find(d=>d.id===e)??rt[8];function o(d){const y=(w,b)=>Xe(w,b&&L?ve(w):xe(w));ke.load(d,y,w=>{V.pause(),ne(!1),le(w/D),V.near(w)},s||n.get("frame")).then(()=>{t===Y&&d.duration_s&&ke.tick(P*D,!1)}).catch(()=>{t===Y&&(v("reading").textContent="Frame mapping unavailable. Reload to retry.")})}f=l.id;const r=f.startsWith("art"),c=r?+f.slice(3)-1:-1,a=kt.find(d=>d.id===f);Ke=r?"#ffb67c":ii[f]||"#81daff",document.documentElement.style.setProperty("--blue",Ke);for(const d of["apollo","artemis"]){const y=v(d);r===(d==="artemis")?(y.setAttribute("aria-current","page"),y.setAttribute("href","#"+f)):y.removeAttribute("aria-current")}v("missions").innerHTML=rt.filter(d=>d.id.startsWith("art")===r).map(d=>`<a href="#${d.id}" ${d===l?'aria-current="page"':""}>${g(d.name)}<small>${g(d.title)}</small></a>`).join("");const h=v("missions").querySelector("[aria-current]");innerWidth<=850?v("missions").scrollLeft=h.offsetLeft-innerWidth/2+h.offsetWidth/2:v("missions").parentElement.scrollTop=h.offsetTop-150;const m=f==="a1"||c>1;for(const d of["sky","labels","playback","legend","reset"])v(d).hidden=m;if(v("plan").hidden=!m,v("title").innerHTML="<b>"+g(f==="astp"?"Apollo–Soyuz":l.name)+"</b><small>"+(f==="a1"?"GROUND TEST":c>1?"INFERRED · PROPOSED":c===0?"DERIVED · PREFLIGHT":c===1?"DERIVED · NAVIGATION":ae(f)?`INFERRED · <a href="#${f}?report=on">${Zt[f]} ↓</a>`:`DERIVED · <a href="./flights.html#m=${f.slice(1)}">Flight evidence →</a>`)+"</small>",document.title=l.name+" · Flight profiles",m){v("plan").innerHTML=f==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${c===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Ht(a,c,l.title),a&&(o(a),V.load({m:1,elapsed:0,duration:0,record:n.get("record")})),document.body.dataset.ready=f;return}if(delete document.body.dataset.ready,v("reading").textContent="Loading trajectory…",L=!Qt[f],P=.45,ie=!0,a){D=a.duration_s,Z=Date.parse(a.launch_utc);const d=n.get("elapsed");if(d&&Number.isFinite(+d)&&(P=ee(+d/D,0,1)),L||Xn(+f.slice(1))||ae(f)){const y=ae(f)?await oi(f):L?await(await fetch("./mission/data/traj-"+f+".json")).json():await Qn(+f.slice(1));if(Y!==t)return;I=y,ve=w=>Hn(y,w,new M),xe=w=>fe(y,w,new M)}else xe=y=>Gn(a,y,new M)}else{const d=await(await fetch("./"+f+".json")).json();if(Y!==t)return;Z=d[0][0],D=(d.at(-1)[0]-Z)/1e3;const y=(w,b)=>{const S=w*1e3+Z;let k=0,T=d.length-1;for(;T-k>1;){const C=k+T>>1;d[C][0]<=S?k=C:T=C}const A=ee((S-d[k][0])/(d[T][0]-d[k][0]),0,1),E=C=>(d[k][C]+A*(d[T][C]-d[k][C]))/1e3;return new M(E(b),E(b+2),-E(b+1))};xe=w=>y(w,1),ve=w=>y(w,4)}const u=d=>{V.pause(),ne(!1),le(d/D),V.near(d)};if(Pt(a,u),ae(f)&&a&&I){pt=fi(v("early"),a,I,u,n);const d=I.report.early.model.photos.find(y=>y.id===n.get("frame"));f==="a4"&&n.get("report")==="on"&&!d&&!n.has("elapsed")&&!n.has("trace")&&(P=30045/D),d&&!n.has("elapsed")&&(P=ee((d.t??d.get)/D,0,1))}if(Ht(a,c,l.title),ln(),document.body.dataset.ready=f,St(P*D,n.get("event")||void 0),ae(f)&&(n.has("report")||n.has("frame"))&&requestAnimationFrame(()=>{t===Y&&v("early").scrollIntoView({block:"start"})}),a)o(a),V.load({m:a.id==="astp"?75:+a.id.slice(1),elapsed:P*D,duration:D,clip:s?null:n.get("clip"),reel:s?null:n.get("reel"),focus:n.has("radio")||n.has("clip"),guide:n.get("radio")==="guide",record:n.get("record")});else if(f==="art2"){V.load({m:f,elapsed:P*D,duration:D,record:n.get("record")});const d=async()=>{const w=await un(()=>import("./mission-radio-artemis-BmA3TRc6.js"),__vite__mapDeps([0,1,2,3,4,5]),import.meta.url),b=await w.readOrion();Y===t&&(ge=w.setupOrion(v("orion"),b,n,S=>{Y===t&&(Te&&ne(!1),le((S+gt-Z)/(D*1e3)))}),ge.clock(Z+P*D*1e3-gt))},y=()=>{Y===t&&(v("orion").hidden=!1,v("orion").innerHTML="<p>Orion listening index unavailable. <button>Retry</button></p>",v("orion").querySelector("button").onclick=()=>{d().catch(y)})};d().catch(y)}}function dn(){Ei().catch(t=>{console.error(t),v("reading").textContent="Trajectory unavailable. Reload to retry."})}window.addEventListener("hashchange",dn);dn();
