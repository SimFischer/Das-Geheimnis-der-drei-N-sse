import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,transition,compare,normalize} from '../js/core/state.js';
import {createPersistence,valid,KEY} from '../js/core/save.js';
import {glyph,ALPHABET} from '../js/mechanics/cipher.js';
import {MESSAGE,SAFE} from '../data/game.js';
function play(s,a){const r=transition(s,a);assert.equal(r.ok,true,r.message);assert.ok(valid(r.state),'reachable state must validate');return r.state;}
function prepare(){return play(fresh(),{type:'hostComplete',id:'prologue'});}
const move=(s,coin,zone)=>play(s,{type:'move',coin,zone});
test('complete ordinary prologue and chapter I, reward idempotency, seal placement',()=>{
 let s=fresh();
 assert.equal(transition(s,{type:'nut'}).ok,false);
 assert.equal(transition(s,{type:'scene',id:'study'}).ok,false);
 s=play(s,{type:'letter'});s=play(s,{type:'nut'});
 s=play(s,{type:'use',item:'studyKey',target:'studyDoor'});s=play(s,{type:'scene',id:'study'});
 for(const i of [1,2,3])s=move(s,i,'left');for(const i of [4,5,6])s=move(s,i,'right');
 s=play(s,{type:'weigh'});assert.equal(s.balance.history[0].result,0);
 assert.deepEqual(s.balance.places,Array(9).fill('tray'));
 s=move(s,7,'left');s=move(s,8,'right');s=play(s,{type:'weigh'});assert.equal(s.balance.history[1].result,1);
 assert.equal(transition(s,{type:'weigh'}).ok,false);
 assert.equal(transition(s,{type:'guess',coin:7}).ok,false);
 s=play(s,{type:'guess',coin:8});s=play(s,{type:'guess',coin:8});
 assert.equal(s.inventory.filter(x=>x==='starCoin').length,1);
 s=play(s,{type:'use',item:'starCoin',target:'drawer'});
 s=play(s,{type:'cipherText',value:'Wo Erinnerungen an der Wand hängen'});
 s=play(s,{type:'cipherCheck',mode:'full'});
 for(let i=0;i<4;i++)while(s.lock[i]!==i)s=play(s,{type:'wheel',index:i,delta:1});
 s=play(s,{type:'safeCheck'});s=play(s,{type:'safeCheck'});
 assert.deepEqual(s.seals.earned,['seal1']);assert.equal(s.nuts[1],'available');
 s=play(s,{type:'insert',id:'seal1'});s=play(s,{type:'insert',id:'seal1'});
 assert.equal(s.inventory.includes('seal1'),false);assert.deepEqual(s.seals.inserted,['seal1']);
});
test('all nine lighter coins are supported by actual mass comparison',()=>{
 for(let light=1;light<=9;light++){
  const first=compare([1,2,3],[4,5,6],light);
  const candidates=first<0?[1,2,3]:first>0?[4,5,6]:[7,8,9];
  const second=compare([candidates[0]],[candidates[1]],light);
  assert.equal(second<0?candidates[0]:second>0?candidates[1]:candidates[2],light);
 }
});
test('invalid weights do not consume attempts; restart preserves all other progress and journal',()=>{
 let s=prepare();const before=structuredClone(s);
 assert.equal(transition(s,{type:'weigh'}).ok,false);
 s=move(s,1,'left');assert.equal(transition(s,{type:'weigh'}).ok,false);
 s=move(s,2,'right');s=play(s,{type:'weigh'});
 s=play(s,{type:'restartBalance'});
 assert.equal(s.balance.history.length,0);assert.equal(s.balance.attempt,2);assert.equal(s.journal.length,1);
 assert.deepEqual(s.inventory,before.inventory);assert.deepEqual(s.flags,before.flags);
});
test('shared glyph mapping, all 26 unique SVGs, normalization, partial answer rejection',()=>{
 assert.equal(new Set([...ALPHABET].map(glyph)).size,26);
 let s=play(prepare(),{type:'hostComplete',id:'cipher'});
 s.solved=s.solved.filter(x=>x!=='cipher');s.clues=s.clues.filter(x=>x!=='message');
 s=play(s,{type:'mapping',glyph:'W',value:'A'});assert.equal(s.cipher.mapping.W,'A');
 s=play(s,{type:'mapping',glyph:'W',value:'W'});
 assert.equal(transition(s,{type:'cipherCheck',mode:'mapping'}).ok,false);
 for(const c of new Set(MESSAGE.replaceAll(' ','')))s=play(s,{type:'mapping',glyph:c,value:c});
 s=play(s,{type:'cipherCheck',mode:'mapping'});assert.ok(s.solved.includes('cipher'));
 assert.equal(normalize('Hängen'),'HAENGEN');
});
test('safe rules yield exactly one of all 24 permutations',()=>{
 const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
 const solutions=perm(SAFE.answer).filter(p=>p.indexOf('compass')!==0&&p.indexOf('key')+1===p.indexOf('star')&&p.indexOf('square')>p.indexOf('compass'));
 assert.deepEqual(solutions,[SAFE.answer]);
});
test('save roundtrip and every host checkpoint validates; invalid/future data is preserved',()=>{
 let value=null;const storage={getItem:()=>value,setItem:(k,v)=>{assert.equal(k,KEY);value=v;},removeItem:()=>{value=null;}};
 for(const id of ['prologue','balance','cipher','safe']){
  const s=play(fresh(),{type:'hostComplete',id});const p=createPersistence(()=>storage);
  assert.ok(p.save(s));assert.deepEqual(p.load().state,s);
 }
 value='{"schemaVersion":999}';const bad=createPersistence(()=>storage);
 assert.equal(bad.load().status,'blocked');assert.equal(bad.save(fresh()),false);assert.equal(value,'{"schemaVersion":999}');
 bad.reset();assert.equal(bad.save(fresh()),true);
});
test('corrupt nested saves rejected and denied storage keeps playable memory state',()=>{
 for(const change of [s=>s.balance.places.push('left'),s=>s.lock[0]=100,s=>s.scene='unknown',s=>s.nuts[1]='available',s=>s.cipher.mapping={A:'<img>'}]){
  const s=fresh();change(s);assert.equal(valid(s),false);
 }
 const p=createPersistence(()=>{throw Error('denied');});
 assert.equal(p.load().status,'blocked');assert.equal(p.save(fresh()),false);
 assert.equal(transition(fresh(),{type:'letter'}).ok,true);
});
