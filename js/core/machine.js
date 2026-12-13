import {START,SOLUTION,MEMORY_KEYS,freshMachine} from '../../data/machine.js';
export {freshMachine};
const add=(a,x)=>{if(!a.includes(x))a.push(x);};
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const SHAPE_IDS=MEMORY_KEYS.map(k=>k.shape);
// Wrong attempts return ok:true with correct:false: the input is cleared (signs, memory) or kept (stamps), never locked.
export function machineAction(s,a){
 if(!a.type.startsWith('mm.'))return null;
 const fail=message=>({ok:false,message}),m=s.machine,done=id=>m.solved.includes(id);
 if(!s.flags.includes('cooperationOpen'))return fail('Die Mensch-Maschine schläft noch.');
 const late=['stamps','memory'];
 switch(a.type){
 case 'mm.cut':
  if(done('cables'))return fail('Diese Sicherung ist bereits entriegelt.');
  if(!Number.isInteger(a.index)||a.index<0||a.index>=START.cables.colors.length)return fail('Unbekanntes Kabel.');
  if(a.index!==SOLUTION.cable)return {ok:true,correct:false,message:'Die Sicherung hält. Die Verbindung bleibt bestehen.'};
  m.cut=a.index;add(m.solved,'cables');return {ok:true,correct:true};
 case 'mm.sign':
  if(done('signs'))return fail('Diese Sicherung ist bereits entriegelt.');
  if(!START.signs.includes(a.id)||m.signs.length>=4)return fail('Unbekanntes Zeichen.');
  m.signs.push(a.id);
  if(m.signs.length<4)return {ok:true};
  if(same(m.signs,SOLUTION.signs)){m.signs=[];add(m.solved,'signs');return {ok:true,correct:true};}
  m.signs=[];return {ok:true,correct:false,message:'Die Zeichen erlöschen. Gebt die Folge erneut ein.'};
 case 'mm.swap':
  if(!done('cables')||!done('signs'))return fail('Zuerst beide Sicherungen der ersten Runde entriegeln.');
  m.swapped=true;return {ok:true};
 case 'mm.reel':
  if(!m.swapped)return fail('Tauscht zuerst die Rollen.');
  if(done('stamps'))return fail('Diese Sicherung ist bereits entriegelt.');
  if(![0,1,2].includes(a.index)||![-1,1].includes(a.delta))return fail('Unbekannte Walze.');
  m.stamps[a.index]=(m.stamps[a.index]+a.delta+10)%10;return {ok:true};
 case 'mm.stampCheck':
  if(!m.swapped)return fail('Tauscht zuerst die Rollen.');
  if(done('stamps'))return {ok:true,correct:true};
  if(!same(m.stamps,SOLUTION.stamps))return {ok:true,correct:false,message:'Das Schloss bleibt geschlossen. Vergleicht die Motive erneut.'};
  add(m.solved,'stamps');return {ok:true,correct:true};
 case 'mm.memory':
  if(!m.swapped)return fail('Tauscht zuerst die Rollen.');
  if(done('memory'))return fail('Diese Sicherung ist bereits entriegelt.');
  if(!SHAPE_IDS.includes(a.id)||m.memory.length>=4)return fail('Unbekannte Taste.');
  m.memory.push(a.id);
  if(m.memory.length<4)return {ok:true};
  if(same(m.memory,SOLUTION.memory)){m.memory=[];add(m.solved,'memory');return {ok:true,correct:true};}
  m.memory=[];return {ok:true,correct:false,message:'Das Gedächtnis summt und leert sich. Übersetzt die Folge erneut.'};
 case 'mm.activate':
  if(!['cables','signs',...late].every(done))return fail('Noch leuchten nicht alle vier Kontrolllampen grün.');
  // Saved before the animation; repeating never creates a second seal.
  if(!m.activated){m.activated=true;add(s.solved,'machine');add(s.seals.earned,'seal3');add(s.inventory,'seal3');}
  return {ok:true};
 default:return fail('Unbekannte Maschinenaktion.');
 }
}
export function validMachine(s){
 const m=s.machine;
 if(!m||!Number.isInteger(m.cut)||!Array.isArray(m.signs)||!Array.isArray(m.stamps)||!Array.isArray(m.memory)||!Array.isArray(m.solved)||typeof m.swapped!=='boolean'||typeof m.activated!=='boolean')return false;
 const ids=['cables','signs','stamps','memory'],done=id=>m.solved.includes(id);
 if(new Set(m.solved).size!==m.solved.length||m.solved.some(id=>!ids.includes(id)))return false;
 if(m.signs.length>3||!m.signs.every(x=>START.signs.includes(x))||m.memory.length>3||!m.memory.every(x=>SHAPE_IDS.includes(x)))return false;
 if(m.stamps.length!==3||!m.stamps.every(v=>Number.isInteger(v)&&v>=0&&v<10))return false;
 if(done('cables')!==(m.cut===SOLUTION.cable)||m.cut!==-1&&m.cut!==SOLUTION.cable)return false;
 if(done('signs')&&m.signs.length||done('memory')&&m.memory.length||done('stamps')&&!same(m.stamps,SOLUTION.stamps))return false;
 if(m.swapped&&!(done('cables')&&done('signs'))||!m.swapped&&(done('stamps')||done('memory')||m.memory.length||m.stamps.some(Boolean)))return false;
 if(m.activated!==ids.every(done)&&m.activated)return false;
 if(m.activated!==s.solved.includes('machine')||m.activated!==s.seals.earned.includes('seal3'))return false;
 if(s.inventory.includes('seal3')!==(s.seals.earned.includes('seal3')&&!s.seals.inserted.includes('seal3')))return false;
 if((m.solved.length||m.signs.length||m.activated)&&!s.flags.includes('cooperationOpen'))return false;
 return true;
}
