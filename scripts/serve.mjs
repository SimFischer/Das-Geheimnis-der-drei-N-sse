import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const base=resolve(import.meta.dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.md':'text/plain','.webp':'image/webp','.png':'image/png','.json':'application/json','.mp3':'audio/mpeg'};
createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=resolve(base,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(base+sep))throw Error('path');
  const content=await readFile(file);
  const type=mime[extname(file)]||'application/octet-stream';
  const headers={'Content-Type':type+(/^(text\/|application\/json)/.test(type)?'; charset=utf-8':''),'Cache-Control':'no-store','Accept-Ranges':'bytes'};
  if(req.headers.range){
   const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range),start=match?Number(match[1]):NaN,end=match?.[2]?Math.min(Number(match[2]),content.length-1):content.length-1;
   if(!Number.isSafeInteger(start)||start<0||start>=content.length||end<start){res.writeHead(416,{...headers,'Content-Range':'bytes */'+content.length});res.end();return;}
   const slice=content.subarray(start,end+1);res.writeHead(206,{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+content.length,'Content-Length':slice.length});res.end(req.method==='HEAD'?undefined:slice);return;
  }
  res.writeHead(200,{...headers,'Content-Length':content.length});res.end(req.method==='HEAD'?undefined:content);
 }catch{res.writeHead(404);res.end('Nicht gefunden');}
}).listen(Number(process.env.PORT)||4189,'127.0.0.1',()=>console.log('Spiel: http://127.0.0.1:'+(process.env.PORT||4189)));
