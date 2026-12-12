import {fresh, VERSION} from './state.js';
import {CONTENT_VERSION} from '../../data/game.js';
export const KEY='drei-nuesse.save.v1';
// Validation + injectable storage adapted from Spurenleser js/save.js (292d668).
const ids=(a,allowed)=>Array.isArray(a)&&a.length<=100&&new Set(a).size===a.length&&a.every(x=>allowed.includes(x));
const record=r=>r&&Number.isInteger(r.attempt)&&r.attempt>0&&ids(r.left,[1,2,3,4,5,6,7,8,9])&&ids(r.right,[1,2,3,4,5,6,7,8,9])&&r.left.length>0&&r.left.length===r.right.length&&!r.left.some(x=>r.right.includes(x))&&[-1,0,1].includes(r.result);
export function valid(s){
 try{
 if(!s||!['exterior','hall','study'].includes(s.scene)||![0,1,2].includes(s.chapter))return false;
 if(!ids(s.flags,['letterRead','studyOpen','drawerOpen'])||!ids(s.solved,['balance','cipher','safe'])||!ids(s.inventory,['studyKey','starCoin','seal1'])||!ids(s.clues,['letter','coin','message','seal']))return false;
 if(s.nuts.length!==3||!['closed','open'].includes(s.nuts[0])||!['locked','available'].includes(s.nuts[1])||s.nuts[2]!=='locked')return false;
 if(!ids(s.seals.earned,['seal1'])||!ids(s.seals.inserted,['seal1'])||s.seals.inserted.some(x=>!s.seals.earned.includes(x)))return false;
 if(s.scene==='study'&&!s.flags.includes('studyOpen'))return false;
 if(s.solved.includes('cipher')&&!s.flags.includes('drawerOpen'))return false;
 if(s.flags.includes('drawerOpen')&&!s.solved.includes('balance'))return false;
 if(s.solved.includes('safe')!==s.seals.earned.includes('seal1')||s.solved.includes('safe')!==(s.nuts[1]==='available'))return false;
 if(s.solved.includes('safe')&&!s.solved.includes('cipher'))return false;
 if(s.inventory.includes('seal1')!== (s.seals.earned.includes('seal1')&&!s.seals.inserted.includes('seal1')))return false;
 if(s.balance.places.length!==9||!s.balance.places.every(x=>['tray','left','right'].includes(x))||s.balance.history.length>2||!s.balance.history.every(record)||!Number.isInteger(s.balance.attempt)||s.balance.attempt<1)return false;
 if(!Array.isArray(s.journal)||s.journal.length>10000||!s.journal.every(record))return false;
 if(s.lock.length!==4||!s.lock.every(x=>Number.isInteger(x)&&x>=0&&x<4))return false;
 if(typeof s.cipher.text!=='string'||s.cipher.text.length>200||!s.cipher.mapping||Array.isArray(s.cipher.mapping)||!Object.entries(s.cipher.mapping).every(([k,v])=>/^[A-Z]$/.test(k)&&/^([A-Z]|)$/.test(v)))return false;
 if(!s.hints||!Object.entries(s.hints).every(([k,v])=>['prologue','balance','cipher','photo','safe'].includes(k)&&Number.isInteger(v)&&v>=0&&v<=3))return false;
 return typeof s.settings.muted==='boolean'&&typeof s.settings.reducedMotion==='boolean'&&Number.isFinite(s.settings.volume)&&s.settings.volume>=0&&s.settings.volume<=1&&typeof s.finale.completed==='boolean';
 }catch{return false;}
}
export function createPersistence(storage=()=>globalThis.localStorage){
 let blocked=false;
 return {
 load(){
  try{
   const raw=storage().getItem(KEY);if(!raw)return {state:fresh(),status:'new'};
   if(raw.length>2000000)throw Error('size');
   const e=JSON.parse(raw);
   if(e.schemaVersion!==VERSION||e.contentVersion!==CONTENT_VERSION||e.gameId!=='drei-nuesse'||!valid(e.state))throw Error('invalid');
   return {state:e.state,status:'loaded'};
  }catch{blocked=true;return {state:fresh(),status:'blocked'};}
 },
 save(state){
  if(blocked)return false;
  try{storage().setItem(KEY,JSON.stringify({schemaVersion:VERSION,contentVersion:CONTENT_VERSION,gameId:'drei-nuesse',state}));return true;}catch{return false;}
 },
 reset(){try{storage().removeItem(KEY);blocked=false;return true;}catch{blocked=true;return false;}}
 };
}
