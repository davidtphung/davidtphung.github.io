import{M as b,a as w,D as y,R as M,b as x,L as S,c as _,d as F,S as L,e as D,A as R,B as A}from"./three.core-Cc1Ytdh1.js";let o;function E(){if(o)return o;const a=512,t=256,i=new Uint8Array(a*t),r=new Float32Array(a*t);let g=19690720;for(let e=0;e<r.length;e++)g=Math.imul(g,1664525)+1013904223>>>0,r[e]=g/4294967296-.5;function f(e,n,c){const d=Math.floor(e),s=Math.floor(n),l=d&c-1,h=d+1&c-1,p=(s&t-1)*a,u=(s+1&t-1)*a;return e-=d,n-=s,e*=e*(3-2*e),n*=n*(3-2*n),(1-n)*((1-e)*r[p+l]+e*r[p+h])+n*((1-e)*r[u+l]+e*r[u+h])}for(let e=0;e<t;e++){const n=(e+.5)/t,c=Math.abs(n-.5),d=.073*Math.cos(c*23)-.16*Math.min(1,c*2);for(let s=0;s<a;s++){const l=(s+.5)/a,h=l+f(l*8,n*9,8)*.087,p=n+f(l*8,n*8+63,8)*.113+f(l*32,n*21,32)*.024;let u=.44+d;for(let m=16,v=.56;m<=512;m*=2,v*=.69)u+=v*f(h*m,p*m*.88+m*.29,m);i[e*a+s]=255*w.clamp(u,0,1)*w.smoothstep(1-c*2,.04,.17)}}return o=new y(i,a,t,M),o.name="INFERRED · illustrative weather",o.wrapS=x,o.magFilter=S,o.minFilter=_,o.generateMipmaps=!0,o.needsUpdate=!0,o}const U=`
uniform sampler2D cloudField;
vec3 earthAlbedo(vec3 base, vec2 st, vec3 n, vec3 eye, vec3 sun){
 // Finite slant column at the tangent, with stronger extinction in blue.
 float mu=clamp(dot(n,eye),0.,1.);
 float path=inversesqrt(.005+mu*mu);
 vec3 transmission=exp(-vec3(.042,.092,.193)*path);
 float day=smoothstep(-.04,.18,dot(n,sun));
 float sea=smoothstep(.003,.03,base.b-max(base.r,base.g));
 float spec=max(0.,dot(reflect(-sun,n),eye));
 float sparkle=sea*(.13*pow(spec,22.)+.77*pow(spec,166.));
 float density=texture2D(cloudField,st).r;
 // Separate high cirrus and dense white clouds. Reuse the texture at
 // a finer scale for wisps, with mip filtering on the tiny lunar disk.
 float wisps=texture2D(cloudField,vec2(4.*st.x,st.y*.88+.06)).r;
 float clouds=smoothstep(.26,.88,density+(wisps-.4)*.19);
 vec3 globe=base*1.45+vec3(1.,.93,.78)*sparkle;
 vec3 overcast=mix(vec3(.44,.50,.57),vec3(.96,.985,1.),density);
 globe=mix(globe,overcast,.94*clouds);
 vec3 air=mix(vec3(.13,.19,.31),vec3(.28,.45,.81),day);
 return globe*transmission+air*(1.-transmission)*day;
}
`;function z(){return{value:E()}}function B(a){const t=new b({map:a});return t.onBeforeCompile=i=>{i.uniforms.cloudField=z(),i.fragmentShader=U+i.fragmentShader.replace("#include <lights_lambert_fragment>",`
    #if NUM_DIR_LIGHTS > 0 && defined(USE_MAP)
     diffuseColor.rgb=earthAlbedo(diffuseColor.rgb,vMapUv,normal,normalize(vViewPosition),directionalLights[0].direction);
    #endif
    #include <lights_lambert_fragment>
  `)},t}function C(a,t,i){const r=new F(new L(a*1.014,t,t/2),new D({side:A,transparent:!0,depthWrite:!1,blending:R,uniforms:{sun:{value:i}},vertexShader:`
   varying vec3 radial,eye;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    radial=normalMatrix*normal;
    eye=-p.xyz;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec3 radial,eye;
   uniform vec3 sun;
   void main(){
    vec3 v=normalize(eye),n=normalize(radial);
    vec3 tangent=n-v*dot(v,n);
    float h=max(0.,length(tangent)*1.014-1.);
    float light=dot(tangent,normalize(mat3(viewMatrix)*sun));
    float day=smoothstep(-.08,.36,light);
    float glow=exp(-h*295.)*smoothstep(-.09,.12,light);
    vec3 scatter=mix(vec3(.86,.22,.05),vec3(.07,.38,1.),day);
    gl_FragColor=vec4(scatter,.75*glow);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}));return r.name="air",r}function I(a){const t=new b({map:a});return t.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
   #include <lights_fragment_end>
   #if NUM_DIR_LIGHTS > 0
    vec3 toSun=directionalLights[0].direction;
    vec3 toEye=normalize(vViewPosition);
    float muSun=max(0.,dot(normal,toSun));
    float muEye=max(0.,dot(normal,toEye));
    float opposition=pow(max(0.,dot(toEye,toSun)),96.);
    float scatter=.39+.85/max(.32,muSun+muEye);
    reflectedLight.directDiffuse*=scatter*(1.+.19*opposition);
   #endif
  `)},t}export{C as a,z as b,U as c,B as e,I as o};
