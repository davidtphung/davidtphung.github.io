import{W as ho}from"./three.module-CZxIu9l3.js";import{B as Q,y as T0}from"./world-foil-YEYXU6B3.js";import{G as ue,ad as vo,a4 as j0,d5 as s0,M as ce,k as at,at as go,a1 as N0,r as L0,V as K,c as ee,t as xo,X as bo,ag as wo,u as yo,d as dt,B as B0,F as $t,Y as d0,w as Mo,aa as ko,f as Zt,C as Fe,g as u0,a2 as zo,S as $0,O as So,ac as Ro,v as r0,b as p0,bf as Fo,dq as Ao,al as m0,aH as h0,ay as v0,cM as W0,bh as jo,bj as Co,e as V0,bt as Eo,d4 as g0,Q as Wt,E as Do,D as Po,H as _o,d3 as qo,au as Io,i as i0,T as To,cF as No,P as Lo,K as Bo,h as $o}from"./three.core-B3qQh21W.js";import{s as Wo,a as Vo}from"./flight11-vehicle-BlheTCFH.js";import{s as Uo,b as Go}from"./world-cabin-BvXYe0Ly.js";import{c as Oo}from"./world-expedition-C1dLJkrq.js";import{b as Ho,d as Xo,l as Ko,f as Yo}from"./world-contact-PpwZxYbN.js";import"./GLTFLoader-BQQqmgIx.js";import"./orbit-model-BlhajOVT.js";import"./orbit-CEeBcYrZ.js";import"./data-BV02mlJS.js";import"./leo-context-DKXKZuLO.js";import"./clocks-BqSd7uwv.js";import"./history-qkMqbWqG.js";import"./history-images-DxLQmZaz.js";import"./data-pack-dnRDd-Oo.js";import"./earth-material-Ckp7jb3Z.js";const{PI:St,sin:x0,cos:U0,min:G0,max:O0,exp:Zo,sqrt:Qo,floor:b0}=Math;function Jo(t){return t?Array.from({length:8},(a,m)=>{const f=m*St/4,D=m%2===0?2.26:1.09;return[D*U0(f),0,D*x0(f)]}):[[.01,0,0],[-3.82,0,-2.78],[2.78,0,-3.82],[3.82,0,2.78],[-2.78,0,3.82]]}function e1(){let t=1391812;const a=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),m=128,f=new Float32Array(m*m).map(()=>a());function D(x,M,h){const o=(R,j)=>f[(j&h-1)*m+(R&h-1)],z=x*h,w=M*h,r=b0(z),s=b0(w),d=z-r,l=w-s;return(o(r,s)*(1-d)+o(r+1,s)*d)*(1-l)+(o(r,s+1)*(1-d)+o(r+1,s+1)*d)*l}const N=new Uint8Array(4*m*m);for(let x=0;x<m;x++)for(let M=0;M<m;M++){const h=M/m,o=x/m,z=4*(x*m+M),w=D(h,o,8)*.41+D(h,o,16)*.31+D(h,o,32)*.175+D(h,o,64)*.105,r=2*Math.hypot(h-.5,o-.5),s=O0(0,.83-.98*r*r+(w-.5)*1.3);N[z]=255*w,N[z+1]=255*D(h,o,4),N[z+2]=255*a(),N[z+3]=G0(255,255*(1-Zo(-s*1.93))*(1-ee.smoothstep(r,.74,.97)))}const b=new xo(N,m,m);return b.wrapS=b.wrapT=bo,b.generateMipmaps=!0,b.minFilter=wo,b.magFilter=yo,b.needsUpdate=!0,b}const _t=`
uniform sampler2D roll;
uniform float age;
varying vec2 st;
varying float code;
`;function t1(t,a,m,f,D,N){const b=Jo(m),x=new ue,M=new ue;t.add(x),a.add(M);const h=new Q,o=m?.525:1.813;b.forEach(([u,y,A])=>{const I=c=>[u,c,A];m&&(h.rod(I(.19),I(1.49),.524,6578785,.291,18),h.rod(I(.051),I(.21),.569,3817534,.539,18)),h.rod(I(.019),I(-.023),o,2631210,o,24)}),h.bake(a,"INFERRED · nozzle throats",.49,.59);const z=e1(),w={age:{value:0},roll:{value:z},dark:{value:f?1:0},bias:{value:N},level:{value:0}},r=m?22.2:53,s=new vo(1.22,3.1,r,32,21,!0).translate(0,-.5*r,0),d=new Float32Array(b.flatMap(([u,y,A],I)=>[u,A,I+.5])),l=new j0;l.index=s.index;for(const u of["position","uv"])l.setAttribute(u,s.getAttribute(u));l.setAttribute("bell",new s0(d,3)),l.instanceCount=b.length;const R=new ce(l,new at({uniforms:w,transparent:!0,depthWrite:!1,blending:N0,side:go,vertexShader:_t+`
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
    p.xz=p.xz*`+(m?".43":"1.48")+`*turb+bell.xy;
    p.y*=1.+.11*sin(age*8.6+code*5.831);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,fragmentShader:_t+`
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
   }`}));R.frustumCulled=!1,R.renderOrder=2,M.add(R);const j=D?132:212,k=new s0(new Float32Array(j*4),4),_=new s0(new Float32Array(j*4),4),E=new j0,L=new L0;E.index=L.index;for(const u of["position","uv"])E.setAttribute(u,L.getAttribute(u));E.setAttribute("center",k),E.setAttribute("puff",_),E.instanceCount=j;const P=new ce(E,new at({uniforms:w,depthWrite:!1,transparent:!0,vertexShader:_t+`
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
   }`,fragmentShader:_t+`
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
   }`}));x.add(P),P.frustumCulled=!1,P.renderOrder=3;const C=(u,y)=>{const A=x0(u*94.83+y*273.95)*43758.545;return A-b0(A)},e=Array.from({length:j},(u,y)=>{const A=y<14?y*St/7:St*(y%2)+.91*(C(y,2)-.5),I=(14.8+C(y,0)*14.4)*(m?.68:1),c=.79+C(y,1)*.54;return{p:new K,d:0,r:0,a:A,flow:c,speed:I,turn:o1(C(y,3)),brightness:.53+C(y,4)*.61,offset:y/(j-1)*4.37,opacity:0}}),n=new K;function i(u,y,A){if(!(x.visible=M.visible=u!==null)||u==null)return;w.age.value=u,w.level.value=y;for(const v of e){const p=O0(0,u+.643-v.offset),g=G0(1,p*.844),S=v.speed*(Qo(1+p*1.87)-1)*1.29,q=v.flow*(1.43*p+1.05*p**1.26);v.p.set(S*U0(v.a),q-2.37,S*x0(v.a)),v.r=(m?.69:1)*(7+9.8*p**.78)*v.flow,v.d=n.subVectors(A.position,v.p).lengthSq(),v.opacity=g*Math.min(.91,1.212-.089*p)*Math.min(1,1.48-.15*v.offset)}e.sort((v,p)=>p.d-v.d);let c=0;for(const v of e){if(v.opacity<=0)continue;const p=c++;k.setXYZW(p,v.p.x,v.p.y,v.p.z,v.r),_.setXYZW(p,v.turn+(v.turn-St)*.1*u,v.opacity,v.brightness,v.turn)}E.instanceCount=c,k.needsUpdate=_.needsUpdate=!0}return{update:i,dispose(){z.dispose(),s.dispose(),L.dispose()}}}function o1(t){return t*2*St}function n1(t){const a=t?33.333333333333336:16.666666666666668;let m=0,f=0,D=0,N=0;const b=t?[46e4,326e3,223e3,148e3]:[108e4,736e3,437e3,232e3];function x(M){if(!Number.isFinite(M)||M<=0)return;const h=M/a;h>1.6?(f+=h>9?6:h>3?3:1,D=0):h<=1.18?(D++,f=Math.max(0,f-1)):(D=0,f=Math.max(0,f-1));const o=m;f>=6?(m=Math.min(3,m+(h>13?2:1)),f=D=0):D>=38&&(m=Math.max(0,m-1),f=D=0),o!==m&&N++}return{sample:x,get level(){return m},get pixels(){return b[m]},get changes(){return N}}}function a1(t){let a=null;const m=()=>{a&&t.deleteSync(a),a=null};function f(){return a?t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED?!0:(m(),!1):!1}function D(){m(),a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),a&&t.flush()}return{waiting:f,sent:D,release:m}}const Ye=Math.PI/180,{sin:be,cos:Ne,asin:s1}=Math,Gt={lat:28.6,lon:-80.6};function r1(t){if(!t)return{direction:new K(-.52,.72,.28).normalize(),solarAltitude:null,day:!0,source:"INFERRED · daytime study"};const a=Date.parse(t)/864e5-10957.5;if(!Number.isFinite(a))throw new RangeError("Invalid launch UTC");const m=Ye*(357.528+.9856003*a),f=Ye*(280.46+.9856474*a+1.915*be(m)+.02*be(2*m)),D=Ye*(23.439-4e-7*a),N=Ye*(280.46061837+360.98564736629*a+Gt.lon),b=Ne(f),x=be(f)*Ne(D),M=be(f)*be(D),h=b*Ne(N)+x*be(N),o=Ye*Gt.lat,z=new K(x*Ne(N)-b*be(N),h*Ne(o)+M*be(o),h*be(o)-M*Ne(o)),w=s1(z.y)/Ye;return{direction:z,solarAltitude:w,day:w>=0,source:"DERIVED · launch UTC"}}const ut=-5.96,H0=[[-95,-82],[-95,128]],Vt=6.4,X0=2.05,i1=[[121.9,42.7,9.7],[123.9,58,8.3],[129.57,56.4,10.2],[127.4,47.1,10.7],[119.1,60.2,9.2],[119.7,38.2,9.3],[112,64,10.5],[113.4,28,10.1],[115.29,55.04,8.98],[114.7,60.34,9.85],[108.75,53.2,9.47],[107.3,57.8,11.6]],qt=.336;function lt(t,a){return[t*Ne(qt)-a*be(qt),a*Ne(qt)+t*be(qt)]}const C0=new K,c1=new dt;function l1(t,a,m=ut){t.updateMatrixWorld(!0);const f=t.matrixWorld.elements;return a.position.set(f[12],2*m-f[13],f[14]),C0.set(-f[8],f[9],-f[10]),a.up.set(f[4],-f[5],f[6]),a.lookAt(C0.add(a.position)),a.near=t.near,a.far=t.far,a.aspect=t.aspect,a.fov=t.fov,a.projectionMatrix.copy(t.projectionMatrix),a.projectionMatrix.elements[8]*=-1,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld(!0),c1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)}function K0(t){return t.day&&t.direction.x<-.03?1:-1}function f1(t,a,m,f,D){const N=K0(m),b=t.aspect,x=b<.78;t.clearViewOffset();const M=D;if(a==="shore"){const h=224+18*(1-M);t.position.set(N*h,ut+2.35+M*1.34,245-32*M),t.fov=f>65?x?53:45.5:x?39:33,t.lookAt(-4,f*(x?.149:.169),0)}else if(a==="grove"){const[h,o]=lt(126+2.1*(1-M),54.8-4.8*M);t.position.set(N*h,ut+2.09+.32*M,o);const z=Math.min(1,Math.max(0,(1.13-b)/.56)),w=Math.max(Math.tan((34.5+4.5*z)*Ye),.478/Math.max(b,.36));t.fov=2*Math.atan(w)/Ye,t.lookAt(0,f*(.38+.01*z),1.35+5.1*z),z>0&&N===-1&&m.day&&m.direction.z<-.01&&t.setViewOffset(b,1,.173*z*b,0,b,1)}else{const h=(f+19)*(x?1.87:1.64);t.position.set(h*be(.19+.47*M),9+f*M*.38,h*Ne(.19+.47*M)),t.fov=x?56:53,t.lookAt(-4,f*(x?.411:.36),0)}t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}const{sin:Ot,cos:Ht,PI:Y0}=Math,d1=2*Y0;function Z0(){let t=203548731;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function u1(){const t=document.createElement("canvas"),a=t.width=t.height=256,m=t.getContext("2d"),f=Z0();m.lineCap="round";function D(M,h,o,z,w,r,s=0){m.strokeStyle=r,m.lineWidth=w,m.beginPath(),m.moveTo(M,h),m.quadraticCurveTo((M+o)*.5+s,(z+h)*.5+Math.abs(s)*.47,o,z),m.stroke()}const N=["#746e44","#647338","#6b7432","#838749","#999649","#adb051"],b=(M,h,o,z,w,r)=>{D(M,h,o,z,r*.123,"#644625",w*9);for(let s=0;s<19;s++){const d=w+(s-9)*.117+.29*f(),l=r*(.26+.46*f()),R=o+Ot(d)*l,j=z-Ht(d)*l;D(o,z,R,j,2.18,s%3?"#525e26":"#646634",2*w);for(let k=0;k<17;k++){const _=d+1.52*(f()-.5),E=f()*.67*r,L=f()*.86+1;D(R,j,R+E*Ot(_),j-E*Ht(_),L,N[Math.floor(f()*6)],(f()-.5)*7)}}};D(122,a+2,130,52,8,"#554432",-11);for(const M of[-1,1])for(let h=0;h<6;h++){const o=236-26*h,z=123+3*f(),w=65-1.7*h+f()*16,r=z+M*w,s=o-33-f()*27;b(z,o,r,s,M*(.91+f()*.4),22+f()*13),b(z,o,z+M*w*.62,s-9,M*(.47+f()*.21),25+f()*8)}b(128,97,127,45,0,35);const x=new ko(t);return x.colorSpace=Zt,x.anisotropy=2,x}function p1(t){const a=Z0(),m=[],f=[],D=[],N=[];function b(M,h,o,z){const w=t?4:6;for(let r=0;r<w;r++){const s=o+d1*(r+.28*a())/w,d=-.24+a()*1.3,l=h*(.42+.48*a()),R=l*(.57+.39*a()),j=Ot(s),k=Ht(s),_=Y0*(a()-.5),E=D.length/3,L=.54+.56*a(),P=.16+.53*a();for(let C=0;C<=2;C++)for(let e=0;e<=1;e++){const n=C*.5,i=l*n*(1.02-.15*d),u=(e-.5)*R*(.83+.17*C),y=u*Ht(_),A=n*n*l*.39;D.push(M[0]+j*i+k*y,M[1]+l*d*n-A+u*Ot(_),M[2]+k*i-j*y),f.push(e,n);const I=z*L*(.46+P*n);N.push(I,I*1.09,I*.77)}m.push(E,E+1,E+3,E,E+3,E+2,E+2,E+3,E+5,E+2,E+5,E+4)}}function x(M){const h=new B0;h.setAttribute("position",new $t(D,3)),h.setAttribute("uv",new $t(f,2)),h.setAttribute("color",new $t(N,3)),h.setIndex(m),h.computeVertexNormals();const o=new d0({map:u1(),side:Mo,vertexColors:!0,roughness:.86,metalness:0,alphaTest:.52});o.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <opaque_fragment>",`
    outgoingLight+=diffuseColor.rgb*(.042+.088*smoothstep(.13,.93,vMapUv.y));
    #include <opaque_fragment>`)};const z=new ce(h,o);return z.name="INFERRED · pine foliage and scrub",z.castShadow=z.receiveShadow=!0,M.add(z),z}return{fork:b,bake:x}}const{sin:de,cos:Be}=Math,Ut=ut+.24,E0=t=>-333-44*de(.016*t+.3)+52*de(.0041*t)-17*Be(.034*t)-6*de(t*.19+.9)-3.9*Be(.49*t+1.14)-91*Math.exp(-(((t-278)/103)**2));function w0(t,a=0){const m=Math.atan2(869.4399999999999*t**.43,434-276.32*Be(t*6.28));return[-3.5-608*t**1.43+a*Be(m),-41-434*t+44*de(t*6.28)-a*de(m)]}function m1(t,a){const[m,f]=w0(a,t*(39+1.52*Be(18*a))),D=Math.abs(t);return[m,-5.695+.76*Math.max(0,1-a*8)-.051*D-.414*D**5,f]}const h1=Array.from({length:145},(t,a)=>w0(a/144));function v1(t,a){const m=Math.abs(t);return m<161||m>456||a<-39||a>400?0:Math.min(1,(m-161)/23,(456-m)/83,(a+39)/93,(400-a)/123)}function kt(t,a){if(t<-697||t>-38||a<-544||a>-40)return 0;let m=39**2;for(const[f,D]of h1)m=Math.min(m,(f-t)**2+(D-a)**2);return Math.min(1,(39-Math.sqrt(m))/10)}function g1(t,a){let m=12061967;const f=()=>(m=Math.imul(1664525,m)+1013904223>>>0,m/4294967296),D=6316852,N=7369536,b=3754285,x=a?570:860,M=z=>{const w=2*z-1;return w*(1560+2810*w*w)},h=[[-17,-.63],[-7,-.34],[0,-.092],[8,-.061],[34,-.034],[114,-.087],[326,-.056],[920,-.064],[4300,-.081]];for(let z=1;z<h.length;z++){const[w,r]=h[z-1],[s,d]=h[z];t.patch(1,x,(l,R)=>{const j=M(R),k=E0(j)-w-(s-w)*l;return[k,Ut+r+(d-r)*l+.021*de(j*.066+k*.037),j]},z<3?8422209:z===4?6714176:5595703,(l,R)=>.91+.15*de(42*R)+f()*.13)}for(const z of[-1,1])t.patch(7,100,(w,r)=>m1(z*w,r),N,(w,r)=>.75+.2*de(w*17)+.1*Be(24*r));for(let z=0;z<35;z++){const w=z%5===0?1:-1,r=w>0?-820+105*z%1590:-1290+79*z;if(w>0&&Math.abs(r)<325)continue;const s=w*(176+145*f()),d=16+f()*38,l=116+f()*206,R=f()*19;t.patch(6,36,(j,k)=>{const _=k*2-1,E=j*2-1,L=_*_+E*E,P=s+d*E+25*de(R+_*2)+9*Be(5*_+R*2)+5.8*de(_*14),C=r+_*l,e=Math.max(kt(P,C),v1(P,C));return[P,Ut+.054-.55*L*L+.052*de(27*k+R+E*4)+.037*Be(18*j+5*_)-.88*e,C]},z%3?D:N,(j,k)=>.99+.27*de(12*j+6*k+R)+f()*.17)}const o=(z,w,r,s)=>{const d=r*(.62+f()*.73),l=r*(.57+f()*.9),R=f()*8,j=[-.25,.38,.82,.98],k=[.81,1,.65,.04];t.patch(6,3,(_,E)=>{const L=_*6.283185307+R+.27*E,P=k[E*3]*(.87+f()*.29);return[z+d*P*de(L),Ut+j[E*3]*r*(.92+f()*.15),w+l*P*Be(L)]},s,(_,E)=>.24+.69*E+.15*f(),!0)};for(let z=0;z<(a?165:291);z++){const w=-1510+2820*f(),r=25+f()**1.35*539,s=E0(w)-r;if(s>-940&&s<-391&&w<-254&&w>-762||s>-551&&w>-504&&w<-227||w>-62&&w<365&&s>-426)continue;const d=2.2+6.4*f();for(let l=0;l<6;l++)o(s+29*f(),w+24*f(),d*(.56+.68*f()),l%3?b:4806194)}for(let z=0;z<(a?177:310);z++){const w=z%2?-1:1,r=293+1476*f(),s=(f()>.5?1:-1)*(94+f()*24);for(let d=0;d<3;d++)o(s+(f()-.5)*6,w*r+f()*17,1.87+f()*5.3,d%2?b:6449463)}}const{sin:Ee,cos:nt,PI:Q0}=Math,Ue=2*Q0;function wt(t){let a=t;return()=>(a=Math.imul(1664525,a)+1013904223>>>0,a/4294967296)}const D0=t=>144+2.9*Ee(t*.035)-.88*nt(t*.19)+.35*Ee(t*.87),Ae=Ut,It=4935990,yt=6844994,P0=9344588,Tt=7888965,J0=(t,a,m,f)=>[t[0]+a,t[1]+m,t[2]+f],V=(t,a,m,f)=>J0(t,a*Ee(m),f,a*nt(m));function x1(t){const a=T0();t.onBeforeCompile=m=>{m.uniforms.vegetation={value:a},m.vertexShader=`varying vec3 groundPoint;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPoint=position;`),m.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D vegetation;varying vec3 groundPoint;
`+m.fragmentShader.replace("#include <normal_fragment_maps>",`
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
   `)},t.customProgramCacheKey=()=>"cape-wetland-v1"}function b1(t,a,m){const f=wt(19590721),D=(P,C)=>P+(C-P)*f(),N=new Q,b=new Q,x=new Q;N.box([0,Ae-.22,0],[272,.42,5200],6448963),g1(N,m);for(const P of[-1,1]){const C=(e,n)=>183+Ee(n*.012)*13+nt(n*.016)*7+35*nt(n*.0031)+e;for(const e of[-1,1])N.patch(3,184,(n,i)=>{const u=P*(165+i*1585),y=(C(0,u)-134)*ee.smoothstep(i,0,.12);return[e*(133+n*y),Ae-.06-.039*n-.302*n**6+.076*Ee(i*55+n*22),u]},7829569,(n,i)=>.65+n*.16+.16*Ee(n*8-i*11))}for(const P of[-1,1]){const C=(n,i,u)=>[(D0(i)+n)*P,Ae+u,i],e=[[-13,-.016,6907455],[-4,.05,7826503],[-2,.21,7828290],[-1.16,.17,8548939],[0,-.18,7497034],[1.2,-.37,5986873],[3.8,-.62,4741433]];for(let n=1;n<e.length;n++){const[i,u]=e[n-1],[y,A,I]=e[n];N.patch(1,640,(c,v)=>C(i+c*(y-i),(v-.5)*1140,u+c*(A-u)+.039*Ee(v*1201)),I,()=>.78+f()*.3)}for(let n=0;n<164;n++){const i=n*6.4-490;if(Math.abs(i)<59||P===a&&i>57&&i<113||P===1&&Math.abs(i)>340)continue;const u=(f()*26+104)*P,y=D(.53,3.15);kt(u,i)||n%3===1&&Math.abs(i)<140||N.ball([u,Ae-.38,i],[y*1.87,y,y*1.54],n%3?4478508:5529394,5)}}const M=N.bake(t,"INFERRED · dunes and low coastal scrub",.015,.97);M.castShadow=!1,M.material.flatShading=!0,x1(M.material);const h=wt(19711217);for(const P of[-1,1]){for(let C=0;C<1120;C++){const e=h()*500-246,n=(h()*32+99)*P;if(kt(n,e)||P===a&&e>65&&e<109&&n*P<125||P===-1&&(Math.abs(e+82)<12||Math.abs(e-128)<12))continue;const i=[n,Ae,e],u=h(),y=(.41+u*u*2.2)*(e>20&&e<70?.54:1),A=h()*6.28;b.patch(6,3,(I,c)=>V(i,(.12+1-c*c)*y*(.78+.25*Ee(A+I*Ue*2+c*2.66)),I*Ue,(.94*c-.16)*y),C%3?4675116:7239228,(I,c)=>.26+.55*c+h()*.43,!0)}for(let C=0;C<(m?190:362);C++){const e=(h()-.5)*244,n=(D0(e)-h()*1.68+.1)*P;for(let i=0;i<6&&!kt(n,e);i++){const u=[n+h()-.5,Ae-.15,e+h()-.5],y=.35+h()*.94,A=h()*Ue;b.patch(1,2,(I,c)=>V(V(u,.023*(1-c)*(I-.5),A,0),.24*c*c,A+1.57,y*c),i%2?8419399:9535298,(I,c)=>.55+.64*c)}}}const o=wt(19680927);for(let P=0;P<(m?640:1380);P++){const C=o()**1.53,[e,n]=lt(129-C*24,39+o()*23),i=a*e,u=P%7===0?10125379:P%3===0?7764024:5989166,y=(.055+.21*o()**1.7)*(1+.45*nt(i*2.3+n*1.73));for(let A=0;A<5;A++){const I=[i+o()*.36,Ae-.044,n+o()*.38],c=o()*Ue,v=y*(.6+o()*.93),p=.016+o()*.047;b.patch(1,2,(g,S)=>V(V(I,.72*v*S*S,c,v*S),(g-.5)*p*(1.13-S),c+1.57,.022*g),u,(g,S)=>.36+.66*S)}}const z=b.bake(t,"INFERRED · wetland fringe",0,.97);z.material.flatShading=!0;const w=p1(m),r=new Q,s=wt(111869),d=wt(20080721),l=(P,C,e,n)=>{const i=s()*Ue,u=()=>s()<.33?It:s()<.75?yt:P0;for(let y=0;y<(m?8:12);y++){const A=i+y*2.41,I=C*(.23+s()*.77),c=V(P,I,A,s()*.69-.23),v=V(P,.44*I,A+.21,.07);x.rod(P,v,.024*e,Tt,.014*e,5),x.rod(v,c,.014*e,Tt,.006*e,4);const p=.41+.43*d();y%4!==2&&w.fork(c,C*p,A,1.24);const g=u();for(let S=0;S<(m?5:7);S++){const q=n+S*2.75+A,B=C*(.273+s()*.29),J=.12+s()*.45,G=.59+.45*s();x.patch(1,2,(ae,O)=>V(V(c,B*(O-.21),q,O*J*B-.22*O*O),(ae-.5)*B*(1.08-O*O)*.088,q+1.57,.026*(ae-.5)),g,(ae,O)=>G*(.7+.39*O))}}},R=(P,C,e,n)=>{const i=[P,Ae-.27,C],u=s()*Ue,y=V(i,.38,u,.53*e),A=V(y,.25,u-.25,e*.47),I=s()>.67?4798508:5850677;r.rod(i,A,.028*e,I,.012*e,5),x.rod(i,y,.027*e,I,.017*e,8),x.rod(y,A,.017*e,I,.045,6);const c=n?8:5;for(let v=0;v<c;v++){const p=v*2.4+u,g=v/c,S=V(y,.25*g,u-.25,e*.38*g),q=V(S,(.13+.065*s())*e,p,.111*e),B=V(q,.079*e,p+.17,.081*e),J=V(q,.031*e,p,.065*e);if(r.ball(J,[e*.149,e*.082,e*.135],v%3===1?It:yt,5),x.rod(S,q,.011*e,I,.049,5),x.rod(q,B,.05,I,.013,4),n){const G=V(q,.19*e,p-.83,.052*e);x.rod(q,G,.035,I,.01,4),l(G,e*.14,.89,p+.3),l(B,.125*e,1,p)}else{const G=.077+.051*s();x.ball(B,[e*G,e*.066,e*G],v%2?It:yt,5);const ae=V(q,.083*e,p+.83,e*.072);x.rod(q,ae,.038,I,.007,4),x.ball(ae,[e*.124,e*.046,e*.111],v%2?yt:It,5)}}if(n){for(let v=0;v<9;v++){const p=v*2.421,g=.041+.44*d(),S=V(i,g*.71,u,g*e),q=V(S,.27+.21*d(),p,.18),B=V(q,.15+.47*d(),p+.26,.06+d()*.26);x.rod(S,q,.064,I,.048,6),x.rod(q,B,.048,I,.011,6),v%3===1&&x.rod(q,V(q,.35,p-.9,.16),.029,Tt,.009,5)}for(let v=0;v<44;v++){const p=v*2.398,g=.011+s()*.48,S=V(V(i,g*.71,u,g*e),(.027-.018*g)*e,p,0);x.patch(1,2,(q,B)=>V(J0(S,.022*Ee(2.8*B+v),e*.092*B,.018*nt(B*5+p)),(q-.5)*.094,p+1.57,.021*nt(q*4.2)),v%3?6507320:4469806)}}},j=(P,C,e)=>{const n=[P,Ae-.1,C];for(let i=0;i<16;i++){const u=i*2.399,y=s()*.84+.27,A=V(n,e*y*.65,u,e*(1.08-.46*y));x.rod(n,A,.014*e,Tt,.009*e,4);for(let I=-4;I<=4;I++){const c=u+I*.158,v=e*(.55-.011*I*I);x.patch(1,2,(p,g)=>V(V(A,v*g,c,g*v*(1-y)-.24*g*g*e),(p-.5)*(.029+g*(1-g)*.24)*e,c+.5*Q0,.03*e*Ee(I)),(i+I)%3?yt:P0,(p,g)=>.57+.5*g)}}};for(const[P,C,e]of i1){const[n,i]=lt(P,C);R(a*n,i,e,!0)}for(const[P,C,e]of[[124,55.7,1.33],[122.1,44.8,1.8],[123.6,46.2,1.2],[123.1,61.6,1.48],[120,53.45,1.3],[112,62,1.4],[118.2,37.7,1.09],[118.7,45.1,1.22],[122.7,52.31,1.19],[118.5,51.53,1.47],[118.3,52.8,1.23],[117.4,54,1.15],[117,51.32,1.51],[117,49.9,1.21],[117.5,49.6,.85],[122,46,1.12]]){const[n,i]=lt(P,C);j(n*a,i,e)}for(let P=0;P<90;P++){const C=P%3?a:-a,e=s()*504-244;if(Math.abs(e)<94||Math.abs(e-125)<41||C===-1&&Math.abs(e)<90)continue;const n=C*(96+s()*40);kt(n,e)||R(n,e,4+s()*9,!1)}for(let P=0;P<(m?336:578);P++){const C=d()*50+24,e=107+24*d();if(Math.abs(C-51)<3&&e>118)continue;const[n,i]=lt(e,C),u=a*n,y=.34+1.02*d()**2;for(let A=0;A<3;A++){const I=V([u,Ae-.09,i],y*d()*.75,Ue*d(),A*y*.21);w.fork(I,y*.82,d()*Ue,.82+d()*.48)}}const k=w.bake(t),_=r.bake(t,"INFERRED · distant coastal crowns",0,.89);_.visible=!1;const E=x.bake(t,"INFERRED · coastal pines and palmetto fans",0,.87);E.material.flatShading=!1;function L(P){return E.visible===P?!1:(k.visible=E.visible=z.visible=P,_.visible=!P,!0)}return{soil:M,shrubs:z,canopy:E,detail:L}}const Te=9869456,Ge=5395284,ne=14999497,oe=13092284,X=8818835,Oe=3356986,_0=10634028,q0=4804405,w1=14985800,{sin:y1}=Math;function rt(t){const a=y1(94.117*t)*43758.545;return a-Math.floor(a)}function M1(t,a,m,f,D,N){const b=(r,s,d,l,R,j,k)=>t.box([r,s,d],[l,R,j],k),x=(r,s,d=0)=>{const[l,R]=w0(s,r);return[l,-4.89+d-.76*Math.min(1,s*8),R]},M=(r,s,d,l)=>{a.patch(1,92,(R,j)=>x(r+(s-r)*R,j,d),l,(R,j)=>.92+.09*rt(197*j))};M(-24,24,-.048,Te),M(-7.8,7.8,-.029,q0);for(const r of[-1,1]){M(r*8,r*20,0,11840929);for(const s of[8,20])M(r*s,r*(s+.46),.027,oe);for(const s of[10,13,16,19])M(r*s,r*(s+.924),.01,9999496);for(let s=0;s<41;s++){const d=x(21.5*r,(s+.4)/41,.391);t.box(d,[.17,.86,.17],ne),f&&s%3===0&&m.box([d[0],d[1]+.47,d[2]],[.28,.15,.28],16426335)}}for(const r of[-1,1]){const s=r<0?-80:82,d=(l,R,j)=>[s*(1-R*.32),-5.602+.71*R+j,l+r*5];for(const[l,R,j,k]of[[-4,4,0,Ge],[-3.51,-3.39,.036,ne],[3.4,3.53,.036,ne]])a.patch(1,1,(_,E)=>d((R-l)*_+l,E,j),k);for(let l=0;l<9;l++){const R=d(0,l/9,.049);a.box(R,[1.36,.029,.09],ne)}a.box([0,-5.615,r*105],[166,.103,5],Ge);for(const l of[-1,1])a.box([0,-5.536,r*105+l*2.2],[166,.025,.116],oe);a.box([r*36,-5.65,r*71],[6,.151,62],Ge);for(const l of[-32,36]){const R=r*57,j=(k,_)=>[R+k*(1-(_+5.6)*.042),_,l];for(const k of[-1,1])t.rod(j(k,-5.6),j(k,14),.075,X,.052,6);for(let k=0;k<13;k++){const _=-5.53+k*1.48;t.rod(j(k%2===0?-1:1,_),j(k%2===0?1:-1,_+1.48),.043,X,.043,5),k%2===0&&t.rod(j(-1,_),j(1,_),.047,_0,.047,5)}b(R,13.6,l,3.1,.136,1.6,Oe);for(let k=-2;k<=2;k++)for(let _=0;_<2;_++){b(R+k*.562,13.93+_*.54,l,.5,.5,.4,X);const E=[R+k*.562,13.93+_*.54,l-Math.sign(l)*.213];f?m.box(E,[.402,.402,.02],16767903):t.box(E,[.402,.402,.02],ne)}}}for(let r=0;r<3;r++){const s=-39+19*r,d=61+r%2*3,l=13.63,R=4.46-r*.29,j=14.66,k=-5.64+R;b(s,-5.614,d,l+4,.238,j+5.25,Te),b(s,-5.726+R*.5,d,l,R,j,11513510),b(s,k,d,l+.72,.4,j+.72,ne),b(s,k-.38,d,l+.27,.39,j+.27,Oe);for(const _ of[-1,1]){const E=s+_*l*.5;b(E,k+.29,d,.21,.41,j+.64,oe),b(E,k-.94,d,.18,.91,j*.79,4281191);for(let L=-3;L<=3;L++)b(E+_*.038,k-.945,d+L*j*.115,.118,.916,.125,ne);for(const L of[-1,1])t.rod([E,-5.493,d+L*j*.47],[E,k+.4,d+L*j*.47],.111,X,.1,6);for(const L of[-4.57,.08,4.4]){const P=d+_*j*.505;b(s+L,k-R*.461,P,3.6,R*.812,.25,X);for(let C=-6;C<=6;C++)b(s+L+.243*C,k-R*.459,P+_*.139,.052,R*.71,.05,Te);b(s+L,k-.34,P+_*.285,3.98,.16,.67,ne),f&&m.box([s+L,k-.45,P+_*.415],[.792,.085,.122],ne)}}for(let _=0;_<3;_++){const E=s+2.79*_-3.2;b(E,k+.91,d-.84,2.2,1.75,4.19,X);for(let L=0;L<5;L++)b(E,k+.591+L*.211,d+1.249,1.86,.089,.067,Oe);t.rod([E,k+.51,d-1.27],[E,k+2.47,d-1.27],.53,k1(_),.53,9),t.rod([E,k+2.04,d-1.27],[E,k+2.63,d-1.27],.69,Te,.77,9)}}for(const r of[-1,1]){const s=75.3+r*.236;t.rod([-74,-1.8,s],[21,-1.8,s],.226,r<0?X:oe,.226,8);for(let d=0;d<17;d++){const l=-73+d*5.73;b(l,-3.56,s,.145,4.38,.172,X),b(l,-2.14,s,.423,.172,.89,_0)}}for(const r of[-1,1]){for(const s of[141,226,361,462,705])if(a.box([0,-5.636,r*s],[161,.164,4.8],Ge),f)for(let d=0;d<23;d++)m.box([-77+d*6.8,-5.29,r*(s+.93)],[.285,.58,.285],w1);for(let s=0;s<5;s++){const d=17+s*12,l=159*r;t.rod([d,-5.63,l],[d,-1+s%2,l],4.2,oe,4.2,D?12:24),t.rod([d,-1.3+s%2,l],[d,-.89+s%2,l],4.31,X,4.33,D?12:24),t.rod([d,-.88+s%2,l],[d,.016+s%2,l],4.31,ne,.85,D?12:24),b(d,-3,l+4.19,.767,6.74,.12,X),b(d,-4.6,l-6,3.48,1.59,2.46,X)}}if(!N)return;a.box([-662,-6.175,-518],[338,.99,324],4937270);for(const r of[-1,1]){for(const s of[-1,1])a.box([-657+149*s,-5.568,-498+67*r],[7,.17,146],Ge),a.box([-657+73*s,-5.568,-498+139*r],[156,.17,7],Ge);a.box([-862,-5.556,-501+194*r],[682,.241,7],Ge),a.box([-834,-5.589,-481+193*r],[599,.18,1.84],oe)}a.box([-817,-5.582,-491],[8,.229,992],Ge),a.box([-681,-5.611,-489],[249,.258,260],Te);const h=-683,o=-495;b(h,47,o,111,105.4,115,9604740);for(const r of[-1,1]){for(const s of[-1,1]){const d=o+29*s;b(h+56*r,54,d,5,120,16,oe),b(h+56*r,47,d-19,5,105.2,24,Oe),b(h+58.59*r,48,d-19,.48,104.75,20,6776934);for(let l=0;l<17;l++)b(h+58.91*r,5+l*5.79,d-19,.11,.47,20,oe)}b(h,53,o+56*r,119,118,12,oe);for(let s=0;s<32;s++)b(h+s*3.73-58,48,o+62*r,.671,105,.328,Te)}b(h,107,o,117,12,123,ne),b(h,18,o+97,86,47,86,X),b(h,41,o+99,88,1,83,oe);for(let r=0;r<9;r++)b(h-48+12*r,114.8,o-37,9,4,38,X);for(const r of[-1,1]){b(h+42.5*r,18,o+101,1.44,45.8,82,oe),b(h+42.9*r,35.8,o+101,1.3,3.84,74,Oe);for(let s=0;s<15;s++){const d=o+62.1+s*5.41;b(h+43.68*r,18,d,.97,47.6,.72,ne),s%3===1&&b(h+42.7*r,2,d,2.6,14,5.11,X),f&&s%2===1&&m.box([h+43.71*r,35.31,d],[.6,1.44,3.25],ne)}for(const s of[3.8,32.4,40.36])b(h+43.47*r,s,o+99,.62,1.56,81,X);for(const s of[-1,1])b(h+40*r,114,o+52*s,3.1,4.23,3.1,Oe),t.rod([h+40*r,113,o+52*s],[h+40*r,127,o+52*s],.55,X,.19,5),f&&m.box([h+40*r,127,o+52*s],[.82,1.17,.82],16728624)}for(let r=0;r<13;r++){const s=h-38.4+r*6.4;if(b(s,18,o+140,.95,47.2,2.11,oe),r%2===1){b(s,42.2,o+101,2.93,1.92,71,X);for(let d=0;d<3;d++)b(s,43.2,o+73+d*23,2.72,.24,19,ne)}}b(h,7,o+140,82,3.7,1.01,Oe);const z=h-81,w=o+116;a.box([z,-5.502,w],[65,.28,101],Te),b(z,5.51,w,33,22,75,oe);for(const r of[-1,1])for(let s=0;s<4;s++){const d=-1.81+5.1*s;if(b(z,d,w+r*37.54,27.92,2,.44,3490897),b(z+16.5*r,d,w,.51,2,71,3490897),f)for(let l=0;l<12;l++)rt(l+91*s)>.47&&m.box([z+r*16.78,d,w-34+6*l],[.17,1.67,3.5],16764810)}b(z+31,2.17,w,33,4.6,4.26,X),b(z+31,4.8,w,34,.88,5.1,oe),b(z,16.64,w,35.16,.76,77,ne);for(let r=0;r<5;r++)b(z+3.84,18.46,w-27+11*r,11,3.5,6.35,X);for(let r=0;r<13;r++){const s=-884-r%4*72,d=-665+93*Math.floor(r/4),l=34+rt(r)*17,R=27+rt(r+1)*39,j=6+14*rt(r+14);if(a.box([s,-5.55,d],[67,.18,78],Te),b(s,j/2-5.61,d,l,j,R,r%3?X:Te),b(s,j-5.35,d,l+1,.85,R+1,oe),b(s,j-3,d+R*.17,17,4.16,6,X),b(s,j-8,d+R*.5,l-5,2.17,.7,Oe),r%4===3){for(let k=0;k<4;k++)t.rod([s+31,-5.62,d+7*k],[s+31,j+10+3*k,d+7*k],2.28,X,1.83,7);b(s+30,j-1,d+11,5.62,1.3,31,oe)}}for(let r=0;r<24;r++){const s=h+66+rt(r+393)*35,d=o-100+9*r;b(s,-4.835,d,6,1.81,2.63,r%2?ne:q0)}}function k1(t){return t===1?oe:X}const{sin:Nt,cos:c0,PI:z1}=Math,Se=11813664,je=15706934,he=7897991,He=3159616,Xe=13554125,Ce=5463397,S1=()=>T0();function Le(t,a){const m=t.onBeforeCompile,f=t.customProgramCacheKey(),D=S1(),N=a==="tank",b=a==="deck",x=a==="tarmac";return t.onBeforeCompile=(M,h)=>{m.call(t,M,h),M.uniforms.padSurface={value:D},M.vertexShader=`varying vec3 localPos,baseNormal;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;baseNormal=normal;`),M.fragmentShader=`uniform mat3 normalMatrix;uniform sampler2D padSurface;varying vec3 localPos,baseNormal;
`+M.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 n0=abs(baseNormal);
   vec2 tile=n0.y>max(n0.x,n0.z)?localPos.xz:(n0.x>n0.z?localPos.zy:localPos.xy);
   vec4 raw=texture2D(padSurface,tile*`+(x?".043":N?".117":".85")+`);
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
    metalnessFactor=mix(.032,`+(N?".32":".68")+`,bare*(1.-dirtRate));
   `)+`
  `)},t.customProgramCacheKey=()=>f+"-cape-"+a,t}function R1(t,a,m,f,D,N,b,x,M=!0){const h=new Q,o=new Q,z=new Q,w=new Q,r=new Q,s=new Q,d=e=>{const n=Nt(127.1*e+47.51)*43758.5453123;return n-Math.floor(n)},l=f-2.46;function R(e,n,i){z.box(e,n,i)}R([-4,-5.46,0],[149,1,96],10394256);for(const e of[-84,-78,82])R([e,-5.73,0],[4,.1,3400],5658711);for(const e of[-1,1]){for(let n=0;n<11;n++){const i=e*(20+n*4.56),u=n%3?8882569:9079947;for(let y=0;y<14;y++){const A=5.97*y-41.7;R([i,-4.968,A],[4.516,.038,5.93],(y+n)%5?u:8421759)}}for(const n of[-1,1]){R([e*42,-4.925,5.4*n],[46,.06,.16],14466414);for(let i=0;i<55;i++)R([e*(19.8+i*.861),-4.888,5.14*n],[.43,.045,.48],i%2?2961458:16235057)}}for(let e=0;e<8;e++){const n=.048+.16*e;o.box([-4,-3.74+n,0],[32.15,.024,27.2],e%3?he:Ce)}for(const e of[-1,1]){for(let n=0;n<17;n++){const i=n*1.87-19;o.box([i,-1.3,e*13.54],[1.67,1.91,.07],n%3===0?6319472:4805726);for(const u of[-1,1])o.rod([i+u*.79,-2.25,e*13.6],[i+u*.79,-.35,e*13.6],.026,he);o.rod([i-.79,-.34,e*13.62],[i+.79,-2.25,e*13.62],.072,he),o.box([i,-.46,e*13.73],[.39,.16,.19],Xe),x&&r.ball([i,-.51,e*13.91],[.21,.11,.14],16763001,5)}for(let n=0;n<6;n++){const i=-2.66-.23*n;o.rod([-18,i,13.79*e],[9.6,i,13.79*e],.104,n%3===1?12568773:9476768);for(let u=0;u<10;u++)o.rod([-17+2.74*u,i,13.79*e],[-16.85+2.74*u,i,13.79*e],.156,He,.156,6)}for(let n=0;n<34;n++)o.box([-19.4+n*.93,.463,e*13.24],[.05,1,.06],je);for(const n of[.45,.94])o.box([-4,n,e*13.24],[31.23,.048,.048],je)}const j=Math.ceil((f+10)/6);for(let e=0;e<j;e++){const n=e*6;for(let i=0;i<4;i++){const u=i%2===0?1:-1,y=(A,I,c)=>i<2?[-13+A,n+I,3.26*u+c*u]:[-13+3.26*u+c*u,n+I,A];for(const A of[-2.65,-1.224,1.223,2.65])o.rod(y(A,0,0),y(A,1.19,0),.039,je);for(const A of[-1,1])o.box(y(3.03*A,.186,0),[.42,.44,.42],Se),o.rod(y(3.05*A,.218,0),y(2.44*A,.33,.014),.053,he);o.rod(y(-3,.18,0),y(3,.18,0),.09,Se),x&&(e%2===0||e===j-1)&&r.box(y(0,.46,.11),[.65,.074,.24],16765573)}for(const i of[-2.46,2.46])for(let u=0;u<2;u++)o.box([-13+i+.43*u,n+2.84,0],[.31,5.7,1.28],u?7437691:10394766);for(let i=0;i<(b?3:6);i++)o.box([-13.8+i*.29,n+3,-2],[.071,6,.22],i%2?Ce:he);if(e%2===0)for(const i of[-1,1])o.box([-13,n+2.65,i*3.074],[6,.31,.25],Se)}const k=j*6;for(const e of[-1,1]){for(const n of[k+1.4,k+2.8])o.box([-10,n,1.14*e],[21,.17,.13],Se);for(let n=0;n<15;n++){const i=-20+n*1.333;o.rod([i,k+1.46,e*1.14],[i+1.33,k+2.78,e*1.14],.055,Se),o.rod([i,k+2.78,e*1.14],[i+1.33,k+1.46,e*1.14],.049,Se)}o.rod([-13,k,e*2],[-13,k+1.56,e*.95],.61,Ce),o.rod([-13,k+7.64,0],[.03,k+2.82,e*1.14],.039,He),o.rod([-13,k+7.64,0],[-20,k+2.82,e*1.14],.035,He)}o.rod([-13,k+.9,0],[-13,k+9,0],.24,Se,.05),o.box([-18.4,k+1,0],[3.1,2.6,3.4],Se),o.box([-17.82,k+1.64,0],[2,.95,3.54],2502960);for(const[e,n]of H0){const i=(u,y,A)=>[e+y*c0(u),A,n+y*Nt(u)];R([e,-5.56,n],[17,.38,18],8815742);for(let u=0;u<12;u++){const y=Lt*u/12,A=Lt*(u+1)/12;o.rod(i(y,5.26,-5.43),i(y,5.26,1.12),.216,Xe,.19,8),o.rod(i(y,5.26,-5.12),i(A,5.26,-1.22),.079,Ce,.079,5),o.rod(i(y,5.26,-1.22),i(A,5.26,-5.12),.071,Ce,.071,5),o.rod(i(y,5.26,-5.42),i(y,5.26,-4.9),.36,he,.36,8),o.rod(i(y,2.06,8.15),i(y,2.06,9.32),.035,He,.035,5),o.rod(i(y,2.06,9.27),i(A,2.06,9.27),.036,je,.036,5)}for(const u of[-2.32,0,2.32]){const y=Math.sqrt(Vt**2-u*u);o.patch(36,1,(A,I)=>i(A*Lt,y+.05,X0+u+.105*I),9212822,void 0,!0)}o.rod([e,8.13,n],[e,8.4,n],2.18,he,2.18,17),o.rod([e,8.4,n],[e,9.98,n],.224,Xe,.224,9),o.tube([[e-2,8.34,n],[e-5.1,6.58,n],[e-6.65,2,n],[e-6.71,-4,n],[e-5,-4.7,n]],.134,Ce,6,15);for(const u of[-1,1]){const y=(A,I)=>[e+(-29-e)*A,I,n+.58*u];o.rod(y(0,-4.38),y(1,-4.38),.195,13750465,.195,7),o.rod(y(1,-4.38),[-29,-4.38,0],.195,13750465,.195,7);for(let A=1;A<10;A++)o.box(y(A/10,-5.04),[.38,1.16,.67],he)}}M1(o,z,r,x,b,M);for(const e of[-1,1])for(let n=0;n<13;n++)for(let i=0;i<4;i++){const u=(e+1)*50+i+4*n;if(d(u+77)<.58||e<0&&n>7||n===5||n===7)continue;const y=-56+i*36+9*d(u),A=e*(201+56*n+d(u+61)*11),I=d(u+74)**2*14+3.2,c=11+14*d(u+3),v=12+23*d(u+121),p=I-5.68,g=u%4===0?7568770:u%3?12630186:9538431;if(o.box([y,I*.5-5.68,A],[c,I,v],g),o.box([y,p,A],[c+.45,.36,v+.6],Xe),o.box([y,-5.63,A],[c+5,.22,v+8],Ce),n<6){o.box([y+c*.27,p+.72,A],[2.9,1.4,4.7],he),o.box([y-c*.1,p+.5,A-v*.27],[1.41,1,3.57],Ce),o.box([y,p-1.24,A-e*v*.5],[c*.86,1.11,.18],3622998),o.box([y-c*.5,p-1.15,A],[.172,1.01,v*.85],4215386);for(let S=0;S<3;S++)o.box([y+(S-1)*c*.24,-4.3,A-e*v*.51],[c*.18,3,.19],Ce)}if(u%8===2){const S=[y+c*.34,-5.71,A+v*.57],q=B=>[S[0],B,S[2]];o.rod(S,q(19),1.24,he,.6,8);for(let B=0;B<3;B++)o.rod(q(12+B*3),q(13.14+B*3),.84,Se,.78,8);x&&r.box(q(19.15),[.48,.37,.49],16736549)}}for(const e of[-1,1])for(const n of[-1,1])s.box([3*e,.056,3*n],[2.39,.112,2.39],2237996);const _=D?[[.93,3.39],[22,3.41],[24.8,3.39],[37.8,3.39]]:[[41.43,5.12],[65.59,5.1],[85.17,3.51]];for(const[e,n]of _)for(let i=0;i<32;i++){const u=Lt*i/32,y=A=>[(n+.018)*Nt(u),A,(n+.018)*c0(u)];w.rod(y(e-.194),y(e+.194),.038,12894648)}if(!D||N)for(let e=0;e<4;e++){const n=e%2===1?.4:-.4,i=e>1?.4:-.4;for(const u of[.26,1.27,2.47])w.rod([n,f+u,i],[-n,f+u+1,i],.031,Xe),w.rod([n,f+u,i],[n,f+u,-i],.039,Xe)}for(const e of[f*.18,f*.4,f*.63,f*.8,f-7])for(const n of[-1,1]){for(const i of[-.765,.741])h.rod([-10,e+i*.51,n*.787],[-4.7,e+i*.51,n*.787],.059,he);for(let i=0;i<6;i++){const u=-9.96+i*.87;h.rod([u,e-.38,n*.8],[u+.88,e+.38,n*.8],.053,Se),h.rod([u,e+.38,n*.8],[u+.88,e-.38,n*.8],.044,Se)}for(let i=0;i<5;i++){const u=-9.61+i*.93;h.rod([u,e+.36,n*.63],[u,e+1.37,n*.63],.025,je)}h.rod([-10,e+1.31,n*.63],[-5.28,e+1.31,n*.63],.021,je)}if(N){for(const e of[-1,1]){for(let n=0;n<7;n++){const i=e*.78,u=-9.73+n*1.04;h.rod([u,l+.11,i],[u+.86,l+.56,i],.019,Ce);for(const y of[.22,.56,1.19])h.box([u,l+y,e*.862],[.1,.074,.074],9331769,.015);h.rod([u,l+1.16,i],[u,l+1.32,e*.85],.015,He),h.rod([u,l+1.31,e*.852],[u+.94,l+1.31,e*.852],.033,je)}for(let n=0;n<12;n++)for(const i of[.24,1.89])h.disc([-4.103,l+i,e*(.86-.142*n)],u=>[-4.104,l+i+.012*c0(u),e*(.86-.142*n+.012*Nt(u))],6,he);for(let n=0;n<9;n++)h.box([-3.97+.239*n,l+1.963,e*.916],[.091,.022,.061],n%2?He:je,.004),h.box([-3.97+.239*n,l+.293,e*.916],[.091,.022,.061],n%2?He:je,.004)}for(const e of[-4.065,-3.99]){for(const n of[-1,1])h.box([e,l+1.13,n*.84],[.064,2.12,.076],Xe,.013);h.box([e,l+2.143,0],[.083,.122,1.75],Xe,.014)}for(let e=0;e<13;e++){const n=(e-6)/6;h.box([-3.92,l+.135,n*.75],[.185,.011,.058],e%2?je:He,0,[0,-.35,0])}}const E=o.bake(t,"INFERRED · pipe runs, crane, decks and service buildings",.33,.63),L=z.bake(t,"INFERRED · hardstand, slab joints and roads",.01,.87),P=h.bake(a,"INFERRED · hose, walkway, roller and threshold detail",.39,.49),C=w.bake(m,"INFERRED · joints, hatch edges and fasteners",.41,.46);if(s.bake(t,"INFERRED · launch table sockets",.1,.83),Le(L.material,"tarmac"),Le(E.material,"paint"),Le(P.material,"deck"),Le(C.material,"tank"),x){const e=r.bake(t,"INFERRED · utility lights");e.material.emissive.set(16758632),e.material.emissiveIntensity=2.1,e.castShadow=!1}return{frame:P,seams:C,truss:E,concrete:L}}const Lt=z1*2,F1=`varying vec2 pos;
 void main(){pos=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,eo=`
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
`,A1=eo+`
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
}`,j1=eo+`
uniform sampler2D radiance,sunlight;
uniform vec2 texel,invPixels;
uniform float intensity,localRoom;
#define projection optics
vec3 pointAt(vec2 uv){
 return vec3((2.*uv-1.+offsetNDC)*optics.xy,1.)*atDepth(uv);
}
${Ho}
${Xo}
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
}`;function C1(t,a,m,f){const D=1-ee.smoothstep(t.y,.025,.46),N=new Fe(a?12113645:2308444);a&&N.lerp(new Fe(16760969),D*.43).lerp(new Fe(11186103),f*.65);const b=new Fe(a?2318746:198420);a&&b.lerp(new Fe(3755633),D*.49).lerp(new Fe(5530230),f);const x=new ce(new u0(5200,40,24),new at({side:zo,depthWrite:!1,uniforms:{horizon:{value:N},solar:{value:t},zenith:{value:b},keyLight:{value:m},overcast:{value:f},day:{value:a?1:0},sunrise:{value:D}},vertexShader:`varying vec3 ray;void main(){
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
   }`}));return x.name="INFERRED · humid coastal sky",{sky:x,horizon:N,sunrise:D}}function E1(t,a,m,f,D,N,b,x,M){const h=new K,o=!!t.extensions.has("EXT_color_buffer_float"),z=new $0,w=new So,r={optics:{value:new p0},offsetNDC:{value:new r0},axes:{value:new Ro},eye:{value:new K},mist:{value:0},reach:{value:70},solar:{value:D},keyLight:{value:m.color},night:{value:N?0:1},overcast:{value:M},horizon:{value:b},sunrise:{value:x},shafts:{value:0},texel:{value:new r0},shadowProjection:{value:m.shadow.matrix},shadowDepth:{value:null},sunlight:{value:null},depthField:{value:null},radiance:{value:null},glass:{value:new K},invPixels:{value:new r0},intensity:{value:1.32},localRoom:{value:0},exposure:{value:N?1.15:1.31}},s={vertexShader:F1,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:Fo,uniforms:r},d=new at({...s,fragmentShader:A1,defines:{MARCH_COUNT:f?19:32}}),l=new at({...s,fragmentShader:j1}),R=new B0;R.setAttribute("position",new $t([-1,-1,0,3,-1,0,-1,3,0],3));const j=new ce(R,l);j.frustumCulled=!1,z.add(j);let k,_,E=!1;function L(){k?.dispose(),_?.dispose(),k=_=void 0,r.radiance.value=r.sunlight.value=r.depthField.value=r.shadowDepth.value=null}function P(){const e=t.getContext();if(e.isContextLost()||e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete launch render buffer")}function C(e,n,i,u,y){const A=t.getRenderTarget();if(E||!y){L(),a.fog=new Ao(b,.0015);try{t.render(a,e)}finally{a.fog=null}return!1}try{const I=!k||k.width!==n||k.height!==i;I&&(L(),k=new m0(n,i,{depthTexture:new jo(n,i,Co),colorSpace:o?W0:Zt,type:o?h0:v0})),t.setRenderTarget(k),I&&P(),t.render(a,e);const c=e.projectionMatrix.elements,v=r;v.eye.value.copy(e.position),v.optics.value.set(1/c[0],1/c[5],c[10],c[14]),v.offsetNDC.value.set(c[8],c[9]),v.axes.value.setFromMatrix4(e.matrixWorld);const p=u==="arm";v.invPixels.value.set(1/n,1/i),v.localRoom.value=p?1:0,v.exposure.value=p?.94:N?u==="grove"?1.03:1.15:1.31,v.intensity.value=p?1.58:1.25;const g=e.position.x<-6.5;if(p&&!g&&h.set(-1.374,m.target.position.y-.71,0),Ko(p&&!g?Yo(e,h,3.5,"hatch"):void 0,e,i,v.glass.value),v.radiance.value=k.texture,v.depthField.value=k.depthTexture,v.shadowDepth.value=m.shadow.map?.depthTexture??null,v.sunlight.value=k.texture,v.shafts.value=0,N&&v.shadowDepth.value&&m.castShadow&&u!=="ascent"&&u!=="shore"){const S=u==="grove",q=Math.min(.5,Math.sqrt((f?38500:97e3)/(n*i))),B=Math.max(2,Math.round(n*q)),J=Math.max(2,Math.round(i*q));v.mist.value=S?.021:p?.003:91e-5,v.reach.value=S?21:p?46:227,_||(_=new m0(B,J,{depthBuffer:!1,type:o?h0:v0})),j.material=d,t.setRenderTarget(_),I&&P(),t.render(z,w),v.sunlight.value=_.texture,v.texel.value.set(1/B,1/J),v.shafts.value=1}return j.material=l,t.setRenderTarget(A),t.render(z,w),!0}catch(I){return L(),E=!0,t.setRenderTarget(A),console.warn("Cape lighting fallback",I),t.render(a,e),!1}finally{t.setRenderTarget(A)}}return{draw:C,release:L,dispose(){L(),R.dispose(),d.dispose(),l.dispose()},get shafts(){return r.shafts.value===1},get pixels(){return(_?.width||0)*(_?.height||0)}}}const D1=`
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
}`,P1=new Eo(new K(0,1,0),-ut+.012);function _1(t){const a=P1.clone().applyMatrix4(t.matrixWorldInverse),m=new p0(...a.normal.toArray(),a.constant),f=t.projectionMatrix.elements,D=new p0((Math.sign(m.x)+f[8])/f[0],(Math.sign(m.y)+f[9])/f[5],-1,(1+f[10])/f[14]),N=m.dot(D);N<.001||(m.multiplyScalar(2/N),f[2]=m.x,f[6]=m.y,f[10]=1+m.z,f[14]=m.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert())}function q1(t,a,m,f,D,N,b){const x=new V0,M=new dt,h=new at({uniforms:{mirrored:{value:null},mirrorVP:{value:M},solar:{value:D},radiance:{value:N},day:{value:D.y<0?0:1},time:{value:0},projective:{value:0},horizon:{value:b}},vertexShader:`varying vec3 at; varying vec4 uvq; uniform mat4 mirrorVP;
   void main(){
    vec4 v=modelMatrix*vec4(position,1.);
    at=v.xyz;uvq=mirrorVP*v;
    gl_Position=projectionMatrix*viewMatrix*v;
   }`,fragmentShader:D1}),o=new ce(new L0(7e3,7200).rotateX(-Math.PI/2),h);o.position.y=ut,o.name="INFERRED · coastal water",t.add(o);const z=!!a.extensions.has("EXT_color_buffer_float");let w;const r=new dt;let s=0;r.elements[0]=NaN;function d(j,k,_,E,L=!1){o.visible=!0,h.uniforms.projective.value=1;const P=Math.min(.62,Math.sqrt((f?98e3:233e3)/(k*_)))*(L?.66:1),C=Math.max(2,Math.round(k*P)),e=Math.max(2,Math.round(_*P));h.uniforms.time.value=E;const n=!w||w.width!==C||w.height!==e;n&&(w?.dispose(),w=new m0(C,e,{type:z?h0:v0,colorSpace:z?W0:Zt}),h.uniforms.mirrored.value=w.texture);const i=l1(j,x);if(!n&&i.equals(r))return;_1(x);const u=a.getRenderTarget(),y=m.position.clone();o.visible=!1;const A=a.xr.enabled;try{a.xr.enabled=!1,m.position.copy(x.position),a.setRenderTarget(w),a.clear(),a.render(t,x),M.copy(i),r.copy(i),s++}finally{a.setRenderTarget(u),a.xr.enabled=A,m.position.copy(y),o.visible=!0}}function l(){o.visible=!1,w?.dispose(),w=void 0,h.uniforms.mirrored.value=null,h.uniforms.projective.value=0}function R(j){l(),o.visible=!0,h.uniforms.time.value=j}return{reflect:d,sheet:o,ambient:R,reset(){r.elements[0]=NaN},get count(){return s},get pixels(){return w?w.width*w.height:0},release:l,dispose(){o.removeFromParent(),w?.dispose(),o.geometry.dispose(),h.dispose()}}}const{sin:se,cos:Re,PI:xe,sqrt:I1}=Math,it=xe*2,ve=14934745,tt=16776690,re=9475733,ot=1514270,ct=3159097,T1=2508151,ie=6383464,l0=11962434,Bt=12006433,f0=15246128,Rt=(1.95-.62)/3,Ft=1/I1(1+Rt*Rt),Xt=Ft*Rt,zt=-1.71,Mt=.455,N1={x:-1.374};function ft(t=0,a=0,m=0){return[N1.x+Xt*t-Ft*m,zt+Ft*t+Xt*m,a]}const Kt=new K(Xt,Ft,0),Yt=new K(-Ft,Xt,0),to=new K(0,0,-1),oo=new Wt().setFromRotationMatrix(new dt().makeBasis(to,Yt,Kt));function I0(t,a){t.quaternion.copy(oo),t.position.set(...ft(-.116,0,-2.57)),t.position.y+=a,t.updateMatrixWorld(!0)}function L1(t,a,m){const f=ee.smoothstep,D=f(m,0,.86),N=f(m,.16,1),b=f(m,.41,.94),x=new K(t.aspect<.74?-3.585:-3.19,a-1.14,-.053),M=new K(...ft());M.y+=a;const h=t.position.copy(x).lerp(M,f(m,0,.42));h.addScaledVector(Yt,-b*.96),h.addScaledVector(to,b*.21),h.addScaledVector(Kt,-b*.488);const o=new K(...ft(-.554,-.354,-1.151));o.y+=a,h.lerp(o,f(m,.71,1));const z=new Wt().setFromRotationMatrix(new dt().lookAt(x,M,new K(0,1,0))),w=new Wt().setFromRotationMatrix(new dt().lookAt(Yt,new K,Kt)),r=oo.clone().multiply(new Wt().setFromEuler(new Do(-.16,xe,0,"YXZ")));t.quaternion.copy(z).slerp(w,f(D,0,.66)).slerp(r,f(N,.09,1))}function B1(t,a,m){const f=new ue,D=new ue,N=new ue,b=new ue;f.position.y=m,f.name="INFERRED · opening in the boost cover",D.position.set(...ft(0,Mt,.085)),N.position.copy(D.position).negate(),f.add(D),D.add(N),t.add(f);const x=new Q,M=new Q,h=new Q,o=new Q,z=new Q,w=c=>.62-(c+.25)*Rt,r=.449,s=(c,v,p)=>{x.patch(88,6,(g,S)=>{const q=ee.lerp(c,v,S),B=w(q),J=p?Math.asin(r/B):0,G=J+g*(it-2*J);return[-B*Re(G),q,B*se(G)]},ve,(g,S)=>.988-.019*Re(it*16*g)-.009*se(S*7),!p)};s(-3.25,zt-.455,!1),s(zt-.455,zt+.455,!0),s(zt+.455,-.25,!1);function d(c,v,p,g,S,q,B,J,G=0){c.box(ft(v,p,g),[B,S,q],J,G,[0,0,-Math.atan(Rt)])}const l=ft;for(const c of[-1,1]){for(const[p,g,S,q]of[[.512,.098,-.068,ve],[.477,.084,-.024,re],[.451,.036,.024,ct],[.43,.017,.033,ot]])d(x,0,c*p*.92,S,2*p+.013,g,.081,q,.008),d(x,c*p,0,S,g,1.81*p,.082,q,.009);for(let p=-5;p<=5;p++){const g=.0836*p,S=.0772*p;x.rod(l(g,.461*c,.012),l(g,.461*c,.029),.012,ie,.011,6),x.rod(l(.507*c,S,.015),l(.507*c,S,.032),.011,ie,.011,6)}d(x,0,.411*c,-.162,.943,.044,.343,ie),d(x,.462*c,0,-.162,.053,.828,.342,re);for(let p=0;p<5;p++){const g=.17*p-.34;d(x,g,.402*c,-.071,.092,.039,.039,ot,.006),d(x,g,.395*c,-.061,.076,.027,.027,l0),d(M,g,.351*c,.042,.07,.087,.063,re,.009),M.rod(l(g,.352*c,.064),l(g,.352*c,.091),.018,ie,.016,6),d(M,g,.351*c,-.025,.073,.078,.066,ie,.009),M.rod(l(g,.346*c,-.043),l(g,.346*c,-.077),.017,ve,.018,7)}const v=c*.235;for(let p=-1;p<=1;p++){const g=p===0?M:x,S=p===0?.394:.493,q=v+.065*p;d(g,q,S,.068,.061,.113,.054,ie,.006),g.rod(l(q-.03,Mt,.085),l(q+.03,Mt,.085),.042,p===0?re:tt,.042,15)}x.rod(l(v-.114,Mt,.085),l(v+.114,Mt,.085),.019,l0,.019,8);for(const p of[-.409,.409])M.rod(l(p,c*.065,-.069),l(p,c*.324,-.069),.009,ie),d(M,p,c*.287,-.041,.061,.069,.061,ve);d(M,0,.283*c,.012,.883,.24,.071,ve,.021),d(M,0,.24*c,-.026,.828,.189,.064,tt,.016),M.rod(l(-.39,.298*c,-.072),l(.37,.298*c,-.072),.012,re)}const R=.192,j=.13;d(M,-.2,0,.016,.492,.359,.08,ve,.014),d(M,.404,0,.015,.087,.348,.074,ve,.007),d(M,-.2,0,-.024,.485,.355,.036,tt,.011);const k=(c,v,p=0)=>{const g=p||.175/Math.max(Math.abs(Re(c)),Math.abs(se(c)));return l(R+se(c)*g,Re(c)*g,v)};for(const c of[-1,1]){const v=.047*c;M.patch(56,2,(p,g)=>k(it*p,v,g===0?j:0),ve,void 0,!0);for(const[p,g]of[[.136,ot],[.153,re]])for(let S=0;S<32;S++){const q=S*it/32;M.rod(k(q,v,p),k(q+it/32,v,p),.009,g,.009,7),S%2||M.rod(k(q,v,.164),k(q,v+.013*c,.164),.006,ct,.006,6)}}M.rod(l(R,0,.045),l(R,0,-.046),.129,2308168,.129,36),M.rod(l(-.22,-.129,-.023),l(-.22,-.129,-.1),.074,ie,.065,16),M.rod(l(-.22,-.129,-.101),l(-.17,.188,-.101),.021,re),M.rod(l(-.189,.052,-.101),l(-.17,.188,-.101),.029,Bt),M.rod(l(-.13,.197,-.049),l(-.13,.197,-.106),.062,ct,.056,12);const _=new K(...l(-.215,-.169,.114));b.position.copy(_),N.add(b),M.rod(l(-.215,-.169,.05),l(-.215,-.169,.107),.078,ie,.064,18),h.rod(l(-.215,-.169,.116),l(-.195,.221,.116),.026,re),h.rod(l(-.205,.026,.116),l(-.195,.224,.116),.035,Bt);for(let c=0;c<9;c++)h.rod(l(-.195,.05+c*.018,.116),l(-.195,.056+c*.018,.116),.036,c%2?Bt:9184028,.036,12);h.rod(l(-.215,-.169,.108),l(-.215,-.169,.147),.043,ot,.039,8);for(const c of[-1,1])d(M,-.062,c*.287,.06,.072,.117,.01,f0);const E=h.bake(b,"INFERRED · manual release",.43,.39);E.geometry.translate(-_.x,-_.y,-_.z);const L=M.bake(N,"INFERRED · unified hatch",.18,.54),P=x.bake(f,"INFERRED · boost cover, reveals and seals",.14,.49),C=m-2.46,e=(c,v,p=.058)=>{const g=l(c,v,p);return g[1]+=m,g},n=(c,v,p)=>{const g=e(.66+2.566*(p-.5),c*.686),S=.033*se(it*4*v+.35*Re(p*33))*se(v*xe);return[ee.lerp(-2.14,g[0],v),ee.lerp(C+.094+2.032*p,g[1],v),c*(.913-.227*v+S+.005*se(p*72+v*3))]};for(const c of[-1,1]){o.patch(31,16,(g,S)=>n(c,g,S),14605264,(g,S)=>.87+.092*Re(g*xe*8+.35*Re(S*33)));for(const g of[.09,.4,.62,.91]){const S=Array.from({length:16},(q,B)=>n(c,B/15,g));o.tube(S,.012,re,6,24)}for(let g=0;g<3;g++){const S=C+.378+.227*g,q=-2.692+.137*g,B=(G,ae,O)=>[G,ae,O*c],J=[ct,T1,ie][g];o.box(B(q,S+.141,.852),[.175,.184,.062],re,.013),o.rod(B(q,S+.14,.849),B(q,S+.14,.775),.045,ie,.04,10),o.rod(B(q,S+.14,.81),B(q,S+.14,.775),.043,g===1?l0:tt,.043,6),o.tube([B(-4.004,S,.839),B(-3.536,S,.826),B(q-.21,S-.067,.752),B(q,S+.032,.697),B(q,S+.14,.775)],.021,J,9,26);for(let G=0;G<3;G++)o.rod(B(-3.9+.153*G,S,.832),B(-3.888+.153*G,S,.832),.025,tt);for(const G of[-1,1])for(const ae of[-1,1])o.rod(B(q+.069*G,S+.141+.067*ae,.825),B(q+.069*G,S+.141+.067*ae,.811),.009,ot,.007,6)}const v=-2.759,p=C+1.422;o.box([v,p,c*.868],[.624,.358,.083],re,.03),o.box([v,p,c*.823],[.586,.314,.023],tt,.012);for(let g=-2;g<=2;g++){const S=v+g*.106;o.rod([S,p+.045,c*.812],[S,p+.045,c*.782],.044,ct,.044,18),o.rod([S,p+.045,c*.782],[S,p+.045,c*.78],.038,ve,.038,18),o.rod([S,p+.045,c*.779],[S+.027*Re(g+3),p+.045+.026*se(g+3),c*.779],.002,Bt),o.box([S,p-.078,c*.81],[.078,.024,.011],ot)}for(const g of[.237,1.778])o.tube([[-3.67,C+g,c*.914],[-3.608,C+g,c*.79],[-3.48,C+g,c*.75],[-2.366,C+g,c*.75],[-2.27,C+g,c*.79],[-2.195,C+g,c*.914]],.024,f0,9);for(let g=0;g<4;g++)o.box([-3.88+g*.478,C+1.888,c*.883],[.446,.145,.045],ve,.015);for(let g=0;g<29;g++){const S=-3.963+.07*g;o.box([S,C+.134,c*.722],[.037,.016,.183],g%2?f0:ct,0,[0,.49*c,0])}}for(const c of[0,1]){const v=C+.12+1.986*c;o.patch(32,18,(p,g)=>{const S=g*2-1,q=e(c?1.943:-.623,S*.69);return[ee.lerp(-2.14,q[0],p),ee.lerp(v,q[1],p)+.035*se(xe*p)*Re(8*p*xe),S*(.913-.227*p)]},ve,(p,g)=>.876+.11*se(p*xe*8+.24*se(17*g)))}for(const c of[-1,1]){const v=(p,g)=>{const S=-.623+2.566*g,q=.696-p*.11;return e(S,c*q,.069-p*.393)};o.patch(7,16,v,ve,(p,g)=>.92-.13*p+.037*se(64*g))}for(let c=0;c<18;c++){const v=-3.89+.122*c;o.box([v,C+.124,0],[.119,.021,1.267],c%3===0?6778736:6975861);for(let p=-6;p<=6;p++)o.box([v,C+.138,.092*p],[.063,.009,.021],re,0,[0,p%2?.56:-.56,0])}for(const c of[-1,1]){const v=(p,g,S)=>e(p,g,S+.096);o.patch(11,18,(p,g)=>v(.51+1.49*g,c*(.69*p),.024*se(xe*9*p+g)*se(xe*g)),14606046,(p,g)=>.81+.11*Re(16*p*xe+g*.63)),o.patch(8,21,(p,g)=>v(-.594+1.17*g,c*(.508+.187*p),.011*se(11*xe*g+p)),13750206,(p,g)=>.79+.096*Re(11*xe*g+p));for(const p of[.52,.64,1.6])o.rod(v(p,.636*c,0),v(p,.492*c,0),.018,ie),o.rod(v(p,.561*c,0),v(p,.561*c,.046),.019,ot,.017,6);for(const p of[.72,.78,.84])o.rod(v(p,.246*c,.001),v(p,.48*c,.001),.011,c<0?re:ie)}for(const c of[-.53,.53]){o.box([-3.008,C+2.051,c],[1.795,.098,.249],ie,.01),z.box([-3.008,C+1.994,c],[1.675,.044,.185],tt,.012);for(let v=-5;v<=5;v++)o.box([-3+v*.146,C+1.971,c],[.009,.012,.221],re)}const i=new g0(16774361,3.67,4.4,2),u=new g0(14017791,1.42,3.9,2);i.position.set(-2.885,C+1.885,-.467),u.position.set(-2.122,C+1.465,.488),a.add(i,u);const y=z.bake(a,"INFERRED · fluorescent ceiling diffusers");y.castShadow=!1,y.material.emissive.set(16773852),y.material.emissiveIntensity=3.7;const A=o.bake(a,"INFERRED · apron, channels, grip plates and unions",.18,.62);function I(c){b.quaternion.setFromAxisAngle(Yt,-.88*ee.smoothstep(c,0,.22)),D.quaternion.setFromAxisAngle(Kt,1.801*ee.smootherstep(c,.14,1))}return{part:I,h:E,lid:L,rim:P,deck:A,hinge:D,lever:b,lights:[i,u]}}const{PI:Ke,cos:ge,sin:fe}=Math;async function sn(t,a,m={index:0,view:"tower"}){const f=a.launch_vehicle?.includes("IB"),D=a.id==="a1",N=a.id==="a5",b=!!a.crew.length&&!D,x=f?56:102,M=new $0,h=new ue,o=new ue,z=r1(a.launch_utc),w=!z.day,r=K0(z),s=a.id==="a12"?.88:w?0:.07,d=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<660,l=12142634,R=15000281,j=5396058;M.background=new Fe(w?265500:9750757),M.add(h,o);const k=z.direction,_=1-ee.smoothstep(k.y,.02,.56),E=new Fe(16774108);w?E.set(16771788):E.lerp(new Fe(16750421),_*.68).lerp(new Fe(15198707),s);const L=new Po(E),P=w?.91:(3.57-1.42*_)*(1-.72*s),C=w?new K(.58,.4,.71).normalize():k,e=new _o(w?8690382:12638719,w?7103069:10324333,w?.28:.78+.88*s),n=Uo();M.add(L,L.target,e,n.root);const i=new Q,u=new Q;function y(F,T,$,W,Y,qe,Ie){i.box([F,T,$],[W,Y,qe],Ie)}if(f){for(let F=0;F<8;F++){const T=Ke*F/4;u.rod([2.23*ge(T),1,2.23*fe(T)],[2.23*ge(T),23,2.23*fe(T)],.92,F%2===0?R:2434602,.92,20)}u.rod([0,0,0],[0,3,0],3.34,j,3.34,40),u.rod([0,22,0],[0,39,0],3.32,R,3.32,40),u.rod([0,23,0],[0,24.7,0],3.34,j,3.34,40)}else{const F=await Wo();F[0].traverse(T=>{!(T instanceof ce)||T.material.name!=="blinn8SG"||(T.material.onBeforeCompile=$=>{$.fragmentShader=$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92),smoothstep(.04,.18,diffuseColor.b-diffuseColor.r));`)})}),o.add(...F)}if(N)u.rod([0,39,0],[0,50,0],3.32,R,.18,40);else{const F=Vo(b);F.position.y=x,o.add(F),u.rod([0,x-17,0],[0,x-8,0],3.38,R,1.96,40),u.rod([0,x+2.8,0],[0,x+8.3,0],.34,R,.28,18),u.rod([0,x+8.3,0],[0,x+9,0],.28,R,.01);for(const T of[-1,1])for(const $ of[-1,1])u.rod([T*.4,x-.5,$*.4],[T*.25,x+3,$*.25],.055,R);b||(u.box([-1.31,x-1.92,0],[.08,1.12,1.02],j,.03,[0,0,-.39]),u.box([-1.37,x-1.91,0],[.085,1.01,.91],R,.035,[0,0,-.39]),u.box([-1.45,x-2.02,0],[.04,.22,.36],1714230,.015,[0,0,-.39]))}u.bake(o,"Launch vehicle study",.13,.51);const A=new Set;o.traverse(F=>{if(!(F instanceof ce))return;F.castShadow=F.receiveShadow=!0;const T=F.material;T instanceof d0&&!A.has(T)&&(T.roughness=.51,T.metalness=.086,Le(T,"tank"),A.add(T))});const I=Math.ceil((x+10)/6);for(let F=0;F<I;F++){const T=F*6;y(-13,T,0,7,.25,7,l);for(let $=0;$<4;$++){const W=(Y,qe)=>[-13+4.3*ge(.785+Y*Ke/2),qe,4.3*fe(.785+Y*Ke/2)];i.rod(W($,T),W($,T+6),.23,l),i.rod(W($,T),W($+1,T+6),.115,l),i.rod(W($+1,T),W($,T+6),.08,l);for(const Y of[.55,1.1])i.rod(W($,T+Y),W($+1,T+Y),.043,16491584)}}y(-13,x*.5,-.1,2.9,x+10,2.5,j);for(let F=0;F<8;F++)i.rod([-16.3,0,F*.57-2],[-16.3,x+5,F*.57-2],.14,R);const c=new ue,v=new ue;h.add(v),v.add(c),v.position.x=-10,c.position.x=10;const p=new Q,g=x-2.46;function S(F,T,$,W,Y,qe,Ie){p.box([F,T,$],[W,Y,qe],Ie)}for(const F of[x*.18,x*.4,x*.63,x*.8,x-7])S(-7.35,F,0,6.1,.78,1.51,l),p.rod([-10,F-2.9,0],[-5,F,0],.16,l),p.rod([-10,F+.63,0],[-3.2,F+.68,0],.12,R);if(!N){S(-6.01,g,0,8.9,.21,1.93,j);for(const F of[-1,1]){for(let T=0;T<9;T++)S(-9.8+T,g+.61,F*.87,.051,1.16,.052,R);for(const T of[.63,1.19])S(-5.93,g+T,F*.87,8,.058,.058,15312435);S(-2.86,g+1.08,F*.98,2.44,2.11,.11,R)}S(-2.86,g+2.16,0,2.51,.11,2.05,R);for(let F=0;F<54;F++)S(-10+F*.147,g+.11,0,.036,.022,1.66,9540241);for(const F of[-1,1]){for(let T=0;T<4;T++)S(-3.93+T*.68,g+1.1,.9*F,.05,2.04,.054,9411488);for(const T of[.48,.56,1.9])S(-2.94,g+T,F*.86,2.33,.031,.032,6121062);S(-3.29,g+1.66,.848*F,.12,.19,.06,16163871)}for(const F of[-.63,0,.63])S(-3.1,g+2.07,F,1.47,.065,.145,15005439)}const q=b?B1(o,c,x):null;if(q){for(const F of[q.lid,q.h,q.rim])Le(F.material,"paint");Le(q.deck.material,"deck")}const B=p.bake(c,"Service and access arms",.16,.65);Le(B.material,"deck"),y(-4,-2.54,0,32,5,27,j);for(const F of[-46,39])for(const T of[-28,27]){y(F,1.2,T,.31,13.8,.31,10133147);for(let $=-1;$<=1;$++)y(F+.62*$,8.2,T,.58,.53,.42,15592421);for(let $=0;$<7;$++)y(F,-4.6+$*1.82,T,.37,.7,.37,l);if(w){const $=new qo(F>0?16768694:13427967,12800,236,Ke*.24,.54,2);$.position.set(F,8.4,T),$.target.position.set(-1,x*(T>0?.18:.61),0),h.add($,$.target);const W=new ce(new Io(1.83,.32,.58),new i0({color:16768691}));W.position.copy($.position),h.add(W)}}for(const[F,T]of H0)i.ball([F,X0,T],[Vt,Vt,Vt],R,d?23:34);Le(i.bake(h,"INFERRED · Cape launch complex",.13,.72).material,"paint");const J=new ue;h.add(J);const G=b1(J,r,d);R1(J,c,o,x,!!f,b,d,w,!!a.pad?.startsWith("LC-39"));const ae=await new To().loadAsync("./media/earth.jpg");if(!t.closest("dialog")?.open)throw ae.dispose(),Error("Closed before render");const O=new ho({canvas:t,antialias:!0}),Qt=n1(d),At=a1(O.getContext());O.toneMapping=No,O.shadowMap.enabled=!0,O.shadowMap.type=Lo,O.shadowMap.autoUpdate=!1,L.shadow.autoUpdate=!1,L.shadow.radius=1.1;const y0=Math.min(O.capabilities.maxTextureSize,d?1024:2048);L.shadow.mapSize.set(y0,y0);const U=new V0(50,1,.028,8e3);let Ze,H=0,te=0,we=0,$e=0,M0=!1;const jt=Oo(a.id==="astp"?75:Number(a.id.slice(1))||11);jt.state="command";const{sky:pt,horizon:k0,sunrise:no}=C1(k,!w,E,s);M.add(pt);const ye=q1(M,O,pt,d,k,E,k0),mt=E1(O,M,L,d,k,!w,k0,no,s);let le=m.view,Ct=!0,ht=!0,z0=-1;t.dataset.altitude=z.solarAltitude===null?"untimed":z.solarAltitude.toFixed(2);function ao(){const F=H===0&&le==="grove",T=H===1&&b,$=L.shadow,W=F?28:T?16:H===0&&le==="shore"?176:118;if(F){const[qe,Ie]=lt(117,47);L.target.position.set(qe*r,3,Ie)}else T?L.target.position.set(-6,x-1,0):L.target.position.set(-4,x*.405,0);L.position.copy(L.target.position).addScaledVector(C,316);const Y=$.camera;Object.assign(Y,{left:-W,right:W,bottom:-W,top:W,near:40,far:585}),Y.updateProjectionMatrix(),$.bias=F?-27e-6:T?-14e-6:-17e-5,$.normalBias=F?.013:T?.0027:.04,$.needsUpdate=!0,O.shadowMap.needsUpdate=!0,ht=!1}const S0=t1(M,o,!!f,w,d,C),Jt=new g0(16755810,0,95);Jt.position.y=-4,o.add(Jt),ae.colorSpace=Zt;const vt=new ue,so=new ce(new u0(1,112,72),new d0({map:ae,roughness:.86}));vt.add(so);const ro=new ce(new u0(1.014,112,72),new at({vertexShader:`varying float mu;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    mu=dot(normalize(-p.xyz),normalMatrix*normal);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying float mu;
   void main(){gl_FragColor=vec4(.20,.58,1.,.63*pow(1.-abs(mu),3.6));}`,transparent:!0,depthWrite:!1,blending:N0}));vt.add(ro);const De=Gt.lat*Ke/180,We=Gt.lon*Ke/180,e0=new K(ge(De)*ge(We),fe(De),-ge(De)*fe(We)),gt=new ue;gt.position.copy(e0).multiplyScalar(1.005),gt.quaternion.setFromUnitVectors(new K(0,0,1),e0),gt.add(new ce(new Bo(.023,.028,44),new i0({color:16777215})),new ce(new $o(.016,36),new i0({color:16759330}))),vt.add(gt),M.add(vt);const R0=b?3:1,t0=matchMedia("(prefers-reduced-motion: reduce)"),io=new K(-fe(We),0,-ge(We)),co=new K(fe(De)*ge(We),-ge(De),-fe(De)*fe(We)),lo=e0.clone().multiplyScalar(k.y).addScaledVector(io,k.x).addScaledVector(co,k.z),fo=new Fe;let Me=!1,xt=!1,ke=!1;const Ve=()=>t0.matches&&!xt,Pe=()=>H===R0?6:H===0?7:5;let Et;function uo(F){Number.isFinite(F)&&(xt=!0,Me=!0,te=ee.clamp(F,0,Pe()),cancelAnimationFrame($e),we=0,st(performance.now()),bt())}function bt(){const F=ke&&!(H===0&&le==="shore");t.dataset.motion=Ve()||F?"still":Me?"paused":"live",t.dispatchEvent(new Event("padmotion"))}function st(F){if(M0||document.hidden)return;const T=!Me&&!Ve();if(T&&At.waiting()){$e=requestAnimationFrame(st);return}if(T||At.release(),we&&ke&&F>we&&F-we<44&&!Me&&!Ve()){$e=requestAnimationFrame(st);return}T&&we&&!ke&&Qt.sample(F-we);const $=we&&T?Math.min(.44,Math.max(0,(F-we)/1e3)):0;we=F,te+=$;const W=t.clientWidth,Y=t.clientHeight;if(!W||!Y)return;const qe=te>=Pe(),Ie=T&&(!qe||H===0&&le==="shore"),mo=Ie?Qt.pixels:d?46e4:108e4;t.dataset.budget=Ie?String(Qt.level):"still";const Dt=Math.min(devicePixelRatio,1.5,Math.sqrt(mo/(W*Y)));(t.width!==Math.floor(W*Dt)||t.height!==Math.floor(Y*Dt))&&O.setSize(W*Dt,Y*Dt,!1);const Qe=W/Y,Z=b&&H===2,Je=H===R0,pe=H===-1;vt.visible=pe;const me=ee.smoothstep(te,0,Pe());v.rotation.y=Je?Ke*.49:0,Jt.intensity=Je?2600*(1+fe(te*13)*.12):0,pt.visible=!Z&&!pe;const et=b&&H===1,Pt=Z?1:et?ee.smoothstep(te,2.36,4.97):0;q?.part(Pt),t.dataset.hatch=String(Math.round(Pt*100)),(Z||et)&&!Ze&&(Ze=Go(!0,jt.m,!0),M.add(Ze.root),I0(Ze.root,x),I0(n.root,x),Ze.update(jt)),Ze&&(Ze.root.visible=Z||et),n.root.visible=Z||et,(Z||et)&&n.update(jt,w?.16:.51);const n0=Z&&me<.65;if(J.visible=!Z,G.detail(H===0&&le!=="tower"||!Ie&&!Z&&!et)&&(ht=!0,ye.reset()),L.visible=e.visible=!Z||n0,L.castShadow=Ct&&!Z&&!pe,L.intensity=pe?3.31:P,pe?(L.target.position.set(0,0,0),L.position.copy(lo),L.color.set(16775661)):(L.color.copy(E),!Z&&(ht||Je||et&&z0!==Pt)&&(z0=Pt,ao())),ye.sheet.visible=!1,U.near=pe||Z?.023:H===1&&b?.045:.235,U.far=pe?45:Z?120:8e3,h.visible=o.visible=(!Z||n0)&&!pe,M.background=fo.set(pe?67345:Z?725013:w?463911:9288667),U.aspect=Qe,U.fov=Z?Qe<.85?86:68:H===0?51:68,U.clearViewOffset(),pe){U.fov=42;const ze=.52*(1-me);U.position.set(ge(De)*ge(We-ze),fe(De),-ge(De)*fe(We-ze)),U.position.multiplyScalar(4.4+1.06*Math.max(0,1/Qe-1)-me*1.73),U.lookAt(0,0,0),U.setViewOffset(W,Y,0,Y*.134,W,Y),gt.scale.setScalar((U.position.length()-1)*.45)}else if(Z)L1(U,x,me),pt.visible=n0;else if(H===0)f1(U,le,z,x,me);else if(H===1&&b){const ze=Qe<.74?-3.585:-3.19;U.position.set(ee.lerp(-9.1,ze,me),g+1.56-.24*me+.019*fe(Ke*10*me),.19-.243*me),U.lookAt(-1.374,x-1.71,0),U.fov=ee.lerp(68,Qe<.74?79:64,me)}else{const ze=Math.min(te,6);o.position.y=ze*ze*(1.25+ze*.052),U.position.set(47,x*.42+o.position.y,(x+5)*(Qe<.75?1.63:1.37)),U.lookAt(0,x*(Qe<.75?.25:.28)+o.position.y,0)}S0.update(Je?Math.min(te,6):null,o.position.y,U),pt.position.copy(U.position),U.updateProjectionMatrix(),U.updateMatrixWorld();const A0=H===0&&le==="shore";let a0="direct";if(!Z&&!pe){const ze=Je||H===0&&le==="tower";Ct&&(A0||ze)?ye.reflect(U,t.width,t.height,te,ze):ye.ambient(te),a0=mt.draw(U,t.width,t.height,Je?"ascent":H===0?le:"arm",Ct)?mt.shafts?"shafts":"air":"direct"}else mt.release(),ye.release(),O.render(M,U);T&&At.sent(),t.dataset.optics=a0,t.dataset.mode=H===0?le:Z?"cabin":pe?"earth":Je?"ascent":"access",t.dataset.water=String(ye.sheet.visible?ye.pixels:0),t.dataset.reflections=String(ye.count),t.dataset.air=String(a0==="shafts"?mt.pixels:0),t.dataset.dark=String(w),ke!==(me===1)&&(ke=me===1,bt()),t.dataset.elapsed=te.toFixed(3),Et?.(Math.min(te,Pe()),Pe()),!Me&&!Ve()&&(!ke||A0)&&($e=requestAnimationFrame(st))}function o0(F,T){cancelAnimationFrame($e),H=F-1,o.position.y=0,ht=!0,ye.reset(),Me=xt=T!=null,ke=!1,te=T==null?Ve()?8:0:ee.clamp(T,0,Pe()),we=0,Et?.(te,Pe()),st(performance.now()),bt()}const _e=()=>{cancelAnimationFrame($e),we=0,st(performance.now())},F0=()=>{xt=!1,Me=!1,Ve()&&(te=8),_e(),bt()};function po(){!Me&&!Ve()&&!(ke&&!(H===0&&le==="shore"))?(Me=!0,cancelAnimationFrame($e),_e()):((Ve()||ke&&(!Me||H!==0||le!=="shore"))&&(te=0,ke=!1),xt=!0,Me=!1,_e()),bt()}return addEventListener("resize",_e),document.addEventListener("visibilitychange",_e),t0.addEventListener("change",F0),o0(m.index,m.at),{show:o0,motion:po,seek:uo,resize:_e,get settled(){return ke},onClock(F){Et=F,F(Math.min(te,Pe()),Pe())},angle(F){le=F,o0(1)},setLighting(F){Ct=F,ht=!0,ye.reset(),_e()},altitude:z.solarAltitude,dispose(){Et=void 0,M0=!0,cancelAnimationFrame($e),removeEventListener("resize",_e),document.removeEventListener("visibilitychange",_e),t0.removeEventListener("change",F0),At.release(),ye.dispose(),mt.dispose(),L.shadow.dispose(),S0.dispose(),M.traverse(F=>{F instanceof ce&&(F.geometry.dispose(),F.material.map?.dispose(),F.material.dispose())}),O.dispose()}}}export{sn as padScene};
