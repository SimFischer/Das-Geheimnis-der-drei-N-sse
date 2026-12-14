import {sealArt} from '../ui/seal.js';
import {CHEST_LAYOUT} from '../../data/finale.js';
import {SCENES} from '../../data/scenes.js';
import {GUESTS} from '../../data/chapter2.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {VILLAGE_ART} from '../../data/village.js';
import {BELLS} from '../../data/music.js';
import {bellArt} from '../ui/music-art.js';
import {button,$} from '../ui/dom.js';
import {objectArt,figureArt} from '../ui/objects.js';
import {materialArt} from '../ui/materials.js';
import {outfit} from '../mechanics/wardrobe.js';
import {stagedObject} from '../ui/staged-object.js';
import {ROUTES,guidance} from '../../data/presentation.js';
const objectFiles={chest:'assets/objects/weihnachtskiste.png',safe:'assets/objects/tresor.png',letter:'assets/objects/brief-versiegelt.png',book:'assets/objects/notizbuch-offen.png'};
export function guestPath(guest,revealed=false){return 'assets/characters/gast-'+(guest.id==='D'&&revealed?'eule-enttarnt':guest.slug)+'.png';}
export function renderScene(root,state,activate,selected=null){
 const scene=SCENES[state.scene];
 root.innerHTML='<div class="scene-heading"><h1></h1><p class="scene-instruction" aria-live="polite"></p><div class="scene-nav"></div></div><div class="stage"><img class="scene-background" alt=""><div class="world-layer"></div></div>';
 $('h1',root).textContent=scene.title;$('.scene-background',root).src=state.scene==='village'&&AVAILABLE_ASSETS.includes(VILLAGE_ART.background)?VILLAGE_ART.background:scene.background;
 const nav=$('.scene-nav',root),stage=$('.stage',root);stage.dataset.scene=state.scene;
 stage.classList.toggle('music-restored',state.scene==='church'&&state.solved.includes('bells'));
 const help=button('Objekte zeigen',()=>{stage.classList.toggle('show-hotspots');help.setAttribute('aria-pressed',stage.classList.contains('show-hotspots'));},nav);
 help.setAttribute('aria-pressed','false');
 for(const spot of scene.spots){
 if(spot.staging){
  let path,artHTML,definition=spot;
  if(spot.id==='costumeFigure')artHTML=outfit(state.solved.includes('wardrobe')?[2,2,2]:null);
  else if(spot.staging.actor){const guest=GUESTS.find(g=>'guest-'+g.id===spot.id);path=guestPath(guest,state.solved.includes('investigation'));}
  if(spot.id==='fairytale')artHTML=materialArt('fairytale',{open:state.solved.includes('fairytale')});
  if(spot.id==='safe')artHTML=materialArt('safe',{open:state.solved.includes('safe')});
  if(spot.id.startsWith('nut')){const index=Number(spot.id.at(-1))-1,opened=state.nuts[index]==='open';definition={...spot,label:spot.label+(opened?' – geöffnet':''),staging:{...spot.staging,sprite:opened?'nutOpen':'nut'}};}
  const placed=stagedObject(stage,definition,{activate,path,artHTML});
  if(spot.id.startsWith('nut')){const i=Number(spot.id.at(-1))-1;placed.classList.add('placed-nut');placed.classList.toggle('available',i===0?state.flags.includes('letterRead')&&state.nuts[0]==='closed':state.nuts[i]==='available');}
  continue;
 }
 const b=button('',()=>activate(spot.action),stage,'hotspot world-object'+(spot.art?' with-art':''));
 b.style.cssText='left:'+spot.x+'%;top:'+spot.y+'%;width:'+spot.w+'%;height:'+spot.h+'%';
 b.dataset.hotspot=spot.id;b.setAttribute('aria-label',spot.label);
 if(spot.art){
 let path=objectFiles[spot.art],fallback=objectArt(spot.art);
 if(spot.art==='bells')fallback='<div class="world-bells">'+BELLS.map(b=>bellArt(b)).join('')+'</div>';
 if(spot.art==='nut')path='assets/objects/haselnuss-'+(state.nuts[Number(spot.id.at(-1))-1]==='open'?'offen':'geschlossen')+'.png';
 if(spot.art==='figure')fallback=outfit(state.solved.includes('wardrobe')?[2,2,2]:null);
 if(spot.art==='guest'){const g=GUESTS.find(g=>'guest-'+g.id===spot.id);const revealed=g.id==='D'&&state.solved.includes('investigation');path=guestPath(g,revealed);fallback=figureArt(g.color,!revealed,g.slug);}
 b.innerHTML=path&&AVAILABLE_ASSETS.includes(path)?'<img alt="" src="'+path+'">':fallback;
 if(spot.id==='chest')b.innerHTML='<div class="chest-art"><span class="chest-mount">'+materialArt('christmas',{open:state.finale?.completed})+CHEST_LAYOUT.sockets.map((p,i)=>'<span style="left:'+p.x+'%;top:'+p.y+'%" class="seal-slot '+(state.seals.inserted.includes('seal'+(i+1))?'filled':'')+'">'+(state.seals.inserted.includes('seal'+(i+1))?sealArt(i):'')+'</span>').join('')+'</span></div>';
 if(spot.id==='safe')b.innerHTML=materialArt('safe',{open:state.solved.includes('safe')});
 if(spot.id==='fairytale')b.innerHTML=materialArt('fairytale',{open:state.solved.includes('fairytale')});
 }
 const label=document.createElement('span');label.className='hotspot-label';label.textContent=spot.label;b.append(label);
 if(spot.id.startsWith('nut')){
 const i=Number(spot.id.at(-1))-1;b.classList.add('nut');
 b.classList.toggle('available',i===0?state.flags.includes('letterRead')&&state.nuts[0]==='closed':state.nuts[i]==='available');
 b.classList.toggle('opened',state.nuts[i]==='open');
 b.setAttribute('aria-label',spot.label+(state.nuts[i]==='open'?' – geöffnet':''));
 }
 if((spot.id==='drawer'&&state.flags.includes('drawerOpen'))||(spot.id==='safe'&&state.solved.includes('safe')))b.classList.add('unlocked');
 }
 for(const route of ROUTES[state.scene]||[]){
  if(route.requires&&!state.seals.earned.includes(route.requires))continue;
  const b=button('',()=>activate(route.action),stage,'world-route');b.dataset.hotspot='route-'+route.action;
  b.style.cssText='left:'+route.x+'%;top:min('+route.y+'%,calc(100% - 52px))';
  b.innerHTML='<svg viewBox="0 0 48 32" aria-hidden="true"><path d="'+(route.back?'M44 16H5m13-12L5 16l13 12':'M4 16h39M30 4l13 12-13 12')+'"/></svg><span></span>';
  b.querySelector('span').textContent=route.label;
 }
 const cue=guidance(state,selected);$('.scene-instruction',root).textContent=cue.text;
 if(cue.spot){const target=root.querySelector('[data-hotspot="'+cue.spot+'"]');target?.classList.add('story-cue');target?.closest('.placed-object')?.classList.add('has-cue');}
 document.querySelectorAll('header .story-tool').forEach(b=>b.classList.toggle('story-cue',b.id===cue.tool));
 for(const id of ['entrance','castleDoor'])root.querySelector('[data-hotspot="'+id+'"]')?.classList.add('world-door');
 root.querySelector('[data-hotspot="case"]')?.classList.add('world-action');
 if(state.scene==='hall'&&!AVAILABLE_ASSETS.includes(objectFiles.chest))$('.world-layer',root).innerHTML='<div class="seal-slots">'+[1,2,3].map(i=>'<span class="seal-slot '+(state.seals.inserted.includes('seal'+i)?'filled':'')+'">'+i+'</span>').join('')+'</div>';
 if(state.scene==='machine'&&state.flags.includes('cooperationOpen'))$('.world-layer',root).innerHTML='<div class="control-lamps world-lamps"><i></i><i></i><i></i><i></i></div>';
}
