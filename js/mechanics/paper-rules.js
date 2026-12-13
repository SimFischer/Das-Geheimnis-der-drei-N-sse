import {WREATH,MASK_A,MASK_B,KEY_MASK,MOTIFS,PUNCHES,TEXTS,INKS} from '../../data/workshop.js';
export const rotateMask=m=>m[0].split('').map((_,x)=>m.map(row=>row[x]).reverse().join(''));
export function turned(m,n){for(let i=0;i<n;i++)m=rotateMask(m);return m;}
export function overlap(rotation){const b=turned(MASK_B,rotation);return MASK_A.map((row,y)=>[...row].map((v,x)=>v==='1'&&b[y][x]==='1'?'1':'0').join(''));}
export const layersCorrect=d=>d.a&&d.b&&overlap(d.rotation).join('')===KEY_MASK.join('');
const angle=(a,b)=>Math.abs(((a-b+540)%360)-180);
export function wreathMatch(elements){
 // Maximum bipartite matching: repeated motifs cannot satisfy two target slots.
 const owner=new Map();
 function claim(t,seen){for(let i=0;i<elements.length;i++){
  const e=elements[i];if(seen.has(i)||e.kind!=='stamp'||e.motif!==t.motif||e.color!==t.color||e.size!==1||Math.hypot(e.x-t.x,e.y-t.y)>8||(t.motif==='branch'&&angle(e.rotation,t.rotation)>15))continue;
  seen.add(i);if(!owner.has(i)||claim(owner.get(i),seen)){owner.set(i,t);return true;}
 }return false;}
 let matched=0;for(const t of WREATH)if(claim(t,new Set()))matched++;
 return {matched,ok:elements.length===9&&matched===9};
}
export function dimensions(e){return e.kind==='text'?[64,12]:e.kind==='ribbon'?[36,16]:e.motif==='branch'?[32,15]:e.motif==='berries'?[10,10]:[20,20];}
export function inside(e){const [w,h]=dimensions(e).map(n=>n*e.size/2),r=e.rotation*Math.PI/180,dx=Math.abs(w*Math.cos(r))+Math.abs(h*Math.sin(r)),dy=Math.abs(w*Math.sin(r))+Math.abs(h*Math.cos(r));return e.x-dx>=0&&e.x+dx<=100&&e.y-dy>=0&&e.y+dy<=100;}
export function cardRequirements(elements){const present=elements.filter(inside),stamps=present.filter(e=>e.kind==='stamp');return {motifs:new Set(stamps.map(e=>e.motif)).size,colors:new Set(stamps.map(e=>e.color)).size,punch:present.some(e=>e.kind==='punch')};}
export const cardCorrect=e=>{const c=cardRequirements(e);return c.motifs>=3&&c.colors>=2&&c.punch;};
export function validDocument(d,task){
 if(!d||typeof d!=='object')return false;
 if(task==='layers')return typeof d.a==='boolean'&&typeof d.b==='boolean'&&[0,1,2,3].includes(d.rotation)&&['a','b'].includes(d.top);
 if(!['cream','red','green'].includes(d.paper)||!Number.isInteger(d.nextId)||d.nextId<1||d.nextId>100000||!Array.isArray(d.elements)||d.elements.length>60)return false;
 const seen=new Set();
 return d.elements.every(e=>{if(!e||!Number.isInteger(e.id)||e.id<1||e.id>=d.nextId||seen.has(e.id))return false;seen.add(e.id);
  return ['stamp','punch','ribbon','text'].includes(e.kind)&&(e.kind==='stamp'?Object.hasOwn(MOTIFS,e.motif):e.kind==='punch'?Object.hasOwn(PUNCHES,e.motif):e.kind==='text'?TEXTS.includes(e.motif):e.motif==='bow')&&Object.hasOwn(INKS,e.color)&&(e.kind!=='ribbon'||['red','gold'].includes(e.color))&&[.75,1,1.3].includes(e.size)&&Number.isFinite(e.x)&&e.x>=0&&e.x<=100&&Number.isFinite(e.y)&&e.y>=0&&e.y<=100&&Number.isInteger(e.rotation)&&e.rotation>=0&&e.rotation<360&&(task!=='wreath'||(e.kind==='stamp'&&['branch','berries','star','snowflake'].includes(e.motif)&&e.size===1));});
}
