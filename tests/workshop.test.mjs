import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,transition,VERSION} from '../js/core/state.js';
import {valid,createPersistence,KEY} from '../js/core/save.js';
import {CONTENT_VERSION} from '../data/game.js';
import {WREATH,blankDocument,STENCILS,STENCIL_SOLUTION} from '../data/workshop.js';
import {wreathMatch,layersCorrect,overlap,cardRequirements,cardCorrect} from '../js/mechanics/paper-rules.js';
import {VILLAGE,DESTINATIONS} from '../data/village.js';
import {route,free,lineFree} from '../js/core/navigation.js';
import {maskPath} from '../js/ui/paper-art.js';
import {CAROLS,shuffleCards,ORGAN_CODE,BELL_SEQUENCES,TRACKS} from '../data/music.js';
const act=(s,a)=>{const r=transition(s,a);assert.ok(r.ok,r.message);assert.ok(valid(r.state),'reachable state validates: '+a.type);return r.state;};
function begin(){let s=act(fresh(),{type:'hostChapter2',id:'fairytale'});s=act(s,{type:'nut3'});return act(s,{type:'scene',id:'workshop'});}
const edit=(s,task,document)=>act(s,{type:'w.edit',task,document});
const wreath=()=>({elements:structuredClone(WREATH),paper:'cream',nextId:10});
const card=()=>({elements:[
 ...['tree','heart','gift'].map((motif,i)=>({id:i+1,kind:'stamp',motif,color:i===1?'red':'green',x:25+i*25,y:30,rotation:0,size:1})),
 {id:4,kind:'punch',motif:'star',color:'gold',x:50,y:70,rotation:0,size:1}],paper:'cream',nextId:5});
test('wreath counts only motif, ink color and minimum number; position, rotation and extra decoration are free',()=>{
 assert.ok(wreathMatch(WREATH).ok);
 const free=structuredClone(WREATH).map((e,i)=>({...e,x:(i*37)%100,y:(i*53)%100,rotation:(i*45)%360}));assert.ok(wreathMatch(free).ok);
 const extra=[...structuredClone(WREATH),{...WREATH[0],id:10,color:'blue'},{...WREATH[8],id:11,motif:'snowflake'},{...WREATH[4],id:12}];assert.ok(wreathMatch(extra).ok);
 for(const change of [e=>e[0].color='red',e=>e.splice(4,1),e=>e.pop(),e=>e[8].color='green',e=>e.forEach(x=>{if(x.motif==='berries')x.color='green';})]){const e=structuredClone(WREATH);change(e);assert.equal(wreathMatch(e).ok,false);}
 const partial=wreathMatch(WREATH.slice(0,5));assert.deepEqual(partial.parts.map(p=>p.have),[4,1,0]);assert.equal(partial.matched,5);
 assert.ok(wreathMatch([...structuredClone(WREATH),...structuredClone(WREATH).map(e=>({...e,id:e.id+20}))]).ok,'more than the minimum still succeeds');
});
test('freely arranged wreath completes through the ordinary state path; incomplete wreath names what is missing',()=>{
 let s=begin();
 const loose={paper:'cream',nextId:14,elements:[...['branch','branch','branch','branch','berries','berries','berries','berries','star','snowflake','snowflake','berries','branch'].map((motif,i)=>({id:i+1,kind:'stamp',motif,color:motif==='branch'?'green':motif==='star'?'gold':i===11?'blue':'red',x:10+i*6,y:90-i*5,rotation:(i*30)%360,size:1}))]};
 const short=structuredClone(loose);short.elements=short.elements.filter(e=>e.motif!=='star');
 s=edit(s,'wreath',short);const r=transition(s,{type:'w.check',task:'wreath'});assert.equal(r.ok,false);assert.match(r.message,/goldener Stern/);
 s=edit(s,'wreath',loose);s=act(s,{type:'w.check',task:'wreath'});assert.deepEqual(s.workshop.done,['wreath']);assert.ok(valid(s));
 s=act(s,{type:'w.task',task:'wreath'});assert.equal(s.workshop.task,'wreath');assert.ok(valid(s),'staying on the finished page remains a valid save');
});
test('six stencils: exactly one selection and orientation leaves the key, two correct ones nearly do',()=>{
 const found=[];
 for(let mask=1;mask<64;mask++){const placed=[0,1,2,3,4,5].filter(i=>mask>>i&1);if(placed.length>3)continue;
  for(let r=0;r<4**placed.length;r++){const rot=[0,0,0,0,0,0];placed.forEach((id,q)=>rot[id]=Math.floor(r/4**q)%4);if(layersCorrect({placed,rot}))found.push(placed.map(i=>i+'@'+rot[i]).join(' '));}}
 assert.deepEqual(found,['0@1 2@2 4@3']);
 assert.ok(layersCorrect(STENCIL_SOLUTION)&&layersCorrect({...STENCIL_SOLUTION,placed:[4,0,2]}),'order is irrelevant');
 const pair=overlap({placed:[0,2],rot:STENCIL_SOLUTION.rot}).join('').split('').filter(v=>v==='1').length;assert.equal(pair,12);
 assert.equal(new Set(STENCILS.map(s=>s.mask.join(''))).size,6);
 assert.ok(maskPath(['10000','00000','00000','00000','00000']).includes('M0 0h20v20h-20Z'));
});
test('free card checks present, inside elements; ribbons, paper and punch colors do not count as ink',()=>{
 const d=card();assert.ok(cardCorrect(d.elements));
 assert.equal(cardCorrect(d.elements.filter(e=>e.id!==4)),false);
 const oneColor=structuredClone(d.elements);oneColor.filter(e=>e.kind==='stamp').forEach(e=>e.color='green');oneColor.push({...d.elements[0],id:7,kind:'ribbon',motif:'bow',color:'red'});assert.equal(cardRequirements(oneColor).colors,1);assert.equal(cardCorrect(oneColor),false);
 const outside=structuredClone(d.elements);outside[0].x=0;assert.equal(cardRequirements(outside).motifs,2);assert.equal(cardCorrect(outside),false);
 const overlap=structuredClone(d.elements);overlap.forEach(e=>{e.x=50;e.y=50;});assert.ok(cardCorrect(overlap));
});
test('ordinary workshop workflow, isolated reset/undo/redo, save at every stage, idempotent key',()=>{
 let s=begin();s=edit(s,'wreath',wreath());s=act(s,{type:'w.undo'});assert.equal(s.workshop.documents.wreath.present.elements.length,0);s=act(s,{type:'w.redo'});assert.equal(s.workshop.documents.wreath.present.elements.length,9);
 s=act(s,{type:'w.check'});s=edit(s,'layers',STENCIL_SOLUTION);
 let stored='';const p=createPersistence(()=>({setItem:(k,v)=>stored=v,getItem:()=>stored}));p.save(s);assert.deepEqual(p.load().state,s);
 s=act(s,{type:'w.reset'});assert.deepEqual(s.workshop.documents.layers.present.placed,[]);assert.equal(s.workshop.documents.wreath.present.elements.length,9);s=act(s,{type:'w.undo'});s=act(s,{type:'w.check'});
 s=edit(s,'card',card());p.save(s);s=p.load().state;assert.ok(cardCorrect(s.workshop.documents.card.present.elements));s=act(s,{type:'w.check'});assert.equal(s.flags.includes('churchOpen'),false);
 p.save(s);s=p.load().state;s=act(s,{type:'w.collect'});s=act(s,{type:'w.collect'});assert.equal(s.inventory.filter(x=>x==='paperKey').length,1);assert.deepEqual(s.seals.earned,['seal1','seal2']);assert.ok(s.flags.includes('churchOpen'));
 s=act(s,{type:'scene',id:'village'});p.save(s);assert.deepEqual(p.load().state,s);
});
test('migration of phase-II progress preserves seals, clues, position schema; corrupt workshop blocked',()=>{
 const old=act(fresh(),{type:'hostChapter2',id:'fairytale'});delete old.workshop;delete old.village;
 let raw=JSON.stringify({gameId:'drei-nuesse',schemaVersion:2,contentVersion:'phase2-1',state:old});const p=createPersistence(()=>({getItem:()=>raw,setItem:(k,v)=>raw=v}));const loaded=p.load();assert.equal(loaded.status,'loaded');assert.deepEqual(loaded.state.chapter2,old.chapter2);assert.deepEqual(loaded.state.seals,old.seals);assert.ok(valid(loaded.state));p.save(loaded.state);assert.equal(JSON.parse(raw).schemaVersion,VERSION);assert.equal(JSON.parse(raw).contentVersion,CONTENT_VERSION);
 const corrupt=begin();corrupt.workshop.documents.card.present.elements=[{id:1,kind:'text',motif:'<script>'}];assert.equal(valid(corrupt),false);
 const impossible=begin();impossible.flags.push('churchOpen');assert.equal(valid(impossible),false);
});
test('village destinations reachable in every direction; no segments cross inflated colliders',()=>{
 const starts=[VILLAGE.start,...DESTINATIONS.map(d=>d.entrance)];
 for(const start of starts)for(const d of DESTINATIONS){const path=route(start,d.entrance);assert.ok(path.length,d.id);let previous=start;for(const p of path){assert.ok(free(p));assert.ok(lineFree(previous,p));previous=p;}assert.deepEqual(path.at(-1),d.entrance);}
 assert.equal(free({x:200,y:300}),false);assert.deepEqual(route({x:200,y:300},VILLAGE.start),[]);assert.ok(route(VILLAGE.start,{x:200,y:300}).every(free));
});
test('locked access, out of order tasks, invalid position and premature collection rejected',()=>{
 assert.equal(transition(fresh(),{type:'nut3'}).ok,false);assert.equal(transition(fresh(),{type:'scene',id:'village'}).ok,false);
 const s=begin();for(const a of [{type:'w.task',task:'card'},{type:'w.collect'},{type:'village.position',position:{x:200,y:300}},{type:'w.edit',task:'wreath',document:card()}])assert.equal(transition(s,a).ok,false);
 assert.deepEqual(s.workshop.documents.layers.present,blankDocument('layers'));
});
test('connected ordinary state path from prologue through chapters I/II to church without host grants',()=>{
 let s=fresh();for(const a of [{type:'letter'},{type:'nut'},{type:'use',item:'studyKey',target:'studyDoor'},{type:'scene',id:'study'}])s=act(s,a);
 for(const [zone,coins] of [['left',[1,2,3]],['right',[4,5,6]]])for(const coin of coins)s=act(s,{type:'move',zone,coin});s=act(s,{type:'weigh'});
 s=act(s,{type:'move',coin:7,zone:'left'});s=act(s,{type:'move',coin:8,zone:'right'});s=act(s,{type:'weigh'});s=act(s,{type:'guess',coin:8});s=act(s,{type:'use',item:'starCoin',target:'drawer'});s=act(s,{type:'cipherText',value:'WO ERINNERUNGEN AN DER WAND HAENGEN'});s=act(s,{type:'cipherCheck',mode:'full'});
 for(let i=0;i<4;i++)while(s.lock[i]!==i)s=act(s,{type:'wheel',index:i,delta:1});s=act(s,{type:'safeCheck'});
 s=act(s,{type:'scene',id:'hall'});s=act(s,{type:'insert',id:'seal1'});s=act(s,{type:'nut2'});s=act(s,{type:'scene',id:'wardrobe'});
 for(let nut=0;nut<3;nut++)for(let kind=0;kind<3;kind++)s=act(s,{type:'c2.place',kind,value:nut,nut});s=act(s,{type:'c2.transform'});
 s=act(s,{type:'scene',id:'clearing'});while(s.chapter2.aim.round<3)s=act(s,{type:'c2.shoot',time:0});
 s=act(s,{type:'scene',id:'ballroom'});for(const id of ['wardrobe','terrace'])s=act(s,{type:'c2.find',id});for(const [guest,topic] of [['C','wardrobe'],['B','terrace']]){s=act(s,{type:'c2.hear',guest,topic});s=act(s,{type:'c2.evidence',guest,topic});}s=act(s,{type:'c2.suspect',id:'D'});s=act(s,{type:'c2.prove'});for(let index=0;index<3;index++)s=act(s,{type:'c2.roll',index,value:index});for(const [index,value] of [2,4,1,2].entries())for(let i=0;i<value;i++)s=act(s,{type:'c2.chestWheel',index,delta:1});s=act(s,{type:'c2.chestCheck'});
 s=act(s,{type:'scene',id:'hall'});s=act(s,{type:'insert',id:'seal2'});s=act(s,{type:'nut3'});s=act(s,{type:'scene',id:'village'});s=act(s,{type:'village.position',position:DESTINATIONS[0].entrance});s=act(s,{type:'scene',id:'workshop'});
 s=edit(s,'wreath',wreath());s=act(s,{type:'w.check'});s=edit(s,'layers',{...STENCIL_SOLUTION,placed:[4,2,0]});s=act(s,{type:'w.check'});s=edit(s,'card',card());s=act(s,{type:'w.check'});s=act(s,{type:'w.collect'});s=act(s,{type:'scene',id:'village'});assert.ok(s.flags.includes('churchOpen'));assert.equal(s.finale.completed,false);
 // Extend the existing full path through phase 3B without skipping any puzzle.
 s=act(s,{type:'scene',id:'church'});for(const [index,song] of CAROLS.entries())s=act(s,{type:'music.assign',index,id:song.id});s=act(s,{type:'music.assignCheck'});
 s=act(s,{type:'music.memoryStart',order:shuffleCards(()=>.3)});for(let i=0;i<5;i++){s=act(s,{type:'music.memoryFlip',id:i*2});s=act(s,{type:'music.memoryFlip',id:i*2+1});}
 for(const [index,value] of ORGAN_CODE.entries())for(let j=0;j<value;j++)s=act(s,{type:'music.organWheel',index,delta:1});s=act(s,{type:'music.organCheck'});
 for(const seq of BELL_SEQUENCES)for(const index of seq)s=act(s,{type:'music.bellPress',index});s=act(s,{type:'music.collect'});s=act(s,{type:'scene',id:'machine'});
 for(const [row,track] of TRACKS.entries())for(const n of track.target.filter(n=>!track.fixed.includes(n)))s=act(s,{type:'music.toggle',row,step:n-1});s=act(s,{type:'music.sequenceCheck'});
 assert.ok(s.flags.includes('cooperationOpen'));assert.deepEqual(s.seals.earned,['seal1','seal2']);assert.equal(s.finale.completed,false);assert.equal(JSON.stringify(s).includes('.mp3'),false);
});
