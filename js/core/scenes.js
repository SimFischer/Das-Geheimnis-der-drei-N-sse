import {SCENES} from '../../data/scenes.js';
import {button,$} from '../ui/dom.js';
export function renderScene(root,state,activate){
 const scene=SCENES[state.scene];root.innerHTML='<div class="scene-heading"><div><p class="eyebrow">Das Geheimnis der drei Nüsse</p><h1></h1><p class="subtitle"></p></div><div class="scene-nav"></div></div><div class="stage"><img class="scene-background" alt=""><div class="world-layer"></div></div><p class="scene-instruction">Tippt auf Gegenstände, um sie zu untersuchen.</p>';
 $('h1',root).textContent=scene.title;$('.subtitle',root).textContent=scene.subtitle;$('.scene-background',root).src=scene.background;
 if(state.scene!=='exterior'&&state.scene!=='hall')button('Zur Halle',()=>activate('hall'),$('.scene-nav',root));
 const stage=$('.stage',root);stage.dataset.scene=state.scene;
 for(const spot of scene.spots){
  const b=button(spot.label,()=>activate(spot.action),stage,'hotspot');
  b.style.cssText='left:'+spot.x+'%;top:'+spot.y+'%;width:'+spot.w+'%;height:'+spot.h+'%';
  b.dataset.hotspot=spot.id;
  if(spot.id.startsWith('nut')){
   const i=Number(spot.id.at(-1))-1;b.classList.add('nut');
   b.classList.toggle('available',i===0?state.flags.includes('letterRead')&&state.nuts[0]==='closed':state.nuts[i]==='available');
   b.classList.toggle('opened',state.nuts[i]==='open');b.setAttribute('aria-label',spot.label+(state.nuts[i]==='open'?' – geöffnet':''));
  }
  if(spot.id==='drawer'&&state.flags.includes('drawerOpen'))b.classList.add('unlocked');
  if(spot.id==='safe'&&state.solved.includes('safe'))b.classList.add('unlocked');
 }
 if(state.scene==='hall'){
  const layer=$('.world-layer',root);
  layer.innerHTML='<div class="seal-slots">'+[1,2,3].map(i=>'<span class="seal-slot '+(state.seals.inserted.includes('seal'+i)?'filled':'')+'">'+i+'</span>').join('')+'</div>';
 }
}
