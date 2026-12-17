// A velvet cloth sliding off its frame: the illustrated cloth is redrawn in thin columns (uneven fall) and rows (sway).
const ease=p=>p*p*(1.6-.6*p);
export function dropCloth(veil,img,{side=0,seconds=2.4}={}){
 const r={w:veil.offsetWidth,h:veil.offsetHeight};if(!r.w||!img.complete||!img.naturalWidth)return null;
 const d=Math.min(1.6,devicePixelRatio||1),w=Math.round(r.w*d),h=Math.round(r.h*d),pad=Math.round(w*.16),W=w+pad*2,H=Math.round(h*2.2),top=Math.round(h*.06);
 const make=()=>Object.assign(document.createElement('canvas'),{width:W,height:H}),view=make(),work=make(),a=work.getContext('2d'),b=view.getContext('2d');
 view.className='ff-fall';view.style.cssText='left:'+-pad/w*100+'%;top:'+-top/h*100+'%;width:'+W/w*100+'%;height:'+H/h*100+'%';veil.append(view);
 const cols=120,rows=64,cw=w/cols,iw=img.naturalWidth/cols,t0=performance.now();let raf=0;
 const lag=u=>side?(side<0?u:1-u)*.2:(Math.cos(u*Math.PI*2)+1)*.085;
 function frame(now){
  const t=Math.min(1,(now-t0)/1000/seconds);if(t>=1||!view.isConnected)return stop();
  a.clearRect(0,0,W,H);
  let low=H;
  for(let c=0;c<cols;c++){
   const u=(c+.5)/cols,p=Math.max(0,Math.min(1,(t-lag(u))/.8)),fall=ease(p),wave=Math.sin(u*15+t*8)*Math.min(1,p*3);
   const y=top+fall*h*1.18+wave*h*.016,len=h*(1-.3*fall+.02*wave);low=Math.min(low,y);
   a.globalAlpha=1;a.drawImage(img,c*iw,0,iw,img.naturalHeight,pad+c*cw,y,cw+.8,len);
  }
  // Travelling light and shadow over the folds, only where there is cloth.
  a.globalCompositeOperation='source-atop';const g=a.createLinearGradient(pad,0,pad+w,0),s=Math.min(1,t*5)*(1-t*.3);
  for(let k=0;k<=12;k++){const v=Math.sin(k*1.55+t*9);g.addColorStop(k/12,v>0?'rgba(255,226,190,'+(v*.16*s).toFixed(3)+')':'rgba(20,4,4,'+(-v*.3*s).toFixed(3)+')');}
  a.fillStyle=g;a.fillRect(0,0,W,H);a.globalCompositeOperation='source-over';
  b.clearRect(0,0,W,H);b.globalAlpha=t>.74?Math.max(0,1-(t-.74)/.26):1;
  const from=Math.max(0,Math.floor(low)),rh=(H-from)/rows,amp=Math.min(1,t*4);
  for(let k=0;k<rows;k++){
   const y=from+k*rh,v=k/rows,sway=Math.sin(v*7-t*10)*w*.022*amp+side*w*.05*t*(1-v),q=1-.16*ease(t)*(1-v);
   b.drawImage(work,0,y,W,rh+1,W/2+sway-W*q/2,y,W*q,rh+1);
  }
  raf=requestAnimationFrame(frame);
 }
 function stop(){cancelAnimationFrame(raf);view.remove();}
 raf=requestAnimationFrame(frame);return stop;
}