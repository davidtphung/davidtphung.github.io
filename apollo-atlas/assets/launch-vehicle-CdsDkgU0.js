import{S as fe,C as ue,c as de,s as Re,a as Pe,m as _e,d as Be,B as re,b as te}from"./world-foil-5YqhgvSx.js";import"./three.module-DefOaIws.js";import{n as Le,V as J,a as qe,C as X,d as U,S as Ie,e as ce,B as Ne,i as Ge,O as We,o as Ue,g as ie,f as Ve,N as Oe,h as $e,F as Ae,p as He,W as be,H as ye,m as we,k as Xe,l as Ye,j as Je,U as Ke,G as R,q as Se,r as je,s as Ze,t as Qe,A as et,u as tt}from"./three.core-Cy6C4Nuc.js";import{v as ot,f as at,l as nt,a as st}from"./world-contact-BuIPSSpn.js";import{G as rt}from"./GLTFLoader-lW_-DPHU.js";const G=[[0,"Launch","Saturn V","SA-506 lifts off from Kennedy Space Center. The first stage burns kerosene and liquid oxygen.","as0"],[162.3,"Second stage","S-II","The first stage falls away. Five J-2 engines carry the stack higher.","as5"],[549,"Third stage","S-IVB","The third stage takes over the climb to parking orbit.","as8"],[709.33,"Earth orbit","S-IVB","The spacecraft coasts above Earth with its third stage still attached.","as10"],[9856.2,"Injection","S-IVB","The J-2 restarts for the burn that sends the crew toward the Moon.","mr0"],[11824.6,"Turnaround","Columbia","Columbia turns back toward Eagle in the open spacecraft adapter.","mr3"],[12243.1,"Docking","Columbia + Eagle","The two spacecraft dock nose to nose before leaving the third stage.","mr4"],[15419.1,"Lunar coast","Columbia + Eagle","The joined spacecraft leave the launch vehicle behind and coast toward the Moon.","mr5"],[272990.4,"Lunar orbit","Columbia + Eagle","The service engine slows the docked spacecraft into lunar orbit.","mr10"],[360720,"Undocking","Eagle","Armstrong and Aldrin depart in Eagle. Collins remains in Columbia.","mr14"],[365774,"Lower orbit","Eagle","Eagle fires its descent engine to lower the near side of its orbit.","mr17"],[fe,"Powered descent","Eagle","The descent engine brakes Eagle as it drops toward the Sea of Tranquility.","mr19"],[369802,"Final approach","Eagle","Armstrong guides Eagle past rough ground toward a landing spot.","mr19"],[ue,"Tranquility Base","Eagle","Eagle has landed. Continue to the ladder or follow the crew on Moon GPS.","mr19"]],Q=G.length-1;function Et(e){let o=0;for(;o<Q&&e>=G[o+1][0];)o++;return o===Q?Q:o+de((e-G[o][0])/(G[o+1][0]-G[o][0]),0,1)}function Dt(e){const o=Math.floor(de(e,0,Q));return o===Q?ue:G[o][0]+Math.max(0,e-o)*(G[o+1][0]-G[o][0])}function Ft(e){const o=(c,s=2)=>(""+Math.floor(c)).padStart(s,"0");return o(e/3600,3)+":"+o(e/60%60)+":"+o(e%60)+"."+o((e*10+1e-6)%10,1)}function it(e){const o=e<360720,c=e<162.3?0:e<549?1:e<11824.6?2:-1,s=e>=.63&&e<161.63||e>=162.3&&e<548.22||e>=549&&e<699.33||e>=9856.2&&e<10203.2||e>=272990.4&&e<273348||e>=288696.8&&e<288713.5||e>=365774&&e<365804||e>=fe&&e<ue;return{command:o,stage:c,burn:s}}function Rt(e,o){const c=e.rows.filter(s=>/^as\d+$/.test(s.id));if(c.length!==11||c[10].t!==709.33||!o.records.length)throw Error("Flight records incomplete");return s=>{if(s>=fe){const g=Re(o,s);return{height:g.y,speed:Math.hypot(g.vx,g.vy,g.vz),body:"Above landing site",velocity:"Local speed",q:g}}if(s<=709.33){const g=c.findIndex(v=>v.t>=s),p=c[Math.max(0,g-1)],r=c[g],y=p===r?0:(s-p.t)/(r.t-p.t);return{height:(p.values.h+y*(r.values.h-p.values.h))*1852,speed:(p.values.v+y*(r.values.v-p.values.v))*.3048,body:"Earth altitude",velocity:"Inertial speed"}}}}const I=Math.PI/180,{sin:F,cos:_,asin:lt}=Math,Me={lat:28.6,lon:-80.6};function Pt(e){if(!e)return{direction:new J(-.52,.72,.28).normalize(),solarAltitude:null,day:!0,source:"INFERRED · daytime study"};const o=Date.parse(e)/864e5-10957.5;if(!Number.isFinite(o))throw new RangeError("Invalid launch UTC");const c=I*(357.528+.9856003*o),s=I*(280.46+.9856474*o+1.915*F(c)+.02*F(2*c)),g=I*(23.439-4e-7*o),p=I*(280.46061837+360.98564736629*o+Me.lon),r=_(s),y=F(s)*_(g),v=F(s)*F(g),d=r*_(p)+y*F(p),x=I*Me.lat,n=new J(y*_(p)-r*F(p),d*_(x)+v*F(x),d*F(x)-v*_(x)),l=lt(n.y)/I;return{direction:n,solarAltitude:l,day:l>=0,source:"DERIVED · launch UTC"}}const ne=-5.96,_t=[[-95,-82],[-95,128]],Bt=6.4,Lt=2.05,qt=[[121.9,42.7,9.7],[123.9,58,8.3],[129.57,56.4,10.2],[127.4,47.1,10.7],[119.1,60.2,9.2],[119.7,38.2,9.3],[112,64,10.5],[113.4,28,10.1],[115.29,55.04,8.98],[114.7,60.34,9.85],[108.75,53.2,9.47],[107.3,57.8,11.6]],oe=.336;function ct(e,o){return[e*_(oe)-o*F(oe),o*_(oe)+e*F(oe)]}const Ce=new J,ft=new Le;function It(e,o,c=ne){e.updateMatrixWorld(!0);const s=e.matrixWorld.elements;return o.position.set(s[12],2*c-s[13],s[14]),Ce.set(-s[8],s[9],-s[10]),o.up.set(s[4],-s[5],s[6]),o.lookAt(Ce.add(o.position)),o.near=e.near,o.far=e.far,o.aspect=e.aspect,o.fov=e.fov,o.projectionMatrix.copy(e.projectionMatrix),o.projectionMatrix.elements[8]*=-1,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld(!0),ft.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse)}function ut(e){return e.day&&e.direction.x<-.03?1:-1}function Nt(e,o,c,s,g){const p=ut(c),r=e.aspect,y=r<.78;e.clearViewOffset();const v=g;if(o==="shore"){const d=224+18*(1-v);e.position.set(p*d,ne+2.35+v*1.34,245-32*v),e.fov=s>65?y?53:45.5:y?39:33,e.lookAt(-4,s*(y?.149:.169),0)}else if(o==="grove"){const[d,x]=ct(126+2.1*(1-v),54.8-4.8*v);e.position.set(p*d,ne+2.09+.32*v,x);const n=Math.min(1,Math.max(0,(1.13-r)/.56)),l=Math.max(Math.tan((34.5+4.5*n)*I),.478/Math.max(r,.36));e.fov=2*Math.atan(l)/I,e.lookAt(0,s*(.38+.01*n),1.35+5.1*n),n>0&&p===-1&&c.day&&c.direction.z<-.01&&e.setViewOffset(r,1,.173*n*r,0,r,1)}else{const d=(s+19)*(y?1.87:1.64);e.position.set(d*F(.19+.47*v),9+s*v*.38,d*_(.19+.47*v)),e.fov=y?56:53,e.lookAt(-4,s*(y?.411:.36),0)}e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}const{sin:D,cos:B}=Math,le=ne+.24,ke=e=>-333-44*D(.016*e+.3)+52*D(.0041*e)-17*B(.034*e)-6*D(e*.19+.9)-3.9*B(.49*e+1.14)-91*Math.exp(-(((e-278)/103)**2));function he(e,o=0){const c=Math.atan2(869.4399999999999*e**.43,434-276.32*B(e*6.28));return[-3.5-608*e**1.43+o*B(c),-41-434*e+44*D(e*6.28)-o*D(c)]}function dt(e,o){const[c,s]=he(o,e*(39+1.52*B(18*o))),g=Math.abs(e);return[c,-5.695+.76*Math.max(0,1-o*8)-.051*g-.414*g**5,s]}const ht=Array.from({length:145},(e,o)=>he(o/144));function pt(e,o){const c=Math.abs(e);return c<161||c>456||o<-39||o>400?0:Math.min(1,(c-161)/23,(456-c)/83,(o+39)/93,(400-o)/123)}function gt(e,o){if(e<-697||e>-38||o<-544||o>-40)return 0;let c=39**2;for(const[s,g]of ht)c=Math.min(c,(s-e)**2+(g-o)**2);return Math.min(1,(39-Math.sqrt(c))/10)}function Gt(e,o){let c=12061967;const s=()=>(c=Math.imul(1664525,c)+1013904223>>>0,c/4294967296),g=6316852,p=7369536,r=3754285,y=o?570:860,v=n=>{const l=2*n-1;return l*(1560+2810*l*l)},d=[[-17,-.63],[-7,-.34],[0,-.092],[8,-.061],[34,-.034],[114,-.087],[326,-.056],[920,-.064],[4300,-.081]];for(let n=1;n<d.length;n++){const[l,t]=d[n-1],[a,i]=d[n];e.patch(1,y,(f,h)=>{const m=v(h),u=ke(m)-l-(a-l)*f;return[u,le+t+(i-t)*f+.021*D(m*.066+u*.037),m]},n<3?8422209:n===4?6714176:5595703,(f,h)=>.91+.15*D(42*h)+s()*.13)}for(const n of[-1,1])e.patch(7,100,(l,t)=>dt(n*l,t),p,(l,t)=>.75+.2*D(l*17)+.1*B(24*t));for(let n=0;n<35;n++){const l=n%5===0?1:-1,t=l>0?-820+105*n%1590:-1290+79*n;if(l>0&&Math.abs(t)<325)continue;const a=l*(176+145*s()),i=16+s()*38,f=116+s()*206,h=s()*19;e.patch(6,36,(m,u)=>{const b=u*2-1,w=m*2-1,M=b*b+w*w,T=a+i*w+25*D(h+b*2)+9*B(5*b+h*2)+5.8*D(b*14),E=t+b*f,A=Math.max(gt(T,E),pt(T,E));return[T,le+.054-.55*M*M+.052*D(27*u+h+w*4)+.037*B(18*m+5*b)-.88*A,E]},n%3?g:p,(m,u)=>.99+.27*D(12*m+6*u+h)+s()*.17)}const x=(n,l,t,a)=>{const i=t*(.62+s()*.73),f=t*(.57+s()*.9),h=s()*8,m=[-.25,.38,.82,.98],u=[.81,1,.65,.04];e.patch(6,3,(b,w)=>{const M=b*6.283185307+h+.27*w,T=u[w*3]*(.87+s()*.29);return[n+i*T*D(M),le+m[w*3]*t*(.92+s()*.15),l+f*T*B(M)]},a,(b,w)=>.24+.69*w+.15*s(),!0)};for(let n=0;n<(o?165:291);n++){const l=-1510+2820*s(),t=25+s()**1.35*539,a=ke(l)-t;if(a>-940&&a<-391&&l<-254&&l>-762||a>-551&&l>-504&&l<-227||l>-62&&l<365&&a>-426)continue;const i=2.2+6.4*s();for(let f=0;f<6;f++)x(a+29*s(),l+24*s(),i*(.56+.68*s()),f%3?r:4806194)}for(let n=0;n<(o?177:310);n++){const l=n%2?-1:1,t=293+1476*s(),a=(s()>.5?1:-1)*(94+s()*24);for(let i=0;i<3;i++)x(a+(s()-.5)*6,l*t+s()*17,1.87+s()*5.3,i%2?r:6449463)}}function Wt(e){const o=Pe();e.onBeforeCompile=c=>{c.uniforms.vegetation={value:o},c.vertexShader=`varying vec3 groundPoint;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPoint=position;`),c.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D vegetation;varying vec3 groundPoint;
`+c.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   `)},e.customProgramCacheKey=()=>"cape-wetland-v1"}const P=9869456,L=5395284,S=14999497,z=13092284,C=8818835,q=3356986,ze=10634028,Te=4804405,vt=14985800,{sin:mt}=Math;function Y(e){const o=mt(94.117*e)*43758.545;return o-Math.floor(o)}function Ut(e,o,c,s,g,p){const r=(t,a,i,f,h,m,u)=>e.box([t,a,i],[f,h,m],u),y=(t,a,i=0)=>{const[f,h]=he(a,t);return[f,-4.89+i-.76*Math.min(1,a*8),h]},v=(t,a,i,f)=>{o.patch(1,92,(h,m)=>y(t+(a-t)*h,m,i),f,(h,m)=>.92+.09*Y(197*m))};v(-24,24,-.048,P),v(-7.8,7.8,-.029,Te);for(const t of[-1,1]){v(t*8,t*20,0,11840929);for(const a of[8,20])v(t*a,t*(a+.46),.027,z);for(const a of[10,13,16,19])v(t*a,t*(a+.924),.01,9999496);for(let a=0;a<41;a++){const i=y(21.5*t,(a+.4)/41,.391);e.box(i,[.17,.86,.17],S),s&&a%3===0&&c.box([i[0],i[1]+.47,i[2]],[.28,.15,.28],16426335)}}for(const t of[-1,1]){const a=t<0?-80:82,i=(f,h,m)=>[a*(1-h*.32),-5.602+.71*h+m,f+t*5];for(const[f,h,m,u]of[[-4,4,0,L],[-3.51,-3.39,.036,S],[3.4,3.53,.036,S]])o.patch(1,1,(b,w)=>i((h-f)*b+f,w,m),u);for(let f=0;f<9;f++){const h=i(0,f/9,.049);o.box(h,[1.36,.029,.09],S)}o.box([0,-5.615,t*105],[166,.103,5],L);for(const f of[-1,1])o.box([0,-5.536,t*105+f*2.2],[166,.025,.116],z);o.box([t*36,-5.65,t*71],[6,.151,62],L);for(const f of[-32,36]){const h=t*57,m=(u,b)=>[h+u*(1-(b+5.6)*.042),b,f];for(const u of[-1,1])e.rod(m(u,-5.6),m(u,14),.075,C,.052,6);for(let u=0;u<13;u++){const b=-5.53+u*1.48;e.rod(m(u%2===0?-1:1,b),m(u%2===0?1:-1,b+1.48),.043,C,.043,5),u%2===0&&e.rod(m(-1,b),m(1,b),.047,ze,.047,5)}r(h,13.6,f,3.1,.136,1.6,q);for(let u=-2;u<=2;u++)for(let b=0;b<2;b++){r(h+u*.562,13.93+b*.54,f,.5,.5,.4,C);const w=[h+u*.562,13.93+b*.54,f-Math.sign(f)*.213];s?c.box(w,[.402,.402,.02],16767903):e.box(w,[.402,.402,.02],S)}}}for(let t=0;t<3;t++){const a=-39+19*t,i=61+t%2*3,f=13.63,h=4.46-t*.29,m=14.66,u=-5.64+h;r(a,-5.614,i,f+4,.238,m+5.25,P),r(a,-5.726+h*.5,i,f,h,m,11513510),r(a,u,i,f+.72,.4,m+.72,S),r(a,u-.38,i,f+.27,.39,m+.27,q);for(const b of[-1,1]){const w=a+b*f*.5;r(w,u+.29,i,.21,.41,m+.64,z),r(w,u-.94,i,.18,.91,m*.79,4281191);for(let M=-3;M<=3;M++)r(w+b*.038,u-.945,i+M*m*.115,.118,.916,.125,S);for(const M of[-1,1])e.rod([w,-5.493,i+M*m*.47],[w,u+.4,i+M*m*.47],.111,C,.1,6);for(const M of[-4.57,.08,4.4]){const T=i+b*m*.505;r(a+M,u-h*.461,T,3.6,h*.812,.25,C);for(let E=-6;E<=6;E++)r(a+M+.243*E,u-h*.459,T+b*.139,.052,h*.71,.05,P);r(a+M,u-.34,T+b*.285,3.98,.16,.67,S),s&&c.box([a+M,u-.45,T+b*.415],[.792,.085,.122],S)}}for(let b=0;b<3;b++){const w=a+2.79*b-3.2;r(w,u+.91,i-.84,2.2,1.75,4.19,C);for(let M=0;M<5;M++)r(w,u+.591+M*.211,i+1.249,1.86,.089,.067,q);e.rod([w,u+.51,i-1.27],[w,u+2.47,i-1.27],.53,xt(b),.53,9),e.rod([w,u+2.04,i-1.27],[w,u+2.63,i-1.27],.69,P,.77,9)}}for(const t of[-1,1]){const a=75.3+t*.236;e.rod([-74,-1.8,a],[21,-1.8,a],.226,t<0?C:z,.226,8);for(let i=0;i<17;i++){const f=-73+i*5.73;r(f,-3.56,a,.145,4.38,.172,C),r(f,-2.14,a,.423,.172,.89,ze)}}for(const t of[-1,1]){for(const a of[141,226,361,462,705])if(o.box([0,-5.636,t*a],[161,.164,4.8],L),s)for(let i=0;i<23;i++)c.box([-77+i*6.8,-5.29,t*(a+.93)],[.285,.58,.285],vt);for(let a=0;a<5;a++){const i=17+a*12,f=159*t;e.rod([i,-5.63,f],[i,-1+a%2,f],4.2,z,4.2,g?12:24),e.rod([i,-1.3+a%2,f],[i,-.89+a%2,f],4.31,C,4.33,g?12:24),e.rod([i,-.88+a%2,f],[i,.016+a%2,f],4.31,S,.85,g?12:24),r(i,-3,f+4.19,.767,6.74,.12,C),r(i,-4.6,f-6,3.48,1.59,2.46,C)}}if(!p)return;o.box([-662,-6.175,-518],[338,.99,324],4937270);for(const t of[-1,1]){for(const a of[-1,1])o.box([-657+149*a,-5.568,-498+67*t],[7,.17,146],L),o.box([-657+73*a,-5.568,-498+139*t],[156,.17,7],L);o.box([-862,-5.556,-501+194*t],[682,.241,7],L),o.box([-834,-5.589,-481+193*t],[599,.18,1.84],z)}o.box([-817,-5.582,-491],[8,.229,992],L),o.box([-681,-5.611,-489],[249,.258,260],P);const d=-683,x=-495;r(d,47,x,111,105.4,115,9604740);for(const t of[-1,1]){for(const a of[-1,1]){const i=x+29*a;r(d+56*t,54,i,5,120,16,z),r(d+56*t,47,i-19,5,105.2,24,q),r(d+58.59*t,48,i-19,.48,104.75,20,6776934);for(let f=0;f<17;f++)r(d+58.91*t,5+f*5.79,i-19,.11,.47,20,z)}r(d,53,x+56*t,119,118,12,z);for(let a=0;a<32;a++)r(d+a*3.73-58,48,x+62*t,.671,105,.328,P)}r(d,107,x,117,12,123,S),r(d,18,x+97,86,47,86,C),r(d,41,x+99,88,1,83,z);for(let t=0;t<9;t++)r(d-48+12*t,114.8,x-37,9,4,38,C);for(const t of[-1,1]){r(d+42.5*t,18,x+101,1.44,45.8,82,z),r(d+42.9*t,35.8,x+101,1.3,3.84,74,q);for(let a=0;a<15;a++){const i=x+62.1+a*5.41;r(d+43.68*t,18,i,.97,47.6,.72,S),a%3===1&&r(d+42.7*t,2,i,2.6,14,5.11,C),s&&a%2===1&&c.box([d+43.71*t,35.31,i],[.6,1.44,3.25],S)}for(const a of[3.8,32.4,40.36])r(d+43.47*t,a,x+99,.62,1.56,81,C);for(const a of[-1,1])r(d+40*t,114,x+52*a,3.1,4.23,3.1,q),e.rod([d+40*t,113,x+52*a],[d+40*t,127,x+52*a],.55,C,.19,5),s&&c.box([d+40*t,127,x+52*a],[.82,1.17,.82],16728624)}for(let t=0;t<13;t++){const a=d-38.4+t*6.4;if(r(a,18,x+140,.95,47.2,2.11,z),t%2===1){r(a,42.2,x+101,2.93,1.92,71,C);for(let i=0;i<3;i++)r(a,43.2,x+73+i*23,2.72,.24,19,S)}}r(d,7,x+140,82,3.7,1.01,q);const n=d-81,l=x+116;o.box([n,-5.502,l],[65,.28,101],P),r(n,5.51,l,33,22,75,z);for(const t of[-1,1])for(let a=0;a<4;a++){const i=-1.81+5.1*a;if(r(n,i,l+t*37.54,27.92,2,.44,3490897),r(n+16.5*t,i,l,.51,2,71,3490897),s)for(let f=0;f<12;f++)Y(f+91*a)>.47&&c.box([n+t*16.78,i,l-34+6*f],[.17,1.67,3.5],16764810)}r(n+31,2.17,l,33,4.6,4.26,C),r(n+31,4.8,l,34,.88,5.1,z),r(n,16.64,l,35.16,.76,77,S);for(let t=0;t<5;t++)r(n+3.84,18.46,l-27+11*t,11,3.5,6.35,C);for(let t=0;t<13;t++){const a=-884-t%4*72,i=-665+93*Math.floor(t/4),f=34+Y(t)*17,h=27+Y(t+1)*39,m=6+14*Y(t+14);if(o.box([a,-5.55,i],[67,.18,78],P),r(a,m/2-5.61,i,f,m,h,t%3?C:P),r(a,m-5.35,i,f+1,.85,h+1,z),r(a,m-3,i+h*.17,17,4.16,6,C),r(a,m-8,i+h*.5,f-5,2.17,.7,q),t%4===3){for(let u=0;u<4;u++)e.rod([a+31,-5.62,i+7*u],[a+31,m+10+3*u,i+7*u],2.28,C,1.83,7);r(a+30,m-1,i+11,5.62,1.3,31,z)}}for(let t=0;t<24;t++){const a=d+66+Y(t+393)*35,i=x-100+9*t;r(a,-4.835,i,6,1.81,2.63,t%2?S:Te)}}function xt(e){return e===1?z:C}const bt=`varying vec2 pos;
 void main(){pos=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ee=`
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
`,yt=Ee+`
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
}`,wt=Ee+`
uniform sampler2D radiance,sunlight;
uniform vec2 texel,invPixels;
uniform float intensity,localRoom;
#define projection optics
vec3 pointAt(vec2 uv){
 return vec3((2.*uv-1.+offsetNDC)*optics.xy,1.)*atDepth(uv);
}
${ot}
${at}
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
}`;function Vt(e,o,c,s){const g=1-qe.smoothstep(e.y,.025,.46),p=new X(o?12113645:2308444);o&&p.lerp(new X(16760969),g*.43).lerp(new X(11186103),s*.65);const r=new X(o?2318746:198420);o&&r.lerp(new X(3755633),g*.49).lerp(new X(5530230),s);const y=new U(new Ie(5200,40,24),new ce({side:Ne,depthWrite:!1,uniforms:{horizon:{value:p},solar:{value:e},zenith:{value:r},keyLight:{value:c},overcast:{value:s},day:{value:o?1:0},sunrise:{value:g}},vertexShader:`varying vec3 ray;void main(){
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
   }`}));return y.name="INFERRED · humid coastal sky",{sky:y,horizon:p,sunrise:g}}function Ot(e,o,c,s,g,p,r,y,v){const d=new J,x=!!e.extensions.has("EXT_color_buffer_float"),n=new Ge,l=new We,t={optics:{value:new Ve},offsetNDC:{value:new ie},axes:{value:new Ue},eye:{value:new J},mist:{value:0},reach:{value:70},solar:{value:g},keyLight:{value:c.color},night:{value:p?0:1},overcast:{value:v},horizon:{value:r},sunrise:{value:y},shafts:{value:0},texel:{value:new ie},shadowProjection:{value:c.shadow.matrix},shadowDepth:{value:null},sunlight:{value:null},depthField:{value:null},radiance:{value:null},glass:{value:new J},invPixels:{value:new ie},intensity:{value:1.32},localRoom:{value:0},exposure:{value:p?1.15:1.31}},a={vertexShader:bt,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Oe,uniforms:t},i=new ce({...a,fragmentShader:yt,defines:{MARCH_COUNT:s?19:32}}),f=new ce({...a,fragmentShader:wt}),h=new $e;h.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const m=new U(h,f);m.frustumCulled=!1,n.add(m);let u,b,w=!1;function M(){u?.dispose(),b?.dispose(),u=b=void 0,t.radiance.value=t.sunlight.value=t.depthField.value=t.shadowDepth.value=null}function T(){const A=e.getContext();if(A.isContextLost()||A.checkFramebufferStatus(A.FRAMEBUFFER)!==A.FRAMEBUFFER_COMPLETE)throw Error("Incomplete launch render buffer")}function E(A,$,V,K,Fe){const se=e.getRenderTarget();if(w||!Fe){M(),o.fog=new He(r,.0015);try{e.render(o,A)}finally{o.fog=null}return!1}try{const Z=!u||u.width!==$||u.height!==V;Z&&(M(),u=new be($,V,{depthTexture:new Je($,V,Ke),colorSpace:x?Xe:Ye,type:x?ye:we})),e.setRenderTarget(u),Z&&T(),e.render(o,A);const H=A.projectionMatrix.elements,k=t;k.eye.value.copy(A.position),k.optics.value.set(1/H[0],1/H[5],H[10],H[14]),k.offsetNDC.value.set(H[8],H[9]),k.axes.value.setFromMatrix4(A.matrixWorld);const O=K==="arm";k.invPixels.value.set(1/$,1/V),k.localRoom.value=O?1:0,k.exposure.value=O?.94:p?K==="grove"?1.03:1.15:1.31,k.intensity.value=O?1.58:1.25;const pe=A.position.x<-6.5;if(O&&!pe&&d.set(-1.374,c.target.position.y-.71,0),nt(O&&!pe?st(A,d,3.5,"hatch"):void 0,A,V,k.glass.value),k.radiance.value=u.texture,k.depthField.value=u.depthTexture,k.shadowDepth.value=c.shadow.map?.depthTexture??null,k.sunlight.value=u.texture,k.shafts.value=0,p&&k.shadowDepth.value&&c.castShadow&&K!=="ascent"&&K!=="shore"){const ge=K==="grove",ve=Math.min(.5,Math.sqrt((s?38500:97e3)/($*V))),me=Math.max(2,Math.round($*ve)),xe=Math.max(2,Math.round(V*ve));k.mist.value=ge?.021:O?.003:91e-5,k.reach.value=ge?21:O?46:227,b||(b=new be(me,xe,{depthBuffer:!1,type:x?ye:we})),m.material=i,e.setRenderTarget(b),Z&&T(),e.render(n,l),k.sunlight.value=b.texture,k.texel.value.set(1/me,1/xe),k.shafts.value=1}return m.material=f,e.setRenderTarget(se),e.render(n,l),!0}catch(Z){return M(),w=!0,e.setRenderTarget(se),console.warn("Cape lighting fallback",Z),e.render(o,A),!1}finally{e.setRenderTarget(se)}}return{draw:E,release:M,dispose(){M(),h.dispose(),i.dispose(),f.dispose()},get shafts(){return t.shafts.value===1},get pixels(){return(b?.width||0)*(b?.height||0)}}}const{sin:W,cos:ee,PI:j}=Math,De=(e,o=.17)=>new Se({color:e,metalness:o,roughness:.43});function N(e,o,c,s,g,p,r=40){const y=new U(new je(o,c,s,r),De(p));return y.position.y=g,e.add(y),y}function ae(e,o,c,s,g,p,r,y){const v=new U(new tt(g,p,r),De(y));return v.position.set(o,c,s),e.add(v),v}async function Mt(){const e=(await new rt().loadAsync("./media/saturn.glb")).scene,o=[new R,new R,new R];e.updateMatrixWorld(!0),e.traverse(s=>{if(!(s instanceof U))return;const g=s.geometry.clone().applyMatrix4(s.matrixWorld),p=g.getAttribute("position"),r=g.index,y=[[],[],[]];for(let v=0;v<(r?.count||p.count);v+=3){const d=r?r.getX(v):v,x=r?r.getX(v+1):v+1,n=r?r.getX(v+2):v+2,l=(p.getY(d)+p.getY(x)+p.getY(n))/3;l<10.0276&&y[l<4.8271?0:l<7.7425?1:2].push(d,x,n)}g.translate(.0105,.141,-.743).scale(8.34,8.34,8.34),y.forEach((v,d)=>{v.length&&o[d].add(new U(g.clone().setIndex(v),s.material))}),g.dispose()});const c=[0,41.43,65.75];for(let s=1;s<=2;s++){N(o[s-1],s===1?5.03:3.47,s===1?5.03:3.47,.14,c[s],4540496);const g=s===1?5:1;for(let p=0;p<g;p++){const r=N(o[s],.54,1,2,c[s]-.9,4208948);p&&r.position.set(2.7*W(p*j/2),r.position.y,2.7*ee(p*j/2))}}return N(o[2],3.52,3.52,.76,85.16,3356217),o}function Ct(e=!1){const o=new R,c=new re,s=new re,g=new re,p=13093061,r=14408919,y=3224633,v=(n,l,t,a)=>{s.rod([0,n-t/2,0],[0,n+t/2,0],l,a,l,56)};e||s.rod([0,-3.25,0],[0,-.25,0],1.95,r,.62,64),v(-.15,.525,.29,y),v(-.07,.543,.045,r),v(-3.28,1.96,.19,4736581),v(-3.18,1.935,.044,r),c.rod([0,-7.885,0],[0,-3.355,0],1.92,p,1.92,64),v(-7.9,1.94,.18,y);const d=[[-7.98,.48],[-8.25,.63],[-8.82,.92],[-9.55,1.14],[-10.44,1.27]];for(let n=1;n<d.length;n++){const[l,t]=d[n],[a,i]=d[n-1];s.rod([0,l,0],[0,a,0],t,6906462,i,40),n<d.length-1&&v(l,t+.022,.045,p)}v(-10.449,1.25,.012,1052950);const x=(n,l,t,a)=>[l*ee(n)+a*W(n),t,a*ee(n)-l*W(n)];for(let n=0;n<16;n++){const l=n*j/8,t=[0,l,0];c.box(x(l,0,-6.93,1.91),[.69,1.55,.06],16119017,0,t);for(const a of[-.24,-.12,0,.12,.24])s.box(x(l,a,-6.93,1.944),[.012,1.49,.008],11382440,0,t);if(s.box(x(l,0,-4.77,1.922),[.024,2.74,.026],5922661,0,t),n%4===0){s.box(x(l,0,-4,2),[.37,.51,.46],6447460,.04,t);for(const a of[-1,1])for(const[i,f]of[[a,0],[0,a]]){const h=m=>x(l,i*m,-4+f*m,2.1);s.rod(h(.19),h(.435),.067,6643286,.145,16),s.rod(h(.435),h(.446),.131,1513498,.131,16)}}}for(const n of[-1.55,-.53,0,.53,1.55]){if(e&&n<-1)continue;const l=[-.417,n,0],t=Math.abs(n)===.53?-1.58:-2.17,a=.62+(-t-.25)*1.33/3;s.box(x(n,0,t,a),[.48,.51,.077],8750726,.04,l),g.box(x(n,0,t+.016,a+.04),[.39,.4,.04],1582642,.018,l)}return c.bake(o,"Service module · radiators",.14,.58),s.bake(o,"Command module · fittings and propulsion",.48,.32),g.bake(o,"Cabin glazing",.21,.17),o}function kt(){const e=new R;for(const[o,c,s]of[[2.5,16776932,.87],[4,16754245,.57],[6,16673057,.24],[8,15020298,.087]]){const g=new je(o*.61,.022,o*5.9,26,6,!0),p=new Ze({color:c,transparent:!0,opacity:s,blending:et,depthWrite:!1,side:Qe}),r=g.getAttribute("uv"),y=[];for(let d=0;d<r.count;d++){const x=r.getY(d),n=r.getX(d)*2*j,l=(.84+.09*ee(7*n)+.07*W(3*n+x*6))*x*(2-x);y.push(1,.7+.3*x,.46+.54*x,l)}g.setAttribute("color",new Ae(y,4)),p.vertexColors=!0,p.forceSinglePass=!0;const v=new U(g,p);v.position.y=-o*2.95,e.add(v)}return e}async function $t(){const e=new R,o=new R,c=new R,s=new R,[g,p]=await Promise.all([Mt(),_e()]);Be(p.children[0]);const r=Ct(),y=kt(),v=new R;N(s,1.94,3.49,8.47,89.71,15855073),N(s,2.08,2.15,.22,93,3685699),N(v,.24,.49,1.19,102.72,15065564),N(v,.27,.27,4.86,107.82,14605778),N(v,0,.27,.84,110.63,15130320);for(let n=0;n<4;n++){const l=ae(v,0,104.18,0,.075,2.64,.075,15724263);l.position.x=.27*W(n*j/2),l.position.z=.27*ee(n*j/2)}const d=new R;c.add(...g,s,v,r,p,y),d.add(c),e.add(d,o),c.traverse(n=>{n instanceof U&&(n.material instanceof Se&&!n.material.transparent&&(n.castShadow=n.receiveShadow=!0),n.material.name==="blinn8SG"&&(n.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),smoothstep(.04,.18,diffuseColor.b-diffuseColor.r));`)}))});for(const n of[-16,-10])for(const l of[1,-5])ae(o,n,55,l,.75,112,.75,10766386);for(let n=0;n<14;n++)ae(o,-13,n*8,-2,7.7,.52,7.7,9519919);ae(o,-6,-2.7,0,33,5,27,7961472);function x(n,l,t){const{stage:a,command:i,burn:f}=it(n),h=te((n-11824.6)/(12243.1-11824.6)),m=te((n-15419.1)/140),u=te((n-360720)/150),b=Math.max(0,n-162.3),w=Math.max(0,n-549);g[0].visible=b<29,g[1].visible=w<29,g[2].visible=n<15559.1,g[0].position.y=-b*3-b*b*.23,g[1].position.y=-w*3-w*w*.23,g[2].position.y=-m*78,s.visible=n<11824.6,v.visible=n<549,r.visible=u<1,r.rotation.z=h*j,r.position.set(0,102*(1-h)+92.55*h+19*W(h*j)+u*16,0),p.visible=n>=11824.6,p.position.set(0,85.55,0),p.rotation.set(-(t?.roll||0)*j/180,(t?.yaw||0)*j/180-j/2,-(t?.pitch||0)*j/180,"ZXY");const M=a===0?54:a===1?73:a===2?86:h<1?99+9*W(h*j):i?94:89.05,T=a===0?115:a===1?76:a===2?50:h<1?53:i?23:12;c.position.y=-M,o.visible=n<35,o.position.y=-M-Math.max(0,l-59.264)*de(n/25,0,1),y.visible=f,y.rotation.set(0,0,0),y.position.set(0,a===0?0:a===1?39.5:a===2?63.78:i?103.05:86.1,0),a<0&&i&&(y.rotation.z=j),t&&y.quaternion.copy(p.quaternion);const E=a===0?1:a===1?.64:a===2?.34:i?.16:.085;return y.scale.set(E,E*(1+.04*W(n*13)),E),d.rotation.z=n<11824.6?-1.2*te((n-18)/380):n<360720?-.76*(1-h)+.39*h:.39*(1-u),T}return{root:e,tower:o,update:x}}export{Nt as A,Wt as a,Ut as b,Vt as c,_t as d,Lt as e,Bt as f,G as g,Q as h,Rt as i,Dt as j,Ft as k,Pt as l,Gt as m,qt as n,gt as o,Et as p,ct as q,It as r,le as s,ne as t,ut as u,$t as v,Mt as w,Ct as x,Ot as y,Me as z};
