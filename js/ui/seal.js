import {FINALE_ASSETS} from '../../data/finale.js';
// Shared illustrated seal: original 512px canvas, visible circle 16..496.
// Roman numerals stay editable text, never baked into the image.
export function sealArt(index){return '<span class="gold-seal" aria-hidden="true"><img src="'+FINALE_ASSETS.seal+'" alt="" draggable="false"><b>'+['I','II','III'][index]+'</b></span>';}
