// Render in a dedicated thread if WebGL2 isn't available. Keep at most one frame in flight.
let api;
self.onmessage=async({data})=>{
 try{
  if(data.geometry){
   const file=await fetch('./raster.wasm');
   if(!file.ok)throw Error('Missing rasterizer');
   const {instance}=await WebAssembly.instantiate(await file.arrayBuffer());
   api=instance.exports;
   const source=new Uint8Array(data.geometry);
   new Uint8Array(api.memory.buffer,api.raw(),source.byteLength).set(source);
   if(!api.init(source.byteLength))throw Error('Geometry limit');
   self.postMessage({ready:true});
   return
  }
  let {width:w,height:h,cx,cy,scale,s,night,mode,seconds}=data;
  const {a,e,lens:d,x,y,z}=s;
  api.paint(w,h,cx,cy,scale,Math.sin(a),Math.cos(a),Math.sin(e),Math.cos(e),d,x,y,z,+night,+(mode!==1),seconds);
  const bytes=new Uint8ClampedArray(api.memory.buffer,api.output(),w*h*4).slice();
  self.postMessage({w,h,bytes},[bytes.buffer]);
 }catch(e){self.postMessage({error:e.message})}
}
