// One owner for recordings, synthesized voices, scheduler and visual cursor.
// HTMLAudio is never constructed until a user explicitly requests a recording.
// Electronic/bell voices are original synthesis; no sampled Christmas substitute.
export function createAudio(getSettings,env={}){
 const makeContext=env.makeContext||(()=>new (globalThis.AudioContext||globalThis.webkitAudioContext)());
 const makeMedia=env.makeMedia||(()=>new Audio());
 const later=env.setTimeout||globalThis.setTimeout,clear=env.clearTimeout||globalThis.clearTimeout;
 const raf=env.raf||(fn=>requestAnimationFrame(fn)),caf=env.caf||(id=>cancelAnimationFrame(id));
 const now=env.now||(()=>performance.now()/1000);
 let context=null,master=null,media=null,generation=0,timer=null,frame=null,owner=null;const sources=new Set();
 function stop(){
  generation++;if(timer!==null)clear(timer);if(frame!==null)caf(frame);timer=frame=null;
  for(const s of sources){try{s.stop();s.disconnect();}catch{}}sources.clear();
  if(media){media.onended=media.onerror=media.ontimeupdate=media.onloadedmetadata=null;media.pause();media.removeAttribute('src');media.load();media=null;}
  const previous=owner;owner=null;previous?.onStop?.();
 }
 function audioContext(){
  if(!context){context=makeContext();master=context.createGain();master.connect(context.destination);
   context.addEventListener?.('statechange',()=>{if(owner?.clock===context&&context.state!=='running')stop();});
  }master.gain.value=getSettings().volume;return context;
 }
 function voice(track,frequency,time){
  if(!context||getSettings().muted)return;
  const ctx=context;
  const part=(type,freq,amp,decay,{lowpass=false,kick=false}={})=>{
   const o=ctx.createOscillator(),gain=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,time);
   if(kick)o.frequency.exponentialRampToValueAtTime(45,time+.16);
   gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(amp,time+.008);gain.gain.exponentialRampToValueAtTime(.0001,time+decay);
   let filter=null;if(lowpass){filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=420;o.connect(filter);filter.connect(gain);}else o.connect(gain);gain.connect(master);
   sources.add(o);o.onended=()=>{sources.delete(o);o.disconnect();gain.disconnect();filter?.disconnect();};o.start(time);o.stop(time+decay+.02);
  };
  if(track==='bass')part('sawtooth',frequency,.15,.25,{lowpass:true});
  else if(track==='kick')part('sine',110,.36,.19,{kick:true});
  else if(track==='synth')part('square',frequency,.055,.16);
  else{part('sine',frequency,.17,.48);part('sine',frequency*2.76,.045,.29);part('sine',frequency*4.1,.018,.16);}
 }
 function bindSignal(signal,token){
  if(!signal)return;const cancel=()=>{if(token===generation)stop();};signal.addEventListener('abort',cancel,{once:true});
  const old=owner?.onStop;if(owner)owner.onStop=()=>{signal.removeEventListener('abort',cancel);old?.();};
 }
 async function recording(song,{full=false,signal,onStatus=()=>{},onError=()=>{},onStop}={}){
  stop();const token=generation;if(signal?.aborted)return false;
  if(getSettings().muted){onStatus('Stummmodus · Nutzt das Textindiz.');return false;}
  const player=makeMedia();media=player;owner={onStop};bindSignal(signal,token);player.preload='none';player.volume=getSettings().volume;
  const start=!full&&song.preview.reviewed?song.preview.start:0,end=full?Infinity:start+song.preview.seconds;
  const error=message=>{if(token!==generation)return;stop();onStatus(message);onError(message);};
  player.onerror=()=>error('Die Aufnahme ist gerade nicht verfügbar. Ihr könnt das Textindiz verwenden und später erneut versuchen.');
  player.onloadedmetadata=()=>{if(token===generation&&start>0)player.currentTime=start;};
  player.ontimeupdate=()=>{if(token===generation&&player.currentTime>=end){stop();onStatus('Hörprobe beendet · Wiederholen oder ganz anhören.');}};
  player.onended=()=>{if(token===generation){stop();onStatus('Aufnahme beendet.');}};
  player.src=song.path;
  try{
   // play() stays inside the requesting user gesture, before any metadata wait.
   const pending=player.play();onStatus(full?'Vollständige Aufnahme läuft.':'Hörprobe läuft · bis zu '+song.preview.seconds+' Sekunden.');await pending;
   if(token!==generation)return false;return true;
  }catch{error('Audio konnte nicht starten. Tippt erneut auf Anhören oder nutzt das Textindiz.');return false;}
 }
 async function pattern(steps,{stepMs=500,loops=2,signal,onStep=()=>{},onEnd=()=>{},onStop=()=>{},onStatus=()=>{}}={}){
  stop();const token=generation;if(signal?.aborted||!steps.length)return false;
  owner={onStop};bindSignal(signal,token);let ctx=null;
  if(!getSettings().muted){try{ctx=audioContext();await ctx.resume();if(token!==generation)return false;if(ctx.state!=='running')ctx=null;}catch{ctx=null;}}
  if(token!==generation)return false;
  if(!ctx&&!getSettings().muted)onStatus('Der Audioklang ist unterbrochen. Die Anzeige läuft weiter; startet bei Bedarf erneut.');
  const clock=ctx?()=>ctx.currentTime:now;if(ctx)owner.clock=ctx;
  const begin=clock()+.06,gap=stepMs/1000,count=steps.length*loops;let scheduled=0,shown=-1;
  function schedule(){
   if(token!==generation)return;
   while(scheduled<count&&begin+scheduled*gap<=clock()+.12){const time=begin+scheduled*gap;
    if(ctx)for(const e of steps[scheduled%steps.length])voice(e.track,e.frequency,time);scheduled++;
   }if(scheduled<count)timer=later(schedule,25);else timer=null;
  }
  function draw(){
   if(token!==generation)return;
   const index=Math.floor((clock()-begin)/gap);
   if(index>=count){stop();onEnd();return;}
   if(index>=0&&index!==shown){shown=index;onStep({index:index%steps.length,loop:Math.floor(index/steps.length),events:steps[index%steps.length]});}
   frame=raf(draw);
  }
  schedule();frame=raf(draw);return true;
 }
 async function note(frequency,track='bell'){
  stop();const token=generation;if(getSettings().muted)return;
  try{const ctx=audioContext();await ctx.resume();if(token!==generation||ctx.state!=='running')return;voice(track,frequency,ctx.currentTime+.005);}catch{}
 }
 // Finale fades: scale the running recording relative to the user's volume; position for a soft ending.
 function level(factor){if(media)media.volume=Math.max(0,Math.min(1,getSettings().volume*factor));}
 function position(){return media?{time:media.currentTime||0,duration:media.duration||0}:null;}
 return {stop,recording,pattern,note,level,position,busy:()=>owner!==null};
}
export function bindAudioLifecycle(audio,doc=globalThis.document,win=globalThis.window){
 const c=new AbortController(),options={signal:c.signal};
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)audio.stop();},options);
 doc.addEventListener('game:dialog-open',()=>audio.stop(),options);
 for(const event of ['blur','pagehide'])win.addEventListener(event,()=>audio.stop(),options);
 return ()=>c.abort();
}
