import {INKS,MASK_A,MASK_B,KEY_MASK} from '../../data/workshop.js';
import {turned} from '../mechanics/paper-rules.js';
import {esc} from './dom.js';
const star=n=>Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n-Math.PI/2,r=i%2?4:10;return Math.cos(a)*r+','+Math.sin(a)*r;}).join(' ');
let artSequence=0;
export function motifArt(m){
 const shapes={
 branch:'<path d="M-16 0H16M-12 0l-3-6m7 6-3-7m8 7-3-7m8 7-3-7m8 7-3-6M-12 0l-3 6m7-6-3 7m8-7-3 7m8-7-3 7m8-7-3 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 berries:'<circle cx="-2.5" cy="-2.5" r="2.5"/><circle cx="2.5" cy="-1.5" r="2.5"/><circle cx="0" cy="2.5" r="2.5"/>',
 star:'<polygon points="'+star(8)+'"/>',
 snowflake:'<path d="M0-10V10M-8.7-5l17.4 10M-8.7 5l17.4-10M-3-7l3 3 3-3M-3 7l3-3 3 3M-7-1l4 1-1 4M7 1L3 0l1-4" fill="none" stroke="currentColor" stroke-width="1.3"/>',
 tree:'<path d="M0-10L-7-2h3l-6 7h8v5h4V5h8L4-2h3Z"/>',
 heart:'<path d="M0 9C-17-1-8-16 0-7 8-16 17-1 0 9Z"/>',
 reindeer:'<path d="M-7 2q-2-8 9-6l3-4 3 3-3 4v5l-2 6H1V5h-5v5h-3ZM4-8v-4m0 2-4-3m4 3 4-3" stroke="currentColor" stroke-width="1.5"/>',
 gift:'<path d="M-9-3H9V9H-9ZM-10-6H10V-2H-10Z"/><path d="M0-6V9M0-6C-13-15-10-1 0-6 13-15 10-1 0-6" stroke="#F4E6CB" stroke-width="1.2" fill="none"/>',
 frame:'<path fill-rule="evenodd" d="M-10-10H10V10H-10ZM-7-7V7H7V-7Z"/>',
 bow:'<path d="M0 0C-22-20-22 15-2 3L-9 8l2 5 8-9 7 9 2-5-8-5C22 15 22-20 0 0Z"/>'
 };return shapes[m]||'';
}
export function elementArt(e,selected=false,inkFilter=''){
 const color=e.kind==='punch'?'#D9AC63':INKS[e.color][1];
 return '<g data-element="'+e.id+'"'+(inkFilter&&e.kind==='stamp'?' filter="url(#'+inkFilter+')"':'')+' transform="translate('+e.x+' '+e.y+') rotate('+e.rotation+') scale('+e.size+')" fill="'+color+'" color="'+color+'">'+
 (e.kind==='text'?'<text text-anchor="middle" dominant-baseline="middle" font-size="6" font-family="Georgia">'+esc(e.motif)+'</text>':motifArt(e.motif))+
 (selected?'<rect x="-11" y="-11" width="22" height="22" fill="transparent" stroke="#173c3e" stroke-dasharray="1 1" stroke-width=".5"/>':'')+'</g>';
}
export const paperColor=p=>({cream:'#F4E6CB',red:INKS.red[1],green:INKS.green[1]})[p]||'#F4E6CB';
export function documentArt(doc,{wreath=false,selected=null,helper=false,targets=[]}={}){
 const els=wreath?[...doc.elements].sort((a,b)=>(a.motif==='branch'?0:1)-(b.motif==='branch'?0:1)):doc.elements;
 const ink='paper-ink-'+(++artSequence);
 return '<defs><filter id="'+ink+'" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="noise"/><feComponentTransfer in="noise" result="grain"><feFuncA type="table" tableValues=".84 1"/></feComponentTransfer><feComposite in="SourceGraphic" in2="grain" operator="in"/></filter></defs><rect width="100" height="100" fill="'+paperColor(doc.paper)+'"/>'+ (helper?'<g opacity=".22">'+targets.map(e=>elementArt(e)).join('')+'</g>':'')+els.map(e=>elementArt(e,e.id===selected,ink)).join('');
}
export const svgPaper=(doc,options={})=>'<svg class="paper-canvas" viewBox="0 0 100 100" role="img" aria-label="Gestaltetes Papier">'+documentArt(doc,options)+'</svg>';
export function maskPath(m){let p='M0 0H100V100H0Z';m.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')p+='M'+(x*20)+' '+(y*20)+'h20v20h-20Z';}));return p;}
export function layersArt(d){
 const masks={a:MASK_A,b:turned(MASK_B,d.rotation)},colors={a:INKS.red[1],b:INKS.green[1]};
 const order=d.top==='a'?['b','a']:['a','b'];
 return '<svg class="paper-canvas layer-paper" viewBox="0 0 100 100" role="img" aria-label="Überlagerte Papierlagen"><rect width="100" height="100" fill="#D9AC63"/>'+order.filter(id=>d[id]).map(id=>'<path d="'+maskPath(masks[id])+'" fill="'+colors[id]+'" fill-rule="evenodd"/>').join('')+'</svg>';
}
export const keyTarget=()=>'<svg viewBox="0 0 100 100" aria-label="Gesuchtes Schlüsselmotiv" role="img"><rect width="100" height="100" fill="#192b28"/>'+KEY_MASK.flatMap((row,y)=>[...row].map((v,x)=>v==='1'?'<rect x="'+(x*20)+'" y="'+(y*20)+'" width="20" height="20" fill="#D9AC63"/>':'')).join('')+'</svg>';
