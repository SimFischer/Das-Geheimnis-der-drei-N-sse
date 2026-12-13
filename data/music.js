export const MUSIC_CREDIT='Musikalische Begleitung: HymnKey – mit freundlicher Genehmigung, hymnkey.com';
export const CHURCH_LETTER='Seit vielen Jahren erklingen in dieser Kirche am Weihnachtsabend vertraute Melodien. Doch in dieser Nacht sind die Noten durcheinandergeraten und selbst die Glocken haben ihre Melodie vergessen. Gebt der Kirche ihre Musik zurück. Dann wird sich euch der weitere Weg offenbaren.';
export const MACHINE_LETTER='Die Glocken haben ihren Klang wiedergefunden. Doch meine Maschine hat ihren Rhythmus verloren. Hört euch die alte Aufnahme an und bringt die vier Stimmen wieder in Einklang.';
// Original MP3s remain unchanged. No listening-certified cue is available yet:
// PUZZLES v0.6 fallback starts at zero and offers full-length playback.
const song=(id,title,file,clue,seconds)=>({id,title,path:'assets/audio/christmas/'+file+'.mp3',clue,duration:seconds,preview:{start:0,seconds:25,reviewed:false}});
export const CAROLS=[
 {...song('silent','Stille Nacht, heilige Nacht','stille-nacht','Ein neugeborenes Kind schläft; die nächtliche Ruhe steht im Mittelpunkt.',46.08),symbol:'moon',symbolLabel:'Mond',digit:4},
 {...song('joy','O du fröhliche','o-du-froehliche','Ein festlicher Jubel über die selige, gnadenbringende Weihnachtszeit.',58.536),symbol:'bell',symbolLabel:'Glocke',digit:7},
 {...song('children','Ihr Kinderlein, kommet','ihr-kinderlein-kommet','Kinder werden eingeladen, zur Krippe zu kommen.',32.472),symbol:'crown',symbolLabel:'Krone',digit:2},
 {...song('snow','Leise rieselt der Schnee','leise-rieselt-der-schnee','Weiße Flocken fallen sanft, während die winterliche Welt ruht.',26.4),symbol:'rose',symbolLabel:'Rose',digit:9},
 {...song('years','Alle Jahre wieder','alle-jahre-wieder','Die Ankunft des Christkinds kehrt als Fest jährlich verlässlich zurück.',35.256),symbol:'gate',symbolLabel:'Tor',digit:5}
];
export const MEMORY_SONGS=[
 song('chimes','Süßer die Glocken nie klingen','suesser-die-glocken','Festliches Geläut ruft Frieden und Freude von nah und fern herbei.',45.456),
 song('heaven','Vom Himmel hoch, da komm ich her','vom-himmel-hoch','Eine frohe Botschaft kommt aus großer Höhe zu den Menschen herab.',29.112),
 song('doors','Macht hoch die Tür','macht-hoch-die-tuer','Ein König soll durch weit geöffnete Eingänge einziehen.',56.904),
 song('rose','Es ist ein Ros entsprungen','es-ist-ein-ros-entsprungen','Aus einer zarten Blüte wächst mitten im kalten Winter Hoffnung.',52.512),
 song('mary','Maria durch ein Dornwald ging','maria-durch-ein-dornwald','Eine werdende Mutter durchquert eine Landschaft voller Dornen.',38.904)
];
export const MEMORY_CARDS=MEMORY_SONGS.flatMap((s,i)=>[{id:i*2,song:i,kind:'melody'},{id:i*2+1,song:i,kind:'title'}]);
export const ORGAN_SYMBOLS=['gate','crown','rose','moon','bell'];
export const ORGAN_CODE=ORGAN_SYMBOLS.map(symbol=>CAROLS.find(s=>s.symbol===symbol).digit);
export const ORGAN_LOCK={options:Array.from({length:5},()=>Array.from({length:10},(_,i)=>({id:String(i),label:String(i),icon:false}))),submitLabel:'Turmschloss öffnen'};
export const BELLS=[
 {note:'C4',symbol:'star',label:'Stern',frequency:261.625565,size:1},
 {note:'D4',symbol:'tree',label:'Tanne',frequency:293.664768,size:.94},
 {note:'E4',symbol:'heart',label:'Herz',frequency:329.627557,size:.88},
 {note:'G4',symbol:'snowflake',label:'Schneeflocke',frequency:391.995436,size:.82},
 {note:'A4',symbol:'candle',label:'Kerze',frequency:440,size:.76}
];
export const BELL_SEQUENCES=[[0,2,3],[3,2,0,1,3],[2,3,4,3,2,1,0]];
export const TRACKS=[
 {id:'bass',label:'Bass',note:'C2',frequency:65.406391,target:[1,5],fixed:[1]},
 {id:'kick',label:'Schlagzeug',note:'Kick',frequency:110,target:[3,7],fixed:[7]},
 {id:'synth',label:'Synth',note:'E4',frequency:329.627557,target:[1,4,6],fixed:[1]},
 {id:'glock',label:'Glockenspiel',note:'G5',frequency:783.990872,target:[2,8],fixed:[2]}
];
export const TARGET_MATRIX=TRACKS.map(t=>Array.from({length:8},(_,i)=>t.target.includes(i+1)));
export const initialMatrix=()=>TRACKS.map(t=>Array.from({length:8},(_,i)=>t.fixed.includes(i+1)));
export const freshMusic=()=>({assignment:CAROLS.map(()=>''),memory:{order:[],found:[],revealed:{melody:null,title:null}},organ:[0,0,0,0,0],bells:{round:0,input:[],slow:false,help:0},key:'locked',matrix:initialMatrix()});
export const MUSIC_HINTS={
 carols:['Hört jede Aufnahme in Ruhe an.','Die Textindizien helfen auch ohne Ton. Vergleicht alle fünf Titel.','Mond: Stille Nacht · Glocke: O du fröhliche · Krone: Ihr Kinderlein · Rose: Leise rieselt der Schnee · Tor: Alle Jahre wieder.'],
 memory:['Eine Melodiekarte gehört zu genau einer Titelkarte.','Ihr dürft die Aufnahme wiederholen und das Textindiz lesen. Falsche Paare erst bewusst wieder verdecken.','Geläut → Süßer die Glocken · Botschaft aus der Höhe → Vom Himmel hoch · König → Macht hoch die Tür · Blüte → Es ist ein Ros · werdende Mutter → Maria.'],
 organ:['Die Symbol-Ziffern-Paare stehen im Notizbuch.','Lest die geschnitzte Leiste von links nach rechts: Tor, Krone, Rose, Mond, Glocke.','Die Ziffernfolge lautet 52947.'],
 bells:['Die Glocken stehen von tief nach hoch. Wiederholt die Vorlage beliebig oft.','Langsames Vorspielen und sichtbare Symbolfolge helfen.','Geführtes Nachspielen zeigt die nächste Glocke. Stern–Herz–Schneeflocke; Schneeflocke–Herz–Stern–Tanne–Schneeflocke; Herz–Schneeflocke–Kerze–Schneeflocke–Herz–Tanne–Stern.'],
 sequencer:['Vergleicht jede Spur einzeln mit der Referenz.','Zählt die acht Schritte. Die visuelle Referenzhilfe zeigt die aktiven Schritte einer Solo-Spur.','Ergänzt Bass 5, Schlagzeug 3, Synth 4 und 6, Glockenspiel 8. Alle anderen freien Kontakte bleiben aus.']
};
// Fisher-Yates adapted from Escape-Room-10-Gebote/core.js (1f7d36a).
export function shuffleCards(random=Math.random){const a=MEMORY_CARDS.map(c=>c.id);for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export const assignmentCount=a=>CAROLS.reduce((n,s,i)=>n+(a[i]===s.id),0);
export const correctTracks=matrix=>TARGET_MATRIX.reduce((n,row,i)=>n+row.every((v,j)=>v===matrix[i]?.[j]),0);
