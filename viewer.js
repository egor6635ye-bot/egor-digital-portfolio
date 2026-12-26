const $=q=>document.querySelector(q);
const viewport=$('#viewport'),still=$('#still'),poster=still.querySelector('img');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const {PI,sin,cos,hypot}=Math;
const home={a:-.415,e:.245,d:163,x:0,y:8.3,z:-13};
const exhibits={
 overview:{label:'Общий вид',camera:{...home,d:175}},
 front:{label:'Фасад',title:'Главный фасад',text:'Три невысокие ступени ведут к восьми колоннам. За ними, в глубине лоджии, видны три двери и ряд арочных окон. Белый декор выделяется на тёплой штукатурке.',photo:1,camera:{a:0,e:.084,d:113,x:0,y:10.7,z:-3}},
 portico:{label:'Портик',title:'Арка и фронтон',text:'В центре фронтона — широкий арочный проём. Посмотрите на кессоны внутри свода и на рельефную дату «1963» над часами. В этом году начала работать первая очередь дворца.',photo:2,camera:{a:-.216,e:.021,d:58,x:0,y:15.7,z:-.21}},
 wing:{label:'Крыло',title:'Боковые крылья',text:'По сторонам от колоннады выступают два корпуса. Ниши на торцах повторяют мотив центральной арки. На боковых стенах высокие окна чередуются с плоскими пилястрами.',photo:0,camera:{a:-.974,e:.23,d:84,x:-27.3,y:9.6,z:-5}},
 park:{label:'С парка',title:'Парковый фасад',text:'За широким фасадом в сторону парка вытянут театральный корпус. В его торце вновь видны арка и треугольный фронтон. Над кровлей поднимается высокая сценическая часть.',camera:{a:PI+.345,e:.277,d:151,x:0,y:9.7,z:-50}},
 square:{label:'Площадь',title:'Фонтан на площади',text:'Выйдя из дворца, посетитель оказывается на площади 9 Января. Фонтан и центральный вход расположены на одной оси. По сторонам от чаши растут ели.',photo:4,camera:{a:-.56,e:.455,d:79,x:0,y:4.7,z:16.5}},
 plan:{label:'Сверху',title:'Т-образный план',text:'Два крыла и колоннада образуют перекладину буквы Т. От неё к парку уходит длинный корпус со зрительным залом и сценой. Общая площадь помещений дворца — около 6 580 м².',camera:{a:0,e:1.524,d:182,x:0,y:1,z:-15}}
};
export function viewer(navigate,showPhoto){
 let state={...home},goal={...home},moving=true,model=null,flat=false,night=false,full=false,stop=false;
 let last=0,idle=performance.now()+7600,auto=!reduced,forceAuto=false,rendered=false,explore=false,active='home',dirty=true,speed=6.7;
 let size={width:0,height:0},interaction=false,baseAngle=home.a;
 const primary=$('#rotate'),panel=$('#detail'),pointers=new Map();
 const mobile=()=>matchMedia('(max-width:800px),(max-aspect-ratio:9/10)').matches&&!matchMedia('(orientation:landscape) and (max-height:520px)').matches;
 for(let i=0;i<60;i++){
  const t=document.createElementNS('http://www.w3.org/2000/svg','path');
  t.setAttribute('d','M52 15v'+(i%15===0?7:i%5===0?5:2.4));
  t.setAttribute('transform','rotate('+(i*6)+' 52 52)');t.setAttribute('stroke','currentColor');t.setAttribute('stroke-width',i%5===0?1.15:.57);
  $('#ticks').append(t);
 }
 for(let [key,d] of Object.entries(exhibits)){
  let b=document.createElement('button');b.textContent=d.label;b.dataset.id=key;
  b.addEventListener('click',()=>select(key));$('#angles').append(b)
 }
 const pts=[['wing',-30.8,15.46,5.32],['portico',.07,24.7,.45],['front',12.46,12.76,.46],['square',.47,.56,27.08],['park',1,21,-75],['plan',2,27,-54]];
 let pins=pts.map(([id,x,y,z])=>{
  const p=document.createElement('button');p.className='pin';p.setAttribute('aria-label',exhibits[id].title);
  p.innerHTML='<i><svg><use href="#more"/></svg></i><span>'+exhibits[id].title+'</span>';
  p.addEventListener('click',()=>select(id));
  $('#pins').append(p);return {p,x,y,z,id}
 });
 const refresh=()=>{
  const width=viewport.clientWidth,height=viewport.clientHeight;
  if(!width||!height)return;
  size={width,height};dirty=true
 };
 new ResizeObserver(refresh).observe(viewport);
 const resetRotation=()=>{idle=performance.now()+(forceAuto?800:8500);baseAngle=goal.a};
 function request(){moving=dirty=true;resetRotation()}
 function pose(key,animate=true){
  active=key;let dst=key==='home'?home:exhibits[key].camera;
  goal={...dst};goal.a=state.a+Math.atan2(sin(dst.a-state.a),cos(dst.a-state.a));
  if(!animate||reduced)state={...goal};
  forceAuto=false;updateLabel();
  speed=animate?5.85:18;
  panel.hidden=!explore||key==='overview'||key==='home'||full;
  if(!panel.hidden){
    const exhibit=exhibits[key];
    panel.querySelector('h2').textContent=exhibit.title;
    panel.querySelector('p').textContent=exhibit.text;
    const link=panel.querySelector('.textlink');
    link.hidden=exhibit.photo===undefined;
    link.onclick=()=>showPhoto(exhibit.photo);
  }
  for(const b of $('#angles').children){
    b.setAttribute('aria-pressed',String(b.dataset.id===key));
    if(b.dataset.id===key&&explore)b.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduced?'instant':'smooth'})
  }
  request();refresh()
 }
 function select(key){
  if(full){pose(key);return}
  const hash='architecture'+(key==='overview'?'':'/'+key);
  if(location.hash==='#'+hash){pose(key);return}
  navigate(hash)
 }
 const setOrbit=(mode,key)=>{
  stop=mode==='hidden';
  if(stop)return;
  explore=mode==='architecture';
  $('#tour').hidden=!explore;
  if(!explore)pose('home');
  else pose(Object.keys(exhibits).includes(key)?key:'overview');
 };
 function project(p,s,layout){
  const u=p.x-s.x,v=p.y-s.y,w=p.z-s.z;
  let R=cos(s.a)*u-sin(s.a)*w,U=-sin(s.e)*(sin(s.a)*u+cos(s.a)*w)+cos(s.e)*v;
  const lens=s.lens??s.d;
  let f=lens-(cos(s.e)*(sin(s.a)*u+cos(s.a)*w)+sin(s.e)*v);
  return [layout.cx+R*layout.scale*lens/f,layout.cy-U*layout.scale*lens/f,f]
 }
 function layout(s){
  const {width:w,height:h}=size,small=mobile();
  const tour=explore||full,info=explore&&!full&&!panel.hidden;
  let cx=w*(tour?(info&&!small?.615:.5):small?.5:.694);
  let cy=h*(tour?(info&&small?.346:full?.5:.541):small?.478:.471);
  let base=tour?Math.min(w/(info&&!small?111:84),h/(info&&small?94:60)):
    (small?Math.min(w/94,h/49):Math.min(w/158,h/68));
  if(tour&&active==='plan')base=Math.min(base,h/85.35);
  return {width:w,height:h,cx,cy,scale:base*163/s.d}
 }
 let previousFile='palace.webp',pendingFile='',currentFrame=0,currentLevel=0;
 function imageView(s,layout){
  const {cx,cy,scale}=layout;
  let level=s.e>.51?1:0,turn=Math.round((s.a-home.a)*36/(2*PI)),idx=((turn%36)+36)%36;
  const main=!level&&idx===0;
  let file=main?(night?'evening.webp':'palace.webp'):'views/e'+level+'-'+idx+'.webp';
  if(!flat)file=night?'evening.webp':'palace.webp';
  if(file!==previousFile&&pendingFile!==file){
    pendingFile=file;
    const img=new Image();
    img.onload=()=>{
     if(file!==pendingFile)return;
     currentFrame=flat?idx:0;currentLevel=flat?level:0;
     poster.src='/'+file;previousFile=file;pendingFile='';dirty=true
    };
    img.onerror=()=>pendingFile='';
    img.src='/'+file;
  }else if(previousFile===file){pendingFile=''}
  let original=previousFile==='palace.webp'||previousFile==='evening.webp';
  let fs={...home,a:home.a+currentFrame*PI/18,e:currentLevel?.73:home.e};
  let [x,y]=project(s,fs,layout);
  still.style.width=scale*(original?117:148)+'px';still.style.left=cx*2-x+'px';still.style.top=cy*2-y+'px';
  still.style.filter=night&&!original?'brightness(.6) saturate(.72) hue-rotate(11deg)':'';
 }
 function render(t,orbit){
  if(!size.width||stop)return;
  const camera={...state};
  if(active==='home'||active==='overview')camera.z-=16*Math.min(1,Math.max(0,(.865-cos(state.a))*1.28));
  // Use optical zoom near the walls. Keep all orbit paths outside the building.
  camera.lens=Math.max(camera.d,90+Math.abs(camera.z+24)*.62);
  const loc=layout(camera);
  if(!rendered||flat)imageView(camera,loc);
  if(model&&!flat){
   try{
    const displayed=model.paint(loc,camera,night,interaction||moving,orbit);
    if(!flat&&!rendered&&displayed!==false){
     rendered=true;
     viewport.classList.add('ready')
    }
   }catch(err){console.warn('Режим просмотра',err);fallback()}
  }
  for(let {p,id,x,y,z} of pins){
   const [px,py,depth]=project({x,y,z},camera,loc),dir=cos(state.a);
   const show=panel.hidden&&active!=='plan'&&!full&&!interaction&&depth>4&&px>23&&px<loc.width-23&&py>50&&py<loc.height-2&&
    (id==='park'?dir<-.39:id==='plan'?dir<.3&&explore:id==='wing'?sin(state.a)<.39&&dir>.29:id==='front'?dir>.63&&sin(state.a)>-.56:id==='portico'?dir>.29:dir>.44);
   p.hidden=!show;
   if(show){p.style.left=px+'px';p.style.top=py+'px'}
  }
  $('#needle').style.transform='rotate('+((-state.a*180/PI)-11)+'deg)';
  $('#in').disabled=goal.d<32.3;$('#out').disabled=goal.d>284;
 }
 function fallback(reason){console.warn('Режим последовательных ракурсов',String(reason));flat=true;model=null;viewport.classList.add('flat');viewport.classList.remove('ready');dirty=true}
 function loop(t){
  requestAnimationFrame(loop);
  if(stop||document.hidden||(!explore&&!full&&window.scrollY>innerHeight))return;
  const orbit=auto&&!interaction&&t>idle&&(panel.hidden||forceAuto)&&active!=='plan';
  let dt=clamp((t-last)/1000,.001,.067);
  if(orbit&&!moving&&!dirty&&t-last<(model?.software?86:32))return;
  if(!moving&&!dirty&&!orbit&&(flat||!model||t-last<105||(model.software&&rendered)))return;
  last=t;
  if(orbit){
   if(explore||full||forceAuto){goal.a+=dt*.083;state.a=goal.a}
   else state.a=goal.a=baseAngle+sin((t-idle)/8200)*.112;
  }
  if(moving){
   moving=false;
   for(let k of Object.keys(state)){
    let delta=goal[k]-state[k];
    if(Math.abs(delta)>(k==='a'||k==='e'?.00005:.006)){
     state[k]+=delta*(reduced?1:1-Math.exp(-dt*speed));moving=true
    }else state[k]=goal[k]
   }
  }
  dirty=false;render(t,orbit)
 }
 function init(){
  refresh();requestAnimationFrame(loop);
  const scenePromise=import('./scene.js').then(m=>m.makeScene($('#model'),fallback)).then(result=>{model=result;dirty=true;viewport.dataset.renderer=result.software?"software":"webgl"}).catch(fallback);
  return Promise.race([scenePromise,poster.decode().catch(()=>new Promise(res=>setTimeout(res,2000)))])
 }
 function zoom(mult){goal.d=clamp(goal.d*mult,32,285);speed=12;request()}
 function drag(x,y){
  goal.a-=x*PI/Math.max(260,viewport.clientWidth*.55);
  goal.e=clamp(goal.e+y*.0052,.018,1.533);
  speed=22;request()
 }
 function pan(x,y){
  let dx=x/layout(state).scale,dy=y/layout(state).scale;
  goal.x=clamp(goal.x-cos(goal.a)*dx-sin(goal.a)*dy*sin(goal.e),-39,39);
  goal.z=clamp(goal.z+sin(goal.a)*dx-cos(goal.a)*dy*sin(goal.e),-72,30);
  goal.y=clamp(goal.y+dy*cos(goal.e),.86,25);
  speed=22;request()
 }
 viewport.addEventListener('contextmenu',ev=>ev.preventDefault());
 viewport.addEventListener('pointerdown',ev=>{
   if(ev.button!==0&&ev.button!==2)return;ev.preventDefault();
   viewport.setPointerCapture(ev.pointerId);
   pointers.set(ev.pointerId,[ev.clientX,ev.clientY]);interaction=true;request()
 });
 viewport.addEventListener('pointermove',ev=>{
   let was=pointers.get(ev.pointerId);if(!was)return;
   let dx=ev.clientX-was[0],dy=ev.clientY-was[1];
   if(pointers.size>=2){
    let other=[...pointers.keys()].find(id=>id!==ev.pointerId),[x,y]=pointers.get(other);
    let r0=hypot(was[0]-x,was[1]-y),r1=hypot(ev.clientX-x,ev.clientY-y);
    if(r0>8&&r1>8)zoom(r0/r1);pan(dx/2,dy/2)
   }else if(ev.buttons===2||ev.shiftKey)pan(dx,dy);else drag(dx,dy);
   pointers.set(ev.pointerId,[ev.clientX,ev.clientY])
 });
 const finish=ev=>{pointers.delete(ev.pointerId);interaction=pointers.size>0;request()};
 for(let name of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(name,finish);
 viewport.addEventListener('wheel',ev=>{if(!full&&!explore&&!ev.ctrlKey)return;ev.preventDefault();zoom(Math.exp(clamp(ev.deltaY*(ev.deltaMode?14:1)*.0012,-.37,.37)))},{passive:false});
 const reset=()=>{
  if(full){pose(explore?'overview':'home');return}
  if(explore&&active!=='overview'){select('overview');return}
  pose(explore?'overview':'home')
 };
 viewport.addEventListener('dblclick',()=>zoom(.68));
 window.addEventListener('keydown',ev=>{
  if(stop||(!explore&&!full&&scrollY>70)||document.querySelector('dialog[open]')||ev.metaKey||ev.altKey||ev.ctrlKey)return;
  const keys={ArrowLeft:()=>drag(43,0),ArrowRight:()=>drag(-43,0),ArrowUp:()=>drag(0,23),ArrowDown:()=>drag(0,-23),'+':()=>zoom(.79),'=':()=>zoom(.79),'-':()=>zoom(1.27),Home:reset};
  if(Object.hasOwn(keys,ev.key)){ev.preventDefault();keys[ev.key]()}
 });
 $('#in').onclick=()=>zoom(.772);$('#out').onclick=()=>zoom(1.29);
 $('#reset').onclick=reset;$('#compass').onclick=()=>{if(explore)select('front');else pose('home')};
 panel.querySelector('.dismiss').onclick=()=>select('overview');
 function fullscreen(turn){
  if(turn)window.scrollTo({top:0,behavior:'instant'});full=turn;document.body.classList.toggle('immersive',turn);
  $('#full use').setAttribute('href',turn?'#contract':'#expand');
  let label=turn?'Выйти из полноэкранного режима':'На весь экран';$('#full').setAttribute('aria-label',label);$('#full').title=label;
  if(!turn)panel.hidden=!explore||active==='overview'||active==='home';
  refresh();request()
 }
 async function toggleFull(){
  if(!full){fullscreen(true);try{await document.documentElement.requestFullscreen?.()}catch{}}
  else {fullscreen(false);if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})}
 }
 document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&full)fullscreen(false)});
 $('#full').onclick=toggleFull;
 function updateLabel(){
  primary.setAttribute('aria-pressed',String(auto));
  primary.title=auto?'Остановить автовращение':'Включить автовращение';
  primary.querySelector('span').textContent=auto?(forceAuto?'Остановить':'Вращайте модель'):'Вращение выкл.';
 }
 primary.onclick=()=>{
  auto=!auto;forceAuto=auto;idle=performance.now();baseAngle=goal.a;updateLabel();dirty=true
 };
 updateLabel();
 return {init,setOrbit,exit:()=>{if(full){toggleFull();return true}return false},light:isNight=>{night=isNight;dirty=true}}
}
