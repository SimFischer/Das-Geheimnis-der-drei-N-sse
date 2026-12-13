import {fresh, VERSION} from './state.js';
import {freshChapter2,GUESTS,C2_SCENES,WARDROBE_SOLUTION,emptyNuts,wardrobeSolved} from '../../data/chapter2.js';
import {CONTENT_VERSION} from '../../data/game.js';
import {freshVillage,freshWorkshop,validWorkshop} from './workshop.js';
import {freshMusic,validMusic} from './music.js';
import {MUSIC_HINTS} from '../../data/music.js';
import {freshMachine,validMachine} from './machine.js';
import {validFinale} from './finale.js';
import {MACHINE_HINTS} from '../../data/machine.js';
import {STENCIL_SOLUTION,blankDocument} from '../../data/workshop.js';
export const KEY='drei-nuesse.save.v1';
// Validation + injectable storage adapted from Spurenleser js/save.js (292d668).
const ids=(a,allowed)=>Array.isArray(a)&&a.length<=100&&new Set(a).size===a.length&&a.every(x=>allowed.includes(x));
const record=r=>r&&Number.isInteger(r.attempt)&&r.attempt>0&&ids(r.left,[1,2,3,4,5,6,7,8,9])&&ids(r.right,[1,2,3,4,5,6,7,8,9])&&r.left.length>0&&r.left.length===r.right.length&&!r.left.some(x=>r.right.includes(x))&&[-1,0,1].includes(r.result);
export function valid(s){
 try{
 if(!s||!['exterior','hall','study','village','workshop','church','machine',...C2_SCENES].includes(s.scene)||![0,1,2,3].includes(s.chapter))return false;
 if(!ids(s.flags,['letterRead','studyOpen','drawerOpen','clearingOpen','ballroomOpen','guardianKnown','churchOpen','machineOpen','cooperationOpen'])||!ids(s.solved,['balance','cipher','safe','wardrobe','aim','investigation','fairytale','machine',...Object.keys(MUSIC_HINTS)])||!ids(s.inventory,['studyKey','starCoin','seal1','seal2','crossbowToken','invitation','paperKey','machineKey','seal3'])||!ids(s.clues,['letter','coin','message','seal','seal2']))return false;
 if(s.nuts.length!==3||!['closed','open'].includes(s.nuts[0])||!['locked','available','open'].includes(s.nuts[1])||!['locked','available','open'].includes(s.nuts[2]))return false;
 if(!ids(s.seals.earned,['seal1','seal2','seal3'])||!ids(s.seals.inserted,['seal1','seal2','seal3'])||s.seals.inserted.some(x=>!s.seals.earned.includes(x)))return false;
 if(s.scene==='study'&&!s.flags.includes('studyOpen'))return false;
 if(s.solved.includes('cipher')&&!s.flags.includes('drawerOpen'))return false;
 if(s.flags.includes('drawerOpen')&&!s.solved.includes('balance'))return false;
 if(s.solved.includes('safe')!==s.seals.earned.includes('seal1')||s.solved.includes('safe')!==(s.nuts[1]!=='locked'))return false;
 if(s.solved.includes('safe')&&!s.solved.includes('cipher'))return false;
 if(s.inventory.includes('seal1')!== (s.seals.earned.includes('seal1')&&!s.seals.inserted.includes('seal1')))return false;
 if(s.balance.places.length!==9||!s.balance.places.every(x=>['tray','left','right'].includes(x))||s.balance.history.length>2||!s.balance.history.every(record)||!Number.isInteger(s.balance.attempt)||s.balance.attempt<1)return false;
 if(!Array.isArray(s.journal)||s.journal.length>10000||!s.journal.every(record))return false;
 if(s.lock.length!==4||!s.lock.every(x=>Number.isInteger(x)&&x>=0&&x<4))return false;
 if(typeof s.cipher.text!=='string'||s.cipher.text.length>200||!s.cipher.mapping||Array.isArray(s.cipher.mapping)||!Object.entries(s.cipher.mapping).every(([k,v])=>/^[A-Z]$/.test(k)&&/^([A-Z]|)$/.test(v)))return false;
 if(!s.hints||!Object.entries(s.hints).every(([k,v])=>['prologue','balance','cipher','photo','safe','wardrobe','aim','investigation','creativity','fairytale','village','wreath','layers','card',...Object.keys(MUSIC_HINTS),...Object.keys(MACHINE_HINTS)].includes(k)&&Number.isInteger(v)&&v>=0&&v<=3))return false;
 if(!validChapter2(s)||!validWorkshop(s)||!validMusic(s)||!validMachine(s))return false;
 return typeof s.settings.muted==='boolean'&&typeof s.settings.reducedMotion==='boolean'&&Number.isFinite(s.settings.volume)&&s.settings.volume>=0&&s.settings.volume<=1&&validFinale(s);
 }catch{return false;}
}

export function validChapter2(s){
 const c=s.chapter2;
 if(!c||!c.wardrobe||!c.aim||!c.investigation||!c.creativity)return false;
 const ints=(a,n,max)=>Array.isArray(a)&&a.length===n&&a.every(v=>Number.isInteger(v)&&v>=0&&v<=max);
 const nuts=c.wardrobe.nuts;
 if(!Array.isArray(nuts)||nuts.length!==3||!nuts.every(n=>Array.isArray(n)&&n.length===3&&n.every(v=>[-1,0,1,2].includes(v))))return false;
 if(![0,1,2].every(k=>{const used=nuts.map(n=>n[k]).filter(v=>v>=0);return new Set(used).size===used.length;}))return false;
 if(s.solved.includes('wardrobe')&&!wardrobeSolved(nuts))return false;
 if(!Number.isInteger(c.aim.round)||c.aim.round<0||c.aim.round>3||!ids(c.aim.hits,['fixed','pendulum','left','middle','right']))return false;
 const roundIds=[['fixed'],['pendulum'],['left','middle','right'],[]][c.aim.round];
 if(c.aim.hits.some(id=>!roundIds.includes(id))||!Number.isInteger(c.aim.misses)||c.aim.misses<0||!['normal','slow','still'].includes(c.aim.motion))return false;
 if(!c.aim.marker||!Number.isFinite(c.aim.marker.x)||!Number.isFinite(c.aim.marker.y)||c.aim.marker.x<0||c.aim.marker.x>1000||c.aim.marker.y<0||c.aim.marker.y>600)return false;
 const heardIds=GUESTS.flatMap(g=>[g.id+'.wardrobe',g.id+'.terrace']);
 if(!ids(c.investigation.heard,heardIds)||!ids(c.investigation.found,['wardrobe','terrace'])||!['',...GUESTS.map(g=>g.id)].includes(c.investigation.suspect))return false;
 for(const topic of ['wardrobe','terrace'])if(c.investigation.evidence[topic]!==''&&!c.investigation.heard.includes(c.investigation.evidence[topic]+'.'+topic))return false;
 if(!Array.isArray(c.creativity.values)||c.creativity.values.length!==3||!c.creativity.values.every(v=>v===null||(Number.isInteger(v)&&v>=0&&v<6)))return false;
 if(!Array.isArray(c.creativity.rerolled)||c.creativity.rerolled.length!==3||!c.creativity.rerolled.every((v,i)=>typeof v==='boolean'&&(!v||c.creativity.values[i]!==null))||!ints(c.chest,4,9))return false;
 for(const [id,flag] of [['wardrobe','clearingOpen'],['aim','ballroomOpen'],['investigation','guardianKnown']])if(s.solved.includes(id)!==s.flags.includes(flag))return false;
 const order=['safe','wardrobe','aim','investigation','fairytale'];
 if(order.some((id,i)=>i>0&&s.solved.includes(id)&&!s.solved.includes(order[i-1])))return false;
 if(s.solved.includes('aim')!==(c.aim.round===3)||s.solved.includes('fairytale')!==s.seals.earned.includes('seal2')||s.solved.includes('fairytale')!==(s.nuts[2]!=='locked'))return false;
 if(s.inventory.includes('seal2')!==(s.seals.earned.includes('seal2')&&!s.seals.inserted.includes('seal2')))return false;
 if(C2_SCENES.includes(s.scene)&&s.nuts[1]!=='open')return false;
 if(s.scene==='clearing'&&!s.solved.includes('wardrobe'))return false;
 if(s.scene==='ballroom'&&!s.solved.includes('aim'))return false;
 return true;
}
export function migrateEnvelope(e){
 if(e.schemaVersion===1&&e.contentVersion==='phase1-1'){
  e=structuredClone(e);e.schemaVersion=2;e.contentVersion='phase2-1';
  e.state.chapter2=freshChapter2();
 }
 if(e.schemaVersion===2&&e.contentVersion==='phase2-1'){
  e=structuredClone(e);e.schemaVersion=3;e.contentVersion='phase3a-1';
  e.state.village=freshVillage();e.state.workshop=freshWorkshop();
 }
 if(e.schemaVersion===3&&e.contentVersion==='phase3a-1'){
  e=structuredClone(e);e.schemaVersion=4;e.contentVersion='phase3b-1';e.state.music=freshMusic();
 }
 if(e.schemaVersion===4&&e.contentVersion==='phase3b-1'){
  // Dropdown wardrobe (selected/completed rounds) -> logic puzzle (garments per nut).
  // Finished transformations stay finished; every completed old round fills its own nut.
  e=structuredClone(e);e.contentVersion='phase3b-2';
  const w=e.state?.chapter2?.wardrobe;
  if(w&&!Array.isArray(w.nuts)){
   const nuts=emptyNuts();
   for(const r of Array.isArray(w.completed)?w.completed:[])if([0,1,2].includes(r))nuts[r]=[r,r,r];
   e.state.chapter2.wardrobe={nuts:e.state.solved?.includes('wardrobe')?structuredClone(WARDROBE_SOLUTION):nuts};
  }
 }
 if(e.schemaVersion===4&&e.contentVersion==='phase3b-2'){
  e=structuredClone(e);e.contentVersion='phase3c-1';e.state.machine=freshMachine();
 }
 if(e.schemaVersion===4&&e.contentVersion==='phase3c-1'){
  // Two-layer puzzle became six stencils; a finished page keeps its solved state, open work starts fresh.
  e=structuredClone(e);e.contentVersion='phase3c-2';const w=e.state?.workshop,h=w?.documents?.layers;
  if(h)w.documents.layers={present:w.done?.includes('layers')?structuredClone(STENCIL_SOLUTION):blankDocument('layers'),past:[],future:[]};
  const aim=e.state?.chapter2?.aim;if(aim?.motion==='still')aim.motion='slow';
 }
 if(e.schemaVersion===4&&e.contentVersion==='phase3c-2'){
  // Phase 4: the gift sequence keeps its own progress.
  e=structuredClone(e);e.contentVersion=CONTENT_VERSION;if(e.state?.finale)e.state.finale={completed:false,started:false,revealed:[]};
 }
 return e;
}
export function createPersistence(storage=()=>globalThis.localStorage){
 let blocked=false;
 const write=state=>storage().setItem(KEY,JSON.stringify({schemaVersion:VERSION,contentVersion:CONTENT_VERSION,gameId:'drei-nuesse',state}));
 return {
 load(){
  try{
   const raw=storage().getItem(KEY);if(!raw)return {state:fresh(),status:'new'};
   if(raw.length>2000000)throw Error('size');
   const e=migrateEnvelope(JSON.parse(raw));
   if(e.schemaVersion!==VERSION||e.contentVersion!==CONTENT_VERSION||e.gameId!=='drei-nuesse'||!valid(e.state))throw Error('invalid');
   return {state:e.state,status:'loaded'};
  }catch{blocked=true;return {state:fresh(),status:'blocked'};}
 },
 save(state){
  if(blocked)return false;
  try{write(state);return true;}catch{return false;}
 },
 // Only for an explicitly confirmed restart. Atomically replace just our save;
 // host configuration keys and all other localStorage entries stay untouched.
 replace(state){try{write(state);blocked=false;return true;}catch{blocked=true;return false;}},
 reset(){try{storage().removeItem(KEY);blocked=false;return true;}catch{blocked=true;return false;}}
 };
}
