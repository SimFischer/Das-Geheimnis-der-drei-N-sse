// SVGs are functional geometry placeholders. Replace background/layer files here.
// Hotspot bounds are percentages of the same 1200x900 stage, never the viewport.
export const SCENES={
 exterior:{title:'Ein Licht im Schnee',subtitle:'Ein stilles Herrenhaus. Hinter den Fenstern wartet Weihnachten.',background:'assets/scenes/exterior.svg',spots:[
 {id:'entrance',label:'Eintreten',x:43,y:53,w:14,h:31,action:'entrance'}]},
 hall:{title:'Die Weihnachtshalle',subtitle:'Drei Nüsse. Drei Siegel. Ein Geheimnis.',background:'assets/scenes/hall.svg',spots:[
 {id:'letter',label:'Simons Brief',x:13,y:65,w:19,h:13,action:'letter'},
 {id:'nut1',label:'Erste Haselnuss',x:27,y:42,w:13,h:17,action:'nut1'},
 {id:'nut2',label:'Zweite Haselnuss',x:44,y:42,w:13,h:17,action:'nut2'},
 {id:'nut3',label:'Dritte Haselnuss',x:61,y:42,w:13,h:17,action:'nut3'},
 {id:'chest',label:'Weihnachtskiste',x:38,y:66,w:30,h:22,action:'chest'},
 {id:'studyDoor',label:'Arbeitszimmer',x:79,y:27,w:16,h:43,action:'studyDoor'}]},
 study:{title:'Das Geheimnis des Schatzmeisters',subtitle:'Messing, dunkles Holz und ein Brief, den niemand lesen soll.',background:'assets/scenes/study.svg',spots:[
 {id:'alphabet',label:'Gerahmtes Alphabet',x:7,y:16,w:24,h:26,action:'alphabet'},
 {id:'balance',label:'Münzen & Waage',x:15,y:48,w:30,h:22,action:'balance'},
 {id:'drawer',label:'Stern-Schublade',x:18,y:75,w:29,h:14,action:'drawer'},
 {id:'safe',label:'Tresor',x:66,y:34,w:25,h:40,action:'safe'},
 {id:'photo',label:'Die Fotospur',x:41,y:18,w:18,h:19,action:'photo'}]}
};
