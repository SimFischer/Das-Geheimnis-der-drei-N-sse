import {CAROLS,ORGAN_SYMBOLS,ORGAN_LOCK,BELLS,TRACKS,TARGET_MATRIX,MUSIC_CREDIT,CHURCH_LETTER,MACHINE_LETTER,BELL_SEQUENCES} from '../../data/music.js';
import {mountCarols,mountMemory,mountBells} from '../mechanics/church-music.js';
import {mountSequencer} from '../mechanics/sequencer.js';
import {mount as mountLock} from '../mechanics/lock.js';
import {musicSymbol,bellArt} from './music-art.js';
import {button,notify,openDialog} from './dom.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {decorateMaterials} from './materials.js';
export function createMusicChapter({getState,dispatch,scene,render,mechanic,services,setContext,paragraph}){
 function carols(){setContext('carols');mechanic('Die vertrauten Weihnachtsweisen',mountCarols,{onDone:reveal=>{
  render();if(!reveal)return memory();
  openDialog('Die Noten geben ihre Ziffern frei',root=>{
   pairs(root);paragraph(root,'Die fünf Zeichen leuchten auf. Eure Symbol-Ziffern-Paare sind jetzt im Notizbuch bewahrt.');button('Zum musikalischen Memory',memory,root,'primary');const c=new AbortController();
   services.animate(root.querySelector('.music-pairs'),[{opacity:0,filter:'brightness(1.7)'},{opacity:1,filter:'brightness(1)'}],{duration:900,signal:c.signal});return ()=>c.abort();
  });
 }});}
 function memory(){
  if(!getState().solved.includes('carols'))return notify('Ordnet zuerst die fünf Notenblätter an der Orgel.');
  setContext('memory');mechanic('Das musikalische Memory',mountMemory,{onDone:organ});
 }
 function organ(){
  setContext('organ');if(!getState().solved.includes('memory'))return notify('Die geschnitzte Leiste wartet, bis alle fünf Paare gefunden sind.');
  if(getState().solved.includes('organ'))return bells();
  mechanic('Das Geheimnis der Orgel',mountLock,{definition:ORGAN_LOCK,getValues:()=>getState().music.organ,onChange:(index,delta)=>dispatch({type:'music.organWheel',index,delta}),onTry:()=>{if(dispatch({type:'music.organCheck'}).ok){render();bells();}}});
  const body=document.querySelector('#dialog-body'),strip=document.createElement('div');strip.className='organ-strip';
  for(const id of ORGAN_SYMBOLS){const song=CAROLS.find(s=>s.symbol===id),part=document.createElement('span');part.innerHTML=musicSymbol(id);part.append(document.createTextNode(song.symbolLabel));strip.append(part);}
  body.prepend(strip);decorateMaterials(body);paragraph(body,'Die geschnitzte Leiste zeigt die Reihenfolge. Eure gefundenen Symbol-Ziffern-Paare stehen im Notizbuch.');
  button('Gefundene Ziffern ansehen',()=>openDialog('Die Notenblatt-Ziffern',root=>{pairs(root);button('Zurück zum Turmschloss',organ,root);}),body);
 }
 function bells(){
  if(!getState().solved.includes('organ'))return notify('Öffnet zuerst das Turmschloss mit der geschnitzten Symbolleiste.');
  if(getState().solved.includes('bells'))return bellReward(false);
  setContext('bells');mechanic('Die vergessenen Glocken',mountBells,{onDone:()=>bellReward(true)});
 }
 function bellReward(animate){
  render();mechanic('Die Kirche findet ihre Stimme wieder',({root,signal})=>{
   const visual=document.createElement('div');visual.className='church-celebration';visual.innerHTML=BELLS.map(b=>'<div>'+bellArt(b)+'</div>').join('');root.append(visual);
   paragraph(root,'Die Glocken schwingen. Warmes Licht fällt durch die Kirchenfenster. Zwischen den goldenen Klängen erscheint der Schlüssel zum Maschinenhaus.');
   const key=document.createElement('div');key.className='music-key';key.innerHTML=AVAILABLE_ASSETS.includes('assets/objects/schluessel.png')?'<img src="assets/objects/schluessel.png" alt="Schlüssel zum Maschinenhaus">':musicSymbol('key');key.setAttribute('aria-label','Schlüssel zum Maschinenhaus');root.append(key);
   button(getState().music.key==='collected'?'Zum Maschinenhaus':'Schlüssel aufnehmen und ins Dorf',()=>{const collected=getState().music.key==='collected';if(dispatch({type:'music.collect'}).ok)scene(collected?'machine':'village');},root,'primary');
   button('Glockenklang wiederholen',()=>chime(signal),root);
   if(animate){services.animate(visual,[{opacity:.3,filter:'brightness(.7)'},{opacity:1,filter:'brightness(1.4)'},{opacity:1,filter:'brightness(1)'}],{signal,duration:1500});chime(signal);}
   return {destroy(){services.stop();}};
  });
 }
 function chime(signal){services.audio.pattern([0,2,3,4,3].map(i=>[{track:'bell',frequency:BELLS[i].frequency}]),{stepMs:220,loops:1,signal});}
 function sequencer(){
  setContext('sequencer');if(!getState().flags.includes('machineOpen'))return notify('Der Schlüssel zum Maschinenhaus fehlt noch.');
  mechanic('Die elektronische Musikmaschine',mountSequencer,{onDone:()=>trainReward(true)});
 }
 function trainReward(animate){
  render();mechanic('Die Mensch-Maschine erwacht',({root,signal})=>{
   root.innerHTML='<div class="train-stage"><div class="train-rails"></div><img class="model-train" src="assets/objects/modellzug.png" alt="Modellzug"></div><div class="control-lamps" aria-label="Vier leuchtende rote Kontrolllampen"><i></i><i></i><i></i><i></i></div><p class="cooperation-sign">BEDIENUNG NUR ZU ZWEIT</p>';
   paragraph(root,'Der Modellzug setzt sich in Bewegung. Vier Kontrolllampen erwachen. Die Kooperationsmaschine ist nun zugänglich. Das Schild weist euch den Weg zur gemeinsamen Prüfung.');
   const play=()=>services.audio.pattern(Array.from({length:8},(_,step)=>TRACKS.flatMap((t,row)=>TARGET_MATRIX[row][step]?[{track:t.id,frequency:t.frequency}]:[])),{stepMs:500,loops:2,signal});
   button('Den reparierten Rhythmus spielen',play,root);button('Zur Kooperationsmaschine',cooperation,root,'primary');
   credit(root);const train=root.querySelector('.model-train');if(animate){services.animate(train,[{transform:'translateX(-20%)'},{transform:'translateX(65%)'}],{duration:2800,signal}).then(()=>{if(!signal.aborted)train.style.transform='translateX(65%)';});play();}else train.style.transform='translateX(65%)';
   return {destroy(){services.stop();}};
  });
 }
 function cooperation(){if(!getState().flags.includes('cooperationOpen'))return notify('Findet zuerst den Rhythmus der vier Stimmen.');openDialog('BEDIENUNG NUR ZU ZWEIT',root=>{paragraph(root,'Die Kooperationsmaschine ist bereit für euch beide. Die gemeinsame Prüfung ist in dieser Spielversion noch nicht verfügbar.');button('Im Maschinenhaus bleiben',()=>scene('machine'),root);credit(root);});}
 function pairs(root){const list=document.createElement('div');list.className='music-pairs';for(const song of CAROLS){const p=document.createElement('p');p.innerHTML=musicSymbol(song.symbol);p.append(document.createTextNode(song.symbolLabel+' = '+song.digit+' · '+song.title));list.append(p);}root.append(list);}
 function credit(root){const p=paragraph(root,MUSIC_CREDIT);p.classList.add('muted');const a=document.createElement('a');a.href='https://hymnkey.com/de';a.target='_blank';a.rel='noopener';a.textContent='HymnKey';root.append(a);}
 return {
  activate(id){
   if(id==='churchOrgan'){
    setContext(getState().solved.includes('memory')?'organ':'carols');
    openDialog('Ein Brief auf der Orgel',root=>{paragraph(root,CHURCH_LETTER);button('Die Notenblätter',carols,root,'primary');button('Das musikalische Memory',memory,root);button('Geschnitzte Leiste und Turmschloss',organ,root);});return true;
   }
   if(id==='musicMemory'){memory();return true;}if(id==='churchBells'){bells();return true;}
   if(id==='sequencer'){
    setContext('sequencer');openDialog('Ein Zettel im Maschinenhaus',root=>{paragraph(root,MACHINE_LETTER);button('Das Musikpult bedienen',sequencer,root,'primary');if(getState().solved.includes('sequencer'))button('Modellzug und Freischaltung ansehen',()=>trainReward(false),root);});return true;
   }
   if(id==='cooperation'){cooperation();return true;}return false;
  },
  journal(root){
   if(getState().solved.includes('carols')){const h=document.createElement('h3');h.textContent='Die Notenblatt-Ziffern';root.append(h);pairs(root);}
   if(getState().solved.includes('memory'))paragraph(root,'Geschnitzte Symbolleiste: Tor – Krone – Rose – Mond – Glocke.');
   if(getState().music.bells.round)paragraph(root,'Glocken: '+getState().music.bells.round+' von 3 Folgen bewahrt.');
   if(getState().flags.includes('machineOpen'))paragraph(root,'Der Glockenschlüssel öffnet das Maschinenhaus.');
   if(getState().flags.includes('cooperationOpen'))paragraph(root,'Vier Stimmen im Einklang. BEDIENUNG NUR ZU ZWEIT – die Kooperationsmaschine ist bereit.');
  },
  host(root){paragraph(root,'Kirche: Mond 4, Glocke 7, Krone 2, Rose 9, Tor 5. Symbolleiste ergibt 52947. Sequencer ergänzen: Bass 5; Schlagzeug 3; Synth 4 und 6; Glockenspiel 8.');for(const [id,title] of [['carols','Notenblätter zuordnen'],['memory','Memory freigeben'],['organ','Turmschloss öffnen'],['bells','Glockenfreigabe / Schlüssel bereitstellen'],['sequencer','Sequencer freigeben']])button(title,()=>{if(dispatch({type:'music.host',id}).ok){render();notify('Musikstation freigegeben.');}},root);},credit
 };
}
