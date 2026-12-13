export const GUESTS = [
  {
    "id": "A",
    "name": "Baronin von Winterfeld",
    "mask": "Fuchs",
    "slug": "fuchs",
    "color": "#713749",
    "wardrobe": "Die Dame mit der Schwanenmaske und ich bekamen beide eine Marke mit Eiskristall.",
    "terrace": "Der Rabe und ich kehrten noch vor dem Glockenschlag von der Terrasse zurück."
  },
  {
    "id": "B",
    "name": "Graf von Tannberg",
    "mask": "Hirsch",
    "slug": "hirsch",
    "color": "#325747",
    "wardrobe": "Meine Marke zeigt einen Tannenzweig. Die des Raben übrigens auch.",
    "terrace": "Nach dem Glockenschlag ging ich hinaus. Die Eule und der Schmetterling waren ebenfalls dort."
  },
  {
    "id": "C",
    "name": "Madame Rosalie",
    "mask": "Schwan",
    "slug": "schwan",
    "color": "#d6c6a2",
    "wardrobe": "Als ich meinen Mantel abgab, bekam die Eule dieselbe Marke wie ich.",
    "terrace": "Ich blieb den ganzen Abend im Saal. Der Fuchs kam kurz vor dem Glockenschlag herein."
  },
  {
    "id": "D",
    "name": "Fräulein Silbermond",
    "mask": "Eule",
    "slug": "eule",
    "color": "#b5a2bd",
    "wardrobe": "Ich habe meine Garderobenmarke sicher verwahrt. Madame Rosalie hat sie gesehen.",
    "terrace": "Ich erinnere mich an den Glockenschlag. Danach war die Luft draußen herrlich klar."
  },
  {
    "id": "E",
    "name": "Herr von Morgenstern",
    "mask": "Rabe",
    "slug": "rabe",
    "color": "#2d435b",
    "wardrobe": "Die Gräfin Goldhain erhielt eine Tannenzweigmarke, genau wie ich.",
    "terrace": "Der Hirsch behauptete beim Abendessen, er sei vor dem Glockenschlag draußen gewesen. Das kann nicht stimmen: Bis zum Glockenschlag saß er neben mir im Saal."
  },
  {
    "id": "F",
    "name": "Gräfin Goldhain",
    "mask": "Schmetterling",
    "slug": "schmetterling",
    "color": "#b58c40",
    "wardrobe": "Der Fuchs zeigte mir stolz seinen Eiskristall. Meine eigene Marke trägt einen Tannenzweig.",
    "terrace": "Als die Glocke verstummte, ging ich gemeinsam mit dem Hirsch auf die Terrasse. Dort begegnete uns die Eule."
  }
];

export const INTRO='Willkommen zum königlichen Maskenball! Unter unseren sechs Gästen befindet sich die Hüterin der zweiten Nuss. Sie hat zwei Spuren hinterlassen. Findet heraus, was in der Garderobe und auf der winterlichen Terrasse geschah. Erst wenn ihr beide Spuren zusammenführt, könnt ihr ihre Identität beweisen.';
export const REVEAL='Ihr habt mich gefunden. Doch die zweite Nuss öffnet sich nicht allein durch kluges Kombinieren. Jetzt ist eure Fantasie gefragt.';
export const EVIDENCE={
 wardrobe:'Die Hüterin der zweiten Nuss hinterlegte einen Mantel unter einer Marke mit Eiskristall.',
 terrace:'Die Hüterin trat erst nach dem Glockenschlag auf die Terrasse.'
};
// Neutral names only: none of them reveals the occasion. Index = Kleidungsart (Kopf, Gewand, Schuhe), value = Bildsatz (0 jagd, 1 ball, 2 hochzeit).
export const CLOTHES=[
 ['Federkappe','silberner Haarschmuck','Schleier'],
 ['braungrünes Gewand','rosafarbenes Gewand','weißes Gewand'],
 ['hohe Lederstiefel','verzierte Schuhe','helle Schuhe']
];
export const CLOTHING_KINDS=['Kopfschmuck','Gewand','Schuhe'];
export const NUT_NAMES=['I','II','III'];
// Display order inside the open wardrobe, deliberately shuffled within each kind.
export const WARDROBE_ORDER=[[1,2,0],[2,0,1],[0,2,1]];
export const WARDROBE_LETTER='Drei Nüsse bargen einst drei Gewänder. Doch ein Zauber hat ihren Inhalt durcheinandergebracht. Findet die ursprüngliche Ordnung, damit die drei Verwandlungen erneut geschehen können.';
export const WARDROBE_CLUES=[
 'Jede Nuss enthält einen Kopfschmuck, ein Gewand und ein Paar Schuhe.',
 'Die Federkappe gehört zu den hohen Lederstiefeln.',
 'Der silberne Haarschmuck gehört zu den verzierten Schuhen.',
 'In der zweiten Nuss befinden sich weder die Federkappe noch der Schleier.',
 'Die Federkappe gehört in eine frühere Nuss als der Schleier.',
 'Das braungrüne Gewand gehört zu den hohen Lederstiefeln.',
 'Das weiße Gewand befindet sich nicht in der ersten oder zweiten Nuss.'
];
export const WARDROBE_WRONG='Noch schlummert der Zauber in den Nüssen. Prüft die Hinweise erneut.';
export const TRANSFORMATIONS=['Die Jägerin','Der Ballgast','Die Braut'];
export const emptyNuts=()=>[[-1,-1,-1],[-1,-1,-1],[-1,-1,-1]];
export const WARDROBE_SOLUTION=[[0,0,0],[1,1,1],[2,2,2]];
// nuts[n][kind] = value. The seven letter clues, evaluated literally on a complete arrangement.
export function wardrobeClues(nuts){
 const where=(kind,value)=>nuts.findIndex(n=>n[kind]===value);
 const together=(a,b)=>where(...a)===where(...b);
 const cap=[0,0],veil=[0,2],silver=[0,1],boots=[2,0],fancy=[2,1],green=[1,0],white=[1,2];
 const complete=[0,1,2].every(k=>[0,1,2].every(v=>where(k,v)>=0))&&nuts.every(n=>n.every(v=>v>=0));
 return complete&&together(cap,boots)&&together(silver,fancy)&&where(...cap)!==1&&where(...veil)!==1&&where(...cap)<where(...veil)&&together(green,boots)&&where(...white)===2;
}
export const wardrobeSolved=nuts=>WARDROBE_SOLUTION.every((n,i)=>n.every((v,k)=>nuts[i][k]===v));
export const wardrobeFull=nuts=>nuts.every(n=>n.every(v=>v>=0));
export const PROMPTS=[
 ['Krimi','Märchen','Liebesgeschichte','Abenteuer','Komödie','Geistergeschichte'],
 ['Weihnachtsmann','Königin','Hausmeister','sprechendes Rentier','vergesslicher Zauberer','übermotivierter Engel'],
 ['verschwundenes Geschenk','Verwechslung','Missverständnis','unerwarteter Besuch','geheimnisvoller Brief','plötzliches Weihnachtswunder']
];
export const CREATIVE_TEXT='Nicht jedes Schloss braucht einen Schlüssel. Manche öffnen sich nur durch Fantasie. Sucht in eurem Zuhause drei Gegenstände, die auf den ersten Blick überhaupt nichts miteinander zu tun haben. Erfindet daraus gemeinsam eine Weihnachtsgeschichte, in der alle drei eine entscheidende Rolle spielen. Erzählt sie dem Hüter dieses Abenteuers.';
export const C2_HINTS={
 wardrobe:['Öffnet den Brief neben dem Schrank. Beginnt mit dem Hinweis über die zweite Nuss: Welcher Kopfschmuck bleibt dort übrig?','In Nuss II liegt der silberne Haarschmuck, also gehört die Federkappe in Nuss I und der Schleier in Nuss III. Folgt nun den Paaren: Was gehört zur Federkappe, was zum Haarschmuck?','Nuss I: Federkappe, braungrünes Gewand, hohe Lederstiefel. Nuss II: silberner Haarschmuck, rosafarbenes Gewand, verzierte Schuhe. Nuss III: Schleier, weißes Gewand, helle Schuhe.'],
 aim:['Beobachtet die Bahn des Fadenkreuzes, bevor ihr schießt. Nur die rote Mitte zählt.','Das Fadenkreuz kreuzt die Mitte immer an derselben Stelle seiner Bahn. Tippt kurz bevor es dort ankommt.','Ihr habt unbegrenzt viele Pfeile. Nach einigen Fehlschüssen könnt ihr das Fadenkreuz verlangsamen.'],
 investigation:['Sucht erst die beiden Spuren im Raum.','Wer besitzt einen Eiskristall? Wer war nach dem Glockenschlag draußen?','Eiskristall: Fuchs, Schwan, Eule. Terrasse: Hirsch, Eule, Schmetterling. Nur Eule passt zu beidem. Belegt dies mit C (Garderobe) und B oder F (Terrasse).'],
 creativity:['Wählt gemeinsam drei Haushaltsgegenstände.','Würfelt die drei Vorgaben und erzählt Simon eure Geschichte.','Es gibt keine automatische Bewertung. Bittet den Gastgeber um den Umschlag.'],
 fairytale:['Habt ihr den Umschlag beim Gastgeber erhalten?','Lest den vierstelligen Code auf der Karte.','Der Gastgeber kann den lokalen Code anzeigen oder die Truhe freigeben.']
};
export const freshChapter2=()=>({
 wardrobe:{nuts:emptyNuts()},
 aim:{round:0,hits:[],misses:0,motion:'normal',marker:{x:500,y:300}},
 investigation:{heard:[],found:[],suspect:'',evidence:{wardrobe:'',terrace:''}},
 creativity:{values:[null,null,null],rerolled:[false,false,false]},
 chest:[0,0,0,0]
});
export const C2_SCENES=['castle','wardrobe','clearing','ballroom'];
// Meisterschützin: timing game in a 1000×600 field. The crosshair follows a fixed path that crosses the
// active target's centre at phase 0 (and half a period later); only the inner circle (AIM_INNER × r) counts.
// The UI advances the phase; "slow" only lowers that speed, so the path and the rule stay identical.
export const AIM_INNER=.4;
export const AIM_PERIOD=[4000,4400,2600];
export function targetLayout(round){
 if(round===0)return [{id:'fixed',x:500,y:250,r:92}];
 if(round===1)return [{id:'pendulum',x:500,y:240,r:70}];
 return [{id:'left',x:230,y:270,r:70},{id:'middle',x:500,y:220,r:70},{id:'right',x:770,y:285,r:70}];
}
export const activeTarget=(round,hits)=>targetLayout(round).find(t=>!hits.includes(t.id))||null;
export function crosshair(round,phase,hits=[]){
 const r=Math.min(round,2),w=2*Math.PI/AIM_PERIOD[r]*phase,t=activeTarget(r,hits)||targetLayout(r).at(-1);
 if(r===0)return {x:t.x+320*Math.sin(w),y:t.y};
 if(r===1)return {x:t.x+300*Math.sin(w),y:t.y+120*Math.sin(2*w)};
 return {x:t.x+200*Math.sin(w),y:t.y+80*Math.sin(2*w)};
}
export function shotTarget(aim,phase){
 const t=activeTarget(aim.round,aim.hits),p=crosshair(aim.round,phase,aim.hits);
 return t&&Math.hypot(p.x-t.x,p.y-t.y)<=t.r*AIM_INNER?t.id:null;
}
export function prove(suspect,evidence,heard,found){
 if(!found.includes('wardrobe')||!found.includes('terrace'))return {ok:false,message:'Untersucht Garderobenbuch und Terrassenbrief.'};
 if(evidence.wardrobe!=='C'||!heard.includes(evidence.wardrobe+'.wardrobe'))return {ok:false,message:'Prüft euren Zeugenbeleg zur Garderobe.'};
 if(!['B','F'].includes(evidence.terrace)||!heard.includes(evidence.terrace+'.terrace'))return {ok:false,message:'Prüft euren Zeugenbeleg zur Terrasse.'};
 if(suspect!=='D')return {ok:false,message:'Prüft, ob beide Spuren wirklich zu derselben Person führen.'};
 return {ok:true};
}

