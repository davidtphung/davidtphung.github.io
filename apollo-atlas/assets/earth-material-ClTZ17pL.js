import{J as r}from"./three.module--7FZ5kN_.js";function n(t){const e=new r({map:t});return e.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <lights_lambert_fragment>",`
    float slant=1.0-clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    diffuseColor.rgb=diffuseColor.rgb*1.35+vec3(.094,.206,.435)*(.38+2.7*slant*slant*slant);
    #include <lights_lambert_fragment>
  `)},e}export{n as e};
