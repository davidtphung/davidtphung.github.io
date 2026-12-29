import{W as ro}from"./three.module-CZxIu9l3.js";import{B as Z,y as Ct}from"./world-foil-gUq7g6Ee.js";import{G as ge,ad as io,a4 as yt,d5 as Z0,M as re,k as e0,at as co,a1 as Et,r as Dt,V as X,c as Y,t as lo,X as fo,ag as uo,u as po,d as i0,B as Pt,F as _0,Y as at,w as ho,aa as mo,f as V0,C as ke,g as st,a2 as vo,S as _t,O as go,ac as xo,v as Q0,b as rt,bf as bo,dq as wo,al as it,aH as ct,ay as lt,cM as qt,bh as yo,bj as Mo,e as It,bt as ko,d4 as ft,Q as q0,E as zo,D as So,H as Ro,d3 as jo,au as Ao,i as J0,T as Fo,cF as Co,P as Eo,K as Do,h as Po}from"./three.core-B3qQh21W.js";import{s as _o,a as qo}from"./flight11-vehicle-B835s77h.js";import{s as Io,b as To}from"./world-cabin-CtIUthfw.js";import{c as Lo}from"./world-expedition-BvCZKZza.js";import{b as No,d as $o,l as Bo,f as Wo}from"./world-contact-PpwZxYbN.js";import"./GLTFLoader-BQQqmgIx.js";import"./orbit-model-C6UOkEyZ.js";import"./orbit-CuZStdp-.js";import"./data-CdeGFrXx.js";import"./leo-context-DKXKZuLO.js";import"./clocks-BqSd7uwv.js";import"./history-qkMqbWqG.js";import"./history-images-DxLQmZaz.js";import"./data-pack-Dc0k9Jkr.js";import"./fflate.module-C6rg_abw.js";import"./earth-material-Ckp7jb3Z.js";const{PI:w0,sin:dt,cos:Tt,min:Lt,max:Nt,exp:Vo,sqrt:Uo,floor:ut}=Math;function Go(e){return e?Array.from({length:8},(r,v)=>{const p=v*w0/4,q=v%2===0?2.26:1.09;return[q*Tt(p),0,q*dt(p)]}):[[.01,0,0],[-3.82,0,-2.78],[2.78,0,-3.82],[3.82,0,2.78],[-2.78,0,3.82]]}function Oo(){let e=1391812;const r=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),v=128,p=new Float32Array(v*v).map(()=>r());function q(x,S,m){const t=(A,C)=>p[(C&m-1)*v+(A&m-1)],R=x*m,k=S*m,o=ut(R),s=ut(k),h=R-o,c=k-s;return(t(o,s)*(1-h)+t(o+1,s)*h)*(1-c)+(t(o,s+1)*(1-h)+t(o+1,s+1)*h)*c}const I=new Uint8Array(4*v*v);for(let x=0;x<v;x++)for(let S=0;S<v;S++){const m=S/v,t=x/v,R=4*(x*v+S),k=q(m,t,8)*.41+q(m,t,16)*.31+q(m,t,32)*.175+q(m,t,64)*.105,o=2*Math.hypot(m-.5,t-.5),s=Nt(0,.83-.98*o*o+(k-.5)*1.3);I[R]=255*k,I[R+1]=255*q(m,t,4),I[R+2]=255*r(),I[R+3]=Lt(255,255*(1-Vo(-s*1.93))*(1-Y.smoothstep(o,.74,.97)))}const b=new lo(I,v,v);return b.wrapS=b.wrapT=fo,b.generateMipmaps=!0,b.minFilter=uo,b.magFilter=po,b.needsUpdate=!0,b}const j0=`
uniform sampler2D roll;
uniform float age;
varying vec2 st;
varying float code;
`;function Ho(e,r,v,p,q,I){const b=Go(v),x=new ge,S=new ge;e.add(x),r.add(S);const m=new Z,t=v?.525:1.813;b.forEach(([d,z,D])=>{const L=a=>[d,a,D];v&&(m.rod(L(.19),L(1.49),.524,6578785,.291,18),m.rod(L(.051),L(.21),.569,3817534,.539,18)),m.rod(L(.019),L(-.023),t,2631210,t,24)}),m.bake(r,"INFERRED · nozzle throats",.49,.59);const R=Oo(),k={age:{value:0},roll:{value:R},dark:{value:p?1:0},bias:{value:I},level:{value:0}},o=v?22.2:53,s=new io(1.22,3.1,o,32,21,!0).translate(0,-.5*o,0),h=new Float32Array(b.flatMap(([d,z,D],L)=>[d,D,L+.5])),c=new yt;c.index=s.index;for(const d of["position","uv"])c.setAttribute(d,s.getAttribute(d));c.setAttribute("bell",new Z0(h,3)),c.instanceCount=b.length;const A=new re(c,new e0({uniforms:k,transparent:!0,depthWrite:!1,blending:Et,side:co,vertexShader:j0+`
   attribute vec3 bell;
   uniform float level;
   void main(){
    vec3 p=position;
    code=bell.z;
    float f=1.-uv.y;
    float phase=uv.x+.29*bell.z;
    st=vec2(phase,f);
    float swing=.043*sin(19.*age+code*41.+f*8.);
    float churn=texture2D(roll,vec2(phase*2.,f-age*.92+.27*code)).r;
    float turb=(1.+swing+f*.67*(churn-.5));
    p.xz=p.xz*`+(v?".43":"1.48")+`*turb+bell.xy;
    p.y*=1.+.11*sin(age*8.6+code*5.831);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:j0+`
   uniform float level;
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
    float throttle=smoothstep(-.04,.42,age);
    gl_FragColor=vec4(fire*gain*throttle*1.33,clamp(fade*(1.36-.42*f),0.,1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));A.frustumCulled=!1,A.renderOrder=2,S.add(A);const C=q?132:212,l=new Z0(new Float32Array(C*4),4),j=new Z0(new Float32Array(C*4),4),u=new yt,M=new Dt;u.index=M.index;for(const d of["position","uv"])u.setAttribute(d,M.getAttribute(d));u.setAttribute("center",l),u.setAttribute("puff",j),u.instanceCount=C;const _=new re(u,new e0({uniforms:k,depthWrite:!1,transparent:!0,vertexShader:j0+`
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
   }`,fragmentShader:j0+`
   uniform float dark,level;
   uniform vec3 bias;
   varying vec2 uvRaw;
   varying vec3 sampleAt,data;
   void main(){
    vec2 uv=st+vec2(.015*sin(12.*st.y+code+age),.015*cos(13.*st.x+code-age));
    float rho=length(st-.5);
    if(rho>.486)discard;
    vec4 cloud=texture2D(roll,uv);
    float a=cloud.a*data.x*(1.-smoothstep(.32,.485,rho));
    vec3 dir=normalize(cameraPosition-sampleAt);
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
   }`}));x.add(_),_.frustumCulled=!1,_.renderOrder=3;const P=(d,z)=>{const D=dt(d*94.83+z*273.95)*43758.545;return D-ut(D)},n=Array.from({length:C},(d,z)=>{const D=z<14?z*w0/7:w0*(z%2)+.91*(P(z,2)-.5),L=(14.8+P(z,0)*14.4)*(v?.68:1),a=.79+P(z,1)*.54;return{p:new X,d:0,r:0,a:D,flow:a,speed:L,turn:Xo(P(z,3)),brightness:.53+P(z,4)*.61,offset:z/(C-1)*4.37,opacity:0}}),i=new X;function f(d,z,D){if(!(!(x.visible=S.visible=d!==null)||d==null)){k.age.value=d,k.level.value=z;for(const a of n){const w=Nt(0,d+.643-a.offset),g=Lt(1,w*.844),y=a.speed*(Uo(1+w*1.87)-1)*1.29,F=a.flow*(1.43*w+1.05*w**1.26);a.p.set(y*Tt(a.a),F-2.37,y*dt(a.a)),a.r=(v?.69:1)*(7+9.8*w**.78)*a.flow,a.d=i.subVectors(D.position,a.p).lengthSq(),a.opacity=g*Math.min(.91,1.212-.089*w)*Math.min(1,1.48-.15*a.offset)}n.sort((a,w)=>w.d-a.d);for(let a=0;a<C;a++){const w=n[a];l.setXYZW(a,...w.p.toArray(),w.r),j.setXYZW(a,w.turn+(w.turn-w0)*.1*d,w.opacity,w.brightness,w.turn)}l.needsUpdate=j.needsUpdate=!0}}return{update:f,dispose(){R.dispose(),s.dispose(),M.dispose()}}}function Xo(e){return e*2*w0}const Ge=Math.PI/180,{sin:ve,cos:Pe,asin:Ko}=Math,Mt={lat:28.6,lon:-80.6};function Yo(e){if(!e)return{direction:new X(-.52,.72,.28).normalize(),solarAltitude:null,day:!0,source:"INFERRED · daytime study"};const r=Date.parse(e)/864e5-10957.5;if(!Number.isFinite(r))throw new RangeError("Invalid launch UTC");const v=Ge*(357.528+.9856003*r),p=Ge*(280.46+.9856474*r+1.915*ve(v)+.02*ve(2*v)),q=Ge*(23.439-4e-7*r),I=Ge*(280.46061837+360.98564736629*r+Mt.lon),b=Pe(p),x=ve(p)*Pe(q),S=ve(p)*ve(q),m=b*Pe(I)+x*ve(I),t=Ge*Mt.lat,R=new X(x*Pe(I)-b*ve(I),m*Pe(t)+S*ve(t),m*ve(t)-S*Pe(t)),k=Ko(R.y)/Ge;return{direction:R,solarAltitude:k,day:k>=0,source:"DERIVED · launch UTC"}}const c0=-5.96,$t=[[-95,-82],[-95,128]],I0=6.4,Bt=2.05,Zo=[[121.9,42.7,9.7],[123.9,58,8.3],[129.57,56.4,10.2],[127.4,47.1,10.7],[119.1,60.2,9.2],[119.7,38.2,9.3],[112,64,10.5],[113.4,28,10.1],[115.29,55.04,8.98],[114.7,60.34,9.85],[108.75,53.2,9.47],[107.3,57.8,11.6]],A0=.336;function s0(e,r){return[e*Pe(A0)-r*ve(A0),r*Pe(A0)+e*ve(A0)]}const kt=new X,Qo=new i0;function Jo(e,r,v=c0){e.updateMatrixWorld(!0);const p=e.matrixWorld.elements;return r.position.set(p[12],2*v-p[13],p[14]),kt.set(-p[8],p[9],-p[10]),r.up.set(p[4],-p[5],p[6]),r.lookAt(kt.add(r.position)),r.near=e.near,r.far=e.far,r.aspect=e.aspect,r.fov=e.fov,r.projectionMatrix.copy(e.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),r.updateMatrixWorld(!0),Qo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)}function Wt(e){return e.day&&e.direction.x<-.03?1:-1}function e1(e,r,v,p,q){const I=Wt(v),b=e.aspect,x=b<.78;e.clearViewOffset();const S=q;if(r==="shore"){const m=224+18*(1-S);e.position.set(I*m,c0+2.35+S*1.34,245-32*S),e.fov=p>65?x?53:45.5:x?39:33,e.lookAt(-4,p*(x?.149:.169),0)}else if(r==="grove"){const[m,t]=s0(126+2.1*(1-S),54.8-4.8*S);e.position.set(I*m,c0+2.09+.32*S,t);const R=Math.min(1,Math.max(0,(1.13-b)/.56)),k=Math.max(Math.tan((34.5+4.5*R)*Ge),.478/Math.max(b,.36));e.fov=2*Math.atan(k)/Ge,e.lookAt(0,p*(.38+.01*R),1.35+5.1*R),R>0&&I===-1&&v.day&&v.direction.z<-.01&&e.setViewOffset(b,1,.173*R*b,0,b,1)}else{const m=(p+19)*(x?1.87:1.64);e.position.set(m*ve(.19+.47*S),9+p*S*.38,m*Pe(.19+.47*S)),e.fov=x?56:53,e.lookAt(-4,p*(x?.411:.36),0)}e.updateProjectionMatrix(),e.updateMatrixWorld(!0)}const{sin:L0,cos:N0,PI:Vt}=Math,t1=2*Vt;function Ut(){let e=203548731;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function o1(){const e=document.createElement("canvas"),r=e.width=e.height=256,v=e.getContext("2d"),p=Ut();v.lineCap="round";function q(S,m,t,R,k,o,s=0){v.strokeStyle=o,v.lineWidth=k,v.beginPath(),v.moveTo(S,m),v.quadraticCurveTo((S+t)*.5+s,(R+m)*.5+Math.abs(s)*.47,t,R),v.stroke()}const I=["#746e44","#647338","#6b7432","#838749","#999649","#adb051"],b=(S,m,t,R,k,o)=>{q(S,m,t,R,o*.123,"#644625",k*9);for(let s=0;s<19;s++){const h=k+(s-9)*.117+.29*p(),c=o*(.26+.46*p()),A=t+L0(h)*c,C=R-N0(h)*c;q(t,R,A,C,2.18,s%3?"#525e26":"#646634",2*k);for(let l=0;l<17;l++){const j=h+1.52*(p()-.5),u=p()*.67*o,M=p()*.86+1;q(A,C,A+u*L0(j),C-u*N0(j),M,I[Math.floor(p()*6)],(p()-.5)*7)}}};q(122,r+2,130,52,8,"#554432",-11);for(const S of[-1,1])for(let m=0;m<6;m++){const t=236-26*m,R=123+3*p(),k=65-1.7*m+p()*16,o=R+S*k,s=t-33-p()*27;b(R,t,o,s,S*(.91+p()*.4),22+p()*13),b(R,t,R+S*k*.62,s-9,S*(.47+p()*.21),25+p()*8)}b(128,97,127,45,0,35);const x=new mo(e);return x.colorSpace=V0,x.anisotropy=2,x}function n1(e){const r=Ut(),v=[],p=[],q=[],I=[];function b(S,m,t,R){const k=e?4:6;for(let o=0;o<k;o++){const s=t+t1*(o+.28*r())/k,h=-.24+r()*1.3,c=m*(.42+.48*r()),A=c*(.57+.39*r()),C=L0(s),l=N0(s),j=Vt*(r()-.5),u=q.length/3,M=.54+.56*r(),_=.16+.53*r();for(let P=0;P<=2;P++)for(let n=0;n<=1;n++){const i=P*.5,f=c*i*(1.02-.15*h),d=(n-.5)*A*(.83+.17*P),z=d*N0(j),D=i*i*c*.39;q.push(S[0]+C*f+l*z,S[1]+c*h*i-D+d*L0(j),S[2]+l*f-C*z),p.push(n,i);const L=R*M*(.46+_*i);I.push(L,L*1.09,L*.77)}v.push(u,u+1,u+3,u,u+3,u+2,u+2,u+3,u+5,u+2,u+5,u+4)}}function x(S){const m=new Pt;m.setAttribute("position",new _0(q,3)),m.setAttribute("uv",new _0(p,2)),m.setAttribute("color",new _0(I,3)),m.setIndex(v),m.computeVertexNormals();const t=new at({map:o1(),side:ho,vertexColors:!0,roughness:.86,metalness:0,alphaTest:.52});t.onBeforeCompile=k=>{k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
    outgoingLight+=diffuseColor.rgb*(.042+.088*smoothstep(.13,.93,vMapUv.y));
    #include <opaque_fragment>`)};const R=new re(m,t);return R.name="INFERRED · pine foliage and scrub",R.castShadow=R.receiveShadow=!0,S.add(R),R}return{fork:b,bake:x}}const{sin:le,cos:qe}=Math,T0=c0+.24,zt=e=>-333-44*le(.016*e+.3)+52*le(.0041*e)-17*qe(.034*e)-6*le(e*.19+.9)-3.9*qe(.49*e+1.14)-91*Math.exp(-(((e-278)/103)**2));function pt(e,r=0){const v=Math.atan2(869.4399999999999*e**.43,434-276.32*qe(e*6.28));return[-3.5-608*e**1.43+r*qe(v),-41-434*e+44*le(e*6.28)-r*le(v)]}function a1(e,r){const[v,p]=pt(r,e*(39+1.52*qe(18*r))),q=Math.abs(e);return[v,-5.695+.76*Math.max(0,1-r*8)-.051*q-.414*q**5,p]}const s1=Array.from({length:145},(e,r)=>pt(r/144));function r1(e,r){const v=Math.abs(e);return v<161||v>456||r<-39||r>400?0:Math.min(1,(v-161)/23,(456-v)/83,(r+39)/93,(400-r)/123)}function x0(e,r){if(e<-697||e>-38||r<-544||r>-40)return 0;let v=39**2;for(const[p,q]of s1)v=Math.min(v,(p-e)**2+(q-r)**2);return Math.min(1,(39-Math.sqrt(v))/10)}function i1(e,r){let v=12061967;const p=()=>(v=Math.imul(1664525,v)+1013904223>>>0,v/4294967296),q=6316852,I=7369536,b=3754285,x=r?570:860,S=R=>{const k=2*R-1;return k*(1560+2810*k*k)},m=[[-17,-.63],[-7,-.34],[0,-.092],[8,-.061],[34,-.034],[114,-.087],[326,-.056],[920,-.064],[4300,-.081]];for(let R=1;R<m.length;R++){const[k,o]=m[R-1],[s,h]=m[R];e.patch(1,x,(c,A)=>{const C=S(A),l=zt(C)-k-(s-k)*c;return[l,T0+o+(h-o)*c+.021*le(C*.066+l*.037),C]},R<3?8422209:R===4?6714176:5595703,(c,A)=>.91+.15*le(42*A)+p()*.13)}for(const R of[-1,1])e.patch(7,100,(k,o)=>a1(R*k,o),I,(k,o)=>.75+.2*le(k*17)+.1*qe(24*o));for(let R=0;R<35;R++){const k=R%5===0?1:-1,o=k>0?-820+105*R%1590:-1290+79*R;if(k>0&&Math.abs(o)<325)continue;const s=k*(176+145*p()),h=16+p()*38,c=116+p()*206,A=p()*19;e.patch(6,36,(C,l)=>{const j=l*2-1,u=C*2-1,M=j*j+u*u,_=s+h*u+25*le(A+j*2)+9*qe(5*j+A*2)+5.8*le(j*14),P=o+j*c,n=Math.max(x0(_,P),r1(_,P));return[_,T0+.054-.55*M*M+.052*le(27*l+A+u*4)+.037*qe(18*C+5*j)-.88*n,P]},R%3?q:I,(C,l)=>.99+.27*le(12*C+6*l+A)+p()*.17)}const t=(R,k,o,s)=>{const h=o*(.62+p()*.73),c=o*(.57+p()*.9),A=p()*8,C=[-.25,.38,.82,.98],l=[.81,1,.65,.04];e.patch(6,3,(j,u)=>{const M=j*6.283185307+A+.27*u,_=l[u*3]*(.87+p()*.29);return[R+h*_*le(M),T0+C[u*3]*o*(.92+p()*.15),k+c*_*qe(M)]},s,(j,u)=>.24+.69*u+.15*p(),!0)};for(let R=0;R<(r?165:291);R++){const k=-1510+2820*p(),o=25+p()**1.35*539,s=zt(k)-o;if(s>-940&&s<-391&&k<-254&&k>-762||s>-551&&k>-504&&k<-227||k>-62&&k<365&&s>-426)continue;const h=2.2+6.4*p();for(let c=0;c<6;c++)t(s+29*p(),k+24*p(),h*(.56+.68*p()),c%3?b:4806194)}for(let R=0;R<(r?177:310);R++){const k=R%2?-1:1,o=293+1476*p(),s=(p()>.5?1:-1)*(94+p()*24);for(let h=0;h<3;h++)t(s+(p()-.5)*6,k*o+p()*17,1.87+p()*5.3,h%2?b:6449463)}}const{sin:Fe,cos:Je,PI:Gt}=Math,Ne=2*Gt;function v0(e){let r=e;return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}const St=e=>144+2.9*Fe(e*.035)-.88*Je(e*.19)+.35*Fe(e*.87),Re=T0,et=4935990,F0=6844994,Rt=9344588,C0=7888965,Ot=(e,r,v,p)=>[e[0]+r,e[1]+v,e[2]+p],U=(e,r,v,p)=>Ot(e,r*Fe(v),p,r*Je(v));function c1(e){const r=Ct();e.onBeforeCompile=v=>{v.uniforms.vegetation={value:r},v.vertexShader=`varying vec3 groundPoint;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPoint=position;`),v.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D vegetation;varying vec3 groundPoint;
`+v.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   `)},e.customProgramCacheKey=()=>"cape-wetland-v1"}function l1(e,r,v){const p=v0(19590721),q=(l,j)=>l+(j-l)*p(),I=new Z,b=new Z,x=new Z;I.box([0,Re-.22,0],[272,.42,5200],6448963),i1(I,v);for(const l of[-1,1]){const j=(u,M)=>183+Fe(M*.012)*13+Je(M*.016)*7+35*Je(M*.0031)+u;for(const u of[-1,1])I.patch(3,184,(M,_)=>{const P=l*(165+_*1585),n=(j(0,P)-134)*Y.smoothstep(_,0,.12);return[u*(133+M*n),Re-.06-.039*M-.302*M**6+.076*Fe(_*55+M*22),P]},7829569,(M,_)=>.65+M*.16+.16*Fe(M*8-_*11))}for(const l of[-1,1]){const j=(M,_,P)=>[(St(_)+M)*l,Re+P,_],u=[[-13,-.016,6907455],[-4,.05,7826503],[-2,.21,7828290],[-1.16,.17,8548939],[0,-.18,7497034],[1.2,-.37,5986873],[3.8,-.62,4741433]];for(let M=1;M<u.length;M++){const[_,P]=u[M-1],[n,i,f]=u[M];I.patch(1,640,(d,z)=>j(_+d*(n-_),(z-.5)*1140,P+d*(i-P)+.039*Fe(z*1201)),f,()=>.78+p()*.3)}for(let M=0;M<164;M++){const _=M*6.4-490;if(Math.abs(_)<59||l===r&&_>57&&_<113||l===1&&Math.abs(_)>340)continue;const P=(p()*26+104)*l,n=q(.53,3.15);x0(P,_)||M%3===1&&Math.abs(_)<140||I.ball([P,Re-.38,_],[n*1.87,n,n*1.54],M%3?4478508:5529394,5)}}const S=I.bake(e,"INFERRED · dunes and low coastal scrub",.015,.97);S.castShadow=!1,S.material.flatShading=!0,c1(S.material);const m=v0(19711217);for(const l of[-1,1]){for(let j=0;j<1120;j++){const u=m()*500-246,M=(m()*32+99)*l;if(x0(M,u)||l===r&&u>65&&u<109&&M*l<125||l===-1&&(Math.abs(u+82)<12||Math.abs(u-128)<12))continue;const _=[M,Re,u],P=m(),n=(.41+P*P*2.2)*(u>20&&u<70?.54:1),i=m()*6.28;b.patch(6,3,(f,d)=>U(_,(.12+1-d*d)*n*(.78+.25*Fe(i+f*Ne*2+d*2.66)),f*Ne,(.94*d-.16)*n),j%3?4675116:7239228,(f,d)=>.26+.55*d+m()*.43,!0)}for(let j=0;j<(v?190:362);j++){const u=(m()-.5)*244,M=(St(u)-m()*1.68+.1)*l;for(let _=0;_<6&&!x0(M,u);_++){const P=[M+m()-.5,Re-.15,u+m()-.5],n=.35+m()*.94,i=m()*Ne;b.patch(1,2,(f,d)=>U(U(P,.023*(1-d)*(f-.5),i,0),.24*d*d,i+1.57,n*d),_%2?8419399:9535298,(f,d)=>.55+.64*d)}}}const t=v0(19680927);for(let l=0;l<(v?640:1380);l++){const j=t()**1.53,[u,M]=s0(129-j*24,39+t()*23),_=r*u,P=l%7===0?10125379:l%3===0?7764024:5989166,n=(.055+.21*t()**1.7)*(1+.45*Je(_*2.3+M*1.73));for(let i=0;i<5;i++){const f=[_+t()*.36,Re-.044,M+t()*.38],d=t()*Ne,z=n*(.6+t()*.93),D=.016+t()*.047;b.patch(1,2,(L,a)=>U(U(f,.72*z*a*a,d,z*a),(L-.5)*D*(1.13-a),d+1.57,.022*L),P,(L,a)=>.36+.66*a)}}const R=b.bake(e,"INFERRED · wetland fringe",0,.97);R.material.flatShading=!0;const k=n1(v),o=v0(111869),s=v0(20080721),h=(l,j,u,M)=>{const _=o()*Ne,P=()=>o()<.33?et:o()<.75?F0:Rt;for(let n=0;n<(v?8:12);n++){const i=_+n*2.41,f=j*(.23+o()*.77),d=U(l,f,i,o()*.69-.23),z=U(l,.44*f,i+.21,.07);x.rod(l,z,.024*u,C0,.014*u,5),x.rod(z,d,.014*u,C0,.006*u,4);const D=.41+.43*s();n%4!==2&&k.fork(d,j*D,i,1.24);const L=P();for(let a=0;a<(v?5:7);a++){const w=M+a*2.75+i,g=j*(.273+o()*.29),y=.12+o()*.45,F=.59+.45*o();x.patch(1,2,(N,B)=>U(U(d,g*(B-.21),w,B*y*g-.22*B*B),(N-.5)*g*(1.08-B*B)*.088,w+1.57,.026*(N-.5)),L,(N,B)=>F*(.7+.39*B))}}},c=(l,j,u,M)=>{const _=[l,Re-.27,j],P=o()*Ne,n=U(_,.38,P,.53*u),i=U(n,.25,P-.25,u*.47),f=o()>.67?4798508:5850677;x.rod(_,n,.027*u,f,.017*u,8),x.rod(n,i,.017*u,f,.045,6);const d=M?8:5;for(let z=0;z<d;z++){const D=z*2.4+P,L=z/d,a=U(n,.25*L,P-.25,u*.38*L),w=U(a,(.13+.065*o())*u,D,.111*u),g=U(w,.079*u,D+.17,.081*u);if(x.rod(a,w,.011*u,f,.049,5),x.rod(w,g,.05,f,.013,4),M){const y=U(w,.19*u,D-.83,.052*u);x.rod(w,y,.035,f,.01,4),h(y,u*.14,.89,D+.3),h(g,.125*u,1,D)}else{const y=.077+.051*o();x.ball(g,[u*y,u*.066,u*y],z%2?et:F0,5);const F=U(w,.083*u,D+.83,u*.072);x.rod(w,F,.038,f,.007,4),x.ball(F,[u*.124,u*.046,u*.111],z%2?F0:et,5)}}if(M){for(let z=0;z<9;z++){const D=z*2.421,L=.041+.44*s(),a=U(_,L*.71,P,L*u),w=U(a,.27+.21*s(),D,.18),g=U(w,.15+.47*s(),D+.26,.06+s()*.26);x.rod(a,w,.064,f,.048,6),x.rod(w,g,.048,f,.011,6),z%3===1&&x.rod(w,U(w,.35,D-.9,.16),.029,C0,.009,5)}for(let z=0;z<44;z++){const D=z*2.398,L=.011+o()*.48,a=U(U(_,L*.71,P,L*u),(.027-.018*L)*u,D,0);x.patch(1,2,(w,g)=>U(Ot(a,.022*Fe(2.8*g+z),u*.092*g,.018*Je(g*5+D)),(w-.5)*.094,D+1.57,.021*Je(w*4.2)),z%3?6507320:4469806)}}},A=(l,j,u)=>{const M=[l,Re-.1,j];for(let _=0;_<16;_++){const P=_*2.399,n=o()*.84+.27,i=U(M,u*n*.65,P,u*(1.08-.46*n));x.rod(M,i,.014*u,C0,.009*u,4);for(let f=-4;f<=4;f++){const d=P+f*.158,z=u*(.55-.011*f*f);x.patch(1,2,(D,L)=>U(U(i,z*L,d,L*z*(1-n)-.24*L*L*u),(D-.5)*(.029+L*(1-L)*.24)*u,d+.5*Gt,.03*u*Fe(f)),(_+f)%3?F0:Rt,(D,L)=>.57+.5*L)}}};for(const[l,j,u]of Zo){const[M,_]=s0(l,j);c(r*M,_,u,!0)}for(const[l,j,u]of[[124,55.7,1.33],[122.1,44.8,1.8],[123.6,46.2,1.2],[123.1,61.6,1.48],[120,53.45,1.3],[112,62,1.4],[118.2,37.7,1.09],[118.7,45.1,1.22],[122.7,52.31,1.19],[118.5,51.53,1.47],[118.3,52.8,1.23],[117.4,54,1.15],[117,51.32,1.51],[117,49.9,1.21],[117.5,49.6,.85],[122,46,1.12]]){const[M,_]=s0(l,j);A(M*r,_,u)}for(let l=0;l<90;l++){const j=l%3?r:-r,u=o()*504-244;if(Math.abs(u)<94||Math.abs(u-125)<41||j===-1&&Math.abs(u)<90)continue;const M=j*(96+o()*40);x0(M,u)||c(M,u,4+o()*9,!1)}for(let l=0;l<(v?336:578);l++){const j=s()*50+24,u=107+24*s();if(Math.abs(j-51)<3&&u>118)continue;const[M,_]=s0(u,j),P=r*M,n=.34+1.02*s()**2;for(let i=0;i<3;i++){const f=U([P,Re-.09,_],n*s()*.75,Ne*s(),i*n*.21);k.fork(f,n*.82,s()*Ne,.82+s()*.48)}}k.bake(e);const C=x.bake(e,"INFERRED · coastal pines and palmetto fans",0,.87);return C.material.flatShading=!1,{soil:S,shrubs:R,canopy:C}}const De=9869456,$e=5395284,ee=14999497,J=13092284,H=8818835,Be=3356986,jt=10634028,At=4804405,f1=14985800,{sin:d1}=Math;function o0(e){const r=d1(94.117*e)*43758.545;return r-Math.floor(r)}function u1(e,r,v,p,q,I){const b=(o,s,h,c,A,C,l)=>e.box([o,s,h],[c,A,C],l),x=(o,s,h=0)=>{const[c,A]=pt(s,o);return[c,-4.89+h-.76*Math.min(1,s*8),A]},S=(o,s,h,c)=>{r.patch(1,92,(A,C)=>x(o+(s-o)*A,C,h),c,(A,C)=>.92+.09*o0(197*C))};S(-24,24,-.048,De),S(-7.8,7.8,-.029,At);for(const o of[-1,1]){S(o*8,o*20,0,11840929);for(const s of[8,20])S(o*s,o*(s+.46),.027,J);for(const s of[10,13,16,19])S(o*s,o*(s+.924),.01,9999496);for(let s=0;s<41;s++){const h=x(21.5*o,(s+.4)/41,.391);e.box(h,[.17,.86,.17],ee),p&&s%3===0&&v.box([h[0],h[1]+.47,h[2]],[.28,.15,.28],16426335)}}for(const o of[-1,1]){const s=o<0?-80:82,h=(c,A,C)=>[s*(1-A*.32),-5.602+.71*A+C,c+o*5];for(const[c,A,C,l]of[[-4,4,0,$e],[-3.51,-3.39,.036,ee],[3.4,3.53,.036,ee]])r.patch(1,1,(j,u)=>h((A-c)*j+c,u,C),l);for(let c=0;c<9;c++){const A=h(0,c/9,.049);r.box(A,[1.36,.029,.09],ee)}r.box([0,-5.615,o*105],[166,.103,5],$e);for(const c of[-1,1])r.box([0,-5.536,o*105+c*2.2],[166,.025,.116],J);r.box([o*36,-5.65,o*71],[6,.151,62],$e);for(const c of[-32,36]){const A=o*57,C=(l,j)=>[A+l*(1-(j+5.6)*.042),j,c];for(const l of[-1,1])e.rod(C(l,-5.6),C(l,14),.075,H,.052,6);for(let l=0;l<13;l++){const j=-5.53+l*1.48;e.rod(C(l%2===0?-1:1,j),C(l%2===0?1:-1,j+1.48),.043,H,.043,5),l%2===0&&e.rod(C(-1,j),C(1,j),.047,jt,.047,5)}b(A,13.6,c,3.1,.136,1.6,Be);for(let l=-2;l<=2;l++)for(let j=0;j<2;j++){b(A+l*.562,13.93+j*.54,c,.5,.5,.4,H);const u=[A+l*.562,13.93+j*.54,c-Math.sign(c)*.213];p?v.box(u,[.402,.402,.02],16767903):e.box(u,[.402,.402,.02],ee)}}}for(let o=0;o<3;o++){const s=-39+19*o,h=61+o%2*3,c=13.63,A=4.46-o*.29,C=14.66,l=-5.64+A;b(s,-5.614,h,c+4,.238,C+5.25,De),b(s,-5.726+A*.5,h,c,A,C,11513510),b(s,l,h,c+.72,.4,C+.72,ee),b(s,l-.38,h,c+.27,.39,C+.27,Be);for(const j of[-1,1]){const u=s+j*c*.5;b(u,l+.29,h,.21,.41,C+.64,J),b(u,l-.94,h,.18,.91,C*.79,4281191);for(let M=-3;M<=3;M++)b(u+j*.038,l-.945,h+M*C*.115,.118,.916,.125,ee);for(const M of[-1,1])e.rod([u,-5.493,h+M*C*.47],[u,l+.4,h+M*C*.47],.111,H,.1,6);for(const M of[-4.57,.08,4.4]){const _=h+j*C*.505;b(s+M,l-A*.461,_,3.6,A*.812,.25,H);for(let P=-6;P<=6;P++)b(s+M+.243*P,l-A*.459,_+j*.139,.052,A*.71,.05,De);b(s+M,l-.34,_+j*.285,3.98,.16,.67,ee),p&&v.box([s+M,l-.45,_+j*.415],[.792,.085,.122],ee)}}for(let j=0;j<3;j++){const u=s+2.79*j-3.2;b(u,l+.91,h-.84,2.2,1.75,4.19,H);for(let M=0;M<5;M++)b(u,l+.591+M*.211,h+1.249,1.86,.089,.067,Be);e.rod([u,l+.51,h-1.27],[u,l+2.47,h-1.27],.53,p1(j),.53,9),e.rod([u,l+2.04,h-1.27],[u,l+2.63,h-1.27],.69,De,.77,9)}}for(const o of[-1,1]){const s=75.3+o*.236;e.rod([-74,-1.8,s],[21,-1.8,s],.226,o<0?H:J,.226,8);for(let h=0;h<17;h++){const c=-73+h*5.73;b(c,-3.56,s,.145,4.38,.172,H),b(c,-2.14,s,.423,.172,.89,jt)}}for(const o of[-1,1]){for(const s of[141,226,361,462,705])if(r.box([0,-5.636,o*s],[161,.164,4.8],$e),p)for(let h=0;h<23;h++)v.box([-77+h*6.8,-5.29,o*(s+.93)],[.285,.58,.285],f1);for(let s=0;s<5;s++){const h=17+s*12,c=159*o;e.rod([h,-5.63,c],[h,-1+s%2,c],4.2,J,4.2,q?12:24),e.rod([h,-1.3+s%2,c],[h,-.89+s%2,c],4.31,H,4.33,q?12:24),e.rod([h,-.88+s%2,c],[h,.016+s%2,c],4.31,ee,.85,q?12:24),b(h,-3,c+4.19,.767,6.74,.12,H),b(h,-4.6,c-6,3.48,1.59,2.46,H)}}if(!I)return;r.box([-662,-6.175,-518],[338,.99,324],4937270);for(const o of[-1,1]){for(const s of[-1,1])r.box([-657+149*s,-5.568,-498+67*o],[7,.17,146],$e),r.box([-657+73*s,-5.568,-498+139*o],[156,.17,7],$e);r.box([-862,-5.556,-501+194*o],[682,.241,7],$e),r.box([-834,-5.589,-481+193*o],[599,.18,1.84],J)}r.box([-817,-5.582,-491],[8,.229,992],$e),r.box([-681,-5.611,-489],[249,.258,260],De);const m=-683,t=-495;b(m,47,t,111,105.4,115,9604740);for(const o of[-1,1]){for(const s of[-1,1]){const h=t+29*s;b(m+56*o,54,h,5,120,16,J),b(m+56*o,47,h-19,5,105.2,24,Be),b(m+58.59*o,48,h-19,.48,104.75,20,6776934);for(let c=0;c<17;c++)b(m+58.91*o,5+c*5.79,h-19,.11,.47,20,J)}b(m,53,t+56*o,119,118,12,J);for(let s=0;s<32;s++)b(m+s*3.73-58,48,t+62*o,.671,105,.328,De)}b(m,107,t,117,12,123,ee),b(m,18,t+97,86,47,86,H),b(m,41,t+99,88,1,83,J);for(let o=0;o<9;o++)b(m-48+12*o,114.8,t-37,9,4,38,H);for(const o of[-1,1]){b(m+42.5*o,18,t+101,1.44,45.8,82,J),b(m+42.9*o,35.8,t+101,1.3,3.84,74,Be);for(let s=0;s<15;s++){const h=t+62.1+s*5.41;b(m+43.68*o,18,h,.97,47.6,.72,ee),s%3===1&&b(m+42.7*o,2,h,2.6,14,5.11,H),p&&s%2===1&&v.box([m+43.71*o,35.31,h],[.6,1.44,3.25],ee)}for(const s of[3.8,32.4,40.36])b(m+43.47*o,s,t+99,.62,1.56,81,H);for(const s of[-1,1])b(m+40*o,114,t+52*s,3.1,4.23,3.1,Be),e.rod([m+40*o,113,t+52*s],[m+40*o,127,t+52*s],.55,H,.19,5),p&&v.box([m+40*o,127,t+52*s],[.82,1.17,.82],16728624)}for(let o=0;o<13;o++){const s=m-38.4+o*6.4;if(b(s,18,t+140,.95,47.2,2.11,J),o%2===1){b(s,42.2,t+101,2.93,1.92,71,H);for(let h=0;h<3;h++)b(s,43.2,t+73+h*23,2.72,.24,19,ee)}}b(m,7,t+140,82,3.7,1.01,Be);const R=m-81,k=t+116;r.box([R,-5.502,k],[65,.28,101],De),b(R,5.51,k,33,22,75,J);for(const o of[-1,1])for(let s=0;s<4;s++){const h=-1.81+5.1*s;if(b(R,h,k+o*37.54,27.92,2,.44,3490897),b(R+16.5*o,h,k,.51,2,71,3490897),p)for(let c=0;c<12;c++)o0(c+91*s)>.47&&v.box([R+o*16.78,h,k-34+6*c],[.17,1.67,3.5],16764810)}b(R+31,2.17,k,33,4.6,4.26,H),b(R+31,4.8,k,34,.88,5.1,J),b(R,16.64,k,35.16,.76,77,ee);for(let o=0;o<5;o++)b(R+3.84,18.46,k-27+11*o,11,3.5,6.35,H);for(let o=0;o<13;o++){const s=-884-o%4*72,h=-665+93*Math.floor(o/4),c=34+o0(o)*17,A=27+o0(o+1)*39,C=6+14*o0(o+14);if(r.box([s,-5.55,h],[67,.18,78],De),b(s,C/2-5.61,h,c,C,A,o%3?H:De),b(s,C-5.35,h,c+1,.85,A+1,J),b(s,C-3,h+A*.17,17,4.16,6,H),b(s,C-8,h+A*.5,c-5,2.17,.7,Be),o%4===3){for(let l=0;l<4;l++)e.rod([s+31,-5.62,h+7*l],[s+31,C+10+3*l,h+7*l],2.28,H,1.83,7);b(s+30,C-1,h+11,5.62,1.3,31,J)}}for(let o=0;o<24;o++){const s=m+66+o0(o+393)*35,h=t-100+9*o;b(s,-4.835,h,6,1.81,2.63,o%2?ee:At)}}function p1(e){return e===1?J:H}const{sin:E0,cos:tt,PI:h1}=Math,ye=11813664,je=15706934,ue=7897991,We=3159616,Ve=13554125,Ae=5463397,m1=()=>Ct();function _e(e,r){const v=e.onBeforeCompile,p=e.customProgramCacheKey(),q=m1(),I=r==="tank",b=r==="deck",x=r==="tarmac";return e.onBeforeCompile=(S,m)=>{v.call(e,S,m),S.uniforms.padSurface={value:q},S.vertexShader=`varying vec3 localPos,baseNormal;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;baseNormal=normal;`),S.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D padSurface;varying vec3 localPos,baseNormal;
`+S.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 n0=abs(baseNormal);
   vec2 tile=n0.y>max(n0.x,n0.z)?localPos.xz:(n0.x>n0.z?localPos.zy:localPos.xy);
   vec4 raw=texture2D(padSurface,tile*`+(x?".043":I?".117":".85")+`);
   vec4 micro=texture2D(padSurface,tile*`+(x?"2.1":"9.6")+`);
   vec2 slope=(raw.rg-.5)*`+(x?".42":b?".2":".074")+`+(micro.rg-.5)*.083;
   vec3 tangent=vec3(0.);
   if(n0.y>max(n0.x,n0.z))tangent=vec3(slope.x,0.,slope.y);
   else tangent=n0.x>n0.z?vec3(0.,slope.y,slope.x):vec3(slope,0.);
   normal=normalize(normal+normalMatrix*tangent);
   float coverage=clamp((raw.b-.48)*.9+(micro.b-.5)*.38+.44,0.,1.);
   float dirtRate=smoothstep(.72,.94,coverage);
   float paintMask=smoothstep(.04,.18,diffuseColor.r-diffuseColor.b);
   float baseLum=dot(diffuseColor.rgb,vec3(.299,.587,.114));
   float bare=(1.-smoothstep(.4,.55,baseLum))*smoothstep(.051,.17,baseLum)*(1.-paintMask);
   `+(x?`
    diffuseColor.rgb*=.64+.68*coverage;
    // Integrate each painted stripe across the projected pixel footprint.
    // Long thin meshes scintillate at the low grazing angle in the trees.
    float x=localPos.x,z=localPos.z;
    float lane=min(abs(x+84.),min(abs(x+78.),abs(x-82.)));
    float px=max(.0001,fwidth(x)),pz=max(.0001,fwidth(z));
    float edge=abs(lane-1.82);
    float paint=clamp((.054+.5*px-edge)/px,0.,min(1.,.108/px));
    float center=clamp((.056+.5*px-lane)/px,0.,min(1.,.112/px));
    float along=abs(mod(z+3.4,6.8)-3.4);
    float stroke=clamp((1.305+.5*pz-along)/pz,0.,min(1.,2.61/pz));
    stroke=mix(stroke,.384,smoothstep(3.2,8.,pz))*(1.-smoothstep(186.,192.,abs(z)));
    float road=(1.-smoothstep(.001,.005,abs(localPos.y+5.68)))*step(.95,n0.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.54,.49),paint*road*.79);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.451,.243),center*stroke*road*.86);
    roughnessFactor=.78+.19*micro.a;
    metalnessFactor=0.;
   `:`
    diffuseColor.rgb*=mix(1.01,.95,coverage);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.064,.039),.31*dirtRate);
    roughnessFactor=clamp(roughnessFactor+.22*(coverage-.41)+.17*dirtRate-.093*bare,.22,.95);
    metalnessFactor=mix(.032,`+(I?".32":".68")+`,bare*(1.-dirtRate));
   `)+`
  `)},e.customProgramCacheKey=()=>p+"-cape-"+r,e}function v1(e,r,v,p,q,I,b,x,S=!0){const m=new Z,t=new Z,R=new Z,k=new Z,o=new Z,s=new Z,h=n=>{const i=E0(127.1*n+47.51)*43758.5453123;return i-Math.floor(i)},c=p-2.46;function A(n,i,f){R.box(n,i,f)}A([-4,-5.46,0],[149,1,96],10394256);for(const n of[-84,-78,82])A([n,-5.73,0],[4,.1,3400],5658711);for(const n of[-1,1]){for(let i=0;i<11;i++){const f=n*(20+i*4.56),d=i%3?8882569:9079947;for(let z=0;z<14;z++){const D=5.97*z-41.7;A([f,-4.968,D],[4.516,.038,5.93],(z+i)%5?d:8421759)}}for(const i of[-1,1]){A([n*42,-4.925,5.4*i],[46,.06,.16],14466414);for(let f=0;f<55;f++)A([n*(19.8+f*.861),-4.888,5.14*i],[.43,.045,.48],f%2?2961458:16235057)}}for(let n=0;n<8;n++){const i=.048+.16*n;t.box([-4,-3.74+i,0],[32.15,.024,27.2],n%3?ue:Ae)}for(const n of[-1,1]){for(let i=0;i<17;i++){const f=i*1.87-19;t.box([f,-1.3,n*13.54],[1.67,1.91,.07],i%3===0?6319472:4805726);for(const d of[-1,1])t.rod([f+d*.79,-2.25,n*13.6],[f+d*.79,-.35,n*13.6],.026,ue);t.rod([f-.79,-.34,n*13.62],[f+.79,-2.25,n*13.62],.072,ue),t.box([f,-.46,n*13.73],[.39,.16,.19],Ve),x&&o.ball([f,-.51,n*13.91],[.21,.11,.14],16763001,5)}for(let i=0;i<6;i++){const f=-2.66-.23*i;t.rod([-18,f,13.79*n],[9.6,f,13.79*n],.104,i%3===1?12568773:9476768);for(let d=0;d<10;d++)t.rod([-17+2.74*d,f,13.79*n],[-16.85+2.74*d,f,13.79*n],.156,We,.156,6)}for(let i=0;i<34;i++)t.box([-19.4+i*.93,.463,n*13.24],[.05,1,.06],je);for(const i of[.45,.94])t.box([-4,i,n*13.24],[31.23,.048,.048],je)}const C=Math.ceil((p+10)/6);for(let n=0;n<C;n++){const i=n*6;for(let f=0;f<4;f++){const d=f%2===0?1:-1,z=(D,L,a)=>f<2?[-13+D,i+L,3.26*d+a*d]:[-13+3.26*d+a*d,i+L,D];for(const D of[-2.65,-1.224,1.223,2.65])t.rod(z(D,0,0),z(D,1.19,0),.039,je);for(const D of[-1,1])t.box(z(3.03*D,.186,0),[.42,.44,.42],ye),t.rod(z(3.05*D,.218,0),z(2.44*D,.33,.014),.053,ue);t.rod(z(-3,.18,0),z(3,.18,0),.09,ye),x&&(n%2===0||n===C-1)&&o.box(z(0,.46,.11),[.65,.074,.24],16765573)}for(const f of[-2.46,2.46])for(let d=0;d<2;d++)t.box([-13+f+.43*d,i+2.84,0],[.31,5.7,1.28],d?7437691:10394766);for(let f=0;f<(b?3:6);f++)t.box([-13.8+f*.29,i+3,-2],[.071,6,.22],f%2?Ae:ue);if(n%2===0)for(const f of[-1,1])t.box([-13,i+2.65,f*3.074],[6,.31,.25],ye)}const l=C*6;for(const n of[-1,1]){for(const i of[l+1.4,l+2.8])t.box([-10,i,1.14*n],[21,.17,.13],ye);for(let i=0;i<15;i++){const f=-20+i*1.333;t.rod([f,l+1.46,n*1.14],[f+1.33,l+2.78,n*1.14],.055,ye),t.rod([f,l+2.78,n*1.14],[f+1.33,l+1.46,n*1.14],.049,ye)}t.rod([-13,l,n*2],[-13,l+1.56,n*.95],.61,Ae),t.rod([-13,l+7.64,0],[.03,l+2.82,n*1.14],.039,We),t.rod([-13,l+7.64,0],[-20,l+2.82,n*1.14],.035,We)}t.rod([-13,l+.9,0],[-13,l+9,0],.24,ye,.05),t.box([-18.4,l+1,0],[3.1,2.6,3.4],ye),t.box([-17.82,l+1.64,0],[2,.95,3.54],2502960);for(const[n,i]of $t){const f=(d,z,D)=>[n+z*tt(d),D,i+z*E0(d)];A([n,-5.56,i],[17,.38,18],8815742);for(let d=0;d<12;d++){const z=D0*d/12,D=D0*(d+1)/12;t.rod(f(z,5.26,-5.43),f(z,5.26,1.12),.216,Ve,.19,8),t.rod(f(z,5.26,-5.12),f(D,5.26,-1.22),.079,Ae,.079,5),t.rod(f(z,5.26,-1.22),f(D,5.26,-5.12),.071,Ae,.071,5),t.rod(f(z,5.26,-5.42),f(z,5.26,-4.9),.36,ue,.36,8),t.rod(f(z,2.06,8.15),f(z,2.06,9.32),.035,We,.035,5),t.rod(f(z,2.06,9.27),f(D,2.06,9.27),.036,je,.036,5)}for(const d of[-2.32,0,2.32]){const z=Math.sqrt(I0**2-d*d);t.patch(36,1,(D,L)=>f(D*D0,z+.05,Bt+d+.105*L),9212822,void 0,!0)}t.rod([n,8.13,i],[n,8.4,i],2.18,ue,2.18,17),t.rod([n,8.4,i],[n,9.98,i],.224,Ve,.224,9),t.tube([[n-2,8.34,i],[n-5.1,6.58,i],[n-6.65,2,i],[n-6.71,-4,i],[n-5,-4.7,i]],.134,Ae,6,15);for(const d of[-1,1]){const z=(D,L)=>[n+(-29-n)*D,L,i+.58*d];t.rod(z(0,-4.38),z(1,-4.38),.195,13750465,.195,7),t.rod(z(1,-4.38),[-29,-4.38,0],.195,13750465,.195,7);for(let D=1;D<10;D++)t.box(z(D/10,-5.04),[.38,1.16,.67],ue)}}u1(t,R,o,x,b,S);for(const n of[-1,1])for(let i=0;i<13;i++)for(let f=0;f<4;f++){const d=(n+1)*50+f+4*i;if(h(d+77)<.58||n<0&&i>7||i===5||i===7)continue;const z=-56+f*36+9*h(d),D=n*(201+56*i+h(d+61)*11),L=h(d+74)**2*14+3.2,a=11+14*h(d+3),w=12+23*h(d+121),g=L-5.68,y=d%4===0?7568770:d%3?12630186:9538431;if(t.box([z,L*.5-5.68,D],[a,L,w],y),t.box([z,g,D],[a+.45,.36,w+.6],Ve),t.box([z,-5.63,D],[a+5,.22,w+8],Ae),i<6){t.box([z+a*.27,g+.72,D],[2.9,1.4,4.7],ue),t.box([z-a*.1,g+.5,D-w*.27],[1.41,1,3.57],Ae),t.box([z,g-1.24,D-n*w*.5],[a*.86,1.11,.18],3622998),t.box([z-a*.5,g-1.15,D],[.172,1.01,w*.85],4215386);for(let F=0;F<3;F++)t.box([z+(F-1)*a*.24,-4.3,D-n*w*.51],[a*.18,3,.19],Ae)}if(d%8===2){const F=[z+a*.34,-5.71,D+w*.57],N=B=>[F[0],B,F[2]];t.rod(F,N(19),1.24,ue,.6,8);for(let B=0;B<3;B++)t.rod(N(12+B*3),N(13.14+B*3),.84,ye,.78,8);x&&o.box(N(19.15),[.48,.37,.49],16736549)}}for(const n of[-1,1])for(const i of[-1,1])s.box([3*n,.056,3*i],[2.39,.112,2.39],2237996);const j=q?[[.93,3.39],[22,3.41],[24.8,3.39],[37.8,3.39]]:[[41.43,5.12],[65.59,5.1],[85.17,3.51]];for(const[n,i]of j)for(let f=0;f<32;f++){const d=D0*f/32,z=D=>[(i+.018)*E0(d),D,(i+.018)*tt(d)];k.rod(z(n-.194),z(n+.194),.038,12894648)}if(!q||I)for(let n=0;n<4;n++){const i=n%2===1?.4:-.4,f=n>1?.4:-.4;for(const d of[.26,1.27,2.47])k.rod([i,p+d,f],[-i,p+d+1,f],.031,Ve),k.rod([i,p+d,f],[i,p+d,-f],.039,Ve)}for(const n of[p*.18,p*.4,p*.63,p*.8,p-7])for(const i of[-1,1]){for(const f of[-.765,.741])m.rod([-10,n+f*.51,i*.787],[-4.7,n+f*.51,i*.787],.059,ue);for(let f=0;f<6;f++){const d=-9.96+f*.87;m.rod([d,n-.38,i*.8],[d+.88,n+.38,i*.8],.053,ye),m.rod([d,n+.38,i*.8],[d+.88,n-.38,i*.8],.044,ye)}for(let f=0;f<5;f++){const d=-9.61+f*.93;m.rod([d,n+.36,i*.63],[d,n+1.37,i*.63],.025,je)}m.rod([-10,n+1.31,i*.63],[-5.28,n+1.31,i*.63],.021,je)}if(I){for(const n of[-1,1]){for(let i=0;i<7;i++){const f=n*.78,d=-9.73+i*1.04;m.rod([d,c+.11,f],[d+.86,c+.56,f],.019,Ae);for(const z of[.22,.56,1.19])m.box([d,c+z,n*.862],[.1,.074,.074],9331769,.015);m.rod([d,c+1.16,f],[d,c+1.32,n*.85],.015,We),m.rod([d,c+1.31,n*.852],[d+.94,c+1.31,n*.852],.033,je)}for(let i=0;i<12;i++)for(const f of[.24,1.89])m.disc([-4.103,c+f,n*(.86-.142*i)],d=>[-4.104,c+f+.012*tt(d),n*(.86-.142*i+.012*E0(d))],6,ue);for(let i=0;i<9;i++)m.box([-3.97+.239*i,c+1.963,n*.916],[.091,.022,.061],i%2?We:je,.004),m.box([-3.97+.239*i,c+.293,n*.916],[.091,.022,.061],i%2?We:je,.004)}for(const n of[-4.065,-3.99]){for(const i of[-1,1])m.box([n,c+1.13,i*.84],[.064,2.12,.076],Ve,.013);m.box([n,c+2.143,0],[.083,.122,1.75],Ve,.014)}for(let n=0;n<13;n++){const i=(n-6)/6;m.box([-3.92,c+.135,i*.75],[.185,.011,.058],n%2?je:We,0,[0,-.35,0])}}const u=t.bake(e,"INFERRED · pipe runs, crane, decks and service buildings",.33,.63),M=R.bake(e,"INFERRED · hardstand, slab joints and roads",.01,.87),_=m.bake(r,"INFERRED · hose, walkway, roller and threshold detail",.39,.49),P=k.bake(v,"INFERRED · joints, hatch edges and fasteners",.41,.46);if(s.bake(e,"INFERRED · launch table sockets",.1,.83),_e(M.material,"tarmac"),_e(u.material,"paint"),_e(_.material,"deck"),_e(P.material,"tank"),x){const n=o.bake(e,"INFERRED · utility lights");n.material.emissive.set(16758632),n.material.emissiveIntensity=2.1,n.castShadow=!1}return{frame:_,seams:P,truss:u,concrete:M}}const D0=h1*2,g1=`varying vec2 pos;
 void main(){pos=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,Ht=`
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
`,x1=Ht+`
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
}`,b1=Ht+`
uniform sampler2D radiance,sunlight;
uniform vec2 texel,invPixels;
uniform float intensity,localRoom;
#define projection optics
vec3 pointAt(vec2 uv){
 return vec3((2.*uv-1.+offsetNDC)*optics.xy,1.)*atDepth(uv);
}
${No}
${$o}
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
}`;function w1(e,r,v,p){const q=1-Y.smoothstep(e.y,.025,.46),I=new ke(r?12113645:2308444);r&&I.lerp(new ke(16760969),q*.43).lerp(new ke(11186103),p*.65);const b=new ke(r?2318746:198420);r&&b.lerp(new ke(3755633),q*.49).lerp(new ke(5530230),p);const x=new re(new st(5200,40,24),new e0({side:vo,depthWrite:!1,uniforms:{horizon:{value:I},solar:{value:e},zenith:{value:b},keyLight:{value:v},overcast:{value:p},day:{value:r?1:0},sunrise:{value:q}},vertexShader:`varying vec3 ray;void main(){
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
   }`}));return x.name="INFERRED · humid coastal sky",{sky:x,horizon:I,sunrise:q}}function y1(e,r,v,p,q,I,b,x,S){const m=new X,t=!!e.extensions.has("EXT_color_buffer_float"),R=new _t,k=new go,o={optics:{value:new rt},offsetNDC:{value:new Q0},axes:{value:new xo},eye:{value:new X},mist:{value:0},reach:{value:70},solar:{value:q},keyLight:{value:v.color},night:{value:I?0:1},overcast:{value:S},horizon:{value:b},sunrise:{value:x},shafts:{value:0},texel:{value:new Q0},shadowProjection:{value:v.shadow.matrix},shadowDepth:{value:null},sunlight:{value:null},depthField:{value:null},radiance:{value:null},glass:{value:new X},invPixels:{value:new Q0},intensity:{value:1.32},localRoom:{value:0},exposure:{value:I?1.15:1.31}},s={vertexShader:g1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:bo,uniforms:o},h=new e0({...s,fragmentShader:x1,defines:{MARCH_COUNT:p?19:32}}),c=new e0({...s,fragmentShader:b1}),A=new Pt;A.setAttribute("position",new _0([-1,-1,0,3,-1,0,-1,3,0],3));const C=new re(A,c);C.frustumCulled=!1,R.add(C);let l,j,u=!1;function M(){l?.dispose(),j?.dispose(),l=j=void 0,o.radiance.value=o.sunlight.value=o.depthField.value=o.shadowDepth.value=null}function _(){const n=e.getContext();if(n.isContextLost()||n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error("Incomplete launch render buffer")}function P(n,i,f,d,z){const D=e.getRenderTarget();if(u||!z){M(),r.fog=new wo(b,.0015);try{e.render(r,n)}finally{r.fog=null}return!1}try{const L=!l||l.width!==i||l.height!==f;L&&(M(),l=new it(i,f,{depthTexture:new yo(i,f,Mo),colorSpace:t?qt:V0,type:t?ct:lt})),e.setRenderTarget(l),L&&_(),e.render(r,n);const a=n.projectionMatrix.elements,w=o;w.eye.value.copy(n.position),w.optics.value.set(1/a[0],1/a[5],a[10],a[14]),w.offsetNDC.value.set(a[8],a[9]),w.axes.value.setFromMatrix4(n.matrixWorld);const g=d==="arm";w.invPixels.value.set(1/i,1/f),w.localRoom.value=g?1:0,w.exposure.value=g?.94:I?d==="grove"?1.03:1.15:1.31,w.intensity.value=g?1.58:1.25;const y=n.position.x<-6.5;if(g&&!y&&m.set(-1.374,v.target.position.y-.71,0),Bo(g&&!y?Wo(n,m,3.5,"hatch"):void 0,n,f,w.glass.value),w.radiance.value=l.texture,w.depthField.value=l.depthTexture,w.shadowDepth.value=v.shadow.map?.depthTexture??null,w.sunlight.value=l.texture,w.shafts.value=0,I&&w.shadowDepth.value&&v.castShadow&&d!=="ascent"&&d!=="shore"){const F=d==="grove",N=Math.min(.5,Math.sqrt((p?38500:97e3)/(i*f))),B=Math.max(2,Math.round(i*N)),ie=Math.max(2,Math.round(f*N));w.mist.value=F?.021:g?.003:91e-5,w.reach.value=F?21:g?46:227,j||(j=new it(B,ie,{depthBuffer:!1,type:t?ct:lt})),C.material=h,e.setRenderTarget(j),L&&_(),e.render(R,k),w.sunlight.value=j.texture,w.texel.value.set(1/B,1/ie),w.shafts.value=1}return C.material=c,e.setRenderTarget(D),e.render(R,k),!0}catch(L){return M(),u=!0,e.setRenderTarget(D),console.warn("Cape lighting fallback",L),e.render(r,n),!1}finally{e.setRenderTarget(D)}}return{draw:P,release:M,dispose(){M(),A.dispose(),h.dispose(),c.dispose()},get shafts(){return o.shafts.value===1},get pixels(){return(j?.width||0)*(j?.height||0)}}}const M1=`
varying vec3 at;
varying vec4 uvq;
uniform sampler2D mirrored;
uniform float time,day,projective;
uniform vec3 solar,radiance,horizon;
const vec3 water=vec3(.016,.067,.085);
float band(vec2 x, vec2 wave, float rate){
 float a=dot(x,wave)+rate*time;
 float w=clamp(fwidth(a)*.31,0.,1.);
 return sin(a)*(1.-w*w*(3.-2.*w));
}
void main(){
 vec3 view=cameraPosition-at;
 float d=length(view);
 view/=d;
 vec2 p=at.xz;
 float swell=band(p,vec2(.75,.85),1.23);
 float bend=band(p,vec2(1.52,-.097),1.45);
 p+=vec2(swell,bend)*.19;
 float m=band(p,vec2(3.5,.94),1.79)+.52*band(p,vec2(5.,-2.87),1.96);
 float k=band(p,vec2(6.06,3.5),2.8)+.45*band(p,vec2(11.6,4.),2.92);
 vec2 slope=vec2(.39*swell+.34*bend+.61*m+.79*k,.55*swell-.46*bend+.51*m-.61*k);
 vec3 n=normalize(vec3(.022*slope.x,1.,.016*slope.y));
 vec2 uv=uvq.xy/max(1.e-4,uvq.w)*.5+.5;
 // Oblique reflection clipping preserves clip-space xy. Short waves
 // distort the reflected image without moving the dry shoreline.
 vec2 q=clamp(uv+slope*vec2(.0014,.0038),.001,.999);
 vec2 scatter=vec2(.00055,.0012)*(1.+.55*abs(m));
 vec3 reflected=reflect(-view,n);
 float elevation=max(0.,reflected.y);
 vec3 seen=horizon*(1.-.58*sqrt(elevation));
 seen+=day*radiance*.44*pow(max(0.,dot(reflected,solar)),72.);
 if(projective>.5){
  seen=texture2D(mirrored,q).rgb*.62;
  seen+=.19*(texture2D(mirrored,q+scatter).rgb+texture2D(mirrored,q-scatter).rgb);
 }
 float ndv=clamp(dot(view,n),0.,1.);
 float reflectance=.0204+.9796*pow(1.-ndv,5.);
 float wind=clamp(.36+.053*abs(k)+.12*abs(m),.32,.69);
 // Under diffuse reflection, shallower tidal bars pick up warm sand.
 // Blend two scales of wind streaks before the horizon goes sub-pixel.
 float shoal=band(p,vec2(.031,.012),.011)*.59+band(p,vec2(.015,-.028),.019)*.41;
 float swellLight=.62*band(p,vec2(-.099,.027),.064)+.38*band(p,vec2(.039,.27),.13);
 float sand=smoothstep(.52,1.,shoal*.87+.16*swellLight)*.49;
 vec3 under=mix(water,vec3(.078,.153,.105),sand)*mix(.07,.92,day)*
   (.86+.24*wind+.067*bend+.081*swellLight+.061*shoal);
 vec3 H=normalize(solar+view);
 float sun=pow(max(0.,dot(n,H)),2400.)*smoothstep(-.01,.04,solar.y);
 vec3 color=mix(under,seen,reflectance*(1.-wind*.40))+.48*sun*radiance;
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,k1=new ko(new X(0,1,0),-c0+.012);function z1(e){const r=k1.clone().applyMatrix4(e.matrixWorldInverse),v=new rt(...r.normal.toArray(),r.constant),p=e.projectionMatrix.elements,q=new rt((Math.sign(v.x)+p[8])/p[0],(Math.sign(v.y)+p[9])/p[5],-1,(1+p[10])/p[14]),I=v.dot(q);I<.001||(v.multiplyScalar(2/I),p[2]=v.x,p[6]=v.y,p[10]=1+v.z,p[14]=v.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert())}function S1(e,r,v,p,q,I,b){const x=new It,S=new i0,m=new e0({uniforms:{mirrored:{value:null},mirrorVP:{value:S},solar:{value:q},radiance:{value:I},day:{value:q.y<0?0:1},time:{value:0},projective:{value:0},horizon:{value:b}},vertexShader:`varying vec3 at; varying vec4 uvq; uniform mat4 mirrorVP;
   void main(){
    vec4 v=modelMatrix*vec4(position,1.);
    at=v.xyz;uvq=mirrorVP*v;
    gl_Position=projectionMatrix*viewMatrix*v;
   }`,fragmentShader:M1}),t=new re(new Dt(7e3,7200).rotateX(-Math.PI/2),m);t.position.y=c0,t.name="INFERRED · coastal water",e.add(t);const R=!!r.extensions.has("EXT_color_buffer_float");let k;const o=new i0;let s=0;o.elements[0]=NaN;function h(C,l,j,u,M=!1){t.visible=!0,m.uniforms.projective.value=1;const _=Math.min(.62,Math.sqrt((p?98e3:233e3)/(l*j)))*(M?.66:1),P=Math.max(2,Math.round(l*_)),n=Math.max(2,Math.round(j*_));m.uniforms.time.value=u;const i=!k||k.width!==P||k.height!==n;i&&(k?.dispose(),k=new it(P,n,{type:R?ct:lt,colorSpace:R?qt:V0}),m.uniforms.mirrored.value=k.texture);const f=Jo(C,x);if(!i&&f.equals(o))return;z1(x);const d=r.getRenderTarget(),z=v.position.clone();t.visible=!1;const D=r.xr.enabled;try{r.xr.enabled=!1,v.position.copy(x.position),r.setRenderTarget(k),r.clear(),r.render(e,x),S.copy(f),o.copy(f),s++}finally{r.setRenderTarget(d),r.xr.enabled=D,v.position.copy(z),t.visible=!0}}function c(){t.visible=!1,k?.dispose(),k=void 0,m.uniforms.mirrored.value=null,m.uniforms.projective.value=0}function A(C){c(),t.visible=!0,m.uniforms.time.value=C}return{reflect:h,sheet:t,ambient:A,reset(){o.elements[0]=NaN},get count(){return s},get pixels(){return k?k.width*k.height:0},release:c,dispose(){t.removeFromParent(),k?.dispose(),t.geometry.dispose(),m.dispose()}}}const{sin:ne,cos:Me,PI:me,sqrt:R1}=Math,n0=me*2,pe=14934745,Ze=16776690,ae=9475733,Qe=1514270,a0=3159097,j1=2508151,se=6383464,ot=11962434,P0=12006433,nt=15246128,y0=(1.95-.62)/3,M0=1/R1(1+y0*y0),$0=M0*y0,b0=-1.71,g0=.455,A1={x:-1.374};function r0(e=0,r=0,v=0){return[A1.x+$0*e-M0*v,b0+M0*e+$0*v,r]}const B0=new X($0,M0,0),W0=new X(-M0,$0,0),Xt=new X(0,0,-1),Kt=new q0().setFromRotationMatrix(new i0().makeBasis(Xt,W0,B0));function Ft(e,r){e.quaternion.copy(Kt),e.position.set(...r0(-.116,0,-2.57)),e.position.y+=r,e.updateMatrixWorld(!0)}function F1(e,r,v){const p=Y.smoothstep,q=p(v,0,.86),I=p(v,.16,1),b=p(v,.41,.94),x=new X(e.aspect<.74?-3.585:-3.19,r-1.14,-.053),S=new X(...r0());S.y+=r;const m=e.position.copy(x).lerp(S,p(v,0,.42));m.addScaledVector(W0,-b*.96),m.addScaledVector(Xt,b*.21),m.addScaledVector(B0,-b*.488);const t=new X(...r0(-.554,-.354,-1.151));t.y+=r,m.lerp(t,p(v,.71,1));const R=new q0().setFromRotationMatrix(new i0().lookAt(x,S,new X(0,1,0))),k=new q0().setFromRotationMatrix(new i0().lookAt(W0,new X,B0)),o=Kt.clone().multiply(new q0().setFromEuler(new zo(-.16,me,0,"YXZ")));e.quaternion.copy(R).slerp(k,p(q,0,.66)).slerp(o,p(I,.09,1))}function C1(e,r,v){const p=new ge,q=new ge,I=new ge,b=new ge;p.position.y=v,p.name="INFERRED · opening in the boost cover",q.position.set(...r0(0,g0,.085)),I.position.copy(q.position).negate(),p.add(q),q.add(I),e.add(p);const x=new Z,S=new Z,m=new Z,t=new Z,R=new Z,k=a=>.62-(a+.25)*y0,o=.449,s=(a,w,g)=>{x.patch(88,6,(y,F)=>{const N=Y.lerp(a,w,F),B=k(N),ie=g?Math.asin(o/B):0,G=ie+y*(n0-2*ie);return[-B*Me(G),N,B*ne(G)]},pe,(y,F)=>.988-.019*Me(n0*16*y)-.009*ne(F*7),!g)};s(-3.25,b0-.455,!1),s(b0-.455,b0+.455,!0),s(b0+.455,-.25,!1);function h(a,w,g,y,F,N,B,ie,G=0){a.box(r0(w,g,y),[B,F,N],ie,G,[0,0,-Math.atan(y0)])}const c=r0;for(const a of[-1,1]){for(const[g,y,F,N]of[[.512,.098,-.068,pe],[.477,.084,-.024,ae],[.451,.036,.024,a0],[.43,.017,.033,Qe]])h(x,0,a*g*.92,F,2*g+.013,y,.081,N,.008),h(x,a*g,0,F,y,1.81*g,.082,N,.009);for(let g=-5;g<=5;g++){const y=.0836*g,F=.0772*g;x.rod(c(y,.461*a,.012),c(y,.461*a,.029),.012,se,.011,6),x.rod(c(.507*a,F,.015),c(.507*a,F,.032),.011,se,.011,6)}h(x,0,.411*a,-.162,.943,.044,.343,se),h(x,.462*a,0,-.162,.053,.828,.342,ae);for(let g=0;g<5;g++){const y=.17*g-.34;h(x,y,.402*a,-.071,.092,.039,.039,Qe,.006),h(x,y,.395*a,-.061,.076,.027,.027,ot),h(S,y,.351*a,.042,.07,.087,.063,ae,.009),S.rod(c(y,.352*a,.064),c(y,.352*a,.091),.018,se,.016,6),h(S,y,.351*a,-.025,.073,.078,.066,se,.009),S.rod(c(y,.346*a,-.043),c(y,.346*a,-.077),.017,pe,.018,7)}const w=a*.235;for(let g=-1;g<=1;g++){const y=g===0?S:x,F=g===0?.394:.493,N=w+.065*g;h(y,N,F,.068,.061,.113,.054,se,.006),y.rod(c(N-.03,g0,.085),c(N+.03,g0,.085),.042,g===0?ae:Ze,.042,15)}x.rod(c(w-.114,g0,.085),c(w+.114,g0,.085),.019,ot,.019,8);for(const g of[-.409,.409])S.rod(c(g,a*.065,-.069),c(g,a*.324,-.069),.009,se),h(S,g,a*.287,-.041,.061,.069,.061,pe);h(S,0,.283*a,.012,.883,.24,.071,pe,.021),h(S,0,.24*a,-.026,.828,.189,.064,Ze,.016),S.rod(c(-.39,.298*a,-.072),c(.37,.298*a,-.072),.012,ae)}const A=.192,C=.13;h(S,-.2,0,.016,.492,.359,.08,pe,.014),h(S,.404,0,.015,.087,.348,.074,pe,.007),h(S,-.2,0,-.024,.485,.355,.036,Ze,.011);const l=(a,w,g=0)=>{const y=g||.175/Math.max(Math.abs(Me(a)),Math.abs(ne(a)));return c(A+ne(a)*y,Me(a)*y,w)};for(const a of[-1,1]){const w=.047*a;S.patch(56,2,(g,y)=>l(n0*g,w,y===0?C:0),pe,void 0,!0);for(const[g,y]of[[.136,Qe],[.153,ae]])for(let F=0;F<32;F++){const N=F*n0/32;S.rod(l(N,w,g),l(N+n0/32,w,g),.009,y,.009,7),F%2||S.rod(l(N,w,.164),l(N,w+.013*a,.164),.006,a0,.006,6)}}S.rod(c(A,0,.045),c(A,0,-.046),.129,2308168,.129,36),S.rod(c(-.22,-.129,-.023),c(-.22,-.129,-.1),.074,se,.065,16),S.rod(c(-.22,-.129,-.101),c(-.17,.188,-.101),.021,ae),S.rod(c(-.189,.052,-.101),c(-.17,.188,-.101),.029,P0),S.rod(c(-.13,.197,-.049),c(-.13,.197,-.106),.062,a0,.056,12);const j=new X(...c(-.215,-.169,.114));b.position.copy(j),I.add(b),S.rod(c(-.215,-.169,.05),c(-.215,-.169,.107),.078,se,.064,18),m.rod(c(-.215,-.169,.116),c(-.195,.221,.116),.026,ae),m.rod(c(-.205,.026,.116),c(-.195,.224,.116),.035,P0);for(let a=0;a<9;a++)m.rod(c(-.195,.05+a*.018,.116),c(-.195,.056+a*.018,.116),.036,a%2?P0:9184028,.036,12);m.rod(c(-.215,-.169,.108),c(-.215,-.169,.147),.043,Qe,.039,8);for(const a of[-1,1])h(S,-.062,a*.287,.06,.072,.117,.01,nt);const u=m.bake(b,"INFERRED · manual release",.43,.39);u.geometry.translate(-j.x,-j.y,-j.z);const M=S.bake(I,"INFERRED · unified hatch",.18,.54),_=x.bake(p,"INFERRED · boost cover, reveals and seals",.14,.49),P=v-2.46,n=(a,w,g=.058)=>{const y=c(a,w,g);return y[1]+=v,y},i=(a,w,g)=>{const y=n(.66+2.566*(g-.5),a*.686),F=.033*ne(n0*4*w+.35*Me(g*33))*ne(w*me);return[Y.lerp(-2.14,y[0],w),Y.lerp(P+.094+2.032*g,y[1],w),a*(.913-.227*w+F+.005*ne(g*72+w*3))]};for(const a of[-1,1]){t.patch(31,16,(y,F)=>i(a,y,F),14605264,(y,F)=>.87+.092*Me(y*me*8+.35*Me(F*33)));for(const y of[.09,.4,.62,.91]){const F=Array.from({length:16},(N,B)=>i(a,B/15,y));t.tube(F,.012,ae,6,24)}for(let y=0;y<3;y++){const F=P+.378+.227*y,N=-2.692+.137*y,B=(G,Oe,V)=>[G,Oe,V*a],ie=[a0,j1,se][y];t.box(B(N,F+.141,.852),[.175,.184,.062],ae,.013),t.rod(B(N,F+.14,.849),B(N,F+.14,.775),.045,se,.04,10),t.rod(B(N,F+.14,.81),B(N,F+.14,.775),.043,y===1?ot:Ze,.043,6),t.tube([B(-4.004,F,.839),B(-3.536,F,.826),B(N-.21,F-.067,.752),B(N,F+.032,.697),B(N,F+.14,.775)],.021,ie,9,26);for(let G=0;G<3;G++)t.rod(B(-3.9+.153*G,F,.832),B(-3.888+.153*G,F,.832),.025,Ze);for(const G of[-1,1])for(const Oe of[-1,1])t.rod(B(N+.069*G,F+.141+.067*Oe,.825),B(N+.069*G,F+.141+.067*Oe,.811),.009,Qe,.007,6)}const w=-2.759,g=P+1.422;t.box([w,g,a*.868],[.624,.358,.083],ae,.03),t.box([w,g,a*.823],[.586,.314,.023],Ze,.012);for(let y=-2;y<=2;y++){const F=w+y*.106;t.rod([F,g+.045,a*.812],[F,g+.045,a*.782],.044,a0,.044,18),t.rod([F,g+.045,a*.782],[F,g+.045,a*.78],.038,pe,.038,18),t.rod([F,g+.045,a*.779],[F+.027*Me(y+3),g+.045+.026*ne(y+3),a*.779],.002,P0),t.box([F,g-.078,a*.81],[.078,.024,.011],Qe)}for(const y of[.237,1.778])t.tube([[-3.67,P+y,a*.914],[-3.608,P+y,a*.79],[-3.48,P+y,a*.75],[-2.366,P+y,a*.75],[-2.27,P+y,a*.79],[-2.195,P+y,a*.914]],.024,nt,9);for(let y=0;y<4;y++)t.box([-3.88+y*.478,P+1.888,a*.883],[.446,.145,.045],pe,.015);for(let y=0;y<29;y++){const F=-3.963+.07*y;t.box([F,P+.134,a*.722],[.037,.016,.183],y%2?nt:a0,0,[0,.49*a,0])}}for(const a of[0,1]){const w=P+.12+1.986*a;t.patch(32,18,(g,y)=>{const F=y*2-1,N=n(a?1.943:-.623,F*.69);return[Y.lerp(-2.14,N[0],g),Y.lerp(w,N[1],g)+.035*ne(me*g)*Me(8*g*me),F*(.913-.227*g)]},pe,(g,y)=>.876+.11*ne(g*me*8+.24*ne(17*y)))}for(const a of[-1,1]){const w=(g,y)=>{const F=-.623+2.566*y,N=.696-g*.11;return n(F,a*N,.069-g*.393)};t.patch(7,16,w,pe,(g,y)=>.92-.13*g+.037*ne(64*y))}for(let a=0;a<18;a++){const w=-3.89+.122*a;t.box([w,P+.124,0],[.119,.021,1.267],a%3===0?6778736:6975861);for(let g=-6;g<=6;g++)t.box([w,P+.138,.092*g],[.063,.009,.021],ae,0,[0,g%2?.56:-.56,0])}for(const a of[-1,1]){const w=(g,y,F)=>n(g,y,F+.096);t.patch(11,18,(g,y)=>w(.51+1.49*y,a*(.69*g),.024*ne(me*9*g+y)*ne(me*y)),14606046,(g,y)=>.81+.11*Me(16*g*me+y*.63)),t.patch(8,21,(g,y)=>w(-.594+1.17*y,a*(.508+.187*g),.011*ne(11*me*y+g)),13750206,(g,y)=>.79+.096*Me(11*me*y+g));for(const g of[.52,.64,1.6])t.rod(w(g,.636*a,0),w(g,.492*a,0),.018,se),t.rod(w(g,.561*a,0),w(g,.561*a,.046),.019,Qe,.017,6);for(const g of[.72,.78,.84])t.rod(w(g,.246*a,.001),w(g,.48*a,.001),.011,a<0?ae:se)}for(const a of[-.53,.53]){t.box([-3.008,P+2.051,a],[1.795,.098,.249],se,.01),R.box([-3.008,P+1.994,a],[1.675,.044,.185],Ze,.012);for(let w=-5;w<=5;w++)t.box([-3+w*.146,P+1.971,a],[.009,.012,.221],ae)}const f=new ft(16774361,3.67,4.4,2),d=new ft(14017791,1.42,3.9,2);f.position.set(-2.885,P+1.885,-.467),d.position.set(-2.122,P+1.465,.488),r.add(f,d);const z=R.bake(r,"INFERRED · fluorescent ceiling diffusers");z.castShadow=!1,z.material.emissive.set(16773852),z.material.emissiveIntensity=3.7;const D=t.bake(r,"INFERRED · apron, channels, grip plates and unions",.18,.62);function L(a){b.quaternion.setFromAxisAngle(W0,-.88*Y.smoothstep(a,0,.22)),q.quaternion.setFromAxisAngle(B0,1.801*Y.smootherstep(a,.14,1))}return{part:L,h:u,lid:M,rim:_,deck:D,hinge:q,lever:b,lights:[f,d]}}const{PI:Ue,cos:he,sin:ce}=Math;async function Y1(e,r,v={index:0,view:"tower"}){const p=r.launch_vehicle?.includes("IB"),q=r.id==="a1",I=r.id==="a5",b=!!r.crew.length&&!q,x=p?56:102,S=new _t,m=new ge,t=new ge,R=Yo(r.launch_utc),k=!R.day,o=Wt(R),s=r.id==="a12"?.88:k?0:.07,h=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<660,c=12142634,A=15000281,C=5396058;S.background=new ke(k?265500:9750757),S.add(m,t);const l=R.direction,j=1-Y.smoothstep(l.y,.02,.56),u=new ke(16774108);k?u.set(16771788):u.lerp(new ke(16750421),j*.68).lerp(new ke(15198707),s);const M=new So(u),_=k?.91:(3.57-1.42*j)*(1-.72*s),P=k?new X(.58,.4,.71).normalize():l,n=new Ro(k?8690382:12638719,k?7103069:10324333,k?.28:.78+.88*s),i=Io();S.add(M,M.target,n,i.root);const f=new Z,d=new Z;function z(E,T,$,W,Q,oe,O){f.box([E,T,$],[W,Q,oe],O)}if(p){for(let E=0;E<8;E++){const T=Ue*E/4;d.rod([2.23*he(T),1,2.23*ce(T)],[2.23*he(T),23,2.23*ce(T)],.92,E%2===0?A:2434602,.92,20)}d.rod([0,0,0],[0,3,0],3.34,C,3.34,40),d.rod([0,22,0],[0,39,0],3.32,A,3.32,40),d.rod([0,23,0],[0,24.7,0],3.34,C,3.34,40)}else{const E=await _o();E[0].traverse(T=>{!(T instanceof re)||T.material.name!=="blinn8SG"||(T.material.onBeforeCompile=$=>{$.fragmentShader=$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),smoothstep(.04,.18,diffuseColor.b-diffuseColor.r));`)})}),t.add(...E)}if(I)d.rod([0,39,0],[0,50,0],3.32,A,.18,40);else{const E=qo(b);E.position.y=x,t.add(E),d.rod([0,x-17,0],[0,x-8,0],3.38,A,1.96,40),d.rod([0,x+2.8,0],[0,x+8.3,0],.34,A,.28,18),d.rod([0,x+8.3,0],[0,x+9,0],.28,A,.01);for(const T of[-1,1])for(const $ of[-1,1])d.rod([T*.4,x-.5,$*.4],[T*.25,x+3,$*.25],.055,A);b||(d.box([-1.31,x-1.92,0],[.08,1.12,1.02],C,.03,[0,0,-.39]),d.box([-1.37,x-1.91,0],[.085,1.01,.91],A,.035,[0,0,-.39]),d.box([-1.45,x-2.02,0],[.04,.22,.36],1714230,.015,[0,0,-.39]))}d.bake(t,"Launch vehicle study",.13,.51);const D=new Set;t.traverse(E=>{if(!(E instanceof re))return;E.castShadow=E.receiveShadow=!0;const T=E.material;T instanceof at&&!D.has(T)&&(T.roughness=.51,T.metalness=.086,_e(T,"tank"),D.add(T))});const L=Math.ceil((x+10)/6);for(let E=0;E<L;E++){const T=E*6;z(-13,T,0,7,.25,7,c);for(let $=0;$<4;$++){const W=(Q,oe)=>[-13+4.3*he(.785+Q*Ue/2),oe,4.3*ce(.785+Q*Ue/2)];f.rod(W($,T),W($,T+6),.23,c),f.rod(W($,T),W($+1,T+6),.115,c),f.rod(W($+1,T),W($,T+6),.08,c);for(const Q of[.55,1.1])f.rod(W($,T+Q),W($+1,T+Q),.043,16491584)}}z(-13,x*.5,-.1,2.9,x+10,2.5,C);for(let E=0;E<8;E++)f.rod([-16.3,0,E*.57-2],[-16.3,x+5,E*.57-2],.14,A);const a=new ge,w=new ge;m.add(w),w.add(a),w.position.x=-10,a.position.x=10;const g=new Z,y=x-2.46;function F(E,T,$,W,Q,oe,O){g.box([E,T,$],[W,Q,oe],O)}for(const E of[x*.18,x*.4,x*.63,x*.8,x-7])F(-7.35,E,0,6.1,.78,1.51,c),g.rod([-10,E-2.9,0],[-5,E,0],.16,c),g.rod([-10,E+.63,0],[-3.2,E+.68,0],.12,A);if(!I){F(-6.01,y,0,8.9,.21,1.93,C);for(const E of[-1,1]){for(let T=0;T<9;T++)F(-9.8+T,y+.61,E*.87,.051,1.16,.052,A);for(const T of[.63,1.19])F(-5.93,y+T,E*.87,8,.058,.058,15312435);F(-2.86,y+1.08,E*.98,2.44,2.11,.11,A)}F(-2.86,y+2.16,0,2.51,.11,2.05,A);for(let E=0;E<54;E++)F(-10+E*.147,y+.11,0,.036,.022,1.66,9540241);for(const E of[-1,1]){for(let T=0;T<4;T++)F(-3.93+T*.68,y+1.1,.9*E,.05,2.04,.054,9411488);for(const T of[.48,.56,1.9])F(-2.94,y+T,E*.86,2.33,.031,.032,6121062);F(-3.29,y+1.66,.848*E,.12,.19,.06,16163871)}for(const E of[-.63,0,.63])F(-3.1,y+2.07,E,1.47,.065,.145,15005439)}const N=b?C1(t,a,x):null;if(N){for(const E of[N.lid,N.h,N.rim])_e(E.material,"paint");_e(N.deck.material,"deck")}const B=g.bake(a,"Service and access arms",.16,.65);_e(B.material,"deck"),z(-4,-2.54,0,32,5,27,C);for(const E of[-46,39])for(const T of[-28,27]){z(E,1.2,T,.31,13.8,.31,10133147);for(let $=-1;$<=1;$++)z(E+.62*$,8.2,T,.58,.53,.42,15592421);for(let $=0;$<7;$++)z(E,-4.6+$*1.82,T,.37,.7,.37,c);if(k){const $=new jo(E>0?16768694:13427967,12800,236,Ue*.24,.54,2);$.position.set(E,8.4,T),$.target.position.set(-1,x*(T>0?.18:.61),0),m.add($,$.target);const W=new re(new Ao(1.83,.32,.58),new J0({color:16768691}));W.position.copy($.position),m.add(W)}}for(const[E,T]of $t)f.ball([E,Bt,T],[I0,I0,I0],A,h?23:34);_e(f.bake(m,"INFERRED · Cape launch complex",.13,.72).material,"paint"),l1(m,o,h),v1(m,a,t,x,!!p,b,h,k,!!r.pad?.startsWith("LC-39"));const ie=await new Fo().loadAsync("./media/earth.jpg");if(!e.closest("dialog")?.open)throw ie.dispose(),Error("Closed before render");const G=new ro({canvas:e,antialias:!0});G.toneMapping=Co,G.shadowMap.enabled=!0,G.shadowMap.type=Eo,G.shadowMap.autoUpdate=!1,M.shadow.autoUpdate=!1,M.shadow.radius=1.1;const Oe=Math.min(G.capabilities.maxTextureSize,h?1024:2048);M.shadow.mapSize.set(Oe,Oe);const V=new It(50,1,.028,8e3);let He,K=0,te=0,Ce=0,Xe=0,ht=!1;const k0=Lo(r.id==="astp"?75:Number(r.id.slice(1))||11);k0.state="command";const{sky:l0,horizon:mt,sunrise:Yt}=w1(l,!k,u,s);S.add(l0);const ze=S1(S,G,l0,h,l,u,mt),f0=y1(G,S,M,h,l,!k,mt,Yt,s);let xe=v.view,z0=!0,S0=!0,vt=-1;e.dataset.altitude=R.solarAltitude===null?"untimed":R.solarAltitude.toFixed(2);function Zt(){const E=K===0&&xe==="grove",T=K===1&&b,$=M.shadow,W=E?28:T?16:K===0&&xe==="shore"?176:118;if(E){const[oe,O]=s0(117,47);M.target.position.set(oe*o,3,O)}else T?M.target.position.set(-6,x-1,0):M.target.position.set(-4,x*.405,0);M.position.copy(M.target.position).addScaledVector(P,316);const Q=$.camera;Object.assign(Q,{left:-W,right:W,bottom:-W,top:W,near:40,far:585}),Q.updateProjectionMatrix(),$.bias=E?-27e-6:T?-14e-6:-17e-5,$.normalBias=E?.013:T?.0027:.04,$.needsUpdate=!0,G.shadowMap.needsUpdate=!0,S0=!1}const gt=Ho(S,t,!!p,k,h,P),U0=new ft(16755810,0,95);U0.position.y=-4,t.add(U0),ie.colorSpace=V0;const d0=new ge,Qt=new re(new st(1,112,72),new at({map:ie,roughness:.86}));d0.add(Qt);const Jt=new re(new st(1.014,112,72),new e0({vertexShader:`varying float mu;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    mu=dot(normalize(-p.xyz),normalMatrix*normal);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying float mu;
   void main(){gl_FragColor=vec4(.20,.58,1.,.63*pow(1.-abs(mu),3.6));}`,transparent:!0,depthWrite:!1,blending:Et}));d0.add(Jt);const Ee=28.5*Ue/180,Ie=-80.6*Ue/180,G0=new X(he(Ee)*he(Ie),ce(Ee),-he(Ee)*ce(Ie)),u0=new ge;u0.position.copy(G0).multiplyScalar(1.005),u0.quaternion.setFromUnitVectors(new X(0,0,1),G0),u0.add(new re(new Do(.023,.028,44),new J0({color:16777215})),new re(new Po(.016,36),new J0({color:16759330}))),d0.add(u0),S.add(d0);const xt=b?3:1,O0=matchMedia("(prefers-reduced-motion: reduce)"),eo=new X(-ce(Ie),0,-he(Ie)),to=new X(ce(Ee)*he(Ie),-he(Ee),-ce(Ee)*ce(Ie)),oo=G0.clone().multiplyScalar(l.y).addScaledVector(eo,l.x).addScaledVector(to,l.z),no=new ke;let be=!1,p0=!1,Se=!1;const Te=()=>O0.matches&&!p0,Ke=()=>K===xt?6:K===0?7:5;let H0;function ao(E){Number.isFinite(E)&&(p0=!0,be=!0,te=Y.clamp(E,0,Ke()),cancelAnimationFrame(Xe),Ce=0,m0(performance.now()),h0())}function h0(){const E=Se&&!(K===0&&xe==="shore");e.dataset.motion=Te()||E?"still":be?"paused":"live",e.dispatchEvent(new Event("padmotion"))}function m0(E){if(ht||document.hidden)return;if(Ce&&Se&&E>Ce&&E-Ce<44&&!be&&!Te()){Xe=requestAnimationFrame(m0);return}const T=Ce&&!be&&!Te()?Math.min(.44,Math.max(0,(E-Ce)/1e3)):0;Ce=E,te+=T;const $=e.clientWidth,W=e.clientHeight;if(!$||!W)return;const Q=Math.min(devicePixelRatio,1.5,Math.sqrt((h?46e4:108e4)/($*W)));(e.width!==Math.floor($*Q)||e.height!==Math.floor(W*Q))&&G.setSize($*Q,W*Q,!1);const oe=$/W,O=b&&K===2,Ye=K===xt,fe=K===-1;d0.visible=fe;const de=Y.smoothstep(te,0,Ke());w.rotation.y=Ye?Ue*.49:0,U0.intensity=Ye?2600*(1+ce(te*13)*.12):0,l0.visible=!O&&!fe;const t0=b&&K===1,R0=O?1:t0?Y.smoothstep(te,2.36,4.97):0;N?.part(R0),e.dataset.hatch=String(Math.round(R0*100)),(O||t0)&&!He&&(He=To(!0,k0.m,!0),S.add(He.root),Ft(He.root,x),Ft(i.root,x),He.update(k0)),He&&(He.root.visible=O||t0),i.root.visible=O||t0,(O||t0)&&i.update(k0,k?.16:.51);const K0=O&&de<.65;if(M.visible=n.visible=!O||K0,M.castShadow=z0&&!O&&!fe,M.intensity=fe?3.31:_,fe?(M.target.position.set(0,0,0),M.position.copy(oo),M.color.set(16775661)):(M.color.copy(u),!O&&(S0||Ye||t0&&vt!==R0)&&(vt=R0,Zt())),ze.sheet.visible=!1,V.near=fe||O?.023:K===1&&b?.045:.235,V.far=fe?45:O?120:8e3,m.visible=t.visible=(!O||K0)&&!fe,S.background=no.set(fe?67345:O?725013:k?463911:9288667),V.aspect=oe,V.fov=O?oe<.85?86:68:K===0?51:68,V.clearViewOffset(),fe){V.fov=42;const we=.52*(1-de);V.position.set(he(Ee)*he(Ie-we),ce(Ee),-he(Ee)*ce(Ie-we)),V.position.multiplyScalar(4.4+1.06*Math.max(0,1/oe-1)-de*1.73),V.lookAt(0,0,0),V.setViewOffset($,W,0,W*.134,$,W),u0.scale.setScalar((V.position.length()-1)*.45)}else if(O)F1(V,x,de),l0.visible=K0;else if(K===0)e1(V,xe,R,x,de);else if(K===1&&b){const we=oe<.74?-3.585:-3.19;V.position.set(Y.lerp(-9.1,we,de),y+1.56-.24*de+.019*ce(Ue*10*de),.19-.243*de),V.lookAt(-1.374,x-1.71,0),V.fov=Y.lerp(68,oe<.74?79:64,de)}else{const we=Math.min(te,6);t.position.y=we*we*(1.25+we*.052),V.position.set(47,x*.42+t.position.y,(x+5)*(oe<.75?1.63:1.37)),V.lookAt(0,x*(oe<.75?.25:.28)+t.position.y,0)}gt.update(Ye?Math.min(te,6):null,t.position.y,V),l0.position.copy(V.position),V.updateProjectionMatrix(),V.updateMatrixWorld();const wt=K===0&&xe==="shore";let Y0="direct";if(!O&&!fe){const we=Ye||K===0&&xe==="tower";z0&&(wt||we)?ze.reflect(V,e.width,e.height,te,we):ze.ambient(te),Y0=f0.draw(V,e.width,e.height,Ye?"ascent":K===0?xe:"arm",z0)?f0.shafts?"shafts":"air":"direct"}else f0.release(),ze.release(),G.render(S,V);e.dataset.optics=Y0,e.dataset.mode=K===0?xe:O?"cabin":fe?"earth":Ye?"ascent":"access",e.dataset.water=String(ze.sheet.visible?ze.pixels:0),e.dataset.reflections=String(ze.count),e.dataset.air=String(Y0==="shafts"?f0.pixels:0),e.dataset.dark=String(k),Se!==(de===1)&&(Se=de===1,h0()),e.dataset.elapsed=te.toFixed(3),H0?.(Math.min(te,Ke()),Ke()),!be&&!Te()&&(!Se||wt)&&(Xe=requestAnimationFrame(m0))}function X0(E,T){cancelAnimationFrame(Xe),K=E-1,t.position.y=0,S0=!0,ze.reset(),be=p0=T!=null,Se=!1,te=T==null?Te()?8:0:Y.clamp(T,0,Ke()),Ce=0,m0(performance.now()),h0()}const Le=()=>{cancelAnimationFrame(Xe),Ce=0,m0(performance.now())},bt=()=>{p0=!1,be=!1,Te()&&(te=8),Le(),h0()};function so(){!be&&!Te()&&!(Se&&!(K===0&&xe==="shore"))?(be=!0,cancelAnimationFrame(Xe)):((Te()||Se&&(!be||K!==0||xe!=="shore"))&&(te=0,Se=!1),p0=!0,be=!1,Le()),h0()}return addEventListener("resize",Le),document.addEventListener("visibilitychange",Le),O0.addEventListener("change",bt),X0(v.index,v.at),{show:X0,motion:so,seek:ao,resize:Le,get settled(){return Se},onClock(E){H0=E,E(Math.min(te,Ke()),Ke())},angle(E){xe=E,X0(1)},setLighting(E){z0=E,S0=!0,ze.reset(),Le()},altitude:R.solarAltitude,dispose(){H0=void 0,ht=!0,cancelAnimationFrame(Xe),removeEventListener("resize",Le),document.removeEventListener("visibilitychange",Le),O0.removeEventListener("change",bt),ze.dispose(),f0.dispose(),M.shadow.dispose(),gt.dispose(),S.traverse(E=>{E instanceof re&&(E.geometry.dispose(),E.material.map?.dispose(),E.material.dispose())}),G.dispose()}}}export{Y1 as padScene};
