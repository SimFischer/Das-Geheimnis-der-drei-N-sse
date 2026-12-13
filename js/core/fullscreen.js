// Capability detection, never an iPad/user-agent guess. No automatic entry.
export function createFullscreen({doc=globalThis.document,button,onUnavailable}){
 const root=doc.documentElement;let busy=false;
 const active=()=>Boolean(doc.fullscreenElement||doc.webkitFullscreenElement);
 const update=()=>{
  const isFull=active(),label=isFull?'Vollbild verlassen':'Vollbild starten';
  root.dataset.fullscreen=String(isFull);button.setAttribute('aria-pressed',String(isFull));button.setAttribute('aria-label',label);button.title=label;button.disabled=busy;
 };
 async function toggle(){
  if(busy)return;
  const exiting=active(),target=exiting?doc:root;
  const method=exiting?(doc.exitFullscreen||doc.webkitExitFullscreen):(root.requestFullscreen||root.webkitRequestFullscreen);
  if(!method||(!exiting&&doc.fullscreenEnabled===false&&!root.webkitRequestFullscreen)){onUnavailable({exiting});return;}
  busy=true;update();
  try{await method.call(target);}catch(error){console.info('Vollbildwechsel nicht verfügbar:',error?.message||'Browser hat den Wechsel abgelehnt.');onUnavailable({exiting});}finally{busy=false;update();}
 }
 button.onclick=()=>{void toggle();};
 doc.addEventListener('fullscreenchange',update);doc.addEventListener('webkitfullscreenchange',update);update();
 return {toggle,destroy(){button.onclick=null;doc.removeEventListener('fullscreenchange',update);doc.removeEventListener('webkitfullscreenchange',update);}};
}
