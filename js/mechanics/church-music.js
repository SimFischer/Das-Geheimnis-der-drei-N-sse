import {CAROLS,MEMORY_CARDS,MEMORY_SONGS,shuffleCards,BELLS,BELL_SEQUENCES} from '../../data/music.js';
import {musicSymbol,bellArt} from '../ui/music-art.js';
import {button,notify} from '../ui/dom.js';
const el=(tag,cls,parent,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;parent?.append(n);return n;};
function audioPanel(root,services,signal){
 const panel=el('section','recording-panel',root),status=el('p','recording-status',panel,'Wählt eine Aufnahme oder nutzt die Textindizien.');status.setAttribute('role','status');
 button('Aufnahme stoppen',()=>{services.stop();status.textContent='Gestoppt. Ihr könnt jederzeit erneut anhören.';},panel);
 el('p','muted',panel,'Die Hörproben beginnen mit dem Originalvorspiel. Bei Bedarf könnt ihr die ganze Aufnahme hören.');
 return (song,full=false)=>services.audio.recording(song,{full,signal,onStatus:message=>status.textContent=message,onStop:()=>{status.textContent='Wiedergabe gestoppt.';}});
}
function clue(root,song){const d=el('details','song-clue',root);el('summary','',d,'Textindiz · auch ohne Ton');el('p','',d,song.clue);}
export function mountCarols({root,getState,dispatch,services,signal,onDone}){
 const play=audioPanel(root,services,signal),grid=el('div','carol-sheets',root),solved=getState().solved.includes('carols');
 el('p','prose',root,'Ordnet jedem Notenblatt einen anderen Liedtitel zu. Prüft eure fünf Antworten gemeinsam.');
 for(const [index,song] of CAROLS.entries()){
  const sheet=el('article','carol-sheet',grid);sheet.innerHTML='<div class="sheet-mark">'+musicSymbol(song.symbol)+'</div><h3>Notenblatt '+song.symbolLabel+'</h3><div class="note-staff" aria-hidden="true"></div>';
  button('Hörprobe · '+song.symbolLabel,()=>play(song),sheet);button('Ganz anhören · '+song.symbolLabel,()=>play(song,true),sheet);clue(sheet,song);
  const label=el('label','',sheet,'Liedtitel · '+song.symbolLabel),select=el('select','',label);select.setAttribute('aria-label','Liedtitel · '+song.symbolLabel);
  select.add(new Option('Bitte wählen',''));for(const i of [2,4,0,3,1])select.add(new Option(CAROLS[i].title,CAROLS[i].id));select.value=getState().music.assignment[index];select.disabled=solved;
  select.addEventListener('change',()=>dispatch({type:'music.assign',index,id:select.value}),{signal});
  if(solved)el('p','revealed-digit',sheet,song.symbolLabel+' = '+song.digit);
 }
 button(solved?'Zum musikalischen Memory':'Zuordnungen prüfen',()=>{services.stop();if(solved||dispatch({type:'music.assignCheck'}).ok)onDone(!solved);},root,'primary');
 return {destroy(){services.stop();}};
}
export function mountMemory({root,getState,dispatch,services,signal,onDone}){
 if(!getState().music.memory.order.length)dispatch({type:'music.memoryStart',order:shuffleCards()});
 const play=audioPanel(root,services,signal);el('p','prose',root,'Deckt eine Melodiekarte und eine Titelkarte auf. Falsche Paare deckt ihr erst auf eigenen Wunsch wieder zu.');
 const score=el('p','memory-progress',root),grid=el('div','music-memory',root),current=el('div','memory-current',root),controls=el('div','actions',root);
 let lastMelody=getState().music.memory.revealed.melody;
 function draw(){
  const mem=getState().music.memory;score.textContent=mem.found.length+' von 5 Paaren gefunden.';grid.replaceChildren();current.replaceChildren();controls.replaceChildren();
  for(const [position,id] of mem.order.entries()){
   const card=MEMORY_CARDS[id],found=mem.found.includes(card.song),open=found||mem.revealed[card.kind]===id,song=MEMORY_SONGS[card.song];
   const b=button('',()=>{
    if(found){if(card.kind==='melody'){lastMelody=id;draw();play(song);}return;}
    if(!dispatch({type:'music.memoryFlip',id}).ok)return;if(card.kind==='melody')lastMelody=id;draw();if(card.kind==='melody')play(song);
   },grid,'memory-card '+(open?'face-up ':'')+(found?'found':''));
   b.setAttribute('aria-label','Karte '+(position+1)+' · '+(card.kind==='melody'?'Melodiekarte':'Titelkarte')+(open&&card.kind==='title'?' · '+song.title:''));
   b.innerHTML='<span class="card-kind">'+(card.kind==='melody'?'Melodie':'Titel')+'</span><span class="card-content"></span>';
   b.querySelector('.card-content').textContent=open?(card.kind==='title'?song.title:found?'Passende Melodie':'Anhören / Textindiz'):'Karte '+(position+1);
  }
  if(lastMelody!==null){const song=MEMORY_SONGS[MEMORY_CARDS[lastMelody].song];el('h3','',current,'Aktuelle Melodiekarte');clue(current,song);button('Melodie wiederholen',()=>play(song),current);button('Aktuelle Melodie ganz anhören',()=>play(song,true),current);}
  if(mem.revealed.melody!==null&&mem.revealed.title!==null){el('p','',current,'Diese beiden Karten bilden noch kein Paar.');button('Falsches Paar wieder verdecken',()=>{services.stop();dispatch({type:'music.memoryHide'});draw();},controls);}
  if(mem.found.length===5)button('Zur geschnitzten Symbolleiste',()=>{services.stop();onDone();},controls,'primary');
 }
 draw();return {destroy(){services.stop();}};
}
export function mountBells({root,getState,dispatch,services,signal,onDone}){
 // UI lifecycle and lock/replay adapted from G bonus-echo.js (1f7d36a).
 // AudioContext scheduling replaces its timer list; round rules live in core/music.
 let playing=false;const info=el('p','bell-info',root),sequence=el('div','bell-sequence',root),row=el('div','bell-row',root),controls=el('div','actions',root),status=el('p','bell-status',root);status.setAttribute('role','status');
 const buttons=BELLS.map((b,index)=>{const n=button('',()=>{
  if(playing||getState().music.bells.round>=3)return;
  services.audio.note(b.frequency);services.animate(n,[{filter:'brightness(1)'},{filter:'brightness(1.7)',transform:'rotate(6deg)'},{filter:'brightness(1)',transform:'rotate(0)'}],{duration:350,signal});
  const r=dispatch({type:'music.bellPress',index});if(r.message)notify(r.message);update();
  if(r.feedback==='round'){if(getState().music.bells.round===3)onDone();else status.textContent='Diese Runde ist bewahrt. Die nächste Folge wartet auf euch.';}
 },row,'music-bell');n.innerHTML=bellArt(b)+'<span>'+b.label+'</span><small>'+b.note+'</small>';n.setAttribute('aria-label',b.label+' · '+b.note);return n;});
 const clearMarks=()=>buttons.forEach(b=>b.classList.remove('lit'));
 const playback=()=>{
  const b=getState().music.bells;if(b.round>=3)return onDone();services.stop();dispatch({type:'music.bellRestart'});playing=true;update();status.textContent='Die Glocken spielen vor. Danach seid ihr dran.';
  services.audio.pattern(BELL_SEQUENCES[b.round].map(i=>[{track:'bell',frequency:BELLS[i].frequency,index:i}]),{stepMs:b.slow?1000:650,loops:1,signal,
   onStep:({events})=>{clearMarks();buttons[events[0].index].classList.add('lit');status.textContent='Vorspiel: '+BELLS[events[0].index].label;},
   onStop:()=>{playing=false;clearMarks();update();status.textContent='Vorspiel gestoppt. Startet neu oder spielt die Runde nach.';},
   onEnd:()=>{status.textContent='Jetzt ihr: spielt die Folge nach. Wiederholen ist jederzeit möglich.';},onStatus:message=>status.textContent=message});
 };
 const play=button('Folge vorspielen / wiederholen',playback,controls);button('Stoppen',()=>services.stop(),controls);
 const slow=button('Langsam vorspielen',()=>{services.stop();dispatch({type:'music.bellOptions',slow:!getState().music.bells.slow});update();},controls);
 button('Symbolfolge zeigen',()=>{dispatch({type:'music.bellOptions',help:1});update();},controls);
 button('Geführt nachspielen',()=>{dispatch({type:'music.bellOptions',help:2});update();},controls);
 button('Aktuelle Eingabe neu beginnen',()=>{services.stop();dispatch({type:'music.bellRestart'});update();},controls);
 function update(){
  const b=getState().music.bells,done=b.round===3;info.textContent=done?'Alle drei Glockenfolgen sind bewahrt.':'Runde '+(b.round+1)+' von 3 · '+b.input.length+' von '+BELL_SEQUENCES[b.round].length+' Tönen nachgespielt.';
  play.textContent=done?'Den Schlüssel ansehen':'Folge vorspielen / wiederholen';slow.setAttribute('aria-pressed',b.slow);slow.textContent=b.slow?'Langsames Tempo (1000 ms)':'Normales Tempo (650 ms)';
  buttons.forEach((n,i)=>{n.disabled=playing||done;n.classList.toggle('guided',!playing&&!done&&b.help===2&&BELL_SEQUENCES[b.round][b.input.length]===i);});
  sequence.replaceChildren();if(!done&&(b.help>=1||getState().settings.muted)){el('p','muted',sequence,'Sichtbare Folge: '+BELL_SEQUENCES[b.round].map(i=>BELLS[i].label).join(' – '));}
  if(!done&&b.help===2&&!playing)el('p','',sequence,'Als Nächstes: '+BELLS[BELL_SEQUENCES[b.round][b.input.length]].label);
 }
 update();return {destroy(){services.stop();}};
}
