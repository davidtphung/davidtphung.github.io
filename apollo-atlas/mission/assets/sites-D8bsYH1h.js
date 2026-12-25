import{W as we,q as N,R as ge,e as ne,V as w,G as kt,r as pt,F as ve,M as Lt,s as _t,g as G,n as mt,B as st,a as P,Q as yt,t as ye,u as Ot,v as Et,w as X,x as be,y as Ut,z as ae,E as dt,U as oe,H as ft,J as nt,K as xe,N as Me,m as jt,X as Se,Y as ze,b as ke,c as Ee,Z as Ae,_ as Le,o as _e,$ as re,S as Ue,P as Pe,D as De,A as Be,L as Ce,d as $e,h as Oe,i as je}from"./three-Amk-uqoq.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(i){if(i.ep)return;i.ep=!0;const n=e(i);fetch(i.href,n)}})();const Ie=typeof document<"u"&&document.documentElement.hasAttribute("data-mission-assets")?"./mission/":"/apollo-atlas/mission/",q=o=>Ie+o,ot=new Map;function C(o){return ot.has(o)||ot.set(o,fetch(q(o)).then(t=>{if(!t.ok)throw new Error(`${o}: ${t.status}`);return t.json()}).catch(t=>{throw ot.delete(o),t})),ot.get(o)}async function he(o,t,e=1,s=0){let i=await(await fetch(q(o))).arrayBuffer();const n=new Uint8Array(i,0,2);n[0]===31&&n[1]===139&&(i=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());const a=new Int16Array(i),r=new Float32Array(a.length);for(let h=0;h<a.length;h+=t){let l=0;for(let d=0;d<t;d++)l+=a[h+d],r[h+d]=s+l*e}return r}let le,Fe,Te;async function cs(){[le,Fe,Te]=await Promise.all([C("data/core.json"),C("data/systems.json"),C("data/frameworks.json")])}const Pt=o=>le.missions.find(t=>t.id===o),ds=o=>!!Pt(o)?.trajectory,We=o=>C(`data/traj-${o}.json`);let It=null,Re=null;const Ft=new Map,fs=()=>C("data/photos.json").then(o=>{if(!It){for(const t of o.ground)Ft.set(t.k,{id:t.k,k:t.k,m:t.m??"",t:t.t,d:t.d??"",when:t.y,bare:1,g:t.s,nr:t.nr,th:t.th});for(const t of o.photos)(t.f||t.nr||t.out)&&(delete t.th,t.nr=1),Ft.set(t.id,t);It=o}return o}),us=()=>C("data/papers.json").then(o=>Re=o),ps=["a8","a12"],ms=o=>C(`data/voice-${o}.json`),Ve=()=>C("data/panoramas.json").then(o=>o.pans),ws=(o,t)=>{const e=o.frames;if(!e||!t.startsWith(e.mag+"-"))return!1;const s=Number(t.slice(e.mag.length+1));return s>=e.from&&s<=e.to},Tt={a1:"#e8b04a",a4:"#9db4d6",a5:"#9db4d6",a6:"#9db4d6",a7:"#6fb1ff",a8:"#ff8a7a",a9:"#b7a4ff",a10:"#ff9f5a",a11:"#f2c14e",a12:"#8fb8ff",a13:"#ffcf5c",a14:"#7cc7ff",a15:"#ff7f8f",a16:"#8dd0a5",a17:"#e2b562",astp:"#ff9d9d"},ce={a4:{lo:185,hi:18092,inc:32.6},a5:{lo:162,hi:214,inc:31.6},a6:{lo:178,hi:22200,inc:32.6},a7:{lo:228,hi:282,inc:31.6},a9:{lo:192,hi:240,inc:32.6},astp:{lo:217,hi:231,inc:51.8}},de={v:"flight",m:"a11",t:0,o:"",tab:"",q:"",f:"",c:"",lens:""},L={...de},Dt=[],gs=o=>{Dt.push(o)};let bt=0;function xt(o,t="replace"){const e=new Set;for(const s of Object.keys(o))L[s]!==o[s]&&(L[s]=o[s],e.add(s));if(e.size){for(const s of Dt)s(e,!0);t==="push"?(clearTimeout(bt),history.pushState(null,"",Wt())):(clearTimeout(bt),bt=window.setTimeout(()=>history.replaceState(null,"",Wt()),t==="quiet"?700:250))}}function Wt(o=L){const t=new URLSearchParams;o.m!=="a11"&&t.set("m",o.m),o.t&&t.set("t",String(Math.round(o.t)));for(const s of["o","tab","q","f","c","lens"])o[s]&&t.set(s,o[s]);const e=t.toString().replaceAll("%3A",":").replaceAll("%2C",",");return`#/${o.v}${e?"?"+e:""}`}function Rt(){const o=location.hash.match(/^#\/(\w+)\??(.*)$/),t={...de};if(!o)return t;["flight","moon","sites","systems","library"].includes(o[1])&&(t.v=o[1]);const e=new URLSearchParams(o[2]);for(const i of["m","o","tab","q","f","c","lens"]){const n=e.get(i);n!=null&&(t[i]=n.slice(0,200))}const s=Number(e.get("t"));return t.t=Number.isFinite(s)?s:0,t}function vs(o){const t=()=>{const s=Rt();o(s);const i=new Set;for(const n of Object.keys(s))L[n]!==s[n]&&(L[n]=s[n],i.add(n));if(i.size)for(const n of Dt)n(i,!1)},e=Rt();o(e),Object.assign(L,e),addEventListener("popstate",t),addEventListener("hashchange",t)}const ys=(o,t=document)=>t.querySelector(o),it=o=>String(o??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),S=(o,t,e)=>Math.min(e,Math.max(t,o)),x=Math.PI/180,wt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,bs=()=>matchMedia("(max-width: 859px)").matches;function gt(o){if(!o)return NaN;const t=o.startsWith("-")?-1:1,e=o.replace(/^-/,"").split(":").map(Number);return t*(e[0]*3600+(e[1]||0)*60+(e[2]||0))}const Vt=o=>String(o).padStart(2,"0");function xs(o){const t=Math.round(Math.abs(o));return`${o<-.5?"-":""}${String(Math.floor(t/3600)).padStart(3,"0")}:${Vt(Math.floor(t/60)%60)}:${Vt(t%60)}`}function Ms(o){const t=Math.round(Math.abs(o)/60),e=Math.floor(t/1440),s=Math.floor(t/60)%24;return`${o<0?"minus ":""}${e?`${e} day${e>1?"s":""} `:""}${s} hour${s===1?"":"s"} ${t%60} minute${t%60===1?"":"s"}`}function Ss(o,t){if(!o)return"";const e=new Date(Date.parse(o)+t*1e3);return`${e.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})}, ${e.toISOString().slice(11,16)} UTC`}function zs(o,t){return o?new Date(Date.parse(o)+t*1e3).toISOString().replace("T"," ").slice(0,16)+" UTC":""}const ks=(o,t=0)=>o.toLocaleString("en-US",{maximumFractionDigits:t,minimumFractionDigits:t}),Es=(o,t)=>`${Math.abs(o).toFixed(2)}° ${o<0?"S":"N"}, ${Math.abs(t).toFixed(2)}° ${t<0?"W":"E"}`,Ne=o=>{try{return new URL(o).hostname.replace(/^www\./,"")}catch{return"source"}};function As(o){const t=o==="VERIFIED"?"v":o==="DERIVED"?"d":"i";return`<span class="badge ${t}"><svg viewBox="0 0 12 12" aria-hidden="true">${t==="v"?'<circle cx="6" cy="6" r="4.5" fill="currentColor"/>':t==="d"?'<path d="M6 .9 11.1 11H.9z" fill="currentColor"/>':'<circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.4 1.8"/>'}</svg>${t==="v"?"Verified":t==="d"?"Derived":"Inferred"}</span>`}const Ls=(o,t)=>o&&/^https?:/.test(o)?`<a class="src" href="${it(o)}" target="_blank" rel="noopener">${it(t??Ne(o))}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v6M10 2 3 9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span class="vh"> (opens in a new tab)</span></a>`:"";class He{root=document.createElement("div");list=[];v=new w;constructor(t){this.root.className="labels",this.root.dataset.view=t,this.root.hidden=!0,document.getElementById("labels").append(this.root)}add(t,e,s={}){const i=document.createElement(s.click?"button":"span");i.className="label "+(s.cls??""),i.innerHTML=t,s.title&&i.setAttribute("aria-label",s.title),s.click&&(i.type="button",i.tabIndex=-1,i.addEventListener("click",a=>{a.stopPropagation(),s.click()})),this.root.append(i);const n={el:i,pos:e,hide:s.hide,on:!0,prio:s.prio??0,w:0};return this.list.push(n),n}clear(t){this.list=this.list.filter(e=>t&&!t(e)?!0:(e.el.remove(),!1))}update(t,e,s){const i=[],n=this.v;for(const a of[...this.list].sort((r,h)=>h.prio-r.prio)){let r=a.on&&!a.hide?.();if(r&&(n.copy(a.pos).project(t),r=n.z<1&&n.z>-1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05),r){const l=(n.x*.5+.5)*e,d=(-n.y*.5+.5)*s;a.w||=a.el.offsetWidth||60;const c=[l-12,d-12,l+a.w,d+12];i.some(f=>c[0]<f[2]&&c[2]>f[0]&&c[1]<f[3]&&c[3]>f[1])?r=!1:(i.push(c),a.el.style.transform=`translate3d(${l.toFixed(1)}px,${d.toFixed(1)}px,0)`)}const h=r?"":"none";a.el.style.display!==h&&(a.el.style.display=h)}}}class _s{constructor(t,e){this.canvas=t,this.inset=e,this.r=new we({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=N,this.r.setClearColor(0,1),this.dpr=this.max,new ResizeObserver(()=>this.size()).observe(t.parentElement),this.size(),requestAnimationFrame(this.loop);let s=0,i=0,n=0,a=0;t.addEventListener("pointerdown",h=>{a++,s=h.clientX,i=h.clientY,n=performance.now(),a>1&&(n=-1e9)});const r=h=>{a=Math.max(0,a-1),h.type==="pointerup"&&Math.hypot(h.clientX-s,h.clientY-i)<8&&performance.now()-n<500&&this.tap(h.clientX,h.clientY)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("webglcontextlost",h=>{h.preventDefault(),document.getElementById("notice").textContent="The 3D view paused because the graphics context was lost. Reload to bring it back."}),document.addEventListener("visibilitychange",()=>{this.last=0,this.poke()})}canvas;inset;r;view=null;w=1;h=1;dpr=1;dirty=2;last=0;slow=0;fast=0;ray=new ge;max=Math.min(devicePixelRatio||1,2);fps=0;frames=0;poke=()=>{this.dirty=Math.max(this.dirty,2)};tap(t,e){if(!this.view?.tap)return;const s=this.canvas.getBoundingClientRect(),i=(t-s.left)/s.width*2-1,n=-((e-s.top)/s.height)*2+1;this.ray.setFromCamera(new ne(i,n),this.view.camera),this.view.tap(this.ray,t,e),this.poke()}size(){const t=this.canvas.parentElement;this.w=Math.max(1,t.clientWidth),this.h=Math.max(1,t.clientHeight),this.r.setPixelRatio(this.dpr),this.r.setSize(this.w,this.h,!1),this.aim(),this.poke()}aim(){const t=this.view;if(!t)return;const e=this.inset(),s=t.camera;s.aspect=this.w/this.h;const i=(e.r-e.l)/2,n=(e.b-e.t)/2;i||n?s.setViewOffset(this.w,this.h,i,n,this.w,this.h):s.clearViewOffset(),s.updateProjectionMatrix(),this.poke()}show(t){this.view!==t&&(this.view&&(this.view.labels.root.hidden=!0,this.view.leave?.()),this.view=t,t.labels.root.hidden=!1,this.aim(),this.poke())}hide(){this.view&&(this.view.labels.root.hidden=!0,this.view.leave?.(),this.view=null,this.r.clear())}loop=t=>{if(requestAnimationFrame(this.loop),document.hidden||!this.view)return;const e=this.last?t-this.last:16;this.last=t;const s=S(e/1e3,.001,.05);if(this.view.frame(s)&&(this.dirty=Math.max(this.dirty,2)),this.dirty<=0){this.slow=this.fast=0;return}this.dirty--,this.r.render(this.view.scene,this.view.camera),this.view.labels.update(this.view.camera,this.w,this.h),this.frames++,this.fps=this.fps*.9+1e3/e*.1,e>34?(this.slow++,this.fast=0):e<18&&(this.fast++,this.slow=Math.max(0,this.slow-1)),this.slow>14&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.size()):this.fast>240&&this.dpr<this.max&&(this.dpr=Math.min(this.max,this.dpr+.25),this.fast=0,this.size())}}class Ge{constructor(t,e,s){this.cam=t,this.el0=e,this.poke=s,e.addEventListener("pointerdown",n=>{this.enabled()&&(e.setPointerCapture(n.pointerId),this.ps.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.to=null,this.vz=this.ve=this.vd=0,this.ps.size===2&&this.start2())}),e.addEventListener("pointermove",n=>{const a=this.ps.get(n.pointerId);if(!a||!this.enabled())return;const r=n.clientX-a.x,h=n.clientY-a.y;if(a.x=n.clientX,a.y=n.clientY,this.moved=!0,this.onUser?.(),this.ps.size===1)if(this.pan&&(n.shiftKey||n.buttons===2||n.buttons===4))this.slide(r,h);else{const l=.0052*this.dragScale();this.az-=r*l,this.el+=h*l,this.vz=-r*l,this.ve=h*l}else if(this.ps.size===2){const[l,d]=[...this.ps.values()],c=Math.hypot(l.x-d.x,l.y-d.y),f={x:(l.x+d.x)/2,y:(l.y+d.y)/2};this.pinch&&(this.dist*=this.pinch/Math.max(c,1)),this.pan&&this.slide(f.x-this.mid.x,f.y-this.mid.y),this.pinch=c,this.mid=f}this.fix(),this.poke()});const i=n=>{this.ps.delete(n.pointerId),this.ps.size===2?this.start2():this.pinch=0};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("wheel",n=>{if(!this.enabled())return;n.preventDefault(),this.to=null,this.moved=!0;const a=n.deltaMode?n.deltaY*16:n.deltaY;this.vd+=S(a,-160,160)*(n.ctrlKey?.006:.0011),this.onUser?.(),this.poke()},{passive:!1}),e.addEventListener("contextmenu",n=>n.preventDefault())}cam;el0;poke;az=0;el=.4;dist=10;target=new w;min=1;max=1e4;elMin=-1.5;elMax=1.5;pan=!0;to=null;vz=0;ve=0;vd=0;ps=new Map;pinch=0;mid={x:0,y:0};moved=!1;speed=1;onUser;enabled=()=>!0;dragScale=()=>1;key(t){const e=.09*this.dragScale();if(this.to=null,this.moved=!0,t==="ArrowLeft")this.vz-=e*.35;else if(t==="ArrowRight")this.vz+=e*.35;else if(t==="ArrowUp")this.ve+=e*.35;else if(t==="ArrowDown")this.ve-=e*.35;else if(t==="+"||t==="=")this.vd-=.06;else if(t==="-"||t==="_")this.vd+=.06;else return!1;return this.onUser?.(),this.poke(),!0}start2(){const[t,e]=[...this.ps.values()];this.pinch=Math.hypot(t.x-e.x,t.y-e.y),this.mid={x:(t.x+e.x)/2,y:(t.y+e.y)/2}}slide(t,e){const s=this.dist*Math.tan(this.cam.fov*Math.PI/360)*2/this.el0.clientHeight,i=new w,n=new w,a=new w;this.cam.matrixWorld.extractBasis(i,n,a),this.target.addScaledVector(i,-t*s).addScaledVector(n,e*s)}fix(){this.el=S(this.el,this.elMin,this.elMax),this.dist=S(this.dist,this.min,this.max)}go(t,e=wt()){const s={az:t.az??this.az,el:S(t.el??this.el,this.elMin,this.elMax),dist:S(t.dist??this.dist,this.min,this.max),target:(t.target??this.target).clone()},i=Math.PI*2;s.az=this.az+((s.az-this.az)%i+i*1.5)%i-Math.PI,this.vz=this.ve=this.vd=0,e?(this.az=s.az,this.el=s.el,this.dist=s.dist,this.target.copy(s.target),this.to=null):this.to=s,this.poke()}update(t){let e=!1;if(this.to){const i=this.to,n=1-Math.exp(-t*4.2);this.az+=(i.az-this.az)*n,this.el+=(i.el-this.el)*n,this.dist*=Math.pow(i.dist/this.dist,n),this.target.lerp(i.target,n),e=!0,Math.abs(i.az-this.az)+Math.abs(i.el-this.el)<6e-4&&Math.abs(i.dist/this.dist-1)<.0015&&this.target.distanceTo(i.target)<i.dist*8e-4&&(this.az=i.az,this.el=i.el,this.dist=i.dist,this.target.copy(i.target),this.to=null)}else if(!this.ps.size&&Math.abs(this.vz)+Math.abs(this.ve)+Math.abs(this.vd)>1e-5){this.az+=this.vz,this.el+=this.ve,this.dist*=Math.exp(this.vd);const i=Math.exp(-t*(wt()?40:6.5));this.vz*=i,this.ve*=i,this.vd*=Math.exp(-t*12),e=!0,this.fix()}const s=Math.cos(this.el);return this.cam.position.set(this.target.x+this.dist*s*Math.sin(this.az),this.target.y+this.dist*Math.sin(this.el),this.target.z+this.dist*s*Math.cos(this.az)),this.cam.lookAt(this.target),this.cam.updateMatrixWorld(),e}}const W=1.7374;function V(o,t,e=W,s=new w){const i=Math.cos(o*x);return s.set(Math.cos(t*x)*i*e,Math.sin(o*x)*e,-Math.sin(t*x)*i*e)}const Us=o=>[Math.asin(o.y/o.length())/x,Math.atan2(-o.z,o.x)/x],F=1440,Nt=720;let Y=null;const qe=he("data/lola_1440x720.bin",F).then(o=>{Y=o});function Ye(o,t){if(!Y)return 0;const e=Math.min(Nt-1.001,Math.max(0,(90-o)/180*Nt-.5)),s=((t+180)/360*F-.5+F)%F,i=Math.floor(e),n=Math.floor(s),a=s-n,r=e-i,h=(n+1)%F;return(Y[i*F+n]*(1-a)+Y[i*F+h]*a)*(1-r)+(Y[(i+1)*F+n]*(1-a)+Y[(i+1)*F+h]*a)*r}const U=24;class Ps{constructor(t,e=7){this.poke=t,this.maxZ=e,Promise.all([C("tiles/index.json"),qe]).then(([s])=>{this.have=new Set(s.tiles),this.roots=[this.tile(0,0,0),this.tile(0,1,0)],t()})}poke;maxZ;group=new kt;have=new Set;roots=[];L=new pt;busy=0;tick=0;all=[];fr=new ve;m=new Lt;sph=new _t;exaggerate=1;tile(t,e,s,i=!1){const n=`${t}/${e}_${s}`;if(t>this.maxZ||!i&&!this.have.has(n))return null;const a=180/2**t,r=V(90-(s+.5)*a,-180+(e+.5)*a),h={z:t,x:e,y:s,key:n,mesh:null,state:0,kids:null,mid:r,rad:Math.min(W*1.05,W*a*x*.72),used:0};return this.all.push(h),h}load(t){t.state||this.busy>7||(t.state=1,this.busy++,this.L.load(q(`tiles/${t.key}.webp`),e=>{this.busy--,e.colorSpace=N,e.anisotropy=4,t.mesh=new G(this.geo(t),new mt({map:e})),t.mesh.visible=!1,this.group.add(t.mesh),t.state=2,this.poke()},void 0,()=>{this.busy--,t.state=0,t.used=1e12}))}geo(t){const e=180/2**t.z,s=90-t.y*e,i=-180+t.x*e,n=U+1,a=n*n+4*n,r=new Float32Array(a*3),h=new Float32Array(a*3),l=new Float32Array(a*2),d=new w,c=new w,f=new w,m=[],b=Math.max(.06,e/U),p=(v,y,M,D)=>{const B=s-y/U*e,A=i+M/U*e,$=(pe,me)=>W+Ye(pe,me)*1e-6;V(B,A,$(B,A)-D,d),r.set([d.x,d.y,d.z],v*3),l.set([M/U,1-y/U],v*2);const T=Math.min(89.5,Math.max(-89.5,B));c.copy(V(T+b,A,$(T+b,A))).sub(V(T-b,A,$(T-b,A),f));const at=new w().copy(V(T,A+b,$(T,A+b))).sub(V(T,A-b,$(T,A-b),f));at.cross(c).normalize(),h.set([at.x,at.y,at.z],v*3)};for(let v=0;v<n;v++)for(let y=0;y<n;y++)p(v*n+y,v,y,0);for(let v=0;v<U;v++)for(let y=0;y<U;y++){const M=v*n+y;m.push(M,M+n,M+1,M+1,M+n,M+n+1)}const u=W*e*x/U*.35;for(let v=0;v<4;v++)for(let y=0;y<n;y++){const M=v===0?0:v===1?U:y,D=v<2?y:v===2?0:U,B=n*n+v*n+y;if(p(B,M,D,u),y<U){const A=M*n+D,$=v<2?A+1:A+n;m.push(A,B,$,$,B,B+1,A,$,B,$,B+1,B)}}const g=new st;return g.setAttribute("position",new P(r,3)),g.setAttribute("normal",new P(h,3)),g.setAttribute("uv",new P(l,2)),g.setIndex(m),g}update(t,e,s,i){if(this.tick++,!this.roots.length)return;this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(i),this.fr.setFromProjectionMatrix(this.m);const n=s/(2*Math.tan(t.fov*x/2)),a=e.length(),r=Math.sqrt(Math.max(0,a*a-W*W)),h=c=>(this.sph.center.copy(c.mid),this.sph.radius=c.rad,this.fr.intersectsSphere(this.sph)?e.distanceTo(c.mid)-c.rad<r+.16:!1),l=c=>{c.mesh&&(c.mesh.visible=!1),c.kids?.forEach(l)},d=c=>{c.used=this.tick,c.state===0&&this.load(c);const f=Math.max(.002,e.distanceTo(c.mid)-c.rad*.8);if(W*(180/2**c.z)*x/f*n>620&&(c.z===0||h(c))&&c.state===2&&c.mesh){if(!c.kids){const p=[0,1,2,3].map(g=>[c.x*2+(g&1),c.y*2+(g>>1)]),u=c.z+1;c.kids=u<=this.maxZ&&p.some(([g,v])=>this.have.has(`${u}/${g}_${v}`))?p.map(([g,v])=>this.tile(u,g,v,!0)):[]}if(c.kids.length){const p=c.kids.filter(h);for(const u of p){if(u.used=this.tick,u.state!==0)continue;if(this.have.has(u.key)){this.load(u);continue}const g=c.mesh.material.map.clone();g.repeat.set(.5,.5),g.offset.set((u.x&1)*.5,(1-(u.y&1))*.5),u.mesh=new G(this.geo(u),new mt({map:g})),u.mesh.visible=!1,this.group.add(u.mesh),u.state=2}if(p.every(u=>u.state===2))return c.mesh.visible=!1,c.kids.forEach(u=>p.includes(u)?d(u):l(u)),!0}}return c.mesh&&(c.mesh.visible=c.z===0||h(c)),c.kids?.forEach(l),!0};if(this.roots.forEach(d),this.tick%90===0){const c=this.all.filter(f=>f.mesh&&f.z>1);c.length>110&&c.sort((f,m)=>f.used-m.used).slice(0,c.length-90).forEach(f=>{if(f.mesh.visible||f.used>this.tick-60)return;const m=f.mesh.material;m.map.dispose(),m.dispose(),f.mesh.geometry.dispose(),this.group.remove(f.mesh),f.mesh=null,f.state=0})}}get loading(){return this.busy>0}}const ut=.001,Bt=6.378137,R=(o,t,e,s)=>o.set(t*ut,s*ut,-e*ut),Ds=o=>Date.parse(o)/864e5+24405875e-1,Xe=o=>(280.46061837+360.98564736629*(o-2451545))%360*x;function Bs(o,t){const e=o-2451545,s=(280.46+.9856474*e)*x,i=(357.528+.9856003*e)*x,n=s+(1.915*Math.sin(i)+.02*Math.sin(2*i))*x,a=23.439*x;return t.set(Math.cos(n),Math.sin(a)*Math.sin(n),-Math.cos(a)*Math.sin(n))}function Ct(o,t,e,s,i){const n=o.length/t-1,a=S(e/s,0,n),r=Math.min(Math.floor(a),n-1);i(r*t,(r+1)*t,a-r)}function Z(o,t,e){const s=o.moon.xyz;return Ct(s,3,t,o.moon.step,(i,n,a)=>R(e,s[i]+(s[n]-s[i])*a,s[i+1]+(s[n+1]-s[i+1])*a,s[i+2]+(s[n+2]-s[i+2])*a)),e}function Qe(o,t,e){const s=o.moon.sun;return Ct(s,3,t,o.moon.step,(i,n,a)=>R(e,s[i]+(s[n]-s[i])*a,s[i+1]+(s[n+1]-s[i+1])*a,s[i+2]+(s[n+2]-s[i+2])*a)),e.normalize()}const Ht=new yt,Gt=new yt;function Ze(o,t,e){const s=o.moon.quat;return Ct(s,4,t,o.moon.step,(i,n,a)=>{Ht.set(s[i],s[i+2],-s[i+1],s[i+3]),Gt.set(s[n],s[n+2],-s[n+1],s[n+3]),e.copy(Ht).slerp(Gt,a)}),e}const K=new w,qt=new w,J=new w,Yt=new w;function Ke(o,t,e){const s=o.orbit,i=S((t-s.t0)/(s.t1-s.t0),0,1);R(K,s.h0[0],s.h0[1],s.h0[2]).multiplyScalar(1e3),R(qt,s.h1[0],s.h1[1],s.h1[2]).multiplyScalar(1e3),K.lerp(qt,i).normalize(),R(J,s.p[0],s.p[1],s.p[2]).multiplyScalar(1e3),J.addScaledVector(K,-J.dot(K)).normalize(),Yt.crossVectors(K,J);const n=s.angle*i;return e.copy(J).multiplyScalar(Math.cos(n)).addScaledVector(Yt,Math.sin(n)).multiplyScalar(s.r*ut)}const Cs=(o,t)=>{for(const e of o.arcs)if(t>=e.t[0]&&t<=e.t[e.t.length-1])return e.phase;return o.orbit&&t>=o.orbit.t0-400&&t<=o.orbit.t1+400?"lunar-orbit":t<800?"launch":"recovery"},Xt=new w;function $s(o,t,e){for(const a of o.arcs){const r=a.t.length;if(t<a.t[0]||t>a.t[r-1])continue;let h=0,l=r-1;for(;l-h>1;){const b=h+l>>1;a.t[b]<=t?h=b:l=b}const d=(t-a.t[h])/(a.t[l]-a.t[h]||1),c=a.xyz,f=h*3,m=l*3;return R(e,c[f]+(c[m]-c[f])*d,c[f+1]+(c[m+1]-c[f+1])*d,c[f+2]+(c[m+2]-c[f+2])*d)}if(o.orbit&&t>o.arcs[1].t[0]&&t<o.arcs[o.arcs.length-1].t[0])return Ke(o,S(t,o.orbit.t0,o.orbit.t1),e).add(Z(o,t,Xt));const s=o.arcs[0],i=o.arcs[o.arcs.length-1],n=t<s.t[0]?s.xyz.slice(0,3):i.xyz.slice(-3);if(R(e,n[0],n[1],n[2]),t<s.t[0]){const a=Je(28.6,-80.6,o.launch_jd+t/86400,Xt);e.lerpVectors(a,e,Math.pow(S(t/s.t[0],0,1),1.5))}return e}function Je(o,t,e,s,i=Bt){const n=Xe(e)+t*x,a=Math.cos(o*x);return s.set(Math.cos(n)*a*i,Math.sin(o*x)*i,-Math.sin(n)*a*i)}function Os(o,t,e){const s=ce[o.id];if(!s)return e.set(0,Bt,0);const i=6378+(s.lo+s.hi)/2,n=(s.hi-s.lo)/2/i,a=Math.sqrt(398600/i**3),r=a*t;let h=r;for(let m=0;m<8;m++)h=r+n*Math.sin(h);const l=i*(Math.cos(h)-n),d=i*Math.sqrt(1-n*n)*Math.sin(h),c=Math.cos(s.inc*x),f=Math.sin(s.inc*x);return R(e,l,d*c,d*f)}const js=o=>{const t=ce[o];return t?2*Math.PI*Math.sqrt((6378+(t.lo+t.hi)/2)**3/398600):5400},_=new w,At=new w,Q=new w,vt=new w;function Is(o,t,e){Z(o,t,_);const s=_.length();Z(o,t+3600,vt).sub(_),Q.crossVectors(_,vt).normalize(),_.normalize(),At.crossVectors(Q,_);const i=384.4/s;return e.set(e.dot(_)*i,e.dot(Q)*i,-e.dot(At)*i)}function Fs(o,t,e){return Z(o,t,_),Z(o,t+3600,vt).sub(_),Q.crossVectors(_,vt).normalize(),_.normalize(),At.crossVectors(Q,_),e.setFromUnitVectors(_,new w(1,0,0)).premultiply(new yt().setFromUnitVectors(Q.clone().applyQuaternion(e),new w(0,1,0)))}const Qt=new Ut,rt=new w;class fe extends ye{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new Ot(t,3)),this.setAttribute("uv",new Ot(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,s=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),s.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const s=this.attributes.instanceStart;if(s!==void 0&&s.count===e.length/6)s.data.array=e,s.data.needsUpdate=!0;else{const i=new Et(e,6,1);this.setAttribute("instanceStart",new X(i,3,0)),this.setAttribute("instanceEnd",new X(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const s=this.attributes.instanceColorStart;if(s!==void 0&&s.count===e.length/6)s.data.array=e,s.data.needsUpdate=!0;else{const i=new Et(e,6,1);this.setAttribute("instanceColorStart",new X(i,3,0)),this.setAttribute("instanceColorEnd",new X(i,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new be(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Qt.setFromBufferAttribute(e),this.boundingBox.union(Qt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let i=0;for(let n=0,a=t.count;n<a;n++)rt.fromBufferAttribute(t,n),i=Math.max(i,s.distanceToSquared(rt)),rt.fromBufferAttribute(e,n),i=Math.max(i,s.distanceToSquared(rt));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ft.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};dt.line={uniforms:oe.merge([ft.common,ft.fog,ft.line]),vertexShader:`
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
		`};class $t extends ae{constructor(t){super({type:"LineMaterial",uniforms:oe.clone(dt.line.uniforms),vertexShader:dt.line.vertexShader,fragmentShader:dt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Mt=new nt,Zt=new w,Kt=new w,z=new nt,k=new nt,O=new nt,St=new w,zt=new Lt,E=new xe,Jt=new w,ht=new Ut,lt=new _t,j=new nt;let I,H;function te(o,t,e){return j.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),j.multiplyScalar(1/j.w),j.x=H/e.width,j.y=H/e.height,j.applyMatrix4(o.projectionMatrixInverse),j.multiplyScalar(1/j.w),Math.abs(Math.max(j.x,j.y))}function ts(o,t){const e=o.matrixWorld,s=o.geometry,i=s.attributes.instanceStart,n=s.attributes.instanceEnd,a=Math.min(s.instanceCount,i.count);for(let r=0,h=a;r<h;r++){E.start.fromBufferAttribute(i,r),E.end.fromBufferAttribute(n,r),E.applyMatrix4(e);const l=new w,d=new w;I.distanceSqToSegment(E.start,E.end,d,l),d.distanceTo(l)<H*.5&&t.push({point:d,pointOnLine:l,distance:I.origin.distanceTo(d),object:o,face:null,faceIndex:r,uv:null,uv1:null})}}function es(o,t,e){const s=t.projectionMatrix,n=o.material.resolution,a=o.matrixWorld,r=o.geometry,h=r.attributes.instanceStart,l=r.attributes.instanceEnd,d=Math.min(r.instanceCount,h.count),c=-t.near;I.at(1,O),O.w=1,O.applyMatrix4(t.matrixWorldInverse),O.applyMatrix4(s),O.multiplyScalar(1/O.w),O.x*=n.x/2,O.y*=n.y/2,O.z=0,St.copy(O),zt.multiplyMatrices(t.matrixWorldInverse,a);for(let f=0,m=d;f<m;f++){if(z.fromBufferAttribute(h,f),k.fromBufferAttribute(l,f),z.w=1,k.w=1,z.applyMatrix4(zt),k.applyMatrix4(zt),z.z>c&&k.z>c)continue;if(z.z>c){const y=z.z-k.z,M=(z.z-c)/y;z.lerp(k,M)}else if(k.z>c){const y=k.z-z.z,M=(k.z-c)/y;k.lerp(z,M)}z.applyMatrix4(s),k.applyMatrix4(s),z.multiplyScalar(1/z.w),k.multiplyScalar(1/k.w),z.x*=n.x/2,z.y*=n.y/2,k.x*=n.x/2,k.y*=n.y/2,E.start.copy(z),E.start.z=0,E.end.copy(k),E.end.z=0;const p=E.closestPointToPointParameter(St,!0);E.at(p,Jt);const u=Me.lerp(z.z,k.z,p),g=u>=-1&&u<=1,v=St.distanceTo(Jt)<H*.5;if(g&&v){E.start.fromBufferAttribute(h,f),E.end.fromBufferAttribute(l,f),E.start.applyMatrix4(a),E.end.applyMatrix4(a);const y=new w,M=new w;I.distanceSqToSegment(E.start,E.end,M,y),e.push({point:M,pointOnLine:y,distance:I.origin.distanceTo(M),object:o,face:null,faceIndex:f,uv:null,uv1:null})}}}class ss extends G{constructor(t=new fe,e=new $t({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,s=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let a=0,r=0,h=e.count;a<h;a++,r+=2)Zt.fromBufferAttribute(e,a),Kt.fromBufferAttribute(s,a),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Zt.distanceTo(Kt);const n=t.attributes.instanceDistanceStart;if(n!==void 0&&n.count===e.count)n.data.array=i,n.data.needsUpdate=!0;else{const a=new Et(i,2,1);t.setAttribute("instanceDistanceStart",new X(a,1,0)),t.setAttribute("instanceDistanceEnd",new X(a,1,1))}return this}raycast(t,e){const s=this.material.worldUnits,i=t.camera;if(i===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),s===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const n=t.params.Line2!==void 0&&t.params.Line2.threshold||0;I=t.ray;const a=this.matrixWorld,r=this.geometry,h=this.material;H=h.linewidth+n,r.boundingSphere===null&&r.computeBoundingSphere(),lt.copy(r.boundingSphere).applyMatrix4(a);let l;if(s)l=H*.5;else{const c=Math.max(i.near,lt.distanceToPoint(I.origin));l=te(i,c,h.resolution)}if(lt.radius+=l,I.intersectsSphere(lt)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),ht.copy(r.boundingBox).applyMatrix4(a);let d;if(s)d=H*.5;else{const c=Math.max(i.near,ht.distanceToPoint(I.origin));d=te(i,c,h.resolution)}ht.expandByScalar(d),I.intersectsBox(ht)!==!1&&(s?ts(this,e):es(this,i,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Mt),this.material.uniforms.resolution.value.set(Mt.z,Mt.w))}}class ue extends fe{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,s=new Float32Array(2*e);for(let i=0;i<e;i+=3)s[2*i]=t[i],s[2*i+1]=t[i+1],s[2*i+2]=t[i+2],s[2*i+3]=t[i+3],s[2*i+4]=t[i+4],s[2*i+5]=t[i+5];return super.setPositions(s),this}setColors(t){const e=t.length-3,s=new Float32Array(2*e);for(let i=0;i<e;i+=3)s[2*i]=t[i],s[2*i+1]=t[i+1],s[2*i+2]=t[i+2],s[2*i+3]=t[i+3],s[2*i+4]=t[i+4],s[2*i+5]=t[i+5];return super.setColors(s),this}setFromPoints(t){const e=t.length-1,s=new Float32Array(6*e);for(let i=0;i<e;i++)s[6*i]=t[i].x,s[6*i+1]=t[i].y,s[6*i+2]=t[i].z||0,s[6*i+3]=t[i+1].x,s[6*i+4]=t[i+1].y,s[6*i+5]=t[i+1].z||0;return super.setPositions(s),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class is extends ss{constructor(t=new ue,e=new $t({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}function ns(o,t){const e=new st,s=new ke(e,new Ee({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1}));return s.frustumCulled=!1,s.renderOrder=-10,fetch(q("data/stars.bin")).then(i=>i.arrayBuffer()).then(i=>{const n=new Int16Array(i),a=n.length/3,r=new Float32Array(a*3),h=new Float32Array(a*3);for(let l=0;l<a;l++){const d=n[l*3]/100*x,c=n[l*3+1]/100*x,f=n[l*3+2]/100,m=Math.cos(c),b=Math.min(1,.16+Math.pow(10,-.2*(f+.2))*1.1);r.set([Math.cos(d)*m*o,Math.sin(c)*o,-Math.sin(d)*m*o],l*3),h.set([b,b,b*1.04],l*3)}e.setAttribute("position",new P(r,3)),e.setAttribute("color",new P(h,3)),t()}).catch(()=>{}),s}function as(o,t=Bt,e=96,s="earth.webp"){const i=new G(new jt(t,e,e/2),new mt({color:3493998}));new pt().load(q(s),a=>{a.colorSpace=N,a.anisotropy=8;const r=i.material;r.map=a,r.color.set(16777215),r.needsUpdate=!0,o()});const n=new G(new jt(t*1.018,e,e/2),new ae({side:ze,transparent:!0,blending:Se,depthWrite:!1,uniforms:{sun:{value:[1,0,0]}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 w;void main(){n=normalize(normalMatrix*normal);w=normalize(mat3(modelMatrix)*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 sun;varying vec3 n;varying vec3 v;varying vec3 w;void main(){float e=pow(clamp(1.+dot(n,v)*3.2,0.,1.),1.5);float d=smoothstep(-.25,.5,dot(w,sun));gl_FragColor=vec4(.35,.6,1.,1.)*(1.-e)*d*.55;}"}));return n.name="air",i.add(n),i}const Ts=(o,t,e,s)=>{o.getObjectByName("air").material.uniforms.sun.value=[t,e,s]};function os(o,t,e,s=1,i){const n=new ue;n.setPositions(o);const a=new $t({color:t,linewidth:e,transparent:!0,opacity:s,depthWrite:!1,dashed:!!i,dashSize:i?.[0]??1,gapSize:i?.[1]??1}),r=new is(n,a);return i&&r.computeLineDistances(),r.frustumCulled=!1,r}let ee=null,se=null;const ie=o=>{const t=document.createElement("canvas");t.width=t.height=64,o(t.getContext("2d"));const e=new re(t);return e.colorSpace=N,e};function ct(o,t,e="dot"){ee??=ie(i=>{i.fillStyle="#fff",i.beginPath(),i.arc(32,32,26,0,7),i.fill()}),se??=ie(i=>{i.strokeStyle="#fff",i.lineWidth=7,i.beginPath(),i.arc(32,32,24,0,7),i.stroke(),i.fillStyle="#fff",i.beginPath(),i.arc(32,32,8,0,7),i.fill()});const s=new Ae(new Le({map:e==="dot"?ee:se,color:new _e(o),sizeAttenuation:!1,transparent:!0,depthWrite:!1}));return s.scale.setScalar(t/900),s.renderOrder=5,s}function tt(o){o.traverse(t=>{t.geometry?.dispose?.();const e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(s=>s.dispose())})}const rs=["a11","a12","a14","a15","a16","a17"],et=1.7;function hs(o){const t=Pt(o.mission).eva.find(i=>i.n===o.eva&&i.kind!=="transearth"),e=gt(t?.start_get),s=e+gt(t?.duration);return{v:"sites",m:o.mission,o:"v:"+o.id,tab:"pan",f:o.id,c:L.c==="mix"?"mix":"",...o.t?{t:o.t}:e>0&&!(L.m===o.mission&&L.t>=e&&L.t<=s)?{t:Math.round(e)}:{}}}class Ws{constructor(t){this.stage=t,this.sky=ns(3e4,t.poke),this.earth=as(t.poke,330,48),this.earth.getObjectByName("air").visible=!1,this.sunS=ct("#fff6df",26),this.crew=ct("#fff",15,"ring"),this.crew.material.depthTest=!1,this.scene.add(this.amb,this.sun,this.ground,this.over,this.sky,this.earth,this.sunS,this.crew),this.orbit=new Ge(this.camera,t.canvas,t.poke);const e=this.orbit;e.enabled=()=>t.view===this&&!this.walk,e.min=60,e.max=22e3,e.elMin=.06,e.elMax=1.55,e.dist=6e3,e.el=.8;const s=t.canvas,i=()=>t.view===this&&this.walk;s.addEventListener("pointerdown",a=>{i()&&this.ps.set(a.pointerId,{x:a.clientX,y:a.clientY})}),s.addEventListener("pointermove",a=>{const r=this.ps.get(a.pointerId);if(!r||!i())return;const h=this.camera.fov/t.h*x;if(this.ps.size===1&&(this.yaw-=(a.clientX-r.x)*h,this.pitch=this.lim(this.pitch+(a.clientY-r.y)*h)),r.x=a.clientX,r.y=a.clientY,this.ps.size===2){const[l,d]=[...this.ps.values()],c=Math.hypot(l.x-d.x,l.y-d.y);this.pinch&&this.zoom(this.pinch/c),this.pinch=c}this.stage.poke()});const n=a=>{this.ps.delete(a.pointerId),this.pinch=0};s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("wheel",a=>{i()&&(a.preventDefault(),this.zoom(Math.exp(a.deltaY*.001)))},{passive:!1})}stage;scene=new Ue;camera=new Pe(40,1,1,6e4);labels=new He("sites");orbit;id="";vec=null;meta=null;routes=[];walk=!1;onLoad;onLook;marks=null;mk=new w(1e9,0,0);sunAz=0;sunEl=0;route=-1;ground=new kt;over=new kt;g=[];base=0;sun=new De(16777215,1);amb=new Be(16777215,2.6);sky;earth;sunS;crew;crewPos=new w;rl=[];T=null;want=0;yaw=0;pitch=0;at=new w;from=null;f=0;ps=new Map;pinch=0;ex=1;standing="";pans=[];pan=null;band=null;mix=!1;op=1;zoom(t){this.camera.fov=S(this.camera.fov*t,this.pan?8:14,80),this.camera.updateProjectionMatrix(),this.stage.poke()}key(t){if(!this.walk)return this.orbit.key(t);const e=this.camera.fov*x*.06;if(t==="ArrowLeft")this.yaw+=e;else if(t==="ArrowRight")this.yaw-=e;else if(t==="ArrowUp")this.pitch=this.lim(this.pitch+e);else if(t==="ArrowDown")this.pitch=this.lim(this.pitch-e);else if(t==="+"||t==="=")this.zoom(.92);else if(t==="-")this.zoom(1.08);else return!1;return this.stage.poke(),!0}lim(t){const e=this.pan;if(!e)return S(t,-1.3,1.3);const s=e.hpx/e.w*2*Math.PI;return S(t,-(1-e.horizon)*s,e.horizon*s)}height(t,e){for(const{l:s,h:i}of this.g){if(Math.abs(t)>=s.half||Math.abs(e)>=s.half)continue;const n=(s.n-1)/(2*s.half),a=(t+s.half)*n,r=(e+s.half)*n,h=Math.min(s.n-2,Math.floor(a)),l=Math.min(s.n-2,Math.floor(r)),d=a-h,c=r-l,f=s.n;return((i[l*f+h]*(1-d)+i[l*f+h+1]*d)*(1-c)+(i[(l+1)*f+h]*(1-d)+i[(l+1)*f+h+1]*d)*c-this.base)*this.ex}return 0}p(t,e,s=0,i=new w){return i.set(t,this.height(t,e)+s,e)}busy=Promise.resolve();load(t){return this.id===t||!rs.includes(t)?this.busy:this.busy=this.fetch(t)}async fetch(t){const e=++this.want;this.id=t,this.mk.x=1e9,this.vec=null,this.meta=null,this.routes=[],this.route=-1,this.pans=[],this.setPan(""),this.setWalk(!1),tt(this.ground),this.ground.clear(),tt(this.over),this.over.clear(),this.rl=[],this.labels.clear(),this.g=[],this.T=null,this.crew.material.color.set(Tt[t]);const[s,i,n,a]=await Promise.all([C(`sites/${t}/meta.json`),C(`data/site-${t}.json`),We(t),Ve().catch(()=>[])]),r=await Promise.all(s.levels.map(async l=>({l,h:await he(`sites/${t}/${l.name}.bin`,l.n,l.scale,l.z0)})));if(e!==this.want)return;this.g=r.sort((l,d)=>l.l.half-d.l.half),this.ex=1,this.base=0,this.base=this.height(0,0),this.meta=s,this.vec=i,this.T=n,this.pans=a.filter(l=>l.mission===t),this.mesh();const h=Pt(t);this.routes=i.paths.map((l,d)=>{const c=Number(l.eva.replace(/\D/g,"")),f=h.eva.find(p=>p.n===c&&p.kind==="surface"),m=gt(f?.start_get),b=[0];for(let p=2;p<l.pts.length;p+=2)b.push(b[b.length-1]+Math.hypot(l.pts[p]-l.pts[p-2],l.pts[p+1]-l.pts[p-1]));return{i:d,eva:c,name:l.eva,about:l.about,status:l.status,km:l.km,pts:l.pts,cum:b,t0:m,t1:m+gt(f?.duration),url:l.url,clock:l.clock}}),this.overlay(),this.home(!0),this.time(L.t),this.onLoad?.(),this.stage.poke()}mesh(){tt(this.ground),this.ground.clear();const t=this.g[0].l.half;for(const{l:e,h:s}of this.g){const i=e.n,n=2*e.half/(i-1),a=new Float32Array(i*i*3),r=new Float32Array(i*i*3),h=new Float32Array(i*i*2),l=[],d=new w,c=e.half>t;for(let p=0;p<i;p++)for(let u=0;u<i;u++){const g=p*i+u;a[g*3]=-e.half+u*n,a[g*3+1]=(s[g]-this.base)*this.ex,a[g*3+2]=-e.half+p*n;const v=(s[p*i+Math.min(i-1,u+1)]-s[p*i+Math.max(0,u-1)])*this.ex/(2*n),y=(s[Math.min(i-1,p+1)*i+u]-s[Math.max(0,p-1)*i+u])*this.ex/(2*n);d.set(-v,1,-y).normalize(),r.set([d.x,d.y,d.z],g*3),h[g*2]=u/(i-1),h[g*2+1]=1-p/(i-1)}const f=t-n*1.01;for(let p=0;p<i-1;p++)for(let u=0;u<i-1;u++){const g=-e.half+(u+.5)*n,v=-e.half+(p+.5)*n;if(c&&Math.abs(g)<f&&Math.abs(v)<f)continue;const y=p*i+u;l.push(y,y+i,y+1,y+1,y+i,y+i+1)}const m=new st;m.setAttribute("position",new P(a,3)),m.setAttribute("normal",new P(r,3)),m.setAttribute("uv",new P(h,2)),m.setIndex(l);const b=new mt({color:5592410,polygonOffset:c,polygonOffsetFactor:c?2:0,polygonOffsetUnits:c?2:0});this.ground.add(new G(m,b)),new pt().load(q(`sites/${this.id}/${e.name}.webp`),p=>{p.colorSpace=N,p.anisotropy=this.stage.r.capabilities.getMaxAnisotropy(),b.map=p,b.color.set(16777215),b.needsUpdate=!0,this.stage.poke()})}}overlay(){tt(this.over),this.over.clear(),this.rl=[],this.labels.clear();const t=this.vec,e=Tt[this.id],s=Math.max(...this.g.map(a=>a.l.half));for(const a of this.routes){const r=[],h=new w;for(let d=0;d<a.cum.length;d++){const c=a.pts[d*2],f=a.pts[d*2+1],m=d?a.pts[d*2-2]:c,b=d?a.pts[d*2-1]:f,p=Math.hypot(c-m,f-b),u=Math.max(1,Math.ceil(p/25));for(let g=d?1:u;g<=u;g++){const v=m+(c-m)*g/u,y=b+(f-b)*g/u;Math.abs(v)<s&&Math.abs(y)<s&&(this.p(v,y,.35,h),r.push(h.x,h.y,h.z))}}if(r.length<6)continue;const l=os(r,e,3,.95,a.status==="INFERRED"?[22,16]:void 0);l.material.depthTest=!1,this.over.add(l),this.rl.push({l,r:a})}for(const a of t.labels)Math.abs(a.e)>s*.98||Math.abs(a.s)>s*.98||this.labels.add(it(a.n),this.p(a.e,a.s,8),{cls:"crater",prio:a.d>400?2:1,hide:()=>this.walk&&this.camera.position.distanceTo(new w(a.e,0,a.s))>(this.pan?Math.max(3500,a.d*1.6):3500)});const i=(a,r)=>this.pans.some(h=>Math.hypot(h.e-a,h.s-r)<1);t.points.forEach((a,r)=>{if(a.k==="pan"&&i(a.e,a.s))return;const h=a.k==="lm"||a.k==="craft",l=this.p(a.e,a.s,h?3:2),d=ct(h?"#ffffff":a.k==="pan"?e:"#c7c7cc",h?12:a.k==="pan"?9:6,a.k==="gear"||a.k==="stop"?"dot":"ring");d.material.depthTest=!1,d.position.copy(l),this.over.add(d),this.labels.add(it(a.n.replace(/^Station (\d+), (.*)pan$/i,(c,f,m)=>`Station ${f} ${m.toLowerCase()}pan`).replace("LRV/ stop, station","rover stop")),l,{cls:a.k==="lm"?"lm":a.k,prio:h?9:a.k==="pan"?4:0,title:a.k==="pan"?`${a.n}. Stand here.`:a.n,hide:()=>!h&&(this.pan?this.camera.position.distanceTo(l)>260:a.k!=="pan"&&this.orbit.dist>900&&!this.walk),click:()=>xt({o:`w:${this.id}:${r}`},"push")})});const n=new Map;for(const a of this.pans){const r=`${a.e},${a.s}`;(n.get(r)??n.set(r,[]).get(r)).push(a)}for(const a of n.values()){const r=a[0],h=this.p(r.e,r.s,2.4),l=ct(e,13,"ring");l.material.depthTest=!1,l.position.copy(h),this.over.add(l),this.labels.add(`${it(r.title)}${a.length>1?` <b>${a.length}</b>`:""}`,h,{cls:"view",prio:6,title:`${a.length>1?`${a.length} panoramas`:"Panorama"} from ${r.title}`,hide:()=>!!this.pan&&a.includes(this.pan),click:()=>xt(this.pan?hs(r):{o:"v:"+r.id},"push")})}this.id==="a11"&&this.labels.add("Film flaw, 1967",this.p(-520,260,2),{cls:"gear",prio:5}),this.labels.add("Crew",this.crewPos,{cls:"craft",prio:10,hide:()=>!this.crew.visible})}setEx(t){this.ex===t||!this.vec||(this.ex=t,this.mesh(),this.overlay(),this.time(L.t),this.walk&&(this.at.y=this.height(this.at.x,this.at.z)+et),this.stage.poke())}home(t=!1){const e=this.stage.w<860,s=this.g.length?this.g[0].l.half:1500,i=this.id==="a17"?9e3:s*(e?4.4:3.2);this.orbit.go({az:-.35,el:.72,dist:i,target:new w(0,0,0)},t)}setRoute(t){this.route=t;for(const s of this.rl)s.l.material.opacity=t<0||s.r.i===t?.95:.16;const e=this.routes[t];if(e&&!this.walk){let s=1e9,i=-1e9,n=1e9,a=-1e9;for(let l=0;l<e.pts.length;l+=2)s=Math.min(s,e.pts[l]),i=Math.max(i,e.pts[l]),n=Math.min(n,e.pts[l+1]),a=Math.max(a,e.pts[l+1]);const r=(s+i)/2,h=(n+a)/2;this.orbit.go({target:this.p(S(r,-5e3,5e3),S(h,-5e3,5e3)),dist:Math.max(260,Math.max(i-s,a-n)*(this.stage.w<860?2.6:1.9)),el:.85})}this.stage.poke()}along(t,e){if(!(e>=t.t0&&e<=t.t1))return null;const s=t.clock;if(!s)return this.on(t,(e-t.t0)/(t.t1-t.t0));let i=1;for(;i<s.length-1&&s[i][0]<e;)i++;const[n,a]=s[i-1],[r,h]=s[i];return this.on(t,(a+(h-a)*S((e-n)/(r-n||1),0,1))/t.cum[t.cum.length-1])}on(t,e){const s=e*t.cum[t.cum.length-1];let i=1;for(;i<t.cum.length-1&&t.cum[i]<s;)i++;const n=S((s-t.cum[i-1])/(t.cum[i]-t.cum[i-1]||1),0,1),a=t.pts[i*2-2],r=t.pts[i*2-1],h=t.pts[i*2],l=t.pts[i*2+1];return{e:a+(h-a)*n,s:r+(l-r)*n,hdg:Math.atan2(-(h-a),-(l-r))}}time(t){const e=this.vec;if(!e||!this.T)return;const s=Ze(this.T,t,new yt).invert(),i=V(e.lat,e.lon,1),n=new w(-Math.sin(e.lon*x),0,-Math.cos(e.lon*x)),a=new w().crossVectors(i,n),r=c=>new w(c.dot(n),c.dot(i),-c.dot(a)),h=r(Qe(this.T,t,new w).applyQuaternion(s)),l=r(Z(this.T,t,new w).negate().normalize().applyQuaternion(s));this.sunEl=Math.asin(S(h.y,-1,1))/x,this.sunAz=(Math.atan2(h.x,-h.z)/x+360)%360,this.sunS.position.copy(h).multiplyScalar(2e4),this.earth.position.copy(l).multiplyScalar(19e3),this.sun.position.copy(h.y>.03?h:new w(h.x,.03,h.z)).multiplyScalar(1e3),this.sun.intensity=1.1,this.sky.quaternion.setFromRotationMatrix(new Lt().makeBasis(n,i,a.clone().negate()).transpose()).multiply(s);let d=!1;for(const c of this.routes){const f=this.along(c,t);f&&(this.p(f.e,f.s,3,this.crewPos),this.crew.position.copy(this.crewPos),d=!0,this.walk&&!this.standing&&this.at.set(f.e,this.height(f.e,f.s)+et,f.s))}this.crew.visible=d&&!(this.walk&&!this.standing)&&!(this.pan&&!this.mix),this.stage.poke()}reseau(){this.mk.copy(this.at),this.marks&&(this.scene.remove(this.marks),this.marks.geometry.dispose(),this.marks.material.dispose());const t=[],e=[],s=Math.round(this.at.x/10)*10,i=Math.round(this.at.z/10)*10;for(let a=-24;a<=24;a++)for(let r=-24;r<=24;r++){const h=s+a*10,l=i+r*10,d=Math.hypot(h-this.at.x,l-this.at.z);if(d>240||d<3)continue;const c=h%100===0&&l%100===0,f=c?1.6:.45,m=(c?.95:.62)*(1-d/240);for(const[b,p]of[[-f,0],[f,0],[0,-f],[0,f]])t.push(h+b,this.height(h+b,l+p)+.05,l+p),e.push(1,1,1,m)}const n=new st;n.setAttribute("position",new P(new Float32Array(t),3)),n.setAttribute("color",new P(new Float32Array(e),4)),this.marks=new Ce(n,new $e({vertexColors:!0,transparent:!0,depthWrite:!1})),this.marks.frustumCulled=!1,this.marks.visible=this.walk&&!(this.pan&&!this.mix),this.scene.add(this.marks)}setPan(t,e){const s=t?this.pans.find(u=>u.id===t)??null:null;if(s===this.pan)return;const i=this.pan;if(this.band){const u=this.band.material;this.scene.remove(this.band),u.map?.dispose(),tt(this.band),this.band=null}if(this.pan=s,!s){this.walk&&(this.camera.fov=58,this.camera.updateProjectionMatrix()),this.show();return}const n=180,a=14,r=s.hpx/s.w*2*Math.PI,h=[],l=[],d=[];for(let u=0;u<=a;u++)for(let g=0;g<=n;g++){const v=s.left*x+g/n*2*Math.PI,y=(s.horizon-u/a)*r,M=Math.cos(y)*600;if(h.push(Math.sin(v)*M,Math.sin(y)*600,-Math.cos(v)*M),l.push(g/n,1-u/a),g<n&&u<a){const D=u*(n+1)+g;d.push(D,D+1,D+n+1,D+1,D+n+2,D+n+1)}}const c=new st;c.setAttribute("position",new P(new Float32Array(h),3)),c.setAttribute("uv",new P(new Float32Array(l),2)),c.setIndex(d);const f=new Oe({transparent:!0,opacity:0,side:je,depthTest:!1,depthWrite:!1}),m=this.band=new G(c,f);m.renderOrder=-5,m.frustumCulled=!1,m.visible=!1,this.scene.add(m);const b=(u,g)=>new pt().load(q(u),v=>{if(this.band!==m||!g&&f.map){v.dispose();return}v.colorSpace=N,v.anisotropy=this.stage.r.capabilities.getMaxAnisotropy(),f.map?.dispose(),f.map=v,f.needsUpdate=!0,m.visible=!0,this.stage.poke()});if(e){const u=new re(e);u.colorSpace=N,f.map=u,f.needsUpdate=!0,m.visible=!0}else b(s.thumb,!1),b(s.src,!0);this.standing=s.title,this.at.set(s.e,this.height(s.e,s.s)+s.eye,s.s),this.from=null;const p=Math.hypot(s.e,s.s);i||(this.yaw=p>4&&p<1500?-Math.atan2(-s.e,s.s):-(s.left+180)*x,this.pitch=-.05),this.pitch=this.lim(this.pitch),this.setWalk(!0),this.camera.fov=S(r/x*.98,30,62),this.camera.updateProjectionMatrix(),this.op=wt()?1:0,this.show()}nearest(){const t=this.walk?this.at:this.orbit.target;return[...this.pans].sort((e,s)=>Math.hypot(e.e-t.x,e.s-t.z)-Math.hypot(s.e-t.x,s.s-t.z))[0]}setMix(t){this.mix!==t&&(this.mix=t,this.show(),this.time(L.t))}show(){const t=!this.pan||this.mix;this.ground.visible=this.over.visible=this.sky.visible=this.earth.visible=this.sunS.visible=t,this.marks&&(this.marks.visible=this.walk&&t),this.stage.poke()}stand(t,e,s,i){this.standing=s;const n=new w(t,this.height(t,e)+et,e);this.from=this.walk&&!wt()?this.at.clone():null,this.f=0,this.walk||(this.yaw=i??Math.atan2(t,e),this.pitch=-.03),this.at.copy(n),this.setWalk(!0)}setWalk(t){if(this.walk!==t){if(this.walk=t,t||(this.standing=""),(!t||!this.pan)&&(this.camera.fov=t?58:40),this.camera.updateProjectionMatrix(),this.stage.aim(),t&&!this.standing&&this.vec){this.at.set(18,this.height(18,26)+et,26),this.yaw=Math.atan2(18,26),this.pitch=-.03;for(const e of this.routes){const s=this.along(e,L.t);s&&(this.yaw=s.hdg)}this.time(L.t)}for(const e of this.rl)e.l.material.depthTest=t;this.show()}}faceBearing(t,e=0){this.yaw=-t*x,this.pitch=this.lim(e*x),this.stage.poke()}get observer(){return{e:this.at.x,s:this.at.z}}stride(t,e){if(!this.walk||this.pan||!this.g.length)return;const s=this.g[this.g.length-1].l.half-1;this.standing="Free walk",this.from=null;const i=this.yaw,n=this.at.x-Math.sin(i)*t+Math.cos(i)*e,a=this.at.z-Math.cos(i)*t-Math.sin(i)*e;this.p(S(n,-s,s),S(a,-s,s),et,this.at),this.stage.poke()}get heading(){return this.walk?(-this.yaw/x%360+360)%360:0}tap(t){if(this.walk||!this.vec)return;const e=t.intersectObjects(this.ground.children)[0];e&&xt({o:`q:${Math.round(e.point.x)},${Math.round(e.point.z)}`},"push")}frame(t){const e=this.camera;let s=!1;if(this.walk){if(e.near=.3,e.position.copy(this.at),this.band){this.band.position.copy(this.at);const i=this.band.material,n=this.mix?.55:1;i.map&&this.op<1&&(this.op=Math.min(1,this.op+t/.4),s=!0),i.opacity=n*this.op}if(this.from){this.f=Math.min(1,this.f+t/1.1);const i=this.f*this.f*(3-2*this.f);e.position.lerpVectors(this.from,this.at,i),e.position.y+=Math.sin(Math.PI*i)*Math.min(60,this.from.distanceTo(this.at)*.08),s=!0,this.f>=1&&(this.from=null)}e.rotation.order="YXZ",e.rotation.set(this.pitch,this.yaw,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),this.mk.distanceTo(this.at)>10&&this.reseau(),this.onLook?.()}else{s=this.orbit.update(t);const i=this.height(e.position.x,e.position.z)+12;e.position.y<i&&(e.position.y=i,e.lookAt(this.orbit.target),e.updateMatrixWorld()),e.near=Math.max(1,this.orbit.dist*.01),e.updateProjectionMatrix()}return this.sky.position.copy(e.position),s}}export{ys as $,Tt as A,Bs as B,Ts as C,Bt as D,W as E,x as F,Ps as G,S as H,qe as I,le as J,ut as K,He as L,Ye as M,C as N,Ge as O,Us as P,Fe as Q,ce as R,As as S,ks as T,bs as U,Wt as V,Te as W,Ls as X,q as Y,xs as Z,wt as _,L as a,ps as a0,ms as a1,zs as a2,Ve as a3,hs as a4,Es as a5,gt as a6,ws as a7,Re as a8,It as a9,rs as aa,Ms as ab,Ss as ac,_s as ad,Ws as ae,us as af,gs as ag,cs as ah,vs as ai,V as b,tt as c,ct as d,as as e,ds as f,Os as g,os as h,Is as i,Ke as j,$s as k,fs as l,Pt as m,it as n,xt as o,Ft as p,Z as q,js as r,ns as s,We as t,Ze as u,Qe as v,Cs as w,Xe as x,Fs as y,Ds as z};
