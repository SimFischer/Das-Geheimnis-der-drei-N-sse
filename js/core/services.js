import {createAudio} from './audio.js';
export function createServices(getSettings){
 const audio=createAudio(getSettings);
 const animations=new Set();
 return {
 audio,tone:freq=>audio.note(freq||660),stop:()=>audio.stop(),
 stopAll(){audio.stop();for(const animation of animations)animation.cancel();animations.clear();},
 animate(el,frames,{duration=900,signal}={}){
  const reduced=getSettings().reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(signal?.aborted)return Promise.resolve();
  const animation=el.animate(frames,{duration:reduced?0:duration,easing:'ease-in-out',fill:'forwards'});
  animations.add(animation);
  const cancel=()=>animation.cancel();signal?.addEventListener('abort',cancel,{once:true});
  return animation.finished.catch(()=>{}).finally(()=>{animations.delete(animation);signal?.removeEventListener('abort',cancel);animation.cancel();});
 }
 };
}
