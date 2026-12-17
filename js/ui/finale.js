// Phase 4 · Das große Weihnachtsfinale. One overlay above the hall: a cloned hall "world" (camera = transform),
// the layered chest, a 16:10 composition box for light and frames, particles, UI, letter and voucher.
// Progress is dispatched before every animation; skipping or closing never loses the gift.
import {FINALE_TEXT as T,FINALE_ASSETS as A,FINALE_MUSIC,CHEST_LAYOUT as CL,FRAME_LAYOUT,FINALE_TIMING as TM,MUSIC_LEVELS as ML} from '../../data/finale.js';
import {sealArt as goldSeal} from './seal.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {esc,openDialog,button} from './dom.js';
import {dropCloth} from './cloth.js';

const SEALS=['seal1','seal2','seal3'],ROMAN=['I','II','III'],SIDES=['links','in der Mitte','rechts'];
const has=p=>AVAILABLE_ASSETS.includes(p);
// Decode every finale illustration ahead of time, so nothing pops in during the sequence.
let warm=null;
const preload=()=>warm||=Promise.all([A.backdrop,A.parchment,A.seal,A.chestBase,A.chestLid,...A.frames,...A.cloths].filter(has).map(p=>{const i=new Image();i.src=p;return i.decode().then(()=>i,()=>null);}));
const img=(p,cls)=>'<img class="'+cls+'" alt="" src="'+p+'" draggable="false">';
const sealArt=i=>'<span class="fs-seal">'+goldSeal(i)+'</span>';
const ORN='<defs><linearGradient id="fin-gold" x1="0" x2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#ffcf63"/><stop offset="1" stop-color="#fff0b8"/></linearGradient><filter id="fin-glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#fin-glow)" fill="none" stroke="url(#fin-gold)" stroke-linecap="round"><path class="fo-frame" pathLength="1" d="M122 392H1078Q1090 392 1090 404V686Q1090 698 1078 698H122Q110 698 110 686V404Q110 392 122 392Z"/><path class="fo-rim" pathLength="1" d="M72 346H1128"/><path class="fo-vine" pathLength="1" d="M146 668C176 590 128 520 168 470S250 440 236 482"/><path class="fo-vine" pathLength="1" d="M1054 668C1024 590 1072 520 1032 470S950 440 964 482"/><path class="fo-vine" pathLength="1" d="M372 654Q600 596 828 654"/><path class="fo-link" pathLength="1" d="M312 520Q455 450 598 520"/><path class="fo-link" pathLength="1" d="M598 520Q742 450 885 520"/></g>';
const DIVIDER='<svg class="orn-divider" viewBox="0 0 240 24" aria-hidden="true"><path d="M8 12H92M148 12H232M96 12c6-8 14-8 18 0M144 12c-6-8-14-8-18 0" fill="none"/><path d="M120 3l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7-5.9-3.7-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z"/></svg>';
const CORNERS='<i class="orn-c tl"></i><i class="orn-c tr"></i><i class="orn-c bl"></i><i class="orn-c br"></i>';
const parchStyle=()=>has(A.parchment)?' raster" style="background-image:url(\''+A.parchment+'\')':'';
export function voucherHTML(){
 const v=T.voucher;
 return '<div class="fv-card parch'+parchStyle()+'">'+CORNERS+'<p class="fv-kicker">'+esc(v.title)+'</p>'+DIVIDER+'<h3 class="fv-main">'+esc(v.main)+'</h3><p class="fv-sub">'+esc(v.sub)+'</p><div class="fv-triptych" aria-hidden="true">'+A.frames.map(p=>'<span><i></i>'+img(p,'')+'</span>').join('')+'</div><p class="fv-foot">'+T.lines.map(esc).join(' ')+'</p></div>';
}
function letterHTML(){
 const L=T.letter;let n=0;const p=(cls,t)=>'<p class="'+cls+'" style="--i:'+(n++)+'">'+esc(t)+'</p>';
 return CORNERS+DIVIDER+p('fl-salute',L.salutation)+L.paragraphs.map(t=>p('fl-p',t)).join('')+p('fl-close',L.closing)+p('fl-sign',L.signature);
}
export function printCard(card){
 const done=()=>{document.body.classList.remove('printing');card.classList.remove('print-me');removeEventListener('afterprint',done);};
 card.classList.add('print-me');document.body.classList.add('printing');addEventListener('afterprint',done);print();
}
function createMotes(canvas,calm){
 const ctx=canvas.getContext('2d'),em=new Map();let ps=[],raf=0,last=0,W=0,H=0;
 const sprite=document.createElement('canvas');sprite.width=sprite.height=32;
 {const g=sprite.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,250,228,1)');r.addColorStop(.28,'rgba(255,214,128,.8)');r.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=r;g.fillRect(0,0,32,32);}
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);};
 const spawn=(e,n)=>{const r=e.rect();if(!r)return;for(let k=0;k<n;k++)ps.push({x:r.x+Math.random()*r.w,y:r.y+Math.random()*r.h,vx:(Math.random()-.5)*(e.drift||14),vy:-(e.speed||30)*(.6+Math.random()*.8),t:0,life:(e.life||4)*(.6+Math.random()*.8),s:(e.size||5)*(.5+Math.random()),ph:Math.random()*6});};
 function tick(t){
  raf=requestAnimationFrame(tick);const dt=Math.min(.05,(t-(last||t))/1000);last=t;
  for(const e of em.values()){e.acc=(e.acc||0)+e.rate*dt;const n=Math.floor(e.acc);if(n){e.acc-=n;spawn(e,n);}}
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  ps=ps.filter(p=>(p.t+=dt)<p.life);if(ps.length>400)ps.splice(0,ps.length-400);
  for(const p of ps){p.x+=(p.vx+Math.sin(p.ph+p.t*1.6)*8)*dt;p.y+=p.vy*dt;ctx.globalAlpha=Math.sin(Math.PI*p.t/p.life)*.9;const s=p.s*2;ctx.drawImage(sprite,p.x-s/2,p.y-s/2,s,s);}
 }
 if(!calm){size();addEventListener('resize',size);raf=requestAnimationFrame(tick);}
 return {set(name,e){if(!calm)em.set(name,e);},drop(name){em.delete(name);},burst(rect,n,o={}){if(!calm)spawn({...o,rect:()=>rect},n);},destroy(){cancelAnimationFrame(raf);removeEventListener('resize',size);}};
}
export function createFinale({getState,dispatch,services,render,clearSelection=()=>{}}){
 const st=getState;let cur=null,musicToken=0,musicOn=false,lvl=0,fadeRaf=0;
 const reduced=()=>st().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const awake=s=>SEALS.every(id=>s.seals.earned.includes(id));
 // Music: the existing recording owner plays stille-nacht.mp3; we only shape its level.
 function music(){
  if(st().settings.muted)return;const token=++musicToken;lvl=0;
  services.audio.recording(FINALE_MUSIC,{full:true,onStop:()=>{if(token===musicToken)musicOn=false;}});musicOn=true;services.audio.level(0);
 }
 function ramp(target,sec=2,then){
  cancelAnimationFrame(fadeRaf);if(!musicOn){then?.();return;}
  const from=lvl,t0=performance.now(),ms=Math.max(1,sec*1000);
  const step=now=>{const p=Math.min(1,(now-t0)/ms);lvl=from+(target-from)*p*p*(3-2*p);services.audio.level(lvl);if(p<1)fadeRaf=requestAnimationFrame(step);else then?.();};
  fadeRaf=requestAnimationFrame(step);
 }
 function fadeOut(sec=1.8){const token=musicToken;ramp(0,sec,()=>{if(token===musicToken&&musicOn)services.stop();});setTimeout(()=>{if(token===musicToken&&musicOn&&lvl<.05)services.stop();},sec*1000+400);}
 // Hall transformation once all three seals are earned.
 function decorate(root){
  if(cur&&!cur.restage())cur.close();
  if(st().seals.earned.length>1)preload();
  const s=st(),stage=root.querySelector('.stage');if(!stage||s.scene!=='hall'||!awake(s))return;
  const c=stage.querySelector('[data-hotspot="chest"]');
  stage.classList.add('hall-awake');stage.classList.toggle('hall-gifted',s.finale.completed);
  const fx=document.createElement('div');fx.className='hall-fx';fx.setAttribute('aria-hidden','true');fx.style.setProperty('--energy',s.seals.inserted.length/3);
  if(c){fx.style.setProperty('--cx',parseFloat(c.style.left)+parseFloat(c.style.width)/2+'%');fx.style.setProperty('--cy',parseFloat(c.style.top)+parseFloat(c.style.height)/2+'%');}
  const motes=[[34,30],[37,27],[58,28],[61,30],[15,48],[19,52],[22,45],[80,24],[86,32],[72,40],[78,46],[69,52],[83,50],[50,36]];
  fx.innerHTML='<i class="hf-warm"></i>'+motes.map(([x,y],i)=>'<i class="hf-mote" style="left:'+x+'%;top:'+y+'%;--d:'+(7+i%4*1.3)+'s;--delay:'+(-i*1.7)+'s;--sx:'+((i%3-1)*14)+'px"></i>').join('');
  stage.append(fx);
  if(c){const g=document.createElement('i');g.className='hf-chest';g.setAttribute('aria-hidden','true');g.style.cssText=fx.style.cssText;stage.insertBefore(g,c);}
 }
 function journal(root){
  if(!st().finale.completed)return;
  const h=document.createElement('h3');h.textContent='Euer Weihnachtsgeschenk';root.append(h);
  const p=document.createElement('p');p.className='prose';p.textContent='Der Gutschein ist für immer hier aufbewahrt. Das Finale könnt ihr an der geöffneten Weihnachtskiste in der Halle jederzeit erneut erleben.';root.append(p);
  button(T.voucherButton,openVoucher,root,'primary');
 }
 function openVoucher(){
  openDialog(T.voucher.title,root=>{root.insertAdjacentHTML('beforeend',voucherHTML());const a=document.createElement('div');a.className='fin-actions';root.append(a);button('Drucken',()=>printCard(root.querySelector('.fv-card')),a,'fin-btn');});
 }
 function open({inserted=null}={}){
  if(cur)return;preload();
  let stage=document.querySelector('#main .stage'),hot=stage?.querySelector('[data-hotspot="chest"]');
  const mat=hot?.querySelector('.material')||hot;if(!stage||!mat)return;
  const s=st(),calm=reduced(),sr0=stage.getBoundingClientRect(),mr=mat.getBoundingClientRect();
  const F={x:(mr.left-sr0.left)/sr0.width,y:(mr.top-sr0.top)/sr0.height,w:mr.width/sr0.width,h:mr.height/sr0.height};
  const el=document.createElement('div');el.className='fin'+(calm?' calm':'');el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Die Weihnachtskiste');
  for(const [k,v] of Object.entries(TM))el.style.setProperty('--t-'+k,v+'s');
  // World: a frozen copy of the hall (nuts, letter, light) whose transform is the camera.
  const world=stage.cloneNode(true);world.classList.add('fin-world');world.removeAttribute('id');
  world.querySelectorAll('.world-route,.hotspot-label,.hf-chest,[data-hotspot="chest"]').forEach(n=>n.remove());
  for(const n of world.children){n.inert=true;n.setAttribute('aria-hidden','true');}
  const layered=has(A.chestBase)&&has(A.chestLid);
  world.insertAdjacentHTML('beforeend','<div class="fin-dim"></div><div class="fc" style="--energy:'+s.seals.inserted.length/3+'"><div class="fc-aura"></div>'+img(layered?A.chestBase:'assets/objects/weihnachtskiste.png','fc-base')+'<div class="fc-inner"></div><svg class="fc-orn" viewBox="0 0 1200 800" aria-hidden="true">'+ORN+'</svg>'+CL.sockets.map((p,i)=>'<button type="button" class="fc-socket'+(s.seals.inserted.includes(SEALS[i])?' filled':'')+'" style="left:'+p.x+'%;top:'+p.y+'%;width:'+(CL.socketSize+3)+'%" aria-label="Vertiefung '+ROMAN[i]+'"><i class="fc-mark">'+ROMAN[i]+'</i>'+sealArt(i)+'<i class="fc-pulse"></i></button>').join('')+'<div class="fc-seam"></div>'+(layered?img(A.chestLid,'fc-lid'):'')+'</div>');
  if(has(A.backdrop))el.append(Object.assign(document.createElement('img'),{src:A.backdrop,className:'fin-backfill',alt:''}),Object.assign(document.createElement('img'),{src:A.backdrop,className:'fin-backdrop',alt:''}));
  el.append(world);
  const frameArt=i=>(has(A.frames[i])?img(A.frames[i],'ff-frame-img'):'<span class="ff-frame"></span>');
  const clothArt=i=>has(A.cloths[i])?'<span class="ff-cloth raster">'+img(A.cloths[i],'')+'</span>':'<span class="ff-cloth"></span>';
  const delays=[1,0,2];
  el.insertAdjacentHTML('beforeend','<div class="fin-vig"></div><div class="fin-box">'+'<div class="fin-halo"></div><div class="fin-rays"></div>'
   +FRAME_LAYOUT.map((f,i)=>'<button type="button" class="ff ff-'+i+'" style="left:'+f.x+'%;top:'+f.y+'%;width:'+f.w+'%;--tilt:'+f.tilt+'deg;--delay:'+delays[i]*TM.riseStagger+'s" aria-label="Verhülltes Bild '+SIDES[i]+'"><span class="ff-rise"><span class="ff-body"><span class="ff-surface"></span>'+frameArt(i)+'<span class="ff-veil">'+clothArt(i)+'</span></span></span></button>').join('')
   +'<ol class="fin-lines">'+T.lines.map(l=>'<li>'+esc(l)+'</li>').join('')+'</ol></div><canvas class="fin-motes" aria-hidden="true"></canvas>'
   +'<div class="fin-ui"><p class="fin-prompt">'+esc(T.prompt)+'</p><div class="fin-corner"><button type="button" class="fin-btn fin-skip">Überspringen</button><button type="button" class="fin-btn fin-close">Zur Halle</button></div><p class="fin-say" aria-live="polite"></p><div class="fin-tray" role="group" aria-label="Eure Siegel"></div><button type="button" class="fin-btn fin-sound" hidden>Musik einschalten</button><button type="button" class="fin-btn fin-go gold" hidden>Kiste öffnen</button><div class="fin-done"></div></div>'
   +'<section class="fin-letter" aria-label="Ein Brief von Sven und Simon"><div class="fin-sheetwrap"><article class="fl-sheet parch'+parchStyle()+'">'+letterHTML()+'</article><div class="fin-actions fl-actions"></div></div></section>'
   +'<section class="fin-voucher" aria-label="'+esc(T.voucher.title)+'"><div class="fin-sheetwrap">'+voucherHTML()+'<div class="fin-actions fv-actions"></div></div></section>');
  document.body.append(el);
  const q=x=>el.querySelector(x),qa=x=>[...el.querySelectorAll(x)];
  const chest=q('.fc'),box=q('.fin-box'),ui=q('.fin-ui'),sockets=qa('.fc-socket'),frames=qa('.ff'),lines=qa('.fin-lines li');
  const motes=createMotes(q('.fin-motes'),calm),life=new AbortController();
  const say=t=>{q('.fin-say').textContent=t||'';};
  let mode='hall',seq=new AbortController(),selected=null,replaying=false;
  const wait=(sec,signal)=>new Promise((ok,no)=>{const t=setTimeout(ok,(calm?Math.min(sec,.5):sec)*1000);signal.addEventListener('abort',()=>{clearTimeout(t);no(new Error('abort'));},{once:true});});
  const later=(sec,fn)=>wait(sec,seq.signal).then(fn,()=>{});
  const vrect=n=>{const r=n.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};};
  const part=(fx,fy,fw,fh)=>()=>{const r=chest.getBoundingClientRect();return {x:r.left+r.width*fx,y:r.top+r.height*fy,w:r.width*fw,h:r.height*fh};};
  const seamRect=part(.08,CL.seam.y/100-.01,.84,.02),openRect=part(.14,.3,.72,.1);
  hot.style.visibility='hidden';
  function layout(dur=0){
   el.scrollTop=el.scrollLeft=0;
   const sr=stage.getBoundingClientRect(),W=innerWidth,H=innerHeight,bw=Math.min(W,H*1.6),bh=bw/1.6,bx=(W-bw)/2,by=(H-bh)/2;
   Object.assign(world.style,{left:sr.left+'px',top:sr.top+'px',width:sr.width+'px',height:sr.height+'px'});
   const c={x:F.x*sr.width,y:F.y*sr.height,w:F.w*sr.width,h:F.h*sr.height};
   Object.assign(chest.style,{left:c.x+'px',top:c.y+'px',width:c.w+'px',height:c.h+'px'});
   Object.assign(box.style,{left:bx+'px',top:by+'px',width:bw+'px',height:bh+'px'});if(q('.fin-backdrop'))Object.assign(q('.fin-backdrop').style,{left:bx+'px',top:by+'px',width:bw+'px',height:bh+'px'});box.style.setProperty('--bw',bw+'px');
   let k=1,P=null;
   if(mode==='insert'){k=Math.min(sr.width*.56,sr.height*.5*1.5)/c.w;P={x:sr.left+sr.width/2,y:sr.top+sr.height*.44};}
   if(mode==='cinema'){k=bw*CL.stage.w/c.w;P={x:W/2,y:by+bh*CL.stage.y};}
   const tx=P?P.x-sr.left-k*(c.x+c.w/2):0,ty=P?P.y-sr.top-k*(c.y+c.h/2):0;
   el.style.setProperty('--cam',(calm?0:dur)+'s');
   world.style.transform='translate('+tx+'px,'+ty+'px) scale('+k+')';
   el.style.setProperty('--vx',(P?P.x:sr.left+c.x+c.w/2)/W*100+'%');el.style.setProperty('--vy',(P?P.y:sr.top+c.y+c.h/2)/H*100+'%');
   const full=mode==='cinema';
   el.style.clipPath=full?'inset(0px 0px 0px 0px round 0px)':'inset('+sr.top+'px '+(W-sr.right)+'px '+(H-sr.bottom)+'px '+sr.left+'px round 4px)';
   Object.assign(ui.style,full?{left:'0px',top:'0px',width:W+'px',height:H+'px'}:{left:sr.left+'px',top:sr.top+'px',width:sr.width+'px',height:sr.height+'px'});
   const ow=bw*CL.stage.w,ox=bw/2,oy=bh*CL.stage.y+(CL.opening.y/100-.5)*ow/1.5;
   frames.forEach((f,i)=>{const L=FRAME_LAYOUT[i];f.style.setProperty('--rx',(ox-L.x/100*bw)+'px');f.style.setProperty('--ry',(oy-L.y/100*bh)+'px');});
  }
  function setMode(m,dur){mode=m;el.dataset.mode=m;document.body.classList.toggle('fin-cinema',m==='cinema');layout(dur);}
  function instant(fn){el.classList.add('instant');fn();void el.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.remove('instant')));}
  function finalVisual(){
   chest.classList.add('awake','linked','open');chest.classList.remove('seams');sockets.forEach(x=>x.classList.add('filled','lit'));box.classList.add('lit','risen');
   frames.forEach((f,i)=>{f.classList.add('unveiled','bare');f.setAttribute('aria-label','Bild '+SIDES[i]+' – enthüllt');});lines.forEach(l=>l.classList.add('on'));
   motes.set('dust',{rect:openRect,rate:7,speed:40,life:4,size:4,drift:30});
  }
  function resetVisual(){
   chest.classList.remove('awake','linked','seams','open','flash');sockets.forEach(x=>x.classList.remove('lit','pulse'));box.classList.remove('lit','risen');
   frames.forEach((f,i)=>{f.classList.remove('unveiled','bare','falling');f.querySelector('.ff-fall')?.remove();f.setAttribute('aria-label','Verhülltes Bild '+SIDES[i]);});lines.forEach(l=>l.classList.remove('on'));motes.drop('dust');motes.drop('seam');
  }
  // ---- Insert the seals (drag or tap) ----
  function tray(){
   const t=q('.fin-tray'),s=st();t.innerHTML='';
   SEALS.forEach((id,i)=>{
    if(s.seals.inserted.includes(id))return;const earned=s.seals.earned.includes(id);
    const b=document.createElement('button');b.type='button';b.className='ft-seal'+(earned?'':' missing');b.disabled=!earned;b.dataset.i=i;
    b.setAttribute('aria-label',earned?'Goldenes Siegel '+ROMAN[i]:'Siegel '+ROMAN[i]+' – noch nicht gefunden');b.setAttribute('aria-pressed','false');b.innerHTML=sealArt(i);t.append(b);if(earned)bindSeal(b,i);
   });
   // Only offer the tray while a found seal is still waiting for its place.
   t.hidden=!SEALS.some(id=>s.seals.earned.includes(id)&&!s.seals.inserted.includes(id));
   if(SEALS.every(id=>s.seals.inserted.includes(id))){t.hidden=true;say('');q('.fin-prompt').classList.add('on');later(.9,()=>{const g=q('.fin-go');g.hidden=false;q('.fin-sound').hidden=!st().settings.muted;g.focus({preventScroll:true});});}
   else say(SEALS.some(id=>s.seals.earned.includes(id)&&!s.seals.inserted.includes(id))?'Zieht jedes Siegel in seine Vertiefung – oder tippt erst auf ein Siegel und dann auf seinen Platz.':'Die übrigen Siegel verbergen sich noch im Herrenhaus.');
  }
  function choose(i){
   selected=selected===i?null:i;qa('.ft-seal').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.i)===selected)));
   chest.classList.toggle('choosing',selected!==null);if(selected!==null)say('Tippt nun auf die Vertiefung '+ROMAN[selected]+'.');
  }
  function socketAt(x,y){return sockets.findIndex(sk=>{const r=sk.getBoundingClientRect();return Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2))<r.width*.62;});}
  function bindSeal(b,i){
   b.addEventListener('pointerdown',e=>{
    if(mode!=='insert')return;e.preventDefault();b.setPointerCapture(e.pointerId);
    const r=b.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;let ghost=null,over=-1;
    const move=ev=>{
     if(!ghost){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<8)return;ghost=b.querySelector('.fs-seal').cloneNode(true);ghost.classList.add('fs-ghost');Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px'});el.append(ghost);b.classList.add('lifted');chest.classList.add('choosing');}
     ghost.style.transform='translate('+(ev.clientX-r.width/2)+'px,'+(ev.clientY-r.height/2)+'px) scale(1.08)';
     over=socketAt(ev.clientX,ev.clientY);sockets.forEach((sk,n)=>sk.classList.toggle('hover',n===over&&!sk.classList.contains('filled')));
    };
    const up=ev=>{
     b.removeEventListener('pointermove',move);b.removeEventListener('pointerup',up);b.removeEventListener('pointercancel',up);
     sockets.forEach(sk=>sk.classList.remove('hover'));b.classList.remove('lifted');
     if(!ghost)return choose(i);
     const gr=ghost.getBoundingClientRect();ghost.remove();chest.classList.toggle('choosing',selected!==null);
     if(ev.type==='pointerup'&&over===i)insertSeal(i,gr);else if(ev.type==='pointerup'&&over>=0&&!sockets[over].classList.contains('filled'))nope(over);
    };
    b.addEventListener('pointermove',move);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
   });
  }
  function nope(i){const sk=sockets[i];sk.classList.remove('nope');void sk.offsetWidth;sk.classList.add('nope');say('Dieses Siegel gehört in eine andere Vertiefung.');}
  function insertSeal(i,from){
   const id=SEALS[i];if(!dispatch({type:'insert',id}).ok)return;
   clearSelection(id);selected=null;chest.classList.remove('choosing');sealFx(i,from);tray();
  }
  function sealFx(i,from){
   const sk=sockets[i],seal=sk.querySelector('.fs-seal'),count=st().seals.inserted.length;sk.classList.add('filled');
   if(from&&!calm){
    const r=sk.getBoundingClientRect(),k=chest.getBoundingClientRect().width/chest.offsetWidth;
    const dx=(from.left+from.width/2-(r.left+r.width/2))/k,dy=(from.top+from.height/2-(r.top+r.height/2))/k;
    services.animate(seal,[{transform:'translate('+dx+'px,'+dy+'px) scale('+from.width/(r.width*.84)+')'},{transform:'scale(1.12)',offset:.8},{transform:'none'}],{duration:620});
   }
   later(from?.56:.1,()=>{
    sk.classList.remove('pulse');chest.classList.remove('flash');void sk.offsetWidth;sk.classList.add('pulse');chest.classList.add('flash');
    chest.style.setProperty('--energy',count/3);services.tone([392,494,587][count-1]||523);motes.burst(vrect(sk),12+count*6,{speed:38,life:2.6,size:4.5,drift:30});
    motes.set('hall',{rect:part(0,.2,1,.6),rate:count*2,speed:18,life:5,size:3.5,drift:20});
   });
  }
  sockets.forEach((sk,i)=>sk.addEventListener('click',()=>{
   if(mode!=='insert'||sk.classList.contains('filled'))return;
   if(selected===null)return say(q('.ft-seal:not(.missing)')?'Wählt zuerst ein Siegel aus der Schale.':'Dieses Siegel habt ihr noch nicht gefunden.');
   if(selected!==i)return nope(i);
   insertSeal(i,q('.ft-seal[data-i="'+i+'"]')?.getBoundingClientRect());
  }));
  // ---- The awakening ----
  async function play(){
   seq.abort();seq=new AbortController();const sig=seq.signal;el.dataset.stage='play';say('');
   try{
    await wait(TM.camera*.8,sig);chest.classList.add('awake');
    for(let i=0;i<3;i++){sockets[i].classList.add('lit');motes.burst(vrect(sockets[i]),10,{speed:34,life:2.6,size:5});await wait(TM.sealStep,sig);}
    chest.classList.add('linked');await wait(TM.lines,sig);await Promise.race([preload(),wait(8,sig)]);
    chest.classList.add('seams');ramp(ML.open,TM.seams+TM.lid);motes.drop('hall');motes.set('seam',{rect:seamRect,rate:12,speed:22,life:3.2,size:4,drift:18});await wait(TM.seams,sig);
    chest.classList.add('open');box.classList.add('lit');motes.drop('seam');motes.set('dust',{rect:openRect,rate:24,speed:52,life:4.5,size:5,drift:34});await wait(TM.lid,sig);
    box.classList.add('risen');ramp(ML.reveal,TM.rise);await wait(TM.rise+TM.riseStagger*2,sig);
    motes.set('dust',{rect:openRect,rate:8,speed:40,life:4,size:4,drift:30});ready();
   }catch{}
  }
  function ready(){el.dataset.stage='reveal';say(T.tapHint);}
  function reveal(i){
   const f=frames[i];if(el.dataset.stage!=='reveal'||f.classList.contains('unveiled'))return;
   if(!replaying&&!st().finale.revealed.includes(i)&&!dispatch({type:'finale.reveal',index:i}).ok)return;
   if(!calm){const c=f.querySelector('.ff-cloth.raster img');if(c&&dropCloth(f.querySelector('.ff-veil'),c,{side:i-1,seconds:TM.cloth}))f.classList.add('falling');}
   f.classList.add('unveiled');f.setAttribute('aria-label','Bild '+SIDES[i]+' – enthüllt');say('');
   const r=f.getBoundingClientRect();motes.burst({x:r.left+r.width*.1,y:r.top+r.height*.55,w:r.width*.8,h:r.height*.4},28,{speed:46,life:3.2,size:4.5,drift:26});
   const shown=frames.filter(x=>x.classList.contains('unveiled')).length;lines[shown-1]?.classList.add('on');
   if(shown===3){el.dataset.stage='lines';later(TM.cloth+TM.letterDelay,showLetter);}
  }
  frames.forEach((f,i)=>f.addEventListener('click',()=>reveal(i)));
  function begin(){
   if(!st().finale.started&&!dispatch({type:'finale.start'}).ok)return;
   q('.fin-prompt').classList.remove('on');q('.fin-go').hidden=q('.fin-sound').hidden=true;music();ramp(ML.awaken,4);setMode('cinema',TM.camera);play();
  }
  function skip(){
   if(mode!=='cinema'||!['play','reveal','lines'].includes(el.dataset.stage))return;
   seq.abort();seq=new AbortController();if(!replaying&&!st().finale.completed)dispatch({type:'finale.complete'});
   instant(finalVisual);showLetter();
  }
  function replay(){
   replaying=true;q('.fin-letter').classList.remove('on');q('.fin-voucher').classList.remove('on');instant(resetVisual);music();ramp(ML.awaken,4);play();
  }
  function showLetter(){el.dataset.stage='letter';say('');ramp(ML.letter,4);q('.fin-voucher').classList.remove('on');q('.fin-letter').classList.add('on');later(1.2,()=>q('.fl-actions button')?.focus({preventScroll:true}));}
  function showVoucher(){el.dataset.stage='voucher';ramp(ML.letter*.7,3);q('.fin-letter').classList.remove('on');q('.fin-voucher').classList.add('on');}
  function close(){
   if(cur!==api)return;cur=null;seq.abort();life.abort();motes.destroy();document.body.classList.remove('fin-cinema');fadeOut();
   el.style.pointerEvents='none';el.style.opacity='0';setTimeout(()=>el.remove(),calm?0:900);render();
  }
  q('.fl-sheet').addEventListener('click',()=>q('.fl-sheet').classList.add('settled'));
  button('Zu eurem Geschenk',showVoucher,q('.fl-actions'),'fin-btn gold');
  const va=q('.fv-actions');
  button('Drucken',()=>printCard(q('.fin-voucher .fv-card')),va,'fin-btn');button('Brief erneut lesen',showLetter,va,'fin-btn');button(T.replay,replay,va,'fin-btn');button('Zur Halle',close,va,'fin-btn gold');
  const dn=q('.fin-done');button(T.voucherButton,showVoucher,dn,'fin-btn gold');button('Brief lesen',showLetter,dn,'fin-btn');button(T.replay,replay,dn,'fin-btn');
  q('.fin-close').onclick=close;q('.fin-skip').onclick=skip;q('.fin-go').onclick=begin;
  q('.fin-sound').onclick=()=>{const s=st().settings;if(!dispatch({type:'settings',value:{...s,muted:false}}).ok)return;services.tone(523);q('.fin-sound').hidden=true;q('.fin-go').focus({preventScroll:true});};
  addEventListener('resize',()=>layout(0),{signal:life.signal});
  el.addEventListener('scroll',()=>{el.scrollTop=el.scrollLeft=0;},{signal:life.signal});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;e.preventDefault();if(mode==='cinema'&&['play','reveal','lines'].includes(el.dataset.stage))skip();else close();},{signal:life.signal});
  const api={close,restage(){stage=document.querySelector('#main .stage');hot=stage?.querySelector('[data-hotspot="chest"]');if(!hot)return false;hot.style.visibility='hidden';return true;}};
  cur=api;
  // ---- Entry: insert, resume an interrupted reveal, or the completed tableau ----
  layout(0);
  const f=s.finale;
  if(f.started){
   music();
   instant(()=>{finalVisual();if(!f.completed){frames.forEach((x,i)=>{if(!f.revealed.includes(i)){x.classList.remove('unveiled','bare');x.setAttribute('aria-label','Verhülltes Bild '+SIDES[i]);}});lines.forEach((l,n)=>l.classList.toggle('on',n<f.revealed.length));}});
   requestAnimationFrame(()=>{setMode('cinema',TM.camera*.8);ramp(f.completed?ML.letter:ML.reveal,4);if(f.completed){el.dataset.stage='done';say('');}else ready();});
  }else{
   el.dataset.mode='hall';tray();
   requestAnimationFrame(()=>{setMode('insert',1.6);if(inserted)later(1.5,()=>sealFx(SEALS.indexOf(inserted),null));});
  }
 }
 return {decorate,open,journal,openVoucher};
}
