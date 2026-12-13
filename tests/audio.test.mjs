import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAudio,bindAudioLifecycle} from '../js/core/audio.js';
import {CAROLS} from '../data/music.js';
function harness(muted=false){
 let time=0,id=0,contexts=0;const queue=new Map(),voices=[],players=[],settings={muted,volume:.35};
 const param=()=>({value:0,events:[],setValueAtTime(value,time){this.events.push([value,time]);},exponentialRampToValueAtTime(value,time){this.events.push([value,time]);}});
 const node=()=>({connect(){},disconnect(){},gain:param(),frequency:param()});
 const context=new EventTarget();Object.defineProperty(context,'currentTime',{get:()=>time});context.state='suspended';context.destination={};context.resume=async()=>context.state='running';context.createGain=node;context.createBiquadFilter=node;context.createOscillator=()=>{const o={...node(),start(t){this.started=t;},stop(t){this.stops.push(t);},stops:[]};voices.push(o);return o;};
 const set=(fn,ms)=>{const n=++id;queue.set(n,{at:time+ms/1000,fn});return n;};
 const audio=createAudio(()=>settings,{makeContext:()=>{contexts++;return context;},makeMedia:()=>{const p={currentTime:0,paused:false,play:()=>Promise.resolve(),pause(){this.paused=true;},removeAttribute(){this.src='';},load(){}};players.push(p);return p;},setTimeout:set,clearTimeout:i=>queue.delete(i),raf:fn=>set(fn,16),caf:i=>queue.delete(i),now:()=>time});
 function advance(seconds){const end=time+seconds;for(let limit=0;limit<10000;limit++){const next=[...queue].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!next)break;queue.delete(next[0]);time=next[1].at;next[1].fn();}time=end;}
 return {audio,settings,players,voices,queue,advance,context,get contexts(){return contexts;}};
}
test('recordings lazy, single-owner, preview bound, missing file and mute have no synthetic substitute',async()=>{
 const h=harness();assert.equal(h.players.length,0);assert.equal(h.contexts,0);
 await h.audio.recording(CAROLS[0]);assert.equal(h.players.length,1);assert.equal(h.players[0].src,CAROLS[0].path);
 await h.audio.recording(CAROLS[1]);assert.ok(h.players[0].paused);assert.equal(h.players[0].src,'');const p=h.players[1];p.currentTime=25.1;p.ontimeupdate();assert.ok(p.paused);
 let message='';await h.audio.recording(CAROLS[2],{onError:m=>message=m});h.players[2].onerror();assert.match(message,/Textindiz/);assert.equal(h.voices.length,0);assert.equal(h.contexts,0);
 h.settings.muted=true;await h.audio.recording(CAROLS[3]);assert.equal(h.players.length,3);assert.equal(h.contexts,0);
});
test('full recording has no preview cutoff, abort and denied play stop without resurrection',async()=>{
 const h=harness(),c=new AbortController();await h.audio.recording(CAROLS[0],{full:true,signal:c.signal});const p=h.players[0];p.currentTime=27;p.ontimeupdate();assert.equal(p.paused,false);c.abort();assert.equal(p.paused,true);
 h.settings.muted=true;await h.audio.recording(CAROLS[0]);assert.equal(h.players.length,1);
 const denied=createAudio(()=>({muted:false,volume:.5}),{makeMedia:()=>({...p,play:()=>Promise.reject(Error('denied'))})});let status='';assert.equal(await denied.recording(CAROLS[0],{onStatus:m=>status=m}),false);assert.match(status,/erneut|Textindiz/);
 const reviewed={...CAROLS[0],preview:{start:12,seconds:20,reviewed:true}},seek=harness();await seek.audio.recording(reviewed);seek.players[0].onloadedmetadata();assert.equal(seek.players[0].currentTime,12);seek.players[0].currentTime=32;seek.players[0].ontimeupdate();assert.ok(seek.players[0].paused);await seek.audio.recording(reviewed,{full:true});seek.players[1].onloadedmetadata();assert.equal(seek.players[1].currentTime,0);seek.audio.stop();
});
test('scheduler uses AudioContext times; stop/restart cancels voices, timers, cursor and pending resume',async()=>{
 const h=harness(),seen=[],controller=new AbortController();let stopped=0;
 const steps=[[{track:'bass',frequency:65.4}],[],[{track:'kick',frequency:110}],[]];
 await h.audio.pattern(steps,{stepMs:500,loops:2,signal:controller.signal,onStep:e=>seen.push(e.index),onStop:()=>stopped++});assert.equal(h.contexts,1);assert.equal(h.voices[0].started,.06);
 h.advance(1.15);assert.deepEqual(seen,[0,1,2]);assert.equal(h.voices[1].started,1.06);controller.abort();assert.equal(h.queue.size,0);assert.equal(stopped,1);assert.ok(h.voices.every(v=>v.stops.includes(undefined)));const n=seen.length;h.advance(5);assert.equal(seen.length,n);
 await h.audio.pattern(steps);await h.audio.pattern(steps);assert.equal(h.contexts,1);h.audio.stop();assert.equal(h.queue.size,0);
 let resolve;h.context.resume=()=>new Promise(r=>resolve=r);const pending=h.audio.pattern(steps);h.audio.stop();resolve();await pending;assert.equal(h.queue.size,0);
});
test('mute preserves timed visuals; reference data unchanged; context interruption and two-loop end stop cleanly',async()=>{
 const h=harness(true),seen=[],steps=[[{track:'bell',frequency:262}],[],[{track:'bell',frequency:330}]],before=JSON.stringify(steps);let ended=0;
 await h.audio.pattern(steps,{stepMs:500,loops:2,onStep:e=>seen.push([e.index,e.loop]),onEnd:()=>ended++});h.advance(3.2);assert.equal(h.contexts,0);assert.equal(h.voices.length,0);assert.deepEqual(seen,[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]);assert.equal(ended,1);assert.equal(h.queue.size,0);assert.equal(JSON.stringify(steps),before);
 h.settings.muted=false;await h.audio.pattern(steps);h.context.state='interrupted';h.context.dispatchEvent(new Event('statechange'));assert.equal(h.queue.size,0);assert.ok(h.voices.every(v=>v.stops.includes(undefined)));
});
test('tab hiding, focus loss, page exit and dialog changes stop the shared audio owner',async()=>{
 const h=harness(),doc=new EventTarget(),win=new EventTarget();doc.hidden=false;const unbind=bindAudioLifecycle(h.audio,doc,win),steps=[[{track:'bass',frequency:65.4}]];
 for(const [target,event] of [[win,'blur'],[win,'pagehide'],[doc,'game:dialog-open'],[doc,'visibilitychange']]){
  await h.audio.pattern(steps);assert.ok(h.queue.size);if(event==='visibilitychange')doc.hidden=true;target.dispatchEvent(new Event(event));assert.equal(h.queue.size,0);
 }
 doc.hidden=false;await h.audio.pattern(steps);doc.dispatchEvent(new Event('visibilitychange'));assert.ok(h.queue.size);h.audio.stop();unbind();await h.audio.pattern(steps);win.dispatchEvent(new Event('blur'));assert.ok(h.queue.size);h.audio.stop();
});
test('four electronic tracks use distinct original synthesis, with expected fundamentals and metallic partials',async()=>{
 const h=harness();await h.audio.note(65.406391,'bass');assert.equal(h.voices[0].type,'sawtooth');assert.equal(h.voices[0].frequency.events[0][0],65.406391);
 await h.audio.note(110,'kick');assert.equal(h.voices[1].type,'sine');assert.deepEqual(h.voices[1].frequency.events.map(e=>e[0]),[110,45]);
 await h.audio.note(329.627557,'synth');assert.equal(h.voices[2].type,'square');
 await h.audio.note(783.990872,'glock');assert.deepEqual(h.voices.slice(3).map(v=>v.type),['sine','sine','sine']);assert.deepEqual(h.voices.slice(3).map(v=>v.frequency.events[0][0]),[783.990872,783.990872*2.76,783.990872*4.1]);assert.equal(h.players.length,0);h.audio.stop();
});
