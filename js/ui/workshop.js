import {TASKS,INTRO,INKS,MOTIFS,PUNCHES,TEXTS,WREATH} from '../../data/workshop.js';
import {cardRequirements,wreathMatch} from '../mechanics/paper-rules.js';
import {documentArt,svgPaper,elementArt,layersArt,keyTarget} from './paper-art.js';
import {bindSurface} from '../core/input.js';
import {button,notify} from './dom.js';
import {objectArt} from './objects.js';
import {materialArt,assetOr} from './materials.js';
const make=(tag,cls,parent,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;parent?.append(el);return el;};
export function mountWorkshop({root,getState,dispatch,signal,services,onReward,setContext}){
 let selected=null,kind='stamp',motif='branch',color='green',rotation=0,size=1,inked=false,pending=null,helper=false,snap=false,renderController=null;
 root.classList.add('workshop-ui');
 function action(type,extra={}){const r=dispatch({type,task:getState().workshop.task,...extra});if(r.ok)draw();return r;}
 function edit(fn){const task=getState().workshop.task,d=structuredClone(getState().workshop.documents[task].present);fn(d);return action('w.edit',{document:d});}
 function selectedEdit(fn){if(!selected)return notify('Wählt zuerst einen Abdruck auf dem Papier.');edit(d=>{const e=d.elements.find(e=>e.id===selected);if(e)fn(e,d);});}
 function toolsButton(parent,label,fn,disabled=false){const b=button(label,fn,parent);b.disabled=disabled;return b;}
 function draw(){
  renderController?.abort();renderController=new AbortController();const rs=renderController.signal;
  const w=getState().workshop,task=w.task,done=w.done.includes(task),h=w.documents[task];setContext(task);root.replaceChildren();
  const nav=make('nav','workshop-tabs',root);nav.setAttribute('aria-label','Musterbuchseiten');
  Object.entries(TASKS).forEach(([id,[label]],i)=>{const b=toolsButton(nav,(w.done.includes(id)?'✓ ':'')+(i+1)+'. '+label,()=>{selected=null;pending=null;kind='stamp';motif=id==='card'?'tree':'branch';action('w.task',{task:id});},i>w.done.length);b.setAttribute('aria-current',id===task?'page':'false');});
  make('p','muted',root,TASKS[task][1]);
  const area=make('div','paper-workspace',root),desk=make('section','paper-desk',area),book=make('aside','pattern-book',area);
  make('h3','',desk,'Eure Arbeit');make('h3','',book,'Musterbuch');
  const toolArt=make('div','workshop-tool-art',book);
  toolArt.innerHTML='<img src="assets/objects/holzstempel.png" alt="Holzstempel"><img src="assets/objects/stempelkissen.png" alt="Stempelkissen"><img src="assets/objects/notizbuch-offen.png" alt="Musterbuch">';
  if(w.done.length)make('div','pattern-page-seal',book,w.done.length+' / 3 Arbeiten');
  if(task==='layers')drawLayers(desk,book,h,done);
  else drawEditor(desk,book,h,done,task,rs);
  const bar=make('div','actions',root);
  toolsButton(bar,'Rückgängig',()=>{selected=null;action('w.undo');},done||!h.past.length);
  toolsButton(bar,'Wiederholen',()=>{selected=null;action('w.redo');},done||!h.future.length);
  toolsButton(bar,'Diese Arbeit neu beginnen',()=>{if(confirm('Nur diese Arbeit zurücksetzen? Die übrigen Arbeiten bleiben erhalten.')){selected=null;pending=null;action('w.reset');}},done);
  if(done){make('p','reward',root,'Im Musterbuch bewahrt.');if(task!=='card')toolsButton(bar,'Zur nächsten Arbeit',()=>action('w.task',{task:task==='wreath'?'layers':'card'}));}
  else{
   const valid=task!=='card'||(()=>{const c=cardRequirements(h.present.elements);return c.motifs>=3&&c.colors>=2&&c.punch;})();
   const b=toolsButton(bar,task==='card'?'Karte gemeinsam vollenden':'Arbeit prüfen',()=>{
    const r=dispatch({type:'w.check',task});if(!r.ok)return;
    services.tone(660);if(task==='card'){onReward(true);return;}
    draw();const sheet=root.querySelector('.paper-canvas');if(sheet)services.animate(sheet,[{filter:'brightness(1)'},{filter:'brightness(1.45)'},{filter:'brightness(1)'}],{signal,duration:900});notify('Ein goldener Abdruck im Musterbuch. Die nächste Seite ist offen.');
   },!valid);b.classList.add('primary');
  }
  if(w.reward!=='locked')toolsButton(bar,w.reward==='collected'?'Papierschlüssel ansehen':'Schatulle öffnen',()=>onReward(false));
 }
 function drawLayers(desk,book,h,done){
  const d=h.present,art=make('div','layer-display',desk);art.innerHTML=layersArt(d);book.insertAdjacentHTML('beforeend',keyTarget());make('p','',book,'Dieses Zeichen soll aus den gemeinsamen Löchern im Gold erscheinen.');
  const bar=make('div','actions',desk);
  for(const [id,name] of [['a','Rote Lage A'],['b','Grüne Lage B']])toolsButton(bar,name+(d[id]?' anheben':' auflegen'),()=>edit(doc=>doc[id]=!doc[id]),done);
  toolsButton(bar,'Grüne Lage 90° nach rechts',()=>edit(doc=>doc.rotation=(doc.rotation+1)%4),done);
  toolsButton(bar,'Grüne Lage 90° nach links',()=>edit(doc=>doc.rotation=(doc.rotation+3)%4),done);
  toolsButton(bar,(d.top==='a'?'Grüne':'Rote')+' Lage nach oben',()=>edit(doc=>doc.top=doc.top==='a'?'b':'a'),done);
  make('p','muted',desk,'A bleibt gerade. B: '+d.rotation*90+'° · '+(d.top==='a'?'Rot':'Grün')+' liegt oben.');
 }
 function drawEditor(desk,book,h,done,task,rs){
  const d=h.present,isWreath=task==='wreath';
  if(isWreath){book.insertAdjacentHTML('beforeend',svgPaper({paper:'cream',elements:WREATH}));make('p','muted',book,'Vier Zweige · vier Beeren · ein Stern.');
   if((getState().hints.wreath||0)>=2){toolsButton(book,'Zarte Schablone '+(helper?'ausblenden':'zeigen'),()=>{helper=!helper;draw();});}
   if((getState().hints.wreath||0)>=3){toolsButton(book,'Passende Abdrücke einrasten: '+(snap?'an':'aus'),()=>{snap=!snap;helper=true;draw();});}
  }else{
   make('p','',book,'Eine Person wählt den Hintergrund und die ersten Motive. Die andere ergänzt. Entscheidet gemeinsam, wann eure Karte fertig ist.');
   const c=cardRequirements(d.elements);const list=make('ul','card-checklist',book);list.setAttribute('aria-live','polite');
   for(const [ok,text] of [[c.motifs>=3,c.motifs+' von 3 verschiedenen Stempelmotiven'],[c.colors>=2,c.colors+' von 2 Stempelfarben'],[c.punch,'Mindestens ein Stanzmotiv']])make('li',ok?'met':'',list,(ok?'✓ ':'○ ')+text);
   make('p','muted',book,'Nur vollständig innerhalb der Karte liegende Elemente zählen. Überlagerungen sind erlaubt.');
  }
  const wrap=make('div','paper-wrap',desk);wrap.innerHTML=svgPaper(d);const svg=wrap.querySelector('svg');svg.setAttribute('tabindex','0');svg.setAttribute('aria-label','Papierfläche: Motiv wählen, Stempelkissen antippen, Ziel setzen und Abdruck bestätigen.');
  function paint(){svg.innerHTML=documentArt(d,{wreath:isWreath,selected,helper:helper&&isWreath,targets:WREATH})+(pending?'<g opacity=".45">'+elementArt({...pending,id:0,kind,motif,color,rotation,size})+'</g>':'');}
  paint();
  if(done)return;
  const pos=p=>{let v={x:Math.round(p.x*10)/10,y:Math.round(p.y*10)/10};if(isWreath&&snap){const t=WREATH.find(t=>t.motif===motif&&t.color===color&&Math.hypot(t.x-p.x,t.y-p.y)<=14);if(t)v={x:t.x,y:t.y};}return v;};
  const move=(id,p)=>{selected=id;edit(doc=>{const e=doc.elements.find(e=>e.id===id);if(e)Object.assign(e,pos(p));});};
  bindSurface(svg,{signal:rs,onTap:(p,id)=>{
   if(id){selected=id;pending=null;draw();return;}
   if(selected){move(selected,p);return;}pending=pos(p);paint();status.textContent='Position gewählt. Bestätigt den Abdruck.';
  },onMove:(id,p)=>{if(!id)return;const e=d.elements.find(e=>e.id===id),g=svg.querySelector('[data-element="'+id+'"]');if(e&&g)g.setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+e.rotation+') scale('+e.size+')');},onDrop:move,onCancel:paint});
  // Keyboard/tap fallback uses the same state actions as pointer dragging.
  svg.addEventListener('keydown',e=>{const delta={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];if(!delta)return;e.preventDefault();if(selected)selectedEdit(v=>{v.x=Math.max(0,Math.min(100,v.x+delta[0]));v.y=Math.max(0,Math.min(100,v.y+delta[1]));});else{pending={x:Math.max(0,Math.min(100,(pending?.x??50)+delta[0])),y:Math.max(0,Math.min(100,(pending?.y??50)+delta[1]))};paint();}},{signal:rs});
  const tools=make('div','paper-tools',desk),status=make('p','tool-status',tools,selected?'Abdruck ausgewählt. Tippt sein neues Ziel an oder benutzt die Werkzeuge.':'Motiv wählen → Stempelkissen → Papier → bestätigen.');status.setAttribute('aria-live','polite');
  if(!isWreath){const types=make('div','actions compact',tools);for(const [id,name] of [['stamp','Stempel'],['punch','Stanzmotiv'],['ribbon','Schleife'],['text','Schriftzug']])toolsButton(types,name,()=>{kind=id;motif=id==='stamp'?'tree':id==='punch'?'star':id==='ribbon'?'bow':TEXTS[0];if(id==='ribbon')color='red';selected=null;pending=null;inked=false;draw();});}
  const choices=make('div','motif-choices',tools),options=kind==='stamp'?Object.entries(MOTIFS).filter(([id])=>!isWreath||['branch','berries','star','snowflake'].includes(id)):kind==='punch'?Object.entries(PUNCHES):kind==='text'?TEXTS.map(t=>[t,t]):[['bow','Schleife']];
  for(const [id,label] of options){const b=toolsButton(choices,label,()=>{motif=id;selected=null;pending=null;inked=false;draw();});b.setAttribute('aria-pressed',motif===id);}
  const inks=make('div','ink-choices',tools);
  for(const [id,[label,hex]] of Object.entries(INKS).filter(([id])=>kind!=='ribbon'||['red','gold'].includes(id))){const b=toolsButton(inks,'Stempelkissen '+label,()=>{color=id;inked=true;status.textContent=label+' aufgenommen. Tippt auf das Papier.';inks.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));});b.style.borderBottom='6px solid '+hex;b.setAttribute('aria-pressed',inked&&color===id);}
  const actions=make('div','actions compact',tools);
  toolsButton(actions,'Abdruck bestätigen',()=>{
   if(kind==='stamp'&&!inked)return notify('Tippt zuerst ein Stempelkissen an.');
   if(!pending)return notify('Tippt zuerst die gewünschte Stelle auf dem Papier an.');
   if(d.elements.length>=60)return notify('Das Papier enthält bereits 60 Elemente. Entfernt einen Abdruck, um Platz zu schaffen.');
   const point={...pending};pending=null;
   const r=edit(doc=>{if(doc.elements.length>=60)return;doc.elements.push({id:doc.nextId++,kind,motif,color,...point,rotation,size:isWreath?1:size});});
   if(r.ok){services.tone(180,.04);const p=root.querySelector('.paper-canvas');services.animate(p,[{transform:'scale(1)'},{transform:'scale(.985)'},{transform:'scale(1)'}],{duration:220,signal});}
  });
  toolsButton(actions,'Auswahl aufheben / neuer Abdruck',()=>{selected=null;pending=null;draw();});
  for(const [delta,label] of [[-45,'45° links'],[45,'45° rechts']])toolsButton(actions,label,()=>{if(selected)selectedEdit(e=>e.rotation=(e.rotation+delta+360)%360);else{rotation=(rotation+delta+360)%360;paint();status.textContent='Neuer Abdruck: '+rotation+'°';}});
  for(const [dx,dy,label] of [[-5,0,'Links'],[5,0,'Rechts'],[0,-5,'Hoch'],[0,5,'Runter']])toolsButton(actions,label,()=>selectedEdit(e=>{e.x=Math.max(0,Math.min(100,e.x+dx));e.y=Math.max(0,Math.min(100,e.y+dy));}),!selected);
  if(!isWreath){for(const [v,label] of [[.75,'Klein'],[1,'Mittel'],[1.3,'Groß']])toolsButton(actions,label,()=>{size=v;if(selected)selectedEdit(e=>e.size=v);else{paint();status.textContent='Größe: '+label;}});
   for(const [delta,label] of [[-1,'Ebene zurück'],[1,'Ebene vor']])toolsButton(actions,label,()=>selectedEdit((e,doc)=>{const i=doc.elements.indexOf(e),n=Math.max(0,Math.min(doc.elements.length-1,i+delta));doc.elements.splice(i,1);doc.elements.splice(n,0,e);}),!selected);
   const papers=make('div','actions compact',tools);for(const [id,name] of [['cream','Creme'],['red','Bordeaux'],['green','Tannengrün']])toolsButton(papers,'Karton '+name,()=>edit(doc=>doc.paper=id));
  }
  toolsButton(actions,'Ausgewählten Abdruck löschen',()=>{edit(doc=>doc.elements=doc.elements.filter(e=>e.id!==selected));selected=null;draw();},!selected);
  // A list makes tiny/covered motifs selectable without precision gestures.
  const list=make('details','element-list',tools);make('summary','',list,'Abdrücke auswählen ('+d.elements.length+')');
  for(const e of d.elements)toolsButton(list,(MOTIFS[e.motif]||PUNCHES[e.motif]||e.motif)+' '+e.id,()=>{selected=e.id;pending=null;draw();});
 }
 draw();return {destroy(){renderController?.abort();root.classList.remove('workshop-ui');}};
}
export function mountPaperReward({root,getState,dispatch,services,signal,onCollected,animate=false}){
 const animation=new AbortController();signal.addEventListener('abort',()=>animation.abort(),{once:true});
 root.classList.add('paper-reward');const d=getState().workshop.documents.card.present;
 root.innerHTML='<div class="paper-magic"><div class="magic-particles">'+Array.from({length:12},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="magic-card">'+svgPaper(d)+'<span class="wax-seal"></span></div><div class="magic-chest">'+materialArt('paper')+'</div><div class="paper-key"><svg viewBox="0 0 160 60" aria-label="Papierschlüssel"><path d="M50 30h90m-15 0v15m-15-15v10" fill="none" stroke="#d9ac63" stroke-width="10"/><circle cx="30" cy="30" r="20" fill="none" stroke="#d9ac63" stroke-width="10"/></svg></div></div>';
 make('p','prose',root,'Eure Karte hebt sich vom Tisch. Goldene Lichter tanzen am Rand, das Papier faltet sich und trägt ein Wachssiegel. Die Schatulle öffnet sich: Ein Papierschlüssel wartet auf euch.');
 const collect=button(getState().workshop.reward==='collected'?'Zum Winterdorf':'Papierschlüssel aufnehmen',()=>{if(dispatch({type:'w.collect'}).ok)onCollected();},root,'primary');
 const keyRoot=root.querySelector('.paper-key');keyRoot.innerHTML=assetOr('assets/objects/papierschluessel.png',keyRoot.innerHTML);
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

