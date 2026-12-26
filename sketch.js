(() => {
 const svg=document.querySelector('#sketch'), line=d=>'<path pathLength="1" d="'+d+'"/>';
 let guides='<g opacity=".32" stroke-width=".79">', structure='<g>', detail='<g stroke-width=".93">';
 [27,185,247,450,653,715,873].forEach(x=>guides+=line('M'+x+' 7V333'));
 [38,108,151,257,300].forEach(y=>guides+=line('M4 '+y+'H895'));
 structure+=line('M6 304H894M22 300H878M24 296V119H186V297M714 297V119H876V296M186 159H244M656 159H714M240 295H660M236 299H664');
 for(let s of [0,690]){
  structure+=line('M'+(s+14)+' 121h181v-5l-20-9H34l-19 9z'.replace('H34','H'+(34+s)))
  detail+=line('M'+(17+s)+' 127h175m-171 5h167m-164 23h161M'+(64+s)+' 295V231a41 41 0 0 1 82 0v64M'+(69+s)+' 293V231a36 36 0 0 1 72 0v62m-64 -51h55v47h-55zM'+(88+s)+' 174h34v11H'+(88+s)+'z');
  for(let x of [30,47,151,168])detail+=line('M'+(x+s)+' 296V165l-3-7h21l-3 7v131m-15-130h15m-15 124h15')
 }
 structure+=line('M228 108 450 28 672 108 666 118 450 41 234 118ZM241 116V151H656V116M239 153h123v-8h56v-18h64v18h56v8h123v15H239ZM330 151Q450 -27 570 151M335 151Q450 -19 565 151M241 171H659');
 detail+=line('M244 120 450 48 656 120M246 124 450 52 654 124M415 125h70v4h-70M246 253H655M245 257H655M413 295V264H488V295M437 295V264M463 295V264M203 157V297M697 157V297');
 for(let i=0;i<8;i++){
  const x=260+i*54.3;
  structure+=line('M'+x+' 295l2-110-4-12h25l-4 12 2 110Z')
  detail+=line('M'+(x+2)+' 186h17m-17 -3h17m-19 110h21m-23 -116h25m-21 0 8 6 8-6');
 }
 for(let i=0;i<7;i++){
  let x=287+i*54.3;
  detail+=line('M'+x+' 249v-41a11 11 0 0 1 22 0v41zM'+x+' 208h22m-11-11v52m-11-25h22m-22 8h22M'+(x+1)+' 260v27h19v-27z')
 }
 for(let x of [199,676])detail+=line('M'+x+' 249v-49a13 13 0 0 1 26 0v49zM'+x+' 208h26m-13-19v60m-13-25h26m-26 8h26M'+x+' 260v27h26v-27z')
 for(let x of [247,298,549,600])detail+=line('M'+x+' 155q24 22 48 0m-48 2q24 23 48 0');
 detail+=line('M443 159a7 7 0 1 1 14 0a7 7 0 1 1 -14 0M450 154v5l-4 2M443 59h14l-2 25h-10z');
 svg.innerHTML=guides+'</g>'+structure+'</g>'+detail+'</g>';
 const started=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let finished=false, progress=0,ended=false;
 function draw(now){
   let time=Math.max(0,now-started);
   progress=Math.min(finished?100:94,Math.round(time/(reduced?2:15)));
   document.getElementById('percent').textContent=progress+'%';
   document.querySelector('.track div').style.transform='scaleX('+progress/100+')';
   if((progress>=100||time>4500)&&!ended){
    ended=true;document.getElementById('percent').textContent='100%';
    document.body.classList.replace('loading','enter');
    setTimeout(()=>{document.body.classList.remove('enter');document.querySelector('#prelude').remove()},reduced?50:1080);
   }else if(!ended)requestAnimationFrame(draw)
 }
 window.finishLoading=()=>{finished=true};
 requestAnimationFrame(draw)
})()
