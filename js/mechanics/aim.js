import {targetLayout,activeTarget,crosshair,AIM_INNER} from '../../data/chapter2.js';
import {button,$} from '../ui/dom.js';
const ROUND_TEXT=['Runde 1 von 3 · Das Fadenkreuz pendelt langsam.','Runde 2 von 3 · Es zieht jetzt Schleifen über eine kleinere Scheibe.','Runde 3 von 3 · Drei Scheiben nacheinander, schnelleres Fadenkreuz.'];
const ARROW='<svg viewBox="0 0 120 16" aria-hidden="true"><path d="M8 8H104" stroke="#5a3a1f" stroke-width="4" stroke-linecap="round"/><path d="M104 2l14 6-14 6z" fill="#cfd5d8" stroke="#555" stroke-width="1"/><path d="M2 2l14 6-14 6M10 2l14 6-14 6" fill="none" stroke="#b3261e" stroke-width="3"/></svg>';
// Timing game: the crosshair moves on its own; the shot sends the current path phase.
export function mount({root,getState,dispatch,services,signal,onDone}){
 root.innerHTML='<p class="aim-intro">Das Fadenkreuz wandert von selbst. Tippt im richtigen Moment auf <b>Schießen</b> – nur die rote Mitte der Scheibe zählt.</p><div class="aim-field" role="group" aria-label="Zielscheiben auf der Waldlichtung"><div class="aim-targets"></div><div class="aim-cross" aria-hidden="true"><i></i></div><div class="aim-fx" aria-hidden="true"></div></div><div class="aim-bar"><p class="aim-status" role="status"></p><div class="actions"></div></div>';
 const field=$('.aim-field',root),cross=$('.aim-cross',root),targets=$('.aim-targets',root),fx=$('.aim-fx',root),actions=$('.actions',root),status=$('.aim-status',root);
 const reduced=()=>getState().settings.reducedMotion||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let raf=0,phase=0,lastFrame=0,drawn='',busy=false,message='';
 const aim=()=>getState().chapter2.aim,slow=()=>aim().motion!=='normal';
 function drawTargets(){
  const a=aim(),round=Math.min(a.round,2),key=round+':'+a.hits.join(',');if(drawn===key)return;drawn=key;
  const active=activeTarget(round,a.hits);
  targets.innerHTML=targetLayout(round).map(t=>{const hit=a.hits.includes(t.id)||a.round===3,on=active?.id===t.id;
   return '<div class="aim-stand'+(hit?' hit':'')+(on?' active':'')+((hit||on)?'':' waiting')+'" data-target="'+t.id+'" style="left:'+t.x/10+'%;top:'+t.y/6+'%;width:'+t.r/5+'%;--inner:'+AIM_INNER*100+'%"><span class="aim-legs"></span><span class="aim-disc"><i class="aim-bull"></i>'+(hit?'<b class="aim-bolt">'+ARROW+'</b>':'')+'</span></div>';}).join('');
 }
 function paint(){
  drawTargets();const a=aim();
  if(a.round<3){const p=crosshair(a.round,phase,a.hits);cross.style.left=p.x/10+'%';cross.style.top=p.y/6+'%';}
  status.textContent=message||(a.round===3?'Alle Scheiben getroffen.':ROUND_TEXT[a.round]+(a.round===2?' '+a.hits.length+' von 3 getroffen.':''));
 }
 function controls(){
  actions.innerHTML='';const a=aim();
  if(getState().solved.includes('aim')){cross.hidden=true;button('Zum Maskenball',onDone,actions,'primary');return;}
  button('Schießen',shoot,actions,'primary aim-shoot');
  if(slow())button('Normales Tempo',()=>{dispatch({type:'c2.motion',value:'normal'});controls();},actions);
  else if(a.misses>=3)button('Langsamer',()=>{dispatch({type:'c2.motion',value:'slow'});message='Das Fadenkreuz bewegt sich jetzt langsamer.';controls();},actions);
 }
 async function shoot(){
  if(busy)return;busy=true;
  const before=aim(),round=before.round,target=activeTarget(round,before.hits),p=crosshair(round,phase,before.hits);
  const r=dispatch({type:'c2.shoot',time:phase});if(!r.ok){busy=false;return;}
  const after=aim(),hit=after.round>round||after.hits.length>before.hits.length;
  services.tone(hit?660:220);
  // Stylised bolt from the bottom edge to the crosshair point.
  const bolt=document.createElement('b');bolt.className='aim-flight';bolt.innerHTML=ARROW;bolt.style.left=p.x/10+'%';bolt.style.top=p.y/6+'%';fx.append(bolt);
  await services.animate(bolt,[{transform:'translate(-100%,-50%) translate(-30vw,40vh) rotate(-24deg) scale(1.5)',opacity:.4},{transform:'translate(-100%,-50%) rotate(-8deg) scale(.7)',opacity:1}],{duration:reduced()?0:260,signal});
  if(hit){
   const el=targets.querySelector('[data-target="'+target.id+'"] .aim-disc');bolt.remove();
   const spark=document.createElement('i');spark.className='aim-spark';spark.style.left=p.x/10+'%';spark.style.top=p.y/6+'%';fx.append(spark);
   services.animate(spark,[{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(1.6)',opacity:0}],{duration:520,signal}).then(()=>spark.remove());
   if(el){el.insertAdjacentHTML('beforeend','<b class="aim-bolt" style="left:'+(50+(p.x-target.x)/target.r/2*100)+'%;top:'+(50+(p.y-target.y)/target.r/2*100)+'%">'+ARROW+'</b>');await services.animate(el,[{transform:'rotate(0)'},{transform:'rotate(-4deg) translateX(-2%)'},{transform:'rotate(3deg) translateX(2%)'},{transform:'rotate(0)'}],{duration:reduced()?0:360,signal});}
   message=after.round===3?'':after.round>round?'Treffer! Die nächste Runde beginnt.':'Treffer! Die nächste Scheibe erscheint.';
   await new Promise(res=>setTimeout(res,after.round>round&&after.round<3?650:200));
   phase=0;message=after.round>round?'':message;drawn='';
  }else{
   await services.animate(bolt,[{opacity:1},{opacity:0}],{duration:reduced()?0:240,signal});bolt.remove();
   message='Daneben – der Pfeil verfehlt die rote Mitte. Ihr habt beliebig viele Pfeile.'+(after.misses>=3&&!slow()?' Wenn ihr mögt, könnt ihr das Fadenkreuz verlangsamen.':'');
  }
  busy=false;paint();controls();
  if(after.round===3){cancelAnimationFrame(raf);onDone();}
 }
 field.addEventListener('pointerdown',e=>{if(e.button===0&&!getState().solved.includes('aim'))shoot();},{signal});
 field.tabIndex=0;field.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();shoot();}},{signal});
 document.addEventListener('visibilitychange',()=>{lastFrame=0;},{signal});
 function frame(t){if(signal.aborted)return;if(!document.hidden&&!busy){if(lastFrame)phase+=Math.min(t-lastFrame,100)*(slow()?.5:1);paint();}lastFrame=document.hidden?0:t;raf=requestAnimationFrame(frame);}
 controls();paint();
 if(!getState().solved.includes('aim'))raf=requestAnimationFrame(frame);
 signal.addEventListener('abort',()=>cancelAnimationFrame(raf),{once:true});
 return {destroy(){cancelAnimationFrame(raf);}};
}
