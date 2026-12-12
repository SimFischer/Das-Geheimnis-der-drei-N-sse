import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bindDrag} from '../js/core/input.js';
test('pointer tap, drag threshold, drop hit-test, cancellation, keyboard and abort cleanup',()=>{
 class Target extends EventTarget{send(type,props){const e=new Event(type);for(const [k,v] of Object.entries(props))Object.defineProperty(e,k,{value:v});this.dispatchEvent(e);}}
 const previous={window:globalThis.window,document:globalThis.document};
 try{
  globalThis.window=new Target();globalThis.document=new Target();
  document.elementFromPoint=()=>({closest:()=>({dataset:{drop:'left'}})});
  const root=new Target(),events=[],controller=new AbortController();
  const coin={dataset:{drag:'8'},style:{},classList:{add(){},remove(){}},setPointerCapture(){}};
  const target={closest:()=>coin};
  bindDrag(root,{signal:controller.signal,onTap:id=>events.push(['tap',id]),onDrop:(id,zone)=>events.push(['drop',id,zone])});
  const e={pointerId:1,button:0,clientX:10,clientY:10,target};
  root.send('pointerdown',e);root.send('pointerup',e);root.send('click',{target});
  assert.deepEqual(events,[['tap','8']]);
  root.send('pointerdown',e);root.send('pointermove',{...e,clientX:80});root.send('pointerup',{...e,clientX:80});root.send('click',{target});
  assert.deepEqual(events.at(-1),['drop','8','left']);
  const length=events.length;
  root.send('pointerdown',e);root.send('pointermove',{...e,clientX:80});root.send('pointercancel',e);
  root.send('pointerup',e);assert.equal(events.length,length);
  root.send('click',{target});assert.deepEqual(events.at(-1),['tap','8']);
  controller.abort();root.send('click',{target});assert.equal(events.length,length+1);
 }finally{globalThis.window=previous.window;globalThis.document=previous.document;}
});
