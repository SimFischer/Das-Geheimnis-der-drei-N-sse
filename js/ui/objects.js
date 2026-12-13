import {AVAILABLE_ASSETS} from '../../data/asset-manifest.js';
// Small world objects keep their logical marks separate from painted materials.
export function objectArt(kind){
 const paths={
 paperChest:'<rect x="12" y="38" width="96" height="48" rx="4" fill="#765331" stroke="#d3ae69" stroke-width="3"/><path class="object-lid" d="M12 38Q60 8 108 38v8H12Z" fill="#976e3f" stroke="#d3ae69" stroke-width="3"/><path d="M25 42v40m70-40v40" stroke="#bca365" stroke-width="4"/><rect x="55" y="51" width="10" height="15" rx="3" fill="#d3ae69"/>',
 book:'<path d="M15 16q20-6 44 6 24-12 46-6v67q-20-5-46 6-24-11-44-6Z" fill="#e3d2ac" stroke="#67472f" stroke-width="3"/><path d="M59 22v67M24 33l26 4m-26 9 26 4m-26 9 26 4m18-26 26-4m-26 17 26-4m-26 17 26-4" stroke="#a88e60" stroke-width="2"/>',
 chest:'<path d="M12 38h96V86H12Z" fill="#765331" stroke="#d3ae69" stroke-width="3"/><path d="M30 38v48m60-48v48" stroke="#bca365" stroke-width="5"/><path class="object-lid" d="M12 38Q60 5 108 38v7H12Z" fill="#976e3f" stroke="#d3ae69" stroke-width="3"/><g fill="#382a20" stroke="#dbc080"><circle cx="43" cy="61" r="8"/><circle cx="62" cy="61" r="8"/><circle cx="81" cy="61" r="8"/></g>',
 nut:'<path d="M33 25Q60 2 87 25L94 56Q93 84 60 94Q27 84 26 56Z" fill="#79502b" stroke="#c6a066" stroke-width="2"/><path d="M35 32q25-12 50 0M47 35l-5 40m18-43v51m13-48 5 40" fill="none" stroke="#ad854e" stroke-width="2"/>',
 letter:'<path d="M14 24l88-5 5 57-91 5Z" fill="#eee0bf" stroke="#a48c60" stroke-width="2"/><path d="M15 25l47 30 40-35" fill="none" stroke="#ae966f" stroke-width="2"/><circle cx="61" cy="53" r="9" fill="#933f35"/>',
 safe:'<rect x="17" y="6" width="86" height="88" rx="4" fill="#303e35" stroke="#bc9b5b" stroke-width="4"/><rect x="24" y="13" width="72" height="74" fill="#526053" stroke="#8c946d" stroke-width="3"/><circle cx="74" cy="58" r="12" fill="none" stroke="#d4b674" stroke-width="4"/>',
 alphabet:'<rect x="12" y="10" width="96" height="80" fill="#bd9860" stroke="#4d3421" stroke-width="4"/><rect x="19" y="17" width="82" height="66" fill="#ead9b0"/><path d="M32 29v15h15m13-15v15h15m13-15v15M32 56v15h15m13-15v15h15m13-15v15" fill="none" stroke="#4a3e2b" stroke-width="2"/>',
 target:'<ellipse cx="60" cy="97" rx="28" ry="3" fill="#26303b33"/><path d="M60 52L37 96m23-44 23 44" stroke="#76502e" stroke-width="5"/>'+(AVAILABLE_ASSETS.includes('assets/objects/zielscheibe-holz.png')?'<image href="assets/objects/zielscheibe-holz.png" x="21" y="4" width="78" height="78"/>':'<circle cx="60" cy="43" r="35" fill="#caa36c" stroke="#6b4c2b" stroke-width="4"/>')+'<circle cx="60" cy="43" r="24" fill="none" stroke="#e1ceb0" stroke-width="5"/><circle cx="60" cy="43" r="14" fill="#8f453a"/>'
 };
 return '<svg viewBox="0 0 120 100" aria-hidden="true">'+(paths[kind]||paths.letter)+'</svg>';
}
export function figureArt(color='#b5a2bd',mask=true,animal='fuchs'){
 const masks={
  fuchs:'<path d="M33 25l19 11 8-3 8 3 19-11-6 28-21 7-21-7Z" fill="#aa7043"/>',
  hirsch:'<path d="M40 43h40v12H40Z" fill="#997748"/><path d="M45 43L35 17m3 8-13-3m50 21 10-26m-3 8 13-3" stroke="#b99557" stroke-width="5"/>',
  schwan:'<path d="M33 38q27-15 54 0l-7 16H40Z" fill="#eee7d2"/><path d="M62 43l32 7-30 5Z" fill="#d4ab58"/>',
  eule:'<path d="M35 30l25 9 25-9v28H35Z" fill="#a28d63"/><g fill="#e1cf9d" stroke="#64533d" stroke-width="2"><circle cx="47" cy="44" r="11"/><circle cx="73" cy="44" r="11"/></g>',
  rabe:'<path d="M33 39q27-17 54 0l-7 16-22-2-22 2Z" fill="#273c3b"/><path d="M60 43l33 12-33-4Z" fill="#665a42"/>',
  schmetterling:'<path d="M59 44Q25 12 29 43q-1 20 30 9Q93 77 91 45q5-35-32-1" fill="#b68e49" stroke="#dbbd79" stroke-width="2"/>'
 };
 return '<svg viewBox="0 0 120 260" aria-hidden="true"><ellipse cx="60" cy="248" rx="47" ry="7" fill="#251d1840"/><path d="M42 70Q20 110 12 239h96Q100 110 78 70Z" fill="'+color+'" stroke="#8c734b" stroke-width="2"/><circle cx="60" cy="44" r="24" fill="#d9b78c"/><path d="M36 40q0-34 34-28l16 31-20-18-30 15" fill="#473728"/>'+(mask?(masks[animal]||masks.fuchs)+'<path d="M43 43l9 1m16 0 9-1" stroke="#332d23" stroke-width="4"/>':'<path d="M49 42h3m16 0h3m-17 13q6 5 12 0" fill="none" stroke="#66513d" stroke-width="2"/>')+'</svg>';
}
