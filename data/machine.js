// Mensch-Maschine · Regelversion MM-1.0 (PUZZLES.md III4).
// Single source for the game and the printed manual (scripts/build-manual.mjs).
// The manual only uses RULES, SIGNS, SIGN_ROWS, MOTIFS, STAMP_DIGITS, TRANSLATION, MEMORY_KEYS and STATUS.
// START and everything derived from it are game-only and must never be printed.
export const RULE_VERSION='MM-1.0';
export const MACHINE_INTRO='Die Musikmaschine ist wieder erwacht. Doch ihre vier Sicherungen lassen sich nur gemeinsam entriegeln. Eine Person übernimmt die Steuerung, die andere das Handbuch. Beschreibt euch, was ihr seht. Nach zwei Sicherungen tauscht ihr die Rollen.';
export const MODULES=[
 {id:'cables',no:'01',title:'Kabelsalat'},
 {id:'signs',no:'02',title:'Geheime Zeichen'},
 {id:'stamps',no:'03',title:'Stempelcode'},
 {id:'memory',no:'04',title:'Elektronisches Gedächtnis'}
];

// Status signs shown in amber display windows (viewBox 0 0 64 64, drawn with currentColor).
export const STATUS={
 stern:{label:'Stern',svg:'<path d="M32 6l7 17 18 1-14 12 5 18-16-10-16 10 5-18L7 24l18-1z" fill="currentColor"/>'},
 mond:{label:'Mond',svg:'<path d="M42 8a25 25 0 1 0 0 48a19 19 0 1 1 0-48z" fill="currentColor"/>'},
 kerze:{label:'Kerze',svg:'<path d="M24 26h16v32H24z" fill="currentColor"/><path d="M32 6c6 7 6 12 0 16c-6-4-6-9 0-16z" fill="currentColor"/><path d="M32 22v4" stroke="currentColor" stroke-width="2"/>'}
};

// Modul 01 · Kabelsalat
export const CABLE_COLORS={
 rot:{label:'Rot',hex:'#c8322b',pattern:'solid'},
 blau:{label:'Blau',hex:'#2f5fb3',pattern:'dash'},
 gelb:{label:'Gelb',hex:'#e5b622',pattern:'dots'},
 weiss:{label:'Weiß',hex:'#f1ede2',pattern:'double'}
};
export const RULES=[
 'Zeigt die Statusanzeige eine Kerze und ist mindestens ein weißes Kabel vorhanden, trennen Sie das erste weiße Kabel.',
 'Sind genau zwei rote Kabel vorhanden und zeigt die Statusanzeige einen Stern, trennen Sie das zweite rote Kabel.',
 'Ist kein gelbes Kabel vorhanden, trennen Sie das letzte blaue Kabel, sofern ein blaues Kabel vorhanden ist.',
 'Trifft keine der vorherigen Regeln zu, trennen Sie das letzte Kabel.'
];
// Literal evaluation of RULES in priority order; returns the 0-based cable to cut.
export function cableToCut(cables,status){
 const all=c=>cables.map((x,i)=>x===c?i:-1).filter(i=>i>=0);
 if(status==='kerze'&&all('weiss').length)return all('weiss')[0];
 if(all('rot').length===2&&status==='stern')return all('rot')[1];
 if(!all('gelb').length&&all('blau').length)return all('blau').at(-1);
 return cables.length-1;
}

// Modul 02 · Geheime Zeichen (viewBox 0 0 64 64, stroked with currentColor)
const S='fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"';
export const SIGNS={
 vogel:{label:'Vogel',svg:'<path '+S+' d="M8 40c8-3 14-12 24-14c8-2 14 1 18 6l8-2-6 7c-2 9-12 15-24 14c-8 0-14-4-20-11z"/><path '+S+' d="M24 33l10 6"/><circle cx="44" cy="31" r="2.6" fill="currentColor"/>'},
 spirale:{label:'Spirale',svg:'<path '+S+' d="M33 32c0-3 4-3 4 0c0 5-8 6-10 1c-3-7 4-13 11-11c9 3 10 15 3 21c-9 7-24 3-26-9c-2-13 9-24 23-22"/>'},
 mond:{label:'Mond mit Punkt',svg:'<path '+S+' d="M42 9a24 24 0 1 0 0 46a18 18 0 1 1 0-46z"/><circle cx="44" cy="32" r="4.5" fill="currentColor"/>'},
 gabelstern:{label:'Gabelstern',svg:'<path '+S+' d="M32 58V30M32 30L13 13M32 30V13M32 30l19-17"/><circle '+S+' cx="32" cy="8" r="5"/>'},
 anker:{label:'Anker',svg:'<circle '+S+' cx="32" cy="10" r="5"/><path '+S+' d="M32 15v41M21 24h22M12 38c1 11 10 18 20 18s19-7 20-18M12 38l-3 5M52 38l3 5"/>'},
 sanduhr:{label:'Sanduhr',svg:'<path '+S+' d="M16 7h32M16 57h32M20 7c0 15 24 17 24 25S20 42 20 57M44 7c0 15-24 17-24 25s24 10 24 25"/>'},
 welle:{label:'Welle',svg:'<path '+S+' d="M5 24c7-9 13-9 18 0s11 9 18 0 13-9 18 0M5 42c7-9 13-9 18 0s11 9 18 0 13-9 18 0"/>'},
 schluessel:{label:'Schlüssel',svg:'<circle '+S+' cx="17" cy="32" r="10"/><path '+S+' d="M27 32h31M50 32v11M42 32v8"/>'}
};
export const SIGN_ROWS={
 A:['spirale','anker','vogel','mond','sanduhr','welle'],
 B:['gabelstern','welle','mond','vogel','anker','spirale'],
 C:['mond','gabelstern','sanduhr','spirale','schluessel','welle'],
 D:['vogel','anker','gabelstern','spirale','sanduhr','schluessel'],
 E:['schluessel','mond','welle','vogel','sanduhr','anker']
};
// Rows that contain all given signs; with the panel's four signs exactly one remains.
export const rowsWith=signs=>Object.entries(SIGN_ROWS).filter(([,row])=>signs.every(s=>row.includes(s)));
export const signOrder=signs=>{const rows=rowsWith(signs);return rows.length===1?rows[0][1].filter(s=>signs.includes(s)):null;};

// Modul 03 · Stempelcode. Motifs centred on (0,0), viewBox -40 -40 80 80.
// State = {mirror,rotation}: mirror horizontally in the local frame first, then rotate clockwise about the card centre.
export const MOTIFS={
 wimpel:{label:'Wimpel',svg:'<path d="M-16 32V-30" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M-14-30L24-19L-14-6Z" fill="currentColor"/><path d="M-24 32h16" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'},
 zweig:{label:'Zweig',svg:'<path d="M-26 26L26-26" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M6-6L-4-24M16-16L4-32" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="26" cy="-26" r="5.5" fill="currentColor"/>'},
 schluessel:{label:'Schlüssel',svg:'<circle cx="-20" cy="0" r="11" fill="none" stroke="currentColor" stroke-width="5"/><path d="M-9 0H30M22 0v13" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="-20" cy="0" r="3.5" fill="currentColor"/>'}
};
export const ROTATIONS=[0,90,180,270];
export const STAMP_DIGITS={
 wimpel:{normal:[2,7,4,9],gespiegelt:[6,1,8,3]},
 zweig:{normal:[5,0,9,2],gespiegelt:[3,8,1,7]},
 schluessel:{normal:[4,6,0,8],gespiegelt:[9,2,5,1]}
};
export const stampTransform=(mirror,rotation)=>'rotate('+rotation+')'+(mirror?' scale(-1 1)':'');
const NORTH='<path d="M0-38l-5 9h10z" fill="currentColor"/><path d="M0-30v6" stroke="currentColor" stroke-width="2"/>';
// Identical drawing for the console card and the manual figure.
export function stampSvg(motif,mirror,rotation,extra=''){
 return '<svg viewBox="-44 -48 88 92" '+extra+'><g class="north">'+NORTH+'</g><g transform="translate(0 4) scale(.82)"><g transform="'+stampTransform(mirror,rotation)+'">'+MOTIFS[motif].svg+'</g></g></svg>';
}
export const stampDigit=({motif,mirror,rotation})=>STAMP_DIGITS[motif][mirror?'gespiegelt':'normal'][ROTATIONS.indexOf(rotation)];

// Modul 04 · Elektronisches Gedächtnis
export const SHAPES={
 kreis:{label:'Kreis',svg:'<circle cx="32" cy="32" r="20" fill="currentColor"/>'},
 dreieck:{label:'Dreieck',svg:'<path d="M32 9l24 44H8z" fill="currentColor"/>'},
 quadrat:{label:'Quadrat',svg:'<path d="M12 12h40v40H12z" fill="currentColor"/>'},
 stern:{label:'Stern',svg:STATUS.stern.svg}
};
export const MEMORY_KEYS=[
 {shape:'kreis',color:'Rot',hex:'#c8322b',frequency:261.63},
 {shape:'dreieck',color:'Grün',hex:'#2f8a4a',frequency:329.63},
 {shape:'quadrat',color:'Blau',hex:'#2f5fb3',frequency:392},
 {shape:'stern',color:'Gold',hex:'#d6a52c',frequency:523.25}
];
export const TRANSLATION={
 stern:{kreis:'quadrat',dreieck:'kreis',quadrat:'stern',stern:'dreieck'},
 mond:{kreis:'stern',dreieck:'quadrat',quadrat:'dreieck',stern:'kreis'},
 kerze:{kreis:'dreieck',dreieck:'stern',quadrat:'kreis',stern:'quadrat'}
};

// Game-only start configuration (never printed).
export const START={
 cables:{status:'stern',colors:['rot','blau','gelb','rot','weiss','blau']},
 signs:['vogel','spirale','mond','gabelstern'], // 2×2: oben links, oben rechts, unten links, unten rechts
 stamps:[{motif:'wimpel',mirror:true,rotation:90},{motif:'zweig',mirror:false,rotation:270},{motif:'schluessel',mirror:true,rotation:180}],
 memory:{status:'mond',sequence:['quadrat','kreis','stern','dreieck']}
};
export const SOLUTION={
 cable:cableToCut(START.cables.colors,START.cables.status),
 signs:signOrder(START.signs),
 stamps:START.stamps.map(stampDigit),
 memory:START.memory.sequence.map(s=>TRANSLATION[START.memory.status][s])
};
export const freshMachine=()=>({cut:-1,signs:[],stamps:[0,0,0],memory:[],solved:[],swapped:false,activated:false});
export const MACHINE_HINTS={
 mmCables:['Das Handbuch, Seite 2: Die erste zutreffende Regel gilt.','Meldet das Statuszeichen und zählt die roten Kabel.','Trennt Kabel 4.'],
 mmSigns:['Das Handbuch, Seite 3: Beschreibt alle vier Zeichen genau.','Nur eine Reihe enthält alle vier Zeichen.','Gabelstern, Mond mit Punkt, Vogel, Spirale – unten rechts, unten links, oben links, oben rechts.'],
 mmStamps:['Das Handbuch, Seite 4: Der Nordpfeil zeigt immer nach oben.','Bestimmt zuerst die Spiegelung, dann die Drehung jedes Motivs.','Der Code lautet 125.'],
 mmMemory:['Das Handbuch, Seite 5: Zuerst das Statuszeichen nennen.','Wählt die Spalte MOND und übersetzt jedes Zeichen einzeln, ohne die Reihenfolge zu ändern.','Grün/Dreieck – Gold/Stern – Rot/Kreis – Blau/Quadrat.'],
 mmActivation:['Legt beide gleichzeitig je eine Hand auf eine Handfläche.','Haltet drei Sekunden still. Wenn das Gerät nur eine Berührung erkennt, nutzt „Gemeinsam bestätigen“.','Gemeinsam bestätigen: erst links, dann rechts antippen.']
};
