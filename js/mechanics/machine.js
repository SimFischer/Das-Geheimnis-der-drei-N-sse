import {sealArt} from '../ui/seal.js';
import {RULE_VERSION,MACHINE_INTRO,MODULES,STATUS,CABLE_COLORS,SIGNS,SHAPES,MEMORY_KEYS,START,stampSvg} from '../../data/machine.js';
import {TRACKS,TARGET_MATRIX} from '../../data/music.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {symbol} from '../ui/dom.js';
const svg=(body,box='0 0 64 64',cls='')=>'<svg viewBox="'+box+'" class="'+cls+'" aria-hidden="true">'+body+'</svg>';
const WIRE='M0 12C30 3 60 21 100 12';
const PATTERN={solid:'',dash:'<path d="'+WIRE+'" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-dasharray="7 6" fill="none"/>',dots:'<path d="'+WIRE+'" stroke="#3a2a0a" stroke-opacity=".7" stroke-width="3.5" stroke-dasharray="0 8" stroke-linecap="round" fill="none"/>',double:'<path d="'+WIRE+'" stroke="#57534a" stroke-width="2" fill="none"/>'};
const wireHalf=(c,right)=>'<svg class="mm-wire '+(right?'mm-wire-r':'mm-wire-l')+'" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"'+(right?' style="transform:scaleX(-1)"':'')+'><path d="'+WIRE+'" stroke="#0007" stroke-width="10" fill="none" transform="translate(0 2)"/><path d="'+WIRE+'" stroke="'+CABLE_COLORS[c].hex+'" stroke-width="8" fill="none"/>'+PATTERN[CABLE_COLORS[c].pattern]+'<path d="'+WIRE+'" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" fill="none" transform="translate(0 -2)"/></svg>';
const HAND='<path d="M38 118c-14-10-24-28-26-42c-1-6 6-9 10-4l12 16V26c0-6 9-6 9 0v34V16c0-6 9-6 9 0v44V20c0-6 9-6 9 0v40V30c0-6 9-6 9 0v52c0 18-8 32-20 38z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>';
let introSeen=false;

export function mount({root,getState,dispatch,services,signal,setContext,onHall}){
 let cable=-1,status='',playing=null,finale=null;
 const m=()=>getState().machine,done=id=>m().solved.includes(id);
 const reduced=()=>getState().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const say=t=>{status=t;const el=root.querySelector('.mm-status');if(el)el.textContent=t;};
 const anim=(el,frames,duration,sig=signal)=>el?services.animate(el,frames,{duration,signal:sig}):Promise.resolve();
 const shake=el=>anim(el,[{transform:'none'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],380);
 function context(){const next=MODULES.find(x=>!done(x.id));setContext(next?{cables:'mmCables',signs:'mmSigns',stamps:'mmStamps',memory:'mmMemory'}[next.id]:'mmActivation');}

 function bay(mod,body,locked=false){
  return '<section class="mm-bay mm-bay-'+mod.id+(done(mod.id)?' solved':'')+(locked?' locked':'')+'" aria-label="Modul '+mod.no+' '+mod.title+'"><h3 class="mm-bay-title"><span class="mm-led'+(done(mod.id)?' on':'')+'"></span>'+mod.no+' · '+mod.title.toUpperCase()+'</h3>'+body+(locked?'<div class="mm-cover"><i></i><i></i><i></i><i></i><span>Entriegelt sich nach dem Rollenwechsel</span></div>':'')+'</section>';
 }
 function cablesBay(){
  const st=START.cables;
  return bay(MODULES[0],'<div class="mm-cable-top"><div class="mm-window" role="img" aria-label="Statusanzeige: '+STATUS[st.status].label+'">'+svg(STATUS[st.status].svg)+'</div><button type="button" class="mm-lever" aria-label="Verbindung trennen"'+(cable<0||done('cables')?' disabled':'')+'><span class="mm-lever-arm"></span><b>TRENNEN</b></button></div><div class="mm-cables">'+
   st.colors.map((c,i)=>'<button type="button" class="mm-cable'+(i===cable?' selected':'')+(m().cut===i?' cut':'')+'" data-i="'+i+'" aria-label="Kabel '+(i+1)+', '+CABLE_COLORS[c].label+'"'+(done('cables')?' disabled':'')+'><span class="mm-jack">'+(i+1)+'</span><span class="mm-run">'+wireHalf(c,false)+wireHalf(c,true)+'</span><span class="mm-jack mm-jack-r"></span><span class="mm-tag">'+CABLE_COLORS[c].label.toUpperCase()+'</span></button>').join('')+'</div>');
 }
 function signsBay(){
  const input=m().signs;
  return bay(MODULES[1],'<div class="mm-keys mm-sign-keys">'+START.signs.map((id,i)=>'<button type="button" class="mm-key mm-sign" data-sign="'+id+'" aria-label="Zeichen '+['oben links','oben rechts','unten links','unten rechts'][i]+': '+SIGNS[id].label+'"'+(done('signs')?' disabled':'')+'>'+svg(SIGNS[id].svg)+'</button>').join('')+'</div><div class="mm-slots">'+[0,1,2,3].map(i=>'<span class="mm-slot">'+(input[i]?svg(SIGNS[input[i]].svg):'')+'</span>').join('')+'</div>');
 }
 function stampsBay(){
  const locked=!m().swapped;
  return bay(MODULES[2],'<div class="mm-stamp-row">'+START.stamps.map((card,i)=>'<div class="mm-stamp-col"><div class="mm-card" role="img" aria-label="Karte '+(i+1)+'">'+stampSvg(card.motif,card.mirror,card.rotation,'aria-hidden="true"')+'</div><div class="mm-reel"><button type="button" class="mm-reel-btn" data-reel="'+i+'" data-d="1" aria-label="Walze '+(i+1)+' höher"'+(locked||done('stamps')?' disabled':'')+'>▲</button><span class="mm-digit" aria-live="polite">'+m().stamps[i]+'</span><button type="button" class="mm-reel-btn" data-reel="'+i+'" data-d="-1" aria-label="Walze '+(i+1)+' niedriger"'+(locked||done('stamps')?' disabled':'')+'>▼</button></div></div>').join('')+'</div><button type="button" class="mm-key mm-wide mm-unlock"'+(locked||done('stamps')?' disabled':'')+'>ENTRIEGELN</button>',locked);
 }
 function memoryBay(){
  const locked=!m().swapped,input=m().memory,st=START.memory.status;
  return bay(MODULES[3],'<div class="mm-mem-top"><div class="mm-window mm-word" role="img" aria-label="Statusanzeige: '+STATUS[st].label+'">'+STATUS[st].label.toUpperCase()+'</div><button type="button" class="mm-key mm-transport" data-play="normal" aria-label="Folge abspielen"'+(locked?' disabled':'')+'>▶</button><button type="button" class="mm-key mm-transport" data-play="slow" aria-label="Folge langsam abspielen"'+(locked?' disabled':'')+'>▶<small>½</small></button></div><div class="mm-keys mm-mem-keys">'+
   MEMORY_KEYS.map(k=>'<button type="button" class="mm-key mm-mem" data-shape="'+k.shape+'" style="--key:'+k.hex+'" aria-label="'+k.color+' / '+SHAPES[k.shape].label+'"'+(locked||done('memory')?' disabled':'')+'>'+svg(SHAPES[k.shape].svg)+'<small>'+k.color.toUpperCase()+'</small></button>').join('')+'</div><div class="mm-slots">'+[0,1,2,3].map(i=>{const k=MEMORY_KEYS.find(k=>k.shape===input[i]);return '<span class="mm-slot"'+(k?' style="color:'+k.hex+'"':'')+'>'+(k?svg(SHAPES[k.shape].svg):'')+'</span>';}).join('')+'</div>',locked);
 }
 function draw(){
  if(finale)return;
  context();
  const lamps=MODULES.map(x=>'<span class="mm-lamp'+(done(x.id)?' on':'')+'" role="img" aria-label="Kontrolllampe '+x.no+(done(x.id)?' grün':' aus')+'"><i></i>'+x.no+'</span>').join('');
  root.innerHTML='<div class="mm-console"><div class="mm-head"><div class="mm-plate"><b>MENSCH–MASCHINE</b><span>Regelversion '+RULE_VERSION+'</span></div><div class="mm-lamps">'+lamps+'</div><div class="mm-role">'+(m().swapped?'RUNDE II':'RUNDE I')+'<small>'+(m().swapped?'Rollen getauscht':'Steuerung · Handbuch')+'</small></div><button type="button" class="mm-info" aria-label="Bedienung zu zweit erklären">i</button></div><div class="mm-bays">'+cablesBay()+signsBay()+stampsBay()+memoryBay()+'</div><p class="mm-status" aria-live="polite"></p></div>';
  root.querySelector('.mm-status').textContent=status||(m().swapped?'Die zweite Besetzung übernimmt. Modul 03 und 04 sind entriegelt.':'Steuerpult und Handbuch: Beschreibt euch genau, was ihr seht.');
  bind();
  const all=MODULES.every(x=>done(x.id));
  if(m().activated)showFinale(false);
  else if(all)showHands();
  else if(done('cables')&&done('signs')&&!m().swapped)showSwap();
  else if(!introSeen&&!m().solved.length)showIntro();
 }
 function overlay(cls,html){const o=document.createElement('div');o.className='mm-overlay '+cls;o.innerHTML=html;root.querySelector('.mm-console').append(o);anim(o,[{opacity:0},{opacity:1}],450);return o;}
 function showIntro(){
  const o=overlay('mm-intro','<div class="mm-placard"><p class="mm-placard-head">BEDIENUNG NUR ZU ZWEIT</p><p></p><button type="button" class="mm-key mm-wide">BEREIT</button></div>');
  o.querySelector('p+p').textContent=MACHINE_INTRO;const b=o.querySelector('button');b.onclick=()=>{introSeen=true;o.remove();};b.focus();
 }
 function introAgain(){introSeen=false;showIntro();}
 function showSwap(){
  services.tone(440);
  const o=overlay('mm-swap','<div class="mm-placard"><p class="mm-placard-head">ROLLENWECHSEL</p><p>Zwei Sicherungen sind entriegelt. Die Maschine verlangt neue Hände: Wer das Handbuch hielt, übernimmt jetzt das Steuerpult – und reicht das Handbuch weiter.</p><button type="button" class="mm-key mm-wide">ROLLEN GETAUSCHT</button></div>');
  const b=o.querySelector('button');b.onclick=()=>{if(dispatch({type:'mm.swap'}).ok){status='';draw();}};b.focus();
 }

 function bind(){
  const c=root.querySelector('.mm-console');
  c.querySelector('.mm-info').onclick=introAgain;
  c.querySelectorAll('.mm-cable').forEach(b=>b.onclick=()=>{cable=+b.dataset.i;say('Kabel '+(cable+1)+' gewählt. Zum Trennen den Hebel umlegen.');draw();});
  c.querySelector('.mm-lever').onclick=cut;
  c.querySelectorAll('.mm-sign').forEach(b=>b.onclick=()=>press(b,{type:'mm.sign',id:b.dataset.sign},'signs'));
  c.querySelectorAll('.mm-reel-btn').forEach(b=>b.onclick=()=>{if(dispatch({type:'mm.reel',index:+b.dataset.reel,delta:+b.dataset.d}).ok){services.audio.note(180+40*m().stamps[+b.dataset.reel],'synth');const d=b.parentElement.querySelector('.mm-digit');d.textContent=m().stamps[+b.dataset.reel];anim(d,[{transform:'translateY('+(b.dataset.d==='1'?'40%':'-40%')+')',opacity:.2},{transform:'none',opacity:1}],180);}});
  c.querySelector('.mm-unlock').onclick=()=>{const r=dispatch({type:'mm.stampCheck'});if(!r.ok)return say(r.message);if(r.correct)solved('stamps');else{say(r.message);shake(root.querySelector('.mm-bay-stamps'));services.tone(196);}};
  c.querySelectorAll('.mm-mem').forEach(b=>b.onclick=()=>{if(playing)return;light(b,MEMORY_KEYS.find(k=>k.shape===b.dataset.shape));press(b,{type:'mm.memory',id:b.dataset.shape},'memory');});
  c.querySelectorAll('.mm-transport').forEach(b=>b.onclick=()=>play(b.dataset.play==='slow'));
 }
 function press(button,action,id){
  const r=dispatch(action);if(!r.ok)return say(r.message);
  if(id==='signs')services.audio.note(330+60*START.signs.indexOf(action.id),'synth');
  anim(button,[{transform:'translateY(3px) scale(.97)'},{transform:'none'}],160);
  if(r.correct===true)return solved(id);
  if(r.correct===false){say(r.message);services.tone(196);draw();shake(root.querySelector('.mm-bay-'+id+' .mm-slots'));return;}
  // Partial input: refresh only the slot display.
  const slots=root.querySelector('.mm-bay-'+id+' .mm-slots'),list=id==='signs'?m().signs:m().memory;
  slots.querySelectorAll('.mm-slot').forEach((s,i)=>{if(id==='signs')s.innerHTML=list[i]?svg(SIGNS[list[i]].svg):'';else{const k=MEMORY_KEYS.find(k=>k.shape===list[i]);s.style.color=k?k.hex:'';s.innerHTML=k?svg(SHAPES[k.shape].svg):'';}});
 }
 function cut(){
  if(cable<0)return;
  const lever=root.querySelector('.mm-lever');anim(lever.querySelector('.mm-lever-arm'),[{transform:'rotate(-35deg)'},{transform:'rotate(35deg)'},{transform:'rotate(-35deg)'}],500);
  const r=dispatch({type:'mm.cut',index:cable});if(!r.ok)return say(r.message);
  if(!r.correct){const el=root.querySelector('.mm-cable[data-i="'+cable+'"]');say(r.message);services.tone(196);shake(el);cable=-1;setTimeout(()=>{if(!finale&&root.isConnected)draw();},420);return;}
  const el=root.querySelector('.mm-cable[data-i="'+cable+'"]');cable=-1;services.tone(523);
  Promise.all([anim(el.querySelector('.mm-wire-l'),[{transform:'none'},{transform:'translateX(-38%) scaleX(.55)'}],700),anim(el.querySelector('.mm-wire-r'),[{transform:'scaleX(-1)'},{transform:'translateX(38%) scaleX(-.55)'}],700)]).then(()=>solved('cables'));
 }
 function solved(id){
  const mod=MODULES.find(x=>x.id===id);status='Sicherung '+mod.no+' entriegelt. Die Kontrolllampe leuchtet grün.';services.tone(659);
  draw();const lamp=root.querySelectorAll('.mm-lamp')[MODULES.indexOf(mod)];anim(lamp,[{filter:'brightness(2.4)',transform:'scale(1.25)'},{filter:'none',transform:'none'}],900);
 }
 function light(b,k,ms=260){b.classList.add('lit');services.audio.note(k.frequency);setTimeout(()=>b.classList.remove('lit'),ms);}
 // Audiovisual sequence; fully readable without sound. Input is blocked while it plays.
 async function play(slow){
  if(playing)return;const c=new AbortController();playing=c;signal.addEventListener('abort',()=>c.abort(),{once:true});
  root.querySelectorAll('.mm-mem,.mm-transport').forEach(b=>b.disabled=true);say(slow?'Die Folge läuft langsam …':'Die Folge läuft …');
  const step=slow?1500:850;
  for(const shape of START.memory.sequence){if(c.signal.aborted)break;const b=root.querySelector('.mm-mem[data-shape="'+shape+'"]');if(b)light(b,MEMORY_KEYS.find(k=>k.shape===shape),step*.6);await new Promise(r=>setTimeout(r,step));}
  playing=null;if(root.isConnected&&!finale){root.querySelectorAll('.mm-mem,.mm-transport').forEach(b=>b.disabled=!m().swapped||(b.classList.contains('mm-mem')&&done('memory')));say('Folge beendet. Ihr könnt sie beliebig oft wiederholen.');}
 }

 // Joint activation: two different pointers, three seconds; release resets. Sequential alternative for single-touch devices.
 function showHands(){
  setContext('mmActivation');
  const o=overlay('mm-activate','<p class="mm-placard-head">ZWEI MENSCHEN ERFORDERLICH</p><div class="mm-hands"><button type="button" class="mm-hand" data-side="0" aria-label="Linke Handfläche">'+svg(HAND,'0 0 104 128')+'<i class="mm-ring"></i></button><svg class="mm-bridge" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10Q50-6 100 10"/></svg><button type="button" class="mm-hand" data-side="1" aria-label="Rechte Handfläche">'+svg(HAND,'0 0 104 128','mirror')+'<i class="mm-ring"></i></button></div><p class="mm-hand-note">Legt gleichzeitig je eine Hand auf und haltet drei Sekunden.</p><button type="button" class="mm-key mm-alt">GEMEINSAM BESTÄTIGEN</button>');
  const hands=[...o.querySelectorAll('.mm-hand')],held=[new Set(),new Set()];let start=0,raf=0,alt=false,altLeft=false;
  const progress=v=>o.style.setProperty('--hold',v);
  const reset=()=>{start=0;cancelAnimationFrame(raf);progress(0);hands.forEach((h,i)=>h.classList.toggle('pressed',held[i].size>0));};
  const tick=()=>{const v=Math.min(1,(performance.now()-start)/3000);progress(v);if(v>=1){activate(o);return;}raf=requestAnimationFrame(tick);};
  const check=()=>{hands.forEach((h,i)=>h.classList.toggle('pressed',held[i].size>0));const ids=[...held[0]].concat([...held[1]]);
   if(held[0].size&&held[1].size&&new Set(ids).size>=2){if(!start){start=performance.now();raf=requestAnimationFrame(tick);services.tone(392);}}else reset();};
  hands.forEach((h,i)=>{
   h.addEventListener('pointerdown',e=>{if(alt)return;e.preventDefault();try{h.setPointerCapture(e.pointerId);}catch{}held[i].add(e.pointerId);check();});
   for(const t of ['pointerup','pointercancel','lostpointercapture'])h.addEventListener(t,e=>{if(held[i].delete(e.pointerId))check();});
   h.addEventListener('contextmenu',e=>e.preventDefault());
   h.addEventListener('click',()=>{if(!alt)return;if(i===0){altLeft=true;h.classList.add('pressed');o.querySelector('.mm-hand-note').textContent='Die linke Hand ist bestätigt. Jetzt tippt die zweite Person rechts.';services.tone(392);}else if(altLeft){h.classList.add('pressed');progress(1);activate(o);}});
  });
  o.querySelector('.mm-alt').onclick=()=>{alt=true;reset();o.querySelector('.mm-hand-note').textContent='Gemeinsam bestätigen: Zuerst tippt eine Person die linke Hand, danach die andere Person die rechte.';o.querySelector('.mm-alt').remove();};
 }
 function activate(o){
  if(finale)return;
  if(!dispatch({type:'mm.activate'}).ok)return;
  showFinale(true,o);
 }
 // Golden lines → lamps wake → rhythm from III3 → model train → hidden compartment → seal III.
 async function showFinale(animate,hands){
  const c=new AbortController();finale=c;signal.addEventListener('abort',()=>c.abort(),{once:true});
  const train=AVAILABLE_ASSETS.includes('assets/objects/modellzug.png')?'<img class="mm-train" alt="" src="assets/objects/modellzug.png">':'';
  const con=root.querySelector('.mm-console');
  const o=document.createElement('div');o.className='mm-overlay mm-finale';
  o.innerHTML='<div class="mm-awake-lamps">'+MODULES.map(()=>'<span class="mm-lamp on big"><i></i></span>').join('')+'</div><svg class="mm-gold" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 30Q50-10 96 30"/><path d="M4 30Q50 6 96 30"/></svg><div class="mm-compartment"><div class="mm-niche"><span class="mm-seal">'+sealArt(2)+'</span></div><div class="mm-drawer"><span>MM · 03</span></div></div><div class="mm-track"><i class="mm-rail"></i>'+train+'</div><p class="mm-finale-text" aria-live="polite"></p><div class="mm-finale-actions"></div>';
  hands?.remove();con.append(o);con.classList.add('awake');
  const text=o.querySelector('.mm-finale-text'),actions=o.querySelector('.mm-finale-actions'),gold=[...o.querySelectorAll('.mm-gold path')],drawer=o.querySelector('.mm-drawer'),seal=o.querySelector('.mm-seal'),trainEl=o.querySelector('.mm-train');
  const wait=ms=>new Promise(r=>{const t=setTimeout(r,reduced()?Math.min(ms,150):ms);c.signal.addEventListener('abort',()=>{clearTimeout(t);r();},{once:true});});
  const end=()=>{o.classList.add('open');gold.forEach(p=>p.style.strokeDashoffset='0');drawer.style.transform='translateY(78%)';if(trainEl)trainEl.style.transform='translateX(calc(var(--track) - 100%))';};
  const take=()=>{
   text.textContent=m().activated?'Das dritte goldene Siegel liegt in eurer Tasche. Der Weg zur Weihnachtshalle ist frei.':'';
   actions.innerHTML='';const hall=document.createElement('button');hall.type='button';hall.className='primary';hall.textContent='Zur Weihnachtshalle';hall.onclick=onHall;
   const again=document.createElement('button');again.type='button';again.className='mm-quiet';again.textContent='Erwachen erneut ansehen';again.onclick=()=>{o.remove();con.classList.remove('awake');finale=null;showFinale(true);};
   actions.append(again,hall);hall.focus();
  };
  if(!animate){end();seal.classList.add('taken');take();return;}
  const skip=document.createElement('button');skip.type='button';skip.className='mm-quiet';skip.textContent='Überspringen';skip.onclick=()=>c.abort();actions.append(skip);
  text.textContent='Goldene Linien verbinden eure Hände …';
  await Promise.all(gold.map(p=>anim(p,[{strokeDashoffset:'1'},{strokeDashoffset:'0'}],1400,c.signal)));
  if(!c.signal.aborted){gold.forEach(p=>p.style.strokeDashoffset='0');text.textContent='Die Kontrollanzeigen erwachen.';
   services.audio.pattern(Array.from({length:8},(_,step)=>TRACKS.flatMap((t,row)=>TARGET_MATRIX[row][step]?[{track:t.id,frequency:t.frequency}]:[])),{stepMs:420,loops:2,signal:c.signal});}
  await wait(1600);
  if(!c.signal.aborted&&trainEl){text.textContent='Der Modellzug setzt sich in Bewegung.';await anim(trainEl,[{transform:'translateX(0)'},{transform:'translateX(calc(var(--track) - 100%))'}],3200,c.signal);trainEl.style.transform='translateX(calc(var(--track) - 100%))';}
  if(!c.signal.aborted){text.textContent='Ein verborgenes Fach öffnet sich.';services.tone(523);await anim(drawer,[{transform:'none'},{transform:'translateY(78%)'}],1400,c.signal);drawer.style.transform='translateY(78%)';}
  if(!c.signal.aborted){o.classList.add('open');text.textContent='Im warmen Licht liegt das dritte goldene Siegel.';await anim(seal,[{opacity:0,transform:'translateY(30%) scale(.7)'},{opacity:1,transform:'none'}],1200,c.signal);}
  end();skip.remove();
  if(c.signal.aborted)text.textContent='Im warmen Licht liegt das dritte goldene Siegel.';
  const pick=document.createElement('button');pick.type='button';pick.className='primary';pick.textContent='Siegel aufnehmen';
  pick.onclick=()=>{services.tone(784);anim(seal,[{transform:'none',opacity:1},{transform:'translateY(-120%) scale(1.3)',opacity:0}],900).then(()=>seal.classList.add('taken'));take();};
  actions.innerHTML='';actions.append(pick);pick.focus();
 }
 draw();
 return {destroy(){finale?.abort();playing?.abort();services.stop();}};
}
