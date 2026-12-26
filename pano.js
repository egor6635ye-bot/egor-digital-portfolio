// Perspective reprojection of our equirectangular Cycles rendering.
const dialog=document.querySelector('#tour360'),$=q=>dialog.querySelector(q);
const canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false});
let pixels,width,height,yaw=0,pitch=.178,lens=1,compare=false,frame,settle,loaded,photo=new Image()
photo.src='/photos/ph81951.webp';
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
function render(quick=false){
 if(!dialog.open||!pixels||compare)return
 const W=dialog.clientWidth,H=dialog.clientHeight
 const ratio=Math.min(quick?1:2,Math.sqrt((quick?252000:1950000)/(W*H)));
 const w=canvas.width=Math.floor(W*ratio),h=canvas.height=Math.floor(H*ratio);
 const out=ctx.createImageData(w,h),target=new Uint32Array(out.data.buffer);
 const f=lens*Math.max(h*.668,w*.396),c=Math.cos(pitch),s=Math.sin(pitch),scale=width/(Math.PI*2);
 let offset=width*(.5+yaw/(Math.PI*2));offset=(offset%width+width)%width
 for(let j=0,k=0;j<h;j++){
   let yy=h*.5-j,up=yy*c+f*s,front=f*c-yy*s,ff=front*front;
   for(let i=0;i<w;i++){
    let right=i-w*.5,x=offset+Math.atan2(right,front)*scale
    if(x>=width)x-=width;if(x<0)x+=width
    let y=height*.5-Math.atan2(up,Math.sqrt(ff+right*right))*scale
    let ix=x|0,iy=clamp(y|0,0,height-1),idx=ix+iy*width
    if(quick){target[k++]=pixels[idx];continue}
    const u=x-ix,v=y-iy,dx=ix+1===width?1-width:1,dy=iy+1===height?0:width
    const a=pixels[idx],b=pixels[idx+dx],d=pixels[idx+dy],e=pixels[idx+dx+dy]
    let res=0xff000000
    for(let n=0;n<24;n+=8){
      res|=(((a>>>n&255)*(1-u)+(b>>>n&255)*u)*(1-v)+((d>>>n&255)*(1-u)+(e>>>n&255)*u)*v)<<n
    }
    target[k++]=res
   }
 }
 ctx.putImageData(out,0,0)
}
function update(){
 if(compare)return
 pitch=clamp(pitch,-1.47,1.47);lens=clamp(lens,.69,2.38)
 if(!frame)frame=requestAnimationFrame(()=>{frame=null;render(true)})
 clearTimeout(settle);settle=setTimeout(()=>render(),125)
}
const down=new Map()
canvas.onpointerdown=e=>{if(compare)return;canvas.setPointerCapture(e.pointerId);down.set(e.pointerId,[e.clientX,e.clientY])}
canvas.onpointermove=e=>{
 const old=down.get(e.pointerId);if(!old||compare)return
 const x=e.clientX,y=e.clientY
 if(down.size===1){
  const scale=1/(Math.max(canvas.clientHeight*.65,canvas.clientWidth*.4)*lens)
  yaw-=(x-old[0])*scale;pitch+=(y-old[1])*scale
 }else{
  const [a,b]=[...down].find(([id])=>id!==e.pointerId)[1]
  lens*=Math.hypot(a-x,b-y)/Math.max(1,Math.hypot(a-old[0],b-old[1]))
 }
 down.set(e.pointerId,[x,y]);update()
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,e=>down.delete(e.pointerId))
canvas.addEventListener('wheel',e=>{e.preventDefault();lens*=Math.exp(-e.deltaY*.0012);update()},{passive:false})
$('#forward').onclick=()=>{lens*=1.22;update()}
$('#backward').onclick=()=>{lens/=1.22;update()}
$('#restart').onclick=()=>{yaw=0;pitch=.178;lens=1;update()}
dialog.addEventListener('keydown',e=>{
 const keys={ArrowUp:()=>pitch+=.1,ArrowDown:()=>pitch-=.1,ArrowLeft:()=>yaw-=.14,ArrowRight:()=>yaw+=.14,'+':()=>lens*=1.1,'-':()=>lens/=1.1}
 if(Object.hasOwn(keys,e.key)){e.preventDefault();keys[e.key]();update()}
})
function selectPhoto(v){
 compare=v;down.clear();canvas.hidden=v;photo.hidden=!v
 $('.compare').textContent=v?'Вернуть 360°':'Показать фото'
 $('.panoHead small').textContent=v?'Фото Сергея Кулыгина · «Бийский рабочий»':'Художественная реконструкция · 360°'
 $('.panoFoot span').hidden=v;$('.panoFoot div').hidden=v
 if(!v&&pixels)update()
}
photo.alt='Зеркальное фойе. Фотография Сергея Кулыгина';dialog.prepend(photo)
$('.compare').onclick=()=>selectPhoto(!compare)
dialog.addEventListener('close',()=>{down.clear();clearTimeout(settle)})
window.addEventListener('resize',()=>{if(dialog.open)update()})
async function load(){
 const img=new Image();img.src='/foyer.webp';await img.decode()
 const tmp=document.createElement('canvas')
 width=tmp.width=img.naturalWidth;height=tmp.height=img.naturalHeight
 const t=tmp.getContext('2d');t.drawImage(img,0,0)
 pixels=new Uint32Array(t.getImageData(0,0,width,height).data.buffer)
 tmp.width=1;tmp.height=1
}
export async function open(){
 dialog.showModal();selectPhoto(false);canvas.focus();
 try{
  loaded??=load();await loaded;$('.wait').hidden=true
  update()
 }catch{
  loaded=null;$('.wait').textContent='Не удалось загрузить панораму. Откройте её ещё раз.';selectPhoto(true)
 }
}
