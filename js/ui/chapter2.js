import {GUESTS,INTRO,REVEAL,EVIDENCE,PROMPTS,C2_HINTS} from '../../data/chapter2.js';
import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {mount as wardrobe} from '../mechanics/wardrobe.js';
import {mount as aim} from '../mechanics/aim.js';
import {mount as investigation} from '../mechanics/investigation.js';
import {mount as creativity} from '../mechanics/creativity.js';
import {mount as lock} from '../mechanics/lock.js';
import {button,openDialog,notify,symbol} from './dom.js';
import {figureArt,objectArt} from './objects.js';
import {guestPath} from '../core/scenes.js';
export function createChapter2(api){
 const {getState,dispatch,scene,render,mechanic,services,setContext,paragraph}=api;
 function reward(title,text,art,next){
  render();openDialog(title,root=>{
   const c=new AbortController(),visual=document.createElement('div');visual.className='chapter-reward';visual.innerHTML=art;root.append(visual);paragraph(root,text);
   services.animate(visual,[{opacity:0,transform:'translateY(25px) rotateX(40deg)'},{opacity:1,transform:'none'}],{duration:1200,signal:c.signal});
   const lid=visual.querySelector('.object-lid');
   if(lid)services.animate(lid,[{transform:'none'},{transform:'translateY(-18px) rotate(-12deg)'}],{duration:1500,signal:c.signal}).then(()=>{if(!c.signal.aborted)lid.style.transform='translateY(-18px) rotate(-12deg)';});
   services.tone(660);
   button('Weiter',next,root,'primary');return ()=>c.abort();
  });
 }
 function dress(){
  setContext('wardrobe');mechanic('Die drei Verwandlungen',wardrobe,{onDone:unlocked=>{
   if(unlocked)reward('Die Schatulle öffnet sich','Ein märchenhaftes Armbrustzeichen weist den Weg zur Waldlichtung.',objectArt('chest'),()=>scene('clearing'));
   else scene('clearing');
  }});
 }
 function shooting(){
  setContext('aim');mechanic('Die Meisterschützin',aim,{onDone:()=>{
   if(getState().scene!=='clearing')return;
   reward('Eine Einladung zum Maskenball','Einladung zum königlichen Maskenball – heute Abend im großen Saal.',objectArt('letter'),()=>scene('ballroom'));
  }});
 }
 function guest(id){
  const g=GUESTS.find(g=>g.id===id);if(!g)return;
  setContext('investigation');openDialog(g.name+' · '+g.mask,root=>{
   const portrait=document.createElement('div');portrait.className='guest-portrait';
   const reveal=id==='D'&&getState().solved.includes('investigation'),path=guestPath(g,reveal);
   portrait.innerHTML=AVAILABLE_ASSETS.includes(path)?'<img alt="" src="'+path+'">':figureArt(g.color,!reveal,g.slug);root.append(portrait);
   paragraph(root,INTRO);
   for(const topic of ['wardrobe','terrace'])button(topic==='wardrobe'?'Was wisst ihr über die Garderobe?':'Was geschah auf der Terrasse?',()=>{
    if(dispatch({type:'c2.hear',guest:id,topic}).ok){
     const statement=document.createElement('blockquote');statement.textContent='„'+g[topic]+'“';root.querySelector('blockquote')?.remove();root.append(statement);
     notify('Aussage im Notizbuch gespeichert.');
    }
   },root);
   button('Zum Notizbuch',api.journal,root);button('Vermutung vortragen',proof,root);
  });
 }
 function proof(){
  setContext('investigation');
  if(getState().solved.includes('investigation'))return creative();
  mechanic('Zwei Spuren, eine Identität',investigation,{onSolved:()=>{
   const g=GUESTS.find(g=>g.id==='D'),path=guestPath(g,true);
   reward('Die Hüterin legt ihre Maske ab',REVEAL,AVAILABLE_ASSETS.includes(path)?'<img alt="Fräulein Silbermond ohne Maske" src="'+path+'">':figureArt(g.color,false),creative);
  }});
 }
 function creative(){
  setContext('creativity');if(!getState().solved.includes('investigation'))return notify('Findet zuerst die Hüterin der zweiten Nuss.');
  mechanic('Die Prüfung der Kreativität',creativity,{onCode:chest});
 }
 function chest(){
  setContext('fairytale');
  if(!getState().solved.includes('investigation'))return notify('Die Hüterin weiß, wie ihr die Truhe öffnen könnt.');
  if(getState().solved.includes('fairytale'))return reward('Siegel II ist gefunden','Die dritte Nuss wartet in der Halle.',symbol('seal'),()=>scene('hall'));
  if(getState().chapter2.creativity.values.some(v=>v===null))return creative();
  const digits=Array.from({length:10},(_,i)=>({id:String(i),label:String(i),icon:false}));
  mechanic('Die Märchentruhe',lock,{
   definition:{options:Array.from({length:4},()=>digits),submitLabel:'Märchentruhe öffnen'},
   getValues:()=>getState().chapter2.chest,onChange:(index,delta)=>dispatch({type:'c2.chestWheel',index,delta}),
   onTry:()=>{if(dispatch({type:'c2.chestCheck'}).ok)reward('Das zweite goldene Siegel','Die Märchentruhe öffnet sich im warmen Licht. Nehmt Siegel II mit zurück zur Weihnachtshalle.',objectArt('chest')+symbol('seal'),()=>scene('hall'));}
  });
  button('Gewürfelte Vorgaben ansehen',creative,document.querySelector('#dialog-body'));
 }
 return {
  activate(id){
   if(id==='nut2'){
    if(getState().nuts[1]==='open'){scene('castle');return true;}
    if(dispatch({type:'nut2'}).ok){render();reward('Die zweite Nuss öffnet sich','Ein winterliches Schlossportal erscheint.',objectArt('nut'),()=>scene('castle'));}return true;
   }
   if(id==='nut3'){notify(getState().nuts[2]==='available'?'Die dritte Nuss leuchtet. Kapitel III folgt in einer späteren Entwicklungsphase.':'Die dritte Nuss wartet auf das zweite Siegel.');return true;}
   if(id==='castleDoor'){scene('wardrobe');return true;}
   if(['castle','wardrobe','clearing','ballroom'].includes(id)){scene(id);return true;}
   if(id==='dress'){dress();return true;}if(id==='aim'){shooting();return true;}
   if(id.startsWith('guest-')){guest(id.slice(6));return true;}
   if(id==='case'){proof();return true;}
   if(id==='fairytale'){chest();return true;}
   if(id==='wardrobeBook'||id==='terraceLetter'){
    setContext('investigation');const topic=id==='wardrobeBook'?'wardrobe':'terrace';
    if(dispatch({type:'c2.find',id:topic}).ok)openDialog(topic==='wardrobe'?'Garderobenbuch':'Terrassenbrief',root=>paragraph(root,EVIDENCE[topic]));
    return true;
   }
   return false;
  },
  journal(root){
   const c=getState().chapter2;
   for(const topic of ['wardrobe','terrace']){
    const heading=document.createElement('h3');heading.textContent=topic==='wardrobe'?'Maskenball · Garderobe':'Maskenball · Terrasse';
    if(c.investigation.found.includes(topic)||c.investigation.heard.some(v=>v.endsWith('.'+topic)))root.append(heading);
    if(c.investigation.found.includes(topic))paragraph(root,EVIDENCE[topic]);
    for(const g of GUESTS)if(c.investigation.heard.includes(g.id+'.'+topic))paragraph(root,g.name+': „'+g[topic]+'“');
   }
   if(c.creativity.values.some(v=>v!==null)){
    const h=document.createElement('h3');h.textContent='Eure Weihnachtsgeschichte';root.append(h);
    c.creativity.values.forEach((v,i)=>{if(v!==null)paragraph(root,['Genre','Hauptfigur','Wendung'][i]+': '+PROMPTS[i][v]);});
   }
  },
  hints:C2_HINTS
 };
}
