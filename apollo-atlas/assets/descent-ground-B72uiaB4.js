import{h as Ae}from"./world-shader-Bu3udUaq.js";import{f as Ge,F as Pe,x as Ue,g as $e,y as Be,R as Ne,z as Ve,C as He,o as Xe,E as K,V as We,M as Ye,v as Ze}from"./three.core-DuG-FX9V.js";const j=.3048,ht=.45359237,g=Math.PI/180,Se=369185.2,gt=369692,Je=369802,Oe=369939.9,Ke=369972,_=1737400-1927.438,Fe=490279996708864e-2,Qe=26617e-10,xe=9.80665,se=5337.9,oe=46706.33,ie=.55*oe,ke=1/60,te=167.57*.0254,vt=37*.0254,pt=7*.0254,ce=5.6*j,qe=.21,{sin:k,cos:C,sqrt:we,hypot:N,max:Y,min:G,atan:et,atan2:be,abs:he,round:le,exp:tt}=Math,h=(n,r,t)=>Y(r,G(t,n)),Le=(n,r,t)=>n+(r-n)*t,nt=n=>(n=h(n,0,1),n*n*(3-2*n)),ue=n=>Fe/(_+n)**2,rt=()=>({get:Se,x:0,y:0,z:0,vx:0,vy:0,vz:0,pitch:0,roll:0,yaw:0,mass:0,fuel:0,thrust:0,throttle:0});function je(n,r){let t=0,e=n.length-1;for(;e>t+1;){const o=t+e>>1;n[o][0]<=r?t=o:e=o}return t}const fe=(n,r,t,e,o,a)=>n+(r-n)*o*o*(3-2*o)+a*o*(1-o)*(t*(1-o)-e*o),de=(n,r,t,e,o,a)=>6*(r-n)*o*(1-o)/a+t*(1-o)*(1-3*o)+e*o*(3*o-2);function mt(n,r,t=rt()){const e=n.records,o=je(e,r),a=e[o],s=e[o+1],u=s[0]-a[0],c=h((r-a[0])/u,0,1),f=l=>fe(a[l],s[l],a[l+3],s[l+3],c,u),v=l=>de(a[l],s[l],a[l+3],s[l+3],c,u),d=l=>Le(a[l],s[l],c);return t.get=h(r,Se,Ke),t.x=f(1),t.y=f(2),t.z=f(3),t.vx=v(1),t.vy=v(2),t.vz=v(3),t.pitch=d(7),t.roll=d(8),t.yaw=d(9),t.mass=d(10),t.fuel=d(11),t.thrust=d(12),t.throttle=d(13),r>=Oe&&(t.x=t.y=t.z=t.vx=t.vy=t.vz=0,t.throttle=t.thrust=0),t}function yt(n,r){const t=n.radar;if(r<t[0][0]||r>t[t.length-1][0])return null;const e=je(t,r),o=r-t[e][0]<=t[e+1][0]-r?e:e+1;return he(r-t[o][0])<=1.05?t[o]:null}const ne=[.114,.115,.252,.401,.925,.945],Q=[289.7,292.7,293.6,295,303,299];function ot(n){const r=n/oe;for(let t=1;t<Q.length;t++)if(r<=ne[t])return Le(Q[t-1],Q[t],h((r-ne[t-1])/(ne[t]-ne[t-1]),0,1));return Q[Q.length-1]}const at=()=>({gap:0,probe:0,slope:0,roughness:0,first:0});function ze(n,r,t=at()){const e=n.pitch*g,o=n.roll*g,a=(n.yaw-90)*g,s=C(e),u=k(e),c=C(o),f=k(o),v=k(a)*te,d=C(a)*te,l=s*v+u*f*d,D=s*d-u*f*v,z=c*d,y=-c*v,M=-u*v+s*f*d,I=-u*d-s*f*v,p=r(n.x+l,n.z+z),x=r(n.x+D,n.z+y),m=r(n.x-l,n.z-z),w=r(n.x-D,n.z-y),R=n.y+M-p,P=n.y+I-x,O=n.y-M-m,V=n.y-I-w;t.gap=G(R,P,O,V),t.first=t.gap===R?0:t.gap===P?1:t.gap===O?2:3;const b=1-qe/te,T=n.x-ce*u*c,U=n.z+ce*f;return t.probe=n.y-ce*s*c+G(b*I-r(T+b*D,U+b*y),-b*M-r(T-b*l,U-b*z),-b*I-r(T-b*D,U-b*y)),t.slope=et(N(p-m,x-w)/(2*te))/g,t.roughness=he(p+m-x-w)/2,t}function Re(n,r,t=!0){const e=N(n.vx,n.vz),o=Y(0,-n.vy),a=N(n.x,n.z),s=Math.acos(h(C(n.pitch*g)*C(n.roll*g),-1,1))/g,u=(10-.75*G(4,e/j))*j,c=t&&e<=4*j&&o<=u,f=t?c?s>9?"Too much tilt":r.slope>8||r.roughness>.65?"Uneven footing":a<=20?"On target":"Off target":"Outside the gear envelope":"Left the training area";return{speed:e,drop:o,offset:a,angle:s,slope:r.slope,roughness:r.roughness,verticalLimit:u,inEnvelope:c,outcome:f,touched:t}}const st=(n,r,t)=>n+h(r-n,-t,t),it=1.6,re=25;function Me(n,r,t,e){const o=h((r-n)*3.25,-6,6);return st(t,o,16*e)}function xt(n,r,t="guide"){if(n.get<Je||n.get>=Oe)throw RangeError("Take over between P66 and touchdown");const e={...n},o={...e},a=ze(e,r);let s=t,u,c=0,f=1/0,v=1/0,d=0,l=0,D=e.pitch,z=e.roll,y=h(le(e.vy/j),-24,8)*j,M=e.thrust,I=!1,p={...e},x=1,m=0;function w(){p={...e};const i=N(e.x,e.z),A=N(e.vx,e.vz);x=h(Y(2*i/(A+we(i)*.095+.1),we(i/.105),A/.24,e.y/1.39)+8,8,170),m=c+x}w();function R(i){u||f<1/0||i===s||(i==="guide"&&w(),i==="rate"&&(y=h(le(e.vy/j),-24,8)*j),i==="direct"&&(M=h(e.thrust,se,ie)),s==="guide"&&(D=e.pitch,z=e.roll),s=i,I=!1)}function P(){s==="guide"&&R("rate"),D=z=0,I=!1}function O(){s==="guide"&&R("rate"),I=!0}function V(i){u||f<1/0||(s==="guide"&&R("rate"),s==="direct"?M=h(M+i*.01*oe,se,ie):y=h(le(y/j)+i,-24,8)*j)}function b(){u||(f=G(f,c))}function T(i,A=1){u||f<1/0||(s==="guide"&&R("rate"),I=!1,D=h(D+A*i.east,-re,re),z=h(z-A*i.south,-re,re))}function U(i,A){if((A.east||A.south)&&T(A,6*i),s==="guide"||I){let F=function(Z,$,B,L){if(!H)return-$/2.5;const W=fe(B,0,L,0,E,x),J=de(B,0,L,0,E,x);return(E>=1?0:((12*E-6)*B/x+(6*E-4)*L)/x)+(W-Z)*.083+(J-$)*.56};const H=s==="guide",E=h((c-m+x)/x,0,1),X=F(e.x,e.vx,p.x,p.vx),q=F(e.z,e.vz,p.z,p.vz),S=H?20:23;if(D=h(be(X,ue(e.y))/g,-S,S),z=h(-be(q,N(ue(e.y),X))/g,-S,S),H){const Z=Y(p.vy,-1.6*p.y/x),$=fe(p.y,.12,Z,-.54,E,x),B=de(p.y,.12,Z,-.54,E,x),L=G(16,.25*N(e.x,e.z))+.18;y=h(B+($-e.y)*.34,-3.3,2.2),a.gap<L&&E<.97&&(y=Y(y,G(2,(L-a.gap)*.49))),E>=1&&(y=-.52)}}if(d=Me(e.pitch,D,d,i),l=Me(e.roll,z,l,i),e.pitch+=d*i,e.roll+=l*i,s!=="direct"){const F=C(e.pitch*g)*C(e.roll*g);M=h(e.mass*(ue(e.y)+(y-e.vy)/it)/F,se,ie)}}function _e(i,A){if(u||i<=0)return;if(i>ke+1e-9)throw RangeError("A trainer update exceeds one physics step");f===1/0&&U(i,A);const F=G(i,Y(0,f+.38-c)),H=e.thrust,E=1-tt(-F/.3);let X=M*F+(H-M)*.3*E;const q=ot(F>0?X/F:0);let S=X/(xe*q);S>=e.fuel&&(S=e.fuel,X=S*xe*q,b());const Z=e.mass-.5*S;e.fuel=Y(0,e.fuel-S),e.mass-=S,e.thrust=e.fuel&&F>=i?H+(M-H)*E:0,e.throttle=100*e.thrust/oe;const $=X/(i*Z),B=e.pitch*g,L=e.roll*g,W=_+e.y,J=e.vx/_+Qe,ee=e.vz/_,pe=_/W*($*k(B)*C(L)-2*e.vy*J),me=$*C(B)*C(L)-Fe/(W*W)+W*(J*J+ee*ee),ye=_/W*(-$*k(L)-2*e.vy*ee);e.x+=i*(e.vx+.5*i*pe),e.vx+=i*pe,e.y+=i*(e.vy+.5*i*me),e.vy+=i*me,e.z+=i*(e.vz+.5*i*ye),e.vz+=i*ye,c+=i,e.get=o.get+c,ze(e,r,a),a.probe<=0&&(v=G(c,v)),a.gap<=0?(e.y-=a.gap,a.gap=0,u=Re(e,a),e.thrust=e.throttle=0):(c>=270||e.y>450||N(e.x,e.z)>1600||e.x>1104||e.x<-1494||he(e.z)>794)&&(u=Re(e,a,!1))}return{q:e,start:o,step:_e,gear:a,modeSet:R,level:P,brake:O,increment:V,cutoff:b,nudge:T,get mode(){return s},get ended(){return u},get elapsed(){return c},get rate(){return y},get targetThrust(){return M},get pitch(){return D},get roll(){return z},get cut(){return f<1/0},get brakeOn(){return I},get probed(){return v<1/0}}}const De="./mission/sites/a11/",ae={lat:.67416,lon:23.47314,h:-1927.438},{sin:ct,cos:Ce,min:Ie,max:lt}=Math,Ee=n=>ae.lat*g-n/_,Te=n=>ae.lon*g+n/(_*Ce(.5*(1.037+.647)*g)),wt=n=>nt((37e3-n)/6e3);async function ge(n){const r=await fetch(n);if(!r.ok)throw Error("Unavailable · "+n);return r.json()}async function ve(n){const r=await fetch(n);if(!r.ok)throw Error("Unavailable · "+n);let t=await r.arrayBuffer();const e=new Uint8Array(t,0,2);return e[0]===31&&e[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Int16Array(t)}async function bt(){const{tiles:n}=await ge(De+"relief.json"),r=n.find(a=>a.file==="relief-site.bin"),t=await ve(De+r.file);if(t.length!==r.width*r.height)throw Error("Incomplete site relief");const e=new Float32Array(t.length);for(let a=0,s=0;a<e.length;a++)a%r.width===0&&(s=0),s+=t[a],e[a]=s*r.scale+r.zRef-ae.h;return Ae(r,e)}function ut(n,r){if(r.length!==n.width*n.height)throw Error("Incomplete regional relief");const t=new Float32Array(r.length);for(let e=0,o=0;e<t.length;e++){if(e%n.width===0&&(o=32768),o+=r[e],o<0||o>65535)throw Error("Regional elevation outside source range");t[e]=n.zRef+n.scale*o}return Ae(n,t)}async function zt(){const[n,r]=await Promise.all([ge("./descent/regional.json"),ve("./descent/relief-regional.bin")]);return ut(n,r)}async function Rt(n,r,t){const[e,o]=await Promise.all([ge("./descent/corridor.json"),ve("./descent/corridor.bin")]),{width:a,height:s,scale:u,ppd:c,northDeg:f,westDeg:v}=e;if(o.length!==a*s)throw Error("Incomplete laser-altimetry corridor");const d=new Uint8Array(o.buffer,o.byteOffset,o.byteLength);for(let m=0,w=0;m<o.length;m++)m%a===0&&(w=32768),w+=o[m],d[2*m]=w>>8,d[2*m+1]=w&255;const l=new Be(d,a,s,Ne);l.minFilter=l.magFilter=Ve,l.needsUpdate=!0;const D=(m,w)=>{const R=h((Te(m)/g-v)*c-.5,0,a-1),P=h((f-Ee(w)/g)*c-.5,0,s-1),O=Ie(Math.floor(R),a-2),V=Ie(Math.floor(P),s-2),b=O+V*a,T=U=>(d[2*U]*256+d[2*U+1]-32768)*u-ae.h;return(1-P+V)*((1-R+O)*T(b)+(R-O)*T(b+1))+(P-V)*((1-R+O)*T(b+a)+(R-O)*T(b+a+1))},z={heightDEM:{value:l},matrixOffset:{value:new K},unitSun:{value:new We},grain:{value:r},photo:{value:t},center:{value:new K},sourceScale:{value:new K(c/a/g,c/s/g)},sourceOffset:{value:new K(-v*c/a,f*c/s)},sunColor:{value:new He(16774886)},texel:{value:new K(1/a,1/s)}},y=String.raw`
  uniform sampler2D heightDEM;
  uniform vec2 sourceScale, sourceOffset, texel;
  uniform vec2 matrixOffset;
  uniform vec3 unitSun;
  varying vec2 grid;
  varying vec2 radial;
  const float R=${_.toFixed(3)};
  float h(vec2 uv){
    vec2 sampleRG=texture2D(heightDEM,uv).rg;
    float code=dot(sampleRG,vec2(65280.,255.));
    return (code-32768.)*${u.toFixed(4)}+1927.438;
  }
 `,M=new Xe({uniforms:z,vertexShader:y+String.raw`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   void main(){
    vec2 w=position.xy;
    w.y=-w.y;
    radial=w*(${n?"54000.":"62000."}+w*w*257000.);
    float latitude=matrixOffset.y;
    float dz=radial.y/R,dx=radial.x/(R*cos(latitude));
    grid=sourceOffset+sourceScale*vec2(matrixOffset.x+dx,-latitude+dz);
    float g=h(grid),lat=latitude-dz;
    float east=(R+g)*cos(lat)*sin(dx);
    float south=(R+g)*(sin(dz)-sin(latitude)*cos(lat)*2.*pow(abs(sin(.5*dx)),2.));
    float drop=2.*(R+g)*(pow(abs(sin(.5*dz)),2.)+cos(lat)*cos(latitude)*pow(abs(sin(.5*dx)),2.));
    vec3 local=vec3(east,g-drop,south);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
    #include <logdepthbuf_vertex>
   }
  `,fragmentShader:y+String.raw`
   #include <common>
   #include <logdepthbuf_pars_fragment>
   uniform vec3 sunColor;
   uniform sampler2D grain,photo;
   uniform vec2 center;
   void main(){
    #include <logdepthbuf_fragment>
    // Differential photometric shading from the 474 m altimeter grid.
    float u=h(grid-vec2(texel.x,0.))-h(grid+vec2(texel.x,0.));
    float v=h(grid-vec2(0.,texel.y))-h(grid+vec2(0.,texel.y));
    float height=h(grid);
    vec3 axis=vec3(radial.x/R,1.,radial.y/R);
    // Ground-fixed illustrative grain as in the local layer. No extra
    // vertices, streams or dynamic noise buffers are needed for this detail.
    const mat2 turn=mat2(.8,.6,-.6,.8);
    vec2 metres=center+radial;
    vec4 broad=texture2D(grain,turn*metres/9200.);
    vec4 field=texture2D(grain,metres/3210.);
    vec2 slope=(broad.xy-.5)*turn*.068+(field.xy-.5)*.064;
    float textureTone=1.+dot(vec2(broad.z,field.z)-.5,vec2(.25,.19));
    ${t?`
    float wac=texture2D(photo,.5+metres*vec2(1.,-1.)/120000.).r;
    float fade=1.-smoothstep(45000.,59500.,max(abs(metres.x),abs(metres.y)));
    textureTone*=1.+clamp((wac-30./255.)*4.8,-.23,.29)*fade*1.63;
    `:""}
    vec3 normal=normalize(axis+vec3(u,0.,v)/946.+vec3(slope.x,0.,slope.y));
    float beam=max(dot(normal,unitSun),0.);
    float reflectance=.47+.065*smoothstep(-300.,1050.,height);
    float contrast=1.+.25*clamp((height-.25*(h(grid+texel)+h(grid-texel)+h(grid+vec2(texel.x,-texel.y))+h(grid+vec2(-texel.x,texel.y))))/42.,-1.,1.);
    gl_FragColor=vec4((vec3(.118)+sunColor*1.48*beam)*reflectance*textureTone*contrast,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),I=n?148:236,p=new Ye(new Ze(2,2,I,I),M);p.frustumCulled=!1,p.name="LOLA geodetic approach corridor";function x(m,w,R){p.position.set(m,0,w),z.matrixOffset.value.set(Te(m),Ee(w)),z.unitSun.value.copy(R),z.center.value.set(m,w)}return{mesh:p,read:D,update:x,meta:e,dispose(){p.geometry.dispose(),l.dispose(),M.dispose()}}}function Mt(n,r,t,e,o,a=96){const s=[];for(let f=0;f<a;f++){const v=f*Math.PI*2/a,d=r+e*ct(v),l=t+e*Ce(v);s.push(d,n(d,l)+lt(.08,.004*e),l)}const u=new Ge;u.setAttribute("position",new Pe(s,3));const c=new Ue(u,new $e({color:o,transparent:!0,opacity:.82,depthWrite:!1}));return c.renderOrder=4,c}export{Oe as C,g as D,Ke as E,j as F,gt as H,ht as L,Je as M,_ as R,Se as S,Ee as a,pt as b,h as c,nt as d,vt as e,ce as f,qe as g,Rt as h,je as i,wt as j,yt as k,Te as l,Le as m,ot as n,ue as o,te as p,ge as q,zt as r,ae as s,Mt as t,bt as u,mt as v,xt as w,rt as x,oe as y,ke as z};
