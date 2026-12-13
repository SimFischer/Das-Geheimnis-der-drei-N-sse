import {button,symbol} from '../ui/dom.js';
// Cyclic +/- wheels extracted and adapted from Rettet-das-Krippenspiel:
// js/engine.js STEP.dial + js/acts.js act3Rings, 467bd926.
export function mount({root,definition,getValues,onChange,onTry,signal}){
 const row=document.createElement('div');row.className='wheels';root.append(row);
 definition.options.forEach((options,i)=>{
  const wheel=document.createElement('section');wheel.className='wheel';row.append(wheel);
  const update=()=>{const v=options[getValues()[i]];value.innerHTML=(v.icon===false?'':symbol(v.id))+'<span></span>';value.querySelector('span').textContent=v.label;};
  const turn=delta=>{onChange(i,delta);update();};
  const up=button('Weiter',()=>turn(1),wheel);up.setAttribute('aria-label','Walze '+(i+1)+' weiter');
  const value=document.createElement('div');value.className='wheel-value';value.setAttribute('aria-live','polite');wheel.append(value);
  const down=button('Zurück',()=>turn(-1),wheel);down.setAttribute('aria-label','Walze '+(i+1)+' zurück');
  wheel.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowUp'?1:-1);}},{signal});update();
 });
 button(definition.submitLabel||'Tresor öffnen',onTry,root,'primary');return {destroy(){}};
}
