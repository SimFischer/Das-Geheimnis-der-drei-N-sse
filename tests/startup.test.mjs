import {test} from 'node:test';
import assert from 'node:assert/strict';
import {start} from '../js/bootstrap.js';
import {checkPublishedFiles,imports} from '../scripts/check-publish.mjs';
function page(){
 const tools=[{},{}],root={scene:false,children:[],querySelector(){return this.scene?{}:null;},replaceChildren(...nodes){this.children=nodes;}},doc={documentElement:{dataset:{}},getElementById:()=>root,querySelectorAll:()=>tools,createElement:tag=>({tag,children:[],setAttribute(k,v){this[k]=v;},append(...nodes){this.children.push(...nodes);}})};
 let timeout,reloaded=0,cleared=false;return {doc,tools,root,win:{location:{reload(){reloaded++;}}},setTimer:fn=>(timeout=fn,1),clearTimer:()=>cleared=true,report(){},expire:()=>timeout(),get reloaded(){return reloaded;},get cleared(){return cleared;}};
}
test('bootstrap enables controls only after the scene exists',async()=>{
 const p=page();assert.ok(await start({...p,load:async()=>{assert.ok(p.tools.every(b=>b.disabled));p.root.scene=true;}}));assert.equal(p.doc.documentElement.dataset.startup,'ready');assert.ok(p.tools.every(b=>!b.disabled));assert.ok(p.cleared);
});
test('missing module or initialization failure shows a readable retry screen without touching saves',async()=>{
 for(const load of [async()=>{throw Error('Failed to fetch dynamically imported module');},async()=>{}]){
  const p=page();assert.equal(await start({...p,load}),false);assert.equal(p.doc.documentElement.dataset.startup,'error');const card=p.root.children[0];assert.equal(card.role,'alert');assert.match(card.children[0].textContent,/nicht geöffnet/);assert.match(card.children[1].textContent,/nicht gelöscht/);card.children[2].onclick();assert.equal(p.reloaded,1);assert.ok(p.tools.every(b=>b.disabled));
 }
});
test('slow initialization has a fallback and can recover when the scene finally loads',async()=>{
 const p=page();let resolve;const pending=start({...p,load:()=>new Promise(r=>resolve=r)});p.expire();assert.equal(p.doc.documentElement.dataset.startup,'error');p.root.scene=true;resolve();assert.ok(await pending);assert.equal(p.doc.documentElement.dataset.startup,'ready');
});
test('publication audit detects untracked modules and case mismatches even if a local file exists',()=>{
 const source={'index.html':'<script type="module" src="./js/bootstrap.js"></script>','js/bootstrap.js':"import('./app.js')",'js/app.js':"import {x} from './mechanics/paper-rules.js';",'js/mechanics/paper-rules.js':'export const x=1;','data/asset-manifest.js':'export const AVAILABLE_ASSETS=["assets/a.png"];'};
 const files=[...Object.keys(source),'assets/a.png'],read=p=>source[p];assert.deepEqual(checkPublishedFiles(files,{read}).errors,[]);
 assert.ok(checkPublishedFiles(files.filter(f=>!f.endsWith('paper-rules.js')),{read}).errors.some(e=>e.includes('paper-rules.js')));
 assert.ok(checkPublishedFiles(files.map(f=>f.replace('paper-rules.js','Paper-Rules.js')),{read}).errors.some(e=>e.includes('paper-rules.js')));
 assert.ok(checkPublishedFiles(files.filter(f=>f!=='assets/a.png'),{read}).errors.some(e=>e.includes('assets/a.png')));
 assert.deepEqual(imports("import './a.js';\nimport {x} from '../b.js';\nexport {y} from './c.js';\nimport('./d.js')"),['./a.js','../b.js','./c.js','./d.js']);
 source['index.html']+='<link href="./css/story.css">';source['css/story.css']="@font-face{src:url('../assets/font.woff2')}";
 assert.ok(checkPublishedFiles([...files,'css/story.css'],{read}).errors.some(e=>e.includes('assets/font.woff2')));
 assert.deepEqual(checkPublishedFiles([...files,'css/story.css','assets/font.woff2'],{read}).errors,[]);
});
