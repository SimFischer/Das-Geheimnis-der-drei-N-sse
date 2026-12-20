import {sealArt} from './ui/seal.js';
import {LETTER,MESSAGE,ITEMS,HINTS,CARDS,CLUES,SAFE} from '../data/game.js';
import {transition} from './core/state.js';
import {createPersistence} from './core/save.js';
import {createServices} from './core/services.js';
import {SCENE_SONG} from '../data/melodies.js';
import {renderScene} from './core/scenes.js';
import {$,button,esc,openDialog,closeDialog,initDialog,notify,clearNotifications,symbol} from './ui/dom.js';
import {createFullscreen} from './core/fullscreen.js';
import {restartedState,RESTART_WARNING} from './core/restart.js';
import {mount as balance,relation} from './mechanics/balance.js';
import {mount as cipher,legend} from './mechanics/cipher.js';
import {mount as lock} from './mechanics/lock.js';
import {createChapter2} from './ui/chapter2.js';
import {C2_HINTS} from '../data/chapter2.js';
import {WORKSHOP_HINTS,TASKS} from '../data/workshop.js';
import {createChapter3} from './ui/chapter3.js';
import {mountVillage} from './ui/village.js';
import {MUSIC_HINTS} from '../data/music.js';
import {MACHINE_HINTS} from '../data/machine.js';
import {createMusicChapter} from './ui/music-chapter.js';
import {bindAudioLifecycle} from './core/audio.js';
import {materialArt,assetOr,decorateMaterials} from './ui/materials.js';
import {createFinale} from './ui/finale.js';
import {decorateAmbient} from './ui/ambient.js';
import {sceneChange,chapterTitle,resetTitles,itemFound,celebrate} from './ui/motion.js';

const persistence=createPersistence();const loaded=persistence.load();let state=loaded.state;
let selectedItem=null,context=({study:'balance',wardrobe:'wardrobe',clearing:'aim',ballroom:'investigation',village:'village',workshop:state.workshop.task,church:'carols',machine:'sequencer'})[state.scene]||'prologue',hostUnlocked=false;
const services=createServices(()=>state.settings);
bindAudioLifecycle(services.audio);
const configKey='drei-nuesse.host.local.v1';let photoHint='';
let chestCode='2412';
try{photoHint=localStorage.getItem(configKey)||'';hostUnlocked=sessionStorage.getItem('drei-nuesse.host')==='open';}catch{}
try{const code=localStorage.getItem('drei-nuesse.chestCode');if(/^\d{4}$/.test(code))chestCode=code;}catch{}
const c2=createChapter2({getState:()=>state,dispatch,scene,render,mechanic,services,setContext:value=>context=value,paragraph,journal});
const c3=createChapter3({getState:()=>state,dispatch,scene,render,mechanic,services,setContext:value=>context=value,paragraph});
const music=createMusicChapter({getState:()=>state,dispatch,scene,render,mechanic,services,setContext:value=>context=value,paragraph});
let villageInstance=null;
const finale=createFinale({getState:()=>state,dispatch,services,render:()=>render(),clearSelection:id=>{if(selectedItem===id)selectedItem=null;}});
function save(){
 const ok=persistence.save(state);$('#save-status').textContent=ok?'Auf diesem Gerät gespeichert':'Nur in dieser Sitzung · Speichern nicht möglich';return ok;
}
function dispatch(action){
 const result=transition(state,action,{chestCode});
 if(!result.ok){notify(result.message);return result;}
 const before=state;state=result.state;
 if(!String(action.type).startsWith('host')){
  let found=false;for(const id of state.inventory)if(!before.inventory.includes(id)&&!id.startsWith('seal')){itemFound(itemIcon(id));found=true;}
  const seal=state.seals.earned.length>before.seals.earned.length;
  if(seal||state.solved.length>before.solved.length)setTimeout(()=>celebrate(seal),120);
  // Music-box motif after the call site's own tone: a seal wins over an item, an item over a step.
  if(seal||found)setTimeout(()=>services.play(seal?'seal':'item'),160);
 }
document.body.dataset.reduced=state.settings.reducedMotion;save();$('#bag-count').textContent=state.inventory.length;return result;
}
let shownScene=null;
function render(){villageInstance?.destroy();villageInstance=null;document.body.dataset.reduced=state.settings.reducedMotion;const from=shownScene;shownScene=state.scene;sceneChange($('#main'),from,state.scene,()=>{renderScene($('#main'),state,activate,selectedItem);decorateAmbient($('#main'),state.scene);finale.decorate($('#main'));});if(from!==state.scene)chapterTitle(state.scene,{tone:()=>services.play('chapter')});services.box.setSong(SCENE_SONG[state.scene]);if(state.scene==='village')villageInstance=mountVillage({root:$('#main'),getState:()=>state,dispatch,onDestination:c3.destination});$('#bag-count').textContent=state.inventory.length;$('#bag').classList.toggle('has-selection',Boolean(selectedItem));}
function scene(id){villageInstance?.pause();services.stop();if(dispatch({type:'scene',id}).ok){closeDialog();selectedItem=null;context=({study:'balance',wardrobe:'wardrobe',clearing:'aim',ballroom:'investigation',village:'village',workshop:state.workshop.task,church:'carols',machine:'sequencer'})[id]||'prologue';render();$('#main').focus();}}
function paragraph(root,text){const p=document.createElement('p');p.className='prose';p.textContent=text;root.append(p);return p;}
function mechanic(title,mount,extra={}){
 villageInstance?.pause();
 openDialog(title,root=>{
  const controller=new AbortController();
  const instance=mount({root,getState:()=>state,dispatch,services,signal:controller.signal,...extra});
  decorateMaterials(root);
  return ()=>{controller.abort();instance?.destroy();services.stop();};
 });
}
function useOn(target){
 if(!selectedItem)return false;
 const r=dispatch({type:'use',item:selectedItem,target});
 if(r.ok){selectedItem=null;render();services.tone(440);}
 return r.ok;
}
function letter(){
 openDialog('Ein Brief von Sven und Simon',root=>{
  root.classList.add('letter-paper');LETTER.split('\n\n').forEach(t=>paragraph(root,t));
  button('Brief gelesen',()=>{dispatch({type:'letter'});closeDialog();render();},root,'primary');
  return ()=>root.classList.remove('letter-paper');
 });
}
function showCipher(){
 context='cipher';
 if(state.solved.includes('cipher'))return showPhoto();
 mechanic('Die geheime Botschaft',cipher,{
  showLegend:()=>openDialog('Das gerahmte Alphabet',root=>{legend(root);button('Zur Botschaft',showCipher,root);}),
  onSolved:()=>{
   render();
   openDialog('Die Zeichen werden zu Worten',root=>{
    const text=paragraph(root,MESSAGE);text.classList.add('revealed-text');const c=new AbortController();
    services.animate(text,[{opacity:0,filter:'blur(8px)'},{opacity:1,filter:'blur(0)'}],{signal:c.signal});services.tone();
    button('Der Fotospur folgen',showPhoto,root,'primary');return ()=>c.abort();
   });
  }
 });
}
function showPhoto(){
 context='photo';
 if(!state.solved.includes('cipher'))return notify('Ein leerer Rahmen. Vielleicht führt euch eine Botschaft zu seinem Geheimnis.');
 openDialog('Wo Erinnerungen an der Wand hängen',root=>{
  paragraph(root,MESSAGE);paragraph(root,'Manche Schätze findet man nicht in diesem Haus. Schaut euch dort um, wo eure eigenen Erinnerungen an der Wand hängen.');
  paragraph(root,photoHint||'Simon nennt euch persönlich das gesuchte Foto. Fragt ihn nach dem Umschlag, wenn das Versteck nicht zugänglich ist.');
  button('Zurück zum Tresor',showSafe,root,'primary');
 });
}
function showSafe(){
 context='safe';
 if(state.solved.includes('safe'))return rewardSafe(false);
 mechanic('Der Tresor des Schatzmeisters',lock,{
  definition:SAFE,getValues:()=>state.lock,onChange:(index,delta)=>dispatch({type:'wheel',index,delta}),
  onTry:()=>{if(dispatch({type:'safeCheck'}).ok){render();rewardSafe(true);}else{const row=$('.wheels');if(row)services.animate(row,[{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:280});}}
 });
 const intro=document.createElement('p');intro.textContent='Vier Zeichen hüten den Schatz. Nur einmal darf jedes von ihnen erscheinen. Die richtige Reihenfolge steht nicht in diesem Raum.';$('#dialog-body').prepend(intro);
}
function rewardSafe(animate){
 openDialog('Das erste goldene Siegel',root=>{
  root.innerHTML='<div class="safe-reveal illustrated-safe">'+materialArt('safe',{open:!animate})+'</div>';
  $('.material',root).insertAdjacentHTML('beforeend','<div class="safe-seal">'+sealArt(0)+'</div>');
  paragraph(root,'Der Griff dreht sich. Die Bolzen ziehen sich zurück. Im warmen Licht wartet das erste Siegel.');
  button('Siegel aufnehmen und zur Halle',()=>scene('hall'),root,'primary');
  const c=new AbortController();if(animate){services.tone(523);const door=$('.material-lid',root);services.animate(door,[{transform:'perspective(600px) rotateY(0)'},{transform:'perspective(600px) rotateY(-105deg)'}],{duration:1500,signal:c.signal}).then(()=>{if(!c.signal.aborted)door.style.transform='perspective(600px) rotateY(-105deg)';});}
  return ()=>c.abort();
 });
}
// Sound is switched on once per device at the door: browsers only allow sound after a tap.
const soundKey='drei-nuesse.soundAsked';let soundAsked=false;
try{soundAsked=localStorage.getItem(soundKey)==='1';}catch{}
function activate(id){
 if(music.activate(id))return;
 if(c3.activate(id))return;
 if(c2.activate(id))return;
 // Always with sound: the first tap on the door unlocks audio once; muting later in the settings is respected.
 if(id==='entrance'){if(state.settings.muted&&!soundAsked){soundAsked=true;try{localStorage.setItem(soundKey,'1');}catch{}dispatch({type:'settings',value:{...state.settings,muted:false}});scene('hall');services.tone(523);return;}return scene('hall');}
 if(id==='hall')return scene('hall');
 if(id==='letter')return letter();
 if(id==='nut1'){
  context='prologue';
  if(state.nuts[0]==='open')return notify('Die erste Nuss ist offen. Der Schlüssel gehört euch.');
  if(!dispatch({type:'nut'}).ok)return;
  const target=$('[data-hotspot="nut1"]'),nut=target.closest('.placed-object')?.querySelector('.placed-visual')||target;const c=new AbortController();
  services.animate(nut,[{transform:'rotate(-5deg)'},{transform:'rotate(8deg) scale(1.15)'},{transform:'scale(1)'}],{signal:c.signal}).then(()=>{if(state.scene==='hall')render();});
  notify('Die Nuss öffnet sich. Ein Arbeitszimmerschlüssel liegt jetzt in eurer Tasche.');services.tone();return;
 }
 if(id==='studyDoor'){
  if(selectedItem&&!useOn('studyDoor'))return;
  return scene('study');
 }
 if(id==='alphabet')return openDialog('Das gerahmte Alphabet',legend);
 if(id==='balance'){context='balance';return mechanic('Die verdächtigen Münzen',balance);}
 if(id==='drawer'){
  context='cipher';
  if(!state.flags.includes('drawerOpen')){
   if(!selectedItem)return notify('Ein achtzackiger Stern ziert die Vertiefung. Wählt einen passenden Gegenstand in der Tasche.');
   if(!useOn('drawer'))return;
  }
  return showCipher();
 }
 if(id==='photo')return showPhoto();
 if(id==='safe')return showSafe();
 if(id==='chest'){
  if(['seal1','seal2','seal3'].includes(selectedItem)){const sid=selectedItem;selectedItem=null;if(!dispatch({type:'insert',id:sid}).ok)return;render();return finale.open({inserted:sid});}
  if(state.seals.earned.length)return finale.open();
  return openDialog('Drei Vertiefungen im Holz',root=>{
   paragraph(root,'Die Kiste hat drei Siegelplätze. '+state.seals.inserted.length+' von 3 sind belegt. Verdiente Siegel könnt ihr in der Tasche auswählen und hier einsetzen.');
   for(const id of ['seal1','seal2','seal3'])if(state.seals.earned.includes(id)&&!state.seals.inserted.includes(id))button('Siegel '+({seal1:'I',seal2:'II',seal3:'III'})[id]+' einsetzen',()=>{dispatch({type:'insert',id});closeDialog();render();services.tone();},root);
  });
 }
}
function itemIcon(id){
 if(id==='studyKey'||id==='machineKey')return assetOr('assets/objects/schluessel.png',symbol('key'));
 if(id.startsWith('seal'))return sealArt(Number(id.at(-1))-1);
 if(id==='starCoin')return symbol('star');
 if(id==='paperKey')return assetOr('assets/objects/papierschluessel.png',assetOr('assets/objects/schluessel.png',symbol('key')));
 if(id==='invitation')return assetOr('assets/objects/brief-versiegelt.png',symbol('seal'));
 if(id==='crossbowToken')return symbol('crossbow');
 return symbol('seal');
}
function inventory(){
 openDialog('Eure Tasche',root=>{
  paragraph(root,'Wählt einen Gegenstand. Tippt anschließend auf das Objekt im Raum, an dem ihr ihn benutzen möchtet.');
  if(!state.inventory.length)paragraph(root,'Die Tasche ist noch leer.');
  for(const id of state.inventory){const b=button('',()=>{selectedItem=id;closeDialog();render();notify(ITEMS[id]+' ausgewählt. Jetzt das passende Objekt im Raum antippen.');},root,'item');b.innerHTML=itemIcon(id);const name=document.createElement('span');name.textContent=ITEMS[id];b.append(name);}
  if(selectedItem)button('Auswahl aufheben',()=>{selectedItem=null;closeDialog();render();notify('Auswahl aufgehoben.');},root);
 });
}
function journal(){
 openDialog('Euer Notizbuch',root=>{
  if(!state.clues.length&&!state.journal.length)paragraph(root,'Diese Seiten warten auf eure Entdeckungen.');
  for(const id of state.clues){const article=document.createElement('article');article.innerHTML='<h3>'+esc(CLUES[id][0])+'</h3>';CLUES[id][1].split('\n\n').forEach(t=>paragraph(article,t));root.append(article);}
  if(state.solved.includes('cipher')&&photoHint){const h=document.createElement('h3');h.textContent='Persönlicher Fotohinweis';root.append(h);paragraph(root,photoHint);}
  if(state.journal.length){const h=document.createElement('h3');h.textContent='Wägungsprotokoll';root.append(h);}
  for(const r of state.journal)paragraph(root,'Versuch '+r.attempt+': '+r.left.join(', ')+' gegen '+r.right.join(', ')+' – '+relation(r.result)+'.');
  c2.journal(root);
  c3.journal(root);
  music.journal(root);
  finale.journal(root);
 });
}
function hints(){
 const id=context,level=state.hints[id]||0;
 const hintsFor={...HINTS,...C2_HINTS,...WORKSHOP_HINTS,...MUSIC_HINTS,...MACHINE_HINTS};
 openDialog('Die Laterne · '+({prologue:'Prolog',balance:'Waage',cipher:'Geheimschrift',photo:'Fotospur',safe:'Tresor',wardrobe:'Verwandlungen',aim:'Meisterschützin',investigation:'Maskenball',creativity:'Geschichte',fairytale:'Märchentruhe',village:'Winterdorf',carols:'Weihnachtsweisen',memory:'Musikalisches Memory',organ:'Orgel',bells:'Glocken',sequencer:'Musikmaschine',...Object.fromEntries(Object.entries(TASKS).map(([id,t])=>[id,t[0]]))}[id]),root=>{
  paragraph(root,'Hinweise sind freiwillig. Ihr könnt jederzeit selbst weiterdenken.');
  for(let i=0;i<level;i++)paragraph(root,(i+1)+'. '+hintsFor[id][i]);
  if(level<3)button(level?'Nächsten Hinweis zeigen':'Sanften Hinweis zeigen',()=>{dispatch({type:'hint',id});hints();},root);
  if(level===3){
   if(id==='photo')button('Umschlagkarten anzeigen',()=>openDialog('Die Tresorkarten',b=>paragraph(b,CARDS)),root);
   else if(!C2_HINTS[id]&&!WORKSHOP_HINTS[id]&&!MUSIC_HINTS[id]&&!MACHINE_HINTS[id])button('Rätsel freigeben',()=>{dispatch({type:'hostComplete',id});closeDialog();render();notify('Freigegeben. Ihr könnt im Raum weitermachen.');},root);
   else paragraph(root,'Bei Bedarf kann Simon die Station im Gastgebermodus freigeben.');
  }
 });
}
function settings(){
 openDialog('Einstellungen',root=>{
  root.innerHTML='<label><input id="muted" type="checkbox"> Klang ausschalten</label><label>Lautstärke <input id="volume" type="range" min="0" max="1" step=".05"></label><label>Hintergrundmusik <input id="music" type="range" min="0" max="1" step=".05"></label><label><input id="reduce" type="checkbox"> Weniger Bewegung</label><p class="muted">Zum gemeinsamen Spielen das iPad am besten ins Querformat drehen.</p>';
  $('#muted',root).checked=state.settings.muted;$('#volume',root).value=state.settings.volume;$('#music',root).value=services.box.level;$('#reduce',root).checked=state.settings.reducedMotion;
  const update=()=>{dispatch({type:'settings',value:{muted:$('#muted',root).checked,volume:$('#volume',root).value,reducedMotion:$('#reduce',root).checked}});services.box.level=$('#music',root).value;services.stop();};
  root.querySelectorAll('input').forEach(el=>el.oninput=update);button('Klang ausprobieren',()=>services.tone(),root);
  const reset=document.createElement('section');reset.className='restart-setting';root.append(reset);
  const title=document.createElement('h3');title.textContent='Noch einmal verzaubern lassen';reset.append(title);
  paragraph(reset,'Ein neuer Anfang am Herrenhaus. Eure Lautstärke, Bewegungseinstellung und persönlichen Gastgeberangaben bleiben erhalten.');
  button('Spielstand zurücksetzen',confirmRestart,reset,'danger');
 });
 let taps=0;$('#dialog-title').onclick=()=>{if(++taps===5){$('#dialog-title').onclick=null;host();}};
}
function confirmRestart(){
 openDialog('Spielstand zurücksetzen',root=>{
  paragraph(root,RESTART_WARNING);const actions=document.createElement('div');actions.className='actions';root.append(actions);
  button('Abbrechen',settings,actions);button('Neu beginnen',restartGame,actions,'danger primary');
 });
}
function restartGame(){
 closeDialog();villageInstance?.destroy();villageInstance=null;services.stopAll();
 document.getAnimations?.().forEach(animation=>animation.cancel());clearNotifications();
 state=restartedState(state);selectedItem=null;context='prologue';resetTitles();
 if(location.hash==='#gastgeber')history.replaceState(null,'',location.pathname+location.search);
 persistence.replace(state);render();save();$('#main').focus({preventScroll:true});window.scrollTo(0,0);
}
function fullscreenHelp({exiting}){
 openDialog('Mehr Raum für euer Weihnachtsmärchen',root=>{
  paragraph(root,exiting?'Die Vollbildansicht konnte gerade nicht beendet werden. Nutzt die Escape-Taste oder die Vollbildsteuerung eures Browsers.':'Euer Browser erlaubt hier keinen Vollbildwechsel. Ihr könnt das Abenteuer weiterhin in dieser Ansicht spielen.');
  if(!exiting)paragraph(root,'Auf dem iPad: Öffnet das Spiel in Safari. Wählt „Teilen“ → „Zum Home-Bildschirm“ (gegebenenfalls unter „Mehr“). Falls angeboten, aktiviert „Als Web-App öffnen“. Startet das Spiel anschließend über das neue Symbol.');
  button('Weiterspielen',closeDialog,root,'primary');
 });
}
function host(){
 if(!hostUnlocked)return openDialog('Gastgeberzugang',root=>{
  paragraph(root,'Sitzungscode eingeben. Dies ist eine Spoilerhürde, keine Authentifizierung.');
  const label=document.createElement('label');label.textContent='Code';const input=document.createElement('input');input.type='password';input.autocomplete='off';label.append(input);root.append(label);
  button('Öffnen',()=>{if(input.value==='Simon'){hostUnlocked=true;try{sessionStorage.setItem('drei-nuesse.host','open');}catch{}host();}else notify('Der Code stimmt noch nicht.');},root);
 });
 openDialog('Gastgeber · Lösungen und Vorbereitung',root=>{
  paragraph(root,'Münze 8 · Botschaft: '+MESSAGE+' · Tresor: Schlüssel – Stern – Zirkel – Winkel.');
  paragraph(root,CARDS);
  const label=document.createElement('label');label.textContent='Persönlicher Fotohinweis · nur auf diesem Gerät';const input=document.createElement('textarea');input.maxLength=1000;input.value=photoHint;label.append(input);root.append(label);
  button('Fotohinweis lokal speichern',()=>{try{localStorage.setItem(configKey,input.value);photoHint=input.value;notify('Fotohinweis lokal gespeichert.');}catch{photoHint=input.value;notify('Fotohinweis nur in dieser Sitzung verfügbar.');}},root);
  paragraph(root,'Maskenball: Eule (Fräulein Silbermond). Grundspuren: Garderobenbuch und Terrassenbrief. Zeugen: C/Garderobe und B oder F/Terrasse.');
  const codeLabel=document.createElement('label');codeLabel.textContent='Märchentruhen-Code · nur auf diesem Gerät';
  const codeInput=document.createElement('input');codeInput.inputMode='numeric';codeInput.maxLength=4;codeInput.value=chestCode;codeLabel.append(codeInput);root.append(codeLabel);
  button('Truhencode lokal speichern',()=>{if(!/^\d{4}$/.test(codeInput.value))return notify('Bitte genau vier Ziffern eingeben.');chestCode=codeInput.value;try{localStorage.setItem('drei-nuesse.chestCode',chestCode);notify('Code gespeichert. Den Umschlag bitte mit demselben Code vorbereiten.');}catch{notify('Code nur für diese Sitzung gesetzt.');}},root);
  for(const [id,title] of [['wardrobe','Verwandlungen freigeben'],['aim','Einladung freigeben'],['investigation','Hüterin enthüllen'],['fairytale','Kapitel II abschließen']])button(title,()=>{dispatch({type:'hostChapter2',id});render();notify('Freigabe gespeichert.');},root);
  for(const [id,title] of [['prologue','Arbeitszimmer öffnen'],['balance','Waage lösen'],['cipher','Botschaft lösen'],['safe','Kapitel I abschließen / zweite Nuss freischalten']])button(title,()=>{dispatch({type:'hostComplete',id});render();notify('Freigabe gespeichert.');},root);
  c3.host(root);
  music.host(root);
  button('Spielstand zurücksetzen',confirmRestart,root,'danger');
  button('Gastgeberbereich sperren',()=>{hostUnlocked=false;try{sessionStorage.removeItem('drei-nuesse.host');}catch{}closeDialog();},root);
 });
}
initDialog();$('#bag').onclick=inventory;$('#journal').onclick=journal;$('#hint').onclick=hints;$('#settings').onclick=settings;
createFullscreen({button:$('#fullscreen'),onUnavailable:fullscreenHelp});
$('#brand').onclick=()=>scene(state.scene==='exterior'?'exterior':'hall');
document.addEventListener('game:dialog-open',()=>villageInstance?.pause());
window.addEventListener('pagehide',()=>{villageInstance?.pause();save();services.stop();});
window.addEventListener('hashchange',()=>{if(location.hash==='#gastgeber')host();});
render();save();
if(loaded.status==='blocked')notify('Ein vorhandener Spielstand konnte nicht geladen werden. Er bleibt unverändert. In den Einstellungen könnt ihr nach Bestätigung neu beginnen.');
if(location.hash==='#gastgeber')host();
