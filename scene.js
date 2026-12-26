import * as T from './vendor/three.module.min.js';

const srgb=Float32Array.from({length:256},(_,i)=>(i<=10?i/3294.6:((i/255+.055)/1.055)**2.4));
const maps={
  0:[.82,.015],1:[.46,.52],2:[.19,.28],3:[.93,.01],4:[.9,0],5:[.18,.18],6:[.32,.08],
  7:[.76,.04],8:[.98,.0],9:[.62,.28],10:[.24,.035],11:[.74,.01]
};
const time={value:0}, evening={value:0};
function material(group){
 const [roughness,metalness]=maps[group];
 const mat=new T.MeshStandardMaterial({roughness,metalness,vertexColors:true,side:T.DoubleSide});
 if([3,8,4,11,1,7,6,10].includes(group)){
  mat.transparent=true; mat.forceSinglePass=true;mat.depthWrite=true;
 }
 mat.customProgramCacheKey=()=>String(group);
 const visuals={
  0:`diffuseColor.rgb *= 1.0 + (random2(gl_FragCoord.xy)-0.5)*.045;
   float glow = (0.32+0.68*pow(abs(sin(pos.x*.633)),4.))*exp(-pos.y*.056)*smoothstep(-22.,-15.,pos.z);
   totalEmissiveRadiance += vec3(.83,.44,.185)*diffuseColor.rgb*night*glow;`,
  2:`float sky = smoothstep(0.,14.,pos.y)*.65 +.34;
    diffuseColor.rgb *= .79+sky*.63;
    totalEmissiveRadiance += mix(vec3(.016,.022,.026)*sky,vec3(1.,.51,.154)*(.57+.25*sin(floor(pos.x*.5)*8.+floor(pos.z*.5)*.45)), night);`,
  3:`vec2 tile = pos.xz*.5;
    vec2 grid = abs(fract(tile+.5)-.5) / max(fwidth(tile),vec2(.0001));
    float seam = min(grid.x,grid.y);
    diffuseColor.rgb *= 1.0 - (1.0 - smoothstep(.0,.68,seam))*.193 +.053*(random2(floor(tile))-.5)+.043*(random2(gl_FragCoord.xy)-.5);`,
  4:`diffuseColor.rgb *= .94 + .13*random2(gl_FragCoord.xy);
    totalEmissiveRadiance += diffuseColor.rgb*.147*(1.-night);`,
  5:`float wave=sin(pos.x*12.+tick*1.6+sin(pos.z*4.))*cos(17.*pos.z+tick*2.7+pos.x);
    diffuseColor.rgb *= .96+.19*wave;
    totalEmissiveRadiance+=vec3(.017,.062,.07)*(1.+.42*wave);`,
  6:`totalEmissiveRadiance+=mix(vec3(.26,.22,.18),vec3(1.97,1.08,.46),night);`,
  9:`diffuseColor.rgb *= .97 + .052*random2(gl_FragCoord.xy);`,
  10:`diffuseColor.a=.69+.26*cos(pos.y*17.+tick*8.6);
    totalEmissiveRadiance+=vec3(.43,.58,.67);`
 };
 let extra=visuals[group]||'';
 if(group===3||group===8||group===7){
   extra+=`float fade=(1.-smoothstep(37.,62.,abs(pos.x)))*(1.-smoothstep(13.,48.,pos.z))*smoothstep(-105.,-77.,pos.z);
   diffuseColor.a*=fade;`;
 }else if(mat.transparent){
   extra+=`diffuseColor.a*=(1.-smoothstep(40.,58.,abs(pos.x)))*(1.-smoothstep(31.,49.,pos.z));`;
 }
 mat.onBeforeCompile=shader=>{
  shader.uniforms.tick=time;
  shader.uniforms.night=evening;
  shader.vertexShader='varying vec3 pos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pos=position;');
  shader.fragmentShader='varying vec3 pos; uniform float tick; uniform float night;\nfloat random2(vec2 xy){vec3 p=fract(vec3(xy.xyx)*.1031); p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+extra);
  if(group===4)shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n normal=normalize(vNormal);')
 };
 return mat;
}
// Attribute planes are quantized separately, then followed by variable-length index differences.
function unpack(buffer){
 const view=new DataView(buffer),bytes=new Uint8Array(buffer);
 const read=()=>{let x=view.getUint32(i,true);i+=4;return x};let i=0;
 const model=new T.Group();
 while(i<bytes.length){
  let group=read(),n=read(),l=read(),base=i;
  let p=new Float32Array(3*n),a=new Int8Array(3*n),c=new Float32Array(3*n);
  for(let j=0;j<n;j++){
   let ao=.44+.56*bytes[base+12*n+j]/255;
   for(let axis=0;axis<3;axis++){
    let t=base+2*axis*n+j;
    p[3*j+axis]=((bytes[t]|bytes[t+n]<<8)<<16>>16)/300-(axis===2?24:0);
    a[3*j+axis]=bytes[base+n*(6+axis)+j];
    c[3*j+axis]=srgb[bytes[base+(9+axis)*n+j]]*ao;
   }
  }
  i+=n*13;
  let idx=n<65536?new Uint16Array(l):new Uint32Array(l),previous=0;
  for(let j=0;j<l;j++){
    let bits=0,u=0,b;
    do{b=bytes[i++];u|=(b&127)<<bits;bits+=7}while(b&128);
    idx[j]=previous+=((u>>>1)^-(u&1));
  }
  let geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(p,3));
  geo.setAttribute('normal',new T.BufferAttribute(a,3,true));
  geo.setAttribute('color',new T.BufferAttribute(c,3));
  geo.setIndex(new T.BufferAttribute(idx,1));
  let mesh=new T.Mesh(geo,material(group));
  mesh.castShadow=![3,8,5,10].includes(group);
  mesh.receiveShadow=true;
  mesh.renderOrder=({3:-5,8:-4,7:-3,11:-2,4:-1,10:1})[group]??0;
  mesh.frustumCulled=false;
  model.add(mesh)
 }
 return model
}
export async function makeScene(canvas,onFail) {
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'});
 if(!('DecompressionStream' in window))throw Error('No gzip streams');
 const low=matchMedia('(pointer:coarse)').matches||navigator.hardwareConcurrency<=4;
 let file=await fetch('/palace.bin');
 if(!file.ok)throw Error('No geometry');
 let packed=await file.arrayBuffer();
 let raw=new Uint8Array(packed)[0]===31?await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():packed;
 if(!gl){const {makeSoftware}=await import('./software.js');return makeSoftware(canvas,raw,onFail)}
 const model=unpack(raw);
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.setClearColor(0x000000,0);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.shadowMap.needsUpdate=true;
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,1,540);
 const sky=new T.HemisphereLight(0xfffcf6,0xe3d3b9,1.78);
 const key=new T.DirectionalLight(0xfff0d7,2.7);
 const fill=new T.DirectionalLight(0xe4efff,.425);
 fill.position.set(45,34,-44);
 key.target.position.set(0,0,-18);
 key.position.set(-78,94,53);
 key.castShadow=true;
 const shadow=key.shadow;
 shadow.mapSize.setScalar(low?1536:3072);
 Object.assign(shadow.camera,{left:-74,right:74,top:74,bottom:-74,near:48,far:264});
 shadow.camera.updateProjectionMatrix();shadow.normalBias=.068;shadow.bias=-.00019;shadow.radius=low?1.9:3.26;
 scene.add(key,key.target,sky,fill,model);
 let ratio=1,w=0,h=0,mode=null,dragging=false,failed=false;
 renderer.debug.onShaderError=()=>{failed=true};
 function theme(isNight){
  if(mode===isNight)return;
  mode=isNight;
  evening.value=isNight?1:0;
  key.position.set(...(isNight?[65,73,4]:[-78,94,53]));
  key.color.set(isNight?0xc1d5ff:0xfff1de);
  key.intensity=isNight?.94:2.99;
  sky.intensity=isNight?.55:1.75;
  sky.color.set(isNight?0xb7c9fa:0xfffefa);
  sky.groundColor.set(isNight?0x8c7c75:0xe6d9cd);
  fill.intensity=isNight?.25:.334;
  renderer.shadowMap.needsUpdate=true
 }
 function paint(size,state,isNight,active=false){
  if(canvas.clientWidth===0)return;
  const {width,height,cx,cy,scale}=size;
  const res=Math.min(devicePixelRatio||1,low?1.85:2,Math.sqrt((low?1900000:3600000)/(width*height)))*(active?.8:1);
  if(w!==width||h!==height||ratio!==res||dragging!==active){
   w=width;h=height;ratio=res;dragging=active;
   renderer.setPixelRatio(ratio);renderer.setSize(width,height,false)
  }
  const {a,e,lens:d,x,y,z}=state;
  camera.position.set(x+Math.sin(a)*Math.cos(e)*d,y+Math.sin(e)*d,z+Math.cos(a)*Math.cos(e)*d);
  camera.lookAt(x,y,z);
  camera.fov=360/Math.PI*Math.atan(height/(2*scale*d));
  camera.setViewOffset(width,height,width/2-cx,height/2-cy,width,height);
  camera.updateProjectionMatrix();
  time.value=performance.now()/1000;
  theme(isNight);
  renderer.render(scene,camera);
  if(failed||gl.isContextLost())onFail()
 }
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();onFail()});
 return {paint}
}
