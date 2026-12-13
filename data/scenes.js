import {GUESTS} from './chapter2.js';
import {ROOM,SPRITES,BALL_GUESTS,BALL_PROPS,ROOM_PROPS,spriteRect} from './staging.js';
const spot=(id,label,x,y,w,h,action=id,art=null)=>({id,label,x,y,w,h,action,art});
const placed=(id,label,staging,action=id)=>{const r=spriteRect(SPRITES[staging.sprite],staging);return {...spot(id,label,r.x/ROOM.width*100,r.y/ROOM.height*100,r.width/ROOM.width*100,r.height/ROOM.height*100,action),staging};};
export const SCENES={
 church:{title:'Die verstummte Kirche',background:'assets/scenes/kirche.webp',links:[['Zum Winterdorf','village']],spots:[spot('churchOrgan','Orgel und Brief',58,23,18,37),placed('musicMemory','Musikalisches Memory',ROOM_PROPS.church.musicMemory),spot('churchBells','Die vergessenen Glocken',83,27,15,20,'churchBells','bells')]},
 machine:{title:'Die Mensch-Maschine erwacht',background:'assets/scenes/maschinenhaus.webp',links:[['Zum Winterdorf','village']],spots:[spot('sequencer','Das elektronische Musikpult',24,37,23,14),spot('cooperation','Kooperationsmaschine',47,33,22,17)]},
 village:{title:'Die Nacht der Geheimnisse',background:'assets/maps/winterdorf-layout.svg',spots:[]},
 workshop:{title:'Die verzauberte Papierwerkstatt',background:'assets/scenes/papierwerkstatt.webp',links:[['Zum Winterdorf','village']],spots:[
 spot('workbench','Am Tisch arbeiten',29,49,47,30),spot('patternBook','Das Musterbuch',76,59,15,12,'workbench'),spot('workshopChest','Die Schatulle',82,9,13,12)]},
 exterior:{title:'Ein Licht im Schnee',background:'assets/scenes/herrenhaus.webp',spots:[spot('entrance','Eintreten',35,50,14,24)]},
 hall:{title:'Die Weihnachtshalle',background:'assets/scenes/weihnachtshalle.webp',links:[['Arbeitszimmer','studyDoor']],spots:[
 placed('letter','Ein Brief von Sven und Simon',ROOM_PROPS.hall.letter),
 placed('nut1','Erste Haselnuss',ROOM_PROPS.hall.nut1),placed('nut2','Zweite Haselnuss',ROOM_PROPS.hall.nut2),placed('nut3','Dritte Haselnuss',ROOM_PROPS.hall.nut3),
 spot('chest','Weihnachtskiste',65,48,22,20,'chest','chest')]},
 study:{title:'Das Geheimnis des Schatzmeisters',background:'assets/scenes/schatzmeister.webp',spots:[
 spot('alphabet','Gerahmtes Alphabet',65,16,15,19,'alphabet','alphabet'),spot('balance','Münzen & Waage',46,33,9,11),
 spot('drawer','Stern-Schublade',45,78,21,10),placed('safe','Tresor',ROOM_PROPS.study.safe),spot('photo','Die Fotospur',33,35,12,9)]},
 castle:{title:'Die Kammer der drei Nüsse',background:'assets/scenes/maerchenschloss.webp',spots:[spot('castleDoor','Schloss betreten',83,44,7,11)]},
 wardrobe:{title:'Die drei Verwandlungen',background:'assets/scenes/kleiderkammer.webp',links:[['Zur Waldlichtung','clearing']],spots:[
 spot('dress','Gewänder zusammenstellen',3,8,24,58,'dress'),placed('costumeFigure','Die Verwandlungen',ROOM_PROPS.wardrobe.costumeFigure,'dress')]},
 clearing:{title:'Die Meisterschützin',background:'assets/scenes/waldlichtung.webp',links:[['Zur Kleiderkammer','wardrobe'],['Zum Maskenball','ballroom']],spots:[spot('aim','Zielscheiben',38,35,24,35,'aim','target')]},
 ballroom:{title:'Das Geheimnis des Maskenballs',background:'assets/scenes/ballsaal.webp',links:[['Zur Waldlichtung','clearing']],spots:[
 ...GUESTS.map(g=>placed('guest-'+g.id,g.name+' · '+g.mask,{...BALL_GUESTS[g.id],sprite:g.slug,actor:true})),
 placed('wardrobeBook','Garderobenbuch',BALL_PROPS.wardrobeBook),placed('terraceLetter','Terrassenbrief',BALL_PROPS.terraceLetter),
 spot('case','Vermutung vortragen',29,90,30,8),placed('fairytale','Märchentruhe',BALL_PROPS.fairytale)]}
};

