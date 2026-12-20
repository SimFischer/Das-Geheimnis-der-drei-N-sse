// Synthesized music box: short motifs for game events and a quiet background carol per chapter.
// Own AudioContext, so riddle audio (core/audio.js) keeps its own stop semantics.
import {SONGS,MOTIFS} from '../../data/melodies.js';
const MUSIC_KEY='drei-nuesse.music';
const NAMES={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
export function hz(n){const m=/^([A-G])(b|#)?(\d)$/.exec(n);if(!m)return 0;return 440*2**((NAMES[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12-69)/12);}
export function parseScore(score){return score.trim().split(/\s+/).map(t=>{const [n,rest]=t.split(':'),[beats,bass]=(rest||'1').split('/');return {note:n==='-'?0:hz(n),beats:+beats||1,bass:bass?hz(bass):0};});}
// Pick a motif for the legacy single-frequency calls.
export function motifFor(freq=660){return freq<=240?'wrong':freq<420?'soft':freq<600?'step':freq<720?'solve':'treasure';}
export function createMusicBox(getSettings,{busy=()=>false,quiet=()=>false}={}){
 let ctx=null,fxBus=null,musicBus=null,reverb=null,motifSources=[],song=null,timer=null,cursor=0,nextAt=0,duckUntil=0,lastGoal=-1;
 let musicLevel=.5;try{const v=parseFloat(localStorage.getItem(MUSIC_KEY));if(v>=0&&v<=1)musicLevel=v;}catch{}
 function context(){
  if(ctx)return ctx;const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return null;
  ctx=new AC();const out=ctx.createGain();out.connect(ctx.destination);
  try{reverb=ctx.createConvolver();const len=ctx.sampleRate*2.6,buf=ctx.createBuffer(2,len,ctx.sampleRate);
   for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**3;}
   reverb.buffer=buf;const wet=ctx.createGain();wet.gain.value=.32;reverb.connect(wet);wet.connect(out);}catch{reverb=null;}
  fxBus=ctx.createGain();musicBus=ctx.createGain();musicBus.gain.value=0;
  for(const bus of [fxBus,musicBus]){bus.connect(out);if(reverb)bus.connect(reverb);}
  return ctx;
 }
 // One music-box tine: sine body, soft octave, short metallic click.
 function tine(dest,freq,time,amp,list){
  const parts=[[1,1,Math.min(2.6,1.9*(523/freq)**.35)],[2,.22,.7],[5.4,.06,.09]];
  for(const [mul,a,decay] of parts){
   const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=freq*mul;
   g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(amp*a,time+.006);g.gain.exponentialRampToValueAtTime(.0001,time+decay);
   o.connect(g);g.connect(dest);o.start(time);o.stop(time+decay+.05);o.onended=()=>{o.disconnect();g.disconnect();};list?.push(o);
  }
 }
 function play(name){
  const s=getSettings();if(s.muted||!MOTIFS[name])return;const c=context();if(!c)return;
  c.resume?.().catch(()=>{});for(const o of motifSources){try{o.stop();}catch{}}motifSources=[];
  fxBus.gain.value=Math.max(0,+s.volume||0);const t=c.currentTime+.03;
  for(const [at,n] of MOTIFS[name])tine(fxBus,hz(n),t+at,.26,motifSources);
  duckUntil=performance.now()+1800+MOTIFS[name].at(-1)[0]*1000;
 }
 function target(){
  const s=getSettings();if(!song||s.muted||busy()||quiet()||globalThis.document?.hidden)return 0;
  return (+s.volume||0)*musicLevel*.42*(performance.now()<duckUntil?.35:1);
 }
 function tick(){
  if(!ctx||ctx.state!=='running')return;const goal=target(),now=ctx.currentTime;
  if(goal!==lastGoal){musicBus.gain.setTargetAtTime(goal,now,goal>lastGoal?.9:.3);lastGoal=goal;}
  if(!song||goal===0&&musicBus.gain.value<.002){if(song)nextAt=Math.max(nextAt,now+.3);return;}
  const {notes,beat}=song;if(nextAt<now)nextAt=now+.1;
  while(nextAt<now+.5){
   const e=notes[cursor];
   if(e.note)tine(musicBus,e.note,nextAt,.3);if(e.bass)tine(musicBus,e.bass,nextAt,.16);
   nextAt+=e.beats*beat;cursor++;if(cursor>=notes.length){cursor=0;nextAt+=5;}
  }
 }
 function setSong(id){
  const next=id&&SONGS[id]?id:null;if(song?.id===next)return;
  song=next?{id:next,beat:SONGS[next].beat,notes:parseScore(SONGS[next].score)}:null;cursor=0;
  if(ctx)nextAt=ctx.currentTime+1.4;
 }
 // Audio may only start inside a user gesture (iPad): wake the context on each tap.
 globalThis.document?.addEventListener('pointerdown',()=>{if(getSettings().muted)return;const c=context();if(c&&c.state!=='running')c.resume?.().catch(()=>{});},{capture:true,passive:true});
 if(globalThis.document)timer=setInterval(tick,200);
 return {play,setSong,get level(){return musicLevel;},set level(v){musicLevel=Math.max(0,Math.min(1,+v||0));try{localStorage.setItem(MUSIC_KEY,String(musicLevel));}catch{}},destroy(){clearInterval(timer);}};
}
