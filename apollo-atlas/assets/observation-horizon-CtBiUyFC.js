import{R as ve}from"./orbit-CS1iMdWm.js";import{v as me,r as K,s as Y}from"./orbit-model-DM_ebhM2.js";import{e as x,g as C,l as we,h as B}from"./clocks-XoRLx6C_.js";import"./three.module--7FZ5kN_.js";import"./data-BRp7yjAt.js";import"./leo-context-BWXD8MZ9.js";import"./data-pack-WTBqUTpI.js";import"./fflate.module-C6rg_abw.js";const de=t=>"./mission/data/traj-a"+t+".json",Ee=["Catalog center","North","Northeast","East","Southeast","South","Southwest","West","Northwest"],ue=new Map,y=t=>Math.abs(t)<.05?"0.0°":(t>0?"+":"−")+Math.abs(t).toFixed(1)+"°",be=(t,o)=>Math.abs(t).toFixed(2)+"° "+o[t<0?1:0],H=(t,o)=>t.toFixed(2)+" "+o.toFixed(2);function ge(t,o){return o.probes.map((a,c)=>{const l=me(a.lat,a.lon),r=me(0,a.lon+90),p=l.clone().cross(r).normalize(),i=l.clone().multiplyScalar(ve+a.height/1e3),n=t.diameter/2/o.tile.halfKm*100;return{p:a,normal:l,east:r,north:p,point:i,name:Ee[c],x:c?100+n*Math.sin((c-1)*Math.PI/4):100,y:c?100-n*Math.cos((c-1)*Math.PI/4):100}})}function N(t,o,a,c=!1){const l=c?a.clone():a.clone().sub(o.point),r=(Math.atan2(l.dot(o.east),l.dot(o.north))/K+360)%360,p=90-l.angleTo(o.normal)/K,i=r/t.increment,n=Math.floor(i),u=i-n,S=o.p.sky[n%o.p.sky.length],h=o.p.sky[(n+1)%o.p.sky.length],b=((1-u)*S+u*h)*t.scale;return{az:r,elevation:p,horizon:b,clearance:p-b,range:l.length()*1e3}}function Ce(t,o,a,c,l){const r=Y(a,c),p=o[l],i=o.map(h=>N(t,h,r.sc)),n=N(t,p,r.sun,!0),u=N(t,p,r.earth),S=90-r.sc.clone().sub(p.normal.clone().multiplyScalar(ve)).angleTo(p.normal)/K;return{sc:i,sun:n,earth:u,sphere:S,height:r.height}}function Le(t,o){const a=t.model.marks,c=Math.max(Math.ceil(o.orbit.t0),Math.min(a[0].elapsed-100,t.elapsed-720)),l=Math.min(Math.floor(o.orbit.t1),Math.max(a.at(-1).elapsed+100,t.elapsed+720));return{min:c,max:l}}async function fe(t){const o=await fetch(t);if(!o.ok)throw Error("File unavailable");return o.json()}function Ae(t,o){const{width:a,halfKm:c,heights:l}=o.tile,r=t.getContext("2d");if(!r)return;const p=r.createImageData(a,a),i=c*2e3/(a-1);for(let n=0;n<a*a;n++){const u=n%a,S=Math.floor(n/a),h=(l[u===a-1?n:n+1]-l[u?n-1:n])/(2*i),b=(l[S===a-1?n:n+a]-l[S?n-a:n])/(2*i),D=(h*.66+b*.66+.358)/Math.sqrt(1+h*h+b*b),z=Math.min(191,Math.max(23,D*181+27));p.data.set([z*.95,z,z*1.08,255],4*n)}r.putImageData(p,0,0)}const ze=t=>Math.abs(t.clearance)<.5?"Near the skyline":t.clearance>0?"Above the skyline":"Below the skyline",$=(t,o)=>`<div>${x(t)}<strong id="${o}"></strong></div>`,X=(t,o)=>`<a class="txt" id="${o}" href="#">${x(t)} <span aria-hidden="true">→</span></a>`;async function Pe(t,o,a,c={}){const l=a.model,r=o.places[l.feature],p=l.offset,[i,n]=await Promise.all([ue.get(r.id)??fe(r.tile),fe(de(a.m))]);if(!t.isConnected)return;if(!n.orbit?.track||n.id!=="a"+a.m||!n.moon.earth||i.feature!==r.id||i.probes.length!==9)throw Error("Data mismatch");ue.set(r.id,i);const u=ge(r,i),S=ge(r,{...i,probes:i.neighbors}),{min:h,max:b}=Le(a,n),D=a.elapsed,z=c.time!==void 0&&c.time>=h&&c.time<=b?c.time:D;let f=c.probe!==void 0&&u[c.probe]?c.probe:0;const Z=l.marks,ye=r.diameter/2/i.tile.halfKm*100,ee=o.cases.filter(e=>e.model?.feature===l.feature),Me=a.m===17?"The replay uses updated GET. Subtract 2 h 40 min for launch elapsed.":"The displayed clock counts from launch.",te=i.tile.width;t.innerHTML=`<div class="skyLab">
  <div class="horizonHead"><span>${x(r.name)} · DERIVED</span><span id="probeClock"></span></div>
  <div class="probeRows">
   <figure class="limbMap">
    <div class="probeMap">
     <canvas aria-hidden="true" width="${te}" height="${te}"></canvas>
     <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle class="catalogRim" cx="100" cy="100" r="${ye}"/>
      <text class="rimNorth" x="10" y="15">N ↑</text>
      <path id="pointDir"/>
      ${u.map((e,s)=>`<g transform="translate(${H(e.x,e.y)})" data-spot="${s}"><circle r="8"/><text y="2.7">${s?e.p.name:"C"}</text></g>`).join("")}
      <path d="M10 182v3h${30/i.tile.halfKm*100}v-3"/><text x="10" y="178">30 km</text>
     </svg>
    </div>
    <figcaption>LOLA · Fixed northwest light</figcaption>
    <div class="probeBearing"><span id="probeBearing"></span></div>
   </figure>
   <div class="probeReadout">
    <label class="pickProbe">Select ground position
     <select id="probeIndex">${u.map((e,s)=>`<option value="${s}">${x(e.name)}${s?" · circle":""}</option>`).join("")}</select>
    </label>
    <small id="probeLocation"></small>
    <p class="probeResult" id="probeResult"></p>
    <div class="probeMetrics">
     ${$("CSM angle","probeElevation")+$("Terrain edge","probeHorizon")+$("Clearance","probeGap")+$("Above 0°","probeCount")}
    </div>
    <div class="probeKey"><span>Above</span><span>Near</span><span>Below</span></div>
   </div>
  </div>
  <label class="probeScrub" for="probeTime">Move through the pass <span id="probeT"></span></label>
  <div class="probeTrace">
   <svg viewBox="0 0 500 90" preserveAspectRatio="none" role="img" aria-label="Angle to the command module and angle to the terrain skyline over this pass">
    <path class="zero"/><path class="terrain"/><path class="elevation"/>
    ${Z.map(e=>`<path class="marker" d="M${(e.elapsed-h)/(b-h)*500} 0v90"/>`).join("")}
    <path class="cursor"/>
   </svg>
   <span>CSM</span><span>Terrain</span><small id="highLimit"></small><small id="lowLimit"></small>
  </div>
  <input type="range" id="probeTime" aria-label="Launch elapsed time" min="${h}" max="${b}" step="1" value="${z}">
  <div class="probeTimes"><span>${C(h+p)}</span><span>${p?"GET":"Elapsed"}</span><span>${C(b+p)}</span></div>
  <div class="probeStamps" role="group" aria-label="Call and comparison times">
   ${Z.map(e=>`<button data-moment="${e.elapsed}" class="secondary"><span>${x(e.name)}</span>${C(e.elapsed+p)}</button>`).join("")}
  </div>
  <p id="probeNote" class="caption"></p>
  <p id="probeSensitivity" class="caption"></p>
  <div class="probeLinks">${X("In orbit","probeOrbit")}${X("Flight evidence","probeFlight")}${[11,17].includes(a.m)?X("Replay","probeReplay"):""}</div>
  <details class="probeDetails">
   <summary>Illumination and method</summary>
   <div class="probeMetrics">${$("Sun angle","probeSolar")+$("Sun clearance","probeSunGap")+$("Earth angle","probeEarth")+$("Earth clearance","probeEarthGap")+$("CSM range","probeRange")+$("CSM above sphere","probeSphere")}</div>
   <p>DERIVED · ${x(Me)} The vertical marks identify the listed times. The gold curve follows the command and service module (CSM). The blue curve follows the terrain skyline in its direction. Curves sample every five seconds. The readout uses the selected second.</p>
   <p>The center mark is the IAU location. Eight test points divide a circle ${r.diameter.toFixed(2)} km across into equal angles. The circle uses the catalog diameter and can differ from the actual rim. The arrow gives the local bearing to the spacecraft. The relief map uses constant lighting for comparison.</p>
   <p>The center sensitivity check repeats the calculation at eight positions spaced 45° apart, each 474 m from the center. This tests how a small change in position affects the answer. It measures no statistical uncertainty.</p>
   <p>Each point uses the NASA / GSFC / MIT LDEM_64 height grid. We sample the terrain every 250 m from 250 m to 300 km along rays 0.25° apart. At each step we measure the elevation angle to that terrain point from the selected surface point. The highest angle gives the skyline. The input grid has 64 samples per degree, about 474 m at the equator. Closer obstructions and fine relief can be missed.</p>
   <p>Clearance equals the angle to the body’s center less the terrain angle along its bearing. Near means within 0.5° of the edge, a display guide without a statistical interpretation. The count includes positive clearances. The smooth comparison uses a sphere of radius 1,737.4 km. Sunlight uses the flight model’s geocentric direction. Terrain, track error, solar parallax and the size of the disk matter near zero.</p>
   <p>These modeled lines of sight establish no pointing, image brightness, crew identification or physical cause. Movement of the command module can change the geometry between a look and a spoken report.</p>
   ${we(B("IAU feature "+r.id,r.url),B("LDEM_64 source",o.dem.mirror),B("Skyline samples",r.tile),B("Flight data",de(a.m)))}
   <p class="caption">Grid SHA-256</p><code>${x(o.dem.sha256)}</code>
  </details>
  ${ee.length>1?`<label class="pickProbe otherPass">Compare another pass
    <select id="changePass">${ee.map(e=>`<option value="${x(e.id)}" ${a.id===e.id?"selected":""}>A${e.m} · ${C(e.elapsed+e.model.offset)} · ${x(e.title)}</option>`).join("")}</select>
   </label>`:""}
 </div>`;const T=e=>t.querySelector("#"+e),L=T("probeTime"),G=T("probeIndex"),m=(e,s)=>{T(e).textContent=s},$e=t.querySelector(".probeTrace svg"),j=(e,s)=>{$e.querySelector("."+e).setAttribute("d",s)},ke=t.querySelector("#pointDir"),ae=t.querySelectorAll("[data-spot]"),oe=t.querySelectorAll("[data-moment]");Ae(t.querySelector("canvas"),i);function se(){const e=u[f],s=[];let v=0,k=0;for(let d=h;d<=b;d+=5){const w=N(i,e,Y(n,d).sc);s.push({x:(d-h)/(b-h)*500,s:w}),k=Math.max(k,w.elevation,w.horizon),v=Math.min(v,w.elevation,w.horizon)}k=Math.ceil(k+1),v=Math.floor(v-1);const A=d=>90-(d-v)/(k-v)*90;m("highLimit",k+"°"),m("lowLimit",v+"°"),j("zero","M0 "+A(0)+"h500"),j("terrain","M"+s.map(d=>H(d.x,A(d.s.horizon))).join("L")),j("elevation","M"+s.map(d=>H(d.x,A(d.s.elevation))).join("L"))}function O(){const e=+L.value,s=u[f],v=Ce(i,u,n,e,f),{sun:k,earth:A,sc:d,sphere:w}=v,M=d[f],ne=Math.abs(M.clearance)<.5,U=d.filter(g=>g.clearance>0).length,re=C(e+p),V=ze(M),xe=ne?"near":M.clearance>0?"above":"below";L.setAttribute("aria-valuetext",C(e)+" elapsed, "+s.name+", "+V+", "+y(M.clearance)),m("probeClock",(p?"GET ":"T+ ")+re),m("probeLocation",be(s.p.lat,"NS")+" · "+be(s.p.lon,"EW")),m("probeResult",V),T("probeResult").dataset.view=xe,m("probeElevation",y(M.elevation)),m("probeHorizon",y(M.horizon)),m("probeBearing","CSM bearing "+(M.az%360).toFixed(1)+"°"),m("probeGap",y(M.clearance)),m("probeCount",U+" / 9"),m("probeSolar",y(k.elevation)),m("probeSunGap",y(k.clearance)),m("probeEarth",y(A.elevation)),m("probeEarthGap",y(A.clearance)),m("probeRange",Math.round(M.range)+" km"),m("probeSphere",y(w)),m("probeT",(p?"GET "+re+" · ":"")+"T+ "+C(e)),m("probeNote","At the "+(f?s.name.toLowerCase()+" mark":"catalog center")+", the CSM is "+V.toLowerCase()+". "+(ne?"Small changes to the clock, position or relief may reverse the result.":U===0?"All nine points have zero or negative clearance.":U===9?"All nine points have positive clearance.":"The result varies across the crater.")+" This compares lines of sight, with no camera pointing assumed.");const Se=Y(n,e).sc,ie=S.map(g=>N(i,g,Se).clearance),le=Math.min(...ie),ce=Math.max(...ie);m("probeSensitivity","Clearance at eight points 474 m from the center ranges from "+y(le)+" to "+y(ce)+"."+(le<0&&ce>0?" The sign changes within this area.":"")),T("probeSensitivity").hidden=f!==0;const _=(g,E)=>{T(g)&&(T(g).href=E)};_("probeOrbit","./orbit.html#m="+a.m+"&mode=track&t="+e),_("probeFlight","./flights.html#m="+a.m+"&t="+e),_("probeReplay","./replay.html#m="+a.m+"&t="+(e+p));for(const g of oe)g.setAttribute("aria-pressed",String(Number(g.dataset.moment)===e));j("cursor","M"+(e-h)/(b-h)*500+" 0v90"),ae.forEach((g,E)=>{const he=d[E];g.setAttribute("class",Math.abs(he.clearance)<.5?"near":he.clearance>0?"above":"below"),g.classList.toggle("selected",f===E)});const pe=M.az*K,R=Math.sin(pe),I=-Math.cos(pe),J=s.x,Q=s.y,Te=Math.min(R>0?(190-J)/R:(10-J)/R,I>0?(190-Q)/I:(10-Q)/I),P=Math.min(45,Math.max(14,Te));function F(g,E=0){return H(J+g*R-E*I,Q+g*I+E*R)}ke.setAttribute("d",`M${F(8)}L${F(P)}M${F(P-5,3)}L${F(P)}L${F(P-5,-3)}`)}function q(e,s){const v=f!==e;G.value=""+e,f=e,L.value=""+s,v&&se(),O()}t.addEventListener("sky-position",e=>{const s=e.detail;q(s.probe!==void 0&&u[s.probe]?s.probe:0,s.time!==void 0&&s.time>=h&&s.time<=b?s.time:D)}),G.onchange=()=>q(+G.value,+L.value),L.oninput=O;for(const e of oe)e.onclick=()=>q(f,+e.dataset.moment);ae.forEach((e,s)=>e.addEventListener("click",()=>q(s,+L.value)));const W=T("changePass");W&&(W.onchange=()=>{location.hash="id="+W.value+"&probe="+f}),G.value=String(f),se(),O()}export{Le as bounds,ge as coordinates,N as observe,Pe as renderHorizon,Ce as sample};
