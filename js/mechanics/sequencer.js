import {TRACKS,TARGET_MATRIX} from '../../data/music.js';
import {button} from '../ui/dom.js';
const el=(tag,cls,parent,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;parent?.append(n);return n;};
export function mountSequencer({root,getState,dispatch,services,signal,onDone}){
 let visual=false;const status=el('p','sequencer-status',root,'Vergleicht die Referenz und eure vier Stimmen.');status.setAttribute('role','status');
 const controls=el('div','actions',root),grid=el('div','sequence-matrix',root),solo=el('div','sequence-solo',root),buttons=[];
 const clear=()=>buttons.flat().forEach(b=>b.classList.remove('playhead','reference-lit'));
 function play(reference,row=null){
  services.stop();const matrix=reference?TARGET_MATRIX:structuredClone(getState().music.matrix),label=(reference?'Referenz':'Eigene Sequenz')+' · '+(row===null?'alle Spuren':TRACKS[row].label);
  status.textContent=label+' · zwei Durchläufe';
  const steps=Array.from({length:8},(_,step)=>TRACKS.flatMap((track,i)=>(row===null||row===i)&&matrix[i][step]?[{track:track.id,frequency:track.frequency,row:i}]:[]));
  services.audio.pattern(steps,{stepMs:500,loops:2,signal,
   onStep:({index,loop,events})=>{clear();for(const line of buttons)line[index].classList.add('playhead');if(reference&&visual&&row!==null&&events.length)buttons[row][index].classList.add('reference-lit');status.textContent=label+' · Schritt '+(index+1)+' / 8 · Durchlauf '+(loop+1)+' / 2';},
   onStop:()=>{clear();status.textContent='Gestoppt · startet bei Bedarf erneut.';},onEnd:()=>status.textContent='Zwei Durchläufe beendet. Vergleicht in Ruhe weiter.',onStatus:message=>status.textContent=message});
 }
 button('Referenz anhören',()=>play(true),controls);button('Eigene Sequenz anhören',()=>play(false),controls);button('Wiedergabe stoppen',()=>services.stop(),controls);
 const help=button('Visuelle Referenzhilfe: aus',()=>{visual=!visual;help.setAttribute('aria-pressed',visual);help.textContent='Visuelle Referenzhilfe: '+(visual?'an':'aus');clear();},controls);help.setAttribute('aria-pressed','false');
 el('p','muted',root,'Jeder Durchlauf dauert vier Sekunden. Für die visuelle Hilfe eine Referenz-Spur solo starten. Markierte reparierte Kontakte bleiben fest aktiv.');
 el('span','',grid,'Spur / Schritt');for(let i=1;i<=8;i++)el('span','step-heading',grid,String(i));
 for(const [row,track] of TRACKS.entries()){
  el('strong','track-label',grid,track.label);const line=[];
  for(let step=0;step<8;step++){
   const fixed=track.fixed.includes(step+1),b=button('',()=>{services.stop();dispatch({type:'music.toggle',row,step});update();},grid,'sequence-cell'+(fixed?' fixed':''));b.setAttribute('aria-label',track.label+' Schritt '+(step+1)+(fixed?' · reparierter Kontakt':''));line.push(b);
  }buttons.push(line);
  const bar=el('div','actions',solo);el('strong','',bar,track.label);button(track.label+': Referenz solo',()=>play(true,row),bar);button(track.label+': Eigene Spur solo',()=>play(false,row),bar);
 }
 function update(){const m=getState().music.matrix,done=getState().solved.includes('sequencer');buttons.forEach((line,row)=>line.forEach((b,step)=>{b.setAttribute('aria-pressed',m[row][step]);b.textContent=m[row][step]?(TRACKS[row].fixed.includes(step+1)?'● fest':'● an'):'○ aus';b.disabled=done||TRACKS[row].fixed.includes(step+1);}));}
 button('Rhythmus prüfen',()=>{services.stop();if(dispatch({type:'music.sequenceCheck'}).ok)onDone();},root,'primary');update();
 return {destroy(){services.stop();clear();}};
}
