import {INTRO,TASKS} from '../../data/workshop.js';
import {mountWorkshop,mountPaperReward} from './workshop.js';
import {svgPaper} from './paper-art.js';
import {button,notify,openDialog} from './dom.js';
export function createChapter3({getState,dispatch,scene,render,mechanic,services,setContext,paragraph}){
 function work(){mechanic('Das Musterbuch',mountWorkshop,{onReward:reward,setContext});}
 function reward(animate=false){mechanic('Ein Schlüssel aus Papier und Weihnachtszauber',mountPaperReward,{animate,onCollected:()=>scene('village')});}
 function destination(id){
  if(id==='workshop')return scene('workshop');
  if(id==='church')return openDialog(getState().flags.includes('churchOpen')?'Die Kirche ist geöffnet':'Die Kirchentür',root=>{
   paragraph(root,getState().flags.includes('churchOpen')?'Der Papierschlüssel passt. Die Tür öffnet sich zum warmen Licht der Kirche. Hier endet vorerst euer Weg; die musikalische Prüfung folgt in einer späteren Spielversion.':'Die Kirche ist verschlossen. In der Papierwerkstatt wartet vielleicht der passende Schlüssel.');
   button('Im Dorf weitersehen',()=>scene('village'),root);
  });
  if(id==='machine')return notify('Das Maschinenhaus ist verschlossen. Sein Schlüssel wird erst später zu finden sein.');
 }
 return {
  destination,
  activate(id){
   if(id==='nut3'){
    setContext('village');if(!dispatch({type:'nut3'}).ok)return true;
    openDialog('Die dritte Haselnuss',root=>{
     const nut=document.createElement('div');nut.className='third-nut';nut.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 12C-6 15 13 90 50 95Z" fill="#8b5930" stroke="#d9ac63" stroke-width="2"/><path d="M50 12C106 15 87 90 50 95Z" fill="#a77743" stroke="#d9ac63" stroke-width="2"/></svg>';root.append(nut);const c=new AbortController();
     services.animate(nut,[{transform:'scale(.9) rotate(-8deg)'},{transform:'scale(1.1) rotate(8deg)'},{transform:'scale(1)'}],{duration:900,signal:c.signal});nut.classList.add('split');
     paragraph(root,'Die Nuss öffnet sich. Hinter dem Herrenhaus liegt ein verschneites Dorf. In einer Werkstatt brennt noch Licht.');button('Zum Winterdorf',()=>scene('village'),root,'primary');return ()=>{c.abort();render();};
    });return true;
   }
   if(['village','workshop'].includes(id)){setContext(id==='village'?'village':getState().workshop.task);scene(id);return true;}
   if(id==='workbench'){
    openDialog('Die Papiermeisterin',root=>{paragraph(root,INTRO);button('Das Musterbuch öffnen',work,root,'primary');});return true;
   }
   if(id==='workshopChest'){if(getState().workshop.reward!=='locked')reward(false);else notify('Die Schatulle wartet, bis eure drei Arbeiten vollendet sind.');return true;}
   return false;
  },
  journal(root){
   if(!getState().workshop.done.length)return;
   const section=document.createElement('article');section.innerHTML='<h3>Das Musterbuch</h3>';
   paragraph(section,getState().workshop.done.map(id=>TASKS[id][0]).join(' · '));
   if(getState().workshop.done.includes('card')){const art=document.createElement('div');art.className='journal-card';art.innerHTML=svgPaper(getState().workshop.documents.card.present);section.append(art);}
   if(getState().flags.includes('churchOpen'))paragraph(section,'Der Papierschlüssel öffnet die Kirche.');root.append(section);
  },
  host(root){
   paragraph(root,'Werkstatt: Kranz im Musterbuch · Papierlagen A gerade, B 90° rechts · Karte mit drei Motiven, zwei Stempelfarben und einem Stanzmotiv.');
   for(const [id,[label]] of Object.entries(TASKS))button(label+' freigeben',()=>{
    if(getState().nuts[2]!=='open')return notify('Zuerst Kapitel II abschließen und die dritte Haselnuss öffnen.');
    if(dispatch({type:'w.host',task:id}).ok){render();notify('Arbeit im Musterbuch bewahrt.');}
   },root);
  }
 };
}
