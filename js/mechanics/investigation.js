import {GUESTS,EVIDENCE} from '../../data/chapter2.js';
import {button} from '../ui/dom.js';
export function mount({root,getState,dispatch,onSolved}){
 const current=getState().chapter2.investigation;
 const p=document.createElement('p');p.textContent='Zwei Merkmale, zwei Grundspuren. Ordnet jeder Grundspur eine tatsächlich gehörte Zeugenaussage zu.';root.append(p);
 const label=document.createElement('label');label.textContent='Gesuchter Gast';const people=document.createElement('select');people.setAttribute('aria-label','Gesuchter Gast');people.add(new Option('Bitte wählen',''));
 for(const g of GUESTS)people.add(new Option(g.name+' · '+g.mask,g.id));
 people.value=current.suspect;people.onchange=()=>dispatch({type:'c2.suspect',id:people.value});label.append(people);root.append(label);
 for(const topic of ['wardrobe','terrace']){
  const field=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent=topic==='wardrobe'?'Garderobe':'Terrasse';field.append(legend);
  const fact=document.createElement('p');fact.textContent=current.found.includes(topic)?EVIDENCE[topic]:'Grundspur fehlt noch. Untersucht den Ballsaal.';field.append(fact);
  const l=document.createElement('label');l.textContent='Passende Zeugenaussage · '+legend.textContent;
  const select=document.createElement('select');select.setAttribute('aria-label',l.textContent);select.add(new Option('Bitte wählen',''));
  for(const g of GUESTS.filter(g=>current.heard.includes(g.id+'.'+topic)))select.add(new Option(g.name+': „'+g[topic]+'“',g.id));
  select.value=current.evidence[topic];
  // Closed selects cut long statements off; show the chosen one in full.
  const quote=document.createElement('p');quote.className='evidence-quote';
  const show=()=>{const g=GUESTS.find(g=>g.id===select.value);quote.textContent=g?g.name+': „'+g[topic]+'“':'';};show();
  select.onchange=()=>{dispatch({type:'c2.evidence',topic,guest:select.value});show();};
  l.append(select);field.append(l,quote);root.append(field);
 }
 button('Vermutung vortragen',()=>{if(dispatch({type:'c2.prove'}).ok)onSolved();},root,'primary');
 return {destroy(){}};
}
