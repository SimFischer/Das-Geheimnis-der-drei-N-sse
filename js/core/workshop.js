import {freshWorkshop,blankDocument,TASKS,WREATH,STENCIL_SOLUTION} from '../../data/workshop.js';
import {cardCorrect,layersCorrect,wreathMatch,validDocument} from '../mechanics/paper-rules.js';
import {free} from './navigation.js';
import {VILLAGE} from '../../data/village.js';
const add=(a,x)=>{if(!a.includes(x))a.push(x);};
export const freshVillage=()=>({position:{...VILLAGE.start}});
export {freshWorkshop};
export function workshopAction(s,a){
 const fail=message=>({ok:false,message});
 if(a.type==='nut3'){
  if(!s.seals.earned.includes('seal2'))return fail('Die dritte Nuss wartet auf das zweite Siegel.');
  s.nuts[2]='open';return {ok:true};
 }
 if(a.type==='scene'&&['village','workshop'].includes(a.id)){
  if(s.nuts[2]!=='open')return fail('Öffnet zuerst die dritte Haselnuss.');s.scene=a.id;return {ok:true};
 }
 if(!a.type.startsWith('w.')&&a.type!=='village.position')return null;
 if(s.nuts[2]!=='open')return fail('Das Winterdorf ist noch verschlossen.');
 if(a.type==='village.position'){if(!free(a.position))return fail('Dort steht ein Hindernis.');s.village.position={x:a.position.x,y:a.position.y};return {ok:true};}
 const w=s.workshop,task=a.task||w.task;
 if(!Object.hasOwn(TASKS,task))return fail('Unbekannte Arbeit.');
 const order=Object.keys(TASKS),idx=order.indexOf(task);
 if(idx>0&&!w.done.includes(order[idx-1]))return fail('Vollendet zuerst die vorige Arbeit im Musterbuch.');
 if(a.type==='w.task'){w.task=task;return {ok:true};}
 if(a.type==='w.collect'){
  if(w.reward==='locked')return fail('Vollendet zuerst eure Karte.');
  w.reward='collected';add(s.inventory,'paperKey');add(s.flags,'churchOpen');return {ok:true};
 }
 if(w.done.includes(task))return fail('Diese Arbeit ist bereits im Musterbuch bewahrt.');
 const h=w.documents[task];
 const commit=d=>{h.past.push(h.present);if(h.past.length>25)h.past.shift();h.present=d;h.future=[];};
 switch(a.type){
 case 'w.edit':if(!validDocument(a.document,task))return fail('Diese Anordnung ist nicht möglich.');commit(structuredClone(a.document));break;
 case 'w.undo':if(h.past.length){h.future.push(h.present);h.present=h.past.pop();}break;
 case 'w.redo':if(h.future.length){h.past.push(h.present);h.present=h.future.pop();}break;
 case 'w.reset':commit(blankDocument(task));break;
 case 'w.check':{
  const d=h.present,m=task==='wreath'?wreathMatch(d.elements):null;
  if(task==='wreath'&&!m.ok)return fail('Dem Kranz fehlen noch: '+m.parts.filter(p=>p.have<p.count).map(p=>(p.count-p.have)+' '+p.label).join(', ')+'.');
  if(task==='layers'&&!layersCorrect(d))return fail('Die gemeinsamen Aussparungen zeigen noch nicht den Schlüssel aus dem Musterbuch.');
  if(task==='card'&&!cardCorrect(d.elements))return fail('Die Karte braucht drei verschiedene Stempelmotive, zwei Stempelfarben und ein Stanzmotiv innerhalb der Karte.');
  add(w.done,task);h.past=[];h.future=[];
  if(task==='card')w.reward='ready';else w.task=order[idx+1];break;
 }
 case 'w.host':
  // Host follows the same final check/reward path. Only an explicit host action
  // supplies a valid document; ordinary checks never silently solve a puzzle.
  if(task==='wreath')h.present={elements:structuredClone(WREATH),paper:'cream',nextId:10};
  if(task==='layers')h.present=structuredClone(STENCIL_SOLUTION);
  if(task==='card'&&!cardCorrect(h.present.elements))h.present={paper:'cream',nextId:5,elements:[
   ...['tree','heart','gift'].map((motif,i)=>({id:i+1,kind:'stamp',motif,color:i===1?'red':'green',x:25+i*25,y:35,rotation:0,size:1})),
   {id:4,kind:'punch',motif:'star',color:'gold',x:50,y:70,rotation:0,size:1}]};
  return workshopAction(s,{type:'w.check',task});
 default:return fail('Unbekanntes Werkzeug.');
 }
 return {ok:true};
}
export function validWorkshop(s){
 const w=s.workshop,order=Object.keys(TASKS);
 if(!w||!order.includes(w.task)||!Array.isArray(w.done)||w.done.length>3||w.done.some((v,i)=>v!==order[i])||!['locked','ready','collected'].includes(w.reward))return false;
 if(!s.village||!free(s.village.position))return false;
 if((s.nuts[2]==='open')&&!s.seals.earned.includes('seal2'))return false;
 if((['village','workshop'].includes(s.scene)||w.done.length)&&s.nuts[2]!=='open')return false;
 if(order.indexOf(w.task)>w.done.length)return false;
 for(const task of order){const h=w.documents?.[task];if(!h||!validDocument(h.present,task)||![h.past,h.future].every(a=>Array.isArray(a)&&a.length<=25&&a.every(d=>validDocument(d,task))))return false;}
 if(w.done.includes('wreath')&&!wreathMatch(w.documents.wreath.present.elements).ok)return false;
 if(w.done.includes('layers')&&!layersCorrect(w.documents.layers.present))return false;
 if(w.done.includes('card')&&!cardCorrect(w.documents.card.present.elements))return false;
 return (w.reward!=='locked')===w.done.includes('card')&&(w.reward==='collected')===s.flags.includes('churchOpen')&&(w.reward==='collected')===s.inventory.includes('paperKey');
}
