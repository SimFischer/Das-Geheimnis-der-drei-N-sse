import {targetLayout} from '../../data/chapter2.js';
import {button,$} from '../ui/dom.js';
export function mount({root,getState,dispatch,services,signal,onDone}){
 root.innerHTML='<p>Verschiebt den Zielmarker oder tippt auf eine Stelle. Benutzt Schießen; nach aktivem Ziehen genügt Loslassen. Nur hölzerne Zielscheiben zählen.</p><div class="aim-field" role="group" aria-label="Winterliche Zielscheiben"><div class="aim-targets"></div><div class="aim-marker" aria-hidden="true">+</div></div><p class="aim-status" role="status"></p><div class="actions"></div>';
 const field=$('.aim-field',root),marker=$('.aim-marker',root),targets=$('.aim-targets',root),actions=$('.actions',root);
 let raf=0,clock=0,lastFrame=0,pointer=null,drawnRound=-1;
 function paint(){
  const a=getState().chapter2.aim;
  const layout=targetLayout(Math.min(a.round,2),clock,a.motion);
  if(drawnRound!==a.round){targets.innerHTML=layout.map(t=>'<span class="aim-target" data-target="'+t.id+'"><i></i></span>').join('');drawnRound=a.round;}
  layout.forEach((t,i)=>{const el=targets.children[i];el.style.cssText='left:'+t.x/10+'%;top:'+t.y/6+'%;width:'+t.r/5+'%;aspect-ratio:1';el.classList.toggle('hit',a.hits.includes(t.id));});
  marker.style.left=a.marker.x/10+'%';marker.style.top=a.marker.y/6+'%';
  $('.aim-status',root).textContent=a.round===3?'Alle Ziele getroffen.':'Runde '+(a.round+1)+' von 3 · '+(a.round===2?a.hits.length+' von 3 Zielen getroffen':'Nehmt euch Zeit.');
 }
 function shoot(){
  const before=getState().chapter2.aim;
  const r=dispatch({type:'c2.shoot',time:clock});
  if(r.ok){paint();services.animate(marker,[{transform:'translate(-50%,-50%) scale(1.7)'},{transform:'translate(-50%,-50%) scale(1)'}],{duration:280,signal});
   const after=getState().chapter2.aim;
   if(after.misses>before.misses)$('.aim-status',root).textContent='Noch kein Treffer. Versucht es in Ruhe noch einmal.';
   if(after.round===3){cancelAnimationFrame(raf);onDone();}}
 }
 const shootButton=button('Schießen',shoot,actions,'primary');
 const label=document.createElement('label');label.textContent='Zielbewegung';const speed=document.createElement('select');speed.setAttribute('aria-label','Zielbewegung');
 for(const [value,name] of [['normal','Langsam pendeln'],['slow','Noch langsamer'],['still','Bewegung anhalten']])speed.add(new Option(name,value));
 speed.value=getState().chapter2.aim.motion;speed.onchange=()=>{dispatch({type:'c2.motion',value:speed.value});paint();};label.append(speed);actions.append(label);
 function point(e){const r=field.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*600};}
 const choose=e=>{const p=point(e);dispatch({type:'c2.marker',...p});marker.style.left=p.x/10+'%';marker.style.top=p.y/6+'%';};
 field.addEventListener('pointerdown',e=>{if(pointer||e.button!==0)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};field.setPointerCapture(e.pointerId);choose(e);},{signal});
 field.addEventListener('pointermove',e=>{if(pointer?.id!==e.pointerId)return;if(Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>9)pointer.moved=true;choose(e);},{signal});
 field.addEventListener('pointerup',e=>{if(pointer?.id!==e.pointerId)return;const moved=pointer.moved;pointer=null;choose(e);if(moved)shoot();},{signal});
 for(const name of ['pointercancel','lostpointercapture'])field.addEventListener(name,()=>pointer=null,{signal});
 field.tabIndex=0;
 field.addEventListener('keydown',e=>{const directions={ArrowLeft:[-25,0],ArrowRight:[25,0],ArrowUp:[0,-25],ArrowDown:[0,25]};if(directions[e.key]){e.preventDefault();const p=getState().chapter2.aim.marker;dispatch({type:'c2.marker',x:p.x+directions[e.key][0],y:p.y+directions[e.key][1]});paint();}if(e.key===' '){e.preventDefault();shoot();}},{signal});
 document.addEventListener('visibilitychange',()=>{pointer=null;lastFrame=0;},{signal});
 function frame(t){if(signal.aborted)return;if(!document.hidden){if(lastFrame)clock+=Math.min(t-lastFrame,100);paint();}lastFrame=document.hidden?0:t;raf=requestAnimationFrame(frame);}
 if(getState().solved.includes('aim')){shootButton.disabled=true;paint();button('Zum Maskenball',onDone,actions);}else raf=requestAnimationFrame(frame);
 signal.addEventListener('abort',()=>{cancelAnimationFrame(raf);pointer=null;},{once:true});
 return {destroy(){cancelAnimationFrame(raf);}};
}
