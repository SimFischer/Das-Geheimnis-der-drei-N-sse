import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fresh,transition,VERSION} from '../js/core/state.js';
import {valid,createPersistence} from '../js/core/save.js';
import {CAROLS,MEMORY_SONGS,MEMORY_CARDS,ORGAN_CODE,ORGAN_SYMBOLS,BELLS,BELL_SEQUENCES,TRACKS,TARGET_MATRIX,initialMatrix,correctTracks,shuffleCards} from '../data/music.js';
const act=(s,a)=>{const r=transition(s,a);assert.ok(r.ok,r.message);assert.ok(valid(r.state),'reachable state validates: '+a.type);return r.state;};
function begin(){let s=act(fresh(),{type:'hostChapter2',id:'fairytale'});s=act(s,{type:'nut3'});for(const task of ['wreath','layers','card'])s=act(s,{type:'w.host',task});return act(s,{type:'w.collect'});}
function notes(s){for(const [index,song] of CAROLS.entries())s=act(s,{type:'music.assign',index,id:song.id});return act(s,{type:'music.assignCheck'});}
function memory(s){s=act(s,{type:'music.memoryStart',order:shuffleCards(()=>.3)});for(let i=0;i<5;i++){s=act(s,{type:'music.memoryFlip',id:i*2});s=act(s,{type:'music.memoryFlip',id:i*2+1});}return s;}
function organ(s){for(const [index,value] of ORGAN_CODE.entries())for(let j=0;j<value;j++)s=act(s,{type:'music.organWheel',index,delta:1});return act(s,{type:'music.organCheck'});}
function bells(s){for(const sequence of BELL_SEQUENCES)for(const index of sequence)s=act(s,{type:'music.bellPress',index});return s;}
const roundtrip=s=>{let raw;const p=createPersistence(()=>({setItem:(k,v)=>raw=v,getItem:()=>raw}));assert.ok(p.save(s));const r=p.load();assert.equal(r.status,'loaded');assert.deepEqual(r.state,s);return r.state;};
test('all ten catalog entries and title/file mappings match PUZZLES v0.6, no title/path duplicates',async()=>{
 const all=[...CAROLS,...MEMORY_SONGS];assert.equal(all.length,10);for(const prop of ['id','title','path'])assert.equal(new Set(all.map(s=>s[prop])).size,10);
 const spec=await readFile(new URL('../PUZZLES.md',import.meta.url),'utf8');assert.match(spec,/Version 0\.6/);
 for(const song of all){assert.ok(spec.includes(song.title),song.title);assert.ok(spec.includes(song.path.split('/').at(-1)),song.path);assert.ok(song.clue.length>30);assert.ok(!song.clue.includes(song.title));assert.equal(song.preview.start,0);assert.equal(song.preview.reviewed,false);assert.equal(song.preview.seconds,25);}
 assert.deepEqual(CAROLS.map(s=>[s.symbol,s.digit]),[['moon',4],['bell',7],['crown',2],['rose',9],['gate',5]]);
 assert.deepEqual(MEMORY_SONGS.map(s=>s.path.split('/').at(-1)),['suesser-die-glocken.mp3','vom-himmel-hoch.mp3','macht-hoch-die-tuer.mp3','es-ist-ein-ros-entsprungen.mp3','maria-durch-ein-dornwald.mp3']);
});
test('five assignments checked jointly; wrong and duplicate titles do not reveal digits',()=>{
 let s=begin();assert.equal(transition(s,{type:'music.assignCheck'}).ok,false);
 for(let row=0;row<5;row++)for(const song of CAROLS){const copy=structuredClone(notes(begin()));copy.solved=copy.solved.filter(x=>x!=='carols');copy.music.assignment[row]=song.id;assert.equal(transition(copy,{type:'music.assignCheck'}).ok,CAROLS[row].id===song.id);}
 s=notes(s);s=roundtrip(s);assert.ok(s.solved.includes('carols'));assert.equal(transition(s,{type:'music.assign',index:0,id:'joy'}).ok,false);
});
test('all 25 memory combinations yield exactly five pairs, mismatch waits for confirmation, order persists',()=>{
 for(let melody=0;melody<5;melody++)for(let title=0;title<5;title++){
  let s=notes(begin());const order=shuffleCards(()=>.37);s=act(s,{type:'music.memoryStart',order});s=act(s,{type:'music.memoryFlip',id:melody*2});s=roundtrip(s);s=act(s,{type:'music.memoryFlip',id:title*2+1});
  assert.equal(s.music.memory.found.length,melody===title?1:0);s=roundtrip(s);
  if(melody!==title){assert.equal(transition(s,{type:'music.memoryFlip',id:(melody*2+2)%10}).ok,false);s=act(s,{type:'music.memoryHide'});assert.deepEqual(s.music.memory.revealed,{melody:null,title:null});}
  s=act(s,{type:'music.memoryStart',order:MEMORY_CARDS.map(c=>c.id)});assert.deepEqual(s.music.memory.order,order);
 }
});
test('symbol strip derives unique 52947; both musical prerequisites guard the reused lock',()=>{
 assert.deepEqual(ORGAN_SYMBOLS,['gate','crown','rose','moon','bell']);assert.equal(ORGAN_CODE.join(''),'52947');
 assert.equal(transition(begin(),{type:'music.organCheck'}).ok,false);assert.equal(transition(notes(begin()),{type:'music.organCheck'}).ok,false);
 const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];let accepted=0;const state=memory(notes(begin()));
 for(const digits of perm(ORGAN_CODE)){const copy=structuredClone(state);copy.music.organ=digits;const r=transition(copy,{type:'music.organCheck'});if(r.ok){accepted++;assert.equal(digits.join(''),'52947');}}
 assert.equal(accepted,1);
});
test('all three explicit bell sequences, wrong notes restart only current round, checkpoints survive reload',()=>{
 assert.deepEqual(BELLS.map(b=>b.note),['C4','D4','E4','G4','A4']);assert.deepEqual(BELL_SEQUENCES.map(seq=>seq.map(i=>BELLS[i].note)),[['C4','E4','G4'],['G4','E4','C4','D4','G4'],['E4','G4','A4','G4','E4','D4','C4']]);
 let s=organ(memory(notes(begin())));
 for(let round=0;round<3;round++){
  for(let pos=0;pos<BELL_SEQUENCES[round].length;pos++){
   let partial=structuredClone(s);for(const index of BELL_SEQUENCES[round].slice(0,pos))partial=act(partial,{type:'music.bellPress',index});
   const wrong=transition(partial,{type:'music.bellPress',index:(BELL_SEQUENCES[round][pos]+1)%5});assert.equal(wrong.feedback,'retry');assert.equal(wrong.state.music.bells.round,round);assert.deepEqual(wrong.state.music.bells.input,[]);assert.ok(valid(wrong.state));
  }
  for(const index of BELL_SEQUENCES[round])s=act(s,{type:'music.bellPress',index});s=roundtrip(s);assert.equal(s.music.bells.round,round+1);
 }
 assert.equal(s.music.key,'ready');assert.equal(s.flags.includes('machineOpen'),false);s=act(s,{type:'music.collect'});s=act(s,{type:'music.collect'});assert.equal(s.inventory.filter(x=>x==='machineKey').length,1);assert.ok(s.flags.includes('machineOpen'));
});
test('sequencer target covers 32 exact cells; fixed contacts immutable, all 32 single errors rejected',()=>{
 assert.deepEqual(TARGET_MATRIX.map(row=>row.flatMap((v,i)=>v?[i+1]:[])),[[1,5],[3,7],[1,4,6],[2,8]]);assert.deepEqual(initialMatrix().map(row=>row.flatMap((v,i)=>v?[i+1]:[])),[[1],[7],[1],[2]]);
 const s=act(bells(organ(memory(notes(begin())))),{type:'music.collect'});
 for(let row=0;row<4;row++)for(let step=0;step<8;step++){
  const copy=structuredClone(s);copy.music.matrix=structuredClone(TARGET_MATRIX);copy.music.matrix[row][step]=!copy.music.matrix[row][step];assert.ok(correctTracks(copy.music.matrix)<4);assert.equal(transition(copy,{type:'music.sequenceCheck'}).ok,false);
  assert.equal(transition(s,{type:'music.toggle',row,step}).ok,!TRACKS[row].fixed.includes(step+1));
 }
});
test('ordinary church to sequencer, saved matrix resumes and unlock is idempotent without third seal',()=>{
 let s=begin();s=act(s,{type:'scene',id:'church'});s=notes(s);s=memory(s);s=organ(s);s=bells(s);s=act(s,{type:'music.collect'});s=act(s,{type:'scene',id:'machine'});
 for(const [row,track] of TRACKS.entries())for(const n of track.target.filter(n=>!track.fixed.includes(n))){s=act(s,{type:'music.toggle',row,step:n-1});s=roundtrip(s);}
 s=act(s,{type:'music.sequenceCheck'});s=act(s,{type:'music.sequenceCheck'});assert.equal(s.flags.filter(x=>x==='cooperationOpen').length,1);assert.deepEqual(s.seals.earned,['seal1','seal2']);assert.equal(s.finale.completed,false);roundtrip(s);
});
test('phase-3A schema migration preserves completed workshop/card/position, future or corrupt music rejected',()=>{
 const old=begin();old.village.position={x:1200,y:530};delete old.music;const raw=JSON.stringify({gameId:'drei-nuesse',schemaVersion:3,contentVersion:'phase3a-1',state:old});const p=createPersistence(()=>({getItem:()=>raw}));const r=p.load();assert.equal(r.status,'loaded');assert.deepEqual(r.state.workshop,old.workshop);assert.deepEqual(r.state.village,old.village);assert.ok(valid(r.state));assert.equal(VERSION,4);
 for(const change of [s=>s.music.memory.order=[0,0],s=>s.music.memory.order=MEMORY_CARDS.map(c=>c.id),s=>s.music.organ[0]=1,s=>s.music.memory.found=[0,0],s=>s.music.bells.round=3,s=>s.flags.push('machineOpen'),s=>s.music.matrix[0][0]=false,s=>s.scene='machine']){const bad=begin();change(bad);assert.equal(valid(bad),false);}
 assert.equal(transition(fresh(),{type:'scene',id:'church'}).ok,false);assert.equal(transition(begin(),{type:'scene',id:'machine'}).ok,false);
 for(const id of ['carols','memory','organ','bells','sequencer'])assert.ok(valid(act(begin(),{type:'music.host',id})));
});
