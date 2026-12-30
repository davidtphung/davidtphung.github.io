import{D as h,R as F,a as $,c as B}from"./world-foil-C2VZHQ9S.js";import{h as T}from"./world-shader-CwhYdRuD.js";import{B as k,F as J,z as K,a as N,I as W,R as q,J as H,g as Q,S as X,K as x,V as Y,M as Z,y as ee}from"./three.core-BlZNmT9i.js";const G="./mission/sites/a11/",D={lat:.67416,lon:23.47314,h:-1927.438},{sin:te,cos:P,min:L,max:re}=Math,C=e=>D.lat*h-e/F,I=e=>D.lon*h+e/(F*P(.5*(1.037+.647)*h)),se=e=>$((37e3-e)/6e3);async function O(e){const t=await fetch(e);if(!t.ok)throw Error("Unavailable · "+e);return t.json()}async function z(e){const t=await fetch(e);if(!t.ok)throw Error("Unavailable · "+e);let o=await t.arrayBuffer();const a=new Uint8Array(o,0,2);return a[0]===31&&a[1]===139&&(o=await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),new Int16Array(o)}async function le(){const{tiles:e}=await O(G+"relief.json"),t=e.find(r=>r.file==="relief-site.bin"),o=await z(G+t.file);if(o.length!==t.width*t.height)throw Error("Incomplete site relief");const a=new Float32Array(o.length);for(let r=0,i=0;r<a.length;r++)r%t.width===0&&(i=0),i+=o[r],a[r]=i*t.scale+t.zRef-D.h;return T(t,a)}function ae(e,t){if(t.length!==e.width*e.height)throw Error("Incomplete regional relief");const o=new Float32Array(t.length);for(let a=0,n=0;a<o.length;a++){if(a%e.width===0&&(n=32768),n+=t[a],n<0||n>65535)throw Error("Regional elevation outside source range");o[a]=e.zRef+e.scale*n}return T(e,o)}async function ce(){const[e,t]=await Promise.all([O("./descent/regional.json"),z("./descent/relief-regional.bin")]);return ae(e,t)}async function fe(e,t,o){const[a,n]=await Promise.all([O("./descent/corridor.json"),z("./descent/corridor.bin")]),{width:r,height:i,scale:g,ppd:c,northDeg:m,westDeg:v}=a;if(n.length!==r*i)throw Error("Incomplete laser-altimetry corridor");const f=new Uint8Array(n.buffer,n.byteOffset,n.byteLength);for(let s=0,l=0;s<n.length;s++)s%r===0&&(l=32768),l+=n[s],f[2*s]=l>>8,f[2*s+1]=l&255;const u=new W(f,r,i,q);u.minFilter=u.magFilter=H,u.needsUpdate=!0;const U=(s,l)=>{const d=B((I(s)/h-v)*c-.5,0,r-1),S=B((m-C(l)/h)*c-.5,0,i-1),p=L(Math.floor(d),r-2),M=L(Math.floor(S),i-2),b=p+M*r,R=A=>(f[2*A]*256+f[2*A+1]-32768)*g-D.h;return(1-S+M)*((1-d+p)*R(b)+(d-p)*R(b+1))+(S-M)*((1-d+p)*R(b+r)+(d-p)*R(b+r+1))},y={heightDEM:{value:u},matrixOffset:{value:new x},unitSun:{value:new Y},grain:{value:t},photo:{value:o},center:{value:new x},sourceScale:{value:new x(c/r/h,c/i/h)},sourceOffset:{value:new x(-v*c/r,m*c/i)},sunColor:{value:new Q(16774886)},texel:{value:new x(1/r,1/i)}},E=String.raw`
  uniform sampler2D heightDEM;
  uniform vec2 sourceScale, sourceOffset, texel;
  uniform vec2 matrixOffset;
  uniform vec3 unitSun;
  varying vec2 grid;
  varying vec2 radial;
  const float R=${F.toFixed(3)};
  float h(vec2 uv){
    vec2 sampleRG=texture2D(heightDEM,uv).rg;
    float code=dot(sampleRG,vec2(65280.,255.));
    return (code-32768.)*${g.toFixed(4)}+1927.438;
  }
 `,_=new X({uniforms:y,vertexShader:E+String.raw`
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
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
    #include <logdepthbuf_vertex>
   }
  `,fragmentShader:E+String.raw`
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
    vec3 normal=normalize(axis+vec3(u,0.,v)/946.+vec3(slope.x,0.,slope.y));
    float beam=max(dot(normal,unitSun),0.);
    float reflectance=.47+.065*smoothstep(-300.,1050.,height);
    float contrast=1.+.25*clamp((height-.25*(h(grid+texel)+h(grid-texel)+h(grid+vec2(texel.x,-texel.y))+h(grid+vec2(-texel.x,texel.y))))/42.,-1.,1.);
    gl_FragColor=vec4((vec3(.118)+sunColor*1.48*beam)*reflectance*textureTone*contrast,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `}),j=e?148:236,w=new Z(new ee(2,2,j,j),_);w.frustumCulled=!1,w.name="LOLA geodetic approach corridor";function V(s,l,d){w.position.set(s,0,l),y.matrixOffset.value.set(I(s),C(l)),y.unitSun.value.copy(d),y.center.value.set(s,l)}return{mesh:w,read:U,update:V,meta:a,dispose(){w.geometry.dispose(),u.dispose(),_.dispose()}}}function ue(e,t,o,a,n,r=96){const i=[];for(let m=0;m<r;m++){const v=m*Math.PI*2/r,f=t+a*te(v),u=o+a*P(v);i.push(f,e(f,u)+re(.08,.004*a),u)}const g=new k;g.setAttribute("position",new J(i,3));const c=new K(g,new N({color:n,transparent:!0,opacity:.82,depthWrite:!1}));return c.renderOrder=4,c}export{C as a,se as b,fe as c,O as d,le as e,I as l,ce as r,D as s,ue as t};
