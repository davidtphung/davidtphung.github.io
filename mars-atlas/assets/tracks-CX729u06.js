import{t as e}from"./tracks-BY6qT_bt.js";var t=`c1c3b28f5bfc5a21861eb4393344fe82cebf27b5`,n={mars2020:{name:`Perseverance`,place:`Jezero`,code:`M20`,anchor:2022,utc:`2026-10-28T08:47:17.049Z`},msl:{name:`Curiosity`,place:`Gale`,code:`MSL`,anchor:5100,utc:`2026-12-11T09:05:22Z`}};function r(i,a=`mars2020`,o,s,c){a!==`msl`&&(a=`mars2020`);let{name:l,place:u,code:d,anchor:f,utc:p}=n[a],m=e[a],h=m.length-1,[g,_]=[m[0][0],m[h][0]],v=e=>m.reduce((t,n,r)=>Math.abs(n[0]-e)<=Math.abs(m[t][0]-e)?r:t,0),y=s&&s.fix>=0?s.fix:o===void 0?h:v(o),b=0,x=m.map(e=>e[6]<b?null:b=e[6]),S=e=>{let t=m.map(t=>t[e]);return[Math.min(...t),Math.max(...t)]},[C,w]=S(3),[T,E]=S(4),[D,O]=S(5),k=Math.min(310/(w-C),151/(E-T)),A=m.map(e=>[180+(e[3]-(C+w)/2)*k,94-(e[4]-(T+E)/2)*k]),j=m.map(e=>[9+342*(e[0]-g)/(_-g),78-53*(e[5]-D)/(O-D)]),M=e=>e.map(([e,t])=>e.toFixed(2)+`,`+t.toFixed(2)).join(` `),N=M(A),P=M(j),F=e=>`
    <polyline points="${e}" fill="none" stroke="#8795a5" stroke-width="1.7" vector-effect="non-scaling-stroke"/>
    <polyline data-trace fill="none" stroke="#f7a573" stroke-width="2.2" vector-effect="non-scaling-stroke"/>
    <circle data-fix fill="#fff" stroke="#2377b4" stroke-width="3" r="5"/>`;i.innerHTML=`
    <div style="display:flex;gap:6px">
      ${[`mars2020`,`msl`].map(e=>`<button type="button" data-rover="${e}" aria-pressed="${e===a}" style="flex:1;padding:0;font-size:14px;border:var(--hair);background:${e===a?`#bddfff`:`transparent`};color:${e===a?`#122234`:`white`}">${n[e].name}</button>`).join(``)}
    </div>
    ${a===`msl`?`<button class="row" data-do="gps">Mars GPS · Latest position →</button>`:``}
    <p style="display:flex;justify-content:space-between;gap:6px"><strong>${u} crater</strong><span>${m.length.toLocaleString(`en-US`)} fixes · ${g}–${_} sols</span></p>
    <div style="position:relative;background:#090e16;border:var(--hair);border-radius:15px;overflow:hidden">
      <svg role="img" aria-label="${l} traverse, north up. Orange marks the route through the selected fix." style="display:block;width:100%;cursor:crosshair" viewBox="0 0 360 192">
        <defs><pattern id="track-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 30V0H30" fill="none" stroke="#344253"/></pattern></defs>
        <rect width="360" height="192" fill="url(#track-grid)"/>
        <g data-map>${F(N)}</g>
        <g fill="#d3e5f8" font-size="14"><text x="13" y="21">N ↑</text><text x="13" y="168" data-scale></text></g>
        <path data-bar stroke="white" fill="none" stroke-width="2"/>
      </svg>
      <button type="button" data-detail style="position:absolute;top:5px;right:5px;background:#172436ee;border:var(--hair);font-size:13px;padding:0 12px">Zoom 4×</button>
    </div>
    <svg role="img" aria-label="Elevation profile by mission sol, ranging from ${Math.floor(D)} to ${Math.ceil(O)} metres" viewBox="0 0 360 88" style="display:block;width:100%;cursor:crosshair;margin-top:6px">
      <text x="6" y="15" fill="#dce5ef" font-size="14">Elevation · m</text>
      <text x="354" y="15" fill="#dce5ef" font-size="14" text-anchor="end">${Math.floor(D)} to ${Math.ceil(O)}</text>
      <path d="M9 80L${P} L351 80Z" fill="#e487501f"/>
      ${F(P)}
    </svg>
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px">
      <button type="button" data-prev aria-label="Previous fix">←</button>
      <output style="text-align:center" aria-live="polite"></output>
      <button type="button" data-next aria-label="Next fix">→</button>
    </div>
    <input type="range" aria-label="Mission sol, snapped to nearest fix" min="${g}" max="${_}" value="${m[y][0]}" style="margin:0">
    <dl></dl>
    <p>Orange joins recorded fixes. Gray shows the remaining route. Straight lines interpolate across gaps. Some sols have multiple fixes. Step with the arrows to see each one.</p>
    <details><summary>Sources and limitations</summary>
    <p>Derived from NASA/JPL-Caltech MMGIS via marslog, archived 2 Jan 2027. Unverified against NASA. Position uncertainty unknown. Dates are approximate within about one Earth day. The odometer shows the reported cumulative distance. Lower totals after a higher reading are unavailable here.</p>
    <a target="_blank" rel="noopener noreferrer" href="https://github.com/fitzyracing1/marslog/blob/${t}/data/traverse/${a}.json">Archived fixes ↗</a>
    <a target="_blank" rel="noopener noreferrer" href="https://mars.nasa.gov/mmgis-maps/${d}/Layers/json/${d}_waypoints.json">NASA MMGIS ↗</a></details>`;let I=e=>i.querySelector(e),L=I(`input`),R=I(`[data-prev]`),z=I(`[data-next]`),B=I(`[data-detail]`),V=s?.mag??1;B.textContent=V===1?`Zoom 4×`:`Fit route`;let H=i.querySelectorAll(`[data-trace]`),U=i.querySelectorAll(`[data-fix]`);function W(e){y=Math.min(h,Math.max(0,e)),c?.(a,y,V);let[t,n,r,,,i,,o,s]=m[y],l=new Date(Date.parse(p)+(t-f)*88775244).toISOString().slice(0,10),u=x[y];R.disabled=!y,z.disabled=y===h,L.value=String(t),L.setAttribute(`aria-valuetext`,`Sol ${t}, fix ${y+1} of ${m.length}`),I(`output`).textContent=`Sol ${t} · ≈ ${l} UTC`,I(`dl`).innerHTML=`<dt>Elevation</dt><dd>${i.toFixed(1)} m</dd>
      <dt>Odometer</dt><dd>${u===null?`Unavailable`:(u/1e3).toFixed(3)+` km`}</dd>
      <dt>Position</dt><dd>${Math.abs(o).toFixed(5)}° ${o<0?`S`:`N`} · ${s.toFixed(5)}° E</dd>
      <dt>Fix ${y+1} / ${m.length}</dt><dd>RMC ${n}_${r}</dd>`;let[d,g]=A[y];I(`[data-map]`).setAttribute(`transform`,V===1?``:`translate(180 94) scale(${V}) translate(${-d} ${-g})`),I(`[data-bar]`).setAttribute(`d`,`M14 174v5h${k*2e3}v-5`),I(`[data-scale]`).textContent=V===1?`2 km`:`500 m`,[A,j].forEach((e,t)=>{let[n,r]=e[y];H[t].setAttribute(`points`,M(e.slice(0,y+1))),U[t].setAttribute(`transform`,`translate(${n} ${r}) scale(${t?1:1/V})`)})}L.oninput=()=>W(v(L.valueAsNumber)),L.onkeydown=e=>{e.key.startsWith(`Arrow`)&&(e.preventDefault(),W(y+([`ArrowUp`,`ArrowRight`].includes(e.key)?1:-1)))},R.onclick=()=>W(y-1),z.onclick=()=>W(y+1),B.onclick=()=>{V=V===1?4:1,B.textContent=V===1?`Zoom 4×`:`Fit route`,W(y)},i.querySelectorAll(`svg`).forEach((e,t)=>{e.onclick=n=>{let r=(t?e:I(`[data-map]`)).getScreenCTM();if(!r)return;let{x:i,y:a}=new DOMPoint(n.clientX,n.clientY).matrixTransform(r.inverse());if(t)W(v(g+(i-9)*(_-g)/342));else{let e=e=>Math.hypot(i-A[e][0],a-A[e][1]);W(A.reduce((t,n,r)=>e(r)<e(t)?r:t,0))}}}),i.querySelectorAll(`[data-rover]`).forEach(e=>{e.onclick=()=>{let t=e.dataset.rover;t!==a&&(r(i,t,void 0,void 0,c),I(`[aria-pressed="true"]`).focus({preventScroll:!0}))}}),W(y)}export{r as showTracks};