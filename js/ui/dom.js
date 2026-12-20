import {pageTurn} from './motion.js';
export const $=(s,root=document)=>root.querySelector(s);
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function button(text,fn,root,cls=''){const b=document.createElement('button');b.textContent=text;b.className=cls;b.type='button';b.onclick=fn;root.append(b);return b;}
// Dialog focus return adapted from Spurenleser js/app.js openDialog/closeDialog.
let origin=null,cleanup=()=>{};
export function closeDialog(){const d=$('#dialog');if(d.open){const dispose=cleanup;cleanup=()=>{};dispose();d.close();}}
export function openDialog(title,build){
 document.dispatchEvent(new Event('game:dialog-open'));
 const d=$('#dialog');cleanup();cleanup=()=>{};
 if(!d.open)origin=document.activeElement;
 $('#dialog-title').onclick=null;$('#dialog-title').textContent=title;const body=$('#dialog-body');body.replaceChildren();
 const result=build(body);cleanup=typeof result==='function'?result:(()=>{});
 if(!d.open)d.showModal();else pageTurn(body);
 $('#close-dialog').focus();
}
export function initDialog(){const d=$('#dialog');$('#close-dialog').onclick=closeDialog;d.addEventListener('close',()=>{if(d.open)return;cleanup();cleanup=()=>{};if(origin?.isConnected)origin.focus();else $('#main').focus();});}
let toastTimer,noticeTimer;
export function clearNotifications(){clearTimeout(toastTimer);const t=$('#toast');t.textContent='';t.classList.remove('show');}
export function notify(msg){
 const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),4500);
 if($('#dialog').open){
  let notice=$('.dialog-notice');
  if(!notice){notice=document.createElement('p');notice.className='dialog-notice';notice.setAttribute('role','status');$('#dialog-body').append(notice);}
  notice.textContent=msg;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.remove(),8000);
 }
}
export function symbol(id){
 const paths={
 key:'<circle cx="18" cy="21" r="9"/><path d="M25 28L46 49M36 39l7-7M41 44l7-7"/>',
 crossbow:'<path d="M10 22Q32 8 54 22M32 14v40M24 46l8 10 8-10M10 22l22 14 22-14"/>',
 star:'<polygon points="32,6 37,20 50,14 44,27 58,32 44,37 50,50 37,44 32,58 27,44 14,50 20,37 6,32 20,27 14,14 27,20"/>',
 compass:'<path d="M15 54L32 10l17 44M22 37h20M32 8v14"/><circle cx="32" cy="13" r="4"/>',
 square:'<path d="M13 10v43h40V41H25V10Z"/>',
 seal:'<circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="19"/><path d="M32 17l4 10 11 1-8 7 3 12-10-6-10 6 3-12-8-7 11-1Z"/>'
 };
 return '<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+(paths[id]||paths.key)+'</svg>';
}
