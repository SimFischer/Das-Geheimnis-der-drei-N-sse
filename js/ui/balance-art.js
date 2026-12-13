export const SCALE_FILES=['staender','balken','schale-hinten','schale-vorne','lagerkappe','muenze-basis'].map(n=>'assets/objects/waage/'+n+'.png');
export function scalePose(degrees){
 const a=degrees*Math.PI/180;
 return {left:{x:800-520*Math.cos(a)-240,y:260-520*Math.sin(a)-24},right:{x:800+520*Math.cos(a)-240,y:260+520*Math.sin(a)-24}};
}
export function coinPositions(count){
 const rows=Math.ceil(count/3);
 return Array.from({length:count},(_,i)=>{const row=Math.floor(i/3),inRow=Math.min(3,count-row*3);return {x:240+(i%3-(inRow-1)/2)*112,y:350+(row-(rows-1)/2)*42};});
}
const image=(name,x,y,w,h)=>'<image href="assets/objects/waage/'+name+'.png" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
export function scaleArt({left=[],right=[]}={}){
 const pose=scalePose(0);
 const pan=(side,ids)=>'<g data-drop="'+side+'" class="scale-'+side+'" style="transform:translate('+pose[side].x+'px,'+pose[side].y+'px)"><rect width="480" height="480" fill="transparent"/>'+
 image('schale-hinten',0,0,480,480)+
 ids.map((id,i)=>{const {x,y}=coinPositions(ids.length)[i];return '<ellipse cx="'+x+'" cy="'+(y+23)+'" rx="54" ry="13" fill="#44200d55"/>'+image('muenze-basis',x-64,y-41,128,82)+'<text x="'+x+'" y="'+(y+15)+'" text-anchor="middle" font-size="48" font-weight="600" fill="#4c2b13">'+id+'</text>';}).join('')+
 image('schale-vorne',0,0,480,480)+'</g>';
 return '<svg viewBox="0 0 1600 1000" aria-hidden="true"><ellipse cx="800" cy="905" rx="250" ry="34" fill="#5b391533"/>'+
 image('staender',0,0,1600,1000)+
 '<g class="scale-beam" style="transform-origin:800px 260px">'+image('balken',160,180,1280,160)+'</g>'+pan('left',left)+pan('right',right)+
 image('lagerkappe',736,196,128,128)+'</svg>';
}
export function scaleFrames(result,side){
 return Array.from({length:31},(_,i)=>{const angle=-result*7*i/30,pose=scalePose(angle);return {offset:i/30*.7,transform:side==='beam'?'rotate('+angle+'deg)':'translate('+pose[side].x+'px,'+pose[side].y+'px)'};}).concat([{offset:1,transform:side==='beam'?'rotate('+(-result*7)+'deg)':'translate('+scalePose(-result*7)[side].x+'px,'+scalePose(-result*7)[side].y+'px)'}]);
}
