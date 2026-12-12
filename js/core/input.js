// One pointer/tap contract. Capture, cancellation and threshold are shared.
export function bindDrag(root,{onTap,onDrop,signal}){
 let drag=null,suppress=false;
 const clear=()=>{if(drag){drag.el.classList.remove('dragging');drag.el.style.transform='';}drag=null;};
 root.addEventListener('pointerdown',e=>{
  const el=e.target.closest('[data-drag]');if(!el||drag||e.button!==0)return;
  drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};el.setPointerCapture(e.pointerId);
 },{signal});
 root.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)>9)drag.moved=true;
  if(drag.moved){drag.el.classList.add('dragging');drag.el.style.transform='translate('+dx+'px,'+dy+'px)';}
 },{signal});
 root.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag,zone=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]')?.dataset.drop;
  suppress=true;clear();
  if(d.moved){if(zone)onDrop(d.el.dataset.drag,zone);}else onTap(d.el.dataset.drag);
 },{signal});
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-drag]');if(!el)return;
  if(suppress){suppress=false;return;}onTap(el.dataset.drag);
 },{signal});
 for(const name of ['pointercancel','lostpointercapture'])root.addEventListener(name,clear,{signal});
 const cancel=()=>{clear();suppress=false;};
 window.addEventListener('blur',cancel,{signal});
 document.addEventListener('visibilitychange',cancel,{signal});
 signal.addEventListener('abort',cancel,{once:true});
}
