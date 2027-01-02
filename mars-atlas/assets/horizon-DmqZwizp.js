import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{B as t,Dt as n,It as r,S,Y as a,_t as o,b,bt as l,c,f as u,g,h,w,z}from"./index-BARgzIkM.js";import{i,n as d}from"./physics-h0PLsH1_.js";var _=e({sky:()=>C}),v=Math.PI/180;function y(e,t){let n=Math.imul(e,668265261)^Math.imul(t,374761393);return((n=Math.imul(n^n>>>15,0x85ebca6b))^n>>>16)/0x80000000}function s(e){return e*e*(3-2*e)}function x(e,t,n=-1){let r=Math.floor(e),S=Math.floor(t),a=s(e-r),o=s(t-S);return(1-o)*((1-a)*y(r&n,S&n)+a*y(r+1&n,S&n))+o*((1-a)*y(r&n,S+1&n)+a*y(r+1&n,S+1&n))}var f=`
  uniform vec3 sunward;
  uniform vec3 dust;
  uniform float daylight;
  uniform float sunset;
  vec3 aureole(vec3 viewDir) {
    float mu = max(0.,dot(viewDir,sunward));
    vec3 core = mix(vec3(1.,.87,.70),vec3(.32,.65,1.),sunset);
    return daylight * (dust*.33*pow(mu,6.)+core*(.40*pow(mu,65.)+.61*pow(mu,440.)));
  }
`;function C(e,_,C=!1){let p=new g(0xffe6c8,3.7),T=new w(0xf3e1d1,0xf8a270,1.25);p.castShadow=!0;let E=_?1024:2048;p.shadow.mapSize.set(E,E),p.shadow.normalBias=.013,p.shadow.bias=-13e-5;let D=C?22:8,O=C?new r(-3,3,-10):null,k=NaN;p.shadow.autoUpdate=!C,Object.assign(p.shadow.camera,{left:-D,right:D,bottom:-D,top:D,near:.3,far:64}),p.shadow.camera.updateProjectionMatrix();let A=new S(0xe4b394,.0026);e.fog=A;let j={sunward:{value:new r},dust:{value:A.color},daylight:{value:1},sunset:{value:0}},M=new a(new n(1080,32,16),new l({side:1,depthWrite:!1,uniforms:j,vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      ${f}
      void main() {
        vec3 d = normalize(ray);
        float y = max(0.,d.y);
        float disk = 1.-smoothstep(.0021,.0040,length(d-sunward));
        vec3 zenith = mix(vec3(.003,.005,.012), vec3(.185,.124,.092),daylight);
        vec3 sky = mix(zenith,dust,exp(-y*vec3(3.1,4.,4.4)));
        vec3 glow = aureole(d);
        gl_FragColor = vec4(sky+glow+daylight*disk*vec3(6.,5.6,4.9),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float dither = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        gl_FragColor.rgb += (dither-.5)/255.;
      }`}));M.renderOrder=20;let N=function(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+t*256)*4;e[r]=128+127*x(n/16,t/16,15),e[r+1]=128+127*x(n/4+37,t/4+13,63),e[r+2]=128+127*y(n,t),e[r+3]=128+127*x(n/8,t,31)}let n=new h(e,256,256);return n.wrapS=n.wrapT=o,n.magFilter=z,n.minFilter=t,n.generateMipmaps=!0,n.needsUpdate=!0,n}(),P=new u,F=new u,I=new u,L=new l({uniforms:{...j,direct:{value:P},indirect:{value:F},bounce:{value:I},grain:{value:N}},vertexShader:`
      attribute vec2 surface;
      varying vec3 point;
      varying vec3 slope;
      varying vec2 bed;
      void main(){
        point=position;
        slope=normal;
        bed=surface;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform vec3 direct,indirect,bounce;
      varying vec3 point;
      varying vec3 slope;
      varying vec2 bed;
      ${f}
      void main(){
        vec3 offset = point-cameraPosition;
        vec3 ray = normalize(offset);
        float range = length(offset);
        vec3 face = normalize(cross(dFdx(point),dFdy(point)));
        vec3 normal = normalize(mix(normalize(slope),face,.45*bed.x));
        vec2 plane = point.xz+point.y*vec2(.54,.81);
        vec3 wash = texture2D(grain,plane*.021).rgb-.5;
        vec3 fleck = texture2D(grain,plane*.153).rgb-.5;
        // Sedimentary beds follow a gently dipping plane. Irregular
        // boundaries cut across erosion channels on the scarps.
        float level = point.y+dot(point.xz,vec2(.044,.019))+.32*wash.r+.05*wash.g;
        vec4 band = texture2D(grain,vec2((point.x+point.z*.71)*.0029,level*.039))-.5;
        float cliff = bed.x*(1.-smoothstep(.46,.95,normal.y));
        float striation = dot(band,vec4(.38,.28,.21,.53));
        float grit = dot(wash,vec3(.14,.18,.16))+dot(fleck,vec3(.16,.29,.19));
        vec3 albedo = mix(vec3(.429,.216,.122),vec3(.235,.123,.082),.32*bed.x+.68*cliff);
        albedo *= (1.+grit*(.74+.75*bed.x)+striation*cliff);
        float incidence = max(0.,dot(normal,sunward));
        vec3 diffuse = mix(bounce,indirect,.5+.5*normal.y)+direct*incidence;
        // Approximate the warm environment fill on the adjacent PBR soil.
        diffuse += daylight*vec3(.079,.065,.054)*(1.-bed.x);
        vec3 rock = albedo*diffuse*bed.y;
        // A short near-field blend matches the practice mesh's light fog.
        float depth = max(0.,range-63.)*.00215*(1.-.37*smoothstep(1.,60.,point.y));
        vec3 transmittance = exp(-depth*vec3(.9,1.,1.08));
        vec3 air = dust+aureole(ray);
        gl_FragColor=vec4(mix(air,rock,transmittance),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});Object.assign(L,{map:N});let R=new a(function(e){let t=[],n=[],r=[];function S(e,n,S,a,o){t.push(e,n,S),r.push(a,o)}function a(e){let r=t.length/3-e*2;for(let t=0;t<e;t++){let S=r+t,a=r+(t+1)%e;n.push(S,a,S+e,S+e,a,a+e)}}for(let t of[0,1,2,4,7,11,17,25,37,54,76,100,130,160,184,207,222,237,249,260,275,300,340,404,457,507,550,594,628,658,686,715,754,821,920]){let r=e&&t>0?2:1;for(let e=0;e<1088;e+=r){let n=Math.floor(e/272),r=(e%272/272*2-1)*59.5,a=n===0?r:n===1?59.5:n===2?-r:-59.5,o=n===0?-59.5:n===1?r:n===2?59.5:-r,b=1+t/Math.hypot(a,o),l=a*b,c=o*b,u=x(a*.048,o*.048),g=x(a*.28,o*.28),h=Math.max(0,1-Math.abs(t-240-30*u)/118),w=Math.max(0,1-Math.abs(t-657-95*g)/280),z=x(.036*l,.036*c)+.45*x(.09*l,.09*c)+.2*x(.2*l,.2*c),d=h*(13+7*u+4*g+2*z)+w*(55+20*u+14*g+8*z),_=Math.min(1,t/30);S(l,(1-_)*i(l,c)+_*(z*1.45+x(.015*l,.015*c)*1.8+1.2)+d,c,Math.min(1,t/170),1)}let o=1088/r;if(e&&t===1)for(let e=0;e<o;e++){let t=e*2,r=(t+2)%(o*2),S=o*2+e,a=o*2+(e+1)%o;n.push(t,t+1,S,t+1,a,S,t+1,r,a)}else t&&a(o)}let o=[[-41,155,26,35,17],[-28,137,15,12,10],[-23,181,12,14,9],[4,150,22,22,11],[15,133,13,10,8],[23,205,26,19,17],[55,190,30,32,17],[68,150,11,9,8],[92,139,21,16,10],[103,180,26,22,11],[136,206,18,32,23],[164,150,19,15,15],[-168,191,33,37,15],[-154,156,16,9,8],[-135,139,12,8,8],[-105,184,25,24,15],[-93,162,17,14,11],[-81,207,16,32,8],[-61,169,17,13,10]],l=[[-.23,1.47,1],[.12,1.2,.96],[.25,.9,.95],[.39,.65,.97],[.47,.49,.92],[.51,.41,.71],[.58,.41,.93],[.61,.36,.99],[.68,.29,.87],[.73,.21,.65],[.78,.22,.88],[.81,.2,1],[.86,.13,.94],[.91,.064,.7],[.958,.09,.86],[.99,.071,1],[1,0,1]];for(let[r,b,c,u,g]of o){let o=r*v,h=Math.sin(o),w=Math.cos(o),z=(e?41:132)+Math.floor(u*2),i=y(b,u)*.093;for(let[e,t,n]of l){for(let a=0;a<z;a++){let o=a*2*Math.PI/z,l=Math.cos(o),_=Math.sin(o),v=Math.abs(x(r+7*l,7*_+e*.63)),s=x(21*l+b+e,21*_),f=x(r+2*l,2*_),C=1+.22*f-.16*v+.072*s+.036*y(a,b),p=d(.4+.52*x(4*l+g,4*_)+.35*y(u,b),0,1),T=1.26*(1-e)**1.35,E=(t*(1-p)+T*p)*c*(1+.28*f-.15*v),D=l*(u*C+E),O=b+_*(g*C+E),k=c*(e*(1+i*l+.064*f-.063*p)+.026*s+.017*y(a,b));S(h*O+w*D,k,-w*O+h*D,d(.25+e,0,1),(n+(1-n)*p)*(1-.24*v))}e>0&&a(z)}let _=t.length/3;S(h*b,c,-w*b,1,1);for(let e=0;e<z;e++)n.push(_,_-z+e,_-z+(e+1)%z)}let u=new c;return u.setAttribute(`position`,new b(t,3)),u.setAttribute(`surface`,new b(r,2)),u.setIndex(n),u.computeVertexNormals(),u}(_),L);R.renderOrder=10,e.add(R,p,p.target,T,M);let m=new u(`#171a2a`),B=new u(`#f0c7a2`),V=new u(`#bc6644`),H=new u(`#fff1df`),U=new u(`#ffb77e`),W=new u(`#a6bbff`),G=new u(`#f3e1d1`);return(e,t,n)=>{let r=(t-12)*15*v,S=18.45*v,a=j.sunward.value.set(-Math.sin(r),Math.cos(r)*Math.cos(S),Math.cos(r)*Math.sin(S)),o=s(d((a.y+.14)/.3,0,1)),b=d(a.y,0,1);j.daylight.value=o,j.sunset.value=1-s(d(b*3,0,1)),A.color.copy(V).lerp(B,Math.min(1,Math.sqrt(b*1.3))).lerp(m,1-o),M.position.copy(e.position),C&&t!==k&&(p.shadow.needsUpdate=!0),k=t,p.target.position.copy(O??n),p.position.copy(p.target.position).addScaledVector(a,30),p.color.copy(U).lerp(H,Math.sqrt(b)),p.intensity=(2.8+1.35*b)*s(d((a.y+.016)*10,0,1)),T.color.copy(W).lerp(G,o),T.intensity=.14+o*(.54+.85*b),P.copy(p.color).multiplyScalar(p.intensity/Math.PI),F.copy(T.color).multiplyScalar(T.intensity/Math.PI),I.copy(T.groundColor).multiplyScalar(T.intensity/Math.PI)}}export{C as n,_ as t};