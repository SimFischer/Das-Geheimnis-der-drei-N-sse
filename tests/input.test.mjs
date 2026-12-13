import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bindDrag,bindSurface} from '../js/core/input.js';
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
test('paper/village pointer contract supports touch tap, drag, cancellation and abort',()=>{
 class Target extends EventTarget{send(type,props){const e=new Event(type);for(const [k,v] of Object.entries(props))Object.defineProperty(e,k,{value:v});this.dispatchEvent(e);}}
 const previous={window:globalThis.window,document:globalThis.document};
 try{
  globalThis.window=new Target();globalThis.document=new Target();
  const root=new Target(),events=[],controller=new AbortController();root.getBoundingClientRect=()=>({left:10,top:20,width:200,height:200});root.setPointerCapture=()=>{};
  bindSurface(root,{signal:controller.signal,onTap:(p,id)=>events.push(['tap',p,id]),onMove:()=>events.push(['preview']),onDrop:(id,p)=>events.push(['drop',id,p]),onCancel:()=>events.push(['cancel'])});
  const e={pointerId:1,pointerType:'touch',button:0,clientX:110,clientY:120,target:{closest:()=>({dataset:{element:'3'}})}};
  root.send('pointerdown',e);root.send('pointerup',e);assert.deepEqual(events.pop(),['tap',{x:50,y:50},3]);
  root.send('pointerdown',e);root.send('pointermove',{...e,clientX:150});root.send('pointerup',{...e,clientX:150});assert.deepEqual(events.pop(),['drop',3,{x:70,y:50}]);
  for(const name of ['pointercancel','lostpointercapture']){root.send('pointerdown',e);root.send('pointermove',{...e,clientX:150});root.send(name,e);const n=events.length;root.send('pointerup',e);assert.equal(events.length,n);assert.deepEqual(events.at(-1),['cancel']);}
  root.send('pointerdown',e);window.send('blur',{});assert.deepEqual(events.at(-1),['cancel']);
  controller.abort();const n=events.length;root.send('pointerdown',e);root.send('pointerup',e);assert.equal(events.length,n);
 }finally{globalThis.window=previous.window;globalThis.document=previous.document;}
});
