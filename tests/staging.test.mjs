import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectPng} from '../scripts/inspect-sprites.mjs';
import {ROOM,SPRITES,BALL_GUESTS,BALL_PROPS,ROOM_PROPS,spriteRect,hitPolygon} from '../data/staging.js';
import {SCENES} from '../data/scenes.js';
import {AVAILABLE_ASSETS} from '../data/asset-manifest.js';
test('visible PNG feet/base anchors remain on the same illustrated surface at different viewport scales',()=>{
 const layouts=[...Object.entries(BALL_GUESTS).map(([id,p],i)=>[SPRITES[['fuchs','hirsch','schwan','eule','rabe','schmetterling'][i]],p]),...Object.values(BALL_PROPS).map(p=>[SPRITES[p.sprite],p]),...Object.values(ROOM_PROPS).flatMap(room=>Object.values(room).map(p=>[SPRITES[p.sprite],p]))];
 for(const [sprite,p] of layouts){const r=spriteRect(sprite,p),[x,y,w,h]=sprite.bounds;
  for(const screenWidth of [700,842.6667,1200]){const scale=screenWidth/ROOM.width;
   assert.ok(Math.abs((r.x+(sprite.foot[0]-x)/w*r.width)*scale-p.x*scale)<1e-7);
   assert.ok(Math.abs((r.y+(sprite.foot[1]-y)/h*r.height)*scale-p.y*scale)<1e-7);
  }
  if(p.width===undefined)assert.ok(Math.abs(r.width/r.height-w/h)<1e-9,'proportional actor/material');
 }
});
test('ballroom staging preserves actions, reveal registration and separate chest space',()=>{
 const names=['fuchs','hirsch','schwan','eule','rabe','schmetterling'];
 assert.deepEqual(SCENES.ballroom.spots.filter(s=>s.staging?.actor).map(s=>s.action),['guest-A','guest-B','guest-C','guest-D','guest-E','guest-F']);
 for(const name of names){const s=SPRITES[name],png=inspectPng(new URL('../'+s.path,import.meta.url));assert.ok(AVAILABLE_ASSETS.includes(s.path));assert.deepEqual(png.size,s.size);assert.deepEqual(png.bounds,s.bounds);assert.deepEqual(png.bands,s.bands);assert.match(hitPolygon(s),/^polygon\(/);assert.equal(s.bands.length,16);}
 assert.deepEqual(spriteRect(SPRITES.eule,BALL_GUESTS.D),spriteRect(SPRITES['eule-enttarnt'],BALL_GUESTS.D));
 const chest=spriteRect(SPRITES.fairytale,BALL_PROPS.fairytale);
 Object.values(BALL_GUESTS).forEach((p,i)=>{const a=spriteRect(SPRITES[names[i]],p);assert.ok(chest.x+chest.width<a.x||a.x+a.width<chest.x||chest.y+chest.height<a.y||a.y+a.height<chest.y,'chest does not cover a guest');});
 assert.equal(new Set(Object.values(BALL_GUESTS).map(p=>p.y)).size,6);
});
