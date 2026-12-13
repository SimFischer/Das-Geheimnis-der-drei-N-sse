import {CAROLS,MEMORY_CARDS,MEMORY_SONGS,ORGAN_CODE,BELL_SEQUENCES,TRACKS,freshMusic,assignmentCount,correctTracks,TARGET_MATRIX,initialMatrix} from '../../data/music.js';
export {freshMusic};
const add=(a,x)=>{if(!a.includes(x))a.push(x);};
const stages=['carols','memory','organ','bells','sequencer'];
export function musicAction(s,a){
 const fail=message=>({ok:false,message}),m=s.music;
 if(a.type==='scene'&&['church','machine'].includes(a.id)){
  if(!s.flags.includes(a.id==='church'?'churchOpen':'machineOpen'))return fail('Der passende Schlüssel fehlt noch.');s.scene=a.id;return {ok:true};
 }
 if(!a.type.startsWith('music.'))return null;
 if(!s.flags.includes('churchOpen'))return fail('Die Kirche ist noch verschlossen.');
 if(a.type==='music.host'){
  const end=stages.indexOf(a.id);if(end<0)return fail('Unbekannte Freigabe.');
  for(const id of stages.slice(0,end+1)){
   if(s.solved.includes(id))continue;
   if(id==='carols'){m.assignment=CAROLS.map(s=>s.id);musicAction(s,{type:'music.assignCheck'});}
   if(id==='memory'){if(!m.memory.order.length)m.memory.order=MEMORY_CARDS.map(c=>c.id);m.memory.found=MEMORY_SONGS.map((_,i)=>i);m.memory.revealed={melody:null,title:null};add(s.solved,'memory');}
   if(id==='organ'){m.organ=[...ORGAN_CODE];musicAction(s,{type:'music.organCheck'});}
   if(id==='bells'){m.bells.round=3;m.bells.input=[];add(s.solved,'bells');m.key='ready';}
   if(id==='sequencer'){musicAction(s,{type:'music.collect'});m.matrix=structuredClone(TARGET_MATRIX);musicAction(s,{type:'music.sequenceCheck'});}
  }return {ok:true};
 }
 if(a.type==='music.assign'){
  if(s.solved.includes('carols'))return fail('Die Notenblätter sind bereits geordnet.');
  if(!Number.isInteger(a.index)||a.index<0||a.index>4||!['',...CAROLS.map(s=>s.id)].includes(a.id))return fail('Unbekannte Zuordnung.');m.assignment[a.index]=a.id;
 }else if(a.type==='music.assignCheck'){
  const n=assignmentCount(m.assignment);if(n!==5)return fail(n+' von 5 Zuordnungen passen. Hört und vergleicht noch einmal.');add(s.solved,'carols');
 }else if(a.type.startsWith('music.memory')){
  if(!s.solved.includes('carols'))return fail('Ordnet zuerst die fünf Notenblätter.');
  const mem=m.memory;
  if(a.type==='music.memoryStart'){
   if(!mem.order.length){if(!permutation(a.order))return fail('Ungültige Kartenordnung.');mem.order=[...a.order];}
  }else if(a.type==='music.memoryHide'){
   if(mem.revealed.melody===null||mem.revealed.title===null)return fail('Deckt zuerst eine Karte jedes Typs auf.');mem.revealed={melody:null,title:null};
  }else if(a.type==='music.memoryFlip'){
   if(!mem.order.length)return fail('Öffnet zuerst den Kartentisch.');
   if(!Number.isInteger(a.id)||a.id<0||a.id>9)return fail('Unbekannte Karte.');
   const card=MEMORY_CARDS[a.id];if(mem.found.includes(card.song))return {ok:true};
   if(mem.revealed.melody!==null&&mem.revealed.title!==null)return fail('Deckt das falsche Paar erst wieder zu.');
   if(mem.revealed[card.kind]!==null)return fail('Wählt jetzt eine Karte des anderen Typs.');
   mem.revealed[card.kind]=a.id;
   const {melody,title}=mem.revealed;
   if(melody!==null&&title!==null&&MEMORY_CARDS[melody].song===MEMORY_CARDS[title].song){add(mem.found,card.song);mem.revealed={melody:null,title:null};if(mem.found.length===5)add(s.solved,'memory');}
  }else return fail('Unbekannte Kartenaktion.');
 }else if(a.type.startsWith('music.organ')){
  if(!s.solved.includes('carols')||!s.solved.includes('memory'))return fail('Beide musikalischen Arbeiten müssen vollendet sein.');
  if(a.type==='music.organWheel'){
   if(!Number.isInteger(a.index)||a.index<0||a.index>4||![-1,1].includes(a.delta))return fail('Ungültige Walze.');if(!s.solved.includes('organ'))m.organ[a.index]=(m.organ[a.index]+a.delta+10)%10;
  }else if(a.type==='music.organCheck'){
   if(!m.organ.every((v,i)=>v===ORGAN_CODE[i]))return fail('Das Turmschloss bleibt zu. Vergleicht die Leiste mit euren Notizen.');add(s.solved,'organ');
  }else return fail('Unbekannte Orgelaktion.');
 }else if(a.type.startsWith('music.bell')){
  if(!s.solved.includes('organ'))return fail('Das Turmschloss schützt noch die Glocken.');
  const b=m.bells;
  if(a.type==='music.bellOptions'){if(typeof a.slow==='boolean')b.slow=a.slow;if([0,1,2].includes(a.help))b.help=a.help;}
  else if(a.type==='music.bellRestart')b.input=[];
  else if(a.type==='music.bellPress'){
   if(!Number.isInteger(a.index)||a.index<0||a.index>4)return fail('Unbekannte Glocke.');if(b.round===3)return {ok:true};
   // Adapted from bonus-echo.js (Escape-Room-10-Gebote 1f7d36a):
   // pos/round checkpoints; explicit sequence[pos] replaces the old prefix i===pos.
   if(a.index!==BELL_SEQUENCES[b.round][b.input.length]){b.input=[];return {ok:true,feedback:'retry',message:'Diese Glocke gehört gerade an eine andere Stelle. Beginnt diese Runde in Ruhe neu.'};}
   b.input.push(a.index);if(b.input.length===BELL_SEQUENCES[b.round].length){b.round++;b.input=[];if(b.round===3){add(s.solved,'bells');m.key='ready';}return {ok:true,feedback:'round'};}
  }else return fail('Unbekannte Glockenaktion.');
 }else if(a.type==='music.collect'){
  if(!s.solved.includes('bells')||m.key==='locked')return fail('Gebt zuerst allen Glocken ihre Melodie zurück.');m.key='collected';add(s.inventory,'machineKey');add(s.flags,'machineOpen');
 }else if(a.type==='music.toggle'||a.type==='music.sequenceCheck'){
  if(!s.flags.includes('machineOpen'))return fail('Das Maschinenhaus ist noch verschlossen.');
  if(a.type==='music.toggle'){
   if(!Number.isInteger(a.row)||a.row<0||a.row>3||!Number.isInteger(a.step)||a.step<0||a.step>7)return fail('Unbekannter Kontakt.');
   if(s.solved.includes('sequencer'))return fail('Die Maschine hat ihren Rhythmus wiedergefunden.');
   if(TRACKS[a.row].fixed.includes(a.step+1))return fail('Dieser Kontakt ist bereits repariert.');m.matrix[a.row][a.step]=!m.matrix[a.row][a.step];
  }else{
   const n=correctTracks(m.matrix);if(n!==4)return fail(n+' von 4 Spuren passen. Vergleicht die Stimmen einzeln.');add(s.solved,'sequencer');add(s.flags,'cooperationOpen');
  }
 }else return fail('Unbekannte Musikaktion.');
 return {ok:true};
}
const permutation=a=>Array.isArray(a)&&a.length===10&&new Set(a).size===10&&a.every(v=>Number.isInteger(v)&&v>=0&&v<10);
export function validMusic(s){
 const m=s.music;if(!m||!Array.isArray(m.assignment)||m.assignment.length!==5||!m.assignment.every(x=>['',...CAROLS.map(s=>s.id)].includes(x)))return false;
 const mem=m.memory;if(!mem||!(Array.isArray(mem.order)&&mem.order.length===0||permutation(mem.order))||!Array.isArray(mem.found)||new Set(mem.found).size!==mem.found.length||mem.found.some(i=>!Number.isInteger(i)||i<0||i>4))return false;
 if(!mem.revealed||!['melody','title'].every(kind=>mem.revealed[kind]===null||(Number.isInteger(mem.revealed[kind])&&MEMORY_CARDS[mem.revealed[kind]]?.kind===kind&&!mem.found.includes(MEMORY_CARDS[mem.revealed[kind]].song))))return false;
 if((mem.found.length||Object.values(mem.revealed).some(v=>v!==null))&&!permutation(mem.order))return false;
 if(mem.revealed.melody!==null&&mem.revealed.title!==null&&MEMORY_CARDS[mem.revealed.melody].song===MEMORY_CARDS[mem.revealed.title].song)return false;
 if(!Array.isArray(m.organ)||m.organ.length!==5||!m.organ.every(v=>Number.isInteger(v)&&v>=0&&v<10))return false;
 const b=m.bells;if(!b||!Number.isInteger(b.round)||b.round<0||b.round>3||typeof b.slow!=='boolean'||![0,1,2].includes(b.help)||!Array.isArray(b.input)||b.input.length>=(BELL_SEQUENCES[b.round]?.length||1)||!b.input.every((v,i)=>v===BELL_SEQUENCES[b.round]?.[i]))return false;
 if(!['locked','ready','collected'].includes(m.key)||!Array.isArray(m.matrix)||m.matrix.length!==4||!m.matrix.every((row,i)=>Array.isArray(row)&&row.length===8&&row.every(v=>typeof v==='boolean')&&TRACKS[i].fixed.every(n=>row[n-1])))return false;
 const done=id=>s.solved.includes(id);
 if(mem.order.length&&!done('carols')||m.organ.some(v=>v!==0)&&!done('memory')||(b.round||b.input.length||b.slow||b.help)&&!done('organ'))return false;
 const initial=initialMatrix();if(m.matrix.some((row,i)=>row.some((v,j)=>v!==initial[i][j]))&&!s.flags.includes('machineOpen'))return false;
 for(let i=1;i<stages.length;i++)if(done(stages[i])&&!done(stages[i-1]))return false;
 if(done('carols')&&assignmentCount(m.assignment)!==5||done('memory')!==(mem.found.length===5)||done('organ')&&!m.organ.every((v,i)=>v===ORGAN_CODE[i])||done('bells')!==(b.round===3)||done('sequencer')&&correctTracks(m.matrix)!==4)return false;
 if((done('carols')||mem.order.length||m.assignment.some(Boolean))&&!s.flags.includes('churchOpen'))return false;
 if(s.scene==='church'&&!s.flags.includes('churchOpen')||s.scene==='machine'&&!s.flags.includes('machineOpen'))return false;
 return (m.key!=='locked')===done('bells')&&(m.key==='collected')===s.flags.includes('machineOpen')&&(m.key==='collected')===s.inventory.includes('machineKey')&&done('sequencer')===s.flags.includes('cooperationOpen');
}
