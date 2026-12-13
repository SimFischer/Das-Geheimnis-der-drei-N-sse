// Finale state: started (gift sequence begun), revealed (frame indices in reveal order), completed (voucher unlocked).
// Every step is saved before its animation, so an interrupted sequence never loses the gift.
const SEALS=['seal1','seal2','seal3'];
export const freshFinale=()=>({completed:false,started:false,revealed:[]});
export function finaleAction(s,a){
 if(!a.type.startsWith('finale.'))return null;
 const f=s.finale,fail=message=>({ok:false,message});
 if(!SEALS.every(id=>s.seals.inserted.includes(id)))return fail('Setzt zuerst alle drei Siegel in die Weihnachtskiste ein.');
 switch(a.type){
 case 'finale.start':f.started=true;return {ok:true};
 case 'finale.reveal':
  if(!f.started)return fail('Öffnet zuerst die Weihnachtskiste.');
  if(![0,1,2].includes(a.index))return fail('Unbekannter Bilderrahmen.');
  if(!f.revealed.includes(a.index))f.revealed.push(a.index);
  if(f.revealed.length===3)f.completed=true;
  return {ok:true};
 case 'finale.complete':
  if(!f.started)return fail('Öffnet zuerst die Weihnachtskiste.');
  for(const i of [0,1,2])if(!f.revealed.includes(i))f.revealed.push(i);
  f.completed=true;return {ok:true};
 default:return fail('Unbekannter Schritt des Finales.');
 }
}
export function validFinale(s){
 const f=s.finale;
 if(!f||typeof f.completed!=='boolean'||typeof f.started!=='boolean'||!Array.isArray(f.revealed))return false;
 if(new Set(f.revealed).size!==f.revealed.length||f.revealed.some(i=>![0,1,2].includes(i)))return false;
 if(f.started&&!SEALS.every(id=>s.seals.inserted.includes(id)))return false;
 if(f.revealed.length&&!f.started)return false;
 return f.completed===(f.started&&f.revealed.length===3);
}
