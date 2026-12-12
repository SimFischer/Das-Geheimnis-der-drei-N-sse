import {MESSAGE} from '../../data/game.js';
import {button,$,esc} from '../ui/dom.js';
export const ALPHABET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// Single source for both the cipher letter and the framed key.
export function glyph(letter){
 const i=ALPHABET.indexOf(letter);if(i<0)throw Error('Unknown glyph');
 let path='',dot=false,point=[28,28];
 if(i<18){
  const cell=i%9,r=Math.floor(cell/3),c=cell%3;dot=i>=9;
  if(r>0)path+='M8 8H48';if(r<2)path+='M8 48H48';
  if(c>0)path+='M8 8V48';if(c<2)path+='M48 8V48';
 }else{
  dot=i>=22;const direction=(i-18)%4;path=['M8 8L28 30L48 8','M48 8L26 28L48 48','M8 48L28 26L48 48','M8 8L30 28L8 48'][direction];point=[[28,15],[41,28],[28,41],[15,28]][direction];
 }
 return '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="'+path+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"/>'+(dot?'<circle cx="'+point[0]+'" cy="'+point[1]+'" r="3" fill="currentColor"/>':'')+'</svg>';
}
export function legend(root){
 root.innerHTML='<p>Die umgebenden inneren Gitterlinien bilden das Zeichen. Punkt: zweite Tabelle. Beim X-Gitter: oben, rechts, unten, links.</p><div class="legend"></div>';
 for(const c of ALPHABET){const p=document.createElement('div');p.innerHTML=glyph(c)+'<b>'+c+'</b>';$('.legend',root).append(p);}
}
export function mount({root,getState,dispatch,signal,showLegend,onSolved}){
 let selected=null;
 root.innerHTML='<p>Nicht jeder Brief ist für fremde Augen bestimmt. Wählt ein Zeichen und ordnet ihm einen Buchstaben zu. Gleiche Zeichen ändern sich gemeinsam.</p><div class="cipher-message"></div><p class="selection" role="status"></p><div class="keyboard"></div><div class="actions"></div><details><summary>Die ganze Nachricht eingeben</summary><label>Entschlüsselter Text<textarea id="full-message" rows="2" maxlength="200" autocapitalize="characters"></textarea></label><button id="full-check">Nachricht prüfen</button></details>';
 const draw=()=>{
  const line=$('.cipher-message',root);line.replaceChildren();
  for(const word of MESSAGE.split(' ')){const group=document.createElement('span');group.className='cipher-word';line.append(group);
   for(const c of word){const b=button('',()=>{selected=c;draw();},group,'glyph'+(c===selected?' selected':''));b.innerHTML=glyph(c)+'<span>'+esc(getState().cipher.mapping[c]||'·')+'</span>';b.setAttribute('aria-label','Geheimzeichen, zugeordnet: '+(getState().cipher.mapping[c]||'noch nichts'));b.setAttribute('aria-pressed',c===selected);}}
  $('.selection',root).textContent=selected?'Zeichen gewählt. Welcher Buchstabe gehört dazu?':'Tippt zuerst ein Geheimzeichen an.';
  $('.keyboard',root).querySelectorAll('button').forEach(b=>b.disabled=!selected);
 };
 for(const c of ALPHABET)button(c,()=>{dispatch({type:'mapping',glyph:selected,value:c});draw();},$('.keyboard',root));
 button('Zuordnung löschen',()=>{if(selected){dispatch({type:'mapping',glyph:selected,value:''});draw();}},$('.actions',root));
 button('Alphabet ansehen',showLegend,$('.actions',root));
 const check=mode=>{if(dispatch({type:'cipherCheck',mode}).ok)onSolved();};
 button('Entschlüsselung prüfen',()=>check('mapping'),$('.actions',root));
 const input=$('#full-message',root);input.value=getState().cipher.text;
 input.addEventListener('input',()=>dispatch({type:'cipherText',value:input.value}),{signal});
 $('#full-check',root).onclick=()=>check('full');draw();return {destroy(){}};
}
