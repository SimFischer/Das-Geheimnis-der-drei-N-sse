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
// Logical SVG coordinates shared by paper editing and village walking.
// A tap and a drag commit the same action; temporary previews never enter saves.
export function bindSurface(svg,{width=100,height=100,onTap,onMove,onDrop,onCancel,signal}){
 let drag=null;
 const point=e=>{const r=svg.getBoundingClientRect();return {x:Math.max(0,Math.min(width,(e.clientX-r.left)/r.width*width)),y:Math.max(0,Math.min(height,(e.clientY-r.top)/r.height*height))};};
 svg.addEventListener('pointerdown',e=>{if(e.button!==0||drag)return;drag={pointer:e.pointerId,start:point(e),id:Number(e.target.closest('[data-element]')?.dataset.element)||null,px:e.clientX,py:e.clientY,moved:false};svg.setPointerCapture(e.pointerId);},{signal});
 svg.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;if(Math.hypot(e.clientX-drag.px,e.clientY-drag.py)>8)drag.moved=true;if(drag.moved)onMove?.(drag.id,point(e));},{signal});
 svg.addEventListener('pointerup',e=>{if(!drag||drag.pointer!==e.pointerId)return;const d=drag;drag=null;if(d.moved&&d.id)onDrop?.(d.id,point(e));else onTap(point(e),d.id);},{signal});
 const cancel=()=>{if(drag)onCancel?.();drag=null;};
 for(const name of ['pointercancel','lostpointercapture'])svg.addEventListener(name,cancel,{signal});
 window.addEventListener('blur',cancel,{signal});document.addEventListener('visibilitychange',cancel,{signal});signal.addEventListener('abort',cancel,{once:true});
}
