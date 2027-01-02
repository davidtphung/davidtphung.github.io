import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";var t=e({showExpedition:()=>E}),n=`https://marsgps.org/?a=-10.50000,-73.50000&b=-6.30000,-71.00000&mode=eva_walk&trip=melas_candor`,r=Math.PI/180,i=3389.5,a={lat:-10.5,lon:-73.5},o=a.lat*r,s=-6.3*r,c=(-71-a.lon)*r,l=2*Math.asin(Math.hypot(Math.sin((s-o)/2),Math.sqrt(Math.cos(o)*Math.cos(s))*Math.sin(c/2))),u=Math.atan2(Math.sin(c)*Math.cos(s),Math.cos(o)*Math.sin(s)-Math.sin(o)*Math.cos(s)*Math.cos(c)),d=i*l;function f(e,t,n){let r=n%360,i=(r<0?r+360:r)*4096/360-.5,a=Math.max(0,Math.min(2047,(90-t)*2048/180-.5)),o=Math.floor(i),s=Math.floor(a),c=t=>e(o&4095,t)*(1-i+o)+e(o+1&4095,t)*(i-o);return 116*(c(s)*(1-a+s)+c(Math.min(2047,s+1))*(a-s))-8192}var p=(a.lat+-6.3)/2,m=(a.lon+-71)/2,h=1.7,g=360,_=222,v=r*i*Math.cos(p*r)/h,y=r*i/h,b=200,x=Array.from({length:201},(e,t)=>{let n=function(e){let t=Math.max(0,Math.min(1,e))*l,n=Math.asin(Math.sin(o)*Math.cos(t)+Math.cos(o)*Math.sin(t)*Math.cos(u)),s=a.lon+Math.atan2(Math.sin(u)*Math.sin(t)*Math.cos(o),Math.cos(t)-Math.sin(o)*Math.sin(n))/r;return{lat:n/r,lon:s,km:i*t}}(t/b);return{...n,x:g/2+(n.lon-m)*v,y:_/2-(n.lat-p)*y}}),S=x.map(e=>e.x.toFixed(2)+`,`+e.y.toFixed(2)).join(` `);async function C(){let e=new Image;if(e.src=new URL(`planet/mola.png`,document.baseURI).href,await e.decode(),e.naturalWidth!==4096||e.naturalHeight!==2048)throw Error(`Unexpected terrain grid`);let t=document.createElement(`canvas`),n=t.width=160,r=t.height=108,i=Math.floor((360+m)*4096/360-n/2),a=Math.floor((90-p)*2048/180-r/2),o=t.getContext(`2d`);o.drawImage(e,i,a,n,r,0,0,n,r);let s=o.getImageData(0,0,n,r).data;return(e,t)=>s[4*((t-a)*n+e-i)]}var w=e=>(Math.abs(e)<50?`0.0`:(e/1e3).toFixed(1).replace(`-`,`−`))+` km`,T=e=>10+340*e/b;function E(e){let t=x[0],r=x[b],i=(e,t,n,r)=>`
    <g transform="translate(${e} ${t})">
      <circle r="5" fill="#e5efff" stroke="#101722" stroke-width="2"/>
      <rect x="${r<0?-85:10}" y="-14" width="75" height="28" rx="8" fill="#121720de"/>
      <text x="${47*r}" y="5" text-anchor="middle" font-weight="550" font-size="15" fill="white">${n}</text>
    </g>`;e.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
      <span class="tag" style="color:#ffbf91">Fiction · Melas → Candor</span>
      <strong style="font-size:15px;white-space:nowrap">${d.toFixed(1)} km</strong>
    </div>
    <p style="margin:0 0 12px">This great circle crosses canyon walls. <strong>Unsafe for navigation.</strong></p>
    <div style="border-radius:16px;position:relative;background:#27303c;overflow:hidden">
      <canvas aria-hidden="true" style="width:100%;height:100%;position:absolute;inset:0"></canvas>
      <svg role="img" aria-label="North-up relief, Melas to Candor. Select a position along the line with the slider." viewBox="0 0 ${g} ${_}" style="display:block;width:100%;position:relative;cursor:crosshair">
        <path d="M0 37H360 M0 111H360 M0 185H360 M60 0V222 M180 0V222 M300 0V222" stroke="#ffffff19" fill="none" stroke-dasharray="2 4"/>
        <rect x="7" y="36" width="75" height="35" rx="8" fill="#121720a0"/>
        <g fill="white" stroke="#281d1c99" stroke-width="3" paint-order="stroke" font-size="14">
          <text x="14" y="24">N ↑</text>
          <text x="14" y="53">100 km</text>
          <text x="346" y="205" text-anchor="end" data-credit>Loading terrain…</text>
        </g>
        <path d="M15 58v5h${100/h}v-5" stroke="#fff" stroke-width="2" fill="none"/>
        <polyline points="${S}" fill="none" stroke="#141522ac" stroke-width="5"/>
        <polyline points="${S}" fill="none" stroke="#ffffffca" stroke-width="2" stroke-dasharray="4 4"/>
        <polyline data-done fill="none" stroke="#80d5ff" stroke-width="3"/>
        ${i(t.x,t.y,`Melas`,-1)}${i(r.x,r.y,`Candor`,1)}
        <g data-marker><circle fill="#0f1624aa" r="12"/><circle fill="#83daff" stroke="white" stroke-width="2.4" r="6.5"/></g>
      </svg>
    </div>
    <p data-stat style="margin:10px 0 0;display:flex;justify-content:space-between;font-size:13px"></p>
    <svg data-profile role="img" aria-label="Interpolated elevation along the reference arc" viewBox="0 0 360 88" style="width:100%;display:block;cursor:crosshair">
      <defs><linearGradient id="eva-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f0a468" stop-opacity=".45"/><stop offset="1" stop-color="#f0a468" stop-opacity=".025"/></linearGradient></defs>
      <path stroke="#ffffff38" d="M10 80H350 M10 9H350" stroke-dasharray="3 4"/>
      <path data-fill fill="url(#eva-fill)"/>
      <polyline data-curve fill="none" stroke="#ffaf76" stroke-width="2"/>
      <path data-cursor stroke="#a7deff"/>
      <circle data-dot r="5" fill="#8fd8ff" stroke="#122039" stroke-width="1.5"/>
    </svg>
    <input aria-label="Distance along the Melas to Candor great circle" type="range" min="0" max="${b}" value="100" style="margin:0;outline-offset:-2px">
    <output style="display:flex;justify-content:space-between;font-size:14px;gap:8px"></output>
    <p style="display:flex;gap:8px;align-items:center;justify-content:space-between;margin:14px 0 6px">
      <label for="eva-pace">Walking pace</label>
      <select id="eva-pace" style="font-size:16px;min-height:44px;min-width:120px;border:var(--hair);padding:0 10px;border-radius:12px;background:#1d2b3b">
        ${[1,2,3,4].map(e=>`<option value="${e}" ${e===2?`selected`:``}>${e} km/h</option>`).join(``)}
      </select>
    </p>
    <dl><dt>Full walk at this pace</dt><dd data-total></dd><dt>Time to selection</dt><dd data-elapsed></dd></dl>
    <p>Constant speed only. No stops, suit limits, terrain delays or return journey included.</p>
    <details><summary>Route and map sources</summary>
      <p>The shared MarsGPS link supplies the fictional endpoints, 10.5° S 73.5° W and 6.3° S 71° W. Mars Atlas calculates the arc on a sphere of radius 3,389.5 km. The original site's route and predictions are unverified.</p>
      <p>NASA Mars Global Surveyor MOLA via Mars Simulation Project. The display grid averages about 5 km between samples with 116 m vertical steps. The profile interpolates 201 heights from the grid. The map and profile exaggerate relief. Bright tones indicate higher ground, with simulated lighting and faint 1 km contours. Small hazards are unresolved.</p>
      <a href="${n}" target="_blank" rel="noopener noreferrer">MarsGPS reference ↗</a>
      <a href="https://pds-geosciences.wustl.edu/missions/mgs/megdr.html" target="_blank" rel="noopener noreferrer">NASA MOLA ↗</a>
    </details>`;let a=t=>e.querySelector(t),o=a(`input`),s=a(`select`),c=a(`canvas`),l=a(`[data-profile]`),u=[],E=[];function D(){let e=o.valueAsNumber,t=x[e],n=Number(s.value),r=t.km.toFixed(1)+` km`;a(`[data-done]`).setAttribute(`points`,x.slice(0,e+1).map(e=>e.x+`,`+e.y).join(` `)),a(`[data-marker]`).setAttribute(`transform`,`translate(${t.x} ${t.y})`),a(`output`).innerHTML=`<strong>${r}</strong><span>${(-t.lat).toFixed(2)}° S · ${(-t.lon).toFixed(2)}° W</span>`,a(`[data-total]`).textContent=(d/n).toFixed(1)+` hours`,a(`[data-elapsed]`).textContent=(t.km/n).toFixed(1)+` hours`;let i=u.length?`≈ `+w(u[e]):`Unavailable`;o.setAttribute(`aria-valuetext`,r+`, elevation `+i),a(`[data-stat]`).innerHTML=`<span>Elevation ${i}</span>${u.length?`<span>${w(Math.min(...u))} to ${w(Math.max(...u))}</span>`:``}`,l.style.display=u.length?`block`:`none`,u.length&&(a(`[data-dot]`).setAttribute(`cx`,String(T(e))),a(`[data-dot]`).setAttribute(`cy`,String(E[e])),a(`[data-cursor]`).setAttribute(`d`,`M${T(e)} 3V83`))}o.oninput=D,s.onchange=D,e.querySelectorAll(`svg`).forEach(e=>{e.onclick=t=>{let n=e.getScreenCTM();if(!n)return;let{x:r,y:i}=new DOMPoint(t.clientX,t.clientY).matrixTransform(n.inverse()),a=e=>Math.hypot(x[e].x-r,x[e].y-i),s=e===l?Math.round((r-10)*b/340):x.reduce((e,t,n)=>a(n)<a(e)?n:e,0);o.value=String(s),D()}}),D(),C().then(t=>{if(!e.contains(c))return;(function(e,t){let n=e.getContext(`2d`),r=e.width=g*2,i=e.height=444,a=n.createImageData(r,i),o=r+6,s=new Float32Array(o*(i+6));for(let e=-3,n=0;e<i+3;e++)for(let i=-3;i<r+3;i++,n++){let r=m+((i+.5)/2-g/2)/v,a=p-((e+.5)/2-_/2)/y;s[n]=f(t,a,r)}let c=[[35,39,55],[66,64,76],[115,75,66],[156,90,64],[187,114,78],[206,141,92],[225,171,119],[248,215,170]];for(let e=0,t=0;e<i;e++)for(let n=0;n<r;n++){let r=(e+3)*o+n+3,i=s[r],l=(s[r+3]-s[r-3])/575,u=(s[r+o*3]-s[r-o*3])/575,d=(.74+.52*l+.44*u)/Math.hypot(l,u,1),f=Math.abs(i/1e3-Math.round(i/1e3)),p=Math.min(.18,.023+.066*Math.hypot(l,u)),m=(.52+.67*Math.max(-.36,d))*(1-.22*Math.max(0,1-f/p)),h=Math.max(0,Math.min(c.length-1.001,(i+5700)/1300)),g=Math.floor(h),_=h-g;for(let e=0;e<3;e++)a.data[t++]=m*(c[g][e]*(1-_)+c[g+1][e]*_);a.data[t++]=255}n.putImageData(a,0,0)})(c,t),u=x.map(e=>f(t,e.lat,e.lon));let n=Math.min(...u),r=Math.max(...u);E=u.map(e=>80-71*(e-n)/Math.max(1,r-n));let i=E.map((e,t)=>T(t).toFixed(1)+`,`+e.toFixed(1)).join(` `);a(`[data-curve]`).setAttribute(`points`,i),a(`[data-fill]`).setAttribute(`d`,`M10 84L${i}L350 84Z`),a(`[data-credit]`).textContent=`MOLA · relief`,D()}).catch(()=>{e.contains(c)&&(a(`[data-credit]`).textContent=`No elevation grid`)})}export{f as n,t};