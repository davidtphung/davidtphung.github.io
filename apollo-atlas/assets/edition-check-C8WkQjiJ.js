import{e as u}from"./clocks-ULZXHqcU.js";let E;function L(){return E??=fetch("./editions/audit.json").then(e=>{if(!e.ok)throw Error("Missing audit");return e.json()}).then(e=>e.frames).catch(e=>{throw E=void 0,e})}function F(e,t,o){return`<circle cx="${e+.5}" cy="${t+.5}" r="15" fill="none" stroke="#000" stroke-width="7"/>
  <circle cx="${e+.5}" cy="${t+.5}" r="15" fill="none" stroke="${o}" stroke-width="3"/>`}function N(e,t){return`<figure><svg viewBox="0 0 360 360" aria-hidden="true">
 <image href="${u(e)}" width="360" height="360" preserveAspectRatio="xMidYMid meet"/><g/></svg>
 <figcaption>${t}</figcaption></figure>`}async function j(e,t){const o=(await L())[t.id];if(!e.isConnected)return;if(!o?.rank||o.rank.firstId!==t.id)throw Error("Missing match");const{rank:r,affine:n}=o,w=u(r.secondId);if(e.innerHTML=`<p>DERIVED · ${t.id} ranked first among ${r.count-r.flatOmitted} comparable mission previews.
 ${r.aligned?"The same alignment measured on this pair was applied to all candidates. This comparison depends on the fit. ":""}
 Image correlation was ${r.ncc.toFixed(3)} ${r.aligned?"after alignment":"in the same orientation"} and ${r.reflectedNcc.toFixed(3)} with left and right reversed.
 The closest alternative, <a href="#id=${w}">${w}</a>, scored ${r.secondNcc.toFixed(3)}.</p>
 <div class="edition-pair">
  ${N("./mission/thumbs/"+t.id+".webp","Archive preview")}
  ${N("./"+t.file,"NASA copy")}
 </div>
 ${n?`<div class="edition-samples"><button type="button" aria-label="Previous match">←</button>
 <output aria-live="polite"></output><button type="button" aria-label="Next match">→</button></div>
 <p>${n.holdoutInliers} of ${n.holdout} test pairs agree within 3.5 px on a 360 × 360 grid. The median error was ${n.medianValidation.toFixed(3)} px.
 Amber circles mark observed features. The cyan cross predicts the second position from other features.</p>
 <p>The test includes false matches. It checks that two files show the same exposure. It cannot date the image or locate its camera.</p>`:`<p>INFERRED · Low confidence. ${u(o.reason)} The comparison uses the filename, frame ID and brightness pattern.</p>`}
 <a target="_blank" rel="noopener" href="${u(o.preview)}">Archive source →</a>
 <a target="_blank" rel="noopener" href="./editions/audit.json">All measurements →</a>`,!n)return;const k=e.querySelectorAll("button"),S=e.querySelector("output"),[q,D]=e.querySelectorAll("g"),[v,x]=o.previewSize,b=Math.max(v,x),[y,M]=t.size,T=Math.max(y,M),A=i=>(i-179.5)*y/T+179.5,I=i=>(i-179.5)*M/T+179.5,s=n.holdoutPoints.map(([i,a,h,l])=>{const[d,p]=n.H.map(([$,f,H])=>i*$+a*f+H),g=Math.hypot(h-d,l-p);return{u:i,v:a,x:h,y:l,tx:d,ty:p,error:g}}).sort((i,a)=>i.error-a.error);let c=Math.floor(s.length/2);function m(i){c=(c+i+s.length)%s.length;const{u:a,v:h,x:l,y:d,tx:p,ty:g,error:$}=s[c];q.innerHTML=F((a-179.5)*v/b+179.5,(h-179.5)*x/b+179.5,"#ffcc83");const f=`M${A(p)-8.5} ${I(g)+.5}h18m-9 -9v18`;D.innerHTML=F(A(l),I(d),"#ffcc83")+`<path d="${f}" stroke="black" stroke-width="8"/><path d="${f}" stroke="#55e4ff" stroke-width="4"/>`,S.textContent=`${c+1} / ${s.length} · ${$.toFixed(2)} px`}k[0].onclick=()=>m(-1),k[1].onclick=()=>m(1),m(0)}export{j as showCheck};
