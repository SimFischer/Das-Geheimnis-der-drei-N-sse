// Coordinates are world pixels. Final illustration must preserve this layout.
export const VILLAGE={w:1600,h:1200,cell:20,radius:16,start:{x:780,y:1040},
 buildings:[
 {id:'workshop',label:'Papierwerkstatt',x:120,y:200,w:340,h:260,entrance:{x:300,y:510}},
 {id:'church',label:'Kirche',x:1030,y:120,w:330,h:360,entrance:{x:1200,y:530}},
 {id:'machine',label:'Maschinenhaus',x:1080,y:760,w:340,h:240,entrance:{x:1240,y:1050}},
 {id:'house1',label:'Wohnhaus',x:100,y:750,w:280,h:220},
 {id:'house2',label:'Wohnhaus',x:600,y:100,w:260,h:200}],
 obstacles:[{id:'tree',x:700,y:480,w:160,h:160},{id:'fountain',x:500,y:760,w:120,h:120}],
 paths:[[[800,1120],[800,720],[960,620],[1200,530]],[[300,510],[500,540],[700,720],[960,720],[1240,1050]],[[800,380],[960,380],[960,720]]],
 // Centre lines of the painted cobblestone streets; shared end points are junctions.
 streets:[
 [[780,1130],[779,780],[779,707]],
 [[300,510],[315,533],[376,549],[475,564],[553,602],[619,663],[685,702],[779,707]],
 [[779,707],[884,707],[939,685]],
 [[939,685],[961,641],[1017,591],[1105,564],[1171,545],[1200,530]],
 [[939,685],[939,619],[939,442],[937,387],[906,362],[796,356],[751,337]],
 [[884,707],[961,735],[1011,796],[1028,873],[1028,972],[1061,1030],[1127,1061],[1205,1055],[1240,1050]]]
};
export const DESTINATIONS=VILLAGE.buildings.filter(b=>b.entrance);
export const COLLIDERS=[...VILLAGE.buildings,...VILLAGE.obstacles];
export const VILLAGE_ART={background:'assets/scenes/winterdorf.webp',sprite:'assets/characters/dorf-figur.png',spriteBounds:{x:-48,y:-84,w:96,h:128},
 // Walking pair: one 4×4 sheet per person (square cells, feet at 92 % of the cell). Used as soon as both are in the asset manifest.
 couple:{man:'assets/characters/dorf-mann.webp',woman:'assets/characters/dorf-frau.webp',frames:4,rows:{down:0,left:1,right:2,up:3},size:124,feet:.92,fps:7}};
