import{B as r0,w as m0,a as ft,G as At,I as $t}from"./world-foil-D3qNtR5P.js";import{F as Lt,y as ht,D as Wt,L as It,c as Tt,a as Qe,V as K,Q as Je,G as W0,ao as Ut,l as Vt,t as pt,d as ut,P as jt,at as Nt,z as mt,h as Bt,ak as fe,e as Gt,am as Xt,$ as Yt,f as ke,n as Kt,g as Ot,ay as Zt,az as Ht,q as Qt,C as Jt,a1 as eo}from"./three.core-Cc1Ytdh1.js";import{j as to,b as oo,g as I0,T as gt,N as F0,w as g0,U as ao,r as w0,V as X0,h as ie}from"./drivetrain-uExTEB05.js";import{x as no}from"./routes-BlvCn1Dw.js";import{U as ro}from"./three.module-DnZQiuzW.js";const{cos:A0,sin:s0,PI:he}=Math,wt=.195,so={x:.555,z:1.454},G0=4605505,q0=13619145,pe=14736333,io=9604738,xt=(t,e,a)=>{const r=Math.min(1,Math.max(0,(a-t)/(e-t)));return r*r*(3-2*r)};function co(t,e,a=0,r=!1){const o=t/wt,f=.89+.893*(e-.5),n=.586+.067*(e-.5),l=.586+.0335*(e-1),s=.0335*e,u=.499*e*(s?s0(s)/s:1),i=.1995/f,h=i*s0(f*o),m=i*(1-A0(f*o))+.079*h-(r?0:a),v=.036+h-.0345*e,b=.479-u*s0(l)-m*A0(n),y=.081+u*A0(l)-m*s0(n)-.09*h;if(!r)return[v,b,y];const D=Math.atan2(y,b),E=1-xt(.59,1.01,D),z=Qe.lerp(Math.hypot(b,y),.526-.006*o*o,E)+a;return[Qe.lerp(v,.176*o,E),z*A0(D),z*s0(D)]}const lo=(t,e,a,r)=>[t*e,r*A0(a),r*s0(a)];function fo(t){const o=new Float32Array(83720),f=new Uint8Array(260*320*4);for(let l=-1;l<=320;l++)for(let s=-1;s<=256;s++)o[(l+1)*260+s+1]=t(2*s-256+1,2*l-320+1);f.fill(255);for(let l=0;l<320;l++)for(let s=0;s<256;s++){const u=(l+1)*260+s+1,i=(l*260+s)*4,h=(o[u+1]-o[u-1])*.5,m=(o[u+260]-o[u-260])*.5,v=Math.abs(o[u]-2*Math.round(o[u]/2)),b=1-xt(0,Math.max(.012,.78*Math.hypot(h,m)),v),y=s%32===0||l%32===0?.115:0,D=Math.min(s%128,127-s%128,l%160,159-l%160),E=D<6?.92:D===6?.56:.85+.33*(h-m)-.41*b-y,z=Math.round(255*Math.min(1,Math.max(.13,E)));f[i]=f[i+1]=f[i+2]=z}const n=new Wt(f,260,320);return n.name="DERIVED · Taurus–Littrow elevation study on a simulated repair",n.magFilter=It,n.minFilter=Tt,n.anisotropy=4,n.generateMipmaps=!0,n.needsUpdate=!0,n}function ho(t,e,a=!1){const r=(u,i,h)=>co(u,i,h,a),o=new r0,f=[],n=(u,i)=>{o.patch(18,14,(h,m)=>{const v=wt*(u-h),b=(m+i)*.5,y=s0(h*he)*(.002+.001*s0(m*11+h*4)),D=.0012*s0(51*h+9*m)*m**6*i;return f.push((.5+(u-h+1)*127.5)/260,(.5+(m+i)*159.5)/320,1),r(v,b,y+D)},16118765,(h,m)=>.94+.051*s0(h*he)*s0(m*he))};for(let u=0;u<2;u++)for(let i=0;i<2;i++)n(u,i);for(const u of[-1,0,1]){if(o.patch(2,32,(c,M)=>r(u*.183+(.5-c)*.021,M,.0046+4e-4*s0(41*M+4*c)),io),o.patch(40,1,(c,M)=>r((.5-c)*.389,.5+u*.484+(M-.5)*.029,.0064+3e-4*A0(46*c-4*M)),10657173),!u)continue;const i=(c,M,S)=>lo(u,c,M,S),h=u<0,m=h?.222:.437,v=h?.185:a?.2:.226,b=h?.191:.23,y=h?.19:.475,D=h?.207:.272,E=h?.224:.289,z=h?.228:.565,W=a?.531:h?.47:.424,$=a?.53:h?.456:.369,p=a?.412:h?.372:.352,_=a?.156:.146,R=a?0:h?-.22:-.12,k=i(D,z,.326),g=i(b,y,.36);for(const c of[-1,1]){const M=m+.019*c,S=R*(M-m),C=i(.136,M,W+S),q=i(v,M,$+S),d=i(v,M,p-.012),w=i(_,M,p);o.rod(C,q,.006,G0,.0065,8),o.rod(q,d,.007,q0,.006,8),o.rod(d,w,.007,G0,.006,8),o.rod(i(v,M,$-.015+S),i(b,M+y-m,.36),.006,G0,.006,8),o.rod(i(b,M+y-m,.36),i(D,M+y-m,.357),.006,q0,.006,8)}o.rod(i(.136,m-.019,W-.002),i(.136,m+.019,W-.002),.008,q0,.008,8),o.rod(i(v,m-.024,$-.012),i(v,m+.024,$-.012),.0055,pe,.005,8),o.rod(i(b-.012,y,.36),i(D-.007,y,.36),.012,G0,.012,9),o.rod(g,i(E,y,.359),.006,q0,.006,9);for(let c=0;c<5;c++){const M=b+(E-b)*(.18+.12*c);o.rod(i(M,y,.36),i(M+.002,y,.36),.007,pe,.007,8)}o.rod(i(D,y-.08,.39),k,.0048,pe,.0048,8),o.rod(i(D-.016,y-.13,.405),i(D+.016,y-.12,.39),.007,q0,.006,8),o.box(k,[.054,.011,.043],G0,0,[z,0,0]),o.box(i(D,z,.319),[.043,.005,.035],q0,0,[z,0,0])}const l=o.bake(t,"Apollo 17 · map extension · EVA 2–3",.14,.91),s=l.geometry.attributes.position.count;for(;f.length<3*s;)f.push(258/260,.5,0);l.geometry.setAttribute("fold",new Lt(f,3));{const u=new ht(new Float32Array(s*2),2);for(let i=0;i<s;i++)u.setXY(i,f[3*i],f[3*i+1]);l.geometry.setAttribute("uv",u),e&&(l.material.map=fo(e))}return m0(l.material,"repair"),l}const{min:Se,max:Pe,cos:po,sin:uo}=Math;function y0(t,e,a){const r=Pe(0,Se(1,(a-t)/(e-t)));return r*r*(3-2*r)}function bt(t,e){return .47-.03*y0(.06,.48,e)+.008*y0(.45,.89,e)-.03*y0(.5,1.22,-e)-t*t*(.045-.023*y0(.03,.46,-e)+.065*y0(.56,1.49,-e))}function mo(t,e){const a=bt(t/.15,e),r=Se(1,Pe(0,(e-.5554)/.1368));return r===1?a:.512+(a-.512)*r}function Ce(t,e,a=1,r=0,o=!1){const f=t/.15,n=e+.84*y0(.3,1,-f)*Pe(0,Se(1,(-e-.38)/1.12)),l=t-.01*f*y0(.39,1.27,-e)*y0(.48,1,f),s=(o?mo(t,n):bt(f,n))+r;return[l,s*po(n),a*s*uo(n)]}const M0=Math.PI/180,vt=(t,e,a)=>Math.max(e,Math.min(a,t)),go=t=>(t+360)%360,wo=new K(0,0,1),xo=(t,e)=>new K(Math.sin(t*M0)*Math.cos(e*M0),Math.sin(e*M0),-Math.cos(t*M0)*Math.cos(e*M0));function bo(t,e){const a=t.clone().normalize(),r=e.clone().normalize(),o=n=>go(Math.atan2(n.x,-n.z)/M0),f=n=>Math.asin(vt(n.y,-1,1))/M0;return{azimuth:o(a),elevation:f(a),bearing:o(r),altitude:f(r),offset:a.angleTo(r)/M0}}function vo(){const t=new K(.12,.68,-.73).normalize(),e=new K,a=new Je,r=new Je,o=()=>r.setFromUnitVectors(wo,t);o();function f(s,u){Number.isFinite(s+u)&&(t.copy(xo(s,vt(u,-90,90))).applyQuaternion(a.clone().invert()),o())}function n(){if(e.lengthSq())return bo(t.clone().applyQuaternion(a),e)}function l(s,u){return a.copy(s),e.copy(u),r}return{sync:l,angles:n,set:f}}function yo(){const t=new r0,e=12362352,a=13353896,r=14539471,o=(h,m)=>[Math.cos(h)*m,Math.sin(h)*m,m*m*.78],f=[0,0,.322],n=2*Math.PI/12;for(let h=0;h<12;h++){const m=h*n;for(let b=1;b<=7;b++){const y=o(m,b*.067);t.rod(o(m,(b-1)*.067),y,.0036,a,.003,4)}const v=[];for(let b=0;b<=4;b++)v.push(u(m,b/4,1));for(let b=1;b<v.length;b++)t.rod(v[b-1],v[b],.0026,e,.0026,4);t.ball(v[0],[.008,.008,.008],r,5),t.rod(o(m,.023),o(m,.086),.007,e,.004,5)}t.rod([0,0,0],f,.013,r),t.rod([0,0,.265],[0,0,.316],.026,e,.031,8),t.rod([0,0,.316],[0,0,.347],.031,3288871,.036,12),t.rod([0,0,.347],[0,0,.356],.036,a,.036,12),t.rod([0,0,.356],[0,0,.358],.027,2170649,.027,12);for(let h=0;h<3;h++){const m=.048*Math.cos(h*n*4),v=.048*Math.sin(h*n*4);t.rod([m,v,.02],[m*.49,v*.49,.302],.004,a,.004,5)}t.rod([0,0,-.065],[0,0,.014],.053,e,.045,12);const l=new W0;l.name="INFERRED · Manually pointed high-gain antenna",t.bake(l,"Rover antenna · 12 ribs and feed",.19,.62);const s=new r0;function u(h,m,v){const b=.051+.418*v,y=4*m*(1-m)*v,[D,E,z]=o(h+m*n,b-.024*y);return[D,E,z-.01*y]}for(let h=0;h<12;h++)s.patch(4,7,(m,v)=>u(h*n,m,v),14993046,(m,v)=>(.76+.21*v)*(.9+.1*Math.cos(3.7*h)));const i=s.bake(l,"INFERRED · reflector mesh between ribs",.5,.36);return i.castShadow=!1,i.material.transparent=!0,i.material.forceSinglePass=!0,i.material.depthWrite=!1,i.material.customProgramCacheKey=()=>"lrv-antenna-mesh",i.material.onBeforeCompile=h=>{const m=`varying vec2 vGrid;
`;h.vertexShader=m+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrid=position.xy;`),h.fragmentShader=m+h.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   // Resolve fine wires only when close, then converge to the mean
   // opacity so a distant reflector doesn't flicker as it rotates.
   vec2 q=vGrid*152.;
   vec2 w=max(fwidth(q),vec2(.001));
   vec2 a=abs(fract(q+.5)-.5);
   vec2 edge=1.-smoothstep(vec2(.12)-.5*w,vec2(.12)+.5*w,a);
   float fade=1.-smoothstep(.24,.83,max(w.x,w.y));
   diffuseColor.a=mix(.53,.035+.92*max(edge.x,edge.y),fade);
  `)},l}const{sin:u0,cos:p0,PI:we}=Math,J=14145748,e0=10921119,xe=1381143,a0=3618098,c0=15855846,T0=14010543,Y0=12350516,se=16038245,D0=12749634,Mo=8930581,ko=1844524,yt=[-.257,1.945,-1.363],So=[.408,1.25,-1.46],Po=[.567,.904,-1.112],Co=.239;function $0(t,e){const a=u0(21*t+4*e+1.12*p0(e*7+t*13)),r=p0(5*t-11*e+u0(t*23));return(.64*a+.36*r)*u0(we*e)}function Mt(t,e,a,r,o,f,n,l){t.box([e,a,r],[o,.005,f],ko);for(let s=1;s<n;s++)t.box([e+o*(s/n-.5),a+.0029,r],[.0016,.0013,f],e0);for(let s=1;s<l;s++)t.box([e,a+.003,r+f*(s/l-.5)],[o,.0018,.0016],e0);for(const s of[-1,1])t.box([e+s*o*.5,a,r],[.004,.008,f],T0)}function Fo(t){t.box([-.022,.691,-1.469],[.559,.406,.152],Y0,.016),t.patch(19,6,(r,o)=>[-.022+.554*(r-.5),.494+.394*o,-1.469-.083-.007*$0(r,o)],se,(r,o)=>.83+.25*$0(r,o)),t.box([-.022,.828,-1.469-.088],[.494,.124,.016],2565924);for(let r=0;r<6;r++){const o=-.022+(r-2.5)*.074;t.box([o,.823,-1.469-.098],[.065,.074,.011],r===1?6773069:a0),t.rod([o,.819,-1.469-.103],[o,.819,-1.469-.116],.014,r===4?11748136:J,.01,6),t.box([o,.869,-1.469-.103],[.044,.01,.004],T0)}Mt(t,-.022,.899,-1.469,.519,.13,12,3);for(const r of[-1,1]){const o=-.022+r*.217;t.box([o,.631,-1.469-.092],[.029,.273,.014],D0),t.box([o,.65,-1.469-.104],[.039,.036,.011],7950905),t.box([o,.649,-1.469-.111],[.014,.023,.005],J),t.rod([o,.678,-1.469+.06],[o,.613,-1.246],.018,J,.021,6)}t.tube([[-.022-.275,.77,-1.469-.067],[-.022-.14,.752,-1.469-.1],[-.022+.116,.753,-1.469-.107],[-.022+.273,.774,-1.469-.064]],.018,Y0,6,10)}function Do(t,e){const[a,r,o]=yt;t.rod([a,.584,o],[a,1.322,o],.023,J),t.rod([a,1.322,o],[a,r,o],.013,c0);for(const m of[.93,1.312,1.802])t.rod([a,m,o],[a,m+.03,o],.026,e0,.03,8),t.rod([a,m+.03,o],[a,m+.04,o],.027,a0,.027,8),t.rod([a,m+.012,o],[a+.053,m+.012,o],.008,D0,.006,6);t.tube([[a,.697,o-.04],[a+.073,.9,o+.034],[a+.076,1.473,o+.066],[a+.04,1.818,o+.04],[a,r,o]],.0048,7759440,5,14),t.rod([a,r-.043,o],[a-.092,r-.161,o+.152],.014,e0,.012,7),t.rod([a-.092,r-.161,o+.152],[a-.158,r-.268,o+.294],.012,c0,.01,7),t.rod([a-.158,r-.268,o+.294],[a-.164,r-.279,o+.307],.017,a0,.015,7);const f=-.27;function n(m,v,b,y,D,E,z){t.box([.213+m,1.344+v*p0(f)-b*u0(f),-.78+v*u0(f)+b*p0(f)],[y,D,E],z,0,[f,0,0])}t.rod([.199,1.254,-.749],[.199,1.305,-.776],.009,J,.007,8),t.rod([.186,1.267,-.753],[.212,1.267,-.753],.011,a0,.011,8),n(0,0,0,.158,.11,.011,e0),n(0,0,.006,.15,.104,.002,8419431);for(const m of[-1,1])n(m*.076,0,.006,.005,.11,.009,c0);n(0,-.053,.008,.151,.004,.013,D0),n(0,.051,.009,.057,.011,.006,xe),n(0,.046,.012,.046,.006,.003,J),t.rod([-.199,1.251,-.749],[-.155,1.443,-.788],.012,J,.015,7),t.rod([-.155,1.443,-.788],[-.098,1.528,-.802],.064,T0,.061,12),t.rod([-.098,1.528,-.802],[.012,1.692,-.829],.019,c0,.016,9);for(let m=0;m<8;m++){const v=m*we*.25,b=-.1265+.052*p0(v),y=-.795+.062*u0(v);t.rod([b,1.486-.035*p0(v)+.011*u0(v),y],[b+.002,1.49-.035*p0(v)+.011*u0(v),y],.007,a0,.006,5)}t.tube([[-.199,1.24,-.747],[-.149,1.313,-.757],[-.172,1.46,-.752],[-.147,1.48,-.769]],.004,e0,4,8);const[l,s,u]=Po;if(t.rod([l,s,u],[l,1.532,u],.006,a0,.002,6),t.rod([l,.888,u],[l,.956,u],.012,c0,.011,6),e!==17)return;const i=.22,h=1.19;t.rod([i,1.089,h],[i,1.942,h],.024,e0,.018,8),t.rod([i,1.586,h],[i,1.99,h],.022,c0,.024,8),t.rod([i,1.99,h],[i,2.361,h],.006,J,.005,6);for(let m=0;m<4;m++){const v=m*we/2+.38,b=i+.146*p0(v);t.rod([i,1.99,h],[b,2.151,h],.003,c0,.003,4),t.rod([b,2.151,h],[b,2.213,h],.003,e0,.003,4),t.rod([b,2.213,h],[i,2.361,h],.003,c0,.003,4);for(const y of[2.151,2.213])t.rod([i,y,h],[b,y,h],.0024,J,.0024,4)}t.tube([[i,2.361,h],[i+.07,2.336,h+.037],[i+.114,2.235,h],[i+.061,2.18,h-.064]],.003,a0,4,9)}function et(t,e,a,r){t.box([e,a,r-.032],[.157,.098,.346],Y0,.011),t.patch(9,5,(n,l)=>[e+(n-.5)*.161,a+.101*(l-.5),r-.209-.003*$0(n,l)],se,(n,l)=>.76+.25*$0(n,l));for(const n of[-1,1]){t.patch(13,5,(l,s)=>[e+n*(.0825+.0037*$0(l,s)),a+.102*(s-.5),r-.204+.348*l],se,(l,s)=>.82+.22*$0(l,s)-.19*(1-s));for(const l of[-.187,.112])t.box([e+n*.084,a,r+l],[.006,.103,.013],D0);t.box([e+n*.079,a-.048,r-.031],[.011,.012,.348],Mo)}Mt(t,e,a+.053,r-.029,.16,.353,4,8),t.box([e,a+.021,r-.215],[.126,.032,.006],a0),t.box([e-.026,a+.023,r-.219],[.054,.016,.003],c0);for(const n of[-1,1])t.rod([e+n*.07,a-.023,r-.205],[e+n*.07,a-.023,r-.219],.006,e0,.005,6),t.rod([e+n*.061,a+.022,r-.217],[e+n*.061,a+.022,r-.22],.005,J,.003,5);const o=(n,l,s,u,i=s,h=14)=>t.rod([e,a,r+n],[e,a,r+l],s,u,i,h);o(.127,.167,.066,D0,.062),o(.167,.183,.061,a0,.06),o(.183,.192,.06,J,.058),o(.192,.202,.058,xe,.054),o(.202,.207,.043,3162184,.039),o(.207,.211,.036,1053979,.035),o(.211,.214,.029,2046278,.027),o(.214,.215,.019,528153,.018),t.rod([e+.016,a+.012,r+.214],[e+.016,a+.012,r+.216],.004,10272197,.002,6);function f(n,l,s){const u=(n-.5)*3.94;return[e+s*u0(u),a+s*p0(u),r+.108+.146*l]}t.patch(16,2,(n,l)=>f(n,l,.087),c0),t.patch(16,2,(n,l)=>f(n,l,.084),xe);for(const n of[0,1])t.patch(16,1,(l,s)=>f(l,n,.084+.003*s),e0);for(const n of[0,1])t.patch(1,1,(l,s)=>f(n,l,.084+.003*s),e0);t.rod([e+.07,a+.03,r-.157],[e+.116,a+.03,r-.157],.018,e0,.015,8),t.rod([e+.116,a+.03,r-.157],[e+.129,a+.03,r-.157],.015,a0,.012,7),t.tube([[e+.128,a+.03,r-.157],[e+.182,a-.044,r-.121],[e+.166,a-.092,r-.052],[e+.127,a-.013,r-.001],[e+.113,a,r]],.006,T0,6,16)}function tt(t,e,a,r){t.box([e,a-Co,r],[.212,.018,.052],J);for(const o of[-1,1])t.box([e+o*.099,a-.119,r],[.016,.255,.047],Y0),t.box([e+o*.099,a-.033,r],[.019,.056,.039],se),t.rod([e+o*.08,a,r],[e+o*.115,a,r],.032,e0,.03,10),t.rod([e+o*.115,a,r],[e+o*.122,a,r],.022,a0,.019,8);t.rod([e,a-.267,r],[e,a-.242,r],.061,D0,.057,11)}function zo(t,e,a,r){Fo(e),Do(e,a);const o=yo();o.position.set(...yt),t.add(o);const[f,n,l]=So;e.rod([f,.527,l],[f,.738,l],.017,e0,.014,7),e.rod([f,.607,l],[f,.719,l],.019,J,.018,8),e.rod([f,.664,l],[.542,.462,-1.271],.013,J,.014,7),e.box([f,.809,l],[.214,.146,.219],Y0,.013),e.box([f,.809,l-.113],[.19,.123,.012],T0),e.box([f-.034,.815,l-.121],[.087,.077,.006],11512726),e.box([f+.049,.812,l-.121],[.042,.11,.008],a0);for(let s=0;s<3;s++)e.rod([f+.047,.785+.032*s,l-.124],[f+.047,.785+.032*s,l-.138],.011,J,.01,6);e.rod([f,.881,l],[f,.983,l],.051,D0,.056,11);for(const s of[.903,.946,.97])e.rod([f,s,l],[f,s+.013,l],.061,s===.946?a0:e0,.058,11);if(e.tube([[f+.047,.785,l-.133],[f+.029,.754,-1.639],[.281,.753,-1.557],[.212,.826,-1.56]],.006,a0,5,10),e.tube([[f-.106,.781,l],[f-.133,.779,l+.087],[.125,.815,-1.318],[.03,.808,-1.358]],.008,T0,5,9),r){const s=new W0,u=new W0;s.name="LRV · Ground-controlled pan",u.name="LRV · Ground-controlled tilt",t.add(s),s.position.set(f,n,l),s.add(u);const i=new r0,h=new r0;tt(i,0,0,0),et(h,0,0,0),m0(i.bake(s,"TV · Pan yoke",.47,.39).material,"frame"),m0(h.bake(u,"TV · Insulated colour camera",.47,.39).material,"frame"),r({pan:s,tilt:u})}else tt(e,f,n,l),et(e,f,n,l);return o}const{cos:d0,sin:f0,PI:Fe}=Math,ot=2*Fe,n0="#181b1a",o0="#f6f3d9",ue="#e6b869",_o="#b59664",re=14868170,at=9859405,h0=2303525,b0=12369594,Ro=9713957,nt=t=>(Math.round(t*180/Fe)%360+360)%360;function rt(t){const e=Math.hypot(t.e,t.s);return{bearing:e<.5?"---":String(nt(Math.atan2(-t.e,t.s))).padStart(3,"0"),heading:nt(t.yaw),range:(e/1e3).toFixed(1),distance:(t.travel/1e3).toFixed(1),speed:Math.round(Math.abs(t.speed)*36)/10}}function Eo(t){const e=t.counter;return rt(e?{e:e.e,s:e.s,yaw:t.yaw,travel:e.pulses*to,speed:t.speed&&t.motors!=="front"?e.rightSpeed:0}:t.motors&&t.travel?{...t,travel:0}:t)}function qo(t){t.customProgramCacheKey=()=>"atlas-lrv-instruments-1",t.onBeforeCompile=e=>{e.uniforms.panelField={value:ft()},e.fragmentShader=`uniform sampler2D panelField;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   vec2 plate=vec2(vMapUv.x,1.-vMapUv.y)*vec2(512.,640.);
   vec2 aperture=(plate-vec2(127.,145.))/108.;
   vec2 dial=(plate-vec2(370.,92.))/49.;
   float radial=min(length(aperture),length(dial));
   vec2 windowDist=abs(vec2(abs(plate.x-234.)-102.,plate.y-381.))-vec2(43.,70.);
   float edge=min((radial-1.)*64.,max(windowDist.x,windowDist.y));
   float blur=max(.65,length(fwidth(plate)));
   float glass=1.-smoothstep(-blur,blur,edge);
   vec4 wear=texture2D(panelField,vMapUv*vec2(1.8,2.25))-.5;
   float rimShade=1.-smoothstep(.5,10.,abs(edge));
   float scratches=(1.-smoothstep(.4,2.6,blur))*sin(plate.y*3.+24.*wear.r);
   diffuseColor.rgb*=1.-.55*rimShade+(1.-glass)*(.27*wear.b+.11*wear.a+.043*scratches);
   // Slightly convex instrument covers respond to view and direct light.
   // Camera-relative tangents follow the steering deck as the car tilts.
   vec3 a=dFdx(vViewPosition)*dFdy(vMapUv.x)-dFdy(vViewPosition)*dFdx(vMapUv.x);
   a*=inversesqrt(max(dot(a,a),1.e-22));
   vec2 slope=radial<1.?vec2(-1.,1.)*(plate.x<250.?aperture:dial)*.125:vec2(0.);
   vec2 bend=mix(wear.rg*.092,slope+wear.rg*.004,glass);
   normal=normalize(normal+cross(normal,a)*bend.x+a*bend.y);
   roughnessFactor=mix(.48+.20*wear.b,.23+.09*wear.a,glass);
   metalnessFactor=mix(.31,.025,glass);
   vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float ground=1.-smoothstep(-.13,.12,ray.y);
   float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
   totalEmissiveRadiance*=1.-.33*rimShade;
   totalEmissiveRadiance+=vec3(.96,.95,.91)*glass*(.012+.145*grazing)*ground;
  `)}}function Ao(t,e){const o=(d,w,x=0)=>[(d-256)*66e-5,1.062+(320-w)*66e-5*d0(.405)+x*f0(.405),-.623-(320-w)*66e-5*f0(.405)+x*d0(.405)];e.box(o(256,320,-.074),[.355,.444,.144],re,.012,[-.405,0,0]),e.box(o(256,320,-.005),[.345,.429,.008],at,.004,[-.405,0,0]),e.rod([0,.458,-.466],[0,.949,-.658],.044,b0);function f(d,w,x,P,A,F,T,j=40){e.patch(j,1,(t0,X)=>{const Z=ot*t0,B=x+(A-x)*X;return o(d+d0(Z)*B,w+f0(Z)*B,P+X*(F-P))},T,void 0,!0)}for(const[d,w,x]of[[127,145,108],[370,92,48]])f(d,w,x+6,-.001,x+6,.005,1513239),f(d,w,x+6,.005,x+3,.006,5658192),f(d,w,x+3,.006,x,.005,2632231),f(d,w,x,.005,x,-.001,1184533);const n=(d,w,x,P)=>{for(const A of[-1,1])e.box(o(d+A*x/2,w,.002),[.003,66e-5*(P+3),.006],h0,0,[-.405,0,0]),e.box(o(d,w+A*P/2,.002),[66e-5*(x-3),.003,.006],3618354,0,[-.405,0,0])};n(370,92,112,110);for(const d of[132,336])n(d,381,91,147),e.box(o(d,381,.002),[.003,.095,.007],3618610,0,[-.405,0,0]);for(const d of[-1,1]){const w=d*.199;e.rod([w,.785,-.442],[w,1.085,-.667],.015,h0,.015,12),e.rod([w*.74,1.065,-.653],[w,1.065,-.653],.021,b0),e.rod([w,1.048,-.639],[w,1.088,-.668],.024,h0,.024,14),e.rod([w,1.088,-.668],[w,1.094,-.672],.027,re,.027,16),e.rod([w,1.094,-.672],[w,1.197,-.721],.025,14211263,.02,16),e.rod([w,1.197,-.721],[w,1.202,-.723],.02,re,.014,16),e.rod([w,1.19,-.714],[w,1.257,-.751],.011,b0,.011,12),e.rod([w,1.257,-.751],[w,1.262,-.754],.012,h0,.009,8),e.rod([w,.785,-.444],[d*.113,.681,-.077],.018,h0),e.rod([w,.939,-.558],[w,1.004,-.604],.016,b0),e.tube([[d*.114,.752,-.51],[d*.128,.719,-.348],[d*.119,.712,-.096],[d*.1,.623,.034]],.008,re)}const l=document.createElement("canvas");l.width=512,l.height=640;const s=l.getContext("2d",{alpha:!1}),u=new Ut(l);u.colorSpace=Vt,u.anisotropy=4;const i=new pt({map:u,metalness:.25,roughness:.48,emissiveMap:u,emissive:7697781});qo(i);const h=new ut(new jt(512*66e-5,640*66e-5),i);h.name="LRV · mechanical instruments · simulated",h.position.set(...o(256,320)),h.rotation.x=-.405,h.receiveShadow=!0,t.add(h);const m=(d,w,x,P,A)=>{s.fillStyle=A,s.fillRect(d,w,x,P)},v=(d,w,x,P,A=o0,F=!1)=>{s.textAlign="center",s.textBaseline="middle",s.fillStyle=A,s.font=`bold ${P}px ${F?"monospace":"Arial"}`,s.fillText(x,d,w)},b=(d,w,x,P)=>{s.fillStyle=P,s.beginPath(),s.arc(d,w,x,0,ot),s.fill()},y=(d,w,x,P,A,F=2)=>{s.strokeStyle=A,s.lineWidth=F,s.beginPath(),s.moveTo(d,w),s.lineTo(x,P),s.stroke()},D=(d,w,x)=>{const P=.07*d+.03*w,A=d0(P)*x*.72,F=f0(P)*x*.72;b(d,w+1,x+1,"#151613"),b(d,w,x,"#756e5e"),b(d-.5,w-.7,.78*x,"#c8c6b4"),y(d-A,w-F,d+A,w+F,"#3e3b36",1.8)},E=(d,w,x,P)=>{v(d+.4,w+1,x,P,"#574531"),v(d,w,x,P,o0)},z=(d,w,x=0)=>{b(d,w,18,"#503a2435"),b(d,w,15,"#503a2477"),b(d,w,13,n0),b(d,w,11,x?n0:"#a43f26");const P=x===1,A=x===2?10:3;e.rod(o(d,w,.001),o(d,w,.006),.008,P?h0:Ro,.007,8),e.rod(o(d,w,.006),o(d,w-A,.022),.004,P?4342077:b0,.004,7),e.rod(o(d,w-A,.018),o(d,w-A,.028),.004,P?h0:b0,P?.007:.005,7),x===2&&e.rod(o(d,w-10,.026),o(d,w-10,.038),.009,b0,.008,12)},W=s.createLinearGradient(0,0,350,640);W.addColorStop(0,"#9e805b"),W.addColorStop(.24,"#c4ab7c"),W.addColorStop(.65,_o),W.addColorStop(1,"#99744f"),m(0,0,512,640,W);for(let d=0;d<500;d++){const w=d*7919%640;m(0,w,512,.8,d%2?"#00000008":"#ffffff0a")}for(const d of[0,1,2,3])s.strokeStyle=["#493021","#785c46","#decc96","#866543"][d],s.lineWidth=1,s.strokeRect(.5+d,.5+d,511-2*d,639-2*d);for(const d of[12,500])for(const w of[13,273,459,629])D(d,w,5);v(129,20,"HEADING",19,n0),v(368,20,"SPEED",18,n0),v(463,65,"NAV",15,n0),v(463,84,"POWER",15,n0),z(463,116,1),v(340,196,"SYSTEM",15,n0),v(444,196,"RESET",15,n0),z(351,229,2),z(440,229,2);for(const d of[255,301])e.rod(o(d,39),o(d,39,.016),.008,h0,.007,8),e.rod(o(d,39,.016),o(d,39,.02),.005,at,.004,8);e.rod(o(254,39,.012),o(301,39,.012),.008,3683635,.008,12),e.rod(o(263,39,.012),o(291,39,.012),.009,7693909,.009,12);for(const d of[-1,1])e.patch(1,20,(w,x)=>{const P=(x-.32)/.1,A=12*Math.sqrt(Math.max(0,1-P*P));return o(277+d*((32-23*x)*w+A*(1-w)),41+178*x,.011)},3487544),e.rod(o(277+d*32,41,.01),o(277+d*9,219,.01),.002,5724245,.002,6);e.box(o(277,216,.009),[.014,.025,.008],h0,0,[-.405,0,0]),e.rod(o(277,212,.013),o(277,212,.018),.004,b0,.003,6),y(14,264,498,264,o0),y(14,467,498,467,o0),E(132,285,"POWER",17),E(346,285,"TEMPERATURE MON",17);for(let d=0;d<4;d++){const w=[88,134,260,306][d],x=d<2?w:w+32;m(x,309,44,144,n0),m(x+4,314,36,134,"#282b26");for(let P=0;P<21;P++)y(x+15,320+P*6,x+(P%4?23:32),320+P*6,o0,1.6)}for(let d=0;d<4;d++)z(41,310+d*43,1);z(236,335),z(236,426),z(435,416),E(73,490,"STEERING",15),E(220,490,"DRIVE POWER",15),E(400,490,"DRIVE ENABLE",15);for(const d of[117,304])y(d,473,d,632,o0,1);for(const d of[508,573])for(let w=0;w<10;w++){const x=46+w*46;y(x-15,d,x+15,d,"#644734",1),y(x-15,d+1,x+15,d+1,o0,1)}for(let d=0;d<2;d++){const w=531+d*65;for(let x=0;x<10;x++)z(46+x*46,w,x===0||x>2&&x<7?1:0)}const $=(d,w,x,P,A,F)=>{m(d-x/2-2,w-P/2-2,x+4,P+4,"#747970"),m(d-x/2-1,w-P/2-1,x+2,P+2,"#181b19");const T=A.length;if(!T)return;const j=p(w,P),t0=x/(A.includes(".")?T-.55:T);let X=d-x/2;for(const Z of A){const B=Z==="."?.45*t0:t0;m(X+.6,w-P/2+1,B-1.2,P-2,j),Z==="."?b(X+B/2,w+P*.29,1.8,o0):v(X+B/2,w+1,Z,Math.min(F,t0*1.45),o0,!0),X+=B}};function p(d,w){const x=s.createLinearGradient(0,d-w/2,0,d+w/2);return x.addColorStop(0,"#080909"),x.addColorStop(.49,"#3e423d"),x.addColorStop(1,"#0d0f0c"),x}const _=(d,w)=>{m(315,38,111,108,n0);for(const P of[323,417])for(const A of[45,139])D(P,A,4);b(370,92,46,"#343a37");for(let P=0;P<=20;P++){const A=(P/20-.5)*2.25;y(370+43*f0(A),99-43*d0(A),370+(P%5?38:32)*f0(A),99-(P%5?38:32)*d0(A),o0)}const x=(Math.min(d,20)/20-.5)*2.25;w||y(370,98,370+37*f0(x),98-37*d0(x),ue,4),b(370,98,5,n0),b(370,98,2,"#9b9888"),$(370,115,62,21,w?"":d.toFixed(1),20),v(370,134,"KM/HR",12,o0)},R=(d,w)=>{s.save(),s.translate(127,145),b(0,0,113,n0),b(0,0,108,"#676e69"),b(0,0,105,"#1d2524");for(let x=0;x<72;x++){const P=(x*5-d.heading)*Fe/180;y(78*f0(P),-78*d0(P),(x%3?83:87)*f0(P),-(x%3?83:87)*d0(P),o0,1.5),x%6===0&&(s.save(),s.rotate(P),v(0,-95,x%18?String(x*5):"NESW"[x/18],x%18?14:18,o0),s.restore())}b(0,0,77,"#191b19"),b(0,0,75,"#545e5a");for(const x of[-1,1])for(const P of[-1,1])D(x*58,P*34,3.5);s.fillStyle="#f8e4a8",s.beginPath(),s.moveTo(0,-78),s.lineTo(-6,-65),s.lineTo(6,-65),s.fill(),v(0,-50,"BEARING",14),$(0,-27,52,23,w?"":d.bearing,22);for(const[x,P,A]of[[-1,"DIST",d.distance],[1,"RANGE",d.range]])v(x*35,0,P,13),$(x*34,21,55,20,w?"":A,18);v(0,52,"KM",13),s.restore()},k=(d,w,x)=>{for(const P of[0,1]){const A=331+P*96;m(A-23,155,94,30,n0);const F=P?w:d;if(!x||P)for(let j=-4;j<=4;j++)y(A+24+j*10,174,A+24+j*10,j%2?166:161,o0,1.5);const T=A+24+Math.max(-43,Math.min(43,2*F));y(T,177,T,156,ue,3),(!x||P)&&v(A+24,181,P?"ROLL":"PITCH",9)}},g=d=>{for(const w of[88,134]){m(w+4,314,11,134,"#282b26");const x=440-120*Math.max(0,Math.min(1,d/240));y(w+6,x,w+14,x,ue,4)}};let c="",M=0,S=-1,C=!1,q;return(d,w,x,P)=>{const A=performance.now(),F=d.motors==="front"||d.motors==="rear";if(A<M&&P===C&&q===d.motors&&!(S&&d.speed===0))return;M=A+100,S=d.speed,C=P,q=d.motors;const T=Eo(d),j=`${T.heading}/${T.bearing}/${T.distance}/${T.range}/${T.speed}/${w}/${x}/${P}/${Math.round(d.charge*2)}/${d.motors}`;j!==c&&(c=j,g(d.charge),R(T,F),_(T.speed,d.motors==="front"),k(w,x,P),u.needsUpdate=!0)}}const{PI:$o,abs:kt,min:St,max:De,sin:Lo,cos:Wo,atan2:st,hypot:Io}=Math,To=180/$o,be=t=>St(1,De(0,t)),Uo=1.32,Vo=.22;function jo(t){return[[8,-12],[18+t%4,-32],[5+t%4,-54]]}function p1(t,e){const a=jo(t),r={ahead:0,side:0,brake:!1};let o=0,f=0,n=!1;function l(){o=f=0,n=!1}function s(i){const h=a[o];return h&&Io(i.e-h[0],i.s-h[1])<3&&o++,o}function u(i,h){s(i);const m=a[o];if(r.brake=!0,r.side=r.ahead=0,!m||n)return r;let v=m[0],b=m[1];o===0&&i.s<-4&&i.s>-12&&(v=11.1,b=-16),o===1&&i.s>-17&&(v=14,b=-21);const y=st(v-i.e,i.s-b)-i.yaw,D=To*st(Lo(y),Wo(y));let E=3.4-2.23*be(kt(D)/24);return!o&&i.s>5&&(E=1.65),o===1&&i.s<-17&&(E=1.62),o===2&&i.s>-36&&(E=1.65),o===2&&i.s<-46&&(E=Uo),e&&(E=e(o,E,i)),r.side=De(-1,St(1,D*.063)),r.brake=i.speed>E+Vo,r.ahead=r.brake||i.speed>E?0:be((E-i.speed+.05)*3),r.ahead&&i.speed<.08?(f+=h,n=f>2):f=0,r}return{input:u,sense:s,reset:l,get done(){return o},get finished(){return o===a.length},get stalled(){return n}}}function No(t,e){return .028*(1-Math.exp(-De(0,t)*.88))*(1-.22*be(kt(e)/oo))}const{sqrt:Pt,max:Bo,sin:me,cos:ge}=Math,C0=768,Go=144;function Ct(t){const e=t.dynamics;if(!e||e.support<=0||Math.abs(t.speed)<=.31)return 0;const a=Math.sign(t.speed);if(e.thrust*a>.28&&e.acceleration*a>.29)return 1;if(e.lever===-1&&e.thrust===0&&e.acceleration*a<-.45)return .48;const r=Math.max(0,e.thrust*a-.075),o=Math.max(0,Math.abs(t.speed*e.slip)-.085);return Math.min(.66,.74*r+.58*o)}function Xo(t){return Ct(t)>0}function Ft(t,e,a=.07){const r=t-e;return(r+Pt(r*r+2*I0*a))/I0}function Yo(t,e,a,r){const o=e[a],f=e[a+1],n=e[a+2],l=e[a+3],s=e[a+4],u=e[a+5],i=Math.min(20,Math.max(1,Math.ceil(r*Math.hypot(l,u)*4))),h=D=>f+D*(s-.5*I0*D)-t(o+l*D,n+u*D);let m=0,v=.07,b=0,y=.07;for(let D=1;D<=i+5;D++){if(b=D<=i?r*D/i:r+.065*(2**(D-i)-1),y=h(b),!Number.isFinite(y))return r;if(y<=0)break;m=b,v=y}if(y>0)return b;for(let D=0;D<4;D++){const E=b-m,z=(y-v)/E+.5*I0*E,W=m+Ft(z,0,v);if(D===3)return W;const $=h(W);if(!Number.isFinite($))return b;if(Math.abs($)<8e-4)return W;$>0?(m=W,v=$):(b=W,y=$)}return b}function Ko(t,e){const a=new Float32Array(C0*8),r=new Nt(a,8).setUsage(mt),o=new Bt;o.setAttribute("position",new fe(r,3,0)),o.setAttribute("speed",new fe(r,3,3)),o.setAttribute("epoch",new fe(r,2,6));const f={value:0},n={value:1},l=new ke,s=new Gt({transparent:!0,depthWrite:!1,lights:!0,uniforms:{...Xt.clone(ro.lights),clock:f,height:n,g:{value:I0}},vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   #include <shadowmap_pars_vertex>
   uniform float clock;
   uniform float height;
   uniform float g;
   attribute vec3 speed;
   attribute vec2 epoch;
   varying vec3 toEye;
   varying vec4 streak;
   varying float packet;
   void main(){
    float t=clock-epoch.x;
    if(t>=epoch.y||t<0.){
     gl_Position=vec4(2.,2.,2.,1.);
     gl_PointSize=1.;
    }else{
     // Keep exactly the same parabola in the projected camera and
     // directional shadow coordinates. No ground-plane shadow samples.
     vec3 p=position+speed*t-vec3(0.,.5*g*t*t,0.);
     vec4 worldPosition=modelMatrix*vec4(p,1.);
     vec4 mvPosition=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mvPosition;
     #include <shadowmap_vertex>
     toEye=normalize(-mvPosition.xyz);
     // Each sample represents a packet of grains. Infer a short exposure
     // from its instantaneous tangent in screen space. The intensity
     // tapers with projected area once the packet falls below a pixel.
     vec3 v=mat3(modelViewMatrix)*(speed-vec3(0.,g*t,0.));
     float depth=max(-mvPosition.z,.2);
     float scale=.5*height*projectionMatrix[1][1]/depth;
     vec2 motion=(v.xy+v.z*mvPosition.xy/depth)*vec2(1.,-1.);
     float len=length(motion);
     // Stable density variation at launch. Individual loose groups
     // spread briefly before ballistic separation lowers their opacity.
     packet=.5+.5*sin(37.*speed.x+21.*speed.y);
     float spread=1.+.33*min(t,.82);
     float size=scale*(.027+.022*packet)*spread;
     float width=clamp(size,1.45,6.);
     float span=min(4.,len*scale/144.);
     gl_PointSize=width+span;
     // A fractional fade alone erases the high tails well above the ground.
     float fade=min(.12*epoch.y,.038);
     float alpha=(.72-.12*packet)/spread*smoothstep(0.,.035,t)*smoothstep(0.,fade,epoch.y-t);
     alpha*=min(1.,size*size/(width*width))*width/gl_PointSize;
     vec2 axis=len>1.e-5?motion/len:vec2(1.,0.);
     streak=vec4(axis,gl_PointSize/width,alpha);
    }
    #include <logdepthbuf_vertex>
   }
  `,fragmentShader:`
   #include <common>
   #include <packing>
   #include <logdepthbuf_pars_fragment>
   #include <lights_pars_begin>
   #include <shadowmap_pars_fragment>
   #include <shadowmask_pars_fragment>
   varying vec3 toEye;
   varying vec4 streak;
   varying float packet;
   // INFERRED two-lobe phase function. A broad backscatter peak for
   // rough regolith grains plus a narrower forward lobe near the Sun.
   float phase(float mu,float k){
    float r=inversesqrt(1.+k*k-2.*k*mu);
    return (1.-k*k)*r*r*r;
   }
   void main(){
    #include <logdepthbuf_fragment>
    vec2 q=gl_PointCoord-.5;
    vec2 d=vec2(dot(q,streak.xy),dot(q,vec2(-streak.y,streak.x))*streak.z);
    // An opaque core of clumped grains, surrounded by a sparse
    // anisotropic fringe. The streak follows the projected velocity.
    float radius=length(d);
    float alpha=(1.-smoothstep(.04+.08*packet,.5,radius))*streak.w;
    if(alpha<.002)discard;
    // The small residual response in shade comes from the scene's
    // actual Earth/soil fill. With no light the packet is black.
    vec3 irradiance=ambientLightColor*RECIPROCAL_PI;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
     irradiance+=(hemisphereLights[i].groundColor+hemisphereLights[i].skyColor)*.064;
    }
    #pragma unroll_loop_end
    #if NUM_DIR_LIGHTS > 0
     float mu=clamp(dot(-toEye,directionalLights[0].direction),-1.,1.);
     // The direct term comes only from the incident solar beam.
     // The narrower forward lobe reveals backlit dust at low Sun.
     float scatter=mix(phase(mu,-.28),phase(mu,.60),.205);
     scatter*=.88+.36*packet;
     irradiance+=directionalLights[0].color*(scatter*getShadowMask()*.135);
    #endif
    gl_FragColor=vec4(irradiance*vec3(1.,.963,.92),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),u=new Yt(o,s);u.name="LRV · acceleration ejecta",u.frustumCulled=!1,u.visible=!1,u.receiveShadow=!0,u.onBeforeRender=z=>{n.value=z.getCurrentViewport(l).w},t.add(u);let i=1631,h=0,m=0,v=-1,b=0;const y=()=>(i=1664525*i+1013904223>>>0)/4294967296;function D(){u.visible=!1,!(v<0)&&(a.fill(0),r.clearUpdateRanges(),r.addUpdateRange(0,a.length),r.needsUpdate=!0,v=-1,b=m=h=0)}function E(z,W=!1){const $=z.dynamics,p=v<0?1/60:$.time-v;if(p<0||p>.5){D();return}v=f.value=$.time;const _=Ct(z);if(_>0){const R=$.thrust===0&&$.lever===-1,k=Math.sign(z.speed);m+=p*Go*_*Math.min(1,$.support);const g=Math.floor(m),c=ge(z.yaw),M=me(z.yaw);m-=g;for(let S=0;S<g;S++){const C=_===1&&!R&&$.acceleration>.41&&z.speed>.94&&y()<.09,q=y()>.5?1:-1,d=R?y()<.68:z.motors==="front"||z.motors!=="rear"&&(C||y()<.16),w=(d?0:2)+(q===1?1:0);if($.loads[w]<.01)continue;const x=d?g0*.5:-g0*.5,P=p*(S+.5)/g,A=-gt(z.steering,z.steer,q*F0,d),F=ge(A),T=me(A),j=q*(.145+.055*y()),t0=k*(R?1:-1)*(.225-.075*y()),X=q*F0+F*j+T*t0-P*z.speed*me($.contactYaw),Z=x+F*t0-T*j-P*z.speed*ge($.contactYaw),B=q*(.045+.38*y())-.43*z.speed*$.slip,K0=C?z.speed+1.33+.85*y():R?.49*z.speed:.14*z.speed-k*1.03*y(),z0=F*B+T*K0,S0=F*K0-T*B,x0=W&&w===3&&z.speed>.5&&!R&&y()<.47,U0=C?Pt(2*I0*(.8+2.2*y())):x0?Math.min(2.55,.51+.79*z.speed*y()):(.21+.77*y())*(.58+.42*_),H=8*h;a[H]=z.e+c*X+M*Z,a[H+2]=z.s+M*X-c*Z;const _0=e?e(a[H],a[H+2]):NaN;a[H+1]=.07+(Number.isFinite(_0)?_0:$.ground[w]+(Z-x)*$.grade),a[H+3]=c*z0+M*S0,a[H+4]=U0,a[H+5]=M*z0-c*S0,a[H+6]=$.time-P;const O0=Ft(U0,S0*$.grade+z0*$.cross);a[H+7]=e&&Number.isFinite(_0)?Yo(e,a,H,O0):O0,b=Bo(b,$.time+a[H+7]),h=(h+1)%C0}if(g){if(r.updateRanges.length>=8||g>=C0)r.clearUpdateRanges(),r.addUpdateRange(0,a.length);else{const S=(h-g+C0)%C0;r.addUpdateRange(8*S,8*Math.min(g,C0-S)),S+g>C0&&r.addUpdateRange(0,8*h)}r.needsUpdate=!0}}u.visible=$.time<b,u.visible||D()}return{update:E,clear:D,mesh:u}}const{sin:L,cos:N,PI:Q,min:it,max:k0}=Math,l0=2*Q,V=11513517,I=14145748,ct=1053205,Y=3684409,i0=15130569,ve=15856105,Oo=13194784,v0=12749634,Dt=12002342,Zo=2113639;function Ho(t,e){for(let a=0;a<13;a++)t.patch(4,1,(r,o)=>e(r,(a+o)/13,0),a%2?ve:Dt);t.patch(2,5,(a,r)=>e(.412*a,.539*r,.002),Zo);for(let a=0;a<9;a++)for(let r=0;r<6-a%2;r++)t.star((o,f)=>e((r+.5+a%2*.5)*.0686+o/.211,.054*(a+1)-f/.115,.004),.00295)}const L0=50,ye=16,Me=6;function Qo(t){return .024*(1-Math.exp(-.83*k0(0,t)))}function Jo(t){const e=.5*ie,a=.5*X0,r=Math.sqrt(Math.max(0,1-t*t));return(w0-a)*r+Math.hypot(e*t,a*r)}function lt(t,e){const a=`
  attribute vec3 wheelDetail;
  uniform vec3 wheelPatch;
  // Ground normal in the rolling frame and its unloaded support radius.
  uniform vec4 wheelPlane;
  #define radialUp wheelPlane.xyz
  float patchContact(vec3 p){
   return wheelPatch.z-(dot(p,radialUp)+wheelPlane.w);
  }
  float patchWidth(){return max(.0001,min(.010,wheelPatch.z*.84));}
 `,r=`
  #include <begin_vertex>
  if(wheelDetail.z>.5 && wheelPatch.z>0.){
   float bias=patchContact(position);
   float w=patchWidth();
   float feather=max(0.,w-abs(bias));
   float lift=max(0.,bias)+feather*feather/(4.*w);
   transformed+=radialUp*lift;
   // Small lateral bow along the shoulders, away from the rigid hub.
   transformed+=(vec3(1.,0.,0.)-radialUp.x*radialUp)*(transformed.x*lift*2.8);
  }
 `,o=`
  #include <beginnormal_vertex>
  if(wheelDetail.z>.5 && wheelPatch.z>0.){
   float weight=smoothstep(-patchWidth(),patchWidth(),patchContact(position));
   objectNormal=normalize(mix(objectNormal,-radialUp,.89*weight));
  }
 `,f=a+t.replace("#include <begin_vertex>",r);return e?f.replace("#include <beginnormal_vertex>",o):f}function e1(t,e,a){const r=t.getAttribute("position"),o=t.getAttribute("normal");for(let i=0;i<a;i++){const h=e.getZ(i)===2?.0024:0,m=.5*ie+h,v=.5*X0+h,b=r.getX(i),y=r.getY(i),D=r.getZ(i),E=Math.hypot(y,D),z=(E-w0+.5*X0)/(E*v*v),W=1/Math.hypot(b/(m*m),z*y,z*D);o.setXYZ(i,b/(m*m)*W,y*z*W,D*z*W)}const f=t.getIndex(),n=new K,l=new K,s=new K,u=new K;for(let i=0;i<f.count;i+=3){const h=f.getX(i),m=f.getX(i+1),v=f.getX(i+2);h>=a||(s.fromBufferAttribute(r,h),n.fromBufferAttribute(r,m).sub(s),l.fromBufferAttribute(r,v).sub(s),n.cross(l).dot(u.fromBufferAttribute(o,h))<0&&(f.setX(i+1,v),f.setX(i+2,m)))}}function t1(t){const e=t.geometry,a=e.getAttribute("position"),r=new ht(new Float32Array(a.count*3),3);let o=0;for(let f=0;f<=ye;f++)for(let n=0;n<=L0;n++)r.setXYZ(o++,n/L0,f/ye,1);for(let f=0;f<L0*2;f++)for(let n=0;n<=Me;n++)for(let l=0;l<=1;l++)r.setXYZ(o++,l,n/Me,2);for(e1(e,r,o);o<r.count;o++)r.setXYZ(o,a.getY(o),a.getZ(o),0);e.setAttribute("wheelDetail",r),zt(t)}const o1=`
 varying vec3 vWheel;
 bool throughBelt(){
  vec2 q=vWheel.xy*vec2(274.,74.);
  q=vec2(q.x-q.y,q.x+q.y);
  vec2 width=fwidth(q);
  float foot=max(width.x,width.y);
  vec2 d=abs(fract(q+.5)-.5);
  float b=vWheel.y*43.;
  float limit=.11+.66*foot+.23*smoothstep(.21,.39,foot);
  return vWheel.z>.5&&vWheel.z<1.5&&min(d.x,d.y)>limit
   &&abs(fract(b+.5)-.5)>.083+.58*fwidth(b);
 }
`;function dt(t){return o1+t.replace("void main() {",`void main() {
 bool wireGap=throughBelt();`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if(wireGap)discard;`)}function zt(t){const e={value:new K(1,0,0)},a={value:new ke(0,1,0,w0)};t.material.userData.stripeCross={value:new Ot(0,1)},t.material.userData.wheelPatch=e,t.material.userData.wheelPlane=a,t.material.userData.soilLoad={value:0};const r=new Zt;r.customProgramCacheKey=()=>"atlas-lrv-depth-3",r.onBeforeCompile=o=>{o.uniforms.wheelPatch=e,o.uniforms.wheelPlane=a,o.vertexShader=`varying vec3 vWheel;
`+lt(o.vertexShader,!1).replace("#include <begin_vertex>",`#include <begin_vertex>
vWheel=wheelDetail;`),o.fragmentShader=dt(o.fragmentShader)},t.customDepthMaterial=r,t.material.addEventListener("dispose",()=>r.dispose()),t.material.customProgramCacheKey=()=>"atlas-lrv-wire-9",t.material.onBeforeCompile=o=>{o.uniforms.stripeCross=t.material.userData.stripeCross,o.uniforms.soilLoad=t.material.userData.soilLoad,o.uniforms.surfaceField={value:ft()},o.uniforms.wheelPatch=e,o.uniforms.wheelPlane=a,o.vertexShader=`varying vec3 vWheel;
`+lt(o.vertexShader,!0).replace("#include <begin_vertex>",`#include <begin_vertex>
vWheel=wheelDetail;`),o.fragmentShader=`uniform vec2 stripeCross;uniform float soilLoad;uniform sampler2D surfaceField;
`+$t+dt(o.fragmentShader).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   if(vWheel.z < .5){
    // Recessed aluminium dish, alignment stripes, two fastener circles.
    vec2 p=vWheel.xy;
    float r=length(p);
    float a=atan(p.y,p.x+1e-7)*.15915494;
    float acrossPaint=dot(p,stripeCross);
    float footprint=max(.002,.65*fwidth(acrossPaint));
    if(r>.077 && r<.195){
     float stripeD=abs(acrossPaint);
     float ink=smoothstep(.01-footprint,.01+footprint,stripeD);
     vec3 stripe=mix(vec3(.024),vec3(.89,.86,.75),ink);
     diffuseColor.rgb=mix(stripe,diffuseColor.rgb,smoothstep(.066,.068,stripeD));
    }
    float pitch=r>.13?40.:20.;
    vec2 washer=vec2((fract(a*pitch+.5)-.5)*6.283185*r/pitch,r-(r>.13?.216:.069));
    float d=length(washer);
    diffuseColor.rgb*=.57+.43*smoothstep(.0,.046,abs(r-.191));
    diffuseColor.rgb=mix(vec3(.082,.066,.052),diffuseColor.rgb,smoothstep(.0041,.0065,d));
    diffuseColor.rgb=mix(vec3(.88,.78,.56),diffuseColor.rgb,smoothstep(.0026,.0038,d));
    // Abrasion concentrated at the outer lip, worked-in dust around
    // the fasteners. Derivatives soften the turning marks at distance.
    vec4 patina=texture2D(surfaceField,p*3.1);
    float lip=smoothstep(.183,.207,r);
    float cut=cos(r*1460.)*(1.-smoothstep(.0006,.002,fwidth(r)));
    // AS17-137-20979 · dark adhered powder in the dished recess,
    // with flecks of bright metal along the rubbed lip. Weathering is
    // anchored to the rolling hub and changes with the driven distance.
    vec4 wash=texture2D(surfaceField,p*1.52+.19);
    float pocket=1.-smoothstep(.008,.059,abs(r-.186));
    float powder=.44*patina.b+.26*patina.a+.30*wash.b;
    float grit=smoothstep(.47,.81,powder+.14*pocket+.09*soilLoad);
    float worn=smoothstep(.64,.84,.38*wash.b+.24*patina.b+.38*patina.a);
    float brightLip=worn*lip*(1.-smoothstep(.228,.245,r));
    grit*=1.-.94*brightLip;
    diffuseColor.rgb*=.87+.09*cut+.22*patina.b;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.135,.115,.101),(.54+.38*lip)*grit);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.839,.761),brightLip);
    roughnessFactor=mix(.39,.86,grit);
    metalnessFactor=mix(.51,.045,grit)+.29*brightLip;
    roughnessFactor=mix(roughnessFactor,.28,brightLip);
    float rib=abs(r-.114);
    diffuseColor.rgb*=1.-.35*(1.-smoothstep(.001,.003,rib));
    // INFERRED · press marks on the rim, sheltered dust and beveled
    // fastener heads move with the hub. Perturb in its true tangent plane.
    vec3 ds=dFdx(-vViewPosition),dt=dFdy(-vViewPosition);
    vec3 across=cross(dt,normal),along=cross(normal,ds);
    float det=dot(ds,across);
    float close=1.-smoothstep(.0018,.006,max(fwidth(p.x),fwidth(p.y)));
    float height=(.0022*(1.-smoothstep(.001,.0047,d))-
       .00055*(1.-smoothstep(.0004,.0021,rib))+.00013*cut+.00017*patina.b);
    vec3 gradient=dFdx(height)*across+dFdy(height)*along;
    normal=normalize(normal-close*sign(det)*gradient/max(abs(det),1.e-10));
    float recess=1.-smoothstep(.031,.054,r);
    diffuseColor.rgb*=1.-recess*(.38+.14*patina.b);
    roughnessFactor=mix(roughnessFactor,.34,close*(1.-smoothstep(.004,.006,d)));
   } else if(vWheel.z < 1.5){
    // From a distance, the weave approaches areal coverage. Keep contrast
    // only while the projected spacing is large enough to avoid shimmer.
    vec2 q=vec2(vWheel.x*274.,vWheel.y*74.);
    q=vec2(q.x-q.y,q.x+q.y);
    vec2 w=max(fwidth(q),vec2(.001));
    vec2 t=abs(fract(q+.5)-.5);
    vec2 line=1.-smoothstep(vec2(.11)-.48*w,vec2(.11)+.48*w,t);
    float fade=1.-smoothstep(.27,.83,max(w.x,w.y));
    // Wider circumferential bindings remain legible into the middle
    // distance when individual strands in the underlying mesh disappear.
    float band=vWheel.y*43.;
    float fw=max(.001,fwidth(band));
    float ring=abs(fract(band+.5)-.5);
    float edge=1.-smoothstep(.083-.47*fw,.083+.47*fw,ring);
    float rib=edge*(1.-smoothstep(.32,.99,fw));
    // The two wire families have opposite slopes. Perturb along their
    // crossings to catch light only on the surviving ridges.
    // INFERRED · cylindrical wires, with alternating over/under crowns.
    // Derive both tangents from the deformed belt. The two families do
    // not stay orthogonal where the mesh rounds the shoulder.
    vec2 axisOffset=fract(q+.5)-.5;
    float over=.5+.5*cos(3.141593*(q.x+q.y));
    vec2 openWire=1.-line.yx*vec2(over,1.-over);
    vec2 slope=clamp(axisOffset/.11,-1.,1.)*line*openWire*fade;
    normal=reliefNormal(normal,-vViewPosition,q,.89*slope);
    float mesh=mix(.565,.045+1.40*max(line.x,line.y),fade);
    float shoulder=1.-smoothstep(.31,.93,abs(sin(vWheel.y*6.283185)));
    diffuseColor.rgb*=(mesh+rib*(.5+.53*shoulder))*vec3(.91,1.0,1.018);
    // Dust enters the weave from the contact band. Use integer periods
    // so both ends of the unwrapped wire surface meet at the seam.
    vec4 soil=texture2D(surfaceField,vWheel.xy*vec2(8.,3.));
    float settled=smoothstep(.27,.78,soil.b+.14*(soil.a-.5))*
     (.12+.47*smoothstep(.12,.89,-sin(vWheel.y*6.283185)));
    // Compacted fines at the wire crossovers. Preserve the darker
    // gap between mesh and rim even after a long traverse.
    float belt=sin(vWheel.y*6.283185);
    float rim=smoothstep(.62,.96,-belt);
    // Vary sheltered crossings and oxidized zinc independently of the
    // broad wear mask. Texture repeats by integral turns at the seam.
    vec4 oxide=texture2D(surfaceField,vWheel.xy*vec2(2.,1.));
    diffuseColor.rgb*=.72+.28*oxide.b+.13*soil.a;
    settled=min(.83,settled+soilLoad*(.16+.23*soil.b+.095*shoulder)*(1.-.54*rim));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.165,.151,.14),settled)*(1.-.48*rim);
    float crown=fade*max(line.x,line.y);
    roughnessFactor=mix(.47-.13*rib-.087*crown,.88,settled);
    // Keep specular reflection on the same sunlight and reflected
    // soil paths as the hub, including the low-power analytic fallback.
    // Avoid emissive wire glints that otherwise survive in total darkness.
    metalnessFactor=(.46+.29*rib)*(1.-settled);
    roughnessFactor=max(roughnessFactor,.31+.112*(1.-fade));
   } else {
    // Three low relief rivet heads per strip, with a dark setting.
    vec2 p=vec2((vWheel.x-.5)*.025,(vWheel.y-.5)*.107);
    float d=length(vec2(p.x,abs(abs(p.y)-.044)));
    d=min(d,length(p));
    float k=mix(.44,1.,smoothstep(.0042,.006,d));
    float edge=1.-smoothstep(.0002,.0021,.0125-abs(p.x));
    diffuseColor.rgb*=mix(1.42,k,smoothstep(.002,.004,d))*(.82+.54*edge);
    vec4 wear=texture2D(surfaceField,p*vec2(2.,7.));
    diffuseColor.rgb*=.54+.46*wear.b+.31*wear.a;
    // Triplets of domed fasteners stand proud of the titanium strips.
    // Their lips scour clean while grey fines lodge along the settings.
    float resolved=1.-smoothstep(.0008,.0046,max(fwidth(p.x),fwidth(p.y)));
    float head=1.-smoothstep(.001,.0044,d);
    vec2 rivet=vec2(p.x,p.y-clamp(floor(p.y/.044+.5),-1.,1.)*.044);
    normal=reliefNormal(normal,-vViewPosition,p,rivet*(209.*head*resolved));
    float grit=soilLoad*(.33+.36*wear.b)*(1.-.72*edge)*(1.-head);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.164,.142,.128),grit);
    metalnessFactor=(.61-.26*wear.b+.19*edge)*(1.-grit);
    // Average the unresolved bevel into the lobe before the bright
    // lip is narrower than a pixel. Suppress moving specular aliasing.
    float polish=.25+.24*wear.b-.069*edge;
    roughnessFactor=mix(mix(max(.39,polish),polish,resolved),.86,grit);
   }
  `)}}function a1(){const t=new W0,e=new r0,a=(s,u,i)=>[s,u*N(i),u*L(i)],r=(s,u,i=0)=>a((.5*ie+i)*N(u),w0-.5*X0*(1-L(u))+i*L(u),s);e.patch(L0,ye,(s,u)=>r(s*l0,u*l0),11778491,(s,u)=>(.77+.17*L(u*l0))*(.81+.19*N(s*l0*25)**2));for(let s=0;s<L0;s++)for(const u of[-1,1])e.patch(1,Me,(i,h)=>r(l0*(s+.5*(i-.5)*(1-.12*h**6))/L0+.17*h,.5*Q+u*h,.0024),12433838,(i,h)=>1-.17*h);const o=s=>.107616721-.555168711*s;e.rod([-.039,0,0],[.039,0,0],.076,V,.076,18);for(const s of[-1,1]){const u=(i,h,m,v,b)=>{e.patch(36,1,(y,D)=>a(s*(i+(m-i)*D),h+(v-h)*D,-s*y*l0),b,void 0,!0)};u(.048,.077,o(.081),.081,V),u(o(.081),.081,o(.18),.18,V),u(o(.18),.18,.039,.195,V),u(.039,.195,.081,.204,V),u(.081,.204,.081,.231,I),u(.081,.231,.063,.251,Y),e.rod([s*.039,0,0],[s*.048,0,0],.077,Y,.077,21),e.rod([s*.048,0,0],[s*.054,0,0],.063,i0,.054,18),e.rod([s*.054,0,0],[s*.126,0,0],.038,8749433,.031,15),e.rod([s*.066,0,0],[s*.075,0,0],.042,5721925,.042,10),e.rod([s*.126,0,0],[s*.135,0,0],.03,Y,.026,9),e.rod([s*.135,0,0],[s*.139,0,0],.014,I,.013,6);for(const i of[-1,1])e.rod([s*.054,i*.051,0],[s*.058,i*.077,0],.008,Y,.006,6),e.rod([s*.052,i*.075,-.014],[s*.052,i*.075,.014],.005,I,.005,5)}const f=e.bake(t,"Titanium chevrons · wire mesh wheel",.27,.57,!0);t1(f);const n=new r0;_t(n,-1.5,.482,12145203,-1);for(const s of[-1,1]){const u=s<0?[-.145,.364,-.155]:[-.145,.41,.167];n.rod([-.146,.021,s*.037],u,.009,V),n.rod(u,s<0?[-.058,.397,-.169]:[-.058,.425,.181],.007,I)}const l=n.bake(t,"Arched dust fender",.13,.49);return m0(l.material,"fender"),{pivot:t,spin:f,mud:l}}function _t(t,e,a,r,o,f=!1){const n=(s,u,i=0)=>Ce(s,u,o,i,f),l=s=>e+(o>0?s:1-s)*(a-e);t.patch(10,8,(s,u)=>n(.3*(u-.5),l(s)),r,(s,u)=>.95-.19*Math.abs(2*u-1)**5-.1*Math.abs(2*s-1)**5);for(const s of[-1,1]){const u=.15*s;t.patch(10,1,(h,m)=>n(u,l(h),-.036*m),10106392),t.patch(8,1,(h,m)=>n(u*1.006,e+h*(a-e),-.023+.012*m),Y),t.patch(10,2,(h,m)=>n(u*(.868+.062*m),l(h),.001+.004*L(Q*m)),r);const i=k0(e,-.482);t.patch(8,1,(h,m)=>n(u*1.007,i+h*(a-i),-.014+.003*m),V);for(let h=0;h<5;h++){const m=e+(h+.5)*(a-e)/5;t.disc(n(u*1.019,m,-.017),v=>n(u*1.019,m+s*.0086*L(v),-.017+.004*N(v)),5,I)}}for(const s of[e,a])for(const u of[-1,1]){let i=0;for(const h of[1,2,2,2,2,1])t.patch(h,1,(m,v)=>{const b=(v+(u===1?1:0))*.5;return n(.03*(i+m*h-5),s+(.5-b)*.012*o,5e-4+.0025*L(Q*b))},r),i+=h}}function n1(t,e,a,r=!1){const o=new r0,f=a?1:-1;_t(o,.487,1.171,12144942,f,r),e&&Ho(o,(l,s,u)=>{const i=(l-.5)*.211*f,h=.711+s*.239;return Ce(i,h,f,.006+u)});const n=o.bake(t,"LRV · dust extension",.13,.49);return m0(n.material,"fender"),n}function r1(t,e=!1){const a=new r0,r=[.29,.33,.37,.41,.45,.487,.521,.5554,.6238,.6922,.696];for(const o of[-1,1])a.patch(3,10,(f,n)=>{const l=o*.115+(f-.5)*.041,s=e?r[Math.round(n*10)]:.29+n*.406;return Ce(l,s,1,.008,e)},V,(f,n)=>.84+.14*L(41*n+4*f));return a.bake(t,"Apollo 17 · grey tape · EVA 1",.2,.66)}function s1(t,e,a,r,o){const f=new r0,n=new r0,l=new r0;e.name="Lunar roving vehicle · illustrative";for(const p of[-1,1]){const _=p*.34;n.box([_,.415,0],[.046,.087,2.03],V),n.box([p*.73,.415,0],[.046,.087,1.31],V);for(const R of[-1,1]){const k=R===1?1.43:1.45;n.rod([_,.445,R*.97],[_*.61,.615,R*k],.029,I),n.box([p*.661,.415,R*.7075],[.046,.087,.192],V,0,[0,-p*R*Math.atan2(.138,.105),0]),n.box([p*.592,.415,R*.884],[.046,.087,.262],V),n.rod([p*.592,.445,R*.97],[p*.445,.615,R*k],.029,I)}}for(let p=0;p<9;p++)n.box([0,.434,-.82+p*.205],[p===0||p===8?1.22:1.55,.045,.029],V);for(const p of[-1,1]){for(const k of[-g0/2,g0/2]){const g=.47*p;for(const c of[.313,.517]){n.rod([g,c,k-.228],[g,c,k+.228],.024,I);for(const M of[-1,1]){const S=k+.202*M;n.rod([g,c,S-.032],[g,c,S+.032],.037,Y),n.rod([g,c,S],[g,.628,S],.018,V),n.rod([g,c,S],[.34*p,.423,.92*Math.sign(k)],.019,I)}}n.rod([g,.629,k-.21],[g,.629,k+.21],.027,V),n.rod([g,.635,k],[p*.541,.635,k],.039,v0)}const _=p*.435;for(let k=0;k<9;k++){const g=(k-4)*.194,c=k===0||k===8?.618:.755;n.box([p*c,.403,g],[.006,.055,.085],k%3?8616294:7630436),n.rod([p*(c+.003),.406,g],[p*(c+.008),.406,g],.008,I,.008,5)}for(const k of[0,1]){const g=.477+k*.02;n.tube([[p*.543,.713,-1.164],[p*.594,.538,-.894],[p*.616,g,-.75],[p*.712,g,-.502],[p*.709,g,.024],[p*.704,g,.331],[p*.683,g,.624],[p*.596,g,.752],[p*.566,.666,.865]],.011,k?11838595:Y,5,12)}for(let k=-2;k<=2;k++)n.box([p*.711,.487,.29*k],[.026,.044,.015],Y);for(let k=-6;k<=6;k++){const g=_+.042*k;n.rod([g,.489,Math.abs(g)>.61?-.632:-.83],[g,.471,.33],.009,I,.007,6)}f.patch(16,8,(k,g)=>[_+(k-.5)*.561,.594-.026*L(k*Q)*L(g*Q),-.099+g*.511],i0,(k,g)=>.91+.07*N(14*k*Q)*L(g*Q)),f.box([_,.53,.157],[.507,.094,.497],i0,.019),f.box([_,.558,.157],[.515,.014,.498],10061683);const R=(k,g)=>{const c=1-Math.abs(2*k-1)**6;return[_+(k-.5)*.606,g-.009*c,.436+(g-.6)*.248+(.176-.128*(g-.6))*c]};for(let k=0;k<3;k++){const g=.821+k*.118;f.patch(8,2,(c,M)=>R(c,g+.053*M),4864304,(c,M)=>.75+.16*M+.09*N(23*c+k)),f.patch(8,1,(c,M)=>{const S=R(c,g+.044+M*.004);return S[2]+=.002,S},7758671)}n.rod([_-.287,.59,.426],[_+.287,.59,.426],.018,I),n.rod([_-.285,.59,-.096],[_+.285,.59,-.096],.019,v0);for(const k of[-1,1]){const g=_+k*.3;f.patch(2,10,(c,M)=>{const S=Math.max(0,1-6*Math.min(M,1-M)),C=R(.5+k*.162+(c-.5)*.132,.594+M*.583);return C[2]-=.009+.115*S*S,C},11182474,(c,M)=>.81+.14*N(8*c+3*M)),f.box([_+k*.209,.593,.164],[.037,.011,.474],12429447),n.tube([[g,.52,-.028],[g,.583,-.108],[g,.599,.36],[g,.676,.466],[g,1.117,.56],[g,1.184,.61]],.017,I,6,12),n.rod([g,.559,.109],[g,.44,-.012],.018,V),n.rod([g,.57,.328],[g,.43,.35],.018,V),f.box([_+.201*k,.636,.179],[.042,.014,.489],7753780,0,[-.108,k*.338,0]),n.rod([g,.616,.349],[g,.616,.408],.021,V),n.rod([g,.616,.361],[g+k*.028,.616,.361],.011,v0)}n.rod([_-.3,1.17,.698],[_+.3,1.17,.698],.015,9996914);for(const k of[-1,1])n.rod([_+k*.3,1.175,.605],[_+k*.3,1.17,.698],.015,9734265,.015,6);if(f.box([_,.603,-.052],[.056,.009,.114],v0),n.tube([[p*.777,.462,-.48],[p*.846,.93,-.52],[p*.851,1.009,-.424],[p*.856,1.009,.134],[p*.835,.582,.552]],.016,I,6,13),f.rod([p*.853,1.01,-.364],[p*.855,1.013,-.104],.023,ct),!o){l.box([p*.315,.717,-1.004],[.57,.286,.665],i0,.038),l.patch(18,6,(g,c)=>[p*(.607+.012*L(28*g+6*c)+.005*N(48*g-16*c)),.607+.24*c,-1.306+.606*g],14996909,(g,c)=>.72+.17*L(g*37+c*13)-.23*(1-c));for(const g of[-1,1]){const c=-1.004+.228*g;n.box([p*.613,.737,c],[.016,.263,.024],V),n.box([p*.62,.843,c],[.024,.059,.053],Y),n.box([p*.63,.843,c],[.008,.023,.039],I);for(const M of[0,1]){const S=c+g*(M-.5)*.046;n.rod([p*.607,.829,S],[p*.632,.829,S],.012,v0,.011,6)}}l.box([p*.315,.876,-1.004],[.565,.031,.64],14402446,.009);const k=(g,c)=>{const M=.0045*L(15*g+7*c+L(17*c))+.002*N(36*g-8*c),S=.009*Math.exp(-((g-.43-.17*c)**2)*134);return[p*(.04+.55*g),.902+M+S,-1.316+.624*c]};f.patch(18,16,k,15460055,(g,c)=>{const M=Math.min(g,c,1-g,1-c);return .98-.14*L(31*g-7*c+L(15*c))**2-.25*k0(0,1-M*13)});for(const g of[0,1])for(const c of[!0,!1]){const M=S=>c?k(S,g):k(g,S);f.patch(16,1,(S,C)=>{const q=M(S);return q[1]+=(.888-q[1])*C,q},13287077),n.tube([M(0),M(.28),M(.59),M(.82),M(1)],.005,14074769,4,10)}for(const g of[0,1]){const c=p*(.103+.397*g);f.box([c,.899,-.705],[.046,.022,.067],14998209,.003),n.box([c,.891,-.67],[.047,.021,.005],8545348),n.rod([c,.891,-.671],[c,.891,-.665],.006,I,.005,7)}l.box([p*.33,.76,.94],[.532,.478,.551],p>0?i0:ve,.032),l.patch(15,15,(g,c)=>[p*(.598+.014*L(18*g-7*c+.7*L(13*c))+.009*N(c*24+g*5)),.542+.436*c,.684+.511*g],p>0?i0:ve,(g,c)=>.77+.15*N(27*g+15*c)-.26*(1-c)**4);for(const g of[.635,.902])l.box([p*.612,g,.936],[.016,.034,.548],7033666),l.box([p*.623,g,.861],[.012,.054,.081],I),l.box([p*.63,g,.861],[.006,.034,.071],Y),l.box([p*.63,g,.861],[.009,.046,.014],v0);n.tube([[p*.563,.923,1.172],[p*.629,1.02,1.113],[p*.632,1.012,1.01],[p*.62,.937,.962],[p*.573,.84,.987]],.009,3749427,6,11);for(const[g,c]of[[.923,1.172],[.84,.987]])n.rod([p*.562,g,c],[p*.624,g,c],.021,5526611,.016,8),n.rod([p*.621,g,c],[p*.628,g,c],.013,I,.012,6);for(const g of[-1,1])l.box([p*.33+g*.174,.76,.94],[.029,.498,.571],8942420,.011);l.box([p*.33,.82,1.22],[.18,.109,.016],p>0?Oo:Y)}n.rod([p*.552,.571,1.18],[p*.552,1.13,1.19],.014,I),n.rod([p*.552,1.13,1.19],[0,1.13,1.19],.014,I)}if(t===17){const R=(S,C)=>[.75+.034*L(Q*S)+.013*L(Q*C)+.009*L(17*S+6*C)*L(Q*C),.776+.324*C+.017*L(5*S+C),.353+.201*S-.022*C+.009*L(14*C+S)];f.patch(10,8,R,12498341,(S,C)=>.85+.11*L(S*14+7*C)-.21*(1-C));for(const S of[0,1])f.patch(2,8,(C,q)=>{const d=R(S,q);return d[0]+=(.668-d[0])*C,d},8879985),f.patch(10,1,(C,q)=>{const d=R(C,S);return d[0]+=(.68-d[0])*q,d},12498341);const k=[.804,1.009,.442],g=[[.77,1.113,.313],[.808,1.218,.43],[.778,1.113,.55],[.792,1.04,.432]];for(let S=0;S<4;S++){const C=g[S],q=g[(S+1)%4];f.patch(1,1,(d,w)=>C.map((x,P)=>(x+(q[P]-x)*d)*(1-w*.98)+k[P]*w*.98),S<2?14670282:10393996),f.rod(C,q,.007,14933454,.006,5)}f.rod(g[1],k,.006,14933454,.005,5),f.rod([.732,1.116,.549],[.716,1.166,.655],.011,8221027,.011,5);const{x:c,z:M}=so;n.box([c,.955,M],[.029,.51,.218],3618612),n.box([c+.019,.972,M],[.023,.408,.197],7706538),n.box([c+.03,.782,M],[.008,.022,.196],6840924),n.box([c+.024,1.164,M],[.019,.073,.192],5338505,0,[0,0,.32]),n.box([c+.036,1.141,M],[.008,.009,.194],3619392),n.rod([c+.029,.989,M],[c+.033,.989,M],.075,7959403,.071,24),n.tube([[c+.055,1.147,M-.087],[c+.083,1.176,M-.069],[c+.078,1.206,M+.061],[c+.041,1.198,M+.086],[c+.02,1.163,M+.086]],.005,I,5,11);for(const S of[.799,1.136])for(const C of[-1,1]){const q=M+C*.082;n.rod([c+.034,S,q],[c+.042,S,q],.007,Y,.006,6),n.rod([c+.041,S,q],[c+.044,S,q],.004,I,.004,6)}n.box([c-.08,.957,M+.014],[.134,.46,.203],3683385);for(let S=0;S<3;S++){const C=.765+.177*S;n.rod([c-.067,C,M+.101],[c-.067,C,M+.129],.022,Y,.019,7),n.rod([c-.067,C,M+.129],[c-.067,C,M+.143],.015,v0,.014,7),n.tube([[c-.067,C,M+.141],[c-.102,C-.032,M+.17],[.377,C-.071,1.475],[.306,.774,1.417],[.231,.653,1.318]],.007,S===1?9009512:2236704,5,12)}n.rod([c+.03,.989,M],[c+.047,.989,M],.069,7767436,.067,20),n.rod([c+.046,.989,M],[c+.069,.989,M],.05,10661810,.049,24),n.rod([c+.069,.989,M],[c+.071,.989,M],.047,10859451,.045,24);for(let S=0;S<8;S++){const C=(S+.5)*l0/8,q=.989+.066*N(C),d=M+.066*L(C);n.rod([c+.046,q,d],[c+.049,q,d],.0036,Y,.0028,5)}for(const S of[-1,1]){const C=M+S*.095;n.rod([c+.034,.754,C],[c+.034,1.132,C],.0045,V,.0045,6);for(const q of[.802,1.108])n.box([c+.032,q,C],[.019,.038,.021],5984838),n.rod([c+.04,q,C],[c+.044,q,C],.005,I,.0045,6),n.tube([[c+.039,q+.015,C],[c+.051,q+.019,C+S*.01],[c+.058,q+.004,C+S*.025],[c+.049,q-.013,C+S*.022],[c+.036,q-.013,C]],.0025,I,4,9)}for(const S of[-1,1]){const C=M+S*.117;n.rod([c,.693,C],[c,1.205,C],.013,I,.013,6);for(const q of[.789,1.143])n.box([c+.01,q,C],[.034,.047,.036],5591114),n.rod([c+.021,q,C],[c+.038,q,C],.012,V,.01,6);n.tube([[c,.729,C],[.467,.679,C],[.381,.701,C-.027],[.32,.833,1.23]],.009,Y,5,10),n.tube([[c,1.169,C],[c+.03,1.23,C-S*.06],[.491,1.202,1.215],[.388,1.133,1.193]],.008,6641481,5,10)}}if(o)o.pallet(n,l);else{for(let p=0;p<6;p++){const _=.32-.132*p,R=1.25+.17*L(p*2.65);n.rod([_,.659,1.277],[_+.04,R,1.45],.012,I),n.rod([_+.038,R-.104,1.426],[_+.04,R,1.45],.021,p===3?Dt:ct),p%2===0&&n.box([_+.04,R,1.45],[.118,.026,.041],i0)}for(let p=0;p<9;p++)l.rod([-.192+.036*p,.93,1.247],[-.192+.036*p,.758,1.43],.004,V);n.rod([-.6,.854,1.303],[t===17?.553:.6,.854,1.303],.035,V)}const s=Ao(e,n);n.box([0,.655,-.261],[.22,.236,.455],i0,.019),n.box([0,.792,-.064],[.182,.046,.129],6763552,.018),n.rod([0,.772,-.257],[0,.779,-.257],.082,9603963,.08,24),n.patch(32,6,(p,_)=>{const R=l0*p,k=.073-.036*_+.004*L(13*R+_*5)*L(Q*_);return[k*N(R),.777+.044*_,-.257+k*L(R)]},11644838,(p,_)=>.8+.2*L(p*l0*13+_*5),!0);for(const p of[-1,1])n.box([p*.086,.78,-.089],[.009,.027,.126],I,.003),n.rod([p*.087,.779,-.139],[p*.094,.779,-.139],.012,Y,.012,10),n.rod([p*.093,.779,-.139],[p*.098,.779,-.139],.008,I,.006,8),n.tube([[p*.087,.74,-.422],[p*.125,.745,-.357],[p*.12,.722,-.186],[p*.115,.725,-.057],[p*.09,.712,-.008]],.008,14666904,6,10);const u=new W0;u.position.set(0,.807,-.257),e.add(u);const i=new r0;i.rod([0,0,0],[0,.161,-.029],.039,i0,.026,12),i.rod([-.089,.16,-.029],[.089,.16,-.029],.021,I,.021,16);for(let p=0;p<10;p++){const _=l0*p/10,R=.16+.021*N(_),k=-.029+.021*L(_);i.rod([-.069,R,k],[.069,R,k],.0027,14802885,.0027,5)}for(const p of[-1,1])i.box([p*.082,.161,-.029],[.035,.051,.095],i0,.016),i.rod([p*.099,.161,-.029],[p*.101,.161,-.029],.011,10722425,.009,10),i.rod([p*.101,.161,-.029],[p*.102,.161,-.029],.006,Y,.006,9);i.box([0,.114,.001],[.044,.026,.029],V,.005),i.box([0,.114,.018],[.034,.005,.006],Y),m0(i.bake(u,"Speed and steering controller",.18,.37).material,"panel");const h=zo(e,n,t,r),m=n.bake(e,"Aluminum space frame and antenna",.47,.39),v=f.bake(e,"Woven seats, belts and grips"),b=l.bake(e,"Battery boxes, television and sample stowage",.16,.52);m0(m.material,"frame"),m0(v.material,"seat"),m0(b.material,"stowage"),At(m,v,b);const y=[],D=a1(),E=[D.pivot,D.pivot.clone(),D.pivot.clone(),D.pivot.clone()];for(let p=0;p<4;p++){const _=E[p],R=_.children[0];p>0&&(R.material=R.material.clone(),zt(R)),t===17&&p===3&&Rt(R,0);const k=R.material.userData.wheelPatch.value,g=R.material.userData.wheelPlane.value;_.children[1].scale.x=p%2?1:-1,_.children[1].scale.z=p<2?1:-1;const c=p%2?F0:-F0,M=p<2?g0*.5:-g0*.5;_.position.set(c,w0,-M),e.add(_);const S=n1(_,p<2||t===15,p>=2);y.push({pivot:_,spin:R,x:c,forward:M,extension:S,patch:k,plane:g})}const z=t===17?ho(y[3].pivot,a):void 0,W=t===17?r1(y[3].pivot):void 0,$={value:0};return e.traverse(p=>{p instanceof ut&&p.material?.userData?.soilLoad&&(p.material.userData.soilLoad=$)}),{controller:u,wheels:y,instruments:s,repair:z,tape:W,reflector:h,linkage:i1(e),soilLoad:$}}function i1(t){const e=new pt({metalness:.31,roughness:.59}),a=new Ht(new Qt(1,1,1,7),e,32);a.name="LRV · articulating suspension links",a.frustumCulled=!1,a.castShadow=!0,a.receiveShadow=!0,a.instanceMatrix.setUsage(mt);const r=new Jt;for(let i=0;i<32;i++)a.setColorAt(i,r.setHex([V,I,V,I,Y,I,Y,v0][i%8]));t.add(a);const o=new K(0,1,0),f=new K,n=new K,l=new K,s=new eo;function u(i,h,m,v,b,y,D,E){f.set(h,m,v),n.set(b,y,D),l.subVectors(n,f),s.position.lerpVectors(f,n,.5),s.scale.set(E,l.length(),E),s.quaternion.setFromUnitVectors(o,l.normalize()),s.updateMatrix(),a.setMatrixAt(i,s.matrix)}return(i,h)=>{const m=i%2?1:-1,{x:v,y:b,z:y}=h.position,D=m*.159*N(h.rotation.y),E=m*.159*L(h.rotation.y);let z=i*8;for(const $ of[-1,1])for(const p of[-1,1])u(z++,m*.47,.415+.102*$,y+.202*p,v-D,b+$*.081,y+E,.019);const W=.52;u(z++,m*.506,.638,y,m*.506*(1-W)+(v-D)*W,.638*(1-W)+(b-.044)*W,y+E*W,.031),u(z++,m*.506,.638,y,v-D,b-.044,y+E,.013),u(z++,v-D,b-.103,y+E,v-D,b+.103,y+E,.042),u(z,v-1.25*D,b,y+1.25*E,v-.39*D,b,y+.39*E,.074),i===3&&(a.instanceMatrix.needsUpdate=!0)}}function Rt(t,e){const a=-48.256536*Q/180-e;t.material.userData.stripeCross.value.set(-L(a),N(a))}function u1(t,e,a=15,r,o,f,n){const l=new W0,s=vo();l.visible=!1,t.add(l);let u,i;const h=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;let m=1/0,v=1/0,b=0,y=0,D=0,E=-1,z,W,$=0,p=0;const _=new K,R=new K,k=new K(0,1,0),g=new K,c=new K,M=new Kt,S=new K,C=[0,0,0,0],q=Array.from({length:4},()=>new ke);l.userData.tireContact=q;function d(F,T,j,t0,X=!1,Z=1,B,K0,z0="stock"){if(l.visible=t0&&F.active&&Math.hypot(T-F.e,j-F.s)<340,!l.visible||X||!F.dynamics?.frame||h?.matches?i?.clear():(i?.mesh.visible||Xo(F))&&(i??=Ko(t,e)).update(F,z0==="missing"),!l.visible){m=1/0;return}u||(u=s1(a,l,o,f,n),r?.(l));const{controller:S0,wheels:x0,instruments:U0,repair:H,tape:_0,linkage:O0}=u,O=X?void 0:F.dynamics;u.soilLoad.value=1-Math.exp(-Math.max(0,F.travel)/140);const ze=X&&a===16&&Z>=3,Z0=X&&!f?no(a,Z,K0):z0;H&&(H.visible=Z0==="maps"),_0&&(_0.visible=Z0==="taped"),x0[3].extension.visible=Z0==="stock"||Z0==="taped";const _e=Math.hypot(T-F.e,j-F.s)<12;if(W===B&&m===F.e&&v===F.s&&b===F.yaw&&y===F.speed&&D===F.roll&&S0.rotation.z===-F.steer&&z===F.steering&&E===(O?.frame??0)){_e&&U0(F,$,p,ze);return}W=B,m=F.e,v=F.s,b=F.yaw,E=O?.frame??0,y=F.speed,D=F.roll,z=F.steering;let V0=0;if(O){V0=O.y;for(let G=0;G<x0.length;G++)C[G]=O.ground[G]}else for(let G=0;G<x0.length;G++){const U=x0[G],H0=ao(F,U.x,U.forward);C[G]=e(H0.e,H0.s),V0+=C[G]*.25}const Re=O?O.nose*g0:(C[0]+C[1]-C[2]-C[3])*.5,Ee=O?O.bank*F0*2:(C[1]+C[3]-C[0]-C[2])*.5;$=Math.round(Math.atan2(Re,g0)*180/Q),p=Math.round(Math.atan2(Ee,F0*2)*180/Q),_e&&U0(F,$,p,ze),g.set(N(F.yaw),Ee/(F0*2),L(F.yaw)).normalize(),c.set(-L(F.yaw),-Re/g0,N(F.yaw)).normalize(),k.crossVectors(c,g).normalize(),c.crossVectors(g,k),l.quaternion.setFromRotationMatrix(M.makeBasis(g,k,c)),l.position.set(F.e,V0,F.s),B&&(l.position.copy(B.position),l.quaternion.copy(B.rotation));for(let G=0;G<x0.length;G++){const U=x0[G],H0=(C[G]-V0+w0-g.y*U.x+c.y*U.forward)/k.y,ce=B||!O&&!X?0:Qo(O?.loads[G]??1),qe=O?No(O.loads[G],F.speed):0;let P0=B?w0:k0(.24,it(.58,H0-ce-qe));const Q0=U.pivot.rotation.y=gt(F.steering,F.steer,U.x,G<2),le=-(O?.wheels[G]??F.roll),R0=N(le),E0=L(le);if(U.spin.rotation.x=le,U.patch.set(R0,-E0,ce),U.plane.set(0,R0,-E0,w0),!B&&(O||X)){const j0=F.e+g.x*U.x-c.x*U.forward+k.x*P0,N0=F.s+g.z*U.x-c.z*U.forward+k.z*P0,B0=.145,ae=S.set(e(j0-B0,N0)-e(j0+B0,N0),2*B0,e(j0,N0-B0)-e(j0,N0+B0)).normalize(),Ge=ae.dot(g),ne=ae.dot(k),Xe=ae.dot(c);if(ne>.68){const Ye=N(Q0),Ke=L(Q0),Oe=Ye*Ge-Ke*Xe,Ze=Ke*Ge+Ye*Xe,He=Jo(Oe),qt=ae.y*(V0+g.y*U.x-c.y*U.forward+P0*k.y-e(j0,N0));P0=k0(.24,it(.58,P0+(He-ce-qe-qt)/ne)),U.plane.set(Oe,R0*ne+E0*Ze,-E0*ne+R0*Ze,He)}}const J0=N(Q0),ee=L(Q0),Ae=J0*g.x-ee*c.x,$e=J0*g.z-ee*c.z,Le=1/k0(.001,Math.hypot(Ae,$e)),te=U.plane.x,Et=U.plane.y*E0+U.plane.z*R0,We=Math.sqrt(k0(1e-4,1-te*te)),de=ie*.5,oe=X0*.5,Ie=Math.hypot(de*te,oe*We),Te=-de*de*te/Ie,Ue=(w0-oe)/We+oe*oe/Ie,Ve=-Et*Ue,je=P0-(U.plane.y*R0-U.plane.z*E0)*Ue,Ne=U.x+J0*Te+ee*Ve,Be=-U.forward-ee*Te+J0*Ve;q[G].set(g.x*Ne+c.x*Be+k.x*je,g.z*Ne+c.z*Be+k.z*je,Ae*Le,$e*Le),U.pivot.position.y=P0,O0(G,U.pivot)}S0.rotation.z=-F.steer,S0.rotation.x=O?-.276*O.lever:-F.speed*.078,_.set(-.432,0,.158).applyQuaternion(l.quaternion).add(l.position)}function w(){return R.set(-.354,1.427,.139).applyQuaternion(l.quaternion).add(l.position)}function x(F){!u||!l.visible||u.reflector.quaternion.copy(s.sync(l.quaternion,F))}function P(F){const T=u.wheels[3].pivot.position;R.set(T.x,T.y+.225,T.z+.22).applyQuaternion(l.quaternion).add(l.position);const j=F.az+Math.atan2(c.x,c.z),t0=F.range*N(F.el),X=R.x+t0*L(j),Z=R.z+t0*N(j),B=k0(e(X,Z)+.15,R.y+F.range*L(F.el));return{x:X,y:B,z:Z,heading:-j,pitch:Math.atan2(R.y-B,t0),fov:50}}function A(){const F=u?.wheels[3].spin;if(!F||a!==17)return()=>{};const T=F.material.userData.stripeCross.value,j=T.clone();return Rt(F,F.rotation.x),()=>{T.copy(j)}}return{root:l,update:d,seat:_,eye:w,dish:s,aim:x,rearView:P,registerHub:A,get rearPivot(){return u?.wheels[3].pivot},clearDust:()=>i?.clear(),get emitting(){return!!i?.mesh.visible}}}export{rt as a,Vo as b,p1 as c,r1 as d,ho as e,Uo as f,a1 as g,jo as p,u1 as r,n1 as w};
