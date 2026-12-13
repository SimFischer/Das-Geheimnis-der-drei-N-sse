import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GUESTS} from '../data/chapter2.js';
import {SCENES} from '../data/scenes.js';
test('all twelve guest statements match PUZZLES.md verbatim',async()=>{
 const source=await readFile(new URL('../PUZZLES.md',import.meta.url),'utf8');
 for(const g of GUESTS)for(const topic of ['wardrobe','terrace'])assert.ok(source.includes('„'+g[topic]+'“'),g.id+'/'+topic);
});
test('hotspots stay in the shared image coordinate space',()=>{
 for(const scene of Object.values(SCENES))for(const s of scene.spots){assert.ok(s.x>=0&&s.y>=0&&s.w>0&&s.h>0&&s.x+s.w<=100&&s.y+s.h<=100,s.id);}
});
