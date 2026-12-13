import {GUESTS} from './chapter2.js';
const spot=(id,label,x,y,w,h,action=id,art=null)=>({id,label,x,y,w,h,action,art});
export const SCENES={
 church:{title:'Die verstummte Kirche',background:'assets/scenes/kirche.webp',links:[['Zum Winterdorf','village']],spots:[spot('churchOrgan','Orgel und Brief',58,23,18,37),spot('musicMemory','Musikalisches Memory',13,74,14,9,'musicMemory','book'),spot('churchBells','Die vergessenen Glocken',83,27,15,20,'churchBells','bells')]},
 machine:{title:'Die Mensch-Maschine erwacht',background:'assets/scenes/maschinenhaus.webp',links:[['Zum Winterdorf','village']],spots:[spot('sequencer','Das elektronische Musikpult',24,37,23,14),spot('cooperation','Kooperationsmaschine',47,33,22,17)]},
 village:{title:'Die Nacht der Geheimnisse',background:'assets/maps/winterdorf-layout.svg',spots:[]},
 workshop:{title:'Die verzauberte Papierwerkstatt',background:'assets/scenes/papierwerkstatt.webp',links:[['Zum Winterdorf','village']],spots:[
 spot('workbench','Am Tisch arbeiten',29,49,47,30),spot('patternBook','Das Musterbuch',76,59,15,12,'workbench'),spot('workshopChest','Die Schatulle',82,9,13,12)]},
 exterior:{title:'Ein Licht im Schnee',background:'assets/scenes/herrenhaus.webp',spots:[spot('entrance','Eintreten',35,50,14,24)]},
 hall:{title:'Die Weihnachtshalle',background:'assets/scenes/weihnachtshalle.webp',links:[['Arbeitszimmer','studyDoor']],spots:[
 spot('letter','Simons Brief',24,64,12,10,'letter','letter'),
 spot('nut1','Erste Haselnuss',39,64,7,9,'nut1','nut'),spot('nut2','Zweite Haselnuss',49,64,7,9,'nut2','nut'),spot('nut3','Dritte Haselnuss',59,64,7,9,'nut3','nut'),
 spot('chest','Weihnachtskiste',67,57,24,16,'chest','chest')]},
 study:{title:'Das Geheimnis des Schatzmeisters',background:'assets/scenes/schatzmeister.webp',spots:[
 spot('alphabet','Gerahmtes Alphabet',65,16,15,19,'alphabet','alphabet'),spot('balance','Münzen & Waage',46,33,9,11),
 spot('drawer','Stern-Schublade',45,78,21,10),spot('safe','Tresor',74,35,16,22,'safe','safe'),spot('photo','Die Fotospur',33,35,12,9)]},
 castle:{title:'Die Kammer der drei Nüsse',background:'assets/scenes/maerchenschloss.webp',spots:[spot('castleDoor','Schloss betreten',83,44,7,11)]},
 wardrobe:{title:'Die drei Verwandlungen',background:'assets/scenes/kleiderkammer.webp',links:[['Zur Waldlichtung','clearing']],spots:[
 spot('dress','Gewänder zusammenstellen',3,8,24,58,'dress'),spot('costumeFigure','Die Verwandlungen',42,29,17,50,'dress','figure')]},
 clearing:{title:'Die Meisterschützin',background:'assets/scenes/waldlichtung.webp',links:[['Zur Kleiderkammer','wardrobe'],['Zum Maskenball','ballroom']],spots:[spot('aim','Zielscheiben',38,35,24,35,'aim','target')]},
 ballroom:{title:'Das Geheimnis des Maskenballs',background:'assets/scenes/ballsaal.webp',links:[['Zur Waldlichtung','clearing']],spots:[
 ...GUESTS.map((g,i)=>spot('guest-'+g.id,g.name+' · '+g.mask,8+i*14,i%2?44:39,14,45,'guest-'+g.id,'guest')),
 spot('wardrobeBook','Garderobenbuch',2,69,9,9,'wardrobeBook','book'),spot('terraceLetter','Terrassenbrief',49,47,7,7,'terraceLetter','letter'),
 spot('case','Vermutung vortragen',88,65,10,9,'case','letter'),spot('fairytale','Märchentruhe',81,79,16,14,'fairytale','chest')]}
};

