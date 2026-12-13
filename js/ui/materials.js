import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
import {objectArt} from './objects.js';
// Every layer retains its original canvas. Never crop layers independently.
export const MATERIALS={
 christmas:{base:'weihnachtskiste-korpus',lid:'weihnachtskiste-deckel',fallback:'weihnachtskiste',ratio:'3/2'},
 fairytale:{base:'maerchentruhe-korpus',lid:'maerchentruhe-deckel',fallback:'maerchentruhe',ratio:'900/650'},
 safe:{base:'tresor-korpus',lid:'tresor-tuer',fallback:'tresor',ratio:'4/5'},
 // Until its own box arrives, the paper reward uses the illustrated fairytale chest layers.
 paper:{base:'papierwerkstatt-schatulle-korpus',lid:'papierwerkstatt-schatulle-deckel',ratio:'900/650',alt:'fairytale'}
};
export function materialArt(kind,{open=false}={}){
 let m=MATERIALS[kind];if(!m)return '';
 const path=name=>'assets/objects/'+name+'.png';
 const has=x=>[x.base,x.lid].every(n=>AVAILABLE_ASSETS.includes(path(n)));
 if(m.alt&&!has(m))m=MATERIALS[m.alt];
 const layered=has(m);
 if(!layered&&!m.fallback)return objectArt('paperChest');
 const images=layered?'<img class="material-base" alt="" src="'+path(m.base)+'"><span class="material-lid object-lid"><img alt="" src="'+path(m.lid)+'">'+(kind==='safe'?'<img class="safe-handle" alt="" src="assets/objects/tresor-griff.png">':'')+'</span>':'<img alt="" src="'+path(m.fallback)+'">';
 return '<span class="material material-'+kind+(open?' material-open':'')+'" style="aspect-ratio:'+m.ratio+'">'+images+'</span>';
}
export function assetOr(path,fallback,cls=''){
 return AVAILABLE_ASSETS.includes(path)?'<img class="'+cls+'" alt="" src="'+path+'">':fallback;
}
export function decorateMaterials(root){
 for(const [selector,path] of [['.carol-sheet','assets/objects/notenblatt-leer.png'],['.organ-strip','assets/objects/orgelleiste-leer.png'],['.sequence-matrix','assets/objects/sequencer-rahmen.png'],['.wax-seal','assets/objects/wachssiegel.png']]){
  if(AVAILABLE_ASSETS.includes(path))root.querySelectorAll(selector).forEach(n=>{n.classList.add('raster-material');n.style.backgroundImage='url("'+path+'")';});
 }
}
