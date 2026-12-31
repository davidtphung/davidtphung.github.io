import"./three.module-D2T2JzRS.js";import{V as D,e as R,f as U,g as F,N as E,h as V,F as I,i as H,d as $,O as X,W as j,L as M,j as K,U as Z,k as A,l as J,H as _,m as Q,n as Y}from"./three.core-BHhbkSYe.js";const ee=`
vec3 lunarPrint(vec3 radiance){
 vec3 c=max(vec3(0.),radiance);
 float peak=max(c.r,max(c.g,c.b));
 // Retain shadow texture down to zero. The shoulder joins the linear
 // segment with a unit slope and rolls the brightest glints into white.
 c*=mix(.52,1.,smoothstep(0.,.226,peak));
 // Compress all channels together at first. Let each one roll off
 // independently for bright foil, then bleed only the most intense
 // specular points into a neutral film highlight.
 vec3 delta=max(c-.60,vec3(0.));
 vec3 gain=(.60+.40*delta/(delta+.40))/(.60+delta);
 float commonGain=min(min(gain.r,gain.g),gain.b);
 c*=mix(vec3(commonGain),gain,.58*smoothstep(.65,2.4,peak));
 return mix(c,vec3(peak*commonGain),.52*smoothstep(1.3,5.,peak));
}
`,O=56,te=new D,ae=new D,ie=new D;function ve(e,t,i,a){if(!Number.isFinite(e.aspect)||e.aspect<.1||e.aspect>10||!(i>=1.4&&i<=32))return;e.updateWorldMatrix(!0,!1);const n=O/Math.min(e.aspect,1),o=n*e.projectionMatrix.elements[5]/2,s=te.subVectors(t,ie.setFromMatrixPosition(e.matrixWorld)).dot(e.getWorldDirection(ae));if(o>5&&o<400&&s>.2+.001*o&&s<1e3)return{classification:"INFERRED",model:"thin lens",axis:"vertical",gateMm:n,focalMm:o,focusM:s,fNumber:i,target:a}}function oe(e,t){return .5*t*e.focalMm/(e.fNumber*(e.focusM*1e3-e.focalMm))}function se(e,t,i,a){if(!e)return a.set(0,0,0);const n=i*t.projectionMatrix.elements[5]*.5,o=n*O/e.focalMm;return a.set(e.focusM,oe(e,n),Math.min(14,o*.009))}function me(e,t){return e.localToWorld(t.set(0,.13,.042+.194*1.079))}const re=`
uniform vec3 glass;
float radiusOf(float z){
 return clamp(glass.y*(1.-glass.x/max(.001,z)),-glass.z,glass.z);
}
vec3 aperture(vec2 p,vec2 texel,float z,vec3 base){
 if(glass.z<.5)return base;
 float coc=radiusOf(z);
 float r=abs(coc);
 if(r<.55)return base;
 vec3 sum=base;
 float mass=1.;
 vec2 v=vec2(.46194,.19134);
 const mat2 golden=mat2(-.737368879,.675490294,-.675490294,-.737368879);
 // Progressive pairs in a circular pupil. Opposing taps preserve the
 // centroid and leave thin struts stationary when a shot is paused.
 for(int i=0;i<12;i++){
  float u=(float(i)+.6)/12.;
  vec2 offset=v*(2.*r*sqrt(u))*texel;
  for(int j=0;j<2;j++){
   vec2 at=p+(j==0?offset:-offset);
   float zz=pointAt(at).z;
   float cr=radiusOf(zz);
   float disparity=abs(z-zz)/max(.01,min(z,zz));
   float similar=1.-smoothstep(.021,.118,disparity);
   // At a large discontinuity, require the neighbouring ray to share
   // the sign and to cover this point with its own circle.
   float same=step(.0,cr*coc)*smoothstep(-.72,.16,abs(cr)-r*sqrt(u));
   float weight=max(similar,same)*(1.-.13*u);
   sum+=weight*texture2D(radiance,at).rgb;
   mass+=weight;
  }
  v=golden*v;
 }
 return mix(base,sum/mass,smoothstep(.55,1.16,r));
}
`;function ge(e,t,i,a){if(![e,t,i,a].every(Number.isInteger)||Math.min(e,t,i)<1||a<0)throw RangeError("Invalid tile dimensions");const n=[];for(let o=0;o<t;o+=i)for(let s=0;s<e;s+=i){const h=Math.min(e-s,i),y=Math.min(t-o,i),r=i+a*2,v=new Y().set(e/r,0,0,(e-2*(s-a)-r)/r,0,t/r,0,(t-2*(o-a)-r)/r,0,0,1,0,0,0,0,1);n.push({x:s,y:o,w:h,h:y,size:r,transform:v})}return n}const ne=`
float visibilityAt(vec2 uv,vec2 texel,vec3 p){
 if(p.z>56. || p.z<.12)return 1.;
 // Choose the closer neighbor on each axis. Prevent depth jumps from
 // leaving screen-space halos around thin antennae and mountain ridges.
 vec3 l=p-pointAt(uv-vec2(texel.x,0.)),r=pointAt(uv+vec2(texel.x,0.))-p;
 vec3 b=p-pointAt(uv-vec2(0.,texel.y)),t=pointAt(uv+vec2(0.,texel.y))-p;
 vec3 dx=abs(l.z)<abs(r.z)?l:r,dy=abs(b.z)<abs(t.z)?b:t;
 vec3 n=cross(dy,dx);
 n*=inversesqrt(max(1.e-20,dot(n,n)));
 // Fixed directions avoid time-dependent noise on a parked rover.
 vec2 dir=vec2(.70710678,.70710678);
 const mat2 turn=mat2(-.7373689,.6754903,-.6754903,-.7373689);
 float unit=2.*projection.y*p.z*texel.y;
 float radius=clamp(.32/unit,3.,18.);
 float occlusion=0.;
 for(int i=0;i<12;i++){
  float u=(float(i)+.5)/12.;
  vec2 delta=round(dir*(1.25+radius*u*u));
  dir=turn*dir;
  vec2 q=uv+texel*delta;
  if(min(q.x,q.y)<=0.||max(q.x,q.y)>=1.)continue;
  vec3 d=pointAt(q)-p;
  float r2=dot(d,d);
  float cosine=max(0.,(dot(n,d)-.00065-.085*unit)*inversesqrt(max(1.e-8,r2))-.11);
  occlusion+=cosine*max(0.,1.-r2/.28);
 }
 float fade=1.-smoothstep(16.,55.,p.z);
 return 1.-min(.58,occlusion*(1.49/12.))*fade*intensity;
}
`,le=`
uniform sampler2D radiance,depthField,halation;
uniform float glow;
uniform vec2 imageSize,screenOrigin,offsetNDC;
uniform vec4 projection;
uniform float intensity,printExposure;
varying vec2 pos;
vec3 pointAt(vec2 uv){
 // +Z points away from the viewer. Positions are in camera metres.
 float depth=texture2D(depthField,uv).r;
 float z=projection.w/min(-1.e-8,depth*2.-1.+projection.z);
 return vec3((uv*2.-1.+offsetNDC)*projection.xy,1.)*z;
}
${ee}
${re}
${ne}
float luma(vec3 c){return sqrt(max(.0,dot(vec3(.22,.68,.1),c)));}
void main(){
 vec2 texel=1./imageSize;
 vec3 c=texture2D(radiance,pos).rgb;
 vec3 l=texture2D(radiance,pos-vec2(texel.x,0.)).rgb;
 vec3 r=texture2D(radiance,pos+vec2(texel.x,0.)).rgb;
 vec3 u=texture2D(radiance,pos+vec2(0.,texel.y)).rgb;
 vec3 d=texture2D(radiance,pos-vec2(0.,texel.y)).rgb;
 float a=luma(l),b=luma(r),e=luma(u),f=luma(d),s=luma(c);
 float low=min(min(a,b),min(e,f)),high=max(max(a,b),max(e,f));
 float span=max(s,high)-min(s,low);
 if(span>max(.045,.15*high)){
  // Sample along edges. Preserve thin highlights on the antenna.
  vec2 axis=vec2(f-e,b-a);
  axis/=max(.001,max(abs(axis.x),abs(axis.y)));
  vec3 edge=(texture2D(radiance,pos+.63*texel*axis).rgb+
             texture2D(radiance,pos-.63*texel*axis).rgb)*.5;
  float bias=abs((a+b+e+f)*.25-s)/max(.001,span);
  c=mix(c,edge,.76*smoothstep(.035,.49,bias));
 }else{
  vec3 mean=(l+r+u+d)*.25;
  c=max(vec3(0.),c+clamp((c-mean)*.28,vec3(-.027),vec3(.027)));
 }
 vec3 p=pointAt(pos);
 float visibility=visibilityAt(pos,texel,p);
 c=aperture(pos,texel,p.z,c);
 if(glass.z>0.)visibility=mix(visibility,1.,.8*smoothstep(.65,4.,abs(radiusOf(p.z))));
 // Small lens response, in linear light. The evacuated sky contributes
 // no haze. Only the brightest sunlit edges feed the scatter texture.
 vec3 rgb=(c*visibility+glow*texture2D(halation,pos).rgb)*printExposure;
 // Cosine-fourth falloff, moderated for the reconstructed lens. Use
 // the optical axis in view space so a tiled exposure has a single centre.
 float cos2=p.z*p.z/max(.00000001,dot(p,p));
 rgb=lunarPrint(rgb*mix(.83,1.,cos2*cos2));
 gl_FragColor=sRGBTransferOETF(vec4(rgb,1.));
 vec2 px=floor(gl_FragCoord.xy+screenOrigin);
 float grain=fract(52.982*.5*fract(dot(px,vec2(.06711056,.00583715))))-.5;
 gl_FragColor.rgb+=vec3(grain*1.7/255.)*smoothstep(.023,.08,gl_FragColor.g);
}
`,ce=`
uniform sampler2D image;
uniform vec2 pixel;
varying vec2 pos;
vec3 bright(vec2 at){
 vec3 raw=texture2D(image,at).rgb;
 float v=max(raw.g,max(raw.r,raw.b));
 float k=smoothstep(.64,1.14,v);
 // Keep bright reflections and the Sun distinct from pale fabric.
 return raw*(min(1.,4./max(.0001,v))*k);
}
void main(){
 vec2 p=pixel;
 vec3 high=bright(pos+p)+bright(pos-p)+bright(pos+vec2(p.x,-p.y))+bright(pos+vec2(-p.x,p.y));
 gl_FragColor=vec4(high*.25,1.);
}
`,ue=`
uniform sampler2D image;
uniform vec2 pixel;
varying vec2 pos;
vec3 ring(float d){
 vec2 p=pixel*d;
 return texture2D(image,pos+vec2(p.x,0.)).rgb+texture2D(image,pos-vec2(p.x,0.)).rgb
       +texture2D(image,pos+vec2(0.,p.y)).rgb+texture2D(image,pos-vec2(0.,p.y)).rgb;
}
vec3 crossRing(float d){
 vec2 p=pixel*d;
 return texture2D(image,pos+p).rgb+texture2D(image,pos-p).rgb
       +texture2D(image,pos+vec2(p.x,-p.y)).rgb+texture2D(image,pos+vec2(-p.x,p.y)).rgb;
}
void main(){
 vec3 scatter=texture2D(image,pos).rgb*.19+ring(1.14)*.096+crossRing(1.03)*.058
             +ring(2.52)*.027+crossRing(2.)*.0215;
 gl_FragColor=vec4(scatter*vec3(1.,.93,.855),1.);
}
`;function de(e){const t=e.getContext(),i=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),a=new R({depthTest:!1,depthWrite:!1,toneMapped:!1,blending:E,uniforms:{glass:{value:new D},halation:{value:null},glow:{value:0},radiance:{value:null},depthField:{value:null},imageSize:{value:new F},screenOrigin:{value:new F},offsetNDC:{value:new F},projection:{value:new U},intensity:{value:1},printExposure:{value:1}},vertexShader:"varying vec2 pos;void main(){pos=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:le}),n=new V;n.setAttribute("position",new I([-1,-1,0,3,-1,0,-1,3,0],3));const o=new H,s=new $(n,a),h=new X;s.frustumCulled=!1,o.add(s);function y(g){return new R({depthWrite:!1,depthTest:!1,toneMapped:!1,blending:E,vertexShader:a.vertexShader,fragmentShader:g,uniforms:{image:{value:null},pixel:{value:new F}}})}const r=y(ce),v=y(ue);let l,u,m,S=!1;function b(){l?.dispose(),l=void 0,u?.dispose(),m?.dispose(),u=m=void 0,r.uniforms.image.value=v.uniforms.image.value=a.uniforms.halation.value=null,a.uniforms.radiance.value=a.uniforms.depthField.value=null}function w(){if(t.isContextLost()||t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("The device cannot allocate this render target")}function T(g,d,f,p,C=null,B=0,P=0,k=0,N){const c=a.uniforms,G=e.getRenderTarget(),W=e.getScissorTest();try{const z=!l||l.width!==f||l.height!==p;if(z&&(b(),l=new j(f,p,{type:i?_:Q,colorSpace:i?A:J,depthTexture:new K(f,p,Z),minFilter:M,magFilter:M,generateMipmaps:!1})),e.setScissorTest(!1),e.setRenderTarget(l),z&&w(),e.autoClear||e.clear(),e.render(g,d),i){if(!u||!m){const L={type:_,colorSpace:A,depthBuffer:!1,minFilter:M,magFilter:M,generateMipmaps:!1};u=new j(Math.ceil(f/4),Math.ceil(p/4),L),m=u.clone()}r.uniforms.image.value=l.texture,r.uniforms.pixel.value.set(1/f,1/p),s.material=r,e.setRenderTarget(u),z&&w(),e.render(o,h),v.uniforms.image.value=u.texture,v.uniforms.pixel.value.set(1/u.width,1/u.height),s.material=v,e.setRenderTarget(m),z&&w(),e.render(o,h),c.halation.value=m.texture,c.glow.value=.059}else c.halation.value=l.texture,c.glow.value=0;s.material=a;const x=d.projectionMatrix.elements;c.radiance.value=l.texture,c.depthField.value=l.depthTexture,c.imageSize.value.set(f,p),c.screenOrigin.value.set(B,P),c.offsetNDC.value.set(x[8],x[9]),c.projection.value.set(1/x[0],1/x[5],x[10],x[14]),se(N,d,p,c.glass.value),c.printExposure.value=e.toneMappingExposure*2**k,e.setRenderTarget(C),C&&w(),e.render(o,h)}finally{s.material=a,e.setRenderTarget(G),e.setScissorTest(W)}}function q(g,d,f,p){if(f&&!S&&i)try{return T(g,d,t.drawingBufferWidth,t.drawingBufferHeight,null,0,0,0,p),!0}catch{b(),S=!0}else l&&b();return e.render(g,d),!1}return{draw:q,render:T,release:b,dispose(){b(),n.dispose(),a.dispose(),r.dispose(),v.dispose()},get supported(){return i&&!S}}}export{ge as a,ne as b,de as c,re as d,ve as f,se as l,ee as p,me as v};
