import test from 'node:test';import assert from 'node:assert/strict';
import {transition,fresh} from '../js/core/state.js';import {migrateEnvelope} from '../js/core/save.js';import {validFinale as valid} from '../js/core/finale.js';
import {FINALE_ASSETS} from '../data/finale.js';import {AVAILABLE_ASSETS} from '../data/asset-manifest.js';import {sealArt} from '../js/ui/seal.js';import {existsSync} from 'node:fs';
test('all nine delivered finale illustrations are published; shared seals retain distinct Roman numerals',()=>{
 const paths=[...FINALE_ASSETS.frames,...FINALE_ASSETS.cloths,FINALE_ASSETS.backdrop,FINALE_ASSETS.parchment,FINALE_ASSETS.seal];assert.equal(new Set(paths).size,9);
 for(const p of paths){assert.ok(AVAILABLE_ASSETS.includes(p),p+' registered');assert.ok(existsSync(new URL('../'+p,import.meta.url)),p+' present');}
 for(const [i,n] of ['I','II','III'].entries()){assert.ok(sealArt(i).includes('>'+n+'</b>'));assert.ok(sealArt(i).includes(FINALE_ASSETS.seal));assert.equal(sealArt(i).includes('<svg'),false);}
});
test('finale saves each step and completes without losing the gift',()=>{
 let s=fresh();s.seals={earned:['seal1','seal2','seal3'],inserted:[]};
 assert.equal(transition(s,{type:'finale.start'}).ok,false);
 s.seals.inserted=['seal1','seal2','seal3'];
 s=transition(s,{type:'finale.start'}).state;assert.equal(valid(s),true);
 s=transition(s,{type:'finale.reveal',index:1}).state;assert.deepEqual(s.finale,{completed:false,started:true,revealed:[1]});assert.equal(valid(s),true);
 const skipped=transition(s,{type:'finale.complete'}).state;assert.equal(skipped.finale.completed,true);assert.equal(valid(skipped),true);
 for(const i of [0,2])s=transition(s,{type:'finale.reveal',index:i}).state;assert.equal(s.finale.completed,true);
});
test('phase3c-2 saves migrate to the finale state',()=>{
 const e=migrateEnvelope({schemaVersion:4,contentVersion:'phase3c-2',state:{...fresh(),finale:{completed:false}}});
 assert.deepEqual(e.state.finale,{completed:false,started:false,revealed:[]});
});
