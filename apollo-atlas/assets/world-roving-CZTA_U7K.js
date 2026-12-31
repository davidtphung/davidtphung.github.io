import{B as r0,w as p0,a as Be,G as ut,I as pt}from"./world-foil-AVdgEGn5.js";import{F as mt,y as Ge,D as gt,L as wt,c as bt,a as ze,V as Y,Q as Ee,G as z0,ao as xt,l as vt,t as Xe,d as Oe,P as yt,at as Mt,z as Ye,h as kt,ak as Z0,e as Pt,am as St,$ as Ct,f as He,n as Dt,g as Ft,ay as _t,az as zt,q as Et,C as Rt,a1 as $t}from"./three.core-Cc1Ytdh1.js";import{i as qt,b as At,g as E0,w as m0,M as D0,S as Lt,r as v0,T as Wt,U as X0,V as ie}from"./drivetrain-DKWsjufL.js";import{x as It}from"./routes-DjBw8ifL.js";import{U as Vt}from"./three.module-DnZQiuzW.js";const{cos:S0,sin:a0,PI:Q0}=Math,Ke=.195,Tt={x:.555,z:1.454},W0=4605505,P0=13619145,J0=14736333,Ut=9604738,Ze=(t,e,n)=>{const s=Math.min(1,Math.max(0,(n-t)/(e-t)));return s*s*(3-2*s)};function Nt(t,e,n=0,s=!1){const o=t/Ke,f=.89+.893*(e-.5),r=.586+.067*(e-.5),c=.586+.0335*(e-1),a=.0335*e,p=.499*e*(a?a0(a)/a:1),i=.1995/f,u=i*a0(f*o),m=i*(1-S0(f*o))+.079*u-(s?0:n),v=.036+u-.0345*e,x=.479-p*a0(c)-m*S0(r),y=.081+p*S0(c)-m*a0(r)-.09*u;if(!s)return[v,x,y];const F=Math.atan2(y,x),E=1-Ze(.59,1.01,F),z=ze.lerp(Math.hypot(x,y),.526-.006*o*o,E)+n;return[ze.lerp(v,.176*o,E),z*S0(F),z*a0(F)]}const jt=(t,e,n,s)=>[t*e,s*S0(n),s*a0(n)];function Bt(t){const o=new Float32Array(83720),f=new Uint8Array(260*320*4);for(let c=-1;c<=320;c++)for(let a=-1;a<=256;a++)o[(c+1)*260+a+1]=t(2*a-256+1,2*c-320+1);f.fill(255);for(let c=0;c<320;c++)for(let a=0;a<256;a++){const p=(c+1)*260+a+1,i=(c*260+a)*4,u=(o[p+1]-o[p-1])*.5,m=(o[p+260]-o[p-260])*.5,v=Math.abs(o[p]-2*Math.round(o[p]/2)),x=1-Ze(0,Math.max(.012,.78*Math.hypot(u,m)),v),y=a%32===0||c%32===0?.115:0,F=Math.min(a%128,127-a%128,c%160,159-c%160),E=F<6?.92:F===6?.56:.85+.33*(u-m)-.41*x-y,z=Math.round(255*Math.min(1,Math.max(.13,E)));f[i]=f[i+1]=f[i+2]=z}const r=new gt(f,260,320);return r.name="DERIVED · Taurus–Littrow elevation study on a simulated repair",r.magFilter=wt,r.minFilter=bt,r.anisotropy=4,r.generateMipmaps=!0,r.needsUpdate=!0,r}function Gt(t,e,n=!1){const s=(p,i,u)=>Nt(p,i,u,n),o=new r0,f=[],r=(p,i)=>{o.patch(18,14,(u,m)=>{const v=Ke*(p-u),x=(m+i)*.5,y=a0(u*Q0)*(.002+.001*a0(m*11+u*4)),F=.0012*a0(51*u+9*m)*m**6*i;return f.push((.5+(p-u+1)*127.5)/260,(.5+(m+i)*159.5)/320,1),s(v,x,y+F)},16118765,(u,m)=>.94+.051*a0(u*Q0)*a0(m*Q0))};for(let p=0;p<2;p++)for(let i=0;i<2;i++)r(p,i);for(const p of[-1,0,1]){if(o.patch(2,32,(l,k)=>s(p*.183+(.5-l)*.021,k,.0046+4e-4*a0(41*k+4*l)),Ut),o.patch(40,1,(l,k)=>s((.5-l)*.389,.5+p*.484+(k-.5)*.029,.0064+3e-4*S0(46*l-4*k)),10657173),!p)continue;const i=(l,k,D)=>jt(p,l,k,D),u=p<0,m=u?.222:.437,v=u?.185:n?.2:.226,x=u?.191:.23,y=u?.19:.475,F=u?.207:.272,E=u?.224:.289,z=u?.228:.565,L=n?.531:u?.47:.424,A=n?.53:u?.456:.369,h=n?.412:u?.372:.352,_=n?.156:.146,R=n?0:u?-.22:-.12,P=i(F,z,.326),g=i(x,y,.36);for(const l of[-1,1]){const k=m+.019*l,D=R*(k-m),S=i(.136,k,L+D),$=i(v,k,A+D),d=i(v,k,h-.012),w=i(_,k,h);o.rod(S,$,.006,W0,.0065,8),o.rod($,d,.007,P0,.006,8),o.rod(d,w,.007,W0,.006,8),o.rod(i(v,k,A-.015+D),i(x,k+y-m,.36),.006,W0,.006,8),o.rod(i(x,k+y-m,.36),i(F,k+y-m,.357),.006,P0,.006,8)}o.rod(i(.136,m-.019,L-.002),i(.136,m+.019,L-.002),.008,P0,.008,8),o.rod(i(v,m-.024,A-.012),i(v,m+.024,A-.012),.0055,J0,.005,8),o.rod(i(x-.012,y,.36),i(F-.007,y,.36),.012,W0,.012,9),o.rod(g,i(E,y,.359),.006,P0,.006,9);for(let l=0;l<5;l++){const k=x+(E-x)*(.18+.12*l);o.rod(i(k,y,.36),i(k+.002,y,.36),.007,J0,.007,8)}o.rod(i(F,y-.08,.39),P,.0048,J0,.0048,8),o.rod(i(F-.016,y-.13,.405),i(F+.016,y-.12,.39),.007,P0,.006,8),o.box(P,[.054,.011,.043],W0,0,[z,0,0]),o.box(i(F,z,.319),[.043,.005,.035],P0,0,[z,0,0])}const c=o.bake(t,"Apollo 17 · map extension · EVA 2–3",.14,.91),a=c.geometry.attributes.position.count;for(;f.length<3*a;)f.push(258/260,.5,0);c.geometry.setAttribute("fold",new mt(f,3));{const p=new Ge(new Float32Array(a*2),2);for(let i=0;i<a;i++)p.setXY(i,f[3*i],f[3*i+1]);c.geometry.setAttribute("uv",p),e&&(c.material.map=Bt(e))}return p0(c.material,"repair"),c}const{min:ce,max:le,cos:Xt,sin:Ot}=Math;function b0(t,e,n){const s=le(0,ce(1,(n-t)/(e-t)));return s*s*(3-2*s)}function Qe(t,e){return .47-.03*b0(.06,.48,e)+.008*b0(.45,.89,e)-.03*b0(.5,1.22,-e)-t*t*(.045-.023*b0(.03,.46,-e)+.065*b0(.56,1.49,-e))}function Yt(t,e){const n=Qe(t/.15,e),s=ce(1,le(0,(e-.5554)/.1368));return s===1?n:.512+(n-.512)*s}function de(t,e,n=1,s=0,o=!1){const f=t/.15,r=e+.84*b0(.3,1,-f)*le(0,ce(1,(-e-.38)/1.12)),c=t-.01*f*b0(.39,1.27,-e)*b0(.48,1,f),a=(o?Yt(t,r):Qe(f,r))+s;return[c,a*Xt(r),n*a*Ot(r)]}const x0=Math.PI/180,Je=(t,e,n)=>Math.max(e,Math.min(n,t)),Ht=t=>(t+360)%360,Kt=new Y(0,0,1),Zt=(t,e)=>new Y(Math.sin(t*x0)*Math.cos(e*x0),Math.sin(e*x0),-Math.cos(t*x0)*Math.cos(e*x0));function Qt(t,e){const n=t.clone().normalize(),s=e.clone().normalize(),o=r=>Ht(Math.atan2(r.x,-r.z)/x0),f=r=>Math.asin(Je(r.y,-1,1))/x0;return{azimuth:o(n),elevation:f(n),bearing:o(s),altitude:f(s),offset:n.angleTo(s)/x0}}function Jt(){const t=new Y(.12,.68,-.73).normalize(),e=new Y,n=new Ee,s=new Ee,o=()=>s.setFromUnitVectors(Kt,t);o();function f(a,p){Number.isFinite(a+p)&&(t.copy(Zt(a,Je(p,-90,90))).applyQuaternion(n.clone().invert()),o())}function r(){if(e.lengthSq())return Qt(t.clone().applyQuaternion(n),e)}function c(a,p){return n.copy(a),e.copy(p),s}return{sync:c,angles:r,set:f}}function eo(){const t=new r0,e=12362352,n=13353896,s=14539471,o=(u,m)=>[Math.cos(u)*m,Math.sin(u)*m,m*m*.78],f=[0,0,.322],r=2*Math.PI/12;for(let u=0;u<12;u++){const m=u*r;for(let x=1;x<=7;x++){const y=o(m,x*.067);t.rod(o(m,(x-1)*.067),y,.0036,n,.003,4)}const v=[];for(let x=0;x<=4;x++)v.push(p(m,x/4,1));for(let x=1;x<v.length;x++)t.rod(v[x-1],v[x],.0026,e,.0026,4);t.ball(v[0],[.008,.008,.008],s,5),t.rod(o(m,.023),o(m,.086),.007,e,.004,5)}t.rod([0,0,0],f,.013,s),t.rod([0,0,.265],[0,0,.316],.026,e,.031,8),t.rod([0,0,.316],[0,0,.347],.031,3288871,.036,12),t.rod([0,0,.347],[0,0,.356],.036,n,.036,12),t.rod([0,0,.356],[0,0,.358],.027,2170649,.027,12);for(let u=0;u<3;u++){const m=.048*Math.cos(u*r*4),v=.048*Math.sin(u*r*4);t.rod([m,v,.02],[m*.49,v*.49,.302],.004,n,.004,5)}t.rod([0,0,-.065],[0,0,.014],.053,e,.045,12);const c=new z0;c.name="INFERRED · Manually pointed high-gain antenna",t.bake(c,"Rover antenna · 12 ribs and feed",.19,.62);const a=new r0;function p(u,m,v){const x=.051+.418*v,y=4*m*(1-m)*v,[F,E,z]=o(u+m*r,x-.024*y);return[F,E,z-.01*y]}for(let u=0;u<12;u++)a.patch(4,7,(m,v)=>p(u*r,m,v),14993046,(m,v)=>(.76+.21*v)*(.9+.1*Math.cos(3.7*u)));const i=a.bake(c,"INFERRED · reflector mesh between ribs",.5,.36);return i.castShadow=!1,i.material.transparent=!0,i.material.forceSinglePass=!0,i.material.depthWrite=!1,i.material.customProgramCacheKey=()=>"lrv-antenna-mesh",i.material.onBeforeCompile=u=>{const m=`varying vec2 vGrid;
`;u.vertexShader=m+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrid=position.xy;`),u.fragmentShader=m+u.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   // Resolve fine wires only when close, then converge to the mean
   // opacity so a distant reflector doesn't flicker as it rotates.
   vec2 q=vGrid*152.;
   vec2 w=max(fwidth(q),vec2(.001));
   vec2 a=abs(fract(q+.5)-.5);
   vec2 edge=1.-smoothstep(vec2(.12)-.5*w,vec2(.12)+.5*w,a);
   float fade=1.-smoothstep(.24,.83,max(w.x,w.y));
   diffuseColor.a=mix(.53,.035+.92*max(edge.x,edge.y),fade);
  `)},c}const{sin:u0,cos:h0,PI:te}=Math,Q=14145748,J=10921119,oe=1381143,t0=3618098,i0=15855846,R0=14010543,I0=12350516,O0=16038245,y0=12749634,to=8930581,oo=1844524,et=[-.257,1.945,-1.363],ro=[.408,1.25,-1.46],no=[.567,.904,-1.112],ao=.239;function C0(t,e){const n=u0(21*t+4*e+1.12*h0(e*7+t*13)),s=h0(5*t-11*e+u0(t*23));return(.64*n+.36*s)*u0(te*e)}function tt(t,e,n,s,o,f,r,c){t.box([e,n,s],[o,.005,f],oo);for(let a=1;a<r;a++)t.box([e+o*(a/r-.5),n+.0029,s],[.0016,.0013,f],J);for(let a=1;a<c;a++)t.box([e,n+.003,s+f*(a/c-.5)],[o,.0018,.0016],J);for(const a of[-1,1])t.box([e+a*o*.5,n,s],[.004,.008,f],R0)}function so(t){t.box([-.022,.691,-1.469],[.559,.406,.152],I0,.016),t.patch(19,6,(s,o)=>[-.022+.554*(s-.5),.494+.394*o,-1.469-.083-.007*C0(s,o)],O0,(s,o)=>.83+.25*C0(s,o)),t.box([-.022,.828,-1.469-.088],[.494,.124,.016],2565924);for(let s=0;s<6;s++){const o=-.022+(s-2.5)*.074;t.box([o,.823,-1.469-.098],[.065,.074,.011],s===1?6773069:t0),t.rod([o,.819,-1.469-.103],[o,.819,-1.469-.116],.014,s===4?11748136:Q,.01,6),t.box([o,.869,-1.469-.103],[.044,.01,.004],R0)}tt(t,-.022,.899,-1.469,.519,.13,12,3);for(const s of[-1,1]){const o=-.022+s*.217;t.box([o,.631,-1.469-.092],[.029,.273,.014],y0),t.box([o,.65,-1.469-.104],[.039,.036,.011],7950905),t.box([o,.649,-1.469-.111],[.014,.023,.005],Q),t.rod([o,.678,-1.469+.06],[o,.613,-1.246],.018,Q,.021,6)}t.tube([[-.022-.275,.77,-1.469-.067],[-.022-.14,.752,-1.469-.1],[-.022+.116,.753,-1.469-.107],[-.022+.273,.774,-1.469-.064]],.018,I0,6,10)}function io(t,e){const[n,s,o]=et;t.rod([n,.584,o],[n,1.322,o],.023,Q),t.rod([n,1.322,o],[n,s,o],.013,i0);for(const m of[.93,1.312,1.802])t.rod([n,m,o],[n,m+.03,o],.026,J,.03,8),t.rod([n,m+.03,o],[n,m+.04,o],.027,t0,.027,8),t.rod([n,m+.012,o],[n+.053,m+.012,o],.008,y0,.006,6);t.tube([[n,.697,o-.04],[n+.073,.9,o+.034],[n+.076,1.473,o+.066],[n+.04,1.818,o+.04],[n,s,o]],.0048,7759440,5,14),t.rod([n,s-.043,o],[n-.092,s-.161,o+.152],.014,J,.012,7),t.rod([n-.092,s-.161,o+.152],[n-.158,s-.268,o+.294],.012,i0,.01,7),t.rod([n-.158,s-.268,o+.294],[n-.164,s-.279,o+.307],.017,t0,.015,7);const f=-.27;function r(m,v,x,y,F,E,z){t.box([.213+m,1.344+v*h0(f)-x*u0(f),-.78+v*u0(f)+x*h0(f)],[y,F,E],z,0,[f,0,0])}t.rod([.199,1.254,-.749],[.199,1.305,-.776],.009,Q,.007,8),t.rod([.186,1.267,-.753],[.212,1.267,-.753],.011,t0,.011,8),r(0,0,0,.158,.11,.011,J),r(0,0,.006,.15,.104,.002,8419431);for(const m of[-1,1])r(m*.076,0,.006,.005,.11,.009,i0);r(0,-.053,.008,.151,.004,.013,y0),r(0,.051,.009,.057,.011,.006,oe),r(0,.046,.012,.046,.006,.003,Q),t.rod([-.199,1.251,-.749],[-.155,1.443,-.788],.012,Q,.015,7),t.rod([-.155,1.443,-.788],[-.098,1.528,-.802],.064,R0,.061,12),t.rod([-.098,1.528,-.802],[.012,1.692,-.829],.019,i0,.016,9);for(let m=0;m<8;m++){const v=m*te*.25,x=-.1265+.052*h0(v),y=-.795+.062*u0(v);t.rod([x,1.486-.035*h0(v)+.011*u0(v),y],[x+.002,1.49-.035*h0(v)+.011*u0(v),y],.007,t0,.006,5)}t.tube([[-.199,1.24,-.747],[-.149,1.313,-.757],[-.172,1.46,-.752],[-.147,1.48,-.769]],.004,J,4,8);const[c,a,p]=no;if(t.rod([c,a,p],[c,1.532,p],.006,t0,.002,6),t.rod([c,.888,p],[c,.956,p],.012,i0,.011,6),e!==17)return;const i=.22,u=1.19;t.rod([i,1.089,u],[i,1.942,u],.024,J,.018,8),t.rod([i,1.586,u],[i,1.99,u],.022,i0,.024,8),t.rod([i,1.99,u],[i,2.361,u],.006,Q,.005,6);for(let m=0;m<4;m++){const v=m*te/2+.38,x=i+.146*h0(v);t.rod([i,1.99,u],[x,2.151,u],.003,i0,.003,4),t.rod([x,2.151,u],[x,2.213,u],.003,J,.003,4),t.rod([x,2.213,u],[i,2.361,u],.003,i0,.003,4);for(const y of[2.151,2.213])t.rod([i,y,u],[x,y,u],.0024,Q,.0024,4)}t.tube([[i,2.361,u],[i+.07,2.336,u+.037],[i+.114,2.235,u],[i+.061,2.18,u-.064]],.003,t0,4,9)}function Re(t,e,n,s){t.box([e,n,s-.032],[.157,.098,.346],I0,.011),t.patch(9,5,(r,c)=>[e+(r-.5)*.161,n+.101*(c-.5),s-.209-.003*C0(r,c)],O0,(r,c)=>.76+.25*C0(r,c));for(const r of[-1,1]){t.patch(13,5,(c,a)=>[e+r*(.0825+.0037*C0(c,a)),n+.102*(a-.5),s-.204+.348*c],O0,(c,a)=>.82+.22*C0(c,a)-.19*(1-a));for(const c of[-.187,.112])t.box([e+r*.084,n,s+c],[.006,.103,.013],y0);t.box([e+r*.079,n-.048,s-.031],[.011,.012,.348],to)}tt(t,e,n+.053,s-.029,.16,.353,4,8),t.box([e,n+.021,s-.215],[.126,.032,.006],t0),t.box([e-.026,n+.023,s-.219],[.054,.016,.003],i0);for(const r of[-1,1])t.rod([e+r*.07,n-.023,s-.205],[e+r*.07,n-.023,s-.219],.006,J,.005,6),t.rod([e+r*.061,n+.022,s-.217],[e+r*.061,n+.022,s-.22],.005,Q,.003,5);const o=(r,c,a,p,i=a,u=14)=>t.rod([e,n,s+r],[e,n,s+c],a,p,i,u);o(.127,.167,.066,y0,.062),o(.167,.183,.061,t0,.06),o(.183,.192,.06,Q,.058),o(.192,.202,.058,oe,.054),o(.202,.207,.043,3162184,.039),o(.207,.211,.036,1053979,.035),o(.211,.214,.029,2046278,.027),o(.214,.215,.019,528153,.018),t.rod([e+.016,n+.012,s+.214],[e+.016,n+.012,s+.216],.004,10272197,.002,6);function f(r,c,a){const p=(r-.5)*3.94;return[e+a*u0(p),n+a*h0(p),s+.108+.146*c]}t.patch(16,2,(r,c)=>f(r,c,.087),i0),t.patch(16,2,(r,c)=>f(r,c,.084),oe);for(const r of[0,1])t.patch(16,1,(c,a)=>f(c,r,.084+.003*a),J);for(const r of[0,1])t.patch(1,1,(c,a)=>f(r,c,.084+.003*a),J);t.rod([e+.07,n+.03,s-.157],[e+.116,n+.03,s-.157],.018,J,.015,8),t.rod([e+.116,n+.03,s-.157],[e+.129,n+.03,s-.157],.015,t0,.012,7),t.tube([[e+.128,n+.03,s-.157],[e+.182,n-.044,s-.121],[e+.166,n-.092,s-.052],[e+.127,n-.013,s-.001],[e+.113,n,s]],.006,R0,6,16)}function $e(t,e,n,s){t.box([e,n-ao,s],[.212,.018,.052],Q);for(const o of[-1,1])t.box([e+o*.099,n-.119,s],[.016,.255,.047],I0),t.box([e+o*.099,n-.033,s],[.019,.056,.039],O0),t.rod([e+o*.08,n,s],[e+o*.115,n,s],.032,J,.03,10),t.rod([e+o*.115,n,s],[e+o*.122,n,s],.022,t0,.019,8);t.rod([e,n-.267,s],[e,n-.242,s],.061,y0,.057,11)}function co(t,e,n,s){so(e),io(e,n);const o=eo();o.position.set(...et),t.add(o);const[f,r,c]=ro;e.rod([f,.527,c],[f,.738,c],.017,J,.014,7),e.rod([f,.607,c],[f,.719,c],.019,Q,.018,8),e.rod([f,.664,c],[.542,.462,-1.271],.013,Q,.014,7),e.box([f,.809,c],[.214,.146,.219],I0,.013),e.box([f,.809,c-.113],[.19,.123,.012],R0),e.box([f-.034,.815,c-.121],[.087,.077,.006],11512726),e.box([f+.049,.812,c-.121],[.042,.11,.008],t0);for(let a=0;a<3;a++)e.rod([f+.047,.785+.032*a,c-.124],[f+.047,.785+.032*a,c-.138],.011,Q,.01,6);e.rod([f,.881,c],[f,.983,c],.051,y0,.056,11);for(const a of[.903,.946,.97])e.rod([f,a,c],[f,a+.013,c],.061,a===.946?t0:J,.058,11);if(e.tube([[f+.047,.785,c-.133],[f+.029,.754,-1.639],[.281,.753,-1.557],[.212,.826,-1.56]],.006,t0,5,10),e.tube([[f-.106,.781,c],[f-.133,.779,c+.087],[.125,.815,-1.318],[.03,.808,-1.358]],.008,R0,5,9),s){const a=new z0,p=new z0;a.name="LRV · Ground-controlled pan",p.name="LRV · Ground-controlled tilt",t.add(a),a.position.set(f,r,c),a.add(p);const i=new r0,u=new r0;$e(i,0,0,0),Re(u,0,0,0),p0(i.bake(a,"TV · Pan yoke",.47,.39).material,"frame"),p0(u.bake(p,"TV · Insulated colour camera",.47,.39).material,"frame"),s({pan:a,tilt:p})}else $e(e,f,r,c),Re(e,f,r,c);return o}const{cos:l0,sin:d0,PI:fe}=Math,qe=2*fe,o0="#181b1a",e0="#f6f3d9",ee="#e6b869",lo="#b59664",G0=14868170,Ae=9859405,f0=2303525,g0=12369594,fo=9713957,Le=t=>(Math.round(t*180/fe)%360+360)%360;function We(t){const e=Math.hypot(t.e,t.s);return{bearing:e<.5?"---":String(Le(Math.atan2(-t.e,t.s))).padStart(3,"0"),heading:Le(t.yaw),range:(e/1e3).toFixed(1),distance:(t.travel/1e3).toFixed(1),speed:Math.round(Math.abs(t.speed)*36)/10}}function ho(t){const e=t.counter;return We(e?{e:e.e,s:e.s,yaw:t.yaw,travel:e.pulses*qt,speed:t.speed&&t.motors!=="front"?e.rightSpeed:0}:t.motors&&t.travel?{...t,travel:0}:t)}function uo(t){t.customProgramCacheKey=()=>"atlas-lrv-instruments-1",t.onBeforeCompile=e=>{e.uniforms.panelField={value:Be()},e.fragmentShader=`uniform sampler2D panelField;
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
  `)}}function po(t,e){const o=(d,w,b=0)=>[(d-256)*66e-5,1.062+(320-w)*66e-5*l0(.405)+b*d0(.405),-.623-(320-w)*66e-5*d0(.405)+b*l0(.405)];e.box(o(256,320,-.074),[.355,.444,.144],G0,.012,[-.405,0,0]),e.box(o(256,320,-.005),[.345,.429,.008],Ae,.004,[-.405,0,0]),e.rod([0,.458,-.466],[0,.949,-.658],.044,g0);function f(d,w,b,C,M,V,I,B=40){e.patch(B,1,(H,T)=>{const N=qe*H,n0=b+(M-b)*T;return o(d+l0(N)*n0,w+d0(N)*n0,C+T*(V-C))},I,void 0,!0)}for(const[d,w,b]of[[127,145,108],[370,92,48]])f(d,w,b+6,-.001,b+6,.005,1513239),f(d,w,b+6,.005,b+3,.006,5658192),f(d,w,b+3,.006,b,.005,2632231),f(d,w,b,.005,b,-.001,1184533);const r=(d,w,b,C)=>{for(const M of[-1,1])e.box(o(d+M*b/2,w,.002),[.003,66e-5*(C+3),.006],f0,0,[-.405,0,0]),e.box(o(d,w+M*C/2,.002),[66e-5*(b-3),.003,.006],3618354,0,[-.405,0,0])};r(370,92,112,110);for(const d of[132,336])r(d,381,91,147),e.box(o(d,381,.002),[.003,.095,.007],3618610,0,[-.405,0,0]);for(const d of[-1,1]){const w=d*.199;e.rod([w,.785,-.442],[w,1.085,-.667],.015,f0,.015,12),e.rod([w*.74,1.065,-.653],[w,1.065,-.653],.021,g0),e.rod([w,1.048,-.639],[w,1.088,-.668],.024,f0,.024,14),e.rod([w,1.088,-.668],[w,1.094,-.672],.027,G0,.027,16),e.rod([w,1.094,-.672],[w,1.197,-.721],.025,14211263,.02,16),e.rod([w,1.197,-.721],[w,1.202,-.723],.02,G0,.014,16),e.rod([w,1.19,-.714],[w,1.257,-.751],.011,g0,.011,12),e.rod([w,1.257,-.751],[w,1.262,-.754],.012,f0,.009,8),e.rod([w,.785,-.444],[d*.113,.681,-.077],.018,f0),e.rod([w,.939,-.558],[w,1.004,-.604],.016,g0),e.tube([[d*.114,.752,-.51],[d*.128,.719,-.348],[d*.119,.712,-.096],[d*.1,.623,.034]],.008,G0)}const c=document.createElement("canvas");c.width=512,c.height=640;const a=c.getContext("2d",{alpha:!1}),p=new xt(c);p.colorSpace=vt,p.anisotropy=4;const i=new Xe({map:p,metalness:.25,roughness:.48,emissiveMap:p,emissive:7697781});uo(i);const u=new Oe(new yt(512*66e-5,640*66e-5),i);u.name="LRV · mechanical instruments · simulated",u.position.set(...o(256,320)),u.rotation.x=-.405,u.receiveShadow=!0,t.add(u);const m=(d,w,b,C,M)=>{a.fillStyle=M,a.fillRect(d,w,b,C)},v=(d,w,b,C,M=e0,V=!1)=>{a.textAlign="center",a.textBaseline="middle",a.fillStyle=M,a.font=`bold ${C}px ${V?"monospace":"Arial"}`,a.fillText(b,d,w)},x=(d,w,b,C)=>{a.fillStyle=C,a.beginPath(),a.arc(d,w,b,0,qe),a.fill()},y=(d,w,b,C,M,V=2)=>{a.strokeStyle=M,a.lineWidth=V,a.beginPath(),a.moveTo(d,w),a.lineTo(b,C),a.stroke()},F=(d,w,b)=>{const C=.07*d+.03*w,M=l0(C)*b*.72,V=d0(C)*b*.72;x(d,w+1,b+1,"#151613"),x(d,w,b,"#756e5e"),x(d-.5,w-.7,.78*b,"#c8c6b4"),y(d-M,w-V,d+M,w+V,"#3e3b36",1.8)},E=(d,w,b,C)=>{v(d+.4,w+1,b,C,"#574531"),v(d,w,b,C,e0)},z=(d,w,b=0)=>{x(d,w,18,"#503a2435"),x(d,w,15,"#503a2477"),x(d,w,13,o0),x(d,w,11,b?o0:"#a43f26");const C=b===1,M=b===2?10:3;e.rod(o(d,w,.001),o(d,w,.006),.008,C?f0:fo,.007,8),e.rod(o(d,w,.006),o(d,w-M,.022),.004,C?4342077:g0,.004,7),e.rod(o(d,w-M,.018),o(d,w-M,.028),.004,C?f0:g0,C?.007:.005,7),b===2&&e.rod(o(d,w-10,.026),o(d,w-10,.038),.009,g0,.008,12)},L=a.createLinearGradient(0,0,350,640);L.addColorStop(0,"#9e805b"),L.addColorStop(.24,"#c4ab7c"),L.addColorStop(.65,lo),L.addColorStop(1,"#99744f"),m(0,0,512,640,L);for(let d=0;d<500;d++){const w=d*7919%640;m(0,w,512,.8,d%2?"#00000008":"#ffffff0a")}for(const d of[0,1,2,3])a.strokeStyle=["#493021","#785c46","#decc96","#866543"][d],a.lineWidth=1,a.strokeRect(.5+d,.5+d,511-2*d,639-2*d);for(const d of[12,500])for(const w of[13,273,459,629])F(d,w,5);v(129,20,"HEADING",19,o0),v(368,20,"SPEED",18,o0),v(463,65,"NAV",15,o0),v(463,84,"POWER",15,o0),z(463,116,1),v(340,196,"SYSTEM",15,o0),v(444,196,"RESET",15,o0),z(351,229,2),z(440,229,2);for(const d of[255,301])e.rod(o(d,39),o(d,39,.016),.008,f0,.007,8),e.rod(o(d,39,.016),o(d,39,.02),.005,Ae,.004,8);e.rod(o(254,39,.012),o(301,39,.012),.008,3683635,.008,12),e.rod(o(263,39,.012),o(291,39,.012),.009,7693909,.009,12);for(const d of[-1,1])e.patch(1,20,(w,b)=>{const C=(b-.32)/.1,M=12*Math.sqrt(Math.max(0,1-C*C));return o(277+d*((32-23*b)*w+M*(1-w)),41+178*b,.011)},3487544),e.rod(o(277+d*32,41,.01),o(277+d*9,219,.01),.002,5724245,.002,6);e.box(o(277,216,.009),[.014,.025,.008],f0,0,[-.405,0,0]),e.rod(o(277,212,.013),o(277,212,.018),.004,g0,.003,6),y(14,264,498,264,e0),y(14,467,498,467,e0),E(132,285,"POWER",17),E(346,285,"TEMPERATURE MON",17);for(let d=0;d<4;d++){const w=[88,134,260,306][d],b=d<2?w:w+32;m(b,309,44,144,o0),m(b+4,314,36,134,"#282b26");for(let C=0;C<21;C++)y(b+15,320+C*6,b+(C%4?23:32),320+C*6,e0,1.6)}for(let d=0;d<4;d++)z(41,310+d*43,1);z(236,335),z(236,426),z(435,416),E(73,490,"STEERING",15),E(220,490,"DRIVE POWER",15),E(400,490,"DRIVE ENABLE",15);for(const d of[117,304])y(d,473,d,632,e0,1);for(const d of[508,573])for(let w=0;w<10;w++){const b=46+w*46;y(b-15,d,b+15,d,"#644734",1),y(b-15,d+1,b+15,d+1,e0,1)}for(let d=0;d<2;d++){const w=531+d*65;for(let b=0;b<10;b++)z(46+b*46,w,b===0||b>2&&b<7?1:0)}const A=(d,w,b,C,M,V)=>{m(d-b/2-2,w-C/2-2,b+4,C+4,"#747970"),m(d-b/2-1,w-C/2-1,b+2,C+2,"#181b19");const I=M.length;if(!I)return;const B=h(w,C),H=b/(M.includes(".")?I-.55:I);let T=d-b/2;for(const N of M){const n0=N==="."?.45*H:H;m(T+.6,w-C/2+1,n0-1.2,C-2,B),N==="."?x(T+n0/2,w+C*.29,1.8,e0):v(T+n0/2,w+1,N,Math.min(V,H*1.45),e0,!0),T+=n0}};function h(d,w){const b=a.createLinearGradient(0,d-w/2,0,d+w/2);return b.addColorStop(0,"#080909"),b.addColorStop(.49,"#3e423d"),b.addColorStop(1,"#0d0f0c"),b}const _=(d,w)=>{m(315,38,111,108,o0);for(const C of[323,417])for(const M of[45,139])F(C,M,4);x(370,92,46,"#343a37");for(let C=0;C<=20;C++){const M=(C/20-.5)*2.25;y(370+43*d0(M),99-43*l0(M),370+(C%5?38:32)*d0(M),99-(C%5?38:32)*l0(M),e0)}const b=(Math.min(d,20)/20-.5)*2.25;w||y(370,98,370+37*d0(b),98-37*l0(b),ee,4),x(370,98,5,o0),x(370,98,2,"#9b9888"),A(370,115,62,21,w?"":d.toFixed(1),20),v(370,134,"KM/HR",12,e0)},R=(d,w)=>{a.save(),a.translate(127,145),x(0,0,113,o0),x(0,0,108,"#676e69"),x(0,0,105,"#1d2524");for(let b=0;b<72;b++){const C=(b*5-d.heading)*fe/180;y(78*d0(C),-78*l0(C),(b%3?83:87)*d0(C),-(b%3?83:87)*l0(C),e0,1.5),b%6===0&&(a.save(),a.rotate(C),v(0,-95,b%18?String(b*5):"NESW"[b/18],b%18?14:18,e0),a.restore())}x(0,0,77,"#191b19"),x(0,0,75,"#545e5a");for(const b of[-1,1])for(const C of[-1,1])F(b*58,C*34,3.5);a.fillStyle="#f8e4a8",a.beginPath(),a.moveTo(0,-78),a.lineTo(-6,-65),a.lineTo(6,-65),a.fill(),v(0,-50,"BEARING",14),A(0,-27,52,23,w?"":d.bearing,22);for(const[b,C,M]of[[-1,"DIST",d.distance],[1,"RANGE",d.range]])v(b*35,0,C,13),A(b*34,21,55,20,w?"":M,18);v(0,52,"KM",13),a.restore()},P=(d,w,b)=>{for(const C of[0,1]){const M=331+C*96;m(M-23,155,94,30,o0);const V=C?w:d;if(!b||C)for(let B=-4;B<=4;B++)y(M+24+B*10,174,M+24+B*10,B%2?166:161,e0,1.5);const I=M+24+Math.max(-43,Math.min(43,2*V));y(I,177,I,156,ee,3),(!b||C)&&v(M+24,181,C?"ROLL":"PITCH",9)}},g=d=>{for(const w of[88,134]){m(w+4,314,11,134,"#282b26");const b=440-120*Math.max(0,Math.min(1,d/240));y(w+6,b,w+14,b,ee,4)}};let l="",k=0,D=-1,S=!1,$;return(d,w,b,C)=>{const M=performance.now(),V=d.motors==="front"||d.motors==="rear";if(M<k&&C===S&&$===d.motors&&!(D&&d.speed===0))return;k=M+100,D=d.speed,S=C,$=d.motors;const I=ho(d),B=`${I.heading}/${I.bearing}/${I.distance}/${I.range}/${I.speed}/${w}/${b}/${C}/${Math.round(d.charge*2)}/${d.motors}`;B!==l&&(l=B,g(d.charge),R(I,V),_(I.speed,d.motors==="front"),P(w,b,C),p.needsUpdate=!0)}}const{PI:mo,abs:ot,min:rt,max:he,sin:go,cos:wo,atan2:Ie,hypot:bo}=Math,xo=180/mo,re=t=>rt(1,he(0,t)),vo=1.32,yo=.22;function Mo(t){return[[8,-12],[18+t%4,-32],[5+t%4,-54]]}function Yo(t,e){const n=Mo(t),s={ahead:0,side:0,brake:!1};let o=0,f=0,r=!1;function c(){o=f=0,r=!1}function a(i){const u=n[o];return u&&bo(i.e-u[0],i.s-u[1])<3&&o++,o}function p(i,u){a(i);const m=n[o];if(s.brake=!0,s.side=s.ahead=0,!m||r)return s;let v=m[0],x=m[1];o===0&&i.s<-4&&i.s>-12&&(v=11.1,x=-16),o===1&&i.s>-17&&(v=14,x=-21);const y=Ie(v-i.e,i.s-x)-i.yaw,F=xo*Ie(go(y),wo(y));let E=3.4-2.23*re(ot(F)/24);return!o&&i.s>5&&(E=1.65),o===1&&i.s<-17&&(E=1.62),o===2&&i.s>-36&&(E=1.65),o===2&&i.s<-46&&(E=vo),e&&(E=e(o,E,i)),s.side=he(-1,rt(1,F*.063)),s.brake=i.speed>E+yo,s.ahead=s.brake||i.speed>E?0:re((E-i.speed+.05)*3),s.ahead&&i.speed<.08?(f+=u,r=f>2):f=0,s}return{input:p,sense:a,reset:c,get done(){return o},get finished(){return o===n.length},get stalled(){return r}}}function ko(t,e){return .028*(1-Math.exp(-he(0,t)*.88))*(1-.22*re(ot(e)/At))}const{sqrt:nt,max:Po,sin:So,cos:Co}=Math,Ve=768,Do=144;function at(t){const e=t.dynamics;if(!e||e.support<=0||Math.abs(t.speed)<=.31)return!1;const n=Math.sign(t.speed);return e.thrust*n>.28&&e.acceleration*n>.29||e.lever===-1&&e.thrust===0&&e.acceleration*n<-.45}function st(t,e,n=.07){const s=t-e;return(s+nt(s*s+2*E0*n))/E0}function Fo(t,e,n,s){const o=e[n],f=e[n+1],r=e[n+2],c=e[n+3],a=e[n+4],p=e[n+5],i=Math.min(20,Math.max(1,Math.ceil(s*Math.hypot(c,p)*4))),u=F=>f+F*(a-.5*E0*F)-t(o+c*F,r+p*F);let m=0,v=.07,x=0,y=.07;for(let F=1;F<=i+5;F++){if(x=F<=i?s*F/i:s+.065*(2**(F-i)-1),y=u(x),!Number.isFinite(y))return s;if(y<=0)break;m=x,v=y}if(y>0)return x;for(let F=0;F<4;F++){const E=x-m,z=(y-v)/E+.5*E0*E,L=m+st(z,0,v);if(F===3)return L;const A=u(L);if(!Number.isFinite(A))return x;if(Math.abs(A)<8e-4)return L;A>0?(m=L,v=A):(x=L,y=A)}return x}function _o(t,e){const n=new Float32Array(Ve*8),s=new Mt(n,8).setUsage(Ye),o=new kt;o.setAttribute("position",new Z0(s,3,0)),o.setAttribute("speed",new Z0(s,3,3)),o.setAttribute("epoch",new Z0(s,2,6));const f={value:0},r={value:1},c=new He,a=new Pt({transparent:!0,depthWrite:!1,lights:!0,uniforms:{...St.clone(Vt.lights),clock:f,height:r,g:{value:E0}},vertexShader:`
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
     float size=scale*(.035+.011*sin(37.*speed.x+21.*speed.y));
     float width=clamp(size,1.45,6.);
     float span=min(4.,len*scale/144.);
     gl_PointSize=width+span;
     // A fractional fade alone erases the high tails well above the ground.
     float fade=min(.12*epoch.y,.038);
     float alpha=.56*smoothstep(0.,.035,t)*smoothstep(0.,fade,epoch.y-t);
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
    float alpha=(1.-smoothstep(.04,.5,length(d)))*streak.w;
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
     float scatter=mix(phase(mu,-.28),phase(mu,.52),.18);
     irradiance+=directionalLights[0].color*(scatter*getShadowMask()*.135);
    #endif
    gl_FragColor=vec4(irradiance*vec3(1.,.963,.92),alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),p=new Ct(o,a);p.name="LRV · acceleration ejecta",p.frustumCulled=!1,p.visible=!1,p.receiveShadow=!0,p.onBeforeRender=z=>{r.value=z.getCurrentViewport(c).w},t.add(p);let i=1631,u=0,m=0,v=-1,x=0;const y=()=>(i=1664525*i+1013904223>>>0)/4294967296;function F(){p.visible=!1,!(v<0)&&(n.fill(0),s.needsUpdate=!0,v=-1,x=m=u=0)}function E(z,L=!1){const A=z.dynamics,h=v<0?1/60:A.time-v;if(h<0||h>.5){F();return}if(v=f.value=A.time,at(z)){const _=A.thrust===0,R=Math.sign(z.speed);m+=h*Do*(_?.48:1)*Math.min(1,A.support);const P=Math.floor(m),g=Co(z.yaw),l=So(z.yaw);m-=P;for(let k=0;k<P;k++){const D=!_&&A.acceleration>.41&&z.speed>.94&&y()<.09,S=y()>.5?1:-1,$=_?y()<.68:z.motors==="front"||z.motors!=="rear"&&(D||y()<.16),d=($?0:2)+(S===1?1:0);if(A.loads[d]<.01)continue;const w=$?m0*.5:-m0*.5,b=h*(k+.5)/P,C=S*(D0+.145+.055*y()),M=w+R*(_?1:-1)*(.225-.075*y())-b*z.speed,V=S*(.045+.38*y()),I=D?z.speed+1.33+.85*y():_?.49*z.speed:.14*z.speed-R*1.03*y(),B=L&&d===3&&z.speed>.5&&!_&&y()<.47,H=D?nt(2*E0*(.8+2.2*y())):B?Math.min(2.55,.51+.79*z.speed*y()):.21+.77*y(),T=8*u;n[T]=z.e+g*C+l*M,n[T+2]=z.s+l*C-g*M;const N=e?e(n[T],n[T+2]):NaN;n[T+1]=.07+(Number.isFinite(N)?N:A.ground[d]+(M-w)*A.grade),n[T+3]=g*V+l*I,n[T+4]=H,n[T+5]=l*V-g*I,n[T+6]=A.time-b;const n0=st(H,I*A.grade+V*A.cross);n[T+7]=e&&Number.isFinite(N)?Fo(e,n,T,n0):n0,x=Po(x,A.time+n[T+7]),u=(u+1)%Ve}P&&(s.needsUpdate=!0)}p.visible=A.time<x,p.visible||F()}return{update:E,clear:F,mesh:p}}const{sin:q,cos:j,PI:Z,min:Te,max:F0}=Math,c0=2*Z,U=11513517,W=14145748,Ue=1053205,X=3684409,s0=15130569,ne=15856105,zo=13194784,w0=12749634,it=12002342,Eo=2113639;function Ro(t,e){for(let n=0;n<13;n++)t.patch(4,1,(s,o)=>e(s,(n+o)/13,0),n%2?ne:it);t.patch(2,5,(n,s)=>e(.412*n,.539*s,.002),Eo);for(let n=0;n<9;n++)for(let s=0;s<6-n%2;s++)t.star((o,f)=>e((s+.5+n%2*.5)*.0686+o/.211,.054*(n+1)-f/.115,.004),.00295)}const _0=50,ae=16,se=6;function $o(t){return .024*(1-Math.exp(-.83*F0(0,t)))}function qo(t){const e=.5*ie,n=.5*X0,s=Math.sqrt(Math.max(0,1-t*t));return(v0-n)*s+Math.hypot(e*t,n*s)}function Ne(t,e){const n=`
  attribute vec3 wheelDetail;
  uniform vec3 wheelPatch;
  // Ground normal in the rolling frame and its unloaded support radius.
  uniform vec4 wheelPlane;
  #define radialUp wheelPlane.xyz
  float patchContact(vec3 p){
   return wheelPatch.z-(dot(p,radialUp)+wheelPlane.w);
  }
  float patchWidth(){return max(.0001,min(.010,wheelPatch.z*.84));}
 `,s=`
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
 `,f=n+t.replace("#include <begin_vertex>",s);return e?f.replace("#include <beginnormal_vertex>",o):f}function Ao(t,e,n){const s=t.getAttribute("position"),o=t.getAttribute("normal");for(let i=0;i<n;i++){const u=e.getZ(i)===2?.0024:0,m=.5*ie+u,v=.5*X0+u,x=s.getX(i),y=s.getY(i),F=s.getZ(i),E=Math.hypot(y,F),z=(E-v0+.5*X0)/(E*v*v),L=1/Math.hypot(x/(m*m),z*y,z*F);o.setXYZ(i,x/(m*m)*L,y*z*L,F*z*L)}const f=t.getIndex(),r=new Y,c=new Y,a=new Y,p=new Y;for(let i=0;i<f.count;i+=3){const u=f.getX(i),m=f.getX(i+1),v=f.getX(i+2);u>=n||(a.fromBufferAttribute(s,u),r.fromBufferAttribute(s,m).sub(a),c.fromBufferAttribute(s,v).sub(a),r.cross(c).dot(p.fromBufferAttribute(o,u))<0&&(f.setX(i+1,v),f.setX(i+2,m)))}}function Lo(t){const e=t.geometry,n=e.getAttribute("position"),s=new Ge(new Float32Array(n.count*3),3);let o=0;for(let f=0;f<=ae;f++)for(let r=0;r<=_0;r++)s.setXYZ(o++,r/_0,f/ae,1);for(let f=0;f<_0*2;f++)for(let r=0;r<=se;r++)for(let c=0;c<=1;c++)s.setXYZ(o++,c,r/se,2);for(Ao(e,s,o);o<s.count;o++)s.setXYZ(o,n.getY(o),n.getZ(o),0);e.setAttribute("wheelDetail",s),ct(t)}const Wo=`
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
`;function je(t){return Wo+t.replace("void main() {",`void main() {
 bool wireGap=throughBelt();`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if(wireGap)discard;`)}function ct(t){const e={value:new Y(1,0,0)},n={value:new He(0,1,0,v0)};t.material.userData.stripeCross={value:new Ft(0,1)},t.material.userData.wheelPatch=e,t.material.userData.wheelPlane=n,t.material.userData.soilLoad={value:0};const s=new _t;s.customProgramCacheKey=()=>"atlas-lrv-depth-3",s.onBeforeCompile=o=>{o.uniforms.wheelPatch=e,o.uniforms.wheelPlane=n,o.vertexShader=`varying vec3 vWheel;
`+Ne(o.vertexShader,!1).replace("#include <begin_vertex>",`#include <begin_vertex>
vWheel=wheelDetail;`),o.fragmentShader=je(o.fragmentShader)},t.customDepthMaterial=s,t.material.addEventListener("dispose",()=>s.dispose()),t.material.customProgramCacheKey=()=>"atlas-lrv-wire-8",t.material.onBeforeCompile=o=>{o.uniforms.stripeCross=t.material.userData.stripeCross,o.uniforms.soilLoad=t.material.userData.soilLoad,o.uniforms.surfaceField={value:Be()},o.uniforms.wheelPatch=e,o.uniforms.wheelPlane=n,o.vertexShader=`varying vec3 vWheel;
`+Ne(o.vertexShader,!0).replace("#include <begin_vertex>",`#include <begin_vertex>
vWheel=wheelDetail;`),o.fragmentShader=`uniform vec2 stripeCross;uniform float soilLoad;uniform sampler2D surfaceField;
`+pt+je(o.fragmentShader).replace("#include <normal_fragment_maps>",`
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
    #ifdef USE_ENVMAP
    metalnessFactor=(.46+.29*rib)*(1.-settled);
    #else
    // Thin wires catch the terrain even in shade. Their open gaps stay
    // dark so a distant wheel still reads differently from rubber.
    vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float below=1.-smoothstep(-.36,.33,ray.y);
    totalEmissiveRadiance+=diffuseColor.rgb*(.059+below*.142)*(.46+.48*shoulder);
    #endif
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
    roughnessFactor=mix(.25+.24*wear.b-.069*edge,.86,grit);
   }
  `)}}function Io(){const t=new z0,e=new r0,n=(a,p,i)=>[a,p*j(i),p*q(i)],s=(a,p,i=0)=>n((.5*ie+i)*j(p),v0-.5*X0*(1-q(p))+i*q(p),a);e.patch(_0,ae,(a,p)=>s(a*c0,p*c0),11778491,(a,p)=>(.77+.17*q(p*c0))*(.81+.19*j(a*c0*25)**2));for(let a=0;a<_0;a++)for(const p of[-1,1])e.patch(1,se,(i,u)=>s(c0*(a+.5*(i-.5)*(1-.12*u**6))/_0+.17*u,.5*Z+p*u,.0024),12433838,(i,u)=>1-.17*u);const o=a=>.107616721-.555168711*a;e.rod([-.039,0,0],[.039,0,0],.076,U,.076,18);for(const a of[-1,1]){const p=(i,u,m,v,x)=>{e.patch(36,1,(y,F)=>n(a*(i+(m-i)*F),u+(v-u)*F,-a*y*c0),x,void 0,!0)};p(.048,.077,o(.081),.081,U),p(o(.081),.081,o(.18),.18,U),p(o(.18),.18,.039,.195,U),p(.039,.195,.081,.204,U),p(.081,.204,.081,.231,W),p(.081,.231,.063,.251,X),e.rod([a*.039,0,0],[a*.048,0,0],.077,X,.077,21),e.rod([a*.048,0,0],[a*.054,0,0],.063,s0,.054,18),e.rod([a*.054,0,0],[a*.126,0,0],.038,8749433,.031,15),e.rod([a*.066,0,0],[a*.075,0,0],.042,5721925,.042,10),e.rod([a*.126,0,0],[a*.135,0,0],.03,X,.026,9),e.rod([a*.135,0,0],[a*.139,0,0],.014,W,.013,6);for(const i of[-1,1])e.rod([a*.054,i*.051,0],[a*.058,i*.077,0],.008,X,.006,6),e.rod([a*.052,i*.075,-.014],[a*.052,i*.075,.014],.005,W,.005,5)}const f=e.bake(t,"Titanium chevrons · wire mesh wheel",.27,.57,!0);Lo(f);const r=new r0;lt(r,-1.5,.482,12145203,-1);for(const a of[-1,1]){const p=a<0?[-.145,.364,-.155]:[-.145,.41,.167];r.rod([-.146,.021,a*.037],p,.009,U),r.rod(p,a<0?[-.058,.397,-.169]:[-.058,.425,.181],.007,W)}const c=r.bake(t,"Arched dust fender",.13,.49);return p0(c.material,"fender"),{pivot:t,spin:f,mud:c}}function lt(t,e,n,s,o,f=!1){const r=(a,p,i=0)=>de(a,p,o,i,f),c=a=>e+(o>0?a:1-a)*(n-e);t.patch(10,8,(a,p)=>r(.3*(p-.5),c(a)),s,(a,p)=>.95-.19*Math.abs(2*p-1)**5-.1*Math.abs(2*a-1)**5);for(const a of[-1,1]){const p=.15*a;t.patch(10,1,(u,m)=>r(p,c(u),-.036*m),10106392),t.patch(8,1,(u,m)=>r(p*1.006,e+u*(n-e),-.023+.012*m),X),t.patch(10,2,(u,m)=>r(p*(.868+.062*m),c(u),.001+.004*q(Z*m)),s);const i=F0(e,-.482);t.patch(8,1,(u,m)=>r(p*1.007,i+u*(n-i),-.014+.003*m),U);for(let u=0;u<5;u++){const m=e+(u+.5)*(n-e)/5;t.disc(r(p*1.019,m,-.017),v=>r(p*1.019,m+a*.0086*q(v),-.017+.004*j(v)),5,W)}}for(const a of[e,n])for(const p of[-1,1]){let i=0;for(const u of[1,2,2,2,2,1])t.patch(u,1,(m,v)=>{const x=(v+(p===1?1:0))*.5;return r(.03*(i+m*u-5),a+(.5-x)*.012*o,5e-4+.0025*q(Z*x))},s),i+=u}}function Vo(t,e,n,s=!1){const o=new r0,f=n?1:-1;lt(o,.487,1.171,12144942,f,s),e&&Ro(o,(c,a,p)=>{const i=(c-.5)*.211*f,u=.711+a*.239;return de(i,u,f,.006+p)});const r=o.bake(t,"LRV · dust extension",.13,.49);return p0(r.material,"fender"),r}function To(t,e=!1){const n=new r0,s=[.29,.33,.37,.41,.45,.487,.521,.5554,.6238,.6922,.696];for(const o of[-1,1])n.patch(3,10,(f,r)=>{const c=o*.115+(f-.5)*.041,a=e?s[Math.round(r*10)]:.29+r*.406;return de(c,a,1,.008,e)},U,(f,r)=>.84+.14*q(41*r+4*f));return n.bake(t,"Apollo 17 · grey tape · EVA 1",.2,.66)}function Uo(t,e,n,s,o){const f=new r0,r=new r0,c=new r0;e.name="Lunar roving vehicle · illustrative";for(const h of[-1,1]){const _=h*.34;r.box([_,.415,0],[.046,.087,2.03],U),r.box([h*.73,.415,0],[.046,.087,1.31],U);for(const R of[-1,1]){const P=R===1?1.43:1.45;r.rod([_,.445,R*.97],[_*.61,.615,R*P],.029,W),r.box([h*.661,.415,R*.7075],[.046,.087,.192],U,0,[0,-h*R*Math.atan2(.138,.105),0]),r.box([h*.592,.415,R*.884],[.046,.087,.262],U),r.rod([h*.592,.445,R*.97],[h*.445,.615,R*P],.029,W)}}for(let h=0;h<9;h++)r.box([0,.434,-.82+h*.205],[h===0||h===8?1.22:1.55,.045,.029],U);for(const h of[-1,1]){for(const P of[-m0/2,m0/2]){const g=.47*h;for(const l of[.313,.517]){r.rod([g,l,P-.228],[g,l,P+.228],.024,W);for(const k of[-1,1]){const D=P+.202*k;r.rod([g,l,D-.032],[g,l,D+.032],.037,X),r.rod([g,l,D],[g,.628,D],.018,U),r.rod([g,l,D],[.34*h,.423,.92*Math.sign(P)],.019,W)}}r.rod([g,.629,P-.21],[g,.629,P+.21],.027,U),r.rod([g,.635,P],[h*.541,.635,P],.039,w0)}const _=h*.435;for(let P=0;P<9;P++){const g=(P-4)*.194,l=P===0||P===8?.618:.755;r.box([h*l,.403,g],[.006,.055,.085],P%3?8616294:7630436),r.rod([h*(l+.003),.406,g],[h*(l+.008),.406,g],.008,W,.008,5)}for(const P of[0,1]){const g=.477+P*.02;r.tube([[h*.543,.713,-1.164],[h*.594,.538,-.894],[h*.616,g,-.75],[h*.712,g,-.502],[h*.709,g,.024],[h*.704,g,.331],[h*.683,g,.624],[h*.596,g,.752],[h*.566,.666,.865]],.011,P?11838595:X,5,12)}for(let P=-2;P<=2;P++)r.box([h*.711,.487,.29*P],[.026,.044,.015],X);for(let P=-6;P<=6;P++){const g=_+.042*P;r.rod([g,.489,Math.abs(g)>.61?-.632:-.83],[g,.471,.33],.009,W,.007,6)}f.patch(16,8,(P,g)=>[_+(P-.5)*.561,.594-.026*q(P*Z)*q(g*Z),-.099+g*.511],s0,(P,g)=>.91+.07*j(14*P*Z)*q(g*Z)),f.box([_,.53,.157],[.507,.094,.497],s0,.019),f.box([_,.558,.157],[.515,.014,.498],10061683);const R=(P,g)=>{const l=1-Math.abs(2*P-1)**6;return[_+(P-.5)*.606,g-.009*l,.436+(g-.6)*.248+(.176-.128*(g-.6))*l]};for(let P=0;P<3;P++){const g=.821+P*.118;f.patch(8,2,(l,k)=>R(l,g+.053*k),4864304,(l,k)=>.75+.16*k+.09*j(23*l+P)),f.patch(8,1,(l,k)=>{const D=R(l,g+.044+k*.004);return D[2]+=.002,D},7758671)}r.rod([_-.287,.59,.426],[_+.287,.59,.426],.018,W),r.rod([_-.285,.59,-.096],[_+.285,.59,-.096],.019,w0);for(const P of[-1,1]){const g=_+P*.3;f.patch(2,10,(l,k)=>{const D=Math.max(0,1-6*Math.min(k,1-k)),S=R(.5+P*.162+(l-.5)*.132,.594+k*.583);return S[2]-=.009+.115*D*D,S},11182474,(l,k)=>.81+.14*j(8*l+3*k)),f.box([_+P*.209,.593,.164],[.037,.011,.474],12429447),r.tube([[g,.52,-.028],[g,.583,-.108],[g,.599,.36],[g,.676,.466],[g,1.117,.56],[g,1.184,.61]],.017,W,6,12),r.rod([g,.559,.109],[g,.44,-.012],.018,U),r.rod([g,.57,.328],[g,.43,.35],.018,U),f.box([_+.201*P,.636,.179],[.042,.014,.489],7753780,0,[-.108,P*.338,0]),r.rod([g,.616,.349],[g,.616,.408],.021,U),r.rod([g,.616,.361],[g+P*.028,.616,.361],.011,w0)}r.rod([_-.3,1.17,.698],[_+.3,1.17,.698],.015,9996914);for(const P of[-1,1])r.rod([_+P*.3,1.175,.605],[_+P*.3,1.17,.698],.015,9734265,.015,6);if(f.box([_,.603,-.052],[.056,.009,.114],w0),r.tube([[h*.777,.462,-.48],[h*.846,.93,-.52],[h*.851,1.009,-.424],[h*.856,1.009,.134],[h*.835,.582,.552]],.016,W,6,13),f.rod([h*.853,1.01,-.364],[h*.855,1.013,-.104],.023,Ue),!o){c.box([h*.315,.717,-1.004],[.57,.286,.665],s0,.038),c.patch(18,6,(g,l)=>[h*(.607+.012*q(28*g+6*l)+.005*j(48*g-16*l)),.607+.24*l,-1.306+.606*g],14996909,(g,l)=>.72+.17*q(g*37+l*13)-.23*(1-l));for(const g of[-1,1]){const l=-1.004+.228*g;r.box([h*.613,.737,l],[.016,.263,.024],U),r.box([h*.62,.843,l],[.024,.059,.053],X),r.box([h*.63,.843,l],[.008,.023,.039],W);for(const k of[0,1]){const D=l+g*(k-.5)*.046;r.rod([h*.607,.829,D],[h*.632,.829,D],.012,w0,.011,6)}}c.box([h*.315,.876,-1.004],[.565,.031,.64],14402446,.009);const P=(g,l)=>{const k=.0045*q(15*g+7*l+q(17*l))+.002*j(36*g-8*l),D=.009*Math.exp(-((g-.43-.17*l)**2)*134);return[h*(.04+.55*g),.902+k+D,-1.316+.624*l]};f.patch(18,16,P,15460055,(g,l)=>{const k=Math.min(g,l,1-g,1-l);return .98-.14*q(31*g-7*l+q(15*l))**2-.25*F0(0,1-k*13)});for(const g of[0,1])for(const l of[!0,!1]){const k=D=>l?P(D,g):P(g,D);f.patch(16,1,(D,S)=>{const $=k(D);return $[1]+=(.888-$[1])*S,$},13287077),r.tube([k(0),k(.28),k(.59),k(.82),k(1)],.005,14074769,4,10)}for(const g of[0,1]){const l=h*(.103+.397*g);f.box([l,.899,-.705],[.046,.022,.067],14998209,.003),r.box([l,.891,-.67],[.047,.021,.005],8545348),r.rod([l,.891,-.671],[l,.891,-.665],.006,W,.005,7)}c.box([h*.33,.76,.94],[.532,.478,.551],h>0?s0:ne,.032),c.patch(15,15,(g,l)=>[h*(.598+.014*q(18*g-7*l+.7*q(13*l))+.009*j(l*24+g*5)),.542+.436*l,.684+.511*g],h>0?s0:ne,(g,l)=>.77+.15*j(27*g+15*l)-.26*(1-l)**4);for(const g of[.635,.902])c.box([h*.612,g,.936],[.016,.034,.548],7033666),c.box([h*.623,g,.861],[.012,.054,.081],W),c.box([h*.63,g,.861],[.006,.034,.071],X),c.box([h*.63,g,.861],[.009,.046,.014],w0);r.tube([[h*.563,.923,1.172],[h*.629,1.02,1.113],[h*.632,1.012,1.01],[h*.62,.937,.962],[h*.573,.84,.987]],.009,3749427,6,11);for(const[g,l]of[[.923,1.172],[.84,.987]])r.rod([h*.562,g,l],[h*.624,g,l],.021,5526611,.016,8),r.rod([h*.621,g,l],[h*.628,g,l],.013,W,.012,6);for(const g of[-1,1])c.box([h*.33+g*.174,.76,.94],[.029,.498,.571],8942420,.011);c.box([h*.33,.82,1.22],[.18,.109,.016],h>0?zo:X)}r.rod([h*.552,.571,1.18],[h*.552,1.13,1.19],.014,W),r.rod([h*.552,1.13,1.19],[0,1.13,1.19],.014,W)}if(t===17){const R=(D,S)=>[.75+.034*q(Z*D)+.013*q(Z*S)+.009*q(17*D+6*S)*q(Z*S),.776+.324*S+.017*q(5*D+S),.353+.201*D-.022*S+.009*q(14*S+D)];f.patch(10,8,R,12498341,(D,S)=>.85+.11*q(D*14+7*S)-.21*(1-S));for(const D of[0,1])f.patch(2,8,(S,$)=>{const d=R(D,$);return d[0]+=(.668-d[0])*S,d},8879985),f.patch(10,1,(S,$)=>{const d=R(S,D);return d[0]+=(.68-d[0])*$,d},12498341);const P=[.804,1.009,.442],g=[[.77,1.113,.313],[.808,1.218,.43],[.778,1.113,.55],[.792,1.04,.432]];for(let D=0;D<4;D++){const S=g[D],$=g[(D+1)%4];f.patch(1,1,(d,w)=>S.map((b,C)=>(b+($[C]-b)*d)*(1-w*.98)+P[C]*w*.98),D<2?14670282:10393996),f.rod(S,$,.007,14933454,.006,5)}f.rod(g[1],P,.006,14933454,.005,5),f.rod([.732,1.116,.549],[.716,1.166,.655],.011,8221027,.011,5);const{x:l,z:k}=Tt;r.box([l,.955,k],[.029,.51,.218],3618612),r.box([l+.019,.972,k],[.023,.408,.197],7706538),r.box([l+.03,.782,k],[.008,.022,.196],6840924),r.box([l+.024,1.164,k],[.019,.073,.192],5338505,0,[0,0,.32]),r.box([l+.036,1.141,k],[.008,.009,.194],3619392),r.rod([l+.029,.989,k],[l+.033,.989,k],.075,7959403,.071,24),r.tube([[l+.055,1.147,k-.087],[l+.083,1.176,k-.069],[l+.078,1.206,k+.061],[l+.041,1.198,k+.086],[l+.02,1.163,k+.086]],.005,W,5,11);for(const D of[.799,1.136])for(const S of[-1,1]){const $=k+S*.082;r.rod([l+.034,D,$],[l+.042,D,$],.007,X,.006,6),r.rod([l+.041,D,$],[l+.044,D,$],.004,W,.004,6)}r.box([l-.08,.957,k+.014],[.134,.46,.203],3683385);for(let D=0;D<3;D++){const S=.765+.177*D;r.rod([l-.067,S,k+.101],[l-.067,S,k+.129],.022,X,.019,7),r.rod([l-.067,S,k+.129],[l-.067,S,k+.143],.015,w0,.014,7),r.tube([[l-.067,S,k+.141],[l-.102,S-.032,k+.17],[.377,S-.071,1.475],[.306,.774,1.417],[.231,.653,1.318]],.007,D===1?9009512:2236704,5,12)}r.rod([l+.03,.989,k],[l+.047,.989,k],.069,7767436,.067,20),r.rod([l+.046,.989,k],[l+.069,.989,k],.05,10661810,.049,24),r.rod([l+.069,.989,k],[l+.071,.989,k],.047,10859451,.045,24);for(let D=0;D<8;D++){const S=(D+.5)*c0/8,$=.989+.066*j(S),d=k+.066*q(S);r.rod([l+.046,$,d],[l+.049,$,d],.0036,X,.0028,5)}for(const D of[-1,1]){const S=k+D*.095;r.rod([l+.034,.754,S],[l+.034,1.132,S],.0045,U,.0045,6);for(const $ of[.802,1.108])r.box([l+.032,$,S],[.019,.038,.021],5984838),r.rod([l+.04,$,S],[l+.044,$,S],.005,W,.0045,6),r.tube([[l+.039,$+.015,S],[l+.051,$+.019,S+D*.01],[l+.058,$+.004,S+D*.025],[l+.049,$-.013,S+D*.022],[l+.036,$-.013,S]],.0025,W,4,9)}for(const D of[-1,1]){const S=k+D*.117;r.rod([l,.693,S],[l,1.205,S],.013,W,.013,6);for(const $ of[.789,1.143])r.box([l+.01,$,S],[.034,.047,.036],5591114),r.rod([l+.021,$,S],[l+.038,$,S],.012,U,.01,6);r.tube([[l,.729,S],[.467,.679,S],[.381,.701,S-.027],[.32,.833,1.23]],.009,X,5,10),r.tube([[l,1.169,S],[l+.03,1.23,S-D*.06],[.491,1.202,1.215],[.388,1.133,1.193]],.008,6641481,5,10)}}if(o)o.pallet(r,c);else{for(let h=0;h<6;h++){const _=.32-.132*h,R=1.25+.17*q(h*2.65);r.rod([_,.659,1.277],[_+.04,R,1.45],.012,W),r.rod([_+.038,R-.104,1.426],[_+.04,R,1.45],.021,h===3?it:Ue),h%2===0&&r.box([_+.04,R,1.45],[.118,.026,.041],s0)}for(let h=0;h<9;h++)c.rod([-.192+.036*h,.93,1.247],[-.192+.036*h,.758,1.43],.004,U);r.rod([-.6,.854,1.303],[t===17?.553:.6,.854,1.303],.035,U)}const a=po(e,r);r.box([0,.655,-.261],[.22,.236,.455],s0,.019),r.box([0,.792,-.064],[.182,.046,.129],6763552,.018),r.rod([0,.772,-.257],[0,.779,-.257],.082,9603963,.08,24),r.patch(32,6,(h,_)=>{const R=c0*h,P=.073-.036*_+.004*q(13*R+_*5)*q(Z*_);return[P*j(R),.777+.044*_,-.257+P*q(R)]},11644838,(h,_)=>.8+.2*q(h*c0*13+_*5),!0);for(const h of[-1,1])r.box([h*.086,.78,-.089],[.009,.027,.126],W,.003),r.rod([h*.087,.779,-.139],[h*.094,.779,-.139],.012,X,.012,10),r.rod([h*.093,.779,-.139],[h*.098,.779,-.139],.008,W,.006,8),r.tube([[h*.087,.74,-.422],[h*.125,.745,-.357],[h*.12,.722,-.186],[h*.115,.725,-.057],[h*.09,.712,-.008]],.008,14666904,6,10);const p=new z0;p.position.set(0,.807,-.257),e.add(p);const i=new r0;i.rod([0,0,0],[0,.161,-.029],.039,s0,.026,12),i.rod([-.089,.16,-.029],[.089,.16,-.029],.021,W,.021,16);for(let h=0;h<10;h++){const _=c0*h/10,R=.16+.021*j(_),P=-.029+.021*q(_);i.rod([-.069,R,P],[.069,R,P],.0027,14802885,.0027,5)}for(const h of[-1,1])i.box([h*.082,.161,-.029],[.035,.051,.095],s0,.016),i.rod([h*.099,.161,-.029],[h*.101,.161,-.029],.011,10722425,.009,10),i.rod([h*.101,.161,-.029],[h*.102,.161,-.029],.006,X,.006,9);i.box([0,.114,.001],[.044,.026,.029],U,.005),i.box([0,.114,.018],[.034,.005,.006],X),p0(i.bake(p,"Speed and steering controller",.18,.37).material,"panel");const u=co(e,r,t,s),m=r.bake(e,"Aluminum space frame and antenna",.47,.39),v=f.bake(e,"Woven seats, belts and grips"),x=c.bake(e,"Battery boxes, television and sample stowage",.16,.52);p0(m.material,"frame"),p0(v.material,"seat"),p0(x.material,"stowage"),ut(m,v,x);const y=[],F=Io(),E=[F.pivot,F.pivot.clone(),F.pivot.clone(),F.pivot.clone()];for(let h=0;h<4;h++){const _=E[h],R=_.children[0];h>0&&(R.material=R.material.clone(),ct(R)),t===17&&h===3&&dt(R,0);const P=R.material.userData.wheelPatch.value,g=R.material.userData.wheelPlane.value;_.children[1].scale.x=h%2?1:-1,_.children[1].scale.z=h<2?1:-1;const l=h%2?D0:-D0,k=h<2?m0*.5:-m0*.5;_.position.set(l,v0,-k),e.add(_);const D=Vo(_,h<2||t===15,h>=2);y.push({pivot:_,spin:R,x:l,forward:k,extension:D,patch:P,plane:g})}const z=t===17?Gt(y[3].pivot,n):void 0,L=t===17?To(y[3].pivot):void 0,A={value:0};return e.traverse(h=>{h instanceof Oe&&h.material?.userData?.soilLoad&&(h.material.userData.soilLoad=A)}),{controller:p,wheels:y,instruments:a,repair:z,tape:L,reflector:u,linkage:No(e),soilLoad:A}}function No(t){const e=new Xe({metalness:.31,roughness:.59}),n=new zt(new Et(1,1,1,7),e,32);n.name="LRV · articulating suspension links",n.frustumCulled=!1,n.castShadow=!0,n.receiveShadow=!0,n.instanceMatrix.setUsage(Ye);const s=new Rt;for(let i=0;i<32;i++)n.setColorAt(i,s.setHex([U,W,U,W,X,W,X,w0][i%8]));t.add(n);const o=new Y(0,1,0),f=new Y,r=new Y,c=new Y,a=new $t;function p(i,u,m,v,x,y,F,E){f.set(u,m,v),r.set(x,y,F),c.subVectors(r,f),a.position.lerpVectors(f,r,.5),a.scale.set(E,c.length(),E),a.quaternion.setFromUnitVectors(o,c.normalize()),a.updateMatrix(),n.setMatrixAt(i,a.matrix)}return(i,u)=>{const m=i%2?1:-1,{x:v,y:x,z:y}=u.position,F=m*.159*j(u.rotation.y),E=m*.159*q(u.rotation.y);let z=i*8;for(const A of[-1,1])for(const h of[-1,1])p(z++,m*.47,.415+.102*A,y+.202*h,v-F,x+A*.081,y+E,.019);const L=.52;p(z++,m*.506,.638,y,m*.506*(1-L)+(v-F)*L,.638*(1-L)+(x-.044)*L,y+E*L,.031),p(z++,m*.506,.638,y,v-F,x-.044,y+E,.013),p(z++,v-F,x-.103,y+E,v-F,x+.103,y+E,.042),p(z,v-1.25*F,x,y+1.25*E,v-.39*F,x,y+.39*E,.074),i===3&&(n.instanceMatrix.needsUpdate=!0)}}function dt(t,e){const n=-48.256536*Z/180-e;t.material.userData.stripeCross.value.set(-q(n),j(n))}function Ho(t,e,n=15,s,o,f,r){const c=new z0,a=Jt();c.visible=!1,t.add(c);let p,i;const u=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):void 0;let m=1/0,v=1/0,x=0,y=0,F=0,E=-1,z,L,A=0,h=0;const _=new Y,R=new Y,P=new Y(0,1,0),g=new Y,l=new Y,k=new Dt,D=new Y,S=[0,0,0,0];function $(M,V,I,B,H=!1,T=1,N,n0,ue="stock"){if(c.visible=B&&M.active&&Math.hypot(V-M.e,I-M.s)<340,!c.visible||H||!M.dynamics?.frame||u?.matches?i?.clear():(i?.mesh.visible||at(M))&&(i??=_o(t,e)).update(M,ue==="missing"),!c.visible){m=1/0;return}p||(p=Uo(n,c,o,f,r),s?.(c));const{controller:Y0,wheels:M0,instruments:pe,repair:me,tape:ge,linkage:ft}=p,K=H?void 0:M.dynamics;p.soilLoad.value=1-Math.exp(-Math.max(0,M.travel)/140);const we=H&&n===16&&T>=3,V0=H&&!f?It(n,T,n0):ue;me&&(me.visible=V0==="maps"),ge&&(ge.visible=V0==="taped"),M0[3].extension.visible=V0==="stock"||V0==="taped";const be=Math.hypot(V-M.e,I-M.s)<12;if(L===N&&m===M.e&&v===M.s&&x===M.yaw&&y===M.speed&&F===M.roll&&Y0.rotation.z===-M.steer&&z===M.steering&&E===(K?.frame??0)){be&&pe(M,A,h,we);return}L=N,m=M.e,v=M.s,x=M.yaw,E=K?.frame??0,y=M.speed,F=M.roll,z=M.steering;let $0=0;if(K){$0=K.y;for(let G=0;G<M0.length;G++)S[G]=K.ground[G]}else for(let G=0;G<M0.length;G++){const O=M0[G],T0=Lt(M,O.x,O.forward);S[G]=e(T0.e,T0.s),$0+=S[G]*.25}const xe=K?K.nose*m0:(S[0]+S[1]-S[2]-S[3])*.5,ve=K?K.bank*D0*2:(S[1]+S[3]-S[0]-S[2])*.5;A=Math.round(Math.atan2(xe,m0)*180/Z),h=Math.round(Math.atan2(ve,D0*2)*180/Z),be&&pe(M,A,h,we),g.set(j(M.yaw),ve/(D0*2),q(M.yaw)).normalize(),l.set(-q(M.yaw),-xe/m0,j(M.yaw)).normalize(),P.crossVectors(l,g).normalize(),l.crossVectors(g,P),c.quaternion.setFromRotationMatrix(k.makeBasis(g,P,l)),c.position.set(M.e,$0,M.s),N&&(c.position.copy(N.position),c.quaternion.copy(N.rotation));for(let G=0;G<M0.length;G++){const O=M0[G],T0=(S[G]-$0+v0-g.y*O.x+l.y*O.forward)/P.y,H0=N||!K&&!H?0:$o(K?.loads[G]??1),ye=K?ko(K.loads[G],M.speed):0;let k0=N?v0:F0(.24,Te(.58,T0-H0-ye));const Me=O.pivot.rotation.y=Wt(M.steering,M.steer,O.x,G<2),K0=-(K?.wheels[G]??M.roll),U0=j(K0),N0=q(K0);if(O.spin.rotation.x=K0,O.patch.set(U0,-N0,H0),O.plane.set(0,U0,-N0,v0),!N&&(K||H)){const q0=M.e+g.x*O.x-l.x*O.forward+P.x*k0,A0=M.s+g.z*O.x-l.z*O.forward+P.z*k0,L0=.145,j0=D.set(e(q0-L0,A0)-e(q0+L0,A0),2*L0,e(q0,A0-L0)-e(q0,A0+L0)).normalize(),ke=j0.dot(g),B0=j0.dot(P),Pe=j0.dot(l);if(B0>.68){const Se=j(Me),Ce=q(Me),De=Se*ke-Ce*Pe,Fe=Ce*ke+Se*Pe,_e=qo(De),ht=j0.y*($0+g.y*O.x-l.y*O.forward+k0*P.y-e(q0,A0));k0=F0(.24,Te(.58,k0+(_e-H0-ye-ht)/B0)),O.plane.set(De,U0*B0+N0*Fe,-N0*B0+U0*Fe,_e)}}O.pivot.position.y=k0,ft(G,O.pivot)}Y0.rotation.z=-M.steer,Y0.rotation.x=K?-.276*K.lever:-M.speed*.078,_.set(-.432,0,.158).applyQuaternion(c.quaternion).add(c.position)}function d(){return R.set(-.354,1.427,.139).applyQuaternion(c.quaternion).add(c.position)}function w(M){!p||!c.visible||p.reflector.quaternion.copy(a.sync(c.quaternion,M))}function b(M){const V=p.wheels[3].pivot.position;R.set(V.x,V.y+.225,V.z+.22).applyQuaternion(c.quaternion).add(c.position);const I=M.az+Math.atan2(l.x,l.z),B=M.range*j(M.el),H=R.x+B*q(I),T=R.z+B*j(I),N=F0(e(H,T)+.15,R.y+M.range*q(M.el));return{x:H,y:N,z:T,heading:-I,pitch:Math.atan2(R.y-N,B),fov:50}}function C(){const M=p?.wheels[3].spin;if(!M||n!==17)return()=>{};const V=M.material.userData.stripeCross.value,I=V.clone();return dt(M,M.rotation.x),()=>{V.copy(I)}}return{root:c,update:$,seat:_,eye:d,dish:a,aim:w,rearView:b,registerHub:C,get rearPivot(){return p?.wheels[3].pivot},clearDust:()=>i?.clear(),get emitting(){return!!i?.mesh.visible}}}export{We as a,yo as b,Yo as c,To as d,Gt as e,vo as f,Io as g,Mo as p,Ho as r,Vo as w};
