import {freshChapter2,GUESTS,PROMPTS,C2_SCENES,prove,crosshair,shotTarget,WARDROBE_SOLUTION,WARDROBE_WRONG,emptyNuts,wardrobeSolved,wardrobeFull} from '../../data/chapter2.js';
const add=(a,x)=>{if(!a.includes(x))a.push(x);};
export function finishChapter2(s,id){
 if(s.solved.includes(id))return;
 if(id==='wardrobe'){add(s.flags,'clearingOpen');add(s.inventory,'crossbowToken');}
 if(id==='aim'){add(s.flags,'ballroomOpen');add(s.inventory,'invitation');}
 if(id==='investigation')add(s.flags,'guardianKnown');
 if(id==='fairytale'){add(s.seals.earned,'seal2');add(s.inventory,'seal2');add(s.clues,'seal2');s.chapter=3;s.nuts[2]='available';}
 add(s.solved,id);
}
export function chapter2Action(s,a,config={}){
 const c=s.chapter2,fail=message=>({ok:false,message});
 if(a.type==='nut2'){
  if(!s.solved.includes('safe'))return fail('Die zweite Nuss wartet auf das erste Siegel.');
  s.nuts[1]='open';return {ok:true};
 }
 if(a.type==='scene'&&C2_SCENES.includes(a.id)){
  if(s.nuts[1]!=='open')return fail('Öffnet zuerst die zweite Haselnuss.');
  if(a.id==='clearing'&&!s.flags.includes('clearingOpen'))return fail('Drei Gewänder öffnen den Weg zur Waldlichtung.');
  if(a.id==='ballroom'&&!s.flags.includes('ballroomOpen'))return fail('Für den Maskenball fehlt euch noch die Einladung.');
  s.scene=a.id;return {ok:true};
 }
 if(a.type==='hostChapter2'){
  // Caller first establishes chapter I with the same central reward path.
  s.nuts[1]='open';
  const stages=['wardrobe','aim','investigation','fairytale'];
  if(!stages.includes(a.id))return fail('Unbekannte Freigabe.');
  for(const id of stages){if(id==='wardrobe')c.wardrobe.nuts=structuredClone(WARDROBE_SOLUTION);if(id==='aim')c.aim.round=3;finishChapter2(s,id);if(id===a.id)break;}
  return {ok:true};
 }
 if(!a.type.startsWith('c2.'))return null;
 if(s.nuts[1]!=='open')return fail('Dieses Kapitel ist noch geschlossen.');
 switch(a.type){
 case 'c2.place':{
  // Move one garment (kind+value) into a nut (0-2) or back into the wardrobe (-1).
  // An occupant of the target place swaps to the garment's former nut, or returns to the wardrobe.
  if(![0,1,2].includes(a.kind)||![0,1,2].includes(a.value)||![-1,0,1,2].includes(a.nut))return fail('Ungültiges Kleidungsstück.');
  if(s.solved.includes('wardrobe'))return fail('Die drei Verwandlungen sind bereits geschehen.');
  const nuts=c.wardrobe.nuts,from=nuts.findIndex(n=>n[a.kind]===a.value);
  if(from===a.nut)break;
  if(from>=0)nuts[from][a.kind]=-1;
  if(a.nut>=0){const other=nuts[a.nut][a.kind];if(other>=0&&from>=0)nuts[from][a.kind]=other;nuts[a.nut][a.kind]=a.value;}
  break;}
 case 'c2.unpack':
  if(s.solved.includes('wardrobe'))return fail('Die drei Verwandlungen sind bereits geschehen.');
  c.wardrobe.nuts=emptyNuts();break;
 case 'c2.transform':{
  if(s.solved.includes('wardrobe'))break;
  if(!wardrobeFull(c.wardrobe.nuts))return fail('Legt zuerst alle neun Kleidungsstücke in die Nüsse.');
  if(!wardrobeSolved(c.wardrobe.nuts))return fail(WARDROBE_WRONG);
  finishChapter2(s,'wardrobe');break;}
 case 'c2.motion':
  if(!['normal','slow'].includes(a.value))return fail('Ungültige Bewegung.');
  c.aim.motion=a.value;break;
 case 'c2.shoot':{
  // time = phase of the automatic crosshair path; there is no free placement.
  if(!s.solved.includes('wardrobe'))return fail('Findet zuerst die drei Gewänder.');
  if(s.solved.includes('aim'))break;
  if(!Number.isFinite(a.time))return fail('Ungültiger Schuss.');
  const p=crosshair(c.aim.round,a.time,c.aim.hits);c.aim.marker={x:Math.max(0,Math.min(1000,p.x)),y:Math.max(0,Math.min(600,p.y))};
  const hit=shotTarget(c.aim,a.time);
  if(!hit){c.aim.misses++;break;}
  add(c.aim.hits,hit);
  if(c.aim.hits.length===(c.aim.round===2?3:1)){c.aim.round++;c.aim.hits=[];c.aim.misses=0;}
  if(c.aim.round===3)finishChapter2(s,'aim');break;}
 case 'c2.hear':
  if(!s.solved.includes('aim'))return fail('Die Einladung zum Ball fehlt noch.');
  if(!GUESTS.some(g=>g.id===a.guest)||!['wardrobe','terrace'].includes(a.topic))return fail('Unbekanntes Gespräch.');
  add(c.investigation.heard,a.guest+'.'+a.topic);break;
 case 'c2.find':
  if(!s.solved.includes('aim')||!['wardrobe','terrace'].includes(a.id))return fail('Diese Spur ist noch nicht erreichbar.');
  add(c.investigation.found,a.id);break;
 case 'c2.suspect':
  if(a.id!==''&&!GUESTS.some(g=>g.id===a.id))return fail('Unbekannter Gast.');c.investigation.suspect=a.id;break;
 case 'c2.evidence':
  if(!['wardrobe','terrace'].includes(a.topic)||(a.guest!==''&&!c.investigation.heard.includes(a.guest+'.'+a.topic)))return fail('Diesen Beleg habt ihr noch nicht gehört.');
  c.investigation.evidence[a.topic]=a.guest;break;
 case 'c2.prove':{
  const r=prove(c.investigation.suspect,c.investigation.evidence,c.investigation.heard,c.investigation.found);
  if(!r.ok)return r;finishChapter2(s,'investigation');break;}
 case 'c2.roll':
  if(!s.solved.includes('investigation'))return fail('Findet zuerst die Hüterin.');
  if(![0,1,2].includes(a.index)||!Number.isInteger(a.value)||a.value<0||a.value>=PROMPTS[a.index].length)return fail('Ungültiger Würfel.');
  if(c.creativity.values[a.index]!==null){if(c.creativity.rerolled[a.index])return fail('Diese Vorgabe wurde bereits neu gewürfelt.');c.creativity.rerolled[a.index]=true;}
  c.creativity.values[a.index]=a.value;break;
 case 'c2.chestWheel':
  if(!Number.isInteger(a.index)||a.index<0||a.index>3||![-1,1].includes(a.delta))return fail('Ungültige Walze.');
  c.chest[a.index]=(c.chest[a.index]+a.delta+10)%10;break;
 case 'c2.chestCheck':
  if(!s.solved.includes('investigation')||c.creativity.values.some(v=>v===null))return fail('Würfelt die Vorgaben und erzählt dem Gastgeber eure Geschichte.');
  if(c.chest.join('')!==(config.chestCode||'2412'))return fail('Die Truhe bleibt verschlossen. Prüft den Code auf dem Umschlag.');
  finishChapter2(s,'fairytale');break;
 default:return fail('Unbekannte Kapitelaktion.');
 }
 return {ok:true};
}
export {freshChapter2};
