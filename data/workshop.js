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
export const MASK_A=['01110','11011','01110','00100','00111'];
export const MASK_B=['10100','11111','10111','11110','10101'];
export const KEY_MASK=['01110','01010','01110','00100','00110'];
export const INTRO='Willkommen in meiner Papierwerkstatt! Ein wenig Farbe, ein paar ausgeschnittene Formen und eine gute Idee – mehr braucht es manchmal nicht, um etwas Besonderes zu erschaffen. Vollendet die drei Arbeiten in meinem Musterbuch. Dann soll euch der Schlüssel zur Kirche gehören.';
export const TASKS={
 wreath:['Die Kunst des Stempelns','Stempelt einen Weihnachtskranz wie im Musterbuch: vier grüne Tannenzweige, vier rote Beerengruppen und einen goldenen Stern. Wie ihr sie anordnet, bleibt euch überlassen.'],
 layers:['Das Geheimnis der Papierlagen','Zwei ausgestanzte Papiere verbergen gemeinsam ein Zeichen. Legt sie auf die Goldfolie, bis das Motiv aus dem Musterbuch durch die Löcher leuchtet.'],
 card:['Eure Weihnachtskarte','Nun seid ihr selbst die Künstler. Gestaltet gemeinsam eine Weihnachtskarte, die euch beiden gefällt. Verwendet mindestens drei verschiedene Stempelmotive, zwei Stempelfarben und ein ausgestanztes Papiermotiv. Alles Weitere entscheidet ihr selbst.']
};
export const WORKSHOP_HINTS={
 wreath:['Nehmt einen Holzstempel aus der Kiste, tupft ihn auf ein Stempelkissen und tippt dann auf das Papier.','Ihr braucht vier grüne Tannenzweige, vier rote Beerengruppen und einen goldenen Stern. Wo sie liegen, ist ganz euch überlassen.','Zweigstempel + grünes Kissen: viermal aufs Papier tippen. Beerenstempel + rotes Kissen: viermal. Sternstempel + goldenes Kissen: einmal.'],
 layers:['Gold seht ihr nur dort, wo beide Papierlagen ein Loch haben.','Legt beide Papiere auf die Goldfolie. Die rote Lage bleibt gerade, die grüne dreht ihr am goldenen Drehgriff.','Dreht die grüne Lage aus ihrer Anfangsstellung einmal im Uhrzeigersinn.'],
 card:['Wählt frei mindestens drei verschiedene Stempelmotive.','Nutzt mindestens zwei Stempelkissen und legt ein ausgestanztes Papiermotiv auf die Karte.','Das Musterbuch zeigt genau, was noch fehlt. Simon kann bei Bedarf freigeben.'],
 village:['Die Papierwerkstatt ist schon geöffnet.','Tippt einen Weg oder einen Eingang an. Eure Figur findet den Weg.','Über die direkte Ortsauswahl erreicht ihr die Werkstatt auch ohne Gehen.']
};
export const blankDocument=task=>task==='layers'?{a:false,b:false,rotation:0,top:'b'}:{elements:[],paper:'cream',nextId:1};
export const freshWorkshop=()=>({task:'wreath',done:[],reward:'locked',documents:Object.fromEntries(Object.keys(TASKS).map(id=>[id,{present:blankDocument(id),past:[],future:[]}]))});
