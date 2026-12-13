import {ROOM,SPRITES,spriteRect,hitPolygon} from '../../data/staging.js';
import {button} from './dom.js';
// Art and hit area are independent: a small letter can still have a 48px target.
// The alpha bounds align the actual soles/base with the illustrated surface.
export function stagedObject(stage,spot,{activate,path,artHTML}){
 const p=spot.staging,sprite=SPRITES[p.sprite],rect=spriteRect(sprite,p);
 const wrap=document.createElement('div');wrap.className='placed-object '+(p.actor?'placed-actor':'placed-prop');wrap.dataset.object=spot.id;
 wrap.style.cssText='left:'+rect.x/ROOM.width*100+'%;top:'+rect.y/ROOM.height*100+'%;width:'+rect.width/ROOM.width*100+'%;height:'+rect.height/ROOM.height*100+'%;z-index:'+(p.actor?10+Math.round(p.y/10):p.depth??3)+';--foot-x:'+rect.footX+'%;--foot-y:'+rect.footY+'%;--shadow-width:'+((p.shadow??.7)*100)+'%;--prop-tilt:'+(p.tilt||0)+'deg';
 const shadow=document.createElement('span');shadow.className='contact-shadow';wrap.append(shadow);
 const visual=document.createElement('span');visual.className='placed-visual';wrap.append(visual);
 const canvas=document.createElement('span');canvas.className='sprite-canvas';const [x,y,w,h]=sprite.bounds;
 canvas.style.cssText='left:'+(-x/w*100)+'%;top:'+(-y/h*100)+'%;width:'+sprite.size[0]/w*100+'%;height:'+sprite.size[1]/h*100+'%';
 if(artHTML)canvas.innerHTML=artHTML;else{const image=document.createElement('img');image.src=path||sprite.path;image.alt='';image.draggable=false;canvas.append(image);}visual.append(canvas);
 const hit=button('',()=>activate(spot.action),wrap,'hotspot world-object placed-hit');hit.dataset.hotspot=spot.id;hit.setAttribute('aria-label',spot.label);
 if(p.actor&&sprite.bands)hit.style.clipPath=hitPolygon(sprite);
 const label=document.createElement('span');label.className='hotspot-label';label.textContent=spot.label;wrap.append(label);stage.append(wrap);
 return wrap;
}
