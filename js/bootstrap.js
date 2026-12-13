// Intentionally no static imports: failures anywhere in the app's module graph
// must reach this catch handler instead of preventing the error UI from loading.
export async function start({doc=globalThis.document,win=globalThis.window,load=()=>import('./app.js'),setTimer=setTimeout,clearTimer=clearTimeout,timeout=20000,report=console.error}={}){
 const root=doc.getElementById('main'),tools=[...doc.querySelectorAll('header button')];let reported=false;
 doc.documentElement.dataset.startup='loading';tools.forEach(b=>b.disabled=true);
 const showError=error=>{
  if(reported)return;reported=true;report('Das Spiel konnte nicht initialisiert werden.',error);
  doc.documentElement.dataset.startup='error';tools.forEach(b=>b.disabled=true);
  const card=doc.createElement('section');card.className='startup-card';card.setAttribute('role','alert');
  const title=doc.createElement('h1');title.textContent='Das Spiel konnte nicht geöffnet werden.';
  const message=doc.createElement('p');message.textContent='Bitte prüft eure Internetverbindung und ladet die Seite erneut. Falls der Fehler bleibt, gebt Simon die technische Meldung weiter. Beim Neuladen wird euer gespeicherter Fortschritt nicht gelöscht.';
  const retry=doc.createElement('button');retry.type='button';retry.textContent='Erneut versuchen';retry.onclick=()=>win.location.reload();
  const details=doc.createElement('details'),summary=doc.createElement('summary'),info=doc.createElement('pre');summary.textContent='Technische Meldung';info.textContent=String(error?.message||error||'Unbekannter Startfehler.');details.append(summary,info);card.append(title,message,retry,details);root.replaceChildren(card);
 };
 const timer=setTimer(()=>showError(new Error('Das Laden dauert zu lange. Bitte erneut versuchen.')),timeout);
 try{
  await load();if(!root.querySelector('.stage'))throw new Error('Die Startszene wurde nicht aufgebaut.');
  doc.documentElement.dataset.startup='ready';tools.forEach(b=>b.disabled=false);return true;
 }catch(error){showError(error);return false;}finally{clearTimer(timer);}
}
if(typeof document!=='undefined')start();
