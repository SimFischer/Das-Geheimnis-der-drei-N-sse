import {CLOTHES,OCCASIONS,RHYMES} from '../../data/chapter2.js';
import {button,$} from '../ui/dom.js';
export function outfit([head,body,shoes]){
 const heads=['<path d="M37 45l8-18h34l12 18Z" fill="#47624b"/><path d="M72 30l17-20" stroke="#ad955c" stroke-width="5"/>','<path d="M38 40q22-26 44 0" fill="none" stroke="#dedde3" stroke-width="7"/>','<path d="M35 32q25-24 50 0l17 96H82V48H38v80H19Z" fill="#f3e7d4" opacity=".8"/>'];
 const bodies=['<path d="M43 69h34l15 85H28Z" fill="#49614b"/><path d="M42 146h35l8 80H65l-5-55-5 55H35Z" fill="#6a583d"/>','<path d="M43 69h34l31 160H12Z" fill="#b9a2ad" stroke="#d7ccca" stroke-width="3"/>','<path d="M43 69h34l35 160H8Z" fill="#e9e1d3" stroke="#cdbd9a" stroke-width="3"/>'];
 const feet=['<path d="M34 204h20v42H26v-12h8m31-30h20v30l10 12H65Z" fill="#4a3324"/>','<path d="M28 238h28v10H24Zm36 0h28l6 10H64Z" fill="#b09a78"/>','<path d="M28 238h28v10H24Zm36 0h28l6 10H64Z" fill="#f4ead1"/>'];
 return '<svg viewBox="0 0 120 260" role="img" aria-label="Kleidungsvorschau"><ellipse cx="60" cy="251" rx="45" ry="5" fill="#20180e44"/><circle cx="60" cy="45" r="22" fill="#d9b78c"/><path d="M38 38q3-28 29-20l15 20-20-10Z" fill="#503c2e"/>'+bodies[body]+feet[shoes]+heads[head]+'</svg>';
}
export function mount({root,getState,dispatch,onDone}){
 function draw(){
  const c=getState().chapter2.wardrobe,round=Math.min(c.completed.length,2);
  root.innerHTML='<div class="wardrobe-layout"><div class="outfit-preview">'+outfit(c.selected)+'</div><div class="wardrobe-controls"><h3></h3><p class="rhyme"></p><div class="choices"></div><p class="completed"></p></div></div>';
  $('h3',root).textContent=OCCASIONS[round];$('.rhyme',root).textContent=RHYMES[round];
  $('.completed',root).textContent=c.completed.length+' von 3 Verwandlungen vollendet.';
  if(c.completed.length===3){button('Zur Waldlichtung',onDone,$('.wardrobe-controls',root),'primary');return;}
  CLOTHES.forEach((items,slot)=>{
   const label=document.createElement('label');label.textContent=['Kopfbedeckung / Haarschmuck','Gewand','Schuhwerk'][slot];
   const select=document.createElement('select');select.setAttribute('aria-label',label.textContent);
   items.forEach((name,value)=>{const o=new Option(name,String(value));select.add(o);});select.value=c.selected[slot];
   select.onchange=()=>{dispatch({type:'c2.clothing',slot,value:Number(select.value)});draw();};label.append(select);$('.choices',root).append(label);
  });
  button('Verwandlung vollenden',()=>{if(dispatch({type:'c2.transform'}).ok){draw();if(getState().solved.includes('wardrobe'))onDone(true);}},$('.wardrobe-controls',root),'primary');
 }
 draw();return {destroy(){}};
}
