import test from 'node:test';
import assert from 'node:assert/strict';
import {createFullscreen} from '../js/core/fullscreen.js';
import {restartedState} from '../js/core/restart.js';
import {fresh,transition} from '../js/core/state.js';
import {createPersistence,KEY} from '../js/core/save.js';
import {createServices} from '../js/core/services.js';
import {openDialog,closeDialog,initDialog} from '../js/ui/dom.js';
function display(){
 const doc=new EventTarget();doc.documentElement={dataset:{}};doc.fullscreenElement=null;doc.fullscreenEnabled=true;
 const button={attrs:{},setAttribute(k,v){this.attrs[k]=v;}},messages=[];
 return {doc,button,messages,onUnavailable:m=>messages.push(m)};
}
test('fullscreen entry, button exit and external Escape keep icon/label in sync',async()=>{
 const h=display();h.doc.documentElement.requestFullscreen=async()=>{h.doc.fullscreenElement=h.doc.documentElement;h.doc.dispatchEvent(new Event('fullscreenchange'));};h.doc.exitFullscreen=async()=>{h.doc.fullscreenElement=null;h.doc.dispatchEvent(new Event('fullscreenchange'));};
 const f=createFullscreen(h);await f.toggle();assert.equal(h.button.attrs['aria-pressed'],'true');assert.equal(h.button.attrs['aria-label'],'Vollbild verlassen');
 await f.toggle();assert.equal(h.button.attrs['aria-pressed'],'false');await f.toggle();h.doc.fullscreenElement=null;h.doc.dispatchEvent(new Event('fullscreenchange'));assert.equal(h.button.attrs['aria-pressed'],'false');assert.equal(h.doc.documentElement.dataset.fullscreen,'false');f.destroy();
});
test('prefixed fullscreen follows the actual document state',async()=>{
 const h=display();h.doc.fullscreenEnabled=false;h.doc.documentElement.webkitRequestFullscreen=()=>{h.doc.webkitFullscreenElement=h.doc.documentElement;h.doc.dispatchEvent(new Event('webkitfullscreenchange'));};h.doc.webkitExitFullscreen=()=>{h.doc.webkitFullscreenElement=null;h.doc.dispatchEvent(new Event('webkitfullscreenchange'));};
 const f=createFullscreen(h);await f.toggle();assert.equal(h.button.attrs['aria-pressed'],'true');await f.toggle();assert.equal(h.button.attrs['aria-pressed'],'false');assert.deepEqual(h.messages,[]);f.destroy();
});
test('missing or rejected fullscreen has a recoverable fallback without a stuck button',async()=>{
 const h=display(),f=createFullscreen(h);await f.toggle();assert.deepEqual(h.messages,[{exiting:false}]);h.doc.documentElement.requestFullscreen=async()=>{throw Error('denied');};await f.toggle();assert.equal(h.messages.length,2);assert.equal(h.button.disabled,false);assert.equal(h.button.attrs['aria-pressed'],'false');f.destroy();
});
test('repeated taps do not queue fullscreen requests',async()=>{
 const h=display();let requests=0,resolve;h.doc.documentElement.requestFullscreen=()=>{requests++;return new Promise(r=>resolve=r);};const f=createFullscreen(h),pending=f.toggle();await f.toggle();assert.equal(requests,1);assert.equal(h.button.disabled,true);resolve();await pending;assert.equal(h.button.disabled,false);f.destroy();
});
test('confirmed restart clears all progress but preserves settings and separate host keys',()=>{
 const previous=transition(fresh(),{type:'hostChapter2',id:'fairytale'}).state;previous.settings={muted:false,volume:.7,reducedMotion:true};previous.journal.push({left:[1],right:[8],result:1,attempt:1});
 const expected=fresh();expected.settings={...previous.settings};const next=restartedState(previous);assert.deepEqual(next,expected);next.settings.volume=.2;assert.equal(previous.settings.volume,.7);next.settings.volume=.7;
 const data=new Map([['drei-nuesse.host.local.v1','Testfoto'],['drei-nuesse.chestCode','0123'],['unrelated','keep']]);const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem(){throw Error('must not delete');}};const p=createPersistence(()=>storage);p.save(previous);assert.ok(p.replace(next));assert.deepEqual(p.load().state,expected);assert.equal(data.get('drei-nuesse.host.local.v1'),'Testfoto');assert.equal(data.get('drei-nuesse.chestCode'),'0123');assert.equal(data.get('unrelated'),'keep');
});
test('explicit replacement recovers a blocked save and a failed write preserves storage',()=>{
 let raw='invalid',fail=false;const p=createPersistence(()=>({getItem:()=>raw,setItem:(k,v)=>{assert.equal(k,KEY);if(fail)throw Error('quota');raw=v;}}));assert.equal(p.load().status,'blocked');assert.equal(p.save(fresh()),false);assert.equal(p.replace(fresh()),true);assert.equal(p.load().status,'loaded');const before=raw;fail=true;assert.equal(p.replace(fresh()),false);assert.equal(raw,before);
});
test('restart stopAll cancels pending animations and audio work without poisoning later animations',async()=>{
 const old=globalThis.matchMedia;globalThis.matchMedia=()=>({matches:false});
 try{
  const animations=[],el={animate(){let reject;const a={finished:new Promise((_,r)=>reject=r),cancel(){a.cancelled=true;reject(Error('cancelled'));}};animations.push(a);return a;}};
  const services=createServices(()=>({muted:true,reducedMotion:false})),first=services.animate(el,[{},{}]),second=services.animate(el,[{},{}]);services.stopAll();await Promise.all([first,second]);assert.ok(animations.every(a=>a.cancelled));const third=services.animate(el,[{},{}]);assert.equal(animations[2].cancelled,undefined);services.stopAll();await third;
 }finally{if(old===undefined)delete globalThis.matchMedia;else globalThis.matchMedia=old;}
});
test('closing a mechanic disposes synchronously; a queued close event cannot cancel a new dialog',()=>{
 const old=globalThis.document,doc=new EventTarget(),dialog=new EventTarget(),events=[],disposed=[];
 dialog.open=false;dialog.showModal=()=>dialog.open=true;dialog.close=()=>{dialog.open=false;events.push(()=>dialog.dispatchEvent(new Event('close')));};
 const focus={focus(){},isConnected:true},nodes={'#dialog':dialog,'#dialog-title':{},'#dialog-body':{replaceChildren(){}},'#close-dialog':focus,'#main':focus};doc.querySelector=id=>nodes[id];doc.activeElement=focus;globalThis.document=doc;
 try{initDialog();openDialog('Mechanic',()=>()=>disposed.push('old'));closeDialog();assert.deepEqual(disposed,['old']);openDialog('Settings',()=>()=>disposed.push('new'));events.shift()();assert.deepEqual(disposed,['old']);closeDialog();assert.deepEqual(disposed,['old','new']);events.shift()();}finally{if(old===undefined)delete globalThis.document;else globalThis.document=old;}
});
