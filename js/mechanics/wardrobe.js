import {CLOTHES,CLOTHING_KINDS,NUT_NAMES,WARDROBE_ORDER,WARDROBE_LETTER,WARDROBE_CLUES,TRANSFORMATIONS,wardrobeFull} from '../../data/chapter2.js';
import {button,$} from '../ui/dom.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
const SETS=['jagd','ball','hochzeit'],PARTS=['kopf','gewand','schuhe'];
const costumePath=(value,kind)=>'assets/costumes/'+SETS[value]+'-'+PARTS[kind]+'.png';
const previewPath=(value,kind)=>'assets/costumes/vorschau/'+SETS[value]+'-'+PARTS[kind]+'.png';
const has=p=>AVAILABLE_ASSETS.includes(p);
// values: [head,body,shoes] as Bildsatz 0-2, or null for the neutral base clothing only.
export function outfit(values){
 const base='assets/characters/ankleidefigur.png';
 if(!has(base))return vectorOutfit(values);
 let clothes='';
 if(values){
  const [,body]=values,paths=values.map(costumePath);
  clothes=paths.every(has)?(body===0?[1,2,0]:[2,1,0]).map(i=>'<img alt="" src="'+paths[i]+'">').join(''):'<svg viewBox="0 0 1024 1536" aria-hidden="true">'+
  ['<path d="M368 365Q510 405 650 365L702 865H330Z" fill="#4d6549"/><path d="M362 840h300v490H533l-22-310-22 310H362Z" fill="#6b5238"/>','<path d="M364 370Q512 426 657 370L828 1385Q512 1465 196 1385Z" fill="#bc99ad" stroke="#d5bdbe" stroke-width="12"/>','<path d="M364 370Q512 426 657 370L839 1385Q512 1465 185 1385Z" fill="#eee1c9" stroke="#c5ac7e" stroke-width="12"/>'][values[1]]+
  ['<path d="M379 1250h105v173H351v-45h28m163-128h105v128l25 45H542Z" fill="#533b28"/>','<path d="M365 1421h130v36H350Zm174 0h130l13 36H539Z" fill="#c0a76e"/>','<path d="M365 1421h130v36H350Zm174 0h130l13 36H539Z" fill="#f0e2c5"/>'][values[2]]+
  ['<path d="M400 175l38-84h145l51 84Z" fill="#496547"/><path d="M570 130l65-80" stroke="#cbb16e" stroke-width="15"/>','<path d="M416 149q96-60 192 0" fill="none" stroke="#ddd9e4" stroke-width="22"/>','<path d="M413 130q99-66 198 0l100 435h-70l-55-390H438l-55 390h-70Z" fill="#f4ead6" opacity=".72"/>'][values[0]]+'</svg>';
 }
 return '<span class="raster-outfit" role="img" aria-label="Aschenbrödel'+(values?'':' in schlichter Grundkleidung')+'"><img alt="" src="'+base+'">'+clothes+'</span>';
}
function vectorOutfit(values){
 const heads=['<path d="M37 45l8-18h34l12 18Z" fill="#47624b"/><path d="M72 30l17-20" stroke="#ad955c" stroke-width="5"/>','<path d="M38 40q22-26 44 0" fill="none" stroke="#dedde3" stroke-width="7"/>','<path d="M35 32q25-24 50 0l17 96H82V48H38v80H19Z" fill="#f3e7d4" opacity=".8"/>'];
 const bodies=['<path d="M43 69h34l15 85H28Z" fill="#49614b"/><path d="M42 146h35l8 80H65l-5-55-5 55H35Z" fill="#6a583d"/>','<path d="M43 69h34l31 160H12Z" fill="#b9a2ad" stroke="#d7ccca" stroke-width="3"/>','<path d="M43 69h34l35 160H8Z" fill="#e9e1d3" stroke="#cdbd9a" stroke-width="3"/>'];
 const feet=['<path d="M34 204h20v42H26v-12h8m31-30h20v30l10 12H65Z" fill="#4a3324"/>','<path d="M28 238h28v10H24Zm36 0h28l6 10H64Z" fill="#b09a78"/>','<path d="M28 238h28v10H24Zm36 0h28l6 10H64Z" fill="#f4ead1"/>'];
 const plain='<path d="M45 69h30l8 90H37Z" fill="#8a7462"/><path d="M40 156h40l-6 90H46Z" fill="#7a6553"/>';
 const [head,body,shoes]=values||[];
 return '<svg viewBox="0 0 120 260" role="img" aria-label="Aschenbrödel"><ellipse cx="60" cy="251" rx="45" ry="5" fill="#20180e44"/><circle cx="60" cy="45" r="22" fill="#d9b78c"/><path d="M38 38q3-28 29-20l15 20-20-10Z" fill="#503c2e"/>'+(values?bodies[body]+feet[shoes]+heads[head]:plain)+'</svg>';
}
const KIND_ICONS=[
 '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M5 20l3-14 7 7 5-10 5 10 7-7 3 14Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M15 3h10l2 9-4 5 11 28H6l11-28-4-5Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 48 24" aria-hidden="true"><path d="M4 18c0-6 4-9 9-9l5 5c4 2 6 3 6 6H4Zm20 0c0-6 4-9 9-9l5 5c4 2 6 3 6 6H24Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
];
function garmentArt(kind,value){
 const p=previewPath(value,kind);
 if(has(p))return '<img alt="" draggable="false" src="'+p+'">';
 return '<span class="garment-fallback" aria-hidden="true">'+KIND_ICONS[kind]+'</span>';
}
const nutArt=open=>has('assets/objects/haselnuss-'+(open?'offen':'geschlossen')+'.png')?'<img alt="" draggable="false" src="assets/objects/haselnuss-'+(open?'offen':'geschlossen')+'.png">':'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4C9 12 6 22 9 30c3 6 19 6 22 0 3-8 0-18-11-26Z" fill="#9b5a25"/></svg>';

export function mount({root,getState,dispatch,services,signal,onDone}){
 let selected=null,status='',confirmUnpack=false,dragged=false,ceremony=null;
 const w=()=>getState().chapter2.wardrobe;
 const solved=()=>getState().solved.includes('wardrobe');
 const reduced=()=>getState().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const name=(kind,value)=>CLOTHES[kind][value];
 const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
 const where=(kind,value)=>w().nuts.findIndex(n=>n[kind]===value);
 const same=(a,b)=>a&&b&&a.kind===b.kind&&a.value===b.value;
 const say=text=>{status=text;const el=$('.dress-status',root);if(el)el.textContent=text;};

 function place(item,nut){
  const r=dispatch({type:'c2.place',kind:item.kind,value:item.value,nut});
  if(!r.ok){say(r.message);return;}
  selected=null;confirmUnpack=false;
  const many=item.kind===2,label=cap(name(item.kind,item.value));
  status=nut<0?label+(many?' stehen':(item.kind===1?' hängt':' liegt'))+' wieder im Schrank.':label+(many?' liegen':' liegt')+' jetzt in Nuss '+NUT_NAMES[nut]+'.';
  if(wardrobeFull(w().nuts))status='Alle neun Stücke sind verteilt. Wenn ihr euch sicher seid, löst den Zauber.';
  draw();
  const target=nut<0?root.querySelector('.closet [data-kind="'+item.kind+'"][data-value="'+item.value+'"]'):root.querySelector('.nut-slot[data-nut="'+nut+'"][data-kind="'+item.kind+'"]');
  if(target)services.animate(target,[{transform:'scale(.86)',opacity:.4},{transform:'scale(1.06)',opacity:1},{transform:'none'}],{duration:320,signal});
  services.tone(nut<0?392:523);
 }
 function pick(item){
  if(same(selected,item)){selected=null;say('');}
  else{selected=item;const n=where(item.kind,item.value);say(cap(name(item.kind,item.value))+(n>=0?' aus Nuss '+NUT_NAMES[n]:'')+' – tippt auf eine Nuss'+(n>=0?' oder auf den Schrank':'')+'.');}
  syncSelection();
 }
 function tapNut(nut,kind){
  if(selected){place(selected,nut);return;}
  const value=w().nuts[nut][kind];
  if(value>=0)pick({kind,value});else say('Wählt zuerst ein Kleidungsstück im Schrank und tippt dann auf eine Nuss.');
 }
 function syncSelection(){
  root.querySelectorAll('[data-kind][data-value]').forEach(el=>{const on=same(selected,{kind:+el.dataset.kind,value:+el.dataset.value});el.classList.toggle('selected',on);el.setAttribute('aria-pressed',String(on));});
  root.querySelector('.dress-room')?.classList.toggle('carrying',!!selected);
 }

 // Drag with a finger or the mouse; a short press without movement stays a tap (click).
 function bindDrag(el,item){
  el.addEventListener('pointerdown',e=>{
   if(solved()||e.button>0)return;
   const sx=e.clientX,sy=e.clientY;let ghost=null;
   const move=ev=>{
    if(!ghost){
     if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<9)return;
     const img=el.querySelector('img');ghost=document.createElement('div');ghost.className='garment-ghost';ghost.innerHTML=img?img.outerHTML:KIND_ICONS[item.kind];
     const r=(img||el).getBoundingClientRect();ghost.style.width=Math.max(56,r.width)+'px';ghost.style.height=Math.max(56,r.height)+'px';
     document.body.append(ghost);el.classList.add('lifting');selected=item;syncSelection();try{el.setPointerCapture(e.pointerId);}catch{}
    }
    ev.preventDefault();ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px';
    root.querySelectorAll('[data-drop]').forEach(t=>t.classList.remove('drop-hover'));
    document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-drop]')?.classList.add('drop-hover');
   };
   const up=ev=>{
    el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);
    if(!ghost)return;
    dragged=true;setTimeout(()=>dragged=false,0);
    ghost.remove();el.classList.remove('lifting');
    root.querySelectorAll('.drop-hover').forEach(t=>t.classList.remove('drop-hover'));
    const target=ev.type==='pointerup'?document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-drop]'):null;
    if(target&&root.contains(target))place(item,Number(target.dataset.drop));
    else{selected=null;syncSelection();}
   };
   el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  });
 }

 function drawCloset(){
  const closet=document.createElement('div');closet.className='closet';closet.dataset.drop='-1';
  closet.innerHTML=(has('assets/objects/kleiderschrank-offen.png')?'<img class="closet-art" alt="" draggable="false" src="assets/objects/kleiderschrank-offen.png">':'<div class="closet-art closet-fallback"></div>')+'<span class="sr-only">Geöffneter Kleiderschrank</span>';
  ['closet-shelf','closet-rail','closet-floor'].forEach((cls,kind)=>{
   const row=document.createElement('div');row.className='closet-row '+cls;
   for(const value of WARDROBE_ORDER[kind]){
    const inNut=where(kind,value)>=0;
    const b=document.createElement('button');b.type='button';b.className='garment kind-'+kind+' set-'+value+(inNut?' taken':'');
    b.dataset.kind=kind;b.dataset.value=value;b.innerHTML=garmentArt(kind,value);
    b.setAttribute('aria-label',name(kind,value)+(inNut?' (liegt in Nuss '+NUT_NAMES[where(kind,value)]+')':''));b.title=name(kind,value);
    if(inNut){b.tabIndex=-1;b.setAttribute('aria-hidden','true');}
    else{b.onclick=e=>{e.stopPropagation();if(!dragged&&!solved())pick({kind,value});};bindDrag(b,{kind,value});}
    row.append(b);
   }
   closet.append(row);
  });
  closet.onclick=()=>{if(dragged||solved())return;if(selected&&where(selected.kind,selected.value)>=0)place(selected,-1);};
  return closet;
 }
 function drawNuts(){
  const row=document.createElement('div');row.className='nut-row';
  w().nuts.forEach((content,nut)=>{
   const col=document.createElement('div');col.className='nut-col';col.dataset.drop=String(nut);
   col.innerHTML='<div class="nut-head"><span class="nut-art">'+nutArt(solved())+'</span><span class="nut-numeral" aria-hidden="true">'+NUT_NAMES[nut]+'</span></div>';
   col.setAttribute('role','group');col.setAttribute('aria-label','Nuss '+NUT_NAMES[nut]);
   content.forEach((value,kind)=>{
    const b=document.createElement('button');b.type='button';b.className='nut-slot slot-'+kind+(value>=0?' filled':'');b.dataset.nut=nut;b.dataset.kind=kind;
    if(value>=0){b.dataset.value=value;b.innerHTML=garmentArt(kind,value);b.setAttribute('aria-label','Nuss '+NUT_NAMES[nut]+', '+CLOTHING_KINDS[kind]+': '+name(kind,value));b.title=name(kind,value);if(!solved())bindDrag(b,{kind,value});}
    else{b.innerHTML='<span class="slot-icon">'+KIND_ICONS[kind]+'</span><span class="slot-label">'+CLOTHING_KINDS[kind]+'</span>';b.setAttribute('aria-label','Nuss '+NUT_NAMES[nut]+', '+CLOTHING_KINDS[kind]+': leer');}
    b.onclick=e=>{e.stopPropagation();if(!dragged&&!solved())tapNut(nut,kind);};
    col.append(b);
   });
   col.onclick=()=>{if(!dragged&&!solved()&&selected)place(selected,nut);};
   row.append(col);
  });
  return row;
 }
 function openLetter(){
  const sheet=$('.letter-sheet',root);sheet.hidden=false;$('.letter-close',sheet).focus();
  services.animate(sheet.firstElementChild,[{opacity:0,transform:'translateY(30px) rotate(-2deg) scale(.94)'},{opacity:1,transform:'none'}],{duration:420,signal});
 }
 function draw(){
  if(ceremony)return;
  root.innerHTML='';
  const room=document.createElement('div');room.className='dress-room'+(solved()?' solved':'');root.append(room);
  room.append(drawCloset());
  const side=document.createElement('div');side.className='dress-side';room.append(side);
  const top=document.createElement('div');top.className='dress-top';side.append(top);
  const letter=document.createElement('button');letter.type='button';letter.className='letter-button';
  letter.innerHTML=(has('assets/objects/brief-versiegelt.png')?'<img alt="" draggable="false" src="assets/objects/brief-versiegelt.png">':'')+'<span>Brief lesen</span>';
  letter.onclick=openLetter;top.append(letter);
  const figure=document.createElement('div');figure.className='dress-figure';figure.innerHTML=outfit(solved()?[2,2,2]:null);top.append(figure);
  side.append(drawNuts());
  const footer=document.createElement('div');footer.className='dress-footer';side.append(footer);
  const p=document.createElement('p');p.className='dress-status';p.setAttribute('aria-live','polite');footer.append(p);
  const actions=document.createElement('div');actions.className='dress-actions';footer.append(actions);
  if(solved()){
   p.textContent='Die drei Verwandlungen sind vollendet.';
   button('Verwandlungen ansehen',()=>celebrate(false),actions);
   button('Zur Waldlichtung',()=>onDone(false),actions,'primary');
  }else{
   p.textContent=status||'Ordnet jeder Nuss einen Kopfschmuck, ein Gewand und ein Paar Schuhe zu.';
   if(w().nuts.some(n=>n.some(v=>v>=0)))button(confirmUnpack?'Wirklich alles zurücklegen?':'Alles zurücklegen',()=>{
    if(!confirmUnpack){confirmUnpack=true;draw();return;}
    dispatch({type:'c2.unpack'});confirmUnpack=false;selected=null;status='Alle Stücke hängen wieder im Schrank.';draw();
   },actions,'quiet-button');
   if(wardrobeFull(w().nuts))button('Den Zauber lösen',solve,actions,'primary spell-button');
  }
  const sheet=document.createElement('div');sheet.className='letter-sheet';sheet.hidden=true;
  sheet.innerHTML='<div class="clue-letter" role="dialog" aria-label="Der Brief"><p class="letter-intro"></p><ol></ol><button type="button" class="letter-close">Brief zurücklegen</button></div>';
  $('.letter-intro',sheet).textContent='„'+WARDROBE_LETTER+'“';
  WARDROBE_CLUES.forEach(t=>{const li=document.createElement('li');li.textContent=t;$('ol',sheet).append(li);});
  $('.letter-close',sheet).onclick=()=>{sheet.hidden=true;letter.focus();};
  sheet.onclick=e=>{if(e.target===sheet){sheet.hidden=true;letter.focus();}};
  room.append(sheet);
  syncSelection();
 }
 function solve(){
  const r=dispatch({type:'c2.transform'});
  if(!r.ok){
   status=r.message;draw();services.tone(220);
   root.querySelectorAll('.nut-col').forEach((el,i)=>services.animate(el,[{transform:'none'},{transform:'rotate(-2deg)'},{transform:'rotate(2deg)'},{transform:'none'}],{duration:480+i*60,signal}));
   return;
  }
  celebrate(true);
 }
 // Three nuts open one after another; golden light dresses Aschenbrödel as huntress, ball guest and bride.
 async function celebrate(first){
  const c=new AbortController();ceremony=c;
  const stop=()=>c.abort();signal?.addEventListener('abort',stop,{once:true});
  root.innerHTML='<div class="transform-stage" role="region" aria-label="Die drei Verwandlungen"><div class="stage-glow"></div><div class="stage-nuts"></div><div class="stage-figure"><div class="stage-dress"></div><div class="gold-veil"></div></div><p class="stage-caption" aria-live="polite"></p><div class="stage-actions"></div></div>';
  const stage=$('.transform-stage',root),nuts=$('.stage-nuts',stage),dress=$('.stage-dress',stage),veil=$('.gold-veil',stage),caption=$('.stage-caption',stage),actions=$('.stage-actions',stage);
  NUT_NAMES.forEach(n=>{const d=document.createElement('div');d.className='stage-nut';d.innerHTML=nutArt(false)+'<span>'+n+'</span>';nuts.append(d);});
  dress.innerHTML=outfit(null);
  const skip=button('Überspringen',stop,actions,'quiet-button');
  const wait=ms=>new Promise(res=>{if(c.signal.aborted)return res();const t=setTimeout(res,reduced()?Math.min(ms,250):ms);c.signal.addEventListener('abort',()=>{clearTimeout(t);res();},{once:true});});
  const anim=(el,frames,duration)=>services.animate(el,frames,{duration,signal:c.signal});
  await anim(stage,[{opacity:0},{opacity:1}],600);
  await wait(400);
  for(let i=0;i<3&&!c.signal.aborted;i++){
   const nut=nuts.children[i];
   nut.classList.add('awake');
   await anim(nut,[{transform:'none',filter:'drop-shadow(0 0 0 #ffd77a00)'},{transform:'scale(1.18) rotate(-6deg)',filter:'drop-shadow(0 0 18px #ffd77a)'},{transform:'scale(1.12)',filter:'drop-shadow(0 0 12px #ffd77a)'}],900);
   if(c.signal.aborted)break;
   nut.querySelector('img,svg').outerHTML=nutArt(true);nut.classList.add('open');services.tone([523,659,784][i]);
   const spark=document.createElement('div');spark.className='stage-spark';stage.append(spark);
   const from=nut.getBoundingClientRect(),to=dress.getBoundingClientRect(),box=stage.getBoundingClientRect();
   const sx=from.left+from.width/2-box.left,sy=from.top+from.height/2-box.top,tx=to.left+to.width/2-box.left,ty=to.top+to.height*.45-box.top;
   const flight=anim(spark,[{transform:'translate('+sx+'px,'+sy+'px) scale(.4)',opacity:0},{transform:'translate('+((sx+tx)/2)+'px,'+(Math.min(sy,ty)-60)+'px) scale(1)',opacity:1},{transform:'translate('+tx+'px,'+ty+'px) scale(2.4)',opacity:.2}],1100);
   await anim(veil,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1.05)'}],1100);
   await flight;spark.remove();
   if(c.signal.aborted)break;
   dress.innerHTML=outfit([i,i,i]);caption.textContent=TRANSFORMATIONS[i];
   anim(caption,[{opacity:0,transform:'translateY(10px)',letterSpacing:'.3em'},{opacity:1,transform:'none',letterSpacing:'.08em'}],900);
   await anim(veil,[{opacity:1,transform:'scale(1.05)'},{opacity:0,transform:'scale(1.3)'}],1300);
   await wait(1500);
  }
  // Final state, reached both at the end and when skipping.
  ceremony=null;signal?.removeEventListener('abort',stop);
  if(signal?.aborted)return;
  [...nuts.children].forEach(nut=>{nut.classList.add('awake','open');const art=nut.querySelector('img,svg');if(art)art.outerHTML=nutArt(true);});
  dress.innerHTML=outfit([2,2,2]);veil.style.opacity='0';
  caption.textContent='Die drei Verwandlungen sind vollendet.';
  skip.remove();actions.innerHTML='';
  const go=button(first?'Zur Waldlichtung':'Zurück in die Kleiderkammer',()=>first?onDone(true):draw(),actions,'primary');go.focus();
 }
 draw();
 return {destroy(){ceremony?.abort();document.querySelectorAll('.garment-ghost').forEach(g=>g.remove());}};
}
