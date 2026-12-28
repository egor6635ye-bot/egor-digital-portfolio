"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[326],{4326:(e,t,a)=>{a.r(t),a.d(t,{default:()=>A});var i=a(5155),o=a(2115),r=a(5860),n=a(6275),l=a(5269),s=a(5911),c=a(338),d=a(8853),f=a(6351),u=a(7641);let{cos:p,sin:m,PI:h,min:w,max:x}=Math,y=[0xf1ad92,0xb7d4e5,0xf2cd9b,0xc18983,1055284],g=[0xffd0b1,0xfff9eb,0xffd298,0xfe9d63,0x9ab8ff];var v=a(8183),b=a(283),z=a(3010);let{cos:k,sin:M,PI:C,hypot:S,min:q,max:P}=Math,E={x:278,z:60,y:8,yaw:-2.62,pitch:.49,range:873};function R(e,t,a,i,o=!1){let r;s.os.ticker.lagSmoothing(0),t.cpu=!o;let n=new l.ubm,f={...E},y=()=>i.current,g=!0,j=!1,T=0,A=0,D=-1e3,H=[],I="",N=!1,F=null,O=null,W=2026,_={v:1},U=-1e3,L=null,V=0,B=0,K=0,X=new Map,Y=new Set,Q=e.querySelector(".labels"),G=(r=e.querySelector(".mini").getContext("2d"),e=>{function a(e){r.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)r.lineTo(e[t],e[t+1])}for(let[i,o]of(r.resetTransform(),r.fillStyle="#283636",r.fillRect(0,0,276,276),r.translate(138,138),r.rotate(e.yaw),r.scale(.44,.44),r.translate(-e.x,-e.z),r.fillStyle="#43839a",t.base.w))r.beginPath(),a(i),o.forEach(a),r.fill("evenodd");for(let[e,i,o]of(r.strokeStyle="#c2baa4",r.lineWidth=7,r.beginPath(),t.base.r))!o&&i>5&&a(e);r.stroke(),r.resetTransform(),r.fillStyle="#ffdd98",r.beginPath(),a([138,120,151,154,138,147,125,154]),r.fill()}),$=e.querySelector(".readout"),Z=e.querySelector(".needle"),J=new ResizeObserver(()=>g=!0);J.observe(e);let ee=()=>{O?.kill(),O=null,V=0,B=0},et=(e,t=1.55,a=null)=>{let i,o;ee();let r={...f},n={...f,...e},l={t:0};n.yaw=(i=r.yaw)+Math.atan2(M((o=n.yaw)-i),k(o-i));let c=S(r.x-n.x,r.z-n.z);if(!t){Object.assign(f,n),g=!0,a?.();return}O=s.os.to(l,{t:1,duration:t,ease:"power2.inOut",onUpdate:()=>{for(let e of Object.keys(r))f[e]=r[e]+(n[e]-r[e])*l.t;f.range+=M(C*l.t)*q(2750,.32*c),g=!0},onComplete:()=>{O=null,a?.()}})},ea=[],ei=(e,t,a,i={})=>{e.addEventListener(t,a,i),ea.push(()=>e.removeEventListener(t,a,i))},eo=e=>e.target.closest?.("button,a,input,select,.no-map")||y().intro||y().panel;ei(e,"contextmenu",e=>e.preventDefault()),ei(e,"wheel",e=>{eo(e)||y().walk||(e.preventDefault(),ee(),A=performance.now()+145,f.range=(0,c.qE)(f.range*Math.exp((0,c.qE)(.0012*e.deltaY,-.55,.55)),11,21800),g=!0)},{passive:!1});let er=()=>{let[e,t]=[...X.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,d:S(e.x-t.x,e.y-t.y)}};function en(t,a){let i=f.range/e.clientHeight*.92;f.x-=(t*k(f.yaw)+a*M(f.yaw))*i,f.z-=(a*k(f.yaw)-t*M(f.yaw))*i}function el(a){if(X.has(a.pointerId)&&(X.delete(a.pointerId),L=null,"pointerup"===a.type&&!N&&performance.now()-K<450&&!y().walk&&!y().compare)){let i=e.getBoundingClientRect(),o=new l.tBo;o.setFromCamera(new l.I9Y((a.clientX-i.x)/i.width*2-1,-(2*((a.clientY-i.y)/i.height))+1),n);let r=1/0,s;for(let e of z.zn){if(!(0,z.RK)(e.id,y().year))continue;if(e.mall){let a=(0,v.eW)(v.IX[e.id],o.ray,t.H(e.x,e.z),u.nx);a<r&&(r=a,s=e);continue}let[a,i,,d]=(0,c.qi)(e),f="bridge"===e.id?27:"gdk"===e.id?38:"station"===e.id?37:"theatre"===e.id?22:16,p=new l.NRn(new l.Pq0(a-f,0,i-f),new l.Pq0(a+f,d+t.H(a,i),i+f)),m=o.ray.intersectBox(p,new l.Pq0);m&&m.distanceTo(n.position)<r&&(r=m.distanceTo(n.position),s=e)}s&&!y().clean&&y().choose(s)}}function es(i,r=!1){var d;let u,C,E,R,N,F,L,B,K,J,ee,et=y();if(j||!e.clientWidth||!e.clientHeight)return;let ea=q(.12,(i-T)/1e3),ei=Y.size||et.stick?.x||et.stick?.y;if(!r&&!g&&!ei&&!V&&!O&&i-T<(o?54:132)||!r&&!o&&i-T<35)return;let eo=e.clientWidth,er=e.clientHeight;if(T=i,g=!1,V&&(f.yaw+=V*ea),ei&&!et.panel&&!et.intro){let e=(e,t)=>Number(Y.has(e))-Number(Y.has(t)),a=e("KeyW","KeyS")+e("ArrowUp","ArrowDown")-(et.stick?.y||0),i=e("KeyD","KeyA")+e("ArrowRight","ArrowLeft")+(et.stick?.x||0),o=ea*(Y.has("ShiftLeft")?2.45:1)*(et.walk?4.7:P(14,.6*f.range));if(a||i){let e=f.x+(i*k(f.yaw)-a*M(f.yaw))*o,r=f.z-(a*k(f.yaw)+i*M(f.yaw))*o;et.walk&&t.blocked(e,r,et)||(f.x=e,f.z=r),et.walk&&(f.y=(0,b.VQ)(f.x,f.z,et.year),et.soundStep?.())}et.walk||(f.range=(0,c.qE)(f.range+e("KeyE","KeyQ")*o,11,22e3))}f.x=(0,c.qE)(f.x,-17900,8820),f.z=(0,c.qE)(f.z,-6600,12700),i-D>250&&(t.stream(f,et),D=i),W!==et.year&&(W=et.year,_.v=.12,s.os.to(_,{v:1,duration:.72,onUpdate:()=>g=!0}));let en=(d=t.H,u=f.pitch,C=f.yaw,E=f.range,R=-m(C)*p(u),N=-m(u),F=-p(C)*p(u),L=f.x-R*E,B=d(f.x,f.z)+f.y-N*E,K=f.z-F*E,et.walk||(B=x(B,d(L,K)+1.65)),J=et.detail&&eo>780?w(215,.17*eo):0,ee=et.detail&&eo<=780?-(.126*er):0,n.fov=et.walk?70:et.fov,n.near=et.walk?.095:x(.32,.002*E),n.far=46e3,n.position.set(L,B,K),n.up.set(0,1,0),n.lookAt(L+R,B+N,K+F),n.aspect=eo/er,n.setViewOffset(eo,er,J,-ee,eo,er),n.updateProjectionMatrix(),n.updateMatrixWorld(),{x:L,y:B,z:K,fx:R,fy:N,fz:F,rx:p(C),rz:-m(C),lens:.5*er/Math.tan(n.fov*h/360),offset:J,off:ee});if(o)for(let e of[...z.zn,...et.extras])e.model&&1200>S(e.x-f.x,e.z-f.z)&&a.model(e,t.H);function el(e,o){let l={...et,year:e,interacting:!r&&!!(ei||V||O||X.size||i<A),lift:2026===e&&et.compare?1:_.v},s=t.layout(f,{...l,year:et.year},e);et.traffic&&(s=[...s,{id:"motion",v:(0,c.Eb)(t,l,f,i/1e3)}]),a.paint(s,n,en,eo,er,f,l,i/1e3,o)}if(el(et.year,[0,et.compare?et.split:1]),et.compare&&el(2026,[et.split,1-et.split]),a.done(),!function(e,a,i){let o=[e.layers.join(","),e.year,e.labels,e.pin?.name,e.focus,e.extras?.length,e.detail,e.compare,e.clean,e.walk,Math.floor(f.x/400),Math.floor(f.z/400)].join(":");if(o!==I&&(I=o,Q.replaceChildren(),H=[],e.labels&&!e.clean&&!e.detail&&!e.compare&&!e.walk)){let a=e.pin?[e.pin]:[];for(let i of(a=a.concat(z.zn.filter(t=>e.layers.includes(t.mall?z.cp:0)&&(0,z.RK)(t.id,e.year))),2026===e.year&&(a=a.concat(e.extras,t.poi.filter(([t,a,i,o,r,n])=>!v.J0.has(n)&&e.layers.includes(o)&&4950>S(a-f.x,i-f.z)).sort((e,t)=>S(e[1]-f.x,e[2]-f.z)-S(t[1]-f.x,t[2]-f.z)).slice(0,90).map(([e,t,a,i,o,r,n])=>({name:e,short:e,x:t,z:a,cat:i,address:o,id:"osm"+r,osmId:r,osm:n})))),a)){let t=document.createElement("button"),a=document.createElement("span"),o=document.createElement("i");a.textContent=i.short||i.name,t.type="button",t.className="pin"+(e.focus===i.id?" focus":""),t.setAttribute("aria-label",i.short||i.name),i.mall&&(t.classList.add("mallPin"),o.textContent="ТЦ"),i.cat&&(o.style.background="hsl("+37*i.cat+" 39% 78%)",o.textContent=" ОКС☘КГТ+ТИНПО"[i.cat],t.classList.add("category")),t.append(a,o),Q.append(t),t.onclick=()=>y().choose(i),H.push([t,a,i])}}let r=[];for(let[e,o,s]of H){let[d,f,,u]=(0,c.qi)(s),p=new l.Pq0(d,t.H(d,f)+u+2,f).project(n),m=a*(1+p.x)*.5,h=i*(1-p.y)*.5,w=(e,t)=>r.some(([a,i])=>Math.abs(a-m)<e&&Math.abs(i-h)<t),x=p.z>0&&p.z<1&&m>25&&m<a-25&&h>115&&h<i-105&&!w(24,22);e.hidden=!x,x&&(o.hidden=m<82||m>a-82||w(172,65),e.style.left=m+"px",e.style.top=h+"px",r.push([m,h]))}}(et,eo,er),i-U>180){U=i,Z.style.transform="rotate("+f.yaw+"rad)";let e=(0,z.Ol)(f.x,f.z);$.textContent=e[0].toFixed(4)+"\xb0 с. ш.   "+e[1].toFixed(4)+"\xb0 в. д.   /   "+Math.round(en.y)+" м",et.walk&&G(f)}}return ei(e,"pointerdown",t=>{eo(t)||(ee(),e.setPointerCapture(t.pointerId),K=performance.now(),N=X.size>0,X.set(t.pointerId,{x:t.clientX,y:t.clientY}),F={x:t.clientX,y:t.clientY},2===X.size&&(L=er()))}),ei(e,"pointermove",e=>{let t=X.get(e.pointerId);if(!t)return;let a=e.clientX-t.x,i=e.clientY-t.y,o=y();if(S(e.clientX-F.x,e.clientY-F.y)>4&&(N=!0),X.set(e.pointerId,{x:e.clientX,y:e.clientY}),X.size>=2){let e=er();L&&L.d>1&&e.d>1&&!o.walk&&(f.range=(0,c.qE)(f.range*L.d/P(1,e.d),11,22e3),en(e.x-L.x,e.y-L.y)),L=e}else(o.move||e.shiftKey||2===e.buttons)&&!o.walk?en(a,i):(f.yaw-=.005*a,f.pitch=(0,c.qE)(f.pitch+.004*i,o.walk?-1.27:.037,1.51));g=!0}),ei(e,"pointerup",el),ei(e,"pointercancel",el),ei(e,"lostpointercapture",el),ei(window,"keydown",e=>{y().panel||e.target.closest?.("input,textarea,select,.divider")||Y.add(e.code)}),ei(window,"keyup",e=>Y.delete(e.code)),ei(window,"blur",()=>{Y.clear(),X.clear(),L=null}),y().ready({center:()=>et(E),fly:(e,t=1.6,a=!0)=>et(function(e,t=!0){if(v.IX[e.id]&&t)return(0,v.T2)(e.id,innerWidth,innerHeight);let a=(0,c.qi)(e),[i,o,r]=d.l8[e.id]||[.25,215,5];return{x:a[0],z:a[1],y:r,yaw:i,range:(t?o:2.7*o)*(innerWidth<620&&t?1.32:1),pitch:t?"bridge"===e.id?.33:.275:.56}}(e,a),t),go:et,stop:ee,facade:e=>et((0,v.T2)(e.id,innerWidth,innerHeight,!0),.92),zoom:e=>et({range:(0,c.qE)(f.range*e,11,21400)},.36),north:()=>et({yaw:0},.8),tilt:()=>et({pitch:f.pitch>.95?.33:1.425},.8),orbit:()=>{ee();let e=y().focus,t=v.IX[e];if(!t){V=.21;return}let a=(0,v.T2)(e,innerWidth,innerHeight).range*("riviera"===e?1.52:1.26);et({x:t.x,z:t.z,range:a,y:.41*t.height,pitch:.335},.93,()=>{V=.225})},pause:e=>{O&&(e?O.pause():O.play()),e?(B=V,V=0):V=B},walk:e=>{ee();let[a,i,o]=e?(0,c.qi)(e):[f.x,f.z,f.yaw];if(e&&v.IX[e.id]){let t=(0,v.zR)(e.id);a=t.x,i=t.z,o=t.yaw}else if(e&&"bridge"!==e.id){let t={gdk:23,theatre:34,museum:23,cathedral:34,road:20,city:22,station:28}[e.id]||30;a+=M(o)*t,i+=k(o)*t}for(let e=0;e<38&&t.blocked(a,i,y());e++)a+=2*M(o),i+=2*k(o);t.blocked(a,i,y())&&(a=692,i=-448,o=0),et({x:a,z:i,yaw:o,pitch:e&&"bridge"!==e.id?-.16:0,y:(0,b.VQ)(a,i,y().year),range:0},.79)},up:()=>et({y:3,range:384,pitch:.62},.86),get:()=>({...f}),world:t,cam:n,redraw:()=>g=!0,gl:o,snap:()=>{es(performance.now(),!0);let t=e.querySelector("canvas:not(.mini)"),a=document.createElement("canvas");a.width=t.width,a.height=t.height;let i=a.getContext("2d");i.drawImage(t,0,0),i.fillStyle="#172023aa",i.fillRect(0,a.height-33,287,33),i.fillStyle="#fff",i.font="14px sans-serif",i.fillText("БИЙСК 3D  •  \xa9 OpenStreetMap contributors",9,a.height-11);let o=document.createElement("a");o.download="Biysk-3D.png",o.href=a.toDataURL(),o.click()},intro:e=>{for(let[t,a,i,o,r,n,l]of(ee(),Object.assign(f,{x:-3900,z:3530,y:0,yaw:-1.9,range:16900,pitch:1.18}),O=s.os.timeline({onUpdate:()=>g=!0,onComplete:()=>{O=null,e()}}),[[-860,1550,0,4250,-2.16,.85,2.4],[460,612,7,770,-3.91,.37,2.55],[221,42,12,351,-4.58,.36,2.24],[692,-477,15,155,-2.57,.32,2.65],[E.x,E.z,E.y,E.range,E.yaw,E.pitch,2.15]]))O.to(f,{x:t,z:a,y:i,yaw:r,pitch:n,duration:l,range:o,ease:"power1.inOut"})}}),t.stream(f,y()),{draw:es,dispose(){j=!0,ee(),s.os.killTweensOf(_),J.disconnect(),ea.forEach(e=>e()),a.dispose()}}}function j({div:e,opts:t}){let i=(0,r.D)(e=>e.gl),n=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let o=!0;return(0,c.p)().then(r=>{o&&(n.current=R(e.current,new c.HK(r),function(e){let t=new l.Z58,i=new l.dth(0xfffcf8,0xbcafa2,1.6),o=new l.ZyN(0xffdda8,2.4),r=function(){let e=new Uint8Array(16384);for(let t=0;t<e.length;t++)e[t]=Math.round(255*(0,u.tW)(t+83));let t=new l.GYF(e,128,128,l.VT0);t.magFilter=t.minFilter=l.k6q,t.wrapS=t.wrapT=l.GJx,t.needsUpdate=!0;let a={cloudField:{value:t},clock:{value:0},overcast:{value:0},tint:{value:new l.Q1f},sunTint:{value:new l.Q1f},sunDir:{value:new l.Pq0},rays:{value:6}},i=new l.BKk({uniforms:a,transparent:!0,side:l.hsX,depthWrite:!1,depthTest:!1,vertexShader:`
   varying vec3 ray;
   void main(){
    ray=position;
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);
    gl_Position.z=gl_Position.w;
   }`,fragmentShader:`
   uniform sampler2D cloudField;
   uniform vec3 tint,sunTint,sunDir;
   uniform float clock,overcast;
   uniform int rays;
   varying vec3 ray;
   float field(vec3 p){
    vec3 base=floor(p);
    vec3 f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 shift=vec2(37.,17.);
    vec2 u=(base.xz+f.xz+shift*base.y+.5)/128.;
    return mix(texture2D(cloudField,u).r,texture2D(cloudField,u+shift/128.).r,f.y);
   }
   void main(){
    vec3 d=normalize(ray);
    float h=cameraPosition.y;
    if((h<920.&&d.y<=0.)||(h>1750.&&d.y>=0.))discard;
    float slope=abs(d.y)<.001?.001:d.y;
    float a=(920.-h)/slope;
    float b=(1750.-h)/slope;
    float start=max(0.,min(a,b));
    float stop=min(33000.,max(a,b));
    if(start>=stop)discard;
    float stepLen=(stop-start)/float(rays);
    vec3 lit=vec3(0.);
    float trans=1.;
    float glow=pow(max(0.,dot(d,sunDir)),8.);
    for(int i=0;i<9;i++){
     if(i>=rays||trans<.045)break;
     vec3 p=cameraPosition+d*(start+stepLen*(float(i)+.5));
     float cover=max(0.,1.-pow(abs(p.y-1335.)/415.,2.));
     vec3 q=(p+vec3(clock*11.,0.,clock*4.))*vec3(.00075,.0013,.00075);
     float n=field(q)*.61+field(q*2.7)*.27+field(q*6.8)*.12;
     float cloud=smoothstep(.546-.18*overcast,.78-.13*overcast,n)*cover;
     float alpha=1.-exp(-cloud*min(1.32,stepLen*.006));
     vec3 light=mix(tint*.78,sunTint,(p.y-920.)/830.)+sunTint*glow*.21;
     lit+=light*alpha*trans;
     trans*=1.-alpha;
    }
    float opacity=(1.-trans)*(1.-smoothstep(16500.,33000.,start));
    if(opacity<.003)discard;
    gl_FragColor=vec4(lit/max(.001,1.-trans),opacity*.87);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),o=new l.eaF(new l.iNn(2,2,2),i);return o.frustumCulled=!1,o.renderOrder=10,{mesh:o,update:function(e,t,r,n,l){let s=e.position.y>910;i.depthTest=!s,o.visible=!t.white&&(s||e.getWorldDirection(a.sunDir.value).y>-.55),o.visible&&(a.clock.value=r,a.overcast.value=+(0!==t.weather),a.rays.value=[4,6,9][t.quality],a.tint.value.setHex(n),a.sunDir.value.set(0===t.day?.73:-.73,.32,-.37).normalize(),a.sunTint.value.setHex(l).multiplyScalar(4===t.day?.09:t.weather?.76:1.28))},dispose(){o.geometry.dispose(),i.dispose(),t.dispose()}}}();t.add(i,o,o.target,r.mesh),t.fog=new l.jUj(0xbfd2d1,800,5500);let n=new Map,s=new Set,d=new l.PPD,p=new l.kn4,m=new l.NRn,h={tick:{value:0},night:{value:0},season:{value:2},model:{value:0},bridgeOn:{value:0}};function w(e){let t=new l.G_z({vertexColors:!0,side:l.$EB,flatShading:!0});return t.customProgramCacheKey=()=>e?"sel":"base",t.onBeforeCompile=t=>{Object.assign(t.uniforms,h),t.vertexShader="attribute float role; varying float roleV; varying vec2 faceV; varying vec3 wp; uniform float tick;\n"+t.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
    #ifdef USE_INSTANCING_COLOR
     // The crown gets the instance tint directly. Keep bark independent.
     vColor.rgb=role>0.5 ? instanceColor.rgb : color.rgb;
    #endif
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
    roleV=role; faceV=uv; wp=position;
    #ifdef USE_INSTANCING
     wp=(instanceMatrix*vec4(position,1.)).xyz;
    #endif
    if(abs(role-4.)<.1||abs(role-18.)<.1) transformed.x+=.058*sin(1.7*tick+wp.x*.2+wp.y*.25);
    `),t.fragmentShader="varying float roleV; varying vec2 faceV; varying vec3 wp; uniform float tick,night,season,model,bridgeOn;\n"+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float r=floor(roleV+.5);
    if(r>=12. && r<=15. && model<.5){
     // Both triangles of a wall share local floor and window coordinates.
     vec2 cell=fract(faceV);
     float awning=1.-step(1.,faceV.y);
     float halfW=r==15. ? mix(.25,.414,awning) : (r==14. ? .392 : (r==13. ? .214 : .246));
     float halfH=r==14. ? .156 : (r==15. ? mix(.247,.34,awning) : .247);
     vec2 local=abs(cell-vec2(.5,r==14. ? .34 : .47));
     vec2 px=clamp(fwidth(faceV),vec2(.004),vec2(.27));
     vec2 edge=(local-vec2(halfW,halfH))/px;
     float glass=1.-smoothstep(-.48,.5,max(edge.x,edge.y));
     vec2 rim=edge-.039/px;
     float frame=1.-smoothstep(-.48,.5,max(rim.x,rim.y));
     float detail=1.-smoothstep(.071,.23,px.x+px.y);
     float fade=(1.-smoothstep(.32,1.33,max(px.x,px.y)))*(1.-smoothstep(600.,1820.,distance(cameraPosition,wp)));
     float seed=fract(52.982*fract(dot(floor(faceV)+floor(diffuseColor.rg*133.),vec2(.06711,.005837))));
     vec3 stucco=diffuseColor.rgb;
     if(r==13.)stucco*=1.-.113*detail*(1.-smoothstep(.015,.16,fract(faceV.y*16.)));
     if(r==12.)stucco*=1.-.16*detail*(1.-smoothstep(.009,.037,cell.y));
     vec3 pane=mix(vec3(.045,.089,.115),vec3(.16,.261,.31),seed)*(.74+.35*cell.y);
     float trim=1.-smoothstep(.01,.027,min(local.x,abs(cell.y-.36)));
     float lit=night*step(.596,seed);
     pane=mix(pane,vec3(.55,.35,.17),lit);
     pane=mix(pane,vec3(.475,.442,.396),trim*detail*.91);
     vec3 casing=mix(stucco,mix(stucco,vec3(.85,.802,.681),.75),frame*detail);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(casing,pane,glass),fade);
     totalEmissiveRadiance+=vec3(.97,.51,.168)*lit*glass*fade*(.48+.38*seed)*(1.-.65*trim*detail);
    }
    if(model<.5 && r==16.)totalEmissiveRadiance+=vec3(1.,.61,.268)*night*1.14;
    if(r==17.)diffuseColor.rgb=mix(diffuseColor.rgb,season<.5 ? vec3(.43,.51,.59) : vec3(.103,.118,.064),.51);
    if(model<.5 && (r==1. || r==3. || r==7.)){
     // Continuous low-contrast surface detail. Filter out frequencies smaller
     // than a pixel, particularly when looking along a lawn in walking mode.
     vec2 pixel=fwidth(wp.xz);
     float detail=1.-smoothstep(.085,.44,max(pixel.x,pixel.y));
     vec2 uv=wp.xz*2.7;
     float grain=sin(uv.x+.63*uv.y)*sin(uv.y*1.91-.28*uv.x);
     diffuseColor.rgb*=1.+grain*.025*detail;
    }
    if (r>3.5 && r<4.5) {
     if(season>2.5) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.162+diffuseColor.g*.53,.018),.72);
     if(season<1.5) diffuseColor.rgb+=vec3(.08,.15,.02);
    }
    if(season<.5 && (r==1. || r==3. || r==4. || r==18.))diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,1.),r==4. || r==18. ? .61 : .91);
    if((r==4. || r==18.) && model<.5){
     // Soft ambient light through the leaves, including backlit crowns.
     totalEmissiveRadiance+=diffuseColor.rgb*mix(.157,.055,night);
    }
    if(model>.5) diffuseColor.rgb=r==5. ? vec3(.28,.35,.4) : r==7. ? vec3(.55) : vec3(.88,.87,.82);
    if(r==2.&&model<.5){
     float wave=sin(wp.x*.77+tick+wp.z*.16)*sin(wp.z*2.7+tick+wp.x*.81);
     vec2 footprint=fwidth(wp.xz);
     wave*=1.-smoothstep(.18,1.9,max(footprint.x,footprint.y));
     float shine=pow(max(0.,wave),9.);
     float fresnel=pow(1.-clamp(normalize(cameraPosition-wp).y,0.,1.),3.);
     diffuseColor.rgb=season==0. ? vec3(.48,.66,.72) : mix(vec3(.028,.158,.205),vec3(.49,.57,.61),fresnel*.87)*(.94+wave*.114);
     totalEmissiveRadiance+=vec3(.67,.61,.41)*shine*.24*(1.+night);
     if(night>.5&&bridgeOn>.5&&season>.5){
      vec2 coord=wp.xz-vec2(461.,614.);
      vec2 axis=vec2(.637,.771);
      vec2 direction=normalize(wp.xz-cameraPosition.xz+vec2(.001));
      float side=dot(coord,vec2(axis.y,-axis.x));
      float along=dot(coord,axis)+wave*1.35;
      float reflectX=along+dot(direction,axis)*min(abs(side),42.);
      float stripe=abs(mod(reflectX+256.+13.,26.)-13.);
      float falloff=exp(-abs(side)*.029)*(1.-smoothstep(228.,267.,abs(along)));
      totalEmissiveRadiance+=vec3(1.,.51,.15)*falloff*(.034+pow(abs(wave),2.)*1.7*exp(-stripe*.59));
     }
    }
    if(r==5.||r==6.)totalEmissiveRadiance+=night*vec3(1.,.51,.167)*(.5+.5*abs(sin(floor(wp.x/3.)+floor(wp.z/3.)*4.)));
    if(r==7.)totalEmissiveRadiance+=night*vec3(.135,.078,.029);
    if(r==11.)totalEmissiveRadiance+=diffuseColor.rgb;
    if(r==16.&&model<.5)totalEmissiveRadiance+=night*diffuseColor.rgb*.76;
    if(r==19.&&model<.5){
     vec3 rd=normalize(cameraPosition-wp);
     float skyline=smoothstep(-.25,.25,-rd.y);
     float sheen=.4+.6*pow(abs(sin(wp.x*.061-wp.z*.037+rd.x*2.7)),4.);
     totalEmissiveRadiance+=mix(vec3(.016,.033,.062),vec3(.11,.2,.29),skyline)*sheen*(1.-night*.85);
    }
    ${e?"totalEmissiveRadiance+=vec3(.13,.065,.016);":""}
   `)},t}let v=w(!1),b=w(!0),z=Uint8Array.from({length:256},(e,t)=>Math.round(255*l.ppV.colorSpaceToWorking(new l.Q1f(t/255,0,0),l.er$).r));function k(e,t=null,a=!1){let i=e.length/4,o=t&&t.attributes.position.count>=i;t&&!o&&t.dispose();let r=o?t:new l.LoY,n=a?3072*Math.ceil(i/3072):i;function s(e,t,c,d=!1){if(o){let t=r.attributes[e];return t.clearUpdateRanges(),t.addUpdateRange(0,i*c),t.needsUpdate=!0,t.array}let f=new l.THS(new t(n*c),c,d);return a&&f.setUsage(l.Vnu),r.setAttribute(e,f),f.array}let c=s("position",Float32Array,3),d=s("color",Uint8Array,3,!0),f=s("role",Uint8Array,1),u=s("normal",Int8Array,3,!0),p=s("uv",Uint16Array,2),m=0;for(let t=0,a=0;t<i;t+=3,a+=12){let o=e[a+3],r=o>>>24,n=z[o>>16&255],l=z[o>>8&255],s=z[255&o],h=e[a],w=e[a+1],y=e[a+2],g=e[a+4]-h,v=e[a+5]-w,b=e[a+6]-y,k=e[a+8]-h,M=e[a+9]-w,C=e[a+10]-y,S=v*C-b*M,q=b*k-g*C,P=g*M-v*k,E=127/(Math.sqrt(S*S+q*q+P*P)||1);S=Math.round(S*E),q=Math.round(q*E),P=Math.round(P*E);for(let i=0;i<3;i++){let o=(t+i)*3,p=a+4*i;c[o]=e[p],c[o+1]=e[p+1],c[o+2]=e[p+2],f[t+i]=r,d[o]=n,d[o+1]=l,d[o+2]=s,u[o]=S,u[o+1]=q,u[o+2]=P}if(a>=m&&r>=12&&r<=15&&t+6<=i){let e=Math.sqrt(k*k+C*C),i=e<1.6?0:x(1,Math.round(e/3.32)),o=x(1,Math.round((M-.5)/3.2)),r=2*t;p[r+1]=p[r+7]=p[r+11]=o,p[r+4]=p[r+8]=p[r+10]=i,m=a+24}}return r.setDrawRange(0,i),r}let M=null,C=0;e.shadowMap.type=l.QP0,e.shadowMap.autoUpdate=!1;let S="",q=new Map,P,E=!0,R=e=>e.traverse(e=>{for(let t of(e.geometry?.dispose(),[].concat(e.material||[]))){for(let e of Object.values(t))e?.isTexture&&e.dispose();t.dispose()}});return{async model(i,o){if(!q.has(i.id)){q.set(i.id,null);try{let{loader:r}=await (P??=async function(){let[{GLTFLoader:t},{DRACOLoader:i},{KTX2Loader:o}]=await Promise.all([a.e(654).then(a.bind(a,9654)),a.e(852).then(a.bind(a,1852)),a.e(920).then(a.bind(a,2920))]),r=new i().setDecoderPath("/codecs/").setWorkerLimit(2),n=new o().setTranscoderPath("/codecs/").setWorkerLimit(2).detectSupport(e);return{loader:new t().setDRACOLoader(r).setKTX2Loader(n),dispose(){r.dispose(),n.dispose()}}}());if(!E)return;let{scene:n}=await r.loadAsync(i.model);if(!E)return void R(n);let s=new l.NRn().setFromObject(n),c=s.getCenter(new l.Pq0);n.position.set(i.x-c.x,o(i.x,i.z)-s.min.y,i.z-c.z),t.add(n),q.set(i.id,n)}catch{}}},paint(a,w,x,z,P,E,R,j,T){let A=4===R.day,D=Math.min(devicePixelRatio,[1,1.42,2][R.quality],Math.sqrt([82e4,175e4,315e4][R.quality]/(z*P)));e.getPixelRatio()!==D&&e.setPixelRatio(D),(e.domElement.width!==Math.floor(z*D)||e.domElement.height!==Math.floor(P*D))&&e.setSize(z,P,!1),e.setScissorTest(!0),e.setScissor(T[0]*z,0,Math.ceil(T[1]*z),P),h.bridgeOn.value=+(R.year>=1964),h.tick.value=j,h.night.value=+A,h.model.value=+R.white,h.season.value=R.season;let H=y[R.day];R.weather&&!A&&(H=4===R.weather?0xbbc5c6:0x9daaad),r.update(w,R,j,H,g[R.day]),e.setClearColor(H,1),t.fog.color.setHex(H),t.fog.near=.75*E.range,t.fog.far=1.52*E.range+(4===R.weather?455:R.weather?1940:5300),o.intensity=A?.48:R.weather?.84:2.5,i.intensity=A?.32:1===R.day?1.95:1.55,i.color.setHex(A?7837915:0xfff6e5),o.color.setHex(g[R.day]),o.position.set(E.x+(0===R.day?250:-250),[100,380,176,77,195][R.day],E.z-125),o.target.position.set(E.x,0,E.z),e.shadowMap.enabled=R.quality>0&&E.range<1100&&!A,o.castShadow=e.shadowMap.enabled;let I=(0,c.qE)(E.range,94,590),N=2===R.quality?2048:1024;for(let e of(N!==o.shadow.mapSize.x&&(o.shadow.map?.dispose(),o.shadow.map=null,o.shadow.mapSize.setScalar(N)),Object.assign(o.shadow.camera,{left:-I,right:I,bottom:-I,top:I,near:1,far:1300}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.105,o.shadow.bias=-3e-4,M&&(M.visible=!1),n.values()))e.visible=!1;for(let e of q.values())e&&(e.visible=2026===R.year);for(let{v:e,id:i,mode:o,bounds:r}of(d.setFromProjectionMatrix(p.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),a)){if(r&&(m.min.set(r.x,r.y,r.z),m.max.set(r.r,r.t,r.b),!d.intersectsBox(m)||m.distanceToPoint(w.position)>t.fog.far+400)){n.has(e)&&s.add(e);continue}if(q.get(i)&&2026===R.year)continue;let a=n.get(e)||function(e,a){let i;if(["grove","trees","leaves","fir"].includes(a)){let t=new u.M$,o=new l.kn4,r=new l.Q1f,n=new l.Pq0;(0,f.Hx)(t,0,0,0,10,0xffffe0,"grove"===a?0:"trees"===a?1:2,"fir"===a),i=new l.ZLX(k(t.end()),v,e.length/5);for(let t=0;t<e.length;t+=5){let a=e[t+3]/10;o.makeRotationY(.32*e[t]).scale(n.setScalar(a)).setPosition(e[t],e[t+1],e[t+2]),i.setMatrixAt(t/5,o),i.setColorAt(t/5,r.setHex(e[t+4]))}i.computeBoundingSphere()}else{if("motion"===a)return M?M.geometry=k(e,M.geometry,!0):((M=new l.eaF(k(e,null,!0),v)).frustumCulled=!1,t.add(M)),M;i=new l.eaF(k(e),v)}return t.add(i),n.set(e,i),"ground"!==a&&"roads"!==a&&C++,i}(e,i);"motion"!==i&&s.add(e),a.visible=!0,a.scale.y=1===o?R.lift??1:1,a.castShadow=o>0&&"grove"!==i&&"far"!==i&&"outer"!==i,a.receiveShadow=!0,a.material=i===R.focus?b:v}let F=e.shadowMap.enabled?[E.x,E.z,I,R.year,R.day,R.future,!1!==R.trees,R.lift,N,C].join(":"):"";e.shadowMap.needsUpdate=!!F&&F!==S,S=F,e.render(t,w),e.setScissorTest(!1)},done(){for(let[e,a]of n)s.has(e)||(t.remove(a),a.geometry.dispose(),a.dispose?.(),n.delete(e));s.clear()},dispose(){for(let e of(E=!1,P?.then(e=>e.dispose()).catch(()=>{}),q.values()))e&&R(e);for(let e of n.values())e.geometry.dispose(),e.dispose?.();M?.geometry.dispose(),r.dispose(),o.shadow.dispose(),v.dispose(),b.dispose(),t.clear()}}}(i),t,!0))}).catch(()=>t.current.failed()),()=>{o=!1,n.current?.dispose()}},[]),(0,r.F)(()=>n.current?.draw(performance.now()),1),null}function T({div:e,opts:t}){let a=(0,o.useRef)(null);return(0,o.useEffect)(()=>{let i=!0,o,r;return Promise.all([(0,c.p)(),async function(e){let{instance:t}=await WebAssembly.instantiate(await fetch("/city.wasm?v=4").then(e=>e.arrayBuffer())),a=t.exports,i=e.getContext("2d",{alpha:!1}),o=new Float32Array(a.memory.buffer,a.stream(),192e3),r,n,s,c=[],d=-10,f=new l.PPD,u=new l.kn4,p=new l.NRn;return{paint(t,l,m,h,x,y,g,v,b){let z=w([.88,1,1.35][g.quality],Math.sqrt([41e4,11e5,195e4][g.quality]/(h*x)))*(g.interacting?[.72,.8,.88][g.quality]:1),k=Math.floor(h*z),M=Math.floor(x*z);k===e.width&&M===e.height&&r||(e.width=k,e.height=M,r=i.createImageData(k,M),n=new Uint8ClampedArray(a.memory.buffer,a.frame(),k*M*4));let C=t.filter(e=>"motion"!==e.id),S=[k,M,m.x,m.y,m.z,m.fx,m.fy,m.fz,m.offset,m.off,m.lens,g.year,g.day,g.season,g.white,g.weather,g.lift,g.focus,y.range].join(":"),q=!g.compare&&s===S&&v-d<.82&&C.length===c.length&&C.every((e,t)=>e.v===c[t].v);q?a.replay():a.start(k,M,m.x,m.y,m.z,m.fx,m.fy,m.fz,m.rx,m.rz,m.lens*z,m.offset*z,m.off*z,g.day,g.season,+!!g.white,g.weather,Math.max(2600,2.7*y.range),v),f.setFromProjectionMatrix(u.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse));let P=0;function E(e,t,i){P+=e.length;for(let r=0;r<e.length;r+=o.length){let n=e.subarray(r,r+o.length);o.set(n),a.draw(n.length/4,t,i)}}if(!q)for(let e of C){let t=1===e.mode?g.lift:1,a=+(e.id===g.focus);if(!e.parts){E(e.v,t,a);continue}for(let i of e.parts)p.min.set(i.x,i.y*t,i.z),p.max.set(i.r,i.t*t,i.b),f.intersectsBox(p)&&(p.distanceToPoint(l.position)>Math.max(3e3,3.1*y.range)||E(i.v,t,a))}for(let e of(q||g.compare||g.interacting?(g.compare||g.interacting)&&(s=null):(a.freeze(),d=v,s=S,c=C),this.drawn=P/12,t))"motion"===e.id&&E(e.v,1,0);r.data.set(n),i.putImageData(r,0,0,Math.floor(b[0]*k),0,Math.ceil(b[1]*k),M)},done(){},dispose(){}}}(a.current)]).then(([a,n])=>{if(!i)return;o=R(e.current,new c.HK(a),n,t);let l=()=>{i&&(o.draw(performance.now()),r=requestAnimationFrame(l))};l()}).catch(e=>{console.warn(e),t.current.failed()}),()=>{i=!1,cancelAnimationFrame(r),o?.dispose()}},[]),(0,i.jsx)("canvas",{className:"cpu",ref:a})}function A(e){let t=(0,o.useRef)(e),a=(0,o.useRef)(null),[r]=(0,o.useState)(()=>{try{let e=document.createElement("canvas").getContext("webgl2");return e&&e.getExtension("WEBGL_lose_context")?.loseContext(),!!e}catch{return!1}});return t.current=e,(0,i.jsxs)("div",{ref:a,className:"scene "+(e.walk?"street":"")+(e.move?" panning":""),children:[r?(0,i.jsx)(n.Hl,{gl:{antialias:!0,logarithmicDepthBuffer:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"},children:(0,i.jsx)(j,{div:a,opts:t})}):(0,i.jsx)(T,{div:a,opts:t}),(0,i.jsx)("div",{className:"labels"}),(0,i.jsx)("canvas",{className:"mini",width:276,height:276,hidden:!e.walk||e.clean}),(0,i.jsx)("div",{className:"readout",hidden:e.clean||e.detail||e.compare}),(0,i.jsx)("button",{title:"На север","aria-label":"На север",className:"north",hidden:e.clean||e.intro||e.detail||e.walk||e.compare,onClick:e.north,children:(0,i.jsxs)("span",{className:"needle",children:[(0,i.jsx)("b",{children:"С"}),(0,i.jsx)("i",{})]})})]})}}}]);