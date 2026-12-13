import {WREATH_GOAL,STENCILS,MAX_STENCILS,KEY_MASK,MOTIFS,PUNCHES,TEXTS,INKS} from '../../data/workshop.js';
export const rotateMask=m=>m[0].split('').map((_,x)=>m.map(row=>row[x]).reverse().join(''));
export function turned(m,n){for(let i=0;i<n;i++)m=rotateMask(m);return m;}
// Gold remains where every placed stencil has a hole; the layer order does not matter.
export function overlap(d){const ms=d.placed.map(i=>turned(STENCILS[i].mask,d.rot[i]));return KEY_MASK.map((row,y)=>[...row].map((_,x)=>ms.length&&ms.every(m=>m[y][x]==='1')?'1':'0').join(''));}
export const layersCorrect=d=>d.placed.length>0&&overlap(d).join('')===KEY_MASK.join('');
// The wreath is a playful introduction to the tools: only the required motifs
// in their colors count. Position, rotation and additional decoration are free.
export function wreathMatch(elements){
 const count=(motif,color)=>elements.filter(e=>e.kind==='stamp'&&e.motif===motif&&e.color===color).length;
 const parts=WREATH_GOAL.map(g=>({...g,have:Math.min(g.count,count(g.motif,g.color))}));
 return {parts,matched:parts.reduce((n,p)=>n+p.have,0),ok:parts.every(p=>p.have>=p.count)};
}
export function dimensions(e){return e.kind==='text'?[64,12]:e.kind==='ribbon'?[36,16]:e.motif==='branch'?[32,15]:e.motif==='berries'?[10,10]:[20,20];}
export function inside(e){const [w,h]=dimensions(e).map(n=>n*e.size/2),r=e.rotation*Math.PI/180,dx=Math.abs(w*Math.cos(r))+Math.abs(h*Math.sin(r)),dy=Math.abs(w*Math.sin(r))+Math.abs(h*Math.cos(r));return e.x-dx>=0&&e.x+dx<=100&&e.y-dy>=0&&e.y+dy<=100;}
export function cardRequirements(elements){const present=elements.filter(inside),stamps=present.filter(e=>e.kind==='stamp');return {motifs:new Set(stamps.map(e=>e.motif)).size,colors:new Set(stamps.map(e=>e.color)).size,punch:present.some(e=>e.kind==='punch')};}
export const cardCorrect=e=>{const c=cardRequirements(e);return c.motifs>=3&&c.colors>=2&&c.punch;};
export function validDocument(d,task){
 if(!d||typeof d!=='object')return false;
 if(task==='layers')return Array.isArray(d.placed)&&d.placed.length<=MAX_STENCILS&&new Set(d.placed).size===d.placed.length&&d.placed.every(i=>Number.isInteger(i)&&i>=0&&i<STENCILS.length)&&Array.isArray(d.rot)&&d.rot.length===STENCILS.length&&d.rot.every(r=>[0,1,2,3].includes(r));
 if(!['cream','red','green'].includes(d.paper)||!Number.isInteger(d.nextId)||d.nextId<1||d.nextId>100000||!Array.isArray(d.elements)||d.elements.length>60)return false;
 const seen=new Set();
 return d.elements.every(e=>{if(!e||!Number.isInteger(e.id)||e.id<1||e.id>=d.nextId||seen.has(e.id))return false;seen.add(e.id);
  return ['stamp','punch','ribbon','text'].includes(e.kind)&&(e.kind==='stamp'?Object.hasOwn(MOTIFS,e.motif):e.kind==='punch'?Object.hasOwn(PUNCHES,e.motif):e.kind==='text'?TEXTS.includes(e.motif):e.motif==='bow')&&Object.hasOwn(INKS,e.color)&&(e.kind!=='ribbon'||['red','gold'].includes(e.color))&&[.75,1,1.3].includes(e.size)&&Number.isFinite(e.x)&&e.x>=0&&e.x<=100&&Number.isFinite(e.y)&&e.y>=0&&e.y<=100&&Number.isInteger(e.rotation)&&e.rotation>=0&&e.rotation<360&&(task!=='wreath'||(e.kind==='stamp'&&['branch','berries','star','snowflake'].includes(e.motif)&&e.size===1));});
}
