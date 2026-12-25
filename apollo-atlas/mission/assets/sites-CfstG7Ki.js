import{W as we,q as N,R as ge,e as ne,V as v,G as kt,r as pt,F as ve,M as Lt,s as _t,g as G,n as mt,B as st,a as D,Q as yt,t as ye,u as Ot,v as Et,w as X,x as be,y as Ut,z as ae,E as dt,U as oe,H as ft,J as nt,K as xe,N as Me,m as jt,X as Se,Y as ze,b as ke,c as Ee,Z as Ae,_ as Le,o as _e,$ as re,S as Ue,P as Pe,D as De,A as Be,L as Ce,d as $e,h as Oe,i as je}from"./three-Amk-uqoq.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const n of a.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Ie=typeof document<"u"&&document.documentElement.hasAttribute("data-mission-assets")?"./mission/":"/apollo-atlas/mission/",q=o=>Ie+o,ot=new Map;function B(o){return ot.has(o)||ot.set(o,fetch(q(o)).then(t=>{if(!t.ok)throw new Error(`${o}: ${t.status}`);return t.json()}).catch(t=>{throw ot.delete(o),t})),ot.get(o)}async function he(o,t,e=1,i=0){let s=await(await fetch(q(o))).arrayBuffer();const a=new Uint8Array(s,0,2);a[0]===31&&a[1]===139&&(s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());const n=new Int16Array(s),r=new Float32Array(n.length);for(let h=0;h<n.length;h+=t){let l=0;for(let d=0;d<t;d++)l+=n[h+d],r[h+d]=i+l*e}return r}let le,Fe,Te;async function cs(){[le,Fe,Te]=await Promise.all([B("data/core.json"),B("data/systems.json"),B("data/frameworks.json")])}const Pt=o=>le.missions.find(t=>t.id===o),ds=o=>!!Pt(o)?.trajectory,We=o=>B(`data/traj-${o}.json`);let It=null,Re=null;const Ft=new Map,fs=()=>B("data/photos.json").then(o=>{if(!It){for(const t of o.ground)Ft.set(t.k,{id:t.k,k:t.k,m:t.m??"",t:t.t,d:t.d??"",when:t.y,bare:1,g:t.s,nr:t.nr,th:t.th});for(const t of o.photos)(t.f||t.nr||t.out)&&(delete t.th,t.nr=1),Ft.set(t.id,t);It=o}return o}),us=()=>B("data/papers.json").then(o=>Re=o),ps=["a8","a12"],ms=o=>B(`data/voice-${o}.json`),Ve=()=>B("data/panoramas.json").then(o=>o.pans),ws=(o,t)=>{const e=o.frames;if(!e||!t.startsWith(e.mag+"-"))return!1;const i=Number(t.slice(e.mag.length+1));return i>=e.from&&i<=e.to},Tt={a1:"#e8b04a",a4:"#9db4d6",a5:"#9db4d6",a6:"#9db4d6",a7:"#6fb1ff",a8:"#ff8a7a",a9:"#b7a4ff",a10:"#ff9f5a",a11:"#f2c14e",a12:"#8fb8ff",a13:"#ffcf5c",a14:"#7cc7ff",a15:"#ff7f8f",a16:"#8dd0a5",a17:"#e2b562",astp:"#ff9d9d"},ce={a4:{lo:185,hi:18092,inc:32.6},a5:{lo:162,hi:214,inc:31.6},a6:{lo:178,hi:22200,inc:32.6},a7:{lo:228,hi:282,inc:31.6},a9:{lo:192,hi:240,inc:32.6},astp:{lo:217,hi:231,inc:51.8}},de={v:"flight",m:"a11",t:0,o:"",tab:"",q:"",f:"",c:"",lens:""},_={...de},Dt=[],gs=o=>{Dt.push(o)};let bt=0;function xt(o,t="replace"){const e=new Set;for(const i of Object.keys(o))_[i]!==o[i]&&(_[i]=o[i],e.add(i));if(e.size){for(const i of Dt)i(e,!0);t==="push"?(clearTimeout(bt),history.pushState(null,"",Wt())):(clearTimeout(bt),bt=window.setTimeout(()=>history.replaceState(null,"",Wt()),t==="quiet"?700:250))}}function Wt(o=_){const t=new URLSearchParams;o.m!=="a11"&&t.set("m",o.m),o.t&&t.set("t",String(Math.round(o.t)));for(const i of["o","tab","q","f","c","lens"])o[i]&&t.set(i,o[i]);const e=t.toString().replaceAll("%3A",":").replaceAll("%2C",",");return`#/${o.v}${e?"?"+e:""}`}function Rt(){const o=location.hash.match(/^#\/(\w+)\??(.*)$/),t={...de};if(!o)return t;["flight","moon","sites","systems","library"].includes(o[1])&&(t.v=o[1]);const e=new URLSearchParams(o[2]);for(const s of["m","o","tab","q","f","c","lens"]){const a=e.get(s);a!=null&&(t[s]=a.slice(0,200))}const i=Number(e.get("t"));return t.t=Number.isFinite(i)?i:0,t}function vs(o){const t=()=>{const i=Rt();o(i);const s=new Set;for(const a of Object.keys(i))_[a]!==i[a]&&(_[a]=i[a],s.add(a));if(s.size)for(const a of Dt)a(s,!1)},e=Rt();o(e),Object.assign(_,e),addEventListener("popstate",t),addEventListener("hashchange",t)}const ys=(o,t=document)=>t.querySelector(o),it=o=>String(o??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),S=(o,t,e)=>Math.min(e,Math.max(t,o)),x=Math.PI/180,wt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,bs=()=>matchMedia("(max-width: 859px)").matches;function gt(o){if(!o)return NaN;const t=o.startsWith("-")?-1:1,e=o.replace(/^-/,"").split(":").map(Number);return t*(e[0]*3600+(e[1]||0)*60+(e[2]||0))}const Vt=o=>String(o).padStart(2,"0");function xs(o){const t=Math.round(Math.abs(o));return`${o<-.5?"-":""}${String(Math.floor(t/3600)).padStart(3,"0")}:${Vt(Math.floor(t/60)%60)}:${Vt(t%60)}`}function Ms(o){const t=Math.round(Math.abs(o)/60),e=Math.floor(t/1440),i=Math.floor(t/60)%24;return`${o<0?"minus ":""}${e?`${e} day${e>1?"s":""} `:""}${i} hour${i===1?"":"s"} ${t%60} minute${t%60===1?"":"s"}`}function Ss(o,t){if(!o)return"";const e=new Date(Date.parse(o)+t*1e3);return`${e.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"})}, ${e.toISOString().slice(11,16)} UTC`}function zs(o,t){return o?new Date(Date.parse(o)+t*1e3).toISOString().replace("T"," ").slice(0,16)+" UTC":""}const ks=(o,t=0)=>o.toLocaleString("en-US",{maximumFractionDigits:t,minimumFractionDigits:t}),Es=(o,t)=>`${Math.abs(o).toFixed(2)}° ${o<0?"S":"N"}, ${Math.abs(t).toFixed(2)}° ${t<0?"W":"E"}`,Ne=o=>{try{return new URL(o).hostname.replace(/^www\./,"")}catch{return"source"}};function As(o){const t=o==="VERIFIED"?"v":o==="DERIVED"?"d":"i";return`<span class="badge ${t}"><svg viewBox="0 0 12 12" aria-hidden="true">${t==="v"?'<circle cx="6" cy="6" r="4.5" fill="currentColor"/>':t==="d"?'<path d="M6 .9 11.1 11H.9z" fill="currentColor"/>':'<circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.4 1.8"/>'}</svg>${t==="v"?"Verified":t==="d"?"Derived":"Inferred"}</span>`}const Ls=(o,t)=>o&&/^https?:/.test(o)?`<a class="src" href="${it(o)}" target="_blank" rel="noopener">${it(t??Ne(o))}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v6M10 2 3 9" fill="none" stroke="currentColor" stroke-width="1.4"/></svg><span class="vh"> (opens in a new tab)</span></a>`:"";class He{root=document.createElement("div");list=[];v=new v;constructor(t){this.root.className="labels",this.root.dataset.view=t,this.root.hidden=!0,document.getElementById("labels").append(this.root)}add(t,e,i={}){const s=document.createElement(i.click?"button":"span");s.className="label "+(i.cls??""),s.innerHTML=t,i.title&&s.setAttribute("aria-label",i.title),i.click&&(s.type="button",s.tabIndex=-1,s.addEventListener("click",n=>{n.stopPropagation(),i.click()})),this.root.append(s);const a={el:s,pos:e,hide:i.hide,on:!0,prio:i.prio??0,w:0};return this.list.push(a),a}clear(t){this.list=this.list.filter(e=>t&&!t(e)?!0:(e.el.remove(),!1))}update(t,e,i){const s=[],a=this.v;for(const n of[...this.list].sort((r,h)=>h.prio-r.prio)){let r=n.on&&!n.hide?.();if(r&&(a.copy(n.pos).project(t),r=a.z<1&&a.z>-1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05),r){const l=(a.x*.5+.5)*e,d=(-a.y*.5+.5)*i;n.w||=n.el.offsetWidth||60;const c=[l-12,d-12,l+n.w,d+12];s.some(f=>c[0]<f[2]&&c[2]>f[0]&&c[1]<f[3]&&c[3]>f[1])?r=!1:(s.push(c),n.el.style.transform=`translate3d(${l.toFixed(1)}px,${d.toFixed(1)}px,0)`)}const h=r?"":"none";n.el.style.display!==h&&(n.el.style.display=h)}}}class _s{constructor(t,e){this.canvas=t,this.inset=e,this.r=new we({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=N,this.r.setClearColor(0,1),this.dpr=this.max,new ResizeObserver(()=>this.size()).observe(t.parentElement),this.size(),requestAnimationFrame(this.loop);let i=0,s=0,a=0,n=0;t.addEventListener("pointerdown",h=>{n++,i=h.clientX,s=h.clientY,a=performance.now(),n>1&&(a=-1e9)});const r=h=>{n=Math.max(0,n-1),h.type==="pointerup"&&Math.hypot(h.clientX-i,h.clientY-s)<8&&performance.now()-a<500&&this.tap(h.clientX,h.clientY)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("webglcontextlost",h=>{h.preventDefault(),document.getElementById("notice").textContent="The 3D view paused because the graphics context was lost. Reload to bring it back."}),document.addEventListener("visibilitychange",()=>{this.last=0,this.poke()})}canvas;inset;r;view=null;w=1;h=1;dpr=1;dirty=2;last=0;slow=0;fast=0;ray=new ge;max=Math.min(devicePixelRatio||1,2);fps=0;frames=0;poke=()=>{this.dirty=Math.max(this.dirty,2)};tap(t,e){if(!this.view?.tap)return;const i=this.canvas.getBoundingClientRect(),s=(t-i.left)/i.width*2-1,a=-((e-i.top)/i.height)*2+1;this.ray.setFromCamera(new ne(s,a),this.view.camera),this.view.tap(this.ray,t,e),this.poke()}size(){const t=this.canvas.parentElement;this.w=Math.max(1,t.clientWidth),this.h=Math.max(1,t.clientHeight),this.r.setPixelRatio(this.dpr),this.r.setSize(this.w,this.h,!1),this.aim(),this.poke()}aim(){const t=this.view;if(!t)return;const e=this.inset(),i=t.camera;i.aspect=this.w/this.h;const s=(e.r-e.l)/2,a=(e.b-e.t)/2;s||a?i.setViewOffset(this.w,this.h,s,a,this.w,this.h):i.clearViewOffset(),i.updateProjectionMatrix(),this.poke()}show(t){this.view!==t&&(this.view&&(this.view.labels.root.hidden=!0,this.view.leave?.()),this.view=t,t.labels.root.hidden=!1,this.aim(),this.poke())}hide(){this.view&&(this.view.labels.root.hidden=!0,this.view.leave?.(),this.view=null,this.r.clear())}loop=t=>{if(requestAnimationFrame(this.loop),document.hidden||!this.view)return;const e=this.last?t-this.last:16;this.last=t;const i=S(e/1e3,.001,.05);if(this.view.frame(i)&&(this.dirty=Math.max(this.dirty,2)),this.dirty<=0){this.slow=this.fast=0;return}this.dirty--,this.r.render(this.view.scene,this.view.camera),this.view.labels.update(this.view.camera,this.w,this.h),this.frames++,this.fps=this.fps*.9+1e3/e*.1,e>34?(this.slow++,this.fast=0):e<18&&(this.fast++,this.slow=Math.max(0,this.slow-1)),this.slow>14&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.size()):this.fast>240&&this.dpr<this.max&&(this.dpr=Math.min(this.max,this.dpr+.25),this.fast=0,this.size())}}class Ge{constructor(t,e,i){this.cam=t,this.el0=e,this.poke=i,e.addEventListener("pointerdown",a=>{this.enabled()&&(e.setPointerCapture(a.pointerId),this.ps.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.to=null,this.vz=this.ve=this.vd=0,this.ps.size===2&&this.start2())}),e.addEventListener("pointermove",a=>{const n=this.ps.get(a.pointerId);if(!n||!this.enabled())return;const r=a.clientX-n.x,h=a.clientY-n.y;if(n.x=a.clientX,n.y=a.clientY,this.moved=!0,this.onUser?.(),this.ps.size===1)if(this.pan&&(a.shiftKey||a.buttons===2||a.buttons===4))this.slide(r,h);else{const l=.0052*this.dragScale();this.az-=r*l,this.el+=h*l,this.vz=-r*l,this.ve=h*l}else if(this.ps.size===2){const[l,d]=[...this.ps.values()],c=Math.hypot(l.x-d.x,l.y-d.y),f={x:(l.x+d.x)/2,y:(l.y+d.y)/2};this.pinch&&(this.dist*=this.pinch/Math.max(c,1)),this.pan&&this.slide(f.x-this.mid.x,f.y-this.mid.y),this.pinch=c,this.mid=f}this.fix(),this.poke()});const s=a=>{this.ps.delete(a.pointerId),this.ps.size===2?this.start2():this.pinch=0};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("wheel",a=>{if(!this.enabled())return;a.preventDefault(),this.to=null,this.moved=!0;const n=a.deltaMode?a.deltaY*16:a.deltaY;this.vd+=S(n,-160,160)*(a.ctrlKey?.006:.0011),this.onUser?.(),this.poke()},{passive:!1}),e.addEventListener("contextmenu",a=>a.preventDefault())}cam;el0;poke;az=0;el=.4;dist=10;target=new v;min=1;max=1e4;elMin=-1.5;elMax=1.5;pan=!0;to=null;vz=0;ve=0;vd=0;ps=new Map;pinch=0;mid={x:0,y:0};moved=!1;speed=1;onUser;enabled=()=>!0;dragScale=()=>1;key(t){const e=.09*this.dragScale();if(this.to=null,this.moved=!0,t==="ArrowLeft")this.vz-=e*.35;else if(t==="ArrowRight")this.vz+=e*.35;else if(t==="ArrowUp")this.ve+=e*.35;else if(t==="ArrowDown")this.ve-=e*.35;else if(t==="+"||t==="=")this.vd-=.06;else if(t==="-"||t==="_")this.vd+=.06;else return!1;return this.onUser?.(),this.poke(),!0}start2(){const[t,e]=[...this.ps.values()];this.pinch=Math.hypot(t.x-e.x,t.y-e.y),this.mid={x:(t.x+e.x)/2,y:(t.y+e.y)/2}}slide(t,e){const i=this.dist*Math.tan(this.cam.fov*Math.PI/360)*2/this.el0.clientHeight,s=new v,a=new v,n=new v;this.cam.matrixWorld.extractBasis(s,a,n),this.target.addScaledVector(s,-t*i).addScaledVector(a,e*i)}fix(){this.el=S(this.el,this.elMin,this.elMax),this.dist=S(this.dist,this.min,this.max)}go(t,e=wt()){const i={az:t.az??this.az,el:S(t.el??this.el,this.elMin,this.elMax),dist:S(t.dist??this.dist,this.min,this.max),target:(t.target??this.target).clone()},s=Math.PI*2;i.az=this.az+((i.az-this.az)%s+s*1.5)%s-Math.PI,this.vz=this.ve=this.vd=0,e?(this.az=i.az,this.el=i.el,this.dist=i.dist,this.target.copy(i.target),this.to=null):this.to=i,this.poke()}update(t){let e=!1;if(this.to){const s=this.to,a=1-Math.exp(-t*4.2);this.az+=(s.az-this.az)*a,this.el+=(s.el-this.el)*a,this.dist*=Math.pow(s.dist/this.dist,a),this.target.lerp(s.target,a),e=!0,Math.abs(s.az-this.az)+Math.abs(s.el-this.el)<6e-4&&Math.abs(s.dist/this.dist-1)<.0015&&this.target.distanceTo(s.target)<s.dist*8e-4&&(this.az=s.az,this.el=s.el,this.dist=s.dist,this.target.copy(s.target),this.to=null)}else if(!this.ps.size&&Math.abs(this.vz)+Math.abs(this.ve)+Math.abs(this.vd)>1e-5){this.az+=this.vz,this.el+=this.ve,this.dist*=Math.exp(this.vd);const s=Math.exp(-t*(wt()?40:6.5));this.vz*=s,this.ve*=s,this.vd*=Math.exp(-t*12),e=!0,this.fix()}const i=Math.cos(this.el);return this.cam.position.set(this.target.x+this.dist*i*Math.sin(this.az),this.target.y+this.dist*Math.sin(this.el),this.target.z+this.dist*i*Math.cos(this.az)),this.cam.lookAt(this.target),this.cam.updateMatrixWorld(),e}}const T=1.7374;function V(o,t,e=T,i=new v){const s=Math.cos(o*x);return i.set(Math.cos(t*x)*s*e,Math.sin(o*x)*e,-Math.sin(t*x)*s*e)}const Us=o=>[Math.asin(o.y/o.length())/x,Math.atan2(-o.z,o.x)/x],I=1440,Nt=720;let Y=null;const qe=he("data/lola_1440x720.bin",I).then(o=>{Y=o});function Ye(o,t){if(!Y)return 0;const e=Math.min(Nt-1.001,Math.max(0,(90-o)/180*Nt-.5)),i=((t+180)/360*I-.5+I)%I,s=Math.floor(e),a=Math.floor(i),n=i-a,r=e-s,h=(a+1)%I;return(Y[s*I+a]*(1-n)+Y[s*I+h]*n)*(1-r)+(Y[(s+1)*I+a]*(1-n)+Y[(s+1)*I+h]*n)*r}const P=24;class Ps{constructor(t,e=7){this.poke=t,this.maxZ=e,Promise.all([B("tiles/index.json"),qe]).then(([i])=>{this.have=new Set(i.tiles),this.roots=[this.tile(0,0,0),this.tile(0,1,0)],t()})}poke;maxZ;group=new kt;have=new Set;roots=[];L=new pt;busy=0;tick=0;all=[];fr=new ve;m=new Lt;sph=new _t;exaggerate=1;tile(t,e,i,s=!1){const a=`${t}/${e}_${i}`;if(t>this.maxZ||!s&&!this.have.has(a))return null;const n=180/2**t,r=V(90-(i+.5)*n,-180+(e+.5)*n),h={z:t,x:e,y:i,key:a,mesh:null,state:0,kids:null,mid:r,rad:Math.min(T*1.05,T*n*x*.72),used:0};return this.all.push(h),h}load(t){t.state||this.busy>7||(t.state=1,this.busy++,this.L.load(q(`tiles/${t.key}.webp`),e=>{this.busy--,e.colorSpace=N,e.anisotropy=4,t.mesh=new G(this.geo(t),new mt({map:e})),t.mesh.visible=!1,this.group.add(t.mesh),t.state=2,this.poke()},void 0,()=>{this.busy--,t.state=0,t.used=1e12}))}geo(t){const e=180/2**t.z,i=90-t.y*e,s=-180+t.x*e,a=P+1,n=a*a+4*a,r=new Float32Array(n*3),h=new Float32Array(n*3),l=new Float32Array(n*2),d=new v,c=new v,f=new v,w=[],y=Math.max(.06,e/P),u=(b,g,M,R)=>{const z=i-g/P*e,L=s+M/P*e,C=(pe,me)=>T+Ye(pe,me)*1e-6;V(z,L,C(z,L)-R,d),r.set([d.x,d.y,d.z],b*3),l.set([M/P,1-g/P],b*2);const F=Math.min(89.5,Math.max(-89.5,z));c.copy(V(F+y,L,C(F+y,L))).sub(V(F-y,L,C(F-y,L),f));const at=new v().copy(V(F,L+y,C(F,L+y))).sub(V(F,L-y,C(F,L-y),f));at.cross(c).normalize(),h.set([at.x,at.y,at.z],b*3)};for(let b=0;b<a;b++)for(let g=0;g<a;g++)u(b*a+g,b,g,0);for(let b=0;b<P;b++)for(let g=0;g<P;g++){const M=b*a+g;w.push(M,M+a,M+1,M+1,M+a,M+a+1)}const p=T*e*x/P*.35;for(let b=0;b<4;b++)for(let g=0;g<a;g++){const M=b===0?0:b===1?P:g,R=b<2?g:b===2?0:P,z=a*a+b*a+g;if(u(z,M,R,p),g<P){const L=M*a+R,C=b<2?L+1:L+a;w.push(L,z,C,C,z,z+1,L,C,z,C,z+1,z)}}const m=new st;return m.setAttribute("position",new D(r,3)),m.setAttribute("normal",new D(h,3)),m.setAttribute("uv",new D(l,2)),m.setIndex(w),m}update(t,e,i,s){if(this.tick++,!this.roots.length)return;this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(s),this.fr.setFromProjectionMatrix(this.m);const a=i/(2*Math.tan(t.fov*x/2)),n=e.length(),r=Math.sqrt(Math.max(0,n*n-T*T)),h=c=>(this.sph.center.copy(c.mid),this.sph.radius=c.rad,this.fr.intersectsSphere(this.sph)?e.distanceTo(c.mid)-c.rad<r+.16:!1),l=c=>{c.mesh&&(c.mesh.visible=!1),c.kids?.forEach(l)},d=c=>{c.used=this.tick,c.state===0&&this.load(c);const f=Math.max(.002,e.distanceTo(c.mid)-c.rad*.8);if(T*(180/2**c.z)*x/f*a>620&&(c.z===0||h(c))&&c.state===2&&c.mesh){if(!c.kids){const u=[0,1,2,3].map(m=>[c.x*2+(m&1),c.y*2+(m>>1)]),p=c.z+1;c.kids=p<=this.maxZ&&u.some(([m,b])=>this.have.has(`${p}/${m}_${b}`))?u.map(([m,b])=>this.tile(p,m,b,!0)):[]}if(c.kids.length){const u=c.kids.filter(h);for(const p of u){if(p.used=this.tick,p.state!==0)continue;if(this.have.has(p.key)){this.load(p);continue}const m=c.mesh.material.map.clone();m.repeat.set(.5,.5),m.offset.set((p.x&1)*.5,(1-(p.y&1))*.5),p.mesh=new G(this.geo(p),new mt({map:m})),p.mesh.visible=!1,this.group.add(p.mesh),p.state=2}if(u.every(p=>p.state===2))return c.mesh.visible=!1,c.kids.forEach(p=>u.includes(p)?d(p):l(p)),!0}}return c.mesh&&(c.mesh.visible=c.z===0||h(c)),c.kids?.forEach(l),!0};if(this.roots.forEach(d),this.tick%90===0){const c=this.all.filter(f=>f.mesh&&f.z>1);c.length>110&&c.sort((f,w)=>f.used-w.used).slice(0,c.length-90).forEach(f=>{if(f.mesh.visible||f.used>this.tick-60)return;const w=f.mesh.material;w.map.dispose(),w.dispose(),f.mesh.geometry.dispose(),this.group.remove(f.mesh),f.mesh=null,f.state=0})}}get loading(){return this.busy>0}}const ut=.001,Bt=6.378137,W=(o,t,e,i)=>o.set(t*ut,i*ut,-e*ut),Ds=o=>Date.parse(o)/864e5+24405875e-1,Xe=o=>(280.46061837+360.98564736629*(o-2451545))%360*x;function Bs(o,t){const e=o-2451545,i=(280.46+.9856474*e)*x,s=(357.528+.9856003*e)*x,a=i+(1.915*Math.sin(s)+.02*Math.sin(2*s))*x,n=23.439*x;return t.set(Math.cos(a),Math.sin(n)*Math.sin(a),-Math.cos(n)*Math.sin(a))}function Ct(o,t,e,i,s){const a=o.length/t-1,n=S(e/i,0,a),r=Math.min(Math.floor(n),a-1);s(r*t,(r+1)*t,n-r)}function Z(o,t,e){const i=o.moon.xyz;return Ct(i,3,t,o.moon.step,(s,a,n)=>W(e,i[s]+(i[a]-i[s])*n,i[s+1]+(i[a+1]-i[s+1])*n,i[s+2]+(i[a+2]-i[s+2])*n)),e}function Qe(o,t,e){const i=o.moon.sun;return Ct(i,3,t,o.moon.step,(s,a,n)=>W(e,i[s]+(i[a]-i[s])*n,i[s+1]+(i[a+1]-i[s+1])*n,i[s+2]+(i[a+2]-i[s+2])*n)),e.normalize()}const Ht=new yt,Gt=new yt;function Ze(o,t,e){const i=o.moon.quat;return Ct(i,4,t,o.moon.step,(s,a,n)=>{Ht.set(i[s],i[s+2],-i[s+1],i[s+3]),Gt.set(i[a],i[a+2],-i[a+1],i[a+3]),e.copy(Ht).slerp(Gt,n)}),e}const K=new v,qt=new v,J=new v,Yt=new v;function Ke(o,t,e){const i=o.orbit,s=S((t-i.t0)/(i.t1-i.t0),0,1);W(K,i.h0[0],i.h0[1],i.h0[2]).multiplyScalar(1e3),W(qt,i.h1[0],i.h1[1],i.h1[2]).multiplyScalar(1e3),K.lerp(qt,s).normalize(),W(J,i.p[0],i.p[1],i.p[2]).multiplyScalar(1e3),J.addScaledVector(K,-J.dot(K)).normalize(),Yt.crossVectors(K,J);const a=i.angle*s;return e.copy(J).multiplyScalar(Math.cos(a)).addScaledVector(Yt,Math.sin(a)).multiplyScalar(i.r*ut)}const Cs=(o,t)=>{for(const e of o.arcs)if(t>=e.t[0]&&t<=e.t[e.t.length-1])return e.phase;return o.orbit&&t>=o.orbit.t0-400&&t<=o.orbit.t1+400?"lunar-orbit":t<800?"launch":"recovery"},Xt=new v;function $s(o,t,e){for(const n of o.arcs){const r=n.t.length;if(t<n.t[0]||t>n.t[r-1])continue;let h=0,l=r-1;for(;l-h>1;){const y=h+l>>1;n.t[y]<=t?h=y:l=y}const d=(t-n.t[h])/(n.t[l]-n.t[h]||1),c=n.xyz,f=h*3,w=l*3;return W(e,c[f]+(c[w]-c[f])*d,c[f+1]+(c[w+1]-c[f+1])*d,c[f+2]+(c[w+2]-c[f+2])*d)}if(o.orbit&&t>o.arcs[1].t[0]&&t<o.arcs[o.arcs.length-1].t[0])return Ke(o,S(t,o.orbit.t0,o.orbit.t1),e).add(Z(o,t,Xt));const i=o.arcs[0],s=o.arcs[o.arcs.length-1],a=t<i.t[0]?i.xyz.slice(0,3):s.xyz.slice(-3);if(W(e,a[0],a[1],a[2]),t<i.t[0]){const n=Je(28.6,-80.6,o.launch_jd+t/86400,Xt);e.lerpVectors(n,e,Math.pow(S(t/i.t[0],0,1),1.5))}return e}function Je(o,t,e,i,s=Bt){const a=Xe(e)+t*x,n=Math.cos(o*x);return i.set(Math.cos(a)*n*s,Math.sin(o*x)*s,-Math.sin(a)*n*s)}function Os(o,t,e){const i=ce[o.id];if(!i)return e.set(0,Bt,0);const s=6378+(i.lo+i.hi)/2,a=(i.hi-i.lo)/2/s,n=Math.sqrt(398600/s**3),r=n*t;let h=r;for(let w=0;w<8;w++)h=r+a*Math.sin(h);const l=s*(Math.cos(h)-a),d=s*Math.sqrt(1-a*a)*Math.sin(h),c=Math.cos(i.inc*x),f=Math.sin(i.inc*x);return W(e,l,d*c,d*f)}const js=o=>{const t=ce[o];return t?2*Math.PI*Math.sqrt((6378+(t.lo+t.hi)/2)**3/398600):5400},U=new v,At=new v,Q=new v,vt=new v;function Is(o,t,e){Z(o,t,U);const i=U.length();Z(o,t+3600,vt).sub(U),Q.crossVectors(U,vt).normalize(),U.normalize(),At.crossVectors(Q,U);const s=384.4/i;return e.set(e.dot(U)*s,e.dot(Q)*s,-e.dot(At)*s)}function Fs(o,t,e){return Z(o,t,U),Z(o,t+3600,vt).sub(U),Q.crossVectors(U,vt).normalize(),U.normalize(),At.crossVectors(Q,U),e.setFromUnitVectors(U,new v(1,0,0)).premultiply(new yt().setFromUnitVectors(Q.clone().applyQuaternion(e),new v(0,1,0)))}const Qt=new Ut,rt=new v;class fe extends ye{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new Ot(t,3)),this.setAttribute("uv",new Ot(e,2))}applyMatrix4(t){const e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{const s=new Et(e,6,1);this.setAttribute("instanceStart",new X(s,3,0)),this.setAttribute("instanceEnd",new X(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{const s=new Et(e,6,1);this.setAttribute("instanceColorStart",new X(s,3,0)),this.setAttribute("instanceColorEnd",new X(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new be(t.geometry)),this}fromLineSegments(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ut);const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Qt.setFromBufferAttribute(e),this.boundingBox.union(Qt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let a=0,n=t.count;a<n;a++)rt.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(rt)),rt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(rt));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ft.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};dt.line={uniforms:oe.merge([ft.common,ft.fog,ft.line]),vertexShader:`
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
		`};class $t extends ae{constructor(t){super({type:"LineMaterial",uniforms:oe.clone(dt.line.uniforms),vertexShader:dt.line.vertexShader,fragmentShader:dt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Mt=new nt,Zt=new v,Kt=new v,k=new nt,E=new nt,$=new nt,St=new v,zt=new Lt,A=new xe,Jt=new v,ht=new Ut,lt=new _t,O=new nt;let j,H;function te(o,t,e){return O.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),O.multiplyScalar(1/O.w),O.x=H/e.width,O.y=H/e.height,O.applyMatrix4(o.projectionMatrixInverse),O.multiplyScalar(1/O.w),Math.abs(Math.max(O.x,O.y))}function ts(o,t){const e=o.matrixWorld,i=o.geometry,s=i.attributes.instanceStart,a=i.attributes.instanceEnd,n=Math.min(i.instanceCount,s.count);for(let r=0,h=n;r<h;r++){A.start.fromBufferAttribute(s,r),A.end.fromBufferAttribute(a,r),A.applyMatrix4(e);const l=new v,d=new v;j.distanceSqToSegment(A.start,A.end,d,l),d.distanceTo(l)<H*.5&&t.push({point:d,pointOnLine:l,distance:j.origin.distanceTo(d),object:o,face:null,faceIndex:r,uv:null,uv1:null})}}function es(o,t,e){const i=t.projectionMatrix,a=o.material.resolution,n=o.matrixWorld,r=o.geometry,h=r.attributes.instanceStart,l=r.attributes.instanceEnd,d=Math.min(r.instanceCount,h.count),c=-t.near;j.at(1,$),$.w=1,$.applyMatrix4(t.matrixWorldInverse),$.applyMatrix4(i),$.multiplyScalar(1/$.w),$.x*=a.x/2,$.y*=a.y/2,$.z=0,St.copy($),zt.multiplyMatrices(t.matrixWorldInverse,n);for(let f=0,w=d;f<w;f++){if(k.fromBufferAttribute(h,f),E.fromBufferAttribute(l,f),k.w=1,E.w=1,k.applyMatrix4(zt),E.applyMatrix4(zt),k.z>c&&E.z>c)continue;if(k.z>c){const g=k.z-E.z,M=(k.z-c)/g;k.lerp(E,M)}else if(E.z>c){const g=E.z-k.z,M=(E.z-c)/g;E.lerp(k,M)}k.applyMatrix4(i),E.applyMatrix4(i),k.multiplyScalar(1/k.w),E.multiplyScalar(1/E.w),k.x*=a.x/2,k.y*=a.y/2,E.x*=a.x/2,E.y*=a.y/2,A.start.copy(k),A.start.z=0,A.end.copy(E),A.end.z=0;const u=A.closestPointToPointParameter(St,!0);A.at(u,Jt);const p=Me.lerp(k.z,E.z,u),m=p>=-1&&p<=1,b=St.distanceTo(Jt)<H*.5;if(m&&b){A.start.fromBufferAttribute(h,f),A.end.fromBufferAttribute(l,f),A.start.applyMatrix4(n),A.end.applyMatrix4(n);const g=new v,M=new v;j.distanceSqToSegment(A.start,A.end,M,g),e.push({point:M,pointOnLine:g,distance:j.origin.distanceTo(M),object:o,face:null,faceIndex:f,uv:null,uv1:null})}}}class ss extends G{constructor(t=new fe,e=new $t({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let n=0,r=0,h=e.count;n<h;n++,r+=2)Zt.fromBufferAttribute(e,n),Kt.fromBufferAttribute(i,n),s[r]=r===0?0:s[r-1],s[r+1]=s[r]+Zt.distanceTo(Kt);const a=t.attributes.instanceDistanceStart;if(a!==void 0&&a.count===e.count)a.data.array=s,a.data.needsUpdate=!0;else{const n=new Et(s,2,1);t.setAttribute("instanceDistanceStart",new X(n,1,0)),t.setAttribute("instanceDistanceEnd",new X(n,1,1))}return this}raycast(t,e){const i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;j=t.ray;const n=this.matrixWorld,r=this.geometry,h=this.material;H=h.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),lt.copy(r.boundingSphere).applyMatrix4(n);let l;if(i)l=H*.5;else{const c=Math.max(s.near,lt.distanceToPoint(j.origin));l=te(s,c,h.resolution)}if(lt.radius+=l,j.intersectsSphere(lt)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),ht.copy(r.boundingBox).applyMatrix4(n);let d;if(i)d=H*.5;else{const c=Math.max(s.near,ht.distanceToPoint(j.origin));d=te(s,c,h.resolution)}ht.expandByScalar(d),j.intersectsBox(ht)!==!1&&(i?ts(this,e):es(this,s,e))}onBeforeRender(t){const e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Mt),this.material.uniforms.resolution.value.set(Mt.z,Mt.w))}}class ue extends fe{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setPositions(i),this}setColors(t){const e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setColors(i),this}setFromPoints(t){const e=t.length-1,i=new Float32Array(6*e);for(let s=0;s<e;s++)i[6*s]=t[s].x,i[6*s+1]=t[s].y,i[6*s+2]=t[s].z||0,i[6*s+3]=t[s+1].x,i[6*s+4]=t[s+1].y,i[6*s+5]=t[s+1].z||0;return super.setPositions(i),this}fromLine(t){const e=t.geometry;return this.setPositions(e.attributes.position.array),this}}class is extends ss{constructor(t=new ue,e=new $t({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}function ns(o,t){const e=new st,i=new ke(e,new Ee({size:1.6,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1}));return i.frustumCulled=!1,i.renderOrder=-10,fetch(q("data/stars.bin")).then(s=>s.arrayBuffer()).then(s=>{const a=new Int16Array(s),n=a.length/3,r=new Float32Array(n*3),h=new Float32Array(n*3);for(let l=0;l<n;l++){const d=a[l*3]/100*x,c=a[l*3+1]/100*x,f=a[l*3+2]/100,w=Math.cos(c),y=Math.min(1,.16+Math.pow(10,-.2*(f+.2))*1.1);r.set([Math.cos(d)*w*o,Math.sin(c)*o,-Math.sin(d)*w*o],l*3),h.set([y,y,y*1.04],l*3)}e.setAttribute("position",new D(r,3)),e.setAttribute("color",new D(h,3)),t()}).catch(()=>{}),i}function as(o,t=Bt,e=96,i="earth.webp"){const s=new G(new jt(t,e,e/2),new mt({color:3493998}));new pt().load(q(i),n=>{n.colorSpace=N,n.anisotropy=8;const r=s.material;r.map=n,r.color.set(16777215),r.needsUpdate=!0,o()});const a=new G(new jt(t*1.018,e,e/2),new ae({side:ze,transparent:!0,blending:Se,depthWrite:!1,uniforms:{sun:{value:[1,0,0]}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 w;void main(){n=normalize(normalMatrix*normal);w=normalize(mat3(modelMatrix)*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 sun;varying vec3 n;varying vec3 v;varying vec3 w;void main(){float e=pow(clamp(1.+dot(n,v)*3.2,0.,1.),1.5);float d=smoothstep(-.25,.5,dot(w,sun));gl_FragColor=vec4(.35,.6,1.,1.)*(1.-e)*d*.55;}"}));return a.name="air",s.add(a),s}const Ts=(o,t,e,i)=>{o.getObjectByName("air").material.uniforms.sun.value=[t,e,i]};function os(o,t,e,i=1,s){const a=new ue;a.setPositions(o);const n=new $t({color:t,linewidth:e,transparent:!0,opacity:i,depthWrite:!1,dashed:!!s,dashSize:s?.[0]??1,gapSize:s?.[1]??1}),r=new is(a,n);return s&&r.computeLineDistances(),r.frustumCulled=!1,r}let ee=null,se=null;const ie=o=>{const t=document.createElement("canvas");t.width=t.height=64,o(t.getContext("2d"));const e=new re(t);return e.colorSpace=N,e};function ct(o,t,e="dot"){ee??=ie(s=>{s.fillStyle="#fff",s.beginPath(),s.arc(32,32,26,0,7),s.fill()}),se??=ie(s=>{s.strokeStyle="#fff",s.lineWidth=7,s.beginPath(),s.arc(32,32,24,0,7),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(32,32,8,0,7),s.fill()});const i=new Ae(new Le({map:e==="dot"?ee:se,color:new _e(o),sizeAttenuation:!1,transparent:!0,depthWrite:!1}));return i.scale.setScalar(t/900),i.renderOrder=5,i}function tt(o){o.traverse(t=>{t.geometry?.dispose?.();const e=t.material;e&&(Array.isArray(e)?e:[e]).forEach(i=>i.dispose())})}const rs=["a11","a12","a14","a15","a16","a17"],et=1.7;function hs(o){const t=Pt(o.mission).eva.find(s=>s.n===o.eva&&s.kind!=="transearth"),e=gt(t?.start_get),i=e+gt(t?.duration);return{v:"sites",m:o.mission,o:"v:"+o.id,tab:"pan",f:o.id,c:_.c==="mix"?"mix":"",...o.t?{t:o.t}:e>0&&!(_.m===o.mission&&_.t>=e&&_.t<=i)?{t:Math.round(e)}:{}}}class Ws{constructor(t){this.stage=t,this.sky=ns(3e4,t.poke),this.earth=as(t.poke,330,48),this.earth.getObjectByName("air").visible=!1,this.sunS=ct("#fff6df",26),this.crew=ct("#fff",15,"ring"),this.crew.material.depthTest=!1,this.scene.add(this.amb,this.sun,this.ground,this.over,this.sky,this.earth,this.sunS,this.crew),this.orbit=new Ge(this.camera,t.canvas,t.poke);const e=this.orbit;e.enabled=()=>t.view===this&&!this.walk,e.min=60,e.max=22e3,e.elMin=.06,e.elMax=1.55,e.dist=6e3,e.el=.8;const i=t.canvas,s=()=>t.view===this&&this.walk;i.addEventListener("pointerdown",n=>{s()&&this.ps.set(n.pointerId,{x:n.clientX,y:n.clientY})}),i.addEventListener("pointermove",n=>{const r=this.ps.get(n.pointerId);if(!r||!s())return;const h=this.camera.fov/t.h*x;if(this.ps.size===1&&(this.yaw-=(n.clientX-r.x)*h,this.pitch=this.lim(this.pitch+(n.clientY-r.y)*h)),r.x=n.clientX,r.y=n.clientY,this.ps.size===2){const[l,d]=[...this.ps.values()],c=Math.hypot(l.x-d.x,l.y-d.y);this.pinch&&this.zoom(this.pinch/c),this.pinch=c}this.stage.poke()});const a=n=>{this.ps.delete(n.pointerId),this.pinch=0};i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("wheel",n=>{s()&&(n.preventDefault(),this.zoom(Math.exp(n.deltaY*.001)))},{passive:!1})}stage;scene=new Ue;camera=new Pe(40,1,1,6e4);labels=new He("sites");orbit;id="";vec=null;meta=null;routes=[];walk=!1;onLoad;onLook;marks=null;mk=new v(1e9,0,0);sunAz=0;sunEl=0;route=-1;ground=new kt;over=new kt;g=[];base=0;sun=new De(16777215,1);amb=new Be(16777215,2.6);sky;earth;sunS;crew;crewPos=new v;rl=[];T=null;want=0;yaw=0;pitch=0;at=new v;from=null;f=0;ps=new Map;pinch=0;ex=1;standing="";pans=[];pan=null;band=null;mix=!1;op=1;zoom(t){this.camera.fov=S(this.camera.fov*t,this.pan?8:14,80),this.camera.updateProjectionMatrix(),this.stage.poke()}key(t){if(!this.walk)return this.orbit.key(t);const e=this.camera.fov*x*.06;if(t==="ArrowLeft")this.yaw+=e;else if(t==="ArrowRight")this.yaw-=e;else if(t==="ArrowUp")this.pitch=this.lim(this.pitch+e);else if(t==="ArrowDown")this.pitch=this.lim(this.pitch-e);else if(t==="+"||t==="=")this.zoom(.92);else if(t==="-")this.zoom(1.08);else return!1;return this.stage.poke(),!0}lim(t){const e=this.pan;if(!e)return S(t,-1.3,1.3);const i=e.hpx/e.w*2*Math.PI;return S(t,-(1-e.horizon)*i,e.horizon*i)}height(t,e){for(const{l:i,h:s}of this.g){if(Math.abs(t)>=i.half||Math.abs(e)>=i.half)continue;const a=(i.n-1)/(2*i.half),n=(t+i.half)*a,r=(e+i.half)*a,h=Math.min(i.n-2,Math.floor(n)),l=Math.min(i.n-2,Math.floor(r)),d=n-h,c=r-l,f=i.n;return((s[l*f+h]*(1-d)+s[l*f+h+1]*d)*(1-c)+(s[(l+1)*f+h]*(1-d)+s[(l+1)*f+h+1]*d)*c-this.base)*this.ex}return 0}p(t,e,i=0,s=new v){return s.set(t,this.height(t,e)+i,e)}busy=Promise.resolve();load(t){return this.id===t||!rs.includes(t)?this.busy:this.busy=this.fetch(t)}async fetch(t){const e=++this.want;this.id=t,this.mk.x=1e9,this.vec=null,this.meta=null,this.routes=[],this.route=-1,this.pans=[],this.setPan(""),this.setWalk(!1),tt(this.ground),this.ground.clear(),tt(this.over),this.over.clear(),this.rl=[],this.labels.clear(),this.g=[],this.T=null,this.crew.material.color.set(Tt[t]);const[i,s,a,n]=await Promise.all([B(`sites/${t}/meta.json`),B(`data/site-${t}.json`),We(t),Ve().catch(()=>[])]),r=await Promise.all(i.levels.map(async l=>({l,h:await he(`sites/${t}/${l.name}.bin`,l.n,l.scale,l.z0)})));if(e!==this.want)return;this.g=r.sort((l,d)=>l.l.half-d.l.half),this.ex=1,this.base=0,this.base=this.height(0,0),this.meta=i,this.vec=s,this.T=a,this.pans=n.filter(l=>l.mission===t),this.mesh();const h=Pt(t);this.routes=s.paths.map((l,d)=>{const c=Number(l.eva.replace(/\D/g,"")),f=h.eva.find(u=>u.n===c&&u.kind==="surface"),w=gt(f?.start_get),y=[0];for(let u=2;u<l.pts.length;u+=2)y.push(y[y.length-1]+Math.hypot(l.pts[u]-l.pts[u-2],l.pts[u+1]-l.pts[u-1]));return{i:d,eva:c,name:l.eva,about:l.about,status:l.status,km:l.km,pts:l.pts,cum:y,t0:w,t1:w+gt(f?.duration),url:l.url,clock:l.clock}}),this.overlay(),this.home(!0),this.time(_.t),this.onLoad?.(),this.stage.poke()}mesh(){tt(this.ground),this.ground.clear();const t=this.g[0].l.half;for(const{l:e,h:i}of this.g){const s=e.n,a=2*e.half/(s-1),n=new Float32Array(s*s*3),r=new Float32Array(s*s*3),h=new Float32Array(s*s*2),l=[],d=new v,c=e.half>t;for(let u=0;u<s;u++)for(let p=0;p<s;p++){const m=u*s+p;n[m*3]=-e.half+p*a,n[m*3+1]=(i[m]-this.base)*this.ex,n[m*3+2]=-e.half+u*a;const b=(i[u*s+Math.min(s-1,p+1)]-i[u*s+Math.max(0,p-1)])*this.ex/(2*a),g=(i[Math.min(s-1,u+1)*s+p]-i[Math.max(0,u-1)*s+p])*this.ex/(2*a);d.set(-b,1,-g).normalize(),r.set([d.x,d.y,d.z],m*3),h[m*2]=p/(s-1),h[m*2+1]=1-u/(s-1)}const f=t-a*1.01;for(let u=0;u<s-1;u++)for(let p=0;p<s-1;p++){const m=-e.half+(p+.5)*a,b=-e.half+(u+.5)*a;if(c&&Math.abs(m)<f&&Math.abs(b)<f)continue;const g=u*s+p;l.push(g,g+s,g+1,g+1,g+s,g+s+1)}const w=new st;w.setAttribute("position",new D(n,3)),w.setAttribute("normal",new D(r,3)),w.setAttribute("uv",new D(h,2)),w.setIndex(l);const y=new mt({color:5592410,polygonOffset:c,polygonOffsetFactor:c?2:0,polygonOffsetUnits:c?2:0});this.ground.add(new G(w,y)),new pt().load(q(`sites/${this.id}/${e.name}.webp`),u=>{u.colorSpace=N,u.anisotropy=this.stage.r.capabilities.getMaxAnisotropy(),y.map=u,y.color.set(16777215),y.needsUpdate=!0,this.stage.poke()})}}overlay(){tt(this.over),this.over.clear(),this.rl=[],this.labels.clear();const t=this.vec,e=Tt[this.id],i=Math.max(...this.g.map(n=>n.l.half));for(const n of this.routes){const r=[],h=new v;for(let d=0;d<n.cum.length;d++){const c=n.pts[d*2],f=n.pts[d*2+1],w=d?n.pts[d*2-2]:c,y=d?n.pts[d*2-1]:f,u=Math.hypot(c-w,f-y),p=Math.max(1,Math.ceil(u/25));for(let m=d?1:p;m<=p;m++){const b=w+(c-w)*m/p,g=y+(f-y)*m/p;Math.abs(b)<i&&Math.abs(g)<i&&(this.p(b,g,.35,h),r.push(h.x,h.y,h.z))}}if(r.length<6)continue;const l=os(r,e,3,.95,n.status==="INFERRED"?[22,16]:void 0);l.material.depthTest=!1,this.over.add(l),this.rl.push({l,r:n})}for(const n of t.labels)Math.abs(n.e)>i*.98||Math.abs(n.s)>i*.98||this.labels.add(it(n.n),this.p(n.e,n.s,8),{cls:"crater",prio:n.d>400?2:1,hide:()=>this.walk&&this.camera.position.distanceTo(new v(n.e,0,n.s))>(this.pan?Math.max(3500,n.d*1.6):3500)});const s=(n,r)=>this.pans.some(h=>Math.hypot(h.e-n,h.s-r)<1);t.points.forEach((n,r)=>{if(n.k==="pan"&&s(n.e,n.s))return;const h=n.k==="lm"||n.k==="craft",l=this.p(n.e,n.s,h?3:2),d=ct(h?"#ffffff":n.k==="pan"?e:"#c7c7cc",h?12:n.k==="pan"?9:6,n.k==="gear"||n.k==="stop"?"dot":"ring");d.material.depthTest=!1,d.position.copy(l),this.over.add(d),this.labels.add(it(n.n.replace(/^Station (\d+), (.*)pan$/i,(c,f,w)=>`Station ${f} ${w.toLowerCase()}pan`).replace("LRV/ stop, station","rover stop")),l,{cls:n.k==="lm"?"lm":n.k,prio:h?9:n.k==="pan"?4:0,title:n.k==="pan"?`${n.n}. Stand here.`:n.n,hide:()=>!h&&(this.pan?this.camera.position.distanceTo(l)>260:n.k!=="pan"&&this.orbit.dist>900&&!this.walk),click:()=>xt({o:`w:${this.id}:${r}`},"push")})});const a=new Map;for(const n of this.pans){const r=`${n.e},${n.s}`;(a.get(r)??a.set(r,[]).get(r)).push(n)}for(const n of a.values()){const r=n[0],h=this.p(r.e,r.s,2.4),l=ct(e,13,"ring");l.material.depthTest=!1,l.position.copy(h),this.over.add(l),this.labels.add(`${it(r.title)}${n.length>1?` <b>${n.length}</b>`:""}`,h,{cls:"view",prio:6,title:`${n.length>1?`${n.length} panoramas`:"Panorama"} from ${r.title}`,hide:()=>!!this.pan&&n.includes(this.pan),click:()=>xt(this.pan?hs(r):{o:"v:"+r.id},"push")})}this.id==="a11"&&this.labels.add("Film flaw, 1967",this.p(-520,260,2),{cls:"gear",prio:5}),this.labels.add("Crew",this.crewPos,{cls:"craft",prio:10,hide:()=>!this.crew.visible})}setEx(t){this.ex===t||!this.vec||(this.ex=t,this.mesh(),this.overlay(),this.time(_.t),this.walk&&(this.at.y=this.height(this.at.x,this.at.z)+et),this.stage.poke())}home(t=!1){const e=this.stage.w<860,i=this.g.length?this.g[0].l.half:1500,s=this.id==="a17"?9e3:i*(e?4.4:3.2);this.orbit.go({az:-.35,el:.72,dist:s,target:new v(0,0,0)},t)}setRoute(t){this.route=t;for(const i of this.rl)i.l.material.opacity=t<0||i.r.i===t?.95:.16;const e=this.routes[t];if(e&&!this.walk){let i=1e9,s=-1e9,a=1e9,n=-1e9;for(let l=0;l<e.pts.length;l+=2)i=Math.min(i,e.pts[l]),s=Math.max(s,e.pts[l]),a=Math.min(a,e.pts[l+1]),n=Math.max(n,e.pts[l+1]);const r=(i+s)/2,h=(a+n)/2;this.orbit.go({target:this.p(S(r,-5e3,5e3),S(h,-5e3,5e3)),dist:Math.max(260,Math.max(s-i,n-a)*(this.stage.w<860?2.6:1.9)),el:.85})}this.stage.poke()}along(t,e){if(!(e>=t.t0&&e<=t.t1))return null;const i=t.clock;if(!i)return this.on(t,(e-t.t0)/(t.t1-t.t0));let s=1;for(;s<i.length-1&&i[s][0]<e;)s++;const[a,n]=i[s-1],[r,h]=i[s];return this.on(t,(n+(h-n)*S((e-a)/(r-a||1),0,1))/t.cum[t.cum.length-1])}on(t,e){const i=e*t.cum[t.cum.length-1];let s=1;for(;s<t.cum.length-1&&t.cum[s]<i;)s++;const a=S((i-t.cum[s-1])/(t.cum[s]-t.cum[s-1]||1),0,1),n=t.pts[s*2-2],r=t.pts[s*2-1],h=t.pts[s*2],l=t.pts[s*2+1];return{e:n+(h-n)*a,s:r+(l-r)*a,hdg:Math.atan2(-(h-n),-(l-r))}}time(t){const e=this.vec;if(!e||!this.T)return;const i=Ze(this.T,t,new yt).invert(),s=V(e.lat,e.lon,1),a=new v(-Math.sin(e.lon*x),0,-Math.cos(e.lon*x)),n=new v().crossVectors(s,a),r=c=>new v(c.dot(a),c.dot(s),-c.dot(n)),h=r(Qe(this.T,t,new v).applyQuaternion(i)),l=r(Z(this.T,t,new v).negate().normalize().applyQuaternion(i));this.sunEl=Math.asin(S(h.y,-1,1))/x,this.sunAz=(Math.atan2(h.x,-h.z)/x+360)%360,this.sunS.position.copy(h).multiplyScalar(2e4),this.earth.position.copy(l).multiplyScalar(19e3),this.sun.position.copy(h.y>.03?h:new v(h.x,.03,h.z)).multiplyScalar(1e3),this.sun.intensity=1.1,this.sky.quaternion.setFromRotationMatrix(new Lt().makeBasis(a,s,n.clone().negate()).transpose()).multiply(i);let d=!1;for(const c of this.routes){const f=this.along(c,t);f&&(this.p(f.e,f.s,3,this.crewPos),this.crew.position.copy(this.crewPos),d=!0,this.walk&&!this.standing&&this.at.set(f.e,this.height(f.e,f.s)+et,f.s))}this.crew.visible=d&&!(this.walk&&!this.standing)&&!(this.pan&&!this.mix),this.stage.poke()}reseau(){this.mk.copy(this.at),this.marks&&(this.scene.remove(this.marks),this.marks.geometry.dispose(),this.marks.material.dispose());const t=[],e=[],i=Math.round(this.at.x/10)*10,s=Math.round(this.at.z/10)*10;for(let n=-24;n<=24;n++)for(let r=-24;r<=24;r++){const h=i+n*10,l=s+r*10,d=Math.hypot(h-this.at.x,l-this.at.z);if(d>240||d<3)continue;const c=h%100===0&&l%100===0,f=c?1.6:.45,w=(c?.95:.62)*(1-d/240);for(const[y,u]of[[-f,0],[f,0],[0,-f],[0,f]])t.push(h+y,this.height(h+y,l+u)+.05,l+u),e.push(1,1,1,w)}const a=new st;a.setAttribute("position",new D(new Float32Array(t),3)),a.setAttribute("color",new D(new Float32Array(e),4)),this.marks=new Ce(a,new $e({vertexColors:!0,transparent:!0,depthWrite:!1})),this.marks.frustumCulled=!1,this.marks.visible=this.walk&&!(this.pan&&!this.mix),this.scene.add(this.marks)}setPan(t,e,i=!1){let s=t?this.pans.find(m=>m.id===t)??null:null;if(s&&e&&i&&(s={...s,id:"",title:"Relative strip",e:0,s:0,left:180,horizon:.5,w:e.width,hpx:e.height}),s===this.pan)return;const a=this.pan;if(this.band){const m=this.band.material;this.scene.remove(this.band),m.map?.dispose(),tt(this.band),this.band=null}if(this.pan=s,!s){this.walk&&(this.camera.fov=58,this.camera.updateProjectionMatrix()),this.show();return}const n=180,r=14,h=s.hpx/s.w*2*Math.PI,l=[],d=[],c=[];for(let m=0;m<=r;m++)for(let b=0;b<=n;b++){const g=s.left*x+b/n*2*Math.PI,M=(s.horizon-m/r)*h,R=Math.cos(M)*600;if(l.push(Math.sin(g)*R,Math.sin(M)*600,-Math.cos(g)*R),d.push(b/n,1-m/r),b<n&&m<r){const z=m*(n+1)+b;c.push(z,z+1,z+n+1,z+1,z+n+2,z+n+1)}}const f=new st;f.setAttribute("position",new D(new Float32Array(l),3)),f.setAttribute("uv",new D(new Float32Array(d),2)),f.setIndex(c);const w=new Oe({transparent:!0,opacity:0,side:je,depthTest:!1,depthWrite:!1}),y=this.band=new G(f,w);y.renderOrder=-5,y.frustumCulled=!1,y.visible=!1,this.scene.add(y);const u=(m,b)=>new pt().load(q(m),g=>{if(this.band!==y||!b&&w.map){g.dispose();return}g.colorSpace=N,g.anisotropy=this.stage.r.capabilities.getMaxAnisotropy(),w.map?.dispose(),w.map=g,w.needsUpdate=!0,y.visible=!0,this.stage.poke()});if(e){const m=new re(e);m.colorSpace=N,w.map=m,w.needsUpdate=!0,y.visible=!0}else u(s.thumb,!1),u(s.src,!0);this.standing=s.title,this.at.set(s.e,this.height(s.e,s.s)+s.eye,s.s),this.from=null;const p=Math.hypot(s.e,s.s);a||(this.yaw=p>4&&p<1500?-Math.atan2(-s.e,s.s):-(s.left+180)*x,this.pitch=-.05),this.pitch=this.lim(this.pitch),this.setWalk(!0),this.camera.fov=S(h/x*.98,30,62),this.camera.updateProjectionMatrix(),this.op=wt()?1:0,this.show()}nearest(){const t=this.walk?this.at:this.orbit.target;return[...this.pans].sort((e,i)=>Math.hypot(e.e-t.x,e.s-t.z)-Math.hypot(i.e-t.x,i.s-t.z))[0]}setMix(t){this.mix!==t&&(this.mix=t,this.show(),this.time(_.t))}show(){const t=!this.pan||this.mix;this.ground.visible=this.over.visible=this.sky.visible=this.earth.visible=this.sunS.visible=t,this.marks&&(this.marks.visible=this.walk&&t),this.stage.poke()}stand(t,e,i,s){this.standing=i;const a=new v(t,this.height(t,e)+et,e);this.from=this.walk&&!wt()?this.at.clone():null,this.f=0,this.walk||(this.yaw=s??Math.atan2(t,e),this.pitch=-.03),this.at.copy(a),this.setWalk(!0)}setWalk(t){if(this.walk!==t){if(this.walk=t,t||(this.standing=""),(!t||!this.pan)&&(this.camera.fov=t?58:40),this.camera.updateProjectionMatrix(),this.stage.aim(),t&&!this.standing&&this.vec){this.at.set(18,this.height(18,26)+et,26),this.yaw=Math.atan2(18,26),this.pitch=-.03;for(const e of this.routes){const i=this.along(e,_.t);i&&(this.yaw=i.hdg)}this.time(_.t)}for(const e of this.rl)e.l.material.depthTest=t;this.show()}}faceBearing(t,e=0){this.yaw=-t*x,this.pitch=this.lim(e*x),this.stage.poke()}get observer(){return{e:this.at.x,s:this.at.z}}stride(t,e){if(!this.walk||this.pan||!this.g.length)return;const i=this.g[this.g.length-1].l.half-1;this.standing="Free walk",this.from=null;const s=this.yaw,a=this.at.x-Math.sin(s)*t+Math.cos(s)*e,n=this.at.z-Math.cos(s)*t-Math.sin(s)*e;this.p(S(a,-i,i),S(n,-i,i),et,this.at),this.stage.poke()}get heading(){return this.walk?(-this.yaw/x%360+360)%360:0}tap(t){if(this.walk||!this.vec)return;const e=t.intersectObjects(this.ground.children)[0];e&&xt({o:`q:${Math.round(e.point.x)},${Math.round(e.point.z)}`},"push")}frame(t){const e=this.camera;let i=!1;if(this.walk){if(e.near=.3,e.position.copy(this.at),this.band){this.band.position.copy(this.at);const s=this.band.material,a=this.mix?.55:1;s.map&&this.op<1&&(this.op=Math.min(1,this.op+t/.4),i=!0),s.opacity=a*this.op}if(this.from){this.f=Math.min(1,this.f+t/1.1);const s=this.f*this.f*(3-2*this.f);e.position.lerpVectors(this.from,this.at,s),e.position.y+=Math.sin(Math.PI*s)*Math.min(60,this.from.distanceTo(this.at)*.08),i=!0,this.f>=1&&(this.from=null)}e.rotation.order="YXZ",e.rotation.set(this.pitch,this.yaw,0),e.updateProjectionMatrix(),e.updateMatrixWorld(),this.mk.distanceTo(this.at)>10&&this.reseau(),this.onLook?.()}else{i=this.orbit.update(t);const s=this.height(e.position.x,e.position.z)+12;e.position.y<s&&(e.position.y=s,e.lookAt(this.orbit.target),e.updateMatrixWorld()),e.near=Math.max(1,this.orbit.dist*.01),e.updateProjectionMatrix()}return this.sky.position.copy(e.position),i}}export{ys as $,Tt as A,Bs as B,Ts as C,Bt as D,T as E,x as F,Ps as G,S as H,qe as I,le as J,ut as K,He as L,Ye as M,B as N,Ge as O,Us as P,Fe as Q,ce as R,As as S,ks as T,bs as U,Wt as V,Te as W,Ls as X,q as Y,xs as Z,wt as _,_ as a,ps as a0,ms as a1,zs as a2,Ve as a3,hs as a4,Es as a5,gt as a6,ws as a7,Re as a8,It as a9,rs as aa,Ms as ab,Ss as ac,_s as ad,Ws as ae,us as af,gs as ag,cs as ah,vs as ai,V as b,tt as c,ct as d,as as e,ds as f,Os as g,os as h,Is as i,Ke as j,$s as k,fs as l,Pt as m,it as n,xt as o,Ft as p,Z as q,js as r,ns as s,We as t,Ze as u,Qe as v,Cs as w,Xe as x,Fs as y,Ds as z};
