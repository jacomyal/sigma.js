import{_ as e}from"./graphology.DvKtMhDS.js";import{r as t}from"./bind-webgl-layer.vf48Q9Vl.js";function n(){return`#version 300 es
precision mediump float;

uniform vec4 u_color;

out vec4 fragColor;

void main() {
  // Premultiply alpha to match sigma's (ONE, ONE_MINUS_SRC_ALPHA) blend mode
  fragColor = vec4(u_color.rgb * u_color.a, u_color.a);
}
`}var r={color:`rgba(255, 255, 255, 0.5)`};function i(i){let{color:a}={...r,...i||{}},[o,s,c,l]=e(a),u=class extends t{getCustomLayerDefinition(){return{FRAGMENT_SHADER_SOURCE:n(),DATA_UNIFORMS:[],CAMERA_UNIFORMS:[`u_color`]}}cacheDataUniforms(e){}setCameraUniforms(e,{gl:t,uniformLocations:n}){t.uniform4f(n.u_color,o/255,s/255,c/255,l/255)}};return u.setColor=t=>{[o,s,c,l]=e(t)},u}export{i as t};