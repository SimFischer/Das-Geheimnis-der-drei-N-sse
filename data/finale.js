// Phase 4 · Das große Weihnachtsfinale. Texts, asset paths, layout and timing only;
// animation and interaction live in js/ui/finale.js. Replace texts here freely.
export const FINALE_TEXT={
 prompt:'Öffnet euer Weihnachtsgeheimnis.',
 resume:'Die Bilder warten auf euch.',
 replay:'Das Weihnachtsgeheimnis erneut erleben',
 voucherButton:'Euer Geschenk ansehen',
 tapHint:'Tippt nacheinander auf die verhüllten Bilder.',
 lines:['Drei Nüsse.','Drei Siegel.','Drei Bilder.'],
 letter:{
  salutation:'Liebe Mama, lieber Papa,',
  paragraphs:[
   'drei Nüsse haben euch durch dieses Weihnachtsabenteuer geführt.',
   'Ihr habt Geheimnisse gelüftet, gemeinsam gerätselt, euch verwandelt, musiziert und etwas Eigenes erschaffen.',
   'Doch das schönste Geheimnis wartet noch auf euch. Und dieses Mal seid ihr es, die uns das Geheimnis offenbaren dürfen.',
   'Es gibt kaum etwas Schöneres als ein Zuhause, in dem man sich wohlfühlt. Ein Zuhause, das man nach seinen eigenen Vorstellungen gestaltet und mit kleinen und großen Dingen immer ein bisschen schöner macht.',
   'Ihr habt erzählt, dass ihr euch für euer Wohnzimmer ein dreiteiliges Wandbild wünscht. Doch was könnte besser zu eurem Zuhause passen als etwas, das ihr selbst ausgesucht habt?',
   'Deshalb dürft ihr euch gemeinsam ein dreiteiliges Wandbild ganz nach eurem Geschmack aussuchen.',
   'Welche Bilder es werden, bleibt vorerst euer Geheimnis. Wenn ihr es gelüftet habt, schenken wir euch das Wandbild.'
  ],
  closing:'Frohe Weihnachten!',
  signature:'Euer Sven und Simon'
 },
 voucher:{title:'Ein Geschenk für euer Zuhause',main:'Ein dreiteiliges Wandbild nach eurer Wahl',sub:'Gemeinsam ausgesucht. Von Herzen geschenkt.'}
};
// Web copies (assets/finale/web) of the original finale illustrations in assets/finale; full canvases are registered without cropping.
export const FINALE_ASSETS={
 seal:'assets/finale/web/siegel-basis.webp',
 chestBase:'assets/objects/weihnachtskiste-korpus.png',
 chestLid:'assets/objects/weihnachtskiste-deckel.png',
 frames:['assets/finale/web/bilderrahmen-links.webp','assets/finale/web/bilderrahmen-mitte.webp','assets/finale/web/bilderrahmen-rechts.webp'],
 cloths:['assets/finale/web/stoff-links.webp','assets/finale/web/stoff-mitte.webp','assets/finale/web/stoff-rechts.webp'],
 backdrop:'assets/finale/geschenk-hintergrund.webp',
 parchment:'assets/finale/web/gutschein-pergament.webp',
 hall:'assets/scenes/weihnachtshalle.webp'
};
export const FINALE_MUSIC={path:'assets/audio/christmas/stille-nacht.mp3',preview:{start:0,seconds:0,reviewed:false}};
// Percentages of the shared 1200×800 chest canvas (korpus and lid share it).
export const CHEST_LAYOUT={
 sockets:[{x:26,y:65},{x:49.8,y:65},{x:73.75,y:65}],socketSize:15.2,
 hinge:{x:50,y:30},seam:{y:41.5,left:6,right:94},opening:{x:50,y:36},
 // Chest in the finale composition: width and centre height as fractions of the 16:10 box.
 stage:{w:.34,y:.765}
};
// Frames in the 1600×1000 stage composition (percent, centre anchors); the centre frame is larger.
export const FRAME_LAYOUT=[{x:22,y:37,w:22,tilt:-1.2},{x:50,y:34,w:26,tilt:0},{x:78,y:37,w:22,tilt:1.2}];
export const FRAME_RATIO=4/5;
// Seconds; reduced motion collapses them to short cross-fades.
export const FINALE_TIMING={camera:3.2,sealStep:.9,lines:1.8,seams:2.6,lid:3.6,rise:3.2,riseStagger:.5,cloth:2.6,letterDelay:2.2};
// Music level (factor of the user's volume) per phase.
export const MUSIC_LEVELS={awaken:.35,open:.7,reveal:.85,letter:.5};
