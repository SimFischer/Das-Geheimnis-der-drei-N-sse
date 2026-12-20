// Purely decorative light above a scene: flickering fire and candles, snow outside the windows. No state, no input.
import {AMBIENT} from '../../data/ambient.js';
// Painted foreground layers close to the camera; transparent in the middle, so the scene and its objects stay free.
const FRONT={exterior:'tannen',castle:'tannen',clearing:'tannen',village:'tannen',hall:'girlande',church:'kirche'};
const box=([x,y,w,h])=>'left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;';
export function decorateAmbient(root,id){
 const a=AMBIENT[id],stage=root.querySelector('.stage');if(!a||!stage)return;
 const src=stage.querySelector('.scene-background')?.getAttribute('src'),el=document.createElement('div');
 el.className='ambient';el.setAttribute('aria-hidden','true');
 // Uneven periods and negative delays keep neighbouring flames from pulsing together.
 const light=cls=>([x,y],i)=>'<i class="'+cls+'" style="left:'+x+'%;top:'+y+'%;--d:'+(2.1+i*7%5*.43).toFixed(2)+'s;--o:-'+(i*1.37%4).toFixed(2)+'s"></i>';
 el.innerHTML=(a.windows||[]).map(r=>'<span class="amb-window" style="'+box(r)+'"><i></i></span>').join('')
  +(a.fires||[]).map(r=>{const [x,y,w,h]=r,bg='background-image:url(\''+src+'\');background-size:'+10000/w+'% '+10000/h+'%;background-position:'+x/(100-w)*100+'% '+y/(100-h)*100+'%';
   return '<span class="amb-fire" style="'+box(r)+'"><i class="amb-heat"></i><i class="amb-flame" style="'+bg+'"></i><i class="amb-flame two" style="'+bg+'"></i>'+[18,36,52,66,80].map((s,i)=>'<i class="amb-ember" style="left:'+s+'%;--d:'+(2.6+i%3*.9)+'s;--o:-'+i*.8+'s;--sx:'+(i%2?9:-7)+'px"></i>').join('')+'</span>';}).join('')
  +(a.snow?'':'<i class="amb-sweep"></i>'+Array.from({length:14},(_,i)=>'<i class="amb-dust" style="left:'+(7+i*37%86)+'%;top:'+(18+i*23%62)+'%;--d:'+(11+i%5*2.3).toFixed(1)+'s;--o:-'+(i*1.9).toFixed(1)+'s;--dx:'+(i%2?5:-4)+'cqw;--dy:'+(i%3?-7:5)+'cqw"></i>').join(''))
  +(a.candles||[]).map(light('amb-candle')).join('')+(a.lamps||[]).map(light('amb-candle amb-lamp')).join('')+(a.snow?'<span class="amb-snow"><i></i><i></i></span>':'')+(FRONT[id]?'<img class="amb-front amb-front-'+FRONT[id]+'" alt="" src="assets/layers/vordergrund-'+FRONT[id]+'.png">':'');
 stage.querySelector('.scene-background').after(el);
}