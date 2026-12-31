import{S as we,C as Me,c as _e,s as $e,a as Xe,B as he,m as He,d as Ye,b as fe}from"./world-foil-AVdgEGn5.js";import"./three.module-DnZQiuzW.js";import{n as Ke,V as O,a as Pe,C as oe,d as U,S as Ze,e as ie,B as Je,i as Qe,O as et,o as tt,g as ve,f as ot,N as at,h as nt,F as Le,p as st,W as Ce,H as ke,m as Se,k as rt,l as it,j as lt,U as ct,G as L,q as Ae,I as Te,r as ge,s as ft,A as Be,P as ut,D as dt,b as ht,c as pt,L as vt,t as Ie,u as gt,v as mt,w as xt,x as bt}from"./three.core-Cc1Ytdh1.js";import{v as yt,f as wt,l as Mt,a as At}from"./world-contact-C4OHKYyY.js";import{G as zt}from"./GLTFLoader-Du72R67h.js";const te=[[0,"Launch","Saturn V","SA-506 lifts off from Kennedy Space Center. The first stage burns kerosene and liquid oxygen.","as0"],[162.3,"Second stage","S-II","The first stage falls away. Five J-2 engines carry the stack higher.","as5"],[549,"Third stage","S-IVB","The third stage takes over the climb to parking orbit.","as8"],[709.33,"Earth orbit","S-IVB","The spacecraft coasts above Earth with its third stage still attached.","as10"],[9856.2,"Injection","S-IVB","The J-2 restarts for the burn that sends the crew toward the Moon.","mr0"],[11824.6,"Turnaround","Columbia","Columbia turns back toward Eagle in the open spacecraft adapter.","mr3"],[12243.1,"Docking","Columbia + Eagle","The two spacecraft dock nose to nose before leaving the third stage.","mr4"],[15419.1,"Lunar coast","Columbia + Eagle","The joined spacecraft leave the launch vehicle behind and coast toward the Moon.","mr5"],[272990.4,"Lunar orbit","Columbia + Eagle","The service engine slows the docked spacecraft into lunar orbit.","mr10"],[360720,"Undocking","Eagle","Armstrong and Aldrin depart in Eagle. Collins remains in Columbia.","mr14"],[365774,"Lower orbit","Eagle","Eagle fires its descent engine to lower the near side of its orbit.","mr17"],[we,"Powered descent","Eagle","The descent engine brakes Eagle as it drops toward the Sea of Tranquility.","mr19"],[369802,"Final approach","Eagle","Armstrong guides Eagle past rough ground toward a landing spot.","mr19"],[Me,"Tranquility Base","Eagle","Eagle has landed. Continue to the ladder or follow the crew on Moon GPS.","mr19"]],se=te.length-1;function eo(e){let o=0;for(;o<se&&e>=te[o+1][0];)o++;return o===se?se:o+_e((e-te[o][0])/(te[o+1][0]-te[o][0]),0,1)}function to(e){const o=Math.floor(_e(e,0,se));return o===se?Me:te[o][0]+Math.max(0,e-o)*(te[o+1][0]-te[o][0])}function oo(e){const o=(i,n=2)=>(""+Math.floor(i)).padStart(n,"0");return o(e/3600,3)+":"+o(e/60%60)+":"+o(e%60)+"."+o((e*10+1e-6)%10,1)}const qe=.032*1852;function Ct(e){const o=e<360720,i=e<162.3?0:e<549?1:e<11824.6?2:-1,n=e<0||e>=161.63?0:e>=135.2?4:5,p=n>0||e>=162.3&&e<548.22||e>=549&&e<699.33||e>=9856.2&&e<10203.2||e>=272990.4&&e<273348||e>=288696.8&&e<288713.5||e>=365774&&e<365804||e>=we&&e<Me;return{command:o,stage:i,burn:p,f1:n}}function ao(e,o){const i=e.rows.filter(n=>/^as\d+$/.test(n.id));if(i.length!==11||i[0].values.h*1852!==qe||i[10].t!==709.33||!o.records.length)throw Error("Flight records incomplete");return n=>{if(n>=we){const p=$e(o,n);return{height:p.y,speed:Math.hypot(p.vx,p.vy,p.vz),body:"Above landing site",velocity:"Local speed",q:p}}if(n<=709.33){const p=i.findIndex(c=>c.t>=n),g=i[Math.max(0,p-1)],s=i[p],x=g===s?0:(n-g.t)/(s.t-g.t),v=p===1?x*x*(.61+.39*x):x,d=x===1?s.values.h:g.values.h+v*(s.values.h-g.values.h),h=x===1?s.values.v:g.values.v+x*(s.values.v-g.values.v);return{height:d*1852,speed:h*.3048,body:"Earth altitude",velocity:"Inertial speed"}}}}const Q=Math.PI/180,{sin:G,cos:H,asin:kt}=Math,Ee={lat:28.6,lon:-80.6};function no(e){if(!e)return{direction:new O(-.52,.72,.28).normalize(),solarAltitude:null,day:!0,source:"INFERRED · daytime study"};const o=Date.parse(e)/864e5-10957.5;if(!Number.isFinite(o))throw new RangeError("Invalid launch UTC");const i=Q*(357.528+.9856003*o),n=Q*(280.46+.9856474*o+1.915*G(i)+.02*G(2*i)),p=Q*(23.439-4e-7*o),g=Q*(280.46061837+360.98564736629*o+Ee.lon),s=H(n),x=G(n)*H(p),v=G(n)*G(p),d=s*H(g)+x*G(g),h=Q*Ee.lat,c=new O(x*H(g)-s*G(g),d*H(h)+v*G(h),d*G(h)-v*H(h)),f=kt(c.y)/Q;return{direction:c,solarAltitude:f,day:f>=0,source:"DERIVED · launch UTC"}}const pe=-5.96,so=[[-95,-82],[-95,128]],ro=6.4,io=2.05,lo=[[121.9,42.7,9.7],[123.9,58,8.3],[129.57,56.4,10.2],[127.4,47.1,10.7],[119.1,60.2,9.2],[119.7,38.2,9.3],[112,64,10.5],[113.4,28,10.1],[115.29,55.04,8.98],[114.7,60.34,9.85],[108.75,53.2,9.47],[107.3,57.8,11.6]],ue=.336;function St(e,o){return[e*H(ue)-o*G(ue),o*H(ue)+e*G(ue)]}const Fe=new O,Tt=new Ke;function co(e,o,i=pe){e.updateMatrixWorld(!0);const n=e.matrixWorld.elements;return o.position.set(n[12],2*i-n[13],n[14]),Fe.set(-n[8],n[9],-n[10]),o.up.set(n[4],-n[5],n[6]),o.lookAt(Fe.add(o.position)),o.near=e.near,o.far=e.far,o.aspect=e.aspect,o.fov=e.fov,o.projectionMatrix.copy(e.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(!0),Tt.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)}function Et(e){return e.day&&e.direction.x<-.03?1:-1}function fo(e,o,i,n,p){const g=Et(i),s=e.aspect,x=s<.78;e.clearViewOffset();const v=p;if(o==="shore"){const d=224+18*(1-v);e.position.set(g*d,pe+2.35+v*1.34,245-32*v),e.fov=n>65?x?53:45.5:x?39:33,e.lookAt(-4,n*(x?.149:.169),0)}else if(o==="grove"){const[d,h]=St(126+2.1*(1-v),54.8-4.8*v);e.position.set(g*d,pe+2.09+.32*v,h);const c=Math.min(1,Math.max(0,(1.13-s)/.56)),f=Math.max(Math.tan((34.5+4.5*c)*Q),.478/Math.max(s,.36));e.fov=2*Math.atan(f)/Q,e.lookAt(0,n*(.38+.01*c),1.35+5.1*c),c>0&&g===-1&&i.day&&i.direction.z<-.01&&e.setViewOffset(s,1,.173*c*s,0,s,1)}else{const d=(n+19)*(x?1.87:1.64);e.position.set(d*G(.19+.47*v),9+n*v*.38,d*H(.19+.47*v)),e.fov=x?56:53,e.lookAt(-4,n*(x?.411:.36),0)}e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}const{sin:W,cos:Y}=Math,me=pe+.24,De=e=>-333-44*W(.016*e+.3)+52*W(.0041*e)-17*Y(.034*e)-6*W(e*.19+.9)-3.9*Y(.49*e+1.14)-91*Math.exp(-(((e-278)/103)**2));function ze(e,o=0){const i=Math.atan2(869.4399999999999*e**.43,434-276.32*Y(e*6.28));return[-3.5-608*e**1.43+o*Y(i),-41-434*e+44*W(e*6.28)-o*W(i)]}function Ft(e,o){const[i,n]=ze(o,e*(39+1.52*Y(18*o))),p=Math.abs(e);return[i,-5.695+.76*Math.max(0,1-o*8)-.051*p-.414*p**5,n]}const Dt=Array.from({length:145},(e,o)=>ze(o/144));function Rt(e,o){const i=Math.abs(e);return i<161||i>456||o<-39||o>400?0:Math.min(1,(i-161)/23,(456-i)/83,(o+39)/93,(400-o)/123)}function jt(e,o){if(e<-697||e>-38||o<-544||o>-40)return 0;let i=39**2;for(const[n,p]of Dt)i=Math.min(i,(n-e)**2+(p-o)**2);return Math.min(1,(39-Math.sqrt(i))/10)}function uo(e,o){let i=12061967;const n=()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296),p=6316852,g=7369536,s=3754285,x=o?570:860,v=c=>{const f=2*c-1;return f*(1560+2810*f*f)},d=[[-17,-.63],[-7,-.34],[0,-.092],[8,-.061],[34,-.034],[114,-.087],[326,-.056],[920,-.064],[4300,-.081]];for(let c=1;c<d.length;c++){const[f,t]=d[c-1],[a,r]=d[c];e.patch(1,x,(u,y)=>{const m=v(y),l=De(m)-f-(a-f)*u;return[l,me+t+(r-t)*u+.021*W(m*.066+l*.037),m]},c<3?8422209:c===4?6714176:5595703,(u,y)=>.91+.15*W(42*y)+n()*.13)}for(const c of[-1,1])e.patch(7,100,(f,t)=>Ft(c*f,t),g,(f,t)=>.75+.2*W(f*17)+.1*Y(24*t));for(let c=0;c<35;c++){const f=c%5===0?1:-1,t=f>0?-820+105*c%1590:-1290+79*c;if(f>0&&Math.abs(t)<325)continue;const a=f*(176+145*n()),r=16+n()*38,u=116+n()*206,y=n()*19;e.patch(6,36,(m,l)=>{const b=l*2-1,M=m*2-1,w=b*b+M*M,z=a+r*M+25*W(y+b*2)+9*Y(5*b+y*2)+5.8*W(b*14),_=t+b*u,E=Math.max(jt(z,_),Rt(z,_));return[z,me+.054-.55*w*w+.052*W(27*l+y+M*4)+.037*Y(18*m+5*b)-.88*E,_]},c%3?p:g,(m,l)=>.99+.27*W(12*m+6*l+y)+n()*.17)}const h=(c,f,t,a)=>{const r=t*(.62+n()*.73),u=t*(.57+n()*.9),y=n()*8,m=[-.25,.38,.82,.98],l=[.81,1,.65,.04];e.patch(6,3,(b,M)=>{const w=b*6.283185307+y+.27*M,z=l[M*3]*(.87+n()*.29);return[c+r*z*W(w),me+m[M*3]*t*(.92+n()*.15),f+u*z*Y(w)]},a,(b,M)=>.24+.69*M+.15*n(),!0)};for(let c=0;c<(o?165:291);c++){const f=-1510+2820*n(),t=25+n()**1.35*539,a=De(f)-t;if(a>-940&&a<-391&&f<-254&&f>-762||a>-551&&f>-504&&f<-227||f>-62&&f<365&&a>-426)continue;const r=2.2+6.4*n();for(let u=0;u<6;u++)h(a+29*n(),f+24*n(),r*(.56+.68*n()),u%3?s:4806194)}for(let c=0;c<(o?177:310);c++){const f=c%2?-1:1,t=293+1476*n(),a=(n()>.5?1:-1)*(94+n()*24);for(let r=0;r<3;r++)h(a+(n()-.5)*6,f*t+n()*17,1.87+n()*5.3,r%2?s:6449463)}}function ho(e){const o=Xe();e.onBeforeCompile=i=>{i.uniforms.vegetation={value:o},i.vertexShader=`varying vec3 groundPoint;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPoint=position;`),i.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D vegetation;varying vec3 groundPoint;
`+i.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec2 x=groundPoint.xz;
   vec4 relief=texture2D(vegetation,x*.028+vec2(.11,-.43));
   vec4 dune=texture2D(vegetation,x*.0036+vec2(.42,.15));
   vec4 blades=texture2D(vegetation,x*.347);
   vec4 moss=texture2D(vegetation,x*4.21);
   float beach=smoothstep(133.,144.,abs(x.x))*(1.-smoothstep(145.,166.,abs(x.x)));
   float brown=smoothstep(.42,.79,.46*relief.b+.39*dune.b+.15*blades.b);
   diffuseColor.rgb*=mix(vec3(.51,.59,.38),vec3(1.45,1.08,.83),brown);
   diffuseColor.rgb*=.41+.39*blades.b+.52*moss.b+.28*moss.a;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.171,.099),.44*beach);
   vec2 slope=(relief.rg-.5)*.17+(blades.rg-.5)*.31+(moss.rg-.5)*.28;
   normal=normalize(normal+normalMatrix*vec3(slope.x,0.,slope.y));
   `)},e.customProgramCacheKey=()=>"cape-wetland-v1"}const X=9869456,Z=5395284,j=14999497,R=13092284,T=8818835,J=3356986,Re=10634028,je=4804405,_t=14985800,{sin:Pt}=Math;function ae(e){const o=Pt(94.117*e)*43758.545;return o-Math.floor(o)}function po(e,o,i,n,p,g){const s=(t,a,r,u,y,m,l)=>e.box([t,a,r],[u,y,m],l),x=(t,a,r=0)=>{const[u,y]=ze(a,t);return[u,-4.89+r-.76*Math.min(1,a*8),y]},v=(t,a,r,u)=>{o.patch(1,92,(y,m)=>x(t+(a-t)*y,m,r),u,(y,m)=>.92+.09*ae(197*m))};v(-24,24,-.048,X),v(-7.8,7.8,-.029,je);for(const t of[-1,1]){v(t*8,t*20,0,11840929);for(const a of[8,20])v(t*a,t*(a+.46),.027,R);for(const a of[10,13,16,19])v(t*a,t*(a+.924),.01,9999496);for(let a=0;a<41;a++){const r=x(21.5*t,(a+.4)/41,.391);e.box(r,[.17,.86,.17],j),n&&a%3===0&&i.box([r[0],r[1]+.47,r[2]],[.28,.15,.28],16426335)}}for(const t of[-1,1]){const a=t<0?-80:82,r=(u,y,m)=>[a*(1-y*.32),-5.602+.71*y+m,u+t*5];for(const[u,y,m,l]of[[-4,4,0,Z],[-3.51,-3.39,.036,j],[3.4,3.53,.036,j]])o.patch(1,1,(b,M)=>r((y-u)*b+u,M,m),l);for(let u=0;u<9;u++){const y=r(0,u/9,.049);o.box(y,[1.36,.029,.09],j)}o.box([0,-5.615,t*105],[166,.103,5],Z);for(const u of[-1,1])o.box([0,-5.536,t*105+u*2.2],[166,.025,.116],R);o.box([t*36,-5.65,t*71],[6,.151,62],Z);for(const u of[-32,36]){const y=t*57,m=(l,b)=>[y+l*(1-(b+5.6)*.042),b,u];for(const l of[-1,1])e.rod(m(l,-5.6),m(l,14),.075,T,.052,6);for(let l=0;l<13;l++){const b=-5.53+l*1.48;e.rod(m(l%2===0?-1:1,b),m(l%2===0?1:-1,b+1.48),.043,T,.043,5),l%2===0&&e.rod(m(-1,b),m(1,b),.047,Re,.047,5)}s(y,13.6,u,3.1,.136,1.6,J);for(let l=-2;l<=2;l++)for(let b=0;b<2;b++){s(y+l*.562,13.93+b*.54,u,.5,.5,.4,T);const M=[y+l*.562,13.93+b*.54,u-Math.sign(u)*.213];n?i.box(M,[.402,.402,.02],16767903):e.box(M,[.402,.402,.02],j)}}}for(let t=0;t<3;t++){const a=-39+19*t,r=61+t%2*3,u=13.63,y=4.46-t*.29,m=14.66,l=-5.64+y;s(a,-5.614,r,u+4,.238,m+5.25,X),s(a,-5.726+y*.5,r,u,y,m,11513510),s(a,l,r,u+.72,.4,m+.72,j),s(a,l-.38,r,u+.27,.39,m+.27,J);for(const b of[-1,1]){const M=a+b*u*.5;s(M,l+.29,r,.21,.41,m+.64,R),s(M,l-.94,r,.18,.91,m*.79,4281191);for(let w=-3;w<=3;w++)s(M+b*.038,l-.945,r+w*m*.115,.118,.916,.125,j);for(const w of[-1,1])e.rod([M,-5.493,r+w*m*.47],[M,l+.4,r+w*m*.47],.111,T,.1,6);for(const w of[-4.57,.08,4.4]){const z=r+b*m*.505;s(a+w,l-y*.461,z,3.6,y*.812,.25,T);for(let _=-6;_<=6;_++)s(a+w+.243*_,l-y*.459,z+b*.139,.052,y*.71,.05,X);s(a+w,l-.34,z+b*.285,3.98,.16,.67,j),n&&i.box([a+w,l-.45,z+b*.415],[.792,.085,.122],j)}}for(let b=0;b<3;b++){const M=a+2.79*b-3.2;s(M,l+.91,r-.84,2.2,1.75,4.19,T);for(let w=0;w<5;w++)s(M,l+.591+w*.211,r+1.249,1.86,.089,.067,J);e.rod([M,l+.51,r-1.27],[M,l+2.47,r-1.27],.53,Lt(b),.53,9),e.rod([M,l+2.04,r-1.27],[M,l+2.63,r-1.27],.69,X,.77,9)}}for(const t of[-1,1]){const a=75.3+t*.236;e.rod([-74,-1.8,a],[21,-1.8,a],.226,t<0?T:R,.226,8);for(let r=0;r<17;r++){const u=-73+r*5.73;s(u,-3.56,a,.145,4.38,.172,T),s(u,-2.14,a,.423,.172,.89,Re)}}for(const t of[-1,1]){for(const a of[141,226,361,462,705])if(o.box([0,-5.636,t*a],[161,.164,4.8],Z),n)for(let r=0;r<23;r++)i.box([-77+r*6.8,-5.29,t*(a+.93)],[.285,.58,.285],_t);for(let a=0;a<5;a++){const r=17+a*12,u=159*t;e.rod([r,-5.63,u],[r,-1+a%2,u],4.2,R,4.2,p?12:24),e.rod([r,-1.3+a%2,u],[r,-.89+a%2,u],4.31,T,4.33,p?12:24),e.rod([r,-.88+a%2,u],[r,.016+a%2,u],4.31,j,.85,p?12:24),s(r,-3,u+4.19,.767,6.74,.12,T),s(r,-4.6,u-6,3.48,1.59,2.46,T)}}if(!g)return;o.box([-662,-6.175,-518],[338,.99,324],4937270);for(const t of[-1,1]){for(const a of[-1,1])o.box([-657+149*a,-5.568,-498+67*t],[7,.17,146],Z),o.box([-657+73*a,-5.568,-498+139*t],[156,.17,7],Z);o.box([-862,-5.556,-501+194*t],[682,.241,7],Z),o.box([-834,-5.589,-481+193*t],[599,.18,1.84],R)}o.box([-817,-5.582,-491],[8,.229,992],Z),o.box([-681,-5.611,-489],[249,.258,260],X);const d=-683,h=-495;s(d,47,h,111,105.4,115,9604740);for(const t of[-1,1]){for(const a of[-1,1]){const r=h+29*a;s(d+56*t,54,r,5,120,16,R),s(d+56*t,47,r-19,5,105.2,24,J),s(d+58.59*t,48,r-19,.48,104.75,20,6776934);for(let u=0;u<17;u++)s(d+58.91*t,5+u*5.79,r-19,.11,.47,20,R)}s(d,53,h+56*t,119,118,12,R);for(let a=0;a<32;a++)s(d+a*3.73-58,48,h+62*t,.671,105,.328,X)}s(d,107,h,117,12,123,j),s(d,18,h+97,86,47,86,T),s(d,41,h+99,88,1,83,R);for(let t=0;t<9;t++)s(d-48+12*t,114.8,h-37,9,4,38,T);for(const t of[-1,1]){s(d+42.5*t,18,h+101,1.44,45.8,82,R),s(d+42.9*t,35.8,h+101,1.3,3.84,74,J);for(let a=0;a<15;a++){const r=h+62.1+a*5.41;s(d+43.68*t,18,r,.97,47.6,.72,j),a%3===1&&s(d+42.7*t,2,r,2.6,14,5.11,T),n&&a%2===1&&i.box([d+43.71*t,35.31,r],[.6,1.44,3.25],j)}for(const a of[3.8,32.4,40.36])s(d+43.47*t,a,h+99,.62,1.56,81,T);for(const a of[-1,1])s(d+40*t,114,h+52*a,3.1,4.23,3.1,J),e.rod([d+40*t,113,h+52*a],[d+40*t,127,h+52*a],.55,T,.19,5),n&&i.box([d+40*t,127,h+52*a],[.82,1.17,.82],16728624)}for(let t=0;t<13;t++){const a=d-38.4+t*6.4;if(s(a,18,h+140,.95,47.2,2.11,R),t%2===1){s(a,42.2,h+101,2.93,1.92,71,T);for(let r=0;r<3;r++)s(a,43.2,h+73+r*23,2.72,.24,19,j)}}s(d,7,h+140,82,3.7,1.01,J);const c=d-81,f=h+116;o.box([c,-5.502,f],[65,.28,101],X),s(c,5.51,f,33,22,75,R);for(const t of[-1,1])for(let a=0;a<4;a++){const r=-1.81+5.1*a;if(s(c,r,f+t*37.54,27.92,2,.44,3490897),s(c+16.5*t,r,f,.51,2,71,3490897),n)for(let u=0;u<12;u++)ae(u+91*a)>.47&&i.box([c+t*16.78,r,f-34+6*u],[.17,1.67,3.5],16764810)}s(c+31,2.17,f,33,4.6,4.26,T),s(c+31,4.8,f,34,.88,5.1,R),s(c,16.64,f,35.16,.76,77,j);for(let t=0;t<5;t++)s(c+3.84,18.46,f-27+11*t,11,3.5,6.35,T);for(let t=0;t<13;t++){const a=-884-t%4*72,r=-665+93*Math.floor(t/4),u=34+ae(t)*17,y=27+ae(t+1)*39,m=6+14*ae(t+14);if(o.box([a,-5.55,r],[67,.18,78],X),s(a,m/2-5.61,r,u,m,y,t%3?T:X),s(a,m-5.35,r,u+1,.85,y+1,R),s(a,m-3,r+y*.17,17,4.16,6,T),s(a,m-8,r+y*.5,u-5,2.17,.7,J),t%4===3){for(let l=0;l<4;l++)e.rod([a+31,-5.62,r+7*l],[a+31,m+10+3*l,r+7*l],2.28,T,1.83,7);s(a+30,m-1,r+11,5.62,1.3,31,R)}}for(let t=0;t<24;t++){const a=d+66+ae(t+393)*35,r=h-100+9*t;s(a,-4.835,r,6,1.81,2.63,t%2?j:je)}}function Lt(e){return e===1?R:T}const Bt=`varying vec2 pos;
 void main(){pos=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,We=`
varying vec2 pos;
uniform vec3 eye,solar,keyLight,horizon;
uniform vec4 optics;
uniform vec2 offsetNDC;
uniform float mist,night,overcast,sunrise;
uniform mat3 axes;
uniform sampler2D depthField;
vec3 viewAt(vec2 uv){
 return axes*vec3((uv*2.-1.+offsetNDC)*optics.xy,-1.);
}
float atDepth(vec2 uv){
 float z=texture2D(depthField,uv).r;
 return optics.w/min(-1.e-7,z*2.-1.+optics.z);
}
float relativeAir(float height){
 return exp(-max(height,0.)*.012);
}
float rayMass(vec3 ray,float d){
 float up=ray.y*d*.012;
 // Mean density through an exponential height layer along a finite ray.
 float k=abs(up)<.003?1.-.5*up:(1.-exp(clamp(-up,-12.,12.)))/up;
 return clamp(d*relativeAir(eye.y+5.96)*k,0.,4000.);
}
`,It=We+`
uniform highp sampler2DShadow shadowDepth;
uniform mat4 shadowProjection;
uniform float reach;
void main(){
 vec3 ray=viewAt(pos);
 float z=atDepth(pos),end=min(reach,z*length(ray));
 ray=normalize(ray);
 vec3 edge=(shadowProjection*vec4(eye,1.)).xyz;
 vec3 stepAlong=(shadowProjection*vec4(ray,0.)).xyz;
 float random=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float ds=end/float(MARCH_COUNT);
 float lightPath=0.,cover=0.,through=1.;
 for(int i=0;i<MARCH_COUNT;i++){
  float s=ds*(float(i)+.1+.8*random);
  float height=max(0.,eye.y+5.96+ray.y*s);
  // A thin, denser layer over the dunes. This depth integral terminates
  // at the first opaque surface. Leaves and trusses shadow the same air.
  // A shorter, less uniform mist bank in the trees. Taper both
  // boundaries in world space so the shafts stay anchored as we move.
  float slant=smoothstep(.006,.014,mist);
  float inland=103.-abs(eye.x+s*ray.x);
  float grove=.19+smoothstep(.8,4.9,inland)*(1.-smoothstep(7.,13.,inland));
  float weight=ds*mist*(.043+.957*exp(-height*mix(.182,.135,slant)))*mix(1.,grove,slant);
  vec3 uvw=edge+s*stepAlong;
  vec3 rim=min(uvw,1.-uvw);
  float inside=smoothstep(.0,.044,min(rim.z,min(rim.x,rim.y)));
  float visibility=mix(1.,texture(shadowDepth,uvw-vec3(0.,0.,.00009)),inside);
  float absorbed=through*(1.-exp(-weight));
  lightPath+=absorbed*visibility;
  cover+=absorbed;
  through-=absorbed;
 }
 gl_FragColor=vec4(lightPath,cover,0.,max(.001,1./(1.+.05*z)));
}`,qt=We+`
uniform sampler2D radiance,sunlight;
uniform vec2 texel,invPixels;
uniform float intensity,localRoom;
#define projection optics
vec3 pointAt(vec2 uv){
 return vec3((2.*uv-1.+offsetNDC)*optics.xy,1.)*atDepth(uv);
}
${yt}
${wt}
uniform float shafts,exposure;
vec2 beams(float z){
 if(shafts<.5)return vec2(0.);
 // Joint upsample by reciprocal distance. Reject the far background
 // when looking across a very close leaf, cable or painted handrail.
 vec2 sum=vec2(0.);
 float w=0.,reciprocal=1./(1.+.05*z);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec4 s=texture2D(sunlight,pos+vec2(float(i),float(j))*texel*.81);
  float t=abs(s.a-reciprocal);
  float weight=(2.-abs(float(i)))*(2.-abs(float(j)))/(1.+t*t*1040.);
  sum+=s.rg*weight;
  w+=weight;
 }
 return sum/max(.0001,w);
}
vec3 shoulder(vec3 rgb){
 // Highlight roll-off in linear light with hue-preserving compression.
 rgb=max(rgb*exposure,0.);
 float lum=max(max(rgb.r,rgb.g),rgb.b);
 float a=max(lum-.52,0.);
 rgb*= (.52+.48*a/(a+.48))/(.52+a);
 return mix(rgb,vec3(1.),.032*smoothstep(1.3,3.8,lum));
}
void main(){
 vec3 c=texture2D(radiance,pos).rgb;
 vec3 d=viewAt(pos);
 float z=atDepth(pos),r=z*length(d);
 vec3 ray=normalize(d);
 float visibility=visibilityAt(pos,invPixels,pointAt(pos));
 c=aperture(pos,invPixels,z,c);
 if(glass.z>.0)visibility=mix(visibility,1.,.85*smoothstep(.62,3.8,abs(radiusOf(z))));
 c*=visibility;
 float cosAngle=dot(ray,solar);
 float g=.66;
 float phase=(1.-g*g)/pow(max(.023,1.+g*g-2.*g*cosAngle),1.5);
 float dAir=rayMass(ray,min(r,2400.));
 float optical=dAir*(.00051+.00088*overcast+.0011*night)+max(0.,dAir-405.)*.0011;
 float farEdge=smoothstep(1475.,3030.,r);
 float T=exp(-optical)*(1.-farEdge);
 vec3 bounce=horizon*(1.-.24*max(0.,ray.y));
 bounce+=keyLight*(1.-night)*min(.17,.012*phase)*(1.-farEdge);
 // The skydome already contains airlight. Blend gently into its edge.
 float surface=1.-smoothstep(6000.,7700.,r);
 float luma=dot(c,vec3(.2126,.7152,.0722));
 c=mix(c,vec3(luma),.39*(1.-T)*surface);
 c=mix(c,bounce,(1.-T)*surface);
 vec2 path=beams(z);
 // A denser droplet lobe close to the Sun, with a weaker isotropic
 // contribution from the sky in the shade. Narrow forward scattering
 // keeps the central vehicle legible behind the grove.
 float gg=.83;
 float fogPhase=(1.-gg*gg)/pow(max(.023,1.+gg*gg-2.*gg*cosAngle),1.5);
 float illum=(.038+.149*phase+.134*fogPhase)*(1.-.64*overcast);
 vec3 warmLight=mix(keyLight,vec3(1.,.79,.49),.22);
 vec3 color=c*(1.-path.y)+warmLight*(illum*path.x)+horizon*.052*path.y;
 // Preserve color in bright lamps. Only clipped highlights light
 // adjoining pixels. Keep the gain low on daylight and grazing metal.
 if(localRoom>.0||night>.5){
  vec3 light=vec3(0.);
  const mat2 turn=mat2(.73736888,-.67549029,.67549029,.73736888);
  vec2 axis=vec2(.86,.51);
  for(int i=0;i<6;i++){
   vec2 offset=axis*invPixels*(1.4+float(i)*1.65);
   vec3 add=texture2D(radiance,pos+offset).rgb+texture2D(radiance,pos-offset).rgb;
   light+=min(vec3(4.),max(vec3(0.),add-vec3(2.25)))*(1.-float(i)*.10);
   axis=turn*axis;
  }
  color+=light*mix(.015,.009,localRoom);
 }
 vec2 fade=pos*(1.-pos);
 color*=.904+.096*smoothstep(.0,.053,fade.x*fade.y);
 gl_FragColor=sRGBTransferOETF(vec4(shoulder(color),1.));
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 gl_FragColor.rgb+=(noise-.5)*.0035;
}`;function vo(e,o,i,n){const p=1-Pe.smoothstep(e.y,.025,.46),g=new oe(o?12113645:2308444);o&&g.lerp(new oe(16760969),p*.43).lerp(new oe(11186103),n*.65);const s=new oe(o?2318746:198420);o&&s.lerp(new oe(3755633),p*.49).lerp(new oe(5530230),n);const x=new U(new Ze(5200,40,24),new ie({side:Je,depthWrite:!1,uniforms:{horizon:{value:g},solar:{value:e},zenith:{value:s},keyLight:{value:i},overcast:{value:n},day:{value:o?1:0},sunrise:{value:p}},vertexShader:`varying vec3 ray;void main(){
    ray=position;
    // The dome is at infinity even when an oblique near plane is used.
    vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_Position=p.xyww;
  }`,fragmentShader:`varying vec3 ray;
   uniform vec3 horizon,solar,zenith,keyLight;
   uniform float day,overcast,sunrise;
   float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
   }
   float value(vec2 q){
    vec2 k=floor(q),f=fract(q);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(k),hash(k+vec2(1.,0.)),f.x),
      mix(hash(k+vec2(0.,1.)),hash(k+1.),f.x),f.y);
   }
   float cloud(vec2 p){
    float total=0.,gain=.55;
    mat2 twist=mat2(.87,.49,-.49,.87);
    for(int i=0;i<5;i++){
     total+=gain*value(p);
     p=twist*p*2.07+vec2(7.2,2.3);
     gain*=.49;
    }
    return total;
   }
   void main(){
    vec3 d=normalize(ray);
    float k=pow(clamp(d.y*1.54,0.,1.),.53);
    float mu=max(0.,dot(d,solar));
    vec3 rgb=mix(horizon,zenith,k);
    float corona=pow(mu,28.)*.047+pow(mu,285.)*.27+pow(mu,1750.)*.61;
    float angle=length(d-solar);
    float aa=max(.0004,fwidth(angle));
    float disc=1.-smoothstep(.00465-aa,.00465+aa,angle);
    if(day>.5&&d.y>0.){
     vec2 p=d.xz/max(.032,d.y+.048)*1.42+8.7;
     float humidity=cloud(p);
     float cloudEdge=smoothstep(.54,.75,humidity+.33*overcast);
     float mask=.76*smoothstep(.014,.19,d.y)*cloudEdge;
     vec3 cloudTop=mix(horizon,vec3(.94,.95,.98),.42)+keyLight*pow(mu,8.)*.31;
     rgb=mix(rgb,cloudTop*(1.35-.85*humidity)*(1.-overcast*.41),mask);
     rgb+=keyLight*(1.-.66*overcast)*(1.-.76*mask)*(disc*6.+corona*(1.+.45*sunrise));
    }
    gl_FragColor=vec4(rgb,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));return x.name="INFERRED · humid coastal sky",{sky:x,horizon:g,sunrise:p}}function go(e,o,i,n,p,g,s,x,v){const d=new O,h=!!e.extensions.has("EXT_color_buffer_float"),c=new Qe,f=new et,t={optics:{value:new ot},offsetNDC:{value:new ve},axes:{value:new tt},eye:{value:new O},mist:{value:0},reach:{value:70},solar:{value:p},keyLight:{value:i.color},night:{value:g?0:1},overcast:{value:v},horizon:{value:s},sunrise:{value:x},shafts:{value:0},texel:{value:new ve},shadowProjection:{value:i.shadow.matrix},shadowDepth:{value:null},sunlight:{value:null},depthField:{value:null},radiance:{value:null},glass:{value:new O},invPixels:{value:new ve},intensity:{value:1.32},localRoom:{value:0},exposure:{value:g?1.15:1.31}},a={vertexShader:Bt,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:at,uniforms:t},r=new ie({...a,fragmentShader:It,defines:{MARCH_COUNT:n?19:32}}),u=new ie({...a,fragmentShader:qt}),y=new nt;y.setAttribute("position",new Le([-1,-1,0,3,-1,0,-1,3,0],3));const m=new U(y,u);m.frustumCulled=!1,c.add(m);let l,b,M=!1;function w(){l?.dispose(),b?.dispose(),l=b=void 0,t.radiance.value=t.sunlight.value=t.depthField.value=t.shadowDepth.value=null}function z(){const E=e.getContext();if(E.isContextLost()||E.checkFramebufferStatus(E.FRAMEBUFFER)!==E.FRAMEBUFFER_COMPLETE)throw Error("Incomplete launch render buffer")}function _(E,F,q,N,K){const C=e.getRenderTarget();if(M||!K){w(),o.fog=new st(s,.0015);try{e.render(o,E)}finally{o.fog=null}return!1}try{const S=!l||l.width!==F||l.height!==q;S&&(w(),l=new Ce(F,q,{depthTexture:new lt(F,q,ct),colorSpace:h?rt:it,type:h?ke:Se})),e.setRenderTarget(l),S&&z(),e.render(o,E);const D=E.projectionMatrix.elements,A=t;A.eye.value.copy(E.position),A.optics.value.set(1/D[0],1/D[5],D[10],D[14]),A.offsetNDC.value.set(D[8],D[9]),A.axes.value.setFromMatrix4(E.matrixWorld);const P=N==="arm";A.invPixels.value.set(1/F,1/q),A.localRoom.value=P?1:0,A.exposure.value=P?.94:g?N==="grove"?1.03:1.15:1.31,A.intensity.value=P?1.58:1.25;const $=E.position.x<-6.5;if(P&&!$&&d.set(-1.374,i.target.position.y-.71,0),Mt(P&&!$?At(E,d,3.5,"hatch"):void 0,E,q,A.glass.value),A.radiance.value=l.texture,A.depthField.value=l.depthTexture,A.shadowDepth.value=i.shadow.map?.depthTexture??null,A.sunlight.value=l.texture,A.shafts.value=0,g&&A.shadowDepth.value&&i.castShadow&&N!=="ascent"&&N!=="shore"){const k=N==="grove",B=Math.min(.5,Math.sqrt((n?38500:97e3)/(F*q))),ce=Math.max(2,Math.round(F*B)),ne=Math.max(2,Math.round(q*B));A.mist.value=k?.021:P?.003:91e-5,A.reach.value=k?21:P?46:227,b||(b=new Ce(ce,ne,{depthBuffer:!1,type:h?ke:Se})),m.material=r,e.setRenderTarget(b),S&&z(),e.render(c,f),A.sunlight.value=b.texture,A.texel.value.set(1/ce,1/ne),A.shafts.value=1}return m.material=u,e.setRenderTarget(C),e.render(c,f),!0}catch(S){return w(),M=!0,e.setRenderTarget(C),console.warn("Cape lighting fallback",S),e.render(o,E),!1}finally{e.setRenderTarget(C)}}return{draw:_,release:w,dispose(){w(),y.dispose(),r.dispose(),u.dispose()},get shafts(){return t.shafts.value===1},get pixels(){return(b?.width||0)*(b?.height||0)}}}const{PI:re,sin:xe,cos:Ge,min:Ne,max:be,exp:Ue,sqrt:Wt,floor:ye}=Math;function Gt(e){return e?Array.from({length:8},(o,i)=>{const n=i*re/4,p=i%2===0?2.26:1.09;return[p*Ge(n),0,p*xe(n)]}):[[.01,0,0],[-3.82,0,-2.78],[2.78,0,-3.82],[3.82,0,2.78],[-2.78,0,3.82]]}function Nt(){let e=1391812;const o=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),i=128,n=new Float32Array(i*i).map(()=>o());function p(x,v,d){const h=(y,m)=>n[(m&d-1)*i+(y&d-1)],c=x*d,f=v*d,t=ye(c),a=ye(f),r=c-t,u=f-a;return(h(t,a)*(1-r)+h(t+1,a)*r)*(1-u)+(h(t,a+1)*(1-r)+h(t+1,a+1)*r)*u}const g=new Uint8Array(4*i*i);for(let x=0;x<i;x++)for(let v=0;v<i;v++){const d=v/i,h=x/i,c=4*(x*i+v),f=p(d,h,8)*.41+p(d,h,16)*.31+p(d,h,32)*.175+p(d,h,64)*.105,t=2*Math.hypot(d-.5,h-.5),a=be(0,.83-.98*t*t+(f-.5)*1.3);g[c]=255*f,g[c+1]=255*p(d,h,4),g[c+2]=255*o(),g[c+3]=Ne(255,255*(1-Ue(-a*1.93))*(1-Pe.smoothstep(t,.74,.97)))}const s=new dt(g,i,i);return s.wrapS=s.wrapT=ht,s.generateMipmaps=!0,s.minFilter=pt,s.magFilter=vt,s.needsUpdate=!0,s}const de=`
uniform sampler2D roll;
uniform float age;
varying vec2 st;
varying float code;
`;function Ut(e,o,i,n,p,g){const s=Gt(i),x=new L,v=new L;e.add(x),o.add(v);const d=new he,h=i?.525:1.813;s.forEach(([C,S,D])=>{const A=P=>[C,P,D];i&&(d.rod(A(.19),A(1.49),.524,6578785,.291,18),d.rod(A(.051),A(.21),.569,3817534,.539,18)),d.rod(A(.019),A(-.023),h,2631210,h,24)}),d.bake(o,"INFERRED · nozzle throats",.49,.59);const c=Nt(),f=new O,t={age:{value:0},roll:{value:c},dark:{value:n?1:0},expansion:{value:0},bias:{value:g},observer:{value:f},level:{value:0}},a=i?22.2:53,r=new Ae(1.22,3.1,a,32,21,!0).translate(0,-.5*a,0),u=i?s:[...s.slice(1),s[0]],y=new Float32Array(u.flatMap(([C,S,D],A)=>[C,D,A+.5])),m=new Te;m.index=r.index;for(const C of["position","uv"])m.setAttribute(C,r.getAttribute(C));m.setAttribute("bell",new ge(y,3)),m.instanceCount=s.length;const l=new U(m,new ie({uniforms:t,transparent:!0,depthWrite:!1,blending:Be,side:ft,vertexShader:de+`
   attribute vec3 bell;
   uniform float expansion;
   void main(){
    vec3 p=position;
    code=bell.z;
    float f=1.-uv.y;
    float phase=uv.x+.29*bell.z;
    st=vec2(phase,f);
    float swing=.043*sin(19.*age+code*41.+f*8.);
    float churn=texture2D(roll,vec2(phase*2.,f-age*.92+.27*code)).r;
    float turb=(1.+swing+f*.67*(churn-.5));
    // INFERRED · expansion as ambient pressure falls. Keep the gas
    // attached at the nozzle lip and open the downstream envelope only.
    turb*=1.+3.2*expansion*f;
    p.xz=p.xz*`+(i?".43":"1.48")+`*turb+bell.xy;
    p.y*=(1.+.11*sin(age*8.6+code*5.831))*(1.+.46*expansion);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:de+`
   uniform float expansion;
   void main(){
    vec2 t=st;
    float f=t.y;
    vec4 noise=texture2D(roll,t*vec2(2.,1.2)+vec2(.012*age,code*.17-1.72*age));
    float plume=texture2D(roll,t*vec2(5.,2.)+vec2(code,code*.17-3.01*age)).r;
    float stripe=.24*noise.r+.34*plume+.42*noise.g;
    float wave=pow(.5+.5*cos(48.*f+noise.r*1.53-age*3.32),3.);
    float stem=exp(-11.*f);
    float fade=1.-smoothstep(.12,.89+.13*noise.g,1.12*f+.51*(.5-stripe));
    vec3 amber=mix(vec3(1.,.036,.001),vec3(1.,.39,.068),fade);
    vec3 fire=mix(amber,vec3(1.,.88,.50),smoothstep(.12,1.,stem));
    float gain=(.29+.42*wave+.86*stripe+stem)*(1.-.41*f);
    float dilution=1.+f*expansion*2.4;
    float throttle=smoothstep(-.04,.42,age)/dilution;
    gl_FragColor=vec4(fire*gain*throttle*1.33,clamp(fade*(1.36-.42*f),0.,1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));l.frustumCulled=!1,l.renderOrder=2,v.add(l);const b=p?132:212,M=new ge(new Float32Array(b*4),4),w=new ge(new Float32Array(b*4),4),z=new Te,_=new ut;z.index=_.index;for(const C of["position","uv"])z.setAttribute(C,_.getAttribute(C));z.setAttribute("center",M),z.setAttribute("puff",w),z.instanceCount=b;const E=new U(z,new ie({uniforms:t,depthWrite:!1,transparent:!0,vertexShader:de+`
   attribute vec4 center,puff;
   varying vec2 uvRaw;
   varying vec3 sampleAt;
   varying vec3 data;
   void main(){
    float c=cos(puff.x),s=sin(puff.x);
    uvRaw=uv;
    st=.5+mat2(c,s,-s,c)*(uv-.5);
    code=puff.w;data=puff.yzw;
    vec4 v=modelViewMatrix*vec4(center.xyz,1.);
    v.xy+=position.xy*center.w;
    sampleAt=center.xyz;
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:de+`
   uniform float dark,level;
   uniform vec3 bias,observer;
   varying vec2 uvRaw;
   varying vec3 sampleAt,data;
   void main(){
    vec2 uv=st+vec2(.015*sin(12.*st.y+code+age),.015*cos(13.*st.x+code-age));
    float rho=length(st-.5);
    if(rho>.486)discard;
    vec4 cloud=texture2D(roll,uv);
    float a=cloud.a*data.x*(1.-smoothstep(.32,.485,rho));
    vec3 dir=normalize(observer-sampleAt);
    vec3 right=normalize(cross(vec3(0.,1.,0.),dir));
    vec3 normal=normalize(dir*.59+right*(uvRaw.x-.5)+vec3(0.,uvRaw.y-.5,0.));
    float h=clamp(.48+.53*dot(normal,bias)+.21*(cloud.r-.5),.07,1.);
    vec3 sky=mix(vec3(.18,.19,.198),vec3(1.07,1.,.93),h*h)*(.69+.54*cloud.r);
    sky*=mix(1.,.084,dark)*(.84+.25*uvRaw.y);
    float distance2=dot(sampleAt.xz,sampleAt.xz);
    float hot=1./(1.+.004*distance2+.021*level);
    float facing=max(0.,dot(normal,normalize(-sampleAt+vec3(.1,3.,0.))));
    vec3 warm=vec3(2.5,.79,.14)*hot*(.53+facing)*(.49+cloud.r);
    gl_FragColor=vec4(sky*data.y+warm,clamp(a,0.,.98));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));x.add(E),E.frustumCulled=!1,E.renderOrder=3;const F=(C,S)=>{const D=xe(C*94.83+S*273.95)*43758.545;return D-ye(D)},q=Array.from({length:b},(C,S)=>{const D=S<14?S*re/7:re*(S%2)+.91*(F(S,2)-.5),A=(14.8+F(S,0)*14.4)*(i?.68:1),P=.79+F(S,1)*.54;return{p:new O,d:0,r:0,a:D,flow:P,speed:A,turn:Vt(F(S,3)),brightness:.53+F(S,4)*.61,offset:S/(b-1)*4.37,opacity:0}}),N=new O;function K(C,S,D,A=!0){if(!(x.visible=v.visible=C!==null)||C==null)return;if(t.age.value=C,t.level.value=S,t.expansion.value=1-Ue(-be(S,0)/8300),m.instanceCount=s.length-(i||A?0:1),C>=18){x.visible=!1;return}e.worldToLocal(D.getWorldPosition(f));for(const k of q){const B=be(0,C+.643-k.offset),ce=Ne(1,B*.844),ne=k.speed*(Wt(1+B*1.87)-1)*1.29,Oe=k.flow*(1.43*B+1.05*B**1.26);k.p.set(ne*Ge(k.a),Oe-2.37,ne*xe(k.a)),k.r=(i?.69:1)*(7+9.8*B**.78)*k.flow,k.d=N.subVectors(f,k.p).lengthSq(),k.opacity=ce*Math.min(.91,1.212-.089*B)*Math.min(1,1.48-.15*k.offset)}q.sort((k,B)=>B.d-k.d);let $=0;for(const k of q){if(k.opacity<=0)continue;const B=$++;M.setXYZW(B,k.p.x,k.p.y,k.p.z,k.r),w.setXYZW(B,k.turn+(k.turn-re)*.1*C,k.opacity,k.brightness,k.turn)}z.instanceCount=$,M.needsUpdate=w.needsUpdate=!0}return{update:K,dispose(){c.dispose(),r.dispose(),_.dispose()}}}function Vt(e){return e*2*re}const{sin:V,cos:le,PI:I}=Math,Ve=(e,o=.17)=>new Ie({color:e,metalness:o,roughness:.43});function ee(e,o,i,n,p,g,s=40){const x=new U(new Ae(o,i,n,s),Ve(g));return x.position.y=p,e.add(x),x}function Ot(e,o,i,n,p,g,s,x){const v=new U(new bt(p,g,s),Ve(x));return v.position.set(o,i,n),e.add(v),v}async function $t(){const e=(await new zt().loadAsync("./media/saturn.glb")).scene,o=[new L,new L,new L];e.updateMatrixWorld(!0),e.traverse(n=>{if(!(n instanceof U))return;const p=n.geometry.clone().applyMatrix4(n.matrixWorld),g=p.getAttribute("position"),s=p.index,x=[[],[],[]];for(let v=0;v<(s?.count||g.count);v+=3){const d=s?s.getX(v):v,h=s?s.getX(v+1):v+1,c=s?s.getX(v+2):v+2,f=(g.getY(d)+g.getY(h)+g.getY(c))/3;f<10.0276&&x[f<4.8271?0:f<7.7425?1:2].push(d,h,c)}p.translate(.0105,.141,-.743).scale(8.34,8.34,8.34),x.forEach((v,d)=>{v.length&&o[d].add(new U(p.clone().setIndex(v),n.material))}),p.dispose()});const i=[0,41.43,65.75];for(let n=1;n<=2;n++){ee(o[n-1],n===1?5.03:3.47,n===1?5.03:3.47,.14,i[n],4540496);const p=n===1?5:1;for(let g=0;g<p;g++){const s=ee(o[n],.54,1,2,i[n]-.9,4208948);g&&s.position.set(2.7*V(g*I/2),s.position.y,2.7*le(g*I/2))}}return ee(o[2],3.52,3.52,.76,85.16,3356217),o}function Xt(e=!1){const o=new L,i=new he,n=new he,p=new he,g=13093061,s=14408919,x=3224633,v=(c,f,t,a)=>{n.rod([0,c-t/2,0],[0,c+t/2,0],f,a,f,56)};e||n.rod([0,-3.25,0],[0,-.25,0],1.95,s,.62,64),v(-.15,.525,.29,x),v(-.07,.543,.045,s),v(-3.28,1.96,.19,4736581),v(-3.18,1.935,.044,s),i.rod([0,-7.885,0],[0,-3.355,0],1.92,g,1.92,64),v(-7.9,1.94,.18,x);const d=[[-7.98,.48],[-8.25,.63],[-8.82,.92],[-9.55,1.14],[-10.44,1.27]];for(let c=1;c<d.length;c++){const[f,t]=d[c],[a,r]=d[c-1];n.rod([0,f,0],[0,a,0],t,6906462,r,40),c<d.length-1&&v(f,t+.022,.045,g)}v(-10.449,1.25,.012,1052950);const h=(c,f,t,a)=>[f*le(c)+a*V(c),t,a*le(c)-f*V(c)];for(let c=0;c<16;c++){const f=c*I/8,t=[0,f,0];i.box(h(f,0,-6.93,1.91),[.69,1.55,.06],16119017,0,t);for(const a of[-.24,-.12,0,.12,.24])n.box(h(f,a,-6.93,1.944),[.012,1.49,.008],11382440,0,t);if(n.box(h(f,0,-4.77,1.922),[.024,2.74,.026],5922661,0,t),c%4===0){n.box(h(f,0,-4,2),[.37,.51,.46],6447460,.04,t);for(const a of[-1,1])for(const[r,u]of[[a,0],[0,a]]){const y=m=>h(f,r*m,-4+u*m,2.1);n.rod(y(.19),y(.435),.067,6643286,.145,16),n.rod(y(.435),y(.446),.131,1513498,.131,16)}}}for(const c of[-1.55,-.53,0,.53,1.55]){if(e&&c<-1)continue;const f=[-.417,c,0],t=Math.abs(c)===.53?-1.58:-2.17,a=.62+(-t-.25)*1.33/3;n.box(h(c,0,t,a),[.48,.51,.077],8750726,.04,f),p.box(h(c,0,t+.016,a+.04),[.39,.4,.04],1582642,.018,f)}return i.bake(o,"Service module · radiators",.14,.58),n.bake(o,"Command module · fittings and propulsion",.48,.32),p.bake(o,"Cabin glazing",.21,.17),o}function Ht(){const e=new L;for(const[o,i,n]of[[2.5,16776932,.87],[4,16754245,.57],[6,16673057,.24],[8,15020298,.087]]){const p=new Ae(o*.61,.022,o*5.9,26,6,!0),g=new mt({color:i,transparent:!0,opacity:n,blending:Be,depthWrite:!1,side:xt}),s=p.getAttribute("uv"),x=[];for(let d=0;d<s.count;d++){const h=s.getY(d),c=s.getX(d)*2*I,f=(.84+.09*le(7*c)+.07*V(3*c+h*6))*h*(2-h);x.push(1,.7+.3*h,.46+.54*h,f)}p.setAttribute("color",new Le(x,4)),g.vertexColors=!0,g.forceSinglePass=!0;const v=new U(p,g);v.position.y=-o*2.95,e.add(v)}return e}async function mo(){const e=new L,o=new L,i=new L,n=new L,[p,g]=await Promise.all([$t(),He()]);Ye(g.children[0]);const s=Xt(),x=Ht(),v=new L;ee(n,1.94,3.49,8.47,89.71,15855073),ee(n,2.08,2.15,.22,93,3685699),ee(v,.24,.49,1.19,102.72,15065564),ee(v,.27,.27,4.86,107.82,14605778),ee(v,0,.27,.84,110.63,15130320);for(let l=0;l<4;l++){const b=Ot(v,0,104.18,0,.075,2.64,.075,15724263);b.position.x=.27*V(l*I/2),b.position.z=.27*le(l*I/2)}const d=new L;i.add(...p,n,v,s,g,x),d.add(i),e.add(d,o),i.traverse(l=>{l instanceof U&&(l.material instanceof Ie&&!l.material.transparent&&(l.castShadow=l.receiveShadow=!0),l.material.name==="blinn8SG"&&(l.material.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),smoothstep(.04,.18,diffuseColor.b-diffuseColor.r));`)}))});let h;const c=new gt(16756328,0,91),f=new O;c.visible=!1,c.position.y=-4,p[0].add(c);const t=new L,a=new L;o.add(t),p[0].add(a);let r=0,u=0;function y(l,b,M){u&&(f.copy(M),h??=Ut(t,a,!1,!1,innerWidth<720,f),c.intensity=u*490*(1+.055*V(27*l)+.034*V(43*l)),h.update(l+.68,r,b,u===5))}function m(l,b,M){const{stage:w,command:z,burn:_,f1:E}=Ct(l);if(u=E,c.visible=t.visible=a.visible=u>0,h&&l>=709.33){h.dispose(),h=void 0;for(const P of[t,a])P.traverse($=>{$ instanceof U&&($.geometry.dispose(),$.material.dispose())}),P.clear()}const F=fe((l-11824.6)/(12243.1-11824.6)),q=fe((l-15419.1)/140),N=fe((l-360720)/150),K=Math.max(0,l-162.3),C=Math.max(0,l-549);p[0].visible=K<29,p[1].visible=C<29,p[2].visible=l<15559.1,p[0].position.y=-K*3-K*K*.23,p[1].position.y=-C*3-C*C*.23,p[2].position.y=-q*78,n.visible=l<11824.6,v.visible=l<549,s.visible=N<1,s.rotation.z=F*I,s.position.set(0,102*(1-F)+92.55*F+19*V(F*I)+N*16,0),g.visible=l>=11824.6,g.position.set(0,85.55,0),g.rotation.set(-(M?.roll||0)*I/180,(M?.yaw||0)*I/180-I/2,-(M?.pitch||0)*I/180,"ZXY");const S=w===0?54:w===1?73:w===2?86:F<1?99+9*V(F*I):z?94:89.05,D=w===0?115:w===1?76:w===2?50:F<1?53:z?23:12;i.position.y=-S,o.visible=l<35,r=Math.max(0,b-qe),o.position.y=-S-r,x.visible=_&&w!==0,x.rotation.set(0,0,0),x.position.set(0,w===0?0:w===1?39.5:w===2?63.78:z?103.05:86.1,0),w<0&&z&&(x.rotation.z=I),M&&x.quaternion.copy(g.quaternion);const A=w===0?1:w===1?.64:w===2?.34:z?.16:.085;return x.scale.set(A,A*(1+.04*V(l*13)),A),d.rotation.z=l<11824.6?-1.2*fe((l-18)/380):l<360720?-.76*(1-F)+.39*F:.39*(1-N),D}return{root:e,tower:o,update:m,wake:y}}export{Ee as A,fo as B,ho as a,po as b,vo as c,so as d,io as e,ro as f,te as g,se as h,ao as i,to as j,oo as k,no as l,uo as m,lo as n,jt as o,eo as p,St as q,co as r,me as s,pe as t,Et as u,mo as v,$t as w,Xt as x,go as y,Ut as z};
