export const INKS={green:['Tannengrün','#294D3D'],red:['Bordeaux','#8C3945'],gold:['Honiggold','#D9AC63'],blue:['Winterblau','#557C9A']};
export const MOTIFS={branch:'Tannenzweig',berries:'Beeren',star:'Stern',snowflake:'Schneeflocke',tree:'Tannenbaum',heart:'Herz',reindeer:'Rentier',gift:'Geschenk'};
export const PUNCHES={star:'Stern',tree:'Tannenbaum',heart:'Herz',snowflake:'Schneeflocke',frame:'Rahmen'};
export const TEXTS=['Frohe Weihnachten','Ein Fest für zwei','Weihnachtszauber'];
export const WREATH=[
 {motif:'branch',x:50,y:25,rotation:0,color:'green'},
 {motif:'branch',x:75,y:50,rotation:90,color:'green'},
 {motif:'branch',x:50,y:75,rotation:180,color:'green'},
 {motif:'branch',x:25,y:50,rotation:270,color:'green'},
 ...[[68,32],[68,68],[32,68],[32,32]].map(([x,y])=>({motif:'berries',x,y,rotation:0,color:'red'})),
 {motif:'star',x:50,y:50,rotation:0,color:'gold'}
].map((e,i)=>({...e,id:i+1,kind:'stamp',size:1}));
// Erfolgskriterium des Kranzes: nur Motiv, Farbe und Mindestanzahl zählen.
export const WREATH_GOAL=[
 {motif:'branch',color:'green',count:4,label:'grüne Tannenzweige'},
 {motif:'berries',color:'red',count:4,label:'rote Beerengruppen'},
 {motif:'star',color:'gold',count:1,label:'goldener Stern'}
];
export const WREATH_DONE='Wunderschön! Euer Weihnachtskranz ist vollendet.';
// Stempel, die im Kranz-Kapitel in der Stempelkiste liegen.
export const WREATH_STAMPS=['branch','berries','star','snowflake'];
// Six punched stencils (1 = hole). Exactly stencils 0, 2 and 4, turned clockwise 1, 2 and 3 times, leave the key;
// 0 and 2 alone leave the key plus one cell. Uniqueness over every selection and rotation: tests/workshop.test.mjs.
export const STENCILS=[
 {mask:['01000','11111','11111','11101','10001'],color:'#8C3945',name:'Bordeaux'},
 {mask:['01110','00100','01110','01111','11111'],color:'#557C9A',name:'Winterblau'},
 {mask:['11100','00110','11110','01111','11110'],color:'#294D3D',name:'Tannengrün'},
 {mask:['11000','11111','11111','11000','01001'],color:'#B8742A',name:'Kupfer'},
 {mask:['00000','11111','11101','10111','11011'],color:'#5B3F6E',name:'Pflaume'},
 {mask:['10100','01111','11100','11111','01001'],color:'#2F6E6A',name:'Eisgrün'}
];
export const STENCIL_SOLUTION={placed:[0,2,4],rot:[1,0,2,0,3,0]};
export const MAX_STENCILS=3;
export const KEY_MASK=['01110','01010','01110','00100','00110'];
export const INTRO='Willkommen in meiner Papierwerkstatt! Ein wenig Farbe, ein paar ausgeschnittene Formen und eine gute Idee – mehr braucht es manchmal nicht, um etwas Besonderes zu erschaffen. Vollendet die drei Arbeiten in meinem Musterbuch. Dann soll euch der Schlüssel zur Kirche gehören.';
export const TASKS={
 wreath:['Die Kunst des Stempelns','Stempelt einen Weihnachtskranz wie im Musterbuch: vier grüne Tannenzweige, vier rote Beerengruppen und einen goldenen Stern. Wie ihr sie anordnet, bleibt euch überlassen.'],
 layers:['Das Geheimnis der Papierlagen','Sechs ausgestanzte Schablonen liegen bereit, doch nur drei verbergen gemeinsam ein Zeichen. Dreht und legt sie auf die Goldfolie, bis das Motiv aus dem Musterbuch durch die Löcher leuchtet.'],
 card:['Eure Weihnachtskarte','Jetzt gehört der Basteltisch ganz euch. Gestaltet eine Weihnachtskarte, die euch gefällt. Ob schlicht oder prachtvoll, klassisch oder verspielt – eurer Fantasie sind keine Grenzen gesetzt.']
};
export const WORKSHOP_HINTS={
 wreath:['Nehmt einen Holzstempel aus der Kiste, tupft ihn auf ein Stempelkissen und tippt dann auf das Papier.','Ihr braucht vier grüne Tannenzweige, vier rote Beerengruppen und einen goldenen Stern. Wo sie liegen, ist ganz euch überlassen.','Zweigstempel + grünes Kissen: viermal aufs Papier tippen. Beerenstempel + rotes Kissen: viermal. Sternstempel + goldenes Kissen: einmal.'],
 layers:['Gold leuchtet nur dort, wo alle aufgelegten Schablonen ein Loch haben. Jede passende Schablone ist also an allen Stellen des Schlüssels offen.','Prüft jede Schablone einzeln in allen vier Drehungen: Welche lassen den ganzen Schlüssel frei? Zwei passende ergeben schon fast das Zeichen, die dritte verdeckt die letzte überzählige Stelle.','Bordeaux einmal, Tannengrün zweimal und Pflaume dreimal im Uhrzeigersinn drehen und alle drei auflegen.'],
 card:['Hier gibt es nichts richtig oder falsch zu machen. Gestaltet, was euch gefällt.','Stempel, Kissenfarben, Papiermotive, Schriftzüge und Schleifen stehen euch frei zur Verfügung.','Wenn ihr zufrieden seid, tippt auf »Karte gemeinsam vollenden« – auch eine schlichte oder leere Karte ist willkommen.'],
 village:['Die Papierwerkstatt ist schon geöffnet.','Tippt einen Weg oder einen Eingang an. Eure Figur findet den Weg.','Über die direkte Ortsauswahl erreicht ihr die Werkstatt auch ohne Gehen.']
};
export const blankDocument=task=>task==='layers'?{placed:[],rot:[0,0,0,0,0,0]}:{elements:[],paper:'cream',nextId:1};
export const freshWorkshop=()=>({task:'wreath',done:[],reward:'locked',documents:Object.fromEntries(Object.keys(TASKS).map(id=>[id,{present:blankDocument(id),past:[],future:[]}]))});
// Invitation for the free card page, split across the two pages of the pattern book.
export const CARD_INVITATION=['Jetzt gehört der Basteltisch ganz euch. Gestaltet eine Weihnachtskarte, die euch gefällt.','Ob schlicht oder prachtvoll, klassisch oder verspielt – eurer Fantasie sind keine Grenzen gesetzt.'];
