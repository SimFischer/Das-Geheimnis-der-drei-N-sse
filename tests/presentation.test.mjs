import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {scalePose,scaleFrames,SCALE_FILES,coinPositions} from '../js/ui/balance-art.js';
import {symbol} from '../js/ui/dom.js';
import {AVAILABLE_ASSETS} from '../data/asset-manifest.js';
import {ROUTES,guidance} from '../data/presentation.js';
import {SCENES} from '../data/scenes.js';
import {fresh,transition} from '../js/core/state.js';
test('scale suspension points stay on the beam and upright for both weight directions',()=>{
 for(let angle=-8;angle<=8;angle+=.25){const p=scalePose(angle),a=angle*Math.PI/180;
  for(const [side,d] of [['left',-520],['right',520]]){assert.ok(Math.abs(p[side].x+240-(800+d*Math.cos(a)))<1e-8);assert.ok(Math.abs(p[side].y+24-(260+d*Math.sin(a)))<1e-8);}
 }
 assert.ok(scalePose(-7).left.y>scalePose(-7).right.y);assert.equal(SCALE_FILES.length,6);
 const sizes=[[1600,1000],[1280,160],[480,480],[480,480],[128,128],[256,256]];
 SCALE_FILES.forEach((p,i)=>{assert.ok(AVAILABLE_ASSETS.includes(p));const bytes=readFileSync(new URL('../'+p,import.meta.url));assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],sizes[i]);assert.equal(bytes[25],6,'RGBA required: '+p);});
 for(let n=1;n<=9;n++)for(const p of coinPositions(n)){assert.ok(p.x-64>40&&p.x+64<440);assert.ok(p.y>=300&&p.y<=400);}
 const points=symbol('star').match(/points="([^"]+)"/)[1].split(' ');assert.equal(points.length,16,'eight outer and eight inner vertices');
 for(const r of [-1,0,1])for(const side of ['beam','left','right']){const f=scaleFrames(r,side);assert.equal(f[0].offset,0);assert.equal(f.at(-1).offset,1);assert.equal(f.at(-1).transform,f.at(-2).transform);}
});
test('spatial routes are unique, fit the image and preserve locked scene access',()=>{
 for(const [scene,routes] of Object.entries(ROUTES)){assert.ok(SCENES[scene]);assert.equal(new Set(routes.map(r=>r.action)).size,routes.length);for(const r of routes){assert.ok(r.x>=0&&r.x<100&&r.y>=0&&r.y<94);assert.ok(r.label);}}
 const locked=fresh();assert.equal(transition(locked,{type:'scene',id:'study'}).ok,false);assert.equal(transition(locked,{type:'scene',id:'clearing'}).ok,false);
});
test('prologue guidance follows persisted progress without revealing puzzle solutions',()=>{
 let s=fresh();assert.equal(guidance(s).spot,'entrance');s=transition(s,{type:'scene',id:'hall'}).state;assert.equal(guidance(s).spot,'letter');s=transition(s,{type:'letter'}).state;assert.equal(guidance(s).spot,'nut1');s=transition(s,{type:'nut'}).state;assert.equal(guidance(s).tool,'bag');assert.equal(guidance(s,'studyKey').spot,'route-studyDoor');s=transition(s,{type:'use',item:'studyKey',target:'studyDoor'}).state;assert.equal(guidance(s).tool,undefined);
});
