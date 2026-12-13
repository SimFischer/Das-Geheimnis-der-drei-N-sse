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
export const CLOTHES=[
 ['gefiederte Jagdkappe','silberner Haarschmuck','Brautschleier'],
 ['braungrünes Jagdgewand mit Hose','rosé-silbernes Ballkleid','weißes Brautgewand'],
 ['hohe Lederstiefel','verzierte Ballschuhe','helle Brautschuhe']
];
export const OCCASIONS=['Jagd','Ball','Hochzeit'];
export const RHYMES=[
 'Durch Schnee und Wald führt mich mein Pferd; ein warmes Kleid ist Goldes wert.',
 'Im Kerzenschein der Tanz beginnt, wo seidne Stoffe kostbar sind.',
 'Wenn zwei sich endlich wiederfinden, soll heller Schleier sie verbinden.'
];
export const PROMPTS=[
 ['Krimi','Märchen','Liebesgeschichte','Abenteuer','Komödie','Geistergeschichte'],
 ['Weihnachtsmann','Königin','Hausmeister','sprechendes Rentier','vergesslicher Zauberer','übermotivierter Engel'],
 ['verschwundenes Geschenk','Verwechslung','Missverständnis','unerwarteter Besuch','geheimnisvoller Brief','plötzliches Weihnachtswunder']
];
export const CREATIVE_TEXT='Nicht jedes Schloss braucht einen Schlüssel. Manche öffnen sich nur durch Fantasie. Sucht in eurem Zuhause drei Gegenstände, die auf den ersten Blick überhaupt nichts miteinander zu tun haben. Erfindet daraus gemeinsam eine Weihnachtsgeschichte, in der alle drei eine entscheidende Rolle spielen. Erzählt sie dem Hüter dieses Abenteuers.';
export const C2_HINTS={
 wardrobe:['Achtet auf den Anlass.','Welche Schuhe passen in den Schnee, in den Ballsaal oder zur Hochzeit?','Jagd: Kappe, Jagdgewand, Lederstiefel. Ball: silberner Haarschmuck, Ballkleid, Ballschuhe. Hochzeit: Schleier, Brautgewand, Brautschuhe.'],
 aim:['Der Marker entscheidet über den Treffer.','Tippt auf ein Ziel und benutzt Schießen. Nach Fehlschüssen könnt ihr die Bewegung anhalten.','Ihr dürft beliebig oft schießen. Die Bewegung kann angehalten werden.'],
 investigation:['Sucht erst die beiden Spuren im Raum.','Wer besitzt einen Eiskristall? Wer war nach dem Glockenschlag draußen?','Eiskristall: Fuchs, Schwan, Eule. Terrasse: Hirsch, Eule, Schmetterling. Nur Eule passt zu beidem. Belegt dies mit C (Garderobe) und B oder F (Terrasse).'],
 creativity:['Wählt gemeinsam drei Haushaltsgegenstände.','Würfelt die drei Vorgaben und erzählt Simon eure Geschichte.','Es gibt keine automatische Bewertung. Bittet den Gastgeber um den Umschlag.'],
 fairytale:['Habt ihr den Umschlag beim Gastgeber erhalten?','Lest den vierstelligen Code auf der Karte.','Der Gastgeber kann den lokalen Code anzeigen oder die Truhe freigeben.']
};
export const freshChapter2=()=>({
 wardrobe:{selected:[0,0,0],completed:[]},
 aim:{round:0,hits:[],misses:0,motion:'normal',marker:{x:500,y:300}},
 investigation:{heard:[],found:[],suspect:'',evidence:{wardrobe:'',terrace:''}},
 creativity:{values:[null,null,null],rerolled:[false,false,false]},
 chest:[0,0,0,0]
});
export const C2_SCENES=['castle','wardrobe','clearing','ballroom'];
export function targetLayout(round,t=0,motion='normal'){
 if(round===0)return [{id:'fixed',x:500,y:280,r:95}];
 if(round===1)return [{id:'pendulum',x:500+(motion==='still'?0:Math.sin(t*(motion==='slow'?.00025:.0005))*230),y:270,r:80}];
 return [{id:'left',x:220,y:280,r:80},{id:'middle',x:500,y:200,r:80},{id:'right',x:780,y:320,r:80}];
}
export function shotTarget(aim,targets){
 return targets.find(t=>!aim.hits.includes(t.id)&&Math.hypot(aim.marker.x-t.x,aim.marker.y-t.y)<=t.r+18)?.id||null;
}
export function prove(suspect,evidence,heard,found){
 if(!found.includes('wardrobe')||!found.includes('terrace'))return {ok:false,message:'Untersucht Garderobenbuch und Terrassenbrief.'};
 if(evidence.wardrobe!=='C'||!heard.includes(evidence.wardrobe+'.wardrobe'))return {ok:false,message:'Prüft euren Zeugenbeleg zur Garderobe.'};
 if(!['B','F'].includes(evidence.terrace)||!heard.includes(evidence.terrace+'.terrace'))return {ok:false,message:'Prüft euren Zeugenbeleg zur Terrasse.'};
 if(suspect!=='D')return {ok:false,message:'Prüft, ob beide Spuren wirklich zu derselben Person führen.'};
 return {ok:true};
}

