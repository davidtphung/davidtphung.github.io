const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./profile-pad-scene-BGxh2Nph.js","./three.module-DcPjSqlN.js","./three.core-C5BaIMQ3.js","./flight11-vehicle-COtlBKgP.js","./GLTFLoader-cE8OUOcw.js","./world-foil-DOBQzc-b.js","./world-expedition-DuH60D7o.js","./world-cabin-Ds7rib-B.js","./orbit-model-DtYiFHSo.js","./orbit-BYr6kE_t.js","./data-Xb3pReGG.js","./leo-context-qigijuo1.js","./clocks-C8AJ2L6W.js","./data-pack-Bzy8eFS_.js","./fflate.module-C6rg_abw.js","./earth-material-DpYq_imX.js","./world-cabin-CLzaHhTo.css","./mission-radio-artemis-BjgYrwCY.js","./mission-radio-pages-CUvrFmjv.js","./mission-radio-BH2ieF0I.js","./mission-radio-Bi2HrBzZ.css","./mission-radio-artemis-BNJdbzd4.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as An}from"./preload-helper-PPVm8Dsz.js";import{a as ti,v as kt,e as f,g as Pe,i as Bt,c as de}from"./clocks-C8AJ2L6W.js";import{e as ni}from"./extra-days-DL8vqY6L.js";import{d as ii}from"./early-events-CDBeAfZ6.js";import{S as st,U as ot,W as ai}from"./three.module-DcPjSqlN.js";import{c as Ee,t as yt,e as Mn,r as Je,m as si,d as oi,f as ri,b as li,g as ci}from"./orbit-BYr6kE_t.js";import{V as M,Q as Tn,a0 as di,F as nn,a1 as Lt,a2 as De,a3 as hi,W as bt,w as Dn,k as ui,a4 as Cn,t as pi,M as vt,b as Ze,a5 as fi,d as Pt,c as mi,S as gi,e as yi,g as In,i as Ot,T as bi,f as vi}from"./three.core-C5BaIMQ3.js";import{c as wi,h as Si,l as xi}from"./leo-context-qigijuo1.js";/* empty css            *//* empty css                   */import{M as Ei,t as ki}from"./mission-radio-BH2ieF0I.js";import{u as $i,m as Rn,s as Ai}from"./sky-studies-BM9Ws34W.js";import{O as Mi}from"./OrbitControls-B6XnUKhS.js";import{R as Ln,A as Ti}from"./data-Xb3pReGG.js";import{y as an,D as Di,c as Be,t as Ci,a as tt,o as Ii,E as sn,d as Ri,x as Li,F as on,z as Pi,s as Fi,A as Ni,w as _i,G as ji,H as Ui,C as Vi,B as zi,I as Bi,f as Oi,u as Gi}from"./frame-context-BQDkv703.js";import{f as rn,c as Pn}from"./data-pack-Bzy8eFS_.js";import{u as ln,x as Hi,t as Wi,n as qi}from"./scan-view-D8oOs_Rg.js";import"./mission-radio-pages-CUvrFmjv.js";import"./observation-sky-links-CF7tOlku.js";import"./orbit-model-DtYiFHSo.js";import"./stereo14-DFnQeIvB.js";import"./flight-plates-BQc14Y5T.js";import"./field-film-DuRlLyuY.js";import"./fflate.module-C6rg_abw.js";import"./local-scans-CZShSFZc.js";const le=t=>["a4","a5","a6","astp"].includes(t),Ji=t=>t==="a5"||t==="astp",Fn={a4:"Entry and heat shield",a5:"Lunar module staging",a6:"Earth survey",astp:"Two spacecraft, two clocks"};function fe(t){if(!t)throw Error("Inconsistent early mission track")}function Ki(t,e){const{id:n,launch_jd:i,span:a,knots:c}=t;fe(le(n)&&e.byteLength===t.bytes&&e.byteLength%4===0&&e.byteLength>16&&new DataView(e).getUint32(0)===1161909297&&a[0]===0&&a[1]>0&&t.sky>=2&&t.sky*3600>=a[1]+3600);const r=new Float32Array(e,4);if(new Uint8Array(new Uint32Array([1]).buffer)[0]!==1){const y=new DataView(e,4);for(let v=0;v<r.length;v++)r[v]=y.getFloat32(4*v,!0)}fe(r.every(Number.isFinite));let l=0,o=0,s;const h=[],u=c[0].hi,p=n==="a4"?29968.54:n==="a6"?34709:n==="astp"?781740:a[1]+1,d={insertion:u,entry:p,restart:n==="astp"?780840:p,splash:a[1]};for(const{lo:y,hi:v,count:x,extra:T}of c){fe(!s&&(T||o===y)&&v>y&&y>=0&&v<=a[1]&&Number.isInteger(x)&&x>1&&l+x*7<=r.length);const A=[],k=[],C=[];for(let m=0;m<x;m++,l+=7){const F=m===x-1?v:m===0?y:y+r[l];fe(Math.abs(F-(y+r[l]))<.1&&(m===0||F>A[m-1])),A.push(F),k.push(r[l+1],r[l+2],r[l+3]),C.push(r[l+4],r[l+5],r[l+6])}if(T){s={t:A,xyz:k,v:C};continue}const we=h.at(-1);fe(!we||Math.hypot(...we.xyz.slice(-3).map((m,F)=>m-k[F]))<.005),h.push({t:A,xyz:k,v:C,phase:v<=u?"launch":y>=p?"recovery":"earth-orbit"}),o=v}fe(o===a[1]&&!!s===Ji(n)&&l+t.sky*17===r.length);const b=(y,v)=>{const x=[];for(let T=l+y;T<r.length;T+=17)for(let A=0;A<v;A++)x.push(r[T+A]);return x},S={step:3600,xyz:b(0,3),v:b(3,3),sun:b(6,3),quat:b(9,4),earth:b(13,4)};return{id:n,launch_jd:i,arcs:h,orbit:null,span:a,moon:S,report:{early:t,companion:s,phase:d}}}async function Xi(t,e="./"){if(!le(t))throw Error("Unknown early mission");const n=e+"early/"+t,[i,a]=await Promise.all([".json",".bin"].map(l=>fetch(n+l)));if(!i.ok||!a.ok)throw Error("Mission reconstruction unavailable. Check connectivity or install the flight pack.");const c=await i.json(),r=await a.arrayBuffer();if(fe(c.id===t),globalThis.crypto?.subtle){const l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",r)),o=>o.toString(16).padStart(2,"0")).join("");fe(l===c.hash)}return Ki(c,r)}const Qi={ground:"Ground test",launch:"Launch","earth-orbit":"Earth orbit",translunar:"Outbound","lunar-orbit":"Lunar orbit",descent:"Descent",surface:"Surface",ascent:"Ascent",transearth:"Return",entry:"Entry",recovery:"Recovery"},Yi={8:["sunrise"],11:["lift","seco","tli","base","smallStep","aps","tei","drogues"],12:["saturn12","sce","intrepid"],13:["problem","burn","farewell","mains"],14:["cone"],15:["pro","falcon"],16:["salute","speed"],17:["d009","taurus","orange"]},Zi={"a5-e03":"Descent engine test","a5-e05":"Ascent engine test","a5-e07":"End of test","a6-e02":"Pogo oscillation","a6-e03":"Engine shutdown","a7-e06":"Television","a8-e13":"Earthrise","a9-e02":"Docking","a9-e05":"Spacewalk","a9-e07":"Rendezvous","a10-e11":"Closest approach","a12-e02":"Lightning","a12-e03":"Second strike","a13-e02":"Early engine shutdown","a13-e07":"Oxygen tank failure","a13-e08":"Distress call","a13-e09":"Electrical fault","a13-e10":"Return burn","a13-e11":"Lunar flyby","a13-e15":"Service module separation","a13-e16":"Aquarius separation","astp-e03":"Docking","astp-e04":"Crew exchange","astp-e07":"Final undocking"};function Nn(t,e){return e.filter(n=>n.m===+t.id.slice(1)&&n.rights.includes("US public domain")&&/^\.\/(?:sound\/radio\/[\w-]+|media\/(?:landing|onesmallstep))\.mp3$/.test(n.file))}function ea(t,e,n,i=!1){const a=+t.id.slice(1),c=t.id==="a1",r=[];for(const o of t.events){if(!c&&(o.t==null||o.t<0||o.t>t.duration_s))continue;let s=Qi[o.phase]||o.phase;a===10&&o.phase==="descent"&&(s="Descent rehearsal"),a===10&&o.phase==="ascent"&&(s="Staging"),s=Zi[o.id]||s,!c&&!r.length&&o.t>0&&(r.push({t:0,phase:"Launch",title:"Range zero",source:o.url||t.url,status:"DERIVED"}),s="Liftoff"),r.push({t:c?r.length:o.t,phase:s,title:o.label,source:o.url||t.url,status:o.status,stamp:o.utc,event:o.id})}if(e){const o=r.find(s=>/^Earth orbit insertion/i.test(s.title));if(o?.t!==e.seconds){const s=o?"Sources disagree · timeline "+o.t+" s, orbit table "+e.seconds+" s":void 0;o&&(o.conflict=s),r.push({t:e.seconds,phase:"Earth orbit",title:e.modeled?"Modeled Earth orbit insertion":"Earth orbit insertion",source:e.source,status:e.modeled?"INFERRED":"VERIFIED",conflict:s})}t.id==="astp"&&e.entry&&r.push({t:e.entry,phase:"Entry",title:"Modeled atmospheric entry",source:e.source,status:"INFERRED"})}for(const o of ni){if(o.mission!==t.id||!(o.elapsed>=0&&o.elapsed<=t.duration_s))continue;const s=t.id+"-extra-"+o.day;r.some(h=>h.event===s||h.t===o.elapsed)||r.push({event:s,t:o.elapsed,phase:"Day "+o.day,title:o.title,note:o.note,source:o.source,status:o.status,stamp:o.utc})}r.sort((o,s)=>o.t-s.t);const l=[];for(const o of Nn(t,n)){if(!i&&!Yi[a]?.includes(o.key))continue;const s=o.get??o.window?.[0],h=s==null?1/0:ti(a,s),u=o.window?"Radio interval":o.get==null?"Postflight":h>t.duration_s?"After splashdown":"Radio cue";l.push({t:Math.min(h,t.duration_s),phase:u,title:o.title,source:o.source,status:"DERIVED",call:o})}return l.sort((o,s)=>(o.call.get??o.call.window?.[0]??Number.MAX_SAFE_INTEGER)-(s.call.get??s.call.window?.[0]??Number.MAX_SAFE_INTEGER)),[...r,...l].sort((o,s)=>o.t-s.t)}const ta="https://github.com/rudycazabon/orbital/blob/103477a3764ea0b041cbdbf51edc151a1fc64b57/docs/Apollo%20By%20The%20Numbers.pdf#page=296",na={7:{seconds:626.76,altitudeFt:748439,range:1121.743,earthV:24208.5,v:25553.2,lat:31.4091,geodeticLat:31.58,lon:-61.2293,fpa:.005,heading:86.32,apogee:152.34,perigee:123.03,periodMinutes:89.55,inclination:31.608,descendingNode:null,eccentricity:.0045,revolutions:163,duration:"259:42:59.24",name:"Earth orbit insertion",body:"earth",t:"000:10:26.76",h:123.177218,notes:"Apparent 100 nmi discrepancy in surface range. See Ascent Phase."},8:{seconds:694.98,altitudeFt:627819,range:1430.363,earthV:24242.9,v:25567.06,lat:32.4741,geodeticLat:32.6487,lon:-53.2923,fpa:6e-4,heading:88.532,apogee:99.99,perigee:99.57,periodMinutes:88.19,inclination:32.509,descendingNode:42.415,eccentricity:6e-5,revolutions:1.5,duration:"002:44:30.53",name:"Earth orbit insertion",body:"earth",t:"000:11:34.98",h:103.325719,notes:"Use speed, heading and flight path angle here over the conflicting Ascent Phase row. MSC-PA-R-69-1 Table 5-II corroborates 25,567 ft/s, 88.53 degrees and 0.00 degrees."},9:{seconds:674.66,altitudeFt:626777,range:1335.515,earthV:24246.39,v:25569.78,lat:32.4599,geodeticLat:32.629,lon:-55.1658,fpa:-.0058,heading:87.412,apogee:100.74,perigee:99.68,periodMinutes:88.2,inclination:32.552,descendingNode:45.538,eccentricity:149e-6,revolutions:151,duration:"240:32:55.54",name:"Earth orbit insertion",body:"earth",t:"000:11:14.66",h:103.154228},10:{seconds:713.76,altitudeFt:627869,range:1469.79,earthV:24244.3,v:25567.88,lat:32.5303,geodeticLat:32.7,lon:-52.526,fpa:-.0049,heading:89.933,apogee:100.32,perigee:99.71,periodMinutes:88.2,inclination:32.546,descendingNode:123.132,eccentricity:86e-6,revolutions:1.5,duration:"002:27:26.82",name:"Earth orbit insertion",body:"earth",t:"000:11:53.76",h:103.333948,notes:"Printed longitude differs from Ascent Phase by .010 degree. Heading conflicts with Mission Report 88.93 degrees."},11:{seconds:709.33,altitudeFt:626909,range:1460.697,earthV:24243.9,v:25567.9,lat:32.5027,geodeticLat:32.672,lon:-52.6941,fpa:.012,heading:88.848,apogee:100.4,perigee:98.9,periodMinutes:88.18,inclination:32.521,descendingNode:123.088,eccentricity:21e-5,revolutions:1.5,duration:"002:38:23.70",name:"Earth orbit insertion",body:"earth",t:"000:11:49.33",h:103.175952,notes:"Ascent Phase omits latitude, longitude, FPA and heading. Verified these against MSFC MPR-SAT-FE-69-9 Table 4-5."},12:{seconds:703.91,altitudeFt:626360,range:1438.608,earthV:24242.3,v:25565.9,lat:31.5128,geodeticLat:32.6823,lon:-53.1311,fpa:-.014,heading:88.58,apogee:100.1,perigee:97.8,periodMinutes:88.16,inclination:32.54,descendingNode:123.126,eccentricity:32e-5,revolutions:1.5,duration:"002:41:30.03",name:"Earth orbit insertion",body:"earth",t:"000:11:43.91",h:103.085598,notes:"Geocentric latitude conflicts with geodetic latitude and Ascent Phase 32.5128. Exclude the 31.5128 value here."},13:{seconds:759.83,altitudeFt:628710,range:1572.3,earthV:24242.1,v:25566.1,lat:32.5249,geodeticLat:32.6945,lon:-50.4902,fpa:.005,heading:90.148,apogee:100.3,perigee:99.3,periodMinutes:88.19,inclination:32.547,descendingNode:123.084,eccentricity:1e-4,revolutions:1.5,duration:"002:28:27.32",name:"Earth orbit insertion",body:"earth",t:"000:12:39.83",h:103.472359,notes:"Earth orbit duration printed 002:28:27.32, which is 40 seconds shorter than injection minus insertion."},14:{seconds:710.56,altitudeFt:626364,range:1444.989,earthV:24221.6,v:25565.8,lat:31.0806,geodeticLat:31.246,lon:-52.9826,fpa:-.003,heading:91.656,apogee:100.1,perigee:98.9,periodMinutes:88.18,inclination:31.12,descendingNode:117.455,eccentricity:2e-4,revolutions:1.5,duration:"002:22:42.68",name:"Earth orbit insertion",body:"earth",t:"000:11:50.56",h:103.086257},15:{seconds:704.67,altitudeFt:566387,range:1445.652,earthV:24242.4,v:25602.6,lat:29.2052,geodeticLat:29.365,lon:-53.0807,fpa:.015,heading:95.531,apogee:91.5,perigee:89.6,periodMinutes:87.84,inclination:29.679,descendingNode:109.314,eccentricity:3e-4,revolutions:1.5,duration:"002:44:18.94",name:"Earth orbit insertion",body:"earth",t:"000:11:44.67",h:93.215312},16:{seconds:716.21,altitudeFt:567371,range:1469.052,earthV:24286.1,v:25605,lat:32.5262,geodeticLat:32.6963,lon:-52.53,fpa:.001,heading:88.932,apogee:91.3,perigee:90,periodMinutes:87.85,inclination:32.542,descendingNode:123.123,eccentricity:2e-4,revolutions:1.5,duration:"002:27:32.21",name:"Earth orbit insertion",body:"earth",t:"000:11:56.21",h:93.377257},17:{seconds:712.65,altitudeFt:559348,range:1456.314,earthV:24230.9,v:25603.9,lat:24.5384,geodeticLat:24.6805,lon:-53.8107,fpa:.003,heading:105.021,apogee:90.3,perigee:90,periodMinutes:87.83,inclination:28.526,descendingNode:86.978,eccentricity:0,revolutions:2,duration:"003:06:44.99",name:"Earth orbit insertion",body:"earth",t:"000:11:52.65",h:92.056841,notes:"FPA 0.003 conflicts with Ascent Phase 0.0003."}},cn={source:ta,records:na},V=t=>document.getElementById(t),Ke=V("missionStart"),ut=V("tourStop"),$t=V("tourSource"),q=new Audio;q.id="tourAudio";q.hidden=!0;V("missionTour").append(q);const Xe=document.createElement("label"),Fe=document.createElement("input");Xe.style.cssText="align-items:center;gap:7px;min-height:44px;font-size:13px;cursor:pointer";Fe.id="allRecordings";Fe.type="checkbox";Fe.style.cssText="width:18px;height:18px";Xe.append(Fe,"All recordings");V("tourMode").after(Xe);let rt=[],dn=0,Ft=0;const ia=fetch("./sound/radio/index.json").then(t=>t.json()).then(t=>{rt=t.clips||[]}).catch(()=>{});let O=[],X,oe=0,G=!1,ie=!1,wt=0,Nt=0,He=0,Gt,_n,jn=0,Ie=!1;const aa=3.4;function We(t){oe=ut.selectedIndex=t;const e=O[t];$t.href=e.source,$t.textContent=e.status+" ↗",$t.title=e.title;const n=e.call;if(n){const i=n.get!=null?"GET "+kt(n.get):n.window?"GET "+n.window.map(c=>kt(c)).join("–"):"Postflight",a=e.phase==="After splashdown"?"Archival call after splashdown · trajectory stopped":n.get!=null?"Archival excerpt · approximate cue":n.window?"Archival excerpt · interval only":"Archival debrief · untimed";V("tourInfo").textContent=i+" · "+a+" · "+n.caption}else{const i=e.stamp?e.stamp.replace("T"," "):"T+"+kt(e.t);V("tourInfo").textContent=i+" · "+e.title+(e.note?" · "+e.note:"")+(e.conflict?" · "+e.conflict:"")}}function Un(t){He=jn=0,Ie=!1,We(t),X?.duration_s&&Gt(O[t].t),G&&O[t].call&&(q.src=O[t].call.file,Vn())}function Vn(){const t=oe,e=X;q.play().catch(()=>{G&&e===X&&t===oe&&(V("tourInfo").textContent+=" · Playback unavailable",Ie=!0)})}function zn(t){if(!G)return;const e=Math.min(.25,Math.max(0,(t-Nt)/1e3));Nt=t;const n=O[oe],i=O[oe+1];if(n.call&&!Ie)q.ended?Ie=!0:(q.error||(!q.currentTime||q.readyState<3)&&(jn+=e)>9)&&(q.pause(),Ie=!0,V("tourInfo").textContent+=" · Recording unavailable");else{const a=i?i.t-n.t:0,c=X?.duration_s?n.call?.get!=null?.35:1.6:4.5,r=X?.duration_s?Math.min(aa,Math.log10(1+a)*.7):0;He+=e/(c+r),r&&He*(c+r)>c&&Gt(n.t+a*Math.min(1,(He*(c+r)-c)/r))}if(He>=1){if(q.pause(),!i){Ne();return}Un(oe+1)}wt=requestAnimationFrame(zn)}function Ne(){cancelAnimationFrame(wt),G=ie=!1,q.pause(),Ke.textContent=X?.id==="a1"?"Play ground record":"Play from start",V("restartTour").hidden=!0}function Ht(t,e=!1){Ne(),_n(),G=!0,ie=!1,Nt=performance.now(),V("restartTour").hidden=!1,Ke.textContent="Pause tour",e?O[t].call&&!Ie&&Vn():Un(t),wt=requestAnimationFrame(zn)}function Bn(){Ht(0),X?.duration_s&&window.dispatchEvent(new CustomEvent("profile-launch",{detail:{mission:X}}))}Ke.onclick=()=>{G?(G=!1,ie=!0,q.pause(),cancelAnimationFrame(wt),Ke.textContent="Resume tour"):ie?Ht(oe,!0):Bn()};V("restartTour").onclick=Bn;ut.onchange=()=>Ht(ut.selectedIndex);document.addEventListener("visibilitychange",()=>{G&&document.hidden&&Ke.click()});window.addEventListener("pagehide",Ne);function On(t){if(Ft=t,G||ie||!X?.duration_s)return;let e=0;O.forEach((n,i)=>{!n.call&&n.t<=t+1e-5&&(e=i)}),e!==oe&&We(e)}function hn(t,e,n,i,a){const c=++dn;if(Ft=i,X=t,Gt=e,_n=n,Ne(),V("missionTour").hidden=!t,window.dispatchEvent(new CustomEvent("profile-selected",{detail:{mission:t}})),!t)return;V("tourOrigin").textContent="Florida · "+t.pad+" · "+(t.launch_vehicle||"Ground test");const r=V("tourLanding");r.hidden=!t.landing,r.href="./worlds.html?m="+t.id.slice(1)+"&view=3",r.textContent=(t.landing?.site||"")+" →",V("tourDescent").hidden=t.id!=="a11";function l(){if(!t||X!==t||G||ie)return;const o=cn.records[t.id.slice(1)],s=o?{seconds:o.seconds,source:cn.source}:a&&t.id!=="a4"?{seconds:a.insertion,entry:a.entry,source:"./early/"+t.id+".json",modeled:!0}:void 0;O=ea(t,s,rt,Fe.checked);const h=Nn(t,rt).length;Xe.style.display=h?"inline-flex":"none",Xe.lastChild.textContent="All recordings ("+h+")",ut.replaceChildren(...O.map((u,p)=>{const d=u.phase+" · "+u.title+(u.conflict?" · "+u.t+" s · disputed":"");return new Option(p+1+" · "+d,String(p))})),V("tourMode").textContent=t.id==="a1"?"Ground test only":"Simulated path · "+(O.some(u=>u.call)?"Archival audio":"Event highlights"),We(0),On(Ft)}Fe.onchange=()=>{const o=O[oe];Ne(),l();const s=O.findIndex(h=>h.t===o.t&&h.phase===o.phase&&h.title===o.title);s>=0&&We(s)},l(),rt.length||ia.then(()=>{if(X!==t||dn!==c)return;if(!G&&!ie)return l();const o=O[oe],s=G,h=ie;G=ie=!1,l(),G=s,ie=h,We(Math.max(0,O.findIndex(u=>u.t===o.t&&u.phase===o.phase&&u.title===o.title)))})}const W=t=>document.getElementById(t),lt="https://ntrs.nasa.gov/citations/19750013242";let pt,ct,un;function Gn(t){ct?.close(),ct?.remove();const e=ct=document.createElement("dialog");return e.id="padViewer",e.setAttribute("aria-label",t),e.innerHTML="<header><b>"+f(t)+'</b><button id="closePad" aria-label="Close">×</button></header>',e.onclose=()=>e.remove(),document.body.append(e),W("closePad").onclick=()=>e.close(),e.showModal(),e}const sa=[["1961 · A lunar goal","On May 25, Kennedy asked Congress to commit to landing a person on the Moon and returning safely before the decade ended. Mercury and Gemini supplied experience with crewed flight, endurance and rendezvous.","NASA SP-4205 · Chariots for Apollo","https://history.nasa.gov/SP-4205/cover.html"],["1962 · Rendezvous","NASA chose lunar orbit rendezvous. A small landing vehicle would operate separately, then rejoin the command ship above the Moon. The crew needed to dock successfully before they could come home.","NASA SP-4205","https://history.nasa.gov/SP-4205/cover.html"],["1961–66 · Ground and flight tests","Saturn I flights developed the launch system. Pad Abort and Little Joe II tests exercised escape hardware at White Sands. In 1966, AS-201 and AS-202 tested the spacecraft on suborbital flights. AS-203 studied liquid hydrogen in orbit.","JSC-09423 · Development tests",lt],["1967 · The pad fire","A cabin fire during the AS-204 test at Launch Complex 34 killed Virgil Grissom, Edward White and Roger Chaffee. The investigation led to changes in hatch design, wiring, materials and ground procedures. The flight record resumes at Apollo 4. No flights carried the names Apollo 2 or Apollo 3.","Apollo 204 Review Board · AS-204","https://www.nasa.gov/mission/apollo-1/"],["1967–69 · Qualification","Apollo 4 and 6 tested Saturn V. Apollo 5 flew a lunar module without a crew. Apollo 7 checked the crewed command and service modules. Apollo 8 orbited the Moon. Apollo 9 tested the lunar module in Earth orbit and Apollo 10 rehearsed the approach in lunar orbit.","JSC-09423 · Flight summaries",lt],["1969–72 · Six landings","Apollo 11 and 12 landed in 1969. An oxygen tank failure forced Apollo 13 to return without landing. Apollo 14 reached Fra Mauro. Apollo 15, 16 and 17 took rovers to Hadley–Apennine, Descartes and Taurus–Littrow.","JSC-09423 · Flight summaries",lt],["1973–75 · After Apollo","Command and service modules carried three crews to Skylab. In July 1975 a US Apollo spacecraft docked with a Soviet Soyuz in Earth orbit. The docking project was the final flight of an Apollo spacecraft.","NASA SP-4208 · Living and Working in Space","https://history.nasa.gov/SP-4208/cover.htm"]];async function pn(){const t=Gn("Apollo program");t.classList.add("history"),t.insertAdjacentHTML("beforeend",`<article>
  <p class="strap">VERIFIED · NASA reports</p><h2>From pad tests to Apollo–Soyuz</h2>
  <p>Explore the program by year or jump directly to a mission. Each flight opens at its beginning.</p>
  <nav id="yearLinks"><a href="#a13?elapsed=0" data-flight>Apollo 13 · Flight</a><a href="#a13?elapsed=201293" data-flight>Oxygen tank failure</a><a href="./replay.html#m=13">Apollo 13 audio</a></nav>
  <div id="yearRows"></div>
  ${sa.map(([e,n,i,a])=>`<section><h3>${e}</h3><p>${n}</p><a href="${a}" target="_blank" rel="noopener">${i} ↗</a></section>`).join("")}
  <section><h3>Explore the records</h3><nav><a href="./documents.html">Documents</a><a href="./works.html">Hardware</a><a href="./photos.html">Photographs</a><a href="./science.html">Experiments</a><a href="./rocks.html">Samples</a><a href="https://en.wikipedia.org/wiki/Apollo_program" target="_blank" rel="noopener">Further reading ↗</a></nav></section>
 </article>`),t.addEventListener("click",e=>{e.target.closest("[data-flight]")&&t.close()});try{const{missions:e}=await(un??=fetch("./mission/data/core.json").then(n=>n.json()));if(!t.open)return;W("yearRows").innerHTML=e.map(n=>`<details ${n.id===pt?.id?"open":""}>
   <summary>${f(n.name)} <small>${f(n.launch_utc?.slice(0,10)||"1967-01-27")}</small></summary>
   <p>${f(n.launch_vehicle)} · ${f(n.pad)}<br>${f(n.crew.map(i=>i.name).join(" · ")||"Uncrewed")}</p>
   <p><small>INFERRED · Mission assessment</small><br>${f(n.thesis.outcome)}</p>
   <nav><a href="#${n.id}?elapsed=0" data-flight>${n.id==="a1"?"Ground test":"Flight path"}</a>
   <a href="#${n.id}?elapsed=0&pad=1" data-flight>Launch pad</a>
   ${n.landing?`<a href="./worlds.html?m=${n.id.slice(1)}&view=3">Surface</a>`:""}
   <a href="${f(n.url)}" target="_blank" rel="noopener">NASA ↗</a></nav>
  </details>`).join("")}catch{un=void 0}}async function fn(){const t=pt;if(!t)return;const e=t.id==="a1",n=!!t.crew.length&&!e,i=["Earth",...e?["Ground test"]:n?["Launch pad","Access arm","Command module","Liftoff"]:["Launch pad","Liftoff"]],a=Gn(t.name+" · Florida");a.insertAdjacentHTML("beforeend",`<canvas id="padView" aria-label="Illustrative Florida launch site"></canvas>
 <div id="padStatus" role="status">Preparing scene…</div>
 <div id="padInfo">
 <p class="strap">INFERRED · 3D STUDY  /  ${f(t.pad)}  /  ${f(t.launch_vehicle)}</p>
 <h2 id="padTitle"></h2><p id="padNote"></p>
 <div id="padFooter"><button id="padBack">Back</button><button id="padNext" class="go">Continue</button><button hidden id="padPlay">Play all</button></div>
 <a href="${f(t.url)}" target="_blank" rel="noopener">NASA · ${f(t.designation||t.name)} ↗</a>
 <a href="${lt}" target="_blank" rel="noopener">JSC-09423 ↗</a></div>`);let c=0;const r=t.launch_utc?new Date(t.launch_utc).toUTCString().replace("GMT","UTC"):"27 Jan 1967",l=t.pad?.startsWith("LC-39")?"Kennedy Space Center":"Cape Kennedy",o=e?"AS-204 ended during a ground test on 27 January 1967. This view shows the vehicle at rest. No launch occurred.":(t.launch_utc?.slice(0,10)||"")+" · "+(n?t.crew.map(d=>d.name).join(" · "):"Uncrewed flight"),s=W("padNext"),h=W("padBack");function u(d){c=d,h.hidden=!d,W("padTitle").textContent=i[d],W("padNote").textContent=d?d===1?o:d===2&&n?"Cross the access arm to the spacecraft hatch.":d===3?"Command module study · Instrument readings are simulated.":"Illustrative ascent · Continue to the mission clock and documented events.":l+" · "+r+(t?.id==="astp"?" · Soyuz 19 launched from Baikonur 7½ hours earlier.":""),s.textContent=d===i.length-1?e?"Ground record →":"Play mission →":d===2?"Enter capsule →":d===3?"Launch →":i[d+1]+" →"}u(0),s.disabled=!0;const p=()=>{a.close(),W("restartTour").click(),W("missionTour").scrollIntoView({block:"nearest"})};try{let d=function(){A=!1,clearTimeout(T),x.textContent="Play all"},b=function(){if(!A||!a.open)return;const C=i[c]==="Launch pad"?7700:i[c]==="Liftoff"?6800:5600;T=window.setTimeout(S,C)},S=function(){if(a.open){if(c+1>=i.length){p();return}u(c+1),v.show(c),b()}};const{padScene:y}=await An(async()=>{const{padScene:C}=await import("./profile-pad-scene-BGxh2Nph.js");return{padScene:C}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url);if(!a.open)return;const v=await y(a.querySelector("canvas"),t);if(!a.open){v.dispose();return}a.addEventListener("close",v.dispose,{once:!0}),W("padStatus").hidden=!0,s.disabled=!1;const x=W("padPlay");x.hidden=!1;let T=0,A=!1;x.onclick=()=>{if(A){d();return}A=!0,x.textContent="Stop auto",u(0),v.show(0),b()};const k=()=>{document.hidden&&d()};document.addEventListener("visibilitychange",k),a.addEventListener("close",()=>{d(),document.removeEventListener("visibilitychange",k)},{once:!0}),s.onclick=()=>{d(),S()},h.onclick=()=>{d(),u(c-1),v.show(c)}}catch(d){if(!a.open)return;console.warn("Pad scene could not load",d),W("padStatus").textContent="3D scene unavailable. Continue to the mission record.",s.disabled=!1,s.textContent="Mission record",s.onclick=p}}window.addEventListener("profile-selected",t=>{if(pt=t.detail.mission,ct?.close(),!pt)return;W("visitPad").onclick=fn,W("historyBook").onclick=pn;const e=new URLSearchParams(location.hash.split("?")[1]||"");e.has("pad")?fn():e.has("program")&&pn()});const H=t=>document.getElementById(t),ft=H("seqEvent"),Hn=H("seqTime"),mn=()=>Number(Hn.value);let ye,z=[],K=-1,Wt=0,Wn;function gn(t,e){if(ye=t,K=-1,Wt=0,z=[],Hn.value="0",H("moments").hidden=!t?.duration_s,!(!t?.duration_s||!e)){if(Wn=e,z=t.events.filter(n=>n.t!=null&&n.t>=0&&n.t<=t.duration_s).sort((n,i)=>n.t-i.t),!z.length){H("moments").hidden=!0;return}ft.innerHTML=z.map((n,i)=>`<option value="${i}">${f(n.get||Pe(n.t))} · ${f(n.label)}</option>`).join(""),H("seqShare").textContent="Copy time link"}}function qt(t){const e=z[t];!ye||!e||(Wn(e.t),history.replaceState(null,"","#"+ye.id+"?elapsed="+e.t+"&event="+e.id),Jt(e.t,e.id))}ft.onchange=()=>qt(ft.selectedIndex);H("rewindEvent").onclick=()=>qt(K-1);H("advanceEvent").onclick=()=>qt(K+1);H("seqShare").onclick=async()=>{if(!ye)return;const t=new URL(location.href);t.hash=ye.id+"?elapsed="+Number(Wt.toFixed(2));try{await navigator.clipboard.writeText(t.href),H("seqShare").textContent="Link copied"}catch{history.replaceState(null,"",t.href),H("seqShare").textContent="Link in address bar"}};let yn=-1;function Jt(t,e){if(!ye||!z.length)return;Wt=t;const n=Math.floor(t+1e-6);if(K>=0&&!e&&n===yn&&z[K].t<=t+1e-6&&(!z[K+1]||z[K+1].t>t+1e-6))return;yn=n,H("seqStamp").textContent="GET "+Pe(Bt(+ye.id.slice(1),n));let i=z.length-1;for(;i>0&&z[i].t>t+1e-6;)i--;if(e&&(i=z.findIndex(r=>r.id===e&&Math.abs(r.t-t)<.01)),i<0&&(i=0),!e&&K>=0&&z[i].t===z[K].t&&(i=K),K===i)return;K=i,ft.selectedIndex=i;const a=z[i],c=H("seqSource");c.href=a.url||ye.url,c.textContent=(a.status||"INFERRED")+" ↗",c.title=a.label+(a.note?" · "+a.note:""),H("rewindEvent").disabled=!i,H("advanceEvent").disabled=i===z.length-1}const Se=["#9deaff","#ffbb74","#abe6b7","#d9baff"],R=(t,e=1)=>t.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),he=t=>{const e=Math.round(t*100);return Pe(Math.floor(e/100))+(e%100?"."+String(e%100).padStart(2,"0").replace(/0$/,""):"")},bn=t=>String(t).padStart(2,"0"),dt=t=>R(Math.abs(t[0]),2)+"°"+(t[0]<0?"S":"N")+" · "+R(Math.abs(t[1]),2)+"°"+(t[1]<0?"W":"E"),Y=(t,e)=>`<a href="${f(t)}" target="_blank" rel="noopener">${f(e)} ↗</a>`,$=(t,e)=>`<button class="eJump" data-time="${t}">${f(e)}</button>`,oa=t=>t<0?"−":"+",J=(t,e)=>`<div><strong>${f(t)}</strong><small>${f(e)}</small></div>`,ra={a4:"Launch to recovery",a5:"LM-1 altitude",a6:"Test ellipse",astp:"Apollo altitude"};function qn(t,e,n=!1){const i=n?yt(t.report.companion,e,new M):Ee(t,e,new M);i.applyQuaternion(Mn(t,e,new Tn).invert()).multiplyScalar(1e3);const a=Math.hypot(i.x,i.z),c=1/298.257223563,r=c*(2-c);let l=Math.atan2(i.y,a),o=0;for(let s=0;s<5;s++)o=6378.137/Math.sqrt(1-r*Math.sin(l)**2),l=Math.atan2(i.y+r*o*Math.sin(l),a);return[l*180/Math.PI,Math.atan2(-i.z,i.x)*180/Math.PI,a/Math.cos(l)-o]}function la(t){const{id:e,span:n}=t,i=t.report.early,a=i.model,c=[0,n[1]],r=[],l=Array.from({length:e==="astp"?2901:601},(o,s)=>{const h=n[1]*s/(e==="astp"?2900:600);return[h,Math.max(0,qn(t,h)[2])]});if(r.push({key:"coast",title:ra[e],unit:"km",rows:l,range:c,note:"INFERRED · Height above the WGS 84 ellipsoid at evenly spaced model times. The vertical scale varies with this flight."}),e==="a4"){const o=[29968.54,30726],s=(h,u,p=1)=>h.filter(d=>d[u]!=null).map(d=>[d[0],d[u]*p]);r.push({key:"skip",title:"Entry",unit:"km",rows:[...s(a.heating,1,3048e-7),...s(a.grid.filter(h=>h[0]>30520),3,.3048)],range:o,note:"DERIVED · The capsule descends to about 56 km, rises to 74 km under lift, then falls again. Ried et al., table I and Hillje, figure 7a. The table’s anomalous 28,970 s row is omitted."},{key:"load",title:"Deceleration",unit:"g",rows:a.load,range:o,places:2,color:Se[1],rule:[.2,"0.2 g"],note:"DERIVED · Read from NASA figure 7c. VERIFIED · During UPCONTROL the load stayed above the 0.2 g threshold, so guidance bypassed KEPLER and went to final entry. TN D-5399, pp. 6–7."},{key:"heat",title:"Heating",unit:"Btu/ft²·s",rows:s(a.heating,6),range:[29968,30520],color:"#ff9868",note:"DERIVED · Calculated cold-wall convective heat flux at S/R = 0.732. This is a local flux, distinct from capsule temperature. Ried et al., TM X-58091, table I."},{key:"pressure",title:"Dynamic pressure",unit:"kPa",rows:s(a.heating,7,.001),range:[3e4,30520],places:2,color:Se[2],note:"DERIVED · q = ½ρV², with relative speed in m/s and calculated free-stream density in kg/m³. A different quantity, stagnation pressure, was measured at the shield."},{key:"relative",title:"Relative speed",unit:"km/s",rows:s(a.heating,2,3048e-7),range:[29968,30520],places:3,color:Se[3],note:"DERIVED · Speed relative to the rotating Earth. Near entry the two reference frames differ by about 0.4 km/s. See table I in TM X-58091 and figure 7b in TN D-5399."},{key:"mach",title:"Mach",unit:"M",rows:s(a.mass,1),range:[29968.54,30680],note:"VERIFIED · Sixteen printed values from table II. DERIVED · The first weight and mass columns imply a different conversion than 32.174 ft/s². Both printed values are preserved, including this discrepancy."})}else if(e==="a5"){const o=t.report.companion;r.push({key:"stage",title:"Separation",unit:"km",range:[o.t[0],n[1]],color:Se[1],rows:o.t.map(s=>[s,Ee(t,s,new M).distanceTo(yt(o,s,new M))*1e3]),note:"INFERRED · Straight-line distance between the two modeled stages. Burn directions, orbital phase and separation rate are uncertain."})}else if(e==="a6"){const o=a.photos.filter(s=>s.residual!=null);for(const[s,h,u,p]of[["west","Atlantic to Africa",850,1053],["east","North America",1430,1486]]){const d=o.filter(b=>+b.id.split("-")[2]>=u&&+b.id.split("-")[2]<=p).map(b=>[b.t,b.residual]);r.push({key:s,title:h,unit:"km",range:[d[0][0],d.at(-1)[0]],rows:d,color:Se[1],note:"DERIVED · Ground separation at the fitted exposure time for catalog scenes. JSC coordinates are often rounded to half a degree. The curve joins discrete observations."})}}else{const o=a.photos.filter(s=>s.place).map(s=>[s.t,s.missKm]);r.push({key:"cities",title:"Sight lines",unit:"km",range:[o[0][0],o.at(-1)[0]],rows:o,color:Se[1],note:"DERIVED · From the estimated subpoint to one named city or nearby settlement. A city can be near the edge of the frame. City coordinates come from GeoNames."})}return r}function ca(t){const{range:[e,n],rows:i,rule:a}=t,c=h=>1e3*(h-e)/(n-e),r=Math.max(...i.map(h=>h[1]))*1.07||1,l=h=>189-h*180/r,o=i.map(([h,u],p)=>(p?"L":"M")+c(h).toFixed(2)+" "+l(u).toFixed(2)).join(""),s=t.color||Se[0];return`<div class="eScale"><span>${R(r,t.places??(r<100?1:0))} ${t.unit}</span><span>${a?a[1]+" threshold":""}</span></div>
 <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="eFade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${s}" stop-opacity=".32"/><stop offset="1" stop-color="${s}" stop-opacity=".025"/></linearGradient></defs>
 <path d="M0 9H1000M0 54H1000M0 99H1000M0 144H1000M0 189H1000M250 9V189M500 9V189M750 9V189" fill="none" stroke="#304254" stroke-width="1"/>
 <path d="${o}L${c(i.at(-1)[0])} 189L${c(i[0][0])} 189Z" fill="url(#eFade)"/>
 <path d="${o}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke" fill="none"/>
 ${i.length<=135?i.map(([h,u])=>`<path d="M${c(h)} ${l(u)}h.01" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke="${s}" stroke-width="5"/>`).join(""):""}
 ${a?`<path d="M0 ${l(a[0])}h1000" stroke="#ffb888" stroke-dasharray="9 5" stroke-width="1.5"/>`:""}
 <path id="eMarker" d="M0 0V200" stroke="#fff" vector-effect="non-scaling-stroke" stroke-width="1.5"/>
 </svg>
 <input id="eRange" type="range" min="${e}" max="${n}" step="any" aria-label="Scrub ${f(t.title)} by elapsed time">
 <div class="eScale"><span>${he(e)}</span><span>GET</span><span>${he(n)}</span></div>`}function da(t){const e=t.model.stats;switch(t.id){case"a4":return`<div class="eNumbers">${J("36,545 ft/s","Inertial speed at entry")+J("−6.93°","Inertial flight angle")+J("214 Btu/ft²·s","Peak tabulated heat flux")}</div>
 <p><b>VERIFIED</b> · NASA timed entry at 29,968.54 seconds. <b>DERIVED</b> · The guidance system sent the capsule through two peaks of deceleration. The tabulated convective heat flux peaks five seconds before the first peak g time in table I.</p>
 <div class="eButtons">${$(20809.5,"Apogee")+$(29968.54,"Entry")+$(30040,"Heating peak")+$(30045,"First peak g")+$(30253,"Final entry")+$(30431,"Second peak g")+$(30725.8,"Main chutes")}</div>`;case"a5":return`<div class="eNumbers">${J("LM-1","Uncrewed flight")+J("4 s","First descent burn")+J("383 s","Second ascent burn")}</div>
 <p><b>INFERRED</b> · Follow the test vehicle to staging. The amber marker follows the discarded descent stage. The other path continues with the ascent stage, through a final braking impulse. No crew or command module flew.</p>
 <div class="eButtons">${$(3230,"LM separation")+$(14382,"Short burn")+$(22334,"Stage")+$(e.apogee,"Modeled apogee")+$(27853,"Final burn")}</div>`;case"a6":return`<div class="eNumbers">${J("132","Distinct frame records")+J("8.62 s","Fitted frame interval")+J(e.median+" km","Median for 85 checks")}</div>
 <p><b>INFERRED</b> · A continuous frame sequence traces Africa and North America. The analysis compares 127 published scene locations with seven detailed JSC captions. Two of those captions refer to frames already in the location list.</p>
 <div class="eButtons">${$(125,"Pogo")+$(413,"Engine loss")+$(6928.4,"Senegal")+$(11221.1,"Gulf of California")+$(11614,"Failed restart")+$(e.trajectory.apogee,"Apogee")+$(34709,"Entry")}</div>`;default:return`<div class="eNumbers">${J("7 h 30 m","Launch offset")+J("44:19:09","Apollo clock at docking")+J("19 of 20","Caption clocks agree")}</div>
 <p><b>DERIVED</b> · Subtract 7½ hours from the report’s Soyuz clock to obtain the Apollo clock. <b>INFERRED</b> · The amber marker shows Soyuz approaching the same orbit. The markers merge at globe scale before contact. This view cannot resolve the final meters.</p>
 <div class="eButtons">${$(158160,"Braking")+$(159549,"First capture")+$(170820,"Hatch opens")+$(317600,"Undocking")+$(319419,"Redock")+$(329772,"Final separation")+$(781740,"Entry")}</div>`}}function ha(t){const{stats:e}=t.model;return t.id==="a4"?`<details class="eReport"><summary>NASA report · 12 scanned pages</summary>
  <p><b>VERIFIED</b> · NASA TN D-5399, PDF page numbers. US government work. Charts are turned for reading. Open a sheet to enlarge. <a href="./documents.html#id=NASA_TN_D_5399&amp;page=31">Read all 81 pages →</a></p>
  <div class="eProof">${[[31,"Entry clock"],[32,"Mass and Mach"],[34,"Launch"],[35,"Injection"],[36,"Entry sequence"],[43,"Ground track"],[44,"Speed and angles"],[45,"Acceleration"],[13,"Mission"],[14,"Entry control"],[15,"Guidance"],[23,"Final entry"]].map(([i,a])=>`<a href="./early/d5399-${i}.webp" target="_blank" rel="noopener">
  <img loading="lazy" src="./early/d5399-${i}.webp" alt=""><small>${i} · ${a}</small></a>`).join("")}</div></details>
  <details><summary>Entry computer, mass and pressure</summary>
  <p><b>VERIFIED</b> · Table I uses a separate guidance computer clock where marked. Program 66 was bypassed. The prose on printed p. 15 gives approximately 30,263 s for final entry, while the table gives 30,253 s.</p>
  <div class="eList">${t.model.events.map(([i,a,c,r])=>$(i,he(i)+" · "+a+(c?" · P"+c:"")+(r?" · AGC time":""))).join("")}</div>
  <p><b>VERIFIED</b> · Table II retains the printed weights and masses. The entry row gives 369.7 slugs and 11,959 lb. <b>DERIVED</b> · Multiplication by 32.174 ft/s² gives about 11,895 lbf. The discrepancy remains open.</p>
  <table><thead><tr><th>GET · s</th><th>Mach</th><th>Slugs</th><th>lb</th></tr></thead>
  <tbody>${t.model.mass.map(([i,a,,,c,r])=>`<tr><td>${$(i,String(i))}</td><td>${a}</td><td>${c}</td><td>${R(r,0)}</td></tr>`).join("")}</tbody></table>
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
 <p>${Y(t.sources[8].url,"UN registration in GCAT")} · ${Y(t.sources[7].url,"SP-4206, chapter 11")}</p></details>`:t.id==="a6"?`<details><summary>Photo clocks and ground-track checks</summary>
 <p><b>INFERRED</b> · 42 scene centers constrain a low Earth orbit with Earth’s oblateness included to first order. Its fitted inclination is ${R(e.orbit[1],3)}°. The nominal frame interval is ${R(e.orbit[7],3)} seconds. Five caption heights constrain the altitude. The two caption clocks for 1436 and 1485 set the sequence time. The orbit also uses a weak prior from a secondary parking-orbit account.</p>
 <p><b>DERIVED</b> · At the fitted times the other 85 scene positions miss by a median ${e.median} km, 95th percentile ${e.p95} km, maximum ${e.maxKm} km. For the seven detailed targets, reading the last two digits as arcminutes lowers the median nearest-pass miss from ${e.crossDecimal} km to ${e.crossMinutes} km. The catalog values remain available. A center of view can differ from the point below the spacecraft.</p>
 <p><b>INFERRED</b> · The first printing for frame 938 dates it April 6. Flight records give April 4. Its elapsed time and that of 1462 are several minutes or more than a minute earlier than the fitted sequence. The alternate fit uses the April 12 S-IVB catalog orbit as a prior. Its change in position is one sensitivity test.</p></details>
 <details><summary>Two estimates of apogee</summary>
 <p><b>INFERRED</b> · After the failed S-IVB restart a single equivalent service engine impulse at ${R(e.injection)} s puts the modeled capsule on a 33 × 22,209 km ellipse and meets a provisional 34,709 s entry time. The 442 s and 422 s burn durations conflict. SP-4206 mentions multiple firings. The source for the individual ignition times still needs confirmation.</p>
 <p><b>DERIVED</b> · Substituting GCAT’s 22,533 km apogee at the same impulse time gives a 400,000 ft crossing ${R(e.branch.entry-e.trajectory.entry)} s later. Entry speed changes from ${R(e.trajectory.entryFps,0)} to ${R(e.branch.entryFps,0)} ft/s. Descent to the Pacific uses a schematic curve.</p></details>`:`<details><summary>Rendezvous and reentry clock conversion</summary>
 <p><b>DERIVED</b> · First docking was at 16:09:09 UTC on 17 July. Both columns are elapsed time. Select an Apollo time to jump there. The descent transcription ends 24 s after the rounded catalog duration.</p>
 <table><thead><tr><th>Event</th><th>Apollo</th><th>Soyuz</th></tr></thead><tbody>
 ${e.events.map(([n,i])=>`<tr><td>${f(i)}</td><td>${n<=t.span[1]?$(n,he(n)):he(n)}</td><td>${he(n+27e3)}</td></tr>`).join("")}</tbody></table>
 <p><b>INFERRED</b> · The 8 s between retraction and latch closure is a working interpretation. The transcribed report gives about 0.25 m/s closing speed at contact. Captions for 053 and 056 place the spacecraft 10 m and 9 m apart earlier. The estimated orbital paths do not resolve these ranges. ${Y(t.sources[7].url,"Report excerpts")}</p></details>
 <details><summary>Photo positions, staging and uncertainty</summary>
 <p><b>INFERRED</b> · Five terrestrial landmarks constrain three mean angular rates, a node correction and a launch direction. Five other locations are checks. Earth’s oblateness enters the mean orbit rates. The displayed altitude follows separate catalog and caption controls. The plotted ground points are approximate and can diverge by thousands of kilometers. A named city or nearby town is a broad location reference. The ground point directly below the camera can be far away.</p>
 <p><b>DERIVED</b> · A Baikonur orbit with effective mean altitude ${e.soyuzKm} km can reach the same phase, with a ${e.nodeError}° correction to its node. The model stops plotting a separate Soyuz at first docking. The two undockings are timeline events. The last Apollo descent interpolates a report transcription and the catalog splashdown.</p>
 <p><b>INFERRED</b> · AST-27-2341 prints an invalid GMT hour of 31. The separate elapsed reading is retained. AST-13-797 has a semicolon between the hour and minute. Reading it as a separator reconciles its clocks.</p></details>`}function ua(t,e){const n=t.t??t.get,i=t.target||t.dm||t.place?.slice(2),a=t.place?Y("https://www.geonames.org/"+t.place[0]+"/",t.place[1]):i?"Catalog scene":"",c=e.id==="a4"?`Caption ${R(t.height,0)} km · model ${R(t.computed)} km`:t.name||t.id,r=e.id!=="a6"||t.thumb,l=r?`<a class="ePreview" href="./photos.html#id=${f(t.id)}"><img src="./mission/thumbs/${f(t.id)}.webp" alt="Open ${f(t.id)} photograph"></a>`:"";let o="";if(e.id==="a4"){const h=t.computed-t.height;o=`<p><b>DERIVED</b> · Model minus caption ${oa(h)}${R(Math.abs(h))} km. Alternative geometry moves this point by up to ${t.uncertainty} km. The caption places the exposure within about a minute. SO-368 Ektachrome · 76 mm lens.</p>`+(t.id.endsWith("200")?`<p>${Y(e.sources[11].url,"Another caption")} gives 9,060 nmi. The linked catalog uses 9,042 nmi.</p>`:t.id.endsWith("580")?"<p>The caption mentions 1969. The mission is dated 1967.</p>":"")}else e.id==="a6"?(t.printed&&(o=`<p><b>INFERRED</b> · Printed ${dt(t.printed)}. Reading the final digits as minutes gives ${dt(t.dm)}. Closest pass misses ${t.decimalMiss} km and ${t.dmMiss} km respectively.</p>
    <p>Caption ${t.altMi} mi · model ${R(t.altitude)} km. Alternate model moves the spacecraft ${t.alternativeShift} km at this time.</p>`),t.clock!=null&&(o+=`<p><b>DERIVED</b> · ${Y(e.sources[8].url+"#L"+t.line,"Caption clock")} ${Pe(t.clock)}. The sequence places it ${R(Math.abs(n-t.clock))} s ${n>t.clock?"later":"earlier"}. ${$(t.clock,"Use caption")}</p>`),t.catalog&&(o+=`<p><b>DERIVED</b> · ${f(t.feature||"")} · ${t.cloud}% cloud. ${t.check==="held"?"Held out of location fit":"Used for location fit"} · ${t.residual} km at sequence time, ${t.offset} km at closest approach.</p>`)):(o=`<p><b>DERIVED</b> · Revolution ${t.rev}. GMT ${t.day}:${bn(t.hour)}${t.separator?";":":"}${bn(t.minute)} · ${t.match?"agrees with GET":"invalid GMT hour, using GET"}. Caption altitude ${t.altitude} km. Model ${t.computed} km.</p>`,t.place&&(o+=`<p><b>INFERRED</b> · ${t.check==="held"?"Held-out location":"Location used in fit"}. The reference town is ${R(t.missKm,0)} km from the modeled subpoint. The closest local pass is ${t.minimumKm} km away, ${Math.abs(t.offset)} s ${t.offset<0?"earlier":"later"}.</p>`),t.distance&&(o+=`<p>The caption gives ${t.distance} m of separation. This reading has no independent range check here.</p>`));const s=t.url?Y(t.url,"NASA caption"):Y(e.sources[9].url+"#L"+(t.catalog+1),"JSC index row");return`${l}<div><h4>${f(c)}</h4>${i?`<p>${a} · ${dt(i)}</p>`:""}${o}
 <div class="eButtons">${$(n,(e.id==="a6"?"Fit ":"GET ")+he(n))}${s}${r||e.id==="a6"?`<a href="./photos.html#id=${f(t.id)}">Photo record →</a>`:`<a href="https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=AS06&amp;roll=2&amp;frame=${t.id.split("-").at(-1)}" target="_blank" rel="noopener">JSC lookup ↗</a>`}</div></div>`}function pa(t,e,n,i,a){const c=n.report.early,r=c.model.photos,l=la(n),o=l.find(m=>m.key===a.get("trace")),s=r.findIndex(m=>m.id===a.get("frame")||m.id===a.get("photo"));let h=s<0?e.id==="a6"?r.findIndex(m=>m.id.endsWith("938")):0:s,u=0,p=o||(e.id==="a4"&&a.get("report")==="on"&&s<0&&(!a.has("elapsed")||Number(a.get("elapsed"))>=29968.54)?l[1]:l[0]);t.hidden=!1,t.innerHTML=`<div class="eTop"><div><small>INFERRED · FLIGHT STUDY</small><h3>${Fn[e.id]}</h3></div>
 <a href="./early/${e.id}.json" download>Data ↓</a></div>
 <div class="eColumns">
 <div class="ePanel">
 <div class="eTools"><select id="eVariable" aria-label="Quantity to plot">${l.map(m=>`<option value="${m.key}">${m.title}</option>`).join("")}</select><output id="eValue"></output></div>
 <div id="eChart"></div>
 <p class="eLegend" id="eLegend"></p>
 <div class="eTools"><button id="eFocus">Show interval</button><button id="eReturn">View in 3D ↑</button></div>
 </div>
 <div class="eSummary">${da(c)}</div>
 </div>
 <section class="ePanel eReader" ${r.length?"":"hidden"} aria-label="Photograph checks">
 <div class="eTools"><h4>${r.length} frame checks</h4><span id="eTarget"></span></div>
 <div class="eChoose"><button id="ePrev" aria-label="Previous catalog scene">←</button><select id="ePhoto" aria-label="Select a frame for comparison">${r.map((m,F)=>`<option value="${F}">${f(m.id)}${m.name?" · "+f(m.name):""}</option>`).join("")}</select><button id="eNext" aria-label="Next catalog scene">→</button></div>
 <div class="eDetail" id="eDetail"></div></section>
 ${ha(c)}
 <details><summary>Sources, rights and model files</summary>
 <p><b>INFERRED</b> · Motion between reported controls is approximate. The estimates give mission context. They cannot establish exact shutter times, lens pose or relative range.</p>
 <p><b>DERIVED</b> · J2000 vectors in kilometers with seconds since Apollo launch. Earth orientation from IERS, Earth–Moon geometry from JPL DE421. Maximum sampled midpoint change after compression is ${R(Math.max(...c.knots.map(m=>m.maxKm))*1e3)} m. This checks the file representation only.</p>
 <p>Orbital elements adapted from ${Y("https://planet4589.org/space/gcat/","Jonathan McDowell, GCAT")}, ${Y("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}. Open sources individually for their terms. External catalog records are links.</p>
 <ul>${c.sources.map(m=>`<li>${Y(m.url,m.title)} <small>${m.label} · ${f(m.confidence)} · ${f(m.rights)}</small></li>`).join("")}</ul>
 <a href="./early/${e.id}.bin" download>Orbit vectors ↓</a> <code>SHA-256 ${c.hash}</code>
 ${c.model.reportSHA?`<code>TN D-5399 PDF · SHA-256 ${c.model.reportSHA}</code>`:""}
 </details>`;const d=m=>t.querySelector("#"+m),b=d("eVariable"),S=d("ePhoto"),y=d("eValue");let v,x,T=-1;function A(m,F=!1){if(u=m,!F&&T>=0&&Math.abs(T-m)<.09)return;T=m;const[N,ee]=p.range,ei=de((m-N)/(ee-N),0,1);v.setAttribute("transform","translate("+1e3*ei+" 0)"),v.style.visibility=m>=N-.01&&m<=ee+.01?"visible":"hidden",x.value=String(de(m,N,ee));const Te=p.rows;let Ve=0,ze=Te.length-1;for(;ze-Ve>1;){const Et=Ve+ze>>1;m>=Te[Et][0]?Ve=Et:ze=Et}const en=m-Te[Ve][0]<=Te[ze][0]-m?Te[Ve]:Te[ze],tn=R(en[1],p.places??1)+" "+p.unit,xt=m>=N-.01&&m<=ee+.01;y.textContent=xt?tn+" · "+he(en[0]):"Outside interval",x.setAttribute("aria-valuetext",he(de(m,N,ee))+(xt?" · nearest sample "+tn:"")),d("eFocus").textContent=xt?"Restart interval":"Show interval"}function k(m=!1){const F=new URLSearchParams({elapsed:String(Number(u.toFixed(2))),trace:p.key,report:"on"});m&&r[h]&&F.set("frame",r[h].id),history.replaceState(null,"","#"+e.id+"?"+F)}function C(){d("eChart").innerHTML=ca(p),v=t.querySelector("#eMarker"),x=d("eRange"),b.value=p.key,x.oninput=()=>i(Number(x.value)),x.onchange=()=>k(),d("eLegend").textContent=p.note+" Readout follows the nearest sample.",A(u,!0)}function we(m,F){if(!r.length)return;h=de(m,0,r.length-1),S.selectedIndex=h;const N=r[h],ee=N.t??N.get;d("eDetail").innerHTML=ua(N,c),d("eTarget").textContent="Modeled subpoint · "+dt(qn(n,ee)),d("ePrev").disabled=!h,d("eNext").disabled=h===r.length-1,F&&((ee<p.range[0]||ee>p.range[1])&&(p=l[0],C()),i(ee),k(!0))}return b.onchange=()=>{p=l.find(m=>m.key===b.value),C(),(u<p.range[0]||u>p.range[1])&&i(p.rows[0][0]),k()},S.onchange=()=>we(S.selectedIndex,!0),d("ePrev").onclick=()=>we(h-1,!0),d("eNext").onclick=()=>we(h+1,!0),d("eFocus").onclick=()=>{i(p.rows[0][0]),k()},d("eReturn").onclick=()=>{const m=document.getElementById("sky");m.scrollIntoView({block:"center"}),m.focus({preventScroll:!0})},t.onclick=m=>{const F=m.target.closest("[data-time]");if(!F)return;const N=Number(F.dataset.time);c.id==="a4"&&N>=29968.54&&(N>p.range[1]||N<p.range[0]||p.key==="coast")&&(p=l[1],C()),(N<p.range[0]||N>p.range[1])&&(p=l[0],C()),i(N),k(!!F.closest(".eDetail"))},C(),we(h,!1),m=>A(m)}const Oe=384;function fa(){const t=new Float32Array((Oe+1)*3),e=new M,n=new M;let i=0,a=0,c=-1e6,r;const l={line:t,lo:i,hi:a,cursor:0,update(o,s,h=!1){const u=h||o!==r||Math.abs(s-c)>75||s<i||s>a;if(u){const p=o.report.phase,d=Math.min(p.restart-80,Math.max(p.insertion+80,s));Ee(o,d+.5,e),Ee(o,d-.5,n).sub(e);const b=398600.4418,S=1/(2/(Ee(o,d,e).length()*1e3)-n.lengthSq()*1e6/b),y=Math.max(4400,Math.min(8400,Math.PI*2*Math.sqrt(S**3/b)||5400)),v=o.span[1];i=Math.max(0,Math.min(v-y,s-y*.5)),a=Math.min(v,i+y);for(let x=0;x<=Oe;x++)Ee(o,i+(a-i)*x/Oe,e).toArray(t,x*3);c=s,r=o,l.lo=i,l.hi=a}return l.cursor=Math.max(0,Math.min(Oe,Math.floor(Oe*(s-i)/(a-i)))),u}};return l}const vn=new bt,nt=new M;class Jn extends di{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new nn(e,3)),this.setAttribute("uv",new nn(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),i.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=this.attributes.instanceStart;if(i!==void 0&&i.count===n.length/6)i.data.array=n,i.data.needsUpdate=!0;else{const a=new Lt(n,6,1);this.setAttribute("instanceStart",new De(a,3,0)),this.setAttribute("instanceEnd",new De(a,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===n.length/6)i.data.array=n,i.data.needsUpdate=!0;else{const a=new Lt(n,6,1);this.setAttribute("instanceColorStart",new De(a,3,0)),this.setAttribute("instanceColorEnd",new De(a,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new hi(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),vn.setFromBufferAttribute(n),this.boundingBox.union(vn))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let a=0;for(let c=0,r=e.count;c<r;c++)nt.fromBufferAttribute(e,c),a=Math.max(a,i.distanceToSquared(nt)),nt.fromBufferAttribute(n,c),a=Math.max(a,i.distanceToSquared(nt));this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pi},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};st.line={uniforms:Cn.merge([ot.common,ot.fog,ot.line]),vertexShader:`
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
		`};class Kt extends ui{constructor(e){super({type:"LineMaterial",uniforms:Cn.clone(st.line.uniforms),vertexShader:st.line.vertexShader,fragmentShader:st.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const At=new Ze,wn=new M,Sn=new M,_=new Ze,j=new Ze,te=new Ze,Mt=new M,Tt=new Pt,U=new fi,xn=new M,it=new bt,at=new Dn,ne=new Ze;let ae,$e;function En(t,e,n){return ne.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ne.multiplyScalar(1/ne.w),ne.x=$e/n.width,ne.y=$e/n.height,ne.applyMatrix4(t.projectionMatrixInverse),ne.multiplyScalar(1/ne.w),Math.abs(Math.max(ne.x,ne.y))}function ma(t,e){const n=t.matrixWorld,i=t.geometry,a=i.attributes.instanceStart,c=i.attributes.instanceEnd,r=Math.min(i.instanceCount,a.count);for(let l=0,o=r;l<o;l++){U.start.fromBufferAttribute(a,l),U.end.fromBufferAttribute(c,l),U.applyMatrix4(n);const s=new M,h=new M;ae.distanceSqToSegment(U.start,U.end,h,s),h.distanceTo(s)<$e*.5&&e.push({point:h,pointOnLine:s,distance:ae.origin.distanceTo(h),object:t,face:null,faceIndex:l,uv:null,uv1:null})}}function ga(t,e,n){const i=e.projectionMatrix,c=t.material.resolution,r=t.matrixWorld,l=t.geometry,o=l.attributes.instanceStart,s=l.attributes.instanceEnd,h=Math.min(l.instanceCount,o.count),u=-e.near;ae.at(1,te),te.w=1,te.applyMatrix4(e.matrixWorldInverse),te.applyMatrix4(i),te.multiplyScalar(1/te.w),te.x*=c.x/2,te.y*=c.y/2,te.z=0,Mt.copy(te),Tt.multiplyMatrices(e.matrixWorldInverse,r);for(let p=0,d=h;p<d;p++){if(_.fromBufferAttribute(o,p),j.fromBufferAttribute(s,p),_.w=1,j.w=1,_.applyMatrix4(Tt),j.applyMatrix4(Tt),_.z>u&&j.z>u)continue;if(_.z>u){const T=_.z-j.z,A=(_.z-u)/T;_.lerp(j,A)}else if(j.z>u){const T=j.z-_.z,A=(j.z-u)/T;j.lerp(_,A)}_.applyMatrix4(i),j.applyMatrix4(i),_.multiplyScalar(1/_.w),j.multiplyScalar(1/j.w),_.x*=c.x/2,_.y*=c.y/2,j.x*=c.x/2,j.y*=c.y/2,U.start.copy(_),U.start.z=0,U.end.copy(j),U.end.z=0;const S=U.closestPointToPointParameter(Mt,!0);U.at(S,xn);const y=mi.lerp(_.z,j.z,S),v=y>=-1&&y<=1,x=Mt.distanceTo(xn)<$e*.5;if(v&&x){U.start.fromBufferAttribute(o,p),U.end.fromBufferAttribute(s,p),U.start.applyMatrix4(r),U.end.applyMatrix4(r);const T=new M,A=new M;ae.distanceSqToSegment(U.start,U.end,A,T),n.push({point:A,pointOnLine:T,distance:ae.origin.distanceTo(A),object:t,face:null,faceIndex:p,uv:null,uv1:null})}}}class ya extends vt{constructor(e=new Jn,n=new Kt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,i=e.attributes.instanceEnd,a=new Float32Array(2*n.count);for(let r=0,l=0,o=n.count;r<o;r++,l+=2)wn.fromBufferAttribute(n,r),Sn.fromBufferAttribute(i,r),a[l]=l===0?0:a[l-1],a[l+1]=a[l]+wn.distanceTo(Sn);const c=e.attributes.instanceDistanceStart;if(c!==void 0&&c.count===n.count)c.data.array=a,c.data.needsUpdate=!0;else{const r=new Lt(a,2,1);e.setAttribute("instanceDistanceStart",new De(r,1,0)),e.setAttribute("instanceDistanceEnd",new De(r,1,1))}return this}raycast(e,n){const i=this.material.worldUnits,a=e.camera;if(a===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const c=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ae=e.ray;const r=this.matrixWorld,l=this.geometry,o=this.material;$e=o.linewidth+c,l.boundingSphere===null&&l.computeBoundingSphere(),at.copy(l.boundingSphere).applyMatrix4(r);let s;if(i)s=$e*.5;else{const u=Math.max(a.near,at.distanceToPoint(ae.origin));s=En(a,u,o.resolution)}if(at.radius+=s,ae.intersectsSphere(at)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),it.copy(l.boundingBox).applyMatrix4(r);let h;if(i)h=$e*.5;else{const u=Math.max(a.near,it.distanceToPoint(ae.origin));h=En(a,u,o.resolution)}it.expandByScalar(h),ae.intersectsBox(it)!==!1&&(i?ma(this,n):ga(this,a,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(At),this.material.uniforms.resolution.value.set(At.z,At.w))}}class Kn extends Jn{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,i=new Float32Array(2*n);for(let a=0;a<n;a+=3)i[2*a]=e[a],i[2*a+1]=e[a+1],i[2*a+2]=e[a+2],i[2*a+3]=e[a+3],i[2*a+4]=e[a+4],i[2*a+5]=e[a+5];return super.setPositions(i),this}setColors(e){const n=e.length-3,i=new Float32Array(2*n);for(let a=0;a<n;a+=3)i[2*a]=e[a],i[2*a+1]=e[a+1],i[2*a+2]=e[a+2],i[2*a+3]=e[a+3],i[2*a+4]=e[a+4],i[2*a+5]=e[a+5];return super.setColors(i),this}setFromPoints(e){const n=e.length-1,i=new Float32Array(6*n);for(let a=0;a<n;a++)i[6*a]=e[a].x,i[6*a+1]=e[a].y,i[6*a+2]=e[a].z||0,i[6*a+3]=e[a+1].x,i[6*a+4]=e[a+1].y,i[6*a+5]=e[a+1].z||0;return super.setPositions(i),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}class ba extends ya{constructor(e=new Kn,n=new Kt({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}let kn;const va=()=>kn??=Promise.all([Gi(),Pn("photos.json").then(qi)]).catch(t=>{throw kn=void 0,t}),E=t=>document.getElementById(t);class wa{constructor(e,n,i){this.cam=e,this.sky=n,this.pause=i;const a=E("frameFilter");for(const[l,o]of Object.entries({sequences:"Film sequences",fits:"Earth • camera studies",route:"Crew routes",passes:"Earth orbit · viewing passes",leo:"Earth orbit · caption times",disc8:"A8 Earth limb tests",roll8:"A8 magazine 16/A",camera:"Camera views",map:"Lunar centers",workbook:"A11 workbook",index16:"A16 provisional index",sight16:"A16 sightlines",limb16:"A16 limb conflicts",jsc:"A17 JSC index",crew:"Photographer leads",inventory:"Dimensions",media:"NASA records",review:"Discrepancies"}))a.add(new Option(o,l));E("rollPanel").querySelector("details")?.insertAdjacentHTML("beforeend"," "+rn("frame-coverage.json","Timing coverage")+" "+rn("frame-evidence.json","Time comparisons and JSC index")+' <a href="./flight-index16.json" target="_blank" rel="noopener">Apollo 16 time and sightline tests →</a>'),E("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),E("scanPanel").replaceChildren()};let r=[0,0];n.addEventListener("pointerdown",l=>r=[l.clientX,l.clientY]),n.addEventListener("pointerup",l=>{if(!this.visible||!this.dots.length||Math.hypot(l.clientX-r[0],l.clientY-r[1])>6)return;const o=n.getBoundingClientRect();let s=l.pointerType==="touch"?20:12,h,u=1/0;for(const p of this.dots){const d=Math.hypot(p.x+o.left-l.clientX,p.y+o.top-l.clientY),b=Math.abs(p.r.p.t-this.latest);(d<s-.3||d<=s+.3&&b<u)&&(s=d,h=p.r,u=b)}h&&this.choose(h,!0)}),E("pinsToggle").onclick=()=>{this.visible=!this.visible,this.marksChanged=!0,E("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},E("priorFrame").onclick=()=>this.move(-1),E("nextFrame").onclick=()=>this.move(1),E("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=l=>{l.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const l=this.shown[this.select.selectedIndex];l&&this.choose(l,!0)},E("followFrames").onclick=()=>this.follow(!0),this.density.onclick=l=>{const o=(l.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;if(this.timed.length)this.choose(this.nearest(o),!0);else{const s=this.shown.find(h=>h.p.from!=null&&h.p.from<=o&&o<h.p.to);s&&this.choose(s,!0)}}}cam;sky;pause;index;chosen;altOption;timed=[];bars=document.createElement("canvas");marksChanged=!0;viewMatrix=new Pt;lastView=new Pt;projection=new Map;records=[];current;shown=[];overlay=E("exposures");density=E("density");visible=!0;dots=[];segment=[];spans=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=E("flightScan");async inspect(){const e=this.current;if(!e)return;this.pause();const{id:n,photo:i}=e,a="./photos.html#id="+encodeURIComponent(n);if(!i||!i.scans?.length&&!ln(i)&&!i.hosted){location.href=a;return}const c=E("scanPanel");this.dialog.querySelector("strong").textContent=n,this.dialog.querySelector("a").href=a,c.textContent="Loading catalog…",this.dialog.showModal();try{const[r,l]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(o=>Pn(o+".json"))));this.dialog.open&&this.current===e&&(this.release=Hi(c,i,r,l,null,()=>{}))}catch{this.savedCatalog=void 0,c.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return E("frameSelect")}get search(){return E("frameSearch")}clear(){this.marksChanged=!0,this.generation++,this.dialog.open&&this.dialog.close(),E("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.index=void 0,this.chosen=void 0,this.altOption=void 0,this.projection.clear(),this.latest=0,this.search.value="",E("frameFilter").value="";for(const e of["exposures","rollPanel","pinsToggle","density","openFrame"])E(e).hidden=!0}async load(e,n,i,a){const c=this.generation,[r,l]=await va();if(c!==this.generation)return;this.index=r;const o=e.id==="astp"?75:+e.id.slice(1),s=new Map(l.filter(y=>y.m===o).map(y=>[y.id,y]));if(this.records=Object.entries(r.frames).filter(([,y])=>y.m===o).map(([y,v])=>({id:y,p:v,photo:s.get(y)})),!this.records.length)return;this.active=e,this.point=n,this.jump=i,this.duration=e.duration_s||0,this.records.sort((y,v)=>(y.p.t??y.p.from??1/0)-(v.p.t??v.p.from??1/0)||y.id.localeCompare(v.id));const h=this.records.filter(y=>y.p.from!=null&&y.p.t==null),u=this.records.reduce((y,v)=>y+(v.photo?.scans?.length||0),0);E("rollStats").textContent=this.records.length.toLocaleString()+" records · "+u.toLocaleString()+" scans · "+this.records.filter(y=>y.p.t!=null).length.toLocaleString()+" timed · "+h.length.toLocaleString()+" intervals"+(r.evidence?o===16&&!r.index16?" · A16 editorial index unavailable":"":" · Base catalog only"),E("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,E("pinsToggle").hidden=!this.duration,this.filter(!1);const p=new URLSearchParams(location.hash.split("?")[1]),d=p.get("frame")===a&&!p.has("photo"),b=p.get("cue")||(d?"pass":""),S=this.records.find(y=>y.id===a);S?this.choose(S,!d,!1,b):this.follow(!1)}nearest(e){let n=0,i=this.timed.length;for(;n<i;){const a=n+i>>1;this.timed[a].p.t<e?n=a+1:i=a}return n&&(!this.timed[n]||e-this.timed[n-1].p.t<=this.timed[n].p.t-e)&&n--,this.timed[n]}follow(e){if(this.timed.length)this.choose(this.nearest(this.latest),e);else if(this.shown.length){const n=this.shown.find(i=>i.p.from!=null&&i.p.from<=this.latest&&i.p.to>=this.latest);this.choose(n||this.shown[0],!1)}}filter(e=!0){const n=E("frameFilter").value,i=this.search.value.toLowerCase().trim();this.shown=this.records.filter(a=>{const{p:c,photo:r}=a;return n==="timed"&&c.t==null||n==="window"&&(c.t!=null||c.from==null)||n==="other"&&(c.t!=null||c.from!=null)||n==="scan"&&!r?.scans?.length||an(c,n)===!1?!1:!i||[a.id,r?.caption,Di(c),...r?.scans||[]].join(" ").toLowerCase().includes(i)}),this.timed=this.shown.filter(a=>a.p.t!=null&&a.p.t>=0&&a.p.t<=this.duration&&a.p.kind!=="ground"),this.density.hidden=!this.duration||!this.timed.length&&!this.shown.some(a=>a.p.from!=null),E("followFrames").hidden=!this.timed.length,this.density.title=this.timed.length?"Timed photographs. Select the nearest frame.":"Overlapping intervals. Select a record covering that time.",this.key="",this.buildDensity(),this.project(!1),this.altOption=void 0,this.select.innerHTML=this.shown.map(({id:a,p:c})=>`<option value="${f(a)}">${f(a)} · ${Be(c)}</option>`).join(""),e&&(this.shown.length?this.choose(this.shown[0],!0):(E("frameDetails").textContent="No records match this search.",this.current=void 0,this.chosen=void 0,E("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(e){const n=this.shown[this.select.selectedIndex+e];n&&this.choose(n,!0)}refresh(){const e=this.select.selectedIndex;E("priorFrame").toggleAttribute("disabled",e<=0),E("nextFrame").toggleAttribute("disabled",e<0||e>=this.shown.length-1),this.marksChanged=!0,this.draw(),this.paintDensity()}choose(e,n,i=!0,a=""){if(!this.active)return;this.shown.includes(e)||(this.search.value="",E("frameFilter").value="",this.filter(!1)),this.altOption&&this.current&&(this.altOption.textContent=this.current.id+" · "+Be(this.current.p)),this.altOption=void 0,this.current=e,this.select.value=e.id;const{id:c,photo:r}=e,l=Ci(this.index,e.p),o=l.find(k=>k.key===a)||l[0],s=this.chosen=o.frame;s!==e.p&&(this.altOption=this.select.selectedOptions[0],this.altOption.textContent=c+" · "+Be(s));const h=this.active.events.find(k=>k.id===s.event),u=on(c),p=r?ln(r)||(r.contact?"./"+r.contact.file:r.field?"./"+r.field.file:""):"",d=r?.hosted?"Open hosted scan":r?.scans?.length?"Open original"+(r.scans.length>1?"s":""):"Photo record",b=s.kind==="surface"?"Landing area":s.kind==="ground"?"Ground record":s.kind==="flight"?"Flight":"Unlocated",S=E("openFrame");S.hidden=!1,S.innerHTML=(p?'<img alt="" src="'+p+'">':"")+"<span>"+f(c)+"<small>"+d+" →</small></span>";const y=o.key.startsWith("stereo")||o.key.startsWith("test")?"Geometry test only. The exposure time is unknown.":tt(s)?"Lunar module. The command module marker shows a different vehicle.":Ii(s)?"Camera fit on the modeled flight path. The actual shutter time is unknown.":s.kind==="ground"?"Ground record. No spacecraft location assigned.":s.t!=null?(s.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":sn(s).length>1?"Separate bands show candidate passes. Choose a pass to compare the view.":s.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",v=s.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+s.m+'">Photo walk</a>':"",x=s.track?.map(([k,C])=>`<a class="btn" href="${f(Ri(s.m,k,C))}">Play ${f(k[0].toUpperCase()+k.split("-")[0].slice(1))} · EVA ${k.at(-1)} →</a>`).join("")||"",T=Li(s)?`<a class="btn" href="${f(on(c,!0))}">${Pi(s)||(an(s,"camera")?"Camera view":"Overhead map")} →</a>`:"",A=l.length>1?`<label class="compareCues">Time source<select aria-label="Compare time references for this frame" id="cueSelect">
   ${l.map(k=>`<option value="${f(k.key)}"${k===o?" selected":""}>${f(k.frame.basis)} · ${Be(k.frame)}</option>`).join("")}
   </select></label>`:"";if(E("frameDetails").innerHTML=`<a href="${u}" class="frameImage">${p?'<img src="'+p+'" alt="'+f(c)+'">':"<span>"+f(c.split("-").at(-1))+"</span>"}</a>
   <div><strong>${f(c)}</strong> <span class="cue">${Be(s)}</span>
   <p>${f(s.label)} · ${f(s.basis)} · ${b}${s.conflict?" · Check sources":""}</p>
   ${s.study?`<p>INFERRED · ${f(s.study.title)}. ${s.study.inherited?"Alignment uses frame 2650. ":""}<a class="btn" href="${f(Fi(s.study))}">Compare alignment →</a></p>`:""}
   ${Ni(c,s)}
   ${_i(s,"path")}
   ${s.leo?`<p>${f(wi(s.leo,s.earlier?.target))} <a class="btn" href="${f(s.leo.sourceUrl)}">NASA record</a></p>`:""}
   ${s.disc8?`<p>${f(s.disc8.subject)} · ${s.basis===ji?"Radius-based time rounded to a minute. ":""}Low confidence. ${f(s.disc8.note)}</p>`:""}
   ${s.index16?`<p>${f(s.index16.caption)} · INFERRED</p>`:""}
   <p>${y} ${f(Ui(s))} ${h?"Prior event · "+f(h.label):""}</p>
   ${A}
   <a class="btn" href="${u}">${d} →</a>${T}${r?.station2?` <a class="btn" href="./photos.html#m=17&type=station2&id=${f(c)}&view=stereo">3D boulder →</a>`:""}${Wi(c)?` <a class="btn" href="./photos.html#m=12&type=surveyor&id=${f(c)}&view=stereo">3D Surveyor III →</a>`:""}${x}${v}${Vi(s,c)}${zi(c)}${s.disc8?.fit?` <a class="btn" href="${f(Bi(c))}">Measure the disc →</a>`:""}${r?.plate||r?.edition?.earth?` <a class="btn" href="./earth.html#${f(c)}">Earth lab →</a>`:""}
   <a href="${f(s.source)}" target="_blank" rel="noopener">Evidence →</a></div>`,A){const k=E("cueSelect");k.onchange=()=>{this.choose(e,!0,!0,k.value),E("cueSelect").focus({preventScroll:!0})}}this.range(),n&&this.duration&&(s.t!=null||s.from!=null)&&this.jump?.(s.t??s.from),i&&n&&history.replaceState(null,"",Oi(c,s.m,o.key)),this.refresh()}range(){this.segment=[];const e=this.chosen;if(this.spans=e?sn(e):[],this.density.dataset.windows=String(this.spans.length),!(!e||tt(e)||e.t!=null||e.from==null||e.to==null||!this.point||!this.duration))for(const{from:n,to:i}of this.spans){const a=this.active&&Ln[this.active.id]?Math.min(i-n,Je(this.active.id)):i-n,c=[],r=this.spans.length===1?480:120;for(let l=0;l<=r;l++)c.push(this.point(n+a*l/r,e.kind==="surface"));this.segment.push(c)}}project(e=!0){!this.active||!this.point||!this.duration||(this.marksChanged=!0,e&&this.projection.clear(),this.dots=this.timed.filter(n=>!tt(n.p)).map(n=>{const i=n.p.kind+n.p.t;return this.projection.has(i)||this.projection.set(i,this.point(n.p.t,n.p.kind==="surface")),{r:n,v:this.projection.get(i),x:-1e5,y:-1e5}}),e&&(this.range(),this.paintDensity(),this.draw()))}tick(e,n){if(this.latest=e,!this.active||!this.duration||n&&performance.now()-this.lastFollow<150)return;const i=E("photoClock");if(i.textContent="T+ "+Pe(e)+" · GET "+Pe(Bt(this.active.id==="a17"?17:0,e)),this.lastFollow=performance.now(),this.timed.length){const a=this.nearest(e);this.key!==a.id&&(E("followFrames").textContent="Nearest · "+a.id,this.key=a.id)}this.paintDensity()}buildDensity(){if(this.density.hidden)return;const e=this.bars,n=600,i=28;e.width=n,e.height=i;const a=e.getContext("2d"),c=new Uint16Array(n);for(const l of this.timed)c[Math.min(n-1,Math.floor(l.p.t/this.duration*n))]++;if(!this.timed.length){const l=new Int32Array(n+1);for(const{p:s}of this.shown)s.from!=null&&s.to!=null&&(l[Math.floor(s.from/this.duration*n)]++,l[Math.ceil(s.to/this.duration*n)]--);let o=0;for(let s=0;s<n;s++)o+=l[s],c[s]=o}const r=Math.log1p(Math.max(...c));a.fillStyle=this.timed.length?"#8abdd2":"#334e69",c.forEach((l,o)=>{l&&a.fillRect(o,i,1,-(4+(i-4)*Math.log1p(l)/r))})}paintDensity(){if(this.density.hidden)return;const e=this.density,n=this.bars.width,i=this.bars.height;(e.width!==n||e.height!==i)&&(e.width=n,e.height=i);const a=e.getContext("2d");a.clearRect(0,0,n,i),a.drawImage(this.bars,0,0);const c=this.chosen;if(c)if(a.fillStyle="#ffb95494",c.t!=null)a.fillRect(c.t/this.duration*n-1,0,3,i);else for(const{from:r,to:l}of this.spans)a.fillRect(r/this.duration*n,0,Math.max(1.5,(l-r)/this.duration*n),i);a.fillStyle="#fff",a.fillRect(this.latest/this.duration*n,0,1.5,i)}draw(){const e=this.overlay;if(e.hidden)return;const n=e.clientWidth,i=e.clientHeight,a=Math.min(2,devicePixelRatio);(e.width!==Math.round(n*a)||e.height!==Math.round(i*a))&&(e.width=Math.round(n*a),e.height=Math.round(i*a),this.marksChanged=!0);const c=this.viewMatrix.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(!this.marksChanged&&this.lastView.equals(c))return;this.lastView.copy(c),this.marksChanged=!1;const r=e.getContext("2d");if(r.setTransform(a,0,0,a,0,0),r.clearRect(0,0,n,i),!this.visible)return;const l=new M,o=h=>(l.copy(h).applyMatrix4(c),l.x=(l.x+1)*n/2,l.y=(1-l.y)*i/2,Math.abs(l.z)<1);for(const h of this.segment){let u=!1;r.beginPath();for(const p of h){if(!o(p)){u=!1;continue}u?r.lineTo(l.x,l.y):r.moveTo(l.x,l.y),u=!0}r.strokeStyle="#ffbb55ac",r.lineWidth=6,r.stroke(),this.chosen?.kind==="surface"&&o(h[0])&&(r.beginPath(),r.arc(l.x,l.y,14,0,Math.PI*2),r.lineWidth=3,r.stroke())}r.fillStyle="#ffc675be";for(const h of this.dots){if(!o(h.v)){h.x=h.y=-1e5;continue}h.x=l.x,h.y=l.y,r.fillRect(l.x-1.5,l.y-1.5,3,3)}const s=this.chosen;if(s?.t!=null&&!tt(s)&&s.kind!=="ground"&&this.point&&o(this.projection.get(s.kind+s.t)||this.point(s.t,s.kind==="surface"))){const{x:h,y:u}=l;r.strokeStyle="#ffbd55",r.lineWidth=2.5,r.beginPath(),r.arc(h,u,13,0,Math.PI*2),r.stroke()}}}const w=t=>document.getElementById(t),Qe=w("scrub"),Xt=ii((await(await fetch("./mission/data/core.json")).json()).missions),Sa=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],Dt="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",_t=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",Dt],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",Dt],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",Dt]],Ct=[...Xt.map((t,e)=>({id:t.id,name:t.name,title:Sa[e]})),..._t.map(([t,e],n)=>({id:"art"+(n+1),name:"Artemis "+t,title:e}))],be=w("sky"),Qt=new ai({canvas:be,antialias:!0,alpha:!0});Qt.setPixelRatio(Math.min(2,devicePixelRatio));const Ue=new gi,Q=new yi(38,1,.001,8e3),ke=new Mi(Q,be),B=new Ei(w("radio"),(t,e,n,i)=>{if(Z(!1),t!=null&&ue(t/D),e)history.replaceState(null,"","#"+g+"?clip="+encodeURIComponent(e));else if(i!=null)history.replaceState(null,"","#"+g+"?reel="+i);else if(n?.startsWith("radio=calls&call=")){const a=t==null?"":"&elapsed="+Math.round(t);history.replaceState(null,"","#"+g+"?"+n+a)}else if(n&&t!=null){const a=n==="guide"?"radio=guide":"record="+encodeURIComponent(n);history.replaceState(null,"","#"+g+"?"+a+"&elapsed="+Math.round(t)),w("plot").scrollIntoView({block:"start"}),Qe.focus({preventScroll:!0})}}),Re=new wa(Q,be,()=>{B.pause(),Z(!1)});ke.enablePan=!1;const xa=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=be;!t||!e||(Qt.setSize(t,e,!1),Q.aspect=t/e,Q.updateProjectionMatrix(),Yt())});xa.observe(be);function Xn(t){const e=new bi().load(t,()=>St());e.colorSpace=vi;const n=new vt(new In(1,64,48),new Ot({map:e}));return Ue.add(n),n}const _e=Xn("./media/earth.jpg"),Ae=Xn("./moon.jpg"),ve=new vt(new In(1,24,18),new Ot({depthTest:!1}));ve.renderOrder=2;Ue.add(ve);const se=new vt(ve.geometry,new Ot({color:"#ffc376",depthTest:!1}));se.renderOrder=3;se.visible=!1;Ue.add(se);let Ge,jt;const ht=[_e,Ae,ve,se].map((t,e)=>{const n=document.createElement("span");return w("labels").append(n),n.className=e===2?"craft":"",n.textContent=["Earth","Moon","Orion"][e],{target:t,label:n}});let Ut,Le,P=!0,pe=!0,me=1,Ye=new M,et=!1,g="",mt="",je=!1,Vt=0,re=0,D=0,ce=0,L=0,Ce,Me,I;const qe=fa();let ge;const zt=69184,It=new Tn,xe=[];function St(){if(!et)return;Q.updateMatrixWorld();const t=be.clientWidth,e=be.clientHeight,n=[];for(const i of[2,3,1,0]){const{target:a,label:c}=ht[i],r=a.position.clone().project(Q);if(!a.visible||Math.max(Math.abs(r.z),Math.abs(r.x),Math.abs(r.y))>1){c.hidden=!0;continue}const l=Math.round(8+(c.textContent?.length||0)*3.68),o=de((r.x+1)*t*.5,l+1,t-l-1),s=(1-r.y)*e*.5;c.hidden=!0;for(const h of i===2?[-25,25,-52,52]:[25,-25,52,-52]){const u=s+h;if(!(u<12||u>e-12||n.some(([p,d,b])=>Math.abs(o-p)<b+l+6&&Math.abs(u-d)<26))){c.hidden=!1,c.style.left=o+"px",c.style.top=u+"px",n.push([o,u,l]);break}}}Qt.render(Ue,Q),Re.draw()}ke.addEventListener("change",St);function Yt(){if(!et)return;const t=P&&pe?me*Math.max(.95,1.88/Q.aspect):me*(P?1.68:1.82)/Math.min(1,Q.aspect*1.07);ke.target.copy(Ye),ke.minDistance=.15,ke.maxDistance=t*5,Q.position.copy(Ye).add(new M(0,.96,P?.22:.44).normalize().multiplyScalar(t)),ke.update(),St()}be.onkeydown=t=>{const e=Q.position.clone().sub(Ye);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new M(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),Q.position.copy(Ye).add(e),ke.update()};function gt(t,e){if(!pe||!P)return e;if(I)return ri(I,t,e);const n=Me(t),i=n.length(),a=Me(Math.max(0,t-900)).cross(Me(Math.min(t+900,D))).normalize();return n.normalize(),new M(e.dot(n),e.dot(a),-e.dot(a.cross(n))).multiplyScalar(384.4/i)}function Rt(t,e){const n=new Kn().setPositions(xe.flatMap(a=>a.toArray())),i=new ba(n,new Kt({color:t,linewidth:e}));return i.frustumCulled=!1,Ue.add(i),i}function Qn(t,e=!1){if(qe.update(I,t,e)){for(const i of[Ut,Le])if(i&&!e){const a=i.geometry.getAttribute("instanceStart"),c=i.geometry.getAttribute("instanceEnd");for(let r=0;r<a.count;r++){const l=qe.line,o=3*r;a.setXYZ(r,l[o],l[o+1],l[o+2]),c.setXYZ(r,l[o+3],l[o+4],l[o+5])}a.needsUpdate=!0,c.needsUpdate=!0}}Le&&!e&&(Le.geometry.instanceCount=qe.cursor)}function Yn(){for(const n of[Ut,Le,Ge])n&&(Ue.remove(n),n.material.dispose(),n.geometry.dispose());xe.length=0;const t=I?.report?.companion;if(Ge=void 0,t&&g==="a5"){for(let n=0;n<=200;n++)xe.push(yt(t,t.t[0]+(D-t.t[0])*n/200,new M));Ge=Rt("#f3b25b",1.8),Ge.material.transparent=!0,Ge.material.opacity=.68,xe.length=0}if(I?.report?.leo||g==="astp"){Qn(L*D,!0);for(let n=0;n<qe.line.length;n+=3)xe.push(new M().fromArray(qe.line,n))}else for(let n=0;n<=3e3;n++){const i=(I||P?D:Je(g))*n/3e3;xe.push(gt(i,Ce(i)))}Ut=Rt("#607d98",2),Le=Rt(mt,3.5);const e=new bt().setFromPoints(xe).expandByPoint(new M);P&&pe&&e.expandByPoint(new M(384.4,0,0)),e.getCenter(Ye),me=Math.max(...e.getSize(new M).toArray(),15),_e.scale.setScalar(P?me*.036:6.378137),!P&&I&&(_e.scale.y=6.356752),Ae.scale.setScalar(me*.015),Ae.visible=P,ve.scale.setScalar(me*.009),ve.material.color.set(mt),se.scale.setScalar(me*.007),ht[3].label.className="otherCraft",ht[3].label.textContent=g==="astp"?"Soyuz 19":"Descent stage",ht[2].label.textContent=g.startsWith("art")?"Orion":g==="astp"?"Apollo CSM":g==="a5"?"Ascent stage":Xt.find(n=>n.id===g).name,w("frame").hidden=!P,w("frame").textContent=pe?"Moon fixed":"Earth centered",w("frame").setAttribute("aria-pressed",String(pe)),et=!0,Yt(),ue(L),Re.project()}function ue(t){L=de(t,0,1),t=L;const e=D*t,n=Ce(e),i=Math.round(n.length()*1e3);ve.position.copy(gt(e,n)),P&&Ae.position.copy(gt(e,Me(e))),I&&(Mn(I,e,_e.quaternion),li(I,e,Ae.quaternion),pe&&P&&(ci(I,e,It),_e.quaternion.premultiply(It),Ae.quaternion.premultiply(It))),se.visible=!1;const a=I?.report?.companion;a&&e>=a.t[0]&&e<=a.t.at(-1)&&(yt(a,e,se.position),se.visible=ve.position.distanceTo(se.position)>me*.0165),Jt(e),jt?.(e),On(e),I?.report?.leo||g==="astp"?Qn(e):Le.geometry.instanceCount=Math.floor((P||I?t:e%Je(g)/Je(g))*3e3);const c=new Date(ce+e*1e3).toISOString().slice(0,16).replace("T"," "),r=ce+e*1e3-zt,l=g==="art2"?new Date(r).toISOString().slice(0,19).replace("T"," ")+" UTC · "+new Date(ce+e*1e3).toISOString().slice(11,19)+" TDB":c+" UTC";w("reading").innerHTML="<span>"+l+"</span><span>"+i.toLocaleString()+" km from Earth center</span>",ge?.clock(r),Qe.value=String(Math.round(t*1e4)),Qe.setAttribute("aria-valuetext",w("reading").innerText),Re.tick(e,je),$i(e);const o=w("replay"),s=w("sync");s&&(s.href="./replay.html#m="+g.slice(1)+"&t="+Math.round(Bt(+g.slice(1),e))),o&&(o.href="./mission/#/flight?m="+g+"&t="+Math.round(e)),St()}function Z(t){Ne(),je=t,Vt=performance.now(),w("start").innerHTML=ki(t),w("start").setAttribute("aria-label",t?"Pause trajectory":"Play trajectory"),t&&(B.pause(),ge?.pause(),L>=1&&ue(0),requestAnimationFrame(Zn))}function Zn(t){if(!je||!et)return;const e=Math.max(0,Math.min(.1,(t-Vt)/1e3));Vt=t,ue(Math.min(1,L+e*(mn()?mn()/D:1/(P?45:Math.max(25,D/Je(g)*5))))),L>=1?Z(!1):requestAnimationFrame(Zn)}for(const t of["visitPad","historyBook"])w(t).addEventListener("click",()=>{B.pause(),ge?.pause(),Z(!1)},!0);w("reset").onclick=Yt;w("start").onclick=()=>{Z(!je),je||B.near(L*D)};Qe.oninput=()=>{B.pause(),ge?.pause(),Z(!1),ue(+Qe.value/1e4),B.near(L*D)};w("frame").onclick=()=>{pe=!pe,Yn()};function $n(t,e,n){const i=t?.id==="astp"?75:t?.id.slice(1);Rn(Number(i));const a=t?t.url:_t[e][3],c=t?.crew.map(h=>h.name).join(" · "),r=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:_t[e][2],l=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",o=g==="a13"?"The Earth-centered track follows the lunar flyby continuously from translunar injection through the PC+2 return burn.":"The command module follows a lunar orbit fitted to mission report data using GRGM900C gravity and DE421 tides."+(g==="a15"?" Two intervals also use JPL tracking solutions.":""),s=t?I?.report?.leo?"DERIVED · This Earth-centered view follows the command module through one moving revolution at a time. The full slider spans launch through recovery. The orbit is fitted to reported states and burns. The time printed on a photograph can be much less precise than the plotted track.":le(g)?"INFERRED · The path estimates spacecraft position between historical controls. Motion through burns, flight angles, entry and staging includes assumptions. Review the source checks and uncertainties above.":g==="a1"?"Ground test record.":`DERIVED · ${o} Near Earth, the model uses EGM96 gravity and estimated thrust in parking orbit. Midcourse arcs are fitted. Powered flight and entry use interpolation. JPL DE421 supplies Moon and Sun positions.`:["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments. The April 2026 clock uses TDB ≈ UTC + 69.184 s, ignoring a periodic difference under 2 ms. Recording and photograph clocks can differ by seconds."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";w("about").innerHTML=`<h3>${f(n)}</h3><p>${f(l)}</p><p>${f(r)}</p>${c?"<p>"+f(c)+"</p>":""}
 ${g==="art2"?'<a class="btn primary" href="./earth.html#art2">Flyby photographs →</a>':""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${g}">${g==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${Number(i)>=1&&Number(i)<=17?`<a class="btn" href="./documents.html#m=${i}&amp;id=JSC_09423">Program report</a>`:""}
 ${t.id==="a4"?'<a class="btn" href="./documents.html#m=4">Entry report</a>':""}
 ${Number(i)>=7&&Number(i)<=17?`<a class="btn" href="./documents.html#m=${i}">Transcripts & press kit</a>`:""}
 ${t.landing?`<a class="btn" href="./worlds.html?m=${i}">Play world</a><a class="btn" href="./gps.html?m=${i}">Moon GPS</a><a class="btn" href="./photos.html#pans=${g}">Photo walk</a>`:""}
 ${I?.report?.leo?`<a class="btn" href="./flights.html#m=${i}&amp;group=earth">Caption times and positions →</a>`:""}
 ${t.trajectory?`<a class="btn" href="./orbit.html#m=${i}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${i}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(i))?`<a class="btn" id="sync" href="./replay.html#m=${i}">Mission replay</a>`:""}
 ${t.landing?`<a class="btn" href="./film.html#m=${i}">Film rolls</a><a class="btn" href="./rocks.html#m=${i}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(i))?`<a class="btn" href="./science.html#${i}-${i==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(i)>=7&&Number(i)<=17?`<a class="btn" href="./compare.html#a=${i}&b=${i==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${i}">Photos</a>`:""}
 ${Ai(g)}
 <details><summary>Method &amp; sources</summary>${s} ${P&&t?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${f(a)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function Ea(){const t=++re;B.reset(),Z(!1),et=!1,w("missionTour").hidden=!0,ge?.dispose(),ge=void 0,w("orion").hidden=!0,w("orion").replaceChildren(),Rn(),I=void 0,gn(),se.visible=!1,jt=void 0,w("early").hidden=!0,w("early").replaceChildren(),_e.quaternion.identity(),Ae.quaternion.identity(),Re.clear();const[e,n]=location.hash.slice(1).split("?"),i=new URLSearchParams(n),a=i.get("photo"),c=Ct.find(d=>d.id===e)??Ct[8];function r(d){const b=(S,y)=>gt(S,y&&P?Me(S):Ce(S));Re.load(d,b,S=>{B.pause(),Z(!1),ue(S/D),B.near(S)},a||i.get("frame")).then(()=>{t===re&&d.duration_s&&Re.tick(L*D,!1)}).catch(()=>{t===re&&(w("reading").textContent="Frame mapping unavailable. Reload to retry.")})}g=c.id;const l=g.startsWith("art"),o=l?+g.slice(3)-1:-1,s=Xt.find(d=>d.id===g);mt=l?"#ffb67c":Ti[g]||"#81daff",document.documentElement.style.setProperty("--blue",mt);for(const d of["apollo","artemis"]){const b=w(d);l===(d==="artemis")?(b.setAttribute("aria-current","page"),b.setAttribute("href","#"+g)):b.removeAttribute("aria-current")}w("missions").innerHTML=Ct.filter(d=>d.id.startsWith("art")===l).map(d=>`<a href="#${d.id}" ${d===c?'aria-current="page"':""}>${f(d.name)}<small>${f(d.title)}</small></a>`).join("");const h=w("missions").querySelector("[aria-current]");innerWidth<=850?w("missions").scrollLeft=h.offsetLeft-innerWidth/2+h.offsetWidth/2:w("missions").parentElement.scrollTop=h.offsetTop-150;const u=g==="a1"||o>1;for(const d of["sky","labels","playback","legend","reset"])w(d).hidden=u;if(w("plan").hidden=!u,w("title").innerHTML="<b>"+f(g==="astp"?"Apollo–Soyuz":c.name)+"</b><small>"+(g==="a1"?"GROUND TEST":o>1?"INFERRED · PROPOSED":o===0?"DERIVED · PREFLIGHT":o===1?"DERIVED · NAVIGATION":le(g)?`INFERRED · <a href="#${g}?report=on">${Fn[g]} ↓</a>`:`DERIVED · <a href="./flights.html#m=${g.slice(1)}">Flight evidence →</a>`)+"</small>",document.title=c.name+" · Flight profiles",u){hn(s,()=>{},()=>B.pause(),0),w("plan").innerHTML=g==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${o===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,$n(s,o,c.title),s&&(r(s),B.load({m:1,elapsed:0,duration:0,record:i.get("record")})),document.body.dataset.ready=g;return}if(delete document.body.dataset.ready,w("reading").textContent="Loading trajectory…",P=!Ln[g],L=s?0:.45,pe=!0,s){D=s.duration_s,ce=Date.parse(s.launch_utc);const d=i.get("elapsed");if(d&&Number.isFinite(+d)&&(L=de(+d/D,0,1)),P||Si(+g.slice(1))||le(g)){const b=le(g)?await Xi(g):P?await(await fetch("./mission/data/traj-"+g+".json")).json():await xi(+g.slice(1));if(re!==t)return;I=b,Me=S=>si(b,S,new M),Ce=S=>Ee(b,S,new M)}else Ce=b=>oi(s,b,new M)}else{const d=await(await fetch("./"+g+".json")).json();if(re!==t)return;ce=d[0][0],D=(d.at(-1)[0]-ce)/1e3;const b=(S,y)=>{const v=S*1e3+ce;let x=0,T=d.length-1;for(;T-x>1;){const C=x+T>>1;d[C][0]<=v?x=C:T=C}const A=de((v-d[x][0])/(d[T][0]-d[x][0]),0,1),k=C=>(d[x][C]+A*(d[T][C]-d[x][C]))/1e3;return new M(k(y),k(y+2),-k(y+1))};Ce=S=>b(S,1),Me=S=>b(S,4)}const p=d=>{B.pause(),Z(!1),ue(d/D),B.near(d)};if(gn(s,p),le(g)&&s&&I){jt=pa(w("early"),s,I,p,i);const d=I.report.early.model.photos.find(b=>b.id===i.get("frame"));g==="a4"&&i.get("report")==="on"&&!d&&!i.has("elapsed")&&!i.has("trace")&&(L=30045/D),d&&!i.has("elapsed")&&(L=de((d.t??d.get)/D,0,1))}if(hn(s,d=>ue(d/D),()=>{B.pause(),Z(!1)},L*D,le(g)?I?.report.phase:void 0),$n(s,o,c.title),Yn(),document.body.dataset.ready=g,Jt(L*D,i.get("event")||void 0),le(g)&&(i.has("report")||i.has("frame"))&&requestAnimationFrame(()=>{t===re&&w("early").scrollIntoView({block:"start"})}),s)r(s),B.load({m:s.id==="astp"?75:+s.id.slice(1),elapsed:L*D,duration:D,clip:a?null:i.get("clip"),reel:a?null:i.get("reel"),focus:i.has("radio")||i.has("clip"),call:i.get("radio")==="calls"?i.get("call")||"":void 0,cue:Number(i.get("cue")),guide:i.get("radio")==="guide",record:i.get("record")});else if(g==="art2"){B.load({m:g,elapsed:L*D,duration:D,record:i.get("record")});const d=async()=>{const S=await An(()=>import("./mission-radio-artemis-BjgYrwCY.js"),__vite__mapDeps([17,12,18,19,20,21]),import.meta.url),y=await S.readOrion();re===t&&(ge=S.setupOrion(w("orion"),y,i,v=>{re===t&&(je&&Z(!1),ue((v+zt-ce)/(D*1e3)))}),ge.clock(ce+L*D*1e3-zt))},b=()=>{re===t&&(w("orion").hidden=!1,w("orion").innerHTML="<p>Orion listening index unavailable. <button>Retry</button></p>",w("orion").querySelector("button").onclick=()=>{d().catch(b)})};d().catch(b)}}function Zt(){Ea().catch(t=>{console.error(t),w("reading").textContent="Trajectory unavailable. Reload to retry."})}document.addEventListener("click",t=>{const e=t.target.closest("#padViewer a[data-flight]");e&&e.hash===location.hash&&!t.defaultPrevented&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&!t.altKey&&(t.preventDefault(),Zt())});window.addEventListener("hashchange",Zt);Zt();
