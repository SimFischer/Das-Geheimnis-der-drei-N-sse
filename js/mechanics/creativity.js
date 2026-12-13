import {PROMPTS,CREATIVE_TEXT} from '../../data/chapter2.js';
import {button} from '../ui/dom.js';
export function mount({root,getState,dispatch,services,signal,onCode}){
 const p=document.createElement('p');p.textContent=CREATIVE_TEXT;root.append(p);
 const grid=document.createElement('div');grid.className='creative-dice';root.append(grid);
 const labels=['Genre','Hauptfigur','Wendung'];
 function draw(){
  grid.replaceChildren();
  labels.forEach((name,i)=>{
   const c=getState().chapter2.creativity,card=document.createElement('section'),h=document.createElement('h3'),value=document.createElement('p');
   h.textContent=name;value.textContent=c.values[i]===null?'Noch nicht gewürfelt':PROMPTS[i][c.values[i]];value.className='prompt-value';card.append(h,value);grid.append(card);
   const b=button(c.values[i]===null?'Würfeln':'Einmal neu würfeln',()=>{
    const r=dispatch({type:'c2.roll',index:i,value:Math.floor(Math.random()*6)});if(r.ok){draw();const el=grid.children[i].querySelector('.prompt-value');services.animate(el,[{transform:'rotateX(90deg)',opacity:0},{transform:'none',opacity:1}],{duration:700,signal});}
   },card);b.disabled=c.rerolled[i];
  });
 }
 draw();
 const note=document.createElement('p');note.textContent='Erzählt eure Geschichte gemeinsam. Der Gastgeber übergibt anschließend den Umschlag. Hier wird nichts aufgenommen oder bewertet.';root.append(note);
 button('Code aus dem Umschlag eingeben',onCode,root,'primary');
 return {destroy(){}};
}
