import{c as V}from"./three.module-p_pfSDdP.js";import{R as pe,b as me}from"./orbit-2i2zLIHn.js";import{d as fe,v as _,r as B}from"./orbit-model-DX4T-bgU.js";import{l as O,h as A}from"./evidence-kit-ClH1XWJe.js";import{e as w,g as ie}from"./util-B9wKE_wx.js";import"./data-DVq9c97d.js";const H={instrument:"Camera",rover:"Rover",flag:"Flag"},Q=Object.keys(H),K="./observations/photometry.json",ae="./mission/data/traj-a17.json",M=e=>e.id.split("-").at(-1),ve=e=>e.slice(0,-1).replace("T"," ")+" UTC",q=e=>`<p class="caption">${w(e)}</p>`,oe=(e,o,n,c)=>e&&/^-?\d+$/.test(e)&&Number(e)>=o&&Number(e)<=n?Number(e):c,$e=e=>`<span class="kicker">${w(e)}</span>`;async function Y(e){const o=await fetch(e);if(!o.ok)throw Error("No data");return o.json()}function be(e,o,n){const{sun:c,earth:r}=fe(n,o),s=_(e.lat,e.lon),i=_(0,e.lon+90),p=s.clone().cross(i),h=r.clone().sub(s.clone().multiplyScalar(pe)),u=x=>90-x.angleTo(s)/B,f=x=>(Math.atan2(x.dot(i),x.dot(p))/B+360)%360;return{diameter:2*Math.asin(me/h.length())/B,range:h.length()*1e3,elevation:u(h),azimuth:f(h),sun:u(c),phase:(1-Math.cos(h.angleTo(c)))/2}}function J([[e,o],[n,c],[r,s]]){const i=e*c-n*o;if(Math.abs(i)<1e-8)throw Error("Invalid grid");return[[c/i,-o/i],[-n/i,e/i],[(n*s-c*r)/i,(o*r-e*s)/i]]}function W(e,o,n){return[o*e[0][0]+n*e[1][0]+e[2][0],o*e[0][1]+n*e[1][1]+e[2][1]]}function Z(e,o,n){const c=e.grid.matrix,r=J(c),s=e.lensMm/e.pitchMm,i=new V(...W(r,...o),s).normalize(),p=i.clone().cross(new V(0,1,0)).normalize(),h=i.clone().cross(p),u=Math.tan(n*B/2);return Array.from({length:120},(f,x)=>{const m=2*Math.PI*x/120,$=i.clone().addScaledVector(p,u*Math.cos(m)).addScaledVector(h,u*Math.sin(m));return W(c,$.x*s/$.z,$.y*s/$.z)})}function P(e){return`<image href="${w(e.file)}" width="${e.width}" height="${e.height}"/>`}const U=e=>e.map(([o,n])=>(o+.5).toFixed(3)+","+(n+.5).toFixed(3)).join(" ");function re(e){return`<details class="plateCredits"><summary>Time estimates and scan credits</summary>
 ${e.cues.map(o=>`<div>${A(o.index,o.source,"txt")}<time>${o.approx?"≈ ":""}${w(o.time)}</time></div>`).join("")}
 ${q("DERIVED · "+(e.id.startsWith("AS17")?"The replay cue includes a 2 h 40 min advance.":"The comparison uses the route cue as elapsed time.")+" The reference is "+ie(e.elapsed)+" after launch, or "+ve(e.utc)+". Every entry is a timing estimate.")}
 ${q(e.rightsLabel+" · "+e.rights)}
 ${O(A("Surface Journal",e.url),A("Public mirror",e.mirror),A("Scan credit",e.credit))}
 ${q("SHA-256 · "+e.bytes.toLocaleString("en-US")+" bytes")}
 <code>${w(e.sha256)}</code>
 </details>`}function ne(e){return O(A("Open scan · "+e.width+" × "+e.height,e.file),A("Photo record","./photos.html#id="+e.id))}function G(e){return`<dl class="plateStats">${e.map(([o,n])=>`<div><dt>${w(o)}</dt><dd>${w(n)}</dd></div>`).join("")}</dl>`}let ee;async function Fe(e,o){const n=ee??await Y(K);if(e.isConnected){for(const c of o.plates)if(n.sourceSha256[M(c)]!==c.sha256)throw Error("Mismatched photographs");if(ee=n,o.kind==="flag"){const c=await Y(ae).catch(()=>null);e.isConnected&&ke(e,o,n,c)}else Se(e,o,n)}}function we(e,o){const n=e.grid.matrix,c=J(n),r=e.lensMm/e.pitchMm,s=new V(...W(c,...o.center),r).normalize(),i=new V(0,1,0).cross(s).normalize(),p=s.clone().cross(i),h=Math.tan(o.diameter*B/2),u=new V;return(f,x)=>{const m=u.copy(s).addScaledVector(i,f*h).addScaledVector(p,x*h);return W(n,m.x*r/m.z,m.y*r/m.z)}}async function xe(e,o,n,c){const r=new Image;if(r.src=e.file,await r.decode(),!c.isConnected)return;if(r.naturalWidth!==e.width||r.naturalHeight!==e.height)throw Error("Unexpected resolution");const s=document.createElement("canvas"),i=136,p=Math.floor(n.center[0])-i/2,h=Math.floor(n.center[1])-i/2;s.width=i,s.height=i;const u=s.getContext("2d");u.drawImage(r,-p,-h);const f=u.getImageData(0,0,i,i).data,x=c.getContext("2d"),m=c.width,$=x.createImageData(m,m),k=$.data,R=we(o,n);for(let T=0;T<m*m;T++){const C=(T%m+.5-m/2)/(m*.36),b=(Math.floor(T/m)+.5-m/2)/(m*.36);if(C*C+b*b>1.38**2)continue;const[F,t]=R(C,b),g=Math.floor(F),I=Math.floor(t),E=F-g,L=t-I,j=((I-h)*i+(g-p))*4;for(let a=0;a<3;a++){const l=j+a;k[T*4+a]=((1-E)*f[l]+E*f[l+4])*(1-L)+((1-E)*f[l+4*i]+E*f[l+4*i+4])*L}k[T*4+3]=255}x.putImageData($,0,0)}const te=[["whole","Visors"],["flag","Flag"],["glint","Bright spots"],["cross","Crosses"]],ye={whole:{windows:[[236,640,350],[602,866,350]],text:"The two gold visors face different directions. Compare their bright spots, the red and white stripes and the dark calibration crosses."},flag:{windows:[[419,718,154],[760,911,154]],text:"Stripes curve along the right edge of both visors. The image of the flag occupies much more of Schmitt’s visor in the first photograph."},glint:{windows:[[315,657,136],[593,926,136]],text:"Both visors have a bright patch at left. The scans give no calibrated brightness or reflectance."},cross:{windows:[[427,741,128],[736,1040,128]],text:"A thin dark cross appears over each visor. These marks belong to the camera’s calibration grid."}};function ke(e,o,n,c){const r=e.dataset,s=o.plates,i=a=>e.querySelector("#"+a);let p=s[0];const h=n.flag[M(p)].arcs.map(a=>a.level);e.innerHTML=`<div class="surfaceSheet">
  <div class="aotBar" role="group" aria-label="Astronaut in the frame">
   ${s.map(a=>`<button data-switch="${M(a)}">${w(a.caption.split(" ")[0])} · ${M(a)}</button>`).join("")}
  </div>
  <div class="fieldTitle"><strong id="portraitID"></strong><span id="portraitGet"></span></div>
  <div class="fieldPair">
   <figure id="flagOriginal"></figure>
   <div id="flagDetail"></div>
  </div>
  <div class="fieldControls">
   <label for="edgeInput">Edge threshold <span id="edgeLevel"></span></label>
   <input id="edgeInput" type="range" min="0" max="${h.length-1}" step="1" value="2">
   <button id="markEdges" class="secondary" aria-pressed="true">Marks and rings</button>
  </div>
  <p id="plateInterpret" class="edgeResult" aria-live="polite"></p>
  <div id="portraitLinks"></div>
 </div>
 <details id="compareEarth"><summary>Line up the two Earths</summary>
  <p>Turn the second view until the sunlit edges match. Then compare the light and dark details inside the disks.</p>
  <div class="plateTwin itemEarth">
   ${s.map((a,l)=>`<figure><canvas width="192" height="192" aria-label="Earth in ${a.id}"></canvas>
    <figcaption>${M(a)} · ${l?"Rotate":"Fixed"}</figcaption></figure>`).join("")}
  </div>
  <p class="caption" id="diskFailure" hidden>Image comparison unavailable. The calculated scores and archive links are still available.</p>
  <label class="wipeLabel" for="turnEarth">Clockwise rotation <span id="turnValue"></span></label>
  <input id="turnEarth" type="range" min="-180" max="179" step="1" value="0">
  <div class="aotBar"><button id="turnReset">No rotation</button><button id="turnFit"></button></div>
  <p class="edgeResult" id="turnScore" aria-live="polite"></p>
  <details><summary>What does the match test?</summary><div id="turnMethod"></div></details>
 </details>
 <details id="visorViews"><summary>Look inside the visors</summary>
  <div class="aotBar" role="group" aria-label="Compare details in the two helmets">
   ${te.map(([a,l])=>`<button data-visor="${a}">${l}</button>`).join("")}
  </div>
  <div class="plateTwin" id="visorPair"></div>
  <p class="edgeResult" id="visorNote" aria-live="polite"></p>
  ${q("INFERRED · Enlargements from two NASA photographs. We have not flattened the curved reflections or identified people in them. The film grid crosses appear in the same plane as the photograph.")}
 </details>
 <details><summary>How large should Earth look?</summary><div id="portraitCalc"></div></details>
 <div id="portraitSources"></div>`;const u=e.querySelectorAll("[data-switch]"),f=i("edgeInput"),x=i("markEdges"),m=i("compareEarth"),$=i("visorViews"),k=i("turnEarth"),R=i("turnFit"),T=e.querySelectorAll(".itemEarth canvas"),C=e.querySelectorAll("button[data-visor]");let b,F=0;function t(){if(!m.open)return;const a=+f.value,l=n.rotation.trials[a];if(b===l)return;b=l;const y=++F;i("diskFailure").hidden=!0,R.textContent="Fit · "+b.clockwise+"°",i("turnMethod").innerHTML=`<p>DERIVED · Both disks are projected into planes facing their fitted centers, enlarged to equal radii. The second view turns about its center. At gray threshold ${l.level}, searching 360 one-degree rotations for the best correlation in the outer band gives ${l.clockwise}° clockwise.</p>
   <p>The fit samples radii of 27/35 through 32/35 of the apparent disk. We then check fine texture in a separate interior band, 4/35 through 23/35, where the first scan is brighter than 95 out of 255. Correlation runs from −1 to 1. The held-out score is ${l.test.toFixed(3)} at the fitted rotation and ${l.control.toFixed(3)} without it.</p>
   <p>Neighboring samples overlap and the image edges are blurred. This is a relative registration of two photographs using the inferred calibration. The comparison cannot establish absolute camera attitude, individual clouds or the exposure time.</p>`,Promise.all(s.map((d,S)=>{const v=n.flag[M(d)];return xe(d,v,v.arcs[a],T[S])})).catch(()=>{y===F&&(b=void 0,i("diskFailure").hidden=!1)}),g()}function g(){if(!b)return;const a=+k.value;T[1].style.transform=`rotate(${a}deg)`,r.turn=k.value,k.setAttribute("aria-valuetext",Math.abs(a)+" degrees "+(a<0?"counterclockwise":"clockwise")),i("turnValue").textContent=a+"°",i("turnScore").textContent="DERIVED · Interior texture correlation "+b.texture[a+180].toFixed(3)+". The best outer-band match is at "+b.clockwise+"° clockwise.",R.setAttribute("aria-pressed",String(a===b.clockwise)),i("turnReset").setAttribute("aria-pressed",String(a===0))}function I(a){const l=te.find(([d])=>d===a)?.[0]??"whole",y=ye[l];r.visor=l;for(const d of C)d.setAttribute("aria-pressed",String(d.dataset.visor===l));i("visorPair").innerHTML=s.map((d,S)=>{const[v,z,N]=y.windows[S];return`<figure><svg viewBox="${v} ${z} ${N} ${N}" role="img" aria-label="${w(d.subject)} · ${w(y.text)}">
    ${P(d)}</svg><figcaption>${M(d)} · ${d.caption.split(" ")[0]}</figcaption></figure>`}).join(""),i("visorNote").textContent=y.text}function E(){const a=M(p),l=n.flag[a],y=l.grid,d=l.arcs[+f.value],S=r.marks!=="off";t();const v=c?be(o.location,p.elapsed,c):null;r.edge=String(d.level),r.plate=a,r.marks=S?"on":"off",f.setAttribute("aria-valuetext",d.level+" of 255 grayscale"),i("edgeLevel").textContent=d.level+" / 255",x.setAttribute("aria-pressed",String(S)),i("portraitID").textContent=p.id,i("portraitGet").textContent="GET ≈ "+p.cues[2].time;for(const D of u)D.setAttribute("aria-pressed",String(D.dataset.switch===a));const[z,N]=d.center,se=Z(l,d.center,d.diameter),le=v?Z(l,d.center,v.diameter):[],ce=v?"Solid arc · bright edge. Dashed ring · expected Earth.":"Solid arc · bright edge.";i("flagOriginal").innerHTML=`<svg viewBox="0 0 ${p.width} ${p.height}" role="img" aria-label="${w(p.alt)}">
   ${P(p)}
   ${S?`<circle cx="${z+.5}" cy="${N+.5}" r="81" class="targetRing"/>
    ${y.hits.map(([,,D,ge])=>`<circle cx="${D+.5}" cy="${ge+.5}" r="37" class="gridRing"/>`).join("")}`:""}
   </svg><figcaption>${S?"Circles mark "+y.hits.length+" calibration crosses.":"Hosted scan"} · NASA</figcaption>`;const de=S?ce:"Film detail without markings.";i("flagDetail").innerHTML=`<figure>
   <svg viewBox="${z+.5-56} ${N+.5-56} 112 112" role="img" aria-label="Earth detail. ${w(de)}">
   ${P(p)}
   ${S?`<polygon points="${U(se)}" class="fullCircle"/>
   <polyline points="${U(d.samples)}" class="edgeArc"/>
   ${v?`<polygon points="${U(le)}" class="geomRing"/>`:""}`:""}
   </svg><figcaption>${S?`<span class="sampleKey">Bright edge</span> ${v?'<span class="earthKey">Earth</span>':""}`:"112 × 112 px"}</figcaption>
   </figure>
   ${G([["Edge fit",d.diameter.toFixed(2)+"°"],["Model",v?v.diameter.toFixed(2)+"°":"—"]])}`;const he=v?100*(d.diameter/v.diameter-1):0;i("plateInterpret").textContent=v?"DERIVED · At this threshold the lit edge gives a diameter about "+Math.round(he)+"% larger than the geometric Earth. The scan alone cannot tell us why.":"The flight model is unavailable. The measurements and source scans are still readable.";const X=l.arcs.map(D=>D.diameter),ue=v?`${G([["Range",Math.round(v.range).toLocaleString("en-US")+" km"],["Bearing",v.azimuth.toFixed(1)+"°"],["Elevation",v.elevation.toFixed(1)+"°"],["Lit fraction",Math.round(100*v.phase)+"%"],["Sun elevation",v.sun.toFixed(1)+"°"],["Angular size",v.diameter.toFixed(3)+"°"]])}
   <p>DERIVED · At the landing area (${o.location.lat}° N, ${o.location.lon}° E), the flight model gives the direction and distance to Earth. Angular diameter is twice the arcsine of 6,378.137 km divided by that distance. Bearing runs clockwise from lunar north. The phase estimate uses the geocentric direction to the Sun.</p>`:"";i("portraitCalc").innerHTML=`${ue}
   <p>DERIVED · A dark stroke in each of two directions identifies a grid cross. The ${y.hits.length} usable centers give ${y.spacing[0].toFixed(1)} and ${y.spacing[1].toFixed(1)} pixels per interval. Withholding each mark once across three fits gives ${y.heldRms.toFixed(2)} px root mean square error and ${y.heldMax.toFixed(2)} px maximum. There are no marks measured in the black upper field.</p>
   <p>INFERRED · We assume 10 mm between crosses, a 60 mm pinhole lens and a centered optical axis. We extend the fitted grid into the sky. A laboratory calibration of this camera and scan is unavailable. The NASA index confirms the nominal lens.</p>
   <p>DERIVED · We take 71 radial brightness profiles across 140° of the outer sunlit arc and exclude the day–night boundary. The threshold is a gray value from 0 to 255. A cone fit to the outer crossings gives a full diameter of ${Math.min(...X).toFixed(2)}–${Math.max(...X).toFixed(2)}° across all thresholds. The faint circle extends the fit. The dashed ring projects the modeled diameter about the same measured center.</p>
   <p>At this threshold, the error for withheld edge samples is ${d.heldRms.toFixed(3)}° RMS. This describes the consistency of the selected arc. Testing focal lengths of 57 and 63 mm gives ${d.sensitivity.map(D=>D.toFixed(2)+"°").join(" and ")} respectively. Neither test measures absolute accuracy. Film response, blur, optics and scanning all affect the edge.</p>
   ${O(A("Pitch assumption",o.pitch),A("Flight model",ae),A("Landing area",o.location.url),A("Measurements",K))}`}function L(a){p=a,E(),i("portraitLinks").innerHTML=ne(a),i("portraitSources").innerHTML=re(a)}function j(){const a=h.indexOf(Number(r.edge));f.value=String(a<0?2:a),k.value=String(oe(r.turn,-180,179,0)),m.open=!!r.turn,$.open=!!r.visor,$.open&&I(r.visor),L(s.find(l=>M(l)===r.plate)??s[0]),m.open&&g()}m.ontoggle=()=>{m.open?(t(),g()):delete r.turn},$.ontoggle=()=>{$.open?I(r.visor??"whole"):delete r.visor};for(const a of C)a.onclick=()=>I(a.dataset.visor);k.oninput=g,i("turnReset").onclick=()=>{k.value="0",g()},R.onclick=()=>{k.value=String(n.rotation.trials[+f.value].clockwise),g()},x.onclick=()=>{r.marks=r.marks==="on"?"off":"on",E()},f.oninput=E;for(const a of u)a.onclick=()=>L(s.find(l=>M(l)===a.dataset.switch));e.addEventListener("plate-settings",j),j()}function Se(e,o,n){const c=o.plates,r=e.dataset,[s,i]=c.slice(-2),p=t=>e.querySelector("#"+t),h=t=>M(t),u={x:-75,y:-20,w:860,h:756};e.innerHTML=`<div class="surfaceSheet" id="uvStudy">
  <div class="fieldTitle">${$e("Align on")}<span>${h(s)} + ${h(i)}</span></div>
  <div class="aotBar" role="group" aria-label="Choose a reference for alignment">
   ${Q.map(t=>`<button data-align="${t}">${H[t]}</button>`).join("")}
  </div>
  <figure class="uvCompare">
   <svg viewBox="${u.x} ${u.y} ${u.w} ${u.h}" role="img" id="uvImage">
    <defs><clipPath id="wipeClip"><rect id="wipeRect" y="${u.y}" x="${u.x}" height="${u.h}"/></clipPath></defs>
    ${P(s)}
    <g clip-path="url(#wipeClip)"><rect fill="#111f2a" x="${u.x}" y="${u.y}" width="${u.w}" height="${u.h}"/>
     <g id="alignImage">${P(i)}</g>
    </g>
    <rect id="alignBox" rx="5"/>
    <path id="wipeCursor"/>
   </svg>
   <figcaption><span>${h(i)} · Aligned</span><span>${h(s)} · Reference</span></figcaption>
  </figure>
  <label for="wipe" class="wipeLabel">Slide between frames <span id="wipePercent"></span></label>
  <input id="wipe" type="range" min="0" max="100" step="1" value="55">
  <p id="alignNote" class="edgeResult" aria-live="polite"></p>
  <details><summary>How well do they match?</summary><div id="alignMethod"></div></details>
 </div>
 <div class="fieldStrip">
  <h3>All six photographs</h3>
  <div class="contactIndex" role="group" aria-label="Open an unaligned frame">
   ${c.map(t=>`<button data-pick="${h(t)}" aria-label="${t.id} · ${w(t.caption)}">
   <img alt="" width="${t.width}" height="${t.height}" src="${w(t.file)}" loading="lazy">${h(t)}</button>`).join("")}
  </div>
  <div id="rawPlate"></div>
 </div>`;const f=p("wipe"),x=e.querySelectorAll("button[data-align]"),m=e.querySelectorAll("[data-pick]"),$=t=>e.querySelector("#"+t);function k(t){r.plate=h(t);for(const g of m)g.setAttribute("aria-pressed",String(g.dataset.pick===h(t)));p("rawPlate").innerHTML=`<div class="fieldTitle"><strong>${w(t.id)}</strong><span>Route ≈ ${ie(t.elapsed)}</span></div>
   <figure><img width="${t.width}" height="${t.height}" src="${w(t.file)}" loading="lazy" alt="${w(t.alt)}">
   <figcaption>NASA · ${w(t.caption)}</figcaption></figure>
   ${ne(t)}${re(t)}`}function R(){const t=+f.value/100,g=u.w*t;r.split=f.value,$("wipeRect").setAttribute("width",String(g)),$("wipeCursor").setAttribute("d",`M${u.x+g} ${u.y}v${u.h}`),p("wipePercent").textContent=f.value+"%",f.setAttribute("aria-valuetext",f.value+" percent of the view shows "+h(i))}function T(t){r.align=t;const g=n.uv.boxes[t],I=J(g.transform),[E,L,j,a]=g.box;for(const d of x)d.setAttribute("aria-pressed",String(d.dataset.align===t));const l=$("alignBox");for(const[d,S]of Object.entries({x:E,y:L,width:j-E,height:a-L}))l.setAttribute(d,String(S));$("alignImage").setAttribute("transform","matrix("+I.flat().join(" ")+")"),$("uvImage").setAttribute("aria-label","Two cropped NASA photographs aligned around the "+H[t].toLowerCase()+". "+s.alt);const y=t==="flag"?"instrument":"flag";p("alignNote").textContent="DERIVED · The box marks the "+H[t].toLowerCase()+" region. "+g.inliers+" of "+g.n+" test matches land within 4 pixels. With this alignment, the median mismatch at the "+H[y].toLowerCase()+" is "+Math.round(g.cross[y])+" pixels.",p("alignMethod").innerHTML=`${G([["Held median",g.median.toFixed(2)+" px"],["Held RMS",g.rms.toFixed(2)+" px"],["Largest miss",g.maximum.toFixed(1)+" px"]])}
   <p>DERIVED · The viewer shows a crop. A local affine transform moves the left image onto the right one. It can shift, stretch, rotate and shear that view. Dark blue outside the scan means no coverage.</p>
   <p>We found ${n.uv.total} mutual RootSIFT matches across the pair. For each area, the calculation withholds one third of its matches, fits a local transform to the rest, then checks the hidden points. Three rounds test every point once. The displayed overlay uses all points for a robust fit. Error is measured in pixels of ${h(i)}.</p>
   <p>The median shows a typical difference. The root mean square (RMS) and maximum include poor matches. The other regions use the full fit and do not enter its calibration. A different angle, parallax and mismatches can each produce displacement. The comparison alone cannot measure depth.</p>
   ${O(A("Measurements and matched points",K))}`}function C(){f.value=String(oe(r.split,0,100,55)),T(Q.find(t=>t===r.align)??"instrument"),k(c.find(t=>h(t)===r.plate)??s),R()}for(const t of m)t.onclick=()=>k(c.find(g=>h(g)===t.dataset.pick));for(const t of x)t.onclick=()=>T(t.dataset.align);f.oninput=R;const b=$("uvImage"),F=t=>{const g=b.getBoundingClientRect();f.value=String(Math.round((t.clientX-g.left)*100/g.width)),R()};b.onpointerdown=t=>{t.button!==0||!t.isPrimary||(b.setPointerCapture(t.pointerId),F(t))},b.onpointermove=t=>{b.hasPointerCapture(t.pointerId)&&F(t)},e.addEventListener("plate-settings",C),C()}export{J as inverse,Z as outline,Fe as renderSurface,be as skyAt,we as tangent};
