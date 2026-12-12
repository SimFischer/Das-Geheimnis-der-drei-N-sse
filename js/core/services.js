export function createServices(getSettings){
 let context=null,master=null,generation=0;const sources=new Set();
 return {
 async tone(freq=660){
  if(getSettings().muted)return;
  try{
   if(!context){context=new (window.AudioContext||window.webkitAudioContext)();master=context.createGain();master.connect(context.destination);}
   const token=generation;await context.resume();if(token!==generation||getSettings().muted||context.state!=='running')return;
   master.gain.value=getSettings().volume;
   const o=context.createOscillator(),g=context.createGain(),t=context.currentTime;
   o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0.001,t);g.gain.exponentialRampToValueAtTime(0.25,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.6);
   o.connect(g);g.connect(master);sources.add(o);o.onended=()=>{sources.delete(o);o.disconnect();g.disconnect();};o.start();o.stop(t+.65);
  }catch{/* Visual feedback remains available. */}
 },
 stop(){generation++;for(const o of sources){try{o.stop();}catch{}}sources.clear();},
 animate(el,frames,{duration=900,signal}={}){
  const reduced=getSettings().reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(signal?.aborted)return Promise.resolve();
  const animation=el.animate(frames,{duration:reduced?0:duration,easing:'ease-in-out',fill:'forwards'});
  const cancel=()=>animation.cancel();signal?.addEventListener('abort',cancel,{once:true});
  return animation.finished.catch(()=>{}).finally(()=>{signal?.removeEventListener('abort',cancel);animation.cancel();});
 }
 };
}
