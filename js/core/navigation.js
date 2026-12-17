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
// Stroll along the painted streets; anything off the streets (or blocked) falls back to the free grid route.
function project(p){
 let best=null;
 M.streets.forEach((line,s)=>{for(let i=0;i<line.length-1;i++){const [ax,ay]=line[i],[bx,by]=line[i+1],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((p.x-ax)*dx+(p.y-ay)*dy)/(dx*dx+dy*dy))),q={x:ax+dx*t,y:ay+dy*t},d=Math.hypot(q.x-p.x,q.y-p.y);if(!best||d<best.d)best={d,q,s,i};}});
 return best;
}
export function stroll(from,to){
 const direct=route(from,to);if(!direct.length)return direct;
 const a=project(from),b=project(to);if(a.d>110||b.d>60||Math.hypot(from.x-to.x,from.y-to.y)<90)return direct;
 const key=p=>Math.round(p.x)+','+Math.round(p.y),graph=new Map(),link=(p,q)=>{for(const [u,v] of [[p,q],[q,p]]){if(!graph.has(key(u)))graph.set(key(u),{p:u,next:[]});graph.get(key(u)).next.push(key(v));}};
 M.streets.forEach((line,s)=>line.forEach(([x,y],i)=>{if(!i)return;const start={x:line[i-1][0],y:line[i-1][1]},end={x,y};
  const stops=[a,b].filter(h=>h.s===s&&h.i===i-1).map(h=>h.q).sort((u,v)=>Math.hypot(u.x-start.x,u.y-start.y)-Math.hypot(v.x-start.x,v.y-start.y));
  [start,...stops,end].reduce((u,v)=>{link(u,v);return v;});}));
 const goal=key(b.q),dist=new Map([[key(a.q),0]]),prev=new Map(),open=new Set([key(a.q)]);
 while(open.size){const u=[...open].reduce((m,k)=>dist.get(k)<dist.get(m)?k:m);open.delete(u);if(u===goal)break;
  const n=graph.get(u);for(const v of n.next){const q=graph.get(v).p,d=dist.get(u)+Math.hypot(q.x-n.p.x,q.y-n.p.y);if(d<(dist.get(v)??Infinity)){dist.set(v,d);prev.set(v,u);open.add(v);}}}
 if(!dist.has(goal))return direct;
 const path=[];for(let k=goal;k!==undefined;k=prev.get(k))path.unshift(graph.get(k).p);
 if(path.length>1&&a.d<45&&lineFree(from,path[1]))path.shift();
 path.push(to);
 const out=[];let last=from;for(const p of path){if(Math.hypot(p.x-last.x,p.y-last.y)<2)continue;if(!lineFree(last,p))return direct;out.push(p);last=p;}
 return out.length?out:direct;
}
