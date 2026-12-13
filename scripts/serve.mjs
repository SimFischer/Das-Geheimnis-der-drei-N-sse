import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const base=resolve(import.meta.dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.md':'text/plain','.webp':'image/webp','.png':'image/png','.json':'application/json'};
createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=resolve(base,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(base+sep))throw Error('path');
  const content=await readFile(file);
  const type=mime[extname(file)]||'application/octet-stream';
  res.writeHead(200,{'Content-Type':type+(/^(text\/|application\/json)/.test(type)?'; charset=utf-8':''),'Cache-Control':'no-store'});res.end(content);
 }catch{res.writeHead(404);res.end('Nicht gefunden');}
}).listen(Number(process.env.PORT)||4189,'127.0.0.1',()=>console.log('Spiel: http://127.0.0.1:'+(process.env.PORT||4189)));
