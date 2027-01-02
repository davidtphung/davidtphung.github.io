import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{$ as t,D as n,Et as r,H,Nt as a,S as o,St as s,U,Ut as l,_,c,f,g,w}from"./index-Z0s6Q2OX.js";import{i,n as p}from"./physics-h0PLsH1_.js";var u=e({sky:()=>C}),v=Math.PI/180;function y(e,t){let n=Math.imul(e,668265261)^Math.imul(t,374761393);return((n=Math.imul(n^n>>>15,0x85ebca6b))^n>>>16)/0x80000000}function b(e){return e*e*(3-2*e)}function x(e,t,n=-1){let r=Math.floor(e),H=Math.floor(t),a=b(e-r),o=b(t-H);return(1-o)*((1-a)*y(r&n,H&n)+a*y(r+1&n,H&n))+o*((1-a)*y(r&n,H+1&n)+a*y(r+1&n,H+1&n))}var S=`
  uniform vec3 sunward;
  uniform vec3 dust;
  uniform float daylight;
  uniform float sunset;
  vec3 aureole(vec3 viewDir) {
    float mu = max(0.,dot(viewDir,sunward));
    vec3 core = mix(vec3(1.,.87,.70),vec3(.32,.65,1.),sunset);
    return daylight * (dust*.33*pow(mu,6.)+core*(.40*pow(mu,65.)+.61*pow(mu,440.)));
  }
`;function C(e,u,C=!1){let m=new _(0xffe6c8,3.7),T=new n(0xf3e1d1,0xf8a270,1.25);m.castShadow=!0;let E=u?1024:2048;m.shadow.mapSize.set(E,E),m.shadow.normalBias=.013,m.shadow.bias=-13e-5;let D=C?22:8,O=C?new l(-3,3,-10):null,k=NaN;m.shadow.autoUpdate=!C,Object.assign(m.shadow.camera,{left:-D,right:D,bottom:-D,top:D,near:.3,far:64}),m.shadow.camera.updateProjectionMatrix();let A=new w(0xe4b394,.0026);e.fog=A;let j={sunward:{value:new l},dust:{value:A.color},daylight:{value:1},sunset:{value:0}},M=new t(new a(1080,32,16),new r({side:1,depthWrite:!1,uniforms:j,vertexShader:`
      varying vec3 ray;
      void main() {
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      ${S}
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
      }`}));M.renderOrder=20;let N=function(){let e=new Uint8Array(262144);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=(n+t*256)*4;e[r]=128+127*x(n/16,t/16,15),e[r+1]=128+127*x(n/4+37,t/4+13,63),e[r+2]=128+127*y(n,t),e[r+3]=128+127*x(n/8,t,31)}let t=new g(e,256,256);return t.wrapS=t.wrapT=s,t.magFilter=H,t.minFilter=U,t.generateMipmaps=!0,t.needsUpdate=!0,t}(),P=new f,F=new f,I=new f,L=new r({uniforms:{...j,direct:{value:P},indirect:{value:F},bounce:{value:I},grain:{value:N}},vertexShader:`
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
      ${S}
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
      }`});Object.assign(L,{map:N});let R=new t(function(e){let t=[],n=[],r=[];function H(e,n,H,a,o){t.push(e,n,H),r.push(a,o)}function a(e){let r=t.length/3-e*2;for(let t=0;t<e;t++){let H=r+t,a=r+(t+1)%e;n.push(H,a,H+e,H+e,a,a+e)}}for(let t of[0,1,2,4,7,11,17,25,37,54,76,100,130,160,184,207,222,237,249,260,275,300,340,404,457,507,550,594,628,658,686,715,754,821,920]){let r=e&&t>0?2:1;for(let e=0;e<1088;e+=r){let n=Math.floor(e/272),r=(e%272/272*2-1)*59.5,a=n===0?r:n===1?59.5:n===2?-r:-59.5,o=n===0?-59.5:n===1?r:n===2?59.5:-r,s=1+t/Math.hypot(a,o),U=a*s,l=o*s,_=x(a*.048,o*.048),c=x(a*.28,o*.28),f=Math.max(0,1-Math.abs(t-240-30*_)/118),g=Math.max(0,1-Math.abs(t-657-95*c)/280),w=x(.036*U,.036*l)+.45*x(.09*U,.09*l)+.2*x(.2*U,.2*l),p=f*(13+7*_+4*c+2*w)+g*(55+20*_+14*c+8*w),u=Math.min(1,t/30);H(U,(1-u)*i(U,l)+u*(w*1.45+x(.015*U,.015*l)*1.8+1.2)+p,l,Math.min(1,t/170),1)}let o=1088/r;if(e&&t===1)for(let e=0;e<o;e++){let t=e*2,r=(t+2)%(o*2),H=o*2+e,a=o*2+(e+1)%o;n.push(t,t+1,H,t+1,a,H,t+1,r,a)}else t&&a(o)}let s=[[-41,155,26,35,17],[-28,137,15,12,10],[-23,181,12,14,9],[4,150,22,22,11],[15,133,13,10,8],[23,205,26,19,17],[55,190,30,32,17],[68,150,11,9,8],[92,139,21,16,10],[103,180,26,22,11],[136,206,18,32,23],[164,150,19,15,15],[-168,191,33,37,15],[-154,156,16,9,8],[-135,139,12,8,8],[-105,184,25,24,15],[-93,162,17,14,11],[-81,207,16,32,8],[-61,169,17,13,10]],U=[[-.23,1.47,1],[.12,1.2,.96],[.25,.9,.95],[.39,.65,.97],[.47,.49,.92],[.51,.41,.71],[.58,.41,.93],[.61,.36,.99],[.68,.29,.87],[.73,.21,.65],[.78,.22,.88],[.81,.2,1],[.86,.13,.94],[.91,.064,.7],[.958,.09,.86],[.99,.071,1],[1,0,1]];for(let[r,o,l,_,c]of s){let s=r*v,f=Math.sin(s),g=Math.cos(s),w=(e?41:132)+Math.floor(_*2),i=y(o,_)*.093;for(let[e,t,n]of U){for(let a=0;a<w;a++){let s=a*2*Math.PI/w,U=Math.cos(s),u=Math.sin(s),v=Math.abs(x(r+7*U,7*u+e*.63)),b=x(21*U+o+e,21*u),S=x(r+2*U,2*u),C=1+.22*S-.16*v+.072*b+.036*y(a,o),m=p(.4+.52*x(4*U+c,4*u)+.35*y(_,o),0,1),T=1.26*(1-e)**1.35,E=(t*(1-m)+T*m)*l*(1+.28*S-.15*v),D=U*(_*C+E),O=o+u*(c*C+E),k=l*(e*(1+i*U+.064*S-.063*m)+.026*b+.017*y(a,o));H(f*O+g*D,k,-g*O+f*D,p(.25+e,0,1),(n+(1-n)*m)*(1-.24*v))}e>0&&a(w)}let u=t.length/3;H(f*o,l,-g*o,1,1);for(let e=0;e<w;e++)n.push(u,u-w+e,u-w+(e+1)%w)}let l=new c;return l.setAttribute(`position`,new o(t,3)),l.setAttribute(`surface`,new o(r,2)),l.setIndex(n),l.computeVertexNormals(),l}(u),L);R.renderOrder=10,e.add(R,m,m.target,T,M);let z=new f(`#171a2a`),B=new f(`#f0c7a2`),V=new f(`#bc6644`),h=new f(`#fff1df`),d=new f(`#ffb77e`),W=new f(`#a6bbff`),G=new f(`#f3e1d1`);return(e,t,n)=>{let r=(t-12)*15*v,H=18.45*v,a=j.sunward.value.set(-Math.sin(r),Math.cos(r)*Math.cos(H),Math.cos(r)*Math.sin(H)),o=b(p((a.y+.14)/.3,0,1)),s=p(a.y,0,1);j.daylight.value=o,j.sunset.value=1-b(p(s*3,0,1)),A.color.copy(V).lerp(B,Math.min(1,Math.sqrt(s*1.3))).lerp(z,1-o),M.position.copy(e.position),C&&t!==k&&(m.shadow.needsUpdate=!0),k=t,m.target.position.copy(O??n),m.position.copy(m.target.position).addScaledVector(a,30),m.color.copy(d).lerp(h,Math.sqrt(s)),m.intensity=(2.8+1.35*s)*b(p((a.y+.016)*10,0,1)),T.color.copy(W).lerp(G,o),T.intensity=.14+o*(.54+.85*s),P.copy(m.color).multiplyScalar(m.intensity/Math.PI),F.copy(T.color).multiplyScalar(T.intensity/Math.PI),I.copy(T.groundColor).multiplyScalar(T.intensity/Math.PI)}}export{C as n,u as t};