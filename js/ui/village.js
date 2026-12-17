import {VILLAGE as M,DESTINATIONS,VILLAGE_ART} from '../../data/village.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {stroll} from '../core/navigation.js';
import {bindSurface} from '../core/input.js';
import {button} from './dom.js';
export function mountVillage({root,getState,dispatch,onDestination}){
 const c=new AbortController(),stage=root.querySelector('.stage'),ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+M.w+' '+M.h);svg.classList.add('village-surface');svg.setAttribute('aria-label','Winterdorf: Tippt einen freien Weg oder einen Eingang an.');
 svg.innerHTML='<g class="village-destinations">'+DESTINATIONS.map(d=>'<g><circle cx="'+d.entrance.x+'" cy="'+d.entrance.y+'" r="28" fill="#d9ac6377" stroke="#73542b" stroke-width="3"/><text x="'+d.entrance.x+'" y="'+(d.entrance.y+66)+'" text-anchor="middle" font-size="27" font-weight="600" fill="#fff3d6" stroke="#2b2340" stroke-width="6" stroke-linejoin="round" paint-order="stroke">'+d.label+'</text></g>').join('')+'</g><path class="walk-route" fill="none" stroke="#557C9A" stroke-dasharray="7 12" stroke-width="4"/><g class="walker"><ellipse cy="12" rx="19" ry="10" fill="#182c3544"/><path d="M-13 9L-8-16H8L13 9Z" fill="#8C3945" stroke="#e9d8b8" stroke-width="3"/><circle cy="-20" r="10" fill="#dfc29b"/><path d="M-11-24q11-17 22 0" fill="#294d3d" stroke="#d9ac63" stroke-width="3"/></g>';
 stage.append(svg);const actor=svg.querySelector('.walker'),trail=svg.querySelector('.walk-route');
 if(getState().flags.includes('machineOpen'))svg.querySelectorAll('.village-destinations circle')[2].classList.add('destination-open');
 if(AVAILABLE_ASSETS.includes(VILLAGE_ART.sprite)){const b=VILLAGE_ART.spriteBounds;actor.innerHTML='<image href="'+VILLAGE_ART.sprite+'" x="'+b.x+'" y="'+b.y+'" width="'+b.w+'" height="'+b.h+'"/>';}
 const pair=VILLAGE_ART.couple,walkers=[];let heading='down',side={x:27,y:0};
 if(AVAILABLE_ASSETS.includes(pair.man)&&AVAILABLE_ASSETS.includes(pair.woman)){
  const z=pair.size,n=pair.frames;actor.innerHTML=[pair.woman,pair.man].map(p=>'<g><ellipse cy="3" rx="22" ry="8" fill="#182c3555"/><svg x="'+-z/2+'" y="'+-z*pair.feet+'" width="'+z+'" height="'+z+'" viewBox="0 0 1 1"><image href="'+p+'" width="'+n+'" height="'+n+'"/></svg></g>').join('');
  [...actor.children].forEach((g,i)=>walkers.push({g,image:g.querySelector('image'),sign:i?1:-1}));
 }
 const calm=()=>getState().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let position={...getState().village.position},points=[],destination=null,last=0,raf=0,stopped=false,lastSaved=0;
 // Side by side when walking up or down, slightly staggered in depth when walking left or right.
 const draw=(time=0)=>{
  const moving=points.length>0&&!calm();
  if(moving){const dx=points[0].x-position.x,dy=points[0].y-position.y;const wide=Math.abs(dx),tall=Math.abs(dy),flat=heading==='left'||heading==='right';if(Math.hypot(dx,dy)>1)heading=wide>tall*(flat?.7:1.35)?(dx<0?'left':'right'):(dy<0?'up':'down');}
  const flat=heading==='left'||heading==='right',goal=flat?{x:27,y:9}:{x:27,y:0};side.x+=(goal.x-side.x)*.08;side.y+=(goal.y-side.y)*.08;
  const step=moving?time/1000*pair.fps:0,bob=walkers.length||!moving?0:Math.abs(Math.sin(time/130))*5,tilt=walkers.length||!moving?0:Math.sin(time/130)*3;
  actor.setAttribute('transform','translate('+position.x+' '+(position.y-bob)+') rotate('+tilt+')');
  walkers.forEach((w,i)=>{w.g.setAttribute('transform','translate('+w.sign*side.x+' '+w.sign*side.y+')');w.image.setAttribute('x',-(Math.floor(step+i*2)%pair.frames)*(moving?1:0));w.image.setAttribute('y',-pair.rows[heading]);});
 };draw();
 const persist=()=>dispatch({type:'village.position',position});
 const clear=()=>{points=[];destination=null;draw();trail.setAttribute('d','');persist();};
 const walk=(target,id=null)=>{points=stroll(position,target);destination=points.length?id:null;trail.setAttribute('d',points.length?'M'+position.x+','+position.y+'L'+points.map(p=>p.x+','+p.y).join(' '):'');};
 bindSurface(svg,{width:M.w,height:M.h,signal:c.signal,onTap:p=>{const d=DESTINATIONS.find(d=>Math.hypot(d.entrance.x-p.x,d.entrance.y-p.y)<75);walk(d?.entrance||p,d?.id);}});
 const shortcuts=document.createElement('details');shortcuts.className='village-shortcuts';shortcuts.innerHTML='<summary>Ortsauswahl</summary>';root.querySelector('.scene-nav').prepend(shortcuts);
 for(const d of DESTINATIONS)button(d.label,()=>{clear();position={...d.entrance};draw();persist();onDestination(d.id);},shortcuts);
 const instruction=root.querySelector('.scene-instruction');instruction.textContent='Tippt einen Weg oder einen goldenen Eingang an. Alternativ: direkte Ortsauswahl.';
 function tick(time){
  if(stopped)return;
  const dt=Math.min(.05,(time-(last||time))/1000);last=time;
  if(!document.hidden&&points.length){const target=points[0],distance=Math.hypot(target.x-position.x,target.y-position.y),step=180*dt;
   if(distance<=step){position={...target};points.shift();}else{position.x+=(target.x-position.x)/distance*step;position.y+=(target.y-position.y)/distance*step;}draw(time);
   if(time-lastSaved>750){persist();lastSaved=time;}
   if(!points.length){draw();persist();trail.setAttribute('d','');const id=destination;destination=null;if(id){onDestination(id);if(stopped)return;}}
  }raf=requestAnimationFrame(tick);
 }
 const pause=()=>{last=0;clear();};window.addEventListener('blur',pause,{signal:c.signal});document.addEventListener('visibilitychange',pause,{signal:c.signal});
 raf=requestAnimationFrame(tick);
 return {destroy(){if(stopped)return;stopped=true;cancelAnimationFrame(raf);c.abort();svg.remove();shortcuts.remove();},pause};
}
