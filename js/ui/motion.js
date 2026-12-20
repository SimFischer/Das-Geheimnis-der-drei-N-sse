// Decorative motion between and around the scenes: crossfades, chapter titles, tap sparkles, items flying into the bag,
// celebrations. Never touches game state; everything is skipped when "Weniger Bewegung" or the system setting asks for calm.
const calm=()=>document.body.dataset.reduced==='true'||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Inside an open modal dialog only its own subtree is painted above the backdrop.
const layer=()=>{const d=document.getElementById('dialog');return d?.open?d:document.body;};
const fx=(cls,css='')=>{const el=document.createElement('i');el.className='fx '+cls;el.setAttribute('aria-hidden','true');el.style.cssText=css;layer().append(el);return el;};
const play=(el,frames,options)=>el.animate(frames,{fill:'both',...options}).finished.catch(()=>{}).finally(()=>el.remove());

let pointer=null;
globalThis.document?.addEventListener('pointerdown',e=>{
 pointer={x:e.clientX,y:e.clientY};
 if(calm()||e.pointerType==='mouse'&&e.button!==0)return;
 for(let i=0;i<6;i++){
  const a=i/6*Math.PI*2+Math.random()*.8,r=18+Math.random()*22,s=.5+Math.random()*.6;
  play(fx(i%3?'fx-spark':'fx-spark fx-star','left:'+e.clientX+'px;top:'+e.clientY+'px'),[
   {transform:'translate(-50%,-50%) scale('+s+') rotate(0)',opacity:1},
   {transform:'translate(calc(-50% + '+Math.cos(a)*r+'px),calc(-50% + '+(Math.sin(a)*r-8)+'px)) scale(0) rotate(140deg)',opacity:0}
  ],{duration:900+Math.random()*400,easing:'cubic-bezier(.2,.7,.3,1)'});
 }
},{capture:true,passive:true});

// Called before the scene DOM is replaced: the old picture stays on top and dissolves while the new one settles in.
const NUT_TRAVEL=new Set(['hall>castle','hall>village','castle>hall','village>hall']);
export function sceneChange(main,from,to,renderNew){
 const old=main.querySelector('.stage');
 if(calm()||!old||!from||from===to){renderNew();return;}
 const r=old.getBoundingClientRect(),ghost=old.cloneNode(true);
 ghost.classList.add('stage-ghost');ghost.setAttribute('aria-hidden','true');ghost.inert=true;
 ghost.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;margin:0;z-index:40;pointer-events:none';
 renderNew();
 document.body.append(ghost);
 const travel=NUT_TRAVEL.has(from+'>'+to),stage=main.querySelector('.stage');
 play(ghost,[{opacity:1,transform:'none',filter:'none'},{opacity:0,transform:'scale('+(travel?1.12:1.04)+')',filter:'blur(6px) brightness('+(travel?1.8:1)+')'}],{duration:travel?2000:1300,easing:'ease-in-out'});
 stage?.classList.add('entering');setTimeout(()=>stage?.classList.remove('entering'),2000);
 stage?.animate([{opacity:0,transform:'scale(1.05)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'none'}],{duration:travel?2400:1600,easing:'cubic-bezier(.25,.6,.2,1)'});
 if(travel)play(fx('fx-travel'),[{opacity:0},{opacity:1,offset:.3},{opacity:0}],{duration:2600,easing:'ease-in-out'});
}

// Chapter title cards, once per device and game (reset with the save).
const TITLES={
 exterior:['Ein Weihnachtsabenteuer für zwei','Das Geheimnis der drei Nüsse'],
 study:['Kapitel I','Das Geheimnis des Schatzmeisters','kapitel-1'],
 castle:['Kapitel II','Das Märchenschloss','kapitel-2'],
 village:['Kapitel III','Die Nacht der Geheimnisse','kapitel-3']
};
const seenKey='drei-nuesse.titles';
const seen=()=>{try{return JSON.parse(localStorage.getItem(seenKey)||'[]');}catch{return [];}};
export function resetTitles(){try{localStorage.removeItem(seenKey);}catch{}}
export function chapterTitle(scene,{tone}={}){
 const t=TITLES[scene],list=seen();if(!t||list.includes(scene))return;
 try{localStorage.setItem(seenKey,JSON.stringify([...list,scene]));}catch{}
 if(calm())return;
 const card=document.createElement('div');card.className='chapter-card';card.setAttribute('role','status');
 card.innerHTML='<span class="amb-snow" aria-hidden="true"><i></i><i></i></span><div class="cc-inner">'+(t[2]?'<img class="cc-art" alt="" src="assets/layers/'+t[2]+'.png">':'')+'<span class="cc-orn" aria-hidden="true">❦</span><small></small><h2></h2><span class="cc-line" aria-hidden="true"></span></div>';
 card.querySelector('small').textContent=t[0];card.querySelector('h2').textContent=t[1];
 document.body.append(card);tone?.();
 const close=()=>{card.onclick=null;card.classList.add('leaving');setTimeout(()=>card.remove(),900);};
 card.onclick=close;setTimeout(close,t[2]?6000:4600);
}

// A found item flies from the last touch into the bag.
let wobbleLater=false;
export function itemFound(icon){
 const bag=document.getElementById('bag');if(!bag)return;
 const wobble=()=>bag.animate([{transform:'none'},{transform:'rotate(-9deg) scale(1.15)'},{transform:'rotate(7deg) scale(1.08)'},{transform:'none'}],{duration:600,easing:'ease-out'});
 if(calm())return;
 const b=bag.getBoundingClientRect(),from=pointer||{x:innerWidth/2,y:innerHeight/2},to={x:b.left+b.width/2,y:b.top+b.height/2};
 const el=fx('fx-item','left:0;top:0');el.innerHTML=icon;
 const mid={x:(from.x+to.x)/2,y:Math.min(from.y-70,to.y)-80};
 const at=(p,s)=>'translate('+p.x+'px,'+p.y+'px) translate(-50%,-50%) scale('+s+')';
 const inDialog=layer()!==document.body;
 const lift={x:from.x,y:from.y-70};
 play(el,[{transform:at(from,.3),opacity:0},{transform:at(lift,1.3),opacity:1,offset:.22,easing:'ease-in-out'},{transform:at({x:lift.x,y:lift.y-10},1.35),opacity:1,offset:.42,easing:'ease-in-out'},{transform:at(mid,1),opacity:1,offset:.75,easing:'ease-in-out'},{transform:at(to,.35),opacity:.15}],{duration:3200,easing:'linear'})
  .then(()=>{if(inDialog&&document.getElementById('dialog')?.open)wobbleLater=true;else wobble();});
 document.getElementById('dialog')?.addEventListener('close',()=>{if(wobbleLater){wobbleLater=false;setTimeout(wobble,150);}},{once:true});
}

// Golden burst when a riddle is solved; bigger for a seal.
export function celebrate(big=false){
 if(calm())return;
 const host=layer(),box=host===document.body?(document.querySelector('.stage')||document.body).getBoundingClientRect():host.getBoundingClientRect();
 const cx=box.left+box.width/2,cy=box.top+box.height*.42,n=big?42:24;
 play(fx('fx-glow','left:'+cx+'px;top:'+cy+'px'),[{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:.9,offset:.25},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:big?3200:2400,easing:'ease-out'});
 for(let i=0;i<n;i++){
  const a=Math.random()*Math.PI*2,r=(big?160:110)+Math.random()*(big?220:140),s=.9+Math.random()*(big?1.5:1),d=2400+Math.random()*(big?1800:1200);
  play(fx(i%3?'fx-spark':'fx-spark fx-star','left:'+cx+'px;top:'+cy+'px'),[
   {transform:'translate(-50%,-50%) scale(0)',opacity:1},
   {transform:'translate(calc(-50% + '+Math.cos(a)*r*.7+'px),calc(-50% + '+Math.sin(a)*r*.7+'px)) scale('+s+') rotate(90deg)',opacity:1,offset:.35},
   {transform:'translate(calc(-50% + '+Math.cos(a)*r+'px),calc(-50% + '+(Math.sin(a)*r+70)+'px)) scale(0) rotate(220deg)',opacity:0}
  ],{duration:d,delay:Math.random()*(big?700:400),easing:'cubic-bezier(.15,.75,.35,1)'});
 }
}

// Content changing inside an already open dialog turns like a page.
export function pageTurn(body){if(!calm())body.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});}
