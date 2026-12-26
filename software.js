export function makeSoftware(canvas,geometry,fail){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('raster-worker.js',import.meta.url));
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx){worker.terminate();reject(Error('2D context unavailable'));return}
  let busy=false,loaded=false,latest=null,previous='',hasPixels=false;
  function failed(err){worker.terminate();if(!loaded)reject(err);else fail(err)}
  worker.onerror=failed;
  function send(){
   if(busy||!latest)return;
   busy=true;worker.postMessage(latest);latest=null
  }
  function paint(size,state,night,active,orbit){
    const mode=active?1:orbit?2:0;
    const {width,height,cx,cy,scale}=size;
    const maxPixels=mode===1?305000:mode===2?2050000:3360000;
    const r=Math.min(mode===1?1.12:mode===2?2.25:2.55,Math.sqrt(maxPixels/(width*height)));
    const w=Math.floor(r*width),h=Math.floor(r*height);
    if(w<1||h<1)return hasPixels;
    const hash=[w,h,cx,cy,scale,night,mode,...Object.values(state)].join(',');
    if(previous!==hash){
      previous=hash;
      latest={width:w,height:h,cx:cx*r,cy:cy*r,scale:scale*r,s:{...state},night,mode,seconds:performance.now()*.0006};
      send()
    }
    return hasPixels
  }
  worker.onmessage=({data})=>{
    if(data.error){failed(Error(data.error));return}
    if(data.ready){loaded=true;resolve({paint,software:true});return}
    const {w,h,bytes}=data;
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    ctx.putImageData(new ImageData(bytes,w,h),0,0);
    hasPixels=true;busy=false;send()
  };
  worker.postMessage({geometry},[geometry])
 })
}
