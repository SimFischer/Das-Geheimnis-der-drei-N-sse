import {VILLAGE as M,COLLIDERS} from '../../data/village.js';
// Selectively adapted from Rettet-das-Krippenspiel/js/walk.js, Walk.create
// 467bd9261122b44cd2fe191ed8954771ee32b859: grid BFS, corner checks,
// nearest free cell, sampled line-of-sight smoothing. No old engine/guards.
export function free(p){return Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&p.x>=M.radius&&p.y>=M.radius&&p.x<=M.w-M.radius&&p.y<=M.h-M.radius&&!COLLIDERS.some(o=>p.x>=o.x-M.radius&&p.x<=o.x+o.w+M.radius&&p.y>=o.y-M.radius&&p.y<=o.y+o.h+M.radius);}
export function lineFree(a,b){const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/6));for(let i=0;i<=n;i++)if(!free({x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n}))return false;return true;}
const cols=M.w/M.cell,rows=M.h/M.cell;
const center=i=>({x:(i%cols+.5)*M.cell,y:(Math.floor(i/cols)+.5)*M.cell});
const walkable=Array.from({length:cols*rows},(_,i)=>free(center(i)));
function nearest(p){let best=-1,dist=Infinity;for(let i=0;i<walkable.length;i++)if(walkable[i]){const c=center(i),d=(c.x-p.x)**2+(c.y-p.y)**2;if(d<dist){best=i;dist=d;}}return best;}
export function route(from,to){
 if(!free(from)||!Number.isFinite(to?.x)||!Number.isFinite(to?.y))return [];
 const start=nearest(from),end=nearest(to),prev=new Int32Array(cols*rows).fill(-1),q=[start];prev[start]=start;
 for(let head=0;head<q.length&&prev[end]===-1;head++){
  const i=q[head],x=i%cols,y=Math.floor(i/cols);
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const nx=x+dx,ny=y+dy,n=ny*cols+nx;
   if(nx<0||nx>=cols||ny<0||ny>=rows||!walkable[n]||prev[n]!==-1)continue;
   if(dx&&dy&&(!walkable[y*cols+nx]||!walkable[ny*cols+x]))continue;
   if(!lineFree(center(i),center(n)))continue;prev[n]=i;q.push(n);
  }
 }
 if(prev[end]===-1)return [];
 const points=[];for(let i=end;i!==start;i=prev[i])points.unshift(center(i));points.unshift(center(start));
 if(free(to)&&lineFree(center(end),to))points.push(to);
 const smooth=[];let anchor=from,i=0;
 while(i<points.length){let j=points.length-1;while(j>i&&!lineFree(anchor,points[j]))j--;if(!lineFree(anchor,points[j]))return [];smooth.push(points[j]);anchor=points[j];i=j+1;}
 return smooth;
}
