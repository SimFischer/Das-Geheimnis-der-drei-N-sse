import {createAudio} from './audio.js';
import {createMusicBox,motifFor} from './musicbox.js';
export function createServices(getSettings){
 const audio=createAudio(getSettings);
 // Music pauses while riddle audio or the finale recording runs.
 const box=createMusicBox(getSettings,{busy:audio.busy,quiet:()=>!!globalThis.document?.querySelector('.fin')});
 const animations=new Set();
 return {
 audio,box,tone:freq=>{audio.stop();box.play(motifFor(freq));},play:name=>box.play(name),stop:()=>audio.stop(),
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
