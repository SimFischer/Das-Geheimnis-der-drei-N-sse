import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve,posix} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(import.meta.dirname,'..');
export function imports(source){return [...source.matchAll(/\b(?:import\s*\(\s*|(?:import|export)\s+(?:[^;'"\n]*?\s+from\s*)?)['"]([^'"]+)['"]/g)].map(m=>m[1]);}
export function checkPublishedFiles(files,{read=path=>readFileSync(resolve(root,path),'utf8')}={}){
 const known=new Set(files),errors=[],seen=new Set();
 const requireFile=(file,from)=>{if(!known.has(file)){errors.push(from+' → fehlende Datei (exakte Schreibweise): '+file);return false;}return true;};
 if(!requireFile('index.html','Einstieg'))return {errors,modules:[]};
 const html=read('index.html');const starts=[...html.matchAll(/(?:src|href)=["'](\.\/[^"']+\.(?:js|css))["']/g)].map(m=>posix.normalize(m[1]));
 const visit=file=>{
  if(seen.has(file)||!requireFile(file,'Veröffentlichung'))return;seen.add(file);
  if(file.endsWith('.css')){for(const m of read(file).matchAll(/url\(\s*['"]?([^'"\s)]+)['"]?\s*\)/g)){if(m[1].startsWith('data:')||m[1].startsWith('#'))continue;if(/^(https?:)?\/\//.test(m[1])){errors.push(file+' → externes Asset: '+m[1]);continue;}requireFile(posix.normalize(posix.join(posix.dirname(file),m[1])),file);}return;}
  if(!file.endsWith('.js'))return;
  for(const spec of imports(read(file))){if(!spec.startsWith('.')){errors.push(file+' → nicht relativer Import: '+spec);continue;}const target=posix.normalize(posix.join(posix.dirname(file),spec));if(requireFile(target,file))visit(target);}
 };
 for(const path of starts)visit(path);
 if(requireFile('data/asset-manifest.js','Asset-Manifest'))for(const match of read('data/asset-manifest.js').matchAll(/['"](assets\/[^'"]+)['"]/g))requireFile(match[1],'Asset-Manifest');
 return {errors:[...new Set(errors)],modules:[...seen].filter(p=>p.endsWith('.js'))};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const at=process.argv.indexOf('--files-json');
 // Git's tracked paths, not filesystem existence: an untracked local module
 // must not make a release check pass. API checkouts can supply the Git tree.
 const files=at>=0?JSON.parse(readFileSync(process.argv[at+1],'utf8')):execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 const result=checkPublishedFiles(files);if(result.errors.length){console.error(result.errors.join('\n'));process.exitCode=1;}else console.log(result.modules.length+' veröffentlichte Module: Importe und Asset-Manifest vollständig.');
}
