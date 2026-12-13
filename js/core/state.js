import {SAFE, MESSAGE} from '../../data/game.js';
import {chapter2Action,freshChapter2} from './chapter2.js';
import {workshopAction,freshVillage,freshWorkshop} from './workshop.js';
import {musicAction,freshMusic} from './music.js';
import {machineAction,freshMachine} from './machine.js';
import {finaleAction,freshFinale} from './finale.js';
export const VERSION = 4;
export const freshBalance = () => ({places:Array(9).fill('tray'),history:[],attempt:1});
export const fresh = () => ({scene:'exterior',chapter:0,flags:[],solved:[],inventory:[],clues:[],nuts:['closed','locked','locked'],seals:{earned:[],inserted:[]},balance:freshBalance(),cipher:{mapping:{},text:''},lock:[...SAFE.initial],hints:{},journal:[],settings:{muted:true,volume:0.35,reducedMotion:false},finale:freshFinale(),chapter2:freshChapter2(),village:freshVillage(),workshop:freshWorkshop(),music:freshMusic(),machine:freshMachine()});
// Adapted from Spurenleser js/state.js and js/engine.js, commit 292d668:
// requiresAll/requiresAny/excludes and idempotent collection effects.
export function meets(s,c={}) {
 const known=new Set([...s.flags,...s.solved,...s.inventory,...s.clues]);
 return (c.requiresAll||[]).every(id=>known.has(id))&&(!(c.requiresAny?.length)||c.requiresAny.some(id=>known.has(id)))&&!(c.excludes||[]).some(id=>known.has(id));
}
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
export function normalize(text){return text.toUpperCase().replace(/Ä/g,'AE').replace(/Ö/g,'OE').replace(/Ü/g,'UE').replace(/ß/g,'SS').replace(/[^A-Z]/g,'');}
export function compare(left,right,light=8){const mass=a=>a.reduce((n,id)=>n+(id===light?9:10),0);return Math.sign(mass(left)-mass(right));}
export function complete(s,id){
 if(s.solved.includes(id))return;
 if(id==='balance'){add(s.inventory,'starCoin');add(s.clues,'coin');}
 if(id==='cipher'){add(s.clues,'message');}
 if(id==='safe'){add(s.seals.earned,'seal1');add(s.inventory,'seal1');add(s.clues,'seal');s.chapter=2;s.nuts[1]='available';}
 add(s.solved,id);
}
export function transition(current,a,config={}){
 const s=structuredClone(current);
 const fail=message=>({state:current,ok:false,message});
 const fin=finaleAction(s,a);
 if(fin)return fin.ok?{...fin,state:s}:fail(fin.message);
 const machine=machineAction(s,a);
 if(machine)return machine.ok?{...machine,state:s}:fail(machine.message);
 const music=musicAction(s,a);
 if(music)return music.ok?{...music,state:s}:fail(music.message);
 const workshop=workshopAction(s,a);
 if(workshop)return workshop.ok?{state:s,ok:true}:fail(workshop.message);
 if(a.type==='hostChapter2'){
  const first=transition(s,{type:'hostComplete',id:'safe'},config);
  if(!first.ok)return first;
  const r=chapter2Action(first.state,a,config);
  return r.ok?{state:first.state,ok:true}:fail(r.message);
 }
 const chapter2=chapter2Action(s,a,config);
 if(chapter2)return chapter2.ok?{state:s,ok:true}:fail(chapter2.message);
 switch(a.type){
 case 'scene':
  if(!['exterior','hall','study'].includes(a.id))return fail('Unbekannter Raum.');
  if(a.id==='study'&&!s.flags.includes('studyOpen'))return fail('Die Tür ist verschlossen. Wendet den Schlüssel aus der Tasche an.');
  s.scene=a.id;break;
 case 'letter':add(s.flags,'letterRead');add(s.clues,'letter');break;
 case 'nut':
  if(!s.flags.includes('letterRead'))return fail('Lest zuerst den Brief.');
  s.nuts[0]='open';add(s.inventory,'studyKey');break;
 case 'use':
  if(!s.inventory.includes(a.item))return fail('Dieser Gegenstand ist nicht in eurer Tasche.');
  if(a.item==='studyKey'&&a.target==='studyDoor'){add(s.flags,'studyOpen');s.chapter=Math.max(s.chapter,1);}
  else if(a.item==='starCoin'&&a.target==='drawer'){add(s.flags,'drawerOpen');s.inventory=s.inventory.filter(id=>id!=='starCoin');}
  else return fail('Das passt hier noch nicht.');
  break;
 case 'move':
  if(s.solved.includes('balance'))return fail('Die falsche Münze ist schon gefunden.');
  if(!Number.isInteger(a.coin)||a.coin<1||a.coin>9||!['tray','left','right'].includes(a.zone))return fail('Ungültige Ablage.');
  s.balance.places[a.coin-1]=a.zone;break;
 case 'weigh':{
  if(s.solved.includes('balance'))return fail('Die Waage hat ihr Geheimnis preisgegeben.');
  const b=s.balance;if(b.history.length>=2)return fail('Zwei Wägungen sind verbraucht. Wählt eine Münze oder beginnt diesen Versuch neu.');
  const ids=zone=>b.places.flatMap((p,i)=>p===zone?[i+1]:[]);
  const left=ids('left'),right=ids('right');
  if(!left.length||left.length!==right.length)return fail('Legt gleich viele Münzen auf beide Schalen, mindestens eine pro Seite.');
  const record={left,right,result:compare(left,right),attempt:b.attempt};
  b.history.push(record);s.journal.push(record);b.places.fill('tray');break;}
 case 'guess':
  if(!s.balance.history.length)return fail('Wiegt zuerst mindestens einmal.');
  if(a.coin!==8)return fail('Diese Münze hat das richtige Gewicht. Die Waage steht euch für einen neuen Versuch bereit.');
  complete(s,'balance');break;
 case 'restartBalance':
  if(s.solved.includes('balance'))return fail('Das Rätsel bleibt gelöst.');
  s.balance={...freshBalance(),attempt:s.balance.attempt+1};break;
 case 'mapping':
  if(!/^[A-Z]$/.test(a.glyph)||!/^([A-Z]|)$/.test(a.value))return fail('Ungültiger Buchstabe.');
  s.cipher.mapping[a.glyph]=a.value;break;
 case 'cipherText':s.cipher.text=String(a.value).slice(0,200);break;
 case 'cipherCheck':{
  if(!s.flags.includes('drawerOpen'))return fail('Die Botschaft liegt noch in der Schublade.');
  const mapped=[...MESSAGE].map(c=>c===' '?' ':s.cipher.mapping[c]||'_').join('');
  if(normalize(a.mode==='full'?s.cipher.text:mapped)!==normalize(MESSAGE))return fail('Die Botschaft ist noch nicht ganz richtig. Vergleicht die Zeichen mit dem Alphabet.');
  complete(s,'cipher');break;}
 case 'wheel':
  if(!Number.isInteger(a.index)||a.index<0||a.index>3||![-1,1].includes(a.delta))return fail('Ungültige Walze.');
  s.lock[a.index]=(s.lock[a.index]+a.delta+4)%4;break;
 case 'safeCheck':
  if(!s.solved.includes('cipher'))return fail('Findet zuerst heraus, wohin die geheime Botschaft führt.');
  if(!s.lock.every((v,i)=>SAFE.options[i][v].id===SAFE.answer[i]))return fail('Der Griff gibt noch nicht nach. Prüft eure Reihenfolge.');
  complete(s,'safe');break;
 case 'insert':
  if(!s.seals.earned.includes(a.id))return fail('Dieses Siegel fehlt noch.');
  add(s.seals.inserted,a.id);s.inventory=s.inventory.filter(id=>id!==a.id);break;
 case 'hint':s.hints[a.id]=Math.min(3,(s.hints[a.id]||0)+1);break;
 case 'settings':
  s.settings={muted:!!a.value.muted,volume:Math.min(1,Math.max(0,Number(a.value.volume)||0)),reducedMotion:!!a.value.reducedMotion};break;
 case 'hostComplete':
  if(!['prologue','balance','cipher','safe'].includes(a.id))return fail('Unbekannte Freigabe.');
  add(s.flags,'letterRead');add(s.clues,'letter');s.nuts[0]='open';add(s.flags,'studyOpen');s.chapter=Math.max(1,s.chapter);add(s.inventory,'studyKey');
  if(a.id!=='prologue')complete(s,'balance');
  if(['cipher','safe'].includes(a.id)){add(s.flags,'drawerOpen');s.inventory=s.inventory.filter(id=>id!=='starCoin');complete(s,'cipher');}
  if(a.id==='safe')complete(s,'safe');break;
 default:return fail('Unbekannte Aktion.');
 }
 return {state:s,ok:true};
}
