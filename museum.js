import {photos,credit} from './catalog.js';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const view=document.body.dataset.view;
const fragment=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}};
const book=$('#sources'),modal=$('#lightbox');
let model,night=false;
function theme(v){
 night=v;document.body.classList.toggle('evening',v);
 $('#day').setAttribute('aria-pressed',String(!v));$('#night').setAttribute('aria-pressed',String(v));
 $('meta[name=theme-color]').content=v?'#22252a':'#f6f3eb';model?.light(v)
 try{localStorage.setItem('gdk-theme',v?'dark':'day')}catch{}
}
try{theme(localStorage.getItem('gdk-theme')==='dark')}catch{}
$('#night').onclick=()=>theme(true);$('#day').onclick=()=>theme(false);
function menu(on){
 $('#nav').classList.toggle('on',on);$('#navtoggle').setAttribute('aria-expanded',String(on));
 $('#navtoggle use').setAttribute('href',on?'#close':'#menu')
}
$('#navtoggle').onclick=()=>menu(!$('#nav').classList.contains('on'));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('header'))menu(false)});
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
window.addEventListener('pageshow',()=>{menu(false);try{theme(localStorage.getItem('gdk-theme')==='dark')}catch{}});
document.querySelector('.about')?.addEventListener('click',()=>book.showModal());
document.querySelectorAll('dialog').forEach(el=>{
 el.querySelector('.dismiss').onclick=()=>el.close()
 el.addEventListener('click',e=>{
  if(e.target!==el)return;
  const r=el.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()
 })
})
let seq=[],pos=0,frame=0;
function present(i){
 const id=seq[pos=(i+seq.length)%seq.length];
 const [file,name]=photos[id];
 $('#lightbox img').src='/photos/'+file;$('#lightbox img').alt=name;
 $('.caption').innerHTML=`<b>${pos+1} / ${seq.length}</b> ${name} · ${credit(id)}`
}
function showPhoto(id){
 const visible=$$('[data-open]').filter(b=>!b.closest('[data-group][hidden]')).map(b=>+b.dataset.open);
 seq=visible.includes(id)?[...new Set(visible)]:photos.map((_,n)=>n)
 present(seq.indexOf(id));modal.showModal()
}
$$('[data-open]').forEach(b=>b.onclick=()=>showPhoto(+b.dataset.open))
$('.gprev').onclick=()=>present(pos-1);$('.gnext').onclick=()=>present(pos+1);
function swipe(el,cb){
 let x,y;
 el.addEventListener('touchstart',ev=>{if(ev.touches.length!==1){x=null;return}x=ev.touches[0].clientX;y=ev.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',ev=>{
  if(x==null)return;
  const dx=ev.changedTouches[0].clientX-x,dy=ev.changedTouches[0].clientY-y;
  if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.25){
    if(ev.cancelable)ev.preventDefault();cb(dx>0?-1:1)
  }x=null
 },{passive:false})
}
swipe(modal,n=>present(pos+n))
function filter(btn){
 for(const b of $$('[data-filter]'))b.setAttribute('aria-pressed',String(btn===b));
 for(const el of $$('[data-group]'))el.hidden=btn.dataset.filter!=='Все'&&el.dataset.group!==btn.dataset.filter
}
$$('[data-filter]').forEach(b=>b.onclick=()=>filter(b))
const buttons=$$('[data-idx]'),panels=$$('.frames>article');
function jump(n,save=true){
 frame=(n+panels.length)%panels.length;
 panels.forEach((p,i)=>{p.hidden=i!==frame;buttons[i].setAttribute('aria-pressed',String(i===frame))})
 const selected=buttons[frame],strip=selected.parentElement;
 strip.scrollTo({left:selected.offsetLeft-strip.clientWidth/2+selected.offsetWidth/2,behavior:save?'smooth':'instant'})
 if(save)history.replaceState(null,'','#'+encodeURIComponent(view==='inside'?'room-'+(frame+1):selected.textContent))
}
function dateLink(){
 let s=fragment();
 const i=view==='inside'?panels.findIndex(p=>p.id===s):buttons.findIndex(b=>b.textContent===s)
 jump(Math.max(0,i),false);
 if(i>=0&&view==='inside')requestAnimationFrame(()=>$('#rooms').scrollIntoView({block:'start'}))
}
if(panels.length){
 dateLink();window.addEventListener('hashchange',dateLink);
 buttons.forEach((b,i)=>b.onclick=()=>jump(i))
 $$('[data-step]').forEach(b=>b.onclick=()=>jump(frame+Number(b.dataset.step)));
 swipe($('.frames'),n=>jump(frame+n))
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if($('dialog[open]'))return;
  if($('#nav').classList.contains('on'))menu(false);
  else if(model?.exit())return;
  else if(view==='architecture'){if(fragment())location.hash='';else location.assign('/')}
 }else if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&['ArrowRight','ArrowLeft'].includes(e.key)){
  const dir=e.key==='ArrowRight'?1:-1
  if(modal.open)present(pos+dir)
  else if(panels.length&&!$('dialog[open]'))jump(frame+dir)
 }
});
async function load3D(){
 const old=fragment().split('/');
 if(view==='home'&&['architecture','gallery','history','inside','contacts','studios'].includes(old[0])){
  location.replace('/'+old[0]+'/'+(old[1]?'#'+encodeURIComponent(old[1]):''));return
 }
 const {viewer}=await import('./viewer.js')
 const go=page=>{
   const [,key]=page.split('/');
   if(view==='home'){location.assign('/architecture/'+(key?'#'+key:''));return}
   if(!key){history.pushState(null,'','/architecture/');pose()}
   else if(fragment()===key)pose();else location.hash=key
 }
 model=viewer(go,showPhoto)
 function pose(){
  const key=fragment()
  model.setOrbit(view,key)
  $('.goIn')?.toggleAttribute('hidden',!['front','portico'].includes(key))
 }
 window.addEventListener('hashchange',pose);
 model.light(night);pose();await model.init()
}
if($('#exhibit'))load3D().finally(window.finishLoading)
if(view==='inside'){
 const launch=$('.sphereLaunch')
 launch.onclick=async()=>{const {open}=await import('./pano.js');open()}
}
if(view==='contacts'){
 const fmt=new Intl.DateTimeFormat('ru-RU',{timeZone:'Asia/Barnaul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 function schedule(){
  const now=fmt.format(new Date()),h=Number(now.split(':')[0])
  $('#clock').textContent='Бийск · '+now;
  $('#open').textContent=h>=8&&h<22?'Сейчас открыто':'Сейчас закрыто';
  $('#ticket').textContent=h===13?'Сейчас перерыв':h>=10&&h<19?'Касса открыта':'Касса закрыта'
 }
 schedule();setInterval(schedule,15000)
 let timer;
 $('[data-copy]').onclick=async e=>{
  const data=e.currentTarget.dataset.copy,tip=$('.toast')
  try{await navigator.clipboard.writeText(data);tip.textContent='Адрес скопирован'}catch{tip.textContent=data}
  tip.hidden=false;clearTimeout(timer);timer=setTimeout(()=>tip.hidden=true,3200)
 }
}

// Ambient sound of wind and water, synthesized locally after the listener opts in.
let context,gain,on=false;
$('#sound').onclick=async()=>{
 if(!context){
  context=new AudioContext();
  gain=context.createGain();gain.gain.value=0;gain.connect(context.destination);
  for(let i=0;i<3;i++){
   let source=context.createBufferSource(),filter=context.createBiquadFilter(),volume=context.createGain();
   let data=context.createBuffer(1,context.sampleRate*(5+i),context.sampleRate);
   let ch=data.getChannelData(0);for(let n=0;n<ch.length;n++)ch[n]=Math.random()*2-1;
   source.buffer=data;source.loop=true;filter.type='bandpass';filter.frequency.value=[260,1550,4350][i];filter.Q.value=[.52,.88,.65][i];
   volume.gain.value=[.32,.08,.033][i];source.connect(filter).connect(volume).connect(gain);
   let rise=context.createOscillator(),level=context.createGain();rise.frequency.value=[.131,.36,.063][i];level.gain.value=[.116,.007,.004][i];rise.connect(level).connect(volume.gain);rise.start();source.start()
  }
 }
 if(context.state!=='running')await context.resume();
 on=!on;gain.gain.setTargetAtTime(on?.88:0,context.currentTime,.257);
 $('#sound').setAttribute('aria-pressed',String(on));$('#sound span:last-child').textContent=on?'Звук вкл.':'Звук выкл.';
};
document.addEventListener('visibilitychange',()=>{if(context&&on){if(document.hidden)context.suspend();else context.resume()}});
