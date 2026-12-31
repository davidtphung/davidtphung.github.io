import{K as w,t as v,_ as M,a0 as F,a6 as L,L as _,a7 as y}from"./three.core-DCAex0I-.js";let s;function D(){if(s)return s;const a=512,r=256,i=new Uint8Array(a*r),n=new Float32Array(a*r);let b=19690720;for(let e=0;e<n.length;e++)b=Math.imul(b,1664525)+1013904223>>>0,n[e]=b/4294967296-.5;function d(e,t,c){const f=Math.floor(e),l=Math.floor(t),o=f&c-1,p=f+1&c-1,h=(l&r-1)*a,m=(l+1&r-1)*a;return e-=f,t-=l,e*=e*(3-2*e),t*=t*(3-2*t),(1-t)*((1-e)*n[h+o]+e*n[h+p])+t*((1-e)*n[m+o]+e*n[m+p])}for(let e=0;e<r;e++){const t=(e+.5)/r,c=Math.abs(t-.5),f=.073*Math.cos(c*23)-.16*Math.min(1,c*2);for(let l=0;l<a;l++){const o=(l+.5)/a,p=o+d(o*8,t*9,8)*.087,h=t+d(o*8,t*8+63,8)*.113+d(o*32,t*21,32)*.024;let m=.44+f;for(let u=16,g=.56;u<=512;u*=2,g*=.69)m+=g*d(p*u,h*u*.88+u*.29,u);i[e*a+l]=255*v.clamp(m,0,1)*v.smoothstep(1-c*2,.04,.17)}}return s=new M(i,a,r,F),s.name="INFERRED · illustrative weather",s.wrapS=L,s.magFilter=_,s.minFilter=y,s.generateMipmaps=!0,s.needsUpdate=!0,s}const R=`
uniform sampler2D cloudField;
vec3 earthAlbedo(vec3 base, vec2 st, vec3 n, vec3 eye, vec3 sun){
 float slant=1.-clamp(dot(n,eye),0.,1.);
 float limb=slant*slant*slant;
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
 return globe*(1.-.34*limb)+vec3(.083,.211,.453)*(.25+2.44*limb);
}
`;function A(){return{value:D()}}function U(a){const r=new w({map:a});return r.onBeforeCompile=i=>{i.uniforms.cloudField=A(),i.fragmentShader=R+i.fragmentShader.replace("#include <lights_lambert_fragment>",`
    #if NUM_DIR_LIGHTS > 0
     diffuseColor.rgb=earthAlbedo(diffuseColor.rgb,vMapUv,normal,normalize(vViewPosition),directionalLights[0].direction);
    #endif
    #include <lights_lambert_fragment>
  `)},r}export{A as a,R as b,U as e};
