import {button,$,symbol} from '../ui/dom.js';
import {bindDrag} from '../core/input.js';
export const relation=r=>r===0?'im Gleichgewicht':r<0?'links ist leichter':'rechts ist leichter';
export function mount({root,getState,dispatch,services,signal}){
 let selected=null,mode='move';
 root.innerHTML='<p>Unter neun Goldmünzen ist eine leichter. Zwei Wägungen genügen. Tippt eine Münze und dann eine Schale an oder zieht sie dorthin.</p><div class="balance-art"><svg viewBox="0 0 600 130" aria-hidden="true"><path d="M300 20v100m-50 0h100" stroke="currentColor" stroke-width="8"/><g id="beam"><path d="M95 35h410M95 35v40m410-40v40" stroke="currentColor" stroke-width="6"/><path d="M40 75q55 65 110 0M450 75q55 65 110 0" fill="#b89a56" stroke="currentColor" stroke-width="3"/></g></svg></div><div class="pans"><section data-drop="left"><button class="zone" data-zone="left">Linke Schale</button><div class="coins"></div></section><section data-drop="right"><button class="zone" data-zone="right">Rechte Schale</button><div class="coins"></div></section></div><section class="tray" data-drop="tray"><button class="zone" data-zone="tray">Münzablage</button><div class="coins"></div></section><p id="coin-selection" role="status"></p><div class="actions"></div><p id="balance-result" role="status"></p>';
 const draw=()=>{
  const b=getState().balance,solved=getState().solved.includes('balance');
  for(const z of ['left','right','tray']){
   const area=$('[data-drop="'+z+'"] .coins',root);area.replaceChildren();
   b.places.forEach((place,i)=>{if(place!==z)return;const coin=button(String(i+1),()=>{},area,'coin'+(selected===i+1?' selected':''));coin.dataset.drag=i+1;coin.setAttribute('aria-label','Münze '+(i+1));coin.setAttribute('aria-pressed',selected===i+1);coin.disabled=solved;});
  }
  $('#coin-selection',root).textContent=solved?'Die falsche Münze ist gefunden. Die Sternmünze liegt in eurer Tasche.':(mode==='guess'?'Verdächtige Münze antippen, dann bestätigen.':selected?'Münze '+selected+' gewählt. Tippt auf eine Ablage.':'Keine Münze gewählt.');
  const actions=$('.actions',root);actions.replaceChildren();
  const weigh=button('Wiegen ('+b.history.length+' / 2)',()=>{
   const result=dispatch({type:'weigh'});if(result.ok){selected=null;draw();services.tone(300);const g=$('#beam',root);services.animate(g,[{transform:'rotate(0deg)'},{transform:'rotate('+(-getState().balance.history.at(-1).result*7)+'deg)'}],{signal});}
  },actions);weigh.disabled=solved||b.history.length>=2;
  const guess=button(mode==='guess'?'Münzen wieder bewegen':'Falsche Münze auswählen',()=>{mode=mode==='guess'?'move':'guess';selected=null;draw();},actions);guess.disabled=solved||!b.history.length;
  const confirm=button('Münze '+(selected||'…')+' prüfen',()=>{
   const r=dispatch({type:'guess',coin:selected});if(r.ok){draw();const n=document.createElement('div');n.className='reward';n.innerHTML=symbol('star')+'<p>Die leichte Münze dreht sich. Ein Stern erscheint.</p>';root.append(n);services.animate(n,[{transform:'rotateY(180deg)',opacity:0},{transform:'rotateY(0)',opacity:1}],{signal});services.tone();}
  },actions);confirm.disabled=solved||mode!=='guess'||!selected;
  const restart=button('Diesen Versuch neu beginnen',()=>{dispatch({type:'restartBalance'});selected=null;mode='move';draw();},actions);restart.disabled=solved;
  $('#balance-result',root).textContent=b.history.map((r,i)=>(i+1)+'. Wägung: '+r.left.join(', ')+' gegen '+r.right.join(', ')+' – '+relation(r.result)).join(' · ');
 };
 const move=(coin,zone)=>{if(mode!=='move')return;dispatch({type:'move',coin:Number(coin),zone});selected=null;draw();};
 bindDrag(root,{signal,onTap:id=>{selected=Number(id);draw();},onDrop:move});
 root.addEventListener('click',e=>{if(e.target.closest('[data-drag]'))return;const z=e.target.closest('[data-drop]');if(z&&selected)move(selected,z.dataset.drop);},{signal});
 draw();return {destroy(){}};
}
