import {TASKS,INKS,MOTIFS,PUNCHES,TEXTS,WREATH,WREATH_GOAL,WREATH_DONE,WREATH_STAMPS,STENCILS,MAX_STENCILS} from '../../data/workshop.js';
import {cardRequirements,wreathMatch,layersCorrect,dimensions} from '../mechanics/paper-rules.js';
import {documentArt,svgPaper,motifArt,maskPath,keyTarget,paperColor} from './paper-art.js';
import {button,esc} from './dom.js';
import {materialArt,assetOr} from './materials.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
const make=(tag,cls,parent,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;parent?.append(el);return el;};
const STAMP_IMG='assets/objects/holzstempel.png',PAD_IMG='assets/objects/stempelkissen.png',BOOK_IMG='assets/objects/notizbuch-offen.png';
const LABEL_INK='#4A2F1D';
const LAYER_DONE='Aus den gemeinsamen Löchern leuchtet der goldene Schlüssel. Das Geheimnis der Papierlagen ist gelüftet!';
const inkTools=['stamp','text'];
// Optionale Basteltisch-Materialien (ASSETS.md): greifen erst, wenn sie im Manifest stehen.
const W='assets/objects/werkstatt/';
function raster(el,file){const path=W+file;if(el&&AVAILABLE_ASSETS.includes(path)){el.classList.add('raster-material');el.style.backgroundImage='url("'+path+'")';}return el;}
export const motifSvg=(motif,color)=>'<svg viewBox="-17 -17 34 34" aria-hidden="true" fill="'+color+'" color="'+color+'">'+motifArt(motif)+'</svg>';
// Der Basteltisch: Werkzeuge liegen sichtbar auf der Arbeitsfläche. Ein gewählter
// Stempel und seine Farbe bleiben aktiv, bis bewusst ein anderes Werkzeug genommen
// wird. Alle Änderungen laufen unverändert über w.edit/w.undo/w.redo/w.check.
export function mountWorkshop({root,getState,dispatch,signal,services,onReward,setContext}){
 let tool=null,looseInk=null,selected=null,status='',menuOpen=false,renderController=null,lastLayers=null;
 root.classList.add('workshop-ui');
 const ws=()=>getState().workshop,doc=()=>ws().documents[ws().task].present;
 const say=text=>{status=text;const s=root.querySelector('.desk-status');if(s)s.textContent=text;};
 function action(type,extra={}){const r=dispatch({type,task:ws().task,...extra});if(r.ok)draw();else if(r.message)say(r.message);return r;}
 function edit(fn){const d=structuredClone(doc());fn(d);return action('w.edit',{document:d});}
 const find=id=>doc().elements?.find(e=>e.id===id);
 function editElement(id,fn){const r=edit(d=>{const e=d.elements.find(e=>e.id===id);if(e)fn(e,d);});if(r.ok)afterEdit();return r;}
 function nudge(selector){const el=root.querySelector(selector);if(!el)return;el.classList.add('call-attention');services.animate(el,[{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:360,signal});setTimeout(()=>el.classList.remove('call-attention'),1600);}
 // Wreath and layers complete as soon as the required state exists; the card is finished deliberately.
 function afterEdit(){
  const task=ws().task,d=doc();if(ws().done.includes(task))return;
  if(task==='wreath'&&wreathMatch(d.elements).ok)complete(WREATH_DONE);
  if(task==='layers'&&layersCorrect(d))complete(LAYER_DONE);
 }
 function complete(message){
  const task=ws().task,r=dispatch({type:'w.check',task});if(!r.ok)return say(r.message);
  // w.check turns the page; stay on the finished page to celebrate it first.
  dispatch({type:'w.task',task});tool=null;looseInk=null;selected=null;status=message;services.tone(660);draw();
  const sheet=root.querySelector('.craft-paper,.gold-foil');if(sheet)services.animate(sheet,[{filter:'brightness(1)'},{filter:'brightness(1.35) drop-shadow(0 0 18px #f6d58a)'},{filter:'brightness(1)'}],{signal,duration:1200});
 }
 function guidance(task,done){
  if(done)return task==='wreath'?WREATH_DONE:task==='layers'?LAYER_DONE:'Eure Karte ist im Musterbuch bewahrt.';
  if(task==='layers')return 'Tippt oder zieht eine Schablone auf die Goldfolie (höchstens drei). Papier auf der Folie antippen hebt sie ab, ↻ dreht sie.';
  if(selected)return 'Verschiebt den Abdruck mit dem Finger. Der goldene Griff dreht ihn, das rote ✕ entfernt ihn.';
  if(!tool)return looseInk?'Das Stempelkissen '+INKS[looseInk][0]+' ist geöffnet. Nehmt nun einen Stempel aus der Kiste.':'Nehmt einen Holzstempel aus der Kiste'+(task==='card'?' oder ein Papiermotiv vom Tisch.':'.');
  if(inkTools.includes(tool.kind)&&!tool.color)return 'Tupft den Stempel nun auf ein Stempelkissen.';
  if(tool.kind==='stamp')return 'Tippt aufs Papier, um mit dem '+MOTIFS[tool.motif]+'-Stempel in '+INKS[tool.color][0]+' zu stempeln – so oft ihr mögt.';
  if(tool.kind==='text')return 'Tippt aufs Papier, um »'+tool.motif+'« in '+INKS[tool.color][0]+' zu stempeln.';
  if(tool.kind==='punch')return 'Tippt aufs Papier, um das ausgestanzte Motiv »'+PUNCHES[tool.motif]+'« aufzukleben.';
  return 'Tippt aufs Papier, um die Schleife anzubringen.';
 }
 function pickTool(t){
  selected=null;
  if(tool&&tool.kind===t.kind&&tool.motif===t.motif&&(t.color===undefined||tool.color===t.color))return draw();
  if(inkTools.includes(t.kind)){tool={...t,color:looseInk};looseInk=null;}else tool=t;
  draw();const picked=root.querySelector('.desk-tool.active');if(picked)services.animate(picked,[{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(-5px)'}],{duration:260,signal});
 }
 function pickInk(id){
  selected=null;
  if(tool&&inkTools.includes(tool.kind)){tool={...tool,color:id};draw();
   const pad=root.querySelector('.ink-pad[data-ink="'+id+'"]'),stamp=root.querySelector('.desk-tool.active');
   if(pad)services.animate(pad,[{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:300,signal});
   if(stamp)services.animate(stamp,[{transform:'translateY(-5px)'},{transform:'translateY(4px)'},{transform:'translateY(-5px)'}],{duration:300,signal});
   services.tone(240);
  }else{tool=null;looseInk=id;draw();}
 }
 function tapPaper(p){
  if(selected){selected=null;return draw();}
  if(!tool){say(guidance(ws().task,false));return nudge('.stamp-box');}
  if(inkTools.includes(tool.kind)&&!tool.color){say('Tupft den Stempel zuerst auf ein Stempelkissen.');return nudge('.ink-pads');}
  if(doc().elements.length>=60)return say('Das Papier ist voll. Entfernt einen Abdruck, um Platz zu schaffen.');
  const id=doc().nextId,used={...tool};
  const r=edit(d=>{d.elements.push({id:d.nextId++,kind:used.kind,motif:used.motif,color:used.color,x:p.x,y:p.y,rotation:0,size:1});});
  if(r.ok)press(id,p,used).then(afterEdit);
 }
 // Short stamp animation: the wooden stamp comes down, the imprint appears as it lifts.
 function press(id,p,used){
  const wrap=root.querySelector('.paper-wrap'),g=wrap?.querySelector('[data-element="'+id+'"]');if(!wrap)return Promise.resolve();
  services.tone(inkTools.includes(used.kind)?170:300);
  if(!inkTools.includes(used.kind)){if(g)return services.animate(g,[{opacity:0},{opacity:1}],{duration:260,signal});return Promise.resolve();}
  const img=make('img','stamp-press',wrap);img.src=STAMP_IMG;img.alt='';img.style.left=p.x+'%';img.style.top=p.y+'%';
  if(g)services.animate(g,[{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:560,signal});
  return services.animate(img,[{transform:'translate(-50%,-125%)',opacity:0},{transform:'translate(-50%,-96%)',opacity:1,offset:.4},{transform:'translate(-50%,-90%) scaleY(.97)',opacity:1,offset:.55},{transform:'translate(-50%,-130%)',opacity:0}],{duration:560,signal}).then(()=>img.remove());
 }
 function draw(){
  renderController?.abort();renderController=new AbortController();const rs=renderController.signal;
  const w=ws(),task=w.task,done=w.done.includes(task),h=w.documents[task];setContext(task);root.replaceChildren();
  const tabs=make('nav','workshop-tabs',root);tabs.setAttribute('aria-label','Seiten im Musterbuch');
  Object.entries(TASKS).forEach(([id,[label]],i)=>{const b=button((w.done.includes(id)?'✓ ':'')+label,()=>{if(id===task)return;tool=null;looseInk=null;selected=null;status='';menuOpen=false;action('w.task',{task:id});},tabs);b.disabled=i>w.done.length;b.setAttribute('aria-current',id===task?'page':'false');});
  const desk=make('div','craft-desk craft-'+task+(done?' finished':''),root);
  const left=make('div','desk-side desk-left',desk),center=make('div','desk-center',desk),right=make('div','desk-side desk-right',desk);
  drawBook(right,task,h,done);
  if(task==='layers')drawLayers(left,center,right,h.present,done,rs);else drawPaper(left,center,right,h.present,done,task,rs);
  const st=make('p','desk-status'+(done?' celebrate':''),center,status||guidance(task,done));st.setAttribute('aria-live','polite');status='';
  if(done)return;
  const bar=make('div','desk-toolbar',center);
  const tb=(label,fn,disabled,cls='')=>{const b=button(label,fn,bar,cls);b.disabled=!!disabled;return b;};
  for(const [icon,label,type,empty] of [['↶','Rückgängig','w.undo',!h.past.length],['↷','Wiederholen','w.redo',!h.future.length]]){const b=tb(icon,()=>{selected=null;action(type);},done||empty,'icon-tool');b.setAttribute('aria-label',label);b.title=label;}
  tb('Neu beginnen',()=>{if(confirm('Nur diese Arbeit zurücksetzen? Die übrigen Arbeiten bleiben erhalten.')){selected=null;action('w.reset');}},done);
  if(!done&&task!=='layers')moreMenu(bar,task,h.present);
 }
 function drawBook(right,task,h,done){
  const book=make('div','desk-book',right);book.innerHTML='<img class="book-img" src="'+BOOK_IMG+'" alt="" draggable="false">';
  const lp=make('div','book-page book-left',book),rp=make('div','book-page book-right',book);book.setAttribute('aria-label','Musterbuch');book.setAttribute('role','group');
  if(task==='wreath'){
   lp.innerHTML=svgPaper({paper:'cream',elements:WREATH});lp.querySelector('svg').setAttribute('aria-label','Beispielkranz im Musterbuch');
   const m=wreathMatch(h.present.elements);make('p','book-title',rp,'Ein Kranz braucht');
   const list=make('ul','book-list',rp);for(const p of m.parts){const li=make('li',p.have>=p.count?'met':'',list);li.innerHTML=motifSvg(p.motif,INKS[p.color][1])+'<span>'+p.have+' / '+p.count+'</span>';li.setAttribute('aria-label',p.have+' von '+p.count+' '+p.label);}
   make('p','book-small',rp,'Anordnung frei');
  }else if(task==='layers'){
   lp.innerHTML=keyTarget();make('p','book-title',rp,'Dieses Zeichen soll im Gold erscheinen.');make('p','book-small',rp,'Nur drei der sechs Schablonen gehören zusammen.');
  }else{
   const c=cardRequirements(h.present.elements);make('p','book-title',lp,'Eure Karte');
   const list=make('ul','book-checks',lp);for(const [ok,text] of [[c.motifs>=3,Math.min(c.motifs,3)+'/3 Stempelmotive'],[c.colors>=2,Math.min(c.colors,2)+'/2 Kissenfarben'],[c.punch,'1 Papiermotiv']])make('li',ok?'met':'',list,(ok?'✓ ':'○ ')+text);
   make('p','book-small',rp,'Alles Weitere entscheidet ihr gemeinsam. Nur Abdrücke ganz auf der Karte zählen.');
  }
  const note=make('div','book-note',right);
  if(done&&task!=='card')button('Nächste Seite →',()=>{tool=null;looseInk=null;selected=null;action('w.task',{task:task==='wreath'?'layers':'card'});},note,'primary');
  if(task==='card'&&!done){const c=cardRequirements(h.present.elements),ok=c.motifs>=3&&c.colors>=2&&c.punch;
   const b=button('Karte gemeinsam vollenden',()=>{const r=dispatch({type:'w.check',task});if(!r.ok)return say(r.message);services.tone(660);onReward(true);},note,'primary');b.disabled=!ok;}
  if(ws().reward!=='locked')button(ws().reward==='collected'?'Papierschlüssel ansehen':'Schatulle öffnen',()=>onReward(false),note,'primary');
 }
 function drawPaper(left,center,right,d,done,task,rs){
  const isWreath=task==='wreath';
  const box=raster(make('div','stamp-box',left),'stempelkiste-offen.png');box.setAttribute('role','group');box.setAttribute('aria-label','Stempelkiste');make('span','desk-label',box,'Stempelkiste');
  const slots=make('div','stamp-slots'+(isWreath?'':' many'),box);
  for(const m of isWreath?WREATH_STAMPS:Object.keys(MOTIFS)){
   const active=tool?.kind==='stamp'&&tool.motif===m,ink=active&&tool.color?INKS[tool.color][1]:LABEL_INK;
   const b=make('button','desk-tool stamp-tool'+(active?' active':'')+(active&&tool.color?' inked':''),slots);b.type='button';
   b.innerHTML='<img src="'+STAMP_IMG+'" alt="" draggable="false"><span class="stamp-face">'+motifSvg(m,ink)+'</span>';
   b.setAttribute('aria-label','Holzstempel '+MOTIFS[m]+(active&&tool.color?', eingefärbt in '+INKS[tool.color][0]:''));b.setAttribute('aria-pressed',active);b.onclick=()=>pickTool({kind:'stamp',motif:m});
  }
  const pads=make('div','ink-pads',left);pads.setAttribute('role','group');pads.setAttribute('aria-label','Stempelkissen');
  for(const [id,[label,hex]] of Object.entries(INKS)){
   const active=(tool&&inkTools.includes(tool.kind)&&tool.color===id)||(!tool&&looseInk===id);
   const b=make('button','ink-pad'+(active?' active':''),pads);b.type='button';b.dataset.ink=id;b.style.setProperty('--ink',hex);
   b.innerHTML='<span class="pad-art"><img src="'+PAD_IMG+'" alt="" draggable="false"><span class="ink-felt"></span></span><span class="pad-name">'+label+'</span>';
   b.setAttribute('aria-label','Stempelkissen '+label);b.setAttribute('aria-pressed',active);b.onclick=()=>pickInk(id);
  }
  if(!isWreath){
   const words=make('div','word-stamps',left);words.setAttribute('role','group');words.setAttribute('aria-label','Wortstempel');
   for(const t of TEXTS){const active=tool?.kind==='text'&&tool.motif===t;const b=raster(make('button','desk-tool word-stamp'+(active?' active':''),words),'wortstempel.png');b.type='button';b.innerHTML='<span style="color:'+(active&&tool.color?INKS[tool.color][1]:LABEL_INK)+'">'+esc(t)+'</span>';b.setAttribute('aria-label','Wortstempel '+t);b.setAttribute('aria-pressed',active);b.onclick=()=>pickTool({kind:'text',motif:t});}
   const supplies=make('div','card-supplies',right);
   const sheets=make('div','paper-sheets',supplies);sheets.setAttribute('role','group');sheets.setAttribute('aria-label','Kartonbögen');make('span','desk-label',sheets,'Karton');
   for(const [id,name] of [['cream','Creme'],['red','Bordeaux'],['green','Tannengrün']]){const b=make('button','paper-sheet',sheets);raster(b,'karton-'+{cream:'creme',red:'bordeaux',green:'tannengruen'}[id]+'.png');b.type='button';b.style.setProperty('--sheet-color',paperColor(id));b.setAttribute('aria-label','Karton '+name);b.setAttribute('aria-pressed',d.paper===id);b.innerHTML='<span></span>';b.onclick=()=>{if(d.paper!==id)edit(doc=>doc.paper=id);};}
   const tray=raster(make('div','punch-tray',supplies),'motivschale.png');tray.setAttribute('role','group');tray.setAttribute('aria-label','Ausgestanzte Papiermotive');make('span','desk-label',tray,'Gestanzte Motive');
   for(const [id,name] of Object.entries(PUNCHES)){const active=tool?.kind==='punch'&&tool.motif===id;const b=make('button','desk-tool punch-piece'+(active?' active':''),tray);b.type='button';b.innerHTML=motifSvg(id,INKS.gold[1]);b.setAttribute('aria-label','Gestanztes Motiv '+name);b.setAttribute('aria-pressed',active);b.onclick=()=>pickTool({kind:'punch',motif:id,color:'gold'});}
   for(const color of ['red','gold']){const active=tool?.kind==='ribbon'&&tool.color===color;const b=make('button','desk-tool bow-piece'+(active?' active':''),tray);b.type='button';b.innerHTML=motifSvg('bow',INKS[color][1]);b.setAttribute('aria-label','Schleife '+INKS[color][0]);b.setAttribute('aria-pressed',active);b.onclick=()=>pickTool({kind:'ribbon',motif:'bow',color});}
  }
  if(done)for(const side of [left,right])side.querySelectorAll('button:not(.book-note button)').forEach(b=>b.disabled=true);
  const wrap=make('div','paper-wrap',center);
  const sel=selected&&find(selected);
  wrap.innerHTML='<svg class="paper-canvas craft-paper" viewBox="0 0 100 100" tabindex="0" role="img" aria-label="'+(isWreath?'Papier für den Kranz':'Eure Weihnachtskarte')+': '+d.elements.length+' Abdrücke">'+documentArt(d,{wreath:isWreath})+(sel&&!done?selectionArt(sel,!isWreath):'')+'</svg>';
  if(done)return;
  const svg=wrap.querySelector('svg');bindPaper(svg,rs);
  svg.addEventListener('keydown',e=>{if(!selected)return;const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];
   if(delta){e.preventDefault();editElement(selected,v=>{v.x=clamp(v.x+delta[0]);v.y=clamp(v.y+delta[1]);});}
   if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();removeSelected();}},{signal:rs});
 }
 const clamp=v=>Math.max(0,Math.min(100,Math.round(v*10)/10));
 function removeSelected(){const id=selected;selected=null;if(id)edit(d=>d.elements=d.elements.filter(e=>e.id!==id));}
 function selectionArt(e,sizable){
  const [w,h]=dimensions(e),r=Math.max(w,h)*e.size/2+2.5,a=e.rotation*Math.PI/180,hx=e.x+Math.sin(a)*(r+6),hy=e.y-Math.cos(a)*(r+6);
  const badge=(kind,x,y,fill,icon,label)=>'<g class="handle" data-handle="'+kind+'" role="presentation"><title>'+label+'</title><circle cx="'+x+'" cy="'+y+'" r="6.5" fill="transparent"/><circle cx="'+x+'" cy="'+y+'" r="3.8" fill="'+fill+'" stroke="#4A2F1D" stroke-width=".5"/><g transform="translate('+x+' '+y+')" fill="none" stroke="#FFF6E2" stroke-width=".75" stroke-linecap="round">'+icon+'</g></g>';
  return '<g class="selection" data-overlay><circle cx="'+e.x+'" cy="'+e.y+'" r="'+r+'" fill="none" stroke="#7A4A1C" stroke-width=".55" stroke-dasharray="2 1.3"/>'+
   '<line x1="'+(e.x+Math.sin(a)*r)+'" y1="'+(e.y-Math.cos(a)*r)+'" x2="'+hx+'" y2="'+hy+'" stroke="#7A4A1C" stroke-width=".55"/>'+
   badge('rotate',hx,hy,'#C99436','<path d="M1.6-1.2A2 2 0 1 0 2 .6"/><path d="M1.9-2.4V-1H.5"/>','Drehen')+
   badge('delete',e.x+r*.72,e.y+r*.72,'#8C3945','<path d="M-1.3-1.3l2.6 2.6M1.3-1.3l-2.6 2.6"/>','Entfernen')+
   (sizable?badge('size',e.x-r*.72,e.y+r*.72,'#557C9A','<path d="M-1.6 1.6l3.2-3.2M.2-1.6h1.4v1.4M-1.6.2v1.4h1.4"/>','Größe ändern'):'')+'</g>';
 }
 // Direct manipulation on the sheet: tap to stamp or select, drag to move,
 // drag the golden handle to rotate. Previews never enter the save state.
 function bindPaper(svg,rs){
  let g=null;
  const pt=e=>{const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};};
  const preview=(e,v)=>{const el=svg.querySelector('[data-element="'+e.id+'"]');v={...e,...v};el?.setAttribute('transform','translate('+v.x+' '+v.y+') rotate('+v.rotation+') scale('+v.size+')');svg.querySelector('[data-overlay]')?.setAttribute('opacity','0');};
  svg.addEventListener('pointerdown',ev=>{if(ev.button!==0||g)return;ev.preventDefault();
   g={pointer:ev.pointerId,handle:ev.target.closest('[data-handle]')?.dataset.handle||null,id:Number(ev.target.closest('[data-element]')?.dataset.element)||null,sx:ev.clientX,sy:ev.clientY,moved:false,start:pt(ev)};
   svg.setPointerCapture(ev.pointerId);},{signal:rs});
  svg.addEventListener('pointermove',ev=>{if(!g||g.pointer!==ev.pointerId)return;if(Math.hypot(ev.clientX-g.sx,ev.clientY-g.sy)>8)g.moved=true;if(!g.moved)return;const p=pt(ev);
   if(g.handle==='rotate'){const e=find(selected);if(!e)return;g.rotation=Math.round(((Math.atan2(p.x-e.x,e.y-p.y)*180/Math.PI+360)%360)/5)*5%360;preview(e,{rotation:g.rotation});}
   else if(g.id&&!g.handle){const e=find(g.id);if(!e)return;g.to={x:clamp(p.x),y:clamp(p.y)};preview(e,g.to);}},{signal:rs});
  svg.addEventListener('pointerup',ev=>{if(!g||g.pointer!==ev.pointerId)return;const s=g;g=null;
   if(s.handle==='rotate'){if(s.moved&&s.rotation!==undefined)editElement(selected,e=>e.rotation=s.rotation);else editElement(selected,e=>e.rotation=(e.rotation+45)%360);return;}
   if(s.handle==='delete')return removeSelected();
   if(s.handle==='size')return editElement(selected,e=>e.size=e.size===1?1.3:e.size===1.3?.75:1);
   if(s.id){selected=s.id;if(s.moved&&s.to)editElement(s.id,e=>Object.assign(e,s.to));else draw();return;}
   tapPaper({x:clamp(s.start.x),y:clamp(s.start.y)});},{signal:rs});
  const cancel=()=>{if(g){g=null;draw();}};
  svg.addEventListener('pointercancel',cancel,{signal:rs});window.addEventListener('blur',cancel,{signal:rs});
 }
 function drawLayers(left,center,right,d,done,rs){
  // Six stencils stay on the desk as slots; up to three lie on the gold foil. Tap or drag a slot onto the foil,
  // tap paper on the foil to lift that stencil, ↻ turns a stencil wherever it lies.
  const sheetSvg=(i,cls='')=>{const path='M-5 -5H105V105H-5Z'+maskPath(STENCILS[i].mask).replace('M0 0H100V100H0Z','');
   return '<svg class="'+cls+'" viewBox="-5 -5 110 110" style="transform:rotate('+d.rot[i]*90+'deg)"><path d="'+path+'" fill-rule="evenodd" fill="'+STENCILS[i].color+'"/><path d="'+path+'" fill-rule="evenodd" fill="url(#paper-fibre)" opacity=".3" pointer-events="none"/><path d="'+path+'" fill-rule="evenodd" fill="none" stroke="#0005" stroke-width=".7" pointer-events="none"/></svg>';};
  const toggle=i=>{
   if(!d.placed.includes(i)&&d.placed.length>=MAX_STENCILS){say('Höchstens drei Schablonen passen übereinander. Hebt zuerst eine ab.');nudge('.gold-foil');return;}
   edit(doc=>{doc.placed=doc.placed.includes(i)?doc.placed.filter(x=>x!==i):[...doc.placed,i];}).ok&&afterEdit();
  };
  const turn=i=>edit(doc=>doc.rot[i]=(doc.rot[i]+1)%4).ok&&afterEdit();
  const foilWrap=make('div','paper-wrap',center),foil=raster(make('div','gold-foil'+(done?' revealed':''),foilWrap),'goldfolie.png');foil.setAttribute('role','img');foil.setAttribute('aria-label','Goldfolie. Aufgelegt: '+(d.placed.map(i=>STENCILS[i].name+' um '+d.rot[i]*90+' Grad gedreht').join(', ')||'nichts')+'.');
  foil.innerHTML='<svg class="foil-art" viewBox="-5 -5 110 110" aria-hidden="true"><defs><linearGradient id="foil-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D58E"/><stop offset=".45" stop-color="#C99436"/><stop offset=".6" stop-color="#F6DC9B"/><stop offset="1" stop-color="#B07C28"/></linearGradient><filter id="paper-fibre-f"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .96  0 0 0 0 .88  0 0 0 .9 0"/></filter><pattern id="paper-fibre" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" filter="url(#paper-fibre-f)"/></pattern></defs><rect x="-5" y="-5" width="110" height="110" fill="url(#foil-sheen)"/></svg>';
  for(const i of d.placed){const el=make('div','cut-paper on-foil',foil);el.dataset.stencil=i;el.innerHTML=sheetSvg(i);
   if(!done)el.querySelector('path').addEventListener('click',()=>toggle(i),{signal:rs});}
  const racks=[make('div','stencil-rack',left),make('div','stencil-rack',right)];
  let drag=null;
  STENCILS.forEach((s,i)=>{
   const on=d.placed.includes(i),slot=make('div','stencil-slot'+(on?' placed':''),racks[i<3?0:1]);slot.dataset.slot=i;slot.style.setProperty('--tilt',[-4,3,-2,4,-3,2][i]+'deg');
   slot.innerHTML=sheetSvg(i,'stencil-art');slot.querySelector('svg').setAttribute('aria-hidden','true');
   if(done)return;
   const b=button(s.name+(on?' von der Goldfolie abheben':' auf die Goldfolie legen'),()=>toggle(i),slot,'stencil-hit');b.setAttribute('aria-pressed',on);
   const t=button('↻',()=>turn(i),slot,'turn-handle');t.setAttribute('aria-label',s.name+' im Uhrzeigersinn drehen');
   // Dragging a slot onto the foil places it; dragging a placed slot away lifts it.
   b.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={i,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};try{b.setPointerCapture(e.pointerId);}catch{}},{signal:rs});
   b.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>10)drag.moved=true;if(drag.moved)slot.style.transform='translate('+dx+'px,'+dy+'px) scale(1.05)';},{signal:rs});
   b.addEventListener('pointerup',e=>{if(drag?.id!==e.pointerId)return;const moved=drag.moved;drag=null;slot.style.transform='';if(!moved)return;
    b.dataset.dragged='1';const f=foil.getBoundingClientRect(),over=e.clientX>=f.left&&e.clientX<=f.right&&e.clientY>=f.top&&e.clientY<=f.bottom;if(over!==on)toggle(i);},{signal:rs});
   b.addEventListener('pointercancel',()=>{drag=null;slot.style.transform='';},{signal:rs});
   b.addEventListener('click',e=>{if(b.dataset.dragged){e.stopImmediatePropagation();delete b.dataset.dragged;}},{capture:true,signal:rs});
  });
  // Small transitions after re-render: a stencil turns or settles on the foil.
  if(lastLayers)d.placed.concat([0,1,2,3,4,5]).forEach(i=>{
   const el=foil.querySelector('[data-stencil="'+i+'"]');
   if(el&&!lastLayers.placed.includes(i))services.animate(el,[{transform:'scale(1.08) translateY(-10px)',opacity:.6},{transform:'none',opacity:1}],{duration:320,signal:rs});
   if(lastLayers.rot[i]!==d.rot[i])for(const svg of root.querySelectorAll('[data-stencil="'+i+'"] svg,[data-slot="'+i+'"] svg'))services.animate(svg,[{transform:'rotate('+(d.rot[i]*90-90)+'deg)'},{transform:'rotate('+d.rot[i]*90+'deg)'}],{duration:340,signal:rs});
  });
  lastLayers=structuredClone(d);
 }
 function moreMenu(bar,task,d){
  const menu=make('details','more-tools',bar);menu.open=menuOpen;menu.addEventListener('toggle',()=>menuOpen=menu.open);
  make('summary','',menu,'Weitere Bedienung');const panel=make('div','more-panel',menu);
  const mb=(label,fn,disabled)=>{const b=button(label,fn,panel);b.disabled=!!disabled;return b;};
  const label=e=>(e.kind==='text'?'»'+e.motif+'«':e.kind==='ribbon'?'Schleife':(e.kind==='punch'?'Papier-':'')+(MOTIFS[e.motif]||PUNCHES[e.motif]))+' '+e.id;
  make('p','more-heading',panel,'Abdruck auswählen');const list=make('div','more-list',panel);
  for(const e of d.elements){const b=button(label(e),()=>{selected=e.id;draw();},list);b.setAttribute('aria-pressed',selected===e.id);}
  if(!d.elements.length)make('p','muted',list,'Noch keine Abdrücke.');
  mb('Mit dem gewählten Werkzeug in der Mitte stempeln',()=>{selected=null;tapPaper({x:50,y:50});});
  const s=!selected;
  for(const [dx,dy,l] of [[-5,0,'← Links'],[5,0,'Rechts →'],[0,-5,'↑ Hoch'],[0,5,'↓ Runter']])mb(l,()=>editElement(selected,e=>{e.x=clamp(e.x+dx);e.y=clamp(e.y+dy);}),s);
  mb('↺ 45°',()=>editElement(selected,e=>e.rotation=(e.rotation+315)%360),s);mb('↻ 45°',()=>editElement(selected,e=>e.rotation=(e.rotation+45)%360),s);
  if(task==='card'){for(const [v,l] of [[.75,'Klein'],[1,'Mittel'],[1.3,'Groß']])mb(l,()=>editElement(selected,e=>e.size=v),s);
   for(const [delta,l] of [[-1,'Ebene zurück'],[1,'Ebene vor']])mb(l,()=>editElement(selected,(e,doc)=>{const i=doc.elements.indexOf(e),n=Math.max(0,Math.min(doc.elements.length-1,i+delta));doc.elements.splice(i,1);doc.elements.splice(n,0,e);}),s);}
  mb('Ausgewählten Abdruck entfernen',removeSelected,s);mb('Auswahl aufheben',()=>{selected=null;draw();},s);
 }
 draw();return {destroy(){renderController?.abort();root.classList.remove('workshop-ui');}};
}
export function mountPaperReward({root,getState,dispatch,services,signal,onCollected,animate=false}){
 const animation=new AbortController();signal.addEventListener('abort',()=>animation.abort(),{once:true});
 root.classList.add('paper-reward');const d=getState().workshop.documents.card.present;
 root.innerHTML='<div class="paper-magic"><div class="magic-particles">'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="magic-card">'+svgPaper(d)+'<span class="wax-seal"></span></div><div class="magic-chest">'+materialArt('paper')+'</div><div class="paper-key"><svg viewBox="0 0 160 60" aria-label="Papierschlüssel"><path d="M50 30h90m-15 0v15m-15-15v10" fill="none" stroke="#d9ac63" stroke-width="10"/><circle cx="30" cy="30" r="20" fill="none" stroke="#d9ac63" stroke-width="10"/></svg></div></div>';
 make('p','prose',root,'Eure Karte hebt sich vom Tisch. Goldene Lichter tanzen am Rand, das Papier faltet sich und trägt ein Wachssiegel. Die Schatulle öffnet sich: Ein Papierschlüssel wartet auf euch.');
 const collect=button(getState().workshop.reward==='collected'?'Zum Winterdorf':'Papierschlüssel aufnehmen',()=>{if(dispatch({type:'w.collect'}).ok)onCollected();},root,'primary');
 const keyRoot=root.querySelector('.paper-key');keyRoot.innerHTML=assetOr('assets/objects/papierschluessel.png',assetOr('assets/objects/schluessel.png',keyRoot.innerHTML));
 const card=root.querySelector('.magic-card'),chest=root.querySelector('.magic-chest'),key=root.querySelector('.paper-key'),wax=root.querySelector('.wax-seal');
 const finish=()=>{animation.abort();card.classList.add('folded');wax.classList.add('visible');chest.classList.add('open');key.classList.add('visible');};
 const reduced=getState().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!animate||reduced)finish();else{
  const run=async()=>{
   await services.animate(card,[{transform:'translateY(0)'},{transform:'translateY(-28px) rotate(-3deg)'}],{duration:700,signal:animation.signal});if(animation.signal.aborted)return;
   root.querySelector('.magic-particles').classList.add('visible');
   await services.animate(card,[{transform:'translateY(-28px) rotateX(0)'},{transform:'translateY(-28px) rotateX(68deg) scale(.8)'}],{duration:900,signal:animation.signal});if(animation.signal.aborted)return;
   card.classList.add('folded');wax.classList.add('visible');
   await services.animate(chest,[{opacity:.5},{opacity:1}],{duration:600,signal:animation.signal});if(animation.signal.aborted)return;
   chest.classList.add('open');key.classList.add('visible');services.tone(784);
  };run();
 }
 // Collection is available throughout; no animation timer owns progression.
 button('Animation überspringen',finish,root);collect.focus();
 return {destroy(){root.classList.remove('paper-reward');}};
}
