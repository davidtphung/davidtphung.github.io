import{D as f,R as M,b as V,c as L}from"./world-foil-AVdgEGn5.js";import{h as B}from"./world-shader-D-RqaQ4A.js";import{h as k,F as K,a6 as N,a7 as W,D as q,a8 as H,L as J,C as Q,e as X,g as w,V as Y,d as Z,P as ee}from"./three.core-Cc1Ytdh1.js";const C="./mission/sites/a11/",z={lat:.67416,lon:23.47314,h:-1927.438},{sin:te,cos:I,min:G,max:ae}=Math,P=e=>z.lat*f-e/M,T=e=>z.lon*f+e/(M*I(.5*(1.037+.647)*f)),se=e=>V((37e3-e)/6e3);async function E(e){const t=await fetch(e);if(!t.ok)throw Error("Unavailable · "+e);return t.json()}async function F(e){const t=await fetch(e);if(!t.ok)throw Error("Unavailable · "+e);let o=await t.arrayBuffer();const r=new Uint8Array(o,0,2);return r[0]===31&&r[1]===139&&(o=await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Int16Array(o)}async function le(){const{tiles:e}=await E(C+"relief.json"),t=e.find(a=>a.file==="relief-site.bin"),o=await F(C+t.file);if(o.length!==t.width*t.height)throw Error("Incomplete site relief");const r=new Float32Array(o.length);for(let a=0,i=0;a<r.length;a++)a%t.width===0&&(i=0),i+=o[a],r[a]=i*t.scale+t.zRef-z.h;return B(t,r)}function re(e,t){if(t.length!==e.width*e.height)throw Error("Incomplete regional relief");const o=new Float32Array(t.length);for(let r=0,n=0;r<o.length;r++){if(r%e.width===0&&(n=32768),n+=t[r],n<0||n>65535)throw Error("Regional elevation outside source range");o[r]=e.zRef+e.scale*n}return B(e,o)}async function ce(){const[e,t]=await Promise.all([E("./descent/regional.json"),F("./descent/relief-regional.bin")]);return re(e,t)}async function de(e,t,o){const[r,n]=await Promise.all([E("./descent/corridor.json"),F("./descent/corridor.bin")]),{width:a,height:i,scale:m,ppd:l,northDeg:g,westDeg:v}=r;if(n.length!==a*i)throw Error("Incomplete laser-altimetry corridor");const d=new Uint8Array(n.buffer,n.byteOffset,n.byteLength);for(let s=0,c=0;s<n.length;s++)s%a===0&&(c=32768),c+=n[s],d[2*s]=c>>8,d[2*s+1]=c&255;const u=new q(d,a,i,H);u.minFilter=u.magFilter=J,u.needsUpdate=!0;const $=(s,c)=>{const h=L((T(s)/f-v)*l-.5,0,a-1),D=L((g-P(c)/f)*l-.5,0,i-1),x=G(Math.floor(h),a-2),S=G(Math.floor(D),i-2),b=x+S*a,R=A=>(d[2*A]*256+d[2*A+1]-32768)*m-z.h;return(1-D+S)*((1-h+x)*R(b)+(h-x)*R(b+1))+(D-S)*((1-h+x)*R(b+a)+(h-x)*R(b+a+1))},y={heightDEM:{value:u},matrixOffset:{value:new w},unitSun:{value:new Y},grain:{value:t},photo:{value:o},center:{value:new w},sourceScale:{value:new w(l/a/f,l/i/f)},sourceOffset:{value:new w(-v*l/a,g*l/i)},sunColor:{value:new Q(16774886)},texel:{value:new w(1/a,1/i)}},O=String.raw`
  uniform sampler2D heightDEM;
  uniform vec2 sourceScale, sourceOffset, texel;
  uniform vec2 matrixOffset;
  uniform vec3 unitSun;
  varying vec2 grid;
  varying vec2 radial;
  varying vec3 sight;
  varying float sunlight;
  const float stepM=${(M*f/l).toFixed(4)};
  const float R=${M.toFixed(3)};
  float h(vec2 uv){
    vec2 sampleRG=texture2D(heightDEM,uv).rg;
    float code=dot(sampleRG,vec2(65280.,255.));
    return (code-32768.)*${m.toFixed(4)}+1927.438;
  }
 `,_=new X({uniforms:y,vertexShader:O+String.raw`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   void main(){
    vec2 w=position.xy;
    w.y=-w.y;
    radial=w*(${e?"54000.":"62000."}+w*w*257000.);
    float latitude=matrixOffset.y;
    float dz=radial.y/R,dx=radial.x/(R*cos(latitude));
    grid=sourceOffset+sourceScale*vec2(matrixOffset.x+dx,-latitude+dz);
    float g=h(grid),lat=latitude-dz;
    float east=(R+g)*cos(lat)*sin(dx);
    float south=(R+g)*(sin(dz)-sin(latitude)*cos(lat)*2.*pow(abs(sin(.5*dx)),2.));
    float drop=2.*(R+g)*(pow(abs(sin(.5*dz)),2.)+cos(lat)*cos(latitude)*pow(abs(sin(.5*dx)),2.));
    vec3 local=vec3(east,g-drop,south);
    // DERIVED · Estimate the solar horizon along the actual light bearing.
    // The height comparison includes curvature and uses expanding strides
    // on the measured DEM. Run once per vertex, not per display pixel.
    vec2 tangent=unitSun.xz-unitSun.y*radial/R;
    float run=max(.001,length(tangent));
    float rise=dot(unitSun,normalize(vec3(radial.x/R,1.,radial.y/R)))/run;
    vec2 stride=texel*tangent/run;
    float horizon=-.25,cells=1.;
    for(int i=0;i<${e?6:8};i++){
     float distanceM=cells*stepM;
     float obstruction=(h(grid+stride*cells)-g)/distanceM-.5*distanceM/R;
     horizon=max(horizon,obstruction);
     cells*=1.62;
    }
    // Feather the sampled horizon to avoid stepping between grid cells.
    sunlight=smoothstep(-.016,.016,rise-horizon);
    sight=cameraPosition-(modelMatrix*vec4(local,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
    #include <logdepthbuf_vertex>
   }
  `,fragmentShader:O+String.raw`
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
    ${o?`
    float wac=texture2D(photo,.5+metres*vec2(1.,-1.)/120000.).r;
    float fade=1.-smoothstep(45000.,59500.,max(abs(metres.x),abs(metres.y)));
    textureTone*=1.+clamp((wac-30./255.)*4.8,-.23,.29)*fade*1.63;
    `:""}
    vec3 normal=normalize(axis+vec3(u,0.,v)/(2.*stepM)+vec3(slope.x,0.,slope.y));
    float incidence=max(dot(normal,unitSun),0.);
    float emission=max(dot(normal,normalize(sight)),0.);
    // Approximate single scattering at grazing incidence. Keep a diffuse
    // component to blend into the low-altitude site photography.
    float scatter=.72+.26/max(.42,incidence+emission);
    float beam=incidence*sunlight*scatter;
    float reflectance=.47+.065*smoothstep(-300.,1050.,height);
    float contrast=1.+.25*clamp((height-.25*(h(grid+texel)+h(grid-texel)+h(grid+vec2(texel.x,-texel.y))+h(grid+vec2(-texel.x,texel.y))))/42.,-1.,1.);
    gl_FragColor=vec4((vec3(.028+.052*sunlight)+sunColor*1.55*beam)*reflectance*textureTone*contrast,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),j=e?148:236,p=new Z(new ee(2,2,j,j),_);p.frustumCulled=!1,p.name="LOLA geodetic approach corridor";function U(s,c,h){p.position.set(s,0,c),y.matrixOffset.value.set(T(s),P(c)),y.unitSun.value.copy(h),y.center.value.set(s,c)}return{mesh:p,read:$,update:U,meta:r,dispose(){p.geometry.dispose(),u.dispose(),_.dispose()}}}function ue(e,t,o,r,n,a=96){const i=[];for(let g=0;g<a;g++){const v=g*Math.PI*2/a,d=t+r*te(v),u=o+r*I(v);i.push(d,e(d,u)+ae(.08,.004*r),u)}const m=new k;m.setAttribute("position",new K(i,3));const l=new N(m,new W({color:n,transparent:!0,opacity:.82,depthWrite:!1}));return l.renderOrder=4,l}export{P as a,se as b,de as c,E as d,le as e,T as l,ce as r,z as s,ue as t};
