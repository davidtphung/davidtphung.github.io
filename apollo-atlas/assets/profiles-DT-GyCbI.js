const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./profile-pad-scene-BTsz-GX9.js","./three.module-BYy8xz0B.js","./three.core-CI6Gzno1.js","./flight11-vehicle-dC_36NuH.js","./GLTFLoader-CRYW2n2K.js","./world-foil-Dv5d2QdQ.js","./world-expedition-BvCZKZza.js","./world-cabin-BYefQbUM.js","./orbit-model-By4dOBk1.js","./orbit-CqHLyGxd.js","./data-CdeGFrXx.js","./leo-context-DKXKZuLO.js","./clocks-BqSd7uwv.js","./history-qkMqbWqG.js","./history-images-DxLQmZaz.js","./history-VOSnevhD.css","./data-pack-Dc0k9Jkr.js","./fflate.module-C6rg_abw.js","./earth-material-D5oSyHwC.js","./world-cabin-CLzaHhTo.css","./mission-radio-artemis-CV3iUrsa.js","./mission-radio-pages-B3oLVTxU.js","./mission-radio-9QqTvqAW.js","./mission-radio-Bi2HrBzZ.css","./mission-radio-artemis-BNJdbzd4.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Tn}from"./preload-helper-PPVm8Dsz.js";import{a as ii,b as ai,h as si}from"./history-qkMqbWqG.js";import{b as oi,y as kt,e as m,g as Ne,j as Ot,c as he,w as ri,a as li}from"./clocks-BqSd7uwv.js";import{e as ci}from"./history-images-DxLQmZaz.js";import{d as di}from"./early-events-CDBeAfZ6.js";import{S as st,U as ot,W as hi}from"./three.module-BYy8xz0B.js";import{c as $e,t as bt,e as Dn,r as Ke,m as ui,d as pi,f as fi,b as mi,g as gi}from"./orbit-CqHLyGxd.js";import{V as M,Q as Cn,a4 as bi,F as sn,a5 as Lt,a6 as Ie,a7 as yi,a0 as yt,U as In,k as vi,a8 as Rn,v as wi,M as vt,b as Ze,a9 as Si,d as Ft,c as xi,S as Ei,e as ki,g as Ln,i as Gt,T as $i,f as Ai}from"./three.core-CI6Gzno1.js";import{c as Mi,h as Ti,l as Di}from"./leo-context-DKXKZuLO.js";/* empty css            *//* empty css                   */import{M as Ci,t as Ii}from"./mission-radio-9QqTvqAW.js";import{u as Ri,m as Fn,s as Li}from"./sky-studies-CIg8mzb2.js";import{O as Fi}from"./OrbitControls-DQGbctD3.js";import{R as Pn,A as Pi}from"./data-CdeGFrXx.js";import{y as on,D as Ni,c as Oe,t as _i,a as tt,o as ji,E as rn,d as Ui,x as Vi,F as ln,z as zi,s as Bi,A as Oi,w as Gi,G as Hi,H as Wi,C as qi,B as Ji,I as Ki,f as Xi,u as Qi}from"./frame-context-BQuAEpRz.js";import{a as cn,c as Nn}from"./data-pack-Dc0k9Jkr.js";import{t as dn,x as Yi,u as Zi,n as ea}from"./scan-view-AMRYnBER.js";import"./mission-radio-pages-B3oLVTxU.js";import"./observation-sky-links-CF7tOlku.js";import"./orbit-model-By4dOBk1.js";import"./stereo14-DFnQeIvB.js";import"./flight-plates-BQc14Y5T.js";import"./photo-library-DEcSzRzQ.js";import"./fflate.module-C6rg_abw.js";import"./local-scans-CZShSFZc.js";const ce=t=>["a4","a5","a6","astp"].includes(t),ta=t=>t==="a5"||t==="astp",_n={a4:"Entry and heat shield",a5:"Lunar module staging",a6:"Earth survey",astp:"Two spacecraft, two clocks"};function ge(t){if(!t)throw Error("Inconsistent early mission track")}function na(t,e){const{id:n,launch_jd:a,span:i,knots:c}=t;ge(ce(n)&&e.byteLength===t.bytes&&e.byteLength%4===0&&e.byteLength>16&&new DataView(e).getUint32(0)===1161909297&&i[0]===0&&i[1]>0&&t.sky>=2&&t.sky*3600>=i[1]+3600);const o=new Float32Array(e,4);if(new Uint8Array(new Uint32Array([1]).buffer)[0]!==1){const h=new DataView(e,4);for(let y=0;y<o.length;y++)o[y]=h.getFloat32(4*y,!0)}ge(o.every(Number.isFinite));let l=0,r=0,s;const d=[],u=c[0].hi,p=n==="a4"?29968.54:n==="a6"?34709:n==="astp"?781740:i[1]+1,f={insertion:u,entry:p,restart:n==="astp"?780840:p,splash:i[1]};for(const{lo:h,hi:y,count:v,extra:A}of c){ge(!s&&(A||r===h)&&y>h&&h>=0&&y<=i[1]&&Number.isInteger(v)&&v>1&&l+v*7<=o.length);const k=[],S=[],R=[];for(let g=0;g<v;g++,l+=7){const D=g===v-1?y:g===0?h:h+o[l];ge(Math.abs(D-(h+o[l]))<.1&&(g===0||D>k[g-1])),k.push(D),S.push(o[l+1],o[l+2],o[l+3]),R.push(o[l+4],o[l+5],o[l+6])}if(A){s={t:k,xyz:S,v:R};continue}const re=d.at(-1);ge(!re||Math.hypot(...re.xyz.slice(-3).map((g,D)=>g-S[D]))<.005),d.push({t:k,xyz:S,v:R,phase:y<=u?"launch":h>=p?"recovery":"earth-orbit"}),r=y}ge(r===i[1]&&!!s===ta(n)&&l+t.sky*17===o.length);const x=(h,y)=>{const v=[];for(let A=l+h;A<o.length;A+=17)for(let k=0;k<y;k++)v.push(o[A+k]);return v},C={step:3600,xyz:x(0,3),v:x(3,3),sun:x(6,3),quat:x(9,4),earth:x(13,4)};return{id:n,launch_jd:a,arcs:d,orbit:null,span:i,moon:C,report:{early:t,companion:s,phase:f}}}async function ia(t,e="./"){if(!ce(t))throw Error("Unknown early mission");const n=e+"early/"+t,[a,i]=await Promise.all([".json",".bin"].map(l=>fetch(n+l)));if(!a.ok||!i.ok)throw Error("Mission reconstruction unavailable. Check connectivity or install the flight pack.");const c=await a.json(),o=await i.arrayBuffer();if(ge(c.id===t),globalThis.crypto?.subtle){const l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",o)),r=>r.toString(16).padStart(2,"0")).join("");ge(l===c.hash)}return na(c,o)}const aa={ground:"Ground test",launch:"Launch","earth-orbit":"Earth orbit",translunar:"Outbound","lunar-orbit":"Lunar orbit",descent:"Descent",surface:"Surface",ascent:"Ascent",transearth:"Return",entry:"Entry",recovery:"Recovery"},sa={8:["sunrise"],11:["lift","seco","tli","base","smallStep","aps","tei","drogues"],12:["saturn12","sce","intrepid"],13:["problem","burn","farewell","mains"],14:["cone"],15:["pro","falcon"],16:["salute","speed"],17:["d009","taurus","orange"]},oa={"a5-e03":"Descent engine test","a5-e05":"Ascent engine test","a5-e07":"End of test","a6-e02":"Pogo oscillation","a6-e03":"Engine shutdown","a7-e06":"Television","a8-e13":"Earthrise","a9-e02":"Docking","a9-e05":"Spacewalk","a9-e07":"Rendezvous","a10-e11":"Closest approach","a12-e02":"Lightning","a12-e03":"Second strike","a13-e02":"Early engine shutdown","a13-e07":"Oxygen tank failure","a13-e08":"Distress call","a13-e09":"Electrical fault","a13-e10":"Return burn","a13-e11":"Lunar flyby","a13-e15":"Service module separation","a13-e16":"Aquarius separation","astp-e03":"Docking","astp-e04":"Crew exchange","astp-e07":"Final undocking"};function jn(t,e){return e.filter(n=>n.m===+t.id.slice(1)&&n.rights.includes("US public domain")&&/^\.\/(?:sound\/radio\/[\w-]+|media\/(?:landing|onesmallstep))\.mp3$/.test(n.file))}function ra(t,e,n,a=!1){const i=+t.id.slice(1),c=t.id==="a1",o=[];for(const r of t.events){if(!c&&(r.t==null||r.t<0||r.t>t.duration_s))continue;let s=aa[r.phase]||r.phase;i===10&&r.phase==="descent"&&(s="Descent rehearsal"),i===10&&r.phase==="ascent"&&(s="Staging"),s=oa[r.id]||s,r.id.includes("-extra-")&&(s="Day "+r.id.split("-").at(-1)),!c&&!o.length&&r.t>0&&(o.push({t:0,phase:"Launch",title:"Range zero",source:r.url||t.url,status:"DERIVED"}),s="Liftoff"),o.push({t:c?o.length:r.t,phase:s,title:r.label,source:r.url||t.url,status:r.status,stamp:r.utc,event:r.id,note:r.note})}if(e){const r=o.find(s=>/^Earth orbit insertion/i.test(s.title));if(r?.t!==e.seconds){const s=r?"Sources disagree · timeline "+r.t+" s, orbit table "+e.seconds+" s":void 0;r&&(r.conflict=s),o.push({t:e.seconds,phase:"Earth orbit",title:e.modeled?"Modeled Earth orbit insertion":"Earth orbit insertion",source:e.source,status:e.modeled?"INFERRED":"VERIFIED",conflict:s})}t.id==="astp"&&e.entry&&o.push({t:e.entry,phase:"Entry",title:"Modeled atmospheric entry",source:e.source,status:"INFERRED"})}for(const r of ci){if(r.mission!==t.id||!(r.elapsed>=0&&r.elapsed<=t.duration_s))continue;const s=t.id+"-extra-"+r.day;o.some(d=>d.event===s||d.t===r.elapsed)||o.push({event:s,t:r.elapsed,phase:"Day "+r.day,title:r.title,note:r.note,source:r.source,status:r.status,stamp:r.utc})}o.sort((r,s)=>r.t-s.t);const l=[];for(const r of jn(t,n)){if(!a&&!sa[i]?.includes(r.key))continue;const s=r.get??r.window?.[0],d=s==null?1/0:oi(i,s),u=r.window?"Radio interval":r.get==null?"Postflight":d>t.duration_s?"After splashdown":"Radio cue";l.push({t:Math.min(d,t.duration_s),phase:u,title:r.title,source:r.source,status:"DERIVED",call:r})}return l.sort((r,s)=>(r.call.get??r.call.window?.[0]??Number.MAX_SAFE_INTEGER)-(s.call.get??s.call.window?.[0]??Number.MAX_SAFE_INTEGER)),[...o,...l].sort((r,s)=>r.t-s.t)}const la="https://github.com/rudycazabon/orbital/blob/103477a3764ea0b041cbdbf51edc151a1fc64b57/docs/Apollo%20By%20The%20Numbers.pdf#page=296",ca={7:{seconds:626.76,altitudeFt:748439,range:1121.743,earthV:24208.5,v:25553.2,lat:31.4091,geodeticLat:31.58,lon:-61.2293,fpa:.005,heading:86.32,apogee:152.34,perigee:123.03,periodMinutes:89.55,inclination:31.608,descendingNode:null,eccentricity:.0045,revolutions:163,duration:"259:42:59.24",name:"Earth orbit insertion",body:"earth",t:"000:10:26.76",h:123.177218,notes:"Apparent 100 nmi discrepancy in surface range. See Ascent Phase."},8:{seconds:694.98,altitudeFt:627819,range:1430.363,earthV:24242.9,v:25567.06,lat:32.4741,geodeticLat:32.6487,lon:-53.2923,fpa:6e-4,heading:88.532,apogee:99.99,perigee:99.57,periodMinutes:88.19,inclination:32.509,descendingNode:42.415,eccentricity:6e-5,revolutions:1.5,duration:"002:44:30.53",name:"Earth orbit insertion",body:"earth",t:"000:11:34.98",h:103.325719,notes:"Use speed, heading and flight path angle here over the conflicting Ascent Phase row. MSC-PA-R-69-1 Table 5-II corroborates 25,567 ft/s, 88.53 degrees and 0.00 degrees."},9:{seconds:674.66,altitudeFt:626777,range:1335.515,earthV:24246.39,v:25569.78,lat:32.4599,geodeticLat:32.629,lon:-55.1658,fpa:-.0058,heading:87.412,apogee:100.74,perigee:99.68,periodMinutes:88.2,inclination:32.552,descendingNode:45.538,eccentricity:149e-6,revolutions:151,duration:"240:32:55.54",name:"Earth orbit insertion",body:"earth",t:"000:11:14.66",h:103.154228},10:{seconds:713.76,altitudeFt:627869,range:1469.79,earthV:24244.3,v:25567.88,lat:32.5303,geodeticLat:32.7,lon:-52.526,fpa:-.0049,heading:89.933,apogee:100.32,perigee:99.71,periodMinutes:88.2,inclination:32.546,descendingNode:123.132,eccentricity:86e-6,revolutions:1.5,duration:"002:27:26.82",name:"Earth orbit insertion",body:"earth",t:"000:11:53.76",h:103.333948,notes:"Printed longitude differs from Ascent Phase by .010 degree. Heading conflicts with Mission Report 88.93 degrees."},11:{seconds:709.33,altitudeFt:626909,range:1460.697,earthV:24243.9,v:25567.9,lat:32.5027,geodeticLat:32.672,lon:-52.6941,fpa:.012,heading:88.848,apogee:100.4,perigee:98.9,periodMinutes:88.18,inclination:32.521,descendingNode:123.088,eccentricity:21e-5,revolutions:1.5,duration:"002:38:23.70",name:"Earth orbit insertion",body:"earth",t:"000:11:49.33",h:103.175952,notes:"Ascent Phase omits latitude, longitude, FPA and heading. Verified these against MSFC MPR-SAT-FE-69-9 Table 4-5."},12:{seconds:703.91,altitudeFt:626360,range:1438.608,earthV:24242.3,v:25565.9,lat:31.5128,geodeticLat:32.6823,lon:-53.1311,fpa:-.014,heading:88.58,apogee:100.1,perigee:97.8,periodMinutes:88.16,inclination:32.54,descendingNode:123.126,eccentricity:32e-5,revolutions:1.5,duration:"002:41:30.03",name:"Earth orbit insertion",body:"earth",t:"000:11:43.91",h:103.085598,notes:"Geocentric latitude conflicts with geodetic latitude and Ascent Phase 32.5128. Exclude the 31.5128 value here."},13:{seconds:759.83,altitudeFt:628710,range:1572.3,earthV:24242.1,v:25566.1,lat:32.5249,geodeticLat:32.6945,lon:-50.4902,fpa:.005,heading:90.148,apogee:100.3,perigee:99.3,periodMinutes:88.19,inclination:32.547,descendingNode:123.084,eccentricity:1e-4,revolutions:1.5,duration:"002:28:27.32",name:"Earth orbit insertion",body:"earth",t:"000:12:39.83",h:103.472359,notes:"Earth orbit duration printed 002:28:27.32, which is 40 seconds shorter than injection minus insertion."},14:{seconds:710.56,altitudeFt:626364,range:1444.989,earthV:24221.6,v:25565.8,lat:31.0806,geodeticLat:31.246,lon:-52.9826,fpa:-.003,heading:91.656,apogee:100.1,perigee:98.9,periodMinutes:88.18,inclination:31.12,descendingNode:117.455,eccentricity:2e-4,revolutions:1.5,duration:"002:22:42.68",name:"Earth orbit insertion",body:"earth",t:"000:11:50.56",h:103.086257},15:{seconds:704.67,altitudeFt:566387,range:1445.652,earthV:24242.4,v:25602.6,lat:29.2052,geodeticLat:29.365,lon:-53.0807,fpa:.015,heading:95.531,apogee:91.5,perigee:89.6,periodMinutes:87.84,inclination:29.679,descendingNode:109.314,eccentricity:3e-4,revolutions:1.5,duration:"002:44:18.94",name:"Earth orbit insertion",body:"earth",t:"000:11:44.67",h:93.215312},16:{seconds:716.21,altitudeFt:567371,range:1469.052,earthV:24286.1,v:25605,lat:32.5262,geodeticLat:32.6963,lon:-52.53,fpa:.001,heading:88.932,apogee:91.3,perigee:90,periodMinutes:87.85,inclination:32.542,descendingNode:123.123,eccentricity:2e-4,revolutions:1.5,duration:"002:27:32.21",name:"Earth orbit insertion",body:"earth",t:"000:11:56.21",h:93.377257},17:{seconds:712.65,altitudeFt:559348,range:1456.314,earthV:24230.9,v:25603.9,lat:24.5384,geodeticLat:24.6805,lon:-53.8107,fpa:.003,heading:105.021,apogee:90.3,perigee:90,periodMinutes:87.83,inclination:28.526,descendingNode:86.978,eccentricity:0,revolutions:2,duration:"003:06:44.99",name:"Earth orbit insertion",body:"earth",t:"000:11:52.65",h:92.056841,notes:"FPA 0.003 conflicts with Ascent Phase 0.0003."}},hn={source:la,records:ca},V=t=>document.getElementById(t),Xe=V("missionStart"),ut=V("tourStop"),$t=V("tourSource"),q=new Audio;q.id="tourAudio";q.hidden=!0;V("missionTour").append(q);const Qe=document.createElement("label"),_e=document.createElement("input");Qe.style.cssText="align-items:center;gap:7px;min-height:44px;font-size:13px;cursor:pointer";_e.id="allRecordings";_e.type="checkbox";_e.style.cssText="width:18px;height:18px";Qe.append(_e,"All recordings");V("tourMode").after(Qe);let rt=[],un=0,Pt=0;const da=fetch("./sound/radio/index.json").then(t=>t.json()).then(t=>{rt=t.clips||[]}).catch(()=>{});let O=[],X,oe=0,G=!1,ie=!1,wt=0,Nt=0,We=0,Ht,Un,Vn=0,Le=!1;const ha=3.4;function qe(t){oe=ut.selectedIndex=t;const e=O[t];$t.href=e.source,$t.textContent=e.status+" ↗",$t.title=e.title;const n=e.call;if(n){const a=n.get!=null?"GET "+kt(n.get):n.window?"GET "+n.window.map(c=>kt(c)).join("–"):"Postflight",i=e.phase==="After splashdown"?"Archival call after splashdown · trajectory stopped":n.get!=null?"Archival excerpt · approximate cue":n.window?"Archival excerpt · interval only":"Archival debrief · untimed";V("tourInfo").textContent=a+" · "+i+" · "+n.caption}else{const a=e.stamp?e.stamp.replace("T"," "):"T+"+kt(e.t);V("tourInfo").textContent=a+" · "+e.title+(e.note?" · "+e.note:"")+(e.conflict?" · "+e.conflict:"")}}function zn(t){We=Vn=0,Le=!1,qe(t),X?.duration_s&&Ht(O[t].t),G&&O[t].call&&(q.src=O[t].call.file,Bn())}function Bn(){const t=oe,e=X;q.play().catch(()=>{G&&e===X&&t===oe&&(V("tourInfo").textContent+=" · Playback unavailable",Le=!0)})}function On(t){if(!G)return;const e=Math.min(.25,Math.max(0,(t-Nt)/1e3));Nt=t;const n=O[oe],a=O[oe+1];if(n.call&&!Le)q.ended?Le=!0:(q.error||(!q.currentTime||q.readyState<3)&&(Vn+=e)>9)&&(q.pause(),Le=!0,V("tourInfo").textContent+=" · Recording unavailable");else{const i=a?a.t-n.t:0,c=X?.duration_s?n.call?.get!=null?.35:1.6:4.5,o=X?.duration_s?Math.min(ha,Math.log10(1+i)*.7):0;We+=e/(c+o),o&&We*(c+o)>c&&Ht(n.t+i*Math.min(1,(We*(c+o)-c)/o))}if(We>=1){if(q.pause(),!a){je();return}zn(oe+1)}wt=requestAnimationFrame(On)}function je(){cancelAnimationFrame(wt),G=ie=!1,q.pause(),Xe.textContent=X?.id==="a1"?"Play ground record":"Play from start",V("restartTour").hidden=!0}function Wt(t,e=!1){je(),Un(),G=!0,ie=!1,Nt=performance.now(),V("restartTour").hidden=!1,Xe.textContent="Pause tour",e?O[t].call&&!Le&&Bn():zn(t),wt=requestAnimationFrame(On)}function Gn(){Wt(0),X?.duration_s&&window.dispatchEvent(new CustomEvent("profile-launch",{detail:{mission:X}}))}Xe.onclick=()=>{G?(G=!1,ie=!0,q.pause(),cancelAnimationFrame(wt),Xe.textContent="Resume tour"):ie?Wt(oe,!0):Gn()};V("restartTour").onclick=Gn;ut.onchange=()=>Wt(ut.selectedIndex);document.addEventListener("visibilitychange",()=>{G&&document.hidden&&Xe.click()});window.addEventListener("pagehide",je);function Hn(t){if(Pt=t,G||ie||!X?.duration_s)return;let e=0;O.forEach((n,a)=>{!n.call&&n.t<=t+1e-5&&(e=a)}),e!==oe&&qe(e)}function pn(t,e,n,a,i){const c=++un;if(Pt=a,X=t,Ht=e,Un=n,je(),V("missionTour").hidden=!t,window.dispatchEvent(new CustomEvent("profile-selected",{detail:{mission:t}})),!t)return;V("tourOrigin").textContent="Florida · "+t.pad+" · "+(t.launch_vehicle||"Ground test");const o=V("tourLanding");o.hidden=!t.landing,o.href="./worlds.html?m="+t.id.slice(1)+"&view=3",o.textContent=(t.landing?.site||"")+" →",V("tourDescent").hidden=t.id!=="a11";function l(){if(!t||X!==t||G||ie)return;const r=hn.records[t.id.slice(1)],s=r?{seconds:r.seconds,source:hn.source}:i&&t.id!=="a4"?{seconds:i.insertion,entry:i.entry,source:"./early/"+t.id+".json",modeled:!0}:void 0;O=ra(t,s,rt,_e.checked);const d=jn(t,rt).length;Qe.style.display=d?"inline-flex":"none",Qe.lastChild.textContent="All recordings ("+d+")",ut.replaceChildren(...O.map((u,p)=>{const f=u.phase+" · "+u.title+(u.conflict?" · "+u.t+" s · disputed":"");return new Option(p+1+" · "+f,String(p))})),V("tourMode").textContent=t.id==="a1"?"Ground test only":"Simulated path · "+(O.some(u=>u.call)?"Archival audio":"Event highlights"),qe(0),Hn(Pt)}_e.onchange=()=>{const r=O[oe];je(),l();const s=O.findIndex(d=>d.t===r.t&&d.phase===r.phase&&d.title===r.title);s>=0&&qe(s)},l(),rt.length||da.then(()=>{if(X!==t||un!==c)return;if(!G&&!ie)return l();const r=O[oe],s=G,d=ie;G=ie=!1,l(),G=s,ie=d,qe(Math.max(0,O.findIndex(u=>u.t===r.t&&u.phase===r.phase&&u.title===r.title)))})}const W=t=>document.getElementById(t),lt="https://ntrs.nasa.gov/citations/19750013242";let pt,ct,fn;function Wn(t){ct?.close(),ct?.remove();const e=ct=document.createElement("dialog");return e.id="padViewer",e.setAttribute("aria-label",t),e.innerHTML="<header><b>"+m(t)+'</b><button id="closePad" aria-label="Close">×</button></header>',e.onclose=()=>e.remove(),document.body.append(e),W("closePad").onclick=()=>e.close(),e.showModal(),e}const ua=[["1961 · A lunar goal","On May 25, Kennedy asked Congress to commit to landing a person on the Moon and returning safely before the decade ended. Mercury and Gemini supplied experience with crewed flight, endurance and rendezvous.","NASA SP-4205 · Chariots for Apollo","https://history.nasa.gov/SP-4205/cover.html"],["1962 · Rendezvous","NASA chose lunar orbit rendezvous. A small landing vehicle would operate separately, then rejoin the command ship above the Moon. The crew needed to dock successfully before they could come home.","NASA SP-4205","https://history.nasa.gov/SP-4205/cover.html"],["1961–66 · Ground and flight tests","Saturn I flights developed the launch system. Pad Abort and Little Joe II tests exercised escape hardware at White Sands. In 1966, AS-201 and AS-202 tested the spacecraft on suborbital flights. AS-203 studied liquid hydrogen in orbit.","JSC-09423 · Development tests",lt],["1967 · The pad fire","A cabin fire during the AS-204 test at Launch Complex 34 killed Virgil Grissom, Edward White and Roger Chaffee. The investigation led to changes in hatch design, wiring, materials and ground procedures. The flight record resumes at Apollo 4. No flights carried the names Apollo 2 or Apollo 3.","Apollo 204 Review Board · AS-204","https://www.nasa.gov/mission/apollo-1/"],["1967–69 · Qualification","Apollo 4 and 6 tested Saturn V. Apollo 5 flew a lunar module without a crew. Apollo 7 checked the crewed command and service modules. Apollo 8 orbited the Moon. Apollo 9 tested the lunar module in Earth orbit and Apollo 10 rehearsed the approach in lunar orbit.","JSC-09423 · Flight summaries",lt],["1969–72 · Six landings","Apollo 11 and 12 landed in 1969. An oxygen tank failure forced Apollo 13 to return without landing. Apollo 14 reached Fra Mauro. Apollo 15, 16 and 17 took rovers to Hadley–Apennine, Descartes and Taurus–Littrow.","JSC-09423 · Flight summaries",lt],["1973–75 · After Apollo","Command and service modules carried three crews to Skylab. In July 1975 a US Apollo spacecraft docked with a Soviet Soyuz in Earth orbit. The docking project was the final flight of an Apollo spacecraft.","NASA SP-4208 · Living and Working in Space","https://history.nasa.gov/SP-4208/cover.htm"]];async function mn(){const t=Wn("Apollo program");t.classList.add("history"),t.insertAdjacentHTML("beforeend",`<article>
  <p class="strap">VERIFIED · NASA reports</p><h2>From pad tests to Apollo–Soyuz</h2>
  <p>Explore the program by year or jump directly to a mission. Each flight opens at its beginning.</p>
  <nav id="yearLinks"><a href="#a13?elapsed=0" data-flight>Apollo 13 · Flight</a><a href="#a13?elapsed=201293" data-flight>Oxygen tank failure</a><a href="./replay.html#m=13">Apollo 13 audio</a></nav>
  <div id="yearRows"></div>
  ${ua.map(([e,n,a,i])=>`<section><h3>${e}</h3><p>${n}</p><a href="${i}" target="_blank" rel="noopener">${a} ↗</a></section>`).join("")}
  <section><h3>Explore the records</h3><nav><a href="./documents.html">Documents</a><a href="./works.html">Hardware</a><a href="./photos.html">Photographs</a><a href="./science.html">Experiments</a><a href="./rocks.html">Samples</a><a href="https://en.wikipedia.org/wiki/Apollo_program" target="_blank" rel="noopener">Further reading ↗</a></nav></section>
 </article>`),t.addEventListener("click",e=>{e.target.closest("[data-flight]")&&t.close()});try{const{missions:e}=await(fn??=fetch("./mission/data/core.json").then(n=>n.json()));if(!t.open)return;W("yearRows").innerHTML=e.map(n=>`<details ${n.id===pt?.id?"open":""}>
   <summary>${m(n.name)} <small>${m(n.launch_utc?.slice(0,10)||"1967-01-27")}</small></summary>
   <p>${m(n.launch_vehicle)} · ${m(n.pad)}<br>${m(n.crew.map(a=>a.name).join(" · ")||"Uncrewed")}</p>
   <p><small>INFERRED · Mission assessment</small><br>${m(n.thesis.outcome)}</p>
   <nav><a href="#${n.id}?elapsed=0" data-flight>${n.id==="a1"?"Ground test":"Flight path"}</a>
   <a href="#${n.id}?elapsed=0&pad=1" data-flight>Launch pad</a>
   ${n.landing?`<a href="./worlds.html?m=${n.id.slice(1)}&view=3">Surface</a>`:""}
   <a href="${m(n.url)}" target="_blank" rel="noopener">NASA ↗</a></nav>
  </details>`).join("")}catch{fn=void 0}}async function gn(){const t=pt;if(!t)return;const e=t.id==="a1",n=!!t.crew.length&&!e,a=["Earth",...e?["Ground test"]:n?["Launch pad","Access arm","Command module","Liftoff"]:["Launch pad","Liftoff"]],i=Wn(t.name+" · Florida");i.insertAdjacentHTML("beforeend",`<canvas id="padView" aria-label="Illustrative Florida launch site"></canvas>
 <div id="padStatus" role="status">Preparing scene…</div>
 <div id="padInfo">
 <p class="strap">INFERRED · 3D STUDY  /  ${m(t.pad)}  /  ${m(t.launch_vehicle)}</p>
 <h2 id="padTitle"></h2><p id="padNote"></p>
 <div id="padFooter"><button id="padBack">Back</button><button id="padNext" class="go">Continue</button><button hidden id="padPlay">Play all</button></div>
 <a href="${m(t.url)}" target="_blank" rel="noopener">NASA · ${m(t.designation||t.name)} ↗</a>
 <a href="${lt}" target="_blank" rel="noopener">JSC-09423 ↗</a></div>`);let c=0;const o=t.launch_utc?new Date(t.launch_utc).toUTCString().replace("GMT","UTC"):"27 Jan 1967",l=t.pad?.startsWith("LC-39")?"Kennedy Space Center":"Cape Kennedy",r=e?"AS-204 ended during a ground test on 27 January 1967. This view shows the vehicle at rest. No launch occurred.":(t.launch_utc?.slice(0,10)||"")+" · "+(n?t.crew.map(f=>f.name).join(" · "):"Uncrewed flight"),s=W("padNext"),d=W("padBack");function u(f){c=f,d.hidden=!f,W("padTitle").textContent=a[f],W("padNote").textContent=f?f===1?r:f===2&&n?"Cross the access arm to the spacecraft hatch.":f===3?"Command module study · Instrument readings are simulated.":"Illustrative ascent · Continue to the mission clock and documented events.":l+" · "+o+(t?.id==="astp"?" · Soyuz 19 launched from Baikonur 7½ hours earlier.":""),s.textContent=f===a.length-1?e?"Ground record →":"Play mission →":f===2?"Enter capsule →":f===3?"Launch →":a[f+1]+" →"}u(0),s.disabled=!0;const p=()=>{i.close(),W("restartTour").click(),W("missionTour").scrollIntoView({block:"nearest"})};try{let f=function(){k=!1,clearTimeout(A),v.textContent="Play all"},x=function(){if(!k||!i.open)return;const R=a[c]==="Launch pad"?7700:a[c]==="Liftoff"?6800:5600;A=window.setTimeout(C,R)},C=function(){if(i.open){if(c+1>=a.length){p();return}u(c+1),y.show(c),x()}};const{padScene:h}=await Tn(async()=>{const{padScene:R}=await import("./profile-pad-scene-BTsz-GX9.js");return{padScene:R}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),import.meta.url);if(!i.open)return;const y=await h(i.querySelector("canvas"),t);if(!i.open){y.dispose();return}i.addEventListener("close",y.dispose,{once:!0}),W("padStatus").hidden=!0,s.disabled=!1;const v=W("padPlay");v.hidden=!1;let A=0,k=!1;v.onclick=()=>{if(k){f();return}k=!0,v.textContent="Stop auto",u(0),y.show(0),x()};const S=()=>{document.hidden&&f()};document.addEventListener("visibilitychange",S),i.addEventListener("close",()=>{f(),document.removeEventListener("visibilitychange",S)},{once:!0}),s.onclick=()=>{f(),C()},d.onclick=()=>{f(),u(c-1),y.show(c)}}catch(f){if(!i.open)return;console.warn("Pad scene could not load",f),W("padStatus").textContent="3D scene unavailable. Continue to the mission record.",s.disabled=!1,s.textContent="Mission record",s.onclick=p}}window.addEventListener("profile-selected",t=>{if(pt=t.detail.mission,ct?.close(),!pt)return;W("visitPad").onclick=gn,W("historyBook").onclick=mn;const e=new URLSearchParams(location.hash.split("?")[1]||"");e.has("pad")?gn():e.has("program")&&mn()});const H=t=>document.getElementById(t),ft=H("seqEvent"),qn=H("seqTime"),bn=()=>Number(qn.value);let ve,z=[],K=-1,qt=0,Jn;function yn(t,e){if(ve=t,K=-1,qt=0,z=[],qn.value="0",H("moments").hidden=!t?.duration_s,!(!t?.duration_s||!e)){if(Jn=e,z=t.events.filter(n=>n.t!=null&&n.t>=0&&n.t<=t.duration_s).sort((n,a)=>n.t-a.t),!z.length){H("moments").hidden=!0;return}ft.innerHTML=z.map((n,a)=>`<option value="${a}">${m(n.get||Ne(n.t))} · ${m(n.label)}</option>`).join(""),H("seqShare").textContent="Copy time link"}}function Jt(t){const e=z[t];!ve||!e||(Jn(e.t),history.replaceState(null,"","#"+ve.id+"?elapsed="+e.t+"&event="+e.id),Kt(e.t,e.id))}ft.onchange=()=>Jt(ft.selectedIndex);H("rewindEvent").onclick=()=>Jt(K-1);H("advanceEvent").onclick=()=>Jt(K+1);H("seqShare").onclick=async()=>{if(!ve)return;const t=new URL(location.href);t.hash=ve.id+"?elapsed="+Number(qt.toFixed(2));try{await navigator.clipboard.writeText(t.href),H("seqShare").textContent="Link copied"}catch{history.replaceState(null,"",t.href),H("seqShare").textContent="Link in address bar"}};let vn=-1;function Kt(t,e){if(!ve||!z.length)return;qt=t;const n=Math.floor(t+1e-6);if(K>=0&&!e&&n===vn&&z[K].t<=t+1e-6&&(!z[K+1]||z[K+1].t>t+1e-6))return;vn=n,H("seqStamp").textContent="GET "+Ne(Ot(+ve.id.slice(1),n));let a=z.length-1;for(;a>0&&z[a].t>t+1e-6;)a--;if(e&&(a=z.findIndex(o=>o.id===e&&Math.abs(o.t-t)<.01)),a<0&&(a=0),!e&&K>=0&&z[a].t===z[K].t&&(a=K),K===a)return;K=a,ft.selectedIndex=a;const i=z[a],c=H("seqSource");c.href=i.url||ve.url,c.textContent=(i.status||"INFERRED")+" ↗",c.title=i.label+(i.note?" · "+i.note:""),H("rewindEvent").disabled=!a,H("advanceEvent").disabled=a===z.length-1}const Ee=["#9deaff","#ffbb74","#abe6b7","#d9baff"],F=(t,e=1)=>t.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),ue=t=>{const e=Math.round(t*100);return Ne(Math.floor(e/100))+(e%100?"."+String(e%100).padStart(2,"0").replace(/0$/,""):"")},wn=t=>String(t).padStart(2,"0"),dt=t=>F(Math.abs(t[0]),2)+"°"+(t[0]<0?"S":"N")+" · "+F(Math.abs(t[1]),2)+"°"+(t[1]<0?"W":"E"),Y=(t,e)=>`<a href="${m(t)}" target="_blank" rel="noopener">${m(e)} ↗</a>`,$=(t,e)=>`<button class="eJump" data-time="${t}">${m(e)}</button>`,pa=t=>t<0?"−":"+",J=(t,e)=>`<div><strong>${m(t)}</strong><small>${m(e)}</small></div>`,fa={a4:"Launch to recovery",a5:"LM-1 altitude",a6:"Test ellipse",astp:"Apollo altitude"};function Kn(t,e,n=!1){const a=n?bt(t.report.companion,e,new M):$e(t,e,new M);a.applyQuaternion(Dn(t,e,new Cn).invert()).multiplyScalar(1e3);const i=Math.hypot(a.x,a.z),c=1/298.257223563,o=c*(2-c);let l=Math.atan2(a.y,i),r=0;for(let s=0;s<5;s++)r=6378.137/Math.sqrt(1-o*Math.sin(l)**2),l=Math.atan2(a.y+o*r*Math.sin(l),i);return[l*180/Math.PI,Math.atan2(-a.z,a.x)*180/Math.PI,i/Math.cos(l)-r]}function ma(t){const{id:e,span:n}=t,a=t.report.early,i=a.model,c=[0,n[1]],o=[],l=Array.from({length:e==="astp"?2901:601},(r,s)=>{const d=n[1]*s/(e==="astp"?2900:600);return[d,Math.max(0,Kn(t,d)[2])]});if(o.push({key:"coast",title:fa[e],unit:"km",rows:l,range:c,note:"INFERRED · Height above the WGS 84 ellipsoid at evenly spaced model times. The vertical scale varies with this flight."}),e==="a4"){const r=[29968.54,30726],s=(d,u,p=1)=>d.filter(f=>f[u]!=null).map(f=>[f[0],f[u]*p]);o.push({key:"skip",title:"Entry",unit:"km",rows:[...s(i.heating,1,3048e-7),...s(i.grid.filter(d=>d[0]>30520),3,.3048)],range:r,note:"DERIVED · The capsule descends to about 56 km, rises to 74 km under lift, then falls again. Ried et al., table I and Hillje, figure 7a. The table’s anomalous 28,970 s row is omitted."},{key:"load",title:"Deceleration",unit:"g",rows:i.load,range:r,places:2,color:Ee[1],rule:[.2,"0.2 g"],note:"DERIVED · Read from NASA figure 7c. VERIFIED · During UPCONTROL the load stayed above the 0.2 g threshold, so guidance bypassed KEPLER and went to final entry. TN D-5399, pp. 6–7."},{key:"heat",title:"Heating",unit:"Btu/ft²·s",rows:s(i.heating,6),range:[29968,30520],color:"#ff9868",note:"DERIVED · Calculated cold-wall convective heat flux at S/R = 0.732. This is a local flux, distinct from capsule temperature. Ried et al., TM X-58091, table I."},{key:"pressure",title:"Dynamic pressure",unit:"kPa",rows:s(i.heating,7,.001),range:[3e4,30520],places:2,color:Ee[2],note:"DERIVED · q = ½ρV², with relative speed in m/s and calculated free-stream density in kg/m³. A different quantity, stagnation pressure, was measured at the shield."},{key:"relative",title:"Relative speed",unit:"km/s",rows:s(i.heating,2,3048e-7),range:[29968,30520],places:3,color:Ee[3],note:"DERIVED · Speed relative to the rotating Earth. Near entry the two reference frames differ by about 0.4 km/s. See table I in TM X-58091 and figure 7b in TN D-5399."},{key:"mach",title:"Mach",unit:"M",rows:s(i.mass,1),range:[29968.54,30680],note:"VERIFIED · Sixteen printed values from table II. DERIVED · The first weight and mass columns imply a different conversion than 32.174 ft/s². Both printed values are preserved, including this discrepancy."})}else if(e==="a5"){const r=t.report.companion;o.push({key:"stage",title:"Separation",unit:"km",range:[r.t[0],n[1]],color:Ee[1],rows:r.t.map(s=>[s,$e(t,s,new M).distanceTo(bt(r,s,new M))*1e3]),note:"INFERRED · Straight-line distance between the two modeled stages. Burn directions, orbital phase and separation rate are uncertain."})}else if(e==="a6"){const r=i.photos.filter(s=>s.residual!=null);for(const[s,d,u,p]of[["west","Atlantic to Africa",850,1053],["east","North America",1430,1486]]){const f=r.filter(x=>+x.id.split("-")[2]>=u&&+x.id.split("-")[2]<=p).map(x=>[x.t,x.residual]);o.push({key:s,title:d,unit:"km",range:[f[0][0],f.at(-1)[0]],rows:f,color:Ee[1],note:"DERIVED · Ground separation at the fitted exposure time for catalog scenes. JSC coordinates are often rounded to half a degree. The curve joins discrete observations."})}}else{const r=i.photos.filter(s=>s.place).map(s=>[s.t,s.missKm]);o.push({key:"cities",title:"Sight lines",unit:"km",range:[r[0][0],r.at(-1)[0]],rows:r,color:Ee[1],note:"DERIVED · From the estimated subpoint to one named city or nearby settlement. A city can be near the edge of the frame. City coordinates come from GeoNames."})}return o}function ga(t){const{range:[e,n],rows:a,rule:i}=t,c=d=>1e3*(d-e)/(n-e),o=Math.max(...a.map(d=>d[1]))*1.07||1,l=d=>189-d*180/o,r=a.map(([d,u],p)=>(p?"L":"M")+c(d).toFixed(2)+" "+l(u).toFixed(2)).join(""),s=t.color||Ee[0];return`<div class="eScale"><span>${F(o,t.places??(o<100?1:0))} ${t.unit}</span><span>${i?i[1]+" threshold":""}</span></div>
 <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="eFade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${s}" stop-opacity=".32"/><stop offset="1" stop-color="${s}" stop-opacity=".025"/></linearGradient></defs>
 <path d="M0 9H1000M0 54H1000M0 99H1000M0 144H1000M0 189H1000M250 9V189M500 9V189M750 9V189" fill="none" stroke="#304254" stroke-width="1"/>
 <path d="${r}L${c(a.at(-1)[0])} 189L${c(a[0][0])} 189Z" fill="url(#eFade)"/>
 <path d="${r}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke" fill="none"/>
 ${a.length<=135?a.map(([d,u])=>`<path d="M${c(d)} ${l(u)}h.01" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke="${s}" stroke-width="5"/>`).join(""):""}
 ${i?`<path d="M0 ${l(i[0])}h1000" stroke="#ffb888" stroke-dasharray="9 5" stroke-width="1.5"/>`:""}
 <path id="eMarker" d="M0 0V200" stroke="#fff" vector-effect="non-scaling-stroke" stroke-width="1.5"/>
 </svg>
 <input id="eRange" type="range" min="${e}" max="${n}" step="any" aria-label="Scrub ${m(t.title)} by elapsed time">
 <div class="eScale"><span>${ue(e)}</span><span>GET</span><span>${ue(n)}</span></div>`}function ba(t){const e=t.model.stats;switch(t.id){case"a4":return`<div class="eNumbers">${J("36,545 ft/s","Inertial speed at entry")+J("−6.93°","Inertial flight angle")+J("214 Btu/ft²·s","Peak tabulated heat flux")}</div>
 <p><b>VERIFIED</b> · NASA timed entry at 29,968.54 seconds. <b>DERIVED</b> · The guidance system sent the capsule through two peaks of deceleration. The tabulated convective heat flux peaks five seconds before the first peak g time in table I.</p>
 <div class="eButtons">${$(20809.5,"Apogee")+$(29968.54,"Entry")+$(30040,"Heating peak")+$(30045,"First peak g")+$(30253,"Final entry")+$(30431,"Second peak g")+$(30725.8,"Main chutes")}</div>`;case"a5":return`<div class="eNumbers">${J("LM-1","Uncrewed flight")+J("4 s","First descent burn")+J("383 s","Second ascent burn")}</div>
 <p><b>INFERRED</b> · Follow the test vehicle to staging. The amber marker follows the discarded descent stage. The other path continues with the ascent stage, through a final braking impulse. No crew or command module flew.</p>
 <div class="eButtons">${$(3230,"LM separation")+$(14382,"Short burn")+$(22334,"Stage")+$(e.apogee,"Modeled apogee")+$(27853,"Final burn")}</div>`;case"a6":return`<div class="eNumbers">${J("132","Distinct frame records")+J("8.62 s","Fitted frame interval")+J(e.median+" km","Median for 85 checks")}</div>
 <p><b>INFERRED</b> · A continuous frame sequence traces Africa and North America. The analysis compares 127 published scene locations with seven detailed JSC captions. Two of those captions refer to frames already in the location list.</p>
 <div class="eButtons">${$(125,"Pogo")+$(413,"Engine loss")+$(6928.4,"Senegal")+$(11221.1,"Gulf of California")+$(11614,"Failed restart")+$(e.trajectory.apogee,"Apogee")+$(34709,"Entry")}</div>`;default:return`<div class="eNumbers">${J("7 h 30 m","Launch offset")+J("44:19:09","Apollo clock at docking")+J("19 of 20","Caption clocks agree")}</div>
 <p><b>DERIVED</b> · Subtract 7½ hours from the report’s Soyuz clock to obtain the Apollo clock. <b>INFERRED</b> · The amber marker shows Soyuz approaching the same orbit. The markers merge at globe scale before contact. This view cannot resolve the final meters.</p>
 <div class="eButtons">${$(158160,"Braking")+$(159549,"First capture")+$(170820,"Hatch opens")+$(317600,"Undocking")+$(319419,"Redock")+$(329772,"Final separation")+$(781740,"Entry")}</div>`}}function ya(t){const{stats:e}=t.model;return t.id==="a4"?`<details class="eReport"><summary>NASA report · 12 scanned pages</summary>
  <p><b>VERIFIED</b> · NASA TN D-5399, PDF page numbers. US government work. Charts are turned for reading. Open a sheet to enlarge. <a href="./documents.html#id=NASA_TN_D_5399&amp;page=31">Read all 81 pages →</a></p>
  <div class="eProof">${[[31,"Entry clock"],[32,"Mass and Mach"],[34,"Launch"],[35,"Injection"],[36,"Entry sequence"],[43,"Ground track"],[44,"Speed and angles"],[45,"Acceleration"],[13,"Mission"],[14,"Entry control"],[15,"Guidance"],[23,"Final entry"]].map(([a,i])=>`<a href="./early/d5399-${a}.webp" target="_blank" rel="noopener">
  <img loading="lazy" src="./early/d5399-${a}.webp" alt=""><small>${a} · ${i}</small></a>`).join("")}</div></details>
  <details><summary>Entry computer, mass and pressure</summary>
  <p><b>VERIFIED</b> · Table I uses a separate guidance computer clock where marked. Program 66 was bypassed. The prose on printed p. 15 gives approximately 30,263 s for final entry, while the table gives 30,253 s.</p>
  <div class="eList">${t.model.events.map(([a,i,c,o])=>$(a,ue(a)+" · "+i+(c?" · P"+c:"")+(o?" · AGC time":""))).join("")}</div>
  <p><b>VERIFIED</b> · Table II retains the printed weights and masses. The entry row gives 369.7 slugs and 11,959 lb. <b>DERIVED</b> · Multiplication by 32.174 ft/s² gives about 11,895 lbf. The discrepancy remains open.</p>
  <table><thead><tr><th>GET · s</th><th>Mach</th><th>Slugs</th><th>lb</th></tr></thead>
  <tbody>${t.model.mass.map(([a,i,,,c,o])=>`<tr><td>${$(a,String(a))}</td><td>${i}</td><td>${c}</td><td>${F(o,0)}</td></tr>`).join("")}</tbody></table>
  <p><b>DERIVED</b> · A separate transcription gives 44 retained TM X-58091 samples. At 30,044 s, ρ = 3.44 × 10⁻⁵ lbm/ft³ and V = 31,280 ft/s give q ≈ 25.04 kPa. The measured stagnation pressure is 7.25 psia. The original heating PDF was unavailable for a fresh reading.</p></details>
  <details><summary>Model and checks · Height, heading and two burns</summary>
  <p><b>INFERRED</b> · A turning launch plane meets a parking orbit, then a two-body coast through the reported 9,769 nmi apogee. Restart and the short first SPS burn share one model impulse at ${F(e.t1)} s. The second burn uses ${F(e.t2,0)} s. Impulses approximate the maneuver and do not replace ignition times.</p>
  <p><b>DERIVED</b> · Propagating backward from entry gives a ${e.inc}° coast and a formal perigee ${Math.abs(e.peri)} km below a 6,374 km reference radius. This is the unflown continuation of an Earth-intersecting ellipse. Varying the last impulse by ±60 s and azimuth between 67° and 68° gives the photo sensitivity values.</p>
  <p><b>DERIVED</b> · Relative heading and speed are integrated on WGS 84, starting from the first map point. Across 20 other points read from figure 7a the median miss is ${e.groundMedianKm} km, maximum ${e.groundMaxKm} km. Across ${e.heightN} height checks the median difference is ${e.heightMedianFt} ft. The sources share underlying trajectory data. Splashdown drift after 30,700 s is interpolated.</p>
  <p><b>VERIFIED</b> · Figure 1b shows 03:11:26.6 for restart. The reading 03:31:26.6 in the text extraction is wrong.</p></details>`:t.id==="a5"?`<details open><summary>Flight test · From the pad to staging</summary>
 <p><b>VERIFIED</b> · NASA SP-4206, chapter 11, describes AS-204’s reuse for the uncrewed lunar module and confirms successful separation. <b>INFERRED</b> · The first descent burn stopped early when measured acceleration lagged behind guidance expectations. Mission control switched to a backup test sequence.</p>
 <table><thead><tr><th>GCAT</th><th>Vehicle</th><th>Orbit · km</th></tr></thead><tbody>
 <tr><td>S03108</td><td>S-IVB</td><td>162 × 214</td></tr><tr><td>S03107</td><td>Descent</td><td>167 × 336</td></tr><tr><td>S03106</td><td>Ascent</td><td>171 × 980</td></tr></tbody></table>
 <p><b>INFERRED</b> · The descent orbit uses the UN registration reproduced in GCAT. A later catalog gives 169 × 338 km. Different epochs and missing orientation angles make a unique track impossible. The ascent model uses the listed −620 × 222 km disposal ellipse from the middle of the last reported 383 s burn. The chosen plane stays at 31.6°. The mission clock stops before a modeled impact.</p>
 <p>${Y(t.sources[8].url,"UN registration in GCAT")} · ${Y(t.sources[7].url,"SP-4206, chapter 11")}</p></details>`:t.id==="a6"?`<details><summary>Photo clocks and ground-track checks</summary>
 <p><b>INFERRED</b> · 42 scene centers constrain a low Earth orbit with Earth’s oblateness included to first order. Its fitted inclination is ${F(e.orbit[1],3)}°. The nominal frame interval is ${F(e.orbit[7],3)} seconds. Five caption heights constrain the altitude. The two caption clocks for 1436 and 1485 set the sequence time. The orbit also uses a weak prior from a secondary parking-orbit account.</p>
 <p><b>DERIVED</b> · At the fitted times the other 85 scene positions miss by a median ${e.median} km, 95th percentile ${e.p95} km, maximum ${e.maxKm} km. For the seven detailed targets, reading the last two digits as arcminutes lowers the median nearest-pass miss from ${e.crossDecimal} km to ${e.crossMinutes} km. The catalog values remain available. A center of view can differ from the point below the spacecraft.</p>
 <p><b>INFERRED</b> · The first printing for frame 938 dates it April 6. Flight records give April 4. Its elapsed time and that of 1462 are several minutes or more than a minute earlier than the fitted sequence. The alternate fit uses the April 12 S-IVB catalog orbit as a prior. Its change in position is one sensitivity test.</p></details>
 <details><summary>Two estimates of apogee</summary>
 <p><b>INFERRED</b> · After the failed S-IVB restart a single equivalent service engine impulse at ${F(e.injection)} s puts the modeled capsule on a 33 × 22,209 km ellipse and meets a provisional 34,709 s entry time. The 442 s and 422 s burn durations conflict. SP-4206 mentions multiple firings. The source for the individual ignition times still needs confirmation.</p>
 <p><b>DERIVED</b> · Substituting GCAT’s 22,533 km apogee at the same impulse time gives a 400,000 ft crossing ${F(e.branch.entry-e.trajectory.entry)} s later. Entry speed changes from ${F(e.trajectory.entryFps,0)} to ${F(e.branch.entryFps,0)} ft/s. Descent to the Pacific uses a schematic curve.</p></details>`:`<details open><summary>Solo science in Earth orbit</summary>
 ${ii()}</details>
 <details><summary>Rendezvous and reentry clock conversion</summary>
 <p><b>DERIVED</b> · First docking was at 16:09:09 UTC on 17 July. Both columns are elapsed time. Select an Apollo time to jump there. The descent transcription ends 24 s after the rounded catalog duration.</p>
 <table><thead><tr><th>Event</th><th>Apollo</th><th>Soyuz</th></tr></thead><tbody>
 ${e.events.map(([n,a])=>`<tr><td>${m(a)}</td><td>${n<=t.span[1]?$(n,ue(n)):ue(n)}</td><td>${ue(n+27e3)}</td></tr>`).join("")}</tbody></table>
 <p><b>INFERRED</b> · The 8 s between retraction and latch closure is a working interpretation. The transcribed report gives about 0.25 m/s closing speed at contact. Captions for 053 and 056 place the spacecraft 10 m and 9 m apart earlier. The estimated orbital paths do not resolve these ranges. ${Y(t.sources[7].url,"Report excerpts")}</p></details>
 <details><summary>Photo positions, staging and uncertainty</summary>
 <p><b>INFERRED</b> · Five terrestrial landmarks constrain three mean angular rates, a node correction and a launch direction. Five other locations are checks. Earth’s oblateness enters the mean orbit rates. The displayed altitude follows separate catalog and caption controls. The plotted ground points are approximate and can diverge by thousands of kilometers. A named city or nearby town is a broad location reference. The ground point directly below the camera can be far away.</p>
 <p><b>DERIVED</b> · A Baikonur orbit with effective mean altitude ${e.soyuzKm} km can reach the same phase, with a ${e.nodeError}° correction to its node. The model stops plotting a separate Soyuz at first docking. The two undockings are timeline events. The last Apollo descent interpolates a report transcription and the catalog splashdown.</p>
 <p><b>INFERRED</b> · AST-27-2341 prints an invalid GMT hour of 31. The separate elapsed reading is retained. AST-13-797 has a semicolon between the hour and minute. Reading it as a separator reconciles its clocks.</p></details>`}function va(t,e){const n=t.t??t.get,a=t.target||t.dm||t.place?.slice(2),i=t.place?Y("https://www.geonames.org/"+t.place[0]+"/",t.place[1]):a?"Catalog scene":"",c=e.id==="a4"?`Caption ${F(t.height,0)} km · model ${F(t.computed)} km`:t.name||t.id,o=e.id!=="a6"||t.thumb,l=o?`<a class="ePreview" href="./photos.html#id=${m(t.id)}"><img src="./mission/thumbs/${m(t.id)}.webp" alt="Open ${m(t.id)} photograph"></a>`:"";let r="";if(e.id==="a4"){const d=t.computed-t.height;r=`<p><b>DERIVED</b> · Model minus caption ${pa(d)}${F(Math.abs(d))} km. Alternative geometry moves this point by up to ${t.uncertainty} km. The caption places the exposure within about a minute. SO-368 Ektachrome · 76 mm lens.</p>`+(t.id.endsWith("200")?`<p>${Y(e.sources[11].url,"Another caption")} gives 9,060 nmi. The linked catalog uses 9,042 nmi.</p>`:t.id.endsWith("580")?"<p>The caption mentions 1969. The mission is dated 1967.</p>":"")}else e.id==="a6"?(t.printed&&(r=`<p><b>INFERRED</b> · Printed ${dt(t.printed)}. Reading the final digits as minutes gives ${dt(t.dm)}. Closest pass misses ${t.decimalMiss} km and ${t.dmMiss} km respectively.</p>
    <p>Caption ${t.altMi} mi · model ${F(t.altitude)} km. Alternate model moves the spacecraft ${t.alternativeShift} km at this time.</p>`),t.clock!=null&&(r+=`<p><b>DERIVED</b> · ${Y(e.sources[8].url+"#L"+t.line,"Caption clock")} ${Ne(t.clock)}. The sequence places it ${F(Math.abs(n-t.clock))} s ${n>t.clock?"later":"earlier"}. ${$(t.clock,"Use caption")}</p>`),t.catalog&&(r+=`<p><b>DERIVED</b> · ${m(t.feature||"")} · ${t.cloud}% cloud. ${t.check==="held"?"Held out of location fit":"Used for location fit"} · ${t.residual} km at sequence time, ${t.offset} km at closest approach.</p>`)):(r=`<p><b>DERIVED</b> · Revolution ${t.rev}. GMT ${t.day}:${wn(t.hour)}${t.separator?";":":"}${wn(t.minute)} · ${t.match?"agrees with GET":"invalid GMT hour, using GET"}. Caption altitude ${t.altitude} km. Model ${t.computed} km.</p>`,t.place&&(r+=`<p><b>INFERRED</b> · ${t.check==="held"?"Held-out location":"Location used in fit"}. The reference town is ${F(t.missKm,0)} km from the modeled subpoint. The closest local pass is ${t.minimumKm} km away, ${Math.abs(t.offset)} s ${t.offset<0?"earlier":"later"}.</p>`),t.distance&&(r+=`<p>The caption gives ${t.distance} m of separation. This reading has no independent range check here.</p>`));const s=t.url?Y(t.url,"NASA caption"):Y(e.sources[9].url+"#L"+(t.catalog+1),"JSC index row");return`${l}<div><h4>${m(c)}</h4>${a?`<p>${i} · ${dt(a)}</p>`:""}${r}
 <div class="eButtons">${$(n,(e.id==="a6"?"Fit ":"GET ")+ue(n))}${s}${o||e.id==="a6"?`<a href="./photos.html#id=${m(t.id)}">Photo record →</a>`:`<a href="https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=AS06&amp;roll=2&amp;frame=${t.id.split("-").at(-1)}" target="_blank" rel="noopener">JSC lookup ↗</a>`}</div></div>`}function wa(t,e,n,a,i){const c=n.report.early,o=c.model.photos,l=ma(n),r=l.find(g=>g.key===i.get("trace")),s=o.findIndex(g=>g.id===i.get("frame")||g.id===i.get("photo"));let d=s<0?e.id==="a6"?o.findIndex(g=>g.id.endsWith("938")):0:s,u=0,p=r||(e.id==="a4"&&i.get("report")==="on"&&s<0&&(!i.has("elapsed")||Number(i.get("elapsed"))>=29968.54)?l[1]:l[0]);t.hidden=!1,t.innerHTML=`<div class="eTop"><div><small>INFERRED · FLIGHT STUDY</small><h3>${_n[e.id]}</h3></div>
 <a href="./early/${e.id}.json" download>Data ↓</a></div>
 <div class="eColumns">
 <div class="ePanel">
 <div class="eTools"><select id="eVariable" aria-label="Quantity to plot">${l.map(g=>`<option value="${g.key}">${g.title}</option>`).join("")}</select><output id="eValue"></output></div>
 <div id="eChart"></div>
 <p class="eLegend" id="eLegend"></p>
 <div class="eTools"><button id="eFocus">Show interval</button><button id="eReturn">View in 3D ↑</button></div>
 </div>
 <div class="eSummary">${ba(c)}</div>
 </div>
 <section class="ePanel eReader" ${o.length?"":"hidden"} aria-label="Photograph checks">
 <div class="eTools"><h4>${o.length} frame checks</h4><span id="eTarget"></span></div>
 <div class="eChoose"><button id="ePrev" aria-label="Previous catalog scene">←</button><select id="ePhoto" aria-label="Select a frame for comparison">${o.map((g,D)=>`<option value="${D}">${m(g.id)}${g.name?" · "+m(g.name):""}</option>`).join("")}</select><button id="eNext" aria-label="Next catalog scene">→</button></div>
 <div class="eDetail" id="eDetail"></div></section>
 ${ya(c)}
 <details><summary>Sources, rights and model files</summary>
 <p><b>INFERRED</b> · Motion between reported controls is approximate. The estimates give mission context. They cannot establish exact shutter times, lens pose or relative range.</p>
 <p><b>DERIVED</b> · J2000 vectors in kilometers with seconds since Apollo launch. Earth orientation from IERS, Earth–Moon geometry from JPL DE421. Maximum sampled midpoint change after compression is ${F(Math.max(...c.knots.map(g=>g.maxKm))*1e3)} m. This checks the file representation only.</p>
 <p>Orbital elements adapted from ${Y("https://planet4589.org/space/gcat/","Jonathan McDowell, GCAT")}, ${Y("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}. Open sources individually for their terms. External catalog records are links.</p>
 <ul>${c.sources.map(g=>`<li>${Y(g.url,g.title)} <small>${g.label} · ${m(g.confidence)} · ${m(g.rights)}</small></li>`).join("")}</ul>
 <a href="./early/${e.id}.bin" download>Orbit vectors ↓</a> <code>SHA-256 ${c.hash}</code>
 ${c.model.reportSHA?`<code>TN D-5399 PDF · SHA-256 ${c.model.reportSHA}</code>`:""}
 </details>`;const f=g=>t.querySelector("#"+g),x=f("eVariable"),C=f("ePhoto"),h=f("eValue");let y,v,A=-1;function k(g,D=!1){if(u=g,!D&&A>=0&&Math.abs(A-g)<.09)return;A=g;const[N,ee]=p.range,ni=he((g-N)/(ee-N),0,1);y.setAttribute("transform","translate("+1e3*ni+" 0)"),y.style.visibility=g>=N-.01&&g<=ee+.01?"visible":"hidden",v.value=String(he(g,N,ee));const Ce=p.rows;let ze=0,Be=Ce.length-1;for(;Be-ze>1;){const Et=ze+Be>>1;g>=Ce[Et][0]?ze=Et:Be=Et}const nn=g-Ce[ze][0]<=Ce[Be][0]-g?Ce[ze]:Ce[Be],an=F(nn[1],p.places??1)+" "+p.unit,xt=g>=N-.01&&g<=ee+.01;h.textContent=xt?an+" · "+ue(nn[0]):"Outside interval",v.setAttribute("aria-valuetext",ue(he(g,N,ee))+(xt?" · nearest sample "+an:"")),f("eFocus").textContent=xt?"Restart interval":"Show interval"}function S(g=!1){const D=new URLSearchParams({elapsed:String(Number(u.toFixed(2))),trace:p.key,report:"on"});g&&o[d]&&D.set("frame",o[d].id),history.replaceState(null,"","#"+e.id+"?"+D)}function R(){f("eChart").innerHTML=ga(p),y=t.querySelector("#eMarker"),v=f("eRange"),x.value=p.key,v.oninput=()=>a(Number(v.value)),v.onchange=()=>S(),f("eLegend").textContent=p.note+" Readout follows the nearest sample.",k(u,!0)}function re(g,D){if(!o.length)return;d=he(g,0,o.length-1),C.selectedIndex=d;const N=o[d],ee=N.t??N.get;f("eDetail").innerHTML=va(N,c),f("eTarget").textContent="Modeled subpoint · "+dt(Kn(n,ee)),f("ePrev").disabled=!d,f("eNext").disabled=d===o.length-1,D&&((ee<p.range[0]||ee>p.range[1])&&(p=l[0],R()),a(ee),S(!0))}return x.onchange=()=>{p=l.find(g=>g.key===x.value),R(),(u<p.range[0]||u>p.range[1])&&a(p.rows[0][0]),S()},C.onchange=()=>re(C.selectedIndex,!0),f("ePrev").onclick=()=>re(d-1,!0),f("eNext").onclick=()=>re(d+1,!0),f("eFocus").onclick=()=>{a(p.rows[0][0]),S()},f("eReturn").onclick=()=>{const g=document.getElementById("sky");g.scrollIntoView({block:"center"}),g.focus({preventScroll:!0})},t.onclick=g=>{const D=g.target.closest("[data-time]");if(!D)return;const N=Number(D.dataset.time);c.id==="a4"&&N>=29968.54&&(N>p.range[1]||N<p.range[0]||p.key==="coast")&&(p=l[1],R()),(N<p.range[0]||N>p.range[1])&&(p=l[0],R()),a(N),S(!!D.closest(".eDetail"))},R(),re(d,!1),g=>k(g)}const Ge=384;function Sa(){const t=new Float32Array((Ge+1)*3),e=new M,n=new M;let a=0,i=0,c=-1e6,o;const l={line:t,lo:a,hi:i,cursor:0,update(r,s,d=!1){const u=d||r!==o||Math.abs(s-c)>75||s<a||s>i;if(u){const p=r.report.phase,f=Math.min(p.restart-80,Math.max(p.insertion+80,s));$e(r,f+.5,e),$e(r,f-.5,n).sub(e);const x=398600.4418,C=1/(2/($e(r,f,e).length()*1e3)-n.lengthSq()*1e6/x),h=Math.max(4400,Math.min(8400,Math.PI*2*Math.sqrt(C**3/x)||5400)),y=r.span[1];a=Math.max(0,Math.min(y-h,s-h*.5)),i=Math.min(y,a+h);for(let v=0;v<=Ge;v++)$e(r,a+(i-a)*v/Ge,e).toArray(t,v*3);c=s,o=r,l.lo=a,l.hi=i}return l.cursor=Math.max(0,Math.min(Ge,Math.floor(Ge*(s-a)/(i-a)))),u}};return l}const Sn=new yt,nt=new M;class Xn extends bi{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new sn(e,3)),this.setAttribute("uv",new sn(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,a=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),a.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new Lt(n,6,1);this.setAttribute("instanceStart",new Ie(i,3,0)),this.setAttribute("instanceEnd",new Ie(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceColorStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new Lt(n,6,1);this.setAttribute("instanceColorStart",new Ie(i,3,0)),this.setAttribute("instanceColorEnd",new Ie(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new yi(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Sn.setFromBufferAttribute(n),this.boundingBox.union(Sn))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let i=0;for(let c=0,o=e.count;c<o;c++)nt.fromBufferAttribute(e,c),i=Math.max(i,a.distanceToSquared(nt)),nt.fromBufferAttribute(n,c),i=Math.max(i,a.distanceToSquared(nt));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new wi},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};st.line={uniforms:Rn.merge([ot.common,ot.fog,ot.line]),vertexShader:`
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
		`};class Xt extends vi{constructor(e){super({type:"LineMaterial",uniforms:Rn.clone(st.line.uniforms),vertexShader:st.line.vertexShader,fragmentShader:st.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const At=new Ze,xn=new M,En=new M,_=new Ze,j=new Ze,te=new Ze,Mt=new M,Tt=new Ft,U=new Si,kn=new M,it=new yt,at=new In,ne=new Ze;let ae,Me;function $n(t,e,n){return ne.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ne.multiplyScalar(1/ne.w),ne.x=Me/n.width,ne.y=Me/n.height,ne.applyMatrix4(t.projectionMatrixInverse),ne.multiplyScalar(1/ne.w),Math.abs(Math.max(ne.x,ne.y))}function xa(t,e){const n=t.matrixWorld,a=t.geometry,i=a.attributes.instanceStart,c=a.attributes.instanceEnd,o=Math.min(a.instanceCount,i.count);for(let l=0,r=o;l<r;l++){U.start.fromBufferAttribute(i,l),U.end.fromBufferAttribute(c,l),U.applyMatrix4(n);const s=new M,d=new M;ae.distanceSqToSegment(U.start,U.end,d,s),d.distanceTo(s)<Me*.5&&e.push({point:d,pointOnLine:s,distance:ae.origin.distanceTo(d),object:t,face:null,faceIndex:l,uv:null,uv1:null})}}function Ea(t,e,n){const a=e.projectionMatrix,c=t.material.resolution,o=t.matrixWorld,l=t.geometry,r=l.attributes.instanceStart,s=l.attributes.instanceEnd,d=Math.min(l.instanceCount,r.count),u=-e.near;ae.at(1,te),te.w=1,te.applyMatrix4(e.matrixWorldInverse),te.applyMatrix4(a),te.multiplyScalar(1/te.w),te.x*=c.x/2,te.y*=c.y/2,te.z=0,Mt.copy(te),Tt.multiplyMatrices(e.matrixWorldInverse,o);for(let p=0,f=d;p<f;p++){if(_.fromBufferAttribute(r,p),j.fromBufferAttribute(s,p),_.w=1,j.w=1,_.applyMatrix4(Tt),j.applyMatrix4(Tt),_.z>u&&j.z>u)continue;if(_.z>u){const A=_.z-j.z,k=(_.z-u)/A;_.lerp(j,k)}else if(j.z>u){const A=j.z-_.z,k=(j.z-u)/A;j.lerp(_,k)}_.applyMatrix4(a),j.applyMatrix4(a),_.multiplyScalar(1/_.w),j.multiplyScalar(1/j.w),_.x*=c.x/2,_.y*=c.y/2,j.x*=c.x/2,j.y*=c.y/2,U.start.copy(_),U.start.z=0,U.end.copy(j),U.end.z=0;const C=U.closestPointToPointParameter(Mt,!0);U.at(C,kn);const h=xi.lerp(_.z,j.z,C),y=h>=-1&&h<=1,v=Mt.distanceTo(kn)<Me*.5;if(y&&v){U.start.fromBufferAttribute(r,p),U.end.fromBufferAttribute(s,p),U.start.applyMatrix4(o),U.end.applyMatrix4(o);const A=new M,k=new M;ae.distanceSqToSegment(U.start,U.end,k,A),n.push({point:k,pointOnLine:A,distance:ae.origin.distanceTo(k),object:t,face:null,faceIndex:p,uv:null,uv1:null})}}}class ka extends vt{constructor(e=new Xn,n=new Xt({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,a=e.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let o=0,l=0,r=n.count;o<r;o++,l+=2)xn.fromBufferAttribute(n,o),En.fromBufferAttribute(a,o),i[l]=l===0?0:i[l-1],i[l+1]=i[l]+xn.distanceTo(En);const c=e.attributes.instanceDistanceStart;if(c!==void 0&&c.count===n.count)c.data.array=i,c.data.needsUpdate=!0;else{const o=new Lt(i,2,1);e.setAttribute("instanceDistanceStart",new Ie(o,1,0)),e.setAttribute("instanceDistanceEnd",new Ie(o,1,1))}return this}raycast(e,n){const a=this.material.worldUnits,i=e.camera;if(i===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const c=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ae=e.ray;const o=this.matrixWorld,l=this.geometry,r=this.material;Me=r.linewidth+c,l.boundingSphere===null&&l.computeBoundingSphere(),at.copy(l.boundingSphere).applyMatrix4(o);let s;if(a)s=Me*.5;else{const u=Math.max(i.near,at.distanceToPoint(ae.origin));s=$n(i,u,r.resolution)}if(at.radius+=s,ae.intersectsSphere(at)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),it.copy(l.boundingBox).applyMatrix4(o);let d;if(a)d=Me*.5;else{const u=Math.max(i.near,it.distanceToPoint(ae.origin));d=$n(i,u,r.resolution)}it.expandByScalar(d),ae.intersectsBox(it)!==!1&&(a?xa(this,n):Ea(this,i,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(At),this.material.uniforms.resolution.value.set(At.z,At.w))}}class Qn extends Xn{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setPositions(a),this}setColors(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setColors(a),this}setFromPoints(e){const n=e.length-1,a=new Float32Array(6*n);for(let i=0;i<n;i++)a[6*i]=e[i].x,a[6*i+1]=e[i].y,a[6*i+2]=e[i].z||0,a[6*i+3]=e[i+1].x,a[6*i+4]=e[i+1].y,a[6*i+5]=e[i+1].z||0;return super.setPositions(a),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}class $a extends ka{constructor(e=new Qn,n=new Xt({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}let An;const Aa=()=>An??=Promise.all([Qi(),Nn("photos.json").then(ea)]).catch(t=>{throw An=void 0,t}),E=t=>document.getElementById(t);class Ma{constructor(e,n,a){this.cam=e,this.sky=n,this.pause=a;const i=E("frameFilter");for(const[l,r]of Object.entries({sequences:"Film sequences",fits:"Earth • camera studies",route:"Crew routes",passes:"Earth orbit · viewing passes",leo:"Earth orbit · caption times",disc8:"A8 Earth limb tests",roll8:"A8 magazine 16/A",camera:"Camera views",map:"Lunar centers",workbook:"A11 workbook",index16:"A16 provisional index",sight16:"A16 sightlines",limb16:"A16 limb conflicts",jsc:"A17 JSC index",crew:"Photographer leads",inventory:"Dimensions",media:"NASA records",review:"Discrepancies"}))i.add(new Option(r,l));E("rollPanel").querySelector("details")?.insertAdjacentHTML("beforeend"," "+cn("frame-coverage.json","Timing coverage")+" "+cn("frame-evidence.json","Time comparisons and JSC index")+' <a href="./flight-index16.json" target="_blank" rel="noopener">Apollo 16 time and sightline tests →</a>'),E("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),E("scanPanel").replaceChildren()};let o=[0,0];n.addEventListener("pointerdown",l=>o=[l.clientX,l.clientY]),n.addEventListener("pointerup",l=>{if(!this.visible||!this.dots.length||Math.hypot(l.clientX-o[0],l.clientY-o[1])>6)return;const r=n.getBoundingClientRect();let s=l.pointerType==="touch"?20:12,d,u=1/0;for(const p of this.dots){const f=Math.hypot(p.x+r.left-l.clientX,p.y+r.top-l.clientY),x=Math.abs(p.r.p.t-this.latest);(f<s-.3||f<=s+.3&&x<u)&&(s=f,d=p.r,u=x)}d&&this.choose(d,!0)}),E("pinsToggle").onclick=()=>{this.visible=!this.visible,this.marksChanged=!0,E("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},E("priorFrame").onclick=()=>this.move(-1),E("nextFrame").onclick=()=>this.move(1),E("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=l=>{l.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const l=this.shown[this.select.selectedIndex];l&&this.choose(l,!0)},E("followFrames").onclick=()=>this.follow(!0),this.density.onclick=l=>{const r=(l.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;if(this.timed.length)this.choose(this.nearest(r),!0);else{const s=this.shown.find(d=>d.p.from!=null&&d.p.from<=r&&r<d.p.to);s&&this.choose(s,!0)}}}cam;sky;pause;index;chosen;altOption;timed=[];bars=document.createElement("canvas");marksChanged=!0;viewMatrix=new Ft;lastView=new Ft;projection=new Map;records=[];current;shown=[];overlay=E("exposures");density=E("density");visible=!0;dots=[];segment=[];spans=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=E("flightScan");async inspect(){const e=this.current;if(!e)return;this.pause();const{id:n,photo:a}=e,i="./photos.html#id="+encodeURIComponent(n);if(!a||!a.scans?.length&&!dn(a)&&!a.hosted){location.href=i;return}const c=E("scanPanel");this.dialog.querySelector("strong").textContent=n,this.dialog.querySelector("a").href=i,c.textContent="Loading catalog…",this.dialog.showModal();try{const[o,l]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(r=>Nn(r+".json"))));this.dialog.open&&this.current===e&&(this.release=Yi(c,a,o,l,null,()=>{}))}catch{this.savedCatalog=void 0,c.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return E("frameSelect")}get search(){return E("frameSearch")}clear(){this.marksChanged=!0,this.generation++,this.dialog.open&&this.dialog.close(),E("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.index=void 0,this.chosen=void 0,this.altOption=void 0,this.projection.clear(),this.latest=0,this.search.value="",E("frameFilter").value="";for(const e of["exposures","rollPanel","pinsToggle","density","openFrame"])E(e).hidden=!0}async load(e,n,a,i){const c=this.generation,[o,l]=await Aa();if(c!==this.generation)return;this.index=o;const r=e.id==="astp"?75:+e.id.slice(1),s=new Map(l.filter(h=>h.m===r).map(h=>[h.id,h]));if(this.records=Object.entries(o.frames).filter(([,h])=>h.m===r).map(([h,y])=>({id:h,p:y,photo:s.get(h)})),!this.records.length)return;this.active=e,this.point=n,this.jump=a,this.duration=e.duration_s||0,this.records.sort((h,y)=>(h.p.t??h.p.from??1/0)-(y.p.t??y.p.from??1/0)||h.id.localeCompare(y.id));const d=this.records.filter(h=>h.p.from!=null&&h.p.t==null),u=this.records.reduce((h,y)=>h+(y.photo?.scans?.length||0),0);E("rollStats").textContent=this.records.length.toLocaleString()+" records · "+u.toLocaleString()+" scans · "+this.records.filter(h=>h.p.t!=null).length.toLocaleString()+" timed · "+d.length.toLocaleString()+" intervals"+(o.evidence?r===16&&!o.index16?" · A16 editorial index unavailable":"":" · Base catalog only"),E("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,E("pinsToggle").hidden=!this.duration,this.filter(!1);const p=new URLSearchParams(location.hash.split("?")[1]),f=p.get("frame")===i&&!p.has("photo"),x=p.get("cue")||(f?"pass":""),C=this.records.find(h=>h.id===i);C?this.choose(C,!f,!1,x):this.follow(!1)}nearest(e){let n=0,a=this.timed.length;for(;n<a;){const i=n+a>>1;this.timed[i].p.t<e?n=i+1:a=i}return n&&(!this.timed[n]||e-this.timed[n-1].p.t<=this.timed[n].p.t-e)&&n--,this.timed[n]}follow(e){if(this.timed.length)this.choose(this.nearest(this.latest),e);else if(this.shown.length){const n=this.shown.find(a=>a.p.from!=null&&a.p.from<=this.latest&&a.p.to>=this.latest);this.choose(n||this.shown[0],!1)}}filter(e=!0){const n=E("frameFilter").value,a=this.search.value.toLowerCase().trim();this.shown=this.records.filter(i=>{const{p:c,photo:o}=i;return n==="timed"&&c.t==null||n==="window"&&(c.t!=null||c.from==null)||n==="other"&&(c.t!=null||c.from!=null)||n==="scan"&&!o?.scans?.length||on(c,n)===!1?!1:!a||[i.id,o?.caption,Ni(c),...o?.scans||[]].join(" ").toLowerCase().includes(a)}),this.timed=this.shown.filter(i=>i.p.t!=null&&i.p.t>=0&&i.p.t<=this.duration&&i.p.kind!=="ground"),this.density.hidden=!this.duration||!this.timed.length&&!this.shown.some(i=>i.p.from!=null),E("followFrames").hidden=!this.timed.length,this.density.title=this.timed.length?"Timed photographs. Select the nearest frame.":"Overlapping intervals. Select a record covering that time.",this.key="",this.buildDensity(),this.project(!1),this.altOption=void 0,this.select.innerHTML=this.shown.map(({id:i,p:c})=>`<option value="${m(i)}">${m(i)} · ${Oe(c)}</option>`).join(""),e&&(this.shown.length?this.choose(this.shown[0],!0):(E("frameDetails").textContent="No records match this search.",this.current=void 0,this.chosen=void 0,E("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(e){const n=this.shown[this.select.selectedIndex+e];n&&this.choose(n,!0)}refresh(){const e=this.select.selectedIndex;E("priorFrame").toggleAttribute("disabled",e<=0),E("nextFrame").toggleAttribute("disabled",e<0||e>=this.shown.length-1),this.marksChanged=!0,this.draw(),this.paintDensity()}choose(e,n,a=!0,i=""){if(!this.active)return;this.shown.includes(e)||(this.search.value="",E("frameFilter").value="",this.filter(!1)),this.altOption&&this.current&&(this.altOption.textContent=this.current.id+" · "+Oe(this.current.p)),this.altOption=void 0,this.current=e,this.select.value=e.id;const{id:c,photo:o}=e,l=_i(this.index,e.p),r=l.find(S=>S.key===i)||l[0],s=this.chosen=r.frame;s!==e.p&&(this.altOption=this.select.selectedOptions[0],this.altOption.textContent=c+" · "+Oe(s));const d=this.active.events.find(S=>S.id===s.event),u=ln(c),p=o?dn(o)||(o.contact?"./"+o.contact.file:o.field?"./"+o.field.file:""):"",f=o?.hosted?"Open hosted scan":o?.scans?.length?"Open original"+(o.scans.length>1?"s":""):"Photo record",x=s.kind==="surface"?"Landing area":s.kind==="ground"?"Ground record":s.kind==="flight"?"Flight":"Unlocated",C=E("openFrame");C.hidden=!1,C.innerHTML=(p?'<img alt="" src="'+p+'">':"")+"<span>"+m(c)+"<small>"+f+" →</small></span>";const h=r.key.startsWith("stereo")||r.key.startsWith("test")?"Geometry test only. The exposure time is unknown.":tt(s)?"Lunar module. The command module marker shows a different vehicle.":ji(s)?"Camera fit on the modeled flight path. The actual shutter time is unknown.":s.kind==="ground"?"Ground record. No spacecraft location assigned.":s.t!=null?(s.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":rn(s).length>1?"Separate bands show candidate passes. Choose a pass to compare the view.":s.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",y=s.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+s.m+'">Photo walk</a>':"",v=s.track?.map(([S,R])=>`<a class="btn" href="${m(Ui(s.m,S,R))}">Play ${m(S[0].toUpperCase()+S.split("-")[0].slice(1))} · EVA ${S.at(-1)} →</a>`).join("")||"",A=Vi(s)?`<a class="btn" href="${m(ln(c,!0))}">${zi(s)||(on(s,"camera")?"Camera view":"Overhead map")} →</a>`:"",k=l.length>1?`<label class="compareCues">Time source<select aria-label="Compare time references for this frame" id="cueSelect">
   ${l.map(S=>`<option value="${m(S.key)}"${S===r?" selected":""}>${m(S.frame.basis)} · ${Oe(S.frame)}</option>`).join("")}
   </select></label>`:"";if(E("frameDetails").innerHTML=`<a href="${u}" class="frameImage">${p?'<img src="'+p+'" alt="'+m(c)+'">':"<span>"+m(c.split("-").at(-1))+"</span>"}</a>
   <div><strong>${m(c)}</strong> <span class="cue">${Oe(s)}</span>
   <p>${m(s.label)} · ${m(s.basis)} · ${x}${s.conflict?" · Check sources":""}</p>
   ${s.study?`<p>INFERRED · ${m(s.study.title)}. ${s.study.inherited?"Alignment uses frame 2650. ":""}<a class="btn" href="${m(Bi(s.study))}">Compare alignment →</a></p>`:""}
   ${Oi(c,s)}
   ${Gi(s,"path")}
   ${s.leo?`<p>${m(Mi(s.leo,s.earlier?.target))} <a class="btn" href="${m(s.leo.sourceUrl)}">NASA record</a></p>`:""}
   ${s.disc8?`<p>${m(s.disc8.subject)} · ${s.basis===Hi?"Radius-based time rounded to a minute. ":""}Low confidence. ${m(s.disc8.note)}</p>`:""}
   ${s.index16?`<p>${m(s.index16.caption)} · INFERRED</p>`:""}
   <p>${h} ${m(Wi(s))} ${d?"Prior event · "+m(d.label):""}</p>
   ${k}
   <a class="btn" href="${u}">${f} →</a>${A}${o?.station2?` <a class="btn" href="./photos.html#m=17&type=station2&id=${m(c)}&view=stereo">3D boulder →</a>`:""}${Zi(c)?` <a class="btn" href="./photos.html#m=12&type=surveyor&id=${m(c)}&view=stereo">3D Surveyor III →</a>`:""}${v}${y}${qi(s,c)}${Ji(c)}${s.disc8?.fit?` <a class="btn" href="${m(Ki(c))}">Measure the disc →</a>`:""}${o?.plate||o?.edition?.earth?` <a class="btn" href="./earth.html#${m(c)}">Earth lab →</a>`:""}
   <a href="${m(s.source)}" target="_blank" rel="noopener">Evidence →</a></div>`,k){const S=E("cueSelect");S.onchange=()=>{this.choose(e,!0,!0,S.value),E("cueSelect").focus({preventScroll:!0})}}this.range(),n&&this.duration&&(s.t!=null||s.from!=null)&&this.jump?.(s.t??s.from),a&&n&&history.replaceState(null,"",Xi(c,s.m,r.key)),this.refresh()}range(){this.segment=[];const e=this.chosen;if(this.spans=e?rn(e):[],this.density.dataset.windows=String(this.spans.length),!(!e||tt(e)||e.t!=null||e.from==null||e.to==null||!this.point||!this.duration))for(const{from:n,to:a}of this.spans){const i=this.active&&Pn[this.active.id]?Math.min(a-n,Ke(this.active.id)):a-n,c=[],o=this.spans.length===1?480:120;for(let l=0;l<=o;l++)c.push(this.point(n+i*l/o,e.kind==="surface"));this.segment.push(c)}}project(e=!0){!this.active||!this.point||!this.duration||(this.marksChanged=!0,e&&this.projection.clear(),this.dots=this.timed.filter(n=>!tt(n.p)).map(n=>{const a=n.p.kind+n.p.t;return this.projection.has(a)||this.projection.set(a,this.point(n.p.t,n.p.kind==="surface")),{r:n,v:this.projection.get(a),x:-1e5,y:-1e5}}),e&&(this.range(),this.paintDensity(),this.draw()))}tick(e,n){if(this.latest=e,!this.active||!this.duration||n&&performance.now()-this.lastFollow<150)return;const a=E("photoClock");if(a.textContent="T+ "+Ne(e)+" · GET "+Ne(Ot(this.active.id==="a17"?17:0,e)),this.lastFollow=performance.now(),this.timed.length){const i=this.nearest(e);this.key!==i.id&&(E("followFrames").textContent="Nearest · "+i.id,this.key=i.id)}this.paintDensity()}buildDensity(){if(this.density.hidden)return;const e=this.bars,n=600,a=28;e.width=n,e.height=a;const i=e.getContext("2d"),c=new Uint16Array(n);for(const l of this.timed)c[Math.min(n-1,Math.floor(l.p.t/this.duration*n))]++;if(!this.timed.length){const l=new Int32Array(n+1);for(const{p:s}of this.shown)s.from!=null&&s.to!=null&&(l[Math.floor(s.from/this.duration*n)]++,l[Math.ceil(s.to/this.duration*n)]--);let r=0;for(let s=0;s<n;s++)r+=l[s],c[s]=r}const o=Math.log1p(Math.max(...c));i.fillStyle=this.timed.length?"#8abdd2":"#334e69",c.forEach((l,r)=>{l&&i.fillRect(r,a,1,-(4+(a-4)*Math.log1p(l)/o))})}paintDensity(){if(this.density.hidden)return;const e=this.density,n=this.bars.width,a=this.bars.height;(e.width!==n||e.height!==a)&&(e.width=n,e.height=a);const i=e.getContext("2d");i.clearRect(0,0,n,a),i.drawImage(this.bars,0,0);const c=this.chosen;if(c)if(i.fillStyle="#ffb95494",c.t!=null)i.fillRect(c.t/this.duration*n-1,0,3,a);else for(const{from:o,to:l}of this.spans)i.fillRect(o/this.duration*n,0,Math.max(1.5,(l-o)/this.duration*n),a);i.fillStyle="#fff",i.fillRect(this.latest/this.duration*n,0,1.5,a)}draw(){const e=this.overlay;if(e.hidden)return;const n=e.clientWidth,a=e.clientHeight,i=Math.min(2,devicePixelRatio);(e.width!==Math.round(n*i)||e.height!==Math.round(a*i))&&(e.width=Math.round(n*i),e.height=Math.round(a*i),this.marksChanged=!0);const c=this.viewMatrix.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(!this.marksChanged&&this.lastView.equals(c))return;this.lastView.copy(c),this.marksChanged=!1;const o=e.getContext("2d");if(o.setTransform(i,0,0,i,0,0),o.clearRect(0,0,n,a),!this.visible)return;const l=new M,r=d=>(l.copy(d).applyMatrix4(c),l.x=(l.x+1)*n/2,l.y=(1-l.y)*a/2,Math.abs(l.z)<1);for(const d of this.segment){let u=!1;o.beginPath();for(const p of d){if(!r(p)){u=!1;continue}u?o.lineTo(l.x,l.y):o.moveTo(l.x,l.y),u=!0}o.strokeStyle="#ffbb55ac",o.lineWidth=6,o.stroke(),this.chosen?.kind==="surface"&&r(d[0])&&(o.beginPath(),o.arc(l.x,l.y,14,0,Math.PI*2),o.lineWidth=3,o.stroke())}o.fillStyle="#ffc675be";for(const d of this.dots){if(!r(d.v)){d.x=d.y=-1e5;continue}d.x=l.x,d.y=l.y,o.fillRect(l.x-1.5,l.y-1.5,3,3)}const s=this.chosen;if(s?.t!=null&&!tt(s)&&s.kind!=="ground"&&this.point&&r(this.projection.get(s.kind+s.t)||this.point(s.t,s.kind==="surface"))){const{x:d,y:u}=l;o.strokeStyle="#ffbd55",o.lineWidth=2.5,o.beginPath(),o.arc(d,u,13,0,Math.PI*2),o.stroke()}}}const w=t=>document.getElementById(t),pe=w("scrub"),Qt=di((await(await fetch("./mission/data/core.json")).json()).missions).map(ai),Ta=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],Dt="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",_t=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",Dt],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",Dt],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",Dt]],Ct=[...Qt.map((t,e)=>({id:t.id,name:t.name,title:Ta[e]})),..._t.map(([t,e],n)=>({id:"art"+(n+1),name:"Artemis "+t,title:e}))],we=w("sky"),Yt=new hi({canvas:we,antialias:!0,alpha:!0});Yt.setPixelRatio(Math.min(2,devicePixelRatio));const Ve=new Ei,Q=new ki(38,1,.001,8e3),Ae=new Fi(Q,we),B=new Ci(w("radio"),(t,e,n,a)=>{if(Z(!1),t!=null&&fe(t/T),e)history.replaceState(null,"","#"+b+"?clip="+encodeURIComponent(e));else if(a!=null)history.replaceState(null,"","#"+b+"?reel="+a);else if(n?.startsWith("radio=calls&call=")){const i=t==null?"":"&elapsed="+Math.round(t);history.replaceState(null,"","#"+b+"?"+n+i)}else if(n&&t!=null){const i=n==="guide"?"radio=guide":"record="+encodeURIComponent(n);history.replaceState(null,"","#"+b+"?"+i+"&elapsed="+Math.round(t)),w("plot").scrollIntoView({block:"start"}),pe.focus({preventScroll:!0})}}),Fe=new Ma(Q,we,()=>{B.pause(),Z(!1)});Ae.enablePan=!1;const Da=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=we;!t||!e||(Yt.setSize(t,e,!1),Q.aspect=t/e,Q.updateProjectionMatrix(),Zt())});Da.observe(we);function Yn(t){const e=new $i().load(t,()=>St());e.colorSpace=Ai;const n=new vt(new Ln(1,64,48),new Gt({map:e}));return Ve.add(n),n}const Ue=Yn("./media/earth.jpg"),Te=Yn("./moon.jpg"),Se=new vt(new Ln(1,24,18),new Gt({depthTest:!1}));Se.renderOrder=2;Ve.add(Se);const se=new vt(Se.geometry,new Gt({color:"#ffc376",depthTest:!1}));se.renderOrder=3;se.visible=!1;Ve.add(se);let He,jt;const ht=[Ue,Te,Se,se].map((t,e)=>{const n=document.createElement("span");return w("labels").append(n),n.className=e===2?"craft":"",n.textContent=["Earth","Moon","Orion"][e],{target:t,label:n}});let Ut,Pe,P=!0,me=!0,be=1,Ye=new M,et=!1,b="",mt="",xe=!1,Vt=0,le=0,T=0,de=0,L=0,Re,De,I;const Je=Sa();let ye;const zt=69184,It=new Cn,ke=[];function St(){if(!et)return;Q.updateMatrixWorld();const t=we.clientWidth,e=we.clientHeight,n=[];for(const a of[2,3,1,0]){const{target:i,label:c}=ht[a],o=i.position.clone().project(Q);if(!i.visible||Math.max(Math.abs(o.z),Math.abs(o.x),Math.abs(o.y))>1){c.hidden=!0;continue}const l=Math.round(8+(c.textContent?.length||0)*3.68),r=he((o.x+1)*t*.5,l+1,t-l-1),s=(1-o.y)*e*.5;c.hidden=!0;for(const d of a===2?[-25,25,-52,52]:[25,-25,52,-52]){const u=s+d;if(!(u<12||u>e-12||n.some(([p,f,x])=>Math.abs(r-p)<x+l+6&&Math.abs(u-f)<26))){c.hidden=!1,c.style.left=r+"px",c.style.top=u+"px",n.push([r,u,l]);break}}}Yt.render(Ve,Q),Fe.draw()}Ae.addEventListener("change",St);function Zt(){if(!et)return;const t=P&&me?be*Math.max(.95,1.88/Q.aspect):be*(P?1.68:1.82)/Math.min(1,Q.aspect*1.07);Ae.target.copy(Ye),Ae.minDistance=.15,Ae.maxDistance=t*5,Q.position.copy(Ye).add(new M(0,.96,P?.22:.44).normalize().multiplyScalar(t)),Ae.update(),St()}we.onkeydown=t=>{const e=Q.position.clone().sub(Ye);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new M(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),Q.position.copy(Ye).add(e),Ae.update()};function gt(t,e){if(!me||!P)return e;if(I)return fi(I,t,e);const n=De(t),a=n.length(),i=De(Math.max(0,t-900)).cross(De(Math.min(t+900,T))).normalize();return n.normalize(),new M(e.dot(n),e.dot(i),-e.dot(i.cross(n))).multiplyScalar(384.4/a)}function Rt(t,e){const n=new Qn().setPositions(ke.flatMap(i=>i.toArray())),a=new $a(n,new Xt({color:t,linewidth:e}));return a.frustumCulled=!1,Ve.add(a),a}function Zn(t,e=!1){if(Je.update(I,t,e)){for(const a of[Ut,Pe])if(a&&!e){const i=a.geometry.getAttribute("instanceStart"),c=a.geometry.getAttribute("instanceEnd");for(let o=0;o<i.count;o++){const l=Je.line,r=3*o;i.setXYZ(o,l[r],l[r+1],l[r+2]),c.setXYZ(o,l[r+3],l[r+4],l[r+5])}i.needsUpdate=!0,c.needsUpdate=!0}}Pe&&!e&&(Pe.geometry.instanceCount=Je.cursor)}function ei(){for(const n of[Ut,Pe,He])n&&(Ve.remove(n),n.material.dispose(),n.geometry.dispose());ke.length=0;const t=I?.report?.companion;if(He=void 0,t&&b==="a5"){for(let n=0;n<=200;n++)ke.push(bt(t,t.t[0]+(T-t.t[0])*n/200,new M));He=Rt("#f3b25b",1.8),He.material.transparent=!0,He.material.opacity=.68,ke.length=0}if(I?.report?.leo||b==="astp"){Zn(L*T,!0);for(let n=0;n<Je.line.length;n+=3)ke.push(new M().fromArray(Je.line,n))}else for(let n=0;n<=3e3;n++){const a=(I||P?T:Ke(b))*n/3e3;ke.push(gt(a,Re(a)))}Ut=Rt("#607d98",2),Pe=Rt(mt,3.5);const e=new yt().setFromPoints(ke).expandByPoint(new M);P&&me&&e.expandByPoint(new M(384.4,0,0)),e.getCenter(Ye),be=Math.max(...e.getSize(new M).toArray(),15),Ue.scale.setScalar(P?be*.036:6.378137),!P&&I&&(Ue.scale.y=6.356752),Te.scale.setScalar(be*.015),Te.visible=P,Se.scale.setScalar(be*.009),Se.material.color.set(mt),se.scale.setScalar(be*.007),ht[3].label.className="otherCraft",ht[3].label.textContent=b==="astp"?"Soyuz 19":"Descent stage",ht[2].label.textContent=b.startsWith("art")?"Orion":b==="astp"?"Apollo CSM":b==="a5"?"Ascent stage":Qt.find(n=>n.id===b).name,w("frame").hidden=!P,w("frame").textContent=me?"Moon fixed":"Earth centered",w("frame").setAttribute("aria-pressed",String(me)),et=!0,Zt(),fe(L),Fe.project()}function fe(t){L=he(t,0,1),t=L,xe||en();const e=T*t,n=Re(e),a=Math.round(n.length()*1e3);Se.position.copy(gt(e,n)),P&&Te.position.copy(gt(e,De(e))),I&&(Dn(I,e,Ue.quaternion),mi(I,e,Te.quaternion),me&&P&&(gi(I,e,It),Ue.quaternion.premultiply(It),Te.quaternion.premultiply(It))),se.visible=!1;const i=I?.report?.companion;i&&e>=i.t[0]&&e<=i.t.at(-1)&&(bt(i,e,se.position),se.visible=Se.position.distanceTo(se.position)>be*.0165),Kt(e),jt?.(e),Hn(e),I?.report?.leo||b==="astp"?Zn(e):Pe.geometry.instanceCount=Math.floor((P||I?t:e%Ke(b)/Ke(b))*3e3);const c=new Date(de+e*1e3).toISOString().slice(0,16).replace("T"," "),o=de+e*1e3-zt,l=b==="art2"?new Date(o).toISOString().slice(0,19).replace("T"," ")+" UTC · "+new Date(de+e*1e3).toISOString().slice(11,19)+" TDB":c+" UTC";w("reading").innerHTML="<span>"+l+"</span><span>"+a.toLocaleString()+" km from Earth center</span>",ye?.clock(o),pe.value=String(Math.round(t*1e4)),pe.setAttribute("aria-valuetext",w("reading").innerText),Fe.tick(e,xe),Ri(e);const r=w("replay"),s=w("sync");s&&(s.href="./replay.html#m="+b.slice(1)+"&t="+Math.round(Ot(+b.slice(1),e))),r&&(r.href="./mission/#/flight?m="+b+"&t="+Math.round(e)),St()}function en(){ri(w("start"),li(xe,L,1)+" trajectory")}let Bt=0;function Z(t){je(),cancelAnimationFrame(Bt),xe=t,Vt=performance.now(),w("start").innerHTML=Ii(t),en(),t&&(B.pause(),ye?.pause(),L>=1&&fe(0),Bt=requestAnimationFrame(ti))}function ti(t){if(!xe||!et)return;const e=Math.max(0,Math.min(.1,(t-Vt)/1e3));Vt=t,fe(Math.min(1,L+e*(bn()?bn()/T:1/(P?45:Math.max(25,T/Ke(b)*5))))),L>=1?Z(!1):Bt=requestAnimationFrame(ti)}for(const t of["visitPad","historyBook"])w(t).addEventListener("click",()=>{B.pause(),ye?.pause(),Z(!1)},!0);w("reset").onclick=Zt;w("start").onclick=()=>{Z(!xe),xe||B.near(L*T)};pe.oninput=()=>{B.pause(),ye?.pause(),Z(!1),fe(+pe.value/1e4),B.near(L*T)};w("frame").onclick=()=>{me=!me,ei()};function Mn(t,e,n){const a=t?.id==="astp"?75:t?.id.slice(1);Fn(Number(a));const i=t?t.url:_t[e][3],c=t?.crew.map(d=>d.name).join(" · "),o=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:_t[e][2],l=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",r=b==="a13"?"The Earth-centered track follows the lunar flyby continuously from translunar injection through the PC+2 return burn.":"The command module follows a lunar orbit fitted to mission report data using GRGM900C gravity and DE421 tides."+(b==="a15"?" Two intervals also use JPL tracking solutions.":""),s=t?I?.report?.leo?"DERIVED · This Earth-centered view follows the command module through one moving revolution at a time. The full slider spans launch through recovery. The orbit is fitted to reported states and burns. The time printed on a photograph can be much less precise than the plotted track.":ce(b)?"INFERRED · The path estimates spacecraft position between historical controls. Motion through burns, flight angles, entry and staging includes assumptions. Review the source checks and uncertainties above.":b==="a1"?"Ground test record.":`DERIVED · ${r} Near Earth, the model uses EGM96 gravity and estimated thrust in parking orbit. Midcourse arcs are fitted. Powered flight and entry use interpolation. JPL DE421 supplies Moon and Sun positions.`:["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments. The April 2026 clock uses TDB ≈ UTC + 69.184 s, ignoring a periodic difference under 2 ms. Recording and photograph clocks can differ by seconds."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";w("about").innerHTML=`<h3>${m(n)}</h3><p>${m(l)}</p><p>${m(o)}</p>${c?"<p>"+m(c)+"</p>":""}
 ${b==="art2"?'<a class="btn primary" href="./earth.html#art2">Flyby photographs →</a>':""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${b}">${b==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${si(t.id,"./","btn")}
 ${Number(a)>=1&&Number(a)<=17?`<a class="btn" href="./documents.html#m=${a}&amp;id=JSC_09423">Program report</a>`:""}
 ${t.id==="a4"?'<a class="btn" href="./documents.html#m=4">Entry report</a>':""}
 ${Number(a)>=7&&Number(a)<=17?`<a class="btn" href="./documents.html#m=${a}">Transcripts & press kit</a>`:""}
 ${t.landing?`<a class="btn" href="./worlds.html?m=${a}">Play world</a><a class="btn" href="./gps.html?m=${a}">Moon GPS</a><a class="btn" href="./photos.html#pans=${b}">Photo walk</a>`:""}
 ${I?.report?.leo?`<a class="btn" href="./flights.html#m=${a}&amp;group=earth">Caption times and positions →</a>`:""}
 ${t.trajectory?`<a class="btn" href="./orbit.html#m=${a}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${a}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(a))?`<a class="btn" id="sync" href="./replay.html#m=${a}">Mission replay</a>`:""}
 ${t.landing?`<a class="btn" href="./film.html#m=${a}">Film rolls</a><a class="btn" href="./rocks.html#m=${a}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(a))?`<a class="btn" href="./science.html#${a}-${a==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(a)>=7&&Number(a)<=17?`<a class="btn" href="./compare.html#a=${a}&b=${a==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${a}">Photos</a>`:""}
 ${Li(b)}
 <details><summary>Method &amp; sources</summary>${s} ${P&&t?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${m(i)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function Ca(){const t=++le;B.reset(),Z(!1),et=!1,w("missionTour").hidden=!0;const e=w("start");e.disabled=pe.disabled=!0,L=0,pe.value="0",pe.removeAttribute("aria-valuetext"),en(),ye?.dispose(),ye=void 0,w("orion").hidden=!0,w("orion").replaceChildren(),Fn(),I=void 0,yn(),se.visible=!1,jt=void 0,w("early").hidden=!0,w("early").replaceChildren(),Ue.quaternion.identity(),Te.quaternion.identity(),Fe.clear();const[n,a]=location.hash.slice(1).split("?"),i=new URLSearchParams(a),c=i.get("photo"),o=Ct.find(h=>h.id===n)??Ct[8];function l(h){const y=(v,A)=>gt(v,A&&P?De(v):Re(v));Fe.load(h,y,v=>{B.pause(),Z(!1),fe(v/T),B.near(v)},c||i.get("frame")).then(()=>{t===le&&h.duration_s&&Fe.tick(L*T,!1)}).catch(()=>{t===le&&(w("reading").textContent="Frame mapping unavailable. Reload to retry.")})}b=o.id;const r=b.startsWith("art"),s=r?+b.slice(3)-1:-1,d=Qt.find(h=>h.id===b);mt=r?"#ffb67c":Pi[b]||"#81daff",document.documentElement.style.setProperty("--blue",mt);for(const h of["apollo","artemis"]){const y=w(h);r===(h==="artemis")?(y.setAttribute("aria-current","page"),y.setAttribute("href","#"+b)):y.removeAttribute("aria-current")}w("missions").innerHTML=Ct.filter(h=>h.id.startsWith("art")===r).map(h=>`<a href="#${h.id}" ${h===o?'aria-current="page"':""}>${m(h.name)}<small>${m(h.title)}</small></a>`).join("");const u=w("missions").querySelector("[aria-current]");innerWidth<=850?w("missions").scrollLeft=u.offsetLeft-innerWidth/2+u.offsetWidth/2:w("missions").parentElement.scrollTop=u.offsetTop-150;const p=b==="a1"||s>1;for(const h of["sky","labels","playback","legend","reset"])w(h).hidden=p;if(w("plan").hidden=!p,w("title").innerHTML="<b>"+m(b==="astp"?"Apollo–Soyuz":o.name)+"</b><small>"+(b==="a1"?"GROUND TEST":s>1?"INFERRED · PROPOSED":s===0?"DERIVED · PREFLIGHT":s===1?"DERIVED · NAVIGATION":ce(b)?`INFERRED · <a href="#${b}?report=on">${_n[b]} ↓</a>`:`DERIVED · <a href="./flights.html#m=${b.slice(1)}">Flight evidence →</a>`)+"</small>",document.title=o.name+" · Flight profiles",p){pn(d,()=>{},()=>B.pause(),0),w("plan").innerHTML=b==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${s===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,Mn(d,s,o.title),d&&(l(d),B.load({m:1,elapsed:0,duration:0,record:i.get("record")})),document.body.dataset.ready=b;return}if(delete document.body.dataset.ready,w("reading").textContent="Loading trajectory…",P=!Pn[b],me=!0,d)if(T=d.duration_s,de=Date.parse(d.launch_utc),P||Ti(+b.slice(1))||ce(b)){const h=ce(b)?await ia(b):P?await(await fetch("./mission/data/traj-"+b+".json")).json():await Di(+b.slice(1));if(le!==t)return;I=h,De=y=>ui(h,y,new M),Re=y=>$e(h,y,new M)}else Re=h=>pi(d,h,new M);else{const h=await(await fetch("./"+b+".json")).json();if(le!==t)return;de=h[0][0],T=(h.at(-1)[0]-de)/1e3;const y=(v,A)=>{const k=v*1e3+de;let S=0,R=h.length-1;for(;R-S>1;){const D=S+R>>1;h[D][0]<=k?S=D:R=D}const re=he((k-h[S][0])/(h[R][0]-h[S][0]),0,1),g=D=>(h[S][D]+re*(h[R][D]-h[S][D]))/1e3;return new M(g(A),g(A+2),-g(A+1))};Re=v=>y(v,1),De=v=>y(v,4)}const x=b==="a10"&&i.get("event")==="a10-e02"&&i.get("elapsed")==="703"?"703.76":i.get("elapsed");x&&Number.isFinite(+x)&&(L=he(+x/T,0,1));const C=h=>{B.pause(),Z(!1),fe(h/T),B.near(h)};if(yn(d,C),ce(b)&&d&&I){jt=wa(w("early"),d,I,C,i);const h=I.report.early.model.photos.find(y=>y.id===i.get("frame"));b==="a4"&&i.get("report")==="on"&&!h&&!i.has("elapsed")&&!i.has("trace")&&(L=30045/T),h&&!i.has("elapsed")&&(L=he((h.t??h.get)/T,0,1))}if(pn(d,h=>fe(h/T),()=>{B.pause(),Z(!1)},L*T,ce(b)?I?.report.phase:void 0),Mn(d,s,o.title),ei(),e.disabled=pe.disabled=!1,document.body.dataset.ready=b,Kt(L*T,i.get("event")||void 0),ce(b)&&(i.has("report")||i.has("frame"))&&requestAnimationFrame(()=>{t===le&&w("early").scrollIntoView({block:"start"})}),d)l(d),B.load({m:d.id==="astp"?75:+d.id.slice(1),elapsed:L*T,duration:T,clip:c?null:i.get("clip"),reel:c?null:i.get("reel"),focus:i.has("radio")||i.has("clip"),call:i.get("radio")==="calls"?i.get("call")||"":void 0,cue:Number(i.get("cue")),guide:i.get("radio")==="guide",record:i.get("record")});else if(b==="art2"){B.load({m:b,elapsed:L*T,duration:T,record:i.get("record")});const h=async()=>{const v=await Tn(()=>import("./mission-radio-artemis-CV3iUrsa.js"),__vite__mapDeps([20,12,21,16,17,22,23,24]),import.meta.url),A=await v.readOrion();le===t&&(ye=v.setupOrion(w("orion"),A,i,k=>{le===t&&(xe&&Z(!1),fe((k+zt-de)/(T*1e3)))}),ye.clock(de+L*T*1e3-zt))},y=()=>{le===t&&(w("orion").hidden=!1,w("orion").innerHTML="<p>Orion listening index unavailable. <button>Retry</button></p>",w("orion").querySelector("button").onclick=()=>{h().catch(y)})};h().catch(y)}}function tn(){Ca().catch(t=>{console.error(t),w("reading").textContent="Trajectory unavailable. Reload to retry."})}document.addEventListener("click",t=>{const e=t.target.closest("#padViewer a[data-flight]");e&&e.hash===location.hash&&!t.defaultPrevented&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&!t.altKey&&(t.preventDefault(),tn())});window.addEventListener("hashchange",tn);tn();
