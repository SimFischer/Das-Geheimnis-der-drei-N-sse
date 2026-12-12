import {LETTER,MESSAGE,ITEMS,HINTS,CARDS,CLUES,SAFE} from '../data/game.js';
import {transition,fresh} from './core/state.js';
import {createPersistence} from './core/save.js';
import {createServices} from './core/services.js';
import {renderScene} from './core/scenes.js';
import {$,button,esc,openDialog,closeDialog,initDialog,notify,symbol} from './ui/dom.js';
import {mount as balance,relation} from './mechanics/balance.js';
import {mount as cipher,legend} from './mechanics/cipher.js';
import {mount as lock} from './mechanics/lock.js';

const persistence=createPersistence();const loaded=persistence.load();let state=loaded.state;
let selectedItem=null,context='prologue',hostUnlocked=false;
const services=createServices(()=>state.settings);
const configKey='drei-nuesse.host.local.v1';let photoHint='';
try{photoHint=localStorage.getItem(configKey)||'';hostUnlocked=sessionStorage.getItem('drei-nuesse.host')==='open';}catch{}
function save(){
 const ok=persistence.save(state);$('#save-status').textContent=ok?'Auf diesem Gerät gespeichert':'Nur in dieser Sitzung · Speichern nicht möglich';return ok;
}
function dispatch(action){
 const result=transition(state,action);
 if(!result.ok){notify(result.message);return result;}
 state=result.state;document.body.dataset.reduced=state.settings.reducedMotion;save();$('#bag-count').textContent=state.inventory.length;return result;
}
function render(){document.body.dataset.reduced=state.settings.reducedMotion;renderScene($('#main'),state,activate);$('#bag-count').textContent=state.inventory.length;}
function scene(id){if(dispatch({type:'scene',id}).ok){closeDialog();selectedItem=null;context=id==='study'?'balance':'prologue';render();$('#main').focus();}}
function paragraph(root,text){const p=document.createElement('p');p.className='prose';p.textContent=text;root.append(p);return p;}
function mechanic(title,mount,extra={}){
 openDialog(title,root=>{
  const controller=new AbortController();
  const instance=mount({root,getState:()=>state,dispatch,services,signal:controller.signal,...extra});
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
 openDialog('Ein Brief von Simon',root=>{
  root.classList.add('letter-paper');paragraph(root,LETTER);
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
  root.innerHTML='<div class="safe-reveal"><div class="safe-light"></div><div class="safe-door">I</div><div class="safe-seal">'+symbol('seal')+'</div></div>';
  paragraph(root,'Der Griff dreht sich. Die Bolzen ziehen sich zurück. Im warmen Licht wartet das erste Siegel.');
  button('Siegel aufnehmen und zur Halle',()=>scene('hall'),root,'primary');
  const c=new AbortController();if(animate){services.tone(523);const door=$('.safe-door',root);services.animate(door,[{transform:'perspective(600px) rotateY(0)'},{transform:'perspective(600px) rotateY(-100deg)'}],{duration:1500,signal:c.signal}).then(()=>{if(!c.signal.aborted)door.style.display='none';});}
  else $('.safe-door',root).style.display='none';
  return ()=>c.abort();
 });
}
function activate(id){
 if(id==='entrance')return scene('hall');
 if(id==='hall')return scene('hall');
 if(id==='letter')return letter();
 if(id==='nut1'){
  context='prologue';
  if(state.nuts[0]==='open')return notify('Die erste Nuss ist offen. Der Schlüssel gehört euch.');
  if(!dispatch({type:'nut'}).ok)return;
  const nut=$('[data-hotspot="nut1"]');const c=new AbortController();
  services.animate(nut,[{transform:'rotate(-5deg)'},{transform:'rotate(8deg) scale(1.15)'},{transform:'scale(1)'}],{signal:c.signal}).then(()=>{if(state.scene==='hall')render();});
  notify('Die Nuss öffnet sich. Ein Arbeitszimmerschlüssel liegt jetzt in eurer Tasche.');services.tone();return;
 }
 if(id==='nut2')return notify(state.nuts[1]==='available'?'Die zweite Nuss leuchtet. Kapitel II folgt in der nächsten Entwicklungsphase.':'Die zweite Nuss wartet auf das erste Siegel.');
 if(id==='nut3')return notify('Die dritte Nuss wartet auf das zweite Siegel.');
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
  if(selectedItem==='seal1'){dispatch({type:'insert',id:'seal1'});selectedItem=null;render();services.tone(392);return notify('Siegel I rastet ein. Eine goldene Linie erwacht.');}
  return openDialog('Drei Vertiefungen im Holz',root=>{
   paragraph(root,'Die Kiste hat drei Siegelplätze. '+state.seals.inserted.length+' von 3 sind belegt. Verdiente Siegel könnt ihr in der Tasche auswählen und hier einsetzen.');
   if(state.seals.earned.includes('seal1')&&!state.seals.inserted.includes('seal1'))button('Siegel I einsetzen',()=>{dispatch({type:'insert',id:'seal1'});closeDialog();render();services.tone();},root);
  });
 }
}
function inventory(){
 openDialog('Eure Tasche',root=>{
  paragraph(root,'Wählt einen Gegenstand. Tippt anschließend auf das Objekt im Raum, an dem ihr ihn benutzen möchtet.');
  if(!state.inventory.length)paragraph(root,'Die Tasche ist noch leer.');
  for(const id of state.inventory)button(ITEMS[id],()=>{selectedItem=id;closeDialog();notify(ITEMS[id]+' ausgewählt. Jetzt das passende Objekt im Raum antippen.');},root,'item');
  if(selectedItem)button('Auswahl aufheben',()=>{selectedItem=null;closeDialog();notify('Auswahl aufgehoben.');},root);
 });
}
function journal(){
 openDialog('Euer Notizbuch',root=>{
  if(!state.clues.length&&!state.journal.length)paragraph(root,'Diese Seiten warten auf eure Entdeckungen.');
  for(const id of state.clues){const article=document.createElement('article');article.innerHTML='<h3>'+esc(CLUES[id][0])+'</h3>';paragraph(article,CLUES[id][1]);root.append(article);}
  if(state.solved.includes('cipher')&&photoHint){const h=document.createElement('h3');h.textContent='Persönlicher Fotohinweis';root.append(h);paragraph(root,photoHint);}
  if(state.journal.length){const h=document.createElement('h3');h.textContent='Wägungsprotokoll';root.append(h);}
  for(const r of state.journal)paragraph(root,'Versuch '+r.attempt+': '+r.left.join(', ')+' gegen '+r.right.join(', ')+' – '+relation(r.result)+'.');
 });
}
function hints(){
 const id=context,level=state.hints[id]||0;
 openDialog('Die Laterne · '+({prologue:'Prolog',balance:'Waage',cipher:'Geheimschrift',photo:'Fotospur',safe:'Tresor'}[id]),root=>{
  paragraph(root,'Hinweise sind freiwillig. Ihr könnt jederzeit selbst weiterdenken.');
  for(let i=0;i<level;i++)paragraph(root,(i+1)+'. '+HINTS[id][i]);
  if(level<3)button(level?'Nächsten Hinweis zeigen':'Sanften Hinweis zeigen',()=>{dispatch({type:'hint',id});hints();},root);
  if(level===3){
   if(id==='photo')button('Umschlagkarten anzeigen',()=>openDialog('Die Tresorkarten',b=>paragraph(b,CARDS)),root);
   else button('Rätsel freigeben',()=>{dispatch({type:'hostComplete',id:({prologue:'prologue',balance:'balance',cipher:'cipher',safe:'safe'})[id]});closeDialog();render();notify('Freigegeben. Ihr könnt im Raum weitermachen.');},root);
  }
 });
}
function settings(){
 openDialog('Einstellungen',root=>{
  root.innerHTML='<label><input id="muted" type="checkbox"> Klang ausschalten</label><label>Lautstärke <input id="volume" type="range" min="0" max="1" step=".05"></label><label><input id="reduce" type="checkbox"> Weniger Bewegung</label><p class="muted">Zum gemeinsamen Spielen das iPad am besten ins Querformat drehen.</p>';
  $('#muted',root).checked=state.settings.muted;$('#volume',root).value=state.settings.volume;$('#reduce',root).checked=state.settings.reducedMotion;
  const update=()=>{dispatch({type:'settings',value:{muted:$('#muted',root).checked,volume:$('#volume',root).value,reducedMotion:$('#reduce',root).checked}});services.stop();};
  root.querySelectorAll('input').forEach(el=>el.oninput=update);button('Klang ausprobieren',()=>services.tone(),root);
  paragraph(root,'Phase 1 · Prolog und Kapitel I · funktionale Platzhalter');
 });
 let taps=0;$('#dialog-title').onclick=()=>{if(++taps===5){$('#dialog-title').onclick=null;host();}};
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
  for(const [id,title] of [['prologue','Arbeitszimmer öffnen'],['balance','Waage lösen'],['cipher','Botschaft lösen'],['safe','Kapitel I abschließen / zweite Nuss freischalten']])button(title,()=>{dispatch({type:'hostComplete',id});render();notify('Freigabe gespeichert.');},root);
  button('Spiel zurücksetzen',()=>{if(confirm('Den gesamten Spielfortschritt wirklich löschen? Der lokale Fotohinweis bleibt erhalten.')){persistence.reset();state=fresh();selectedItem=null;context='prologue';save();closeDialog();render();}},root,'danger');
  button('Gastgeberbereich sperren',()=>{hostUnlocked=false;try{sessionStorage.removeItem('drei-nuesse.host');}catch{}closeDialog();},root);
 });
}
initDialog();$('#bag').onclick=inventory;$('#journal').onclick=journal;$('#hint').onclick=hints;$('#settings').onclick=settings;
$('#brand').onclick=()=>scene(state.scene==='exterior'?'exterior':'hall');
document.addEventListener('visibilitychange',()=>{if(document.hidden)services.stop();});
window.addEventListener('pagehide',()=>{save();services.stop();});
window.addEventListener('hashchange',()=>{if(location.hash==='#gastgeber')host();});
render();save();
if(loaded.status==='blocked')notify('Ein vorhandener Spielstand konnte nicht geladen werden. Er bleibt unverändert. Im Gastgebermodus könnt ihr ihn nach Bestätigung zurücksetzen.');
if(location.hash==='#gastgeber')host();
