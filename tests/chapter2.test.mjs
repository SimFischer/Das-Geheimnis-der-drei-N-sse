import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,transition} from '../js/core/state.js';
import {valid,createPersistence,KEY} from '../js/core/save.js';
import {GUESTS,prove,targetLayout,shotTarget} from '../data/chapter2.js';
function act(s,a,config){const r=transition(s,a,config);assert.ok(r.ok,r.message);assert.ok(valid(r.state),'reachable chapter-II state validates');return r.state;}
function start(){return act(act(fresh(),{type:'hostComplete',id:'safe'}),{type:'nut2'});}
function dress(s){for(let round=0;round<3;round++){for(let slot=0;slot<3;slot++)s=act(s,{type:'c2.clothing',slot,value:round});s=act(s,{type:'c2.transform'});}return s;}
function aim(s){while(s.chapter2.aim.round<3){const a=s.chapter2.aim,t=targetLayout(a.round,0,a.motion).find(t=>!a.hits.includes(t.id));s=act(s,{type:'c2.marker',x:t.x,y:t.y});s=act(s,{type:'c2.shoot',time:0});}return s;}
function investigate(s){for(const id of ['wardrobe','terrace'])s=act(s,{type:'c2.find',id});for(const [guest,topic] of [['C','wardrobe'],['F','terrace']]){s=act(s,{type:'c2.hear',guest,topic});s=act(s,{type:'c2.evidence',guest,topic});}s=act(s,{type:'c2.suspect',id:'D'});return act(s,{type:'c2.prove'});}
test('ordinary chapter II through second seal and third nut, repeated rewards idempotent',()=>{
 let s=start();s=act(s,{type:'scene',id:'castle'});s=act(s,{type:'scene',id:'wardrobe'});s=dress(s);
 s=act(s,{type:'scene',id:'clearing'});s=aim(s);s=act(s,{type:'scene',id:'ballroom'});s=investigate(s);
 for(let index=0;index<3;index++)s=act(s,{type:'c2.roll',index,value:index});
 for(const [index,value] of [2,4,1,2].entries())for(let i=0;i<value;i++)s=act(s,{type:'c2.chestWheel',index,delta:1});
 s=act(s,{type:'c2.chestCheck'});s=act(s,{type:'c2.chestCheck'});assert.deepEqual(s.seals.earned,['seal1','seal2']);
 assert.equal(s.nuts[2],'available');s=act(s,{type:'scene',id:'hall'});s=act(s,{type:'insert',id:'seal2'});assert.equal(s.inventory.includes('seal2'),false);
});
test('all six candidates and every pair of recorded witnesses, both valid terrace witnesses',()=>{
 const heard=GUESTS.flatMap(g=>[g.id+'.wardrobe',g.id+'.terrace']);
 let accepted=0;
 for(const person of GUESTS)for(const w of GUESTS)for(const t of GUESTS){
  const result=prove(person.id,{wardrobe:w.id,terrace:t.id},heard,['wardrobe','terrace']);
  const expected=person.id==='D'&&w.id==='C'&&['B','F'].includes(t.id);
  assert.equal(result.ok,expected,person.id+'/'+w.id+'/'+t.id);if(result.ok)accepted++;
 }
 assert.equal(accepted,2);
 assert.equal(prove('D',{wardrobe:'C',terrace:'B'},[],['wardrobe','terrace']).ok,false);
 assert.equal(prove('D',{wardrobe:'C',terrace:'B'},heard,['wardrobe']).ok,false);
 assert.equal(GUESTS.length,6);assert.ok(GUESTS.every(g=>g.wardrobe&&g.terrace));
});
test('all 27 costume choices per transformation and no premature access',()=>{
 const locked=fresh();assert.equal(transition(locked,{type:'nut2'}).ok,false);
 let s=start();assert.equal(transition(s,{type:'scene',id:'clearing'}).ok,false);
 for(let round=0;round<3;round++){
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){
   const copy=structuredClone(s);copy.chapter2.wardrobe.selected=[a,b,c];
   assert.equal(transition(copy,{type:'c2.transform'}).ok,a===round&&b===round&&c===round);
  }
  for(let slot=0;slot<3;slot++)s=act(s,{type:'c2.clothing',slot,value:round});
  s=act(s,{type:'c2.transform'});
 }
 assert.equal(transition(s,{type:'scene',id:'ballroom'}).ok,false);
});
test('aim uses actual overlap, moving target, unlimited misses, persisted multi-target hits',()=>{
 let s=dress(start());
 assert.notEqual(targetLayout(1,0)[0].x,targetLayout(1,2000)[0].x);
 assert.equal(targetLayout(1,2000,'still')[0].x,500);
 s=act(s,{type:'c2.marker',x:0,y:0});
 for(let i=0;i<20;i++)s=act(s,{type:'c2.shoot',time:0});
 assert.equal(s.chapter2.aim.round,0);assert.equal(s.chapter2.aim.misses,20);
 while(s.chapter2.aim.round<2){const target=targetLayout(s.chapter2.aim.round)[0];s=act(s,{type:'c2.marker',x:target.x,y:target.y});s=act(s,{type:'c2.shoot',time:0});}
 s=act(s,{type:'c2.marker',x:220,y:280});s=act(s,{type:'c2.shoot',time:0});assert.deepEqual(s.chapter2.aim.hits,['left']);
 assert.equal(shotTarget(s.chapter2.aim,targetLayout(2)),null);
 const restored=JSON.parse(JSON.stringify(s));assert.ok(valid(restored));assert.deepEqual(restored.chapter2.aim.hits,['left']);
});
test('creativity never evaluates story, once-only reroll persists, configured leading-zero code',()=>{
 let s=investigate(aim(dress(start())));
 for(let index=0;index<3;index++)s=act(s,{type:'c2.roll',index,value:0});
 s=act(s,{type:'c2.roll',index:0,value:1});assert.equal(transition(s,{type:'c2.roll',index:0,value:2}).ok,false);
 const loaded=JSON.parse(JSON.stringify(s));assert.equal(loaded.chapter2.creativity.rerolled[0],true);
 assert.equal(transition(s,{type:'c2.chestCheck'}).ok,false);
 for(let index=1;index<4;index++)s=act(s,{type:'c2.chestWheel',index,delta:1});
 assert.equal(transition(s,{type:'c2.chestCheck'},{chestCode:'9999'}).ok,false);
 s=act(s,{type:'c2.chestCheck'},{chestCode:'0111'});assert.ok(s.solved.includes('fairytale'));
});
test('phase-I saves migrate without losing progress; new states roundtrip including statements',()=>{
 const legacy=transition(fresh(),{type:'hostComplete',id:'safe'}).state;delete legacy.chapter2;
 let raw=JSON.stringify({schemaVersion:1,contentVersion:'phase1-1',gameId:'drei-nuesse',state:legacy});
 const storage={getItem:()=>raw,setItem:(key,value)=>{assert.equal(key,KEY);raw=value;},removeItem:()=>{raw=null;}};
 const p=createPersistence(()=>storage),loaded=p.load();assert.equal(loaded.status,'loaded');assert.deepEqual(loaded.state.solved,legacy.solved);assert.equal(loaded.state.chapter2.aim.round,0);
 let s=aim(dress(start()));for(const g of GUESTS)for(const topic of ['wardrobe','terrace'])s=act(s,{type:'c2.hear',guest:g.id,topic});
 assert.ok(p.save(s));assert.deepEqual(createPersistence(()=>storage).load().state,s);
 for(const id of ['wardrobe','aim','investigation','fairytale'])assert.ok(valid(transition(fresh(),{type:'hostChapter2',id}).state));
});
test('clearing evidence or suspect cannot submit an earlier invisible selection',()=>{
 let s=investigate(aim(dress(start())));
 s.solved=s.solved.filter(x=>x!=='investigation');s.flags=s.flags.filter(x=>x!=='guardianKnown');
 s=act(s,{type:'c2.evidence',topic:'wardrobe',guest:''});
 assert.equal(transition(s,{type:'c2.prove'}).ok,false);
 s=act(s,{type:'c2.evidence',topic:'wardrobe',guest:'C'});
 s=act(s,{type:'c2.suspect',id:''});assert.equal(transition(s,{type:'c2.prove'}).ok,false);
});
