const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./profile-pad-scene-BpF1g_oa.js","./three.module-C-pDAFGM.js","./three.core-DCAex0I-.js","./earth-material-LMmSBDgM.js","./world-foil-C0RnTm1z.js","./GLTFLoader-BZC6Hsdh.js","./drivetrain-DKWsjufL.js","./launch-vehicle-Hhbu7faD.js","./world-cabin-ChGRtvns.js","./orbit-model-B0rQE4r4.js","./orbit-BgVyqSVu.js","./data-Cw9KTFmN.js","./leo-context-QDWVhugh.js","./clocks-D6Hg8nb6.js","./history-BTXn4OZi.js","./history-images-DxLQmZaz.js","./history-VOSnevhD.css","./data-pack-dnRDd-Oo.js","./world-cabin-CLzaHhTo.css","./world-contact-DEwmcX93.js","./mission-radio-artemis-o4lin8ct.js","./mission-radio-pages-Bs141Q1O.js","./mission-radio-iYQ7WGVN.js","./mission-radio-Bi2HrBzZ.css","./mission-radio-artemis-BNJdbzd4.css"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-B5Qt9EMX.js";import{_ as Wn}from"./preload-helper-PPVm8Dsz.js";import{a as Ea,b as Aa,h as Ma}from"./history-BTXn4OZi.js";import{G as $a,t as Ta,C as st,e as m,a as Da,g as ct,m as ln,c as be,A as Ca,i as Ra}from"./clocks-D6Hg8nb6.js";import{e as La}from"./history-images-DxLQmZaz.js";import{d as Ia}from"./early-events-CDBeAfZ6.js";import{S as Et,U as At,W as Pa}from"./three.module-C-pDAFGM.js";import{c as Fe,t as Nt,e as Jn,r as dt,m as Fa,d as Na,f as _a,b as ja,g as Ua}from"./orbit-BgVyqSVu.js";import{V as C,Q as Kn,ae as Va,F as En,af as Qt,ag as Be,ah as za,ab as _t,a4 as Xn,S as Ba,ai as Qn,b as Oa,M as jt,a as ft,aj as Ha,g as Yt,t as Ga,c as qa,v as Wa,w as Yn,j as cn,T as Ja,e as Ka}from"./three.core-DCAex0I-.js";import{c as Xa,h as Qa,l as Ya}from"./leo-context-QDWVhugh.js";/* empty css            *//* empty css                   */import{M as Za,t as ei}from"./mission-radio-iYQ7WGVN.js";import{u as ti,m as Zn,s as ni}from"./sky-studies-B3d0aRw8.js";import{O as ai}from"./OrbitControls-pKtEde0O.js";import{R as ea,A as ii}from"./data-Cw9KTFmN.js";import{y as An,D as si,c as tt,t as oi,a as wt,o as ri,E as Mn,d as li,x as ci,F as $n,z as di,s as hi,A as ui,w as pi,G as fi,H as mi,C as gi,B as bi,I as yi,f as vi,u as wi}from"./frame-context-BTZ167MH.js";import{a as Tn,c as ta}from"./data-pack-dnRDd-Oo.js";import{u as Dn,z as Si,w as xi,q as ki}from"./scan-view-BL3Kt830.js";import"./mission-radio-pages-Bs141Q1O.js";import"./orbit-model-B0rQE4r4.js";import"./stereo14-DFnQeIvB.js";import"./flight-plates-BFkVH-XA.js";import"./photo-library--6MPLTAr.js";import"./local-scans-CZShSFZc.js";const me=t=>["a4","a5","a6","astp"].includes(t),Ei=t=>t==="a5"||t==="astp",na={a4:"Entry and heat shield",a5:"Lunar module staging",a6:"Earth survey",astp:"Two spacecraft, two clocks"};function Me(t){if(!t)throw Error("Inconsistent early mission track")}function Ai(t,e){const{id:n,launch_jd:a,span:i,knots:c}=t;Me(me(n)&&e.byteLength===t.bytes&&e.byteLength%4===0&&e.byteLength>16&&new DataView(e).getUint32(0)===1161909297&&i[0]===0&&i[1]>0&&t.sky>=2&&t.sky*3600>=i[1]+3600);const o=new Float32Array(e,4);if(new Uint8Array(new Uint32Array([1]).buffer)[0]!==1){const h=new DataView(e,4);for(let y=0;y<o.length;y++)o[y]=h.getFloat32(4*y,!0)}Me(o.every(Number.isFinite));let l=0,r=0,s;const d=[],p=c[0].hi,u=n==="a4"?29968.54:n==="a6"?34709:n==="astp"?781740:i[1]+1,b={insertion:p,entry:u,restart:n==="astp"?780840:u,splash:i[1]};for(const{lo:h,hi:y,count:w,extra:E}of c){Me(!s&&(E||r===h)&&y>h&&h>=0&&y<=i[1]&&Number.isInteger(w)&&w>1&&l+w*7<=o.length);const M=[],x=[],F=[];for(let f=0;f<w;f++,l+=7){const D=f===w-1?y:f===0?h:h+o[l];Me(Math.abs(D-(h+o[l]))<.1&&(f===0||D>M[f-1])),M.push(D),x.push(o[l+1],o[l+2],o[l+3]),F.push(o[l+4],o[l+5],o[l+6])}if(E){s={t:M,xyz:x,v:F};continue}const K=d.at(-1);Me(!K||Math.hypot(...K.xyz.slice(-3).map((f,D)=>f-x[D]))<.005),d.push({t:M,xyz:x,v:F,phase:y<=p?"launch":h>=u?"recovery":"earth-orbit"}),r=y}Me(r===i[1]&&!!s===Ei(n)&&l+t.sky*17===o.length);const k=(h,y)=>{const w=[];for(let E=l+h;E<o.length;E+=17)for(let M=0;M<y;M++)w.push(o[E+M]);return w},L={step:3600,xyz:k(0,3),v:k(3,3),sun:k(6,3),quat:k(9,4),earth:k(13,4)};return{id:n,launch_jd:a,arcs:d,orbit:null,span:i,moon:L,report:{early:t,companion:s,phase:b}}}async function Mi(t,e="./"){if(!me(t))throw Error("Unknown early mission");const n=e+"early/"+t,[a,i]=await Promise.all([".json",".bin"].map(l=>fetch(n+l)));if(!a.ok||!i.ok)throw Error("Mission reconstruction unavailable. Check connectivity or install the flight pack.");const c=await a.json(),o=await i.arrayBuffer();if(Me(c.id===t),globalThis.crypto?.subtle){const l=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",o)),r=>r.toString(16).padStart(2,"0")).join("");Me(l===c.hash)}return Ai(c,o)}const $i=new Map([["a1",[["S66-58038",180,145,"Grissom, Chaffee and White train in the altitude chamber."],["S67-15704",145,180,"Spacecraft 012 moves into position for adapter installation."],["S67-15885",143,180,"Spacecraft 012 at the Pad 34 gantry.","Catalog conflict · The title describes a hoist at Pad 34. The category says “Recovery”."]]],["a4",[["S66-64408",180,144,"Spacecraft 017.","Title only."],["S67-43593",180,144,"Saturn 501 and spacecraft 017 at Launch Complex 39A."],["S67-49447",180,177,"The heat shield of spacecraft 017 aboard USS Bennington.","Catalog conflict · The record says both “Atlantic” and “Northwest of Honolulu”. Location unresolved."]]],["a5",[["S67-39823",180,141,"Manufacturing the LM-1 ascent and descent stages.","Title only."],["S68-16007",180,180,"Gene Kranz and John Hodge at Mission Control. The caption names the LM-1 test."]]]]);function Ti(t){const e=$i.get(t)?.filter(([a])=>!$a.includes(a));if(!e?.length)return"";const n=e.map(([a,i,c,o,l])=>`<li><a href="./photos.html#id=${a}"><img src="./mission/thumbs/${a}.webp" alt="" width="${Math.round(i/3)}" height="${Math.round(c/3)}" loading="lazy" decoding="async"><span><b>${a}</b> · ${o}${l?" <small>"+l+"</small>":""}</span></a></li>`).join("");return`<details class="sequence-study profile-subjects"><summary>Ground photographs · ${e.length}</summary>
<p>DERIVED · Linked by crew or spacecraft named in the NASA Johnson Space Center catalog. These photographs remain unassigned in the Atlas, with no exposure times.</p>
<ul role="list">${n}</ul></details>`}const Di={ground:"Ground test",launch:"Launch","earth-orbit":"Earth orbit",translunar:"Outbound","lunar-orbit":"Lunar orbit",descent:"Descent",surface:"Surface",ascent:"Ascent",transearth:"Return",entry:"Entry",recovery:"Recovery"},Ci={8:["sunrise"],11:["lift","seco","tli","base","smallStep","aps","tei","drogues"],12:["saturn12","sce","intrepid"],13:["problem","burn","farewell","mains"],14:["cone"],15:["pro","falcon"],16:["salute","speed"],17:["d009","taurus","orange"]},Ri={"a5-e03":"Descent engine test","a5-e05":"Ascent engine test","a5-e07":"End of test","a6-e02":"Pogo oscillation","a6-e03":"Engine shutdown","a7-e06":"Television","a8-e13":"Earthrise","a9-e02":"Docking","a9-e05":"Spacewalk","a9-e07":"Rendezvous","a10-e11":"Closest approach","a12-e02":"Lightning","a12-e03":"Second strike","a13-e02":"Early engine shutdown","a13-e07":"Oxygen tank failure","a13-e08":"Distress call","a13-e09":"Electrical fault","a13-e10":"Return burn","a13-e11":"Lunar flyby","a13-e15":"Service module separation","a13-e16":"Aquarius separation","astp-e03":"Docking","astp-e04":"Crew exchange","astp-e07":"Final undocking"};function aa(t,e){return e.filter(n=>n.m===+t.id.slice(1)&&n.rights.includes("US public domain")&&/^\.\/(?:sound\/radio\/[\w-]+|media\/(?:landing|onesmallstep))\.mp3$/.test(n.file))}function Li(t,e,n,a=!1){const i=+t.id.slice(1),c=t.id==="a1",o=[];for(const r of t.events){if(!c&&(r.t==null||r.t<0||r.t>t.duration_s))continue;let s=Di[r.phase]||r.phase;i===10&&r.phase==="descent"&&(s="Descent rehearsal"),i===10&&r.phase==="ascent"&&(s="Staging"),s=Ri[r.id]||s,r.id.includes("-extra-")&&(s="Day "+r.id.split("-").at(-1)),!c&&!o.length&&r.t>0&&(o.push({t:0,phase:"Launch",title:"Range zero",source:r.url||t.url,status:"DERIVED"}),s="Liftoff"),o.push({t:c?o.length:r.t,phase:s,title:r.label,source:r.url||t.url,status:r.status,stamp:r.utc,event:r.id,note:r.note})}if(e){const r=o.find(s=>/^Earth orbit insertion/i.test(s.title));if(r?.t!==e.seconds){const s=r?"Sources disagree · timeline "+r.t+" s, orbit table "+e.seconds+" s":void 0;r&&(r.conflict=s),o.push({t:e.seconds,phase:"Earth orbit",title:e.modeled?"Modeled Earth orbit insertion":"Earth orbit insertion",source:e.source,status:e.modeled?"INFERRED":"VERIFIED",conflict:s})}t.id==="astp"&&e.entry&&o.push({t:e.entry,phase:"Entry",title:"Modeled atmospheric entry",source:e.source,status:"INFERRED"})}for(const r of La){if(r.mission!==t.id||!(r.elapsed>=0&&r.elapsed<=t.duration_s))continue;const s=t.id+"-extra-"+r.day;o.some(d=>d.event===s||d.t===r.elapsed)||o.push({event:s,t:r.elapsed,phase:"Day "+r.day,title:r.title,note:r.note,source:r.source,status:r.status,stamp:r.utc})}o.sort((r,s)=>r.t-s.t);const l=[];for(const r of aa(t,n)){if(!a&&!Ci[i]?.includes(r.key))continue;const s=r.get??r.window?.[0],d=s==null?1/0:Ta(i,s),p=r.window?"Radio interval":r.get==null?"Postflight":d>t.duration_s?"After splashdown":"Radio cue";l.push({t:Math.min(d,t.duration_s),phase:p,title:r.title,source:r.source,status:"DERIVED",call:r})}return l.sort((r,s)=>(r.call.get??r.call.window?.[0]??Number.MAX_SAFE_INTEGER)-(s.call.get??s.call.window?.[0]??Number.MAX_SAFE_INTEGER)),[...o,...l].sort((r,s)=>r.t-s.t)}const Ii="https://github.com/rudycazabon/orbital/blob/103477a3764ea0b041cbdbf51edc151a1fc64b57/docs/Apollo%20By%20The%20Numbers.pdf#page=296",Pi={7:{seconds:626.76,altitudeFt:748439,range:1121.743,earthV:24208.5,v:25553.2,lat:31.4091,geodeticLat:31.58,lon:-61.2293,fpa:.005,heading:86.32,apogee:152.34,perigee:123.03,periodMinutes:89.55,inclination:31.608,descendingNode:null,eccentricity:.0045,revolutions:163,duration:"259:42:59.24",name:"Earth orbit insertion",body:"earth",t:"000:10:26.76",h:123.177218,notes:"Apparent 100 nmi discrepancy in surface range. See Ascent Phase."},8:{seconds:694.98,altitudeFt:627819,range:1430.363,earthV:24242.9,v:25567.06,lat:32.4741,geodeticLat:32.6487,lon:-53.2923,fpa:6e-4,heading:88.532,apogee:99.99,perigee:99.57,periodMinutes:88.19,inclination:32.509,descendingNode:42.415,eccentricity:6e-5,revolutions:1.5,duration:"002:44:30.53",name:"Earth orbit insertion",body:"earth",t:"000:11:34.98",h:103.325719,notes:"Use speed, heading and flight path angle here over the conflicting Ascent Phase row. MSC-PA-R-69-1 Table 5-II corroborates 25,567 ft/s, 88.53 degrees and 0.00 degrees."},9:{seconds:674.66,altitudeFt:626777,range:1335.515,earthV:24246.39,v:25569.78,lat:32.4599,geodeticLat:32.629,lon:-55.1658,fpa:-.0058,heading:87.412,apogee:100.74,perigee:99.68,periodMinutes:88.2,inclination:32.552,descendingNode:45.538,eccentricity:149e-6,revolutions:151,duration:"240:32:55.54",name:"Earth orbit insertion",body:"earth",t:"000:11:14.66",h:103.154228},10:{seconds:713.76,altitudeFt:627869,range:1469.79,earthV:24244.3,v:25567.88,lat:32.5303,geodeticLat:32.7,lon:-52.526,fpa:-.0049,heading:89.933,apogee:100.32,perigee:99.71,periodMinutes:88.2,inclination:32.546,descendingNode:123.132,eccentricity:86e-6,revolutions:1.5,duration:"002:27:26.82",name:"Earth orbit insertion",body:"earth",t:"000:11:53.76",h:103.333948,notes:"Printed longitude differs from Ascent Phase by .010 degree. Heading conflicts with Mission Report 88.93 degrees."},11:{seconds:709.33,altitudeFt:626909,range:1460.697,earthV:24243.9,v:25567.9,lat:32.5027,geodeticLat:32.672,lon:-52.6941,fpa:.012,heading:88.848,apogee:100.4,perigee:98.9,periodMinutes:88.18,inclination:32.521,descendingNode:123.088,eccentricity:21e-5,revolutions:1.5,duration:"002:38:23.70",name:"Earth orbit insertion",body:"earth",t:"000:11:49.33",h:103.175952,notes:"Ascent Phase omits latitude, longitude, FPA and heading. Verified these against MSFC MPR-SAT-FE-69-9 Table 4-5."},12:{seconds:703.91,altitudeFt:626360,range:1438.608,earthV:24242.3,v:25565.9,lat:31.5128,geodeticLat:32.6823,lon:-53.1311,fpa:-.014,heading:88.58,apogee:100.1,perigee:97.8,periodMinutes:88.16,inclination:32.54,descendingNode:123.126,eccentricity:32e-5,revolutions:1.5,duration:"002:41:30.03",name:"Earth orbit insertion",body:"earth",t:"000:11:43.91",h:103.085598,notes:"Geocentric latitude conflicts with geodetic latitude and Ascent Phase 32.5128. Exclude the 31.5128 value here."},13:{seconds:759.83,altitudeFt:628710,range:1572.3,earthV:24242.1,v:25566.1,lat:32.5249,geodeticLat:32.6945,lon:-50.4902,fpa:.005,heading:90.148,apogee:100.3,perigee:99.3,periodMinutes:88.19,inclination:32.547,descendingNode:123.084,eccentricity:1e-4,revolutions:1.5,duration:"002:28:27.32",name:"Earth orbit insertion",body:"earth",t:"000:12:39.83",h:103.472359,notes:"Earth orbit duration printed 002:28:27.32, which is 40 seconds shorter than injection minus insertion."},14:{seconds:710.56,altitudeFt:626364,range:1444.989,earthV:24221.6,v:25565.8,lat:31.0806,geodeticLat:31.246,lon:-52.9826,fpa:-.003,heading:91.656,apogee:100.1,perigee:98.9,periodMinutes:88.18,inclination:31.12,descendingNode:117.455,eccentricity:2e-4,revolutions:1.5,duration:"002:22:42.68",name:"Earth orbit insertion",body:"earth",t:"000:11:50.56",h:103.086257},15:{seconds:704.67,altitudeFt:566387,range:1445.652,earthV:24242.4,v:25602.6,lat:29.2052,geodeticLat:29.365,lon:-53.0807,fpa:.015,heading:95.531,apogee:91.5,perigee:89.6,periodMinutes:87.84,inclination:29.679,descendingNode:109.314,eccentricity:3e-4,revolutions:1.5,duration:"002:44:18.94",name:"Earth orbit insertion",body:"earth",t:"000:11:44.67",h:93.215312},16:{seconds:716.21,altitudeFt:567371,range:1469.052,earthV:24286.1,v:25605,lat:32.5262,geodeticLat:32.6963,lon:-52.53,fpa:.001,heading:88.932,apogee:91.3,perigee:90,periodMinutes:87.85,inclination:32.542,descendingNode:123.123,eccentricity:2e-4,revolutions:1.5,duration:"002:27:32.21",name:"Earth orbit insertion",body:"earth",t:"000:11:56.21",h:93.377257},17:{seconds:712.65,altitudeFt:559348,range:1456.314,earthV:24230.9,v:25603.9,lat:24.5384,geodeticLat:24.6805,lon:-53.8107,fpa:.003,heading:105.021,apogee:90.3,perigee:90,periodMinutes:87.83,inclination:28.526,descendingNode:86.978,eccentricity:0,revolutions:2,duration:"003:06:44.99",name:"Earth orbit insertion",body:"earth",t:"000:11:52.65",h:92.056841,notes:"FPA 0.003 conflicts with Ascent Phase 0.0003."}},Cn={source:Ii,records:Pi},B=t=>document.getElementById(t),ht=B("missionStart"),Ct=B("tourStop"),Ot=B("tourSource"),te=new Audio;te.id="tourAudio";te.hidden=!0;B("missionTour").append(te);const ut=document.createElement("label"),We=document.createElement("input");ut.style.cssText="align-items:center;gap:7px;min-height:44px;font-size:13px;cursor:pointer";We.id="allRecordings";We.type="checkbox";We.style.cssText="width:18px;height:18px";ut.append(We,"All tour recordings");B("tourMode").after(ut);let Mt=[],Rn=0,Zt=0;const Fi=fetch("./sound/radio/index.json").then(t=>t.json()).then(t=>{Mt=t.clips||[]}).catch(()=>{});let X=[],ae,pe=0,Q=!1,de=!1,Ut=0,en=0,it=0,dn,ia,sa=0,He=!1;const Ni=3.4;function ot(t){pe=Ct.selectedIndex=t;const e=X[t];Ot.href=e.source,Ot.textContent=e.status+" ↗",Ot.title=e.title;const n=e.call;if(n){const a=n.get!=null?"GET "+st(n.get):n.window?"GET "+n.window.map(c=>st(c)).join("–"):"Postflight",i=e.phase==="After splashdown"?"Archival call after splashdown · trajectory stopped":n.get!=null?"Archival excerpt · approximate cue":n.window?"Archival excerpt · interval only":"Archival debrief · untimed";B("tourInfo").textContent=a+" · "+i+" · "+n.caption}else{const a=e.stamp?e.stamp.replace("T"," "):"T+"+st(e.t);B("tourInfo").textContent=a+" · "+e.title+(e.note?" · "+e.note:"")+(e.conflict?" · "+e.conflict:"")}}function oa(t){it=sa=0,He=!1,ot(t),ae?.duration_s&&dn(X[t].t),Q&&X[t].call&&(te.src=X[t].call.file,ra())}function ra(){const t=pe,e=ae;te.play().catch(()=>{Q&&e===ae&&t===pe&&(B("tourInfo").textContent+=" · Playback unavailable",He=!0)})}function la(t){if(!Q)return;const e=Math.min(.25,Math.max(0,(t-en)/1e3));en=t;const n=X[pe],a=X[pe+1];if(n.call&&!He)te.ended?He=!0:(te.error||(!te.currentTime||te.readyState<3)&&(sa+=e)>9)&&(te.pause(),He=!0,B("tourInfo").textContent+=" · Recording unavailable");else{const i=a?a.t-n.t:0,c=ae?.duration_s?n.call?.get!=null?.35:1.6:4.5,o=ae?.duration_s?Math.min(Ni,Math.log10(1+i)*.7):0;it+=e/(c+o),o&&it*(c+o)>c&&dn(n.t+i*Math.min(1,(it*(c+o)-c)/o))}if(it>=1){if(te.pause(),!a){Je();return}oa(pe+1)}Ut=requestAnimationFrame(la)}function Je(){cancelAnimationFrame(Ut),Q=de=!1,te.pause(),ht.textContent=ae?.id==="a1"?"Play ground record":"Play from start",B("restartTour").hidden=!0}function hn(t,e=!1){Je(),ia(),Q=!0,de=!1,en=performance.now(),B("restartTour").hidden=!1,ht.textContent="Pause tour",e?X[t].call&&!He&&ra():oa(t),Ut=requestAnimationFrame(la)}function ca(){hn(0),ae?.duration_s&&window.dispatchEvent(new CustomEvent("profile-launch",{detail:{mission:ae}}))}ht.onclick=()=>{Q?(Q=!1,de=!0,te.pause(),cancelAnimationFrame(Ut),ht.textContent="Resume tour"):de?hn(pe,!0):ca()};B("restartTour").onclick=ca;Ct.onchange=()=>hn(Ct.selectedIndex);document.addEventListener("visibilitychange",()=>{Q&&document.hidden&&ht.click()});window.addEventListener("pagehide",Je);function da(t){if(Zt=t,Q||de||!ae?.duration_s)return;let e=0;X.forEach((n,a)=>{!n.call&&n.t<=t+1e-5&&(e=a)}),e!==pe&&ot(e)}function Ln(t,e,n,a,i){const c=++Rn;if(Zt=a,ae=t,dn=e,ia=n,Je(),B("missionTour").hidden=!t,B("tourSubjects").innerHTML=Ti(t?.id||""),window.dispatchEvent(new CustomEvent("profile-selected",{detail:{mission:t}})),!t)return;B("tourOrigin").textContent="Florida · "+t.pad+" · "+(t.launch_vehicle||"Ground test");const o=B("tourLanding");o.hidden=!t.landing,o.href="./worlds.html?m="+t.id.slice(1)+"&view=3",o.textContent=(t.landing?.site||"")+" →",B("tourDescent").hidden=t.id!=="a11";function l(){if(!t||ae!==t||Q||de)return;const r=Cn.records[t.id.slice(1)],s=r?{seconds:r.seconds,source:Cn.source}:i&&t.id!=="a4"?{seconds:i.insertion,entry:i.entry,source:"./early/"+t.id+".json",modeled:!0}:void 0;X=Li(t,s,Mt,We.checked);const d=aa(t,Mt).length;ut.style.display=d?"inline-flex":"none",ut.lastChild.textContent="All tour recordings ("+d+")",Ct.replaceChildren(...X.map((p,u)=>{const b=p.phase+" · "+p.title+(p.conflict?" · "+p.t+" s · disputed":"");return new Option(u+1+" · "+b,String(u))})),B("tourMode").textContent=t.id==="a1"?"Ground test only":"Simulated path · "+(X.some(p=>p.call)?"Archival audio":"Event highlights"),ot(0),da(Zt)}We.onchange=()=>{const r=X[pe];Je(),l();const s=X.findIndex(d=>d.t===r.t&&d.phase===r.phase&&d.title===r.title);s>=0&&ot(s)},l(),Mt.length||Fi.then(()=>{if(ae!==t||Rn!==c)return;if(!Q&&!de)return l();const r=X[pe],s=Q,d=de;Q=de=!1,l(),Q=s,de=d,ot(Math.max(0,X.findIndex(p=>p.t===r.t&&p.phase===r.phase&&p.title===r.title)))})}const I=t=>document.getElementById(t),$t="https://ntrs.nasa.gov/citations/19750013242";let Rt,rt,In;function ha(t){rt?.close(),rt?.remove();const e=rt=document.createElement("dialog");return e.id="padViewer",e.setAttribute("aria-label",t),e.innerHTML="<header><b>"+m(t)+'</b><button id="closePad" aria-label="Close">×</button></header>',e.onclose=()=>e.remove(),document.body.append(e),I("closePad").onclick=()=>e.close(),e.showModal(),e}const _i=[["1961 · A lunar goal","On May 25, Kennedy asked Congress to commit to landing a person on the Moon and returning safely before the decade ended. Mercury and Gemini supplied experience with crewed flight, endurance and rendezvous.","NASA SP-4205 · Chariots for Apollo","https://history.nasa.gov/SP-4205/cover.html"],["1962 · Rendezvous","NASA chose lunar orbit rendezvous. A small landing vehicle would operate separately, then rejoin the command ship above the Moon. The crew needed to dock successfully before they could come home.","NASA SP-4205","https://history.nasa.gov/SP-4205/cover.html"],["1961–66 · Ground and flight tests","Saturn I flights developed the launch system. Pad Abort and Little Joe II tests exercised escape hardware at White Sands. In 1966, AS-201 and AS-202 tested the spacecraft on suborbital flights. AS-203 studied liquid hydrogen in orbit.","JSC-09423 · Development tests",$t],["1967 · The pad fire","A cabin fire during the AS-204 test at Launch Complex 34 killed Virgil Grissom, Edward White and Roger Chaffee. The investigation led to changes in hatch design, wiring, materials and ground procedures. The flight record resumes at Apollo 4. No flights carried the names Apollo 2 or Apollo 3.","Apollo 204 Review Board · AS-204","https://www.nasa.gov/mission/apollo-1/"],["1967–69 · Qualification","Apollo 4 and 6 tested Saturn V. Apollo 5 flew a lunar module without a crew. Apollo 7 checked the crewed command and service modules. Apollo 8 orbited the Moon. Apollo 9 tested the lunar module in Earth orbit and Apollo 10 rehearsed the approach in lunar orbit.","JSC-09423 · Flight summaries",$t],["1969–72 · Six landings","Apollo 11 and 12 landed in 1969. An oxygen tank failure forced Apollo 13 to return without landing. Apollo 14 reached Fra Mauro. Apollo 15, 16 and 17 took rovers to Hadley–Apennine, Descartes and Taurus–Littrow.","JSC-09423 · Flight summaries",$t],["1973–75 · After Apollo","Command and service modules carried three crews to Skylab. In July 1975 a US Apollo spacecraft docked with a Soviet Soyuz in Earth orbit. The docking project was the final flight of an Apollo spacecraft.","NASA SP-4208 · Living and Working in Space","https://history.nasa.gov/SP-4208/cover.htm"]];async function Pn(){const t=ha("Apollo program");t.classList.add("history"),t.insertAdjacentHTML("beforeend",`<article>
  <p class="strap">VERIFIED · NASA reports</p><h2>From pad tests to Apollo–Soyuz</h2>
  <p>Explore the program by year or jump directly to a mission. Each flight opens at its beginning.</p>
  <nav id="yearLinks"><a href="#a13?elapsed=0" data-flight>Apollo 13 · Flight</a><a href="#a13?elapsed=201293" data-flight>Oxygen tank failure</a><a href="./replay.html#m=13">Apollo 13 audio</a></nav>
  <div id="yearRows"></div>
  ${_i.map(([e,n,a,i])=>`<section><h3>${e}</h3><p>${n}</p><a href="${i}" target="_blank" rel="noopener">${a} ↗</a></section>`).join("")}
  <section><h3>Explore the records</h3><nav><a href="./documents.html">Documents</a><a href="./works.html">Hardware</a><a href="./photos.html">Photographs</a><a href="./science.html">Experiments</a><a href="./rocks.html">Samples</a><a href="https://en.wikipedia.org/wiki/Apollo_program" target="_blank" rel="noopener">Further reading ↗</a></nav></section>
 </article>`),t.addEventListener("click",e=>{e.target.closest("[data-flight]")&&t.close()});try{const{missions:e}=await(In??=fetch("./mission/data/core.json").then(n=>n.json()));if(!t.open)return;I("yearRows").innerHTML=e.map(n=>`<details ${n.id===Rt?.id?"open":""}>
   <summary>${m(n.name)} <small>${m(n.launch_utc?.slice(0,10)||"1967-01-27")}</small></summary>
   <p>${m(n.launch_vehicle)} · ${m(n.pad)}<br>${m(n.crew.map(a=>a.name).join(" · ")||"Uncrewed")}</p>
   <p><small>INFERRED · Mission assessment</small><br>${m(n.thesis.outcome)}</p>
   <nav><a href="#${n.id}?elapsed=0" data-flight>${n.id==="a1"?"Ground test":"Flight path"}</a>
   <a href="#${n.id}?elapsed=0&pad=1" data-flight>Launch pad</a>
   ${n.landing?`<a href="./worlds.html?m=${n.id.slice(1)}&view=3">Surface</a>`:""}
   <a href="${m(n.url)}" target="_blank" rel="noopener">NASA ↗</a></nav>
  </details>`).join("")}catch{In=void 0}}async function Fn(){const t=new URLSearchParams(location.hash.split("?")[1]||""),e=t.get("pad"),n=Rt;if(!n)return;const a=n.id==="a1",i=!!n.crew.length&&!a,c=["Earth",...a?["Ground test"]:i?["Launch pad","Access arm","Command module","Liftoff"]:["Launch pad","Liftoff"]],o=ha(n.name+" · Florida"),l=o.querySelector("header b");l.textContent=n.id==="astp"?"Apollo–Soyuz":n.name;const r=document.createElement("span");r.className="region",r.textContent=" · Florida",l.append(r),o.addEventListener("close",()=>{const[$,se]=location.hash.slice(1).split("?"),_=new URLSearchParams(se);rt===o&&$===n.id&&_.has("pad")&&(_.delete("pad"),_.delete("shot"),history.replaceState(history.state,"","#"+$+(_.size?"?"+_:"")))},{once:!0}),o.insertAdjacentHTML("beforeend",`<button id="padClean" aria-label="Hide controls" title="Hide controls (H)" aria-keyshortcuts="H" hidden>
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
   <path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>
  </svg>
 </button>`),o.insertAdjacentHTML("beforeend",`<canvas id="padView" aria-label="Illustrative Florida launch site"></canvas>
 <div id="padStatus" role="status">Preparing scene…</div>
 <label id="padRail" hidden>
  <input id="padScrub" aria-label="Scene position" min="0" step="1" max="150" type="range"/>
  <output for="padScrub" aria-live="off"></output>
 </label>
 <button id="padMotion" type="button" hidden aria-label="Pause scene">
  <svg viewBox="0 0 24 24" height="21" width="21" fill="currentColor" aria-hidden="true"><path/></svg>
 </button>
 <div id="padDeck" hidden>
  <div id="padAngles" role="group" aria-label="Pad camera">
   <button data-stand="tower" aria-pressed="true">Tower</button>
   <button data-stand="shore" aria-pressed="false">Shore</button>
   <button data-stand="grove" aria-pressed="false">Pines</button>
  </div>
  <button id="padLight" type="button" aria-pressed="true" title="Atmosphere, water and shadows" aria-label="Atmosphere, water and shadows">
   <svg viewBox="0 0 24 24" height="20" width="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.5"/><path d="M12 1.6v2M12 20.4v2M1.6 12h2M20.4 12h2M4.65 4.65l1.42 1.42M17.94 17.94l1.42 1.42M4.65 19.35l1.42-1.42M17.94 6.06l1.42-1.42"/>
   </svg>
  </button>
 </div>
 <div id="padInfo">
 <p class="strap">INFERRED · 3D STUDY  /  ${m(n.pad)}  /  ${m(n.launch_vehicle)}</p>
 <h2 id="padTitle" aria-live="polite" aria-atomic="true"></h2><p id="padNote"></p><p id="padLightNote" hidden></p>
 <div id="padFooter"><button id="padBack">Back</button><button id="padNext" class="go">Continue</button><button hidden id="padPlay">Play all</button></div>
 <a href="${m(n.url)}" target="_blank" rel="noopener">NASA · ${m(n.designation||n.name)} ↗</a>
 <a href="${$t}" target="_blank" rel="noopener">JSC-09423 ↗</a></div>`);let s=0,d=e==="shore"||e==="grove"?e:"tower";const p=a?["earth","tower"]:i?["earth","tower","arm","cabin","ascent"]:["earth","tower","ascent"];function u(){const $=new URLSearchParams(location.hash.split("?")[1]||"");$.has("elapsed")||$.set("elapsed","0"),$.set("pad",s===1?d:p[s]),$.delete("shot"),history.replaceState(history.state,"","#"+n.id+"?"+$)}const b=I("padDeck"),k=I("padLight"),L=[...b.querySelectorAll("[data-stand]")],h=n.launch_utc?new Date(n.launch_utc).toUTCString().replace("GMT","UTC"):"27 Jan 1967",y=n.pad?.startsWith("LC-39")?"Kennedy Space Center":"Cape Kennedy",w=a?"AS-204 ended during a ground test on 27 January 1967. This view shows the vehicle at rest. No launch occurred.":(n.launch_utc?.slice(0,10)||"")+" · "+(i?n.crew.map($=>$.name).join(" · "):"Uncrewed flight"),E=I("padNext"),M=I("padBack");let x=!1;function F(){b.hidden=!x||s>1,k.hidden=s!==1;for(const $ of L)$.setAttribute("aria-pressed",String(s===1&&$.dataset.stand===d))}function K($){s=$,M.hidden=!$,F(),I("padTitle").textContent=c[$],I("padLightNote").hidden=$>1,I("padNote").textContent=$?$===1?w:$===2&&i?"Cross the access arm to the spacecraft hatch.":$===3?"Command module study · Instrument readings are simulated.":"Illustrative ascent · Continue to the mission clock and documented events.":y+" · "+h+(n?.id==="astp"?" · Soyuz 19 launched from Baikonur 7½ hours earlier.":""),E.textContent=$===c.length-1?a?"Ground record →":"Play mission →":$===2?"Enter capsule →":$===3?"Launch →":c[$+1]+" →"}const f=30,D=e!=null&&(e==="grove"||e==="shore"||p.includes(e)),N=D&&/^\d{1,3}$/.test(t.get("shot")||"")?Number(t.get("shot")):void 0;K(D?e===d?1:p.indexOf(e):0),M.disabled=!0,E.disabled=!0;const Y=()=>{o.close(),I("restartTour").click(),I("missionTour").scrollIntoView({block:"nearest"})};try{let $=function(S){o.classList.toggle("clean",!S);const Z=S?"Hide controls":"Show controls";Ee.setAttribute("aria-label",Z),Ee.title=Z+" (H)",Ee.querySelector("path").setAttribute("d",S?"M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5":"M8 4v5H3m13-5v5h5m0 6h-5v5M3 15h5v5"),Ee.focus({preventScroll:!0}),O.resize()},se=function(){const S=yt.dataset.motion,Z=S==="live"?"Pause scene":S==="paused"?"Resume scene":"Replay scene";Le.setAttribute("aria-label",Z),Le.title=Z,Le.querySelector("path").setAttribute("d",S==="live"?"M6 4h4v16H6zm8 0h4v16h-4z":S==="paused"?"M7 4L20 12 7 20Z":"M12 3a9 9 0 1 1-8.88 10.5H5.7a6.5 6.5 0 1 0 1.6-6L10 10H2V2l3.55 3.6A9 9 0 0 1 12 3")},_=function(){Ze=!1,clearTimeout(Bt),bt.textContent="Play all"},ke=function(){if(!Ze||!o.open)return;const S=c[s]==="Launch pad"?7700:c[s]==="Liftoff"?6800:5600;Bt=window.setTimeout(function Z(){if(!(!Ze||!o.open)){if(!O.settled){Bt=window.setTimeout(Z,240);return}Qe()}},S)},Qe=function(){if(o.open){if(s+1>=c.length){Y();return}K(s+1),u(),O.show(s),ke()}},gt=function(S){_(),d=S,K(1),u(),O.angle(S)};const{padScene:Ye}=await Wn(async()=>{const{padScene:S}=await import("./profile-pad-scene-BpF1g_oa.js");return{padScene:S}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]),import.meta.url);if(!o.open)return;const O=await Ye(o.querySelector("canvas"),n,{index:s,view:d,at:N==null?void 0:N/f});if(!o.open){O.dispose();return}o.addEventListener("close",O.dispose,{once:!0}),x=!0,F(),I("padStatus").hidden=!0,E.disabled=M.disabled=!1;const bt=I("padPlay");bt.hidden=!1;const Le=I("padMotion"),yt=I("padView");Le.hidden=!1;const Ee=I("padClean");Ee.hidden=!1,Le.setAttribute("aria-keyshortcuts","K"),Ee.onclick=()=>$(o.classList.contains("clean")),yt.onclick=()=>Ee.click(),o.addEventListener("cancel",S=>{o.classList.contains("clean")&&(S.preventDefault(),$(!0))}),o.addEventListener("keydown",S=>{S.ctrlKey||S.metaKey||S.altKey||S.repeat||(S.key.toLowerCase()==="h"&&(S.preventDefault(),Ee.click()),S.key.toLowerCase()==="k"&&(S.preventDefault(),Le.click()))}),yt.addEventListener("padmotion",se),se(),Le.onclick=()=>{_(),u(),O.motion()};const Ae=I("padScrub"),zt=I("padRail"),xa=zt.querySelector("output");zt.hidden=!1;let wn=-1,Sn=-1;O.onClock((S,Z)=>{const ze=Math.round(S*f),vt=Math.round(Z*f);ze===wn&&Sn===vt&&Ae.dataset.stage===String(s)||(Ae.dataset.stage=String(s),wn=ze,Sn=vt,Ae.max=String(vt),Ae.value=String(ze),Ae.setAttribute("aria-valuetext",c[s]+", "+(ze/f).toFixed(2)+" of "+Z+" seconds"),zt.style.setProperty("--played",(ze/vt*100).toFixed(2)+"%"),xa.value=(ze/f).toFixed(1)+" s")}),Ae.oninput=()=>{const S=Ae.valueAsNumber;_(),u(),O.seek(S/f);const Z=new URLSearchParams(location.hash.split("?")[1]);Z.set("shot",String(S)),history.replaceState(history.state,"","#"+n.id+"?"+Z)};let Bt=0,Ze=!1;for(const S of L)S.onclick=()=>gt(S.dataset.stand);k.onclick=()=>{const S=k.getAttribute("aria-pressed")!=="true";k.setAttribute("aria-pressed",String(S)),O.setLighting(S)};const Ve=O.altitude,ka=Ve==null?"Illustrative daylight":Ve<0?"Night · pad lights":"Sun "+Ve.toFixed(1)+"°",et=document.createElement("span");et.id="padSun",et.textContent=ka;const xn=Ve==null?"INFERRED · Daylight study. No launch time.":"DERIVED · Sun "+Ve.toFixed(1)+"° at launch · Cape region";if(I("padLightNote").textContent=xn,yt.setAttribute("aria-describedby","padNote padLightNote"),et.title=Ve==null?"INFERRED · No launch time":"DERIVED · Solar elevation at launch UTC, before atmospheric refraction",et.setAttribute("aria-label",xn),b.append(et),F(),u(),N!=null){const S=new URLSearchParams(location.hash.split("?")[1]);S.set("shot",Ae.value),history.replaceState(history.state,"","#"+n.id+"?"+S)}bt.onclick=()=>{if(Ze){_();return}Ze=!0,bt.textContent="Stop auto",K(0),u(),O.show(0),ke()};const kn=()=>{document.hidden&&_()};document.addEventListener("visibilitychange",kn),o.addEventListener("close",()=>{_(),document.removeEventListener("visibilitychange",kn)},{once:!0}),E.onclick=()=>{_(),Qe()},M.onclick=()=>{_(),K(s-1),u(),O.show(s)}}catch($){if(!o.open)return;console.warn("Pad scene could not load",$),M.hidden=!0,b.hidden=!0,I("padStatus").textContent="3D scene unavailable. Continue to the mission record.",E.disabled=!1,E.textContent="Mission record",E.onclick=Y}}window.addEventListener("profile-selected",t=>{if(Rt=t.detail.mission,rt?.close(),!Rt)return;I("visitPad").onclick=Fn,I("historyBook").onclick=Pn;const e=new URLSearchParams(location.hash.split("?")[1]||"");e.has("pad")?Fn():e.has("program")&&Pn()});const J=t=>document.getElementById(t),Lt=J("seqEvent"),ua=J("seqTime"),Nn=()=>Number(ua.value),pa=(t,e)=>"GET "+ct(ln(+t.slice(1),Math.floor(e+1e-6)));let ye,V=[],ee=-1,It=0,fa;function _n(t,e){if(ye=t,ee=-1,It=0,V=[],ua.value="0",J("moments").hidden=!t?.duration_s,!(!t?.duration_s||!e)){if(fa=e,V=t.events.filter(n=>n.t!=null&&n.t>=0&&n.t<=t.duration_s).sort((n,a)=>n.t-a.t),!V.length){J("moments").hidden=!0;return}Lt.innerHTML=V.map((n,a)=>`<option value="${a}">${pa(t.id,n.t)} · ${m(n.label)} · T+${st(n.t)}</option>`).join(""),J("seqShare").textContent="Copy time link"}}function un(t){const e=V[t];!ye||!e||(fa(e.t),history.replaceState(null,"","#"+ye.id+"?elapsed="+e.t+"&event="+e.id),pn(e.t,e.id))}Lt.onchange=()=>un(Lt.selectedIndex);J("rewindEvent").onclick=()=>un(ee-1);J("advanceEvent").onclick=()=>un(ee+1);J("seqShare").onclick=async()=>{if(!ye)return;const t=new URL(location.href),e=V[ee],n=e&&Math.abs(e.t-It)<5e-4;t.hash=ye.id+"?elapsed="+(n?e.t:Number(It.toFixed(3)))+(n?"&event="+encodeURIComponent(e.id):"");try{await navigator.clipboard.writeText(t.href),J("seqShare").textContent="Link copied"}catch{history.replaceState(null,"",t.href),J("seqShare").textContent="Link in address bar"}};let jn=-1;function pn(t,e){if(!ye||!V.length)return;It=t;const n=Math.floor(t+1e-6);if(ee>=0&&!e&&n===jn&&V[ee].t<=t+1e-6&&(!V[ee+1]||V[ee+1].t>t+1e-6))return;jn=n,J("seqStamp").textContent=pa(ye.id,t),J("seqStamp").title="Atlas GET · T+"+st(t)+" elapsed since range zero";let a=V.length-1;for(;a>0&&V[a].t>t+1e-6;)a--;if(e){const s=V.findIndex(d=>d.id===e&&Math.abs(d.t-t)<5e-4);s>=0&&(a=s)}!e&&ee>=0&&V[a].t===V[ee].t&&(a=ee);const i=J("seqCorrection"),c=Math.abs(V[a].t-t)<5e-4,o=Da(+ye.id.slice(1),c?V[a].t:n);if(i.hidden=!o,o&&(i.textContent="DERIVED · SP-4029 "+o.text+" ↗",i.title="NASA mission clock at this elapsed second · PDF page "+o.page,i.href=o.source),ee===a)return;ee=a,Lt.selectedIndex=a;const l=V[a],r=J("seqSource");r.href=l.url||ye.url,r.textContent=(l.status||"INFERRED")+" ↗",r.title=l.label+(l.note?" · "+l.note:""),J("rewindEvent").disabled=!a,J("advanceEvent").disabled=a===V.length-1}const Ie=["#9deaff","#ffbb74","#abe6b7","#d9baff"],U=(t,e=1)=>t.toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),ve=t=>{const e=Math.round(t*100);return ct(Math.floor(e/100))+(e%100?"."+String(e%100).padStart(2,"0").replace(/0$/,""):"")},Un=t=>String(t).padStart(2,"0"),Tt=t=>U(Math.abs(t[0]),2)+"°"+(t[0]<0?"S":"N")+" · "+U(Math.abs(t[1]),2)+"°"+(t[1]<0?"W":"E"),oe=(t,e)=>`<a href="${m(t)}" target="_blank" rel="noopener">${m(e)} ↗</a>`,T=(t,e)=>`<button class="eJump" data-time="${t}">${m(e)}</button>`,ji=t=>t<0?"−":"+",ne=(t,e)=>`<div><strong>${m(t)}</strong><small>${m(e)}</small></div>`,Ui={a4:"Launch to recovery",a5:"LM-1 altitude",a6:"Test ellipse",astp:"Apollo altitude"};function ma(t,e,n=!1){const a=n?Nt(t.report.companion,e,new C):Fe(t,e,new C);a.applyQuaternion(Jn(t,e,new Kn).invert()).multiplyScalar(1e3);const i=Math.hypot(a.x,a.z),c=1/298.257223563,o=c*(2-c);let l=Math.atan2(a.y,i),r=0;for(let s=0;s<5;s++)r=6378.137/Math.sqrt(1-o*Math.sin(l)**2),l=Math.atan2(a.y+o*r*Math.sin(l),i);return[l*180/Math.PI,Math.atan2(-a.z,a.x)*180/Math.PI,i/Math.cos(l)-r]}function Vi(t){const{id:e,span:n}=t,a=t.report.early,i=a.model,c=[0,n[1]],o=[],l=Array.from({length:e==="astp"?2901:601},(r,s)=>{const d=n[1]*s/(e==="astp"?2900:600);return[d,Math.max(0,ma(t,d)[2])]});if(o.push({key:"coast",title:Ui[e],unit:"km",rows:l,range:c,note:"INFERRED · Height above the WGS 84 ellipsoid at evenly spaced model times. The vertical scale varies with this flight."}),e==="a4"){const r=[29968.54,30726],s=(d,p,u=1)=>d.filter(b=>b[p]!=null).map(b=>[b[0],b[p]*u]);o.push({key:"skip",title:"Entry",unit:"km",rows:[...s(i.heating,1,3048e-7),...s(i.grid.filter(d=>d[0]>30520),3,.3048)],range:r,note:"DERIVED · The capsule descends to about 56 km, rises to 74 km under lift, then falls again. Ried et al., table I and Hillje, figure 7a. The table’s anomalous 28,970 s row is omitted."},{key:"load",title:"Deceleration",unit:"g",rows:i.load,range:r,places:2,color:Ie[1],rule:[.2,"0.2 g"],note:"DERIVED · Read from NASA figure 7c. VERIFIED · During UPCONTROL the load stayed above the 0.2 g threshold, so guidance bypassed KEPLER and went to final entry. TN D-5399, pp. 6–7."},{key:"heat",title:"Heating",unit:"Btu/ft²·s",rows:s(i.heating,6),range:[29968,30520],color:"#ff9868",note:"DERIVED · Calculated cold-wall convective heat flux at S/R = 0.732. This is a local flux, distinct from capsule temperature. Ried et al., TM X-58091, table I."},{key:"pressure",title:"Dynamic pressure",unit:"kPa",rows:s(i.heating,7,.001),range:[3e4,30520],places:2,color:Ie[2],note:"DERIVED · q = ½ρV², with relative speed in m/s and calculated free-stream density in kg/m³. A different quantity, stagnation pressure, was measured at the shield."},{key:"relative",title:"Relative speed",unit:"km/s",rows:s(i.heating,2,3048e-7),range:[29968,30520],places:3,color:Ie[3],note:"DERIVED · Speed relative to the rotating Earth. Near entry the two reference frames differ by about 0.4 km/s. See table I in TM X-58091 and figure 7b in TN D-5399."},{key:"mach",title:"Mach",unit:"M",rows:s(i.mass,1),range:[29968.54,30680],note:"VERIFIED · Sixteen printed values from table II. DERIVED · The first weight and mass columns imply a different conversion than 32.174 ft/s². Both printed values are preserved, including this discrepancy."})}else if(e==="a5"){const r=t.report.companion;o.push({key:"stage",title:"Separation",unit:"km",range:[r.t[0],n[1]],color:Ie[1],rows:r.t.map(s=>[s,Fe(t,s,new C).distanceTo(Nt(r,s,new C))*1e3]),note:"INFERRED · Straight-line distance between the two modeled stages. Burn directions, orbital phase and separation rate are uncertain."})}else if(e==="a6"){const r=i.photos.filter(s=>s.residual!=null);for(const[s,d,p,u]of[["west","Atlantic to Africa",850,1053],["east","North America",1430,1486]]){const b=r.filter(k=>+k.id.split("-")[2]>=p&&+k.id.split("-")[2]<=u).map(k=>[k.t,k.residual]);o.push({key:s,title:d,unit:"km",range:[b[0][0],b.at(-1)[0]],rows:b,color:Ie[1],note:"DERIVED · Ground separation at the fitted exposure time for catalog scenes. JSC coordinates are often rounded to half a degree. The curve joins discrete observations."})}}else{const r=i.photos.filter(s=>s.place).map(s=>[s.t,s.missKm]);o.push({key:"cities",title:"Sight lines",unit:"km",range:[r[0][0],r.at(-1)[0]],rows:r,color:Ie[1],note:"DERIVED · From the estimated subpoint to one named city or nearby settlement. A city can be near the edge of the frame. City coordinates come from GeoNames."})}return o}function zi(t){const{range:[e,n],rows:a,rule:i}=t,c=d=>1e3*(d-e)/(n-e),o=Math.max(...a.map(d=>d[1]))*1.07||1,l=d=>189-d*180/o,r=a.map(([d,p],u)=>(u?"L":"M")+c(d).toFixed(2)+" "+l(p).toFixed(2)).join(""),s=t.color||Ie[0];return`<div class="eScale"><span>${U(o,t.places??(o<100?1:0))} ${t.unit}</span><span>${i?i[1]+" threshold":""}</span></div>
 <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="eFade" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${s}" stop-opacity=".32"/><stop offset="1" stop-color="${s}" stop-opacity=".025"/></linearGradient></defs>
 <path d="M0 9H1000M0 54H1000M0 99H1000M0 144H1000M0 189H1000M250 9V189M500 9V189M750 9V189" fill="none" stroke="#304254" stroke-width="1"/>
 <path d="${r}L${c(a.at(-1)[0])} 189L${c(a[0][0])} 189Z" fill="url(#eFade)"/>
 <path d="${r}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke" fill="none"/>
 ${a.length<=135?a.map(([d,p])=>`<path d="M${c(d)} ${l(p)}h.01" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke="${s}" stroke-width="5"/>`).join(""):""}
 ${i?`<path d="M0 ${l(i[0])}h1000" stroke="#ffb888" stroke-dasharray="9 5" stroke-width="1.5"/>`:""}
 <path id="eMarker" d="M0 0V200" stroke="#fff" vector-effect="non-scaling-stroke" stroke-width="1.5"/>
 </svg>
 <input id="eRange" type="range" min="${e}" max="${n}" step="any" aria-label="Scrub ${m(t.title)} by elapsed time">
 <div class="eScale"><span>${ve(e)}</span><span>GET</span><span>${ve(n)}</span></div>`}function Bi(t){const e=t.model.stats;switch(t.id){case"a4":return`<div class="eNumbers">${ne("36,545 ft/s","Inertial speed at entry")+ne("−6.93°","Inertial flight angle")+ne("214 Btu/ft²·s","Peak tabulated heat flux")}</div>
 <p><b>VERIFIED</b> · NASA timed entry at 29,968.54 seconds. <b>DERIVED</b> · The guidance system sent the capsule through two peaks of deceleration. The tabulated convective heat flux peaks five seconds before the first peak g time in table I.</p>
 <div class="eButtons">${T(20809.5,"Apogee")+T(29968.54,"Entry")+T(30040,"Heating peak")+T(30045,"First peak g")+T(30253,"Final entry")+T(30431,"Second peak g")+T(30725.8,"Main chutes")}</div>`;case"a5":return`<div class="eNumbers">${ne("LM-1","Uncrewed flight")+ne("4 s","First descent burn")+ne("383 s","Second ascent burn")}</div>
 <p><b>INFERRED</b> · Follow the test vehicle to staging. The amber marker follows the discarded descent stage. The other path continues with the ascent stage, through a final braking impulse. No crew or command module flew.</p>
 <div class="eButtons">${T(3230,"LM separation")+T(14382,"Short burn")+T(22334,"Stage")+T(e.apogee,"Modeled apogee")+T(27853,"Final burn")}</div>`;case"a6":return`<div class="eNumbers">${ne("132","Distinct frame records")+ne("8.62 s","Fitted frame interval")+ne(e.median+" km","Median for 85 checks")}</div>
 <p><b>INFERRED</b> · A continuous frame sequence traces Africa and North America. The analysis compares 127 published scene locations with seven detailed JSC captions. Two of those captions refer to frames already in the location list.</p>
 <div class="eButtons">${T(125,"Pogo")+T(413,"Engine loss")+T(6928.4,"Senegal")+T(11221.1,"Gulf of California")+T(11614,"Failed restart")+T(e.trajectory.apogee,"Apogee")+T(34709,"Entry")}</div>`;default:return`<div class="eNumbers">${ne("7 h 30 m","Launch offset")+ne("44:19:09","Apollo clock at docking")+ne("19 of 20","Caption clocks agree")}</div>
 <p><b>DERIVED</b> · Subtract 7½ hours from the report’s Soyuz clock to obtain the Apollo clock. <b>INFERRED</b> · The amber marker shows Soyuz approaching the same orbit. The markers merge at globe scale before contact. This view cannot resolve the final meters.</p>
 <div class="eButtons">${T(158160,"Braking")+T(159549,"First capture")+T(170820,"Hatch opens")+T(317600,"Undocking")+T(319419,"Redock")+T(329772,"Final separation")+T(781740,"Entry")}</div>`}}function Oi(t){const{stats:e}=t.model;return t.id==="a4"?`<details class="eReport"><summary>NASA report · 12 scanned pages</summary>
  <p><b>VERIFIED</b> · NASA TN D-5399, PDF page numbers. US government work. Charts are turned for reading. Open a sheet to enlarge. <a href="./documents.html#id=NASA_TN_D_5399&amp;page=31">Read all 81 pages →</a></p>
  <div class="eProof">${[[31,"Entry clock"],[32,"Mass and Mach"],[34,"Launch"],[35,"Injection"],[36,"Entry sequence"],[43,"Ground track"],[44,"Speed and angles"],[45,"Acceleration"],[13,"Mission"],[14,"Entry control"],[15,"Guidance"],[23,"Final entry"]].map(([a,i])=>`<a href="./early/d5399-${a}.webp" target="_blank" rel="noopener">
  <img loading="lazy" src="./early/d5399-${a}.webp" alt=""><small>${a} · ${i}</small></a>`).join("")}</div></details>
  <details><summary>Entry computer, mass and pressure</summary>
  <p><b>VERIFIED</b> · Table I uses a separate guidance computer clock where marked. Program 66 was bypassed. The prose on printed p. 15 gives approximately 30,263 s for final entry, while the table gives 30,253 s.</p>
  <div class="eList">${t.model.events.map(([a,i,c,o])=>T(a,ve(a)+" · "+i+(c?" · P"+c:"")+(o?" · AGC time":""))).join("")}</div>
  <p><b>VERIFIED</b> · Table II retains the printed weights and masses. The entry row gives 369.7 slugs and 11,959 lb. <b>DERIVED</b> · Multiplication by 32.174 ft/s² gives about 11,895 lbf. The discrepancy remains open.</p>
  <table><thead><tr><th>GET · s</th><th>Mach</th><th>Slugs</th><th>lb</th></tr></thead>
  <tbody>${t.model.mass.map(([a,i,,,c,o])=>`<tr><td>${T(a,String(a))}</td><td>${i}</td><td>${c}</td><td>${U(o,0)}</td></tr>`).join("")}</tbody></table>
  <p><b>DERIVED</b> · A separate transcription gives 44 retained TM X-58091 samples. At 30,044 s, ρ = 3.44 × 10⁻⁵ lbm/ft³ and V = 31,280 ft/s give q ≈ 25.04 kPa. The measured stagnation pressure is 7.25 psia. The original heating PDF was unavailable for a fresh reading.</p></details>
  <details><summary>Model and checks · Height, heading and two burns</summary>
  <p><b>INFERRED</b> · A turning launch plane meets a parking orbit, then a two-body coast through the reported 9,769 nmi apogee. Restart and the short first SPS burn share one model impulse at ${U(e.t1)} s. The second burn uses ${U(e.t2,0)} s. Impulses approximate the maneuver and do not replace ignition times.</p>
  <p><b>DERIVED</b> · Propagating backward from entry gives a ${e.inc}° coast and a formal perigee ${Math.abs(e.peri)} km below a 6,374 km reference radius. This is the unflown continuation of an Earth-intersecting ellipse. Varying the last impulse by ±60 s and azimuth between 67° and 68° gives the photo sensitivity values.</p>
  <p><b>DERIVED</b> · Relative heading and speed are integrated on WGS 84, starting from the first map point. Across 20 other points read from figure 7a the median miss is ${e.groundMedianKm} km, maximum ${e.groundMaxKm} km. Across ${e.heightN} height checks the median difference is ${e.heightMedianFt} ft. The sources share underlying trajectory data. Splashdown drift after 30,700 s is interpolated.</p>
  <p><b>VERIFIED</b> · Figure 1b shows 03:11:26.6 for restart. The reading 03:31:26.6 in the text extraction is wrong.</p></details>`:t.id==="a5"?`<details open><summary>Flight test · From the pad to staging</summary>
 <p><b>VERIFIED</b> · NASA SP-4206, chapter 11, describes AS-204’s reuse for the uncrewed lunar module and confirms successful separation. <b>INFERRED</b> · The first descent burn stopped early when measured acceleration lagged behind guidance expectations. Mission control switched to a backup test sequence.</p>
 <table><thead><tr><th>GCAT</th><th>Vehicle</th><th>Orbit · km</th></tr></thead><tbody>
 <tr><td>S03108</td><td>S-IVB</td><td>162 × 214</td></tr><tr><td>S03107</td><td>Descent</td><td>167 × 336</td></tr><tr><td>S03106</td><td>Ascent</td><td>171 × 980</td></tr></tbody></table>
 <p><b>INFERRED</b> · The descent orbit uses the UN registration reproduced in GCAT. A later catalog gives 169 × 338 km. Different epochs and missing orientation angles make a unique track impossible. The ascent model uses the listed −620 × 222 km disposal ellipse from the middle of the last reported 383 s burn. The chosen plane stays at 31.6°. The mission clock stops before a modeled impact.</p>
 <p>${oe(t.sources[8].url,"UN registration in GCAT")} · ${oe(t.sources[7].url,"SP-4206, chapter 11")}</p></details>`:t.id==="a6"?`<details><summary>Photo clocks and ground-track checks</summary>
 <p><b>INFERRED</b> · 42 scene centers constrain a low Earth orbit with Earth’s oblateness included to first order. Its fitted inclination is ${U(e.orbit[1],3)}°. The nominal frame interval is ${U(e.orbit[7],3)} seconds. Five caption heights constrain the altitude. The two caption clocks for 1436 and 1485 set the sequence time. The orbit also uses a weak prior from a secondary parking-orbit account.</p>
 <p><b>DERIVED</b> · At the fitted times the other 85 scene positions miss by a median ${e.median} km, 95th percentile ${e.p95} km, maximum ${e.maxKm} km. For the seven detailed targets, reading the last two digits as arcminutes lowers the median nearest-pass miss from ${e.crossDecimal} km to ${e.crossMinutes} km. The catalog values remain available. A center of view can differ from the point below the spacecraft.</p>
 <p><b>INFERRED</b> · The first printing for frame 938 dates it April 6. Flight records give April 4. Its elapsed time and that of 1462 are several minutes or more than a minute earlier than the fitted sequence. The alternate fit uses the April 12 S-IVB catalog orbit as a prior. Its change in position is one sensitivity test.</p></details>
 <details><summary>Two estimates of apogee</summary>
 <p><b>INFERRED</b> · After the failed S-IVB restart a single equivalent service engine impulse at ${U(e.injection)} s puts the modeled capsule on a 33 × 22,209 km ellipse and meets a provisional 34,709 s entry time. The 442 s and 422 s burn durations conflict. SP-4206 mentions multiple firings. The source for the individual ignition times still needs confirmation.</p>
 <p><b>DERIVED</b> · Substituting GCAT’s 22,533 km apogee at the same impulse time gives a 400,000 ft crossing ${U(e.branch.entry-e.trajectory.entry)} s later. Entry speed changes from ${U(e.trajectory.entryFps,0)} to ${U(e.branch.entryFps,0)} ft/s. Descent to the Pacific uses a schematic curve.</p></details>`:`<details open><summary>Solo science in Earth orbit</summary>
 ${Ea()}</details>
 <details><summary>Rendezvous and reentry clock conversion</summary>
 <p><b>DERIVED</b> · First docking was at 16:09:09 UTC on 17 July. Both columns are elapsed time. Select an Apollo time to jump there. The descent transcription ends 24 s after the rounded catalog duration.</p>
 <table><thead><tr><th>Event</th><th>Apollo</th><th>Soyuz</th></tr></thead><tbody>
 ${e.events.map(([n,a])=>`<tr><td>${m(a)}</td><td>${n<=t.span[1]?T(n,ve(n)):ve(n)}</td><td>${ve(n+27e3)}</td></tr>`).join("")}</tbody></table>
 <p><b>INFERRED</b> · The 8 s between retraction and latch closure is a working interpretation. The transcribed report gives about 0.25 m/s closing speed at contact. Captions for 053 and 056 place the spacecraft 10 m and 9 m apart earlier. The estimated orbital paths do not resolve these ranges. ${oe(t.sources[7].url,"Report excerpts")}</p></details>
 <details><summary>Photo positions, staging and uncertainty</summary>
 <p><b>INFERRED</b> · Five terrestrial landmarks constrain three mean angular rates, a node correction and a launch direction. Five other locations are checks. Earth’s oblateness enters the mean orbit rates. The displayed altitude follows separate catalog and caption controls. The plotted ground points are approximate and can diverge by thousands of kilometers. A named city or nearby town is a broad location reference. The ground point directly below the camera can be far away.</p>
 <p><b>DERIVED</b> · A Baikonur orbit with effective mean altitude ${e.soyuzKm} km can reach the same phase, with a ${e.nodeError}° correction to its node. The model stops plotting a separate Soyuz at first docking. The two undockings are timeline events. The last Apollo descent interpolates a report transcription and the catalog splashdown.</p>
 <p><b>INFERRED</b> · AST-27-2341 prints an invalid GMT hour of 31. The separate elapsed reading is retained. AST-13-797 has a semicolon between the hour and minute. Reading it as a separator reconciles its clocks.</p></details>`}function Hi(t,e){const n=t.t??t.get,a=t.target||t.dm||t.place?.slice(2),i=t.place?oe("https://www.geonames.org/"+t.place[0]+"/",t.place[1]):a?"Catalog scene":"",c=e.id==="a4"?`Caption ${U(t.height,0)} km · model ${U(t.computed)} km`:t.name||t.id,o=e.id!=="a6"||t.thumb,l=o?`<a class="ePreview" href="./photos.html#id=${m(t.id)}"><img src="./mission/thumbs/${m(t.id)}.webp" alt="Open ${m(t.id)} photograph"></a>`:"";let r="";if(e.id==="a4"){const d=t.computed-t.height;r=`<p><b>DERIVED</b> · Model minus caption ${ji(d)}${U(Math.abs(d))} km. Alternative geometry moves this point by up to ${t.uncertainty} km. The caption places the exposure within about a minute. SO-368 Ektachrome · 76 mm lens.</p>`+(t.id.endsWith("200")?`<p>${oe(e.sources[11].url,"Another caption")} gives 9,060 nmi. The linked catalog uses 9,042 nmi.</p>`:t.id.endsWith("580")?"<p>The caption mentions 1969. The mission is dated 1967.</p>":"")}else e.id==="a6"?(t.printed&&(r=`<p><b>INFERRED</b> · Printed ${Tt(t.printed)}. Reading the final digits as minutes gives ${Tt(t.dm)}. Closest pass misses ${t.decimalMiss} km and ${t.dmMiss} km respectively.</p>
    <p>Caption ${t.altMi} mi · model ${U(t.altitude)} km. Alternate model moves the spacecraft ${t.alternativeShift} km at this time.</p>`),t.clock!=null&&(r+=`<p><b>DERIVED</b> · ${oe(e.sources[8].url+"#L"+t.line,"Caption clock")} ${ct(t.clock)}. The sequence places it ${U(Math.abs(n-t.clock))} s ${n>t.clock?"later":"earlier"}. ${T(t.clock,"Use caption")}</p>`),t.catalog&&(r+=`<p><b>DERIVED</b> · ${m(t.feature||"")} · ${t.cloud}% cloud. ${t.check==="held"?"Held out of location fit":"Used for location fit"} · ${t.residual} km at sequence time, ${t.offset} km at closest approach.</p>`)):(r=`<p><b>DERIVED</b> · Revolution ${t.rev}. GMT ${t.day}:${Un(t.hour)}${t.separator?";":":"}${Un(t.minute)} · ${t.match?"agrees with GET":"invalid GMT hour, using GET"}. Caption altitude ${t.altitude} km. Model ${t.computed} km.</p>`,t.place&&(r+=`<p><b>INFERRED</b> · ${t.check==="held"?"Held-out location":"Location used in fit"}. The reference town is ${U(t.missKm,0)} km from the modeled subpoint. The closest local pass is ${t.minimumKm} km away, ${Math.abs(t.offset)} s ${t.offset<0?"earlier":"later"}.</p>`),t.distance&&(r+=`<p>The caption gives ${t.distance} m of separation. This reading has no independent range check here.</p>`));const s=t.url?oe(t.url,"NASA caption"):oe(e.sources[9].url+"#L"+(t.catalog+1),"JSC index row");return`${l}<div><h4>${m(c)}</h4>${a?`<p>${i} · ${Tt(a)}</p>`:""}${r}
 <div class="eButtons">${T(n,(e.id==="a6"?"Fit ":"GET ")+ve(n))}${s}${o||e.id==="a6"?`<a href="./photos.html#id=${m(t.id)}">Photo record →</a>`:`<a href="https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=AS06&amp;roll=2&amp;frame=${t.id.split("-").at(-1)}" target="_blank" rel="noopener">JSC lookup ↗</a>`}</div></div>`}function Gi(t,e,n,a,i){const c=n.report.early,o=c.model.photos,l=Vi(n),r=l.find(f=>f.key===i.get("trace")),s=o.findIndex(f=>f.id===i.get("frame")||f.id===i.get("photo"));let d=s<0?e.id==="a6"?o.findIndex(f=>f.id.endsWith("938")):0:s,p=0,u=r||(e.id==="a4"&&i.get("report")==="on"&&s<0&&(!i.has("elapsed")||Number(i.get("elapsed"))>=29968.54)?l[1]:l[0]);t.hidden=!1,t.innerHTML=`<div class="eTop"><div><small>INFERRED · FLIGHT STUDY</small><h3>${na[e.id]}</h3></div>
 <a href="./early/${e.id}.json" download>Data ↓</a></div>
 <div class="eColumns">
 <div class="ePanel">
 <div class="eTools"><select id="eVariable" aria-label="Quantity to plot">${l.map(f=>`<option value="${f.key}">${f.title}</option>`).join("")}</select><output id="eValue"></output></div>
 <div id="eChart"></div>
 <p class="eLegend" id="eLegend"></p>
 <div class="eTools"><button id="eFocus">Show interval</button><button id="eReturn">View in 3D ↑</button></div>
 </div>
 <div class="eSummary">${Bi(c)}</div>
 </div>
 <section class="ePanel eReader" ${o.length?"":"hidden"} aria-label="Photograph checks">
 <div class="eTools"><h4>${o.length} frame checks</h4><span id="eTarget"></span></div>
 <div class="eChoose"><button id="ePrev" aria-label="Previous catalog scene">←</button><select id="ePhoto" aria-label="Select a frame for comparison">${o.map((f,D)=>`<option value="${D}">${m(f.id)}${f.name?" · "+m(f.name):""}</option>`).join("")}</select><button id="eNext" aria-label="Next catalog scene">→</button></div>
 <div class="eDetail" id="eDetail"></div></section>
 ${Oi(c)}
 <details><summary>Sources, rights and model files</summary>
 <p><b>INFERRED</b> · Motion between reported controls is approximate. The estimates give mission context. They cannot establish exact shutter times, lens pose or relative range.</p>
 <p><b>DERIVED</b> · J2000 vectors in kilometers with seconds since Apollo launch. Earth orientation from IERS, Earth–Moon geometry from JPL DE421. Maximum sampled midpoint change after compression is ${U(Math.max(...c.knots.map(f=>f.maxKm))*1e3)} m. This checks the file representation only.</p>
 <p>Orbital elements adapted from ${oe("https://planet4589.org/space/gcat/","Jonathan McDowell, GCAT")}, ${oe("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}. Open sources individually for their terms. External catalog records are links.</p>
 <ul>${c.sources.map(f=>`<li>${oe(f.url,f.title)} <small>${f.label} · ${m(f.confidence)} · ${m(f.rights)}</small></li>`).join("")}</ul>
 <a href="./early/${e.id}.bin" download>Orbit vectors ↓</a> <code>SHA-256 ${c.hash}</code>
 ${c.model.reportSHA?`<code>TN D-5399 PDF · SHA-256 ${c.model.reportSHA}</code>`:""}
 </details>`;const b=f=>t.querySelector("#"+f),k=b("eVariable"),L=b("ePhoto"),h=b("eValue");let y,w,E=-1;function M(f,D=!1){if(p=f,!D&&E>=0&&Math.abs(E-f)<.09)return;E=f;const[N,Y]=u.range,$=be((f-N)/(Y-N),0,1);y.setAttribute("transform","translate("+1e3*$+" 0)"),y.style.visibility=f>=N-.01&&f<=Y+.01?"visible":"hidden",w.value=String(be(f,N,Y));const se=u.rows;let _=0,ke=se.length-1;for(;ke-_>1;){const O=_+ke>>1;f>=se[O][0]?_=O:ke=O}const Qe=f-se[_][0]<=se[ke][0]-f?se[_]:se[ke],gt=U(Qe[1],u.places??1)+" "+u.unit,Ye=f>=N-.01&&f<=Y+.01;h.textContent=Ye?gt+" · "+ve(Qe[0]):"Outside interval",w.setAttribute("aria-valuetext",ve(be(f,N,Y))+(Ye?" · nearest sample "+gt:"")),b("eFocus").textContent=Ye?"Restart interval":"Show interval"}function x(f=!1){const D=new URLSearchParams({elapsed:String(Number(p.toFixed(2))),trace:u.key,report:"on"});f&&o[d]&&D.set("frame",o[d].id),history.replaceState(null,"","#"+e.id+"?"+D)}function F(){b("eChart").innerHTML=zi(u),y=t.querySelector("#eMarker"),w=b("eRange"),k.value=u.key,w.oninput=()=>a(Number(w.value)),w.onchange=()=>x(),b("eLegend").textContent=u.note+" Readout follows the nearest sample.",M(p,!0)}function K(f,D){if(!o.length)return;d=be(f,0,o.length-1),L.selectedIndex=d;const N=o[d],Y=N.t??N.get;b("eDetail").innerHTML=Hi(N,c),b("eTarget").textContent="Modeled subpoint · "+Tt(ma(n,Y)),b("ePrev").disabled=!d,b("eNext").disabled=d===o.length-1,D&&((Y<u.range[0]||Y>u.range[1])&&(u=l[0],F()),a(Y),x(!0))}return k.onchange=()=>{u=l.find(f=>f.key===k.value),F(),(p<u.range[0]||p>u.range[1])&&a(u.rows[0][0]),x()},L.onchange=()=>K(L.selectedIndex,!0),b("ePrev").onclick=()=>K(d-1,!0),b("eNext").onclick=()=>K(d+1,!0),b("eFocus").onclick=()=>{a(u.rows[0][0]),x()},b("eReturn").onclick=()=>{const f=document.getElementById("sky");f.scrollIntoView({block:"center"}),f.focus({preventScroll:!0})},t.onclick=f=>{const D=f.target.closest("[data-time]");if(!D)return;const N=Number(D.dataset.time);c.id==="a4"&&N>=29968.54&&(N>u.range[1]||N<u.range[0]||u.key==="coast")&&(u=l[1],F()),(N<u.range[0]||N>u.range[1])&&(u=l[0],F()),a(N),x(!!D.closest(".eDetail"))},F(),K(d,!1),f=>M(f)}const nt=384;function qi(){const t=new Float32Array((nt+1)*3),e=new C,n=new C;let a=0,i=0,c=-1e6,o;const l={line:t,lo:a,hi:i,cursor:0,update(r,s,d=!1){const p=d||r!==o||Math.abs(s-c)>75||s<a||s>i;if(p){const u=r.report.phase,b=Math.min(u.restart-80,Math.max(u.insertion+80,s));Fe(r,b+.5,e),Fe(r,b-.5,n).sub(e);const k=398600.4418,L=1/(2/(Fe(r,b,e).length()*1e3)-n.lengthSq()*1e6/k),h=Math.max(4400,Math.min(8400,Math.PI*2*Math.sqrt(L**3/k)||5400)),y=r.span[1];a=Math.max(0,Math.min(y-h,s-h*.5)),i=Math.min(y,a+h);for(let w=0;w<=nt;w++)Fe(r,a+(i-a)*w/nt,e).toArray(t,w*3);c=s,o=r,l.lo=a,l.hi=i}return l.cursor=Math.max(0,Math.min(nt,Math.floor(nt*(s-a)/(i-a)))),p}};return l}const Vn=new _t,St=new C;class ga extends Va{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new En(e,3)),this.setAttribute("uv",new En(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,a=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),a.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new Qt(n,6,1);this.setAttribute("instanceStart",new Be(i,3,0)),this.setAttribute("instanceEnd",new Be(i,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=this.attributes.instanceColorStart;if(a!==void 0&&a.count===n.length/6)a.data.array=n,a.data.needsUpdate=!0;else{const i=new Qt(n,6,1);this.setAttribute("instanceColorStart",new Be(i,3,0)),this.setAttribute("instanceColorEnd",new Be(i,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new za(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _t);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Vn.setFromBufferAttribute(n),this.boundingBox.union(Vn))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let i=0;for(let c=0,o=e.count;c<o;c++)St.fromBufferAttribute(e,c),i=Math.max(i,a.distanceToSquared(St)),St.fromBufferAttribute(n,c),i=Math.max(i,a.distanceToSquared(St));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}At.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Oa},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Et.line={uniforms:Qn.merge([At.common,At.fog,At.line]),vertexShader:`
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
		`};class fn extends Ba{constructor(e){super({type:"LineMaterial",uniforms:Qn.clone(Et.line.uniforms),vertexShader:Et.line.vertexShader,fragmentShader:Et.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Ht=new ft,zn=new C,Bn=new C,H=new ft,G=new ft,le=new ft,Gt=new C,qt=new Yt,q=new Ha,On=new C,xt=new _t,kt=new Xn,ce=new ft;let he,_e;function Hn(t,e,n){return ce.set(0,0,-e,1).applyMatrix4(t.projectionMatrix),ce.multiplyScalar(1/ce.w),ce.x=_e/n.width,ce.y=_e/n.height,ce.applyMatrix4(t.projectionMatrixInverse),ce.multiplyScalar(1/ce.w),Math.abs(Math.max(ce.x,ce.y))}function Wi(t,e){const n=t.matrixWorld,a=t.geometry,i=a.attributes.instanceStart,c=a.attributes.instanceEnd,o=Math.min(a.instanceCount,i.count);for(let l=0,r=o;l<r;l++){q.start.fromBufferAttribute(i,l),q.end.fromBufferAttribute(c,l),q.applyMatrix4(n);const s=new C,d=new C;he.distanceSqToSegment(q.start,q.end,d,s),d.distanceTo(s)<_e*.5&&e.push({point:d,pointOnLine:s,distance:he.origin.distanceTo(d),object:t,face:null,faceIndex:l,uv:null,uv1:null})}}function Ji(t,e,n){const a=e.projectionMatrix,c=t.material.resolution,o=t.matrixWorld,l=t.geometry,r=l.attributes.instanceStart,s=l.attributes.instanceEnd,d=Math.min(l.instanceCount,r.count),p=-e.near;he.at(1,le),le.w=1,le.applyMatrix4(e.matrixWorldInverse),le.applyMatrix4(a),le.multiplyScalar(1/le.w),le.x*=c.x/2,le.y*=c.y/2,le.z=0,Gt.copy(le),qt.multiplyMatrices(e.matrixWorldInverse,o);for(let u=0,b=d;u<b;u++){if(H.fromBufferAttribute(r,u),G.fromBufferAttribute(s,u),H.w=1,G.w=1,H.applyMatrix4(qt),G.applyMatrix4(qt),H.z>p&&G.z>p)continue;if(H.z>p){const E=H.z-G.z,M=(H.z-p)/E;H.lerp(G,M)}else if(G.z>p){const E=G.z-H.z,M=(G.z-p)/E;G.lerp(H,M)}H.applyMatrix4(a),G.applyMatrix4(a),H.multiplyScalar(1/H.w),G.multiplyScalar(1/G.w),H.x*=c.x/2,H.y*=c.y/2,G.x*=c.x/2,G.y*=c.y/2,q.start.copy(H),q.start.z=0,q.end.copy(G),q.end.z=0;const L=q.closestPointToPointParameter(Gt,!0);q.at(L,On);const h=Ga.lerp(H.z,G.z,L),y=h>=-1&&h<=1,w=Gt.distanceTo(On)<_e*.5;if(y&&w){q.start.fromBufferAttribute(r,u),q.end.fromBufferAttribute(s,u),q.start.applyMatrix4(o),q.end.applyMatrix4(o);const E=new C,M=new C;he.distanceSqToSegment(q.start,q.end,M,E),n.push({point:M,pointOnLine:E,distance:he.origin.distanceTo(M),object:t,face:null,faceIndex:u,uv:null,uv1:null})}}}class Ki extends jt{constructor(e=new ga,n=new fn({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,a=e.attributes.instanceEnd,i=new Float32Array(2*n.count);for(let o=0,l=0,r=n.count;o<r;o++,l+=2)zn.fromBufferAttribute(n,o),Bn.fromBufferAttribute(a,o),i[l]=l===0?0:i[l-1],i[l+1]=i[l]+zn.distanceTo(Bn);const c=e.attributes.instanceDistanceStart;if(c!==void 0&&c.count===n.count)c.data.array=i,c.data.needsUpdate=!0;else{const o=new Qt(i,2,1);e.setAttribute("instanceDistanceStart",new Be(o,1,0)),e.setAttribute("instanceDistanceEnd",new Be(o,1,1))}return this}raycast(e,n){const a=this.material.worldUnits,i=e.camera;if(i===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const c=e.params.Line2!==void 0&&e.params.Line2.threshold||0;he=e.ray;const o=this.matrixWorld,l=this.geometry,r=this.material;_e=r.linewidth+c,l.boundingSphere===null&&l.computeBoundingSphere(),kt.copy(l.boundingSphere).applyMatrix4(o);let s;if(a)s=_e*.5;else{const p=Math.max(i.near,kt.distanceToPoint(he.origin));s=Hn(i,p,r.resolution)}if(kt.radius+=s,he.intersectsSphere(kt)===!1)return;l.boundingBox===null&&l.computeBoundingBox(),xt.copy(l.boundingBox).applyMatrix4(o);let d;if(a)d=_e*.5;else{const p=Math.max(i.near,xt.distanceToPoint(he.origin));d=Hn(i,p,r.resolution)}xt.expandByScalar(d),he.intersectsBox(xt)!==!1&&(a?Wi(this,n):Ji(this,i,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(Ht),this.material.uniforms.resolution.value.set(Ht.z,Ht.w))}}class ba extends ga{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setPositions(a),this}setColors(e){const n=e.length-3,a=new Float32Array(2*n);for(let i=0;i<n;i+=3)a[2*i]=e[i],a[2*i+1]=e[i+1],a[2*i+2]=e[i+2],a[2*i+3]=e[i+3],a[2*i+4]=e[i+4],a[2*i+5]=e[i+5];return super.setColors(a),this}setFromPoints(e){const n=e.length-1,a=new Float32Array(6*n);for(let i=0;i<n;i++)a[6*i]=e[i].x,a[6*i+1]=e[i].y,a[6*i+2]=e[i].z||0,a[6*i+3]=e[i+1].x,a[6*i+4]=e[i+1].y,a[6*i+5]=e[i+1].z||0;return super.setPositions(a),this}fromLine(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}}class Xi extends Ki{constructor(e=new ba,n=new fn({color:Math.random()*16777215})){super(e,n),this.isLine2=!0,this.type="Line2"}}let Gn;const Qi=()=>Gn??=Promise.all([wi(),ta("photos.json").then(ki)]).catch(t=>{throw Gn=void 0,t}),A=t=>document.getElementById(t);class Yi{constructor(e,n,a){this.cam=e,this.sky=n,this.pause=a;const i=A("frameFilter");for(const[l,r]of Object.entries({sequences:"Film sequences",fits:"Earth • camera studies",route:"Crew routes",passes:"Earth orbit · viewing passes",leo:"Earth orbit · caption times",disc8:"A8 Earth limb tests",roll8:"A8 magazine 16/A",camera:"Camera views",map:"Lunar centers",workbook:"A11 workbook",index16:"A16 provisional index",sight16:"A16 sightlines",limb16:"A16 limb conflicts",jsc:"A17 JSC index",crew:"Photographer leads",inventory:"Dimensions",media:"NASA records",review:"Discrepancies"}))i.add(new Option(r,l));A("rollPanel").querySelector("details")?.insertAdjacentHTML("beforeend"," "+Tn("frame-coverage.json","Timing coverage")+" "+Tn("frame-evidence.json","Time comparisons and JSC index")+' <a href="./flight-index16.json" target="_blank" rel="noopener">Apollo 16 time and sightline tests →</a>'),A("openFrame").onclick=()=>this.inspect(),this.dialog.querySelector("button").onclick=()=>this.dialog.close(),this.dialog.onclose=()=>{this.release(),A("scanPanel").replaceChildren()};let o=[0,0];n.addEventListener("pointerdown",l=>o=[l.clientX,l.clientY]),n.addEventListener("pointerup",l=>{if(!this.visible||!this.dots.length||Math.hypot(l.clientX-o[0],l.clientY-o[1])>6)return;const r=n.getBoundingClientRect();let s=l.pointerType==="touch"?20:12,d,p=1/0;for(const u of this.dots){const b=Math.hypot(u.x+r.left-l.clientX,u.y+r.top-l.clientY),k=Math.abs(u.r.p.t-this.latest);(b<s-.3||b<=s+.3&&k<p)&&(s=b,d=u.r,p=k)}d&&this.choose(d,!0)}),A("pinsToggle").onclick=()=>{this.visible=!this.visible,this.marksChanged=!0,A("pinsToggle").setAttribute("aria-pressed",String(this.visible)),this.draw()},A("priorFrame").onclick=()=>this.move(-1),A("nextFrame").onclick=()=>this.move(1),A("frameFilter").onchange=()=>this.filter(),this.search.oninput=()=>this.filter(),this.search.onkeydown=l=>{l.key==="Enter"&&this.shown.length&&this.choose(this.shown[0],!0)},this.select.onchange=()=>{const l=this.shown[this.select.selectedIndex];l&&this.choose(l,!0)},A("followFrames").onclick=()=>this.follow(!0),this.density.onclick=l=>{const r=(l.clientX-this.density.getBoundingClientRect().left)/this.density.clientWidth*this.duration;if(this.timed.length)this.choose(this.nearest(r),!0);else{const s=this.shown.find(d=>d.p.from!=null&&d.p.from<=r&&r<d.p.to);s&&this.choose(s,!0)}}}cam;sky;pause;index;chosen;altOption;timed=[];bars=document.createElement("canvas");marksChanged=!0;viewMatrix=new Yt;lastView=new Yt;projection=new Map;records=[];current;shown=[];overlay=A("exposures");density=A("density");visible=!0;dots=[];segment=[];spans=[];generation=0;duration=0;latest=0;active;point;jump;lastFollow=0;key="";savedCatalog;release=()=>{};dialog=A("flightScan");async inspect(){const e=this.current;if(!e)return;this.pause();const{id:n,photo:a}=e,i="./photos.html#id="+encodeURIComponent(n);if(!a||!a.scans?.length&&!Dn(a)&&!a.hosted){location.href=i;return}const c=A("scanPanel");this.dialog.querySelector("strong").textContent=n,this.dialog.querySelector("a").href=i,c.textContent="Loading catalog…",this.dialog.showModal();try{const[o,l]=await(this.savedCatalog??=Promise.all(["scans","scan-albums"].map(r=>ta(r+".json"))));this.dialog.open&&this.current===e&&(this.release=Si(c,a,o,l,null,()=>{}))}catch{this.savedCatalog=void 0,c.textContent="Unable to load this scan. Open photo details for source links."}}get select(){return A("frameSelect")}get search(){return A("frameSearch")}clear(){this.marksChanged=!0,this.generation++,this.dialog.open&&this.dialog.close(),A("photoClock").textContent="",this.active=void 0,this.current=void 0,this.key="",this.dots=[],this.records=[],this.timed=[],this.shown=[],this.segment=[],this.index=void 0,this.chosen=void 0,this.altOption=void 0,this.projection.clear(),this.latest=0,this.search.value="",A("frameFilter").value="";for(const e of["exposures","rollPanel","pinsToggle","density","openFrame"])A(e).hidden=!0}async load(e,n,a,i){const c=this.generation,[o,l]=await Qi();if(c!==this.generation)return;this.index=o;const r=e.id==="astp"?75:+e.id.slice(1),s=new Map(l.filter(h=>h.m===r).map(h=>[h.id,h]));if(this.records=Object.entries(o.frames).filter(([,h])=>h.m===r).map(([h,y])=>({id:h,p:y,photo:s.get(h)})),!this.records.length)return;this.active=e,this.point=n,this.jump=a,this.duration=e.duration_s||0,this.records.sort((h,y)=>(h.p.t??h.p.from??1/0)-(y.p.t??y.p.from??1/0)||h.id.localeCompare(y.id));const d=this.records.filter(h=>h.p.from!=null&&h.p.t==null),p=this.records.reduce((h,y)=>h+(y.photo?.scans?.length||0),0);A("rollStats").textContent=this.records.length.toLocaleString()+" records · "+p.toLocaleString()+" scans · "+this.records.filter(h=>h.p.t!=null).length.toLocaleString()+" timed · "+d.length.toLocaleString()+" intervals"+(o.evidence?r===16&&!o.index16?" · A16 editorial index unavailable":"":" · Base catalog only"),A("rollPanel").hidden=!1,this.overlay.hidden=!this.duration,A("pinsToggle").hidden=!this.duration,this.filter(!1);const u=new URLSearchParams(location.hash.split("?")[1]),b=u.get("frame")===i&&!u.has("photo"),k=u.get("cue")||(b?"pass":""),L=this.records.find(h=>h.id===i);L?this.choose(L,!b,!1,k):this.follow(!1)}nearest(e){let n=0,a=this.timed.length;for(;n<a;){const i=n+a>>1;this.timed[i].p.t<e?n=i+1:a=i}return n&&(!this.timed[n]||e-this.timed[n-1].p.t<=this.timed[n].p.t-e)&&n--,this.timed[n]}follow(e){if(this.timed.length)this.choose(this.nearest(this.latest),e);else if(this.shown.length){const n=this.shown.find(a=>a.p.from!=null&&a.p.from<=this.latest&&a.p.to>=this.latest);this.choose(n||this.shown[0],!1)}}filter(e=!0){const n=A("frameFilter").value,a=this.search.value.toLowerCase().trim();this.shown=this.records.filter(i=>{const{p:c,photo:o}=i;return n==="timed"&&c.t==null||n==="window"&&(c.t!=null||c.from==null)||n==="other"&&(c.t!=null||c.from!=null)||n==="scan"&&!o?.scans?.length||An(c,n)===!1?!1:!a||[i.id,o?.caption,si(c),...o?.scans||[]].join(" ").toLowerCase().includes(a)}),this.timed=this.shown.filter(i=>i.p.t!=null&&i.p.t>=0&&i.p.t<=this.duration&&i.p.kind!=="ground"),this.density.hidden=!this.duration||!this.timed.length&&!this.shown.some(i=>i.p.from!=null),A("followFrames").hidden=!this.timed.length,this.density.title=this.timed.length?"Timed photographs. Select the nearest frame.":"Overlapping intervals. Select a record covering that time.",this.key="",this.buildDensity(),this.project(!1),this.altOption=void 0,this.select.innerHTML=this.shown.map(({id:i,p:c})=>`<option value="${m(i)}">${m(i)} · ${tt(c)}</option>`).join(""),e&&(this.shown.length?this.choose(this.shown[0],!0):(A("frameDetails").textContent="No records match this search.",this.current=void 0,this.chosen=void 0,A("openFrame").hidden=!0,this.segment=[],this.refresh()))}move(e){const n=this.shown[this.select.selectedIndex+e];n&&this.choose(n,!0)}refresh(){const e=this.select.selectedIndex;A("priorFrame").toggleAttribute("disabled",e<=0),A("nextFrame").toggleAttribute("disabled",e<0||e>=this.shown.length-1),this.marksChanged=!0,this.draw(),this.paintDensity()}choose(e,n,a=!0,i=""){if(!this.active)return;this.shown.includes(e)||(this.search.value="",A("frameFilter").value="",this.filter(!1)),this.altOption&&this.current&&(this.altOption.textContent=this.current.id+" · "+tt(this.current.p)),this.altOption=void 0,this.current=e,this.select.value=e.id;const{id:c,photo:o}=e,l=oi(this.index,e.p),r=l.find(x=>x.key===i)||l[0],s=this.chosen=r.frame;s!==e.p&&(this.altOption=this.select.selectedOptions[0],this.altOption.textContent=c+" · "+tt(s));const d=this.active.events.find(x=>x.id===s.event),p=$n(c),u=o?Dn(o)||(o.contact?"./"+o.contact.file:o.field?"./"+o.field.file:""):"",b=o?.hosted?"Open hosted scan":o?.scans?.length?"Open original"+(o.scans.length>1?"s":""):"Photo record",k=s.kind==="surface"?"Landing area":s.kind==="ground"?"Ground record":s.kind==="flight"?"Flight":"Unlocated",L=A("openFrame");L.hidden=!1,L.innerHTML=(u?'<img alt="" src="'+u+'">':"")+"<span>"+m(c)+"<small>"+b+" →</small></span>";const h=r.key.startsWith("stereo")||r.key.startsWith("test")?"Geometry test only. The exposure time is unknown.":wt(s)?"Lunar module. The command module marker shows a different vehicle.":ri(s)?"Camera fit on the modeled flight path. The actual shutter time is unknown.":s.kind==="ground"?"Ground record. No spacecraft location assigned.":s.t!=null?(s.kind==="surface"?"Surface context at the landing area.":"Time cue on the modeled flight path.")+" The shutter time may differ.":Mn(s).length>1?"Separate bands show candidate passes. Choose a pass to compare the view.":s.from!=null?"The band marks the available interval. The exact exposure time is unknown.":"No exposure time or spacecraft position assigned.",y=s.kind==="surface"?' <a class="btn" href="./mission/walk.html#a'+s.m+'">Photo walk</a>':"",w=s.track?.map(([x,F])=>`<a class="btn" href="${m(li(s.m,x,F))}">Play ${m(x[0].toUpperCase()+x.split("-")[0].slice(1))} · EVA ${x.at(-1)} →</a>`).join("")||"",E=ci(s)?`<a class="btn" href="${m($n(c,!0))}">${di(s)||(An(s,"camera")?"Camera view":"Overhead map")} →</a>`:"",M=l.length>1?`<label class="compareCues">Time source<select aria-label="Compare time references for this frame" id="cueSelect">
   ${l.map(x=>`<option value="${m(x.key)}"${x===r?" selected":""}>${m(x.frame.basis)} · ${tt(x.frame)}</option>`).join("")}
   </select></label>`:"";if(A("frameDetails").innerHTML=`<a href="${p}" class="frameImage">${u?'<img src="'+u+'" alt="'+m(c)+'">':"<span>"+m(c.split("-").at(-1))+"</span>"}</a>
   <div><strong>${m(c)}</strong> <span class="cue">${tt(s)}</span>
   <p>${m(s.label)} · ${m(s.basis)} · ${k}${s.conflict?" · Check sources":""}</p>
   ${s.study?`<p>INFERRED · ${m(s.study.title)}. ${s.study.inherited?"Alignment uses frame 2650. ":""}<a class="btn" href="${m(hi(s.study))}">Compare alignment →</a></p>`:""}
   ${ui(c,s)}
   ${pi(s,"path")}
   ${s.leo?`<p>${m(Xa(s.leo,s.earlier?.target))} <a class="btn" href="${m(s.leo.sourceUrl)}">NASA record</a></p>`:""}
   ${s.disc8?`<p>${m(s.disc8.subject)} · ${s.basis===fi?"Radius-based time rounded to a minute. ":""}Low confidence. ${m(s.disc8.note)}</p>`:""}
   ${s.index16?`<p>${m(s.index16.caption)} · INFERRED</p>`:""}
   <p>${h} ${m(mi(s))} ${d?"Prior event · "+m(d.label):""}</p>
   ${M}
   <a class="btn" href="${p}">${b} →</a>${E}${o?.station2?` <a class="btn" href="./photos.html#m=17&type=station2&id=${m(c)}&view=stereo">3D boulder →</a>`:""}${xi(c)?` <a class="btn" href="./photos.html#m=12&type=surveyor&id=${m(c)}&view=stereo">3D Surveyor III →</a>`:""}${w}${y}${gi(s,c)}${bi(c)}${s.disc8?.fit?` <a class="btn" href="${m(yi(c))}">Measure the disc →</a>`:""}${o?.plate||o?.edition?.earth?` <a class="btn" href="./earth.html#${m(c)}">Earth lab →</a>`:""}
   <a href="${m(s.source)}" target="_blank" rel="noopener">Evidence →</a></div>`,M){const x=A("cueSelect");x.onchange=()=>{this.choose(e,!0,!0,x.value),A("cueSelect").focus({preventScroll:!0})}}this.range(),n&&this.duration&&(s.t!=null||s.from!=null)&&this.jump?.(s.t??s.from),a&&n&&history.replaceState(null,"",vi(c,s.m,r.key)),this.refresh()}range(){this.segment=[];const e=this.chosen;if(this.spans=e?Mn(e):[],this.density.dataset.windows=String(this.spans.length),!(!e||wt(e)||e.t!=null||e.from==null||e.to==null||!this.point||!this.duration))for(const{from:n,to:a}of this.spans){const i=this.active&&ea[this.active.id]?Math.min(a-n,dt(this.active.id)):a-n,c=[],o=this.spans.length===1?480:120;for(let l=0;l<=o;l++)c.push(this.point(n+i*l/o,e.kind==="surface"));this.segment.push(c)}}project(e=!0){!this.active||!this.point||!this.duration||(this.marksChanged=!0,e&&this.projection.clear(),this.dots=this.timed.filter(n=>!wt(n.p)).map(n=>{const a=n.p.kind+n.p.t;return this.projection.has(a)||this.projection.set(a,this.point(n.p.t,n.p.kind==="surface")),{r:n,v:this.projection.get(a),x:-1e5,y:-1e5}}),e&&(this.range(),this.paintDensity(),this.draw()))}tick(e,n){if(this.latest=e,!this.active||!this.duration||n&&performance.now()-this.lastFollow<150)return;const a=A("photoClock");if(a.textContent="T+ "+ct(e)+" · Atlas GET "+ct(ln(this.active.id==="a17"?17:0,e)),this.lastFollow=performance.now(),this.timed.length){const i=this.nearest(e);this.key!==i.id&&(A("followFrames").textContent="Nearest · "+i.id,this.key=i.id)}this.paintDensity()}buildDensity(){if(this.density.hidden)return;const e=this.bars,n=600,a=28;e.width=n,e.height=a;const i=e.getContext("2d"),c=new Uint16Array(n);for(const l of this.timed)c[Math.min(n-1,Math.floor(l.p.t/this.duration*n))]++;if(!this.timed.length){const l=new Int32Array(n+1);for(const{p:s}of this.shown)s.from!=null&&s.to!=null&&(l[Math.floor(s.from/this.duration*n)]++,l[Math.ceil(s.to/this.duration*n)]--);let r=0;for(let s=0;s<n;s++)r+=l[s],c[s]=r}const o=Math.log1p(Math.max(...c));i.fillStyle=this.timed.length?"#8abdd2":"#334e69",c.forEach((l,r)=>{l&&i.fillRect(r,a,1,-(4+(a-4)*Math.log1p(l)/o))})}paintDensity(){if(this.density.hidden)return;const e=this.density,n=this.bars.width,a=this.bars.height;(e.width!==n||e.height!==a)&&(e.width=n,e.height=a);const i=e.getContext("2d");i.clearRect(0,0,n,a),i.drawImage(this.bars,0,0);const c=this.chosen;if(c)if(i.fillStyle="#ffb95494",c.t!=null)i.fillRect(c.t/this.duration*n-1,0,3,a);else for(const{from:o,to:l}of this.spans)i.fillRect(o/this.duration*n,0,Math.max(1.5,(l-o)/this.duration*n),a);i.fillStyle="#fff",i.fillRect(this.latest/this.duration*n,0,1.5,a)}draw(){const e=this.overlay;if(e.hidden)return;const n=e.clientWidth,a=e.clientHeight,i=Math.min(2,devicePixelRatio);(e.width!==Math.round(n*i)||e.height!==Math.round(a*i))&&(e.width=Math.round(n*i),e.height=Math.round(a*i),this.marksChanged=!0);const c=this.viewMatrix.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);if(!this.marksChanged&&this.lastView.equals(c))return;this.lastView.copy(c),this.marksChanged=!1;const o=e.getContext("2d");if(o.setTransform(i,0,0,i,0,0),o.clearRect(0,0,n,a),!this.visible)return;const l=new C,r=d=>(l.copy(d).applyMatrix4(c),l.x=(l.x+1)*n/2,l.y=(1-l.y)*a/2,Math.abs(l.z)<1);for(const d of this.segment){let p=!1;o.beginPath();for(const u of d){if(!r(u)){p=!1;continue}p?o.lineTo(l.x,l.y):o.moveTo(l.x,l.y),p=!0}o.strokeStyle="#ffbb55ac",o.lineWidth=6,o.stroke(),this.chosen?.kind==="surface"&&r(d[0])&&(o.beginPath(),o.arc(l.x,l.y,14,0,Math.PI*2),o.lineWidth=3,o.stroke())}o.fillStyle="#ffc675be";for(const d of this.dots){if(!r(d.v)){d.x=d.y=-1e5;continue}d.x=l.x,d.y=l.y,o.fillRect(l.x-1.5,l.y-1.5,3,3)}const s=this.chosen;if(s?.t!=null&&!wt(s)&&s.kind!=="ground"&&this.point&&r(this.projection.get(s.kind+s.t)||this.point(s.t,s.kind==="surface"))){const{x:d,y:p}=l;o.strokeStyle="#ffbd55",o.lineWidth=2.5,o.beginPath(),o.arc(d,p,13,0,Math.PI*2),o.stroke()}}}const v=t=>document.getElementById(t),we=v("scrub"),mn=Ia((await(await fetch("./mission/data/core.json")).json()).missions).map(Aa),Zi=["Ground test","Saturn V test","Lunar module test","Saturn V test","Crewed Earth orbit","Lunar orbit","Earth orbit rehearsal","Landing rehearsal","Tranquility Base","Ocean of Storms","Emergency return","Fra Mauro","Hadley–Apennine","Descartes","Taurus–Littrow","Orbital docking"],Wt="https://github.com/Off-Nominal/artemis-history/tree/aed9ad7ee4856f138e9dd22c6445055df3094483",tn=[["I","Uncrewed lunar orbit","Orion flew beyond the Moon into a distant retrograde orbit. This preflight solution shows the planned track from outbound flight through return.","https://github.com/JackCSheehan/artemis-I-trajectory-visualization/tree/67ded80f10c40e6e7aa3602d3692aa72a88cb8c6/data"],["II","Crewed lunar flyby","Reid Wiseman, Victor Glover, Christina Koch and Jeremy Hansen aboard Orion. Follow the outbound loop around Earth, the lunar flyby and the return. Coverage starts after separation.","https://github.com/kandref/artemis-ii-analysis/tree/884cf1780e1835b6e41e8487bb341a7ac89c2dc8"],["III","Earth orbit demonstration","Proposed rendezvous and docking tests in low Earth orbit to check how Orion and lunar lander systems work together.",Wt],["IV","Lunar landing objective","A proposed crewed landing and return. The destination and schedule remain subject to mission planning.",Wt],["V","Follow-on landing","A proposed follow-on surface mission. No verified flight solution is available in this archive.",Wt]],Jt=[...mn.map((t,e)=>({id:t.id,name:t.name,title:Zi[e]})),...tn.map(([t,e],n)=>({id:"art"+(n+1),name:"Artemis "+t,title:e}))],De=v("sky"),gn=new Pa({canvas:De,antialias:!0,alpha:!0});gn.setPixelRatio(Math.min(2,devicePixelRatio));const Xe=new qa,ie=new Wa(38,1,.001,8e3),Ne=new ai(ie,De),W=new Za(v("radio"),(t,e,n,a)=>{if(re(!1),t!=null&&Se(t/R),e)history.replaceState(null,"","#"+g+"?clip="+encodeURIComponent(e));else if(a!=null)history.replaceState(null,"","#"+g+"?reel="+a);else if(n?.startsWith("radio=calls&call=")){const i=t==null?"":"&elapsed="+Math.round(t);history.replaceState(null,"","#"+g+"?"+n+i)}else if(n&&t!=null){const i=n==="guide"?"radio=guide":"record="+encodeURIComponent(n);history.replaceState(null,"","#"+g+"?"+i+"&elapsed="+Math.round(t)),v("plot").scrollIntoView({block:"start"}),we.focus({preventScroll:!0})}}),Ge=new Yi(ie,De,()=>{W.pause(),re(!1)});Ne.enablePan=!1;const es=new ResizeObserver(()=>{const{clientWidth:t,clientHeight:e}=De;!t||!e||(gn.setSize(t,e,!1),ie.aspect=t/e,ie.updateProjectionMatrix(),bn())});es.observe(De);function ya(t){const e=new Ja().load(t,()=>Vt());e.colorSpace=Ka;const n=new jt(new Yn(1,64,48),new cn({map:e}));return Xe.add(n),n}const Ke=ya("./media/earth.jpg"),je=ya("./moon.jpg"),Ce=new jt(new Yn(1,24,18),new cn({depthTest:!1}));Ce.renderOrder=2;Xe.add(Ce);const ue=new jt(Ce.geometry,new cn({color:"#ffc376",depthTest:!1}));ue.renderOrder=3;ue.visible=!1;Xe.add(ue);let at,nn;const Dt=[Ke,je,Ce,ue].map((t,e)=>{const n=document.createElement("span");return v("labels").append(n),n.className=e===2?"craft":"",n.textContent=["Earth","Moon","Orion"][e],{target:t,label:n}});let an,qe,z=!0,xe=!0,$e=1,pt=new C,mt=!1,g="",Pt="",Re=!1,sn=0,fe=0,R=0,ge=0,j=0,Oe,Ue,P;const lt=qi();let Te;const on=69184,Kt=new Kn,Pe=[];function Vt(){if(!mt)return;ie.updateMatrixWorld();const t=De.clientWidth,e=De.clientHeight,n=[];for(const a of[2,3,1,0]){const{target:i,label:c}=Dt[a],o=i.position.clone().project(ie);if(!i.visible||Math.max(Math.abs(o.z),Math.abs(o.x),Math.abs(o.y))>1){c.hidden=!0;continue}const l=Math.round(8+(c.textContent?.length||0)*3.68),r=be((o.x+1)*t*.5,l+1,t-l-1),s=(1-o.y)*e*.5;c.hidden=!0;for(const d of a===2?[-25,25,-52,52]:[25,-25,52,-52]){const p=s+d;if(!(p<12||p>e-12||n.some(([u,b,k])=>Math.abs(r-u)<k+l+6&&Math.abs(p-b)<26))){c.hidden=!1,c.style.left=r+"px",c.style.top=p+"px",n.push([r,p,l]);break}}}gn.render(Xe,ie),Ge.draw()}Ne.addEventListener("change",Vt);function bn(){if(!mt)return;const t=z&&xe?$e*Math.max(.95,1.88/ie.aspect):$e*(z?1.68:1.82)/Math.min(1,ie.aspect*1.07);Ne.target.copy(pt),Ne.minDistance=.15,Ne.maxDistance=t*5,ie.position.copy(pt).add(new C(0,.96,z?.22:.44).normalize().multiplyScalar(t)),Ne.update(),Vt()}De.onkeydown=t=>{const e=ie.position.clone().sub(pt);if(["+","=","-"].includes(t.key))e.multiplyScalar(t.key==="-"?1.15:.85);else if(t.key.startsWith("Arrow"))e.applyAxisAngle(new C(...t.key==="ArrowUp"||t.key==="ArrowDown"?[1,0,0]:[0,1,0]),["ArrowUp","ArrowLeft"].includes(t.key)?.12:-.12);else return;t.preventDefault(),ie.position.copy(pt).add(e),Ne.update()};function Ft(t,e){if(!xe||!z)return e;if(P)return _a(P,t,e);const n=Ue(t),a=n.length(),i=Ue(Math.max(0,t-900)).cross(Ue(Math.min(t+900,R))).normalize();return n.normalize(),new C(e.dot(n),e.dot(i),-e.dot(i.cross(n))).multiplyScalar(384.4/a)}function Xt(t,e){const n=new ba().setPositions(Pe.flatMap(i=>i.toArray())),a=new Xi(n,new fn({color:t,linewidth:e}));return a.frustumCulled=!1,Xe.add(a),a}function va(t,e=!1){if(lt.update(P,t,e)){for(const a of[an,qe])if(a&&!e){const i=a.geometry.getAttribute("instanceStart"),c=a.geometry.getAttribute("instanceEnd");for(let o=0;o<i.count;o++){const l=lt.line,r=3*o;i.setXYZ(o,l[r],l[r+1],l[r+2]),c.setXYZ(o,l[r+3],l[r+4],l[r+5])}i.needsUpdate=!0,c.needsUpdate=!0}}qe&&!e&&(qe.geometry.instanceCount=lt.cursor)}function wa(){for(const n of[an,qe,at])n&&(Xe.remove(n),n.material.dispose(),n.geometry.dispose());Pe.length=0;const t=P?.report?.companion;if(at=void 0,t&&g==="a5"){for(let n=0;n<=200;n++)Pe.push(Nt(t,t.t[0]+(R-t.t[0])*n/200,new C));at=Xt("#f3b25b",1.8),at.material.transparent=!0,at.material.opacity=.68,Pe.length=0}if(P?.report?.leo||g==="astp"){va(j*R,!0);for(let n=0;n<lt.line.length;n+=3)Pe.push(new C().fromArray(lt.line,n))}else for(let n=0;n<=3e3;n++){const a=(P||z?R:dt(g))*n/3e3;Pe.push(Ft(a,Oe(a)))}an=Xt("#607d98",2),qe=Xt(Pt,3.5);const e=new _t().setFromPoints(Pe).expandByPoint(new C);z&&xe&&e.expandByPoint(new C(384.4,0,0)),e.getCenter(pt),$e=Math.max(...e.getSize(new C).toArray(),15),Ke.scale.setScalar(z?$e*.036:6.378137),!z&&P&&(Ke.scale.y=6.356752),je.scale.setScalar($e*.015),je.visible=z,Ce.scale.setScalar($e*.009),Ce.material.color.set(Pt),ue.scale.setScalar($e*.007),Dt[3].label.className="otherCraft",Dt[3].label.textContent=g==="astp"?"Soyuz 19":"Descent stage",Dt[2].label.textContent=g.startsWith("art")?"Orion":g==="astp"?"Apollo CSM":g==="a5"?"Ascent stage":mn.find(n=>n.id===g).name,v("frame").hidden=!z,v("frame").textContent=xe?"Moon fixed":"Earth centered",v("frame").setAttribute("aria-pressed",String(xe)),mt=!0,bn(),Se(j),Ge.project()}function Se(t){j=be(t,0,1),t=j,Re||yn();const e=R*t,n=Oe(e),a=Math.round(n.length()*1e3);Ce.position.copy(Ft(e,n)),z&&je.position.copy(Ft(e,Ue(e))),P&&(Jn(P,e,Ke.quaternion),ja(P,e,je.quaternion),xe&&z&&(Ua(P,e,Kt),Ke.quaternion.premultiply(Kt),je.quaternion.premultiply(Kt))),ue.visible=!1;const i=P?.report?.companion;i&&e>=i.t[0]&&e<=i.t.at(-1)&&(Nt(i,e,ue.position),ue.visible=Ce.position.distanceTo(ue.position)>$e*.0165),pn(e),nn?.(e),da(e),P?.report?.leo||g==="astp"?va(e):qe.geometry.instanceCount=Math.floor((z||P?t:e%dt(g)/dt(g))*3e3);const c=new Date(ge+e*1e3).toISOString().slice(0,16).replace("T"," "),o=ge+e*1e3-on,l=g==="art2"?new Date(o).toISOString().slice(0,19).replace("T"," ")+" UTC · "+new Date(ge+e*1e3).toISOString().slice(11,19)+" TDB":c+" UTC";v("reading").innerHTML="<span>"+l+"</span><span>"+a.toLocaleString()+" km from Earth center</span>",Te?.clock(o),we.value=String(Math.round(t*1e4)),we.setAttribute("aria-valuetext",v("reading").innerText),Ge.tick(e,Re),ti(e);const r=v("replay"),s=v("sync");s&&(s.href="./replay.html#m="+g.slice(1)+"&t="+Math.round(ln(+g.slice(1),e))),r&&(r.href="./mission/#/flight?m="+g+"&t="+Math.round(e)),Vt()}function yn(){Ca(v("start"),Ra(Re,j,1)+" trajectory")}let rn=0;function re(t){Je(),cancelAnimationFrame(rn),Re=t,sn=performance.now(),v("start").innerHTML=ei(t),yn(),t&&(W.pause(),Te?.pause(),j>=1&&Se(0),rn=requestAnimationFrame(Sa))}function Sa(t){if(!Re||!mt)return;const e=Math.max(0,Math.min(.1,(t-sn)/1e3));sn=t,Se(Math.min(1,j+e*(Nn()?Nn()/R:1/(z?45:Math.max(25,R/dt(g)*5))))),j>=1?re(!1):rn=requestAnimationFrame(Sa)}for(const t of["visitPad","historyBook"])v(t).addEventListener("click",()=>{W.pause(),Te?.pause(),re(!1)},!0);v("reset").onclick=bn;v("start").onclick=()=>{re(!Re),Re||W.near(j*R)};we.oninput=()=>{W.pause(),Te?.pause(),re(!1),Se(+we.value/1e4),W.near(j*R)};v("frame").onclick=()=>{xe=!xe,wa()};function qn(t,e,n){const a=t?.id==="astp"?75:t?.id.slice(1);Zn(Number(a));const i=t?t.url:tn[e][3],c=t?.crew.map(d=>d.name).join(" · "),o=t?t.id==="a1"?"A fatal cabin fire during the ground test killed the three crew members. The mission never launched.":t.type+" · "+t.launch_vehicle:tn[e][2],l=t?t.id==="a1"?"27 Jan 1967":t.launch_utc?.slice(0,10)+" · "+t.duration_get+" elapsed":e===0?"2022 · Preflight solution":e===1?"2026 · JPL Horizons −1024":"Proposed concept · subject to change",r=g==="a13"?"The Earth-centered track follows the lunar flyby continuously from translunar injection through the PC+2 return burn.":"The command module follows a lunar orbit fitted to mission report data using GRGM900C gravity and DE421 tides."+(g==="a15"?" Two intervals also use JPL tracking solutions.":""),s=t?P?.report?.leo?"DERIVED · This Earth-centered view follows the command module through one moving revolution at a time. The full slider spans launch through recovery. The orbit is fitted to reported states and burns. The time printed on a photograph can be much less precise than the plotted track.":me(g)?"INFERRED · The path estimates spacecraft position between historical controls. Motion through burns, flight angles, entry and staging includes assumptions. Review the source checks and uncertainties above.":g==="a1"?"Ground test record.":`DERIVED · ${r} Near Earth, the model uses EGM96 gravity and estimated thrust in parking orbit. Midcourse arcs are fitted. Powered flight and entry use interpolation. JPL DE421 supplies Moon and Sun positions.`:["DERIVED · NASA preflight ephemeris via Jack C. Sheehan. Astronomy Engine supplies geocentric Moon coordinates in equatorial J2000. Samples are interpreted as UTC.","DERIVED · NASA/JSC merged navigation solutions via JPL Horizons and kandref. Earth-centered ecliptic J2000, TDB. Includes predicted segments. The April 2026 clock uses TDB ≈ UTC + 69.184 s, ignoring a periodic difference under 2 ms. Recording and photograph clocks can differ by seconds."][e]||"INFERRED · Planning summary from Off-Nominal. No timing or coordinates assumed.";v("about").innerHTML=`<h3>${m(n)}</h3><p>${m(l)}</p><p>${m(o)}</p>${c?"<p>"+m(c)+"</p>":""}
 ${g==="art2"?'<a class="btn primary" href="./earth.html#art2">Flyby photographs →</a>':""}
 ${t?`<a class="btn primary" id="replay" href="./mission/#/flight?m=${g}">${g==="a1"?"Mission record":"Full flight log"} ↗</a>
 ${Ma(t.id,"./","btn")}
 ${Number(a)>=1&&Number(a)<=17?`<a class="btn" href="./documents.html#m=${a}&amp;id=JSC_09423">Program report</a>`:""}
 ${t.id==="a4"?'<a class="btn" href="./documents.html#m=4">Entry report</a>':""}
 ${Number(a)>=7&&Number(a)<=17?`<a class="btn" href="./documents.html#m=${a}">Transcripts & press kit</a>`:""}
 ${t.landing?`<a class="btn" href="./worlds.html?m=${a}">Play world</a><a class="btn" href="./gps.html?m=${a}">Moon GPS</a><a class="btn" href="./photos.html#pans=${g}">Photo walk</a>`:""}
 ${P?.report?.leo?`<a class="btn" href="./flights.html#m=${a}&amp;group=earth">Caption times and positions →</a>`:""}
 ${t.trajectory?`<a class="btn" href="./orbit.html#m=${a}">Lunar atlas</a><a class="btn" href="./orbit.html#m=${a}&mode=window">Earthrise</a>`:""}
 ${["11","13","17"].includes(String(a))?`<a class="btn" id="sync" href="./replay.html#m=${a}">Mission replay</a>`:""}
 ${t.landing?`<a class="btn" href="./film.html#m=${a}">Film rolls</a><a class="btn" href="./rocks.html#m=${a}">Lunar samples</a>`:""}
 ${["12","13","14","15","16","17"].includes(String(a))?`<a class="btn" href="./science.html#${a}-${a==="12"?"LM":"S-IVB"}">Stage impact</a>`:""}
 ${Number(a)>=7&&Number(a)<=17?`<a class="btn" href="./compare.html#a=${a}&b=${a==="17"?11:17}">Compare missions</a>`:""}
 <a class="btn" href="./photos.html#m=${a}">Photos</a>`:""}
 ${ni(g)}
 <details><summary>Method &amp; sources</summary>${s} ${z&&t?.id!=="a1"&&e<2?"Moon fixed rotates and scales the reference frame to keep the Moon at a constant distance. Bodies and markers are enlarged for legibility.":""}
 <br><a href="${m(i)}">Source record ↗</a> ${t?"":` · <a href="https://www.nasa.gov/${e<2?"mission/artemis-"+["i","ii"][e]+"/":"artemis/"}">NASA ↗</a>`}</details>`}async function ts(){const t=++fe;W.reset(),re(!1),mt=!1,v("missionTour").hidden=!0;const e=v("start");e.disabled=we.disabled=!0,j=0,we.value="0",we.removeAttribute("aria-valuetext"),yn(),Te?.dispose(),Te=void 0,v("orion").hidden=!0,v("orion").replaceChildren(),Zn(),P=void 0,_n(),ue.visible=!1,nn=void 0,v("early").hidden=!0,v("early").replaceChildren(),Ke.quaternion.identity(),je.quaternion.identity(),Ge.clear();const[n,a]=location.hash.slice(1).split("?"),i=new URLSearchParams(a),c=i.get("photo"),o=Jt.find(h=>h.id===n)??Jt[8];function l(h){const y=(w,E)=>Ft(w,E&&z?Ue(w):Oe(w));Ge.load(h,y,w=>{W.pause(),re(!1),Se(w/R),W.near(w)},c||i.get("frame")).then(()=>{t===fe&&h.duration_s&&Ge.tick(j*R,!1)}).catch(()=>{t===fe&&(v("reading").textContent="Frame mapping unavailable. Reload to retry.")})}g=o.id;const r=g.startsWith("art"),s=r?+g.slice(3)-1:-1,d=mn.find(h=>h.id===g);Pt=r?"#ffb67c":ii[g]||"#81daff",document.documentElement.style.setProperty("--blue",Pt);for(const h of["apollo","artemis"]){const y=v(h);r===(h==="artemis")?(y.setAttribute("aria-current","page"),y.setAttribute("href","#"+g)):y.removeAttribute("aria-current")}v("missions").innerHTML=Jt.filter(h=>h.id.startsWith("art")===r).map(h=>`<a href="#${h.id}" ${h===o?'aria-current="page"':""}>${m(h.name)}<small>${m(h.title)}</small></a>`).join("");const p=v("missions").querySelector("[aria-current]");innerWidth<=850?v("missions").scrollLeft=p.offsetLeft-innerWidth/2+p.offsetWidth/2:v("missions").parentElement.scrollTop=p.offsetTop-150;const u=g==="a1"||s>1;for(const h of["sky","labels","playback","legend","reset"])v(h).hidden=u;if(v("plan").hidden=!u,v("title").innerHTML="<b>"+m(g==="astp"?"Apollo–Soyuz":o.name)+"</b><small>"+(g==="a1"?"GROUND TEST":s>1?"INFERRED · PROPOSED":s===0?"DERIVED · PREFLIGHT":s===1?"DERIVED · NAVIGATION":me(g)?`INFERRED · <a href="#${g}?report=on">${na[g]} ↓</a>`:`DERIVED · <a href="./flights.html#m=${g.slice(1)}">Flight evidence →</a>`)+"</small>",document.title=o.name+" · Flight profiles",u){Ln(d,()=>{},()=>W.pause(),0),v("plan").innerHTML=g==="a1"?"<p>Launch Complex 34 · No flight path</p>":`<svg viewBox="0 0 480 155" aria-label="Proposed mission concept"><circle cx="90" cy="75" r="37" fill="#568dbb"/><text x="90" y="149">Earth</text>${s===2?'<ellipse cx="90" cy="75" rx="74" ry="48" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><text x="295" y="78">Orbital rendezvous</text>':'<path d="M90 38 Q240 -12 398 58 M398 92 Q240 130 90 112" fill="none" stroke="#ffb67c" stroke-dasharray="6 4"/><circle cx="398" cy="75" r="17" fill="#b8b6aa"/><text x="398" y="149">Moon</text>'}</svg><p>Concept only · No ephemeris</p>`,qn(d,s,o.title),d&&(l(d),W.load({m:1,elapsed:0,duration:0,record:i.get("record")})),document.body.dataset.ready=g;return}if(delete document.body.dataset.ready,v("reading").textContent="Loading trajectory…",z=!ea[g],xe=!0,d)if(R=d.duration_s,ge=Date.parse(d.launch_utc),z||Qa(+g.slice(1))||me(g)){const h=me(g)?await Mi(g):z?await(await fetch("./mission/data/traj-"+g+".json")).json():await Ya(+g.slice(1));if(fe!==t)return;P=h,Ue=y=>Fa(h,y,new C),Oe=y=>Fe(h,y,new C)}else Oe=h=>Na(d,h,new C);else{const h=await(await fetch("./"+g+".json")).json();if(fe!==t)return;ge=h[0][0],R=(h.at(-1)[0]-ge)/1e3;const y=(w,E)=>{const M=w*1e3+ge;let x=0,F=h.length-1;for(;F-x>1;){const D=x+F>>1;h[D][0]<=M?x=D:F=D}const K=be((M-h[x][0])/(h[F][0]-h[x][0]),0,1),f=D=>(h[x][D]+K*(h[F][D]-h[x][D]))/1e3;return new C(f(E),f(E+2),-f(E+1))};Oe=w=>y(w,1),Ue=w=>y(w,4)}const k=g==="a10"&&i.get("event")==="a10-e02"&&i.get("elapsed")==="703"?"703.76":i.get("elapsed");k&&Number.isFinite(+k)&&(j=be(+k/R,0,1));const L=h=>{W.pause(),re(!1),Se(h/R),W.near(h)};if(_n(d,L),me(g)&&d&&P){nn=Gi(v("early"),d,P,L,i);const h=P.report.early.model.photos.find(y=>y.id===i.get("frame"));g==="a4"&&i.get("report")==="on"&&!h&&!i.has("elapsed")&&!i.has("trace")&&(j=30045/R),h&&!i.has("elapsed")&&(j=be((h.t??h.get)/R,0,1))}if(Ln(d,h=>Se(h/R),()=>{W.pause(),re(!1)},j*R,me(g)?P?.report.phase:void 0),qn(d,s,o.title),wa(),e.disabled=we.disabled=!1,document.body.dataset.ready=g,pn(j*R,i.get("event")||void 0),me(g)&&(i.has("report")||i.has("frame"))&&requestAnimationFrame(()=>{t===fe&&v("early").scrollIntoView({block:"start"})}),d)l(d),W.load({m:d.id==="astp"?75:+d.id.slice(1),elapsed:j*R,duration:R,clip:c?null:i.get("clip"),reel:c?null:i.get("reel"),focus:i.has("radio")||i.has("clip"),call:i.get("radio")==="calls"?i.get("call")||"":void 0,cue:Number(i.get("cue")),guide:i.get("radio")==="guide",record:i.get("record")});else if(g==="art2"){W.load({m:g,elapsed:j*R,duration:R,record:i.get("record")});const h=async()=>{const w=await Wn(()=>import("./mission-radio-artemis-o4lin8ct.js"),__vite__mapDeps([20,13,21,17,22,23,24]),import.meta.url),E=await w.readOrion();fe===t&&(Te=w.setupOrion(v("orion"),E,i,M=>{fe===t&&(Re&&re(!1),Se((M+on-ge)/(R*1e3)))}),Te.clock(ge+j*R*1e3-on))},y=()=>{fe===t&&(v("orion").hidden=!1,v("orion").innerHTML="<p>Orion listening index unavailable. <button>Retry</button></p>",v("orion").querySelector("button").onclick=()=>{h().catch(y)})};h().catch(y)}}function vn(){ts().catch(t=>{console.error(t),v("reading").textContent="Trajectory unavailable. Reload to retry."})}document.addEventListener("click",t=>{const e=t.target.closest("#padViewer a[data-flight]");e&&e.hash===location.hash&&!t.defaultPrevented&&!t.ctrlKey&&!t.metaKey&&!t.shiftKey&&!t.altKey&&(t.preventDefault(),vn())});window.addEventListener("hashchange",vn);vn();
