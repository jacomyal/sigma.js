const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/webgl-device.C7JPoNeJ.js","_astro/webgl-developer-tools.CTZP3rY6.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime.Dl_DZoUm.js";import{t}from"./seedrandom.E34_htpH.js";import{A as n,C as r,E as i,F as a,I as o,L as s,M as c,N as l,P as u,R as d,S as f,T as p,V as m,_ as h,a as g,b as _,f as v,g as y,j as b,k as x,p as S,r as ee,s as C,t as w,v as T,w as E,x as te}from"./webgl-developer-tools.CTZP3rY6.js";import{t as D}from"./preload-helper.C_TS3VOc.js";import{n as ne,r as re,t as ie}from"./scene.BPoYJu2Z.js";var ae=`set luma.log.level=1 (or higher) to trace rendering`,oe="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.",se=new class e{static defaultProps={...i.defaultProps,type:`best-available`,adapters:void 0,waitForPageLoad:!0};stats=m;log=s;VERSION=`9.3.6`;spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw s.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),s.error(`'yarn why @luma.gl/core' can help identify the source of the conflict`)(),Error(`luma.gl - multiple versions detected: see console log`);s.error(`This version of luma.gl has already been initialized`)()}s.log(1,`${this.VERSION} - ${ae}`)(),globalThis.luma=this}async createDevice(t={}){let n={...e.defaultProps,...t},r=this.selectAdapter(n.type,n.adapters);if(!r)throw Error(oe);return n.waitForPageLoad&&await r.pageLoaded,await r.create(n)}async attachDevice(e,t){let n=this._getTypeFromHandle(e,t.adapters),r=n&&this.selectAdapter(n,t.adapters);if(!r)throw Error(oe);return await r?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){let t=this._getAdapterMap(e);return Array.from(t).map(([,e])=>e).filter(e=>e.isSupported?.()).map(e=>e.type)}getBestAvailableAdapterType(e=[]){let t=[`webgpu`,`webgl`,`null`],n=this._getAdapterMap(e);for(let e of t)if(n.get(e)?.isSupported?.())return e;return null}selectAdapter(e,t=[]){let n=e;e===`best-available`&&(n=this.getBestAvailableAdapterType(t));let r=this._getAdapterMap(t);return n&&r.get(n)||null}enforceWebGL2(e=!0,t=[]){let n=this._getAdapterMap(t).get(`webgl`);n||s.warn(`enforceWebGL2: webgl adapter not found`)(),n?.enforceWebGL2?.(e)}setDefaultDeviceProps(t){Object.assign(e.defaultProps,t)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let n of e)t.set(n.type,n);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?`webgl`:typeof GPUDevice<`u`&&e instanceof GPUDevice||e?.queue?`webgpu`:e===null?`null`:(e instanceof WebGLRenderingContext?s.warn(`WebGL1 is not supported`,e)():s.warn(`Unknown handle type`,e)(),null)}},ce=class{get pageLoaded(){return fe()}},le=d()&&typeof document<`u`,ue=()=>le&&document.readyState===`complete`,de=null;function fe(){return de||=ue()||typeof window>`u`?Promise.resolve():new Promise(e=>window.addEventListener(`load`,()=>e()))}var pe=class e extends a{get[Symbol.toStringTag](){return`ComputePipeline`}hash=``;shaderLayout;constructor(t,n){super(t,n,e.defaultProps),this.shaderLayout=n.shaderLayout}static defaultProps={...a.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0}},me=class e{static defaultProps={...te.defaultProps};static getDefaultPipelineFactory(t){let n=t.getModuleData(`@luma.gl/core`);return n.defaultPipelineFactory||=new e(t),n.defaultPipelineFactory}device;_hashCounter=0;_hashes={};_renderPipelineCache={};_computePipelineCache={};_sharedRenderPipelineCache={};get[Symbol.toStringTag](){return`PipelineFactory`}toString(){return`PipelineFactory(${this.device.id})`}constructor(e){this.device=e}createRenderPipeline(e){if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);let t={...te.defaultProps,...e},n=this._renderPipelineCache,r=this._hashRenderPipeline(t),i=n[r]?.resource;if(i)n[r].useCount++,this.device.props.debugFactories&&s.log(3,`${this}: ${n[r].resource} reused, count=${n[r].useCount}, (id=${e.id})`)();else{let e=this.device.type===`webgl`&&this.device.props._sharePipelines?this.createSharedRenderPipeline(t):void 0;i=this.device.createRenderPipeline({...t,id:t.id?`${t.id}-cached`:o(`unnamed-cached`),_sharedRenderPipeline:e}),i.hash=r,n[r]={resource:i,useCount:1},this.device.props.debugFactories&&s.log(3,`${this}: ${i} created, count=${n[r].useCount}`)()}return i}createComputePipeline(e){if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);let t={...pe.defaultProps,...e},n=this._computePipelineCache,r=this._hashComputePipeline(t),i=n[r]?.resource;return i?(n[r].useCount++,this.device.props.debugFactories&&s.log(3,`${this}: ${n[r].resource} reused, count=${n[r].useCount}, (id=${e.id})`)()):(i=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),i.hash=r,n[r]={resource:i,useCount:1},this.device.props.debugFactories&&s.log(3,`${this}: ${i} created, count=${n[r].useCount}`)()),i}release(e){if(!this.device.props._cachePipelines){e.destroy();return}let t=this._getCache(e),n=e.hash;t[n].useCount--,t[n].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&s.log(3,`${this}: ${e} released and destroyed`)()):t[n].useCount<0?(s.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[n].useCount=0):this.device.props.debugFactories&&s.log(3,`${this}: ${e} released, count=${t[n].useCount}`)()}createSharedRenderPipeline(e){let t=this._hashSharedRenderPipeline(e),n=this._sharedRenderPipelineCache[t];return n||(n={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=n),n.useCount++,n.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;let t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),n=this._sharedRenderPipelineCache[t];n&&(n.useCount--,n.useCount===0&&(n.resource.destroy(),delete this._sharedRenderPipelineCache[t]))}_destroyPipeline(e){let t=this._getCache(e);return this.device.props._destroyPipelines?(delete t[e.hash],e.destroy(),e instanceof te&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let t;if(e instanceof pe&&(t=this._computePipelineCache),e instanceof te&&(t=this._renderPipelineCache),!t)throw Error(`${this}`);if(!t[e.hash])throw Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){let{type:t}=this.device;return`${t}/C/${this._getHash(e.shader.source)}SL${this._getHash(JSON.stringify(e.shaderLayout))}`}_hashRenderPipeline(e){let t=e.vs?this._getHash(e.vs.source):0,n=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e),i=this._getHash(JSON.stringify(e.shaderLayout)),a=this._getHash(JSON.stringify(e.bufferLayout)),{type:o}=this.device;switch(o){case`webgl`:let s=this._getHash(JSON.stringify(e.parameters));return`${o}/R/${t}/${n}V${r}T${e.topology}P${s}SL${i}BL${a}`;default:let c=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),l=this._getHash(JSON.stringify(e.parameters)),u=this._getWebGPUAttachmentHash(e);return`${o}/R/${t}/${n}V${r}T${e.topology}EP${c}P${l}SL${i}BL${a}A${u}`}}_hashSharedRenderPipeline(e){return`webgl/S/${e.vs?this._getHash(e.vs.source):0}/${e.fs?this._getHash(e.fs.source):0}V${this._getWebGLVaryingHash(e)}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){let{varyings:t=[],bufferMode:n=null}=e;return this._getHash(JSON.stringify({varyings:t,bufferMode:n}))}_getWebGPUAttachmentHash(e){let t=e.colorAttachmentFormats??[this.device.preferredColorFormat],n=e.parameters?.depthWriteEnabled?e.depthStencilAttachmentFormat||this.device.preferredDepthFormat:null;return this._getHash(JSON.stringify({colorAttachmentFormats:t,depthStencilAttachmentFormat:n}))}},he=class e{static defaultProps={...f.defaultProps};static getDefaultShaderFactory(t){let n=t.getModuleData(`@luma.gl/core`);return n.defaultShaderFactory||=new e(t),n.defaultShaderFactory}device;_cache={};get[Symbol.toStringTag](){return`ShaderFactory`}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}constructor(e){this.device=e}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);let t=this._hashShader(e),n=this._cache[t];if(n)n.useCount++,this.device.props.debugFactories&&s.log(3,`${this}: Reusing shader ${n.resource.id} count=${n.useCount}`)();else{let r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[t]=n={resource:r,useCount:1},this.device.props.debugFactories&&s.log(3,`${this}: Created new shader ${r.id}`)()}return n.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}let t=this._hashShader(e),n=this._cache[t];if(n){if(n.useCount--,n.useCount===0)this.device.props._destroyShaders&&(delete this._cache[t],n.resource.destroy(),this.device.props.debugFactories&&s.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else if(n.useCount<0)throw Error(`ShaderFactory: Shader ${e.id} released too many times`);else this.device.props.debugFactories&&s.log(3,`${this}: Releasing shader ${e.id} count=${n.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}};function ge(e,t={}){let n={...e},r=t.layout??`std140`,i={},a=0;for(let[e,t]of Object.entries(n))a=ve(i,e,t,a,r);return a=S(a,be(n,r)),{layout:r,byteLength:a*4,uniformTypes:n,fields:i}}function O(e,t){let n=T(e),r=h(n),i=/^mat(\d)x(\d)<.+>$/.exec(n);if(i){let e=Number(i[1]),a=Number(i[2]),o=xe(a,n,r.type,t),s=we(o.size,o.alignment,t);return{alignment:o.alignment,size:e*s,components:e*a,columns:e,rows:a,columnStride:s,shaderType:n,type:r.type}}let a=/^vec(\d)<.+>$/.exec(n);return a?xe(Number(a[1]),n,r.type,t):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:n,type:r.type}}function _e(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function ve(e,t,n,r,i){if(typeof n==`string`){let a=O(n,i),o=S(r,a.alignment);return e[t]={offset:o,...a},o+a.size}if(Array.isArray(n)){if(Array.isArray(n[0]))throw Error(`Nested arrays are not supported for ${t}`);let a=n[0],o=n[1],s=Se(a,i),c=S(r,be(n,i));for(let n=0;n<o;n++)ve(e,`${t}[${n}]`,a,c+n*s,i);return c+s*o}if(_e(n)){let a=be(n,i),o=S(r,a);for(let[r,a]of Object.entries(n))o=ve(e,`${t}.${r}`,a,o,i);return S(o,a)}throw Error(`Unsupported CompositeShaderType for ${t}`)}function ye(e,t){if(typeof e==`string`)return O(e,t).size;if(Array.isArray(e)){let n=e[0],r=e[1];if(Array.isArray(n))throw Error(`Nested arrays are not supported`);return Se(n,t)*r}let n=0;for(let r of Object.values(e)){let e=r;n=S(n,be(e,t)),n+=ye(e,t)}return S(n,be(e,t))}function be(e,t){if(typeof e==`string`)return O(e,t).alignment;if(Array.isArray(e)){let n=be(e[0],t);return Te(t)?Math.max(n,4):n}let n=1;for(let r of Object.values(e)){let e=be(r,t);n=Math.max(n,e)}return k(t)?Math.max(n,4):n}function xe(e,t,n,r){return{alignment:e===2?2:4,size:e===3?3:e,components:e,columns:1,rows:e,columnStride:e===3?3:e,shaderType:t,type:n}}function Se(e,t){return Ce(ye(e,t),be(e,t),t)}function Ce(e,t,n){return S(e,Te(n)?4:t)}function we(e,t,n){return n===`std140`?4:S(e,t)}function Te(e){return e===`std140`||e===`wgsl-uniform`}function k(e){return e===`std140`||e===`wgsl-uniform`}function Ee(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function A(e){return Array.isArray(e)?e.length===0||typeof e[0]==`number`:Ee(e)}var De=class{layout;constructor(e){this.layout=e}has(e){return!!this.layout.fields[e]}get(e){let t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){let t={};for(let[n,r]of Object.entries(e)){let e=this.layout.uniformTypes[n];e?this._flattenCompositeValue(t,n,e,r):this.layout.fields[n]&&(t[n]=r)}return t}getData(e){let t=v(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);let n={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},r=this.getFlatUniformValues(e);for(let[e,t]of Object.entries(r))this._writeLeafValue(n,e,t);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,n,r){if(r!==void 0){if(typeof n==`string`||this.layout.fields[t])e[t]=r;else if(Array.isArray(n)){let i=n[0],a=n[1];if(Array.isArray(i))throw Error(`Nested arrays are not supported for ${t}`);if(typeof i==`string`&&A(r)){this._flattenPackedArray(e,t,i,a,r);return}if(!Array.isArray(r)){s.warn(`Unsupported uniform array value for ${t}:`,r)();return}for(let n=0;n<Math.min(r.length,a);n++){let a=r[n];a!==void 0&&this._flattenCompositeValue(e,`${t}[${n}]`,i,a)}}else if(_e(n)&&Oe(r))for(let[i,a]of Object.entries(r)){if(a===void 0)continue;let r=`${t}.${i}`;this._flattenCompositeValue(e,r,n[i],a)}else s.warn(`Unsupported uniform value for ${t}:`,r)()}}_flattenPackedArray(e,t,n,r,i){let a=i,o=O(n,this.layout.layout).components;for(let n=0;n<r;n++){let r=n*o;if(r>=a.length)break;o===1?e[`${t}[${n}]`]=Number(a[r]):e[`${t}[${n}]`]=ke(i,r,r+o)}}_writeLeafValue(e,t,n){let r=this.layout.fields[t];if(!r){s.warn(`Uniform ${t} not found in layout`)();return}let{type:i,components:a,columns:o,rows:c,offset:l,columnStride:u}=r,d=e[i];if(a===1){d[l]=Number(n);return}let f=n;if(o===1){for(let e=0;e<a;e++)d[l+e]=Number(f[e]??0);return}let p=0;for(let e=0;e<o;e++){let t=l+e*u;for(let e=0;e<c;e++)d[t+e]=Number(f[p++]??0)}}};function Oe(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function ke(e,t,n){return Array.prototype.slice.call(e,t,n)}var Ae=128;function je(e,t,n=16){if(e===t)return!0;let r=e,i=t;if(!A(r)||!A(i)||r.length!==i.length)return!1;let a=Math.min(n,Ae);if(r.length>a)return!1;for(let e=0;e<r.length;++e)if(i[e]!==r[e])return!1;return!0}function Me(e){return A(e)?e.slice():e}var Ne=class{name;uniforms={};modifiedUniforms={};modified=!0;bindingLayout={};needsRedraw=`initialized`;constructor(e){if(this.name=e?.name||`unnamed`,e?.name&&e?.shaderLayout){let t=e?.shaderLayout.bindings?.find(t=>t.type===`uniform`&&t.name===e?.name);if(!t)throw Error(e?.name);let n=t;for(let e of n.uniforms||[])this.bindingLayout[e.name]=e}}setUniforms(e){for(let[t,n]of Object.entries(e))this._setUniform(t,n),this.needsRedraw||this.setNeedsRedraw(`${this.name}.${t}=${n}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){je(this.uniforms[e],t)||(this.uniforms[e]=Me(t),this.modifiedUniforms[e]=!0,this.modified=!0)}},Pe=1024,j=class{device;uniformBlocks=new Map;shaderBlockLayouts=new Map;shaderBlockWriters=new Map;uniformBuffers=new Map;constructor(e,t){this.device=e;for(let[n,r]of Object.entries(t)){let t=n,i=ge(r.uniformTypes??{},{layout:r.layout??Fe(e)}),a=new De(i);this.shaderBlockLayouts.set(t,i),this.shaderBlockWriters.set(t,a);let o=new Ne({name:n});o.setUniforms(a.getFlatUniformValues(r.defaultUniforms||{})),this.uniformBlocks.set(t,o)}}destroy(){for(let e of this.uniformBuffers.values())e.destroy()}setUniforms(e){for(let[t,n]of Object.entries(e)){let e=t,r=this.shaderBlockWriters.get(e)?.getFlatUniformValues(n||{});this.uniformBlocks.get(e)?.setUniforms(r||{})}this.updateUniformBuffers()}getUniformBufferByteLength(e){let t=this.shaderBlockLayouts.get(e)?.byteLength||0;return Math.max(t,Pe)}getUniformBufferData(e){let t=this.uniformBlocks.get(e)?.getAllUniforms()||{};return this.shaderBlockWriters.get(e)?.getData(t)||new Uint8Array}createUniformBuffer(e,t){t&&this.setUniforms(t);let n=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:u.UNIFORM|u.COPY_DST,byteLength:n}),i=this.getUniformBufferData(e);return r.write(i),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){let t=this.getUniformBufferByteLength(e),n=this.device.createBuffer({usage:u.UNIFORM|u.COPY_DST,byteLength:t});this.uniformBuffers.set(e,n)}return this.uniformBuffers.get(e)}updateUniformBuffers(){let e=!1;for(let t of this.uniformBlocks.keys()){let n=this.updateUniformBuffer(t);e||=n}return e&&s.log(3,`UniformStore.updateUniformBuffers(): ${e}`)(),e}updateUniformBuffer(e){let t=this.uniformBlocks.get(e),n=this.uniformBuffers.get(e),r=!1;if(n&&t?.needsRedraw){r||=t.needsRedraw;let i=this.getUniformBufferData(e);n=this.uniformBuffers.get(e),n?.write(i);let a=this.uniformBlocks.get(e)?.getAllUniforms();s.log(4,`Writing to uniform buffer ${String(e)}`,i,a)()}return r}};function Fe(e){return e.type===`webgpu`?`wgsl-uniform`:`std140`}var Ie={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},Le=e=>({drawBuffersWEBGL(t){return e.drawBuffers(t)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),Re=e=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return e.createVertexArray()},deleteVertexArrayOES(t){return e.deleteVertexArray(t)},isVertexArrayOES(t){return e.isVertexArray(t)},bindVertexArrayOES(t){return e.bindVertexArray(t)}}),ze=e=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...t){return e.drawArraysInstanced(...t)},drawElementsInstancedANGLE(...t){return e.drawElementsInstanced(...t)},vertexAttribDivisorANGLE(...t){return e.vertexAttribDivisor(...t)}});function Be(e=!0){let t=HTMLCanvasElement.prototype;!e&&t.originalGetContext?(t.getContext=t.originalGetContext,t.originalGetContext=void 0):(t.originalGetContext=t.getContext,t.getContext=function(e,t){if(e===`webgl`||e===`experimental-webgl`){let e=this.originalGetContext(`webgl2`,t);return e instanceof HTMLElement&&Ve(e),e}return this.originalGetContext(e,t)})}function Ve(e){e.getExtension(`EXT_color_buffer_float`);let t={...Ie,WEBGL_disjoint_timer_query:e.getExtension(`EXT_disjoint_timer_query_webgl2`),WEBGL_draw_buffers:Le(e),OES_vertex_array_object:Re(e),ANGLE_instanced_arrays:ze(e)},n=e.getExtension;e.getExtension=function(r){return n.call(e,r)||(r in t?t[r]:null)};let r=e.getSupportedExtensions;e.getSupportedExtensions=function(){return(r.apply(e)||[])?.concat(Object.keys(t))}}var He=1,Ue=class extends ce{type=`webgl`;constructor(){super(),i.defaultProps={...i.defaultProps,...ee}}enforceWebGL2(e){Be(e)}isSupported(){return typeof WebGL2RenderingContext<`u`}isDeviceHandle(e){return typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||(typeof WebGLRenderingContext<`u`&&e instanceof WebGLRenderingContext&&s.warn(`WebGL1 is not supported`,e)(),!1)}async attach(e,t={}){let{WebGLDevice:n}=await D(async()=>{let{WebGLDevice:e}=await import(`./webgl-device.C7JPoNeJ.js`);return{WebGLDevice:e}},__vite__mapDeps([0,1]));if(e instanceof n)return e;let r=n.getDeviceFromContext(e);if(r)return r;if(!We(e))throw Error(`Invalid WebGL2RenderingContext`);let i=t.createCanvasContext===!0?{}:t.createCanvasContext;return new n({...t,_handle:e,createCanvasContext:{canvas:e.canvas,autoResize:!1,...i}})}async create(e={}){let{WebGLDevice:t}=await D(async()=>{let{WebGLDevice:e}=await import(`./webgl-device.C7JPoNeJ.js`);return{WebGLDevice:e}},__vite__mapDeps([0,1])),n=[];(e.debugWebGL||e.debug)&&n.push(w()),e.debugSpectorJS&&n.push(g(e));let r=await Promise.allSettled(n);for(let e of r)e.status===`rejected`&&s.error(`Failed to initialize debug libraries ${e.reason}`)();try{let n=new t(e);s.groupCollapsed(He,`WebGLDevice ${n.id} created`)();let r=`\
${n._reused?`Reusing`:`Created`} device with WebGL2 ${n.props.debug?`debug `:``}context: \
${n.info.vendor}, ${n.info.renderer} for canvas: ${n.canvasContext.id}`;return s.probe(He,r)(),s.table(He,n.info)(),n}finally{s.groupEnd(He)(),s.info(He,`%cWebGL call tracing: luma.log.set('debug-webgl') `,`color: white; background: blue; padding: 2px 6px; border-radius: 3px;`)()}}};function We(e){return typeof WebGL2RenderingContext<`u`&&e instanceof WebGL2RenderingContext||!!(e&&typeof e.createVertexArray==`function`)}var Ge=new Ue,Ke=`http://www.w3.org/1999/xhtml`,qe={svg:`http://www.w3.org/2000/svg`,xhtml:Ke,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function Je(e){var t=e+=``,n=t.indexOf(`:`);return n>=0&&(t=e.slice(0,n))!==`xmlns`&&(e=e.slice(n+1)),qe.hasOwnProperty(t)?{space:qe[t],local:e}:e}function Ye(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Ke&&t.documentElement.namespaceURI===Ke?t.createElement(e):t.createElementNS(n,e)}}function Xe(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Ze(e){var t=Je(e);return(t.local?Xe:Ye)(t)}function Qe(){}function $e(e){return e==null?Qe:function(){return this.querySelector(e)}}function et(e){typeof e!=`function`&&(e=$e(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=Array(o),c,l,u=0;u<o;++u)(c=a[u])&&(l=e.call(c,c.__data__,u,a))&&(`__data__`in c&&(l.__data__=c.__data__),s[u]=l);return new P(r,this._parents)}function tt(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function nt(){return[]}function rt(e){return e==null?nt:function(){return this.querySelectorAll(e)}}function it(e){return function(){return tt(e.apply(this,arguments))}}function at(e){e=typeof e==`function`?it(e):rt(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var o=t[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&(r.push(e.call(c,c.__data__,l,o)),i.push(c));return new P(r,i)}function ot(e){return function(){return this.matches(e)}}function M(e){return function(t){return t.matches(e)}}var st=Array.prototype.find;function ct(e){return function(){return st.call(this.children,e)}}function lt(){return this.firstElementChild}function ut(e){return this.select(e==null?lt:ct(typeof e==`function`?e:M(e)))}var dt=Array.prototype.filter;function ft(){return Array.from(this.children)}function pt(e){return function(){return dt.call(this.children,e)}}function mt(e){return this.selectAll(e==null?ft:pt(typeof e==`function`?e:M(e)))}function ht(e){typeof e!=`function`&&(e=ot(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new P(r,this._parents)}function gt(e){return Array(e.length)}function _t(){return new P(this._enter||this._groups.map(gt),this._parents)}function vt(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}vt.prototype={constructor:vt,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function N(e){return function(){return e}}function yt(e,t,n,r,i,a){for(var o=0,s,c=t.length,l=a.length;o<l;++o)(s=t[o])?(s.__data__=a[o],r[o]=s):n[o]=new vt(e,a[o]);for(;o<c;++o)(s=t[o])&&(i[o]=s)}function bt(e,t,n,r,i,a,o){var s,c,l=new Map,u=t.length,d=a.length,f=Array(u),p;for(s=0;s<u;++s)(c=t[s])&&(f[s]=p=o.call(c,c.__data__,s,t)+``,l.has(p)?i[s]=c:l.set(p,c));for(s=0;s<d;++s)p=o.call(e,a[s],s,a)+``,(c=l.get(p))?(r[s]=c,c.__data__=a[s],l.delete(p)):n[s]=new vt(e,a[s]);for(s=0;s<u;++s)(c=t[s])&&l.get(f[s])===c&&(i[s]=c)}function xt(e){return e.__data__}function St(e,t){if(!arguments.length)return Array.from(this,xt);var n=t?bt:yt,r=this._parents,i=this._groups;typeof e!=`function`&&(e=N(e));for(var a=i.length,o=Array(a),s=Array(a),c=Array(a),l=0;l<a;++l){var u=r[l],d=i[l],f=d.length,p=Ct(e.call(u,u&&u.__data__,l,r)),m=p.length,h=s[l]=Array(m),g=o[l]=Array(m);n(u,d,h,g,c[l]=Array(f),p,t);for(var _=0,v=0,y,b;_<m;++_)if(y=h[_]){for(_>=v&&(v=_+1);!(b=g[v])&&++v<m;);y._next=b||null}}return o=new P(o,r),o._enter=s,o._exit=c,o}function Ct(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function wt(){return new P(this._exit||this._groups.map(gt),this._parents)}function Tt(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e==`function`?(r=e(r),r&&=r.selection()):r=r.append(e+``),t!=null&&(i=t(i),i&&=i.selection()),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function Et(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,o=Math.min(i,a),s=Array(i),c=0;c<o;++c)for(var l=n[c],u=r[c],d=l.length,f=s[c]=Array(d),p,m=0;m<d;++m)(p=l[m]||u[m])&&(f[m]=p);for(;c<i;++c)s[c]=n[c];return new P(s,this._parents)}function Dt(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],o;--i>=0;)(o=r[i])&&(a&&o.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(o,a),a=o);return this}function Ot(e){e||=kt;function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}for(var n=this._groups,r=n.length,i=Array(r),a=0;a<r;++a){for(var o=n[a],s=o.length,c=i[a]=Array(s),l,u=0;u<s;++u)(l=o[u])&&(c[u]=l);c.sort(t)}return new P(i,this._parents).order()}function kt(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function At(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function jt(){return Array.from(this)}function Mt(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var o=r[i];if(o)return o}return null}function Nt(){let e=0;for(let t of this)++e;return e}function Pt(){return!this.node()}function Ft(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,o=i.length,s;a<o;++a)(s=i[a])&&e.call(s,s.__data__,a,i);return this}function It(e){return function(){this.removeAttribute(e)}}function Lt(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Rt(e,t){return function(){this.setAttribute(e,t)}}function zt(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Bt(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Vt(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Ht(e,t){var n=Je(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Lt:It:typeof t==`function`?n.local?Vt:Bt:n.local?zt:Rt)(n,t))}function Ut(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Wt(e){return function(){this.style.removeProperty(e)}}function Gt(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Kt(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function qt(e,t,n){return arguments.length>1?this.each((t==null?Wt:typeof t==`function`?Kt:Gt)(e,t,n??``)):Jt(this.node(),e)}function Jt(e,t){return e.style.getPropertyValue(t)||Ut(e).getComputedStyle(e,null).getPropertyValue(t)}function Yt(e){return function(){delete this[e]}}function Xt(e,t){return function(){this[e]=t}}function Zt(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Qt(e,t){return arguments.length>1?this.each((t==null?Yt:typeof t==`function`?Zt:Xt)(e,t)):this.node()[e]}function $t(e){return e.trim().split(/^|\s+/)}function en(e){return e.classList||new tn(e)}function tn(e){this._node=e,this._names=$t(e.getAttribute(`class`)||``)}tn.prototype={add:function(e){this._names.indexOf(e)<0&&(this._names.push(e),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(e){return this._names.indexOf(e)>=0}};function nn(e,t){for(var n=en(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function rn(e,t){for(var n=en(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function an(e){return function(){nn(this,e)}}function on(e){return function(){rn(this,e)}}function sn(e,t){return function(){(t.apply(this,arguments)?nn:rn)(this,e)}}function cn(e,t){var n=$t(e+``);if(arguments.length<2){for(var r=en(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t==`function`?sn:t?an:on)(n,t))}function ln(){this.textContent=``}function un(e){return function(){this.textContent=e}}function dn(e){return function(){var t=e.apply(this,arguments);this.textContent=t??``}}function fn(e){return arguments.length?this.each(e==null?ln:(typeof e==`function`?dn:un)(e)):this.node().textContent}function pn(){this.innerHTML=``}function mn(e){return function(){this.innerHTML=e}}function hn(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??``}}function gn(e){return arguments.length?this.each(e==null?pn:(typeof e==`function`?hn:mn)(e)):this.node().innerHTML}function _n(){this.nextSibling&&this.parentNode.appendChild(this)}function vn(){return this.each(_n)}function yn(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function bn(){return this.each(yn)}function xn(e){var t=typeof e==`function`?e:Ze(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Sn(){return null}function Cn(e,t){var n=typeof e==`function`?e:Ze(e),r=t==null?Sn:typeof t==`function`?t:$e(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function wn(){var e=this.parentNode;e&&e.removeChild(this)}function Tn(){return this.each(wn)}function En(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Dn(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function On(e){return this.select(e?Dn:En)}function kn(e){return arguments.length?this.property(`__data__`,e):this.node().__data__}function An(e){return function(t){e.call(this,t,this.__data__)}}function jn(e){return e.trim().split(/^|\s+/).map(function(e){var t=``,n=e.indexOf(`.`);return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}})}function Mn(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function Nn(e,t,n){return function(){var r=this.__on,i,a=An(t);if(r){for(var o=0,s=r.length;o<s;++o)if((i=r[o]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function Pn(e,t,n){var r=jn(e+``),i,a=r.length,o;if(arguments.length<2){var s=this.node().__on;if(s){for(var c=0,l=s.length,u;c<l;++c)for(i=0,u=s[c];i<a;++i)if((o=r[i]).type===u.type&&o.name===u.name)return u.value}}else{for(s=t?Nn:Mn,i=0;i<a;++i)this.each(s(r[i],t,n));return this}}function Fn(e,t,n){var r=Ut(e),i=r.CustomEvent;typeof i==`function`?i=new i(t,n):(i=r.document.createEvent(`Event`),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function In(e,t){return function(){return Fn(this,e,t)}}function Ln(e,t){return function(){return Fn(this,e,t.apply(this,arguments))}}function Rn(e,t){return this.each((typeof t==`function`?Ln:In)(e,t))}function*zn(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,o;i<a;++i)(o=r[i])&&(yield o)}var Bn=[null];function P(e,t){this._groups=e,this._parents=t}function Vn(){return new P([[document.documentElement]],Bn)}function Hn(){return this}P.prototype=Vn.prototype={constructor:P,select:et,selectAll:at,selectChild:ut,selectChildren:mt,filter:ht,data:St,enter:_t,exit:wt,join:Tt,merge:Et,selection:Hn,order:Dt,sort:Ot,call:At,nodes:jt,node:Mt,size:Nt,empty:Pt,each:Ft,attr:Ht,style:qt,property:Qt,classed:cn,text:fn,html:gn,raise:vn,lower:bn,append:xn,insert:Cn,remove:Tn,clone:On,datum:kn,on:Pn,dispatch:Rn,[Symbol.iterator]:zn};function F(e){return typeof e==`string`?new P([[document.querySelector(e)]],[document.documentElement]):new P([[e]],Bn)}var Un=0;function Wn(){return new Gn}function Gn(){this._=`@`+(++Un).toString(36)}Gn.prototype=Wn.prototype={constructor:Gn,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Kn(e){let t;for(;t=e.sourceEvent;)e=t;return e}function qn(e,t){if(e=Kn(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var i=t.getBoundingClientRect();return[e.clientX-i.left-t.clientLeft,e.clientY-i.top-t.clientTop]}}return[e.pageX,e.pageY]}var Jn={value:()=>{}};function Yn(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new Xn(n)}function Xn(e){this._=e}function Zn(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}Xn.prototype=Yn.prototype={constructor:Xn,on:function(e,t){var n=this._,r=Zn(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=Qn(n[i],e.name)))return i}else{if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=$n(n[i],e.name,t);else if(t==null)for(i in n)n[i]=$n(n[i],e.name,null);return this}},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Xn(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function Qn(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function $n(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=Jn,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var er=0,tr=0,nr=0,rr=1e3,ir,ar,or=0,sr=0,cr=0,lr=typeof performance==`object`&&performance.now?performance:Date,ur=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function dr(){return sr||=(ur(fr),lr.now()+cr)}function fr(){sr=0}function pr(){this._call=this._time=this._next=null}pr.prototype=mr.prototype={constructor:pr,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?dr():+n)+(t==null?0:+t),!this._next&&ar!==this&&(ar?ar._next=this:ir=this,ar=this),this._call=e,this._time=n,yr()},stop:function(){this._call&&(this._call=null,this._time=1/0,yr())}};function mr(e,t,n){var r=new pr;return r.restart(e,t,n),r}function hr(){dr(),++er;for(var e=ir,t;e;)(t=sr-e._time)>=0&&e._call.call(void 0,t),e=e._next;--er}function gr(){sr=(or=lr.now())+cr,er=tr=0;try{hr()}finally{er=0,vr(),sr=0}}function _r(){var e=lr.now(),t=e-or;t>rr&&(cr-=t,or=e)}function vr(){for(var e,t=ir,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:ir=n);ar=e,yr(r)}function yr(e){er||(tr&&=clearTimeout(tr),e-sr>24?(e<1/0&&(tr=setTimeout(gr,Math.ceil(e-lr.now()-cr)+1)),nr&&=clearInterval(nr)):(nr||=(or=lr.now(),setInterval(_r,rr)),er=1,ur(gr)))}function br(e,t,n){var r=new pr;return t=t==null?0:+t,r.restart(n=>{r.stop(),e(n+t)},t,n),r}function xr(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Sr(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Cr(){}var wr=.7,Tr=1/wr,Er=`\\s*([+-]?\\d+)\\s*`,Dr=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,Or=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,kr=/^#([0-9a-f]{3,8})$/,Ar=RegExp(`^rgb\\(${Er},${Er},${Er}\\)$`),jr=RegExp(`^rgb\\(${Or},${Or},${Or}\\)$`),Mr=RegExp(`^rgba\\(${Er},${Er},${Er},${Dr}\\)$`),Nr=RegExp(`^rgba\\(${Or},${Or},${Or},${Dr}\\)$`),Pr=RegExp(`^hsl\\(${Dr},${Or},${Or}\\)$`),Fr=RegExp(`^hsla\\(${Dr},${Or},${Or},${Dr}\\)$`),Ir={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32};xr(Cr,Vr,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Lr,formatHex:Lr,formatHex8:Rr,formatHsl:zr,formatRgb:Br,toString:Br});function Lr(){return this.rgb().formatHex()}function Rr(){return this.rgb().formatHex8()}function zr(){return $r(this).formatHsl()}function Br(){return this.rgb().formatRgb()}function Vr(e){var t,n;return e=(e+``).trim().toLowerCase(),(t=kr.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Hr(t):n===3?new I(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Ur(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Ur(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Ar.exec(e))?new I(t[1],t[2],t[3],1):(t=jr.exec(e))?new I(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Mr.exec(e))?Ur(t[1],t[2],t[3],t[4]):(t=Nr.exec(e))?Ur(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Pr.exec(e))?Qr(t[1],t[2]/100,t[3]/100,1):(t=Fr.exec(e))?Qr(t[1],t[2]/100,t[3]/100,t[4]):Ir.hasOwnProperty(e)?Hr(Ir[e]):e===`transparent`?new I(NaN,NaN,NaN,0):null}function Hr(e){return new I(e>>16&255,e>>8&255,e&255,1)}function Ur(e,t,n,r){return r<=0&&(e=t=n=NaN),new I(e,t,n,r)}function Wr(e){return e instanceof Cr||(e=Vr(e)),e?(e=e.rgb(),new I(e.r,e.g,e.b,e.opacity)):new I}function Gr(e,t,n,r){return arguments.length===1?Wr(e):new I(e,t,n,r??1)}function I(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}xr(I,Gr,Sr(Cr,{brighter(e){return e=e==null?Tr:Tr**+e,new I(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?wr:wr**+e,new I(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new I(Xr(this.r),Xr(this.g),Xr(this.b),Yr(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Kr,formatHex:Kr,formatHex8:qr,formatRgb:Jr,toString:Jr}));function Kr(){return`#${Zr(this.r)}${Zr(this.g)}${Zr(this.b)}`}function qr(){return`#${Zr(this.r)}${Zr(this.g)}${Zr(this.b)}${Zr((isNaN(this.opacity)?1:this.opacity)*255)}`}function Jr(){let e=Yr(this.opacity);return`${e===1?`rgb(`:`rgba(`}${Xr(this.r)}, ${Xr(this.g)}, ${Xr(this.b)}${e===1?`)`:`, ${e})`}`}function Yr(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Xr(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Zr(e){return e=Xr(e),(e<16?`0`:``)+e.toString(16)}function Qr(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new ti(e,t,n,r)}function $r(e){if(e instanceof ti)return new ti(e.h,e.s,e.l,e.opacity);if(e instanceof Cr||(e=Vr(e)),!e)return new ti;if(e instanceof ti)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),o=NaN,s=a-i,c=(a+i)/2;return s?(o=t===a?(n-r)/s+(n<r)*6:n===a?(r-t)/s+2:(t-n)/s+4,s/=c<.5?a+i:2-a-i,o*=60):s=c>0&&c<1?0:o,new ti(o,s,c,e.opacity)}function ei(e,t,n,r){return arguments.length===1?$r(e):new ti(e,t,n,r??1)}function ti(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}xr(ti,ei,Sr(Cr,{brighter(e){return e=e==null?Tr:Tr**+e,new ti(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?wr:wr**+e,new ti(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new I(ii(e>=240?e-240:e+120,i,r),ii(e,i,r),ii(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new ti(ni(this.h),ri(this.s),ri(this.l),Yr(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Yr(this.opacity);return`${e===1?`hsl(`:`hsla(`}${ni(this.h)}, ${ri(this.s)*100}%, ${ri(this.l)*100}%${e===1?`)`:`, ${e})`}`}}));function ni(e){return e=(e||0)%360,e<0?e+360:e}function ri(e){return Math.max(0,Math.min(1,e||0))}function ii(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var ai=Math.PI/180,oi=180/Math.PI,si=18,ci=.96422,li=1,ui=.82521,di=4/29,fi=6/29,pi=3*fi*fi,mi=fi*fi*fi;function hi(e){if(e instanceof _i)return new _i(e.l,e.a,e.b,e.opacity);if(e instanceof wi)return Ti(e);e instanceof I||(e=Wr(e));var t=xi(e.r),n=xi(e.g),r=xi(e.b),i=vi((.2225045*t+.7168786*n+.0606169*r)/li),a,o;return t===n&&n===r?a=o=i:(a=vi((.4360747*t+.3850649*n+.1430804*r)/ci),o=vi((.0139322*t+.0971045*n+.7141733*r)/ui)),new _i(116*i-16,500*(a-i),200*(i-o),e.opacity)}function gi(e,t,n,r){return arguments.length===1?hi(e):new _i(e,t,n,r??1)}function _i(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}xr(_i,gi,Sr(Cr,{brighter(e){return new _i(this.l+si*(e??1),this.a,this.b,this.opacity)},darker(e){return new _i(this.l-si*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ci*yi(t),e=li*yi(e),n=ui*yi(n),new I(bi(3.1338561*t-1.6168667*e-.4906146*n),bi(-.9787684*t+1.9161415*e+.033454*n),bi(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function vi(e){return e>mi?e**(1/3):e/pi+di}function yi(e){return e>fi?e*e*e:pi*(e-di)}function bi(e){return 255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)}function xi(e){return(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4}function Si(e){if(e instanceof wi)return new wi(e.h,e.c,e.l,e.opacity);if(e instanceof _i||(e=hi(e)),e.a===0&&e.b===0)return new wi(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*oi;return new wi(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Ci(e,t,n,r){return arguments.length===1?Si(e):new wi(e,t,n,r??1)}function wi(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function Ti(e){if(isNaN(e.h))return new _i(e.l,0,0,e.opacity);var t=e.h*ai;return new _i(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}xr(wi,Ci,Sr(Cr,{brighter(e){return new wi(this.h,this.c,this.l+si*(e??1),this.opacity)},darker(e){return new wi(this.h,this.c,this.l-si*(e??1),this.opacity)},rgb(){return Ti(this).rgb()}}));var Ei=-.14861,Di=1.78277,Oi=-.29227,ki=-.90649,Ai=1.97294,ji=Ai*ki,Mi=Ai*Di,Ni=Di*Oi-ki*Ei;function Pi(e){if(e instanceof Ii)return new Ii(e.h,e.s,e.l,e.opacity);e instanceof I||(e=Wr(e));var t=e.r/255,n=e.g/255,r=e.b/255,i=(Ni*r+ji*t-Mi*n)/(Ni+ji-Mi),a=r-i,o=(Ai*(n-i)-Oi*a)/ki,s=Math.sqrt(o*o+a*a)/(Ai*i*(1-i)),c=s?Math.atan2(o,a)*oi-120:NaN;return new Ii(c<0?c+360:c,s,i,e.opacity)}function Fi(e,t,n,r){return arguments.length===1?Pi(e):new Ii(e,t,n,r??1)}function Ii(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}xr(Ii,Fi,Sr(Cr,{brighter(e){return e=e==null?Tr:Tr**+e,new Ii(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?wr:wr**+e,new Ii(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*ai,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),i=Math.sin(e);return new I(255*(t+n*(Ei*r+Di*i)),255*(t+n*(Oi*r+ki*i)),255*(t+Ai*r*n),this.opacity)}}));var Li=e=>()=>e;function Ri(e,t){return function(n){return e+n*t}}function zi(e,t,n){return e**=+n,t=t**+n-e,n=1/n,function(r){return(e+r*t)**+n}}function Bi(e,t){var n=t-e;return n?Ri(e,n>180||n<-180?n-360*Math.round(n/360):n):Li(isNaN(e)?t:e)}function Vi(e){return(e=+e)==1?Hi:function(t,n){return n-t?zi(t,n,e):Li(isNaN(t)?n:t)}}function Hi(e,t){var n=t-e;return n?Ri(e,n):Li(isNaN(e)?t:e)}var Ui=(function e(t){var n=Vi(t);function r(e,t){var r=n((e=Gr(e)).r,(t=Gr(t)).r),i=n(e.g,t.g),a=n(e.b,t.b),o=Hi(e.opacity,t.opacity);return function(t){return e.r=r(t),e.g=i(t),e.b=a(t),e.opacity=o(t),e+``}}return r.gamma=e,r})(1);function Wi(e,t){t||=[];var n=e?Math.min(t.length,e.length):0,r=t.slice(),i;return function(a){for(i=0;i<n;++i)r[i]=e[i]*(1-a)+t[i]*a;return r}}function Gi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ki(e,t){for(var n=t?t.length:0,r=e?Math.min(n,e.length):0,i=Array(r),a=Array(n),o=0;o<r;++o)i[o]=ta(e[o],t[o]);for(;o<n;++o)a[o]=t[o];return function(e){for(o=0;o<r;++o)a[o]=i[o](e);return a}}function qi(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Ji(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Yi(e,t){var n={},r={},i;for(i in typeof e==`object`&&e||(e={}),typeof t==`object`&&t||(t={}),t)i in e?n[i]=ta(e[i],t[i]):r[i]=t[i];return function(e){for(i in n)r[i]=n[i](e);return r}}var Xi=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Zi=new RegExp(Xi.source,`g`);function Qi(e){return function(){return e}}function $i(e){return function(t){return e(t)+``}}function ea(e,t){var n=Xi.lastIndex=Zi.lastIndex=0,r,i,a,o=-1,s=[],c=[];for(e+=``,t+=``;(r=Xi.exec(e))&&(i=Zi.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),s[o]?s[o]+=a:s[++o]=a),(r=r[0])===(i=i[0])?s[o]?s[o]+=i:s[++o]=i:(s[++o]=null,c.push({i:o,x:Ji(r,i)})),n=Zi.lastIndex;return n<t.length&&(a=t.slice(n),s[o]?s[o]+=a:s[++o]=a),s.length<2?c[0]?$i(c[0].x):Qi(t):(t=c.length,function(e){for(var n=0,r;n<t;++n)s[(r=c[n]).i]=r.x(e);return s.join(``)})}function ta(e,t){var n=typeof t,r;return t==null||n===`boolean`?Li(t):(n===`number`?Ji:n===`string`?(r=Vr(t))?(t=r,Ui):ea:t instanceof Vr?Ui:t instanceof Date?qi:Gi(t)?Wi:Array.isArray(t)?Ki:typeof t.valueOf!=`function`&&typeof t.toString!=`function`||isNaN(t)?Yi:Ji)(e,t)}function na(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var ra=180/Math.PI,ia={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function aa(e,t,n,r,i,a){var o,s,c;return(o=Math.sqrt(e*e+t*t))&&(e/=o,t/=o),(c=e*n+t*r)&&(n-=e*c,r-=t*c),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,c/=s),e*r<t*n&&(e=-e,t=-t,c=-c,o=-o),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*ra,skewX:Math.atan(c)*ra,scaleX:o,scaleY:s}}var oa;function sa(e){let t=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(e+``);return t.isIdentity?ia:aa(t.a,t.b,t.c,t.d,t.e,t.f)}function ca(e){return e==null||(oa||=document.createElementNS(`http://www.w3.org/2000/svg`,`g`),oa.setAttribute(`transform`,e),!(e=oa.transform.baseVal.consolidate()))?ia:(e=e.matrix,aa(e.a,e.b,e.c,e.d,e.e,e.f))}function la(e,t,n,r){function i(e){return e.length?e.pop()+` `:``}function a(e,r,i,a,o,s){if(e!==i||r!==a){var c=o.push(`translate(`,null,t,null,n);s.push({i:c-4,x:Ji(e,i)},{i:c-2,x:Ji(r,a)})}else(i||a)&&o.push(`translate(`+i+t+a+n)}function o(e,t,n,a){e===t?t&&n.push(i(n)+`rotate(`+t+r):(e-t>180?t+=360:t-e>180&&(e+=360),a.push({i:n.push(i(n)+`rotate(`,null,r)-2,x:Ji(e,t)}))}function s(e,t,n,a){e===t?t&&n.push(i(n)+`skewX(`+t+r):a.push({i:n.push(i(n)+`skewX(`,null,r)-2,x:Ji(e,t)})}function c(e,t,n,r,a,o){if(e!==n||t!==r){var s=a.push(i(a)+`scale(`,null,`,`,null,`)`);o.push({i:s-4,x:Ji(e,n)},{i:s-2,x:Ji(t,r)})}else(n!==1||r!==1)&&a.push(i(a)+`scale(`+n+`,`+r+`)`)}return function(t,n){var r=[],i=[];return t=e(t),n=e(n),a(t.translateX,t.translateY,n.translateX,n.translateY,r,i),o(t.rotate,n.rotate,r,i),s(t.skewX,n.skewX,r,i),c(t.scaleX,t.scaleY,n.scaleX,n.scaleY,r,i),t=n=null,function(e){for(var t=-1,n=i.length,a;++t<n;)r[(a=i[t]).i]=a.x(e);return r.join(``)}}}var ua=la(sa,`px, `,`px)`,`deg)`),da=la(ca,`, `,`)`,`)`),fa=1e-12;function pa(e){return((e=Math.exp(e))+1/e)/2}function ma(e){return((e=Math.exp(e))-1/e)/2}function ha(e){return((e=Math.exp(2*e))-1)/(e+1)}var ga=(function e(t,n,r){function i(e,i){var a=e[0],o=e[1],s=e[2],c=i[0],l=i[1],u=i[2],d=c-a,f=l-o,p=d*d+f*f,m,h;if(p<fa)h=Math.log(u/s)/t,m=function(e){return[a+e*d,o+e*f,s*Math.exp(t*e*h)]};else{var g=Math.sqrt(p),_=(u*u-s*s+r*p)/(2*s*n*g),v=(u*u-s*s-r*p)/(2*u*n*g),y=Math.log(Math.sqrt(_*_+1)-_);h=(Math.log(Math.sqrt(v*v+1)-v)-y)/t,m=function(e){var r=e*h,i=pa(y),c=s/(n*g)*(i*ha(t*r+y)-ma(y));return[a+c*d,o+c*f,s*i/pa(t*r+y)]}}return m.duration=Math.abs(h)*1e3*t/Math.SQRT2,m}return i.rho=function(t){var n=Math.max(.001,+t),r=n*n;return e(n,r,r*r)},i})(Math.SQRT2,2,4);function _a(e){return(function t(n){n=+n;function r(t,r){var i=e((t=Fi(t)).h,(r=Fi(r)).h),a=Hi(t.s,r.s),o=Hi(t.l,r.l),s=Hi(t.opacity,r.opacity);return function(e){return t.h=i(e),t.s=a(e),t.l=o(e**+n),t.opacity=s(e),t+``}}return r.gamma=t,r})(1)}_a(Bi),_a(Hi);var va=e=>+e;function ya(e){return e*e}function ba(e){return e*(2-e)}function xa(e){return((e*=2)<=1?e*e:--e*(2-e)+1)/2}function Sa(e){return e*e*e}function Ca(e){return--e*e*e+1}function wa(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ta=3;(function e(t){t=+t;function n(e){return e**+t}return n.exponent=e,n})(Ta),(function e(t){t=+t;function n(e){return 1-(1-e)**t}return n.exponent=e,n})(Ta),(function e(t){t=+t;function n(e){return((e*=2)<=1?e**+t:2-(2-e)**t)/2}return n.exponent=e,n})(Ta);var Ea=Math.PI,Da=Ea/2;function Oa(e){return+e==1?1:1-Math.cos(e*Da)}function ka(e){return Math.sin(e*Da)}function Aa(e){return(1-Math.cos(Ea*e))/2}function ja(e){return(2**(-10*e)-.0009765625)*1.0009775171065494}function Ma(e){return ja(1-e)}function Na(e){return 1-ja(e)}function Pa(e){return((e*=2)<=1?ja(1-e):2-ja(e-1))/2}function Fa(e){return 1-Math.sqrt(1-e*e)}function Ia(e){return Math.sqrt(1- --e*e)}function La(e){return((e*=2)<=1?1-Math.sqrt(1-e*e):Math.sqrt(1-(e-=2)*e)+1)/2}var Ra=4/11;1/Ra/Ra;var za=1.70158;(function e(t){t=+t;function n(e){return(e=+e)*e*(t*(e-1)+e)}return n.overshoot=e,n})(za),(function e(t){t=+t;function n(e){return--e*e*((e+1)*t+e)+1}return n.overshoot=e,n})(za),(function e(t){t=+t;function n(e){return((e*=2)<1?e*e*((t+1)*e-t):(e-=2)*e*((t+1)*e+t)+2)/2}return n.overshoot=e,n})(za);var Ba=2*Math.PI,Va=1,Ha=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ba);function i(e){return t*ja(- --e)*Math.sin((r-e)/n)}return i.amplitude=function(t){return e(t,n*Ba)},i.period=function(n){return e(t,n)},i})(Va,Ha),(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ba);function i(e){return 1-t*ja(e=+e)*Math.sin((e+r)/n)}return i.amplitude=function(t){return e(t,n*Ba)},i.period=function(n){return e(t,n)},i})(Va,Ha),(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ba);function i(e){return((e=e*2-1)<0?t*ja(-e)*Math.sin((r-e)/n):2-t*ja(e)*Math.sin((r+e)/n))/2}return i.amplitude=function(t){return e(t,n*Ba)},i.period=function(n){return e(t,n)},i})(Va,Ha);var Ua=Yn(`start`,`end`,`cancel`,`interrupt`),Wa=[],Ga=0,Ka=1,qa=2,Ja=3,Ya=4,Xa=5,Za=6;function Qa(e,t,n,r,i,a){var o=e.__transition;if(!o)e.__transition={};else if(n in o)return;no(e,n,{name:t,index:r,group:i,on:Ua,tween:Wa,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:Ga})}function $a(e,t){var n=to(e,t);if(n.state>Ga)throw Error(`too late; already scheduled`);return n}function eo(e,t){var n=to(e,t);if(n.state>Ja)throw Error(`too late; already running`);return n}function to(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error(`transition not found`);return n}function no(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=mr(a,0,n.time);function a(e){n.state=Ka,n.timer.restart(o,n.delay,n.time),n.delay<=e&&o(e-n.delay)}function o(a){var l,u,d,f;if(n.state!==Ka)return c();for(l in r)if(f=r[l],f.name===n.name){if(f.state===Ja)return br(o);f.state===Ya?(f.state=Za,f.timer.stop(),f.on.call(`interrupt`,e,e.__data__,f.index,f.group),delete r[l]):+l<t&&(f.state=Za,f.timer.stop(),f.on.call(`cancel`,e,e.__data__,f.index,f.group),delete r[l])}if(br(function(){n.state===Ja&&(n.state=Ya,n.timer.restart(s,n.delay,n.time),s(a))}),n.state=qa,n.on.call(`start`,e,e.__data__,n.index,n.group),n.state===qa){for(n.state=Ja,i=Array(d=n.tween.length),l=0,u=-1;l<d;++l)(f=n.tween[l].value.call(e,e.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function s(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(c),n.state=Xa,1),a=-1,o=i.length;++a<o;)i[a].call(e,r);n.state===Xa&&(n.on.call(`end`,e,e.__data__,n.index,n.group),c())}function c(){for(var i in n.state=Za,n.timer.stop(),delete r[t],r)return;delete e.__transition}}function ro(e,t){var n=e.__transition,r,i,a=!0,o;if(n){for(o in t=t==null?null:t+``,n)(r=n[o]).name===t?(i=r.state>qa&&r.state<Xa,r.state=Za,r.timer.stop(),r.on.call(i?`interrupt`:`cancel`,e,e.__data__,r.index,r.group),delete n[o]):a=!1;a&&delete e.__transition}}function io(e,t){var n,r;return function(){var i=eo(this,e),a=i.tween;if(a!==n){r=n=a;for(var o=0,s=r.length;o<s;++o)if(r[o].name===t){r=r.slice(),r.splice(o,1);break}}i.tween=r}}function ao(e,t,n){var r,i;if(typeof n!=`function`)throw Error();return function(){var a=eo(this,e),o=a.tween;if(o!==r){i=(r=o).slice();for(var s={name:t,value:n},c=0,l=i.length;c<l;++c)if(i[c].name===t){i[c]=s;break}c===l&&i.push(s)}a.tween=i}}function oo(e,t){var n=this._id;if(e+=``,arguments.length<2){for(var r=to(this.node(),n).tween,i=0,a=r.length,o;i<a;++i)if((o=r[i]).name===e)return o.value;return null}return this.each((t==null?io:ao)(n,e,t))}function so(e,t,n){var r=e._id;return e.each(function(){var e=eo(this,r);(e.value||={})[t]=n.apply(this,arguments)}),function(e){return to(e,r).value[t]}}function co(e,t){var n;return(typeof t==`number`?Ji:t instanceof Vr?Ui:(n=Vr(t))?(t=n,Ui):ea)(e,t)}function lo(e){return function(){this.removeAttribute(e)}}function uo(e){return function(){this.removeAttributeNS(e.space,e.local)}}function fo(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttribute(e);return o===i?null:o===r?a:a=t(r=o,n)}}function po(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttributeNS(e.space,e.local);return o===i?null:o===r?a:a=t(r=o,n)}}function mo(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttribute(e):(o=this.getAttribute(e),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function ho(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttributeNS(e.space,e.local):(o=this.getAttributeNS(e.space,e.local),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function go(e,t){var n=Je(e),r=n===`transform`?da:co;return this.attrTween(e,typeof t==`function`?(n.local?ho:mo)(n,r,so(this,`attr.`+e,t)):t==null?(n.local?uo:lo)(n):(n.local?po:fo)(n,r,t))}function _o(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function vo(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function yo(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&vo(e,i)),n}return i._value=t,i}function bo(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&_o(e,i)),n}return i._value=t,i}function xo(e,t){var n=`attr.`+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!=`function`)throw Error();var r=Je(e);return this.tween(n,(r.local?yo:bo)(r,t))}function So(e,t){return function(){$a(this,e).delay=+t.apply(this,arguments)}}function Co(e,t){return t=+t,function(){$a(this,e).delay=t}}function wo(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?So:Co)(t,e)):to(this.node(),t).delay}function To(e,t){return function(){eo(this,e).duration=+t.apply(this,arguments)}}function Eo(e,t){return t=+t,function(){eo(this,e).duration=t}}function Do(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?To:Eo)(t,e)):to(this.node(),t).duration}function Oo(e,t){if(typeof t!=`function`)throw Error();return function(){eo(this,e).ease=t}}function ko(e){var t=this._id;return arguments.length?this.each(Oo(t,e)):to(this.node(),t).ease}function Ao(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!=`function`)throw Error();eo(this,e).ease=n}}function jo(e){if(typeof e!=`function`)throw Error();return this.each(Ao(this._id,e))}function Mo(e){typeof e!=`function`&&(e=ot(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new ss(r,this._parents,this._name,this._id)}function No(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),o=Array(r),s=0;s<a;++s)for(var c=t[s],l=n[s],u=c.length,d=o[s]=Array(u),f,p=0;p<u;++p)(f=c[p]||l[p])&&(d[p]=f);for(;s<r;++s)o[s]=t[s];return new ss(o,this._parents,this._name,this._id)}function Po(e){return(e+``).trim().split(/^|\s+/).every(function(e){var t=e.indexOf(`.`);return t>=0&&(e=e.slice(0,t)),!e||e===`start`})}function Fo(e,t,n){var r,i,a=Po(t)?$a:eo;return function(){var o=a(this,e),s=o.on;s!==r&&(i=(r=s).copy()).on(t,n),o.on=i}}function Io(e,t){var n=this._id;return arguments.length<2?to(this.node(),n).on.on(e):this.each(Fo(n,e,t))}function Lo(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Ro(){return this.on(`end.remove`,Lo(this._id))}function zo(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=$e(e));for(var r=this._groups,i=r.length,a=Array(i),o=0;o<i;++o)for(var s=r[o],c=s.length,l=a[o]=Array(c),u,d,f=0;f<c;++f)(u=s[f])&&(d=e.call(u,u.__data__,f,s))&&(`__data__`in u&&(d.__data__=u.__data__),l[f]=d,Qa(l[f],t,n,f,l,to(u,n)));return new ss(a,this._parents,t,n)}function Bo(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=rt(e));for(var r=this._groups,i=r.length,a=[],o=[],s=0;s<i;++s)for(var c=r[s],l=c.length,u,d=0;d<l;++d)if(u=c[d]){for(var f=e.call(u,u.__data__,d,c),p,m=to(u,n),h=0,g=f.length;h<g;++h)(p=f[h])&&Qa(p,t,n,h,f,m);a.push(f),o.push(u)}return new ss(a,o,t,n)}var Vo=Vn.prototype.constructor;function Ho(){return new Vo(this._groups,this._parents)}function Uo(e,t){var n,r,i;return function(){var a=Jt(this,e),o=(this.style.removeProperty(e),Jt(this,e));return a===o?null:a===n&&o===r?i:i=t(n=a,r=o)}}function Wo(e){return function(){this.style.removeProperty(e)}}function Go(e,t,n){var r,i=n+``,a;return function(){var o=Jt(this,e);return o===i?null:o===r?a:a=t(r=o,n)}}function Ko(e,t,n){var r,i,a;return function(){var o=Jt(this,e),s=n(this),c=s+``;return s??(c=s=(this.style.removeProperty(e),Jt(this,e))),o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s))}}function qo(e,t){var n,r,i,a=`style.`+t,o=`end.`+a,s;return function(){var c=eo(this,e),l=c.on,u=c.value[a]==null?s||=Wo(t):void 0;(l!==n||i!==u)&&(r=(n=l).copy()).on(o,i=u),c.on=r}}function Jo(e,t,n){var r=(e+=``)==`transform`?ua:co;return t==null?this.styleTween(e,Uo(e,r)).on(`end.style.`+e,Wo(e)):typeof t==`function`?this.styleTween(e,Ko(e,r,so(this,`style.`+e,t))).each(qo(this._id,e)):this.styleTween(e,Go(e,r,t),n).on(`end.style.`+e,null)}function Yo(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function Xo(e,t,n){var r,i;function a(){var a=t.apply(this,arguments);return a!==i&&(r=(i=a)&&Yo(e,a,n)),r}return a._value=t,a}function Zo(e,t,n){var r=`style.`+(e+=``);if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!=`function`)throw Error();return this.tween(r,Xo(e,t,n??``))}function Qo(e){return function(){this.textContent=e}}function $o(e){return function(){var t=e(this);this.textContent=t??``}}function es(e){return this.tween(`text`,typeof e==`function`?$o(so(this,`text`,e)):Qo(e==null?``:e+``))}function ts(e){return function(t){this.textContent=e.call(this,t)}}function ns(e){var t,n;function r(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&ts(r)),t}return r._value=e,r}function rs(e){var t=`text`;if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!=`function`)throw Error();return this.tween(t,ns(e))}function is(){for(var e=this._name,t=this._id,n=cs(),r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)if(c=o[l]){var u=to(c,t);Qa(c,e,n,l,o,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new ss(r,this._parents,e,n)}function as(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,o){var s={value:o},c={value:function(){--i===0&&a()}};n.each(function(){var n=eo(this,r),i=n.on;i!==e&&(t=(e=i).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(c)),n.on=t}),i===0&&a()})}var os=0;function ss(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function cs(){return++os}var ls=Vn.prototype;ss.prototype={constructor:ss,select:zo,selectAll:Bo,selectChild:ls.selectChild,selectChildren:ls.selectChildren,filter:Mo,merge:No,selection:Ho,transition:is,call:ls.call,nodes:ls.nodes,node:ls.node,size:ls.size,empty:ls.empty,each:ls.each,on:Io,attr:go,attrTween:xo,style:Jo,styleTween:Zo,text:es,textTween:rs,remove:Ro,tween:oo,delay:wo,duration:Do,ease:ko,easeVarying:jo,end:as,[Symbol.iterator]:ls[Symbol.iterator]};var us={time:null,delay:0,duration:250,ease:wa};function ds(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}Vn.prototype.interrupt=function(e){return this.each(function(){ro(this,e)})},Vn.prototype.transition=function(e){var t,n;e instanceof ss?(t=e._id,e=e._name):(t=cs(),(n=us).time=dr(),e=e==null?null:e+``);for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&Qa(c,e,t,l,o,n||ds(c,t));return new ss(r,this._parents,e,t)};var fs={passive:!1},ps={capture:!0,passive:!1};function ms(e){e.stopImmediatePropagation()}function hs(e){e.preventDefault(),e.stopImmediatePropagation()}function gs(e){var t=e.document.documentElement,n=F(e).on(`dragstart.drag`,hs,ps);`onselectstart`in t?n.on(`selectstart.drag`,hs,ps):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect=`none`)}function _s(e,t){var n=e.document.documentElement,r=F(e).on(`dragstart.drag`,null);t&&(r.on(`click.drag`,hs,ps),setTimeout(function(){r.on(`click.drag`,null)},0)),`onselectstart`in n?r.on(`selectstart.drag`,null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var vs=e=>()=>e;function ys(e,{sourceEvent:t,subject:n,target:r,identifier:i,active:a,x:o,y:s,dx:c,dy:l,dispatch:u}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:i,enumerable:!0,configurable:!0},active:{value:a,enumerable:!0,configurable:!0},x:{value:o,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:l,enumerable:!0,configurable:!0},_:{value:u}})}ys.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function bs(e){return!e.ctrlKey&&!e.button}function xs(){return this.parentNode}function Ss(e,t){return t??{x:e.x,y:e.y}}function Cs(){return navigator.maxTouchPoints||`ontouchstart`in this}function ws(){var e=bs,t=xs,n=Ss,r=Cs,i={},a=Yn(`start`,`drag`,`end`),o=0,s,c,l,u,d=0;function f(e){e.on(`mousedown.drag`,p).filter(r).on(`touchstart.drag`,g).on(`touchmove.drag`,_,fs).on(`touchend.drag touchcancel.drag`,v).style(`touch-action`,`none`).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}function p(n,r){if(!u&&e.call(this,n,r)){var i=y(this,t.call(this,n,r),n,r,`mouse`);i&&(F(n.view).on(`mousemove.drag`,m,ps).on(`mouseup.drag`,h,ps),gs(n.view),ms(n),l=!1,s=n.clientX,c=n.clientY,i(`start`,n))}}function m(e){if(hs(e),!l){var t=e.clientX-s,n=e.clientY-c;l=t*t+n*n>d}i.mouse(`drag`,e)}function h(e){F(e.view).on(`mousemove.drag mouseup.drag`,null),_s(e.view,l),hs(e),i.mouse(`end`,e)}function g(n,r){if(e.call(this,n,r))for(var i=n.changedTouches,a=t.call(this,n,r),o=i.length,s=0,c;s<o;++s)(c=y(this,a,n,r,i[s].identifier,i[s]))&&(ms(n),c(`start`,n,i[s]))}function _(e){for(var t=e.changedTouches,n=t.length,r=0,a;r<n;++r)(a=i[t[r].identifier])&&(hs(e),a(`drag`,e,t[r]))}function v(e){var t=e.changedTouches,n=t.length,r,a;for(u&&clearTimeout(u),u=setTimeout(function(){u=null},500),r=0;r<n;++r)(a=i[t[r].identifier])&&(ms(e),a(`end`,e,t[r]))}function y(e,t,r,s,c,l){var u=a.copy(),d=qn(l||r,t),p,m,h;if((h=n.call(e,new ys(`beforestart`,{sourceEvent:r,target:f,identifier:c,active:o,x:d[0],y:d[1],dx:0,dy:0,dispatch:u}),s))!=null)return p=h.x-d[0]||0,m=h.y-d[1]||0,function n(r,a,l){var g=d,_;switch(r){case`start`:i[c]=n,_=o++;break;case`end`:delete i[c],--o;case`drag`:d=qn(l||a,t),_=o}u.call(r,e,new ys(r,{sourceEvent:a,subject:h,target:f,identifier:c,active:_,x:d[0]+p,y:d[1]+m,dx:d[0]-g[0],dy:d[1]-g[1],dispatch:u}),s)}}return f.filter=function(t){return arguments.length?(e=typeof t==`function`?t:vs(!!t),f):e},f.container=function(e){return arguments.length?(t=typeof e==`function`?e:vs(e),f):t},f.subject=function(e){return arguments.length?(n=typeof e==`function`?e:vs(e),f):n},f.touchable=function(e){return arguments.length?(r=typeof e==`function`?e:vs(!!e),f):r},f.on=function(){var e=a.on.apply(a,arguments);return e===a?f:e},f.clickDistance=function(e){return arguments.length?(d=(e=+e)*e,f):Math.sqrt(d)},f}var Ts=e=>()=>e;function Es(e,{sourceEvent:t,target:n,transform:r,dispatch:i}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:i}})}function Ds(e,t,n){this.k=e,this.x=t,this.y=n}Ds.prototype={constructor:Ds,scale:function(e){return e===1?this:new Ds(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Ds(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return`translate(`+this.x+`,`+this.y+`) scale(`+this.k+`)`}};var Os=new Ds(1,0,0);ks.prototype=Ds.prototype;function ks(e){for(;!e.__zoom;)if(!(e=e.parentNode))return Os;return e.__zoom}function As(e){e.stopImmediatePropagation()}function js(e){e.preventDefault(),e.stopImmediatePropagation()}function Ms(e){return(!e.ctrlKey||e.type===`wheel`)&&!e.button}function Ns(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute(`viewBox`)?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ps(){return this.__zoom||Os}function Fs(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Is(){return navigator.maxTouchPoints||`ontouchstart`in this}function Ls(e,t,n){var r=e.invertX(t[0][0])-n[0][0],i=e.invertX(t[1][0])-n[1][0],a=e.invertY(t[0][1])-n[0][1],o=e.invertY(t[1][1])-n[1][1];return e.translate(i>r?(r+i)/2:Math.min(0,r)||Math.max(0,i),o>a?(a+o)/2:Math.min(0,a)||Math.max(0,o))}function Rs(){var e=Ms,t=Ns,n=Ls,r=Fs,i=Is,a=[0,1/0],o=[[-1/0,-1/0],[1/0,1/0]],s=250,c=ga,l=Yn(`start`,`zoom`,`end`),u,d,f,p=500,m=150,h=0,g=10;function _(e){e.property(`__zoom`,Ps).on(`wheel.zoom`,C,{passive:!1}).on(`mousedown.zoom`,w).on(`dblclick.zoom`,T).filter(i).on(`touchstart.zoom`,E).on(`touchmove.zoom`,te).on(`touchend.zoom touchcancel.zoom`,D).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}_.transform=function(e,t,n,r){var i=e.selection?e.selection():e;i.property(`__zoom`,Ps),e===i?i.interrupt().each(function(){S(this,arguments).event(r).start().zoom(null,typeof t==`function`?t.apply(this,arguments):t).end()}):x(e,t,n,r)},_.scaleBy=function(e,t,n,r){_.scaleTo(e,function(){return this.__zoom.k*(typeof t==`function`?t.apply(this,arguments):t)},n,r)},_.scaleTo=function(e,r,i,a){_.transform(e,function(){var e=t.apply(this,arguments),a=this.__zoom,s=i==null?b(e):typeof i==`function`?i.apply(this,arguments):i,c=a.invert(s),l=typeof r==`function`?r.apply(this,arguments):r;return n(y(v(a,l),s,c),e,o)},i,a)},_.translateBy=function(e,r,i,a){_.transform(e,function(){return n(this.__zoom.translate(typeof r==`function`?r.apply(this,arguments):r,typeof i==`function`?i.apply(this,arguments):i),t.apply(this,arguments),o)},null,a)},_.translateTo=function(e,r,i,a,s){_.transform(e,function(){var e=t.apply(this,arguments),s=this.__zoom,c=a==null?b(e):typeof a==`function`?a.apply(this,arguments):a;return n(Os.translate(c[0],c[1]).scale(s.k).translate(typeof r==`function`?-r.apply(this,arguments):-r,typeof i==`function`?-i.apply(this,arguments):-i),e,o)},a,s)};function v(e,t){return t=Math.max(a[0],Math.min(a[1],t)),t===e.k?e:new Ds(t,e.x,e.y)}function y(e,t,n){var r=t[0]-n[0]*e.k,i=t[1]-n[1]*e.k;return r===e.x&&i===e.y?e:new Ds(e.k,r,i)}function b(e){return[(+e[0][0]+ +e[1][0])/2,(+e[0][1]+ +e[1][1])/2]}function x(e,n,r,i){e.on(`start.zoom`,function(){S(this,arguments).event(i).start()}).on(`interrupt.zoom end.zoom`,function(){S(this,arguments).event(i).end()}).tween(`zoom`,function(){var e=this,a=arguments,o=S(e,a).event(i),s=t.apply(e,a),l=r==null?b(s):typeof r==`function`?r.apply(e,a):r,u=Math.max(s[1][0]-s[0][0],s[1][1]-s[0][1]),d=e.__zoom,f=typeof n==`function`?n.apply(e,a):n,p=c(d.invert(l).concat(u/d.k),f.invert(l).concat(u/f.k));return function(e){if(e===1)e=f;else{var t=p(e),n=u/t[2];e=new Ds(n,l[0]-t[0]*n,l[1]-t[1]*n)}o.zoom(null,e)}})}function S(e,t,n){return!n&&e.__zooming||new ee(e,t)}function ee(e,n){this.that=e,this.args=n,this.active=0,this.sourceEvent=null,this.extent=t.apply(e,n),this.taps=0}ee.prototype={event:function(e){return e&&(this.sourceEvent=e),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit(`start`)),this},zoom:function(e,t){return this.mouse&&e!==`mouse`&&(this.mouse[1]=t.invert(this.mouse[0])),this.touch0&&e!==`touch`&&(this.touch0[1]=t.invert(this.touch0[0])),this.touch1&&e!==`touch`&&(this.touch1[1]=t.invert(this.touch1[0])),this.that.__zoom=t,this.emit(`zoom`),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit(`end`)),this},emit:function(e){var t=F(this.that).datum();l.call(e,this.that,new Es(e,{sourceEvent:this.sourceEvent,target:_,transform:this.that.__zoom,dispatch:l}),t)}};function C(t,...i){if(!e.apply(this,arguments))return;var s=S(this,i).event(t),c=this.__zoom,l=Math.max(a[0],Math.min(a[1],c.k*2**r.apply(this,arguments))),u=qn(t);if(s.wheel)(s.mouse[0][0]!==u[0]||s.mouse[0][1]!==u[1])&&(s.mouse[1]=c.invert(s.mouse[0]=u)),clearTimeout(s.wheel);else if(c.k===l)return;else s.mouse=[u,c.invert(u)],ro(this),s.start();js(t),s.wheel=setTimeout(d,m),s.zoom(`mouse`,n(y(v(c,l),s.mouse[0],s.mouse[1]),s.extent,o));function d(){s.wheel=null,s.end()}}function w(t,...r){if(f||!e.apply(this,arguments))return;var i=t.currentTarget,a=S(this,r,!0).event(t),s=F(t.view).on(`mousemove.zoom`,d,!0).on(`mouseup.zoom`,p,!0),c=qn(t,i),l=t.clientX,u=t.clientY;gs(t.view),As(t),a.mouse=[c,this.__zoom.invert(c)],ro(this),a.start();function d(e){if(js(e),!a.moved){var t=e.clientX-l,r=e.clientY-u;a.moved=t*t+r*r>h}a.event(e).zoom(`mouse`,n(y(a.that.__zoom,a.mouse[0]=qn(e,i),a.mouse[1]),a.extent,o))}function p(e){s.on(`mousemove.zoom mouseup.zoom`,null),_s(e.view,a.moved),js(e),a.event(e).end()}}function T(r,...i){if(e.apply(this,arguments)){var a=this.__zoom,c=qn(r.changedTouches?r.changedTouches[0]:r,this),l=a.invert(c),u=a.k*(r.shiftKey?.5:2),d=n(y(v(a,u),c,l),t.apply(this,i),o);js(r),s>0?F(this).transition().duration(s).call(x,d,c,r):F(this).call(_.transform,d,c,r)}}function E(t,...n){if(e.apply(this,arguments)){var r=t.touches,i=r.length,a=S(this,n,t.changedTouches.length===i).event(t),o,s,c,l;for(As(t),s=0;s<i;++s)c=r[s],l=qn(c,this),l=[l,this.__zoom.invert(l),c.identifier],a.touch0?!a.touch1&&a.touch0[2]!==l[2]&&(a.touch1=l,a.taps=0):(a.touch0=l,o=!0,a.taps=1+!!u);u&&=clearTimeout(u),o&&(a.taps<2&&(d=l[0],u=setTimeout(function(){u=null},p)),ro(this),a.start())}}function te(e,...t){if(this.__zooming){var r=S(this,t).event(e),i=e.changedTouches,a=i.length,s,c,l,u;for(js(e),s=0;s<a;++s)c=i[s],l=qn(c,this),r.touch0&&r.touch0[2]===c.identifier?r.touch0[0]=l:r.touch1&&r.touch1[2]===c.identifier&&(r.touch1[0]=l);if(c=r.that.__zoom,r.touch1){var d=r.touch0[0],f=r.touch0[1],p=r.touch1[0],m=r.touch1[1],h=(h=p[0]-d[0])*h+(h=p[1]-d[1])*h,g=(g=m[0]-f[0])*g+(g=m[1]-f[1])*g;c=v(c,Math.sqrt(h/g)),l=[(d[0]+p[0])/2,(d[1]+p[1])/2],u=[(f[0]+m[0])/2,(f[1]+m[1])/2]}else if(r.touch0)l=r.touch0[0],u=r.touch0[1];else return;r.zoom(`touch`,n(y(c,l,u),r.extent,o))}}function D(e,...t){if(this.__zooming){var n=S(this,t).event(e),r=e.changedTouches,i=r.length,a,o;for(As(e),f&&clearTimeout(f),f=setTimeout(function(){f=null},p),a=0;a<i;++a)o=r[a],n.touch0&&n.touch0[2]===o.identifier?delete n.touch0:n.touch1&&n.touch1[2]===o.identifier&&delete n.touch1;if(n.touch1&&!n.touch0&&(n.touch0=n.touch1,delete n.touch1),n.touch0)n.touch0[1]=this.__zoom.invert(n.touch0[0]);else if(n.end(),n.taps===2&&(o=qn(o,this),Math.hypot(d[0]-o[0],d[1]-o[1])<g)){var s=F(this).on(`dblclick.zoom`);s&&s.apply(this,arguments)}}}return _.wheelDelta=function(e){return arguments.length?(r=typeof e==`function`?e:Ts(+e),_):r},_.filter=function(t){return arguments.length?(e=typeof t==`function`?t:Ts(!!t),_):e},_.touchable=function(e){return arguments.length?(i=typeof e==`function`?e:Ts(!!e),_):i},_.extent=function(e){return arguments.length?(t=typeof e==`function`?e:Ts([[+e[0][0],+e[0][1]],[+e[1][0],+e[1][1]]]),_):t},_.scaleExtent=function(e){return arguments.length?(a[0]=+e[0],a[1]=+e[1],_):[a[0],a[1]]},_.translateExtent=function(e){return arguments.length?(o[0][0]=+e[0][0],o[1][0]=+e[1][0],o[0][1]=+e[0][1],o[1][1]=+e[1][1],_):[[o[0][0],o[0][1]],[o[1][0],o[1][1]]]},_.constrain=function(e){return arguments.length?(n=e,_):n},_.duration=function(e){return arguments.length?(s=+e,_):s},_.interpolate=function(e){return arguments.length?(c=e,_):c},_.on=function(){var e=l.on.apply(l,arguments);return e===l?_:e},_.clickDistance=function(e){return arguments.length?(h=(e=+e)*e,_):Math.sqrt(h)},_.tapDistance=function(e){return arguments.length?(g=+e,_):g},_}function zs(e,t){this.v=e,this.k=t}function Bs(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Vs(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function Hs(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Us(e,t){return Vs(e,t)||Ws(e,t)||Hs()}function Ws(e,t){if(e){if(typeof e==`string`)return Bs(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?Bs(e,t):void 0}}function Gs(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof zs;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}Gs.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},Gs.prototype.next=function(e){return this._invoke(`next`,e)},Gs.prototype.throw=function(e){return this._invoke(`throw`,e)},Gs.prototype.return=function(e){return this._invoke(`return`,e)};var Ks=Object.entries,qs=Object.keys,Js=Object.setPrototypeOf,Ys=Object.isFrozen,Xs=Object.getPrototypeOf,Zs=Object.getOwnPropertyDescriptor,L=Object.freeze,R=Object.seal,Qs=Object.create,$s=typeof Reflect<`u`&&Reflect,ec=$s.apply,tc=$s.construct;L||=function(e){return e},R||=function(e){return e},ec||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},tc||=function(e){return new e(...[...arguments].slice(1))};var z=H(Array.prototype.forEach),nc=H(Array.prototype.lastIndexOf),rc=H(Array.prototype.pop),ic=H(Array.prototype.push),ac=H(Array.prototype.slice),oc=H(Array.prototype.splice),sc=Array.isArray,cc=Oc(Set),lc=H(Set.prototype.add),uc=H(Set.prototype.has),dc=H(Set.prototype.delete),fc=Oc(Map),pc=H(Map.prototype.get),mc=H(Map.prototype.set),hc=H(String.prototype.toLowerCase),gc=H(String.prototype.toString),_c=H(String.prototype.match),vc=H(String.prototype.replace),yc=H(String.prototype.indexOf),bc=H(String.prototype.trim),xc=H(Number.prototype.toString),Sc=H(Boolean.prototype.toString),Cc=typeof BigInt>`u`?null:H(BigInt.prototype.toString),wc=typeof Symbol>`u`?null:H(Symbol.prototype.toString),B=H(Object.prototype.hasOwnProperty),Tc=H(Object.prototype.toString),Ec=RegExp.prototype.test,V=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),ec(Ec,e,[t])},Dc=Oc(TypeError);function H(e){return function(t){var n=[...arguments].slice(1);return ec(e,t,n)}}function Oc(e){return function(){return tc(e,[...arguments])}}function U(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:hc;if(Js&&Js(e,null),!sc(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(Ys(t)||(t[r]=e),i=e)}e[i]=!0}return e}function kc(e){for(let t=0;t<e.length;t++)B(e,t)||(e[t]=null);return e}function Ac(e){let t=Qs(null);for(let r of Ks(e)){var n=Us(r,2);let i=n[0],a=n[1];B(e,i)&&(t[i]=sc(a)?kc(a):a&&typeof a==`object`&&a.constructor===Object?Ac(a):a)}return t}function jc(e){let t=Qs(null),n=qs(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function Mc(e){switch(typeof e){case`string`:return e;case`number`:return xc(e);case`boolean`:return Sc(e);case`bigint`:return Cc?Cc(e):`0`;case`symbol`:return wc?wc(e):`Symbol()`;case`undefined`:return Tc(e);case`function`:case`object`:{if(e===null)return Tc(e);let t=e,n=Nc(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Tc(e)}return Tc(e)}default:return Tc(e)}}function Nc(e,t){for(;e!==null;){let n=Zs(e,t);if(n){if(n.get)return H(n.get);if(typeof n.value==`function`)return H(n.value)}e=Xs(e)}function n(){return null}return n}function Pc(e,t){for(;e!==null;){let n=Zs(e,t);if(n)return n.get?H(n.get):null;e=Xs(e)}return null}function Fc(e){if(!e)return!1;try{return V(e,``),!0}catch{return!1}}var Ic=L(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Lc=L(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),Rc=L([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),zc=L([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Bc=L(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Vc=L([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),Hc=L([`#text`]),Uc=L(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Wc=L(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),Gc=L(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),Kc=L([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),qc=R(/{{[\w\W]*|^[\w\W]*}}/g),Jc=R(/<%[\w\W]*|^[\w\W]*%>/g),Yc=R(/\${[\w\W]*/g),Xc=R(/{{|}}|\${|<%|%>/),Zc=R(/[^\t\n\f\r ]/),Qc=R(/\u0000/g),$c=R(/^data-[\-\w.\u00B7-\uFFFF]+$/),el=R(/^aria-[\-\w]+$/),tl=R(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),nl=R(/^(?:\w+script|data):/i),rl=R(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),il=R(/^html$/i),al=R(/^[a-z][.\w]*(-[.\w]+)+$/i),ol=R(/<[/\w!]/g),sl=R(/<[/\w]/g),cl=R(/<[/\w]|^-?>|--!?>|<!-$/g),ll=R(/<\/no(script|embed|frames)/i),ul=R(/\/>/i),dl=R(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),fl=R(/^[\r\n\t ]+/),W={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},pl=L(U({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),ml=L(U({},[`textarea`,`title`])),hl=L(U({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),gl=function(){return typeof window>`u`?null:window},_l=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},vl=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},yl=function(e,t,n,r){return B(e,t)&&sc(e[t])?U(r.base?jc(r.base):{},e[t],r.transform):n},bl=function(e,t,n){let r=B(e,t)?e[t]:void 0;return r&&typeof r==`object`?Ac(r):n};function xl(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:gl(),t=e=>xl(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==W.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=Nc(f,`remove`),m=Nc(f,`removeChild`),h=Nc(f,`removeAttributeNode`),g=Nc(f,`nextSibling`),_=Nc(f,`childNodes`),v=Nc(f,`parentNode`),y=Nc(f,`shadowRoot`),b=Nc(f,`attributes`),x=o&&o.prototype?Nc(o.prototype,`nodeType`):null,S=o&&o.prototype?Nc(o.prototype,`nodeName`):null,ee=o&&o.prototype?Nc(o.prototype,`ownerDocument`):null,C=function(e){return x?x(e):e.nodeType},w=function(e){return S?S(e):e.nodeName},T=Pc(f,`namespaceURI`),E=function(e){return T?T(e):e.namespaceURI},te=function(e){return C(e)===W.element?b(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let D,ne=``,re,ie=!1,ae=0,oe=function(){if(ae>0)throw Dc(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},se=function(e){oe(),ae++;try{return D.createHTML(e)}finally{ae--}},ce=function(e){return D&&We?se(e):e},le=function(e){oe(),ae++;try{return D.createScriptURL(e)}finally{ae--}},ue=function(){return ie||=(re=_l(d,i),!0),re},de=n,fe=de.implementation,pe=de.createNodeIterator,me=de.createDocumentFragment,he=de.getElementsByTagName,ge=r.importNode,O=vl();t.isSupported=typeof Ks==`function`&&typeof v==`function`&&fe&&fe.createHTMLDocument!==void 0;let _e=qc,ve=Jc,ye=Yc,be=$c,xe=el,Se=nl,Ce=rl,we=al,Te=tl,k=null,Ee=U({},[...Ic,...Lc,...Rc,...Bc,...Hc]),A=null,De=U({},[...Uc,...Wc,...Gc,...Kc]),Oe=null,ke=null,Ae=null,je=Object.seal(Qs(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Me=!0,Ne=!0,Pe=!1,j=!0,Fe=!1,Ie=!0,Le=!1,Re=!1,ze=null,Be=null,Ve=!1,He=!1,Ue=!1,We=!1,Ge=!0,Ke=!1,qe=`user-content-`,Je=!0,Ye=!1,Xe=null,Ze=null,Qe=!1,$e=null,et=U({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),tt=null,nt=U({},[`audio`,`video`,`img`,`source`,`image`,`track`]),rt=null,it=U({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),at=`http://www.w3.org/1998/Math/MathML`,ot=`http://www.w3.org/2000/svg`,M=`http://www.w3.org/1999/xhtml`,st=M,ct=!1,lt=null,ut=U({},[at,ot,M],gc),dt=L(U({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),ft=null,pt=L(U({},[`annotation-xml`])),mt=null,ht=L(Qs(null)),gt=U({},[`title`,`style`,`font`,`a`,`script`]),_t=null,vt=[`application/xhtml+xml`,`text/html`],N=null,yt=null,bt=null,xt=n.createElement(`form`),St=function(e){return e instanceof RegExp||e instanceof Function},Ct=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Ac(e),_t=vt.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,N=_t===`application/xhtml+xml`?gc:hc,k=yl(e,`ALLOWED_TAGS`,Ee,{transform:N}),A=yl(e,`ALLOWED_ATTR`,De,{transform:N}),lt=yl(e,`ALLOWED_NAMESPACES`,ut,{transform:gc}),rt=yl(e,`ADD_URI_SAFE_ATTR`,it,{transform:N,base:it}),tt=yl(e,`ADD_DATA_URI_TAGS`,nt,{transform:N,base:nt}),$e=yl(e,`FORBID_CONTENTS`,et,{transform:N}),ke=yl(e,`FORBID_TAGS`,Qs(null),{transform:N}),Ae=yl(e,`FORBID_ATTR`,Qs(null),{transform:N}),Qe=B(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Ac(e.USE_PROFILES):e.USE_PROFILES:!1,Me=e.ALLOW_ARIA_ATTR!==!1,Ne=e.ALLOW_DATA_ATTR!==!1,Pe=e.ALLOW_UNKNOWN_PROTOCOLS||!1,j=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Fe=e.SAFE_FOR_TEMPLATES||!1,Ie=e.SAFE_FOR_XML!==!1,Le=e.WHOLE_DOCUMENT||!1,He=e.RETURN_DOM||!1,Ue=e.RETURN_DOM_FRAGMENT||!1,We=e.RETURN_TRUSTED_TYPE||!1,Ve=e.FORCE_BODY||!1,Ge=e.SANITIZE_DOM!==!1,Ke=e.SANITIZE_NAMED_PROPS||!1,Je=e.KEEP_CONTENT!==!1,Ye=e.IN_PLACE||!1,Te=Fc(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:tl,st=typeof e.NAMESPACE==`string`?e.NAMESPACE:M,ft=bl(e,`MATHML_TEXT_INTEGRATION_POINTS`,dt),mt=bl(e,`HTML_INTEGRATION_POINTS`,pt);let t=bl(e,`CUSTOM_ELEMENT_HANDLING`,ht);if(Oe=Qs(null),B(t,`tagNameCheck`)&&St(t.tagNameCheck)&&(Oe.tagNameCheck=t.tagNameCheck),B(t,`attributeNameCheck`)&&St(t.attributeNameCheck)&&(Oe.attributeNameCheck=t.attributeNameCheck),B(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(Oe.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),R(Oe),Fe&&(Ne=!1),Ue&&(He=!0),Qe&&((B(e,`ALLOWED_TAGS`)||B(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),k=U({},Hc),A=Qs(null),Qe.html===!0&&(U(k,Ic),U(A,Uc)),Qe.svg===!0&&(U(k,Lc),U(A,Wc),U(A,Kc)),Qe.svgFilters===!0&&(U(k,Rc),U(A,Wc),U(A,Kc)),Qe.mathMl===!0&&(U(k,Bc),U(A,Gc),U(A,Kc))),je.tagCheck=null,je.attributeCheck=null,B(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?je.tagCheck=e.ADD_TAGS:sc(e.ADD_TAGS)&&(k===Ee&&(k=jc(k)),U(k,e.ADD_TAGS,N))),B(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?je.attributeCheck=e.ADD_ATTR:sc(e.ADD_ATTR)&&(A===De&&(A=jc(A)),U(A,e.ADD_ATTR,N))),B(e,`ADD_FORBID_CONTENTS`)&&sc(e.ADD_FORBID_CONTENTS)&&($e===et&&($e=jc($e)),U($e,e.ADD_FORBID_CONTENTS,N)),Je&&(k[`#text`]=!0),Le&&U(k,[`html`,`head`,`body`]),k.table&&(k.tbody=!0,delete ke.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw Dc(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw Dc(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=D;D=e.TRUSTED_TYPES_POLICY;try{ne=se(``)}catch(e){throw D=t,e}}else e.TRUSTED_TYPES_POLICY===null?(D=void 0,ne=``):(D===void 0&&(D=ue()),D&&typeof ne==`string`&&(ne=se(``)));yt=L(e)},wt=U({},[...Lc,...Rc,...zc]),Tt=U({},[...Bc,...Vc]),Et=function(e,t,n){return t===M?e===`svg`:t===at?e===`svg`&&(n===`annotation-xml`||ft[n]):!!wt[e]},Dt=function(e,t,n){return t===M?e===`math`:t===ot?e===`math`&&mt[n]:!!Tt[e]},Ot=function(e,t,n){return t===ot&&!mt[n]||t===at&&!ft[n]?!1:!Tt[e]&&(gt[e]||!wt[e])},kt=function(e){let t=E(e),n=hc(w(e)),r=v(e),i=st,a=`template`;return r&&C(r)===W.element&&(i=E(r),a=hc(w(r))),lt[t]?t===ot?Et(n,i,a):t===at?Dt(n,i,a):t===M?Ot(n,i,a):_t===`application/xhtml+xml`:!1},At=function(e){ic(t.removed,{element:e}),Kt(e);try{v(e).removeChild(e)}catch{if(p(e),!v(e))throw Dc(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},jt=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Mt=function(e){It(e);let t=_(e);t&&z(ac(t),t=>{try{m(e,t)}catch{}}),C(e)===W.element&&Pt(e,!1)},Nt=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ic(t.removed,{attribute:r||null,from:n}),r)jt(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(He||Ue)try{At(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Pt=function(e,t){let n=b(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&A[N(a)])&&jt(e,i,a)}},Ft=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&C(e)===W.element){let t=y(e);an(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},It=function(e){Ft(e,e=>{C(e)===W.element&&Pt(e,!0)})},Lt=function(e){let t=[];return Ft(e,e=>{t.push(e)},!0),t},Rt=function(e){let t=null;return u&&z(e,e=>{C(e)===W.element&&N(w(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},zt=function(e){z(e.takeRecords(),e=>{z(e.addedNodes,It),z(e.removedNodes,It)}),e.disconnect()},Bt=function(e,t){let n=cc();z(Lt(e),e=>{C(e)===W.element&&lc(n,e)}),z(t,e=>{C(e)===W.element&&!uc(n,e)&&Pt(e,!0)})},Vt=function(e,n){let r=!1;return z(t.removed,t=>{t.element&&(r||=t.element===e,It(t.element))}),Bt(e,n),r},Ht=function(e,t){Mt(e),Vt(e,t)},Ut=function(e,t){let n=Xe,r=null,i=()=>(r||(r=cc(),z(t,e=>{lc(r,e)})),r);for(let t=0;;t++){let r=Lt(e),a=[e],o=!1;if(z(r,e=>{C(e)===W.documentFragment?ic(a,e):!o&&!uc(n,e)&&(o=uc(i(),e))}),!o)return;if(t>=8)throw Dc(`the tree kept changing during in-place sanitization; refusing to return it`);z(a,(t,n)=>{Wt(t,n>0,e,i())})}},Wt=function(e,t,n,r){let i=Xt(e),a;for(;a=i.nextNode();)uc(r,a)&&!uc(Xe,a)&&(t&&sn(O.uponSanitizeShadowNode,a,null),Sn(a,n))},Gt=function(e){if(!Xe)return;lc(Xe,e);let t=pc(Ze,e);if(t!==void 0){if(t>=8)throw Dc(`the tree kept changing during in-place sanitization; refusing to return it`);mc(Ze,e,t+1)}},Kt=function(e){Xe&&(dc(Xe,e),pc(Ze,e)===void 0&&mc(Ze,e,0))},qt=function(e,t){return Ie?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Jt=function(e){Ie&&Ft(e,e=>{let t=C(e);if(t===W.processingInstruction||t===W.comment&&V(sl,e.data)){try{p(e)}catch{}return!1}if(t===W.element){let t=e,n=N(w(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&qt(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},Yt=function(e){let t=null,r=null;if(Ve)e=`<remove></remove>`+e;else{let t=_c(e,fl);r=t&&t[0]}_t===`application/xhtml+xml`&&st===M&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=D?se(e):e;if(st===M)try{t=new l().parseFromString(i,_t)}catch{}if(!t||!t.documentElement){t=fe.createDocument(st,`template`,null);try{t.documentElement.innerHTML=ct?ne:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),st===M?he.call(t,Le?`html`:`body`)[0]:Le?t.documentElement:a},Xt=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ee?ee(e):e.ownerDocument;return pe.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},Zt=function(e){return e=vc(e,_e,` `),e=vc(e,ve,` `),e=vc(e,ye,` `)},Qt=function(e){tn(e);let t=e.querySelectorAll?.call(e,`template`);t&&z(t,e=>{an(e.content)&&Qt(e.content)})},$t=U({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),en=function(e){if(_t===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&z(t,t=>{z(ac(_(t)),n=>{let r=C(n);if(!(r===W.text?V(Zc,n.data):r===W.element&&!$t[hc(w(n))]))return;let i=t;for(;i&&hc(w(i))!==`table`;)i=i===e?null:v(i);let a=i&&i!==e?v(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},tn=function(e){en(e),e.normalize();let t=Xt(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(V(Qc,e)&&(e=vc(e,Qc,``),r.data=e),V(Xc,e)&&(e=Zt(e),r.data=e),e&&C(r)===W.text){if(n){let t=n.data;V(Xc,t[t.length-1]+e[0])&&(n.data=Zt(t+e[0]))}n=r}r=t.nextNode()}},nn=function(e){let t=S?S(e):null;return typeof t!=`string`||N(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==b(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==x(e)||e.childNodes!==_(e)},rn=function(e){if(!x||typeof e!=`object`||!e)return null;try{let t=x(e);return typeof t==`number`?t:null}catch{return null}},an=function(e){return rn(e)===W.documentFragment},on=function(e){return rn(e)!==null};function sn(e,n,r){e.length!==0&&z(e,e=>{e.call(t,n,r,yt)})}let cn=function(e,t){let n=!!hl[t],r=!!pl[t];return!n&&!r&&!ml[t]||E(e)!==M?!1:n?e.hasChildNodes():on(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&V(ol,e.textContent)},ln=function(e,t,n,r){return!!(Ie&&n===W.element&&(t!==`body`||v(e)!==r)&&e.hasChildNodes()&&!on(e.firstElementChild)&&V(ol,e.textContent)&&V(ol,e.innerHTML)||Ie&&n===W.element&&cn(e,t)||n===W.processingInstruction||Ie&&n===W.comment&&V(cl,e.data))},un=function(e,t){return e instanceof RegExp?V(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},dn=function(e,t,n){if(!ke[t]&&_n(t)&&un(Oe.tagNameCheck,t))return!1;if(Je&&!$e[t]&&!$e[hc(t)]){let t=v(e),r=_(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],g(e))}}return At(e),!0},fn=function(e,t,n,r){return e.length===0?t:t===n||t===r?jc(t):t},pn=function(e,t){return e===t||v(e)!==null?!1:(Ye&&It(e),Kt(e),!0)},mn=function(e,n){if(Gt(e),sn(O.beforeSanitizeElements,e,null),pn(e,n))return!0;if(nn(e))return At(e),!0;let r=N(w(e)),i=C(e);if(k=fn(O.uponSanitizeElement,k,Ee,ze),sn(O.uponSanitizeElement,e,{tagName:r,allowedTags:k}),pn(e,n))return!0;if(ln(e,r,i,n))return At(e),!0;if((ke[r]||!(je.tagCheck instanceof Function&&je.tagCheck(r))&&!k[r])&&dn(e,r,n))return!0;if(i===W.element&&!kt(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&V(ll,e.innerHTML))return At(e),!0;if(Fe&&i===W.text){let n=e.textContent,r=Zt(n);n!==r&&(ic(t.removed,{element:e.cloneNode()}),e.textContent=r)}return sn(O.afterSanitizeElements,e,null),pn(e,n)},hn=function(e,t,r){if(Ae[t]||qt(t,e)||Ge&&(t===`id`||t===`name`)&&(r in n||r in xt))return!1;let i=A[t]||je.attributeCheck instanceof Function&&je.attributeCheck(t,e);if(Ne&&V(be,t)||Me&&V(xe,t))return!0;if(!i)return _n(e)&&un(Oe.tagNameCheck,e)&&un(Oe.attributeNameCheck,t,e)||t===`is`&&Oe.allowCustomizedBuiltInElements&&un(Oe.tagNameCheck,r);if(rt[t])return!0;let a=vc(r,Ce,``);return V(Te,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&yc(r,`data:`)===0&&tt[e]||Pe&&!V(Se,a)?!0:!r},gn=U({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),_n=function(e){return!gn[hc(e)]&&V(we,e)},vn=function(e,t,n,r){if(D&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return se(r);case`TrustedScriptURL`:return le(r)}return r},yn=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!nn(e)||(At(e),!1)}catch{return Nt(t,e),!1}},bn=function(e,t){return Ie&&V(dl,t)?!0:hc(e)===`attributename`&&yc(t,`href`)!==-1},xn=function(e,n){if(sn(O.beforeSanitizeAttributes,e,null),pn(e,n))return;let r=te(e);if(!r||nn(e))return;A=fn(O.uponSanitizeAttribute,A,De,Be);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:A,forceKeepAttr:void 0},a=r.length,o=N(w(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=N(s),d=l,f=s===`value`?d:bc(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,sn(O.uponSanitizeAttribute,e,i),f=i.attrValue,Ke&&(u===`id`||u===`name`)&&yc(f,qe)!==0&&(Nt(s,e,n),f=qe+f,p=!0),bn(s,f)?Nt(s,e,n):i.forceKeepAttr||(i.keepAttr?!j&&V(ul,f)?Nt(s,e,n):(Fe&&(f=Zt(f)),hn(o,u,f)?(f=vn(o,u,c,f),f!==d&&yn(e,s,c,f)&&p&&rc(t.removed)):Nt(s,e,n)):Nt(s,e,n))}sn(O.afterSanitizeAttributes,e,null),pn(e,n)},Sn=function(e,t){mn(e,t),xn(e,t),an(e.content)&&Cn(e.content)},Cn=function(e){let t=null,n=Xt(e);for(sn(O.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(sn(O.uponSanitizeShadowNode,t,null),Sn(t,e),C(t)===W.element){let e=y(t);an(e)&&(wn(e),Cn(e))}Fe&&tn(e),sn(O.afterSanitizeShadowDOM,e,null)},wn=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Cn(e.shadow);continue}let n=e.node,r=C(n)===W.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=S?S(n):null;if(typeof e==`string`&&N(e)===`template`){let e=n.content;an(e)&&t.push({node:e,shadow:null})}}if(r){let e=y(n);an(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Tn=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(ct=!e,ct&&(e=`<!-->`),typeof e!=`string`&&!on(e)&&(e=Mc(e),typeof e!=`string`))throw Dc(`dirty is not a string, aborting`);if(!t.isSupported)return e;Re?(k=ze,A=Be):Ct(n),bt=yt,t.removed=[];let c=Ye&&typeof e!=`string`&&on(e),l=[],u=Xe,d=Ze;if(c){Jt(e),l=Lt(e);let t=w(e);if(typeof t==`string`){let n=N(t);if(!k[n]||ke[n])throw Ht(e,l),Dc(`root node is forbidden and cannot be sanitized in-place`)}if(nn(e))throw Ht(e,l),Dc(`root node is clobbered and cannot be sanitized in-place`);Xe=cc(),Ze=fc()}else if(on(e)){i=Yt(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===W.element&&E(a)===M;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),wn(i)}else{if(!He&&!Fe&&!Le&&e.indexOf(`<`)===-1)return ce(e);if(i=Yt(e),!i)return He?null:We?ne:``}i&&Ve&&At(i.firstChild);let f=c?e:i,p=null;try{c&&(p=Rt(l),wn(e));let t=Xt(f);for(;o=t.nextNode();)Sn(o,f);c&&Ut(e,l)}catch(t){throw c&&Ht(e,l),t}finally{p&&zt(p),Xe=u,Ze=d}if(c){if(Vt(e,l))throw Dc(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return Fe&&Qt(e),e}if(He){if(Fe&&Qt(i),Ue)for(s=me.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(A.shadowroot||A.shadowrootmode)&&(s=ge.call(r,s,!0)),s}Fe&&tn(i);let m=Le?i.outerHTML:i.innerHTML;return Le&&k[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&V(il,i.ownerDocument.doctype.name)&&(m=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+m),ce(m)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=bt,i=k,a=A,o=t.removed;bt=null;try{return Tn(e,n)}finally{bt=r,r&&(Re||Ct(r),k=i,A=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Ct(e),Re=!0,ze=k,Be=A},t.clearConfig=function(){yt=null,Re=!1,ze=null,Be=null,D=re,ne=``},t.isValidAttribute=function(e,t,n){yt||Ct({});let r=N(e),i=N(t);return typeof n==`string`&&(bn(t,n)||!j&&V(ul,n))?!1:hn(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&B(O,e)&&ic(O[e],t)},t.removeHook=function(e,t){if(B(O,e)){if(t!==void 0){let n=nc(O[e],t);return n===-1?void 0:oc(O[e],n,1)[0]}return rc(O[e])}},t.removeHooks=function(e){B(O,e)&&(O[e]=[])},t.removeAllHooks=function(){O=vl()},t}var Sl=xl(),Cl=typeof Float32Array<`u`?Float32Array:Array;function wl(){var e=new Cl(9);return Cl!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[5]=0,e[6]=0,e[7]=0),e[0]=1,e[4]=1,e[8]=1,e}function Tl(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=n[0],p=n[1];return e[0]=r,e[1]=i,e[2]=a,e[3]=o,e[4]=s,e[5]=c,e[6]=f*r+p*o+l,e[7]=f*i+p*s+u,e[8]=f*a+p*c+d,e}function El(e,t,n){var r=n[0],i=n[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=i*t[3],e[4]=i*t[4],e[5]=i*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Dl(e,t,n){return e[0]=2/t,e[1]=0,e[2]=0,e[3]=0,e[4]=-2/n,e[5]=0,e[6]=-1,e[7]=1,e[8]=1,e}var Ol=e(t(),1);function kl(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,Pl(r.key),r)}}function Al(e,t,n){return t&&kl(e.prototype,t),n&&kl(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function jl(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,Ml(e,t)}function Ml(e,t){return Ml=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},Ml(e,t)}function Nl(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Pl(e){var t=Nl(e,`string`);return typeof t==`symbol`?t:String(t)}var Fl=function(){function e(){}var t=e.prototype;return t._seed=function(e,t){if(e===(e||0))return e;for(var n=``+e,r=0,i=0;i<n.length;++i)r^=n.charCodeAt(i)|0;return r},e}(),Il=function(e){jl(t,e);function t(t,n){var r=e.call(this)||this;return r._rng=void 0,r.seed(t,n),r}var n=t.prototype;return n.next=function(){return this._rng()},n.seed=function(e,t){this._rng=e},n.clone=function(e,n){return new t(this._rng,n)},Al(t,[{key:`name`,get:function(){return`function`}}]),t}(Fl),Ll=(function(){var e=[].slice.call(arguments),t=e[0],n=t===void 0?`default`:t;switch(typeof n){case`object`:if(n instanceof Fl)return n;break;case`function`:return new Il(n);default:return new Il(Ol.default.apply(void 0,e))}throw Error(`invalid RNG "`+n+`"`)}),Rl=(function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),function(){return e.next()*(n-t)+t}});function zl(e){return new Bl(e)}var Bl=function(e){var t=this;this.n=void 0,this.isInt=function(){if(Number.isInteger(t.n))return t;throw Error(`Expected number to be an integer, got `+t.n)},this.isPositive=function(){if(t.n>0)return t;throw Error(`Expected number to be positive, got `+t.n)},this.lessThan=function(e){if(t.n<e)return t;throw Error(`Expected number to be less than `+e+`, got `+t.n)},this.greaterThanOrEqual=function(e){if(t.n>=e)return t;throw Error(`Expected number to be greater than or equal to `+e+`, got `+t.n)},this.greaterThan=function(e){if(t.n>e)return t;throw Error(`Expected number to be greater than `+e+`, got `+t.n)},this.n=e},Vl=(function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),n===void 0&&(n=t===void 0?1:t,t=0),zl(t).isInt(),zl(n).isInt(),function(){return Math.floor(e.next()*(n-t+1)+t)}}),Hl=(function(e){return function(){return e.next()>=.5}}),Ul=(function(e,t,n){return t===void 0&&(t=0),n===void 0&&(n=1),function(){var r,i,a;do r=e.next()*2-1,i=e.next()*2-1,a=r*r+i*i;while(!a||a>1);return t+n*i*Math.sqrt(-2*Math.log(a)/a)}}),Wl=(function(e,t,n){t===void 0&&(t=0),n===void 0&&(n=1);var r=e.normal(t,n);return function(){return Math.exp(r())}}),Gl=(function(e,t){return t===void 0&&(t=.5),zl(t).greaterThanOrEqual(0).lessThan(1),function(){return Math.floor(e.next()+t)}}),Kl=(function(e,t,n){return t===void 0&&(t=1),n===void 0&&(n=.5),zl(t).isInt().isPositive(),zl(n).greaterThanOrEqual(0).lessThan(1),function(){for(var r=0,i=0;r++<t;)e.next()<n&&i++;return i}}),ql=(function(e,t){t===void 0&&(t=.5),zl(t).greaterThan(0).lessThan(1);var n=1/Math.log(1-t);return function(){return Math.floor(1+Math.log(e.next())*n)}}),Jl=[0,0,.6931471805599453,1.791759469228055,3.1780538303479458,4.787491742782046,6.579251212010101,8.525161361065415,10.60460290274525,12.801827480081469],Yl=function(e){return Jl[e]},Xl=.9189385332046727,Zl=(function(e,t){if(t===void 0&&(t=1),zl(t).isPositive(),t<10){var n=Math.exp(-t);return function(){for(var r=n,i=0,a=e.next();a>r;)a-=r,r=t*r/++i;return i}}var r=Math.sqrt(t),i=.931+2.53*r,a=-.059+.02483*i,o=1.1239+1.1328/(i-3.4),s=.9277-3.6224/(i-2);return function(){for(;;){var n=void 0,c=e.next();if(c<=.86*s)return n=c/s-.43,Math.floor((2*a/(.5-Math.abs(n))+i)*n+t+.445);c>=s?n=e.next()-.5:(n=c/s-.93,n=(n<0?-.5:.5)-n,c=e.next()*s);var l=.5-Math.abs(n);if(!(l<.013&&c>l)){var u=Math.floor((2*a/l+i)*n+t+.445);if(c=c*o/(a/(l*l)+i),u>=10){var d=(u+.5)*Math.log(t/u)-t-Xl+u-(1/12-(1/360-1/(1260*u*u))/(u*u))/u;if(Math.log(c*r)<=d)return u}else if(u>=0){var f=Yl(u)??0;if(Math.log(c)<=u*Math.log(t)-t-f)return u}}}}}),Ql=(function(e,t){return t===void 0&&(t=1),zl(t).isPositive(),function(){return-Math.log(1-e.next())/t}}),$l=(function(e,t){return t===void 0&&(t=1),zl(t).isInt().greaterThanOrEqual(0),function(){for(var n=0,r=0;r<t;++r)n+=e.next();return n}}),eu=(function(e,t){t===void 0&&(t=1),zl(t).isInt().isPositive();var n=e.irwinHall(t);return function(){return n()/t}}),tu=(function(e,t){t===void 0&&(t=1),zl(t).greaterThanOrEqual(0);var n=1/t;return function(){return 1/(1-e.next())**n}}),nu=function(e){jl(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.next=function(){return Math.random()},n.seed=function(e,t){},n.clone=function(){return new t},Al(t,[{key:`name`,get:function(){return`default`}}]),t}(Fl),ru=function(){function e(e){var t=this;this._rng=void 0,this._patch=void 0,this._cache={},this.next=function(){return t._rng.next()},this.float=function(e,n){return t.uniform(e,n)()},this.int=function(e,n){return t.uniformInt(e,n)()},this.integer=function(e,n){return t.uniformInt(e,n)()},this.bool=function(){return t.uniformBoolean()()},this.boolean=function(){return t.uniformBoolean()()},this.uniform=function(e,n){return t._memoize(`uniform`,Rl,e,n)},this.uniformInt=function(e,n){return t._memoize(`uniformInt`,Vl,e,n)},this.uniformBoolean=function(){return t._memoize(`uniformBoolean`,Hl)},this.normal=function(e,n){return Ul(t,e,n)},this.logNormal=function(e,n){return Wl(t,e,n)},this.bernoulli=function(e){return Gl(t,e)},this.binomial=function(e,n){return Kl(t,e,n)},this.geometric=function(e){return ql(t,e)},this.poisson=function(e){return Zl(t,e)},this.exponential=function(e){return Ql(t,e)},this.irwinHall=function(e){return $l(t,e)},this.bates=function(e){return eu(t,e)},this.pareto=function(e){return tu(t,e)},e&&e instanceof Fl?this.use(e):this.use(new nu),this._cache={}}var t=e.prototype;return t.clone=function(){var t=[].slice.call(arguments);return t.length?new e(Ll.apply(void 0,t)):new e(this.rng.clone())},t.use=function(){this._rng=Ll.apply(void 0,[].slice.call(arguments))},t.patch=function(){if(this._patch)throw Error(`Math.random already patched`);this._patch=Math.random,Math.random=this.uniform()},t.unpatch=function(){this._patch&&(Math.random=this._patch,delete this._patch)},t.choice=function(e){if(!Array.isArray(e))throw Error(`Random.choice expected input to be an array, got `+typeof e);var t=e?.length;if(t>0)return e[this.uniformInt(0,t-1)()]},t._memoize=function(e,t){var n=[].slice.call(arguments,2),r=``+n.join(`;`),i=this._cache[e];return(i===void 0||i.key!==r)&&(i={key:r,distribution:t.apply(void 0,[this].concat(n))},this._cache[e]=i),i.distribution},Al(e,[{key:`rng`,get:function(){return this._rng}}]),e}();new ru;var iu=`<div class="gl-box">
  <svg viewBox="0 0 55 60">
    <text x="27" y="56" class="gl-fps">00 FPS</text>
    <text x="28" y="8" class="gl-mem"></text>
    <rect x="0" y="14" rx="4" ry="4" width="55" height="32"></rect>
    <polyline class="gl-chart"></polyline>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-cpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-cpu" stroke-dasharray="0 27"/>
    <path d="M5.35 43c-.464 0-.812.377-.812.812v1.16c-.783.1972-1.421.812-1.595 1.624h-1.16c-.435 0-.812.348-.812.812s.348.812.812.812h1.102v1.653H1.812c-.464 0-.812.377-.812.812 0 .464.377.812.812.812h1.131c.1943.783.812 1.392 1.595 1.595v1.131c0 .464.377.812.812.812.464 0 .812-.377.812-.812V53.15h1.653v1.073c0 .464.377.812.812.812.464 0 .812-.377.812-.812v-1.131c.783-.1943 1.392-.812 1.595-1.595h1.131c.464 0 .812-.377.812-.812 0-.464-.377-.812-.812-.812h-1.073V48.22h1.102c.435 0 .812-.348.812-.812s-.348-.812-.812-.812h-1.16c-.1885-.783-.812-1.421-1.595-1.624v-1.131c0-.464-.377-.812-.812-.812-.464 0-.812.377-.812.812v1.073H6.162v-1.073c0-.464-.377-.812-.812-.812zm.58 3.48h2.088c.754 0 1.363.609 1.363 1.363v2.088c0 .754-.609 1.363-1.363 1.363H5.93c-.754 0-1.363-.609-1.363-1.363v-2.088c0-.754.609-1.363 1.363-1.363z"/>
  </svg>
  <svg viewBox="0 0 14 60" class="gl-gpu-svg">
    <line x1="7" y1="38" x2="7" y2="11" class="opacity"/>
    <line x1="7" y1="38" x2="7" y2="11" class="gl-gpu" stroke-dasharray="0 27"/>
    <path d="M1.94775 43.3772a.736.736 0 10-.00416 1.472c.58535.00231.56465.1288.6348.3197.07015.18975.04933.43585.04933.43585l-.00653.05405v8.671a.736.736 0 101.472 0v-1.4145c.253.09522.52785.1495.81765.1495h5.267c1.2535 0 2.254-.9752 2.254-2.185v-3.105c0-1.2075-1.00625-2.185-2.254-2.185h-5.267c-.28865 0-.5635.05405-.8165.1495.01806-.16445.04209-.598-.1357-1.0787-.22425-.6072-.9499-1.2765-2.0125-1.2765zm2.9095 3.6455c.42435 0 .7659.36225.7659.8119v2.9785c0 .44965-.34155.8119-.7659.8119s-.7659-.36225-.7659-.8119v-2.9785c0-.44965.34155-.8119.7659-.8119zm4.117 0a2.3 2.3 0 012.3 2.3 2.3 2.3 0 01-2.3 2.3 2.3 2.3 0 01-2.3-2.3 2.3 2.3 0 012.3-2.3z"/>
  </svg>
</div>`,au=`#gl-bench {
  position:absolute;
  left:0;
  top:0;
  z-index:1000;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

#gl-bench div {
  position: relative;
  display: block;
  margin: 4px;
  padding: 0 7px 0 10px;
  background: #6c6;
  border-radius: 15px;
  cursor: pointer;
  opacity: 0.9;
}

#gl-bench svg {
  height: 60px;
  margin: 0 -1px;
}

#gl-bench text {
  font-size: 12px;
  font-family: Helvetica,Arial,sans-serif;
  font-weight: 700;
  dominant-baseline: middle;
  text-anchor: middle;
}

#gl-bench .gl-mem {
  font-size: 9px;
}

#gl-bench line {
  stroke-width: 5;
  stroke: #112211;
  stroke-linecap: round;
}

#gl-bench polyline {
  fill: none;
  stroke: #112211;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 3.5;
}

#gl-bench rect {
  fill: #448844;
}

#gl-bench .opacity {
  stroke: #448844;
}
`,ou=class{constructor(e,t={}){this.css=au,this.svg=iu,this.paramLogger=()=>{},this.chartLogger=()=>{},this.chartLen=20,this.chartHz=20,this.names=[],this.cpuAccums=[],this.gpuAccums=[],this.activeAccums=[],this.chart=Array(this.chartLen),this.now=()=>performance&&performance.now?performance.now():Date.now(),this.updateUI=()=>{[].forEach.call(this.nodes[`gl-gpu-svg`],e=>{e.style.display=this.trackGPU?`inline`:`none`})},Object.assign(this,t),this.detected=0,this.finished=[],this.isFramebuffer=0,this.frameId=0;let n,r=0,i,a=e=>{++r<20?n=requestAnimationFrame(a):(this.detected=Math.ceil(1e3*r/(e-i)/70),cancelAnimationFrame(n)),i||=e};if(requestAnimationFrame(a),e){let t=async(t,n)=>Promise.resolve(setTimeout(()=>{e.getError();let r=this.now()-t;n.forEach((e,t)=>{e&&(this.gpuAccums[t]+=r)})},0)),n=(e,n,r)=>function(){let i=n.now();e.apply(r,arguments),n.trackGPU&&n.finished.push(t(i,n.activeAccums.slice(0)))};[`drawArrays`,`drawElements`,`drawArraysInstanced`,`drawBuffers`,`drawElementsInstanced`,`drawRangeElements`].forEach(t=>{e[t]&&(e[t]=n(e[t],this,e))}),e.getExtension=((t,r)=>function(){let i=t.apply(e,arguments);return i&&[`drawElementsInstancedANGLE`,`drawBuffersWEBGL`].forEach(e=>{i[e]&&(i[e]=n(i[e],r,i))}),i})(e.getExtension,this)}if(!this.withoutUI){this.dom||=document.body;let e=document.createElement(`div`);e.id=`gl-bench`,this.dom.appendChild(e),this.dom.insertAdjacentHTML(`afterbegin`,`<style id="gl-bench-style">`+this.css+`</style>`),this.dom=e,this.dom.addEventListener(`click`,()=>{this.trackGPU=!this.trackGPU,this.updateUI()}),this.paramLogger=((e,t,n)=>{let r=[`gl-cpu`,`gl-gpu`,`gl-mem`,`gl-fps`,`gl-gpu-svg`,`gl-chart`],i=Object.assign({},r);return r.forEach(e=>i[e]=t.getElementsByClassName(e)),this.nodes=i,(t,r,a,o,s,c,l)=>{i[`gl-cpu`][t].style.strokeDasharray=(r*.27).toFixed(0)+` 100`,i[`gl-gpu`][t].style.strokeDasharray=(a*.27).toFixed(0)+` 100`,i[`gl-mem`][t].innerHTML=n[t]?n[t]:o?`mem: `+o.toFixed(0)+`mb`:``,i[`gl-fps`][t].innerHTML=s.toFixed(0)+` FPS`,e(n[t],r,a,o,s,c,l)}})(this.paramLogger,this.dom,this.names),this.chartLogger=((e,t)=>{let n={"gl-chart":t.getElementsByClassName(`gl-chart`)};return(t,r,i)=>{let a=``,o=r.length;for(let e=0;e<o;e++){let t=(i+e+1)%o;r[t]!=null&&(a=a+` `+(55*e/(o-1)).toFixed(1)+`,`+(45-r[t]*22/60/this.detected).toFixed(1))}n[`gl-chart`][t].setAttribute(`points`,a),e(this.names[t],r,i)}})(this.chartLogger,this.dom)}}addUI(e){this.names.indexOf(e)==-1&&(this.names.push(e),this.dom&&(this.dom.insertAdjacentHTML(`beforeend`,this.svg),this.updateUI()),this.cpuAccums.push(0),this.gpuAccums.push(0),this.activeAccums.push(!1))}nextFrame(e){this.frameId++;let t=e||this.now();if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=t;else{let e=t-this.paramTime;if(e>=1e3){let n=this.frameId-this.paramFrame,r=n/e*1e3;for(let t=0;t<this.names.length;t++){let i=this.cpuAccums[t]/e*100,a=this.gpuAccums[t]/e*100,o=performance&&performance.memory?performance.memory.usedJSHeapSize/(1<<20):0;this.paramLogger(t,i,a,o,r,e,n),this.cpuAccums[t]=0,Promise.all(this.finished).then(()=>{this.gpuAccums[t]=0,this.finished=[]})}this.paramFrame=this.frameId,this.paramTime=t}}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=t,this.circularId=0;else{let e=t-this.chartTime,n=this.chartHz*e/1e3;for(;--n>0&&this.detected;){let n=(this.frameId-this.chartFrame)/e*1e3;this.chart[this.circularId%this.chartLen]=n;for(let e=0;e<this.names.length;e++)this.chartLogger(e,this.chart,this.circularId);this.circularId++,this.chartFrame=this.frameId,this.chartTime=t}}}begin(e){this.updateAccums(e)}end(e){this.updateAccums(e)}updateAccums(e){let t=this.names.indexOf(e);t==-1&&(t=this.names.length,this.addUI(e));let n=this.now(),r=n-this.t0;for(let e=0;e<t+1;e++)this.activeAccums[e]&&(this.cpuAccums[e]+=r);this.activeAccums[t]=!this.activeAccums[t],this.t0=n}};function su(e,t){if(!e){let e=Error(t||`shadertools: assertion failed.`);throw Error.captureStackTrace?.(e,su),e}}var cu={number:{type:`number`,validate(e,t){return Number.isFinite(e)&&typeof t==`object`&&(t.max===void 0||e<=t.max)&&(t.min===void 0||e>=t.min)}},array:{type:`array`,validate(e,t){return Array.isArray(e)||ArrayBuffer.isView(e)}}};function lu(e){let t={};for(let[n,r]of Object.entries(e))t[n]=uu(r);return t}function uu(e){let t=du(e);if(t!==`object`)return{value:e,...cu[t],type:t};if(typeof e==`object`)return e?e.type===void 0?e.value===void 0?{type:`object`,value:e}:(t=du(e.value),{...e,...cu[t],type:t}):{...e,...cu[e.type],type:e.type}:{type:`object`,value:null};throw Error(`props`)}function du(e){return Array.isArray(e)||ArrayBuffer.isView(e)?`array`:typeof e}var fu={vertex:`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,fragment:`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`},pu=/void\s+main\s*\([^)]*\)\s*\{\n?/,mu=/}\n?[^{}]*$/,hu=[],gu=`__LUMA_INJECT_DECLARATIONS__`;function _u(e){let t={vertex:{},fragment:{}};for(let n in e){let r=e[n],i=vu(n);typeof r==`string`&&(r={order:0,injection:r}),t[i][n]=r}return t}function vu(e){let t=e.slice(0,2);switch(t){case`vs`:return`vertex`;case`fs`:return`fragment`;default:throw Error(t)}}function yu(e,t,n,r=!1){let i=t===`vertex`;for(let t in n){let r=n[t];r.sort((e,t)=>e.order-t.order),hu.length=r.length;for(let e=0,t=r.length;e<t;++e)hu[e]=r[e].injection;let a=`${hu.join(`
`)}\n`;switch(t){case`vs:#decl`:i&&(e=e.replace(gu,a));break;case`vs:#main-start`:i&&(e=e.replace(pu,e=>e+a));break;case`vs:#main-end`:i&&(e=e.replace(mu,e=>a+e));break;case`fs:#decl`:i||(e=e.replace(gu,a));break;case`fs:#main-start`:i||(e=e.replace(pu,e=>e+a));break;case`fs:#main-end`:i||(e=e.replace(mu,e=>a+e));break;default:e=e.replace(t,e=>e+a)}}return e=e.replace(gu,``),r&&(e=e.replace(/\}\s*$/,e=>e+fu[t])),e}function bu(e){e.map(e=>xu(e))}function xu(e){if(e.instance)return;bu(e.dependencies||[]);let{propTypes:t={},deprecations:n=[],inject:r={}}=e,i={normalizedInjections:_u(r),parsedDeprecations:Cu(n)};t&&(i.propValidators=lu(t)),e.instance=i;let a={};t&&(a=Object.entries(t).reduce((e,[t,n])=>{let r=n?.value;return r&&(e[t]=r),e},{})),e.defaultUniforms={...e.defaultUniforms,...a}}function Su(e,t,n){e.deprecations?.forEach(e=>{e.regex?.test(t)&&(e.deprecated?n.deprecated(e.old,e.new)():n.removed(e.old,e.new)())})}function Cu(e){return e.forEach(e=>{e.regex=e.type===`function`?RegExp(`\\b${e.old}\\(`):RegExp(`${e.type} ${e.old};`)}),e}function wu(e){bu(e);let t={},n={};Tu({modules:e,level:0,moduleMap:t,moduleDepth:n});let r=Object.keys(n).sort((e,t)=>n[t]-n[e]).map(e=>t[e]);return bu(r),r}function Tu(e){let{modules:t,level:n,moduleMap:r,moduleDepth:i}=e;if(n>=5)throw Error(`Possible loop in shader dependency graph`);for(let e of t)r[e.name]=e,(i[e.name]===void 0||i[e.name]<n)&&(i[e.name]=n);for(let e of t)e.dependencies&&Tu({modules:e.dependencies,level:n+1,moduleMap:r,moduleDepth:i})}var Eu=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,Du=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function Ou(e){return`${e.name}Uniforms`}function ku(e,t){let n=t===`wgsl`?e.source:t===`vertex`?e.vs:e.fs;if(!n)return null;let r=Ou(e);return Pu(n,t===`wgsl`?`wgsl`:`glsl`,r)}function Au(e,t){let n=Object.keys(e.uniformTypes||{});if(!n.length)return null;let r=ku(e,t);return r?{moduleName:e.name,uniformBlockName:Ou(e),stage:t,expectedUniformNames:n,actualUniformNames:r,matches:Lu(n,r)}:null}function ju(e,t,n={}){let r=Au(e,t);if(!r||r.matches)return r;let i=Ru(r);return n.log?.error?.(i,r)(),n.throwOnError!==!1&&su(!1,i),r}function Mu(e){let t=[],n=zu(e);for(let e of n.matchAll(Du)){let n=e[1]?.trim()||null;t.push({blockName:e[2],body:e[3],instanceName:e[4]||null,layoutQualifier:n,hasLayoutQualifier:!!n,isStd140:!!(n&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(n))})}return t}function Nu(e,t,n,r){let i=Mu(e).filter(e=>!e.isStd140),a=new Set;for(let e of i){if(a.has(e.blockName))continue;a.add(e.blockName);let i=r?.label?`${r.label} `:``,o=e.hasLayoutQualifier?`declares ${Bu(e.layoutQualifier)} instead of layout(std140)`:`does not declare layout(std140)`,s=`${i}${t} shader uniform block ${e.blockName} ${o}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;n?.warn?.(s,e)()}return i}function Pu(e,t,n){let r=t===`wgsl`?Fu(e,n):Iu(e,n);if(!r)return null;let i=[];for(let e of r.split(`
`)){let n=e.replace(/\/\/.*$/,``).trim();if(!n||n.startsWith(`#`))continue;let r=t===`wgsl`?n.match(/^([A-Za-z0-9_]+)\s*:/):n.match(Eu);r&&i.push(r[1])}return i}function Fu(e,t){let n=RegExp(`\\bstruct\\s+${t}\\b`,`m`).exec(e);if(!n)return null;let r=e.indexOf(`{`,n.index);if(r<0)return null;let i=0;for(let t=r;t<e.length;t++){let n=e[t];if(n===`{`)i++;else if(n===`}`&&(i--,i===0))return e.slice(r+1,t)}return null}function Iu(e,t){return Mu(e).find(e=>e.blockName===t)?.body||null}function Lu(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Ru(e){let{expectedUniformNames:t,actualUniformNames:n}=e,r=t.filter(e=>!n.includes(e)),i=n.filter(e=>!t.includes(e)),a=[`Expected ${t.length} fields, found ${n.length}.`],o=Vu(t,n);return o&&a.push(o),r.length&&a.push(`Missing from shader block (${r.length}): ${Hu(r)}.`),i.length&&a.push(`Unexpected in shader block (${i.length}): ${Hu(i)}.`),t.length<=12&&n.length<=12&&(r.length||i.length)&&(a.push(`Expected: ${t.join(`, `)}.`),a.push(`Actual: ${n.join(`, `)}.`)),`${e.moduleName}: ${e.stage} shader uniform block ${e.uniformBlockName} does not match module.uniformTypes. ${a.join(` `)}`}function zu(e){return e.replace(/\/\*[\s\S]*?\*\//g,``).replace(/\/\/.*$/gm,``)}function Bu(e){return e.replace(/\s+/g,` `).trim()}function Vu(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)if(e[r]!==t[r])return`First mismatch at field ${r+1}: expected ${e[r]}, found ${t[r]}.`;return e.length>t.length?`Shader block ends after field ${t.length}; expected next field ${e[t.length]}.`:t.length>e.length?`Shader block has extra field ${t.length}: ${t[e.length]}.`:null}function Hu(e,t=8){if(e.length<=t)return e.join(`, `);let n=e.length-t;return`${e.slice(0,t).join(`, `)}, ... (${n} more)`}function Uu(e){switch(e?.gpu.toLowerCase()){case`apple`:return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`nvidia`:return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case`intel`:return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case`amd`:return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function Wu(e,t){if(Number(e.match(/^#version[ \t]+(\d+)/m)?.[1]||100)!==300)throw Error(`luma.gl v9 only supports GLSL 3.00 shader sources`);switch(t){case`vertex`:return e=Ju(e,Ku);case`fragment`:return e=Ju(e,qu);default:throw Error(t)}}var Gu=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,`textureLod(`],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,`texture(`]],Ku=[...Gu,[Yu(`attribute`),`in $1`],[Yu(`varying`),`out $1`]],qu=[...Gu,[Yu(`varying`),`in $1`]];function Ju(e,t){for(let[n,r]of t)e=e.replace(n,r);return e}function Yu(e){return RegExp(`\\b${e}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,`g`)}function Xu(e,t){let n=``;for(let r in e){let i=e[r];if(n+=`void ${i.signature} {\n`,i.header&&(n+=`  ${i.header}`),t[r]){let e=t[r];e.sort((e,t)=>e.order-t.order);for(let t of e)n+=`  ${t.injection}\n`}i.footer&&(n+=`  ${i.footer}`),n+=`}
`}return n}function Zu(e){let t={vertex:{},fragment:{}};for(let n of e){let e,r;typeof n==`string`?(e={},r=n):(e=n,r=e.hook),r=r.trim();let[i,a]=r.split(`:`),o=r.replace(/\(.+/,``),s=Object.assign(e,{signature:a});switch(i){case`vs`:t.vertex[o]=s;break;case`fs`:t.fragment[o]=s;break;default:throw Error(i)}}return t}function Qu(e,t){return{name:$u(e,t),language:`glsl`,version:ed(e)}}function $u(e,t=`unnamed`){let n=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(e);return n?n[1]:t}function ed(e){let t=100,n=e.match(/[^\s]+/g);if(n&&n.length>=2&&n[0]===`#version`){let e=parseInt(n[1],10);Number.isFinite(e)&&(t=e)}if(t!==100&&t!==300)throw Error(`Invalid GLSL version ${t}`);return t}var td=`(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)`,nd=`\\s*`,rd=[RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${nd}@group\\(\\s*(\\d+)\\s*\\)${nd}${td}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)${nd}@binding\\(\\s*(auto|\\d+)\\s*\\)${nd}${td}`,`g`)],id=[RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${nd}@group\\(\\s*(\\d+)\\s*\\)${nd}${td}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)${nd}@binding\\(\\s*(auto|\\d+)\\s*\\)${nd}${td}`,`g`)],ad=[RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${nd}@group\\(\\s*(\\d+)\\s*\\)${nd}${td}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)${nd}@binding\\(\\s*(\\d+)\\s*\\)${nd}${td}`,`g`)],od=[RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${td}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${td}`,`g`),RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${td}`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${td}`,`g`)];function sd(e){let t=e.split(``),n=0,r=0,i=!1,a=!1,o=!1;for(;n<e.length;){let s=e[n],c=e[n+1];if(a)o?o=!1:s===`\\`?o=!0:s===`"`&&(a=!1),n++;else if(i)s===`
`||s===`\r`?i=!1:t[n]=` `,n++;else if(r>0){if(s===`/`&&c===`*`){t[n]=` `,t[n+1]=` `,r++,n+=2;continue}if(s===`*`&&c===`/`){t[n]=` `,t[n+1]=` `,r--,n+=2;continue}s!==`
`&&s!==`\r`&&(t[n]=` `),n++}else s===`"`?(a=!0,n++):s===`/`&&c===`/`?(t[n]=` `,t[n+1]=` `,i=!0,n+=2):s===`/`&&c===`*`?(t[n]=` `,t[n+1]=` `,r=1,n+=2):n++}return t.join(``)}function cd(e,t){let n=sd(e),r=[];for(let i of t){i.lastIndex=0;let a;for(a=i.exec(n);a;){let o=i===t[0],s=a.index,c=a[0].length;r.push({match:e.slice(s,s+c),index:s,length:c,bindingToken:a[o?1:2],groupToken:a[o?2:1],accessDeclaration:a[3]?.trim(),name:a[4]}),a=i.exec(n)}}return r.sort((e,t)=>e.index-t.index)}function ld(e,t,n){let r=cd(e,t);if(!r.length)return e;let i=``,a=0;for(let t of r)i+=e.slice(a,t.index),i+=n(t),a=t.index+t.length;return i+=e.slice(a)}function ud(e){return/@binding\(\s*auto\s*\)/.test(sd(e))}function dd(e,t){return cd(e,t===rd||t===id?od:t).find(e=>e.bindingToken===`auto`)}var fd=[RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${td}\\s*:\\s*([^;]+);`,`g`),RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${td}\\s*:\\s*([^;]+);`,`g`)];function pd(e,t=[]){let n=sd(e),r=new Map;for(let e of t)r.set(hd(e.name,e.group,e.location),e.moduleName);let i=[];for(let e of fd){e.lastIndex=0;let t;for(t=e.exec(n);t;){let a=e===fd[0],o=Number(t[a?1:2]),s=Number(t[a?2:1]),c=t[3]?.trim(),l=t[4],u=t[5].trim(),d=r.get(hd(l,s,o));i.push(md({name:l,group:s,binding:o,owner:d?`module`:`application`,moduleName:d,accessDeclaration:c,resourceType:u})),t=e.exec(n)}}return i.sort((e,t)=>e.group===t.group?e.binding===t.binding?e.name.localeCompare(t.name):e.binding-t.binding:e.group-t.group)}function md(e){let t={name:e.name,group:e.group,binding:e.binding,owner:e.owner,kind:`unknown`,moduleName:e.moduleName,resourceType:e.resourceType};if(e.accessDeclaration){let n=e.accessDeclaration.split(`,`).map(e=>e.trim());if(n[0]===`uniform`)return{...t,kind:`uniform`,access:`uniform`};if(n[0]===`storage`){let e=n[1]||`read_write`;return{...t,kind:e===`read`?`read-only-storage`:`storage`,access:e}}}return e.resourceType===`sampler`||e.resourceType===`sampler_comparison`?{...t,kind:`sampler`,samplerKind:e.resourceType===`sampler_comparison`?`comparison`:`filtering`}:e.resourceType.startsWith(`texture_storage_`)?{...t,kind:`storage-texture`,access:vd(e.resourceType),viewDimension:gd(e.resourceType)}:e.resourceType.startsWith(`texture_`)?{...t,kind:`texture`,viewDimension:gd(e.resourceType),sampleType:_d(e.resourceType),multisampled:e.resourceType.startsWith(`texture_multisampled_`)}:t}function hd(e,t,n){return`${t}:${n}:${e}`}function gd(e){if(e.includes(`cube_array`))return`cube-array`;if(e.includes(`2d_array`))return`2d-array`;if(e.includes(`cube`))return`cube`;if(e.includes(`3d`))return`3d`;if(e.includes(`2d`))return`2d`;if(e.includes(`1d`))return`1d`}function _d(e){if(e.startsWith(`texture_depth_`))return`depth`;if(e.includes(`<i32>`))return`sint`;if(e.includes(`<u32>`))return`uint`;if(e.includes(`<f32>`))return`float`}function vd(e){return/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(e)?.[1]}var yd=`\n\n${gu}\n`,bd=100,xd=`precision highp float;
`;function Sd(e){let t=wu(e.modules||[]),{source:n,bindingAssignments:r}=wd(e.platformInfo,{...e,source:e.source,stage:`vertex`,modules:t});return{source:n,getUniforms:Ed(t),bindingAssignments:r,bindingTable:pd(n,r)}}function Cd(e){let{vs:t,fs:n}=e,r=wu(e.modules||[]);return{vs:Td(e.platformInfo,{...e,source:t,stage:`vertex`,modules:r}),fs:Td(e.platformInfo,{...e,source:n,stage:`fragment`,modules:r}),getUniforms:Ed(r)}}function wd(e,t){let{source:n,stage:r,modules:i,hookFunctions:a=[],inject:o={},log:s}=t;su(typeof n==`string`,`shader source must be a string`);let c=n,l=``,u=Zu(a),d={},f={},p={};for(let e in o){let t=typeof o[e]==`string`?{injection:o[e],order:0}:o[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?f[e]=[t]:p[e]=[t]:d[e]=[t]}else p[e]=[t]}let m=i,h=Ad(c),g=kd(h.source),_=Pd(m,t._bindingRegistry,g),v=[];for(let e of m){s&&Su(e,c,s);let n=jd(Od(e,`wgsl`,s),e,{usedBindingsByGroup:g,bindingRegistry:t._bindingRegistry,reservedBindingKeysByGroup:_});v.push(...n.bindingAssignments);let i=n.source;l+=i;let a=e.injections?.[r]||{};for(let e in a){let t=/^(v|f)s:#([\w-]+)$/.exec(e);if(t){let n=t[2]===`decl`?f:p;n[e]=n[e]||[],n[e].push(a[e])}else d[e]=d[e]||[],d[e].push(a[e])}}return l+=yd,l=yu(l,r,f),l+=Xu(u[r],d),l+=Ud(v),l+=h.source,l=yu(l,r,p),Hd(l),{source:l,bindingAssignments:v}}function Td(e,t){let{source:n,stage:r,language:i=`glsl`,modules:a,defines:o={},hookFunctions:s=[],inject:c={},prologue:l=!0,log:u}=t;su(typeof n==`string`,`shader source must be a string`);let d=i===`glsl`?Qu(n).version:-1,f=e.shaderLanguageVersion,p=d===100?`#version 100`:`#version 300 es`,m=n.split(`
`).slice(1).join(`
`),h={};a.forEach(e=>{Object.assign(h,e.defines)}),Object.assign(h,o);let g=``;switch(i){case`wgsl`:break;case`glsl`:g=l?`\
${p}

// ----- PROLOGUE -------------------------
#define SHADER_TYPE_${r.toUpperCase()}

${Uu(e)}
${r===`fragment`?xd:``}

// ----- APPLICATION DEFINES -------------------------

${Dd(h)}

`:`${p}
`}let _=Zu(s),v={},y={},b={};for(let e in c){let t=typeof c[e]==`string`?{injection:c[e],order:0}:c[e],n=/^(v|f)s:(#)?([\w-]+)$/.exec(e);if(n){let r=n[2],i=n[3];r?i===`decl`?y[e]=[t]:b[e]=[t]:v[e]=[t]}else b[e]=[t]}for(let e of a){u&&Su(e,m,u);let t=Od(e,r,u);g+=t;let n=e.instance?.normalizedInjections[r]||{};for(let e in n){let t=/^(v|f)s:#([\w-]+)$/.exec(e);if(t){let r=t[2]===`decl`?y:b;r[e]=r[e]||[],r[e].push(n[e])}else v[e]=v[e]||[],v[e].push(n[e])}}return g+=`// ----- MAIN SHADER SOURCE -------------------------`,g+=yd,g=yu(g,r,y),g+=Xu(_[r],v),g+=m,g=yu(g,r,b),i===`glsl`&&d!==f&&(g=Wu(g,r)),i===`glsl`&&Nu(g,r,u),g.trim()}function Ed(e){return function(t){let n={};for(let r of e){let e=r.getUniforms?.(t,n);Object.assign(n,e)}return n}}function Dd(e={}){let t=``;for(let n in e){let r=e[n];(r||Number.isFinite(r))&&(t+=`#define ${n.toUpperCase()} ${e[n]}\n`)}return t}function Od(e,t,n){let r;switch(t){case`vertex`:r=e.vs||``;break;case`fragment`:r=e.fs||``;break;case`wgsl`:r=e.source||``;break;default:su(!1)}if(!e.name)throw Error(`Shader module must have a name`);ju(e,t,{log:n});let i=e.name.toUpperCase().replace(/[^0-9a-z]/gi,`_`),a=`\
// ----- MODULE ${e.name} ---------------

`;return t!==`wgsl`&&(a+=`#define MODULE_${i}\n`),a+=`${r}\n`}function kd(e){let t=new Map;for(let n of cd(e,ad)){let e=Number(n.bindingToken),r=Number(n.groupToken);Ld(r,e,n.name),zd(t,r,e,`application binding "${n.name}"`)}return t}function Ad(e){let t=cd(e,id),n=new Map;for(let e of t){if(e.bindingToken===`auto`)continue;let t=Number(e.bindingToken),r=Number(e.groupToken);Ld(r,t,e.name),zd(n,r,t,`application binding "${e.name}"`)}let r={sawSupportedBindingDeclaration:t.length>0},i=ld(e,id,e=>Nd(e,n,r));if(ud(e)&&!r.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:i}}function jd(e,t,n){let r=[],i={sawSupportedBindingDeclaration:cd(e,rd).length>0,nextHintedBindingLocation:typeof t.firstBindingSlot==`number`?t.firstBindingSlot:null},a=ld(e,rd,e=>Md(e,{module:t,context:n,bindingAssignments:r,relocationState:i}));if(ud(e)&&!i.sawSupportedBindingDeclaration)throw Error(`Unsupported @binding(auto) declaration form in module "${t.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:a,bindingAssignments:r}}function Md(e,t){let{module:n,context:r,bindingAssignments:i,relocationState:a}=t,{match:o,bindingToken:s,groupToken:c,name:l}=e,u=Number(c);if(s===`auto`){let e=Wd(u,n.name,l),t=r.bindingRegistry?.get(e),s=t===void 0?a.nextHintedBindingLocation===null?Bd(u,r.usedBindingsByGroup):Bd(u,r.usedBindingsByGroup,a.nextHintedBindingLocation):t;return Rd(n.name,u,s,l),t!==void 0&&Fd(r.reservedBindingKeysByGroup,u,s,e)?(i.push({moduleName:n.name,name:l,group:u,location:s}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${s})`)):(zd(r.usedBindingsByGroup,u,s,`module "${n.name}" binding "${l}"`),r.bindingRegistry?.set(e,s),i.push({moduleName:n.name,name:l,group:u,location:s}),a.nextHintedBindingLocation!==null&&t===void 0&&(a.nextHintedBindingLocation=s+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${s})`))}let d=Number(s);return Rd(n.name,u,d,l),zd(r.usedBindingsByGroup,u,d,`module "${n.name}" binding "${l}"`),i.push({moduleName:n.name,name:l,group:u,location:d}),o}function Nd(e,t,n){let{match:r,bindingToken:i,groupToken:a,name:o}=e,s=Number(a);if(i===`auto`){let e=Vd(s,t);return Ld(s,e,o),zd(t,s,e,`application binding "${o}"`),r.replace(/@binding\(\s*auto\s*\)/,`@binding(${e})`)}return n.sawSupportedBindingDeclaration=!0,r}function Pd(e,t,n){let r=new Map;if(!t)return r;for(let i of e)for(let e of Id(i)){let a=Wd(e.group,i.name,e.name),o=t.get(a);if(o!==void 0){let t=r.get(e.group)||new Map,i=t.get(o);if(i&&i!==a)throw Error(`Duplicate WGSL binding reservation for modules "${i}" and "${a}": group ${e.group}, binding ${o}.`);zd(n,e.group,o,`registered module binding "${a}"`),t.set(o,a),r.set(e.group,t)}}return r}function Fd(e,t,n,r){let i=e.get(t);if(!i)return!1;let a=i.get(n);if(!a)return!1;if(a!==r)throw Error(`Registered module binding "${r}" collided with "${a}": group ${t}, binding ${n}.`);return!0}function Id(e){let t=[],n=e.source||``;for(let e of cd(n,rd))t.push({name:e.name,group:Number(e.groupToken)});return t}function Ld(e,t,n){if(e===0&&t>=bd)throw Error(`Application binding "${n}" in group 0 uses reserved binding ${t}. Application-owned explicit group-0 bindings must stay below ${bd}.`)}function Rd(e,t,n,r){if(t===0&&n<bd)throw Error(`Module "${e}" binding "${r}" in group 0 uses reserved application binding ${n}. Module-owned explicit group-0 bindings must be ${bd} or higher.`)}function zd(e,t,n,r){let i=e.get(t)||new Set;if(i.has(n))throw Error(`Duplicate WGSL binding assignment for ${r}: group ${t}, binding ${n}.`);i.add(n),e.set(t,i)}function Bd(e,t,n){let r=t.get(e)||new Set,i=n??(e===0?bd:r.size>0?Math.max(...r)+1:0);for(;r.has(i);)i++;return i}function Vd(e,t){let n=t.get(e)||new Set,r=0;for(;n.has(r);)r++;return r}function Hd(e){let t=dd(e,rd);if(!t)return;let n=Gd(e,t.index);throw n?Error(`Unresolved @binding(auto) for module "${n}" binding "${t.name}" remained in assembled WGSL source.`):Kd(e,t.index)?Error(`Unresolved @binding(auto) for application binding "${t.name}" remained in assembled WGSL source.`):Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${qd(t.match)}".`)}function Ud(e){if(e.length===0)return``;let t=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(let n of e)t+=`// ${n.moduleName}.${n.name} -> @group(${n.group}) @binding(${n.location})\n`;return t+=`
`}function Wd(e,t,n){return`${e}:${t}:${n}`}function Gd(e,t){let n=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm,r,i;for(i=n.exec(e);i&&i.index<=t;)r=i[1],i=n.exec(e);return r}function Kd(e,t){let n=e.indexOf(yd);return n>=0?t>n:!0}function qd(e){return e.replace(/\s+/g,` `).trim()}var Jd=`([a-zA-Z_][a-zA-Z0-9_]*)`,Yd=RegExp(`^\\s*\\#\\s*ifdef\\s*${Jd}\\s*$`),Xd=RegExp(`^\\s*\\#\\s*ifndef\\s*${Jd}\\s*(?:\\/\\/.*)?$`),Zd=/^\s*\#\s*else\s*(?:\/\/.*)?$/,Qd=/^\s*\#\s*endif\s*$/,$d=RegExp(`^\\s*\\#\\s*ifdef\\s*${Jd}\\s*(?:\\/\\/.*)?$`),ef=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function tf(e,t){let n=e.split(`
`),r=[],i=[],a=!0;for(let e of n){let n=e.match($d)||e.match(Yd),o=e.match(Xd),s=e.match(Zd),c=e.match(ef)||e.match(Qd);if(n||o){let e=(n||o)?.[1],r=!!t?.defines?.[e],s=n?r:!r,c=a&&s;i.push({parentActive:a,branchTaken:s,active:c}),a=c}else if(s){let e=i[i.length-1];if(!e)throw Error(`Encountered #else without matching #ifdef or #ifndef`);e.active=e.parentActive&&!e.branchTaken,e.branchTaken=!0,a=e.active}else c?(i.pop(),a=!i.length||i[i.length-1].active):a&&r.push(e)}if(i.length>0)throw Error(`Unterminated conditional block in shader source`);return r.join(`
`)}var nf=class e{static defaultShaderAssembler;_hookFunctions=[];_defaultModules=[];_wgslBindingRegistry=new Map;static getDefaultShaderAssembler(){return e.defaultShaderAssembler=e.defaultShaderAssembler||new e,e.defaultShaderAssembler}addDefaultModule(e){this._defaultModules.find(t=>t.name===(typeof e==`string`?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){let t=typeof e==`string`?e:e.name;this._defaultModules=this._defaultModules.filter(e=>e.name!==t)}addShaderHook(e,t){t&&(e=Object.assign(t,{hook:e})),this._hookFunctions.push(e)}assembleWGSLShader(e){let t=this._getModuleList(e.modules),n=this._hookFunctions,{source:r,getUniforms:i,bindingAssignments:a}=Sd({...e,source:e.source,_bindingRegistry:this._wgslBindingRegistry,modules:t,hookFunctions:n}),o={...t.reduce((e,t)=>(Object.assign(e,t.defines),e),{}),...e.defines},s=e.platformInfo.shaderLanguage===`wgsl`?tf(r,{defines:o}):r;return{source:s,getUniforms:i,modules:t,bindingAssignments:a,bindingTable:pd(s,a)}}assembleGLSLShaderPair(e){let t=this._getModuleList(e.modules),n=this._hookFunctions;return{...Cd({...e,vs:e.vs,fs:e.fs,modules:t,hookFunctions:n}),modules:t}}_getModuleList(e=[]){let t=Array(this._defaultModules.length+e.length),n={},r=0;for(let e=0,i=this._defaultModules.length;e<i;++e){let i=this._defaultModules[e],a=i.name;t[r++]=i,n[a]=!0}for(let i=0,a=e.length;i<a;++i){let a=e[i],o=a.name;n[o]||(t[r++]=a,n[o]=!0)}return t.length=r,bu(t),t}},rf={};function af(e=`id`){return rf[e]=rf[e]||1,`${e}-${rf[e]++}`}var of=class{id;userData={};topology;bufferLayout=[];vertexCount;indices;attributes;constructor(e){if(this.id=e.id||af(`geometry`),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&u.INDEX))throw Error(`Index buffer must have INDEX usage`)}destroy(){this.indices?.destroy();for(let e of Object.values(this.attributes))e.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}};function sf(e,t){if(t instanceof of)return t;let n=cf(e,t),{attributes:r,bufferLayout:i}=lf(e,t);return new of({topology:t.topology||`triangle-list`,bufferLayout:i,vertexCount:t.vertexCount,indices:n,attributes:r})}function cf(e,t){if(!t.indices)return;let n=t.indices.value;return e.createBuffer({usage:u.INDEX,data:n})}function lf(e,t){let n=[],r={};for(let[i,a]of Object.entries(t.attributes)){let t=i;switch(i){case`POSITION`:t=`positions`;break;case`NORMAL`:t=`normals`;break;case`TEXCOORD_0`:t=`texCoords`;break;case`TEXCOORD_1`:t=`texCoords1`;break;case`COLOR_0`:t=`colors`}if(a){r[t]=e.createBuffer({data:a.value,id:`${i}-buffer`});let{value:o,size:s,normalized:l}=a;if(s===void 0)throw Error(`Attribute ${i} is missing a size`);n.push({name:t,format:c.getVertexFormatFromAttribute(o,s,l)})}}return{attributes:r,bufferLayout:n,vertexCount:t._calculateVertexCount(t.attributes,t.indices)}}function uf(e,t){let n={},r=`Values`;if(e.attributes.length===0&&!e.varyings?.length)return{"No attributes or varyings":{[r]:`N/A`}};for(let t of e.attributes)if(t){let e=`${t.location} ${t.name}: ${t.type}`;n[`in ${e}`]={[r]:t.stepMode||`vertex`}}for(let t of e.varyings||[]){let e=`${t.location} ${t.name}`;n[`out ${e}`]={[r]:JSON.stringify(t)}}return n}var df=`__debugFramebufferState`,ff=8;function pf(e,t,n){if(e.device.type!==`webgl`)return;let r=gf(e.device);r.flushing||(vf(e)?mf(e,n,r):t&&_f(t)&&t.handle!==null&&(r.queuedFramebuffers.includes(t)||r.queuedFramebuffers.push(t)))}function mf(e,t,n){if(n.queuedFramebuffers.length===0)return;let{gl:r}=e.device,i=r.getParameter(36010),a=r.getParameter(36006),[o,s]=e.device.getDefaultCanvasContext().getDrawingBufferSize(),c=yf(t.top,ff),l=yf(t.left,ff);n.flushing=!0;try{for(let e of n.queuedFramebuffers){let[n,i,a,u,d]=hf({framebuffer:e,targetWidth:o,targetHeight:s,topPx:c,leftPx:l,minimap:t.minimap});r.bindFramebuffer(36008,e.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,e.width,e.height,n,i,a,u,16384,9728),c+=d+ff}}finally{r.bindFramebuffer(36008,i),r.bindFramebuffer(36009,a),n.flushing=!1}}function hf(e){let{framebuffer:t,targetWidth:n,targetHeight:r,topPx:i,leftPx:a,minimap:o}=e,s=o?Math.max(Math.floor(n/4),1):n,c=o?Math.max(Math.floor(r/4),1):r,l=Math.min(s/t.width,c/t.height),u=Math.max(Math.floor(t.width*l),1),d=Math.max(Math.floor(t.height*l),1),f=a,p=Math.max(r-i-d,0);return[f,p,f+u,p+d,d]}function gf(e){return e.userData[df]||={flushing:!1,queuedFramebuffers:[]},e.userData[df]}function _f(e){return`colorAttachments`in e}function vf(e){let t=e.props.framebuffer;return!t||t.handle===null}function yf(e,t){if(!e)return t;let n=Number.parseInt(e,10);return Number.isFinite(n)?n:t}function bf(e,t,n){if(e===t)return!0;if(!n||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(!bf(e[r],t[r],n-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof e==`object`&&typeof t==`object`){let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(let i of r)if(!t.hasOwnProperty(i)||!bf(e[i],t[i],n-1))return!1;return!0}return!1}var xf=class{bufferLayouts;constructor(e){this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return e.attributes?e.attributes?.map(e=>e.attribute):[e.name]}mergeBufferLayouts(e,t){let n=[...e];for(let e of t){let t=n.findIndex(t=>t.name===e.name);t<0?n.push(e):n[t]=e}return n}getBufferIndex(e){let t=this.bufferLayouts.findIndex(t=>t.name===e);return t===-1&&s.warn(`BufferLayout: Missing buffer for "${e}".`)(),t}};function Sf(e,t){let n=1/0;for(let r of e){let e=t[r];e!==void 0&&(n=Math.min(n,e))}return n}function Cf(e,t){let n=Object.fromEntries(e.attributes.map(e=>[e.name,e.location])),r=t.slice();return r.sort((e,t)=>{let r=e.attributes?e.attributes.map(e=>e.attribute):[e.name],i=t.attributes?t.attributes.map(e=>e.attribute):[t.name];return Sf(r,n)-Sf(i,n)}),r}function wf(e,t){if(!e||!t.some(e=>e.bindingLayout?.length))return e;let n={...e,bindings:e.bindings.map(e=>({...e}))};`attributes`in(e||{})&&(n.attributes=e?.attributes||[]);for(let e of t)for(let t of e.bindingLayout||[])for(let e of Ef(t.name)){let r=n.bindings.find(t=>t.name===e);r?.group===0&&(r.group=t.group)}return n}function Tf(e){return!(!e.uniformTypes||Df(e.uniformTypes))}function Ef(e){let t=new Set([e,`${e}Uniforms`]);return e.endsWith(`Uniforms`)||t.add(`${e}Sampler`),[...t]}function Df(e){for(let t in e)return!1;return!0}function Of(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function kf(e){return Array.isArray(e)?e.length===0||typeof e[0]==`number`:!1}function Af(e){return Of(e)||kf(e)}function jf(e){return Af(e)||typeof e==`number`||typeof e==`boolean`}function Mf(e,t={}){let n={bindings:{},uniforms:{}};return Object.keys(e).forEach(r=>{let i=e[r];Object.prototype.hasOwnProperty.call(t,r)||jf(i)?n.uniforms[r]=i:n.bindings[r]=i}),n}var Nf=class{options={disableWarnings:!1};modules;moduleUniforms;moduleBindings;constructor(e,t){Object.assign(this.options,t);let n=wu(Object.values(e).filter(zf));for(let t of n)e[t.name]=t;s.log(1,`Creating ShaderInputs with modules`,Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(let[t,n]of Object.entries(e))n&&(this._addModule(n),n.name&&t!==n.name&&!this.options.disableWarnings&&s.warn(`Module name: ${t} vs ${n.name}`)())}destroy(){}setProps(e){for(let t of Object.keys(e)){let n=t,r=e[n]||{},i=this.modules[n];if(!i)this.options.disableWarnings||s.warn(`Module ${t} not found`)();else{let e=this.moduleUniforms[n],t=this.moduleBindings[n],{uniforms:a,bindings:o}=Mf(i.getUniforms?.(r,e)||r,i.uniformTypes);this.moduleUniforms[n]=Pf(e,a,i.uniformTypes),this.moduleBindings[n]={...t,...o}}}}getModules(){return Object.values(this.modules)}getUniformValues(){return this.moduleUniforms}getBindingValues(){let e={};for(let t of Object.values(this.moduleBindings))Object.assign(e,t);return e}getDebugTable(){let e={};for(let[t,n]of Object.entries(this.moduleUniforms))for(let[r,i]of Object.entries(n))e[`${t}.${r}`]={type:this.modules[t].uniformTypes?.[r],value:String(i)};return e}_addModule(e){let t=e.name;this.moduleUniforms[t]=Pf({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}};function Pf(e={},t={},n={}){let r={...e};for(let[i,a]of Object.entries(t))a!==void 0&&(r[i]=Ff(e[i],a,n[i]));return r}function Ff(e,t,n){if(!n||typeof n==`string`)return If(t);if(Array.isArray(n)){if(Lf(t)||!Array.isArray(t))return If(t);let r=Array.isArray(e)&&!Lf(e)?[...e]:[],i=r.slice();for(let e=0;e<t.length;e++){let a=t[e];a!==void 0&&(i[e]=Ff(r[e],a,n[0]))}return i}if(!Rf(t))return If(t);let r=n,i=Rf(e)?e:{},a={...i};for(let[e,n]of Object.entries(t))n!==void 0&&(a[e]=Ff(i[e],n,r[e]));return a}function If(e){return ArrayBuffer.isView(e)?Array.prototype.slice.call(e):Array.isArray(e)?Lf(e)?e.slice():e.map(e=>e===void 0?void 0:If(e)):Rf(e)?Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t===void 0?void 0:If(t)])):e}function Lf(e){return ArrayBuffer.isView(e)||Array.isArray(e)&&(e.length===0||typeof e[0]==`number`)}function Rf(e){return!!e&&typeof e==`object`&&!Array.isArray(e)&&!ArrayBuffer.isView(e)}function zf(e){return!!e?.dependencies}var Bf={"+X":0,"-X":1,"+Y":2,"-Y":3,"+Z":4,"-Z":5};function Vf(e){return e?Array.isArray(e)?e[0]??null:e:null}function Hf(e){let{dimension:t,data:n}=e;if(!n)return null;switch(t){case`1d`:{let e=Vf(n);if(!e)return null;let{width:t}=Uf(e);return{width:t,height:1}}case`2d`:{let e=Vf(n);return e?Uf(e):null}case`3d`:case`2d-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=Vf(n[0]);return e?Uf(e):null}case`cube`:{let e=Object.keys(n)[0]??null;if(!e)return null;let t=Vf(n[e]);return t?Uf(t):null}case`cube-array`:{if(!Array.isArray(n)||n.length===0)return null;let e=n[0],t=Object.keys(e)[0]??null;if(!t)return null;let r=Vf(e[t]);return r?Uf(r):null}default:return null}}function Uf(e){if(n(e))return x(e);if(typeof e==`object`&&`width`in e&&`height`in e)return{width:e.width,height:e.height};throw Error(`Unsupported mip-level data`)}function Wf(e){return typeof e==`object`&&!!e&&`data`in e&&`width`in e&&`height`in e}function Gf(e){return ArrayBuffer.isView(e)}function Kf(e){let{textureFormat:t,format:n}=e;if(t&&n&&t!==n)throw Error(`Conflicting texture formats "${t}" and "${n}" provided for the same mip level`);return t??n}function qf(e){let t=Bf[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}function Jf(e,t){return 6*e+qf(t)}function Yf(e){throw Error(`setTexture1DData not supported in WebGL.`)}function Xf(e){return Array.isArray(e)?e:[e]}function Zf(e,t,r,i){let a=Xf(t),o=e,s=[];for(let e=0;e<a.length;e++){let t=a[e];if(n(t))s.push({type:`external-image`,image:t,z:o,mipLevel:e});else if(Wf(t))s.push({type:`texture-data`,data:t,textureFormat:Kf(t),z:o,mipLevel:e});else if(Gf(t)&&r)s.push({type:`texture-data`,data:{data:t,width:Math.max(1,r.width>>e),height:Math.max(1,r.height>>e),...i?{format:i}:{}},textureFormat:i,z:o,mipLevel:e});else throw Error(`Unsupported 2D mip-level payload`)}return s}function Qf(e){let t=[];for(let n=0;n<e.length;n++)t.push(...Zf(n,e[n]));return t}function $f(e){let t=[];for(let n=0;n<e.length;n++)t.push(...Zf(n,e[n]));return t}function ep(e){let t=[];for(let[n,r]of Object.entries(e)){let e=qf(n);t.push(...Zf(e,r))}return t}function tp(e){let t=[];return e.forEach((e,n)=>{for(let[r,i]of Object.entries(e)){let e=Jf(n,r);t.push(...Zf(e,i))}}),t}var np=class e{device;id;props;_texture=null;_sampler=null;_view=null;ready;isReady=!1;destroyed=!1;resolveReady=()=>{};rejectReady=()=>{};get texture(){if(!this._texture)throw Error(`Texture not initialized yet`);return this._texture}get sampler(){if(!this._sampler)throw Error(`Sampler not initialized yet`);return this._sampler}get view(){if(!this._view)throw Error(`View not initialized yet`);return this._view}get[Symbol.toStringTag](){return`DynamicTexture`}toString(){let e=this._texture?.width??this.props.width??`?`,t=this._texture?.height??this.props.height??`?`;return`DynamicTexture:"${this.id}":${e}x${t}px:(${this.isReady?`ready`:`loading...`})`}constructor(t,n){this.device=t;let r=af(`dynamic-texture`),i=n;this.props={...e.defaultProps,id:r,...n,data:null},this.id=this.props.id,this.ready=new Promise((e,t)=>{this.resolveReady=e,this.rejectReady=t}),this.initAsync(i)}async initAsync(e){try{let t=await this._loadAllData(e);this._checkNotDestroyed();let n=t.data?rp({...t,width:e.width,height:e.height,format:e.format}):[],r=`format`in e&&e.format!==void 0,i=`usage`in e&&e.usage!==void 0,a=this.props.width&&this.props.height?{width:this.props.width,height:this.props.height}:Hf(t)||{width:this.props.width||1,height:this.props.height||1};if(!a||a.width<=0||a.height<=0)throw Error(`${this} size could not be determined or was zero`);let o=ip(this.device,n,a,{format:r?e.format:void 0}),c=o.format??this.props.format,l={...this.props,...a,format:c,mipLevels:1,data:void 0};this.device.isTextureFormatCompressed(c)&&!i&&(l.usage=E.SAMPLE|E.COPY_DST);let u=this.props.mipmaps&&!o.hasExplicitMipChain&&!this.device.isTextureFormatCompressed(c);if(this.device.type===`webgpu`&&u){let e=this.props.dimension===`3d`?E.SAMPLE|E.STORAGE|E.COPY_DST|E.COPY_SRC:E.SAMPLE|E.RENDER|E.COPY_DST|E.COPY_SRC;l.usage|=e}let d=this.device.getMipLevelCount(l.width,l.height),f=o.hasExplicitMipChain?o.mipLevels:this.props.mipLevels===`auto`?d:Math.max(1,Math.min(d,this.props.mipLevels??1)),p={...l,mipLevels:f};this._texture=this.device.createTexture(p),this._sampler=this.texture.sampler,this._view=this.texture.view,o.subresources.length&&this._setTextureSubresources(o.subresources),this.props.mipmaps&&!o.hasExplicitMipChain&&!u&&s.warn(`${this} skipping auto-generated mipmaps for compressed texture format`)(),u&&this.generateMipmaps(),this.isReady=!0,this.resolveReady(this.texture),s.info(0,`${this} created`)()}catch(e){let t=e instanceof Error?e:Error(String(e));this.rejectReady(t)}}destroy(){this._texture&&(this._texture.destroy(),this._texture=null,this._sampler=null,this._view=null),this.destroyed=!0}generateMipmaps(){this.device.type===`webgl`?this.texture.generateMipmapsWebGL():this.device.type===`webgpu`?this.device.generateMipmapsWebGPU(this.texture):s.warn(`${this} mipmaps not supported on ${this.device.type}`)}setSampler(e={}){this._checkReady();let t=e instanceof p?e:this.device.createSampler(e);this.texture.setSampler(t),this._sampler=t}async readBuffer(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=this.device.createBuffer({byteLength:i.byteLength,usage:u.COPY_DST|u.MAP_READ});this.texture.readBuffer({...e,width:t,height:n,depthOrArrayLayers:r},a);let o=this.device.createFence();return await o.signaled,o.destroy(),a}async readAsync(e={}){this.isReady||await this.ready;let t=e.width??this.texture.width,n=e.height??this.texture.height,r=e.depthOrArrayLayers??this.texture.depth,i=this.texture.computeMemoryLayout({width:t,height:n,depthOrArrayLayers:r}),a=await this.readBuffer(e),o=await a.readAsync(0,i.byteLength);return a.destroy(),o.buffer}resize(e){if(this._checkReady(),e.width===this.texture.width&&e.height===this.texture.height)return!1;let t=this.texture;return this._texture=t.clone(e),this._sampler=this.texture.sampler,this._view=this.texture.view,t.destroy(),s.info(`${this} resized`),!0}getCubeFaceIndex(e){let t=Bf[e];if(t===void 0)throw Error(`Invalid cube face: ${e}`);return t}getCubeArrayFaceIndex(e,t){return 6*e+this.getCubeFaceIndex(t)}setTexture1DData(e){if(this._checkReady(),this.texture.props.dimension!==`1d`)throw Error(`${this} is not 1d`);let t=Yf(e);this._setTextureSubresources(t)}setTexture2DData(e,t=0){if(this._checkReady(),this.texture.props.dimension!==`2d`)throw Error(`${this} is not 2d`);let n=Zf(t,e);this._setTextureSubresources(n)}setTexture3DData(e){if(this.texture.props.dimension!==`3d`)throw Error(`${this} is not 3d`);let t=Qf(e);this._setTextureSubresources(t)}setTextureArrayData(e){if(this.texture.props.dimension!==`2d-array`)throw Error(`${this} is not 2d-array`);let t=$f(e);this._setTextureSubresources(t)}setTextureCubeData(e){if(this.texture.props.dimension!==`cube`)throw Error(`${this} is not cube`);let t=ep(e);this._setTextureSubresources(t)}setTextureCubeArrayData(e){if(this.texture.props.dimension!==`cube-array`)throw Error(`${this} is not cube-array`);let t=tp(e);this._setTextureSubresources(t)}_setTextureSubresources(e){for(let t of e){let{z:e,mipLevel:n}=t;switch(t.type){case`external-image`:let{image:r,flipY:i}=t;this.texture.copyExternalImage({image:r,z:e,mipLevel:n,flipY:i});break;case`texture-data`:let{data:a,textureFormat:o}=t;if(o&&o!==this.texture.format)throw Error(`${this} mip level ${n} uses format "${o}" but texture format is "${this.texture.format}"`);this.texture.writeData(a.data,{x:0,y:0,z:e,width:a.width,height:a.height,depthOrArrayLayers:1,mipLevel:n});break;default:throw Error(`Unsupported 2D mip-level payload`)}}}async _loadAllData(e){let t=await cp(e.data);return{dimension:e.dimension??`2d`,data:t??null}}_checkNotDestroyed(){this.destroyed&&s.warn(`${this} already destroyed`)}_checkReady(){this.isReady||s.warn(`${this} Cannot perform this operation before ready`)}static defaultProps={...E.defaultProps,dimension:`2d`,data:null,mipmaps:!1}};function rp(e){if(!e.data)return[];let t=e.width&&e.height?{width:e.width,height:e.height}:void 0,n=`format`in e?e.format:void 0;switch(e.dimension){case`1d`:return Yf(e.data);case`2d`:return Zf(0,e.data,t,n);case`3d`:return Qf(e.data);case`2d-array`:return $f(e.data);case`cube`:return ep(e.data);case`cube-array`:return tp(e.data);default:throw Error(`Unhandled dimension ${e.dimension}`)}}function ip(e,t,n,r){if(t.length===0)return{subresources:t,mipLevels:1,format:r.format,hasExplicitMipChain:!1};let i=new Map;for(let e of t){let t=i.get(e.z)??[];t.push(e),i.set(e.z,t)}let a=t.some(e=>e.mipLevel>0),o=r.format,s=1/0,c=[];for(let[t,r]of i){let i=[...r].sort((e,t)=>e.mipLevel-t.mipLevel),a=i[0];if(!a||a.mipLevel!==0)throw Error(`DynamicTexture: slice ${t} is missing mip level 0`);let l=op(e,a);if(l.width!==n.width||l.height!==n.height)throw Error(`DynamicTexture: slice ${t} base level dimensions ${l.width}x${l.height} do not match expected ${n.width}x${n.height}`);let u=ap(a);if(u){if(o&&o!==u)throw Error(`DynamicTexture: slice ${t} base level format "${u}" does not match texture format "${o}"`);o=u}let d=o&&e.isTextureFormatCompressed(o)?sp(e,l.width,l.height,o):e.getMipLevelCount(l.width,l.height),f=0;for(let t=0;t<i.length;t++){let n=i[t];if(!n||n.mipLevel!==t||t>=d)break;let r=op(e,n),a=Math.max(1,l.width>>t),s=Math.max(1,l.height>>t);if(r.width!==a||r.height!==s)break;let u=ap(n);if(u&&(o||=u,u!==o))break;f++,c.push(n)}s=Math.min(s,f)}let l=Number.isFinite(s)?Math.max(1,s):1;return{subresources:c.filter(e=>e.mipLevel<l),mipLevels:l,format:o,hasExplicitMipChain:a}}function ap(e){if(e.type===`texture-data`)return e.textureFormat??Kf(e.data)}function op(e,t){switch(t.type){case`external-image`:return e.getExternalImageSize(t.image);case`texture-data`:return{width:t.data.width,height:t.data.height};default:throw Error(`Unsupported texture subresource`)}}function sp(e,t,n,r){let{blockWidth:i=1,blockHeight:a=1}=e.getTextureFormatInfo(r),o=1;for(let e=1;;e++){let r=Math.max(1,t>>e),s=Math.max(1,n>>e);if(r<i||s<a)break;o++}return o}async function cp(e){if(e=await e,Array.isArray(e))return await Promise.all(e.map(cp));if(e&&typeof e==`object`&&e.constructor===Object){let t=e,n=await Promise.all(Object.values(t).map(cp)),r=Object.keys(t),i={};for(let e=0;e<r.length;e++)i[r[e]]=n[e];return i}return e}var lp=2,up=1e4,dp=`render pipeline initialization failed`,G=class e{static defaultProps={...te.defaultProps,source:void 0,vs:null,fs:null,id:`unnamed`,handle:void 0,userData:{},defines:{},modules:[],geometry:null,indexBuffer:null,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:nf.getDefaultShaderAssembler(),debugShaders:void 0,disableWarnings:void 0};device;id;source;vs;fs;pipelineFactory;shaderFactory;userData={};parameters;topology;bufferLayout;isInstanced=void 0;instanceCount=0;vertexCount;indexBuffer=null;bufferAttributes={};constantAttributes={};bindings={};vertexArray;transformFeedback=null;pipeline;shaderInputs;material=null;_uniformStore;_attributeInfos={};_gpuGeometry=null;props;_pipelineNeedsUpdate=`newly created`;_needsRedraw=`initializing`;_destroyed=!1;_lastDrawTimestamp=-1;_bindingTable=[];get[Symbol.toStringTag](){return`Model`}toString(){return`Model(${this.id})`}constructor(t,n){this.props={...e.defaultProps,...n},n=this.props,this.id=n.id||af(`model`),this.device=t,Object.assign(this.userData,n.userData),this.material=n.material||null;let r=Object.fromEntries(this.props.modules?.map(e=>[e.name,e])||[]),i=n.shaderInputs||new Nf(r,{disableWarnings:this.props.disableWarnings});this.setShaderInputs(i);let a=fp(t),o=(this.props.modules?.length>0?this.props.modules:this.shaderInputs?.getModules())||[];if(this.props.shaderLayout=wf(this.props.shaderLayout,o)||null,this.device.type===`webgpu`&&this.props.source){let{source:e,getUniforms:n,bindingTable:r}=this.props.shaderAssembler.assembleWGSLShader({platformInfo:a,...this.props,modules:o});this.source=e,this._getModuleUniforms=n,this._bindingTable=r;let i=t.getShaderLayout?.(this.source);this.props.shaderLayout=wf(this.props.shaderLayout||i||null,o)||null}else{let{vs:e,fs:t,getUniforms:n}=this.props.shaderAssembler.assembleGLSLShaderPair({platformInfo:a,...this.props,modules:o});this.vs=e,this.fs=t,this._getModuleUniforms=n,this._bindingTable=[]}this.vertexCount=this.props.vertexCount,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,n.geometry&&this.setGeometry(n.geometry),this.pipelineFactory=n.pipelineFactory||me.getDefaultPipelineFactory(this.device),this.shaderFactory=n.shaderFactory||he.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=t.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry),`isInstanced`in n&&(this.isInstanced=n.isInstanced),n.instanceCount&&this.setInstanceCount(n.instanceCount),n.vertexCount&&this.setVertexCount(n.vertexCount),n.indexBuffer&&this.setIndexBuffer(n.indexBuffer),n.attributes&&this.setAttributes(n.attributes),n.constantAttributes&&this.setConstantAttributes(n.constantAttributes),n.bindings&&this.setBindings(n.bindings),n.transformFeedback&&(this.transformFeedback=n.transformFeedback)}destroy(){this._destroyed||=(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs),this._uniformStore.destroy(),this._gpuGeometry?.destroy(),!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw(`contents of bound textures or buffers updated`);let e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||=e}getBindingDebugTable(){return this._bindingTable}predraw(){this.updateShaderInputs(),this.pipeline=this._updatePipeline()}draw(e){let t=this._areBindingsLoading();if(t)return s.info(lp,`>>> DRAWING ABORTED ${this.id}: ${t} not loaded`)(),!1;try{e.pushDebugGroup(`${this}.predraw(${e})`),this.predraw()}finally{e.popDebugGroup()}let n,r=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),r=this.pipeline.isErrored)s.info(lp,`>>> DRAWING ABORTED ${this.id}: ${dp}`)(),n=!1;else{let t=this._getBindings(),r=this._getBindGroups(),{indexBuffer:i}=this.vertexArray,a=i?i.byteLength/(i.indexType===`uint32`?4:2):void 0;n=this.pipeline.draw({renderPass:e,vertexArray:this.vertexArray,isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.instanceCount,indexCount:a,transformFeedback:this.transformFeedback||void 0,bindings:t,bindGroups:r,_bindGroupCacheKeys:this._getBindGroupCacheKeys(),uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),n?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):this._needsRedraw=r?dp:`waiting for resource initialization`,n}setGeometry(e){this._gpuGeometry?.destroy();let t=e&&sf(this.device,e);if(t){this.setTopology(t.topology||`triangle-list`);let e=new xf(this.bufferLayout);this.bufferLayout=e.mergeBufferLayouts(t.bufferLayout,this.bufferLayout),this.vertexArray&&this._setGeometryAttributes(t)}this._gpuGeometry=t}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate(`topology`))}setBufferLayout(e){let t=new xf(this.bufferLayout);this.bufferLayout=this._gpuGeometry?t.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e,this._setPipelineNeedsUpdate(`bufferLayout`),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry)}setParameters(e){bf(e,this.parameters,2)||(this.parameters=e,this._setPipelineNeedsUpdate(`parameters`))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw(`instanceCount`)}setVertexCount(e){this.vertexCount=e,this.setNeedsRedraw(`vertexCount`)}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new j(this.device,this.shaderInputs.modules);for(let[e,t]of Object.entries(this.shaderInputs.modules))if(Tf(t)&&!this.material?.ownsModule(e)){let t=this._uniformStore.getManagedUniformBuffer(e);this.bindings[`${e}Uniforms`]=t}this.setNeedsRedraw(`shaderInputs`)}setMaterial(e){this.material=e,this.setNeedsRedraw(`material`)}updateShaderInputs(){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues()),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw(`shaderInputs`)}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw(`bindings`)}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw(`transformFeedback`)}setIndexBuffer(e){this.vertexArray.setIndexBuffer(e),this.setNeedsRedraw(`indexBuffer`)}setAttributes(e,t){let n=t?.disableWarnings??this.props.disableWarnings;e.indices&&s.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=Cf(this.pipeline.shaderLayout,this.bufferLayout);let r=new xf(this.bufferLayout);for(let[t,i]of Object.entries(e)){let e=r.getBufferLayout(t);if(!e){n||s.warn(`Model(${this.id}): Missing layout for buffer "${t}".`)();continue}let a=r.getAttributeNamesForBuffer(e),o=!1;for(let e of a){let t=this._attributeInfos[e];if(t){let e=this.device.type===`webgpu`?r.getBufferIndex(t.bufferName):t.location;this.vertexArray.setBuffer(e,i),o=!0}}!o&&!n&&s.warn(`Model(${this.id}): Ignoring buffer "${i.id}" for unknown attribute "${t}"`)()}this.setNeedsRedraw(`attributes`)}setConstantAttributes(e,t){for(let[n,r]of Object.entries(e)){let e=this._attributeInfos[n];e?this.vertexArray.setConstantWebGL(e.location,r):(t?.disableWarnings??this.props.disableWarnings)||s.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${n}"`)()}this.setNeedsRedraw(`constants`)}_areBindingsLoading(){for(let e of Object.values(this.bindings))if(e instanceof np&&!e.isReady)return e.id;for(let e of Object.values(this.material?.bindings||{}))if(e instanceof np&&!e.isReady)return e.id;return!1}_getBindings(){let e={};for(let[t,n]of Object.entries(this.bindings))n instanceof np?n.isReady&&(e[t]=n.texture):e[t]=n;return e}_getBindGroups(){let e=this.pipeline?.shaderLayout||this.props.shaderLayout||{bindings:[]},t=e.bindings.length?_(e,this._getBindings()):{0:this._getBindings()};if(!this.material)return t;for(let[e,n]of Object.entries(this.material.getBindingsByGroup())){let r=Number(e);t[r]={...t[r]||{},...n}}return t}_getBindGroupCacheKeys(){let e=this.material?.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){let e=0;for(let t of Object.values(this.bindings))t instanceof r?e=Math.max(e,t.texture.updateTimestamp):t instanceof u||t instanceof E?e=Math.max(e,t.updateTimestamp):t instanceof np?e=t.texture?Math.max(e,t.texture.updateTimestamp):1/0:t instanceof p||(e=Math.max(e,t.buffer.updateTimestamp));return Math.max(e,this.material?.getBindingsUpdateTimestamp()||0)}_setGeometryAttributes(e){let t={...e.attributes};for(let[e]of Object.entries(t))!this.pipeline.shaderLayout.attributes.find(t=>t.name===e)&&e!==`positions`&&delete t[e];this.vertexCount=e.vertexCount,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(t,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw(`geometry attributes`)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||=e,this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,t=null;this.pipeline&&(s.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,t=this.pipeline.fs),this._pipelineNeedsUpdate=!1;let n=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:`vertex`,source:this.source||this.vs,debugShaders:this.props.debugShaders}),r=null;this.source?r=n:this.fs&&(r=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:`fragment`,source:this.source||this.fs,debugShaders:this.props.debugShaders})),this.pipeline=this.pipelineFactory.createRenderPipeline({...this.props,bindings:void 0,bufferLayout:this.bufferLayout,topology:this.topology,parameters:this.parameters,bindGroups:this._getBindGroups(),vs:n,fs:r}),this._attributeInfos=y(this.pipeline.shaderLayout,this.bufferLayout),e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}return this.pipeline}_lastLogTime=0;_logOpen=!1;_logDrawCallStart(){let e=s.level>3?0:up;s.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,s.group(lp,`>>> DRAWING MODEL ${this.id}`,{collapsed:s.level<=2})())}_logDrawCallEnd(){if(this._logOpen){let e=uf(this.pipeline.shaderLayout,this.id);s.table(lp,e)();let t=this.shaderInputs.getDebugTable();s.table(lp,t)();let n=this._getAttributeDebugTable();s.table(lp,this._attributeInfos)(),s.table(lp,n)(),s.groupEnd(lp)(),this._logOpen=!1}}_drawCount=0;_logFramebuffer(e){let t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;let n=e.props.framebuffer;pf(e,n,{id:n?.id||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){let e={};for(let[t,n]of Object.entries(this._attributeInfos)){let r=this.vertexArray.attributes[n.location];e[n.location]={name:t,type:n.shaderType,values:r?this._getBufferOrConstantValues(r,n.bufferDataType):`null`}}if(this.vertexArray.indexBuffer){let{indexBuffer:t}=this.vertexArray,n=t.indexType===`uint32`?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:`indices`,type:t.indexType,values:n.toString()}}return e}_getBufferOrConstantValues(e,t){let n=l.getTypedArrayConstructor(t);return(e instanceof u?new n(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;let t={};for(let[n,r]of Object.entries(e))this.material.ownsBinding(n)||(t[n]=r);return t}};function fp(e){return{type:e.type,shaderLanguage:e.info.shadingLanguage,shaderLanguageVersion:e.info.shadingLanguageVersion,gpu:e.info.gpu,features:e.features}}function pp(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function mp(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function hp(e){let t,n,r;e.length===2?(t=e===pp||e===mp?e:gp,n=e,r=e):(t=pp,n=(t,n)=>pp(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}function a(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}function o(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o}return{left:i,center:o,right:a}}function gp(){return 0}function _p(e){return e===null?NaN:+e}var vp=hp(pp),yp=vp.right;vp.left,hp(_p).center,Array.prototype.slice;var bp=Math.sqrt(50),xp=Math.sqrt(10),Sp=Math.sqrt(2);function Cp(e,t,n){let r=(t-e)/Math.max(0,n),i=Math.floor(Math.log10(r)),a=r/10**i,o=a>=bp?10:a>=xp?5:a>=Sp?2:1,s,c,l;return i<0?(l=10**-i/o,s=Math.round(e*l),c=Math.round(t*l),s/l<e&&++s,c/l>t&&--c,l=-l):(l=10**i*o,s=Math.round(e/l),c=Math.round(t/l),s*l<e&&++s,c*l>t&&--c),c<s&&.5<=n&&n<2?Cp(e,t,n*2):[s,c,l]}function wp(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];let r=t<e,[i,a,o]=r?Cp(t,e,n):Cp(e,t,n);if(!(a>=i))return[];let s=a-i+1,c=Array(s);if(r){if(o<0)for(let e=0;e<s;++e)c[e]=(a-e)/-o;else for(let e=0;e<s;++e)c[e]=(a-e)*o}else if(o<0)for(let e=0;e<s;++e)c[e]=(i+e)/-o;else for(let e=0;e<s;++e)c[e]=(i+e)*o;return c}function Tp(e,t,n){return t=+t,e=+e,n=+n,Cp(e,t,n)[2]}function Ep(e,t,n){t=+t,e=+e,n=+n;let r=t<e,i=r?Tp(t,e,n):Tp(e,t,n);return(r?-1:1)*(i<0?1/-i:i)}function Dp(e,t,n){e=+e,t=+t,n=(i=arguments.length)<2?(t=e,e=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((t-e)/n))|0,a=Array(i);++r<i;)a[r]=e+r*n;return a}function Op(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString(`en`).replace(/,/g,``):e.toString(10)}function kp(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf(`e`),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Ap(e){return e=kp(Math.abs(e)),e?e[1]:NaN}function jp(e,t){return function(n,r){for(var i=n.length,a=[],o=0,s=e[0],c=0;i>0&&s>0&&(c+s+1>r&&(s=Math.max(1,r-c)),a.push(n.substring(i-=s,i+s)),!((c+=s+1)>r));)s=e[o=(o+1)%e.length];return a.reverse().join(t)}}function Mp(e){return function(t){return t.replace(/[0-9]/g,function(t){return e[+t]})}}var Np=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Pp(e){if(!(t=Np.exec(e)))throw Error(`invalid format: `+e);var t;return new Fp({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Pp.prototype=Fp.prototype;function Fp(e){this.fill=e.fill===void 0?` `:e.fill+``,this.align=e.align===void 0?`>`:e.align+``,this.sign=e.sign===void 0?`-`:e.sign+``,this.symbol=e.symbol===void 0?``:e.symbol+``,this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?``:e.type+``}Fp.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?`0`:``)+(this.width===void 0?``:Math.max(1,this.width|0))+(this.comma?`,`:``)+(this.precision===void 0?``:`.`+Math.max(0,this.precision|0))+(this.trim?`~`:``)+this.type};function Ip(e){e:for(var t=e.length,n=1,r=-1,i;n<t;++n)switch(e[n]){case`.`:r=i=n;break;case`0`:r===0&&(r=n),i=n;break;default:if(!+e[n])break e;r>0&&(r=0)}return r>0?e.slice(0,r)+e.slice(i+1):e}var Lp;function Rp(e,t){var n=kp(e,t);if(!n)return Lp=void 0,e.toPrecision(t);var r=n[0],i=n[1],a=i-(Lp=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,o=r.length;return a===o?r:a>o?r+Array(a-o+1).join(`0`):a>0?r.slice(0,a)+`.`+r.slice(a):`0.`+Array(1-a).join(`0`)+kp(e,Math.max(0,t+a-1))[0]}function zp(e,t){var n=kp(e,t);if(!n)return e+``;var r=n[0],i=n[1];return i<0?`0.`+Array(-i).join(`0`)+r:r.length>i+1?r.slice(0,i+1)+`.`+r.slice(i+1):r+Array(i-r.length+2).join(`0`)}var Bp={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+``,d:Op,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>zp(e*100,t),r:zp,s:Rp,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function Vp(e){return e}var Hp=Array.prototype.map,Up=[`y`,`z`,`a`,`f`,`p`,`n`,`µ`,`m`,``,`k`,`M`,`G`,`T`,`P`,`E`,`Z`,`Y`];function Wp(e){var t=e.grouping===void 0||e.thousands===void 0?Vp:jp(Hp.call(e.grouping,Number),e.thousands+``),n=e.currency===void 0?``:e.currency[0]+``,r=e.currency===void 0?``:e.currency[1]+``,i=e.decimal===void 0?`.`:e.decimal+``,a=e.numerals===void 0?Vp:Mp(Hp.call(e.numerals,String)),o=e.percent===void 0?`%`:e.percent+``,s=e.minus===void 0?`−`:e.minus+``,c=e.nan===void 0?`NaN`:e.nan+``;function l(e,l){e=Pp(e);var u=e.fill,d=e.align,f=e.sign,p=e.symbol,m=e.zero,h=e.width,g=e.comma,_=e.precision,v=e.trim,y=e.type;y===`n`?(g=!0,y=`g`):Bp[y]||(_===void 0&&(_=12),v=!0,y=`g`),(m||u===`0`&&d===`=`)&&(m=!0,u=`0`,d=`=`);var b=(l&&l.prefix!==void 0?l.prefix:``)+(p===`$`?n:p===`#`&&/[boxX]/.test(y)?`0`+y.toLowerCase():``),x=(p===`$`?r:/[%p]/.test(y)?o:``)+(l&&l.suffix!==void 0?l.suffix:``),S=Bp[y],ee=/[defgprs%]/.test(y);_=_===void 0?6:/[gprs]/.test(y)?Math.max(1,Math.min(21,_)):Math.max(0,Math.min(20,_));function C(e){var n=b,r=x,o,l,p;if(y===`c`)r=S(e)+r,e=``;else{e=+e;var C=e<0||1/e<0;if(e=isNaN(e)?c:S(Math.abs(e),_),v&&(e=Ip(e)),C&&+e==0&&f!==`+`&&(C=!1),n=(C?f===`(`?f:s:f===`-`||f===`(`?``:f)+n,r=(y===`s`&&!isNaN(e)&&Lp!==void 0?Up[8+Lp/3]:``)+r+(C&&f===`(`?`)`:``),ee){for(o=-1,l=e.length;++o<l;)if(p=e.charCodeAt(o),48>p||p>57){r=(p===46?i+e.slice(o+1):e.slice(o))+r,e=e.slice(0,o);break}}}g&&!m&&(e=t(e,1/0));var w=n.length+e.length+r.length,T=w<h?Array(h-w+1).join(u):``;switch(g&&m&&(e=t(T+e,T.length?h-r.length:1/0),T=``),d){case`<`:e=n+e+r+T;break;case`=`:e=n+T+e+r;break;case`^`:e=T.slice(0,w=T.length>>1)+n+e+r+T.slice(w);break;default:e=T+n+e+r}return a(e)}return C.toString=function(){return e+``},C}function u(e,t){var n=Math.max(-8,Math.min(8,Math.floor(Ap(t)/3)))*3,r=10**-n,i=l((e=Pp(e),e.type=`f`,e),{suffix:Up[8+n/3]});return function(e){return i(r*e)}}return{format:l,formatPrefix:u}}var Gp,Kp,qp;Jp({thousands:`,`,grouping:[3],currency:[`$`,``]});function Jp(e){return Gp=Wp(e),Kp=Gp.format,qp=Gp.formatPrefix,Gp}function Yp(e){return Math.max(0,-Ap(Math.abs(e)))}function Xp(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Ap(t)/3)))*3-Ap(Math.abs(e)))}function Zp(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Ap(t)-Ap(e))+1}function Qp(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e)}return this}function $p(e){return function(){return e}}function em(e){return+e}var tm=[0,1];function nm(e){return e}function rm(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:$p(isNaN(t)?NaN:.5)}function im(e,t){var n;return e>t&&(n=e,e=t,t=n),function(n){return Math.max(e,Math.min(t,n))}}function am(e,t,n){var r=e[0],i=e[1],a=t[0],o=t[1];return i<r?(r=rm(i,r),a=n(o,a)):(r=rm(r,i),a=n(a,o)),function(e){return a(r(e))}}function om(e,t,n){var r=Math.min(e.length,t.length)-1,i=Array(r),a=Array(r),o=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++o<r;)i[o]=rm(e[o],e[o+1]),a[o]=n(t[o],t[o+1]);return function(t){var n=yp(e,t,1,r)-1;return a[n](i[n](t))}}function sm(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function cm(){var e=tm,t=tm,n=ta,r,i,a,o=nm,s,c,l;function u(){var n=Math.min(e.length,t.length);return o!==nm&&(o=im(e[0],e[n-1])),s=n>2?om:am,c=l=null,d}function d(i){return i==null||isNaN(i=+i)?a:(c||=s(e.map(r),t,n))(r(o(i)))}return d.invert=function(n){return o(i((l||=s(t,e.map(r),Ji))(n)))},d.domain=function(t){return arguments.length?(e=Array.from(t,em),u()):e.slice()},d.range=function(e){return arguments.length?(t=Array.from(e),u()):t.slice()},d.rangeRound=function(e){return t=Array.from(e),n=na,u()},d.clamp=function(e){return arguments.length?(o=e?!0:nm,u()):o!==nm},d.interpolate=function(e){return arguments.length?(n=e,u()):n},d.unknown=function(e){return arguments.length?(a=e,d):a},function(e,t){return r=e,i=t,u()}}function lm(e,t,n,r){var i=Ep(e,t,n),a;switch(r=Pp(r??`,f`),r.type){case`s`:var o=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(a=Xp(i,o))&&(r.precision=a),qp(r,o);case``:case`e`:case`g`:case`p`:case`r`:r.precision==null&&!isNaN(a=Zp(i,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=a-(r.type===`e`));break;case`f`:case`%`:r.precision==null&&!isNaN(a=Yp(i))&&(r.precision=a-(r.type===`%`)*2)}return Kp(r)}function um(e){var t=e.domain;return e.ticks=function(e){var n=t();return wp(n[0],n[n.length-1],e??10)},e.tickFormat=function(e,n){var r=t();return lm(r[0],r[r.length-1],e??10,n)},e.nice=function(n){n??=10;var r=t(),i=0,a=r.length-1,o=r[i],s=r[a],c,l,u=10;for(s<o&&(l=o,o=s,s=l,l=i,i=a,a=l);u-->0;){if(l=Tp(o,s,n),l===c)return r[i]=o,r[a]=s,t(r);if(l>0)o=Math.floor(o/l)*l,s=Math.ceil(s/l)*l;else if(l<0)o=Math.ceil(o*l)/l,s=Math.floor(s*l)/l;else break;c=l}return e},e}function dm(e){return function(t){return t<0?-((-t)**+e):t**+e}}function fm(e){return e<0?-Math.sqrt(-e):Math.sqrt(e)}function pm(e){return e<0?-e*e:e*e}function mm(e){var t=e(nm,nm),n=1;function r(){return n===1?e(nm,nm):n===.5?e(fm,pm):e(dm(n),dm(1/n))}return t.exponent=function(e){return arguments.length?(n=+e,r()):n},um(t)}function hm(){var e=mm(cm());return e.copy=function(){return sm(e,hm()).exponent(e.exponent())},Qp.apply(e,arguments),e}var gm=.001,_m=64,vm=2**21,ym=1,bm=1e3,xm=8,Sm=4,Cm=2,wm=class{constructor(){this.pointsTextureSize=0,this.linksTextureSize=0,this.alpha=1,this.transform=wl(),this.screenSize=[0,0],this.mousePosition=[0,0],this.screenMousePosition=[0,0],this.searchArea=[[0,0],[0,0]],this.isSimulationRunning=!1,this.simulationProgress=0,this.maxPointSize=_m,this.hoveredPoint=void 0,this.focusedPoint=void 0,this.draggingPointIndex=void 0,this.hoveredLinkIndex=void 0,this.hostHoveredPointIndex=void 0,this.hostHoveredLinkIndex=void 0,this.worldOrigin=[J.spaceSize/2,J.spaceSize/2],this.isSpaceKeyPressed=!1,this.webglMaxTextureSize=16384,this.hoveredPointRingColor=[1,1,1,Hm],this.focusedPointRingColor=[1,1,1,Um],this.outlinedPointRingColor=[1,1,1,1],this.outlinedPointRingShade=2,this.pointDefaultStrokeShade=0,this.pointDefaultStrokeRgba=void 0,this.hoveredLinkColor=[-1,-1,-1,-1],this.greyoutPointColor=[-1,-1,-1,-1],this.isDarkenGreyout=!1,this.isLinkHoveringEnabled=!1,this.alphaTarget=0,this.random=new ru,this._referenceLength=J.spaceSize,this._backgroundColor=[0,0,0,0],this.alphaDecay=e=>1-gm**(1/e)}get referenceLength(){return this._referenceLength}get stepGuard(){return this._referenceLength}get kickSpan(){return 2*this._referenceLength}get infiniteInputEdge(){return this._referenceLength}get backgroundColor(){return this._backgroundColor}get transformationMatrix4x4(){let e=this.transform;if(e.length!==9)throw Error(`Transform must be a 9-element array (3x3 matrix), got ${e.length} elements`);return[e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1]}set backgroundColor(e){this._backgroundColor=e;let t=Dm(e[0],e[1],e[2]);if(this.div){let n=t>.65?`black`:`white`;this.div.style.setProperty(`--cosmosgl-attribution-color`,n),this.div.style.setProperty(`--cosmosgl-error-message-color`,n),this.div.style.backgroundColor=`rgba(${e[0]*255}, ${e[1]*255}, ${e[2]*255}, ${e[3]})`}this.isDarkenGreyout=t<.65}addRandomSeed(e){this.random=this.random.clone(e)}getRandomFloat(e,t){return this.random.float(e,t)}adjustSpaceSize(e){(e<=0||!isFinite(e))&&(console.error(`Invalid spaceSize value: ${e}. Using default value of ${J.spaceSize}`),e=J.spaceSize),e<2&&(console.warn(`spaceSize (${e}) is too small. Using minimum value of 2`),e=2),e!==J.spaceSize&&console.warn(`spaceSize (${e}) is deprecated and goes away in the next major. It bounds nothing: it places the world origin, where gravity pulls, at spaceSize / 2, and scales the initial rescale and a few step guards. Leave it at the default (${J.spaceSize}); a layout saved around another origin will need shifting when the key goes.`),e>vm&&console.warn(`spaceSize (${e}) puts the world origin at ${e/2}, where float32 positions are too coarse for the simulation; keep spaceSize at most ${vm}`),this._referenceLength=e,this.worldOrigin=[e/2,e/2]}setWebGLMaxTextureSize(e){this.webglMaxTextureSize=e}updateScreenSize(e,t){this.screenSize=[e,t]}scaleX(e){return e-this.worldOrigin[0]+this.screenSize[0]/2}scaleY(e){return this.worldOrigin[1]-e+this.screenSize[1]/2}setHoveredPointRingColor(e){let t=Em(e);this.hoveredPointRingColor[0]=t[0],this.hoveredPointRingColor[1]=t[1],this.hoveredPointRingColor[2]=t[2]}setFocusedPointRingColor(e){let t=Em(e);this.focusedPointRingColor[0]=t[0],this.focusedPointRingColor[1]=t[1],this.focusedPointRingColor[2]=t[2]}setOutlinedPointRingColor(e){if(this.outlinedPointRingShade=e===`auto`?0:e===`darken`?-1:e===`lighten`?1:2,this.outlinedPointRingShade!==2)return;let t=Em(e);this.outlinedPointRingColor[0]=t[0],this.outlinedPointRingColor[1]=t[1],this.outlinedPointRingColor[2]=t[2],this.outlinedPointRingColor[3]=t[3]}setPointDefaultStrokeColor(e){e===`auto`||e===`darken`||e===`lighten`?(this.pointDefaultStrokeShade=e===`auto`?0:e===`darken`?-1:1,this.pointDefaultStrokeRgba=void 0):(this.pointDefaultStrokeShade=2,this.pointDefaultStrokeRgba=Em(e))}setGreyoutPointColor(e){if(e===void 0){this.greyoutPointColor=[-1,-1,-1,-1];return}let t=Em(e);this.greyoutPointColor[0]=t[0],this.greyoutPointColor[1]=t[1],this.greyoutPointColor[2]=t[2],this.greyoutPointColor[3]=t[3]}updateLinkHoveringEnabled(e){this.isLinkHoveringEnabled=!!(e.onLinkClick||e.onLinkContextMenu||e.onLinkMouseOver||e.onLinkMouseOut),this.isLinkHoveringEnabled||(this.hoveredLinkIndex=void 0)}setHoveredLinkColor(e){if(e===void 0){this.hoveredLinkColor=[-1,-1,-1,-1];return}let t=Em(e);this.hoveredLinkColor[0]=t[0],this.hoveredLinkColor[1]=t[1],this.hoveredLinkColor[2]=t[2],this.hoveredLinkColor[3]=t[3]}setFocusedPoint(e){this.focusedPoint=e===void 0?void 0:{index:e}}addAlpha(e){return(this.alphaTarget-this.alpha)*this.alphaDecay(e)}},Tm=e=>Array.isArray(e);function Em(e){let t;if(Tm(e))t=e;else{let n=Vr(e),r=n?.rgb();t=[(r?.r??0)/255,(r?.g??0)/255,(r?.b??0)/255,n?.opacity??1]}return t}function Dm(e,t,n){return .2126*e+.7152*t+.0722*n}function Om(e,t,n=0,r=0,i,a){return e.readPixelsToArrayWebGL(t,{sourceX:n,sourceY:r,sourceWidth:i,sourceHeight:a})}function km(){let e=new Uint32Array(2);return crypto.getRandomValues(e),Array.from(e,e=>e.toString(36).padStart(7,`0`)).join(``)}function Am(e,t){let n=[],r=Math.min(e.length/4,t??1/0);for(let t=0;t<r;t+=1)e[t*4]!==0&&n.push(t);return n}function jm(e,t){if(e.info.type===`webgl`){let n=e.gl;return(n.getParameter(n.ALIASED_POINT_SIZE_RANGE)?.[1]??_m)/t}return _m/t}function Mm(e,t,n){return Math.min(Math.max(e,t),n)}function Nm(e){return e!=null&&!Number.isNaN(e)}function K(e,t){return Number.isNaN(e[t*2])||Number.isNaN(e[t*2+1])}function Pm(e,t){return Sl.sanitize(e,{ALLOWED_TAGS:[`a`,`b`,`i`,`em`,`strong`,`span`,`div`,`p`,`br`],ALLOWED_ATTR:[`href`,`target`,`class`,`id`,`style`],ALLOW_DATA_ATTR:!1,...t})}var Fm=(e=>(e[e.Circle=0]=`Circle`,e[e.Square=1]=`Square`,e[e.Triangle=2]=`Triangle`,e[e.Diamond=3]=`Diamond`,e[e.Pentagon=4]=`Pentagon`,e[e.Hexagon=5]=`Hexagon`,e[e.Star=6]=`Star`,e[e.Cross=7]=`Cross`,e[e.None=8]=`None`,e))(Fm||{}),Im=(e=>(e[e.Solid=0]=`Solid`,e[e.Dashed=1]=`Dashed`,e[e.Dotted=2]=`Dotted`,e))(Im||{}),Lm=e=>{if(!e)return;let{offsets:t,neighbors:n,linkIndices:r}=e,i=Array(t.length-1).fill(void 0);for(let e=0;e<i.length;e++){let a=t[e],o=t[e+1];if(a===o)continue;let s=Array(o-a);for(let e=a;e<o;e++)s[e-a]=[n[e],r[e]];i[e]=s}return i},Rm=class{constructor(e){this.hasPositiveStrokeWidth=!1,this.sourcePointsNumber=0,this.targetPointsNumber=0,this._isLinkGroupingStale=!0,this._isPointRenderOrderStale=!0,this._config=e}get hasPointStroke(){return this._config.pointDefaultStrokeWidth>0||this.hasPositiveStrokeWidth}get pointsNumber(){return this.pointPositions&&this.pointPositions.length/2}get linksNumber(){return this.links&&this.links.length/2}get sourceIndexToTargetIndices(){return this._sourceIndexToTargetIndices??=Lm(this.linksBySource),this._sourceIndexToTargetIndices}get targetIndexToSourceIndices(){return this._targetIndexToSourceIndices??=Lm(this.linksByTarget),this._targetIndexToSourceIndices}get defaultRgba(){return this._defaultRgba??=Em(this._config.pointDefaultColor),this._defaultRgba}get inputLinks(){return this._inputLinks}get inputPointRenderOrder(){return this._inputPointRenderOrder}get linkDefaultRgba(){return this._linkDefaultRgba??=[...Em(this._config.linkDefaultColor)],this._linkDefaultRgba}set inputLinks(e){this._inputLinks=e,this._isLinkGroupingStale=!0}set inputPointRenderOrder(e){this._inputPointRenderOrder=e,this._isPointRenderOrderStale=!0}invalidateLinkDefaultColor(){this._linkDefaultRgba=void 0}getResolvedLinkColorChannel(e,t){let n=this.linkColors?.[e*4+t];return Nm(n)?n:this.linkDefaultRgba[t]}getResolvedLinkWidth(e){let t=this.linkWidths?.[e];return Nm(t)?t:this._config.linkDefaultWidth}updatePoints(){this.inputPointPositions!==void 0&&this.inputPointPositions.length%2!=0&&(console.warn(`Invalid point positions length: ${this.inputPointPositions.length}. The array must hold [x, y] pairs — the trailing value was ignored.`),this.inputPointPositions=this.inputPointPositions.subarray(0,this.inputPointPositions.length-1)),this.pointPositions!==this.inputPointPositions&&(this.sourcePointsNumber=this.pointPositions?this.pointPositions.length/2:0,this.pointPositions=this.inputPointPositions,this.targetPointsNumber=this.pointPositions?this.pointPositions.length/2:0)}updatePointColor(){this.pointsNumber===void 0?this.pointColors=void 0:(this._defaultRgba=void 0,this.pointColors=this.inputPointColors===void 0||this.inputPointColors.length/4!==this.pointsNumber?new Float32Array(this.pointsNumber*4).fill(NaN):this.inputPointColors)}getResolvedPointColorChannel(e,t){let n=this.pointColors?.[e*4+t];return Nm(n)?n:this.pointPositions&&K(this.pointPositions,e)?0:this.defaultRgba[t]}updatePointSize(){this.pointSizes=this.pointsNumber===void 0?void 0:this.inputPointSizes===void 0||this.inputPointSizes.length!==this.pointsNumber?new Float32Array(this.pointsNumber).fill(NaN):this.inputPointSizes}getResolvedPointSize(e){return this.resolvePointSize(e,this.pointSizes?.[e])}resolvePointSize(e,t){return Nm(t)?t:this.pointPositions&&K(this.pointPositions,e)?0:this._config.pointDefaultSize}updatePointStrokeColor(){this.pointStrokeColors=this.pointsNumber===void 0?void 0:this.inputPointStrokeColors===void 0||this.inputPointStrokeColors.length/4!==this.pointsNumber?new Float32Array(this.pointsNumber*4).fill(NaN):this.inputPointStrokeColors}updatePointStrokeWidth(){this.pointsNumber===void 0?this.pointStrokeWidths=void 0:this.inputPointStrokeWidths===void 0||this.inputPointStrokeWidths.length!==this.pointsNumber?(this.pointStrokeWidths=new Float32Array(this.pointsNumber).fill(NaN),this.hasPositiveStrokeWidth=!1):(this.pointStrokeWidths=this.inputPointStrokeWidths,this.hasPositiveStrokeWidth=this.pointStrokeWidths.some(e=>e>0))}updatePointShape(){if(this.pointsNumber===void 0){this.pointShapes=void 0;return}let{pointDefaultShape:e}=this._config,t=typeof e==`string`?Number(e):e,n=Number.isInteger(t)&&t>=0&&t<=8?t:J.pointDefaultShape;if(this.inputPointShapes===void 0||this.inputPointShapes.length!==this.pointsNumber)this.pointShapes=new Float32Array(this.pointsNumber).fill(n);else{this.pointShapes=new Float32Array(this.inputPointShapes);let e=this.pointShapes;for(let t=0;t<e.length;t++){let r=e[t]??-1;(!Number.isInteger(r)||r<0||r>8)&&(e[t]=n)}}}updatePointImageIndices(){if(this.pointsNumber===void 0)this.pointImageIndices=void 0;else if(this.inputPointImageIndices===void 0||this.inputPointImageIndices.length!==this.pointsNumber)this.pointImageIndices=new Float32Array(this.pointsNumber).fill(-1);else{let e=new Float32Array(this.inputPointImageIndices);for(let t=0;t<e.length;t++){let n=e[t],r=n===void 0?NaN:n;!Number.isFinite(r)||r<0?e[t]=-1:e[t]=Math.trunc(r)}this.pointImageIndices=e}}updatePointImageSizes(){if(this.pointsNumber===void 0)this.pointImageSizes=void 0;else if(this.inputPointImageSizes===void 0||this.inputPointImageSizes.length!==this.pointsNumber){this.pointImageSizes=new Float32Array(this.pointsNumber);for(let e=0;e<this.pointsNumber;e++)this.pointImageSizes[e]=this.getResolvedPointSize(e)}else{this.pointImageSizes=new Float32Array(this.inputPointImageSizes);for(let e=0;e<this.pointImageSizes.length;e++)Nm(this.pointImageSizes[e])||(this.pointImageSizes[e]=this.getResolvedPointSize(e))}}updatePointRenderOrder(){if(!this._isPointRenderOrderStale&&this._pointRenderOrderPointsNumber===this.pointsNumber)return;this._isPointRenderOrderStale=!1,this._pointRenderOrderPointsNumber=this.pointsNumber;let e=this.pointsNumber??0,t=this._inputPointRenderOrder;if(!t||t.length===0||e===0){this.pointRenderOrder=void 0;return}let n=new Uint32Array(e),r=new Uint8Array(e),i=e;for(let e=t.length-1;e>=0;e--){let a=t[e];!this.isPointIndex(a)||r[a]||(r[a]=1,n[--i]=a)}let a=0;for(let t=0;t<e&&a<i;t++)r[t]||(n[a++]=t);let o=!0;for(let t=0;t<e;t++)if(n[t]!==t){o=!1;break}this.pointRenderOrder=o?void 0:n}pointDrawsImage(e){let t=this.pointImageIndices?.[e]??-1;return t>=0&&t<(this.inputImageData?.length??0)}getResolvedPointFootprint(e,t){let n=this.pointDrawsImage(e)?this.pointImageSizes?.[e]:void 0;return Math.max(t??this.getResolvedPointSize(e),n??0)}isPointIndex(e){return e!==void 0&&Number.isInteger(e)&&e>=0&&e<(this.pointsNumber??0)}updateLinks(){this.inputLinks!==void 0&&this.inputLinks.length%2!=0&&(console.warn(`Invalid links length: ${this.inputLinks.length}. The array must hold [source, target] pairs — the trailing value was ignored.`),this.inputLinks=this.inputLinks.subarray(0,this.inputLinks.length-1)),this.links=this.inputLinks}updateLinkColor(){this.linkColors=this.linksNumber===void 0?void 0:this.inputLinkColors?.length===this.linksNumber*4?this.inputLinkColors:new Float32Array(this.linksNumber*4).fill(NaN)}updateLinkWidth(){this.linkWidths=this.linksNumber===void 0?void 0:this.inputLinkWidths?.length===this.linksNumber?this.inputLinkWidths:new Float32Array(this.linksNumber).fill(NaN)}updateLinkStyles(){if(this.linksNumber===void 0){this.linkStyles=void 0;return}let{linkDefaultStyle:e}=this._config,t=typeof e==`string`?Number(e):e,n=Number.isInteger(t)&&t>=0&&t<=2?t:J.linkDefaultStyle;if(this.inputLinkStyles===void 0||this.inputLinkStyles.length!==this.linksNumber)this.linkStyles=new Float32Array(this.linksNumber).fill(n);else{this.linkStyles=new Float32Array(this.inputLinkStyles);let e=this.linkStyles;for(let t=0;t<e.length;t++){let r=e[t]??-1;(!Number.isInteger(r)||r<0||r>2)&&(e[t]=n)}}}updateArrows(){if(this.linksNumber===void 0){this.linkArrows=void 0;return}let e=this._config.linkDefaultArrows;this.linkArrows=this.linkArrowsBoolean===void 0||this.linkArrowsBoolean.length!==this.linksNumber?Array(this.linksNumber).fill(+e):this.linkArrowsBoolean.map(e=>+e)}updateLinkStrength(){this.linksNumber===void 0&&(this.linkStrength=void 0),this.linkStrength=this.inputLinkStrength===void 0||this.inputLinkStrength.length!==this.linksNumber?void 0:this.inputLinkStrength}updateClusters(){this.pointsNumber===void 0?(this.pointClusters=void 0,this.clusterPositions=void 0):(this.pointClusters=this.inputPointClusters===void 0||this.inputPointClusters.length!==this.pointsNumber?void 0:this.inputPointClusters,this.clusterPositions=this.inputClusterPositions===void 0?void 0:this.inputClusterPositions,this.clusterStrength=this.inputClusterStrength===void 0||this.inputClusterStrength.length!==this.pointsNumber?void 0:this.inputClusterStrength)}updateAttractors(){this.pointsNumber===void 0?(this.pointAttractors=void 0,this.pointAttractorStrength=void 0):(this.pointAttractors=this.inputPointAttractors===void 0||this.inputPointAttractors.length!==this.pointsNumber*2?void 0:this.inputPointAttractors,this.pointAttractorStrength=this.inputPointAttractorStrength===void 0||this.inputPointAttractorStrength.length!==this.pointsNumber?void 0:this.inputPointAttractorStrength)}update(){this.updatePoints(),this.updatePointColor(),this.updatePointSize(),this.updatePointStrokeColor(),this.updatePointStrokeWidth(),this.updatePointShape(),this.updatePointImageIndices(),this.updatePointImageSizes(),this.updatePointRenderOrder(),this.updateLinks(),this.updateLinkColor(),this.updateLinkWidth(),this.updateArrows(),this.updateLinkStyles(),this.updateLinkStrength(),this.updateClusters(),this.updateAttractors(),(this._isLinkGroupingStale||this._linkGroupingPointsNumber!==this.pointsNumber)&&(this._groupLinksByPoint(),this._calculateDegrees())}getNeighboringPointIndices(e){let t=Array.isArray(e)?e:[e],n=new Set,r=[this.linksBySource,this.linksByTarget];for(let e of t)if(this.isPointIndex(e))for(let t of r){if(!t)continue;let{offsets:r,neighbors:i}=t,a=r[e+1];for(let t=r[e];t<a;t++)n.add(i[t])}return[...n]}getConnectedLinkIndices(e){let t=new Set(Array.isArray(e)?e:[e]),n=[];if(!this.linksBySource)return n;let{offsets:r,neighbors:i,linkIndices:a}=this.linksBySource;for(let e of t){if(!this.isPointIndex(e))continue;let o=r[e+1];for(let s=r[e];s<o;s++)t.has(i[s])&&n.push(a[s])}return n}getConnectedPointIndices(e){let t=Array.isArray(e)?e:[e],n=new Set;if(this.links===void 0)return[];let r=this.linksNumber??0;for(let e of t){if(!Number.isInteger(e)||e<0||e>=r)continue;let t=this.links[e*2],i=this.links[e*2+1];!this.isPointIndex(t)||!this.isPointIndex(i)||(n.add(t),n.add(i))}return[...n]}_groupLinksByPoint(){let{links:e,linksNumber:t,pointsNumber:n}=this;if(this._isLinkGroupingStale=!1,this._linkGroupingPointsNumber=n,this._sourceIndexToTargetIndices=void 0,this._targetIndexToSourceIndices=void 0,e===void 0||t===void 0||n===void 0){this.linksBySource=void 0,this.linksByTarget=void 0;return}let r=new Uint32Array(n+1),i=new Uint32Array(n+1);for(let n=0;n<t;n++){let t=e[n*2],a=e[n*2+1];!this.isPointIndex(t)||!this.isPointIndex(a)||(r[t+1]=r[t+1]+1,i[a+1]=i[a+1]+1)}for(let e=0;e<n;e++)r[e+1]=r[e+1]+r[e],i[e+1]=i[e+1]+i[e];let a=r[n],o={offsets:r,neighbors:new Uint32Array(a),linkIndices:new Uint32Array(a)},s={offsets:i,neighbors:new Uint32Array(a),linkIndices:new Uint32Array(a)},c=r.slice(0,n),l=i.slice(0,n);for(let n=0;n<t;n++){let t=e[n*2],r=e[n*2+1];if(!this.isPointIndex(t)||!this.isPointIndex(r))continue;let i=c[t];c[t]=i+1,o.neighbors[i]=r,o.linkIndices[i]=n;let a=l[r];l[r]=a+1,s.neighbors[a]=t,s.linkIndices[a]=n}this.linksBySource=o,this.linksByTarget=s}_calculateDegrees(){let e=this.pointsNumber;if(e===void 0){this.degree=void 0,this.inDegree=void 0,this.outDegree=void 0;return}this.degree=Array(e).fill(0),this.inDegree=Array(e).fill(0),this.outDegree=Array(e).fill(0);let t=this.linksBySource?.offsets,n=this.linksByTarget?.offsets;if(t&&n)for(let r=0;r<e;r++){let e=n[r+1]-n[r],i=t[r+1]-t[r];this.inDegree[r]=e,this.outDegree[r]=i,this.degree[r]=e+i}}},q=(e=>(e.Positions=`positions`,e.PointColors=`pointColors`,e.PointSizes=`pointSizes`,e.PointStrokeColors=`pointStrokeColors`,e.PointStrokeWidths=`pointStrokeWidths`,e.LinkColors=`linkColors`,e.LinkWidths=`linkWidths`,e))(q||{}),zm=(e=>(e.Linear=`linear`,e.QuadIn=`quad-in`,e.QuadOut=`quad-out`,e.QuadInOut=`quad-in-out`,e.CubicIn=`cubic-in`,e.CubicOut=`cubic-out`,e.CubicInOut=`cubic-in-out`,e.SinIn=`sin-in`,e.SinOut=`sin-out`,e.SinInOut=`sin-in-out`,e.ExpIn=`exp-in`,e.ExpOut=`exp-out`,e.ExpInOut=`exp-in-out`,e.CircleIn=`circle-in`,e.CircleOut=`circle-out`,e.CircleInOut=`circle-in-out`,e))(zm||{}),Bm={linear:va,"quad-in":ya,"quad-out":ba,"quad-in-out":xa,"cubic-in":Sa,"cubic-out":Ca,"cubic-in-out":wa,"sin-in":Oa,"sin-out":ka,"sin-in-out":Aa,"exp-in":Ma,"exp-out":Na,"exp-in-out":Pa,"circle-in":Fa,"circle-out":Ia,"circle-in-out":La},Vm=class{constructor(e){this.progress=1,this.startTime=0,this.pendingProperties=new Set,this.activeProperties=new Set,this.activeDuration=0,this.config=e}get duration(){return this.overrideDuration??this.config.transitionDuration}get isPending(){return this.pendingProperties.size>0}get isActive(){return this.activeProperties.size>0}setDurationOverride(e){this.overrideDuration=e!==void 0&&Number.isFinite(e)?e:void 0}isPendingFor(e){return this.pendingProperties.has(e)}isActiveFor(e){return this.activeProperties.has(e)}queue(e){this.pendingProperties.add(e)}dequeueAll(){this.pendingProperties.clear()}dequeue(e){this.pendingProperties.delete(e)}start(){var e,t,n,r;let i=this.duration;if(this.overrideDuration=void 0,this.isPending){if(i<=0){let n=this.isActive;this.pendingProperties.clear(),this.clearActiveCycle(),n&&((t=(e=this.config).onTransitionEnd)==null||t.call(e,!0));return}this.isActive&&this.end(!0),this.activeDuration=i,this.startTime=performance.now(),this.progress=0,this.activeProperties=new Set(this.pendingProperties),this.pendingProperties.clear(),(r=(n=this.config).onTransitionStart)==null||r.call(n)}}step(){var e,t;if(!this.isActive)return;let n=this.activeDuration;if(n<=0){this.end(!0);return}let r=Math.min((performance.now()-this.startTime)/n,1),i=this.applyEasing(r);this.progress=i,(t=(e=this.config).onTransition)==null||t.call(e,i),r>=1&&this.end(!1)}end(e){var t,n;this.isActive&&(this.clearActiveCycle(),(n=(t=this.config).onTransitionEnd)==null||n.call(t,e))}abort(){this.pendingProperties.clear(),this.overrideDuration=void 0,this.clearActiveCycle()}applyEasing(e){return(Bm[this.config.transitionEasing]??va)(e)}clearActiveCycle(){this.startTime=0,this.progress=1,this.activeProperties.clear()}},J={enableSimulation:!0,enableRenderLoop:!0,transitionDuration:800,transitionEasing:zm.CubicInOut,backgroundColor:`#222222`,spaceSize:4096,pointDefaultColor:`#b3b3b3`,pointDefaultSize:4,pointDefaultShape:Fm.Circle,pointOpacity:1,pointGreyoutOpacity:void 0,pointGreyoutColor:void 0,pointSizeScale:1,pointDefaultStrokeWidth:0,pointDefaultStrokeColor:`auto`,pointStrokeContrast:.03,pointOcclusionCulling:!0,scalePointsOnZoom:!1,hoveredPointCursor:`auto`,renderHoveredPointRing:!1,hoveredPointRingColor:`white`,focusedPointRingColor:`white`,focusedPointIndex:void 0,pointSelectionMode:`touch`,highlightedPointIndices:void 0,outlinedPointIndices:void 0,outlinedPointRingColor:`white`,outlinedPointRingContrast:.1,renderLinks:!0,linkDefaultColor:`#666666`,linkDefaultWidth:1,linkDefaultStyle:Im.Solid,linkDashLength:8,linkDashGap:4,linkColorInterpolateFromEndpoints:!1,linkOpacity:1,linkGreyoutOpacity:.1,linkWidthScale:1,scaleLinksOnZoom:!1,linkBlending:!0,curvedLinks:!1,curvedLinkSegments:19,curvedLinkWeight:.8,curvedLinkControlPointDistance:.5,linkDefaultArrows:!1,linkArrowsSizeScale:1,linkVisibilityDistanceRange:[50,150],linkVisibilityMinTransparency:.25,hoveredLinkCursor:`auto`,hoveredLinkColor:void 0,hoveredLinkWidthIncrease:5,highlightedLinkIndices:void 0,focusedLinkIndex:void 0,focusedLinkWidthIncrease:5,simulationDecay:5e3,simulationGravity:.25,simulationCenter:0,simulationRepulsion:1,simulationRepulsionSamples:void 0,simulationRepulsionTheta:1.15,simulationRepulsionQuality:`auto`,simulationLinkSpring:1,simulationLinkDistance:10,simulationLinkDistRandomVariationRange:[1,1.2],simulationRepulsionFromMouse:2,simulationFriction:.85,simulationCluster:.1,simulationAttractor:.1,simulationCollision:0,simulationCollisionRadius:void 0,simulationCollisionPadding:0,simulationCollisionIterations:1,simulationCollisionCooling:0,enableRightClickRepulsion:!1,onSimulationStart:void 0,onSimulationTick:void 0,onSimulationEnd:void 0,onSimulationPause:void 0,onSimulationUnpause:void 0,onTransitionStart:void 0,onTransition:void 0,onTransitionEnd:void 0,onClick:void 0,onPointClick:void 0,onLinkClick:void 0,onBackgroundClick:void 0,onContextMenu:void 0,onPointContextMenu:void 0,onLinkContextMenu:void 0,onBackgroundContextMenu:void 0,onMouseMove:void 0,onPointMouseOver:void 0,onPointMouseOut:void 0,onLinkMouseOver:void 0,onLinkMouseOut:void 0,onZoomStart:void 0,onZoom:void 0,onZoomEnd:void 0,onDragStart:void 0,onDrag:void 0,onDragEnd:void 0,showFPSMonitor:!1,pixelRatio:typeof window<`u`&&window.devicePixelRatio||2,enableZoom:!0,enableSimulationDuringZoom:!1,initialZoomLevel:void 0,enableDrag:!1,fitViewOnInit:!0,fitViewDelay:250,fitViewPadding:.1,fitViewDuration:250,fitViewByPointsInRect:void 0,fitViewByPointIndices:void 0,pointSamplingDistance:100,linkSamplingDistance:100,randomSeed:void 0,rescalePositions:void 0,attribution:``},Hm=.7,Um=.95,Wm=1.3,Gm=64,Km=2;function qm(){let e={};for(let[t,n]of Object.entries(J))e[t]=Array.isArray(n)?[...n]:n;return e}function Jm(e){Object.assign(e,qm())}var Ym=e=>typeof e==`number`&&Number.isSafeInteger(e)&&e>=Km&&e<=Gm;function Xm(e){let t=e.simulationRepulsionSamples;if(t!==void 0&&!Ym(t))throw RangeError(`simulationRepulsionSamples must be an integer from ${Km} to ${Gm}`)}function Zm(e,t,n=!1){Xm(t);let r={};for(let[e,i]of Object.entries(t))if(i!==void 0)r[e]=i;else if(n){let t=J[e];r[e]=Array.isArray(t)?[...t]:t}Object.assign(e,r)}var Qm=`
  #gl-bench {
    position:absolute;
    right:0;
    top:0;
    z-index:1000;
    -webkit-user-select: none;
    -moz-user-select: none;
    user-select: none;
  }
  #gl-bench div {
    position: relative;
    display: block;
    margin: 4px;
    padding: 0 7px 0 10px;
    background: #5f69de;
    border-radius: 15px;
    cursor: pointer;
    opacity: 0.9;
  }
  #gl-bench svg {
    height: 60px;
    margin: 0 -1px;
  }
  #gl-bench text {
    font-size: 12px;
    font-family: Helvetica,Arial,sans-serif;
    font-weight: 700;
    dominant-baseline: middle;
    text-anchor: middle;
  }
  #gl-bench .gl-mem {
    font-size: 9px;
  }
  #gl-bench line {
    stroke-width: 5;
    stroke: #112211;
    stroke-linecap: round;
  }
  #gl-bench polyline {
    fill: none;
    stroke: #112211;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3.5;
  }
  #gl-bench rect {
    fill: #8288e4;
  }
  #gl-bench .opacity {
    stroke: #8288e4;
  }
`,$m=class{constructor(e,t){this.container=t??document.body,this.destroy();let n=e.getContext(`webgl`)||e.getContext(`experimental-webgl`);this.bench=new ou(n,{css:Qm,dom:this.container})}begin(){var e;(e=this.bench)==null||e.begin(`frame`)}end(e){var t,n;(t=this.bench)==null||t.end(`frame`),(n=this.bench)==null||n.nextFrame(e)}destroy(){var e,t;this.bench=void 0,(e=this.container.querySelector(`:scope > #gl-bench`))==null||e.remove(),(t=this.container.querySelector(`:scope > #gl-bench-style`))==null||t.remove()}},Y=Object.freeze({blend:!1,depthWriteEnabled:!1,depthCompare:`always`,stencilCompare:`always`,cullMode:`none`,frontFace:`ccw`}),eh=class{constructor(e,t,n,r,i){this._debugRandomNumber=Math.floor(Math.random()*1e3),this.device=e,this.config=t,this.store=n,this.data=r,i&&(this.points=i)}},th={name:`conicParametricCurve`,vs:`
vec2 conicParametricCurve(vec2 A, vec2 B, vec2 ControlPoint, float t, float w) {
  vec2 divident = (1.0 - t) * (1.0 - t) * A + 2.0 * (1.0 - t) * t * w * ControlPoint + t * t * B;
  float divisor = (1.0 - t) * (1.0 - t) + 2.0 * (1.0 - t) * t * w + t * t;
  return divident / divisor;
}
`},nh={name:`pickingColor`,fs:`
vec3 encodePickingColor(float index) {
  float i = index + 1.0;
  return vec3(mod(i, 256.0), mod(floor(i / 256.0), 256.0), floor(i / 65536.0)) / 255.0;
}
`},rh=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgbaColor;
in vec2 pos;
in float arrowLength;
in float useArrow;
in float smoothing;
in float arrowWidthFactor;
in float linkIndex;
flat in float vLinkStyle;
flat in float vLinkDashSpan;
flat in float vLinkDashWidth;
flat in vec4 vEndpointColorA;
flat in vec4 vEndpointColorB;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineFragmentUniforms {
  float renderMode;
  float linkDashLength;
  float linkDashGap;
  float linkColorInterpolateFromEndpoints;
  float hoveredLinkIndex;
  vec4 hoveredLinkColor;
  float linkBlending;
  float pickingAlpha;
  float pickingIndexOffset;
} drawLineFrag;

#define renderMode drawLineFrag.renderMode
#define linkDashLength drawLineFrag.linkDashLength
#define linkDashGap drawLineFrag.linkDashGap
#define linkColorInterpolateFromEndpoints drawLineFrag.linkColorInterpolateFromEndpoints
#define hoveredLinkIndex drawLineFrag.hoveredLinkIndex
#define hoveredLinkColor drawLineFrag.hoveredLinkColor
#define linkBlending drawLineFrag.linkBlending
#define pickingAlpha drawLineFrag.pickingAlpha
#define pickingIndexOffset drawLineFrag.pickingIndexOffset
#else
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking, 3.0 = host picking colors
uniform float renderMode;
uniform float linkDashLength;
uniform float linkDashGap;
uniform float linkColorInterpolateFromEndpoints;
uniform float hoveredLinkIndex;
uniform vec4 hoveredLinkColor;
uniform float linkBlending;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif

out vec4 fragColor;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// LinkStyle enum values (must match \`LinkStyle\` in modules/GraphData). Compared with
// exact equality, like the point shapes: the CPU sanitizer guarantees exact integers
// and vLinkStyle is flat, so an unknown future style matches nothing and renders solid.
const float LINK_STYLE_DASHED = 1.0;
const float LINK_STYLE_DOTTED = 2.0;

// Anti-aliased on/off mask for one dash period. \`phase\` is distance-along-line in px,
// \`on\` is the lit dash length, \`period\` is on + gap, \`aa\` is the smoothing half-width in px.
float strokeMask(float phase, float on, float period, float aa) {
  float m = mod(phase, period);
  return smoothstep(-aa, aa, m) * (1.0 - smoothstep(on - aa, on + aa, m));
}

void main() {
  // Geometric coverage only (stroke / arrow / dash). Color alpha is applied after.
  float coverage = 1.0;
  vec3 color = rgbaColor.rgb;

  // Arrowhead extent along the link (pos.x space) — used by the arrow rendering
  // and by the dash mask, which leaves the arrowhead solid.
  float end_arrow = 0.5 + arrowLength / 2.0;
  float start_arrow = end_arrow - arrowLength;

  // Gradient links: interpolate RGB from the source point color to the target point color
  // along the link. Opacity (visibility / greyout) still comes from rgbaColor.a.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    color = mix(vEndpointColorA.rgb, vEndpointColorB.rgb, clamp(pos.x, 0.0, 1.0));
  }

  if (useArrow > 0.5) {
    // pos.y spans the quad, which is the arrow width plus a ramp. arrowWidthFactor is a fraction
    // of the arrow width alone, so edges derived from it scale by (1 - smoothing) = arrow / quad.
    float preRamp = 1.0 - smoothing;
    float bodyEdge = (0.5 - arrowWidthFactor / 2.0) * preRamp;
    float headBase = 0.5 * preRamp;
    // Body edge, ramp centred on it as for the plain stroke.
    float linkCoverage = smoothstep(bodyEdge + smoothing / 2.0, bodyEdge - smoothing / 2.0, abs(pos.y));
    float arrowCoverage = 1.0;
    if (pos.x > start_arrow && pos.x < start_arrow + arrowLength) {
      // Arrowhead taper, from headBase at its base to the centreline at its tip; ramp centred on it.
      float taper = headBase * (1.0 - map(pos.x, start_arrow, end_arrow, 0.0, 1.0));
      arrowCoverage = 1.0 - smoothstep(taper - smoothing / 2.0, taper + smoothing / 2.0, abs(pos.y));
      if (linkCoverage != arrowCoverage) {
        linkCoverage = max(linkCoverage, arrowCoverage);
      }
    }
    coverage = linkCoverage;
  } else coverage = smoothstep(0.5, 0.5 - smoothing, abs(pos.y));

  // Dashed / dotted stroke patterns. Applied to the visible pass only (renderMode == 0.0)
  // so that gaps stay fully pickable in the index pass. The arrowhead region is left solid.
  if (renderMode < 0.5 && (vLinkStyle == LINK_STYLE_DASHED || vLinkStyle == LINK_STYLE_DOTTED)) {
    bool inArrowHead = (useArrow > 0.5) && (pos.x > start_arrow) && (pos.x < end_arrow);
    if (!inArrowHead) {
      // Distance along the link in the dash pattern's space (screen px or world units; see the vertex shader).
      // fwidth() gives the screen-space rate of change, so the ramp is EDGE_RAMP_PX device pixels in either space.
      float phase = clamp(pos.x, 0.0, 1.0) * vLinkDashSpan;
      if (vLinkStyle == LINK_STYLE_DASHED) {
        float period = max(linkDashLength + linkDashGap, 0.001);
        // Half a ramp in the pattern's units: fwidth(phase) is the change in phase per device pixel.
        float aa = max(fwidth(phase), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= strokeMask(phase, linkDashLength, period, aa);
      } else {
        // Dotted: round dots sized to the stroke, the quad less its ramp; spaced by diameter + gap.
        float diameter = vLinkDashWidth * (1.0 - smoothing);
        if (linkBlending < 0.5) {
          // Unblended keeps only pixels whose centre is inside the dot. A dot under √2 device
          // px can miss every pixel centre and vanish; at √2 it always holds one. Pattern units
          // per device pixel from the phase's gradient (the pattern space is isotropic).
          float pxInPattern = max(length(vec2(dFdx(phase), dFdy(phase))), 1e-4);
          diameter = max(diameter, 1.4142136 * pxInPattern);
        }
        float period = max(diameter + linkDashGap, 0.001);
        float localX = mod(phase, period) - period * 0.5;
        float localY = pos.y * vLinkDashWidth;
        float r = length(vec2(localX, localY));
        // Half a ramp in the pattern's units: fwidth(r) is the change in r per device pixel.
        float aa = max(fwidth(r), 1e-4) * (EDGE_RAMP_PX * 0.5);
        coverage *= 1.0 - smoothstep(diameter * 0.5 - aa, diameter * 0.5 + aa, r);
      }
    }
  }

  float opacity = rgbaColor.a * coverage;

  // Apply hover color if this is the hovered link and hover color is defined.
  // Done last — after the gradient and the dash mask — so hover wins over every
  // color source (per-link color from the vertex stage and the endpoint gradient
  // alike), while the dash pattern and AA stay intact in the hover color.
  if (hoveredLinkIndex == linkIndex && hoveredLinkColor.a > -0.5) {
    color = hoveredLinkColor.rgb;
    opacity *= hoveredLinkColor.a;
  }

  if (renderMode > 2.5) {
    // Host picking: the link's index and the host's alpha, where the stroke covers at
    // least half the fragment and the link is not fully transparent; dash gaps stay
    // pickable, as in the engine's own index pass
    if (coverage < 0.5 || rgbaColor.a <= 0.0) discard;
    fragColor = vec4(encodePickingColor(linkIndex + pickingIndexOffset), pickingAlpha);
  } else if (renderMode > 0.0) {
    if (opacity <= 0.0) discard;
    fragColor = vec4(linkIndex, 0.0, 0.0, 1.0);
  } else if (linkBlending < 0.5) {
    // Unblended: opaque, hard edges. Soft fringes would write full RGB with partial
    // alpha; canvas compositing treats that as premultiplied and the edge reads
    // brighter than the solid core. Every fade is centred on its geometric edge, so
    // coverage 0.5 is that edge: keep the pixels whose centre is inside the stroke.
    // The vertex stage keeps unblended strokes at least a device pixel wide.
    if (coverage < 0.5 || opacity <= 0.0) discard;
    fragColor = vec4(color, 1.0);
  } else {
    fragColor = vec4(color, opacity);
  }

}
`,ih=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 position, pointA, pointB;
in vec4 sourceColor;
in vec4 targetColor;
in float sourceWidth;
in float targetWidth;
in float arrow;
in float linkIndices;
in float linkStyle;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D linkStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointColorsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawLineUniforms {
  mat4 transformationMatrix;
  float widthScale;
  float linkArrowsSizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec2 linkVisibilityDistanceRange;
  float linkVisibilityMinTransparency;
  float linkOpacity;
  float greyoutOpacity;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
  float scaleLinksOnZoom;
  float maxPointSize;
  float renderMode;
  float hoveredLinkIndex;
  float hoveredLinkWidthIncrease;
  float isLinkHighlightingActive;
  float linkStatusTextureSize;
  float focusedLinkIndex;
  float focusedLinkWidthIncrease;
  float transitionProgress;
  float animateColors;
  float animateWidths;
  float animatePositions;
  vec4 pointDefaultColor;
  vec4 linkDefaultColor;
  float linkDefaultWidth;
  float linkColorInterpolateFromEndpoints;
  float linkBlending;
  float pixelRatio;
} drawLine;

#define transformationMatrix drawLine.transformationMatrix
#define widthScale drawLine.widthScale
#define linkArrowsSizeScale drawLine.linkArrowsSizeScale
#define worldOrigin drawLine.worldOrigin
#define screenSize drawLine.screenSize
#define linkVisibilityDistanceRange drawLine.linkVisibilityDistanceRange
#define linkVisibilityMinTransparency drawLine.linkVisibilityMinTransparency
#define linkOpacity drawLine.linkOpacity
#define greyoutOpacity drawLine.greyoutOpacity
#define curvedWeight drawLine.curvedWeight
#define curvedLinkControlPointDistance drawLine.curvedLinkControlPointDistance
#define curvedLinkSegments drawLine.curvedLinkSegments
#define scaleLinksOnZoom drawLine.scaleLinksOnZoom
#define maxPointSize drawLine.maxPointSize
#define renderMode drawLine.renderMode
#define hoveredLinkIndex drawLine.hoveredLinkIndex
#define hoveredLinkWidthIncrease drawLine.hoveredLinkWidthIncrease
#define isLinkHighlightingActive drawLine.isLinkHighlightingActive
#define linkStatusTextureSize drawLine.linkStatusTextureSize
#define focusedLinkIndex drawLine.focusedLinkIndex
#define focusedLinkWidthIncrease drawLine.focusedLinkWidthIncrease
#define transitionProgress drawLine.transitionProgress
#define animateColors drawLine.animateColors
#define animateWidths drawLine.animateWidths
#define animatePositions drawLine.animatePositions
#define pointDefaultColor drawLine.pointDefaultColor
#define linkDefaultColor drawLine.linkDefaultColor
#define linkDefaultWidth drawLine.linkDefaultWidth
#define linkColorInterpolateFromEndpoints drawLine.linkColorInterpolateFromEndpoints
#define linkBlending drawLine.linkBlending
#define pixelRatio drawLine.pixelRatio
#else
uniform mat3 transformationMatrix;
uniform float widthScale;
uniform float linkArrowsSizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec2 linkVisibilityDistanceRange;
uniform float linkVisibilityMinTransparency;
uniform float linkOpacity;
uniform float greyoutOpacity;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform bool scaleLinksOnZoom;
uniform float maxPointSize;
// renderMode: 0.0 = normal rendering, 1.0 = index buffer rendering for picking
uniform float renderMode;
uniform float hoveredLinkIndex;
uniform float hoveredLinkWidthIncrease;
uniform float isLinkHighlightingActive;
uniform float linkStatusTextureSize;
uniform float focusedLinkIndex;
uniform float focusedLinkWidthIncrease;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateWidths;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform vec4 linkDefaultColor;
uniform float linkDefaultWidth;
uniform float linkColorInterpolateFromEndpoints;
uniform float linkBlending;
uniform float pixelRatio;
#endif

out vec4 rgbaColor;
out vec2 pos;
out float arrowLength;
out float useArrow;
out float smoothing;
out float arrowWidthFactor;
out float linkIndex;
// Per-instance constants (no per-vertex variation), so \`flat\` skips interpolation.
flat out float vLinkStyle;
flat out float vLinkDashSpan;
flat out float vLinkDashWidth;
flat out vec4 vEndpointColorA;
flat out vec4 vEndpointColorB;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

// Resolves NaN color channels the way the point draw shader does: NaN means "use the
// default" — the config default, blended toward the exit default as the endpoint fades
// out. Mirrors resolveColor in draw-points.vert.
vec4 resolveColor(vec4 color, float exitRamp) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exitRamp);
  return mix(color, defaultColor, isnan(color));
}

float calculateLinkWidth(float width) {
  float linkWidth;
  if (scaleLinksOnZoom > 0.0) {
    // Use original width if links should scale with zoom
    linkWidth = width;
  } else {
    // Adjust width based on zoom level to maintain visual size
    linkWidth = width / transformationMatrix[0][0];
    // Apply a non-linear scaling to avoid extreme widths
    linkWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
  }
  // Limit link width based on whether it has an arrow
  if (useArrow > 0.5) {
    return min(linkWidth, (maxPointSize * 2.0) / transformationMatrix[0][0]);
  } else {
    return min(linkWidth, maxPointSize / transformationMatrix[0][0]);
  }
}

float calculateArrowWidth(float arrowWidth) {
  if (scaleLinksOnZoom > 0.0) {
    return arrowWidth;
  } else {
    // Apply the same scaling logic as calculateLinkWidth to maintain proportionality
    arrowWidth = arrowWidth / transformationMatrix[0][0];
    // Apply the same non-linear scaling to avoid extreme widths
    arrowWidth *= min(5.0, max(1.0, transformationMatrix[0][0] * 0.01));
    return arrowWidth;
  }
}

void main() {
  pos = position;
  linkIndex = linkIndices;
  vLinkStyle = linkStyle;

  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  vec4 pointPositionA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 pointPositionB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = pointPositionA.xy;
  vec2 b = pointPositionB.xy;

  // Skip links touching an absent (NaN position) point — interpolating from a NaN
  // endpoint would produce garbage geometry. Collapse the link off-screen. This only
  // catches snap removals: an animated removal freezes the endpoint at its last real
  // position, so absence must be read from the exit texture below.
  if (isnan(a.x) || isnan(a.y) || isnan(b.x) || isnan(b.y)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Exit status of both endpoints (R = previous absence, G = current absence). A link
  // is only as present as its endpoints.
  vec4 exitStatusA = texelFetch(exitTexture, pointTexelA, 0);
  vec4 exitStatusB = texelFetch(exitTexture, pointTexelB, 0);

  // Picking must not report a link to a removed point even mid-fade — same rule as
  // point picking, which excludes on current absence.
  if (renderMode > 0.0 && (exitStatusA.g > 0.5 || exitStatusB.g > 0.5)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Visible pass: fade the link with the same animated exit ramp the point fade uses
  // (blend R→G during a position transition, settled G otherwise), so a removed
  // point's links fade out in sync with it instead of dangling at full opacity.
  float exitA = animatePositions > 0.0 ? mix(exitStatusA.r, exitStatusA.g, transitionProgress) : exitStatusA.g;
  float exitB = animatePositions > 0.0 ? mix(exitStatusB.r, exitStatusB.g, transitionProgress) : exitStatusB.g;
  float exitPresence = (1.0 - exitA) * (1.0 - exitB);
  if (exitPresence <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Sample the source/target point colors so the fragment shader can build a gradient
  // along the link. Skipped entirely when the gradient is off — the fragment shader
  // only reads these varyings inside its own gradient branch, keyed on the same flag.
  // The texture mirrors GraphData.pointColors, so channels may be NaN ("use the
  // default") — resolve them with the endpoint's exit ramp, like the point draw.
  if (linkColorInterpolateFromEndpoints > 0.5) {
    vEndpointColorA = resolveColor(texelFetch(pointColorsTexture, pointTexelA, 0), exitA);
    vEndpointColorB = resolveColor(texelFetch(pointColorsTexture, pointTexelB, 0), exitB);
  }

  // Calculate direction vector and its perpendicular
  vec2 xBasis = b - a;
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));

  // Calculate link distance and control point for curved link
  float linkDist = length(xBasis);
  float h = curvedLinkControlPointDistance;
  vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;

  // Convert link distance to screen pixels
  float linkDistPx = linkDist * transformationMatrix[0][0];

  // Dash/dot pattern space. When links keep a constant on-screen size (scaleLinksOnZoom = false)
  // the pattern is measured in screen pixels (fixed dash size, but it slides as the link's
  // on-screen length changes with zoom). When links scale with zoom it is measured in world units,
  // which locks the pattern to the link so it scales with zoom instead of crawling.
  float dashUnitScale = scaleLinksOnZoom > 0.0 ? 1.0 : transformationMatrix[0][0];
  vLinkDashSpan = linkDist * dashUnitScale;

  // Defaults stay live during a data transition, matching point fill, size, and stroke
  // channels: a config change applies immediately rather than becoming part of the queued
  // data transition. Capturing only the source default here would still let a NaN target
  // move, and would make links disagree with points.
  float lineWidthBase = animateWidths > 0.0
    ? mix(isnan(sourceWidth) ? linkDefaultWidth : sourceWidth, isnan(targetWidth) ? linkDefaultWidth : targetWidth, transitionProgress)
    : (isnan(targetWidth) ? linkDefaultWidth : targetWidth);
  vec4 lineColor = animateColors > 0.0
    ? mix(mix(sourceColor, linkDefaultColor, isnan(sourceColor)), mix(targetColor, linkDefaultColor, isnan(targetColor)), transitionProgress)
    : mix(targetColor, linkDefaultColor, isnan(targetColor));
  
  // Calculate line width using the width scale
  float linkWidth = lineWidthBase * widthScale;
  // A width of 0 draws nothing, as a point of size 0 does: culled here, before the hover and
  // focus increases and the one-pixel floor could widen an absent link. Not pickable either.
  if (linkWidth <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float k = 2.0;
  // Arrow width is proportionally larger than the line width
  float arrowWidth = linkWidth * k;
  arrowWidth *= linkArrowsSizeScale;

  // Ensure arrow width difference is non-negative to prevent unwanted changes to link width
  float arrowWidthDifference = max(0.0, arrowWidth - linkWidth);

  // Calculate arrow width in pixels
  float arrowWidthPx = calculateArrowWidth(arrowWidth);

  // Calculate arrow length proportional to its width
  // 0.866 is approximately sqrt(3)/2 - related to equilateral triangle geometry
  // Cap the length to avoid overly long arrows on short links
  arrowLength = min(0.3, (0.866 * arrowWidthPx * 2.0) / linkDist);

  useArrow = arrow;
  if (useArrow > 0.5) {
    linkWidth += arrowWidthDifference;
  }

  arrowWidthFactor = arrowWidthDifference / linkWidth;

  // Calculate final link width in pixels with smoothing
  float linkWidthPx = calculateLinkWidth(linkWidth);
    
  if (renderMode > 0.0) {
    // Add 5 pixels padding for better hover detection
    linkWidthPx += 5.0 / transformationMatrix[0][0];
    // Match the visible-pass width increases so the pickable area covers the full rendered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  } else {
    // Add pixel increase if this is the hovered link
    if (hoveredLinkIndex == linkIndex) {
      linkWidthPx += hoveredLinkWidthIncrease / transformationMatrix[0][0];
    }
    // Add pixel increase if this is the focused link
    if (focusedLinkIndex == linkIndex) {
      linkWidthPx += focusedLinkWidthIncrease / transformationMatrix[0][0];
    }
  }
  // Center a one-ramp-wide fade on each stroke edge.
  // Strokes thinner than the ramp use the ramp width with reduced alpha.
  // Units: EDGE_RAMP_PX is device px; / pixelRatio → CSS px; / k → world, k = transformationMatrix[0][0]
  // (the matrix carries no DPR). Widths are extruded in world space, so unlike gl_PointSize they
  // never multiply by pixelRatio. The *Px values below are world units.
  float smoothingPx = (EDGE_RAMP_PX / pixelRatio) / transformationMatrix[0][0];
  float thinAlpha = min(linkWidthPx / smoothingPx, 1.0);
  float minWidthPx = smoothingPx;
  if (linkBlending < 0.5) {
    // Unblended strokes cannot be dimmed: the fragment cuts them at the edge instead, and a
    // stroke under a device pixel is drawn one pixel wide (its body, when it has an arrowhead).
    thinAlpha = 1.0;
    float bodyShare = useArrow > 0.5 ? 1.0 - arrowWidthFactor : 1.0;
    // One device px → world, the same chain as the ramp.
    minWidthPx = (1.0 / pixelRatio) / transformationMatrix[0][0] / bodyShare;
  }
  linkWidthPx = max(linkWidthPx, minWidthPx) + smoothingPx;
  smoothing = smoothingPx / linkWidthPx;

  // Quad width (stroke + ramp) in vLinkDashSpan's pattern-space units; the fragment takes the ramp back off.
  vLinkDashWidth = linkWidthPx * dashUnitScale;



  // Calculate final color with opacity based on link distance
  vec3 rgbColor = lineColor.rgb;
  // Adjust opacity based on link distance
  float opacity = lineColor.a * linkOpacity * max(linkVisibilityMinTransparency, map(linkDistPx, linkVisibilityDistanceRange.g, linkVisibilityDistanceRange.r, 0.0, 1.0));
  // Fade with the exit ramp of the endpoints (1 = both fully present).
  opacity *= exitPresence;
  // A stroke drawn at ramp width: alpha scales it back to its true width.
  opacity *= thinAlpha;

  // Apply greyed-out status from the link status texture. Blended rendering dims
  // greyed links by greyoutOpacity. Unblended rendering hides them instead: alpha is
  // ignored at write time, links render opaque and can only overwrite each other, so a
  // dimmed link drawn later would cut into highlighted links; collapsing the instance
  // also skips its fill cost. Runs in the picking pass too — a hidden link is not
  // hoverable, matching what is on screen.
  if (isLinkHighlightingActive > 0.0 && linkStatusTextureSize > 0.0) {
    int statusTexSize = int(linkStatusTextureSize);
    int statusIndex = int(linkIndices);
    ivec2 statusTexel = ivec2(statusIndex % statusTexSize, statusIndex / statusTexSize);
    vec4 linkStatusValue = texelFetch(linkStatus, statusTexel, 0);
    if (linkStatusValue.r > 0.0) {
      if (linkBlending < 0.5) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
      }
      opacity *= greyoutOpacity;
    }
  }

  // Pass final color to fragment shader. Hover color is applied in the fragment
  // shader, after the endpoint gradient, so it wins for gradient links too.
  rgbaColor = vec4(rgbColor, opacity);

  // Calculate position on the curved path
  float t = position.x;
  float w = curvedWeight;
  
  float tPrev = t - 1.0 / curvedLinkSegments;
  float tNext = t + 1.0 / curvedLinkSegments;
  
  vec2 pointCurr = conicParametricCurve(a, b, controlPoint, t, w);
  
  vec2 pointPrev = conicParametricCurve(a, b, controlPoint, max(0.0, tPrev), w);
  vec2 pointNext = conicParametricCurve(a, b, controlPoint, min(tNext, 1.0), w);
  
  vec2 xBasisCurved = pointNext - pointPrev;
  vec2 yBasisCurved = normalize(vec2(-xBasisCurved.y, xBasisCurved.x));
  
  pointCurr += yBasisCurved * linkWidthPx * position.y;
  
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointCurr - worldOrigin) * (2.0 / screenSize);
  
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}
`,ah=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}
`,oh=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointA;
in vec2 pointB;
in float linkIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledLinksUniforms {
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
  float curvedWeight;
  float curvedLinkControlPointDistance;
  float curvedLinkSegments;
} fillSampledLinks;

#define transformationMatrix fillSampledLinks.transformationMatrix
#define worldOrigin fillSampledLinks.worldOrigin
#define screenSize fillSampledLinks.screenSize
#define curvedWeight fillSampledLinks.curvedWeight
#define curvedLinkControlPointDistance fillSampledLinks.curvedLinkControlPointDistance
#define curvedLinkSegments fillSampledLinks.curvedLinkSegments
#else
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float curvedWeight;
uniform float curvedLinkControlPointDistance;
uniform float curvedLinkSegments;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexelA = ivec2(pointA);
  ivec2 pointTexelB = ivec2(pointB);

  // Skip a link touching an absent (faded-out) point. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexelA, 0).g > 0.5 ||
      texelFetch(exitTexture, pointTexelB, 0).g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 posA = texelFetch(positionsTexture, pointTexelA, 0);
  vec4 posB = texelFetch(positionsTexture, pointTexelB, 0);
  vec2 a = posA.rg;
  vec2 b = posB.rg;

  vec2 tangent = b - a;
  float angle = -atan(tangent.y, tangent.x);

  vec2 mid;
  if (curvedLinkSegments <= 1.0) {
    mid = (a + b) * 0.5;
  } else if (curvedLinkControlPointDistance != 0.0 && curvedWeight != 0.0) {
    vec2 xBasis = b - a;
    vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
    float linkDist = length(xBasis);
    float h = curvedLinkControlPointDistance;
    vec2 controlPoint = (a + b) / 2.0 + yBasis * linkDist * h;
    mid = conicParametricCurve(a, b, controlPoint, 0.5, curvedWeight);
  } else {
    mid = (a + b) * 0.5;
  }

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (mid - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  rgba = vec4(linkIndices, mid.x, mid.y, angle);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}
`,sh=class{constructor(e,t){this.buffer=null,this.sync=null,this.isInFlight=!1,this.gl=e,this.data=new Float32Array(t)}get inFlight(){return this.isInFlight}get isPending(){return!this.isInFlight||!this.sync?!1:this.gl.clientWaitSync(this.sync,0,0)===this.gl.TIMEOUT_EXPIRED}issue(e,t,n,r,i){if(this.isInFlight)return!1;let{gl:a}=this;if(r*i*4>this.data.length||(this.buffer||=a.createBuffer(),!this.buffer))return!1;let o=a.getParameter(a.READ_FRAMEBUFFER_BINDING);return a.bindFramebuffer(a.READ_FRAMEBUFFER,e),a.bindBuffer(a.PIXEL_PACK_BUFFER,this.buffer),a.bufferData(a.PIXEL_PACK_BUFFER,this.data.byteLength,a.STREAM_READ),a.readPixels(t,n,r,i,a.RGBA,a.FLOAT,0),a.bindBuffer(a.PIXEL_PACK_BUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,o),this.sync=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),a.flush(),this.isInFlight=this.sync!==null,this.isInFlight}poll(){if(!this.isInFlight||!this.sync||!this.buffer)return null;let{gl:e}=this,t=e.clientWaitSync(this.sync,0,0);return t===e.TIMEOUT_EXPIRED||(e.deleteSync(this.sync),this.sync=null,this.isInFlight=!1,t!==e.ALREADY_SIGNALED&&t!==e.CONDITION_SATISFIED)?null:(e.bindBuffer(e.PIXEL_PACK_BUFFER,this.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,this.data),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),this.data)}cancel(){this.sync&&=(this.gl.deleteSync(this.sync),null),this.isInFlight=!1}destroy(){this.cancel(),this.buffer&&=(this.gl.deleteBuffer(this.buffer),null)}},ch=.5,lh=1536,uh=9;function dh(e,t){if(e.length!==t.length)return!1;for(let[n,r]of e.entries())if(r!==t[n])return!1;return!0}function fh(e,t){let n=Math.min(ch,lh/Math.max(e,t));return{width:Math.max(uh,Math.ceil(e*n)),height:Math.max(uh,Math.ceil(t*n))}}function ph(e,t,n,r,i,a){let o=e/i*n,s=t/a*r,c=Math.floor(uh/2);return{x:Math.min(Math.max(Math.round(o)-c,0),e-uh),y:Math.min(Math.max(Math.round(s)-c,0),t-uh),centerX:o,centerY:s}}function mh(e){let t=e[0];return e[3]>0&&t>=0?t:void 0}function hh(e,t,n){let r=-1,i=[0,0],a=1/0;for(let o=0;o<uh;o+=1)for(let s=0;s<uh;s+=1){let c=(o*uh+s)*4,l=e[c];if(l<0)continue;let u=s+.5-t,d=o+.5-n,f=u*u+d*d;f<a&&(a=f,r=l,i=[e[c+1],e[c+2]])}if(!(r<0))return{index:r,position:i}}var gh=e=>{let t=hm().exponent(2).range([0,1]).domain([-1,1]),n=Dp(0,e).map(t=>-.5+t/e);n.push(.5);let r=Array(n.length*2);return n.forEach((e,n)=>{r[n*2]=[t(e*2),.5],r[n*2+1]=[t(e*2),-.5]}),r};function _h(e){let t=new Float32Array(e*e*2);for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=n*e*2+r*2;t[i+0]=r,t[i+1]=n}return t}function vh(e,t,n){return!t||t.byteLength!==n.byteLength?(t&&!t.destroyed&&t.destroy(),e.createBuffer({data:n,usage:u.VERTEX|u.COPY_DST})):(t.write(n),t)}function yh(e,t,n,r,i,a){let o=i?i.length/a:0,s=t.length/a;if(o===s&&n&&!n.destroyed&&r&&!r.destroyed){let e=r,a=n;return a.write(t),{source:e,target:a,previous:new Float32Array(t),sourceData:i??new Float32Array(t)}}let c=new Float32Array(t.length),l=Math.min(o,s);for(let e=0;e<l*a;e+=1)c[e]=i?.[e]??t[e]??0;for(let e=l*a;e<t.length;e+=1)c[e]=t[e]??0;return n&&!n.destroyed&&n.destroy(),r&&!r.destroyed&&r.destroy(),{source:e.createBuffer({data:c,usage:u.VERTEX|u.COPY_DST}),target:e.createBuffer({data:t,usage:u.VERTEX|u.COPY_DST}),previous:new Float32Array(t),sourceData:c}}function X(e,t){return t*(b.getInfo(e).bytesPerPixel??0)}function Z(e,t){return!e||e.length!==2?t:[e[0],e[1]]}function Q(e,t){return!e||e.length!==4?t:[e[0],e[1],e[2],e[3]]}var bh=e=>Number.isInteger(e)?e.toFixed(1):String(e),xh=class extends eh{constructor(){super(...arguments),this.isLinkIndexBufferStale=!0,this.linkStatusTextureSize=0,this.transitionProgress=1,this.shouldAnimateLinkColors=!1,this.shouldAnimateLinkWidths=!1,this.shouldAnimatePositions=!1}get hasPendingPickReadback(){return this.pickingReadback?.inFlight??!1}get isPickReadbackPending(){return this.pickingReadback?.isPending??!1}initPrograms(){let{device:e,config:t,store:n,data:r}=this;this.updateLinkIndexFbo(),this.isLinkIndexBufferStale=!0,this.curveLineGeometry||this.updateCurveLineGeometry();let i=this.data.linksNumber??0;this.pointABuffer||=e.createBuffer({data:new Float32Array(i*2),usage:u.VERTEX|u.COPY_DST}),this.pointBBuffer||=e.createBuffer({data:new Float32Array(i*2),usage:u.VERTEX|u.COPY_DST}),this.arrowBuffer||=e.createBuffer({data:new Float32Array(i),usage:u.VERTEX|u.COPY_DST}),this.linkStyleBuffer||=e.createBuffer({data:new Float32Array(i),usage:u.VERTEX|u.COPY_DST}),this.linkIndexBuffer||=e.createBuffer({data:new Float32Array(i),usage:u.VERTEX|u.COPY_DST}),this.drawLineUniformStore||=new j(e,{drawLineUniforms:{uniformTypes:{transformationMatrix:`mat4x4<f32>`,widthScale:`f32`,linkArrowsSizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,linkVisibilityDistanceRange:`vec2<f32>`,linkVisibilityMinTransparency:`f32`,linkOpacity:`f32`,greyoutOpacity:`f32`,curvedWeight:`f32`,curvedLinkControlPointDistance:`f32`,curvedLinkSegments:`f32`,scaleLinksOnZoom:`f32`,maxPointSize:`f32`,renderMode:`f32`,hoveredLinkIndex:`f32`,hoveredLinkWidthIncrease:`f32`,isLinkHighlightingActive:`f32`,linkStatusTextureSize:`f32`,focusedLinkIndex:`f32`,focusedLinkWidthIncrease:`f32`,transitionProgress:`f32`,animateColors:`f32`,animateWidths:`f32`,animatePositions:`f32`,pointDefaultColor:`vec4<f32>`,linkDefaultColor:`vec4<f32>`,linkDefaultWidth:`f32`,linkColorInterpolateFromEndpoints:`f32`,linkBlending:`f32`,pixelRatio:`f32`},defaultUniforms:{transformationMatrix:n.transformationMatrix4x4,widthScale:t.linkWidthScale,linkArrowsSizeScale:t.linkArrowsSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),linkVisibilityDistanceRange:Z(t.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:t.linkVisibilityMinTransparency,linkOpacity:t.linkOpacity,greyoutOpacity:t.linkGreyoutOpacity,curvedWeight:t.curvedLinkWeight,curvedLinkControlPointDistance:t.curvedLinkControlPointDistance,curvedLinkSegments:t.curvedLinks?t.curvedLinkSegments:1,scaleLinksOnZoom:+!!t.scaleLinksOnZoom,maxPointSize:n.maxPointSize,renderMode:0,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkWidthIncrease:t.hoveredLinkWidthIncrease,isLinkHighlightingActive:0,linkStatusTextureSize:0,focusedLinkIndex:t.focusedLinkIndex??-1,focusedLinkWidthIncrease:t.focusedLinkWidthIncrease,transitionProgress:1,animateColors:0,animateWidths:0,animatePositions:0,pointDefaultColor:Q(Em(t.pointDefaultColor),[0,0,0,1]),linkDefaultColor:Q(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:t.linkDefaultWidth,linkColorInterpolateFromEndpoints:+!!t.linkColorInterpolateFromEndpoints,linkBlending:+!!t.linkBlending,pixelRatio:t.pixelRatio}},drawLineFragmentUniforms:{uniformTypes:{renderMode:`f32`,linkDashLength:`f32`,linkDashGap:`f32`,linkColorInterpolateFromEndpoints:`f32`,hoveredLinkIndex:`f32`,hoveredLinkColor:`vec4<f32>`,linkBlending:`f32`,pickingAlpha:`f32`,pickingIndexOffset:`f32`},defaultUniforms:{pickingAlpha:1,pickingIndexOffset:0,renderMode:0,linkDashLength:t.linkDashLength,linkDashGap:t.linkDashGap,linkColorInterpolateFromEndpoints:+!!t.linkColorInterpolateFromEndpoints,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkColor:Q(n.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:+!!t.linkBlending}}}),this.drawCurveCommand||=this.createDrawCurveCommand(this.getLinkBlendParameters(this.config.linkBlending)),this.isLinkBlendingActive=this.config.linkBlending,this.fillSampledLinksUniformStore||=new j(e,{fillSampledLinksUniforms:{uniformTypes:{transformationMatrix:`mat4x4<f32>`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,curvedWeight:`f32`,curvedLinkControlPointDistance:`f32`,curvedLinkSegments:`f32`},defaultUniforms:{transformationMatrix:n.transformationMatrix4x4,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),curvedWeight:t.curvedLinkWeight,curvedLinkControlPointDistance:t.curvedLinkControlPointDistance,curvedLinkSegments:t.curvedLinks?t.curvedLinkSegments:1}}}),this.fillSampledLinksFboCommand||=new G(e,{fs:ah,vs:oh,modules:[th],topology:`point-list`,vertexCount:r.linksNumber??0,attributes:{...this.pointABuffer&&{pointA:this.pointABuffer},...this.pointBBuffer&&{pointB:this.pointBBuffer},...this.linkIndexBuffer&&{linkIndices:this.linkIndexBuffer}},bufferLayout:[{name:`pointA`,format:`float32x2`},{name:`pointB`,format:`float32x2`},{name:`linkIndices`,format:`float32`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledLinksUniforms:this.fillSampledLinksUniformStore.getManagedUniformBuffer(`fillSampledLinksUniforms`)},parameters:Y}),this.updateSampledLinksGrid(),this.updateLinkStatus()}drawPicking(e,t,n=0){let{points:r}=this;if(!r||!r.currentPositionTexture||r.currentPositionTexture.destroyed||(r.exitTexture||r.updateExit(),!r.exitTexture||r.exitTexture.destroyed)||(this.pointABuffer&&this.pointBBuffer||this.updatePointsBuffer(),this.targetColorBuffer||this.updateColor(),this.targetWidthBuffer||this.updateWidth(),this.arrowBuffer||this.updateArrow(),this.linkStyleBuffer||this.updateStyle(),this.curveLineGeometry||this.updateCurveLineGeometry(),!this.drawLineUniformStore||!this.linkStatusTexture)||!this.data.linksNumber)return;this.drawPickingCommand||=this.createDrawCurveCommand(Y),this.drawPickingCommand.setAttributes(this.getDrawCurveCommandAttributes()),this.drawPickingCommand.setVertexCount(this.curveLineGeometry?.length??0);let i=this.getDrawUniforms();this.drawLineUniformStore.setUniforms({drawLineUniforms:{...i.drawLineUniforms,renderMode:3},drawLineFragmentUniforms:{...i.drawLineFragmentUniforms,renderMode:3,pickingAlpha:t,pickingIndexOffset:n}}),this.drawPickingCommand.setBindings(this.getDrawBindings(r)),this.drawPickingCommand.setInstanceCount(this.data.linksNumber),this.drawPickingCommand.draw(e)}draw(e){let{points:t}=this;t&&(!t.currentPositionTexture||t.currentPositionTexture.destroyed||(t.exitTexture||t.updateExit(),t.exitTexture&&!t.exitTexture.destroyed&&(this.pointABuffer&&this.pointBBuffer||this.updatePointsBuffer(),this.targetColorBuffer||this.updateColor(),this.targetWidthBuffer||this.updateWidth(),this.arrowBuffer||this.updateArrow(),this.linkStyleBuffer||this.updateStyle(),this.curveLineGeometry||this.updateCurveLineGeometry(),this.drawCurveCommand&&this.drawLineUniformStore&&this.linkStatusTexture&&(this.updateLinkBlending(),this.drawLineUniformStore.setUniforms(this.getDrawUniforms()),this.drawCurveCommand.setBindings(this.getDrawBindings(t)),this.drawCurveCommand.setInstanceCount(this.data.linksNumber??0),this.drawCurveCommand.draw(e)))))}updateLinkIndexFbo(){var e;let{device:t,store:n}=this;if(!this.store.isLinkHoveringEnabled)return;let r=n.screenSize??[0,0],i=r[0],a=r[1];if(!i||!a)return;let o=this.previousScreenSize?.[0]!==i||this.previousScreenSize?.[1]!==a;(!this.linkIndexTexture||o)&&((e=this.pickingReadback)==null||e.cancel(),this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=t.createTexture({width:i,height:a,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST}),this.linkIndexTexture.copyImageData({data:new Float32Array(i*a*4).fill(0),bytesPerRow:X(`rgba32float`,i),mipLevel:0,x:0,y:0}),this.linkIndexFbo=t.createFramebuffer({width:i,height:a,colorAttachments:[this.linkIndexTexture]}),this.previousScreenSize=[i,a],this.isLinkIndexBufferStale=!0)}updateSampledLinksGrid(){let{store:{screenSize:e},config:{linkSamplingDistance:t},device:n}=this,r=t??Math.min(...e)/2;r===0&&(r=J.linkSamplingDistance);let i=Math.ceil(e[0]/r),a=Math.ceil(e[1]/r);i===0||a===0||this.sampledLinksFbo&&this.sampledLinksFbo.width===i&&this.sampledLinksFbo.height===a||(this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=n.createFramebuffer({width:i,height:a,colorAttachments:[`rgba32float`]}))}updatePointsBuffer(){let{device:e,data:t,store:n}=this;if(t.linksNumber&&t.pointsNumber||this.releaseStatusState(),t.linksNumber===void 0||t.links===void 0||!n.pointsTextureSize)return;this.isLinkIndexBufferStale=!0,this.discardPendingPick();let r=new Float32Array(t.linksNumber*2),i=new Float32Array(t.linksNumber*2);for(let e=0;e<t.linksNumber;e++){let a=t.links[e*2],o=t.links[e*2+1],s=t.isPointIndex(a)&&t.isPointIndex(o),c=s?a:0,l=s?o:0,u=c%n.pointsTextureSize,d=Math.floor(c/n.pointsTextureSize),f=l%n.pointsTextureSize,p=Math.floor(l/n.pointsTextureSize);r[e*2]=u,r[e*2+1]=d,i[e*2]=f,i[e*2+1]=p}let a=(this.pointABuffer?.byteLength??0)/(Float32Array.BYTES_PER_ELEMENT*2);!this.pointABuffer||a!==t.linksNumber?(this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=e.createBuffer({data:r,usage:u.VERTEX|u.COPY_DST})):this.pointABuffer.write(r),!this.pointBBuffer||a!==t.linksNumber?(this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=e.createBuffer({data:i,usage:u.VERTEX|u.COPY_DST})):this.pointBBuffer.write(i);let o=new Float32Array(t.linksNumber);for(let e=0;e<t.linksNumber;e++)o[e]=e;!this.linkIndexBuffer||a!==t.linksNumber?(this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=e.createBuffer({data:o,usage:u.VERTEX|u.COPY_DST})):this.linkIndexBuffer.write(o),this.setDrawCurveCommandAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.fillSampledLinksFboCommand&&this.fillSampledLinksFboCommand.setAttributes({pointA:this.pointABuffer,pointB:this.pointBBuffer,linkIndices:this.linkIndexBuffer}),this.updateSampledLinksGrid(),this.config.highlightedLinkIndices!==void 0&&this.updateLinkStatus()}updateColor(){let{data:e}=this,t=e.linksNumber??0;this.isLinkIndexBufferStale=!0;let n=e.linkColors??new Float32Array(t*4).fill(0),{source:r,target:i,previous:a}=yh(this.device,n,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=r,this.targetColorBuffer=i,this.previousColorData=a,this.setDrawCurveCommandAttributes({...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer}})}updateWidth(){let{data:e}=this,t=e.linksNumber??0;this.isLinkIndexBufferStale=!0;let n=e.linkWidths??new Float32Array(t).fill(0),{source:r,target:i,previous:a,sourceData:o}=yh(this.device,n,this.sourceWidthBuffer,this.targetWidthBuffer,this.previousWidthData,1);this.sourceWidthBuffer=r,this.targetWidthBuffer=i,this.previousWidthData=a,this.sourceWidthData=o,this.setDrawCurveCommandAttributes({...this.sourceWidthBuffer&&{sourceWidth:this.sourceWidthBuffer},...this.targetWidthBuffer&&{targetWidth:this.targetWidthBuffer}})}updateArrow(){let{device:e,data:t}=this;this.isLinkIndexBufferStale=!0;let n=t.linksNumber??0,r=t.linkArrows?new Float32Array(t.linkArrows):new Float32Array(n);this.arrowBuffer=vh(e,this.arrowBuffer,r),this.setDrawCurveCommandAttributes({arrow:this.arrowBuffer})}updateStyle(){let{device:e,data:t}=this;t.linksNumber===void 0||t.linkStyles===void 0||(this.linkStyleBuffer=vh(e,this.linkStyleBuffer,t.linkStyles),this.setDrawCurveCommandAttributes({linkStyle:this.linkStyleBuffer}))}releaseStatusState(){this.linkStatusState=void 0}updateLinkStatus(){let{device:e,config:t,data:n}=this,r=n.linksNumber??0;if(this.isLinkIndexBufferStale=!0,!r||!n.pointsNumber){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder();return}let{highlightedLinkIndices:i}=t;if(i===void 0){this.releaseStatusState(),this.linkStatusTexture||this.ensureLinkStatusPlaceholder(),this.linkStatusTextureSize=0;return}let a=Math.ceil(Math.sqrt(r));this.linkStatusTextureSize=a;let o=a*a*4;this.linkStatusState?.length!==o&&(this.linkStatusState=new Float32Array(o));let s=this.linkStatusState;for(let e=0;e<r;e++)s[e*4]=1;for(let e of i)Number.isInteger(e)&&e>=0&&e<r&&(s[e*4]=0);let c={data:s,bytesPerRow:X(`rgba32float`,a),mipLevel:0,x:0,y:0};this.linkStatusTexture&&this.linkStatusTexture.width===a&&this.linkStatusTexture.height===a||(this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=e.createTexture({width:a,height:a,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST})),this.linkStatusTexture.copyImageData(c)}updateCurveLineGeometry(){var e,t;let{device:n,config:{curvedLinks:r,curvedLinkSegments:i}}=this;this.isLinkIndexBufferStale=!0,this.curveLineGeometry=gh(r?i:1);let a=new Float32Array(this.curveLineGeometry.length*2);for(let e=0;e<this.curveLineGeometry.length;e++)a[e*2]=this.curveLineGeometry[e][0],a[e*2+1]=this.curveLineGeometry[e][1];!this.curveLineBuffer||this.curveLineBuffer.byteLength!==a.byteLength?(this.curveLineBuffer&&!this.curveLineBuffer.destroyed&&this.curveLineBuffer.destroy(),this.curveLineBuffer=n.createBuffer({data:a,usage:u.VERTEX|u.COPY_DST})):this.curveLineBuffer.write(a),this.setDrawCurveCommandAttributes({position:this.curveLineBuffer}),(e=this.drawCurveCommand)==null||e.setVertexCount(this.curveLineGeometry.length),(t=this.drawCurvePickingCommand)==null||t.setVertexCount(this.curveLineGeometry.length)}updateLinkBlending(){var e;let t=this.config.linkBlending;t!==this.isLinkBlendingActive&&((e=this.drawCurveCommand)==null||e.setParameters(this.getLinkBlendParameters(t)),this.isLinkBlendingActive=t,this.isLinkIndexBufferStale=!0)}getSampledLinkPositionsMap(){let e=new Map;if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return e;let t=this.points;if(!(t!=null&&t.currentPositionTexture)||t.currentPositionTexture.destroyed||!t.exitTexture||t.exitTexture.destroyed)return e;if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:Z(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.config.curvedLinks?this.config.curvedLinkSegments:1}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:t.currentPositionTexture,exitTexture:t.exitTexture});let e=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(e),e.end()}let n=Om(this.device,this.sampledLinksFbo);for(let t=0;t<n.length/4;t++){let r=n[t*4],i=n[t*4+1],a=n[t*4+2],o=n[t*4+3];r!==void 0&&r>=0&&i!==void 0&&a!==void 0&&o!==void 0&&e.set(Math.round(r),[i,a,o])}return e}getSampledLinks(){let e=[],t=[],n=[];if(!this.sampledLinksFbo||this.sampledLinksFbo.destroyed)return{indices:e,positions:t,angles:n};let r=this.points;if(!(r!=null&&r.currentPositionTexture)||r.currentPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed)return{indices:e,positions:t,angles:n};if(this.fillSampledLinksFboCommand&&this.fillSampledLinksUniformStore&&this.sampledLinksFbo){this.fillSampledLinksFboCommand.setVertexCount(this.data.linksNumber??0),this.fillSampledLinksUniformStore.setUniforms({fillSampledLinksUniforms:{transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:Z(this.store.screenSize,[0,0]),curvedWeight:this.config.curvedLinkWeight,curvedLinkControlPointDistance:this.config.curvedLinkControlPointDistance,curvedLinkSegments:this.config.curvedLinks?this.config.curvedLinkSegments:1}}),this.fillSampledLinksFboCommand.setBindings({positionsTexture:r.currentPositionTexture,exitTexture:r.exitTexture});let e=this.device.beginRenderPass({framebuffer:this.sampledLinksFbo,clearColor:[-1,-1,-1,-1]});this.fillSampledLinksFboCommand.draw(e),e.end()}let i=Om(this.device,this.sampledLinksFbo);for(let r=0;r<i.length/4;r++){let a=i[r*4],o=i[r*4+1],s=i[r*4+2],c=i[r*4+3];a!==void 0&&a>=0&&o!==void 0&&s!==void 0&&c!==void 0&&(e.push(Math.round(a)),t.push(o,s),n.push(c))}return{indices:e,positions:t,angles:n}}updateLinkIndexBuffer(){if(!this.isLinkIndexBufferStale)return;this.updateLinkIndexFbo();let{config:e,points:t,store:n}=this;if(!t||!t.currentPositionTexture||t.currentPositionTexture.destroyed||(t.exitTexture||t.updateExit(),!t.exitTexture||t.exitTexture.destroyed)||!this.data.linksNumber||!this.store.isLinkHoveringEnabled||!this.linkIndexFbo||!this.drawLineUniformStore||!this.linkStatusTexture||!this.linkIndexTexture||this.linkIndexTexture.destroyed)return;this.drawCurvePickingCommand||=this.createDrawCurveCommand(this.getLinkBlendParameters(!1));let r=e.highlightedLinkIndices!==void 0;this.drawLineUniformStore.setUniforms({drawLineUniforms:{transformationMatrix:n.transformationMatrix4x4,widthScale:e.linkWidthScale,linkArrowsSizeScale:e.linkArrowsSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),linkVisibilityDistanceRange:Z(e.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:e.linkVisibilityMinTransparency,linkOpacity:e.linkOpacity,greyoutOpacity:e.linkGreyoutOpacity,curvedWeight:e.curvedLinkWeight,curvedLinkControlPointDistance:e.curvedLinkControlPointDistance,curvedLinkSegments:e.curvedLinks?e.curvedLinkSegments:1,scaleLinksOnZoom:+!!e.scaleLinksOnZoom,maxPointSize:n.maxPointSize,renderMode:1,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkWidthIncrease:e.hoveredLinkWidthIncrease,isLinkHighlightingActive:+!!r,linkStatusTextureSize:this.linkStatusTextureSize,focusedLinkIndex:e.focusedLinkIndex??-1,focusedLinkWidthIncrease:e.focusedLinkWidthIncrease,transitionProgress:this.transitionProgress,animateColors:+!!this.shouldAnimateLinkColors,animateWidths:+!!this.shouldAnimateLinkWidths,animatePositions:+!!this.shouldAnimatePositions,pointDefaultColor:Q(this.data.defaultRgba,[0,0,0,1]),linkDefaultColor:Q(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:e.linkDefaultWidth,linkColorInterpolateFromEndpoints:+!!e.linkColorInterpolateFromEndpoints,linkBlending:+!!e.linkBlending,pixelRatio:e.pixelRatio},drawLineFragmentUniforms:{renderMode:1,linkDashLength:e.linkDashLength,linkDashGap:e.linkDashGap,linkColorInterpolateFromEndpoints:+!!e.linkColorInterpolateFromEndpoints,hoveredLinkIndex:n.hoveredLinkIndex??-1,hoveredLinkColor:Q(n.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:+!!e.linkBlending}}),this.drawCurvePickingCommand.setBindings({positionsTexture:t.currentPositionTexture,linkStatus:this.linkStatusTexture,exitTexture:t.exitTexture,pointColorsTexture:t.pointColorsTexture??t.currentPositionTexture}),this.drawCurvePickingCommand.setInstanceCount(this.data.linksNumber??0);let i=this.device.beginRenderPass({framebuffer:this.linkIndexFbo,clearColor:[0,0,0,0]});this.drawCurvePickingCommand.draw(i),i.end(),this.isLinkIndexBufferStale=!1}pickLinkSync(){this.updateLinkIndexBuffer();let e=this.getCursorPickingPixel();if(e&&this.linkIndexFbo&&!this.linkIndexFbo.destroyed)return mh(Om(this.device,this.linkIndexFbo,e.x,e.y,1,1))}requestPickLink(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updateLinkIndexBuffer(),!this.linkIndexFbo||this.linkIndexFbo.destroyed)return!0;let t=this.device.gl,n=this.linkIndexFbo.handle;if(!t||!n)return!0;this.pickingReadback||=new sh(t,4);let r=this.getCursorPickingPixel();return!r||this.pickingReadback.issue(n,r.x,r.y,1,1)}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel()}takePickLinkResult(){if(!this.pickingReadback)return;let e=this.pickingReadback.poll();if(e)return mh(e)??null}getAnimatedWidth(e,t){let n=this.data.getResolvedLinkWidth(e),r=this.sourceWidthData?.[e],i=r===void 0||Number.isNaN(r)?this.config.linkDefaultWidth:r;return r===void 0?n:i+(n-i)*t}setTransitionProgress(e,t=!1,n=!1,r=!1){e!==this.transitionProgress&&(t||n||r)&&(this.isLinkIndexBufferStale=!0),this.transitionProgress=e,this.shouldAnimateLinkColors=t,this.shouldAnimateLinkWidths=n,this.shouldAnimatePositions=r}destroy(){var e,t,n,r,i,a,o;(e=this.drawCurveCommand)==null||e.destroy(),this.drawCurveCommand=void 0,(t=this.drawPickingCommand)==null||t.destroy(),this.drawPickingCommand=void 0,(n=this.drawCurvePickingCommand)==null||n.destroy(),this.drawCurvePickingCommand=void 0,this.isLinkBlendingActive=void 0,(r=this.fillSampledLinksFboCommand)==null||r.destroy(),this.fillSampledLinksFboCommand=void 0,(i=this.pickingReadback)==null||i.destroy(),this.pickingReadback=void 0,this.linkIndexFbo&&!this.linkIndexFbo.destroyed&&this.linkIndexFbo.destroy(),this.linkIndexFbo=void 0,this.sampledLinksFbo&&!this.sampledLinksFbo.destroyed&&this.sampledLinksFbo.destroy(),this.sampledLinksFbo=void 0,this.linkIndexTexture&&!this.linkIndexTexture.destroyed&&this.linkIndexTexture.destroy(),this.linkIndexTexture=void 0,this.linkStatusTexture&&!this.linkStatusTexture.destroyed&&this.linkStatusTexture.destroy(),this.linkStatusTexture=void 0,this.linkStatusState=void 0,this.linkStatusTextureSize=0,(a=this.drawLineUniformStore)==null||a.destroy(),this.drawLineUniformStore=void 0,(o=this.fillSampledLinksUniformStore)==null||o.destroy(),this.fillSampledLinksUniformStore=void 0,this.pointABuffer&&!this.pointABuffer.destroyed&&this.pointABuffer.destroy(),this.pointABuffer=void 0,this.pointBBuffer&&!this.pointBBuffer.destroyed&&this.pointBBuffer.destroy(),this.pointBBuffer=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.sourceWidthBuffer&&!this.sourceWidthBuffer.destroyed&&this.sourceWidthBuffer.destroy(),this.sourceWidthBuffer=void 0,this.targetWidthBuffer&&!this.targetWidthBuffer.destroyed&&this.targetWidthBuffer.destroy(),this.targetWidthBuffer=void 0,this.previousWidthData=void 0,this.sourceWidthData=void 0,this.arrowBuffer&&!this.arrowBuffer.destroyed&&this.arrowBuffer.destroy(),this.arrowBuffer=void 0,this.linkStyleBuffer&&!this.linkStyleBuffer.destroyed&&this.linkStyleBuffer.destroy(),this.linkStyleBuffer=void 0,this.curveLineBuffer&&!this.curveLineBuffer.destroyed&&this.curveLineBuffer.destroy(),this.curveLineBuffer=void 0,this.linkIndexBuffer&&!this.linkIndexBuffer.destroyed&&this.linkIndexBuffer.destroy(),this.linkIndexBuffer=void 0}getCursorPickingPixel(){if(!this.linkIndexFbo||this.linkIndexFbo.destroyed)return;let[e,t]=this.store.screenSize;if(!e||!t)return;let n=Math.floor(this.store.screenMousePosition[0]*(this.linkIndexFbo.width/e)),r=Math.floor(this.store.screenMousePosition[1]*(this.linkIndexFbo.height/t));return{x:Math.min(Math.max(n,0),this.linkIndexFbo.width-1),y:Math.min(Math.max(r,0),this.linkIndexFbo.height-1)}}createDrawCurveCommand(e){if(!this.drawLineUniformStore)throw Error(`Draw line uniforms must be initialized before creating link draw commands`);return new G(this.device,{vs:ih,fs:rh,modules:[th,nh],topology:`triangle-strip`,vertexCount:this.curveLineGeometry?.length??0,attributes:this.getDrawCurveCommandAttributes(),bufferLayout:[{name:`position`,format:`float32x2`},{name:`pointA`,format:`float32x2`,stepMode:`instance`},{name:`pointB`,format:`float32x2`,stepMode:`instance`},{name:`sourceColor`,format:`float32x4`,stepMode:`instance`},{name:`targetColor`,format:`float32x4`,stepMode:`instance`},{name:`sourceWidth`,format:`float32`,stepMode:`instance`},{name:`targetWidth`,format:`float32`,stepMode:`instance`},{name:`arrow`,format:`float32`,stepMode:`instance`},{name:`linkIndices`,format:`float32`,stepMode:`instance`},{name:`linkStyle`,format:`float32`,stepMode:`instance`}],defines:{USE_UNIFORM_BUFFERS:!0,EXIT_DEFAULT_COLOR_CHANNEL:bh(0),EDGE_RAMP_PX:bh(1)},bindings:{drawLineUniforms:this.drawLineUniformStore.getManagedUniformBuffer(`drawLineUniforms`),drawLineFragmentUniforms:this.drawLineUniformStore.getManagedUniformBuffer(`drawLineFragmentUniforms`)},parameters:e})}getDrawCurveCommandAttributes(){let e={};return this.curveLineBuffer&&(e.position=this.curveLineBuffer),this.pointABuffer&&(e.pointA=this.pointABuffer),this.pointBBuffer&&(e.pointB=this.pointBBuffer),this.sourceColorBuffer&&(e.sourceColor=this.sourceColorBuffer),this.targetColorBuffer&&(e.targetColor=this.targetColorBuffer),this.sourceWidthBuffer&&(e.sourceWidth=this.sourceWidthBuffer),this.targetWidthBuffer&&(e.targetWidth=this.targetWidthBuffer),this.arrowBuffer&&(e.arrow=this.arrowBuffer),this.linkIndexBuffer&&(e.linkIndices=this.linkIndexBuffer),this.linkStyleBuffer&&(e.linkStyle=this.linkStyleBuffer),e}setDrawCurveCommandAttributes(e){var t,n;(t=this.drawCurveCommand)==null||t.setAttributes(e),(n=this.drawCurvePickingCommand)==null||n.setAttributes(e)}getLinkBlendParameters(e){let t={...Y,cullMode:`back`};return e?{...t,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`}:{...t,blend:!1}}ensureLinkStatusPlaceholder(){this.linkStatusTexture&&!this.linkStatusTexture.destroyed||(this.linkStatusTexture=this.device.createTexture({width:1,height:1,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST,data:new Float32Array(4).fill(0)}),this.linkStatusTextureSize=0)}getDrawUniforms(){let{config:e,store:t}=this,n=e.highlightedLinkIndices!==void 0,r=t.hostHoveredLinkIndex??t.hoveredLinkIndex??-1;return{drawLineUniforms:{transformationMatrix:t.transformationMatrix4x4,widthScale:e.linkWidthScale,linkArrowsSizeScale:e.linkArrowsSizeScale,worldOrigin:t.worldOrigin,screenSize:Z(t.screenSize,[0,0]),linkVisibilityDistanceRange:Z(e.linkVisibilityDistanceRange,[0,0]),linkVisibilityMinTransparency:e.linkVisibilityMinTransparency,linkOpacity:e.linkOpacity,greyoutOpacity:e.linkGreyoutOpacity,curvedWeight:e.curvedLinkWeight,curvedLinkControlPointDistance:e.curvedLinkControlPointDistance,curvedLinkSegments:e.curvedLinks?e.curvedLinkSegments:1,scaleLinksOnZoom:+!!e.scaleLinksOnZoom,maxPointSize:t.maxPointSize,renderMode:0,hoveredLinkIndex:r,hoveredLinkWidthIncrease:e.hoveredLinkWidthIncrease,isLinkHighlightingActive:+!!n,linkStatusTextureSize:this.linkStatusTextureSize,focusedLinkIndex:e.focusedLinkIndex??-1,focusedLinkWidthIncrease:e.focusedLinkWidthIncrease,transitionProgress:this.transitionProgress,animateColors:+!!this.shouldAnimateLinkColors,animateWidths:+!!this.shouldAnimateLinkWidths,animatePositions:+!!this.shouldAnimatePositions,pointDefaultColor:Q(this.data.defaultRgba,[0,0,0,1]),linkDefaultColor:Q(this.data.linkDefaultRgba,[0,0,0,1]),linkDefaultWidth:e.linkDefaultWidth,linkColorInterpolateFromEndpoints:+!!e.linkColorInterpolateFromEndpoints,linkBlending:+!!e.linkBlending,pixelRatio:e.pixelRatio},drawLineFragmentUniforms:{renderMode:0,linkDashLength:e.linkDashLength,linkDashGap:e.linkDashGap,linkColorInterpolateFromEndpoints:+!!e.linkColorInterpolateFromEndpoints,hoveredLinkIndex:r,hoveredLinkColor:Q(t.hoveredLinkColor,[-1,-1,-1,-1]),linkBlending:+!!e.linkBlending}}}getDrawBindings(e){return{positionsTexture:e.currentPositionTexture,linkStatus:this.linkStatusTexture,exitTexture:e.exitTexture,pointColorsTexture:e.pointColorsTexture??e.currentPositionTexture}}},Sh=class{constructor(e,t){this.eventTransform=Os,this.behavior=Rs().scaleExtent([1e-6,1/0]).filter(e=>!this.config.enableZoom&&(e.type===`wheel`||e.type===`dblclick`||e.type===`touchend`||`touches`in e&&e.touches.length>1)?!1:(!e.ctrlKey||e.type===`wheel`)&&(e.button??0)===0).on(`start`,e=>{var t,n;this.isRunning=!0;let r=!!e.sourceEvent;r&&(this.shouldEnableSimulationDuringZoomOverride=void 0),(n=(t=this.config).onZoomStart)==null||n.call(t,e,r)}).on(`zoom`,e=>{var t,n;this.applyEventTransform(e.transform);let r=!!e.sourceEvent;(n=(t=this.config).onZoom)==null||n.call(t,e,r)}).on(`end`,e=>{var t,n;this.isRunning=!1;let r=!!e.sourceEvent;(n=(t=this.config).onZoomEnd)==null||n.call(t,e,r)}),this.isRunning=!1,this.shouldEnableSimulationDuringZoomOverride=void 0,this.store=e,this.config=t}applyEventTransform(e){this.eventTransform=e;let{eventTransform:{x:t,y:n,k:r},store:{transform:i,screenSize:a}}=this,o=a[0],s=a[1];!o||!s||(Dl(i,o,s),Tl(i,i,[t,n]),El(i,i,[r,r]),Tl(i,i,[o/2,s/2]),El(i,i,[o/2,s/2]),El(i,i,[1,-1]))}getTransform(e,t,n=.1){if(e.length===0)return this.eventTransform;let{store:{screenSize:r}}=this,i=r[0],a=r[1],o=1/0,s=-1/0,c=1/0,l=-1/0;for(let t=0;t<e.length;t+=2){let n=e[t],r=e[t+1];!Number.isFinite(n)||!Number.isFinite(r)||(n<o&&(o=n),n>s&&(s=n),r<c&&(c=r),r>l&&(l=r))}if(!Number.isFinite(o)||!Number.isFinite(c))return this.eventTransform;let u=[this.store.scaleX(o),this.store.scaleX(s)],d=[this.store.scaleY(c),this.store.scaleY(l)];u[0]===u[1]&&(u[0]-=.5,u[1]+=.5),d[0]===d[1]&&(d[0]+=.5,d[1]-=.5);let f=i*(1-n*2)/(u[1]-u[0]),p=a*(1-n*2)/(d[0]-d[1]),m=Mm(t??Math.min(f,p),...this.behavior.scaleExtent()),h=(u[1]+u[0])/2,g=(d[1]+d[0])/2,_=i/2-h*m,v=a/2-g*m;return Os.translate(_,v).scale(m)}getDistanceToPoint(e){let{x:t,y:n,k:r}=this.eventTransform,i=this.getTransform(e,r),a=t-i.x,o=n-i.y;return Math.sqrt(a*a+o*o)}getMiddlePointTransform(e){if(!Number.isFinite(e[0])||!Number.isFinite(e[1]))return this.eventTransform;let{store:{screenSize:t},eventTransform:{x:n,y:r,k:i}}=this,a=t[0],o=t[1],s=(a/2-n)/i,c=(o/2-r)/i,l=this.store.scaleX(e[0]),u=this.store.scaleY(e[1]),d=(s+l)/2,f=(c+u)/2,p=a/2-d,m=o/2-f;return Os.translate(p,m).scale(1)}convertScreenToSpacePosition(e){let{eventTransform:{x:t,y:n,k:r},store:{screenSize:i,worldOrigin:a}}=this,o=i[0],s=i[1],c=(e[0]-t)/r,l=(e[1]-n)/r,u=a[0]-o/2,d=a[1]+s/2;return[u+c,d-l]}convertSpaceToScreenPosition(e){return[this.eventTransform.applyX(this.store.scaleX(e[0])),this.eventTransform.applyY(this.store.scaleY(e[1]))]}convertSpaceToScreenRadius(e){let{config:{scalePointsOnZoom:t,pixelRatio:n},store:{maxPointSize:r},eventTransform:{k:i}}=this,a=e*2;return a*=t?i:Math.min(5,Math.max(1,i*.01)),a<=0?0:Math.min(Math.max(a,1/n),r)/2}},Ch=class{constructor(e,t,n){this.isActive=!1,this.behavior=ws().subject(e=>{if(!(this.transition.isActiveFor(q.Positions)||this.transition.isActiveFor(q.PointSizes)))return this.store.hoveredPoint&&!this.store.isSpaceKeyPressed?{x:e.x,y:e.y}:void 0}).on(`start`,e=>{var t,n;this.store.hoveredPoint&&(this.store.draggingPointIndex=this.store.hoveredPoint.index,this.isActive=!0,(n=(t=this.config).onDragStart)==null||n.call(t,e))}).on(`drag`,e=>{var t,n;(n=(t=this.config).onDrag)==null||n.call(t,e)}).on(`end`,e=>{var t,n;this.isActive=!1,this.store.draggingPointIndex=void 0,(n=(t=this.config).onDragEnd)==null||n.call(t,e)}),this.store=e,this.config=t,this.transition=n}},wh=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
// Per point: (targetX, targetY, strength, hasTarget). \`hasTarget\` is 0 for a point
// without an attractor, so the pass writes zero velocity for it.
uniform highp sampler2D attractorTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAttractorUniforms {
  float alpha;
  float attractorCoefficient;
} forceAttractor;

#define alpha forceAttractor.alpha
#define attractorCoefficient forceAttractor.attractorCoefficient
#else
uniform float alpha;
uniform float attractorCoefficient;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 attractor = texelFetch(attractorTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // no attractor, so no force
  if (attractor.a > 0.5) {
    vec2 distVector = attractor.xy - pointPosition.xy;
    float dist = length(distVector);
    // A point sitting on its target has no direction to normalize; the same test is
    // false for a NaN position, which the integrator leaves untouched anyway.
    if (dist > 0.0) {
      float addV = alpha * dist * attractorCoefficient * attractor.b;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}
`,$=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord; // Vertex coordinates in normalized device coordinates

void main() {
    gl_Position = vec4(vertexCoord, 0, 1);
}
`,Th=class extends eh{constructor(){super(...arguments),this.hasTargets=!1}get isActive(){return this.data.pointAttractors!==void 0&&this.hasTargets}create(){let{device:e,store:t,data:n}=this,{pointsTextureSize:r}=t,{pointsNumber:i,pointAttractors:a,pointAttractorStrength:o}=n;if(this.hasTargets=!1,i===void 0||!r||a===void 0)return;let s=new Float32Array(r*r*4);for(let e=0;e<i;++e){let t=a[e*2],n=a[e*2+1];if(t===void 0||n===void 0||!Number.isFinite(t)||!Number.isFinite(n))continue;let r=o?.[e];s[e*4+0]=t,s[e*4+1]=n,s[e*4+2]=r!==void 0&&Number.isFinite(r)?r:1,s[e*4+3]=1,this.hasTargets=!0}let c=this.previousPointsTextureSize!==r;(!this.attractorTexture||this.attractorTexture.destroyed||c)&&(this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=e.createTexture({width:r,height:r,format:`rgba32float`,usage:E.SAMPLE|E.COPY_DST})),this.attractorTexture.copyImageData({data:s,bytesPerRow:X(`rgba32float`,r),mipLevel:0,x:0,y:0}),this.previousPointsTextureSize=r}initPrograms(){let{device:e,points:t,store:n}=this;!t||!n.pointsTextureSize||(this.vertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.uniformStore||=new j(e,{forceAttractorUniforms:{uniformTypes:{alpha:`f32`,attractorCoefficient:`f32`}}}),this.runCommand||=new G(e,{fs:wh,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAttractorUniforms:this.uniformStore.getManagedUniformBuffer(`forceAttractorUniforms`)},parameters:Y}))}run(){let{device:e,points:t,store:n}=this;if(!t||!this.isActive||!this.runCommand||!this.uniformStore||!this.attractorTexture||this.attractorTexture.destroyed||!t.previousPositionTexture||t.previousPositionTexture.destroyed||!t.velocityFbo||t.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceAttractorUniforms:{alpha:n.alpha,attractorCoefficient:this.config.simulationAttractor}}),this.runCommand.setBindings({positionsTexture:t.previousPositionTexture,attractorTexture:this.attractorTexture});let r=e.beginRenderPass({framebuffer:t.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,t;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.attractorTexture&&!this.attractorTexture.destroyed&&this.attractorTexture.destroy(),this.attractorTexture=void 0,this.previousPointsTextureSize=void 0,this.hasTargets=!1,(t=this.uniformStore)==null||t.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}},Eh=`#version 300 es
precision highp float;

in vec4 rgba;
out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,Dh=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to the centroid — a NaN position would
  // poison the sum and break the force for every point. (exit.G = current absence)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,Oh=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCenterUniforms {
  float centerForce;
  float alpha;
} forceCenter;

#define centerForce forceCenter.centerForce
#define alpha forceCenter.alpha
#else
uniform float centerForce;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 centermassValues = texelFetch(centermassTexture, ivec2(0), 0);
  vec2 centermassPosition = centermassValues.xy / centermassValues.b;
  vec2 distVector = centermassPosition - pointPosition.xy;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float addV = alpha * centerForce * dist * 0.01;
    velocity.rg += addV * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`,kh=class extends eh{create(){var e;let{device:t,store:n}=this,{pointsTextureSize:r}=n;if(r){if(this.centermassTexture||=t.createTexture({width:1,height:1,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST}),this.centermassTexture.copyImageData({data:new Float32Array(4).fill(0),bytesPerRow:X(`rgba32float`,1),mipLevel:0,x:0,y:0}),this.centermassFbo||=t.createFramebuffer({width:1,height:1,colorAttachments:[this.centermassTexture]}),!this.pointIndices||this.previousPointsTextureSize!==n.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let r=_h(n.pointsTextureSize);this.pointIndices=t.createBuffer({data:r,usage:u.VERTEX|u.COPY_DST}),(e=this.calculateCentermassCommand)==null||e.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=r}}initPrograms(){let{device:e,store:t,points:n}=this;!n||!t.pointsTextureSize||!this.centermassFbo||this.centermassFbo.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||(this.forceVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.forceUniformStore||=new j(e,{forceCenterUniforms:{uniformTypes:{centerForce:`f32`,alpha:`f32`}}}),this.calculateCentermassCommand||=new G(e,{fs:Eh,vs:Dh,topology:`point-list`,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`}}),this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.runCommand||=new G(e,{fs:Oh,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCenterUniforms:this.forceUniformStore.getManagedUniformBuffer(`forceCenterUniforms`)},parameters:Y}))}run(){let{device:e,store:t,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.runCommand||!this.forceUniformStore||!this.centermassFbo||!this.centermassTexture||!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!n.exitTexture||n.exitTexture.destroyed||t.pointsTextureSize!==this.previousPointsTextureSize||!this.pointIndices)return;let r=e.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});this.calculateCentermassCommand.setBindings({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture}),this.calculateCentermassCommand.draw(r),r.end(),this.forceUniformStore.setUniforms({forceCenterUniforms:{centerForce:this.config.simulationCenter,alpha:t.alpha}}),this.runCommand.setBindings({positionsTexture:n.previousPositionTexture,centermassTexture:this.centermassTexture});let i=e.beginRenderPass({framebuffer:n.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(i),i.end()}destroy(){var e,t,n;(e=this.calculateCentermassCommand)==null||e.destroy(),this.calculateCentermassCommand=void 0,(t=this.runCommand)==null||t.destroy(),this.runCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(n=this.forceUniformStore)==null||n.destroy(),this.forceUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0,this.previousPointsTextureSize=void 0}},Ah=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Exact pairwise collision for small graphs: one fragment per point, looping
// over every other point. Used at or below ALL_PAIRS_MAX_POINTS (index.ts);
// above it, force-collision-slots.frag tests real per-cell neighbours instead.
//
// Both replaced a grid that reacted to each cell's *average* occupant. In a
// dense pile that stalled: a point got no push unless it overlapped an
// average, so two points could sit inside each other while every cell mean was
// out of range, and near-coincident points saw the same field and never parted.
// Here every overlapping pair is resolved directly, d3-force style: the pair
// is projected to contact along the line between the centers, and the
// correction is split by r² so the smaller disc yields to the bigger one.
//
// The output is a position correction, not a force: by default it is not
// scaled by alpha (collision is a constraint that must hold while the layout
// cools; \`collisionCooling\` opts into alpha^cooling), the integrator applies it
// with friction 1, and its magnitude is capped at one own radius per pass so a
// deep pile unwinds over a few passes instead of flinging apart.
// \`collisionStrength\` is the relaxation factor (1 = full projection per pass).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float maxRadius; // the largest effective radius in the graph: the pair-reject bound
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
} forceCollisionAllPairs;

#define pointsTextureSize forceCollisionAllPairs.pointsTextureSize
#define pointsNumber forceCollisionAllPairs.pointsNumber
#define collisionStrength forceCollisionAllPairs.collisionStrength
#define collisionRadius forceCollisionAllPairs.collisionRadius
#define collisionPadding forceCollisionAllPairs.collisionPadding
#define maxRadius forceCollisionAllPairs.maxRadius
#define alpha forceCollisionAllPairs.alpha
#define collisionCooling forceCollisionAllPairs.collisionCooling
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float maxRadius;
uniform float alpha;
uniform float collisionCooling;
#endif

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the grid path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // No pair can touch beyond selfRadius + maxRadius: reject on the position
  // alone before paying for the size and exit fetches.
  float rejectDistance = selfRadius + maxRadius;
  float rejectDistance2 = rejectDistance * rejectDistance;

  vec2 correction = vec2(0.0);
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    float dist2 = dot(distVector, distVector);
    // Written as \`!(dist2 < bound)\` so a NaN position is rejected too — a NaN
    // fails every comparison, and \`>=\` would let it through.
    if (!(dist2 < rejectDistance2)) continue;
    // Absent points are skipped through exit.G, never by their position: a point
    // removed with an animated setPointPositions keeps its last finite position
    // on the GPU after the fade. Same test as the slot peel and the many-body pass.
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    float otherRadius = effectiveRadius(texelFetch(sizeTexture, texel, 0).r);
    float contact = selfRadius + otherRadius;
    if (dist2 >= contact * contact) continue;

    float dist = sqrt(dist2);
    vec2 direction;
    if (dist > 1e-4) {
      direction = distVector / dist;
    } else {
      // Coincident points have no separation direction. Push along a
      // per-point golden-angle direction: consecutive indices fan out in
      // well-separated directions, so a stack disperses deterministically.
      float angle = float(selfIndex) * 2.399963229728653;
      direction = vec2(cos(angle), sin(angle));
      dist = 0.0;
    }

    // Project the pair to contact; the bigger disc yields less (d3's r² split).
    float otherRadius2 = otherRadius * otherRadius;
    float overlap = contact - dist;
    correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`,jh=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Pairwise collision for large graphs, against depth-peeled per-cell slots.
// Used above ALL_PAIRS_MAX_POINTS (index.ts); below it the all-pairs pass tests
// every pair instead.
//
// The grid cell spans the contact range (≥ 2 × the largest radius), so every
// point this one can touch is in the 3×3 block around its cell. Each hash
// bucket's K slots hold a uniform random K-subset of its occupants, re-drawn
// every pass (build-nearfield-slots.vert). A bucket with K or fewer points is
// listed in full; denser buckets supply a fresh sample. Distant cells share
// this slot budget; the world-cell check below rejects aliased candidates.
// The cap below keeps each step bounded. No cell mean is ever used — a contact test
// against a mean cannot see a pair that overlaps while the mean sits out of
// range, which is how the previous grid path stalled in dense piles.
//
// The pairwise response is the all-pairs shader's and must stay identical to
// it: project the pair to contact along the line of centers, split by r² so
// the smaller disc yields, scale by \`collisionStrength\`, cap at one own radius
// per pass. Like it, this is a position correction and not a force: no alpha
// unless \`collisionCooling\` opts in, integrated with friction 1.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D sizeTexture;
uniform highp sampler2D exitTexture;
// One layer per peeling pass, [point index, hash] per cell. Float data —
// highp, the default sampler precision is lowp.
uniform highp sampler2DArray slotsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceCollisionSlotsUniforms {
  float pointsTextureSize;
  float gridSize;
  float slotCount;
  float collisionStrength;
  float collisionRadius;
  float collisionPadding;
  float alpha;
  float collisionCooling; // 0: full strength at every alpha; 1: scaled by alpha like the other forces
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
} forceCollisionSlots;

#define pointsTextureSize forceCollisionSlots.pointsTextureSize
#define gridSize forceCollisionSlots.gridSize
#define slotCount forceCollisionSlots.slotCount
#define collisionStrength forceCollisionSlots.collisionStrength
#define collisionRadius forceCollisionSlots.collisionRadius
#define collisionPadding forceCollisionSlots.collisionPadding
#define alpha forceCollisionSlots.alpha
#define collisionCooling forceCollisionSlots.collisionCooling
#define cellsPerUnit forceCollisionSlots.cellsPerUnit
#define rotationSeed forceCollisionSlots.rotationSeed
#define collisionOrigin forceCollisionSlots.collisionOrigin
#else
uniform float pointsTextureSize;
uniform float gridSize;
uniform float slotCount;
uniform float collisionStrength;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float alpha;
uniform float collisionCooling;
uniform float cellsPerUnit;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#endif

// @collision-grid

out vec4 fragColor;

// Effective collision radius: the fixed radius or half the size, plus padding.
// Must match the all-pairs path and the link force's rest-length floor.
float effectiveRadius(float size) {
  return (collisionRadius > 0.0 ? collisionRadius : size * 0.5) + collisionPadding;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;

  // An absent point neither moves nor blocks (its position is NaN).
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  float selfRadius = effectiveRadius(texelFetch(sizeTexture, pointTexel, 0).r);
  float selfRadius2 = selfRadius * selfRadius;

  // Must match the cell formula of the peel pass exactly.
  int cells = int(gridSize);
  highp ivec2 pointCell = collisionCell(position, collisionOrigin, cellsPerUnit);

  vec2 correction = vec2(0.0);
  int slots = int(slotCount);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      highp ivec2 cell = pointCell + ivec2(i, j);
      ivec2 slotCell = collisionTexel(cell, rotationSeed, cells);

      // An exhausted cell peels empty slots (index -1) for the remaining
      // layers; empty layers can't be followed by occupied ones within a cell.
      for (int s = 0; s < slots; s += 1) {
        float slotIndex = texelFetch(slotsTexture, ivec3(slotCell, s), 0).r;
        if (slotIndex < 0.0) break;
        // Exact \`==\` on a float-stored index holds for whole numbers below 2^24
        // — every realistic graph (a points texture bigger than 4096²).
        int other = int(slotIndex);
        if (other == selfIndex) continue;

        ivec2 otherTexel = ivec2(other % size, other / size);
        vec2 otherPosition = texelFetch(positionsTexture, otherTexel, 0).rg;
        // Hash aliases share the slot budget, but never create a phantom contact
        // or count one neighbour twice when two scanned cells share a texel.
        if (any(notEqual(collisionCell(otherPosition, collisionOrigin, cellsPerUnit), cell))) continue;
        vec2 distVector = position - otherPosition;
        float dist2 = dot(distVector, distVector);

        float otherRadius = effectiveRadius(texelFetch(sizeTexture, otherTexel, 0).r);
        float contact = selfRadius + otherRadius;
        if (dist2 >= contact * contact) continue;

        float dist = sqrt(dist2);
        vec2 direction;
        if (dist > 1e-4) {
          direction = distVector / dist;
        } else {
          // Coincident points have no separation direction. Push along a
          // per-point golden-angle direction: consecutive indices fan out in
          // well-separated directions, so a stack disperses deterministically.
          float angle = float(selfIndex) * 2.399963229728653;
          direction = vec2(cos(angle), sin(angle));
          dist = 0.0;
        }

        // Project the pair to contact; the bigger disc yields less (d3's r² split).
        float otherRadius2 = otherRadius * otherRadius;
        float overlap = contact - dist;
        correction += direction * (overlap * otherRadius2 / (selfRadius2 + otherRadius2));
      }
    }
  }

  // Optional cooling: alpha^cooling, 1 at cooling 0 (the branch avoids pow(0, 0)).
  float cooling = collisionCooling > 0.0 ? pow(max(alpha, 0.0), collisionCooling) : 1.0;
  correction *= collisionStrength * cooling;

  // Cap the per-pass correction at one own radius. A point deep in a pile sums
  // many overlapping pairs into one large vector; the cap keeps the direction
  // (away from where the pile is densest) and bounds the step, so the pile
  // inflates over a few passes instead of exploding and ping-ponging back.
  float maxStep = selfRadius;
  float speed = length(correction);
  if (speed > maxStep) correction *= maxStep / speed;

  fragColor = vec4(correction, 0.0, 0.0);
}
`,Mh=`#version 300 es
precision highp float;

// One depth-peeling pass of a per-cell point-slot build. Shared by the
// many-body near field and the collision force (ForceCollision/index.ts),
// which bind their own grid size, splice in their own cell formula, and hand
// the previous pass over in their own kind of target (COLLISION_SLOTS).
//
// A grid's near field needs actual point-to-point interactions (cell centroids
// alone exert a purely radial force that flattens dense hubs into disks and
// spikes, and a contact test against a centroid cannot see a pair that overlaps
// while the cell mean sits out of range). Each peeling pass selects, per cell,
// the not-yet-peeled point with the smallest per-tick random hash: the depth
// test keeps the smallest \`hashValue\` among eligible points, and eligibility
// excludes points already captured by the previous slot (hash <= previous
// slot's hash). Running K passes yields a uniform random K-subset per cell,
// re-randomized every tick via \`randomSeed\`; force-nearfield.frag turns it into
// an unbiased estimate of the cell's exact all-pairs repulsion (Monte-Carlo
// P3M), and force-collision-slots.frag resolves contacts against it directly.

uniform highp sampler2D positionsTexture;
#ifdef COLLISION_SLOTS
// The collision force peels into a pair of 2D targets and copies each pass into
// its layer of the array it reads (ForceCollision/index.ts): pass k−1's target.
uniform highp sampler2D previousSlot;
#else
// The slot array holding pass k−1 (the other one of the two, see NearFieldSlots
// in index.ts); previousLayer is its layer. Float data — highp.
uniform highp sampler2DArray previousSlot;
#endif
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform buildNearFieldSlotsUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float hasPreviousSlot;
  float randomSeed;
#ifdef COLLISION_SLOTS
  float cellsPerUnit;
  float rotationSeed;
  vec2 collisionOrigin; // the world origin: where cells are counted from (collision-grid.ts)
#else
  float previousLayer;
#endif
} buildNearFieldSlots;

#define pointsTextureSize buildNearFieldSlots.pointsTextureSize
#define levelGridSize buildNearFieldSlots.levelGridSize
#define hasPreviousSlot buildNearFieldSlots.hasPreviousSlot
#define randomSeed buildNearFieldSlots.randomSeed
#ifdef COLLISION_SLOTS
#define collisionScale buildNearFieldSlots.cellsPerUnit
#define rotationSeed buildNearFieldSlots.rotationSeed
#define collisionOrigin buildNearFieldSlots.collisionOrigin
#else
#define previousLayer buildNearFieldSlots.previousLayer
#endif
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float hasPreviousSlot;
uniform float randomSeed;
#ifdef COLLISION_SLOTS
uniform float collisionScale;
uniform float rotationSeed;
uniform vec2 collisionOrigin;
#else
uniform float previousLayer;
#endif
#endif

#ifdef COLLISION_SLOTS
// @collision-grid
#else
// @grid-cell
#endif

in vec2 pointIndices;

out vec2 slotData; // [point index, hash]

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not be captured as neighbors — a NaN position bins to an
  // undefined cell and its distance poisons the force of every point sampling
  // that slot. Same guard as calculate-level.vert. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    slotData = vec2(-1.0, 1.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 1.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  float index = pointIndices.y * pointsTextureSize + pointIndices.x;

  // Per-tick random ordering via an integer hash (lowbias32). A fract(sin(...))
  // hash breaks down here: at large point indices GPU sin() loses precision
  // (differently per vendor), producing correlated or colliding hashes — and a
  // hash collision makes the peeling test below silently drop a point from the
  // sample. Integer ops are exact everywhere, and both inputs are exact (the
  // index is an integer-valued float; floatBitsToUint reinterprets seed bits).
  uint h = uint(index) ^ floatBitsToUint(randomSeed);
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  // Top 24 bits only, so the value is exactly representable in a float32 and
  // round-trips bit-exactly through the slot texture into the next pass's
  // comparison. Kept strictly inside (0, 1) so the depth range is safe.
  float hashValue = (float(h >> 8u) + 0.5) / 16777216.0;
  hashValue = 0.001 + hashValue * 0.998;

  // The cell formula shared with the aggregation and force shaders (grid-cell.ts).
#ifdef COLLISION_SLOTS
  highp ivec2 worldCell = collisionCell(pointPosition.rg, collisionOrigin, collisionScale);
  ivec2 cell = collisionTexel(worldCell, rotationSeed, int(levelGridSize));
#else
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);
#endif

  if (hasPreviousSlot > 0.5) {
#ifdef COLLISION_SLOTS
    vec2 previous = texelFetch(previousSlot, cell, 0).rg;
#else
    vec2 previous = texelFetch(previousSlot, ivec3(cell, int(previousLayer)), 0).rg;
#endif
    // Eligible only if the previous slot captured a point with a smaller hash.
    // An empty previous slot (index -1) means the cell is exhausted — otherwise
    // this pass would re-capture already-peeled points and double-count them.
    if (previous.x < 0.0 || hashValue <= previous.y) {
      slotData = vec2(-1.0, 1.0);
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
  }

  slotData = vec2(index, hashValue);
  vec2 ndc = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  // The depth test (less) keeps the eligible point with the smallest hash.
  gl_Position = vec4(ndc, hashValue * 2.0 - 1.0, 1.0);
  gl_PointSize = 1.0;
}
`,Nh=`#version 300 es
precision highp float;

in vec2 slotData;
out vec4 fragColor;

void main() {
  fragColor = vec4(slotData, 0.0, 0.0);
}
`,Ph=[[667,902],[155,118]],Fh=e=>e*397&1023,Ih=`// @collision-grid`,Lh=`
// The cell holding a world position, counted from the anchor — the world
// origin, bound by the host as a uniform and passed in — unbounded:
// collisionTexel wraps it onto the grid. contactPerUnit is 1 / the cell size,
// the same bits in every program.
highp ivec2 collisionCell(vec2 worldPosition, vec2 anchor, float contactPerUnit) {
  // The only rounded steps: one subtraction, one multiplication, one floor.
  vec2 cell = floor((worldPosition - anchor) * contactPerUnit);
  // Bounded to whole numbers an int holds exactly, so an infinite position
  // lands on a cell instead of an undefined conversion.
  return ivec2(clamp(cell, vec2(-16777216.0), vec2(16777216.0)));
}

// How far one axis of a cell's texel is rotated: by r(k) = a·k² + b·k (mod the
// grid), k the cell's block along the OTHER axis, counted from the anchor's
// block (whose r is 0). Quadratic, so the centroid of two cells symmetric
// about a third never lands on it. uint arithmetic: it wraps modulo 2^32,
// which keeps the low bits — all the mask keeps — exact.
highp int collisionRotation(highp int block, highp uint square, highp uint linear, highp int texelMask) {
  highp uint k = uint(block);
  return int((square * k * k + linear * k) & uint(texelMask));
}

// The texel a cell hashes to this tick: the cell, rotated by its blocks,
// modulo the grid per axis — in [0, texelsPerAxis - 1] for any cell, negative
// ones included. Inside the anchor's block it is the cell itself. tickSeed is
// this tick's collisionRotationSeed, the same bits in every program.
highp ivec2 collisionTexel(highp ivec2 cell, float tickSeed, highp int texelsPerAxis) {
  highp int texelMask = texelsPerAxis - 1;
  highp ivec2 block = cell >> int(log2(float(texelsPerAxis)) + 0.5);
  highp uint tick = uint(tickSeed);
  highp ivec2 rotation = ivec2(
    collisionRotation(block.y, ${Ph[0][0]}u, ${Ph[0][1]}u + tick, texelMask),
    collisionRotation(block.x, ${Ph[1][0]}u, ${Ph[1][1]}u + tick, texelMask));
  return (cell + rotation) & texelMask;
}
`,Rh=new Set(Lh.replace(/\/\/.*$/gm,``).match(/\b[A-Za-z_]\w*\b/g));function zh(e){if(!e.includes(Ih))throw Error(`Shader is missing the "${Ih}" marker for the shared collision-grid code`);for(let t of e.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){let e=t.replace(/^[ \t]*#define[ \t]+/,``);if(Rh.has(e))throw Error(`Shader macro "${e}" collides with an identifier of the shared collision-grid code`)}return e.replace(Ih,Lh)}var Bh=512,Vh=e=>Math.min(Bh,Math.max(8,2**Math.ceil(Math.log2(2*Math.sqrt(e))))),Hh=e=>e<=16384?32:e<=65536?16:8,Uh=4096,Wh=2,Gh=class extends eh{constructor(){super(...arguments),this.tick=0,this.slotCount=0,this.peelTargets=[],this.gridSize=0,this.cellSize=0,this.maxRadius=0}get resolvedSizeTexture(){if(this.sizeTexture&&!this.sizeTexture.destroyed)return this.sizeTexture}get usesAllPairs(){return(this.data.pointsNumber??0)<=Uh}create(){var e;let{device:t,store:n,data:r,config:i}=this;if(!n.pointsTextureSize||r.pointsNumber===void 0)return;let a=i.pointDefaultSize??J.pointDefaultSize;if(r.pointSizes&&r.pointsNumber!==void 0)for(let e=0;e<r.pointsNumber;e++)a=Math.max(a,r.getResolvedPointSize(e));let o=i.simulationCollisionRadius??0,s=i.simulationCollisionPadding??0;this.maxRadius=(o>0?o:a*.5)+s,this.usesAllPairs?(this.destroySlotTargets(),this.gridSize=0,this.cellSize=0):(this.gridSize=Vh(r.pointsNumber),this.cellSize=Math.max(this.maxRadius*2,8),this.createSlotTargets());let c=new Float32Array(n.pointsTextureSize*n.pointsTextureSize*4);for(let e=0;e<r.pointsNumber;e++)c[e*4]=r.getResolvedPointSize(e);(!this.sizeTexture||this.sizeTexture.destroyed||this.sizeTexture.width!==n.pointsTextureSize||this.sizeTexture.height!==n.pointsTextureSize)&&(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=t.createTexture({width:n.pointsTextureSize,height:n.pointsTextureSize,format:`rgba32float`,usage:E.SAMPLE|E.COPY_DST})),this.sizeTexture.copyImageData({data:c,bytesPerRow:X(`rgba32float`,n.pointsTextureSize),mipLevel:0,x:0,y:0}),this.pointIndices&&this.previousPointsTextureSize===n.pointsTextureSize||(this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=t.createBuffer({data:_h(n.pointsTextureSize),usage:u.VERTEX|u.COPY_DST}),(e=this.peelCommand)==null||e.setAttributes({pointIndices:this.pointIndices})),this.previousPointsTextureSize=n.pointsTextureSize}initPrograms(){let{device:e,store:t,data:n}=this;!n.pointsNumber||!t.pointsTextureSize||(this.vertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.forceAllPairsUniformStore||=new j(e,{forceCollisionAllPairsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,collisionStrength:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,maxRadius:`f32`,alpha:`f32`,collisionCooling:`f32`}}}),this.forceAllPairsCommand||=new G(e,{fs:Ah,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer(`forceCollisionAllPairsUniforms`)},parameters:Y}),this.peelUniformStore||=new j(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,hasPreviousSlot:`f32`,randomSeed:`f32`,cellsPerUnit:`f32`,rotationSeed:`f32`,collisionOrigin:`vec2<f32>`}}}),this.peelCommand||=new G(e,{fs:Nh,vs:zh(Mh),topology:`point-list`,vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0,COLLISION_SLOTS:!0},bindings:{buildNearFieldSlotsUniforms:this.peelUniformStore.getManagedUniformBuffer(`buildNearFieldSlotsUniforms`)},parameters:{...Y,blend:!1,depthWriteEnabled:!0,depthCompare:`less`}}),this.forceSlotsUniformStore||=new j(e,{forceCollisionSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,gridSize:`f32`,slotCount:`f32`,collisionStrength:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,alpha:`f32`,collisionCooling:`f32`,cellsPerUnit:`f32`,rotationSeed:`f32`,collisionOrigin:`vec2<f32>`}}}),this.forceSlotsCommand||=new G(e,{fs:zh(jh),vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceCollisionSlotsUniforms:this.forceSlotsUniformStore.getManagedUniformBuffer(`forceCollisionSlotsUniforms`)},parameters:Y}))}run(){let{store:e,data:t,points:n}=this;n&&t.pointsNumber!==void 0&&(!n.previousPositionTexture||n.previousPositionTexture.destroyed||!n.exitTexture||n.exitTexture.destroyed||!n.velocityFbo||n.velocityFbo.destroyed||!this.sizeTexture||this.sizeTexture.destroyed||e.pointsTextureSize===this.previousPointsTextureSize&&(this.usesAllPairs?this.drawAllPairs():this.drawSlots()))}destroy(){var e,t,n,r,i,a;(e=this.peelCommand)==null||e.destroy(),this.peelCommand=void 0,(t=this.forceSlotsCommand)==null||t.destroy(),this.forceSlotsCommand=void 0,(n=this.forceAllPairsCommand)==null||n.destroy(),this.forceAllPairsCommand=void 0,this.destroySlotTargets(),this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,(r=this.peelUniformStore)==null||r.destroy(),this.peelUniformStore=void 0,(i=this.forceSlotsUniformStore)==null||i.destroy(),this.forceSlotsUniformStore=void 0,(a=this.forceAllPairsUniformStore)==null||a.destroy(),this.forceAllPairsUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}drawAllPairs(){let{device:e,store:t,data:n,points:r,config:i}=this;if(!r||!r.previousPositionTexture||!r.exitTexture||!r.velocityFbo||!this.sizeTexture||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceCollisionAllPairsUniforms:{pointsTextureSize:t.pointsTextureSize??0,pointsNumber:n.pointsNumber,collisionStrength:i.simulationCollision??0,collisionRadius:i.simulationCollisionRadius??0,collisionPadding:i.simulationCollisionPadding??0,maxRadius:this.maxRadius,alpha:t.alpha,collisionCooling:i.simulationCollisionCooling??0}}),this.forceAllPairsCommand.setBindings({positionsTexture:r.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:r.exitTexture});let a=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(a),a.end()}drawSlots(){let{device:e,store:t,data:n,points:r,config:i}=this;if(!r||!r.previousPositionTexture||!r.exitTexture||!r.velocityFbo||!this.sizeTexture||!this.peelCommand||!this.peelUniformStore||!this.forceSlotsCommand||!this.forceSlotsUniformStore||!this.pointIndices||!n.pointsNumber||this.peelTargets.length!==Wh||!this.slotsArrayTexture||this.slotsArrayTexture.destroyed||!this.gridSize||!this.slotCount)return;let a=1/this.cellSize,o=Fh(this.tick++),s=t.getRandomFloat(0,1);this.peelCommand.setVertexCount(n.pointsNumber);for(let n=0;n<this.slotCount;n+=1){let i=this.peelTargets[n%Wh],c=this.peelTargets[(n+1)%Wh];if(!i||i.fbo.destroyed||!c||c.texture.destroyed)continue;this.peelUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:t.pointsTextureSize??0,levelGridSize:this.gridSize,hasPreviousSlot:n===0?0:1,randomSeed:s,cellsPerUnit:a,rotationSeed:o,collisionOrigin:t.worldOrigin}}),this.peelCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,previousSlot:n===0?r.previousPositionTexture:c.texture});let l=e.beginRenderPass({framebuffer:i.fbo,clearColor:[-1,1,0,0],clearDepth:1});this.peelCommand.draw(l),l.end();let u=e.createCommandEncoder();u.copyTextureToTexture({sourceTexture:i.texture,destinationTexture:this.slotsArrayTexture,destinationOrigin:[0,0,n],width:this.gridSize,height:this.gridSize}),e.submit(u.finish())}this.forceSlotsUniformStore.setUniforms({forceCollisionSlotsUniforms:{pointsTextureSize:t.pointsTextureSize??0,gridSize:this.gridSize,slotCount:this.slotCount,collisionStrength:i.simulationCollision??0,collisionRadius:i.simulationCollisionRadius??0,collisionPadding:i.simulationCollisionPadding??0,alpha:t.alpha,collisionCooling:i.simulationCollisionCooling??0,cellsPerUnit:a,rotationSeed:o,collisionOrigin:t.worldOrigin}}),this.forceSlotsCommand.setBindings({positionsTexture:r.previousPositionTexture,sizeTexture:this.sizeTexture,exitTexture:r.exitTexture,slotsTexture:this.slotsArrayTexture});let c=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceSlotsCommand.draw(c),c.end()}createSlotTargets(){let{device:e}=this,t=Hh(this.data.pointsNumber??0),n=this.peelTargets[0];if(!n||n.texture.destroyed||n.texture.width!==this.gridSize||n.texture.height!==this.gridSize||this.peelTargets.length!==Wh||!this.slotsArrayTexture||this.slotsArrayTexture.destroyed||this.slotCount!==t){this.destroySlotTargets(),this.slotCount=t;for(let t=0;t<Wh;t+=1){let t=e.createTexture({width:this.gridSize,height:this.gridSize,format:`rg32float`,usage:E.SAMPLE|E.RENDER|E.COPY_SRC}),n=e.createFramebuffer({width:this.gridSize,height:this.gridSize,colorAttachments:[t],depthStencilAttachment:`depth24plus`});this.peelTargets.push({texture:t,fbo:n})}this.slotsArrayTexture=e.createTexture({dimension:`2d-array`,width:this.gridSize,height:this.gridSize,depth:t,format:`rg32float`,usage:E.SAMPLE|E.COPY_DST})}}destroySlotTargets(){for(let e of this.peelTargets)e.fbo.destroyed||e.fbo.destroy();for(let e of this.peelTargets)e.texture.destroyed||e.texture.destroy();this.peelTargets=[],this.slotsArrayTexture&&!this.slotsArrayTexture.destroyed&&this.slotsArrayTexture.destroy(),this.slotsArrayTexture=void 0,this.slotCount=0}},Kh=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceGravityUniforms {
  float gravity;
  vec2 worldOrigin;
  float alpha;
} forceGravity;

#define gravity forceGravity.gravity
#define worldOrigin forceGravity.worldOrigin
#define alpha forceGravity.alpha
#else
uniform float gravity;
uniform vec2 worldOrigin;
uniform float alpha;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  vec4 velocity = vec4(0.0);

  // A linear spring toward the fixed world origin (the centre of the space)
  vec2 distVector = worldOrigin - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  if (dist > 0.0) {
    float angle = atan(distVector.y, distVector.x);
    float additionalVelocity = alpha * gravity * dist * 0.1;
    velocity.rg += additionalVelocity * vec2(cos(angle), sin(angle));
  }

  fragColor = velocity;
}`,qh=class extends eh{initPrograms(){let{device:e,points:t,store:n}=this;!t||!n.pointsTextureSize||(this.vertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.uniformStore||=new j(e,{forceGravityUniforms:{uniformTypes:{gravity:`f32`,worldOrigin:`vec2<f32>`,alpha:`f32`}}}),this.runCommand||=new G(e,{fs:Kh,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceGravityUniforms:this.uniformStore.getManagedUniformBuffer(`forceGravityUniforms`)},parameters:Y}))}run(){let{device:e,points:t,store:n}=this;if(!t||!this.runCommand||!this.uniformStore||!t.previousPositionTexture||t.previousPositionTexture.destroyed||!t.velocityFbo||t.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceGravityUniforms:{gravity:this.config.simulationGravity,worldOrigin:n.worldOrigin,alpha:n.alpha}}),this.runCommand.setBindings({positionsTexture:t.previousPositionTexture});let r=e.beginRenderPass({framebuffer:t.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,t;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(t=this.uniformStore)==null||t.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}};function Jh(e){return`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;
uniform highp sampler2D linkInfoTexture; // Texture storing first link indices and amount
uniform highp sampler2D linkNeighborAndSpringTexture; // Neighbor texel in RG, bias and strength in BA
uniform highp sampler2D linkRandomDistanceTexture;
// Resolved point sizes (r channel), laid out like the positions texture. Only
// read while useCollisionRadii is set; otherwise a placeholder is bound.
uniform highp sampler2D sizeTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLinkUniforms {
  float linkSpring;
  float linkDistance;
  vec2 linkDistRandomVariationRange;
  float linksTextureSize;
  float alpha;
  float collisionRadius;   // > 0: one fixed radius for every point; 0: size / 2
  float collisionPadding;
  float useCollisionRadii; // 1 while collision is on: rest length >= contact distance
} forceLink;

#define linkSpring forceLink.linkSpring
#define linkDistance forceLink.linkDistance
#define linkDistRandomVariationRange forceLink.linkDistRandomVariationRange
#define linksTextureSize forceLink.linksTextureSize
#define alpha forceLink.alpha
#define collisionRadius forceLink.collisionRadius
#define collisionPadding forceLink.collisionPadding
#define useCollisionRadii forceLink.useCollisionRadii
#else
uniform float linkSpring;
uniform float linkDistance;
uniform vec2 linkDistRandomVariationRange;
uniform float linksTextureSize;
uniform float alpha;
uniform float collisionRadius;
uniform float collisionPadding;
uniform float useCollisionRadii;
#endif

out vec4 fragColor;

const float MAX_LINKS = ${e}.0;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);

  // This point's collision radius, for the rest-length floor below.
  float selfRadius = 0.0;
  if (useCollisionRadii > 0.5) {
    float selfSize = texelFetch(sizeTexture, pointTexel, 0).r;
    selfRadius = (collisionRadius > 0.0 ? collisionRadius : selfSize * 0.5) + collisionPadding;
  }

  vec4 linkInfo = texelFetch(linkInfoTexture, pointTexel, 0);
  float iCount = linkInfo.r;
  float jCount = linkInfo.g;
  float linkAmount = linkInfo.b;
  if (linkAmount > 0.0) {
    for (float i = 0.0; i < MAX_LINKS; i += 1.0) {
      if (i < linkAmount) {
        if (iCount >= linksTextureSize) {
          iCount = 0.0;
          jCount += 1.0;
        }
        ivec2 linkTexel = ivec2(iCount, jCount);
        vec4 neighborAndSpring = texelFetch(linkNeighborAndSpringTexture, linkTexel, 0);
        float randomMinDistance = texelFetch(linkRandomDistanceTexture, linkTexel, 0).r;
        float bias = neighborAndSpring.b;
        float strength = neighborAndSpring.a;
        float randomMinLinkDist = randomMinDistance * (linkDistRandomVariationRange.g - linkDistRandomVariationRange.r) + linkDistRandomVariationRange.r;
        randomMinLinkDist *= linkDistance;

        iCount += 1.0;

        ivec2 connectedTexel = ivec2(neighborAndSpring.rg);

        // Skip a link to an absent point — its position would poison the spring
        // force. (exit.G = current absence)
        vec4 connectedExit = texelFetch(exitTexture, connectedTexel, 0);
        if (connectedExit.g > 0.5) {
          continue;
        }

        // While collision is on, a spring must never ask for less than the
        // contact distance: a rest length inside the two radii pulls the pair
        // into overlap every tick, and the two forces settle wherever they
        // balance — a guaranteed partial overlap. Lifting the rest length to the
        // contact distance removes the fight instead of relying on collision to
        // win it; collision then only cleans up transients.
        if (useCollisionRadii > 0.5) {
          float otherSize = texelFetch(sizeTexture, connectedTexel, 0).r;
          float otherRadius = (collisionRadius > 0.0 ? collisionRadius : otherSize * 0.5) + collisionPadding;
          randomMinLinkDist = max(randomMinLinkDist, selfRadius + otherRadius);
        }

        vec4 connectedPointPosition = texelFetch(positionsTexture, connectedTexel, 0);
        float x = connectedPointPosition.x - (pointPosition.x + velocity.x);
        float y = connectedPointPosition.y - (pointPosition.y + velocity.y);
        float l = sqrt(x * x + y * y);

        // Apply the link force
        l = max(l, randomMinLinkDist * 0.99);
        l = (l - randomMinLinkDist) / l;
        l *= linkSpring * alpha;
        l *= strength;
        l *= bias;
        x *= l;
        y *= l;
        velocity.x += x;
        velocity.y += y;
      }
    }
  }

  fragColor = vec4(velocity.rg, 0.0, 0.0);
}
  `}var Yh=(e=>(e.OUTGOING=`outgoing`,e.INCOMING=`incoming`,e))(Yh||{}),Xh=class extends eh{constructor(){super(...arguments),this.linkFirstIndicesAndAmount=new Float32Array,this.maxPointDegree=0}create(e){var t;let{device:n,store:{pointsTextureSize:r,linksTextureSize:i},data:a}=this;if(!r||!i)return;this.linkFirstIndicesAndAmount=new Float32Array(r*r*4);let o=i*i,s=new Float32Array(o*4),c=new Float32Array(o),l=e===`incoming`?a.linksBySource:a.linksByTarget;if(this.maxPointDegree=0,l){let{offsets:e,neighbors:t,linkIndices:n}=l;for(let o=0;o<e.length-1;o++){let l=e[o],u=e[o+1],d=u-l;if(d!==0){this.linkFirstIndicesAndAmount[o*4+0]=l%i,this.linkFirstIndicesAndAmount[o*4+1]=Math.floor(l/i),this.linkFirstIndicesAndAmount[o*4+2]=d;for(let e=l;e<u;e++){let i=t[e],l=n[e],u=e*4;s[u]=i%r,s[u+1]=Math.floor(i/r);let d=a.degree?.[i]??0,f=a.degree?.[o]??0,p=d+f,m=p===0?.5:d/p,h=Math.min(d,f),g=a.linkStrength?.[l];(g===void 0||!Number.isFinite(g)||g<0)&&(g=1/Math.max(h,1)),s[u+2]=m,s[u+3]=Math.sqrt(g),c[e]=this.store.getRandomFloat(0,1)}this.maxPointDegree=Math.max(this.maxPointDegree,d)}}}let u=!this.linkFirstIndicesAndAmountTexture||this.linkFirstIndicesAndAmountTexture.width!==r||this.linkFirstIndicesAndAmountTexture.height!==r,d=!this.neighborAndSpringTexture||!this.randomDistanceTexture||this.neighborAndSpringTexture.destroyed||this.neighborAndSpringTexture.width!==i||this.neighborAndSpringTexture.height!==i||this.randomDistanceTexture.destroyed;u&&(this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=n.createTexture({width:r,height:r,format:`rgba32float`,usage:E.SAMPLE|E.COPY_DST})),this.linkFirstIndicesAndAmountTexture.copyImageData({data:this.linkFirstIndicesAndAmount,bytesPerRow:X(`rgba32float`,r),mipLevel:0,x:0,y:0}),d&&(this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.neighborAndSpringTexture=n.createTexture({width:i,height:i,format:`rgba32float`,usage:E.SAMPLE|E.COPY_DST}),this.randomDistanceTexture=n.createTexture({width:i,height:i,format:`r32float`,usage:E.SAMPLE|E.COPY_DST})),this.neighborAndSpringTexture.copyImageData({data:s,bytesPerRow:X(`rgba32float`,i),mipLevel:0,x:0,y:0}),this.randomDistanceTexture.copyImageData({data:c,bytesPerRow:X(`r32float`,i),mipLevel:0,x:0,y:0}),this.previousMaxPointDegree!==void 0&&this.previousMaxPointDegree!==this.maxPointDegree&&((t=this.runCommand)==null||t.destroy(),this.runCommand=void 0),this.previousMaxPointDegree=this.maxPointDegree,this.previousPointsTextureSize=r,this.previousLinksTextureSize=i}initPrograms(){let{device:e,store:t,points:n}=this;n&&t.pointsTextureSize&&t.linksTextureSize&&this.linkFirstIndicesAndAmountTexture&&this.neighborAndSpringTexture&&this.randomDistanceTexture&&(this.vertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.uniformStore||=new j(e,{forceLinkUniforms:{uniformTypes:{linkSpring:`f32`,linkDistance:`f32`,linkDistRandomVariationRange:`vec2<f32>`,linksTextureSize:`f32`,alpha:`f32`,collisionRadius:`f32`,collisionPadding:`f32`,useCollisionRadii:`f32`}}}),this.runCommand||=new G(e,{fs:Jh(this.maxPointDegree),vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLinkUniforms:this.uniformStore.getManagedUniformBuffer(`forceLinkUniforms`)},parameters:Y}))}run(e){let{device:t,store:n,points:r,config:i}=this;if(!r||!this.runCommand||!this.uniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!this.linkFirstIndicesAndAmountTexture||!this.neighborAndSpringTexture||!this.randomDistanceTexture||!r.velocityFbo||r.velocityFbo.destroyed||n.pointsTextureSize!==this.previousPointsTextureSize||n.linksTextureSize!==this.previousLinksTextureSize)return;let a=(i.simulationCollision??0)>0&&e!==void 0&&!e.destroyed;this.uniformStore.setUniforms({forceLinkUniforms:{linkSpring:i.simulationLinkSpring,linkDistance:i.simulationLinkDistance,linkDistRandomVariationRange:Z(i.simulationLinkDistRandomVariationRange,[0,0]),linksTextureSize:n.linksTextureSize,alpha:n.alpha,collisionRadius:i.simulationCollisionRadius??0,collisionPadding:i.simulationCollisionPadding??0,useCollisionRadii:+!!a}}),this.runCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,linkInfoTexture:this.linkFirstIndicesAndAmountTexture,linkNeighborAndSpringTexture:this.neighborAndSpringTexture,linkRandomDistanceTexture:this.randomDistanceTexture,sizeTexture:a?e:r.previousPositionTexture});let o=t.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(o),o.end()}destroy(){var e,t;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,this.linkFirstIndicesAndAmountTexture&&!this.linkFirstIndicesAndAmountTexture.destroyed&&this.linkFirstIndicesAndAmountTexture.destroy(),this.linkFirstIndicesAndAmountTexture=void 0,this.neighborAndSpringTexture&&!this.neighborAndSpringTexture.destroyed&&this.neighborAndSpringTexture.destroy(),this.neighborAndSpringTexture=void 0,this.randomDistanceTexture&&!this.randomDistanceTexture.destroyed&&this.randomDistanceTexture.destroy(),this.randomDistanceTexture=void 0,(t=this.uniformStore)==null||t.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}},Zh=`#version 300 es
precision highp float;

in vec4 vColor;
out vec4 fragColor;

void main() {
  fragColor = vColor;
}`,Qh=`#version 300 es
precision highp float;

// Aggregates each point into its grid cell. A level is a plain 2D grid of
// \`levelGridSize\` cells per axis over this tick's data bounds, rendered one
// texel per cell; additive blending accumulates [sum(x), sum(y), count, 0] per
// cell via calculate-level.frag.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateLevelsPreciseUniforms {
  float levelGridSize;
} calculateLevelsPrecise;

#define levelGridSize calculateLevelsPrecise.levelGridSize
#else
uniform float levelGridSize;
#endif

// @grid-cell

in vec2 pointIndices;

out vec4 vColor;

void main() {
  vColor = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not enter the grid — a NaN position bins to a NaN cell and
  // poisons the centermass that drives repulsion for every point. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vColor = vec4(pointPosition.rg, 1.0, 0.0);

  // The shared cell formula (grid-cell.ts): the force shaders must bin every
  // point exactly as the aggregation does, or it falls out of the level
  // decomposition's exactly-once coverage.
  ivec2 cell = gridCell(pointPosition.rg, levelGridSize);

  vec2 levelPosition = 2.0 * (vec2(cell) + 0.5) / levelGridSize - 1.0;
  gl_Position = vec4(levelPosition, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,$h=`#version 300 es
precision highp float;

// One grid level of precise many-body repulsion (Barnes-Hut-style approximation).
//
// Levels are 2D grids of increasing resolution (8², 16², …) holding
// [sum(x), sum(y), count, 0] per cell. The decomposition tiles space exactly
// once across the level passes: after level L the only un-accumulated region is
// a shell of Chebyshev radius r around the point's cell — 5×5 or 3×3 on every
// level but the finest by simulationRepulsionQuality, 3×3 there (getShellRadius
// in index.ts) — which the next level
// refines as its aligned (4r+2)² child block, and which force-nearfield.frag
// finally covers at the finest level. Every level divides this tick's data
// bounds (grid-cell.ts), not the space, shifted by a fresh random offset every
// tick so the boundaries where that split changes never stay on one line
// (ForceManyBody's class doc).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceLevelPreciseUniforms {
  float levelGridSize;
  float isFirstLevel;
  float alpha;
  float repulsion;
  float shellRadius;
  float parentShellRadius;
} forceLevelPrecise;

#define levelGridSize forceLevelPrecise.levelGridSize
#define isFirstLevel forceLevelPrecise.isFirstLevel
#define alpha forceLevelPrecise.alpha
#define repulsion forceLevelPrecise.repulsion
#define shellRadius forceLevelPrecise.shellRadius
#define parentShellRadius forceLevelPrecise.parentShellRadius
#else
uniform float levelGridSize;
uniform float isFirstLevel;
uniform float alpha;
uniform float repulsion;
// Chebyshev radius of the shell this level leaves to the next (2 = 5×5,
// 1 = 3×3), and the radius the coarser level left, which sizes the child block
// refined here (0 on the coarsest level, which has no parent).
uniform float shellRadius;
uniform float parentShellRadius;
#endif

// @grid-cell

out vec4 fragColor;

// Repulsion from one cell's center of mass — a d3-style clamped
// inverse-distance falloff.
vec2 cellVelocity(ivec2 cell, vec2 position) {
  vec4 centermass = texelFetch(levelTexture, cell, 0);
  // Count-only guard: zero coordinate sums are legitimate, but dividing by a zero
  // count would produce NaN that additive blending propagates into the velocity FBO.
  if (centermass.b <= 0.0) return vec2(0.0);
  vec2 centermassPosition = centermass.rg / centermass.b;
  vec2 distVector = position - centermassPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) return vec2(0.0);
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion * centermass.b / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;

  int gridSize = int(levelGridSize);
  // The aggregation shader's cell formula (grid-cell.ts), shared exactly.
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  // The shell is the cells left to the next level. A centroid is only ever used
  // from outside it, so from at least shellRadius cells away.
  int shell = int(shellRadius);
  if (isFirstLevel > 0.5) {
    // Coarsest level: every cell except the shell, which finer levels refine.
    for (int j = 0; j < gridSize; j += 1) {
      for (int i = 0; i < gridSize; i += 1) {
        ivec2 cell = ivec2(i, j);
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  } else {
    // The coarser level left its (2r+1)² shell unhandled; those cells refine to
    // the aligned (4r+2)² child block at this level. Sample it minus this
    // level's own shell (always strictly inside the block).
    int parentShell = int(parentShellRadius);
    int blockSize = 2 * (2 * parentShell + 1);
    ivec2 base = (pointCell / 2) * 2 - 2 * parentShell;
    for (int j = 0; j < blockSize; j += 1) {
      for (int i = 0; i < blockSize; i += 1) {
        ivec2 cell = base + ivec2(i, j);
        // Bounds check must precede texelFetch (out-of-range fetches are undefined).
        if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;
        ivec2 cellDist = abs(cell - pointCell);
        if (max(cellDist.x, cellDist.y) <= shell) continue;
        velocity += cellVelocity(cell, position);
      }
    }
  }

  fragColor = vec4(velocity, 0.0, 0.0);
}
`,eg=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Near-field pass of the precise grid repulsion (P3M-style). After the finest
// level pass, the only un-accumulated region is the 3×3 neighborhood of the
// point's cell.
//
// Cell centroids exert a purely radial force there, which flattens dense hubs
// into disks and petals — even as a residual for unsampled mass, the centroid
// bias dominates (tangential repulsion scaled by ~K/n never spreads a dense
// clump before alpha decays). So the near field is a pure Monte-Carlo estimator
// instead: the K depth-peeled points of a cell are a uniform random subset
// (re-drawn every tick by build-nearfield-slots.vert), and weighting each
// sampled pairwise force by count/sampled makes the expected force equal the
// exact all-pairs sum — unbiased, no centroid term. Cells holding ≤ K points
// are sampled exhaustively, so their forces are exact. The per-tick sampling
// noise acts as annealed jitter: it shrinks with alpha and is precisely what
// breaks clumps apart. The point itself is excluded from both the sample and
// the count.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D levelTexture;
uniform highp sampler2D randomValues;
// The near-field slots live in two array textures (one layer per depth-peeling
// pass), so the slot count is a runtime uniform instead of a hard-wired list
// of sampler2Ds: even slots in one array, odd slots in the other, slot s at
// layer s / 2 (see NearFieldSlots in index.ts). Float data — highp, the
// default sampler precision is lowp.
uniform highp sampler2DArray slotsEven;
uniform highp sampler2DArray slotsOdd;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceNearFieldUniforms {
  float pointsTextureSize;
  float levelGridSize;
  float maxStep;
  float alpha;
  float repulsion;
  float slotCount;
} forceNearField;

#define pointsTextureSize forceNearField.pointsTextureSize
#define levelGridSize forceNearField.levelGridSize
#define maxStep forceNearField.maxStep
#define alpha forceNearField.alpha
#define repulsion forceNearField.repulsion
#define slotCount forceNearField.slotCount
#else
uniform float pointsTextureSize;
uniform float levelGridSize;
uniform float maxStep;
uniform float alpha;
uniform float repulsion;
uniform float slotCount;
#endif

// @grid-cell

out vec4 fragColor;

// Same clamped inverse-distance falloff as the level passes (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an inverse-distance
    // force is undefined and they would stay stacked forever — a stack's cell count
    // then repels everything around it, carving a void ring. Kick along this point's
    // random vector instead (each point has a different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

// One peeled slot of a cell: the unweighted pairwise force from the sampled
// point, counting it toward the sample size. Empty slots and the point itself
// contribute nothing.
vec2 slotVelocity(vec2 slot, vec2 position, float selfIndex, vec2 randomDir, inout float sampled) {
  float index = slot.x;
  // Skip empty slots (index -1) and the point itself. This exact \`==\` — and the
  // texel math just below — count on a point index fitting exactly in a float,
  // which only holds for whole numbers up to ~16.7M (2^24). That's every
  // realistic graph; you'd need a points texture bigger than 4096² to get there.
  // Past that, indices start rounding, so a point could sample the wrong texel or
  // fail to skip itself — but you'd hit memory limits long before it matters.
  if (index < 0.0 || index == selfIndex) return vec2(0.0);
  int size = int(pointsTextureSize);
  int i = int(index);
  vec4 other = texelFetch(positionsTexture, ivec2(i % size, i / size), 0);
  sampled += 1.0;
  return pairwiseVelocity(position, other.rg, randomDir);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 position = pointPosition.rg;
  // One fragment per point: the fragment's pixel is the point's texel.
  float selfIndex = floor(gl_FragCoord.y) * pointsTextureSize + floor(gl_FragCoord.x);
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  int gridSize = int(levelGridSize);
  ivec2 pointCell = gridCell(position, levelGridSize);

  vec2 velocity = vec2(0.0);

  for (int j = -1; j <= 1; j += 1) {
    for (int i = -1; i <= 1; i += 1) {
      ivec2 cell = pointCell + ivec2(i, j);
      if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, ivec2(gridSize)))) continue;

      // [sum(x), sum(y), count, 0] — only the count is used here.
      vec4 aggregate = texelFetch(levelTexture, cell, 0);
      // The count never includes the point itself in the estimate.
      bool ownCell = (i == 0 && j == 0);
      float others = aggregate.b - (ownCell ? 1.0 : 0.0);
      if (others <= 0.0) continue;

      vec2 pairSum = vec2(0.0);
      float sampled = 0.0;
      // One layer per depth-peeling pass. An exhausted cell peels empty slots
      // (index -1) for the remaining layers; the early break skips them —
      // empty layers can't be followed by occupied ones within a cell.
      int slots = int(slotCount);
      for (int s = 0; s < slots; s += 1) {
        ivec3 layer = ivec3(cell, s >> 1);
        vec2 slot = (s & 1) == 0 ? texelFetch(slotsEven, layer, 0).rg : texelFetch(slotsOdd, layer, 0).rg;
        if (slot.x < 0.0) break;
        pairSum += slotVelocity(slot, position, selfIndex, random.rg, sampled);
      }

      // Horvitz–Thompson weighting: the sample is uniform among the cell's
      // other points (conditioned on whether the point itself was peeled),
      // so scaling by others/sampled gives E[force] = exact all-pairs sum.
      // Exhaustively peeled cells (others == sampled) are exact. The
      // conditioning needs a sampled other whenever the cell has one, which
      // two or more slots guarantee (MIN_REPULSION_SAMPLES): a single slot can
      // hold the point itself, and skipping that tick would bias the sum low.
      if (sampled > 0.0) velocity += (others / sampled) * pairSum;
    }
  }

  // Random jitter proportional to the velocity, to keep points from sticking.
  velocity += velocity * random.rg;

  // Bound the per-tick kick to a fixed length. The estimator is unbiased
  // but high-variance: in a cell holding far more points than sampled slots, the
  // count/sampled weight can turn a few close samples into a huge one-tick kick.
  // Unbounded, that flings points across the screen at startup and — because the
  // weight is largest where density is highest — ejects points from dense cluster
  // centers, leaving voids. Clamping the magnitude keeps the spreading direction
  // while capping the fling; genuine spreading kicks are far below this bound and
  // pass through untouched. The far-field grid levels still drive bulk expansion.
  //
  // maxStep is 2 × spaceSize / the finest grid size (getMaxStep, index.ts), not
  // 2 × this tick's cell: the grid follows the data, and a cell-relative
  // bound would tighten as a layout contracts — throttling the kicks that break
  // dense clumps apart exactly when they are needed — and would stop matching
  // the all-pairs pass's bound, which keeps the dynamics continuous across the
  // point-count threshold between the two paths.
  float speed = length(velocity);
  if (speed > maxStep) velocity *= maxStep / speed;

  fragColor = vec4(velocity, 0.0, 0.0);
}
`,tg=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;

// Exact all-pairs repulsion for small graphs. One fragment per point, looping
// over every other point — O(n²) total, but below the brute-force threshold a
// single pass is both cheaper than the grid pyramid's sequential depth-peeling
// passes and exact at any cell occupancy: no Monte-Carlo sampling, hence none
// of the per-tick re-sampling noise that shows up as shimmer in dense layouts
// (see force-nearfield.frag for the sampled path used above the threshold).

uniform highp sampler2D positionsTexture;
uniform highp sampler2D randomValues;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceAllPairsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float alpha;
  float repulsion;
  float maxStep;
} forceAllPairs;

#define pointsTextureSize forceAllPairs.pointsTextureSize
#define pointsNumber forceAllPairs.pointsNumber
#define alpha forceAllPairs.alpha
#define repulsion forceAllPairs.repulsion
#define maxStep forceAllPairs.maxStep
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float alpha;
uniform float repulsion;
uniform float maxStep;
#endif

out vec4 fragColor;

// Same clamped inverse-distance falloff as the grid-path shaders (must stay identical).
vec2 pairwiseVelocity(vec2 position, vec2 otherPosition, vec2 randomDir) {
  vec2 distVector = position - otherPosition;
  float l = dot(distVector, distVector);
  if (l <= 0.0) {
    // Exactly coincident points have no separation direction, so an
    // inverse-distance force is undefined and they would stay stacked forever.
    // Kick along this point's random vector instead (each point has a
    // different one, so a pile disperses).
    distVector = randomDir;
    l = dot(distVector, distVector);
    if (l <= 0.0) return vec2(0.0);
  }
  float distanceMin2 = 1.0;
  if (l < distanceMin2) l = sqrt(distanceMin2 * l);
  float addV = alpha * repulsion / sqrt(l);
  return addV * normalize(distVector);
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);
  int size = int(pointsTextureSize);
  int selfIndex = pointTexel.y * size + pointTexel.x;
  int count = int(pointsNumber);

  // Fragments beyond the point count are unused texture pixels.
  if (selfIndex >= count) {
    fragColor = vec4(0.0);
    return;
  }

  // An absent point must neither move nor repel (its position is NaN).
  vec4 selfExit = texelFetch(exitTexture, pointTexel, 0);
  if (selfExit.g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 position = texelFetch(positionsTexture, pointTexel, 0).rg;
  vec4 random = texelFetch(randomValues, pointTexel, 0);

  // Pairs are split at maxStep (getMaxStep in index.ts): 2 × the finest cell
  // of a layout spanning the space at this point count, the fixed length the
  // grid path's near-field pass bounds its kick with. Closer pairs are treated
  // the way that pass treats its sum — jittered and bounded below — farther
  // pairs the way its level passes are, unbounded. Sharing that length keeps
  // the dynamics continuous across the point-count threshold between the two
  // paths.
  vec2 nearVelocity = vec2(0.0);
  vec2 farVelocity = vec2(0.0);
  float nearRadius2 = maxStep * maxStep;
  for (int i = 0; i < count; i += 1) {
    if (i == selfIndex) continue;
    ivec2 texel = ivec2(i % size, i / size);
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;
    vec2 otherPosition = texelFetch(positionsTexture, texel, 0).rg;
    vec2 distVector = position - otherPosition;
    vec2 pairVelocity = pairwiseVelocity(position, otherPosition, random.rg);
    if (dot(distVector, distVector) < nearRadius2) nearVelocity += pairVelocity;
    else farVelocity += pairVelocity;
  }

  // Random jitter proportional to the near velocity, to keep points from
  // sticking (same as the near-field pass).
  nearVelocity += nearVelocity * random.rg;

  // Bound the per-tick near kick. Exactness alone does not bound it: the
  // falloff still diverges at near-zero separations, and a coincident stack
  // sums n−1 same-direction random kicks into one fling. The clamp caps the
  // magnitude and keeps the direction.
  float speed = length(nearVelocity);
  if (speed > maxStep) nearVelocity *= maxStep / speed;

  fragColor = vec4(farVelocity + nearVelocity, 0.0, 0.0);
}
`,ng=`#version 300 es
precision highp float;
precision highp int;
// @min-auto-slots

// Finest-cell occupancy statistics for the near-field sample count. The
// finest level texture holds [sum(x), sum(y), count, …] per cell; this pass
// reduces its count channel over blocks of cells, one fragment per block, into
// [points, points in cells of more than MIN_AUTO_SLOTS, twice and four times it].
// A point in a cell fuller than the sample count is sampled rather than listed,
// and its force jitters from tick to tick; the CPU sums the blocks and picks the
// smallest count that leaves few enough points so (getWantedSlotCount). The
// thresholds are the automatic counts below the ceiling of 64: MIN_AUTO_SLOTS,
// defined from index.ts at the marker above, and its doublings. One pass over 512² cells into 16² blocks is
// 1024 fetches per fragment, well under a tenth of a millisecond.

uniform highp sampler2D levelTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform occupancyUniforms {
  float levelTextureWidth;
  float levelTextureHeight;
  float blockWidth;
  float blockHeight;
} occupancy;

#define levelTextureWidth occupancy.levelTextureWidth
#define levelTextureHeight occupancy.levelTextureHeight
#define blockWidth occupancy.blockWidth
#define blockHeight occupancy.blockHeight
#else
uniform float levelTextureWidth;
uniform float levelTextureHeight;
uniform float blockWidth;
uniform float blockHeight;
#endif

out vec4 fragColor;

void main() {
  ivec2 block = ivec2(gl_FragCoord.xy);
  ivec2 size = ivec2(levelTextureWidth, levelTextureHeight);
  ivec2 origin = block * ivec2(blockWidth, blockHeight);
  ivec2 end = min(origin + ivec2(blockWidth, blockHeight), size);

  vec4 points = vec4(0.0);
  for (int y = origin.y; y < end.y; y += 1) {
    for (int x = origin.x; x < end.x; x += 1) {
      float count = texelFetch(levelTexture, ivec2(x, y), 0).b;
      if (count <= 0.0) continue;
      // Counts are whole numbers: a step at n + 0.5 is "more than n"
      points += count * vec4(1.0, step(float(MIN_AUTO_SLOTS) + 0.5, count),
        step(float(MIN_AUTO_SLOTS * 2) + 0.5, count), step(float(MIN_AUTO_SLOTS * 4) + 0.5, count));
    }
  }

  fragColor = points;
}
`,rg=`// @grid-cell`,ig=`
// This tick's data bounds, one texel: [originX, originY, extent, 1 / extent]
// (DataBounds). Float data — highp, the default sampler precision is lowp.
uniform highp sampler2D dataBoundsTexture;

// The cell holding a world position on a level of cellsPerAxis² cells covering
// the data bounds. Positions outside the box clamp to the edge cells. No
// division: see grid-cell.ts for why every operation here is correctly rounded.
ivec2 gridCell(vec2 worldPosition, float cellsPerAxis) {
  vec4 dataBox = texelFetch(dataBoundsTexture, ivec2(0), 0);
  // Cells per world unit: the shared reciprocal times a power of two — exact.
  float cellsPerUnit = dataBox.w * cellsPerAxis;
  ivec2 lastCell = ivec2(int(cellsPerAxis) - 1);
  return clamp(ivec2(floor((worldPosition - dataBox.xy) * cellsPerUnit)), ivec2(0), lastCell);
}
`,ag=new Set(ig.replace(/\/\/.*$/gm,``).match(/\b[A-Za-z_]\w*\b/g));function og(e){if(!e.includes(rg))throw Error(`Shader is missing the "${rg}" marker for the shared grid-cell code`);for(let t of e.match(/^[ \t]*#define[ \t]+\w+/gm)??[]){let e=t.replace(/^[ \t]*#define[ \t]+/,``);if(ag.has(e))throw Error(`Shader macro "${e}" collides with an identifier of the shared grid-cell code`)}return e.replace(rg,ig)}var sg=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 — the
// point index below runs up to the point count.
precision highp int;

// First pass of the data-bounds reduction (see data-bounds.ts): every live
// point folded into a small grid of partial boxes, one per fragment. Each
// fragment strides through the point list (bucket b takes points b, b + B²,
// b + 2·B², …), so the work splits evenly however the points are laid out in
// the texture or in space.

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBucketsUniforms {
  float pointsTextureSize;
  float pointsNumber;
  float bucketGridSize;
} reduceBoundsBuckets;

#define pointsTextureSize reduceBoundsBuckets.pointsTextureSize
#define pointsNumber reduceBoundsBuckets.pointsNumber
#define bucketGridSize reduceBoundsBuckets.bucketGridSize
#else
uniform float pointsTextureSize;
uniform float pointsNumber;
uniform float bucketGridSize;
#endif

// Larger than any coordinate a layout can usefully reach (float32 resolves
// nothing near the force kernel's 1-unit scale past ~1e7), small enough that
// the last pass's sums and differences of two such values stay finite.
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

// A coordinate the box may include: finite and within BOUNDS_LIMIT. The
// infinity/NaN test reads the exponent bits rather than comparing: a compiler
// allowed to assume no NaNs may fold a comparison-based test away, and a
// single NaN taken into the box would make every cell index of the whole grid
// undefined.
bool isUsable(vec2 position) {
  uvec2 exponent = floatBitsToUint(position) & 0x7f800000u;
  if (any(equal(exponent, uvec2(0x7f800000u)))) return false;
  return all(lessThanEqual(abs(position), vec2(BOUNDS_LIMIT)));
}

void main() {
  int size = int(pointsTextureSize);
  int buckets = int(bucketGridSize);
  int count = int(pointsNumber);

  ivec2 bucket = ivec2(gl_FragCoord.xy);
  int stride = buckets * buckets;

  // An empty bucket stays neutral under the second pass's min/max.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);

  for (int i = bucket.y * buckets + bucket.x; i < count; i += stride) {
    ivec2 texel = ivec2(i % size, i / size);

    // Absent points hold no live coordinate (NaN, or a stale last position).
    // Same guard as calculate-level.vert. (exit.G = absent)
    if (texelFetch(exitTexture, texel, 0).g > 0.5) continue;

    vec2 position = texelFetch(positionsTexture, texel, 0).rg;
    if (!isUsable(position)) continue;

    lo = min(lo, position);
    hi = max(hi, position);
  }

  bounds = vec4(lo, hi);
}
`,cg=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Middle pass of the data-bounds reduction (see data-bounds.ts): each fragment
// folds one blockSize × blockSize block of the first pass's partial boxes into
// one, so the final pass's single fragment reads a handful of texels instead of
// every partial box in sequence.

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsBlocksUniforms {
  float blockSize;
} reduceBoundsBlocks;

#define blockSize reduceBoundsBlocks.blockSize
#else
uniform float blockSize;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [minX, minY, maxX, maxY]

void main() {
  int size = int(blockSize);
  ivec2 first = ivec2(gl_FragCoord.xy) * size;

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, first + ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  bounds = vec4(lo, hi);
}
`,lg=`#version 300 es
precision highp float;
// Fragment shaders default int to mediump; keep the loop counters highp like
// the other two passes'.
precision highp int;

// Last pass of the data-bounds reduction (see data-bounds.ts): the middle
// pass's partial boxes folded into the one texel every consumer reads,
// [originX, originY, extent, 1 / extent] — a square of side \`extent\` whose
// lower-left corner is the origin. Optionally padded by one cell of the
// consumer's coarsest grid and shifted by the part of it the consumer asks for
// (DataBoundsRunOptions.originShift).

uniform highp sampler2D partialsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform reduceBoundsFinalUniforms {
  float partialGridSize;
  float minExtent;
  float shiftCellsPerAxis;
  float shiftOffsetX;
  float shiftOffsetY;
} reduceBoundsFinal;

#define partialGridSize reduceBoundsFinal.partialGridSize
#define minExtent reduceBoundsFinal.minExtent
#define shiftCellsPerAxis reduceBoundsFinal.shiftCellsPerAxis
#define shiftOffsetX reduceBoundsFinal.shiftOffsetX
#define shiftOffsetY reduceBoundsFinal.shiftOffsetY
#else
uniform float partialGridSize;
uniform float minExtent;
// 0 = no shift: the box is fitted to the points.
uniform float shiftCellsPerAxis;
// How far the origin slides back inside the padding cell, per axis, in [0, 1).
uniform float shiftOffsetX;
uniform float shiftOffsetY;
#endif

// The first pass's empty-bucket sentinel (must match reduce-bounds-buckets.frag).
const float BOUNDS_LIMIT = 1.0e30;

out vec4 bounds; // [originX, originY, extent, 1 / extent]

void main() {
  int size = int(partialGridSize);

  // Empty partial boxes carry [+limit, +limit, -limit, -limit], neutral here.
  vec2 lo = vec2(BOUNDS_LIMIT);
  vec2 hi = vec2(-BOUNDS_LIMIT);
  for (int y = 0; y < size; y += 1) {
    for (int x = 0; x < size; x += 1) {
      vec4 partial = texelFetch(partialsTexture, ivec2(x, y), 0);
      lo = min(lo, partial.xy);
      hi = max(hi, partial.zw);
    }
  }

  // No usable point at all (every point absent or non-finite): collapse to a
  // degenerate box at the origin rather than turning the sentinels into an
  // extent; the floor below makes it a valid grid.
  if (hi.x < lo.x) {
    lo = vec2(0.0);
    hi = vec2(0.0);
  }

  // Square, because the consumers' grids are square and halve exactly level
  // to level; a non-square box would give non-square cells.
  vec2 centre = 0.5 * (lo + hi);
  float span = max(hi.x - lo.x, hi.y - lo.y);

  // Fitted to the points, with no margin: the outermost points sit on the
  // box's edge, where the consumers' edge clamp files them into the last cell
  // the same way on every level. A margin would only widen the cells over the
  // data and leave the layout's edge mid-cell on every level, which measurably
  // costs the far field accuracy at the edge. The origin shift below accepts
  // that cost to move the cell boundaries off fixed lines.
  //
  // The floor is what makes a zero-size box (one point, or every point
  // stacked) usable: consumers divide the extent into cells and need a
  // non-zero cell size. The caller sets it from its own smallest meaningful
  // cell.
  float extent = max(span, minExtent);
  vec2 origin = centre - 0.5 * extent;

  // Origin shift: grow the box by one cell of the consumer's coarsest grid and
  // slide it back by the given part of that cell. The fitted square stays
  // inside whatever the offset, since the padding is exactly the slide's range,
  // while every cell boundary of every level lands somewhere new. With G cells
  // per axis over the padded box, one cell is extent / (G - 1) of the fitted one.
  if (shiftCellsPerAxis > 1.0) {
    float cell = extent / (shiftCellsPerAxis - 1.0);
    origin -= vec2(shiftOffsetX, shiftOffsetY) * cell;
    extent += cell;
  }

  // The reciprocal is the one inexact step of the consumers' cell formula,
  // taken once here so every shader that bins a point reads the same bits
  // (grid-cell.ts).
  bounds = vec4(origin, extent, 1.0 / extent);
}
`,ug=8,dg=64,fg=128,pg=64,mg=e=>Math.max(dg,Math.min(fg,2**Math.ceil(Math.log2(Math.sqrt(e/pg))))),hg=class{constructor(e){this.device=e}get texture(){let e=this.boundsTarget?.texture;return e&&!e.destroyed?e:void 0}run(e){let{device:t}=this,{positionsTexture:n,exitTexture:r,pointsTextureSize:i,pointsNumber:a,minExtent:o,originShift:s}=e;if(!a||!i||n.destroyed||r.destroyed)return;let c=mg(a),l=c/ug;this.ensureResources(c,l);let u=this.bucketsTarget,d=this.blocksTarget,f=this.boundsTarget;if(!u||u.fbo.destroyed||!d||d.fbo.destroyed||!f||f.fbo.destroyed||!this.bucketsCommand||!this.bucketsUniformStore||!this.blocksCommand||!this.blocksUniformStore||!this.finalCommand||!this.finalUniformStore)return;this.bucketsUniformStore.setUniforms({reduceBoundsBucketsUniforms:{pointsTextureSize:i,pointsNumber:a,bucketGridSize:c}}),this.bucketsCommand.setBindings({positionsTexture:n,exitTexture:r});let p=t.beginRenderPass({framebuffer:u.fbo,clearColor:[0,0,0,0]});this.bucketsCommand.draw(p),p.end(),this.blocksUniformStore.setUniforms({reduceBoundsBlocksUniforms:{blockSize:ug}}),this.blocksCommand.setBindings({partialsTexture:u.texture});let m=t.beginRenderPass({framebuffer:d.fbo,clearColor:[0,0,0,0]});this.blocksCommand.draw(m),m.end(),this.finalUniformStore.setUniforms({reduceBoundsFinalUniforms:{partialGridSize:l,minExtent:o,shiftCellsPerAxis:s?.cellsPerAxis??0,shiftOffsetX:s?.offset[0]??0,shiftOffsetY:s?.offset[1]??0}}),this.finalCommand.setBindings({partialsTexture:d.texture});let h=t.beginRenderPass({framebuffer:f.fbo,clearColor:[0,0,0,0]});this.finalCommand.draw(h),h.end()}destroy(){var e,t,n,r,i,a;(e=this.bucketsCommand)==null||e.destroy(),this.bucketsCommand=void 0,(t=this.blocksCommand)==null||t.destroy(),this.blocksCommand=void 0,(n=this.finalCommand)==null||n.destroy(),this.finalCommand=void 0;for(let e of[this.bucketsTarget,this.blocksTarget,this.boundsTarget])e&&(e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy());this.bucketsTarget=void 0,this.blocksTarget=void 0,this.boundsTarget=void 0,(r=this.bucketsUniformStore)==null||r.destroy(),this.bucketsUniformStore=void 0,(i=this.blocksUniformStore)==null||i.destroy(),this.blocksUniformStore=void 0,(a=this.finalUniformStore)==null||a.destroy(),this.finalUniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}ensureResources(e,t){let{device:n}=this;this.bucketsTarget=this.ensureTarget(this.bucketsTarget,e),this.blocksTarget=this.ensureTarget(this.blocksTarget,t),this.boundsTarget=this.ensureTarget(this.boundsTarget,1),this.vertexCoordBuffer||=n.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.bucketsUniformStore||=new j(n,{reduceBoundsBucketsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,bucketGridSize:`f32`},defaultUniforms:{pointsTextureSize:0,pointsNumber:0,bucketGridSize:dg}}}),this.bucketsCommand||=this.createPass(sg,{reduceBoundsBucketsUniforms:this.bucketsUniformStore.getManagedUniformBuffer(`reduceBoundsBucketsUniforms`)}),this.blocksUniformStore||=new j(n,{reduceBoundsBlocksUniforms:{uniformTypes:{blockSize:`f32`},defaultUniforms:{blockSize:ug}}}),this.blocksCommand||=this.createPass(cg,{reduceBoundsBlocksUniforms:this.blocksUniformStore.getManagedUniformBuffer(`reduceBoundsBlocksUniforms`)}),this.finalUniformStore||=new j(n,{reduceBoundsFinalUniforms:{uniformTypes:{partialGridSize:`f32`,minExtent:`f32`,shiftCellsPerAxis:`f32`,shiftOffsetX:`f32`,shiftOffsetY:`f32`},defaultUniforms:{partialGridSize:dg/ug,minExtent:1,shiftCellsPerAxis:0,shiftOffsetX:0,shiftOffsetY:0}}}),this.finalCommand||=this.createPass(lg,{reduceBoundsFinalUniforms:this.finalUniformStore.getManagedUniformBuffer(`reduceBoundsFinalUniforms`)})}ensureTarget(e,t){return e&&!e.texture.destroyed&&!e.fbo.destroyed&&e.texture.width===t?e:(e&&(e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy()),this.createTarget(t))}createTarget(e){let t=this.device.createTexture({width:e,height:e,format:`rgba32float`,usage:E.SAMPLE|E.RENDER});return{texture:t,fbo:this.device.createFramebuffer({width:e,height:e,colorAttachments:[t]})}}createPass(e,t){return new G(this.device,{fs:e,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:t,parameters:Y})}},gg=8,_g=25e3,vg=(e,t,n)=>n&&e!==t-1?2:1,yg=(e,t)=>e/Vh(t),bg=.25,xg=8,Sg=Gm,Cg=16e5,wg=33554432,Tg=30,Eg=.01,Dg=.01,Og=ng.replace(`// @min-auto-slots`,`#define MIN_AUTO_SLOTS ${xg}`),kg=16,Ag=(e,t,n)=>Math.min(n,Math.max(t,2**Math.floor(Math.log2(e)))),jg=e=>{let t=Vh(e)**2*8;return Ag(Math.min(Cg/Math.max(1,e),wg/t),xg,Sg)},Mg=(e,t)=>{let n=xg;for(let r of t){if(r<=Dg*e)return n;n*=2}return Math.min(n,Sg)},Ng=4096,Pg=2,Fg=class extends eh{constructor(){super(...arguments),this.levels=0,this.levelTargets=new Map,this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.occupancyNotBefore=0}get isOccupancyReadbackPending(){return this.occupancyReadback?.isPending??!1}get hasPendingOccupancyReadback(){return this.occupancyReadback?.inFlight??!1}get usesAllPairs(){return(this.data.pointsNumber??0)<=Ng}get preciseFarField(){let e=this.config.simulationRepulsionQuality;return e===`precise`||e!==`fast`&&(this.data.pointsNumber??0)<=_g}get nearFieldSlotCount(){let e=this.config.simulationRepulsionSamples;if(Ym(e))return e;let t=this.data.pointsNumber??0;return Math.min(this.autoSlotCount??Hh(t),jg(t))}get usesAutoSlotCount(){return!Ym(this.config.simulationRepulsionSamples)}create(){var e,t;let{device:n,store:r}=this;if(!r.pointsTextureSize)return;this.data.pointsNumber!==this.previousPointsNumber&&this.restartOccupancyMeasurement(),this.usesAllPairs?(this.destroyLevelTargets(),this.levels=0):this.createLevels();let i=r.pointsTextureSize*r.pointsTextureSize,a=new Float32Array(i*4);for(let e=0;e<i;++e)a[e*4]=r.getRandomFloat(-1,1)*1e-5,a[e*4+1]=r.getRandomFloat(-1,1)*1e-5;if((!this.randomValuesTexture||this.randomValuesTexture.destroyed||this.randomValuesTexture.width!==r.pointsTextureSize||this.randomValuesTexture.height!==r.pointsTextureSize)&&(this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=n.createTexture({width:r.pointsTextureSize,height:r.pointsTextureSize,format:`rgba32float`,usage:E.SAMPLE|E.COPY_DST})),this.randomValuesTexture.copyImageData({data:a,bytesPerRow:X(`rgba32float`,r.pointsTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==r.pointsTextureSize){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let i=_h(r.pointsTextureSize);this.pointIndices=n.createBuffer({data:i,usage:u.VERTEX|u.COPY_DST}),(e=this.calculateLevelsCommand)==null||e.setAttributes({pointIndices:this.pointIndices}),(t=this.buildNearFieldSlotsCommand)==null||t.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=r.pointsTextureSize,this.previousPointsNumber=this.data.pointsNumber}initPrograms(){let{device:e,store:t,data:n,points:r}=this;if(n.pointsNumber&&r&&t.pointsTextureSize){if(this.forceVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.dataBounds||=new hg(e),this.occupancyUniformStore||=new j(e,{occupancyUniforms:{uniformTypes:{levelTextureWidth:`f32`,levelTextureHeight:`f32`,blockWidth:`f32`,blockHeight:`f32`},defaultUniforms:{levelTextureWidth:0,levelTextureHeight:0,blockWidth:0,blockHeight:0}}}),this.occupancyCommand||=new G(e,{fs:Og,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{occupancyUniforms:this.occupancyUniformStore.getManagedUniformBuffer(`occupancyUniforms`)},parameters:{...Y,depthWriteEnabled:!1,depthCompare:`always`}}),!this.occupancyTarget||this.occupancyTarget.texture.destroyed){let t=e.createTexture({width:kg,height:kg,format:`rgba32float`,usage:E.SAMPLE|E.RENDER}),n=e.createFramebuffer({width:kg,height:kg,colorAttachments:[t]});this.occupancyTarget={texture:t,fbo:n}}this.calculateLevelsUniformStore||=new j(e,{calculateLevelsPreciseUniforms:{uniformTypes:{levelGridSize:`f32`},defaultUniforms:{levelGridSize:0}}}),this.calculateLevelsCommand||=new G(e,{fs:Zh,vs:og(Qh),topology:`point-list`,vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateLevelsPreciseUniforms:this.calculateLevelsUniformStore.getManagedUniformBuffer(`calculateLevelsPreciseUniforms`)},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`}}),this.forceLevelUniformStore||=new j(e,{forceLevelPreciseUniforms:{uniformTypes:{levelGridSize:`f32`,isFirstLevel:`f32`,alpha:`f32`,repulsion:`f32`,shellRadius:`f32`,parentShellRadius:`f32`},defaultUniforms:{levelGridSize:0,isFirstLevel:0,alpha:t.alpha,repulsion:this.config.simulationRepulsion,shellRadius:2,parentShellRadius:0}}}),this.forceLevelCommand||=new G(e,{fs:og($h),vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceLevelPreciseUniforms:this.forceLevelUniformStore.getManagedUniformBuffer(`forceLevelPreciseUniforms`)},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`}}),this.buildNearFieldSlotsUniformStore||=new j(e,{buildNearFieldSlotsUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,hasPreviousSlot:`f32`,randomSeed:`f32`,previousLayer:`f32`},defaultUniforms:{pointsTextureSize:t.pointsTextureSize,levelGridSize:0,hasPreviousSlot:0,randomSeed:0,previousLayer:0}}}),this.buildNearFieldSlotsCommand||=new G(e,{fs:Nh,vs:og(Mh),topology:`point-list`,vertexCount:n.pointsNumber,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{buildNearFieldSlotsUniforms:this.buildNearFieldSlotsUniformStore.getManagedUniformBuffer(`buildNearFieldSlotsUniforms`)},parameters:{...Y,blend:!1,depthWriteEnabled:!0,depthCompare:`less`}}),this.forceNearFieldUniformStore||=new j(e,{forceNearFieldUniforms:{uniformTypes:{pointsTextureSize:`f32`,levelGridSize:`f32`,maxStep:`f32`,alpha:`f32`,repulsion:`f32`,slotCount:`f32`},defaultUniforms:{pointsTextureSize:t.pointsTextureSize,levelGridSize:0,maxStep:0,alpha:t.alpha,repulsion:this.config.simulationRepulsion,slotCount:0}}}),this.forceAllPairsUniformStore||=new j(e,{forceAllPairsUniforms:{uniformTypes:{pointsTextureSize:`f32`,pointsNumber:`f32`,alpha:`f32`,repulsion:`f32`,maxStep:`f32`},defaultUniforms:{pointsTextureSize:t.pointsTextureSize,pointsNumber:n.pointsNumber,alpha:t.alpha,repulsion:this.config.simulationRepulsion,maxStep:0}}}),this.forceAllPairsCommand||=new G(e,{fs:tg,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceAllPairsUniforms:this.forceAllPairsUniformStore.getManagedUniformBuffer(`forceAllPairsUniforms`)},parameters:Y}),this.forceNearFieldCommand||=new G(e,{fs:og(eg),vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.forceVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceNearFieldUniforms:this.forceNearFieldUniformStore.getManagedUniformBuffer(`forceNearFieldUniforms`)},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`}})}}run(e=!1){var t;if(this.store.pointsTextureSize!==this.previousPointsTextureSize||this.data.pointsNumber!==this.previousPointsNumber)return;if(this.usesAllPairs){this.drawAllPairsForce();return}this.nearField&&this.nearField.count!==this.nearFieldSlotCount&&this.createLevels();let n=this.levelTargets.get(this.levels-1);!n||!this.nearField||(this.drawBounds(),(t=this.dataBounds)!=null&&t.texture&&(this.drawLevels(),this.measureOccupancy(n.texture,n.gridSize,e),this.drawNearFieldSlots(),this.drawForces()))}destroy(){var e,t,n,r,i,a,o,s,c,l,u,d,f,p;(e=this.calculateLevelsCommand)==null||e.destroy(),this.calculateLevelsCommand=void 0,(t=this.forceLevelCommand)==null||t.destroy(),this.forceLevelCommand=void 0,(n=this.buildNearFieldSlotsCommand)==null||n.destroy(),this.buildNearFieldSlotsCommand=void 0,(r=this.forceNearFieldCommand)==null||r.destroy(),this.forceNearFieldCommand=void 0,(i=this.forceAllPairsCommand)==null||i.destroy(),this.forceAllPairsCommand=void 0,(a=this.occupancyCommand)==null||a.destroy(),this.occupancyCommand=void 0,(o=this.occupancyReadback)==null||o.destroy(),this.occupancyReadback=void 0,this.randomValuesTexture&&!this.randomValuesTexture.destroyed&&this.randomValuesTexture.destroy(),this.randomValuesTexture=void 0,this.destroyLevelTargets(),this.occupancyTarget&&=(this.occupancyTarget.fbo.destroyed||this.occupancyTarget.fbo.destroy(),this.occupancyTarget.texture.destroyed||this.occupancyTarget.texture.destroy(),void 0),(s=this.dataBounds)==null||s.destroy(),this.dataBounds=void 0,(c=this.calculateLevelsUniformStore)==null||c.destroy(),this.calculateLevelsUniformStore=void 0,(l=this.forceLevelUniformStore)==null||l.destroy(),this.forceLevelUniformStore=void 0,(u=this.buildNearFieldSlotsUniformStore)==null||u.destroy(),this.buildNearFieldSlotsUniformStore=void 0,(d=this.forceNearFieldUniformStore)==null||d.destroy(),this.forceNearFieldUniformStore=void 0,(f=this.forceAllPairsUniformStore)==null||f.destroy(),this.forceAllPairsUniformStore=void 0,(p=this.occupancyUniformStore)==null||p.destroy(),this.occupancyUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.forceVertexCoordBuffer&&!this.forceVertexCoordBuffer.destroyed&&this.forceVertexCoordBuffer.destroy(),this.forceVertexCoordBuffer=void 0}issueOccupancy(){var e;if(!this.isOccupancyIssueWanted||(e=this.occupancyReadback)!=null&&e.inFlight||(this.isOccupancyIssueWanted=!1,!this.occupancyTarget||this.occupancyTarget.fbo.destroyed))return;let t=this.device.gl,n=this.occupancyTarget.fbo.handle;!t||!n||(this.occupancyReadback||=new sh(t,1024),this.occupancyReadback.issue(n,0,0,kg,kg))}collectOccupancy(e=0){let t=this.occupancyReadback?.poll();if((t||e>0)&&(this.occupancyNotBefore=performance.now()+e/Eg),!t)return;let n=0,r=[0,0,0];for(let e=0;e<256;e+=1){n+=t[e*4];for(let n=0;n<r.length;n+=1)r[n]=r[n]+t[e*4+1+n]}if(!(n>0)||!r.every(Number.isFinite))return;let i=Mg(n,r);this.autoSlotCount===void 0||i===this.proposedSlotCount?(this.autoSlotCount=i,this.proposedSlotCount=void 0):this.proposedSlotCount=i===this.autoSlotCount?void 0:i}cancelOccupancyReadback(){var e;(e=this.occupancyReadback)==null||e.cancel()}restartOccupancyMeasurement(){var e;(e=this.occupancyReadback)==null||e.cancel(),this.isOccupancyIssueWanted=!1,this.occupancyTick=0,this.lastOccupancyTick=void 0,this.proposedSlotCount=void 0,this.autoSlotCount=void 0}measureOccupancy(e,t,n){var r;let{device:i}=this;if(!this.usesAutoSlotCount||!n||jg(this.data.pointsNumber??0)<=xg)return;let a=this.occupancyTick;if(this.occupancyTick+=1,this.lastOccupancyTick!==void 0&&a-this.lastOccupancyTick<Tg||performance.now()<this.occupancyNotBefore||!this.occupancyCommand||!this.occupancyUniformStore||!this.occupancyTarget||this.occupancyTarget.fbo.destroyed||e.destroyed||(r=this.occupancyReadback)!=null&&r.inFlight)return;let o=Math.ceil(t/kg);this.occupancyUniformStore.setUniforms({occupancyUniforms:{levelTextureWidth:t,levelTextureHeight:t,blockWidth:o,blockHeight:o}}),this.occupancyCommand.setBindings({levelTexture:e});let s=i.beginRenderPass({framebuffer:this.occupancyTarget.fbo,clearColor:[0,0,0,0]});this.occupancyCommand.draw(s),s.end(),this.lastOccupancyTick=a,this.isOccupancyIssueWanted=!0}drawAllPairsForce(){let{device:e,store:t,data:n,points:r}=this;if(!r||!this.forceAllPairsCommand||!this.forceAllPairsUniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!r.velocityFbo||r.velocityFbo.destroyed||!n.pointsNumber)return;this.forceAllPairsUniformStore.setUniforms({forceAllPairsUniforms:{pointsTextureSize:t.pointsTextureSize??0,pointsNumber:n.pointsNumber,alpha:t.alpha,repulsion:this.config.simulationRepulsion,maxStep:yg(t.kickSpan,n.pointsNumber)}}),this.forceAllPairsCommand.setBindings({positionsTexture:r.previousPositionTexture,randomValues:this.randomValuesTexture,exitTexture:r.exitTexture});let i=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]});this.forceAllPairsCommand.draw(i),i.end()}drawBounds(){let{store:e,data:t,points:n}=this;n&&this.dataBounds&&n.previousPositionTexture&&!n.previousPositionTexture.destroyed&&n.exitTexture&&!n.exitTexture.destroyed&&t.pointsNumber&&e.pointsTextureSize&&this.dataBounds.run({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture,pointsTextureSize:e.pointsTextureSize,pointsNumber:t.pointsNumber,minExtent:Vh(t.pointsNumber)*bg,originShift:{cellsPerAxis:gg,offset:[e.getRandomFloat(0,1),e.getRandomFloat(0,1)]}})}drawLevels(){let{device:e,data:t,points:n}=this;if(!n||!this.calculateLevelsCommand||!this.calculateLevelsUniformStore)return;let r=this.dataBounds?.texture;if(r&&n.previousPositionTexture&&!n.previousPositionTexture.destroyed&&n.exitTexture&&!n.exitTexture.destroyed&&t.pointsNumber&&this.pointIndices)for(let i=0;i<this.levels;i+=1){let a=this.levelTargets.get(i);if(!a||a.fbo.destroyed||a.texture.destroyed)continue;this.calculateLevelsUniformStore.setUniforms({calculateLevelsPreciseUniforms:{levelGridSize:a.gridSize}}),this.calculateLevelsCommand.setVertexCount(t.pointsNumber),this.calculateLevelsCommand.setBindings({positionsTexture:n.previousPositionTexture,exitTexture:n.exitTexture,dataBoundsTexture:r});let o=e.beginRenderPass({framebuffer:a.fbo,clearColor:[0,0,0,0]});this.calculateLevelsCommand.draw(o),o.end()}}drawNearFieldSlots(){let{device:e,store:t,data:n,points:r,nearField:i}=this;if(!r||!this.buildNearFieldSlotsCommand||!this.buildNearFieldSlotsUniformStore||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!r.exitTexture||r.exitTexture.destroyed||!n.pointsNumber||!this.pointIndices||!i||i.arrays.some(e=>e.destroyed))return;let a=this.levelTargets.get(this.levels-1);if(!a||a.texture.destroyed)return;let o=this.dataBounds?.texture;if(!o)return;let s=t.getRandomFloat(0,1);for(let c=0;c<i.count;c+=1){let l=i.fbos[c],u=i.arrays[(c+1)%Pg];if(!l||l.destroyed||!u)continue;this.buildNearFieldSlotsUniformStore.setUniforms({buildNearFieldSlotsUniforms:{pointsTextureSize:t.pointsTextureSize??0,levelGridSize:a.gridSize,hasPreviousSlot:c===0?0:1,randomSeed:s,previousLayer:Math.max(0,c-1)>>1}}),this.buildNearFieldSlotsCommand.setVertexCount(n.pointsNumber),this.buildNearFieldSlotsCommand.setBindings({positionsTexture:r.previousPositionTexture,exitTexture:r.exitTexture,previousSlot:u,dataBoundsTexture:o});let d=e.beginRenderPass({framebuffer:l,clearColor:[-1,1,0,0],clearDepth:1});this.buildNearFieldSlotsCommand.draw(d),d.end()}}drawForces(){let{device:e,store:t,data:n,points:r,nearField:i}=this;if(!r||!this.forceLevelCommand||!this.forceLevelUniformStore||!this.forceNearFieldCommand||!this.forceNearFieldUniformStore||!i||i.arrays.some(e=>e.destroyed)||!r.previousPositionTexture||r.previousPositionTexture.destroyed||!this.randomValuesTexture||this.randomValuesTexture.destroyed||!r.velocityFbo||r.velocityFbo.destroyed)return;let a=this.dataBounds?.texture;if(!a)return;let o=e.beginRenderPass({framebuffer:r.velocityFbo,clearColor:[0,0,0,0]}),s=this.preciseFarField;for(let e=0;e<this.levels;e+=1){let c=this.levelTargets.get(e);!c||c.texture.destroyed||(this.forceLevelUniformStore.setUniforms({forceLevelPreciseUniforms:{levelGridSize:c.gridSize,isFirstLevel:+(e===0),alpha:t.alpha,repulsion:this.config.simulationRepulsion,shellRadius:vg(e,this.levels,s),parentShellRadius:e===0?0:vg(e-1,this.levels,s)}}),this.forceLevelCommand.setBindings({positionsTexture:r.previousPositionTexture,levelTexture:c.texture,dataBoundsTexture:a}),this.forceLevelCommand.draw(o),e===this.levels-1&&(this.forceNearFieldUniformStore.setUniforms({forceNearFieldUniforms:{pointsTextureSize:t.pointsTextureSize??0,levelGridSize:c.gridSize,maxStep:yg(t.kickSpan,n.pointsNumber??0),alpha:t.alpha,repulsion:this.config.simulationRepulsion,slotCount:i.count}}),this.forceNearFieldCommand.setBindings({positionsTexture:r.previousPositionTexture,levelTexture:c.texture,randomValues:this.randomValuesTexture,slotsEven:i.arrays[0],slotsOdd:i.arrays[1],dataBoundsTexture:a}),this.forceNearFieldCommand.draw(o)))}o.end()}createLevels(){let{device:e}=this,t=Vh(this.data.pointsNumber??0);this.levels=Math.log2(t/gg)+1;for(let t=0;t<this.levels;t+=1){if(this.levelTargets.has(t))continue;let n=gg*2**t,r=e.createTexture({width:n,height:n,format:`rgba32float`,usage:E.SAMPLE|E.RENDER}),i=e.createFramebuffer({width:n,height:n,colorAttachments:[r]});this.levelTargets.set(t,{texture:r,fbo:i,gridSize:n})}for(let[e,t]of Array.from(this.levelTargets.entries()))e>=this.levels&&(t.fbo.destroyed||t.fbo.destroy(),t.texture.destroyed||t.texture.destroy(),this.levelTargets.delete(e));let n=this.levelTargets.get(this.levels-1);n&&this.createNearFieldSlots(n)}createNearFieldSlots(e){let{device:t}=this,n=this.nearFieldSlotCount,r=this.nearField;if(r&&r.gridSize===e.gridSize&&r.count===n&&r.fbos.every(e=>!e.destroyed)&&r.arrays.every(e=>!e.destroyed)&&!r.depth.destroyed)return;this.destroyNearFieldSlots();let i=Math.ceil(n/Pg),a=[];for(let n=0;n<Pg;n+=1)a.push(t.createTexture({dimension:`2d-array`,width:e.gridSize,height:e.gridSize,depth:i,format:`rg32float`,usage:E.SAMPLE|E.RENDER}));let o=t.createTexture({width:e.gridSize,height:e.gridSize,format:`depth24plus`,usage:E.RENDER}),s=[],c=[];for(let r=0;r<n;r+=1){let n=a[r%Pg].createView({dimension:`2d`,baseArrayLayer:r>>1,arrayLayerCount:1,mipLevelCount:1});s.push(n),c.push(t.createFramebuffer({width:e.gridSize,height:e.gridSize,colorAttachments:[n],depthStencilAttachment:o}))}this.nearField={count:n,gridSize:e.gridSize,arrays:a,depth:o,views:s,fbos:c}}destroyNearFieldSlots(){let{nearField:e}=this;if(e){for(let t of e.fbos)t.destroyed||t.destroy();for(let t of e.views)t.destroyed||t.destroy();for(let t of e.arrays)t.destroyed||t.destroy();e.depth.destroyed||e.depth.destroy(),this.nearField=void 0}}destroyLevelTargets(){for(let e of this.levelTargets.values())e.fbo.destroyed||e.fbo.destroy(),e.texture.destroyed||e.texture.destroy();this.levelTargets.clear(),this.destroyNearFieldSlots()}},Ig=`#version 300 es
precision highp float;

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform forceMouseUniforms {
  float repulsion;
  vec2 mousePos;
} forceMouse;

#define repulsion forceMouse.repulsion
#define mousePos forceMouse.mousePos
#else
uniform float repulsion;
uniform vec2 mousePos;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec2 mouse = mousePos;
  // Move particles away from the mouse position using a repulsive force
  vec2 distVector = mouse - pointPosition.rg;
  float dist = sqrt(dot(distVector, distVector));
  dist = max(dist, 10.0);
  float angle = atan(distVector.y, distVector.x);
  float addV = 100.0 * repulsion / (dist * dist);
  velocity.rg -= addV * vec2(cos(angle), sin(angle));

  fragColor = velocity;
}`,Lg=class extends eh{initPrograms(){let{device:e,points:t}=this;t&&(this.vertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.uniformStore||=new j(e,{forceMouseUniforms:{uniformTypes:{repulsion:`f32`,mousePos:`vec2<f32>`}}}),this.runCommand||=new G(e,{fs:Ig,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.vertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{forceMouseUniforms:this.uniformStore.getManagedUniformBuffer(`forceMouseUniforms`)},parameters:Y}))}run(){let{device:e,points:t,store:n}=this;if(!t||!this.runCommand||!this.uniformStore||!t.previousPositionTexture||t.previousPositionTexture.destroyed||!t.velocityFbo||t.velocityFbo.destroyed)return;this.uniformStore.setUniforms({forceMouseUniforms:{repulsion:this.config.simulationRepulsionFromMouse,mousePos:Z(n.mousePosition,[0,0])}}),this.runCommand.setBindings({positionsTexture:t.previousPositionTexture});let r=e.beginRenderPass({framebuffer:t.velocityFbo,clearColor:[0,0,0,0]});this.runCommand.draw(r),r.end()}destroy(){var e,t;(e=this.runCommand)==null||e.destroy(),this.runCommand=void 0,(t=this.uniformStore)==null||t.destroy(),this.uniformStore=void 0,this.vertexCoordBuffer&&!this.vertexCoordBuffer.destroyed&&this.vertexCoordBuffer.destroy(),this.vertexCoordBuffer=void 0}},Rg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,zg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform calculateCentermassUniforms {
  float clustersTextureSize;
} calculateCentermass;

#define clustersTextureSize calculateCentermass.clustersTextureSize
#else
uniform float clustersTextureSize;
#endif

in vec2 pointIndices;

out vec4 rgba;

void main() {
  rgba = vec4(0.0);

  ivec2 pointTexel = ivec2(pointIndices);

  // Absent points must not contribute to their cluster's centroid. (exit.G = absent)
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Unclustered points ([-1, -1]) must not contribute mass to any cluster —
  // a default position of (0, 0) is the framebuffer's center texel, a real
  // cluster's slot, so cull them off-screen instead.
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  if (pointClusterIndices.x < 0.0 || pointClusterIndices.y < 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  rgba = vec4(pointPosition.xy, 1.0, 0.0);

  vec2 xy = 2.0 * (pointClusterIndices.xy + 0.5) / clustersTextureSize - 1.0;
  gl_Position = vec4(xy, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`,Bg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D centermassTexture;
uniform highp sampler2D clusterTexture;
uniform highp sampler2D clusterPositionsTexture;
uniform highp sampler2D clusterForceCoefficient;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform applyForcesUniforms {
  float alpha;
  float clusterCoefficient;
} applyForces;

#define alpha applyForces.alpha
#define clusterCoefficient applyForces.clusterCoefficient
#else
uniform float alpha;
uniform float clusterCoefficient;
#endif

out vec4 fragColor;


void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 velocity = vec4(0.0);
  vec4 pointClusterIndices = texelFetch(clusterTexture, pointTexel, 0);
  // no cluster, so no forces
  if (pointClusterIndices.x >= 0.0 && pointClusterIndices.y >= 0.0) {
    // clusterTexture stores whole texel coordinates, so truncating to int is exact.
    ivec2 clusterTexel = ivec2(pointClusterIndices.xy);
    // Pulled to the cluster's custom position if it has one (.z = 1, set on the CPU:
    // any coordinate, negative ones included, is a position), else to its centre of mass
    vec3 clusterPosition = texelFetch(clusterPositionsTexture, clusterTexel, 0).xyz;
    vec2 clusterPositions = clusterPosition.xy;
    if (clusterPosition.z < 0.5) {
      vec4 centermassValues = texelFetch(centermassTexture, clusterTexel, 0);
      clusterPositions = centermassValues.xy / centermassValues.b;
    }
    vec4 clusterCustomCoeff = texelFetch(clusterForceCoefficient, pointTexel, 0);
    vec2 distVector = clusterPositions.xy - pointPosition.xy;
    float dist = length(distVector);
    if (dist > 0.0) {
      float addV = alpha * dist * clusterCoefficient * clusterCustomCoeff.r;
      velocity.rg += addV * normalize(distVector);
    }
  }

  fragColor = velocity;
}`,Vg=class extends eh{constructor(){super(...arguments),this.cachedCentroidPositions=null,this.isCentroidReadbackWanted=!1,this.lastCentroidReadStep=-1}get hasPendingCentroidReadback(){return this.centroidReadback?.inFlight??!1}get isCentroidReadbackPending(){return this.centroidReadback?.isPending??!1}get needsCentroidReadback(){return this.isCentroidReadbackWanted&&this.points?.areClusterCentroidsUpToDate===!1}cancelCentroidReadback(){var e;(e=this.centroidReadback)!=null&&e.inFlight&&(this.centroidReadback.cancel(),this.points&&(this.points.areClusterCentroidsUpToDate=!1))}create(){var e,t;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0;let{device:n,store:r,data:i}=this,{pointsTextureSize:a}=r;if(i.pointsNumber===void 0||!i.pointClusters&&!i.clusterPositions)return;this.clusterCount=(i.pointClusters??[]).reduce((e,t)=>t===void 0||t<0?e:Math.max(e,t),0)+1,this.clustersTextureSize=Math.ceil(Math.sqrt(this.clusterCount));let o=this.previousPointsTextureSize!==a||this.previousClustersTextureSize!==this.clustersTextureSize||this.previousClusterCount!==this.clusterCount,s=a*a*4,c=this.clustersTextureSize*this.clustersTextureSize*4,l=new Float32Array(s),d=new Float32Array(c),f=new Float32Array(s).fill(1);if(i.clusterPositions)for(let e=0;e<this.clusterCount;++e){let t=i.clusterPositions[e*2+0],n=i.clusterPositions[e*2+1];!Number.isFinite(t)||!Number.isFinite(n)||(d[e*4+0]=t,d[e*4+1]=n,d[e*4+2]=1)}for(let e=0;e<i.pointsNumber;++e){let t=i.pointClusters?.[e];t===void 0?(l[e*4+0]=-1,l[e*4+1]=-1):(l[e*4+0]=t%this.clustersTextureSize,l[e*4+1]=Math.floor(t/this.clustersTextureSize)),i.clusterStrength&&(f[e*4+0]=i.clusterStrength[e]??1)}if((!this.clusterTexture||o)&&(this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=n.createTexture({width:a,height:a,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST})),this.clusterTexture.copyImageData({data:l,bytesPerRow:X(`rgba32float`,a),mipLevel:0,x:0,y:0}),(!this.clusterPositionsTexture||o)&&(this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=n.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST})),this.clusterPositionsTexture.copyImageData({data:d,bytesPerRow:X(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),(!this.clusterForceCoefficientTexture||o)&&(this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=n.createTexture({width:a,height:a,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST})),this.clusterForceCoefficientTexture.copyImageData({data:f,bytesPerRow:X(`rgba32float`,a),mipLevel:0,x:0,y:0}),!this.centermassTexture||this.previousClustersTextureSize!==this.clustersTextureSize?(this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=n.createTexture({width:this.clustersTextureSize,height:this.clustersTextureSize,format:`rgba32float`,usage:E.SAMPLE|E.RENDER|E.COPY_DST}),this.centermassTexture.copyImageData({data:new Float32Array(c).fill(0),bytesPerRow:X(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),this.centermassFbo=n.createFramebuffer({width:this.clustersTextureSize,height:this.clustersTextureSize,colorAttachments:[this.centermassTexture]})):this.centermassTexture.copyImageData({data:new Float32Array(c).fill(0),bytesPerRow:X(`rgba32float`,this.clustersTextureSize),mipLevel:0,x:0,y:0}),!this.pointIndices||this.previousPointsTextureSize!==a){this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy();let e=_h(r.pointsTextureSize);this.pointIndices=n.createBuffer({data:e,usage:u.VERTEX|u.COPY_DST}),(t=this.calculateCentermassCommand)==null||t.setAttributes({pointIndices:this.pointIndices})}this.previousPointsTextureSize=a,this.previousClustersTextureSize=this.clustersTextureSize,this.previousClusterCount=this.clusterCount}initPrograms(){let{device:e,store:t,data:n}=this;n.pointsNumber===void 0||!n.pointClusters&&!n.clusterPositions||(this.calculateCentermassUniformStore||=new j(e,{calculateCentermassUniforms:{uniformTypes:{clustersTextureSize:`f32`},defaultUniforms:{clustersTextureSize:this.clustersTextureSize??0}}}),this.calculateCentermassCommand||=new G(e,{fs:Rg,vs:zg,topology:`point-list`,vertexCount:n.pointsNumber??0,attributes:{...this.pointIndices&&{pointIndices:this.pointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{calculateCentermassUniforms:this.calculateCentermassUniformStore.getManagedUniformBuffer(`calculateCentermassUniforms`)},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`one`,blendColorDstFactor:`one`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one`,depthWriteEnabled:!1,depthCompare:`always`}}),this.applyForcesUniformStore||=new j(e,{applyForcesUniforms:{uniformTypes:{alpha:`f32`,clusterCoefficient:`f32`},defaultUniforms:{alpha:t.alpha,clusterCoefficient:this.config.simulationCluster}}}),this.applyForcesVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.applyForcesCommand||=new G(e,{fs:Bg,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.applyForcesVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{applyForcesUniforms:this.applyForcesUniformStore.getManagedUniformBuffer(`applyForcesUniforms`)},parameters:Y}))}calculateCentermass(e){let{device:t,points:n}=this;if(!n||!this.calculateCentermassCommand||!this.calculateCentermassUniformStore||!this.pointIndices||!this.centermassFbo||this.centermassFbo.destroyed||!this.clusterTexture||this.clusterTexture.destroyed||!e||e.destroyed||!n.exitTexture||n.exitTexture.destroyed)return!1;this.calculateCentermassCommand.setVertexCount(this.data.pointsNumber??0),this.calculateCentermassUniformStore.setUniforms({calculateCentermassUniforms:{clustersTextureSize:this.clustersTextureSize??0}}),this.calculateCentermassCommand.setBindings({clusterTexture:this.clusterTexture,positionsTexture:e,exitTexture:n.exitTexture});let r=t.beginRenderPass({framebuffer:this.centermassFbo,clearColor:[0,0,0,0]});return this.calculateCentermassCommand.draw(r),r.end(),!0}getCentroidPositions(e=!1){var t,n;let r=this.points?.stepVersion??0,i=r-this.lastCentroidReadStep>xm;if(this.lastCentroidReadStep=r,(t=this.points)!=null&&t.areClusterCentroidsUpToDate&&this.cachedCentroidPositions&&!this.hasPendingCentroidReadback)return this.cachedCentroidPositions;if(e&&this.cachedCentroidPositions&&!i)return this.isCentroidReadbackWanted=!0,this.cachedCentroidPositions;if(this.isCentroidReadbackWanted=!1,(n=this.centroidReadback)==null||n.cancel(),this.calculateCentermass(this.points?.currentPositionTexture),!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return[];let a=this.cacheCentroidPositions(Om(this.device,this.centermassFbo));return this.points&&(this.points.areClusterCentroidsUpToDate=!0),a}requestCentroidReadback(){var e;if(!this.isCentroidReadbackWanted||this.points?.areClusterCentroidsUpToDate!==!1||(e=this.centroidReadback)!=null&&e.inFlight||!this.centermassFbo||this.centermassFbo.destroyed||this.clusterCount===void 0)return;let t=this.device.gl,n=this.centermassFbo.handle;if(!t||!n||!this.calculateCentermass(this.points?.currentPositionTexture))return;let{width:r,height:i}=this.centermassFbo;this.centroidReadback||=new sh(t,r*i*4),this.centroidReadback.issue(n,0,0,r,i)&&(this.isCentroidReadbackWanted=!1,this.points&&(this.points.areClusterCentroidsUpToDate=!0))}resolveCentroidReadback(){var e;if(!((e=this.centroidReadback)!=null&&e.inFlight))return;let t=this.centroidReadback.poll();t?this.cacheCentroidPositions(t):!this.centroidReadback.inFlight&&this.points&&(this.points.areClusterCentroidsUpToDate=!1)}run(){var e;if(!this.data.pointClusters&&!this.data.clusterPositions||(this.calculateCentermass(this.points?.previousPositionTexture),!this.applyForcesCommand||!this.applyForcesUniformStore)||!this.clusterTexture||this.clusterTexture.destroyed||!this.centermassTexture||this.centermassTexture.destroyed||!this.clusterPositionsTexture||this.clusterPositionsTexture.destroyed||!this.clusterForceCoefficientTexture||this.clusterForceCoefficientTexture.destroyed||!((e=this.points)!=null&&e.previousPositionTexture)||this.points.previousPositionTexture.destroyed||!this.points.velocityFbo||this.points.velocityFbo.destroyed)return;this.applyForcesUniformStore.setUniforms({applyForcesUniforms:{alpha:this.store.alpha,clusterCoefficient:this.config.simulationCluster}}),this.applyForcesCommand.setBindings({clusterTexture:this.clusterTexture,centermassTexture:this.centermassTexture,clusterPositionsTexture:this.clusterPositionsTexture,clusterForceCoefficient:this.clusterForceCoefficientTexture,positionsTexture:this.points.previousPositionTexture});let t=this.device.beginRenderPass({framebuffer:this.points.velocityFbo,clearColor:[0,0,0,0]});this.applyForcesCommand.draw(t),t.end()}destroy(){var e,t,n,r,i;this.cachedCentroidPositions=null,(e=this.centroidReadback)==null||e.destroy(),this.centroidReadback=void 0,(t=this.calculateCentermassCommand)==null||t.destroy(),this.calculateCentermassCommand=void 0,(n=this.applyForcesCommand)==null||n.destroy(),this.applyForcesCommand=void 0,this.centermassFbo&&!this.centermassFbo.destroyed&&this.centermassFbo.destroy(),this.centermassFbo=void 0,this.clusterTexture&&!this.clusterTexture.destroyed&&this.clusterTexture.destroy(),this.clusterTexture=void 0,this.clusterPositionsTexture&&!this.clusterPositionsTexture.destroyed&&this.clusterPositionsTexture.destroy(),this.clusterPositionsTexture=void 0,this.clusterForceCoefficientTexture&&!this.clusterForceCoefficientTexture.destroyed&&this.clusterForceCoefficientTexture.destroy(),this.clusterForceCoefficientTexture=void 0,this.centermassTexture&&!this.centermassTexture.destroyed&&this.centermassTexture.destroy(),this.centermassTexture=void 0,(r=this.calculateCentermassUniformStore)==null||r.destroy(),this.calculateCentermassUniformStore=void 0,(i=this.applyForcesUniformStore)==null||i.destroy(),this.applyForcesUniformStore=void 0,this.pointIndices&&!this.pointIndices.destroyed&&this.pointIndices.destroy(),this.pointIndices=void 0,this.applyForcesVertexCoordBuffer&&!this.applyForcesVertexCoordBuffer.destroyed&&this.applyForcesVertexCoordBuffer.destroy(),this.applyForcesVertexCoordBuffer=void 0}cacheCentroidPositions(e){let t=[];t.length=(this.clusterCount??0)*2;for(let n=0;n<t.length/2;n+=1){let r=e[n*4+0],i=e[n*4+1],a=e[n*4+2];r!==void 0&&i!==void 0&&a!==void 0&&(t[n*2]=r/a,t[n*2+1]=i/a)}return this.cachedCentroidPositions=t,t}},Hg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D imageAtlasTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawFragmentUniforms {
  float greyoutOpacity;
  float pointOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  float outlineWidth;
  float renderMode;
  float pickingAlpha;
  float pickingIndexOffset;
} drawFragment;

#define greyoutOpacity drawFragment.greyoutOpacity
#define pointOpacity drawFragment.pointOpacity
#define isDarkenGreyout drawFragment.isDarkenGreyout
#define backgroundColor drawFragment.backgroundColor
#define outlineWidth drawFragment.outlineWidth
#define renderMode drawFragment.renderMode
#define pickingAlpha drawFragment.pickingAlpha
#define pickingIndexOffset drawFragment.pickingIndexOffset
#else
uniform float greyoutOpacity;
uniform float pointOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform float outlineWidth;
uniform float renderMode;
uniform float pickingAlpha;
uniform float pickingIndexOffset;
#endif


in vec4 resolvedRingColor;
in float pointShape;
in float isGreyedOut;
in float isOutlined;
in vec4 shapeColor;
in vec4 imageAtlasUV;
in float shapeSize;
in float imageSizeVarying;
in float overallSize;
#ifdef POINT_STROKE
in vec4 strokeColor;
in float strokeWidthPx;
#endif
flat in float vPointIndex;

out vec4 fragColor;

// Occlusion culling splits fragments between the opaque core pass (renderMode 1)
// and the blended fringe pass (renderMode 2) at this final-alpha threshold
const float OPAQUE_ALPHA_THRESHOLD = 0.999;

// Shape constants
const float CIRCLE = 0.0;
const float SQUARE = 1.0;
const float TRIANGLE = 2.0;
const float DIAMOND = 3.0;
const float PENTAGON = 4.0;
const float HEXAGON = 5.0;
const float STAR = 6.0;
const float CROSS = 7.0;
const float NONE = 8.0;

// Distance functions for different shapes
float circleDistance(vec2 p) {
    return dot(p, p);
}

// Function to apply greyout logic to image colors
vec4 applyGreyoutToImage(vec4 imageColor, float isGreyedOutValue) {
    vec3 finalColor = imageColor.rgb;
    float finalAlpha = imageColor.a;
    
    if (isGreyedOutValue > 0.0) {
        float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
        
        if (isDarkenGreyout > 0.0) {
            finalColor = mix(finalColor, vec3(0.2), blendFactor);
        } else {
            finalColor = mix(finalColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
        }
    }
    
    return vec4(finalColor, finalAlpha);
}

// The shapes' sizes (SQUARE_HALF_SIZE, …) come from the shapeGeometry module, shared with the
// vertex stage, which caps the stroke by each shape's inradius. Every function returns the exact
// Euclidean distance to the shape's edge in core units (negative inside), so the edge ramp and
// the stroke band can scale it to pixels by the core's size alone (see edgeDistancePx).
float squareDistance(vec2 p) {
    vec2 d = abs(p) - vec2(SQUARE_HALF_SIZE);
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float triangleDistance(vec2 p) {
    const float k = sqrt(3.0);   // ≈1.732; slope of 60° lines for an equilateral triangle
    const float r = TRIANGLE_HALF_EDGE; // half the edge length; each edge is 2r
    p.x = abs(p.x) - r;          // fold the X axis and shift: the base corner is at the origin
    p.y += 0.55;                 // move the base (y = -0.55 in the core) to y = 0. The centred offset is
                                 // r/k = 0.52; 0.55 keeps the apex at 1.01 rather than 1.04

    // Reflect across the corner's bisector: the slanted edge maps onto the x axis,
    // corner at x = 0, apex at x = -2r
    if (p.x + k * p.y > 0.0)
        p = vec2(p.x - k * p.y,  -k * p.x - p.y) / 2.0;

    // Distance to the edge as the segment [-2r, 0] on the x axis
    p.x -= clamp(p.x, -2.0 * r, 0.0);

    // Return signed distance: negative = inside; positive = outside
    return -length(p) * sign(p.y);
}

float diamondDistance(vec2 p) {
    // Rhombus signed-distance (Inigo Quilez): b holds the half-diagonals
    const vec2 b = vec2(DIAMOND_HALF_WIDTH, DIAMOND_HALF_WIDTH * DIAMOND_ASPECT);
    p = abs(p);
    float h = clamp(((b.x - 2.0 * p.x) * b.x - (b.y - 2.0 * p.y) * b.y) / dot(b, b), -1.0, 1.0);
    float d = length(p - 0.5 * b * vec2(1.0 - h, 1.0 + h));
    return d * sign(p.x * b.y + p.y * b.x - b.x * b.y);
}

float pentagonDistance(vec2 p) {
    // Regular pentagon signed-distance (Inigo Quilez)
    const vec3 k = vec3(0.809016994, 0.587785252, 0.726542528); // cos 36°, sin 36°, tan 36°
    const float r = PENTAGON_APOTHEM;                           // the flat edge is at y = r; equal to k.z by
                                                                // coincidence of the chosen size, not by construction
    p.x = abs(p.x);

    // Reflect across the two tilted edges ─ only if point is outside
    p -= 2.0 * min(dot(vec2(-k.x, k.y), p), 0.0) * vec2(-k.x, k.y);
    p -= 2.0 * min(dot(vec2( k.x, k.y), p), 0.0) * vec2( k.x, k.y);

    // distance to the flat edge as a segment: every corner folds onto x = ±r·tan 36°
    p -= vec2(clamp(p.x, -r * k.z, r * k.z), r);

    // Return signed distance (negative → inside, positive → outside)
    return length(p) * sign(p.y);
}

float hexagonDistance(vec2 p) {
    const vec3 k = vec3(-0.866025404, 0.5, 0.577350269);
    p = abs(p);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * HEXAGON_APOTHEM, k.z * HEXAGON_APOTHEM), HEXAGON_APOTHEM);
    return length(p) * sign(p.y);
}

float starDistance(vec2 p) {
    // 5-point star signed-distance function (adapted from Inigo Quilez)
    // r  – outer radius, rf – inner/outer radius ratio
    const float r  = STAR_OUTER_RADIUS;
    const float rf = STAR_INNER_RATIO;

    // Pre-computed rotation vectors for the star arms (36° increments)
    const vec2 k1 = vec2(0.809016994, -0.587785252);
    const vec2 k2 = vec2(-k1.x, k1.y);

    // Fold the plane into a single arm sector
    p.x = abs(p.x);
    p -= 2.0 * max(dot(k1, p), 0.0) * k1;
    p -= 2.0 * max(dot(k2, p), 0.0) * k2;
    p.x = abs(p.x);

    // Translate so the top tip of the star lies on the X-axis
    p.y -= r;

    // Vector describing the edge between an outer tip and its adjacent inner point
    vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
    // Project the point onto that edge and clamp the projection to the segment
    float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r);

    // Return signed distance (negative => inside, positive => outside)
    return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}

float crossDistance(vec2 p) {
    // Signed distance function for a cross (union of two rectangles)
    // Adapted from Inigo Quilez (https://iquilezles.org/)
    // Each arm has half-sizes CROSS_HALF_THICKNESS and CROSS_HALF_LENGTH
    p = abs(p);
    if (p.y > p.x) p = p.yx;       // exploit symmetry

    vec2 q = p - vec2(CROSS_HALF_LENGTH, CROSS_HALF_THICKNESS); // subtract half-sizes (length, thickness)

    // Standard rectangle SDF, then take union of the two arms
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}

float getShapeDistance(vec2 p, float shape) {
    if (shape == SQUARE) return squareDistance(p);
    else if (shape == TRIANGLE) return triangleDistance(p);
    else if (shape == DIAMOND) return diamondDistance(p);
    else if (shape == PENTAGON) return pentagonDistance(p);
    else if (shape == HEXAGON) return hexagonDistance(p);
    else if (shape == STAR) return starDistance(p);
    else if (shape == CROSS) return crossDistance(p);
    else return circleDistance(p); // Default to circle
}

void main() {
    // Discard the fragment if the point is fully transparent and has no image
    if (shapeColor.a == 0.0 && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Discard the fragment if the point has no shape and no image
    if (pointShape == NONE && imageAtlasUV.x == -1.0) {
        discard;
    }

    // Calculate coordinates within the point
    vec2 pointCoord = 2.0 * gl_PointCoord - 1.0;

    // pointCoord covers the full sprite, which is larger than the shape when the point is
    // outlined, carries a bigger image, or is under a pixel. Rescale it so the shape keeps
    // its intended size.
    vec2 shapeCoord = pointCoord;
    float shapeDiameterPx = overallSize;
    if (overallSize > shapeSize && shapeSize > 0.0) {
        shapeCoord = pointCoord * (overallSize / shapeSize);
        shapeDiameterPx = shapeSize;
    }

    vec4 finalShapeColor = vec4(0.0);
    vec4 finalImageColor = vec4(0.0);
    // Geometric coverage, before color alpha: what the host picking pass decides on
    float shapeCoverage = 0.0;
    bool imageCovered = false;
    
    // Ramp of EDGE_RAMP_PX device pixels centred on the shape edge. The sprite is the shape's own
    // size: the outer half of the ramp is clipped only where the shape touches the sprite's sides.
    // A shape under one device pixel is drawn as a one-pixel core with alpha shape² / core², the
    // ink of its true area; a size of 0 has no shape.
    if (pointShape != NONE && shapeSize > 0.0) {
        float coreDiameterPx = max(shapeDiameterPx, 1.0);
        float smallAlpha = min(1.0, (shapeDiameterPx * shapeDiameterPx) / (coreDiameterPx * coreDiameterPx));
        vec2 coreCoord = shapeCoord * (shapeDiameterPx / coreDiameterPx); // -1..1 across the core
        float halfRampPx = EDGE_RAMP_PX * 0.5;

        // Signed distance to the edge in device pixels (negative inside). The fill ramp and the
        // stroke band below are both read off it, so they anti-alias identically.
        float edgeDistancePx;
        if (pointShape == CIRCLE) {
            // Along the radius: a ramp in r² skews coverage outward on small discs.
            float rPx = length(coreCoord) * coreDiameterPx * 0.5;
            edgeDistancePx = rPx - coreDiameterPx * 0.5;
        } else {
            // The field is a true distance in core units, and the core spans -1..1 over
            // coreDiameterPx, so the pixel distance is the field times the core's radius. No
            // screen-space derivative: one taken across a fold of the field (a corner diagonal,
            // where the nearest edge changes) comes out short and would push band pixels to fill.
            edgeDistancePx = getShapeDistance(coreCoord, pointShape) * coreDiameterPx * 0.5;
        }
        float opacity = 1.0 - smoothstep(-halfRampPx, halfRampPx, edgeDistancePx);
        shapeCoverage = opacity;
        opacity *= smallAlpha * shapeColor.a;

        // Edge stroke: an inset band [-strokeWidthPx, 0] along the edge in the per-point stroke
        // color (resolved in the vertex stage: explicit, or a lightness step from the fill).
        // Inset, so the point never grows and the sprite needs no room for it. The width arrives
        // already capped by the shape's depth (vertex stage), so fill always remains inside it.
        vec3 shapeRgb = shapeColor.rgb;
#ifdef POINT_STROKE
        if (strokeWidthPx > 0.0) {
            float bandDistancePx = abs(edgeDistancePx + strokeWidthPx * 0.5) - strokeWidthPx * 0.5;
            float stroke = 1.0 - smoothstep(-halfRampPx, halfRampPx, bandDistancePx);
            shapeRgb = mix(shapeRgb, strokeColor.rgb, stroke * strokeColor.a);
        }
#endif

        finalShapeColor = vec4(shapeRgb, opacity);
    }

    // Handle image rendering with centering logic
    if (imageAtlasUV.x != -1.0) {
        // Calculate image coordinates with centering
        vec2 imageCoord = pointCoord;
        if (overallSize > imageSizeVarying && imageSizeVarying > 0.0) {
            // Image is smaller than overall size, center it
            float scale = imageSizeVarying / overallSize;
            imageCoord = pointCoord / scale;
            
            // Check if we're outside the valid image area
            if (abs(imageCoord.x) > 1.0 || abs(imageCoord.y) > 1.0) {
                // We're outside the image bounds, don't render the image
                finalImageColor = vec4(0.0);
            } else {
                // Sample from texture atlas
                vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
                vec4 imageColor = texture(imageAtlasTexture, atlasUV);
                finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
                imageCovered = true;
            }
        } else {
            // Image is same size or larger than overall size, no scaling needed
            // Sample from texture atlas
            vec2 atlasUV = mix(imageAtlasUV.xy, imageAtlasUV.zw, (imageCoord + 1.0) * 0.5);
            vec4 imageColor = texture(imageAtlasTexture, atlasUV);
            finalImageColor = applyGreyoutToImage(imageColor, isGreyedOut);
            imageCovered = true;
        }
    }

    // Host picking: a fragment counts where the shape covers at least half of it (and the
    // point is not fully transparent) or an image does; it carries the index and the host's
    // alpha, with no blending and no ramp — the hard edge is the picked outline
    if (renderMode > 2.5) {
        bool covered = (shapeCoverage >= 0.5 && shapeColor.a > 0.0) || imageCovered;
        if (!covered) discard;
        fragColor = vec4(encodePickingColor(vPointIndex + pickingIndexOffset), pickingAlpha);
        return;
    }

    float finalPointAlpha = max(finalShapeColor.a, finalImageColor.a);
    if (isGreyedOut > 0.0 && greyoutOpacity != -1.0) {
        finalPointAlpha *= greyoutOpacity;
    } else {
        finalPointAlpha *= pointOpacity;
    }

    // Blend image color above point color
    fragColor = vec4(
        mix(finalShapeColor.rgb, finalImageColor.rgb, finalImageColor.a),
        finalPointAlpha
    );

    // Outline ring: band [outlineWidth × R, R], R = POINT_RING_SCALE × point radius, device px.
    // Core at least a ramp wide, centred on the band, ramp centred on both edges. A ring is an
    // interface mark: thinner than the ramp it is widened at full alpha, not dimmed.
    //
    //          inner R      outer R
    //   ────────░░┤░░████████░░├░░────────
    //            fade  core   fade
    if (isOutlined > 0.0) {
        // Sized from the drawn core (a shape under a pixel is drawn as one), inside the sprite,
        // which the hardware cap can clamp: the ring then tightens onto the body.
        float ringOuterPx = min(POINT_RING_SCALE * max(max(shapeSize, 1.0), imageSizeVarying), overallSize - EDGE_RAMP_PX) * 0.5;
        float ringInnerPx = outlineWidth * ringOuterPx;
        float ringCentrePx = (ringOuterPx + ringInnerPx) * 0.5;
        float ringHalfCorePx = max(ringOuterPx - ringInnerPx, EDGE_RAMP_PX) * 0.5;
        float rPx = length(pointCoord) * overallSize * 0.5;
        float ringAlpha = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - ringCentrePx) - ringHalfCorePx);

        // Grey out the ring color when the point is greyed
        vec3 ringColor = resolvedRingColor.rgb;
        if (isGreyedOut > 0.0) {
            float blendFactor = 0.65;
            if (isDarkenGreyout > 0.0) {
                ringColor = mix(ringColor, vec3(0.2), blendFactor);
            } else {
                ringColor = mix(ringColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
            }
        }

        float ringOpacity = ringAlpha * resolvedRingColor.a;
        // Source-over of the ring onto the fragment. A plain mix would tint the ring with a
        // transparent body's colour, and the blend would then apply the ring's alpha twice.
        float outAlpha = ringOpacity + fragColor.a * (1.0 - ringOpacity);
        vec3 outRgb = outAlpha > 0.0
            ? (ringColor * ringOpacity + fragColor.rgb * fragColor.a * (1.0 - ringOpacity)) / outAlpha
            : fragColor.rgb;
        fragColor = vec4(outRgb, outAlpha);
    }

    // Occlusion culling: split every fragment between the opaque core pass
    // (depth-writing, unblended) and the blended fringe pass. The same
    // final-alpha rule runs in both passes so each fragment renders exactly once.
    if (renderMode > 1.5) {
        if (fragColor.a >= OPAQUE_ALPHA_THRESHOLD) discard; // already drawn by core pass
    } else if (renderMode > 0.5) {
        if (fragColor.a < OPAQUE_ALPHA_THRESHOLD) discard;  // left for fringe pass
    }
}
`,Ug=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;
in float sourceSize;
in float targetSize;
in vec4 sourceColor;
in vec4 targetColor;
in float shape;
in float imageIndex;
in float imageSize;
#ifdef POINT_STROKE
in vec4 sourceStrokeColor;
in vec4 targetStrokeColor;
in float sourceStrokeWidth;
in float targetStrokeWidth;
#endif
// Position of this point in the render order: 0 is drawn first (bottom)
in float renderRank;
#ifdef POINT_RING_COLORS
in vec4 pointRingColor;
#endif
out vec4 resolvedRingColor;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;
uniform highp sampler2D imageAtlasCoords;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawVertexUniforms {
  float ratio;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  vec4 greyoutColor;
  vec4 backgroundColor;
  float scalePointsOnZoom;
  float maxPointSize;
  float isDarkenGreyout;
  float skipHighlighted;
  float skipGreyed;
  float hasImages;
  float imageCount;
  float imageAtlasCoordsTextureSize;
  float transitionProgress;
  float animateColors;
  float animateSizes;
  float animatePositions;
  vec4 pointDefaultColor;
  float pointDefaultSize;
  float pointsNumber;
  float strokeContrast;
  float strokeDefaultShade;
  float strokeDefaultWidth;
  vec4 strokeDefaultColor;
  float animateStrokeColors;
  float animateStrokeWidths;
  vec4 ringDefaultColor;
  float ringDefaultShade;
  float ringContrast;
} drawVertex;

#define ratio drawVertex.ratio
#define transformationMatrix drawVertex.transformationMatrix
#define pointsTextureSize drawVertex.pointsTextureSize
#define sizeScale drawVertex.sizeScale
#define worldOrigin drawVertex.worldOrigin
#define screenSize drawVertex.screenSize
#define greyoutColor drawVertex.greyoutColor
#define backgroundColor drawVertex.backgroundColor
#define scalePointsOnZoom drawVertex.scalePointsOnZoom
#define maxPointSize drawVertex.maxPointSize
#define isDarkenGreyout drawVertex.isDarkenGreyout
#define skipHighlighted drawVertex.skipHighlighted
#define skipGreyed drawVertex.skipGreyed
#define hasImages drawVertex.hasImages
#define imageCount drawVertex.imageCount
#define imageAtlasCoordsTextureSize drawVertex.imageAtlasCoordsTextureSize
#define transitionProgress drawVertex.transitionProgress
#define animateColors drawVertex.animateColors
#define animateSizes drawVertex.animateSizes
#define animatePositions drawVertex.animatePositions
#define pointDefaultColor drawVertex.pointDefaultColor
#define pointDefaultSize drawVertex.pointDefaultSize
#define pointsNumber drawVertex.pointsNumber
#define strokeContrast drawVertex.strokeContrast
#define strokeDefaultShade drawVertex.strokeDefaultShade
#define strokeDefaultWidth drawVertex.strokeDefaultWidth
#define strokeDefaultColor drawVertex.strokeDefaultColor
#define animateStrokeColors drawVertex.animateStrokeColors
#define animateStrokeWidths drawVertex.animateStrokeWidths
#define ringDefaultColor drawVertex.ringDefaultColor
#define ringDefaultShade drawVertex.ringDefaultShade
#define ringContrast drawVertex.ringContrast
#else
uniform float ratio;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform vec4 greyoutColor;
uniform vec4 backgroundColor;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float isDarkenGreyout;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float hasImages;
uniform float imageCount;
uniform float imageAtlasCoordsTextureSize;
uniform float transitionProgress;
uniform float animateColors;
uniform float animateSizes;
uniform float animatePositions;
uniform vec4 pointDefaultColor;
uniform float pointDefaultSize;
uniform float pointsNumber;
uniform float strokeContrast;
uniform float strokeDefaultShade;
uniform float strokeDefaultWidth;
uniform vec4 strokeDefaultColor;
uniform float animateStrokeColors;
uniform float animateStrokeWidths;
uniform vec4 ringDefaultColor;
uniform float ringDefaultShade;
uniform float ringContrast;
#endif

out float pointShape;
out float isGreyedOut;
out float isOutlined;
out vec4 shapeColor;
out vec4 imageAtlasUV;
out float shapeSize;
out float imageSizeVarying;
out float overallSize;
// Fills above this OKLab lightness darken in auto mode; darker fills lighten.
const float AUTO_LIGHTNESS_THRESHOLD = 0.6;

// A perceptual lightness step that preserves hue by reducing out-of-gamut chroma.
// Direction: -1 darken, 1 lighten, 0 choose from the fill. The gamut helper clamps lightness.
vec3 shadeColor(vec3 fill, float direction, float contrast) {
  vec3 lab = srgbToOklab(fill);
  if (direction == 0.0) direction = lab.x > AUTO_LIGHTNESS_THRESHOLD ? -1.0 : 1.0;
  lab.x += direction * contrast;
  return oklabToSrgb(oklabClampChroma(lab));
}

// The stroke is compiled in only while some point can have one (POINT_STROKE, see
// Points.isStrokeWanted): without it the draw carries no stroke attributes, varyings or
// per-fragment branch, so a graph that never strokes pays nothing for the feature.
#ifdef POINT_STROKE
out vec4 strokeColor;
out float strokeWidthPx;

// Per-point stroke color. An explicit per-point color (no NaN channel) wins; otherwise the
// default: an explicit default color (shade 2), or a shade derived from the fill. A greyed-out
// point always gets the derived shade of its greyed fill, so the stroke fades with the point
// instead of staying a bright rim. Per point in the vertex stage: the color depends on nothing
// the fragment knows.
vec4 resolveStrokeColor(vec4 explicit, vec3 fill, float greyed) {
  if (greyed <= 0.0) {
    if (!any(isnan(explicit))) return explicit;
    if (strokeDefaultShade > 1.5) return strokeDefaultColor;
  }
  float direction = strokeDefaultShade > 1.5 ? 0.0 : strokeDefaultShade;
  return vec4(shadeColor(fill, direction, strokeContrast), 1.0);
}

// Per-point stroke width in CSS px; NaN = the config default.
float resolveStrokeWidth(float width) {
  return isnan(width) ? strokeDefaultWidth : width;
}
#endif
// The point's index, for the host picking pass
flat out float vPointIndex;

// The size rule is the shared pointSize module, so drawing, picking and selection agree on it.
float calculatePointSize(float size) {
  return pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

// Read-time resolution of NaN channels — input arrays are used verbatim and never
// edited, so "use the default" stays encoded as NaN all the way to the GPU. A NaN
// resolves to the config default blended toward the exit default along the animated
// exit ramp (0 = present, 1 = gone), so the enter/exit fade of default-valued
// channels drives itself — no size/color transition needed for a removal. Explicit
// (real) values pass through. EXIT_DEFAULT_* are #defines injected from variables.ts,
// shared with the CPU resolvers (GraphData.getResolvedPoint*). The ramp and the size
// rule are the shared exitRamp module (exit-ramp.glsl), which the hover/focus ring
// draws by too; only the sprite resolves colors.
vec4 resolveColor(vec4 color, float exit) {
  vec4 defaultColor = mix(pointDefaultColor, vec4(EXIT_DEFAULT_COLOR_CHANNEL), exit);
  return mix(color, defaultColor, isnan(color));
}

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Read point status texture: R = greyout, G = outlined
  vec4 status = texelFetch(pointStatus, pointTexel, 0);
  isGreyedOut = status.r;
  isOutlined = status.g;
  float isHighlighted = (status.r == 0.0) ? 1.0 : 0.0;

  // Discard point based on rendering mode
  if (skipHighlighted > 0.0 && isHighlighted > 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Exit ramp (exit-ramp.glsl): 0 = present, 1 = gone. The caller drives the visual
  // fade via setPointSizes/setPointColors; here we only remove the point once it is
  // fully gone.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    // Fully gone — skip. Also avoids using a NaN position on the snapped path.
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Position
  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates: worldOrigin lands at the centre of
  // the screen and one world unit spans one CSS pixel at zoom 1, whatever the space
  // size. The transformation matrix applies zoom and pan on top.
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  vPointIndex = pointIndices.y * pointsTextureSize + pointIndices.x;
  // Depth encodes stacking order: later in the render order = drawn on top = nearer
  // (smaller z). The rank equals the point index unless setPointRenderOrder is used.
  // Harmless when depth testing is off (depthCompare 'always').
  float depthZ = 1.0 - 2.0 * (renderRank + 0.5) / max(pointsNumber, 1.0);
  gl_Position = vec4(finalPosition.rg, depthZ, 1.0);

  // Resolve NaN channels against the animated exit ramp before mixing — default
  // sizes/colors of an entering or leaving point fade with the ramp regardless of
  // whether a size/color transition is active.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  vec4 pointColor = animateColors > 0.0
    ? mix(resolveColor(sourceColor, exit), resolveColor(targetColor, exit), transitionProgress)
    : resolveColor(targetColor, exit);


  // Calculate sizes for shape and image. A point without an image has no image
  // size: the attribute still holds a value (a copy of the target point size when
  // none was given), and letting it into the sprite footprint would hold the
  // outline ring at the target while the shape is still transitioning.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(pointSize * sizeScale);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale) : 0.0;

  // A size of 0 draws nothing; the sprite below is never smaller than a pixel.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  // Use the larger of the shape, image, and 1-pixel minimum. The sprite is the shape's own size:
  // the ramp stays centred on the edge, and its outer half is clipped where the shape meets the
  // sprite's sides.
  float overallSizeValue = max(max(shapeSizeValue, 1.0), imageSizeValue);

  // Outlined: scale the drawn core (a shape is never under a pixel) to the ring size, then add
  // ramp room on both sides.
  if (isOutlined > 0.0) {
    overallSizeValue = POINT_RING_SCALE * max(max(shapeSizeValue, 1.0), imageSizeValue) + 2.0 * EDGE_RAMP_PX;
  }
  // Clamp to the hardware limit; the fragment shader preserves the shape size.
  overallSizeValue = min(overallSizeValue, maxPointSize * ratio);

  gl_PointSize = overallSizeValue;

  // Pass size information to fragment shader
  shapeSize = shapeSizeValue;
  imageSizeVarying = imageSizeValue;
  overallSize = overallSizeValue;

  shapeColor = pointColor;
  pointShape = shape;

  resolvedRingColor = ringDefaultColor;
  if (isOutlined > 0.0) {
#ifdef POINT_RING_COLORS
    if (!any(isnan(pointRingColor))) resolvedRingColor = pointRingColor;
    else
#endif
    if (ringDefaultShade != 2.0) {
      resolvedRingColor = vec4(shadeColor(pointColor.rgb, ringDefaultShade, ringContrast), 1.0);
    }
  }

  // Adjust color of greyed-out points
  if (isGreyedOut > 0.0) {
    if (greyoutColor[0] != -1.0) {
      shapeColor = greyoutColor;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65;

      if (isDarkenGreyout > 0.0) {
        shapeColor.rgb = mix(shapeColor.rgb, vec3(0.2), blendFactor);
      } else {
        shapeColor.rgb = mix(shapeColor.rgb, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }
  }

#ifdef POINT_STROKE
  // Stroke: the per-point channels have their own transition properties, so a stroke change
  // never restarts the fill's transition (whose source buffer holds older colors) and vice versa.
  float strokeWidth = animateStrokeWidths > 0.0
    ? mix(resolveStrokeWidth(sourceStrokeWidth), resolveStrokeWidth(targetStrokeWidth), transitionProgress)
    : resolveStrokeWidth(targetStrokeWidth);
  // Capped at STROKE_MAX_DEPTH of the shape's depth (shapeGeometry module): a small point keeps
  // a narrower band and its fill, and the band never switches off as a point shrinks.
  strokeWidthPx = min(max(strokeWidth, 0.0) * ratio, shapeSizeValue * 0.5 * shapeInradius(shape) * STROKE_MAX_DEPTH);
  strokeColor = vec4(0.0);
  if (strokeWidthPx > 0.0) {
    strokeColor = animateStrokeColors > 0.0
      ? mix(resolveStrokeColor(sourceStrokeColor, shapeColor.rgb, isGreyedOut),
            resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut), transitionProgress)
      : resolveStrokeColor(targetStrokeColor, shapeColor.rgb, isGreyedOut);
  }
#endif

  if (!hasImage) {
    imageAtlasUV = vec4(-1.0);
  } else {
    int atlasTexSize = int(imageAtlasCoordsTextureSize);
    int atlasCoordIndex = int(imageIndex);
    ivec2 atlasTexel = ivec2(atlasCoordIndex % atlasTexSize, atlasCoordIndex / atlasTexSize);
    vec4 atlasCoords = texelFetch(imageAtlasCoords, atlasTexel, 0);
    imageAtlasUV = atlasCoords;
  }
}
`,Wg=`
vec3 srgbToLinear(vec3 c) {
  vec3 lo = c / 12.92;
  vec3 hi = pow((c + 0.055) / 1.055, vec3(2.4));
  return mix(lo, hi, step(0.04045, c));
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(0.0031308, c));
}

vec3 linearToOklab(vec3 c) {
  const mat3 rgbToLms = mat3(
    0.4122214708, 0.2119034982, 0.0883024619,
    0.5363325363, 0.6806995451, 0.2817188376,
    0.0514459929, 0.1073969566, 0.6299787005
  );
  const mat3 lmsToLab = mat3(
     0.2104542553,  1.9779984951,  0.0259040371,
     0.7936177850, -2.4285922050,  0.7827717662,
    -0.0040720468,  0.4505937099, -0.8086757660
  );
  vec3 lms = rgbToLms * c;
  lms = sign(lms) * pow(abs(lms), vec3(1.0 / 3.0)); // cube root, safe for tiny negatives
  return lmsToLab * lms;
}

vec3 oklabToLinear(vec3 lab) {
  const mat3 labToLms = mat3(
    1.0,           1.0,           1.0,
    0.3963377774, -0.1055613458, -0.0894841775,
    0.2158037573, -0.0638541728, -1.2914855480
  );
  const mat3 lmsToRgb = mat3(
     4.0767416621, -1.2684380046, -0.0041960863,
    -3.3077115913,  2.6097574011, -0.7034186147,
     0.2309699292, -0.3413193965,  1.7076147010
  );
  vec3 lms = labToLms * lab;
  return lmsToRgb * (lms * lms * lms);
}

vec3 srgbToOklab(vec3 srgb) { return linearToOklab(srgbToLinear(srgb)); }
vec3 oklabToSrgb(vec3 lab) { return linearToSrgb(oklabToLinear(lab)); }

bool isInSrgbGamut(vec3 linear) {
  const float eps = 1e-4;
  return all(greaterThanEqual(linear, vec3(-eps))) && all(lessThanEqual(linear, vec3(1.0 + eps)));
}

// Gamut mapping that keeps lightness and hue: scale chroma down until the color fits in
// sRGB. The grey axis (chroma 0) is always in gamut for L in 0..1, so the bisection always
// converges; 8 steps give a chroma scale accurate to 1/256.
vec3 oklabClampChroma(vec3 lab) {
  lab.x = clamp(lab.x, 0.0, 1.0);
  if (isInSrgbGamut(oklabToLinear(lab))) return lab;
  float lo = 0.0;
  float hi = 1.0;
  for (int i = 0; i < 8; i++) {
    float mid = 0.5 * (lo + hi);
    if (isInSrgbGamut(oklabToLinear(vec3(lab.x, lab.yz * mid)))) lo = mid; else hi = mid;
  }
  return vec3(lab.x, lab.yz * lo);
}
`,Gg={name:`oklab`,vs:Wg,fs:Wg},Kg=`
const float SQUARE_HALF_SIZE = 0.8;
const float TRIANGLE_HALF_EDGE = 0.9;
const float DIAMOND_HALF_WIDTH = 0.8;
const float DIAMOND_ASPECT = 1.2;        // > 1: taller than wide
const float PENTAGON_APOTHEM = 0.726542528;
const float HEXAGON_APOTHEM = 0.8;
const float STAR_OUTER_RADIUS = 0.9;
const float STAR_INNER_RATIO = 0.45;     // inner / outer radius
const float CROSS_HALF_LENGTH = 0.8;
const float CROSS_HALF_THICKNESS = 0.3;

// The stroke band takes at most this fraction of a shape's depth, so a point is never more
// than half stroke: a small point keeps a narrower band and its fill rather than losing the
// stroke, and nothing switches on or off while zooming.
const float STROKE_MAX_DEPTH = 0.5;

// Depth of a shape's deepest interior point, as a fraction of the sprite radius: how far the
// centre of the fill sits from the nearest edge (a circle's centre is a full radius in; a cross
// arm is only its half-thickness). Shape ids as in the PointShape enum.
float shapeInradius(float shape) {
  if (shape == 1.0) return SQUARE_HALF_SIZE;
  else if (shape == 2.0) return TRIANGLE_HALF_EDGE / sqrt(3.0);     // equilateral: inradius = edge / (2 sqrt 3)
  else if (shape == 3.0) return DIAMOND_HALF_WIDTH * DIAMOND_ASPECT / sqrt(DIAMOND_ASPECT * DIAMOND_ASPECT + 1.0);
  else if (shape == 4.0) return PENTAGON_APOTHEM;
  else if (shape == 5.0) return HEXAGON_APOTHEM;
  else if (shape == 6.0) return STAR_OUTER_RADIUS * STAR_INNER_RATIO;   // the inner vertices
  else if (shape == 7.0) return CROSS_HALF_THICKNESS;
  else return 1.0;                                                        // circle
}
`,qg={name:`shapeGeometry`,vs:Kg,fs:Kg},Jg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointSize;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInRectUniforms {
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  mat4 transformationMatrix;
  vec2 rect0;
  vec2 rect1;
  float scalePointsOnZoom;
  float maxPointSize;
  float centerOnly;
} findPointsInRect;

#define sizeScale findPointsInRect.sizeScale
#define worldOrigin findPointsInRect.worldOrigin
#define screenSize findPointsInRect.screenSize
#define ratio findPointsInRect.ratio
#define transformationMatrix findPointsInRect.transformationMatrix
#define rect0 findPointsInRect.rect0
#define rect1 findPointsInRect.rect1
#define scalePointsOnZoom findPointsInRect.scalePointsOnZoom
#define maxPointSize findPointsInRect.maxPointSize
#define centerOnly findPointsInRect.centerOnly
#else
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform mat3 transformationMatrix;
uniform vec2 rect0;
uniform vec2 rect1;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float centerOnly;
#endif

out vec4 fragColor;

// Base selection diameter with the draw shader's one-device-pixel floor.
// Uses target sizes, excludes outline rings, and returns CSS pixels like rect0/rect1.
float pointSizeF(float size) {
  return max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points — never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 pSize = texelFetch(pointSize, pointTexel, 0);
  float size = pSize.r * sizeScale;
  // A size of 0 draws nothing (draw-points.vert), so it is not selectable either.
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  vec2 closest = clamp(screenPos, rect0, rect1);
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  if (centerOnly > 0.5) {
    fragColor.r = float(all(equal(screenPos, closest)));
    return;
  }

  vec2 delta = screenPos - closest;
  float radius = 0.5 * pointSizeF(size);

  bool overlaps = pSize.g > 0.5
    ? all(lessThanEqual(abs(delta), vec2(radius * SQUARE_HALF_SIZE)))
    : dot(delta, delta) <= radius * radius;
  if (overlaps) {
    fragColor.r = 1.0;
  }
}
`,Yg=`#version 300 es
#ifdef GL_ES
precision highp float;
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D polygonPathTexture; // Segment endpoints in XY and ZW
uniform highp sampler2D exitTexture;
uniform highp sampler2D pointSize;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform findPointsInPolygonUniforms {
  vec2 worldOrigin;
  vec2 screenSize;
  mat4 transformationMatrix;
  float polygonPathLength;
  float sizeScale;
  float ratio;
  float scalePointsOnZoom;
  float maxPointSize;
  vec2 polygonBounds0;
  vec2 polygonBounds1;
  float centerOnly;
} findPointsInPolygon;

#define worldOrigin findPointsInPolygon.worldOrigin
#define screenSize findPointsInPolygon.screenSize
#define transformationMatrix findPointsInPolygon.transformationMatrix
#define polygonPathLength int(findPointsInPolygon.polygonPathLength)
#define sizeScale findPointsInPolygon.sizeScale
#define ratio findPointsInPolygon.ratio
#define scalePointsOnZoom findPointsInPolygon.scalePointsOnZoom
#define maxPointSize findPointsInPolygon.maxPointSize
#define polygonBounds0 findPointsInPolygon.polygonBounds0
#define polygonBounds1 findPointsInPolygon.polygonBounds1
#define centerOnly findPointsInPolygon.centerOnly
#else
uniform vec2 polygonBounds0;
uniform vec2 polygonBounds1;
uniform float centerOnly;
uniform float sizeScale;
uniform float ratio;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform int polygonPathLength;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 fragColor;

// Separating-axis test for a segment and an axis-aligned square.
// Includes endpoints, tangency and zero-length segments.
bool segmentTouchesSquare(vec2 a, vec2 b, vec2 center, float halfSize) {
  // Work relative to the center so even a very narrow edge preserves its endpoints.
  vec2 start = a - center;
  vec2 end = b - center;
  if (any(greaterThan(min(start, end), vec2(halfSize))) ||
      any(lessThan(max(start, end), vec2(-halfSize)))) return false;
  vec2 edge = abs(b - a);
  return abs(start.x * end.y - start.y * end.x) <= halfSize * (edge.x + edge.y);
}

// Edge intersection or center containment by ray casting.
bool overlapsPolygon(vec2 point, float extent, bool square, highp sampler2D pathTexture, int pathLength) {
  bool inside = false;
  int width = textureSize(pathTexture, 0).x;
  ivec2 texel = ivec2(0);

  for (int i = 0; i < pathLength; i++) {
    
    // Advance the row-major cursor without per-edge integer division/modulo.
    vec4 segment = texelFetch(pathTexture, texel, 0);
    texel.x++;
    if (texel.x == width) {
      texel.x = 0;
      texel.y++;
    }
    vec2 pi = segment.xy;
    vec2 pj = segment.zw;
    
    // A circle touches an edge when its centre is within its radius of
    // the nearest point on that segment. Repeated vertices are valid.
    if (square) {
      if (segmentTouchesSquare(pi, pj, point, extent)) return true;
    } else {
      vec2 edge = pj - pi;
      float lengthSquared = dot(edge, edge);
      float t = lengthSquared > 0.0 ? clamp(dot(point - pi, edge) / lengthSquared, 0.0, 1.0) : 0.0;
      vec2 delta = point - (pi + t * edge);
      if (dot(delta, delta) <= extent * extent) return true;
    }

    if (((pi.y > point.y) != (pj.y > point.y)) &&
        (point.x < (pj.x - pi.x) * (point.y - pi.y) / (pj.y - pi.y) + pi.x)) {
      inside = !inside;
    }
  }
  
  return inside;
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  // Skip absent (faded-out) points — never select a removed point. exit.G = absent.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec4 footprint = texelFetch(pointSize, pointTexel, 0);
  float size = footprint.r * sizeScale;
  if (size <= 0.0) {
    fragColor = vec4(0.0);
    return;
  }
  // A square with zero half-width tests whether the center lies on an edge.
  bool center = centerOnly > 0.5;
  bool square = center || footprint.g > 0.5;
  float radius = center ? 0.0
    : 0.5 * max(pointSizePx(size, ratio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize), 1.0) / ratio;
  float extent = square ? radius * SQUARE_HALF_SIZE : radius;

  // Convert to screen coordinates for polygon check
  vec2 screenPos = (final.xy + 1.0) * screenSize / 2.0;
  
  fragColor = vec4(0.0, 0.0, pointPosition.r, pointPosition.g);
  
  // Only points whose footprints reach the polygon's bounds need to scan
  // its edges. Strict comparisons preserve tangency at the bounds.
  if (any(lessThan(screenPos + extent, polygonBounds0)) ||
      any(greaterThan(screenPos - extent, polygonBounds1))) return;

  if (overlapsPolygon(screenPos, extent, square, polygonPathTexture, polygonPathLength)) {
    fragColor.r = 1.0;
  }
}
`,Xg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define width drawHighlighted.width
#else
uniform float width;
uniform float pixelRatio;
#endif

in vec2 vertexPosition;
in float pointOpacity;
in vec3 rgbColor;
flat in float ringRadiusPx;
flat in float quadHalfPx;

out vec4 fragColor;

// Ring band [sqrt(width) × R, R], R the outer radius in device px (\`width\` is the inner
// edge as a squared radius). Core at least EDGE_RAMP_PX wide, centred on the band, ramp
// centred on both edges. A ring is an interface mark: thinner than the ramp it is widened
// at full alpha, not dimmed.
void main () {
  float rPx = length(vertexPosition) * quadHalfPx;
  float innerPx = sqrt(width) * ringRadiusPx;
  float centrePx = (ringRadiusPx + innerPx) * 0.5;
  float halfCorePx = max(ringRadiusPx - innerPx, EDGE_RAMP_PX) * 0.5;
  float ring = 1.0 - smoothstep(-EDGE_RAMP_PX * 0.5, EDGE_RAMP_PX * 0.5, abs(rPx - centrePx) - halfCorePx);
  fragColor = vec4(rgbColor, ring * pointOpacity);
}`,Zg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 vertexCoord;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform drawHighlightedUniforms {
  float sourceSize;
  float targetSize;
  float imageSize;
  mat4 transformationMatrix;
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float scalePointsOnZoom;
  float pointIndex;
  float maxPointSize;
  vec4 color;
  float universalPointOpacity;
  float greyoutOpacity;
  float isDarkenGreyout;
  vec4 backgroundColor;
  vec4 greyoutColor;
  float animatePositions;
  float transitionProgress;
  float animateSizes;
  float pointDefaultSize;
  float width;
  float pixelRatio;
} drawHighlighted;

#define sourceSize drawHighlighted.sourceSize
#define targetSize drawHighlighted.targetSize
#define imageSize drawHighlighted.imageSize
#define pixelRatio drawHighlighted.pixelRatio
#define transformationMatrix drawHighlighted.transformationMatrix
#define pointsTextureSize drawHighlighted.pointsTextureSize
#define sizeScale drawHighlighted.sizeScale
#define worldOrigin drawHighlighted.worldOrigin
#define screenSize drawHighlighted.screenSize
#define scalePointsOnZoom drawHighlighted.scalePointsOnZoom
#define pointIndex drawHighlighted.pointIndex
#define maxPointSize drawHighlighted.maxPointSize
#define color drawHighlighted.color
#define universalPointOpacity drawHighlighted.universalPointOpacity
#define greyoutOpacity drawHighlighted.greyoutOpacity
#define isDarkenGreyout drawHighlighted.isDarkenGreyout
#define backgroundColor drawHighlighted.backgroundColor
#define greyoutColor drawHighlighted.greyoutColor
#define animatePositions drawHighlighted.animatePositions
#define transitionProgress drawHighlighted.transitionProgress
#define animateSizes drawHighlighted.animateSizes
#define pointDefaultSize drawHighlighted.pointDefaultSize
#else
uniform float sourceSize;
uniform float targetSize;
uniform float imageSize;
uniform mat3 transformationMatrix;
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float scalePointsOnZoom;
uniform float pointIndex;
uniform float maxPointSize;
uniform vec4 color;
uniform float universalPointOpacity;
uniform float greyoutOpacity;
uniform float isDarkenGreyout;
uniform vec4 backgroundColor;
uniform vec4 greyoutColor;
uniform float animatePositions;
uniform float transitionProgress;
uniform float animateSizes;
uniform float pointDefaultSize;
uniform float width;
uniform float pixelRatio;
#endif
out vec2 vertexPosition;
out float pointOpacity;
out vec3 rgbColor;
// Ring outer radius and quad half-size, device px: the ring plus a full ramp per side.
flat out float ringRadiusPx;
flat out float quadHalfPx;

// The drawn size (draw-points.vert), so the ring follows it. The sizes are uniforms here.
float calculatePointSize(float pointSize) {
  return pointSizePx(pointSize, pixelRatio, transformationMatrix[0][0], scalePointsOnZoom, maxPointSize);
}

void main () {
  vertexPosition = vertexCoord;

  int pointTexSize = int(pointsTextureSize);
  int pointLinearIndex = int(pointIndex);
  // Integer % and / are undefined on a negative or zero operand, and pointIndex
  // defaults to -1 (no point highlighted). Nothing to draw in that case anyway.
  if (pointLinearIndex < 0 || pointTexSize <= 0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  ivec2 pointTexel = ivec2(pointLinearIndex % pointTexSize, pointLinearIndex / pointTexSize);

  // Exit ramp (exit-ramp.glsl), the sprite's: drop the ring only once the point is fully
  // gone, so it stays on the body while that fades out or in.
  float exit = exitRamp(texelFetch(exitTexture, pointTexel, 0), animatePositions, transitionProgress);
  if (exit >= 1.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  rgbColor = color.rgb;
  pointOpacity = color.a * universalPointOpacity;
  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  if (greyoutStatus.r > 0.0) {
    if (greyoutColor[0] != -1.0) {
      rgbColor = greyoutColor.rgb;
      pointOpacity = greyoutColor.a;
    } else {
      // If greyoutColor is not set, make color lighter or darker based on isDarkenGreyout
      float blendFactor = 0.65; // Controls how much to modify (0.0 = original, 1.0 = target color)
      
      if (isDarkenGreyout > 0.0) {
        // Darken the color
        rgbColor = mix(rgbColor, vec3(0.2), blendFactor);
      } else {
        // Lighten the color
        rgbColor = mix(rgbColor, max(backgroundColor.rgb, vec3(0.8)), blendFactor);
      }
    }

    if (greyoutOpacity != -1.0) {
      pointOpacity *= greyoutOpacity;
    }
  }

  // The sprite's footprint this frame: its size by the shared rule (exit-ramp.glsl), and
  // the image size (0 for a point without an image) when larger.
  float pointSize = transitionedSize(sourceSize, targetSize, animateSizes, transitionProgress, exit, pointDefaultSize);
  float footprint = max(calculatePointSize(pointSize * sizeScale), calculatePointSize(imageSize * sizeScale));

  // A size of 0 draws nothing (draw-points.vert culls the sprite), so it has no ring; the
  // quad below is never narrower than the ramp.
  if (footprint <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Ring radius from the drawn core, device px: a shape under a device pixel is drawn as one.
  ringRadiusPx = max(footprint, 1.0) * POINT_RING_SCALE * 0.5;
  quadHalfPx = ringRadiusPx + EDGE_RAMP_PX;
  float radius = quadHalfPx / pixelRatio / transformationMatrix[0][0];

  // Calculate point position in screen space
  vec2 a = pointPosition.xy;
  vec2 b = pointPosition.xy + vec2(0.0, radius);
  vec2 xBasis = b - a;
  vec2 yBasis = normalize(vec2(-xBasis.y, xBasis.x));
  vec2 pointPositionInScreenSpace = a + xBasis * vertexCoord.x + yBasis * radius * vertexCoord.y;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPositionInScreenSpace - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif
  
  gl_Position = vec4(final.rg, 0, 1);
}`,Qg=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  // Circular sprite: hover is radius-based, like the rendered point shape.
  vec2 fromCenter = 2.0 * gl_PointCoord - 1.0;
  if (dot(fromCenter, fromCenter) > 1.0) discard;
  fragColor = rgba;
}
`,$g=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

// Fills the screen-space picking buffer: every point rasterizes its sprite at
// its projected screen position, carrying [index, x, y] to the fragment shader.
// Hover detection then only reads a small window of this buffer under the
// cursor — it never has to touch the point set again until the scene changes
// (see Points.updatePickingBuffer / Graph.findHoveredItem).
//
// The two-pass highlight priority mirrors the draw order: greyed first, then
// highlighted (top-most wins), since later points overwrite earlier ones with
// the depth test off.

in vec2 pointIndices;
in float size;
in float imageSize;
in float imageIndex;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D pointStatus;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillPickingBufferUniforms {
  float pointsTextureSize;
  float sizeScale;
  vec2 worldOrigin;
  vec2 screenSize;
  float ratio;
  float pickingPixelRatio;
  mat4 transformationMatrix;
  float scalePointsOnZoom;
  float maxPointSize;
  float skipHighlighted;
  float skipGreyed;
  float pointDefaultSize;
  float hasImages;
  float imageCount;
} fillPickingBuffer;

#define pointsTextureSize fillPickingBuffer.pointsTextureSize
#define sizeScale fillPickingBuffer.sizeScale
#define worldOrigin fillPickingBuffer.worldOrigin
#define screenSize fillPickingBuffer.screenSize
#define ratio fillPickingBuffer.ratio
#define pickingPixelRatio fillPickingBuffer.pickingPixelRatio
#define transformationMatrix fillPickingBuffer.transformationMatrix
#define scalePointsOnZoom fillPickingBuffer.scalePointsOnZoom
#define maxPointSize fillPickingBuffer.maxPointSize
#define skipHighlighted fillPickingBuffer.skipHighlighted
#define skipGreyed fillPickingBuffer.skipGreyed
#define pointDefaultSize fillPickingBuffer.pointDefaultSize
#define hasImages fillPickingBuffer.hasImages
#define imageCount fillPickingBuffer.imageCount
#else
uniform float pointsTextureSize;
uniform float sizeScale;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform float ratio;
uniform float pickingPixelRatio;
uniform mat3 transformationMatrix;
uniform float scalePointsOnZoom;
uniform float maxPointSize;
uniform float skipHighlighted;
uniform float skipGreyed;
uniform float pointDefaultSize;
uniform float hasImages;
uniform float imageCount;
#endif

out vec4 rgba;

// Keep tiny points pickable: below this sprite footprint (in picking-buffer
// pixels) a point could fall between the buffer's texels.
const float minPickingSize = 2.0;

// The drawn size (draw-points.vert), so the pickable footprint is the rendered point.
float calculatePointSize(float size, float pxPerUnit) {
  return pointSizePx(size, ratio, pxPerUnit, scalePointsOnZoom, maxPointSize);
}

void main() {
  // Fully clipped: a skipped point must not rasterize anywhere in the buffer.
  rgba = vec4(-1.0);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 1.0;

  ivec2 pointTexel = ivec2(pointIndices);

  // Skip absent (faded-out) points so hover never lands on a removed one. Their
  // size/position may still look hittable mid-fade (only alpha faded), so the exit
  // status is the reliable signal. exit.G = current absence.
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) return;

  vec4 greyoutStatus = texelFetch(pointStatus, pointTexel, 0);
  float isHighlighted = (greyoutStatus.r == 0.0) ? 1.0 : 0.0;

  if (skipHighlighted > 0.0 && isHighlighted > 0.0) return;
  if (skipGreyed > 0.0 && isHighlighted <= 0.0) return;

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec2 point = pointPosition.rg;

  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 normalizedPosition = (point - worldOrigin) * (2.0 / screenSize);

  #ifdef USE_UNIFORM_BUFFERS
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 finalPosition = transformMat3 * vec3(normalizedPosition, 1);
  #else
  vec3 finalPosition = transformationMatrix * vec3(normalizedPosition, 1);
  #endif
  float pxPerUnit = transformationMatrix[0][0];
  vec2 ndc = finalPosition.xy;

  // Resolve a NaN size at read time. The absent-point guard above already returned,
  // so a NaN here means "use the config default".
  float resolvedSize = isnan(size) ? pointDefaultSize : size;

  // Same footprint as draw-points.vert: the image size counts only for a point
  // that draws an image.
  bool hasImage = hasImages > 0.0 && imageIndex >= 0.0 && imageIndex < imageCount;
  float shapeSizeValue = calculatePointSize(resolvedSize * sizeScale, pxPerUnit);
  float imageSizeValue = hasImage ? calculatePointSize(imageSize * sizeScale, pxPerUnit) : 0.0;
  // A size of 0 draws nothing (draw-points.vert), so it is not hoverable either.
  if (max(shapeSizeValue, imageSizeValue) <= 0.0) return;

  // Device px → CSS px → picking-buffer px (the buffer is smaller than the screen)
  float spriteSize = max(shapeSizeValue, imageSizeValue) / ratio * pickingPixelRatio;

  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, pointPosition.rg, 0.0);
  gl_PointSize = max(spriteSize, minPickingSize);
  // 2D: later points overwrite earlier ones (depth test off), matching draw order.
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`,e_=`// A point's size in device pixels: the size (CSS px) by the pixel ratio and the zoom — 1:1 with
// scalePointsOnZoom, otherwise held near constant — capped at the hardware sprite limit.
// pxPerUnit is the zoom scale. Module code precedes each shader's own uniforms, so they come in
// as parameters.
float pointSizePx(float size, float ratio, float pxPerUnit, float scalePointsOnZoom, float maxPointSize) {
  float zoom = scalePointsOnZoom > 0.0 ? pxPerUnit : min(5.0, max(1.0, pxPerUnit * 0.01));
  return min(size * ratio * zoom, maxPointSize * ratio);
}
`,t_={name:`pointSize`,vs:e_,fs:e_},n_={name:`exitRamp`,vs:`// Shared by draw-points.vert and draw-highlighted.vert, so the sprite and its hover/focus ring
// fade and mix sizes by one rule. Module code precedes each shader's own uniforms, so they come
// in as parameters; EXIT_DEFAULT_SIZE is a #define injected from variables.ts.

// How gone a point is, 0 = present, 1 = gone, from its exit-texture texel (R = previous absence,
// G = current absence). During a position transition the enter/exit fade blends R→G; otherwise
// the settled G, so an unrelated color or size transition cannot replay the fade.
float exitRamp(vec4 exitStatus, float animatePositions, float transitionProgress) {
  return animatePositions > 0.0 ? mix(exitStatus.r, exitStatus.g, transitionProgress) : exitStatus.g;
}

// A NaN size means "use the default": the config default blended toward the exit default along
// the ramp, so a default-sized point grows in and shrinks out with its fade. Explicit values
// pass through.
float resolveSize(float size, float exit, float pointDefaultSize) {
  return isnan(size) ? mix(pointDefaultSize, EXIT_DEFAULT_SIZE, exit) : size;
}

// The point's size this frame: the source→target mix by progress during a size transition,
// else the target, each resolved along the exit ramp.
float transitionedSize(float sourceSize, float targetSize, float animateSizes, float transitionProgress, float exit, float pointDefaultSize) {
  return animateSizes > 0.0
    ? mix(resolveSize(sourceSize, exit, pointDefaultSize), resolveSize(targetSize, exit, pointDefaultSize), transitionProgress)
    : resolveSize(targetSize, exit, pointDefaultSize);
}
`},r_=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec4 rgba;

out vec4 fragColor;

void main() {
  fragColor = rgba;
}`,i_=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

in vec2 pointIndices;

uniform highp sampler2D positionsTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform fillSampledPointsUniforms {
  float pointsTextureSize;
  mat4 transformationMatrix;
  vec2 worldOrigin;
  vec2 screenSize;
} fillSampledPoints;

#define pointsTextureSize fillSampledPoints.pointsTextureSize
#define transformationMatrix fillSampledPoints.transformationMatrix
#define worldOrigin fillSampledPoints.worldOrigin
#define screenSize fillSampledPoints.screenSize
#else
uniform float pointsTextureSize;
uniform vec2 worldOrigin;
uniform vec2 screenSize;
uniform mat3 transformationMatrix;
#endif

out vec4 rgba;

void main() {
  ivec2 pointTexel = ivec2(pointIndices);

  // Keep absent (faded-out) points out of the sample. exit.G = current absence.
  if (texelFetch(exitTexture, pointTexel, 0).g > 0.5) {
    rgba = vec4(0.0);
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  // World space to normalized device coordinates (worldOrigin at the screen centre)
  vec2 p = (pointPosition.rg - worldOrigin) * (2.0 / screenSize);
  #ifdef USE_UNIFORM_BUFFERS
  // Convert mat4 to mat3 for vec3 multiplication
  mat3 transformMat3 = mat3(transformationMatrix);
  vec3 final = transformMat3 * vec3(p, 1);
  #else
  vec3 final = transformationMatrix * vec3(p, 1);
  #endif

  vec2 pointScreenPosition = (final.xy + 1.0) * screenSize / 2.0;
  float index = pointIndices.g * pointsTextureSize + pointIndices.r;
  rgba = vec4(index, 1.0, pointPosition.xy);
  float i = (pointScreenPosition.x + 0.5) / screenSize.x;
  float j = (pointScreenPosition.y + 0.5) / screenSize.y;
  gl_Position = vec4(2.0 * vec2(i, j) - 1.0, 0.0, 1.0);

  gl_PointSize = 1.0;
}`,a_=`#version 300 es
#ifdef GL_ES
precision highp float;
// isFiniteVector reads the exponent bits of a 32-bit float.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D velocity;
uniform highp sampler2D pinnedStatusTexture;
uniform highp sampler2D exitTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform updatePositionUniforms {
  float friction;
  float maxStep;
} updatePosition;

#define friction updatePosition.friction
#define maxStep updatePosition.maxStep
#else
uniform float friction;
uniform float maxStep;
#endif

out vec4 fragColor;

// Neither component is NaN or an infinity. Read from the exponent bits, as the
// data bounds do (reduce-bounds-buckets.frag): ANGLE's Metal backend compiles
// with fast math, which may assume no NaNs and fold a comparison-based test
// away. Only ever applied to a value loaded from a texture, which a compiler
// cannot assume to be finite.
bool isFiniteVector(vec2 v) {
  uvec2 exponent = floatBitsToUint(v) & 0x7f800000u;
  return all(notEqual(exponent, uvec2(0x7f800000u)));
}

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);
  vec4 pointVelocity = texelFetch(velocity, pointTexel, 0);

  // Check if point is pinned
  // pinnedStatusTexture has the same size and layout as positionsTexture
  // Each pixel corresponds to a point: red channel > 0.5 means the point is pinned
  vec4 pinnedStatus = texelFetch(pinnedStatusTexture, pointTexel, 0);
  
  // If pinned, don't update position
  if (pinnedStatus.r > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // If absent (current absence = exit.G), leave it untouched — don't integrate
  // it (a NaN position plus a step is still NaN, and the point must keep it).
  vec4 exitStatus = texelFetch(exitTexture, pointTexel, 0);
  if (exitStatus.g > 0.5) {
    fragColor = pointPosition;
    return;
  }

  // Positions are not bounded: a layout grows as far as its forces take it, and
  // \`spaceSize\` only places the world origin. What is bounded is one sub-step.
  //
  // A non-finite velocity is dropped — the point does not move this sub-step.
  // There is no direction in a NaN or an infinity to keep, and integrating one
  // would leave the position non-finite for good, and with it, through the
  // many-body and collision sums, every other point's forces. This, not the
  // length bound below, is what guards against a diverged force: positions
  // start finite (an infinite input coordinate is placed on the space's edge
  // when it is uploaded) and a finite step keeps them finite.
  if (!isFiniteVector(pointVelocity.rg)) {
    fragColor = pointPosition;
    return;
  }

  // A step longer than maxStep is shortened to maxStep, keeping its direction.
  // maxStep is the width of the space: the per-axis ceiling the position clamp
  // this replaces implied, since neither coordinate of a point inside the space
  // could move further than that in one sub-step (a diagonal step of that size
  // is √2 longer and is shortened here; no settling layout takes one). It is
  // not a stability bound — a 4096-unit step contains nothing — only a ceiling
  // on how far one runaway sub-step throws a point.
  //
  // The step is velocity × friction (at most 1). Its length is never more than
  // √2 times its largest component, so only a step whose largest component
  // exceeds half of maxStep can be too long, and only those take the length —
  // off a direction scaled to that component, so it cannot overflow however
  // large a finite velocity is. The step itself is formed only on the common
  // path below, exactly as it always was, so a step whose largest component is
  // at most half of maxStep — every step of a settling layout — moves a point by
  // the same bits as before. A step past that half that still fits the bound
  // takes the same path, but a compiler may then fuse its friction and position
  // update into one rounding (ANGLE's Metal backend does): a last-bit
  // difference, and only on steps of thousands of units.
  float largestVelocity = max(abs(pointVelocity.r), abs(pointVelocity.g));
  float largest = largestVelocity * abs(friction);
  if (largest > 0.5 * maxStep) {
    // Brought below 1e30 before dividing by its largest component: under fast
    // math a division by a value past 2^126 can go through its reciprocal, a
    // denormal, flushed to zero — and the direction with it.
    vec2 scaled = largestVelocity > 1.0e30 ? pointVelocity.rg * 1.0e-30 : pointVelocity.rg;
    vec2 direction = scaled / max(abs(scaled.x), abs(scaled.y)) * sign(friction);
    float directionLength = length(direction); // 1 … √2
    if (largest > maxStep / directionLength) {
      pointPosition.rg += direction * (maxStep / directionLength);
      fragColor = pointPosition;
      return;
    }
  }

  // Friction
  pointVelocity.rg *= friction;

  pointPosition.rg += pointVelocity.rg;

  fragColor = pointPosition;
}
`,o_=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D sourceTexture;
uniform highp sampler2D targetTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform interpolatePositionUniforms {
  float progress;
} interpolatePosition;

#define progress interpolatePosition.progress
#else
uniform float progress;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 source = texelFetch(sourceTexture, pointTexel, 0);
  vec4 target = texelFetch(targetTexture, pointTexel, 0);
  // NaN means absent (ingest normalizes half-NaN to full-NaN, so checking one
  // channel suffices). Hold the real side so the point stays put while it fades,
  // never interpolating to/from NaN:
  //   · exiting  (target NaN): freeze at source.
  //   · entering (source NaN): appear at target (no slide in from NaN).
  vec2 src = isnan(source.r) ? target.rg : source.rg;
  vec2 tgt = isnan(target.r) ? src : target.rg;
  vec2 position = mix(src, tgt, progress);
  fragColor = vec4(position, source.b, 1.0);
}
`,s_=`#version 300 es
#ifdef GL_ES
precision highp float;
// Fragment shaders default int to mediump, guaranteed only to 32767 —
// point indices go far higher.
precision highp int;
#endif

uniform highp sampler2D positionsTexture;
uniform highp sampler2D trackedIndices;

out vec4 fragColor;

void main() {
  ivec2 trackedTexel = ivec2(gl_FragCoord.xy);

  // The table holds raw point indices (-1 = unused slot). The texel is derived
  // here, from the width the positions texture has right now — the grid relayouts
  // when the point count changes, so a texel computed at bake time would keep
  // addressing the old layout. textureSize() is valid here because this shader
  // samples positionsTexture itself.
  float index = texelFetch(trackedIndices, trackedTexel, 0).r;
  if (index < 0.0) discard;

  int i = int(index);
  int w = textureSize(positionsTexture, 0).x;
  // An index past the point count fetches out of range and yields zeros; the
  // CPU readback owns range validation and drops such entries.
  vec4 pointPosition = texelFetch(positionsTexture, ivec2(i % w, i / w), 0);

  fragColor = vec4(pointPosition.rg, 1.0, 1.0);
}
`,c_=`#version 300 es
#ifdef GL_ES
precision highp float;
#endif

uniform highp sampler2D positionsTexture;

#ifdef USE_UNIFORM_BUFFERS
layout(std140) uniform dragPointUniforms {
  vec2 mousePos;
  float index;
} dragPoint;

#define mousePos dragPoint.mousePos
#define index dragPoint.index
#else
uniform vec2 mousePos;
uniform float index;
#endif

out vec4 fragColor;

void main() {
  ivec2 pointTexel = ivec2(gl_FragCoord.xy);

  vec4 pointPosition = texelFetch(positionsTexture, pointTexel, 0);

  // Check if a point is being dragged
  if (index >= 0.0 && index == pointPosition.b) {
    pointPosition.rg = mousePos.rg;
  }

  fragColor = pointPosition;
}`;function l_(e,t=16384){if(!(e!=null&&e.length))return null;let n=0;for(let t of e){let e=Math.max(t.width,t.height);e>n&&(n=e)}if(n===0)return console.warn(`Invalid image dimensions: all images have zero width or height`),null;let r=n,i=Math.ceil(Math.sqrt(e.length)),a=i*n,o=1;a>t&&(o=t/a,n=Math.max(1,Math.floor(n*o)),a=Math.max(1,Math.floor(a*o)),console.warn(`🖼️  Atlas scaling required: Original size ${(r*i).toLocaleString()}px exceeds WebGL limit ${t.toLocaleString()}px. Scaling down to ${a.toLocaleString()}px (${Math.round(o*100)}% of original quality)`));let s=new Uint8Array(a*a*4).fill(0),c=new Float32Array(i*i*4).fill(-1);for(let[t,r]of e.entries()){let e=r.width,o=r.height;if(e===0||o===0)continue;let l=Math.min(1,n/Math.max(e,o)),u=Math.floor(e*l),d=Math.floor(o*l),f=Math.floor(t/i),p=t%i*n,m=f*n;c[t*4]=p/a,c[t*4+1]=m/a,c[t*4+2]=(p+u)/a,c[t*4+3]=(m+d)/a;for(let t=0;t<d;t++)for(let n=0;n<u;n++){let i=Math.floor(e/u*n),c=(Math.floor(o/d*t)*e+i)*4,l=((m+t)*a+(p+n))*4;s[l]=r.data[c]??0,s[l+1]=r.data[c+1]??0,s[l+2]=r.data[c+2]??0,s[l+3]=r.data[c+3]??255}}return{atlasData:s,atlasSize:a,atlasCoords:c,atlasCoordsSize:i}}function u_(e,t){return e===1/0?t:e===-1/0?0:e}function d_(e,t,n,r){let i=new Float32Array(t*t*4);if(!e)return i;for(let t=0;t<n;++t){let n=K(e,t);i[t*4+0]=n?NaN:u_(e[t*2+0],r),i[t*4+1]=n?NaN:u_(e[t*2+1],r),i[t*4+2]=t}return i}function f_(e,t,n,r,i){let a=new Float32Array(i*i*4);for(let t=0;t<n;t+=1)a[t*4+0]=e[t*4+0],a[t*4+1]=e[t*4+1],a[t*4+2]=t;for(let e=n;e<r;e+=1)a[e*4+0]=t[e*4+0],a[e*4+1]=t[e*4+1],a[e*4+2]=e;return a}var p_={blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`},m_={...Y,...p_},h_={...Y,blend:!1,depthWriteEnabled:!0,depthCompare:`less`},g_={...Y,...p_,depthCompare:`less`},__={EXIT_DEFAULT_SIZE:bh(0),EXIT_DEFAULT_COLOR_CHANNEL:bh(0),EDGE_RAMP_PX:bh(1),POINT_RING_SCALE:bh(Wm)};function v_(e){return Number.isFinite(e)?e:J.simulationFriction}var y_=class extends eh{constructor(){super(...arguments),this.isPickingBufferStale=!0,this.imageCount=0,this.positionVersion=0,this.pointListVersion=0,this.stepVersion=0,this.areClusterCentroidsUpToDate=!1,this.hasAnyAbsentPoint=!1,this.pointListCount=0,this.trackers=new Set,this.isSampledReadbackWanted=!1,this.sampledOrderVersion=0,this.isSizeTextureStale=!0,this.polygonPathLength=0,this.polygonBounds0=[0,0],this.polygonBounds1=[0,0],this.isOcclusionCullingActive=!1,this.transitionProgress=1,this.shouldAnimatePointColors=!1,this.shouldAnimatePointSizes=!1,this.shouldAnimateStrokeColors=!1,this.shouldAnimateStrokeWidths=!1,this.isStrokeCompiled=!1,this.isRingColorCompiled=!1,this.shouldAnimatePointPositions=!1}get hasPendingPickReadback(){return this.pickingReadback?.inFlight??!1}get hasPendingTrackedReadback(){for(let e of this.trackers)if(e.hasPendingReadback)return!0;return!1}get hasPendingSampledReadback(){return this.isSampledReadbackWanted||(this.sampledReadback?.inFlight??!1)}get isReadbackPending(){var e,t;if((e=this.pickingReadback)!=null&&e.isPending||(t=this.sampledReadback)!=null&&t.isPending)return!0;for(let e of this.trackers)if(e.isReadbackPending)return!0;return!1}get isStrokeWanted(){return this.data.hasPointStroke}get isStrokeVariantWanted(){let e=this.transition?.isActiveFor(q.PointStrokeWidths)===!0||this.transition?.isActiveFor(q.PointStrokeColors)===!0;return this.isStrokeWanted||this.isStrokeCompiled&&e}cancelPendingReadbacks(){var e;this.discardPendingPick(),(e=this.sampledReadback)==null||e.cancel(),this.isSampledReadbackWanted=!1;for(let e of this.trackers)e.cancelReadback()}updatePositions(){this.resetSampledReadback();let{device:e,store:t,data:n,config:{rescalePositions:r,enableSimulation:i}}=this,{pointsTextureSize:a}=t;if(!a||!n.pointPositions||n.pointsNumber===void 0)return this.releaseStatusState(),this.pointListCount!==0&&(this.pointListCount=0,this.pointListVersion++),!1;let o=r;r===void 0&&!i&&(o=!0),this.shouldSkipRescale&&(o=!1),o?this.rescaleInitialNodePositions():this.shouldSkipRescale||(this.scaleX=void 0,this.scaleY=void 0),this.shouldSkipRescale=void 0;let s=n.sourcePointsNumber,c=n.targetPointsNumber,l=s===c,d=this.transition?.isPendingFor(q.Positions)===!0&&(this.transition?.duration??this.config.transitionDuration)>0&&!!this.currentPositionTexture,f=d_(n.pointPositions,a,c,t.infiniteInputEdge),p;if(d&&(this.createTransitionResources(),this.sourcePositionTexture&&this.targetPositionTexture)){if(l){let e=this.currentPositionTexture;if(e&&!e.destroyed){let t=this.device.createCommandEncoder();t.copyTextureToTexture({sourceTexture:e,destinationTexture:this.sourcePositionTexture,width:a,height:a}),this.device.submit(t.finish())}}else this.currentPositionFbo?(p=f_(Om(e,this.currentPositionFbo),f,Math.min(s,c),c,a),this.writePositionTexture(this.sourcePositionTexture,p,a)):this.writePositionTexture(this.sourcePositionTexture,f,a);this.writePositionTexture(this.targetPositionTexture,f,a)}this.ensurePositionTextures(a),d?p&&(this.writePositionTexture(this.currentPositionTexture,p,a),this.writePositionTexture(this.previousPositionTexture,p,a)):(this.writePositionTexture(this.currentPositionTexture,f,a),this.writePositionTexture(this.previousPositionTexture,f,a)),this.areClusterCentroidsUpToDate=!1,this.markPositionsChanged(),!this.searchTexture||this.searchTexture.width!==a||this.searchTexture.height!==a?(this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchTexture=e.createTexture({width:a,height:a,format:`rgba32float`}),this.searchTexture.copyImageData({data:f,bytesPerRow:X(`rgba32float`,a),mipLevel:0,x:0,y:0}),this.searchFbo=e.createFramebuffer({width:a,height:a,colorAttachments:[this.searchTexture]})):this.searchTexture.copyImageData({data:f,bytesPerRow:X(`rgba32float`,a),mipLevel:0,x:0,y:0}),this.isPickingBufferStale=!0,this.discardPendingPick();let m=_h(t.pointsTextureSize),h=m.byteLength;return!this.drawPointIndices||this.drawPointIndices.byteLength!==h?(this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=e.createBuffer({data:m,usage:u.VERTEX|u.COPY_DST})):this.drawPointIndices.write(m),this.drawCommand&&this.drawCommand.setAttributes({pointIndices:this.drawPointIndices}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({pointIndices:this.drawPointIndices}),this.updateRenderOrder(),!this.hoveredPointIndices||this.hoveredPointIndices.byteLength!==h?(this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=e.createBuffer({data:m,usage:u.VERTEX|u.COPY_DST})):this.hoveredPointIndices.write(m),!this.sampledPointIndices||this.sampledPointIndices.byteLength!==h?(this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=e.createBuffer({data:m,usage:u.VERTEX|u.COPY_DST})):this.sampledPointIndices.write(m),this.fillSampledPointsFboCommand&&this.fillSampledPointsFboCommand.setAttributes({pointIndices:this.sampledPointIndices}),this.updatePointStatus(),this.updatePinnedStatus(),this.updateExit(),this.updateSampledPointsGrid(),d||this.gatherTrackers(),d}initPrograms(){let{device:e,config:t,store:n,data:r}=this;this.imageAtlasCoordsTexture&&this.imageAtlasTexture||this.createAtlas(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),this.pointStatusTexture||this.updatePointStatus(),t.enableSimulation&&this.ensureUpdatePositionProgram(),this.dragPointVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.dragPointUniformStore||=new j(e,{dragPointUniforms:{uniformTypes:{mousePos:`vec2<f32>`,index:`f32`},defaultUniforms:{mousePos:Z(n.mousePosition,[0,0]),index:n.hoveredPoint?.index??-1}}}),this.dragPointCommand||=new G(e,{fs:c_,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.dragPointVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{dragPointUniforms:this.dragPointUniformStore.getManagedUniformBuffer(`dragPointUniforms`)},parameters:Y}),this.drawUniformStore||=new j(e,{drawVertexUniforms:{uniformTypes:{ratio:`f32`,transformationMatrix:`mat4x4<f32>`,pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,greyoutColor:`vec4<f32>`,backgroundColor:`vec4<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,isDarkenGreyout:`f32`,skipHighlighted:`f32`,skipGreyed:`f32`,hasImages:`f32`,imageCount:`f32`,imageAtlasCoordsTextureSize:`f32`,transitionProgress:`f32`,animateColors:`f32`,animateSizes:`f32`,animatePositions:`f32`,pointDefaultColor:`vec4<f32>`,pointDefaultSize:`f32`,pointsNumber:`f32`,strokeContrast:`f32`,strokeDefaultShade:`f32`,strokeDefaultWidth:`f32`,strokeDefaultColor:`vec4<f32>`,animateStrokeColors:`f32`,animateStrokeWidths:`f32`,ringDefaultColor:`vec4<f32>`,ringDefaultShade:`f32`,ringContrast:`f32`},defaultUniforms:{ratio:t.pixelRatio,transformationMatrix:(()=>{let e=n.transform??[1,0,0,0,1,0,0,0,1];return[e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1]})(),pointsTextureSize:n.pointsTextureSize??0,sizeScale:t.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),greyoutColor:Q(n.greyoutPointColor,[0,0,0,1]),backgroundColor:Q(n.backgroundColor,[0,0,0,1]),scalePointsOnZoom:+!!t.scalePointsOnZoom,maxPointSize:n.maxPointSize,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,skipHighlighted:0,skipGreyed:0,hasImages:+(this.imageCount>0),imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:1,animateColors:0,animateSizes:0,animatePositions:0,pointDefaultColor:Q(Em(t.pointDefaultColor),[0,0,0,1]),pointDefaultSize:t.pointDefaultSize,pointsNumber:r.pointsNumber??0,...this.getStrokeUniforms(),...this.getRingUniforms(),animateStrokeColors:0,animateStrokeWidths:0}},drawFragmentUniforms:{uniformTypes:{greyoutOpacity:`f32`,pointOpacity:`f32`,isDarkenGreyout:`f32`,backgroundColor:`vec4<f32>`,outlineWidth:`f32`,renderMode:`f32`,pickingAlpha:`f32`,pickingIndexOffset:`f32`},defaultUniforms:{pickingAlpha:1,pickingIndexOffset:0,greyoutOpacity:t.pointGreyoutOpacity??-1,pointOpacity:t.pointOpacity,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,backgroundColor:Q(n.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0}}}),this.drawCommand||(this.isStrokeCompiled=this.isStrokeVariantWanted,this.isRingColorCompiled=!!this.ringColorBuffer),this.drawCommand||=new G(e,{fs:Hg,vs:Ug,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:r.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:m_}),this.drawCoreCommand||=new G(e,{fs:Hg,vs:Ug,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:r.pointsNumber??0,indexBuffer:this.reversedPointIndexBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:h_}),this.findPointsInRectVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.findPointsInRectUniformStore||=new j(e,{findPointsInRectUniforms:{uniformTypes:{sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,ratio:`f32`,transformationMatrix:`mat4x4<f32>`,rect0:`vec2<f32>`,rect1:`vec2<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,centerOnly:`f32`},defaultUniforms:{sizeScale:t.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),ratio:t.pixelRatio,transformationMatrix:n.transformationMatrix4x4,rect0:Z(n.searchArea?.[0],[0,0]),rect1:Z(n.searchArea?.[1],[0,0]),scalePointsOnZoom:+!!t.scalePointsOnZoom,maxPointSize:n.maxPointSize,centerOnly:+(t.pointSelectionMode===`center`)}}}),this.findPointsInRectCommand||=new G(e,{fs:Jg,vs:$,modules:[t_,qg],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.findPointsInRectVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInRectUniforms:this.findPointsInRectUniformStore.getManagedUniformBuffer(`findPointsInRectUniforms`)},parameters:Y}),this.findPointsInPolygonVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.findPointsInPolygonUniformStore||=new j(e,{findPointsInPolygonUniforms:{uniformTypes:{worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,transformationMatrix:`mat4x4<f32>`,polygonPathLength:`f32`,sizeScale:`f32`,ratio:`f32`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,polygonBounds0:`vec2<f32>`,polygonBounds1:`vec2<f32>`,centerOnly:`f32`},defaultUniforms:{worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),transformationMatrix:n.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:t.pointSizeScale,ratio:t.pixelRatio,scalePointsOnZoom:+!!t.scalePointsOnZoom,maxPointSize:n.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:+(t.pointSelectionMode===`center`)}}}),this.findPointsInPolygonCommand||=new G(e,{fs:Yg,vs:$,modules:[t_,qg],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.findPointsInPolygonVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{findPointsInPolygonUniforms:this.findPointsInPolygonUniformStore.getManagedUniformBuffer(`findPointsInPolygonUniforms`)},parameters:Y}),this.fillPickingBufferUniformStore||=new j(e,{fillPickingBufferUniforms:{uniformTypes:{pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,ratio:`f32`,pickingPixelRatio:`f32`,transformationMatrix:`mat4x4<f32>`,scalePointsOnZoom:`f32`,maxPointSize:`f32`,skipHighlighted:`f32`,skipGreyed:`f32`,pointDefaultSize:`f32`,hasImages:`f32`,imageCount:`f32`},defaultUniforms:{pointsTextureSize:n.pointsTextureSize??0,sizeScale:t.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),ratio:t.pixelRatio,pickingPixelRatio:ch,transformationMatrix:n.transformationMatrix4x4,scalePointsOnZoom:+!!t.scalePointsOnZoom,maxPointSize:n.maxPointSize,skipHighlighted:0,skipGreyed:0,pointDefaultSize:t.pointDefaultSize,hasImages:0,imageCount:0}}}),this.fillPickingBufferCommand||=new G(e,{fs:Qg,vs:$g,modules:[t_],topology:`point-list`,vertexCount:r.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:{...this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices},...this.targetSizeBuffer&&{size:this.targetSizeBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}},bufferLayout:[{name:`pointIndices`,format:`float32x2`},{name:`size`,format:`float32`},{name:`imageSize`,format:`float32`},{name:`imageIndex`,format:`float32`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillPickingBufferUniforms:this.fillPickingBufferUniformStore.getManagedUniformBuffer(`fillPickingBufferUniforms`)},parameters:Y}),this.fillSampledPointsUniformStore||=new j(e,{fillSampledPointsUniforms:{uniformTypes:{pointsTextureSize:`f32`,transformationMatrix:`mat4x4<f32>`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`},defaultUniforms:{pointsTextureSize:n.pointsTextureSize??0,transformationMatrix:n.transformationMatrix4x4,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0])}}}),this.fillSampledPointsFboCommand||=new G(e,{fs:r_,vs:i_,topology:`point-list`,vertexCount:r.pointsNumber??0,indexBuffer:this.pointRenderOrderBuffer??null,attributes:{...this.sampledPointIndices&&{pointIndices:this.sampledPointIndices}},bufferLayout:[{name:`pointIndices`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{fillSampledPointsUniforms:this.fillSampledPointsUniformStore.getManagedUniformBuffer(`fillSampledPointsUniforms`)},parameters:Y}),this.drawHighlightedVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.drawHighlightedUniformStore||=new j(e,{drawHighlightedUniforms:{uniformTypes:{sourceSize:`f32`,targetSize:`f32`,imageSize:`f32`,transformationMatrix:`mat4x4<f32>`,pointsTextureSize:`f32`,sizeScale:`f32`,worldOrigin:`vec2<f32>`,screenSize:`vec2<f32>`,scalePointsOnZoom:`f32`,pointIndex:`f32`,maxPointSize:`f32`,color:`vec4<f32>`,universalPointOpacity:`f32`,greyoutOpacity:`f32`,isDarkenGreyout:`f32`,backgroundColor:`vec4<f32>`,greyoutColor:`vec4<f32>`,animatePositions:`f32`,transitionProgress:`f32`,animateSizes:`f32`,pointDefaultSize:`f32`,width:`f32`,pixelRatio:`f32`},defaultUniforms:{sourceSize:1,targetSize:1,imageSize:0,transformationMatrix:n.transformationMatrix4x4,pointsTextureSize:n.pointsTextureSize??0,sizeScale:t.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),scalePointsOnZoom:+!!t.scalePointsOnZoom,pointIndex:-1,maxPointSize:n.maxPointSize,color:[0,0,0,1],universalPointOpacity:t.pointOpacity,greyoutOpacity:t.pointGreyoutOpacity??-1,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,backgroundColor:Q(n.backgroundColor,[0,0,0,1]),greyoutColor:Q(n.greyoutPointColor,[0,0,0,1]),animatePositions:0,transitionProgress:1,animateSizes:0,pointDefaultSize:t.pointDefaultSize,width:.85,pixelRatio:t.pixelRatio}}}),this.drawHighlightedCommand||=new G(e,{fs:Xg,vs:Zg,modules:[t_,n_],topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.drawHighlightedVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0,...__},bindings:{drawHighlightedUniforms:this.drawHighlightedUniformStore.getManagedUniformBuffer(`drawHighlightedUniforms`)},parameters:{...Y,blend:!0,blendColorOperation:`add`,blendColorSrcFactor:`src-alpha`,blendColorDstFactor:`one-minus-src-alpha`,blendAlphaOperation:`add`,blendAlphaSrcFactor:`one`,blendAlphaDstFactor:`one-minus-src-alpha`,depthWriteEnabled:!1,depthCompare:`always`}}),this.trackPointsVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.trackPointsCommand||=new G(e,{fs:s_,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.trackPointsVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{},parameters:Y})}updateColor(){let{device:e,store:{pointsTextureSize:t},data:n}=this;if(!t)return;let r=n.pointColors,{source:i,target:a,previous:o}=yh(this.device,r,this.sourceColorBuffer,this.targetColorBuffer,this.previousColorData,4);this.sourceColorBuffer=i,this.targetColorBuffer=a,this.previousColorData=o;let s={...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer}};if(this.drawCommand&&this.drawCommand.setAttributes(s),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(s),this.config.linkColorInterpolateFromEndpoints){let n=new Float32Array(t*t*4);n.set(r.subarray(0,Math.min(r.length,n.length))),this.pointColorsTexture&&this.pointColorsTexture.width===t&&this.pointColorsTexture.height===t||(this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=e.createTexture({width:t,height:t,format:`rgba32float`})),this.pointColorsTexture.copyImageData({data:n,bytesPerRow:X(`rgba32float`,t),mipLevel:0,x:0,y:0})}else this.pointColorsTexture&&=(this.pointColorsTexture.destroyed||this.pointColorsTexture.destroy(),void 0)}isPointHighlighted(e){return this.config.highlightedPointIndices!==void 0&&this.data.isPointIndex(e)&&this.pointStatusState?.[e*4]===0}isPointOutlined(e){return this.config.outlinedPointIndices!==void 0&&this.data.isPointIndex(e)&&this.pointStatusState?.[e*4+1]===1}releaseStatusState(){this.pointStatusState=void 0}updatePointStatus(){let{device:e,config:t,data:n,store:{pointsTextureSize:r}}=this;if(!r||!n.pointsNumber){this.releaseStatusState();return}this.isPickingBufferStale=!0;let{highlightedPointIndices:i,outlinedPointIndices:a}=t,o=i!==void 0,s=a!==void 0,c=r*r*4;this.pointStatusState?.length===c?this.pointStatusState.fill(0):this.pointStatusState=new Float32Array(c);let l=this.pointStatusState;if(o){for(let e=0;e<l.length;e+=4)l[e]=1;for(let e of i)Number.isInteger(e)&&e>=0&&e<n.pointsNumber&&(l[e*4]=0)}if(s)for(let e of a)Number.isInteger(e)&&e>=0&&e<n.pointsNumber&&(l[e*4+1]=1);let u={data:l,bytesPerRow:X(`rgba32float`,r),mipLevel:0,x:0,y:0};this.pointStatusTexture&&this.pointStatusTexture.width===r&&this.pointStatusTexture.height===r||(this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=e.createTexture({width:r,height:r,format:`rgba32float`})),this.pointStatusTexture.copyImageData(u),!o&&!s&&this.releaseStatusState()}updatePinnedStatus(){let{device:e,store:{pointsTextureSize:t},data:n}=this;if(!t)return;let r=new Float32Array(t*t*4).fill(0);if(n.inputPinnedPoints&&n.pointsNumber!==void 0)for(let e of n.inputPinnedPoints)e>=0&&e<n.pointsNumber&&(r[e*4]=1);this.pinnedStatusTexture&&this.pinnedStatusTexture.width===t&&this.pinnedStatusTexture.height===t||(this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=e.createTexture({width:t,height:t,format:`rgba32float`})),this.pinnedStatusTexture.copyImageData({data:r,bytesPerRow:X(`rgba32float`,t),mipLevel:0,x:0,y:0})}updateExit(){let{device:e,store:{pointsTextureSize:t},data:n}=this;if(!t)return;let r=n.pointsNumber??0,i=this.previousExitData,a=this.hasAnyAbsentPoint,o=new Float32Array(r),s=!1,c=r!==this.pointListCount;for(let e=0;e<r;e++){let t=n.pointPositions&&K(n.pointPositions,e)?1:0;o[e]=t,t&&(s=!0),!c&&i?.[e]!==t&&(c=!0)}if(this.previousExitData=o,this.hasAnyAbsentPoint=s,c&&(this.pointListCount=r,this.pointListVersion++),!s&&!a){if(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.width===1)return;this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:1,height:1,format:`rg32float`}),this.exitTexture.copyImageData({data:new Float32Array(2),bytesPerRow:X(`rg32float`,1),mipLevel:0,x:0,y:0});return}let l=new Float32Array(t*t*2);for(let e=0;e<r;e++){let t=o[e],n=e<(i?.length??0)?i[e]:t;l[e*2]=n,l[e*2+1]=t}let u=!!this.exitTexture&&this.exitTexture.width===t&&this.exitTexture.height===t;this.exitTexture&&u||(this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=e.createTexture({width:t,height:t,format:`rg32float`})),this.exitTexture.copyImageData({data:l,bytesPerRow:X(`rg32float`,t),mipLevel:0,x:0,y:0})}updateSize(){let{store:{pointsTextureSize:e},data:t}=this;if(!e||t.pointsNumber===void 0)return;this.markFootprintsStale();let n=t.pointSizes,{source:r,target:i,previous:a,sourceData:o}=yh(this.device,n,this.sourceSizeBuffer,this.targetSizeBuffer,this.previousSizeData,1);this.sourceSizeBuffer=r,this.targetSizeBuffer=i,this.previousSizeData=a,this.sourceSizeData=o;let s={...this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer},...this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer}};this.drawCommand&&this.drawCommand.setAttributes(s),this.drawCoreCommand&&this.drawCoreCommand.setAttributes(s)}updateRingColor(){var e,t;let n=this.data.pointsNumber,r=this.data.inputPointRingColors;if(!n||r?.length!==n*4){this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0;return}if(!this.ringColorBuffer||this.ringColorBuffer.destroyed||this.ringColorBuffer.byteLength!==r.byteLength?(this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=this.device.createBuffer({data:r,usage:u.VERTEX|u.COPY_DST})):this.ringColorBuffer.write(r),!this.isRingColorCompiled)return;let i={pointRingColor:this.ringColorBuffer};(e=this.drawCommand)==null||e.setAttributes(i),(t=this.drawCoreCommand)==null||t.setAttributes(i)}updateStrokeColor(){var e,t;let{store:{pointsTextureSize:n},data:r}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;let i=r.pointStrokeColors,{source:a,target:o,previous:s}=yh(this.device,i,this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.previousStrokeColorData??new Float32Array(i.length).fill(NaN),4);if(this.sourceStrokeColorBuffer=a,this.targetStrokeColorBuffer=o,this.previousStrokeColorData=s,!this.isStrokeCompiled)return;let c={...this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer},...this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer}};(e=this.drawCommand)==null||e.setAttributes(c),(t=this.drawCoreCommand)==null||t.setAttributes(c)}updateStrokeWidth(){var e,t;let{store:{pointsTextureSize:n},data:r}=this;if(!n||!this.isStrokeWanted&&!this.isStrokeCompiled)return;let i=r.pointStrokeWidths,{source:a,target:o,previous:s}=yh(this.device,i,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer,this.previousStrokeWidthData??new Float32Array(i.length).fill(NaN),1);if(this.sourceStrokeWidthBuffer=a,this.targetStrokeWidthBuffer=o,this.previousStrokeWidthData=s,!this.isStrokeCompiled)return;let c={...this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer},...this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer}};(e=this.drawCommand)==null||e.setAttributes(c),(t=this.drawCoreCommand)==null||t.setAttributes(c)}updateShape(){this.isSizeTextureStale=!0;let{device:e,data:t}=this;if(t.pointsNumber===void 0||t.pointShapes===void 0)return;let n=t.pointShapes,r=n.byteLength;!this.shapeBuffer||this.shapeBuffer.byteLength!==r?(this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=e.createBuffer({data:n,usage:u.VERTEX|u.COPY_DST})):this.shapeBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({shape:this.shapeBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({shape:this.shapeBuffer})}updateImageIndices(){let{device:e,data:t}=this;if(t.pointsNumber===void 0||t.pointImageIndices===void 0)return;let n=t.pointImageIndices,r=n.byteLength;!this.imageIndicesBuffer||this.imageIndicesBuffer.byteLength!==r?(this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=e.createBuffer({data:n,usage:u.VERTEX|u.COPY_DST})):this.imageIndicesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageIndex:this.imageIndicesBuffer}),this.markFootprintsStale()}updateImageSizes(){let{device:e,data:t}=this;if(t.pointsNumber===void 0||t.pointImageSizes===void 0)return;let n=t.pointImageSizes,r=n.byteLength;!this.imageSizesBuffer||this.imageSizesBuffer.byteLength!==r?(this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=e.createBuffer({data:n,usage:u.VERTEX|u.COPY_DST})):this.imageSizesBuffer.write(n),this.drawCommand&&this.drawCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.drawCoreCommand&&this.drawCoreCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.fillPickingBufferCommand&&this.fillPickingBufferCommand.setAttributes({imageSize:this.imageSizesBuffer}),this.markFootprintsStale()}updateRenderOrder(){var e,t,n,r,i,a,o;let{device:s,data:c}=this,l=c.pointsNumber??0;if(l===0)return;let u=l*4,d=c.pointRenderOrder?.length===l?c.pointRenderOrder:void 0;if(d===this.appliedRenderOrder&&this.renderRankBuffer?.byteLength===u&&this.reversedPointIndexBuffer?.byteLength===u)return;this.appliedRenderOrder=d;let f=new Float32Array(l),p=new Uint32Array(l);if(d)for(let e=0;e<l;e++){let t=d[e];f[t]=e,p[l-1-e]=t}else for(let e=0;e<l;e++)f[e]=e,p[e]=l-1-e;this.renderRankBuffer=vh(s,this.renderRankBuffer,f),(e=this.drawCommand)==null||e.setAttributes({renderRank:this.renderRankBuffer}),(t=this.drawCoreCommand)==null||t.setAttributes({renderRank:this.renderRankBuffer}),this.reversedPointIndexBuffer=this.writeIndexBuffer(this.reversedPointIndexBuffer,p),(n=this.drawCoreCommand)==null||n.setIndexBuffer(this.reversedPointIndexBuffer);let m=this.pointRenderOrderBuffer;this.pointRenderOrderBuffer=d?this.writeIndexBuffer(m,d):void 0;let h=this.pointRenderOrderBuffer??null;(r=this.drawCommand)==null||r.setIndexBuffer(h),(i=this.drawPickingCommand)==null||i.setIndexBuffer(h),(a=this.fillPickingBufferCommand)==null||a.setIndexBuffer(h),(o=this.fillSampledPointsFboCommand)==null||o.setIndexBuffer(h),this.sampledOrderVersion++,!d&&m&&!m.destroyed&&m.destroy(),this.isPickingBufferStale=!0}createAtlas(){var e;let{device:t,data:n,store:r}=this;if(this.markFootprintsStale(),!((e=n.inputImageData)!=null&&e.length))return this.imageCount=0,this.imageAtlasCoordsTextureSize=0,this.imageAtlasCoordsTexture||=t.createTexture({data:new Float32Array(4).fill(0),width:1,height:1,format:`rgba32float`}),this.imageAtlasTexture||=t.createTexture({data:new Uint8Array(4).fill(0),width:1,height:1,format:`rgba8unorm`}),!0;let i=l_(n.inputImageData,r.webglMaxTextureSize);if(!i)return console.warn(`Failed to create atlas from image data`),!1;this.imageCount=n.inputImageData.length;let{atlasData:a,atlasSize:o,atlasCoords:s,atlasCoordsSize:c}=i;return this.imageAtlasCoordsTextureSize=c,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=t.createTexture({width:o,height:o,format:`rgba8unorm`}),this.imageAtlasTexture.copyImageData({data:a,bytesPerRow:X(`rgba8unorm`,o),rowsPerImage:o,mipLevel:0,x:0,y:0}),this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=t.createTexture({width:c,height:c,format:`rgba32float`}),this.imageAtlasCoordsTexture.copyImageData({data:s,bytesPerRow:X(`rgba32float`,c),rowsPerImage:c,mipLevel:0,x:0,y:0}),!0}updateSampledPointsGrid(){let{store:{screenSize:e},config:{pointSamplingDistance:t},device:n}=this,r=t??Math.min(...e)/2;r===0&&(r=J.pointSamplingDistance);let i=Math.ceil(e[0]/r),a=Math.ceil(e[1]/r);i===0||a===0||this.sampledPointsFbo&&this.sampledPointsFbo.width===i&&this.sampledPointsFbo.height===a||(this.resetSampledReadback(),this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=n.createFramebuffer({width:i,height:a,colorAttachments:[`rgba32float`]}))}gatherTrackers(){for(let e of this.trackers)e.gather()}gatherTrackedPositions(e,t){if(!this.trackPointsCommand||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return!1;let n=this.trackPointsCommand,r=this.currentPositionTexture,i=()=>{n.setBindings({positionsTexture:r,trackedIndices:e});let i=this.device.beginRenderPass({framebuffer:t});n.draw(i),i.end()};return this.withHostState?this.withHostState(i):i(),!0}addTracker(e){e.attach(this)&&this.trackers.add(e)}removeTracker(e){this.trackers.delete(e)}getAnimatedSize(e,t){let n=this.data.getResolvedPointSize(e),r=this.sourceSizeData?.[e];if(r===void 0)return n;let i=this.data.resolvePointSize(e,r);return i+(n-i)*t}setTransitionProgress(e,t=!1,n=!1,r=!1,i=!1,a=!1){this.transitionProgress=e,this.shouldAnimatePointColors=t,this.shouldAnimatePointSizes=n,this.shouldAnimateStrokeColors=i,this.shouldAnimateStrokeWidths=a,this.shouldAnimatePointPositions=r}drawPicking(e,t,n=0){let{data:r,store:i}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(this.imageAtlasTexture&&this.imageAtlasCoordsTexture||this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!r.pointsNumber||!i.screenSize||i.screenSize[0]===0||i.screenSize[1]===0)return;this.drawPickingCommand||=new G(this.device,{fs:Hg,vs:Ug,modules:this.getDrawCommandModules(),topology:`point-list`,vertexCount:r.pointsNumber,indexBuffer:this.pointRenderOrderBuffer??null,attributes:this.getDrawCommandAttributes(),bufferLayout:this.getDrawCommandBufferLayout(),defines:this.getDrawCommandDefines(),bindings:{drawVertexUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawVertexUniforms`),drawFragmentUniforms:this.drawUniformStore.getManagedUniformBuffer(`drawFragmentUniforms`)},parameters:Y}),this.drawPickingCommand.setAttributes(this.getDrawCommandAttributes()),this.drawPickingCommand.setVertexCount(r.pointsNumber);let{vertex:a,fragment:o}=this.getDrawUniforms(),s={...o,renderMode:3,pickingAlpha:t,pickingIndexOffset:n};this.drawPickingCommand.setBindings(this.getDrawTextureBindings());let c=this.config.highlightedPointIndices===void 0?[{skipHighlighted:0,skipGreyed:0}]:[{skipHighlighted:1,skipGreyed:0},{skipHighlighted:0,skipGreyed:1}];for(let t of c)this.drawUniformStore.setUniforms({drawVertexUniforms:{...a,...t},drawFragmentUniforms:s}),this.drawPickingCommand.draw(e)}draw(e){let{data:t,config:n,store:r}=this;if(this.ensureDrawVariant(),this.targetColorBuffer||this.updateColor(),this.targetSizeBuffer||this.updateSize(),this.targetStrokeColorBuffer||this.updateStrokeColor(),this.targetStrokeWidthBuffer||this.updateStrokeWidth(),this.exitTexture||this.updateExit(),this.shapeBuffer||this.updateShape(),this.imageIndicesBuffer||this.updateImageIndices(),this.imageSizesBuffer||this.updateImageSizes(),this.renderRankBuffer||this.updateRenderOrder(),!this.drawCommand||!this.drawUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)&&(this.createAtlas(),!this.imageAtlasTexture||!this.imageAtlasCoordsTexture)||this.imageAtlasTexture.destroyed||this.imageAtlasCoordsTexture.destroyed||!t.pointsNumber||t.pointsNumber===0||!r.screenSize||r.screenSize[0]===0||r.screenSize[1]===0)return;this.drawCommand.setVertexCount(t.pointsNumber);let{vertex:i,fragment:a}=this.getDrawUniforms(),o=this.getDrawTextureBindings(),s=n.highlightedPointIndices!==void 0,c=n.pointOcclusionCulling&&n.pointOpacity>=1&&!s&&!!this.drawCoreCommand&&this.reversedPointIndexBuffer?.byteLength===t.pointsNumber*4;c!==this.isOcclusionCullingActive&&(this.drawCommand.setParameters(c?g_:m_),this.isOcclusionCullingActive=c),c&&this.drawCoreCommand?(this.drawUniformStore.setUniforms({drawVertexUniforms:{...i,skipHighlighted:0,skipGreyed:0},drawFragmentUniforms:{...a,renderMode:1}}),this.drawCoreCommand.setVertexCount(t.pointsNumber),this.drawCoreCommand.setBindings(o),this.drawCoreCommand.draw(e),this.drawUniformStore.setUniforms({drawFragmentUniforms:{...a,renderMode:2}}),this.drawCommand.setBindings(o),this.drawCommand.draw(e)):s?(this.drawUniformStore.setUniforms({drawVertexUniforms:{...i,skipHighlighted:1,skipGreyed:0},drawFragmentUniforms:a}),this.drawCommand.setBindings(o),this.drawCommand.draw(e),this.drawUniformStore.setUniforms({drawVertexUniforms:{...i,skipHighlighted:0,skipGreyed:1},drawFragmentUniforms:a}),this.drawCommand.setBindings(o),this.drawCommand.draw(e)):(this.drawUniformStore.setUniforms({drawVertexUniforms:{...i,skipHighlighted:0,skipGreyed:0},drawFragmentUniforms:a}),this.drawCommand.setBindings(o),this.drawCommand.draw(e));let l=n.renderHoveredPointRing?r.hoveredPoint?.index:void 0,u=r.hostHoveredPointIndex,d=u!==void 0&&Number.isInteger(u)&&u>=0&&u<(this.data.pointsNumber??0)?u:void 0;l!==void 0&&this.drawPointRing(e,l,r.hoveredPointRingColor),d!==void 0&&d!==l&&this.drawPointRing(e,d,r.hoveredPointRingColor),r.focusedPoint&&this.drawPointRing(e,r.focusedPoint.index,r.focusedPointRingColor)}updatePosition(e=this.config.simulationFriction){if(!this.updatePositionCommand||!this.updatePositionUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.velocityTexture||this.velocityTexture.destroyed||!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed)return;this.updatePositionUniformStore.setUniforms({updatePositionUniforms:{friction:v_(e),maxStep:this.store.stepGuard}}),this.updatePositionCommand.setBindings({positionsTexture:this.previousPositionTexture,velocity:this.velocityTexture,pinnedStatusTexture:this.pinnedStatusTexture,exitTexture:this.exitTexture});let t=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.updatePositionCommand.draw(t),t.end(),this.markPositionsChanged()}drag(){if(!this.dragPointCommand||!this.dragPointUniformStore||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed)return;this.dragPointUniformStore.setUniforms({dragPointUniforms:{mousePos:Z(this.store.mousePosition,[0,0]),index:this.store.hoveredPoint?.index??-1}}),this.dragPointCommand.setBindings({positionsTexture:this.previousPositionTexture});let e=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.dragPointCommand.draw(e),e.end(),this.markPositionsChanged()}setPointPositionsByIndices(e,t){let{store:{pointsTextureSize:n},data:r}=this;if(!n||r.pointsNumber===void 0||!this.currentPositionTexture||this.currentPositionTexture.destroyed)return;let i=[this.currentPositionTexture];if(this.transition?.isActiveFor(q.Positions)||this.transition?.isPendingFor(q.Positions))for(let e of[this.sourcePositionTexture,this.targetPositionTexture])e&&!e.destroyed&&i.push(e);let a=new Float32Array(4);for(let o=0,s=e.length;o<s;o+=1){let s=e[o];if(!(!Number.isInteger(s)||s<0||s>=r.pointsNumber)&&!(r.pointPositions&&K(r.pointPositions,s))&&(a[0]=t[o*2],a[1]=t[o*2+1],!(Number.isNaN(a[0])||Number.isNaN(a[1])))){a[0]=u_(a[0],this.store.infiniteInputEdge),a[1]=u_(a[1],this.store.infiniteInputEdge),a[2]=s;for(let e of i)e.copyImageData({data:a,x:s%n,y:Math.floor(s/n),width:1,height:1,bytesPerRow:X(`rgba32float`,1),mipLevel:0})}}this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}setPointPinnedStatus(e,t){let{store:{pointsTextureSize:n},data:r}=this;if(n&&r.pointsNumber!==void 0&&!(e<0||e>=r.pointsNumber)){if(!this.pinnedStatusTexture||this.pinnedStatusTexture.destroyed||this.pinnedStatusTexture.width!==n||this.pinnedStatusTexture.height!==n){this.updatePinnedStatus();return}this.pinnedStatusTexture.copyImageData({data:new Float32Array([+!!t,0,0,0]),x:e%n,y:Math.floor(e/n),width:1,height:1,bytesPerRow:X(`rgba32float`,1),mipLevel:0})}}async readPositionPixelsAsync(){let{device:e,store:{pointsTextureSize:t},data:{pointsNumber:n}}=this;if(!t||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;let r=t*t*4*4,i=e.createBuffer({byteLength:r,usage:u.COPY_DST|u.MAP_READ});try{let a=e.createCommandEncoder();if(a.copyTextureToBuffer({sourceTexture:this.currentPositionFbo,width:t,height:t,destinationBuffer:i}),e.submit(a.finish()),await this.waitForGpu(),this.store.pointsTextureSize!==t||this.data.pointsNumber!==n||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;let o=await i.readAsync();return new Float32Array(o.buffer,o.byteOffset,r/4)}finally{i.destroy()}}findPointsInRect(){if(!this.findPointsInRectCommand||!this.findPointsInRectUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInRectUniformStore.setUniforms({findPointsInRectUniforms:{worldOrigin:this.store.worldOrigin,screenSize:Z(this.store.screenSize,[0,0]),sizeScale:this.config.pointSizeScale,transformationMatrix:this.store.transformationMatrix4x4,ratio:this.config.pixelRatio,rect0:Z(this.store.searchArea?.[0],[0,0]),rect1:Z(this.store.searchArea?.[1],[0,0]),scalePointsOnZoom:+!!this.config.scalePointsOnZoom,maxPointSize:this.store.maxPointSize,centerOnly:+(this.config.pointSelectionMode===`center`)}}),this.findPointsInRectCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,exitTexture:this.exitTexture});let e=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInRectCommand.draw(e),e.end(),!0}findPointsInPolygon(){if(!this.findPointsInPolygonCommand||!this.findPointsInPolygonUniformStore||!this.searchFbo||this.searchFbo.destroyed||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.isSizeTextureStale&&this.updateSizeTexture(),!this.sizeTexture||this.sizeTexture.destroyed)||!this.polygonPathTexture||this.polygonPathTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;this.findPointsInPolygonUniformStore.setUniforms({findPointsInPolygonUniforms:{worldOrigin:this.store.worldOrigin,screenSize:Z(this.store.screenSize,[0,0]),transformationMatrix:this.store.transformationMatrix4x4,polygonPathLength:this.polygonPathLength,sizeScale:this.config.pointSizeScale,ratio:this.config.pixelRatio,scalePointsOnZoom:+!!this.config.scalePointsOnZoom,maxPointSize:this.store.maxPointSize,polygonBounds0:this.polygonBounds0,polygonBounds1:this.polygonBounds1,centerOnly:+(this.config.pointSelectionMode===`center`)}}),this.findPointsInPolygonCommand.setBindings({positionsTexture:this.currentPositionTexture,pointSize:this.sizeTexture,polygonPathTexture:this.polygonPathTexture,exitTexture:this.exitTexture});let e=this.device.beginRenderPass({framebuffer:this.searchFbo});return this.findPointsInPolygonCommand.draw(e),e.end(),!0}updatePolygonPath(e){let{device:t}=this;if(this.polygonPathLength=e.length,e.length===0){this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0;return}let n=Math.ceil(Math.sqrt(e.length)),r=new Float32Array(n*n*4),i=1/0,a=1/0,o=-1/0,s=-1/0;for(let[t,n]of e.entries()){let[c,l]=n;r[t*4]=c,r[t*4+1]=l;let[u,d]=e[(t+1)%e.length];r[t*4+2]=u,r[t*4+3]=d;let f=r[t*4],p=r[t*4+1];i=Math.min(i,f),a=Math.min(a,p),o=Math.max(o,f),s=Math.max(s,p)}this.polygonBounds0=[i,a],this.polygonBounds1=[o,s],this.polygonPathTexture&&this.polygonPathTexture.width===n&&this.polygonPathTexture.height===n||(this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=t.createTexture({width:n,height:n,format:`rgba32float`})),this.polygonPathTexture.copyImageData({data:r,bytesPerRow:X(`rgba32float`,n),mipLevel:0,x:0,y:0})}updatePickingBuffer(){if(!this.isPickingBufferStale||!this.ensurePickingBuffer()||!this.pickingFbo||this.pickingFbo.destroyed||!this.fillPickingBufferCommand||!this.fillPickingBufferUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.pointStatusTexture||this.updatePointStatus(),!this.pointStatusTexture||this.pointStatusTexture.destroyed)||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return;this.fillPickingBufferCommand.setVertexCount(this.data.pointsNumber??0),this.fillPickingBufferCommand.setAttributes({...this.hoveredPointIndices&&{pointIndices:this.hoveredPointIndices},...this.targetSizeBuffer&&{size:this.targetSizeBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer}});let e=Z(this.store.screenSize,[0,0]),t={ratio:this.config.pixelRatio,sizeScale:this.config.pointSizeScale,pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:e,scalePointsOnZoom:+!!this.config.scalePointsOnZoom,pickingPixelRatio:e[0]>0?this.pickingFbo.width/e[0]:ch,maxPointSize:this.store.maxPointSize,pointDefaultSize:this.config.pointDefaultSize,hasImages:+(this.imageCount>0),imageCount:this.imageCount},n={positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture},r=this.device.beginRenderPass({framebuffer:this.pickingFbo,clearColor:[-1,0,0,0],clearDepth:1});this.config.highlightedPointIndices===void 0?(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...t,skipHighlighted:0,skipGreyed:0}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r)):(this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...t,skipHighlighted:1,skipGreyed:0}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r),this.fillPickingBufferUniformStore.setUniforms({fillPickingBufferUniforms:{...t,skipHighlighted:0,skipGreyed:1}}),this.fillPickingBufferCommand.setBindings(n),this.fillPickingBufferCommand.draw(r)),r.end(),this.isPickingBufferStale=!1}pickPointSync(){this.updatePickingBuffer();let e=this.getCursorPickingWindow();if(e&&this.pickingFbo&&!this.pickingFbo.destroyed)return hh(Om(this.device,this.pickingFbo,e.x,e.y,uh,uh),e.centerX-e.x,e.centerY-e.y)}requestPickPoint(){var e;if((e=this.pickingReadback)!=null&&e.inFlight)return!1;if(this.updatePickingBuffer(),!this.pickingFbo||this.pickingFbo.destroyed)return!0;let t=this.device.gl,n=this.pickingFbo.handle;if(!t||!n)return!0;this.pickingReadback||=new sh(t,324);let r=this.getCursorPickingWindow();return r?this.pickingReadback.issue(n,r.x,r.y,uh,uh)?(this.issuedPickingWindow=r,!0):!1:!0}discardPendingPick(){var e;(e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0}takePickResult(){if(!this.pickingReadback||!this.issuedPickingWindow)return;let e=this.pickingReadback.poll();if(!e)return;let t=this.issuedPickingWindow;return this.issuedPickingWindow=void 0,hh(e,t.centerX-t.x,t.centerY-t.y)??null}requestTrackedPositionsReadback(){for(let e of this.trackers)e.requestReadback()}resolveTrackedPositionsReadback(){for(let e of this.trackers)e.resolveReadback()}getSampledPointPositionsMap(e=!1){let t=new Map,n=this.readSampledPoints(e);if(!n)return t;for(let e=0;e<n.length;e+=4)n[e+1]&&t.set(n[e],[n[e+2],n[e+3]]);return t}getSampledPoints(e=!1){let t=[],n=[],r=this.readSampledPoints(e);if(r)for(let e=0;e<r.length;e+=4)r[e+1]&&(t.push(r[e]),n.push(r[e+2],r[e+3]));return{indices:t,positions:n}}requestSampledReadback(){var e;if(!this.isSampledReadbackWanted||(e=this.sampledReadback)!=null&&e.inFlight)return;this.isSampledReadbackWanted=!1;let t=this.sampledPointsFbo,n=this.device.gl,r=t?.handle;if(!t||t.destroyed||!n||!r||!this.data.pointsNumber)return;let i=this.sampledPointsKey();if(this.sampledCache?.key===i||!this.drawSampledPoints(t))return;let{width:a,height:o}=t;this.sampledReadback||=new sh(n,a*o*4),this.sampledReadback.issue(r,0,0,a,o)&&(this.sampledReadbackKey=i)}resolveSampledReadback(){let e=this.sampledReadback?.poll();e&&this.sampledReadbackKey!==void 0&&(this.sampledCache={key:this.sampledReadbackKey,pixels:e})}resetSampledReadback(){var e;(e=this.sampledReadback)==null||e.destroy(),this.sampledReadback=void 0,this.sampledReadbackKey=void 0,this.isSampledReadbackWanted=!1,this.sampledCache=void 0}destroy(){var e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;this.resetSampledReadback(),(e=this.drawCommand)==null||e.destroy(),(t=this.drawPickingCommand)==null||t.destroy(),this.drawPickingCommand=void 0,this.drawCommand=void 0,(n=this.drawCoreCommand)==null||n.destroy(),this.drawCoreCommand=void 0,this.isOcclusionCullingActive=!1,(r=this.drawHighlightedCommand)==null||r.destroy(),this.drawHighlightedCommand=void 0,(i=this.interpolatePositionCommand)==null||i.destroy(),this.interpolatePositionCommand=void 0,(a=this.updatePositionCommand)==null||a.destroy(),this.updatePositionCommand=void 0,(o=this.dragPointCommand)==null||o.destroy(),this.dragPointCommand=void 0,(s=this.findPointsInRectCommand)==null||s.destroy(),this.findPointsInRectCommand=void 0,(c=this.findPointsInPolygonCommand)==null||c.destroy(),this.findPointsInPolygonCommand=void 0,(l=this.fillPickingBufferCommand)==null||l.destroy(),this.fillPickingBufferCommand=void 0,(u=this.fillSampledPointsFboCommand)==null||u.destroy(),this.fillSampledPointsFboCommand=void 0,(d=this.trackPointsCommand)==null||d.destroy(),this.trackPointsCommand=void 0,(f=this.pickingReadback)==null||f.destroy(),this.pickingReadback=void 0;for(let e of this.trackers)e.release();this.trackers.clear(),this.issuedPickingWindow=void 0,this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionFbo=void 0,this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionFbo=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.searchFbo&&!this.searchFbo.destroyed&&this.searchFbo.destroy(),this.searchFbo=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingFbo=void 0,this.sampledPointsFbo&&!this.sampledPointsFbo.destroyed&&this.sampledPointsFbo.destroy(),this.sampledPointsFbo=void 0,this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionTexture=void 0,this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionTexture=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0,this.searchTexture&&!this.searchTexture.destroyed&&this.searchTexture.destroy(),this.searchTexture=void 0,this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=void 0,this.pointStatusTexture&&!this.pointStatusTexture.destroyed&&this.pointStatusTexture.destroy(),this.pointStatusTexture=void 0,this.pointStatusState=void 0,this.pointColorsTexture&&!this.pointColorsTexture.destroyed&&this.pointColorsTexture.destroy(),this.pointColorsTexture=void 0,this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=void 0,this.isSizeTextureStale=!0,this.polygonPathTexture&&!this.polygonPathTexture.destroyed&&this.polygonPathTexture.destroy(),this.polygonPathTexture=void 0,this.imageAtlasTexture&&!this.imageAtlasTexture.destroyed&&this.imageAtlasTexture.destroy(),this.imageAtlasTexture=void 0,this.imageAtlasCoordsTexture&&!this.imageAtlasCoordsTexture.destroyed&&this.imageAtlasCoordsTexture.destroy(),this.imageAtlasCoordsTexture=void 0,this.pinnedStatusTexture&&!this.pinnedStatusTexture.destroyed&&this.pinnedStatusTexture.destroy(),this.pinnedStatusTexture=void 0,this.exitTexture&&!this.exitTexture.destroyed&&this.exitTexture.destroy(),this.exitTexture=void 0,this.hasAnyAbsentPoint=!1,(p=this.interpolatePositionUniformStore)==null||p.destroy(),this.interpolatePositionUniformStore=void 0,(m=this.updatePositionUniformStore)==null||m.destroy(),this.updatePositionUniformStore=void 0,(h=this.dragPointUniformStore)==null||h.destroy(),this.dragPointUniformStore=void 0,(g=this.drawUniformStore)==null||g.destroy(),this.drawUniformStore=void 0,(_=this.findPointsInRectUniformStore)==null||_.destroy(),this.findPointsInRectUniformStore=void 0,(v=this.findPointsInPolygonUniformStore)==null||v.destroy(),this.findPointsInPolygonUniformStore=void 0,(y=this.fillPickingBufferUniformStore)==null||y.destroy(),this.fillPickingBufferUniformStore=void 0,(b=this.fillSampledPointsUniformStore)==null||b.destroy(),this.fillSampledPointsUniformStore=void 0,(x=this.drawHighlightedUniformStore)==null||x.destroy(),this.drawHighlightedUniformStore=void 0,this.sourceColorBuffer&&!this.sourceColorBuffer.destroyed&&this.sourceColorBuffer.destroy(),this.sourceColorBuffer=void 0,this.targetColorBuffer&&!this.targetColorBuffer.destroyed&&this.targetColorBuffer.destroy(),this.targetColorBuffer=void 0,this.previousColorData=void 0,this.destroyStrokeBuffers(),this.ringColorBuffer&&!this.ringColorBuffer.destroyed&&this.ringColorBuffer.destroy(),this.ringColorBuffer=void 0,this.sourceSizeBuffer&&!this.sourceSizeBuffer.destroyed&&this.sourceSizeBuffer.destroy(),this.sourceSizeBuffer=void 0,this.targetSizeBuffer&&!this.targetSizeBuffer.destroyed&&this.targetSizeBuffer.destroy(),this.targetSizeBuffer=void 0,this.previousSizeData=void 0,this.sourceSizeData=void 0,this.previousExitData=void 0,this.shapeBuffer&&!this.shapeBuffer.destroyed&&this.shapeBuffer.destroy(),this.shapeBuffer=void 0,this.imageIndicesBuffer&&!this.imageIndicesBuffer.destroyed&&this.imageIndicesBuffer.destroy(),this.imageIndicesBuffer=void 0,this.imageSizesBuffer&&!this.imageSizesBuffer.destroyed&&this.imageSizesBuffer.destroy(),this.imageSizesBuffer=void 0,this.drawPointIndices&&!this.drawPointIndices.destroyed&&this.drawPointIndices.destroy(),this.drawPointIndices=void 0,this.reversedPointIndexBuffer&&!this.reversedPointIndexBuffer.destroyed&&this.reversedPointIndexBuffer.destroy(),this.reversedPointIndexBuffer=void 0,this.pointRenderOrderBuffer&&!this.pointRenderOrderBuffer.destroyed&&this.pointRenderOrderBuffer.destroy(),this.pointRenderOrderBuffer=void 0,this.renderRankBuffer&&!this.renderRankBuffer.destroyed&&this.renderRankBuffer.destroy(),this.renderRankBuffer=void 0,this.appliedRenderOrder=void 0,this.hoveredPointIndices&&!this.hoveredPointIndices.destroyed&&this.hoveredPointIndices.destroy(),this.hoveredPointIndices=void 0,this.sampledPointIndices&&!this.sampledPointIndices.destroyed&&this.sampledPointIndices.destroy(),this.sampledPointIndices=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.dragPointVertexCoordBuffer&&!this.dragPointVertexCoordBuffer.destroyed&&this.dragPointVertexCoordBuffer.destroy(),this.dragPointVertexCoordBuffer=void 0,this.findPointsInRectVertexCoordBuffer&&!this.findPointsInRectVertexCoordBuffer.destroyed&&this.findPointsInRectVertexCoordBuffer.destroy(),this.findPointsInRectVertexCoordBuffer=void 0,this.findPointsInPolygonVertexCoordBuffer&&!this.findPointsInPolygonVertexCoordBuffer.destroyed&&this.findPointsInPolygonVertexCoordBuffer.destroy(),this.findPointsInPolygonVertexCoordBuffer=void 0,this.drawHighlightedVertexCoordBuffer&&!this.drawHighlightedVertexCoordBuffer.destroyed&&this.drawHighlightedVertexCoordBuffer.destroy(),this.drawHighlightedVertexCoordBuffer=void 0,this.trackPointsVertexCoordBuffer&&!this.trackPointsVertexCoordBuffer.destroyed&&this.trackPointsVertexCoordBuffer.destroy(),this.trackPointsVertexCoordBuffer=void 0}ensureSimulationResources(){let{store:{pointsTextureSize:e},device:t}=this;e&&(this.ensureUpdatePositionProgram(),!(this.velocityTexture&&this.velocityTexture.width===e&&this.velocityTexture.height===e)&&(this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=t.createTexture({width:e,height:e,format:`rgba32float`}),this.velocityTexture.copyImageData({data:new Float32Array(e*e*4),bytesPerRow:X(`rgba32float`,e),mipLevel:0,x:0,y:0}),this.velocityFbo=t.createFramebuffer({width:e,height:e,colorAttachments:[this.velocityTexture]})))}createTransitionResources(){let{store:{pointsTextureSize:e},device:t}=this;if(!e)return;let n=new Float32Array(e*e*4).fill(0),r=E.SAMPLE|E.RENDER|E.COPY_SRC|E.COPY_DST;this.sourcePositionTexture&&this.sourcePositionTexture.width===e&&this.sourcePositionTexture.height===e||(this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=t.createTexture({width:e,height:e,format:`rgba32float`,usage:r}),this.sourcePositionFbo=t.createFramebuffer({width:e,height:e,colorAttachments:[this.sourcePositionTexture]})),this.sourcePositionTexture.copyImageData({data:n,bytesPerRow:X(`rgba32float`,e),mipLevel:0,x:0,y:0}),this.targetPositionTexture&&this.targetPositionTexture.width===e&&this.targetPositionTexture.height===e||(this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=t.createTexture({width:e,height:e,format:`rgba32float`,usage:r}),this.targetPositionFbo=t.createFramebuffer({width:e,height:e,colorAttachments:[this.targetPositionTexture]})),this.targetPositionTexture.copyImageData({data:n,bytesPerRow:X(`rgba32float`,e),mipLevel:0,x:0,y:0}),this.interpolatePositionVertexCoordBuffer||=t.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.interpolatePositionUniformStore||=new j(t,{interpolatePositionUniforms:{uniformTypes:{progress:`f32`},defaultUniforms:{progress:0}}}),this.interpolatePositionCommand||=new G(t,{fs:o_,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.interpolatePositionVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{interpolatePositionUniforms:this.interpolatePositionUniformStore.getManagedUniformBuffer(`interpolatePositionUniforms`)},parameters:Y})}destroyTransitionResources(){var e,t;(e=this.interpolatePositionCommand)==null||e.destroy(),this.interpolatePositionCommand=void 0,(t=this.interpolatePositionUniformStore)==null||t.destroy(),this.interpolatePositionUniformStore=void 0,this.interpolatePositionVertexCoordBuffer&&!this.interpolatePositionVertexCoordBuffer.destroyed&&this.interpolatePositionVertexCoordBuffer.destroy(),this.interpolatePositionVertexCoordBuffer=void 0,this.sourcePositionFbo&&!this.sourcePositionFbo.destroyed&&this.sourcePositionFbo.destroy(),this.sourcePositionFbo=void 0,this.sourcePositionTexture&&!this.sourcePositionTexture.destroyed&&this.sourcePositionTexture.destroy(),this.sourcePositionTexture=void 0,this.targetPositionFbo&&!this.targetPositionFbo.destroyed&&this.targetPositionFbo.destroy(),this.targetPositionFbo=void 0,this.targetPositionTexture&&!this.targetPositionTexture.destroyed&&this.targetPositionTexture.destroy(),this.targetPositionTexture=void 0}interpolatePosition(e){if(!this.interpolatePositionCommand||!this.interpolatePositionUniformStore||!this.sourcePositionTexture||this.sourcePositionTexture.destroyed||!this.targetPositionTexture||this.targetPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed)return;this.interpolatePositionUniformStore.setUniforms({interpolatePositionUniforms:{progress:e}}),this.interpolatePositionCommand.setBindings({sourceTexture:this.sourcePositionTexture,targetTexture:this.targetPositionTexture});let t=this.device.beginRenderPass({framebuffer:this.currentPositionFbo});this.interpolatePositionCommand.draw(t),t.end(),this.markPositionsChanged(),this.areClusterCentroidsUpToDate=!1}destroySimulationResources(){var e,t;(e=this.updatePositionCommand)==null||e.destroy(),this.updatePositionCommand=void 0,(t=this.updatePositionUniformStore)==null||t.destroy(),this.updatePositionUniformStore=void 0,this.updatePositionVertexCoordBuffer&&!this.updatePositionVertexCoordBuffer.destroyed&&this.updatePositionVertexCoordBuffer.destroy(),this.updatePositionVertexCoordBuffer=void 0,this.velocityFbo&&!this.velocityFbo.destroyed&&this.velocityFbo.destroy(),this.velocityFbo=void 0,this.velocityTexture&&!this.velocityTexture.destroyed&&this.velocityTexture.destroy(),this.velocityTexture=void 0}swapFbo(){if(!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.previousPositionTexture||this.previousPositionTexture.destroyed||!this.currentPositionFbo||this.currentPositionFbo.destroyed||!this.previousPositionFbo||this.previousPositionFbo.destroyed)return;let e=this.previousPositionTexture,t=this.previousPositionFbo;this.previousPositionTexture=this.currentPositionTexture,this.previousPositionFbo=this.currentPositionFbo,this.currentPositionTexture=e,this.currentPositionFbo=t,this.areClusterCentroidsUpToDate=!1,this.positionVersion++}readSampledPoints(e){var t,n;let r=this.sampledPointsFbo;if(!this.data.pointsNumber||!r||r.destroyed)return;if(!e)return this.drawSampledPoints(r)?Om(this.device,r):void 0;this.resolveSampledReadback();let i=this.sampledPointsKey(),a=(t=this.sampledReadback)!=null&&t.inFlight?this.sampledReadbackKey:this.sampledCache?.key;return this.isSampledReadbackWanted=a!==i,this.isSampledReadbackWanted&&!((n=this.requestTick)!=null&&n.call(this))&&this.requestSampledReadback(),this.sampledCache?.pixels}sampledPointsKey(){let{screenSize:e,worldOrigin:t,transform:n}=this.store;return[this.positionVersion,this.pointListVersion,this.sampledOrderVersion,...e,...t,...n].join(`,`)}drawSampledPoints(e){let t=this.fillSampledPointsFboCommand,n=this.fillSampledPointsUniformStore;if(!t||!n||!this.currentPositionTexture||this.currentPositionTexture.destroyed||(this.exitTexture||this.updateExit(),!this.exitTexture||this.exitTexture.destroyed))return!1;t.setVertexCount(this.data.pointsNumber??0),n.setUniforms({fillSampledPointsUniforms:{pointsTextureSize:this.store.pointsTextureSize??0,transformationMatrix:this.store.transformationMatrix4x4,worldOrigin:this.store.worldOrigin,screenSize:Z(this.store.screenSize,[0,0])}}),t.setBindings({positionsTexture:this.currentPositionTexture,exitTexture:this.exitTexture});let r=this.device.beginRenderPass({framebuffer:e,clearColor:[0,0,0,0]});return t.draw(r),r.end(),!0}markFootprintsStale(){this.isPickingBufferStale=!0,this.isSizeTextureStale=!0}updateSizeTexture(){let{device:e,store:{pointsTextureSize:t},data:n}=this;if(!t||n.pointsNumber===void 0)return;let r=new Float32Array(t*t*4);for(let e=0;e<n.pointsNumber;e++)r[e*4]=n.getResolvedPointFootprint(e),r[e*4+1]=+(!n.pointDrawsImage(e)&&n.pointShapes?.[e]===Fm.Square);this.sizeTexture&&this.sizeTexture.width===t&&this.sizeTexture.height===t||(this.sizeTexture&&!this.sizeTexture.destroyed&&this.sizeTexture.destroy(),this.sizeTexture=e.createTexture({width:t,height:t,format:`rgba32float`})),this.sizeTexture.copyImageData({data:r,bytesPerRow:X(`rgba32float`,t),mipLevel:0,x:0,y:0}),this.isSizeTextureStale=!1}markPositionsChanged(){this.positionVersion++}drawPointRing(e,t,n){let{config:r,store:i}=this;!this.drawHighlightedCommand||!this.drawHighlightedUniformStore||!this.currentPositionTexture||this.currentPositionTexture.destroyed||!this.pointStatusTexture||this.pointStatusTexture.destroyed||!this.exitTexture||this.exitTexture.destroyed||(this.drawHighlightedUniformStore.setUniforms({drawHighlightedUniforms:{...this.getRingSizeUniforms(t),transformationMatrix:i.transformationMatrix4x4,pointsTextureSize:i.pointsTextureSize??0,sizeScale:r.pointSizeScale,worldOrigin:i.worldOrigin,screenSize:Z(i.screenSize,[0,0]),scalePointsOnZoom:+!!r.scalePointsOnZoom,pointIndex:t,maxPointSize:i.maxPointSize,color:Q(n,[0,0,0,1]),universalPointOpacity:r.pointOpacity,greyoutOpacity:r.pointGreyoutOpacity??-1,isDarkenGreyout:i.isDarkenGreyout??!1?1:0,backgroundColor:Q(i.backgroundColor,[0,0,0,1]),greyoutColor:Q(i.greyoutPointColor,[0,0,0,1]),animatePositions:+!!this.shouldAnimatePointPositions,transitionProgress:this.transitionProgress,animateSizes:+!!this.shouldAnimatePointSizes,pointDefaultSize:r.pointDefaultSize,width:.85,pixelRatio:r.pixelRatio}}),this.drawHighlightedCommand.setBindings({positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture}),this.drawHighlightedCommand.draw(e))}getRingSizeUniforms(e){let{data:t}=this,n=t.pointSizes?.[e]??NaN;return{sourceSize:this.sourceSizeData?.[e]??n,targetSize:n,imageSize:t.pointDrawsImage(e)?t.pointImageSizes?.[e]??0:0}}ensureDrawVariant(){var e,t;if(!this.drawCommand)return;let n=this.isStrokeVariantWanted,r=!!this.ringColorBuffer;this.isStrokeCompiled===n&&this.isRingColorCompiled===r||(this.drawCommand.destroy(),this.drawCommand=void 0,(e=this.drawCoreCommand)==null||e.destroy(),this.drawCoreCommand=void 0,(t=this.drawPickingCommand)==null||t.destroy(),this.drawPickingCommand=void 0,this.isOcclusionCullingActive=!1,this.isStrokeCompiled=n,this.isRingColorCompiled=r,n||this.destroyStrokeBuffers(),this.initPrograms())}destroyStrokeBuffers(){for(let e of[this.sourceStrokeColorBuffer,this.targetStrokeColorBuffer,this.sourceStrokeWidthBuffer,this.targetStrokeWidthBuffer])e&&!e.destroyed&&e.destroy();this.sourceStrokeColorBuffer=void 0,this.targetStrokeColorBuffer=void 0,this.previousStrokeColorData=void 0,this.sourceStrokeWidthBuffer=void 0,this.targetStrokeWidthBuffer=void 0,this.previousStrokeWidthData=void 0}getDrawCommandDefines(){return{USE_UNIFORM_BUFFERS:!0,...__,...this.isStrokeCompiled&&{POINT_STROKE:!0},...this.isRingColorCompiled&&{POINT_RING_COLORS:!0}}}getDrawCommandModules(){return[qg,t_,n_,Gg,nh]}getDrawCommandBufferLayout(){return[{name:`pointIndices`,format:`float32x2`},{name:`sourceSize`,format:`float32`},{name:`targetSize`,format:`float32`},{name:`sourceColor`,format:`float32x4`},{name:`targetColor`,format:`float32x4`},{name:`shape`,format:`float32`},{name:`imageIndex`,format:`float32`},{name:`imageSize`,format:`float32`},...this.isStrokeCompiled?[{name:`sourceStrokeColor`,format:`float32x4`},{name:`targetStrokeColor`,format:`float32x4`},{name:`sourceStrokeWidth`,format:`float32`},{name:`targetStrokeWidth`,format:`float32`}]:[],...this.isRingColorCompiled?[{name:`pointRingColor`,format:`float32x4`}]:[],{name:`renderRank`,format:`float32`}]}getRingUniforms(){return{ringDefaultColor:Q(this.store.outlinedPointRingColor,[1,1,1,1]),ringDefaultShade:this.store.outlinedPointRingShade,ringContrast:Number.isFinite(this.config.outlinedPointRingContrast)?Math.min(1,Math.max(0,this.config.outlinedPointRingContrast)):J.outlinedPointRingContrast}}getStrokeUniforms(){let{config:e,store:t}=this;return{strokeContrast:Math.min(1,Math.max(0,e.pointStrokeContrast)),strokeDefaultShade:t.pointDefaultStrokeShade,strokeDefaultWidth:Math.max(0,e.pointDefaultStrokeWidth),strokeDefaultColor:t.pointDefaultStrokeRgba??[0,0,0,1]}}ensurePositionTextures(e){this.currentPositionTexture&&this.currentPositionTexture.width===e&&this.currentPositionTexture.height===e||(this.currentPositionTexture&&!this.currentPositionTexture.destroyed&&this.currentPositionTexture.destroy(),this.currentPositionFbo&&!this.currentPositionFbo.destroyed&&this.currentPositionFbo.destroy(),this.currentPositionTexture=this.device.createTexture({width:e,height:e,format:`rgba32float`}),this.currentPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.currentPositionTexture]})),this.previousPositionTexture&&this.previousPositionTexture.width===e&&this.previousPositionTexture.height===e||(this.previousPositionTexture&&!this.previousPositionTexture.destroyed&&this.previousPositionTexture.destroy(),this.previousPositionFbo&&!this.previousPositionFbo.destroyed&&this.previousPositionFbo.destroy(),this.previousPositionTexture=this.device.createTexture({width:e,height:e,format:`rgba32float`}),this.previousPositionFbo=this.device.createFramebuffer({width:e,height:e,colorAttachments:[this.previousPositionTexture]}))}async waitForGpu(e=1e3){let t=this.device.createFence(),n;try{await Promise.race([t.signaled,new Promise(t=>{n=setTimeout(t,e)})])}finally{clearTimeout(n),t.destroy()}}writePositionTexture(e,t,n){e.copyImageData({data:t,bytesPerRow:X(`rgba32float`,n),mipLevel:0,x:0,y:0})}ensurePickingBuffer(){var e;let{device:t,store:n}=this,[r,i]=n.screenSize;if(!r||!i)return!1;let{width:a,height:o}=fh(r,i);return this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.width===a&&this.pickingTexture.height===o||((e=this.pickingReadback)==null||e.cancel(),this.issuedPickingWindow=void 0,this.pickingFbo&&!this.pickingFbo.destroyed&&this.pickingFbo.destroy(),this.pickingTexture&&!this.pickingTexture.destroyed&&this.pickingTexture.destroy(),this.pickingTexture=t.createTexture({width:a,height:o,format:`rgba32float`,usage:E.SAMPLE|E.RENDER}),this.pickingFbo=t.createFramebuffer({width:a,height:o,colorAttachments:[this.pickingTexture],depthStencilAttachment:`depth16unorm`}),this.isPickingBufferStale=!0),!0}getCursorPickingWindow(){if(!this.pickingFbo||this.pickingFbo.destroyed)return;let[e,t]=this.store.screenSize;if(e&&t)return ph(this.pickingFbo.width,this.pickingFbo.height,this.store.screenMousePosition[0],this.store.screenMousePosition[1],e,t)}ensureUpdatePositionProgram(){let{device:e,config:t,store:n}=this;this.updatePositionVertexCoordBuffer||=e.createBuffer({data:new Float32Array([-1,-1,1,-1,-1,1,1,1])}),this.updatePositionUniformStore||=new j(e,{updatePositionUniforms:{uniformTypes:{friction:`f32`,maxStep:`f32`},defaultUniforms:{friction:v_(t.simulationFriction),maxStep:n.stepGuard}}}),this.updatePositionCommand||=new G(e,{fs:a_,vs:$,topology:`triangle-strip`,vertexCount:4,attributes:{vertexCoord:this.updatePositionVertexCoordBuffer},bufferLayout:[{name:`vertexCoord`,format:`float32x2`}],defines:{USE_UNIFORM_BUFFERS:!0},bindings:{updatePositionUniforms:this.updatePositionUniformStore.getManagedUniformBuffer(`updatePositionUniforms`)},parameters:Y})}rescaleInitialNodePositions(){if(!this.data.pointPositions)return;let e=this.data.pointPositions,t=e.length/2,n=this.store.referenceLength,r=n,i=n*n*.001,a=n*.1,o=n*Math.max(1.2,Math.sqrt(t)/n),[s,c]=this.store.worldOrigin,l=1/0,u=-1/0,d=1/0,f=-1/0;for(let t=0;t<e.length;t+=2){let n=e[t],r=e[t+1];K(e,t/2)||(l=Math.min(l,n),u=Math.max(u,n),d=Math.min(d,r),f=Math.max(f,r))}if(!Number.isFinite(l)){this.scaleX=void 0,this.scaleY=void 0;return}let p=u-l,m=f-d,h=Math.max(p,m);if(h===0){this.scaleX=e=>e-l+s,this.scaleY=e=>e-d+c;for(let n=0;n<t;n++)K(e,n)||(this.data.pointPositions[n*2]=this.scaleX(e[n*2]),this.data.pointPositions[n*2+1]=this.scaleY(e[n*2+1]));return}if(h>r){this.scaleX=void 0,this.scaleY=void 0;return}let g=t>i?o:a,_=g/h,v=(h-p)/2*_+(s-g/2),y=(h-m)/2*_+(c-g/2);this.scaleX=e=>(e-l)*_+v,this.scaleY=e=>(e-d)*_+y;for(let n=0;n<t;n++)K(e,n)||(this.data.pointPositions[n*2]=this.scaleX(e[n*2]),this.data.pointPositions[n*2+1]=this.scaleY(e[n*2+1]))}writeIndexBuffer(e,t){return!e||e.destroyed||e.byteLength!==t.byteLength?(e&&!e.destroyed&&e.destroy(),this.device.createBuffer({data:t,usage:u.INDEX|u.COPY_DST})):(e.write(t),e)}getDrawUniforms(){let{data:e,config:t,store:n}=this;return{vertex:{ratio:t.pixelRatio,transformationMatrix:n.transformationMatrix4x4,pointsTextureSize:n.pointsTextureSize??0,sizeScale:t.pointSizeScale,worldOrigin:n.worldOrigin,screenSize:Z(n.screenSize,[0,0]),greyoutColor:Q(n.greyoutPointColor,[-1,-1,-1,-1]),backgroundColor:Q(n.backgroundColor,[0,0,0,1]),scalePointsOnZoom:+!!t.scalePointsOnZoom,maxPointSize:n.maxPointSize,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,hasImages:+(this.imageCount>0),imageCount:this.imageCount,imageAtlasCoordsTextureSize:this.imageAtlasCoordsTextureSize??0,transitionProgress:this.transitionProgress,animateColors:+!!this.shouldAnimatePointColors,animateSizes:+!!this.shouldAnimatePointSizes,animatePositions:+!!this.shouldAnimatePointPositions,pointDefaultColor:Q(e.defaultRgba,[0,0,0,1]),pointDefaultSize:t.pointDefaultSize,pointsNumber:e.pointsNumber??0,...this.getStrokeUniforms(),...this.getRingUniforms(),animateStrokeColors:+!!this.shouldAnimateStrokeColors,animateStrokeWidths:+!!this.shouldAnimateStrokeWidths},fragment:{greyoutOpacity:t.pointGreyoutOpacity??-1,pointOpacity:t.pointOpacity,isDarkenGreyout:n.isDarkenGreyout??!1?1:0,backgroundColor:Q(n.backgroundColor,[0,0,0,1]),outlineWidth:.9,renderMode:0}}}getDrawTextureBindings(){return{positionsTexture:this.currentPositionTexture,pointStatus:this.pointStatusTexture,exitTexture:this.exitTexture,imageAtlasTexture:this.imageAtlasTexture,imageAtlasCoords:this.imageAtlasCoordsTexture}}getDrawCommandAttributes(){return{...this.drawPointIndices&&{pointIndices:this.drawPointIndices},...this.sourceSizeBuffer&&{sourceSize:this.sourceSizeBuffer},...this.targetSizeBuffer&&{targetSize:this.targetSizeBuffer},...this.sourceColorBuffer&&{sourceColor:this.sourceColorBuffer},...this.targetColorBuffer&&{targetColor:this.targetColorBuffer},...this.shapeBuffer&&{shape:this.shapeBuffer},...this.imageIndicesBuffer&&{imageIndex:this.imageIndicesBuffer},...this.imageSizesBuffer&&{imageSize:this.imageSizesBuffer},...this.sourceStrokeColorBuffer&&{sourceStrokeColor:this.sourceStrokeColorBuffer},...this.targetStrokeColorBuffer&&{targetStrokeColor:this.targetStrokeColorBuffer},...this.sourceStrokeWidthBuffer&&{sourceStrokeWidth:this.sourceStrokeWidthBuffer},...this.targetStrokeWidthBuffer&&{targetStrokeWidth:this.targetStrokeWidthBuffer},...this.ringColorBuffer&&{pointRingColor:this.ringColorBuffer},...this.renderRankBuffer&&{renderRank:this.renderRankBuffer}}}},b_=class{constructor(e){this.isDestroyed=!1,this.gatheredVersion=-1,this.cachedVersion=-1,this.cachedPointList=-1,this.issuedVersion=-1,this.issuedPointList=-1,this.isReadbackWanted=!1,this.lastReadStep=-1,this.indices=[...e]}get hasPendingReadback(){return this.readback?.inFlight??!1}get isReadbackPending(){return this.readback?.isPending??!1}cancelReadback(){var e;(e=this.readback)!=null&&e.inFlight&&(this.readback.cancel(),this.issuedVersion=-1)}positions(e){var t;let{host:n}=this;if(!n||!this.indices.length)return new Map;this.resolveReadback();let r=n.positionVersion,i=n.pointListVersion,a=n.stepVersion,o=a-this.lastReadStep>xm;return this.lastReadStep=a,this.cached&&this.cachedVersion===r&&this.cachedPointList===i?this.cached:e!=null&&e.nonBlocking&&this.cached&&!o?(this.cachedPointList!==i&&this.dropGonePoints(),this.isReadbackWanted=!0,this.issuedVersion!==r&&!(n.requestTick?.call(n)??!1)&&this.requestReadback(),this.cached):!this.positionsFbo||this.positionsFbo.destroyed?new Map:(this.isReadbackWanted=!1,(t=this.readback)==null||t.cancel(),this.gather(),this.cached=this.buildMap(Om(n.device,this.positionsFbo)),this.cachedVersion=r,this.cachedPointList=i,this.issuedVersion=r,this.cached)}positionsArray(){let{host:e,indices:t}=this;if(!e||!t.length||!this.positionsFbo||this.positionsFbo.destroyed)return[];let n=Array(t.length*2);this.gather();let r=Om(e.device,this.positionsFbo);for(let i=0,a=t.length;i<a;i+=1){let a=t[i],o=!e.data.isPointIndex(a)||e.data.pointPositions!==void 0&&K(e.data.pointPositions,a);n[i*2]=o?NaN:r[i*4],n[i*2+1]=o?NaN:r[i*4+1]}return n}setIndices(e){var t;this.indices=[...e],this.cached=void 0,this.cachedVersion=-1,this.issuedVersion=-1,this.isReadbackWanted=!1,(t=this.readback)==null||t.destroy(),this.readback=void 0,this.allocate()}destroy(){if(this.isDestroyed)return;this.isDestroyed=!0;let{host:e}=this;this.release(),e?.removeTracker(this)}attach(e){return!this.isDestroyed&&(this.host=e,this.allocate(),!0)}release(){var e;(e=this.readback)==null||e.destroy(),this.readback=void 0,this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=void 0,this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=void 0,this.cached=void 0,this.host=void 0}gather(){let{host:e}=this;!e||!this.indices.length||this.gatheredVersion!==e.positionVersion&&(!this.indicesTexture||this.indicesTexture.destroyed||!this.positionsFbo||this.positionsFbo.destroyed||e.gatherTrackedPositions(this.indicesTexture,this.positionsFbo)&&(this.gatheredVersion=e.positionVersion))}requestReadback(){let{host:e}=this;if(!e||!this.isReadbackWanted||!this.indices.length)return;let t=e.positionVersion;if(this.issuedVersion===t||!this.positionsFbo||this.positionsFbo.destroyed)return;let n=e.device.gl,r=this.positionsFbo.handle;if(!n||!r)return;this.gather();let{width:i,height:a}=this.positionsFbo;this.readback||=new sh(n,i*a*4),this.readback.issue(r,0,0,i,a)&&(this.issuedVersion=t,this.issuedPointList=e.pointListVersion,this.isReadbackWanted=!1)}resolveReadback(){var e;let{host:t}=this;if(!t||!((e=this.readback)!=null&&e.inFlight))return;if(this.issuedPointList!==t.pointListVersion){this.readback.cancel(),this.issuedVersion=-1,this.isReadbackWanted=!0;return}let n=this.readback.poll();n?(this.cached=this.buildMap(n),this.cachedVersion=this.issuedVersion,this.cachedPointList=this.issuedPointList):this.readback.inFlight||(this.issuedVersion=-1)}allocate(){let{host:e,indices:t}=this;if(!e||!t.length)return;let n=Math.ceil(Math.sqrt(t.length)),r=new Float32Array(n*n*4).fill(-1);for(let[e,n]of t.entries())r[e*4]=n;(!this.indicesTexture||this.indicesTexture.destroyed||this.indicesTexture.width!==n)&&(this.indicesTexture&&!this.indicesTexture.destroyed&&this.indicesTexture.destroy(),this.indicesTexture=e.device.createTexture({width:n,height:n,format:`rgba32float`})),this.indicesTexture.copyImageData({data:r,bytesPerRow:X(`rgba32float`,n),mipLevel:0,x:0,y:0}),(!this.positionsFbo||this.positionsFbo.destroyed||this.positionsFbo.width!==n)&&(this.positionsFbo&&!this.positionsFbo.destroyed&&this.positionsFbo.destroy(),this.positionsFbo=e.device.createFramebuffer({width:n,height:n,colorAttachments:[`rgba32float`]})),this.gatheredVersion=-1,this.gather()}dropGonePoints(){let{host:e,cached:t}=this;if(!e||!t)return;let n=new Map;for(let[r,i]of t)e.data.isPointIndex(r)&&(e.data.pointPositions&&K(e.data.pointPositions,r)||n.set(r,i));this.cached=n,this.cachedPointList=e.pointListVersion}buildMap(e){let{host:t,indices:n}=this,r=new Map;if(!t)return r;for(let i=0,a=n.length;i<a;i+=1){let a=n[i],o=e[i*4],s=e[i*4+1];o===void 0||s===void 0||t.data.isPointIndex(a)&&(t.data.pointPositions&&K(t.data.pointPositions,a)||r.set(a,[o,s]))}return r}},x_=class{constructor(e,t,n){if(this.isReady=!1,this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,this.isForceCollisionReady=!1,this._isDestroyed=!1,n?this.config=n:(this.config=qm(),e&&Zm(this.config,e)),this.store=new wm,this.store.adjustSpaceSize(this.config.spaceSize),this.data=new Rm(this.config),t)this.deviceInitPromise=t,this.shouldDestroyDevice=!1;else{let e=document.createElement(`canvas`);this.deviceInitPromise=this.createDevice(e),this.shouldDestroyDevice=!0}let r=this.deviceInitPromise.then(e=>{var t;return this._isDestroyed?(this.shouldDestroyDevice&&((t=e.canvasContext)==null||t.destroy(),e.destroy()),e):(this._device=e,this.store.setWebGLMaxTextureSize(e.limits.maxTextureDimension2D),this.store.maxPointSize=jm(e,this.config.pixelRatio),this.store.isSimulationRunning=this.config.enableSimulation,this.points=new y_(e,this.config,this.store,this.data),this.points.withHostState=e=>this.withExternalDeviceState(e),this.config.enableSimulation&&this.ensureSimulationModules(),this.clusters=new Vg(e,this.config,this.store,this.data,this.points),this.config.randomSeed!==void 0&&this.store.addRandomSeed(this.config.randomSeed),this.isReady=!0,e)}).catch(e=>{throw this._device=void 0,this.isReady=!1,console.error(`Device initialization failed:`,e),e});this.ready=r.then(()=>{})}get device(){return this._device}get ownsDevice(){return this.shouldDestroyDevice}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return!this._isDestroyed&&this.store.isSimulationRunning}get hasPendingCentroidReadback(){return this.clusters?.hasPendingCentroidReadback??!1}get hasPendingOccupancyReadback(){return this.forceManyBody?.hasPendingOccupancyReadback??!1}get isReadbackPending(){return(this.points?.isReadbackPending??!1)||(this.clusters?.isCentroidReadbackPending??!1)||(this.forceManyBody?.isOccupancyReadbackPending??!1)}restartOccupancyMeasurement(){var e;(e=this.forceManyBody)==null||e.restartOccupancyMeasurement()}cancelPendingReadbacks(){var e,t,n;(e=this.points)==null||e.cancelPendingReadbacks(),(t=this.clusters)==null||t.cancelCentroidReadback(),(n=this.forceManyBody)==null||n.cancelOccupancyReadback()}setConfig(e){var t;if(this._isDestroyed||(Xm(e),this.ensureDevice(()=>this.setConfig(e))))return;let n={...this.config};Zm(this.config,e,!0),this.applyEnableSimulationConfigChange(n),n.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.restartOccupancyMeasurement(),n.pointDefaultSize!==this.config.pointDefaultSize&&(this.data.updatePointSize(),(t=this.points)==null||t.updateSize()),(n.simulationCollisionRadius!==this.config.simulationCollisionRadius||n.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&n.pointDefaultSize!==this.config.pointDefaultSize)&&(this.isForceCollisionReady=!1),n.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.update(this.store.isSimulationRunning?this.store.alpha:0))}setPointPositions(e,t){this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,t))||(this.data.inputPointPositions=e,this.points&&(this.points.shouldSkipRescale=t),this.isPointPositionsUpdateNeeded=!0,this.isPointSizeUpdateNeeded=!0,this.isPointClusterUpdateNeeded=!0,this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0)}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.data.inputPointSizes=e,this.isPointSizeUpdateNeeded=!0)}setLinks(e){this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.data.inputLinks=e,this.isForceLinkUpdateNeeded=!0)}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||(this.data.inputLinkStrength=e,this.isForceLinkUpdateNeeded=!0)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||(this.data.inputPointClusters=e,this.isPointClusterUpdateNeeded=!0)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||(this.data.inputClusterPositions=e,this.isPointClusterUpdateNeeded=!0)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||(this.data.inputClusterStrength=e,this.isPointClusterUpdateNeeded=!0)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||(this.data.inputPointAttractors=e,this.isForceAttractorUpdateNeeded=!0)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||(this.data.inputPointAttractorStrength=e,this.isForceAttractorUpdateNeeded=!0)}setPinnedPoints(e){var t;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e)))return;let n=e?.filter(e=>Number.isInteger(e)&&e>=0),r=n&&n.length>0?[...new Set(n)]:void 0;this.data.inputPinnedPoints=r,(t=this.points)==null||t.updatePinnedStatus()}setPinnedPoint(e,t){var n;if(this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,t))||!Number.isInteger(e)||e<0)return;let r=new Set(this.data.inputPinnedPoints);t?r.add(e):r.delete(e),this.data.inputPinnedPoints=r.size>0?[...r]:void 0,(n=this.points)==null||n.setPointPinnedStatus(e,t)}isPointPinned(e){return this._isDestroyed?!1:this.data.inputPinnedPoints?.includes(e)??!1}setPointPosition(e,t,n){this.setPointPositionsByIndices([e],[t,n])}setPointPositionsByIndices(e,t){if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,t)))return;if(e.length*2!==t.length){console.warn(`setPointPositionsByIndices: expected ${e.length*2} coordinates for ${e.length} indices, got ${t.length}. Call ignored.`);return}let n=this.points;n&&this.withExternalDeviceState(()=>{n.setPointPositionsByIndices(e,t),n.gatherTrackers()})}applyData(e){this._isDestroyed||this.ensureDevice(()=>this.applyData(e))||this.update(e)}start(e=1){var t,n;if(this._isDestroyed||this.ensureDevice(()=>this.start(e))||!this.config.enableSimulation||!this.data.pointsNumber)return;let r=this.store.isSimulationRunning;this.store.isSimulationRunning=!0,this.store.simulationProgress=0,this.store.alpha=e,r||(n=(t=this.config).onSimulationStart)==null||n.call(t)}stop(){var e,t;if(this._isDestroyed||this.ensureDevice(()=>this.stop()))return;let n=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.simulationProgress=0,this.store.alpha=0,n&&((t=(e=this.config).onSimulationEnd)==null||t.call(e))}pause(){var e,t;this._isDestroyed||this.ensureDevice(()=>this.pause())||this.store.isSimulationRunning&&(this.store.isSimulationRunning=!1,(t=(e=this.config).onSimulationPause)==null||t.call(e))}unpause(){var e,t;this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.store.isSimulationRunning=!0,(t=(e=this.config).onSimulationUnpause)==null||t.call(e)))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),this.store.alpha<gm&&this.store.isSimulationRunning&&this.end())}getPointPositions(){return Array.from(this.getPointPositionsArray())}getPointPositionsArray(e){if(this._isDestroyed||!this._device||!this.points||this.data.pointsNumber===void 0||!this.points.currentPositionFbo)return new Float32Array;let t=Om(this._device,this.points.currentPositionFbo);return this.composePointPositions(t,e)}async getPointPositionsAsync(e){if(this._isDestroyed||!this._device||!this.points||this.data.pointsNumber===void 0)return new Float32Array;let t=await this.points.readPositionPixelsAsync();return!t||this._isDestroyed?new Float32Array:this.composePointPositions(t,e)}getPointPositionTexture(){if(this._isDestroyed||!this.points)return;let e=this.points.currentPositionTexture;if(e&&!e.destroyed&&this.store.pointsTextureSize)return{texture:e,pointCount:this.data.pointsNumber??0,textureSize:this.store.pointsTextureSize,version:this.points.positionVersion}}trackPoints(e){let t=new b_(e);if(this._isDestroyed)return t;let n=()=>this.points?.addTracker(t);return this.isReady?n():this.ensureDevice(n),t}getClusterPositions(e){if(this._isDestroyed||!this._device||!this.clusters||this.data.pointClusters===void 0||this.clusters.clusterCount===void 0)return[];let t=this.clusters;return this.withExternalDeviceState(()=>{var n;e!=null&&e.nonBlocking&&t.resolveCentroidReadback();let r=t.getCentroidPositions(e?.nonBlocking);return e!=null&&e.nonBlocking&&t.needsCentroidReadback&&!(((n=this.points)?.requestTick)?.call(n)??!1)&&t.requestCentroidReadback(),r})}collectReadbacks(e){var t,n,r,i,a;(t=this.points)==null||t.resolveTrackedPositionsReadback(),(n=this.points)==null||n.resolveSampledReadback(),(r=this.clusters)==null||r.resolveCentroidReadback(),e===void 0?(i=this.forceManyBody)==null||i.cancelOccupancyReadback():(a=this.forceManyBody)==null||a.collectOccupancy(e)}issueReadbacks(){var e,t,n,r;(e=this.points)==null||e.requestTrackedPositionsReadback(),(t=this.points)==null||t.requestSampledReadback(),(n=this.clusters)==null||n.requestCentroidReadback(),(r=this.forceManyBody)==null||r.issueOccupancy()}destroy(){var e,t,n,r;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,(e=this.points)==null||e.destroy(),(t=this.clusters)==null||t.destroy(),this.destroySimulationModules(),(n=this.forceMouse)==null||n.destroy(),this.forceMouse=void 0,this._device&&this.shouldDestroyDevice&&(this._device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this._device.submit(),(r=this._device.canvasContext)==null||r.destroy(),this._device.destroy()))}updateTextureSizes(){this.store.pointsTextureSize=Math.ceil(Math.sqrt(this.data.pointsNumber??0)),this.store.linksTextureSize=Math.ceil(Math.sqrt(this.data.linksNumber??0))}applyDataUpdates(){var e,t,n,r,i,a;let o=this.isPointPositionsUpdateNeeded;return this.points?(this.config.enableSimulation&&this.points.ensureSimulationResources(),this.isPointPositionsUpdateNeeded&&this.points.updatePositions(),this.isPointSizeUpdateNeeded&&this.points.updateSize(),this.isForceManyBodyUpdateNeeded&&((e=this.forceManyBody)==null||e.create()),(this.isForceManyBodyUpdateNeeded||this.isPointSizeUpdateNeeded)&&(this.isForceCollisionReady=!1),this.isForceLinkUpdateNeeded&&((t=this.forceLinkIncoming)==null||t.create(Yh.INCOMING),(n=this.forceLinkOutgoing)==null||n.create(Yh.OUTGOING)),this.isForceCenterUpdateNeeded&&((r=this.forceCenter)==null||r.create()),this.isForceAttractorUpdateNeeded&&(this.data.updateAttractors(),(i=this.forceAttractor)==null||i.create()),this.isPointClusterUpdateNeeded&&((a=this.clusters)==null||a.create()),this.isPointPositionsUpdateNeeded=!1,this.isPointSizeUpdateNeeded=!1,this.isForceManyBodyUpdateNeeded=!1,this.isForceLinkUpdateNeeded=!1,this.isForceCenterUpdateNeeded=!1,this.isForceAttractorUpdateNeeded=!1,this.isPointClusterUpdateNeeded=!1,{positionsUpdated:o}):{positionsUpdated:!1}}initPrograms(){var e,t,n,r,i,a,o;this._isDestroyed||!this.points||!this.clusters||(this.points.initPrograms(),(e=this.forceGravity)==null||e.initPrograms(),(t=this.forceManyBody)==null||t.initPrograms(),(n=this.forceCenter)==null||n.initPrograms(),(r=this.forceLinkIncoming)==null||r.initPrograms(),(i=this.forceLinkOutgoing)==null||i.initPrograms(),(a=this.forceMouse)==null||a.initPrograms(),(o=this.forceAttractor)==null||o.initPrograms(),this.clusters.initPrograms())}runSimulationStep(e=!1,t){var n;return t!=null&&t.held||(n=this.forceManyBody)==null||n.cancelOccupancyReadback(),this.config.enableSimulation?this.withExternalDeviceState(()=>this.runStepPasses(e,t)):!1}end(){var e,t;this.store.isSimulationRunning=!1,this.store.simulationProgress=1,(t=(e=this.config).onSimulationEnd)==null||t.call(e)}withExternalDeviceState(e){let t=this._device;if(this.shouldDestroyDevice||!t)return e();let n=t.gl,r=n?C.get(n):void 0,i=r?.stateStack.length??0;try{return t.withParametersWebGL({blend:!1,depthTest:!1,depthMask:!0,scissorTest:!1,stencilTest:!1,cull:!1,colorMask:[!0,!0,!0,!0],nocatch:!0},e)}finally{if(r)for(;r.stateStack.length>i;)r.pop()}}ensureSimulationModules(){!this._device||!this.points||(this.forceGravity||=new qh(this._device,this.config,this.store,this.data,this.points),this.forceCenter||=new kh(this._device,this.config,this.store,this.data,this.points),this.forceManyBody||=new Fg(this._device,this.config,this.store,this.data,this.points),this.forceLinkIncoming||=new Xh(this._device,this.config,this.store,this.data,this.points),this.forceLinkOutgoing||=new Xh(this._device,this.config,this.store,this.data,this.points),this.forceMouse||=new Lg(this._device,this.config,this.store,this.data,this.points),this.forceCollision||=new Gh(this._device,this.config,this.store,this.data,this.points),this.forceAttractor||=new Th(this._device,this.config,this.store,this.data,this.points))}destroySimulationModules(){var e,t,n,r,i,a,o,s,c;(e=this.forceGravity)==null||e.destroy(),this.forceGravity=void 0,(t=this.forceCenter)==null||t.destroy(),this.forceCenter=void 0,(n=this.forceManyBody)==null||n.destroy(),this.forceManyBody=void 0,(r=this.forceLinkIncoming)==null||r.destroy(),this.forceLinkIncoming=void 0,(i=this.forceLinkOutgoing)==null||i.destroy(),this.forceLinkOutgoing=void 0,(a=this.forceMouse)==null||a.destroy(),this.forceMouse=void 0,(o=this.forceCollision)==null||o.destroy(),this.forceCollision=void 0,(s=this.forceAttractor)==null||s.destroy(),this.forceAttractor=void 0,this.isForceCollisionReady=!1,(c=this.points)==null||c.destroySimulationResources()}markForcesDirty(){this.isForceManyBodyUpdateNeeded=!0,this.isForceLinkUpdateNeeded=!0,this.isForceCenterUpdateNeeded=!0,this.isForceAttractorUpdateNeeded=!0}invalidateCollisionResources(){this.isForceCollisionReady=!1}runStepPasses(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,ee,C,w,T,E,te,D,ne,re,ie,ae;let{config:{simulationGravity:oe,simulationCenter:se,simulationCollision:ce},store:{isSimulationRunning:le}}=this;t!=null&&t.applyMouseRepulsion&&((n=this.points)==null||n.swapFbo(),(r=this.forceMouse)==null||r.run(),(i=this.points)==null||i.updatePosition());let ue=e||le&&!(t!=null&&t.blockedByInteraction);if(ue){ce&&!this.isForceCollisionReady&&((a=this.forceCollision)==null||a.create(),(o=this.forceCollision)==null||o.initPrograms(),this.isForceCollisionReady=!0);let e=ce?this.forceCollision?.resolvedSizeTexture:void 0;if(oe&&((s=this.points)==null||s.swapFbo(),(c=this.forceGravity)==null||c.run(),(l=this.points)==null||l.updatePosition()),se&&((u=this.points)==null||u.swapFbo(),(d=this.forceCenter)==null||d.run(),(f=this.points)==null||f.updatePosition()),(p=this.points)==null||p.swapFbo(),(m=this.forceManyBody)==null||m.run(t?.held===!0),(h=this.points)==null||h.updatePosition(),this.store.linksTextureSize&&((g=this.points)==null||g.swapFbo(),(_=this.forceLinkIncoming)==null||_.run(e),(v=this.points)==null||v.updatePosition(),(y=this.points)==null||y.swapFbo(),(b=this.forceLinkOutgoing)==null||b.run(e),(x=this.points)==null||x.updatePosition()),(this.data.pointClusters||this.data.clusterPositions)&&((S=this.points)==null||S.swapFbo(),(ee=this.clusters)==null||ee.run(),(C=this.points)==null||C.updatePosition()),(w=this.forceAttractor)!=null&&w.isActive&&((T=this.points)==null||T.swapFbo(),this.forceAttractor.run(),(E=this.points)==null||E.updatePosition()),ce){let e=this.config.simulationCollisionIterations,t=Number.isFinite(e)?Math.max(1,Math.floor(e)):1;for(let e=0;e<t;e++)(te=this.points)==null||te.swapFbo(),(D=this.forceCollision)==null||D.run(),(ne=this.points)==null||ne.updatePosition(1)}this.store.alpha+=this.store.addAlpha(this.config.simulationDecay),t!=null&&t.applyMouseRepulsion&&(this.store.alpha=Math.max(this.store.alpha,.1)),this.store.simulationProgress=Math.sqrt(Math.min(1,gm/this.store.alpha)),this.points&&(this.points.stepVersion+=1),(ie=(re=this.config).onSimulationTick)==null||ie.call(re,this.store.alpha,this.store.hoveredPoint?.index,this.store.hoveredPoint?.position)}return(ae=this.points)==null||ae.gatherTrackers(),ue}applyEnableSimulationConfigChange(e){var t,n,r,i;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.ensureSimulationModules(),this.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,(n=(t=this.config).onSimulationStart)==null||n.call(t);return}let a=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,a&&((i=(r=this.config).onSimulationEnd)==null||i.call(r)),this.destroySimulationModules()}update(e=this.store.alpha){this.data.update(),this.updateTextureSizes(),this.applyDataUpdates(),this.initPrograms(),this.store.alpha=e}ensureDevice(e){return!this.isReady&&(this.ready.then(()=>{this._isDestroyed||e()}).catch(e=>{console.error(`Device initialization failed`,e)}),!0)}async createDevice(e){return await se.createDevice({type:`webgl`,adapters:[Ge],webgl:{antialias:!1},createCanvasContext:{canvas:e,useDevicePixels:this.config.pixelRatio,autoResize:!0,width:void 0,height:void 0}})}composePointPositions(e,t){let n=this.data.pointsNumber??0,r=t&&t.length>=n*2?t:new Float32Array(n*2);for(let t=0;t<n;t+=1)this.data.pointPositions&&K(this.data.pointPositions,t)?(r[t*2]=NaN,r[t*2+1]=NaN):(r[t*2]=e[t*4+0],r[t*2+1]=e[t*4+1]);return r}},S_=500,C_=10,w_=class{constructor(e,t,n){this.config=qm(),this.isReady=!1,this.requestAnimationFrameId=0,this.readbackWaitTimeoutId=0,this.readbackWaitStartedAt=0,this._shouldSyncScreenSize=!1,this.isRightClickMouse=!1,this._longPressStartX=0,this._longPressStartY=0,this._shouldSuppressNextClick=!1,this._instanceId=km(),this._findHoveredItemExecutionCount=0,this._isPointerOnCanvas=!1,this._lastMouseX=0,this._lastMouseY=0,this._lastCheckedMouseX=0,this._lastCheckedMouseY=0,this._shouldForceHoverDetection=!1,this._lastPickingMatrix=[],this._isFirstRenderAfterInit=!0,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointRingColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointShapeUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkArrowUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this._isDestroyed=!1,t&&Zm(this.config,t),this._isHeadless=!e,this.simulation=new x_(void 0,n,this.config),this.store=this.simulation.store,this.graph=this.simulation.data,this.zoomInstance=new Sh(this.store,this.config),this.transition=new Vm(this.config),this.dragInstance=new Ch(this.store,this.config,this.transition);let r=this.simulation.ready.then(async()=>{let t=this.simulation.device;if(!this._isDestroyed&&t){if(this.device=t,!this._isHeadless){let r=this.validateDevice(t);n&&r.setProps({useDevicePixels:this.config.pixelRatio}),this.store.div=e;let i=r.canvas;if(i.parentNode!==this.store.div&&(i.parentNode&&i.parentNode.removeChild(i),this.store.div.appendChild(i)),this.addAttribution(),i.style.width=`100%`,i.style.height=`100%`,this.canvas=i,this.updateCanvasTouchAction(),await Promise.race([r.initialized,new Promise(e=>{setTimeout(e,500)})]),this._isDestroyed)return;typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(()=>{this._shouldSyncScreenSize=!0,this.requestRender()}),this.resizeObserver.observe(this.canvas))}this._isHeadless||this.initInteractions(),this.points=this.simulation.points,this.points&&(this.points.transition=this.transition),this.points&&(this.points.requestTick=()=>this._isHeadless||!this.config.enableRenderLoop?!1:(this.requestRender(),!0)),this.lines=new xh(t,this.config,this.store,this.graph,this.points),this.store.backgroundColor=Em(this.config.backgroundColor),this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),this.config.focusedPointIndex!==void 0&&this.store.setFocusedPoint(this.config.focusedPointIndex),this.store.setGreyoutPointColor(this.config.pointGreyoutColor),this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),this.store.setHoveredLinkColor(this.config.hoveredLinkColor),this.store.updateLinkHoveringEnabled(this.config),!this._isHeadless&&this.config.showFPSMonitor&&(this.fpsMonitor=new $m(this.canvas,this.store.div)),this.isReady=!0,this.setZoomLevel(this.config.initialZoomLevel??1)}}).catch(e=>{throw this.device=void 0,this.isReady=!1,console.error(`Device initialization failed:`,e),e});this.ready=r.then(()=>{})}get progress(){return this._isDestroyed?0:this.store.simulationProgress}get isSimulationRunning(){return!this._isDestroyed&&this.store.isSimulationRunning}get maxPointSize(){return this._isDestroyed?0:this.store.maxPointSize}setConfig(e){if(this._isDestroyed||(Xm(e),this.ensureDevice(()=>this.setConfig(e))))return;let t={...this.config};Jm(this.config),Zm(this.config,e),this.preserveInitOnlyFields(t),this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateStateFromConfig(t)}setConfigPartial(e){if(this._isDestroyed||(Xm(e),this.ensureDevice(()=>this.setConfigPartial(e))))return;let t={...this.config};Zm(this.config,e,!0),this.preserveInitOnlyFields(t),`linkDefaultColor`in e&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),this.updateStateFromConfig(t)}setPointPositions(e,t){if(this._isDestroyed||this.ensureDevice(()=>this.setPointPositions(e,t)))return;this.simulation.setPointPositions(e,t);let n=this.points?.currentPositionTexture;n&&!n.destroyed&&this.transition.queue(q.Positions),this.isLinksUpdateNeeded=!0,this.isPointColorUpdateNeeded=!0,this.isPointStrokeColorUpdateNeeded=!0,this.isPointStrokeWidthUpdateNeeded=!0,this.isPointShapeUpdateNeeded=!0,this.isPointImageIndicesUpdateNeeded=!0,this.isPointImageSizesUpdateNeeded=!0}setPointColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointColors(e))||(this.graph.inputPointColors=e,this.isPointColorUpdateNeeded=!0,this.transition.queue(q.PointColors))}getPointColors(){if(this._isDestroyed||this.graph.pointColors===void 0||this.graph.pointsNumber===void 0)return new Float32Array;let e=new Float32Array(this.graph.pointsNumber*4);for(let t=0;t<this.graph.pointsNumber;t++)for(let n=0;n<4;n++)e[t*4+n]=this.graph.getResolvedPointColorChannel(t,n);return e}setPointSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointSizes(e))||(this.simulation.setPointSizes(e),this.isPointImageSizesUpdateNeeded=!0,this.transition.queue(q.PointSizes))}setPointRingColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRingColors(e))||(this.graph.inputPointRingColors=e,this.isPointRingColorUpdateNeeded=!0)}setPointStrokeColors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeColors(e))||(this.graph.inputPointStrokeColors=e,this.isPointStrokeColorUpdateNeeded=!0,this.graph.hasPointStroke&&this.transition.queue(q.PointStrokeColors))}setPointStrokeWidths(e){if(this._isDestroyed||this.ensureDevice(()=>this.setPointStrokeWidths(e)))return;let t=this.graph.hasPointStroke;this.graph.inputPointStrokeWidths=e,this.graph.hasPositiveStrokeWidth=e.some(e=>e>0),this.isPointStrokeWidthUpdateNeeded=!0,(t||this.graph.hasPointStroke)&&this.transition.queue(q.PointStrokeWidths)}setPointShapes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointShapes(e))||(this.graph.inputPointShapes=e,this.isPointShapeUpdateNeeded=!0)}setImageData(e){if(this._isDestroyed||this.ensureDevice(()=>this.setImageData(e)))return;let t=this.graph.inputImageData;this.graph.inputImageData=e,this.points?.createAtlas()===!1&&(this.graph.inputImageData=t),this.requestRender()}setPointImageIndices(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageIndices(e))||(this.graph.inputPointImageIndices=e,this.isPointImageIndicesUpdateNeeded=!0)}setPointImageSizes(e){this._isDestroyed||this.ensureDevice(()=>this.setPointImageSizes(e))||(this.graph.inputPointImageSizes=e,this.isPointImageSizesUpdateNeeded=!0)}setPointRenderOrder(e){this._isDestroyed||this.ensureDevice(()=>this.setPointRenderOrder(e))||(this.graph.inputPointRenderOrder=e??void 0)}getPointSizes(){if(this._isDestroyed||this.graph.pointSizes===void 0||this.graph.pointsNumber===void 0)return new Float32Array;let e=new Float32Array(this.graph.pointsNumber);for(let t=0;t<this.graph.pointsNumber;t++)e[t]=this.graph.getResolvedPointSize(t);return e}setLinks(e){this._isDestroyed||this.ensureDevice(()=>this.setLinks(e))||(this.simulation.setLinks(e),this.isLinksUpdateNeeded=!0,this.isLinkColorUpdateNeeded=!0,this.isLinkWidthUpdateNeeded=!0,this.isLinkArrowUpdateNeeded=!0,this.isLinkStyleUpdateNeeded=!0)}setLinkColors(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkColors(e))||(this.graph.inputLinkColors=e,this.isLinkColorUpdateNeeded=!0,this.transition.queue(q.LinkColors))}getLinkColors(){if(this._isDestroyed)return new Float32Array;let e=this.graph.linkColors;if(!e)return new Float32Array;let t=new Float32Array(e.length);for(let n=0;n<e.length;n++)t[n]=this.graph.getResolvedLinkColorChannel(Math.floor(n/4),n%4);return t}setLinkWidths(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkWidths(e))||(this.graph.inputLinkWidths=e,this.isLinkWidthUpdateNeeded=!0,this.transition.queue(q.LinkWidths))}getLinkWidths(){if(this._isDestroyed)return new Float32Array;let e=this.graph.linkWidths;return e?Float32Array.from(e,(e,t)=>this.graph.getResolvedLinkWidth(t)):new Float32Array}getLinkWidthByIndex(e){if(!(this._isDestroyed||this.graph.linkWidths?.[e]===void 0))return this.lines&&this.transition.isActiveFor(q.LinkWidths)?this.lines.getAnimatedWidth(e,this.transition.progress):this.graph.getResolvedLinkWidth(e)}setLinkArrows(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkArrows(e))||(this.graph.linkArrowsBoolean=e,this.isLinkArrowUpdateNeeded=!0)}setLinkStyles(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStyles(e))||(this.graph.inputLinkStyles=e,this.isLinkStyleUpdateNeeded=!0)}getLinkStyles(){return this._isDestroyed?new Float32Array:this.graph.linkStyles??new Float32Array}setLinkStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setLinkStrength(e))||this.simulation.setLinkStrength(e)}setPointClusters(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusters(e))||this.simulation.setPointClusters(e)}setClusterPositions(e){this._isDestroyed||this.ensureDevice(()=>this.setClusterPositions(e))||this.simulation.setClusterPositions(e)}setPointClusterStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointClusterStrength(e))||this.simulation.setPointClusterStrength(e)}setPointAttractors(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractors(e))||this.simulation.setPointAttractors(e)}setPointAttractorStrength(e){this._isDestroyed||this.ensureDevice(()=>this.setPointAttractorStrength(e))||this.simulation.setPointAttractorStrength(e)}setPinnedPoints(e){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoints(e))||(this.simulation.setPinnedPoints(e),this.requestRender())}setPinnedPoint(e,t){this._isDestroyed||this.ensureDevice(()=>this.setPinnedPoint(e,t))||(this.simulation.setPinnedPoint(e,t),this.requestRender())}isPointPinned(e){return!this._isDestroyed&&this.simulation.isPointPinned(e)}setPointPosition(e,t,n){this.setPointPositionsByIndices([e],[t,n])}setPointPositionsByIndices(e,t){this._isDestroyed||this.ensureDevice(()=>this.setPointPositionsByIndices(e,t))||(this.simulation.setPointPositionsByIndices(e,t),this.markPickingBuffersStale(),this.requestRender())}render(e,t){var n,r,i,a,o,s;if(this._isDestroyed||this.ensureDevice(()=>this.render(e,t)))return;this.graph.updatePoints(),this.graph.updateLinks();let{fitViewOnInit:c,fitViewDelay:l,fitViewPadding:u,fitViewDuration:d,fitViewByPointsInRect:f,fitViewByPointIndices:p,initialZoomLevel:m}=this.config;if(!this.graph.pointsNumber&&!this.graph.linksNumber){this.graph.update(),(n=this.points)==null||n.updateRingColor(),(r=this.points)==null||r.resetSampledReadback(),(i=this.points)==null||i.releaseStatusState(),(a=this.lines)==null||a.releaseStatusState(),this.stopFrames(),this._isHeadless||(F(this.canvas).style(`cursor`,null),this.device&&(this.device.beginRenderPass({clearColor:this.store.backgroundColor,clearDepth:1,clearStencil:0}).end(),this.device.submit()));return}!this._isHeadless&&this._isFirstRenderAfterInit&&c&&m===void 0&&(this._fitViewOnInitTimeoutID=window.setTimeout(()=>{p?this.fitViewByPointIndices(p,d,u):f?this.setZoomTransformByPointPositions(new Float32Array(this.flatten(f)),d,void 0,u):this.fitView(d,u)},l)),this.transition.setDurationOverride(this._isHeadless?0:t),this.update(e,{animate:!0}),this.transition.isPendingFor(q.Positions)&&this.store.isSimulationRunning&&this.transition.duration>0&&!this._isFirstRenderAfterInit&&(this.store.isSimulationRunning=!1,(s=(o=this.config).onSimulationPause)==null||s.call(o));let h=this.points?.currentPositionTexture;this.transition.isPending&&(!h||h.destroyed)&&this.transition.abort(),this.transition.start(),this._shouldForceHoverDetection=!0,this.requestRender(),this._isFirstRenderAfterInit=!1}zoomToPointByIndex(e,t=700,n=3,r=!0,i=!0){if(this._isDestroyed||this.ensureDevice(()=>this.zoomToPointByIndex(e,t,n,r,i))||!this.device||!this.points||!this.canvasD3Selection)return;let a=this.graph.pointPositions;if(!a||K(a,e))return;let{store:{screenSize:o}}=this,s=Om(this.device,this.points.currentPositionFbo);if(e===void 0)return;let c=s[e*4+0],l=s[e*4+1];if(c===void 0||l===void 0)return;let u=this.zoomInstance.getDistanceToPoint([c,l]),d=r?n:Math.max(this.getZoomLevel(),n);if(u<Math.min(o[0],o[1]))this.setZoomTransformByPointPositions(new Float32Array([c,l]),t,d,void 0,i);else{this.zoomInstance.shouldEnableSimulationDuringZoomOverride=i;let e=this.zoomInstance.getTransform([c,l],d),n=this.zoomInstance.getMiddlePointTransform([c,l]);this.canvasD3Selection.transition().ease(ya).duration(t/2).call(this.zoomInstance.behavior.transform,n).transition().ease(ba).duration(t/2).call(this.zoomInstance.behavior.transform,e)}}zoom(e,t=0,n=!0){this._isDestroyed||this.setZoomLevel(e,t,n)}setZoomLevel(e,t=0,n=!0){this._isDestroyed||this.ensureDevice(()=>this.setZoomLevel(e,t,n))||this.canvasD3Selection&&(this.zoomInstance.shouldEnableSimulationDuringZoomOverride=n,t===0?this.canvasD3Selection.call(this.zoomInstance.behavior.scaleTo,e):this.canvasD3Selection.transition().duration(t).call(this.zoomInstance.behavior.scaleTo,e))}getZoomLevel(){return this._isDestroyed?0:this.zoomInstance.eventTransform.k}getPointPositions(){return this._isDestroyed?[]:this.simulation.getPointPositions()}getPointPositionsArray(e){return this._isDestroyed?new Float32Array:this.simulation.getPointPositionsArray(e)}async getPointPositionsAsync(e){return this._isDestroyed?new Float32Array:await this.simulation.getPointPositionsAsync(e)}getPointPositionTexture(){if(!this._isDestroyed)return this.simulation.getPointPositionTexture()}getClusterPositions(e){return this._isDestroyed?[]:this.simulation.getClusterPositions(e)}fitView(e=250,t=.1,n=!0){this._isDestroyed||this.ensureDevice(()=>this.fitView(e,t,n))||this.setZoomTransformByPointPositions(this.getFitViewPositions(),e,void 0,t,n)}fitViewByPointIndices(e,t=250,n=.1,r=!0){if(this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointIndices(e,t,n,r)))return;let i=this.getFitViewPositions(),a=new Float32Array(e.length*2);for(let[t,n]of e.entries())a[t*2]=i[n*2],a[t*2+1]=i[n*2+1];this.setZoomTransformByPointPositions(a,t,void 0,n,r)}fitViewByPointPositions(e,t=250,n=.1,r=!0){this._isDestroyed||this.ensureDevice(()=>this.fitViewByPointPositions(e,t,n,r))||this.setZoomTransformByPointPositions(new Float32Array(e),t,void 0,n,r)}setZoomTransformByPointPositions(e,t=250,n,r=.1,i=!0){var a;if(this._isDestroyed||this.ensureDevice(()=>this.setZoomTransformByPointPositions(e,t,n,r,i)))return;this.zoomInstance.shouldEnableSimulationDuringZoomOverride=i,this.syncScreenSize();let o=this.zoomInstance.getTransform(e,n,r);(a=this.canvasD3Selection)==null||a.transition().ease(xa).duration(t).call(this.zoomInstance.behavior.transform,o)}findPointsInRect(e){if(this._isDestroyed||!this.isReady||!this.device||!this.points)return[];let[[t,n],[r,i]]=e,a=Math.min(t,r),o=Math.max(t,r),s=Math.min(n,i),c=Math.max(n,i),l=this.store.screenSize[1];return this.store.searchArea=[[a,l-c],[o,l-s]],this.points.findPointsInRect()?Am(Om(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}findPointsInPolygon(e){if(this._isDestroyed||!this.isReady||!this.device||!this.points)return[];if(e.length<3)return console.warn(`Polygon path requires at least 3 points to form a polygon.`),[];let t=this.store.screenSize[1],n=e.map(([e,n])=>[e,t-n]);return this.points.updatePolygonPath(n),this.points.findPointsInPolygon()?Am(Om(this.device,this.points.searchFbo),this.graph.pointsNumber):[]}getNeighboringPointIndices(e){return this._isDestroyed?[]:this.graph.getNeighboringPointIndices(e)}getConnectedLinkIndices(e){return this._isDestroyed?[]:this.graph.getConnectedLinkIndices(e)}getConnectedPointIndices(e){return this._isDestroyed?[]:this.graph.getConnectedPointIndices(e)}spaceToScreenPosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertSpaceToScreenPosition(e)}screenToSpacePosition(e){return this._isDestroyed?[0,0]:this.zoomInstance.convertScreenToSpacePosition(e)}spaceToScreenRadius(e){return this._isDestroyed?0:this.zoomInstance.convertSpaceToScreenRadius(e)}getPointRadiusByIndex(e){if(this._isDestroyed||this.graph.pointSizes===void 0&&this.graph.pointImageSizes===void 0||!this.graph.isPointIndex(e))return;let t=this.points&&this.transition.isActiveFor(q.PointSizes)?this.points.getAnimatedSize(e,this.transition.progress):void 0;return this.graph.getResolvedPointFootprint(e,t)}trackPointPositionsByIndices(e){if(this._isDestroyed)return;let t=e??[];this.tracker?this.tracker.setIndices(t):this.tracker=this.simulation.trackPoints(t)}getTrackedPointPositionsMap(e){return this._isDestroyed||!this.tracker?new Map:this.tracker.positions(e)}getTrackedPointPositionsArray(){return this._isDestroyed||!this.tracker?[]:this.tracker.positionsArray()}getSampledPointPositionsMap(e){let t=this.points;return this._isDestroyed||!t?new Map:this.simulation.withExternalDeviceState(()=>t.getSampledPointPositionsMap(e?.nonBlocking))}getSampledPoints(e){let t=this.points;return this._isDestroyed||!t?{indices:[],positions:[]}:this.simulation.withExternalDeviceState(()=>t.getSampledPoints(e?.nonBlocking))}getSampledLinkPositionsMap(){return this._isDestroyed||!this.lines?new Map:this.lines.getSampledLinkPositionsMap()}getSampledLinks(){return this._isDestroyed||!this.lines?{indices:[],positions:[],angles:[]}:this.lines.getSampledLinks()}getScaleX(){if(!this._isDestroyed&&this.points)return this.points.scaleX}getScaleY(){if(!this._isDestroyed&&this.points)return this.points.scaleY}start(e=1){this._isDestroyed||this.ensureDevice(()=>this.start(e))||this.config.enableSimulation&&this.graph.pointsNumber&&(this.transition.isActiveFor(q.Positions)&&this.transition.end(!0),this.simulation.start(e),this.requestRender())}stop(){this._isDestroyed||this.simulation.stop()}pause(){this._isDestroyed||this.ensureDevice(()=>this.pause())||this.simulation.pause()}unpause(){this._isDestroyed||this.ensureDevice(()=>this.unpause())||this.config.enableSimulation&&(this.store.isSimulationRunning||(this.transition.isActiveFor(q.Positions)&&this.transition.end(!0),this.simulation.unpause(),this.requestRender()))}step(){this._isDestroyed||this.ensureDevice(()=>this.step())||this.config.enableSimulation&&this.store.pointsTextureSize&&(this.runSimulationStep(!0),(this._isHeadless||!this.config.enableRenderLoop)&&this.store.alpha<gm&&this.store.isSimulationRunning&&this.end(),this.requestRender())}setViewTransform(e,t){var n;if(!this._isDestroyed&&!this.ensureDevice(()=>this.setViewTransform(e,t))){if(t){let[e,r]=t,[i,a]=this.store.screenSize;this.store.updateScreenSize(e,r),e===i&&r===a||(n=this.points)==null||n.updateSampledPointsGrid()}this.zoomInstance.applyEventTransform(Os.translate(e.x,e.y).scale(e.k)),this.markPickingBuffersStale(),this.requestRender()}}drawToRenderPass(e,t){var n,r,i,a;if(this._isDestroyed||!this.device||!this.store.pointsTextureSize)return;let o=(t?.links??!0)&&this.config.renderLinks!==!1&&!!this.store.linksTextureSize&&!!this.graph.linksNumber&&this.graph.linksNumber>0;if(t!=null&&t.picking){let{alpha:i,linkIndexOffset:a=0}=t.picking;o&&((n=this.lines)==null||n.drawPicking(e,i,a)),(t.points??!0)&&((r=this.points)==null||r.drawPicking(e,i))}else o&&((i=this.lines)==null||i.draw(e)),(t?.points??!0)&&((a=this.points)==null||a.draw(e))}setHostHoveredPoint(e){this._isDestroyed||(this.store.hostHoveredPointIndex=e,this.requestRender())}setHostHoveredLink(e){this._isDestroyed||(this.store.hostHoveredLinkIndex=e,this.requestRender())}renderOneFrame(){this._isDestroyed||this.ensureDevice(()=>this.renderOneFrame())||this._isHeadless||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.store.alpha<gm&&this.store.isSimulationRunning&&this.end(),this.renderFrame())}destroy(){var e,t,n,r,i;this._isDestroyed||(this._isDestroyed=!0,this.isReady=!1,this.transition.abort(),window.clearTimeout(this._fitViewOnInitTimeoutID),this.cancelLongPress(),this.stopFrames(),(e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=void 0,this.canvasD3Selection&&this.canvasD3Selection.on(`.cosmos`,null).on(`.drag`,null).on(`.zoom`,null),F(document).on(`.cosmos-${this._instanceId}`,null),(t=this.zoomInstance)!=null&&t.behavior&&this.zoomInstance.behavior.on(`start.detect`,null).on(`zoom.detect`,null).on(`end.detect`,null),(n=this.dragInstance)!=null&&n.behavior&&this.dragInstance.behavior.on(`start.detect`,null).on(`drag.detect`,null).on(`end.detect`,null),(r=this.fpsMonitor)==null||r.destroy(),(i=this.lines)==null||i.destroy(),this.simulation.destroy(),this.simulation.ownsDevice&&this.canvas&&this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),this.attributionDivElement&&this.attributionDivElement.parentNode&&this.attributionDivElement.parentNode.removeChild(this.attributionDivElement),this.canvasD3Selection=void 0,this.attributionDivElement=void 0)}create(){if(this._isDestroyed||this.ensureDevice(()=>this.create())||!this.points||!this.lines)return;let{positionsUpdated:e}=this.simulation.applyDataUpdates();e&&(this.lines.isLinkIndexBufferStale=!0),(this.isPointRingColorUpdateNeeded||e)&&this.points.updateRingColor(),this.isPointColorUpdateNeeded&&this.points.updateColor(),this.isPointStrokeColorUpdateNeeded&&this.points.updateStrokeColor(),this.isPointStrokeWidthUpdateNeeded&&this.points.updateStrokeWidth(),this.isPointShapeUpdateNeeded&&this.points.updateShape(),this.isPointImageIndicesUpdateNeeded&&this.points.updateImageIndices(),this.isPointImageSizesUpdateNeeded&&this.points.updateImageSizes(),this.points.updateRenderOrder(),this.isLinksUpdateNeeded&&this.lines.updatePointsBuffer(),this.isLinkColorUpdateNeeded&&this.lines.updateColor(),this.isLinkWidthUpdateNeeded&&this.lines.updateWidth(),this.isLinkArrowUpdateNeeded&&this.lines.updateArrow(),this.isLinkStyleUpdateNeeded&&this.lines.updateStyle(),this.isPointRingColorUpdateNeeded=!1,this.isPointColorUpdateNeeded=!1,this.isPointStrokeColorUpdateNeeded=!1,this.isPointStrokeWidthUpdateNeeded=!1,this.isPointShapeUpdateNeeded=!1,this.isPointImageIndicesUpdateNeeded=!1,this.isPointImageSizesUpdateNeeded=!1,this.isLinksUpdateNeeded=!1,this.isLinkColorUpdateNeeded=!1,this.isLinkWidthUpdateNeeded=!1,this.isLinkArrowUpdateNeeded=!1,this.isLinkStyleUpdateNeeded=!1,this.requestRender()}flatten(e){return e.flat()}pair(e){let t=Math.floor(e.length/2),n=Array(t);for(let r=0;r<t;r++)n[r]=[e[r*2],e[r*2+1]];return n}preserveInitOnlyFields(e){this.config.initialZoomLevel=e.initialZoomLevel,this.config.randomSeed=e.randomSeed,this.config.attribution=e.attribution}getFitViewPositions(){return this.transition.isActive&&this.transition.isActiveFor(q.Positions)&&this.graph.pointPositions&&this.graph.pointPositions?new Float32Array(this.graph.pointPositions):new Float32Array(this.getPointPositions())}updateStateFromConfig(e){var t,n,r,i,a,o,s,c,l,u,d,f,p,m,h;this.applyEnableSimulationConfigChange(e),e.simulationRepulsionSamples!==this.config.simulationRepulsionSamples&&this.simulation.restartOccupancyMeasurement(),e.pointDefaultColor!==this.config.pointDefaultColor&&(this.graph.updatePointColor(),(t=this.points)==null||t.updateColor()),e.pointDefaultSize!==this.config.pointDefaultSize&&(this.graph.updatePointSize(),(n=this.points)==null||n.updateSize(),this.graph.updatePointImageSizes(),(r=this.points)==null||r.updateImageSizes()),e.pointDefaultShape!==this.config.pointDefaultShape&&(this.graph.updatePointShape(),(i=this.points)==null||i.updateShape()),e.linkDefaultColor!==this.config.linkDefaultColor&&(this.graph.invalidateLinkDefaultColor(),this.lines&&(this.lines.isLinkIndexBufferStale=!0)),e.linkDefaultWidth!==this.config.linkDefaultWidth&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),e.linkDefaultArrows!==this.config.linkDefaultArrows&&(this.graph.updateArrows(),(a=this.lines)==null||a.updateArrow()),e.linkDefaultStyle!==this.config.linkDefaultStyle&&(this.graph.updateLinkStyles(),(o=this.lines)==null||o.updateStyle()),e.linkColorInterpolateFromEndpoints!==this.config.linkColorInterpolateFromEndpoints&&((s=this.points)==null||s.updateColor()),e.linkBlending!==this.config.linkBlending&&((c=this.lines)==null||c.updateLinkBlending()),e.curvedLinkSegments===this.config.curvedLinkSegments&&e.curvedLinks===this.config.curvedLinks||(l=this.lines)==null||l.updateCurveLineGeometry(),e.backgroundColor!==this.config.backgroundColor&&(this.store.backgroundColor=Em(this.config.backgroundColor)),e.hoveredPointRingColor!==this.config.hoveredPointRingColor&&this.store.setHoveredPointRingColor(this.config.hoveredPointRingColor),e.focusedPointRingColor!==this.config.focusedPointRingColor&&this.store.setFocusedPointRingColor(this.config.focusedPointRingColor),e.pointGreyoutColor!==this.config.pointGreyoutColor&&this.store.setGreyoutPointColor(this.config.pointGreyoutColor),e.hoveredLinkColor!==this.config.hoveredLinkColor&&this.store.setHoveredLinkColor(this.config.hoveredLinkColor),e.focusedPointIndex!==this.config.focusedPointIndex&&this.store.setFocusedPoint(this.config.focusedPointIndex),e.outlinedPointRingColor!==this.config.outlinedPointRingColor&&this.store.setOutlinedPointRingColor(this.config.outlinedPointRingColor),e.pointDefaultStrokeColor!==this.config.pointDefaultStrokeColor&&this.store.setPointDefaultStrokeColor(this.config.pointDefaultStrokeColor),e.highlightedPointIndices===this.config.highlightedPointIndices&&e.outlinedPointIndices===this.config.outlinedPointIndices||(u=this.points)==null||u.updatePointStatus(),e.highlightedLinkIndices!==this.config.highlightedLinkIndices&&((d=this.lines)==null||d.updateLinkStatus()),(e.simulationCollisionRadius!==this.config.simulationCollisionRadius||e.simulationCollisionPadding!==this.config.simulationCollisionPadding||(this.config.simulationCollisionRadius===void 0||this.config.simulationCollisionRadius===0)&&e.pointDefaultSize!==this.config.pointDefaultSize)&&this.simulation.invalidateCollisionResources(),e.pixelRatio!==this.config.pixelRatio&&(f=this.device)!=null&&f.canvasContext&&(this.device.canvasContext.setProps({useDevicePixels:this.config.pixelRatio}),this.store.maxPointSize=jm(this.device,this.config.pixelRatio)),e.spaceSize!==this.config.spaceSize&&(this.store.adjustSpaceSize(this.config.spaceSize),this.syncScreenSize(!0),this.update(this.store.isSimulationRunning?this.store.alpha:0)),e.showFPSMonitor!==this.config.showFPSMonitor&&!this._isHeadless&&(this.config.showFPSMonitor?this.fpsMonitor=new $m(this.canvas,this.store.div):((p=this.fpsMonitor)==null||p.destroy(),this.fpsMonitor=void 0)),e.enableRenderLoop!==this.config.enableRenderLoop&&!this.config.enableRenderLoop&&this.stopFrames(),(e.enableZoom!==this.config.enableZoom||e.enableDrag!==this.config.enableDrag)&&this.updateZoomDragBehaviors(),e.pointSamplingDistance!==this.config.pointSamplingDistance&&((m=this.points)==null||m.updateSampledPointsGrid()),e.linkSamplingDistance!==this.config.linkSamplingDistance&&((h=this.lines)==null||h.updateSampledLinksGrid()),(e.onLinkClick!==this.config.onLinkClick||e.onLinkContextMenu!==this.config.onLinkContextMenu||e.onLinkMouseOver!==this.config.onLinkMouseOver||e.onLinkMouseOut!==this.config.onLinkMouseOut)&&this.store.updateLinkHoveringEnabled(this.config),this.markPickingBuffersStale(),this.requestRender()}applyEnableSimulationConfigChange(e){var t,n,r,i;if(e.enableSimulation===this.config.enableSimulation)return;if(this.config.enableSimulation){this.transition.end(!0),this.simulation.ensureSimulationModules(),this.simulation.markForcesDirty(),this.update(1),this.store.simulationProgress=0,this.store.isSimulationRunning=!0,this._shouldForceHoverDetection=!0,(n=(t=this.config).onSimulationStart)==null||n.call(t);return}let a=this.store.isSimulationRunning||this.store.alpha>0||this.store.simulationProgress>0;this.store.isSimulationRunning=!1,this.store.alpha=0,this.store.simulationProgress=0,this._shouldForceHoverDetection=!0,a&&((i=(r=this.config).onSimulationEnd)==null||i.call(r)),this.simulation.destroySimulationModules()}ensureDevice(e){return!this.isReady&&(this.ready.then(()=>{this._isDestroyed||e()}).catch(e=>{console.error(`Device initialization failed`,e)}),!0)}initInteractions(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;this.store.updateScreenSize(e,t),this.canvasD3Selection=F(this.canvas).call(this.dragInstance.behavior).call(this.zoomInstance.behavior).on(`pointerenter.cosmos`,e=>{e.isPrimary&&(this._isPointerOnCanvas=!0,this._lastMouseX=e.clientX,this._lastMouseY=e.clientY,this.requestRender())}).on(`pointermove.cosmos`,e=>{var t,n;if(e.isPrimary){if(this._isPointerOnCanvas=!0,this._lastMouseX=e.clientX,this._lastMouseY=e.clientY,this.currentEvent=e,this.updateMousePosition(e),this.isRightClickMouse=!!(e.buttons&2),this._longPressTimerId!==void 0){let t=Math.abs(e.clientX-this._longPressStartX),n=Math.abs(e.clientY-this._longPressStartY);(t>C_||n>C_)&&this.cancelLongPress()}(n=(t=this.config).onMouseMove)==null||n.call(t,this.store.hoveredPoint?.index,this.store.hoveredPoint?.position,this.currentEvent),this.requestRender()}}).on(`pointerleave.cosmos pointercancel.cosmos`,e=>{e.isPrimary&&(this.cancelLongPress(),this._isPointerOnCanvas=!1,e.pointerType===`mouse`&&(this.currentEvent=e,this.store.hoveredPoint!==void 0&&this.config.onPointMouseOut&&this.config.onPointMouseOut(e),this.store.hoveredLinkIndex!==void 0&&this.config.onLinkMouseOut&&this.config.onLinkMouseOut(e),this.isRightClickMouse=!1,this.store.hoveredPoint=void 0,this.store.hoveredLinkIndex=void 0,this.lines&&(this.lines.isLinkIndexBufferStale=!0),this.updateCanvasCursor(),this.requestRender()))}).on(`pointerdown.cosmos`,e=>{e.isPrimary&&(this.currentEvent=e,this._shouldSuppressNextClick=!1,this._lastMouseX=e.clientX,this._lastMouseY=e.clientY,this.updateMousePosition(e),this.findHoveredItem(!0),this.requestRender(),e.pointerType!==`mouse`&&(this._longPressStartX=e.clientX,this._longPressStartY=e.clientY,this.cancelLongPress(),this._longPressTimerId=window.setTimeout(()=>{this._longPressTimerId=void 0,!this._isDestroyed&&(this.findHoveredItem(!0),this.requestRender(),this._shouldSuppressNextClick=!0,this.fireContextMenu(e))},S_)))}).on(`pointerup.cosmos`,e=>{e.isPrimary&&(this.cancelLongPress(),this.isRightClickMouse=!!(e.buttons&2))}).on(`click.cosmos`,this.onClick.bind(this)).on(`contextmenu.cosmos`,this.onContextMenu.bind(this)),F(document).on(`keydown.cosmos-${this._instanceId}`,e=>{e.code===`Space`&&(this.store.isSpaceKeyPressed=!0)}).on(`keyup.cosmos-${this._instanceId}`,e=>{e.code===`Space`&&(this.store.isSpaceKeyPressed=!1)}),this.zoomInstance.behavior.on(`start.detect`,e=>{this.currentEvent=e,this.requestRender()}).on(`zoom.detect`,e=>{e.sourceEvent&&this.updateMousePosition(e.sourceEvent),this.currentEvent=e,this.requestRender()}).on(`end.detect`,e=>{this.currentEvent=e,this._shouldForceHoverDetection=!0,this.requestRender()}),this.dragInstance.behavior.on(`start.detect`,e=>{this.currentEvent=e,this.updateCanvasCursor(),this.requestRender()}).on(`drag.detect`,e=>{this.dragInstance.isActive&&this.updateMousePosition(e),this.currentEvent=e,this.requestRender()}).on(`end.detect`,e=>{this.currentEvent=e,this.updateCanvasCursor(),this.requestRender()}),this.config.enableZoom&&this.config.enableDrag||this.updateZoomDragBehaviors()}validateDevice(e){let t=e.canvasContext;if(t===null||t.type===`offscreen-canvas`)throw Error(`Device must have an HTMLCanvasElement canvas context. OffscreenCanvas and compute-only devices are not supported.`);return t}update(e=this.store.alpha,{animate:t=!1}={}){!t&&this.transition.isPending&&(this.transition.end(!0),this.transition.dequeueAll()),this.graph.update(),this.simulation.updateTextureSizes(),this.create(),this.initPrograms(),this.store.alpha=e}runSimulationStep(e=!1,t=!1){if(!this.config.enableSimulation)return;let n=this.isRightClickMouse&&this.config.enableRightClickRepulsion,r=this.zoomInstance.shouldEnableSimulationDuringZoomOverride??this.config.enableSimulationDuringZoom,i=this.zoomInstance.isRunning&&!r;(this.simulation.runSimulationStep(e,{applyMouseRepulsion:n,blockedByInteraction:i,held:t})||n)&&this.markPickingBuffersStale()}initPrograms(){this._isDestroyed||!this.points||!this.lines||(this.simulation.initPrograms(),this.lines.initPrograms())}frame(){this._isDestroyed||this._isHeadless||!this.config.enableRenderLoop||this.requestAnimationFrameId||this.readbackWaitTimeoutId||!this.store.pointsTextureSize||!this.graph.pointsNumber&&!this.graph.linksNumber||(this.requestAnimationFrameId=window.requestAnimationFrame(e=>{this.requestAnimationFrameId=0,this.runFrame(e)}))}runFrame(e){var t,n;if(this._isDestroyed)return;let r=this.simulation.hasPendingOccupancyReadback;if(this.simulation.isReadbackPending||(t=this.lines)!=null&&t.isPickReadbackPending){if(this.readbackWaitStartedAt||=e,e-this.readbackWaitStartedAt<bm){this.readbackWaitTimeoutId=window.setTimeout(()=>{this.readbackWaitTimeoutId=0,this.runFrame(performance.now())},ym);return}this.simulation.cancelPendingReadbacks(),(n=this.lines)==null||n.discardPendingPick()}let i=this.readbackWaitStartedAt&&r?e-this.readbackWaitStartedAt:0;this.readbackWaitStartedAt=0;let{store:{alpha:a,isSimulationRunning:o}}=this;a<gm&&o&&this.end(),this.renderFrame(e,this.simulation.ownsDevice?i:void 0),!this._isDestroyed&&this.shouldKeepRendering()&&this.frame()}requestRender(){this._isDestroyed||this.frame()}shouldKeepRendering(){var e,t,n,r;return!this.resizeObserver||this.fpsMonitor||this.store.isSimulationRunning||this.transition.isActive||this.dragInstance.isActive||this.zoomInstance.isRunning||this.isRightClickMouse&&this.config.enableRightClickRepulsion||(e=this.points)!=null&&e.hasPendingPickReadback||(t=this.lines)!=null&&t.hasPendingPickReadback||(n=this.points)!=null&&n.hasPendingTrackedReadback||(r=this.points)!=null&&r.hasPendingSampledReadback||this.simulation.hasPendingCentroidReadback||this.simulation.hasPendingOccupancyReadback?!0:this.hasPendingHoverWork()}hasPendingHoverWork(){if(!this._isPointerOnCanvas)return!1;if(this._shouldForceHoverDetection)return!0;let e=Math.abs(this._lastMouseX-this._lastCheckedMouseX),t=Math.abs(this._lastMouseY-this._lastCheckedMouseY);return e>Cm||t>Cm}renderFrame(e,t){this._isDestroyed||this.store.pointsTextureSize&&this.simulation.withExternalDeviceState(()=>this.drawFrame(e,t))}drawFrame(e,t){var n,r,i,a,o,s,c,l,u;let d=e??performance.now();(n=this.fpsMonitor)==null||n.begin(),(this._shouldSyncScreenSize||!this.resizeObserver)&&(this._shouldSyncScreenSize=!1,this.syncScreenSize()),this.simulation.collectReadbacks(t);let f=this.transition.isActiveFor(q.Positions),p=this.transition.isActiveFor(q.PointColors),m=this.transition.isActiveFor(q.PointSizes),h=this.transition.isActiveFor(q.PointStrokeColors),g=this.transition.isActiveFor(q.PointStrokeWidths),_=this.transition.isActiveFor(q.LinkColors),v=this.transition.isActiveFor(q.LinkWidths);if(this.transition.isActive&&(this.transition.step(),f&&((r=this.points)==null||r.interpolatePosition(this.transition.progress),(i=this.points)==null||i.gatherTrackers(),this.markPickingBuffersStale())),(a=this.points)==null||a.setTransitionProgress(this.transition.progress,p,m,f,h,g),(o=this.lines)==null||o.setTransitionProgress(this.transition.progress,_,v,f),this.dragInstance.isActive||(this.resolvePendingPick(),this.findHoveredItem()),this.runSimulationStep(!1,t!==void 0),this.device){let e=this.store.backgroundColor??[0,0,0,1],t=this.device.beginRenderPass({clearColor:e,clearDepth:1,clearStencil:0});this.drawToRenderPass(t),this.dragInstance.isActive&&((s=this.points)==null||s.swapFbo(),(c=this.points)==null||c.drag(),(l=this.points)==null||l.gatherTrackers(),this.markPickingBuffersStale()),t.end(),this.device.submit()}this.simulation.issueReadbacks(),(u=this.fpsMonitor)==null||u.end(d),this.currentEvent=void 0}stopFrames(){this.requestAnimationFrameId&&=(window.cancelAnimationFrame(this.requestAnimationFrameId),0),this.readbackWaitTimeoutId&&=(window.clearTimeout(this.readbackWaitTimeoutId),0),this.readbackWaitStartedAt=0}end(){this.simulation.end(),this._shouldForceHoverDetection=!0}onClick(e){var t,n,r,i,a,o,s,c;this._shouldSuppressNextClick?this._shouldSuppressNextClick=!1:((n=(t=this.config).onClick)==null||n.call(t,this.store.hoveredPoint?.index,this.store.hoveredPoint?.position,e),this.store.hoveredPoint?(i=(r=this.config).onPointClick)==null||i.call(r,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex===void 0?(c=(s=this.config).onBackgroundClick)==null||c.call(s,e):(o=(a=this.config).onLinkClick)==null||o.call(a,this.store.hoveredLinkIndex,e))}updateMousePosition(e){if(!e)return;let t=e.offsetX??e.x,n=e.offsetY??e.y;t===void 0||n===void 0||(this.store.mousePosition=this.zoomInstance.convertScreenToSpacePosition([t,n]),this.store.screenMousePosition=[t,this.store.screenSize[1]-n])}onContextMenu(e){e.preventDefault(),this.cancelLongPress(),this._shouldSuppressNextClick=!0,this.fireContextMenu(e)}cancelLongPress(){this._longPressTimerId!==void 0&&(window.clearTimeout(this._longPressTimerId),this._longPressTimerId=void 0)}fireContextMenu(e){var t,n,r,i,a,o,s,c;(n=(t=this.config).onContextMenu)==null||n.call(t,this.store.hoveredPoint?.index,this.store.hoveredPoint?.position,e),this.store.hoveredPoint?(i=(r=this.config).onPointContextMenu)==null||i.call(r,this.store.hoveredPoint.index,this.store.hoveredPoint.position,e):this.store.hoveredLinkIndex===void 0?(c=(s=this.config).onBackgroundContextMenu)==null||c.call(s,e):(o=(a=this.config).onLinkContextMenu)==null||o.call(a,this.store.hoveredLinkIndex,e)}syncScreenSize(e=!1){var t,n,r,i;if(this._isHeadless||!this.canvas||this._isDestroyed)return;let a=this.canvas.clientWidth,o=this.canvas.clientHeight,[s,c]=this.store.screenSize;if(e||s!==a||c!==o){let{k:e}=this.zoomInstance.eventTransform,l=this.zoomInstance.convertScreenToSpacePosition([s/2,c/2]);this.store.updateScreenSize(a,o),(t=this.canvasD3Selection)==null||t.call(this.zoomInstance.behavior.transform,this.zoomInstance.getTransform(l,e)),(n=this.points)==null||n.updateSampledPointsGrid(),(r=this.lines)==null||r.updateSampledLinksGrid(),this.store.isLinkHoveringEnabled&&((i=this.lines)==null||i.updateLinkIndexFbo()),this.markPickingBuffersStale()}}updateZoomDragBehaviors(){var e,t,n,r;this._isHeadless||(this.config.enableDrag?(e=this.canvasD3Selection)==null||e.call(this.dragInstance.behavior):(t=this.canvasD3Selection)==null||t.call(this.dragInstance.behavior).on(`.drag`,null),this.config.enableZoom?(n=this.canvasD3Selection)==null||n.call(this.zoomInstance.behavior):(r=this.canvasD3Selection)==null||r.call(this.zoomInstance.behavior).on(`wheel.zoom`,null),this.updateCanvasTouchAction())}updateCanvasTouchAction(){this.canvas.style.touchAction=this.config.enableDrag||this.config.enableZoom?`none`:``}findHoveredItem(e=!1){var t,n;if(this._isDestroyed||!e&&!this._isPointerOnCanvas||this.transition.isActiveFor(q.PointSizes))return;if(!e&&this._findHoveredItemExecutionCount<Sm){this._findHoveredItemExecutionCount+=1;return}let r=Math.abs(this._lastMouseX-this._lastCheckedMouseX),i=Math.abs(this._lastMouseY-this._lastCheckedMouseY);if(!e&&!(r>Cm||i>Cm)&&!this._shouldForceHoverDetection)return;this.updatePickingBufferStaleness();let a=!!this.graph.linksNumber&&this.store.isLinkHoveringEnabled;if(e){(t=this.points)==null||t.discardPendingPick(),(n=this.lines)==null||n.discardPendingPick();let e=this.points?.pickPointSync()??null,r;!e&&a&&(r=this.lines?.pickLinkSync()??null),this.processHoverResult(e,r)}else{let e=!this.points||this.points.requestPickPoint(),t=a&&this.lines?this.lines.requestPickLink():!0;if(!e||!t)return}this._findHoveredItemExecutionCount=0,this._lastCheckedMouseX=this._lastMouseX,this._lastCheckedMouseY=this._lastMouseY,this._shouldForceHoverDetection=!1}updatePickingBufferStaleness(){let e=this.store.transformationMatrix4x4;dh(this._lastPickingMatrix,e)||(this._lastPickingMatrix=Array.from(e),this.markPickingBuffersStale())}markPickingBuffersStale(){this.points&&(this.points.isPickingBufferStale=!0),this.lines&&(this.lines.isLinkIndexBufferStale=!0)}resolvePendingPick(){let e=this.points?.takePickResult(),t=this.lines?.takePickLinkResult();e===void 0&&t===void 0||this._isPointerOnCanvas&&this.processHoverResult(e,t)}processHoverResult(e,t){var n,r,i,a,o,s,c,l;if(this._isDestroyed)return;let u=e===void 0?{mouseover:!1,mouseout:!1}:this.applyPickedPoint(e),d={mouseover:!1,mouseout:!1};if(this.graph.linksNumber&&this.store.isLinkHoveringEnabled?this.store.hoveredPoint?d=this.applyPickedLink(null):t!==void 0&&(d=this.applyPickedLink(t)):this.store.hoveredLinkIndex!==void 0&&(d=this.applyPickedLink(null)),u.mouseout&&((r=(n=this.config).onPointMouseOut)==null||r.call(n,this.currentEvent)),d.mouseout&&((a=(i=this.config).onLinkMouseOut)==null||a.call(i,this.currentEvent)),u.mouseover&&this.store.hoveredPoint){let e=this.store.hoveredPoint.index;(s=(o=this.config).onPointMouseOver)==null||s.call(o,this.store.hoveredPoint.index,this.store.hoveredPoint.position,this.currentEvent,this.points?.isPointHighlighted(e)??!1,this.points?.isPointOutlined(e)??!1)}d.mouseover&&this.store.hoveredLinkIndex!==void 0&&((l=(c=this.config).onLinkMouseOver)==null||l.call(c,this.store.hoveredLinkIndex)),this.updateCanvasCursor()}applyPickedPoint(e){let t=!1,n=!1;return e&&e.index>=(this.graph.pointsNumber??0)&&(e=null),e?((this.store.hoveredPoint===void 0||this.store.hoveredPoint.index!==e.index)&&(t=!0),this.store.hoveredPoint=e):(this.store.hoveredPoint&&(n=!0),this.store.hoveredPoint=void 0),{mouseover:t,mouseout:n}}applyPickedLink(e){let t=!1,n=!1;return e!==null&&e>=(this.graph.linksNumber??0)&&(e=null),e===null?(this.store.hoveredLinkIndex!==void 0&&(n=!0),this.store.hoveredLinkIndex=void 0):(this.store.hoveredLinkIndex!==e&&(t=!0),this.store.hoveredLinkIndex=e),(t||n)&&this.lines&&(this.lines.isLinkIndexBufferStale=!0),{mouseover:t,mouseout:n}}updateCanvasCursor(){let{hoveredPointCursor:e,hoveredLinkCursor:t}=this.config;this.dragInstance.isActive?F(this.canvas).style(`cursor`,`grabbing`):this.store.hoveredPoint?!this.config.enableDrag||this.store.isSpaceKeyPressed?F(this.canvas).style(`cursor`,e):F(this.canvas).style(`cursor`,`grab`):this.store.isLinkHoveringEnabled&&this.store.hoveredLinkIndex!==void 0?F(this.canvas).style(`cursor`,t):F(this.canvas).style(`cursor`,null)}addAttribution(){var e;this.config.attribution&&(this.attributionDivElement=document.createElement(`div`),this.attributionDivElement.style.cssText=`
      user-select: none;
      position: absolute;
      bottom: 0;
      right: 0;
      color: var(--cosmosgl-attribution-color);
      margin: 0 0.6rem 0.6rem 0;
      font-size: 0.7rem;
      font-family: inherit;
    `,this.attributionDivElement.innerHTML=Pm(this.config.attribution,{ALLOWED_TAGS:[`a`,`b`,`i`,`em`,`strong`,`span`,`div`,`p`,`br`,`img`],ALLOWED_ATTR:[`href`,`target`,`class`,`id`,`style`,`src`,`alt`,`title`]}),(e=this.store.div)==null||e.appendChild(this.attributionDivElement))}};function T_(e){let t,n,r=null,i=e!==`performance`,a=e===`styles`;return{async mount(e,o){let{order:s,edges:c,positions:l,sizes:u,communities:d}=o;t=new w_(e,{rescalePositions:!0,fitViewOnInit:!1,backgroundColor:ie.background,pointDefaultColor:ie.nodeColor,scalePointsOnZoom:!0,pointSizeScale:1.1,pointGreyoutColor:ie.fadedColor,linkDefaultColor:ie.edgeColor,simulationDecay:2250,onSimulationEnd:()=>n?.(),hoveredPointCursor:`pointer`,enableDrag:i,enableSimulationDuringZoom:!0,...a&&{pointDefaultStrokeWidth:ie.borderWidth,pointDefaultStrokeColor:ie.borderColor,curvedLinks:!0,curvedLinkControlPointDistance:ie.edgeCurvature,linkDefaultArrows:!0},...i&&{onPointMouseOver(e){r??=D_(o);let{offsets:n,edges:i}=r;t.setConfigPartial({highlightedPointIndices:[e,...t.getNeighboringPointIndices(e)],highlightedLinkIndices:Array.from(i.subarray(n[e],n[e+1]))})},onPointMouseOut(){t.setConfigPartial({highlightedPointIndices:void 0,highlightedLinkIndices:void 0})}}}),await t.ready,t.setPointPositions(l.slice()),t.setPointSizes(u.map(re));let f=new Float32Array(s*4);for(let e=0;e<s;e++)f.set(E_(ne(d[e])),4*e);t.setPointColors(f),t.setLinks(new Float32Array(c)),t.render(0,0),t.fitView(0)},fitView:(e=0)=>t.fitView(e),layout:{start(e){n=e,t.start(1)},stop:()=>t.pause()},destroy(){t?.destroy()}}}function E_(e){return[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255).concat(1)}function D_({order:e,edges:t}){let n=new Uint32Array(e+1);for(let e of t)n[e+1]++;for(let t=0;t<e;t++)n[t+1]+=n[t];let r=n.slice(0,e),i=new Uint32Array(t.length);for(let e=0;e<t.length;e++)i[r[t[e]]++]=e>>1;return{offsets:n,edges:i}}export{T_ as default};