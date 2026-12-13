export const CONTENT_VERSION = 'phase4-1';
// Paragraphs are separated by blank lines (\n\n) and rendered as separate paragraphs.
export const LETTER = 'Liebe Mama, lieber Papa,\n\nwie wir aus dem Weihnachtsklassiker „Drei Haselnüsse für Aschenbrödel“ wissen, können drei Haselnüsse genügen, um das Schicksal zu verändern. Ganz so einfach möchten wir es euch dieses Weihnachten allerdings nicht machen.\n\nVor euch liegt eine Kiste, die ein besonderes Geheimnis birgt. Drei Nüsse weisen euch den Weg.\n\nWissen allein wird euch nicht ans Ziel bringen: Ihr braucht Einfallsreichtum, ein gutes Auge, gegenseitiges Vertrauen und vielleicht ein wenig Weihnachtsmagie.\n\nManche Hinweise findet ihr hier. Andere befinden sich näher, als ihr denkt.\n\nViel Erfolg und vor allem viel Spaß!\n\nEuer Sven und Simon';
export const MESSAGE = 'WO ERINNERUNGEN AN DER WAND HAENGEN';
export const SYMBOLS = [{id:'key',label:'Schlüssel'},{id:'star',label:'Stern'},{id:'compass',label:'Zirkel'},{id:'square',label:'Winkel'}];
export const SAFE = {options: Array.from({length:4},()=>SYMBOLS), initial:[3,2,1,0], answer:['key','star','compass','square']};
export const ITEMS = {studyKey:'Arbeitszimmerschlüssel',starCoin:'Sternmünze',seal1:'Goldenes Siegel I',seal2:'Goldenes Siegel II',crossbowToken:'Zeichen der Waldlichtung',invitation:'Einladung zum Maskenball',paperKey:'Papierschlüssel zur Kirche',seal3:'Goldenes Siegel III',machineKey:'Schlüssel zum Maschinenhaus'};
export const HINTS = {
 prologue:['Lest zuerst den Brief auf dem Tisch.','Die erste Haselnuss beginnt nach dem Lesen zu leuchten.','Öffnet die erste Nuss. Wählt dann den Schlüssel in der Tasche und tippt auf die Arbeitszimmertür.'],
 balance:['Nicht jede Münze muss einzeln gewogen werden.','Teilt die neun Münzen in drei gleich große Gruppen. Vergleicht zwei Gruppen.','Vergleicht zwei Münzen der verdächtigen Dreiergruppe. Bei Gleichgewicht ist die dritte falsch. Die falsche Münze ist Nummer 8.'],
 cipher:['Das gerahmte Alphabet gehört zu diesem Brief.','Die Linien zeigen die Position im Gitter. Ein Punkt verweist auf das zweite Gitter.','Die ersten beiden Zeichen heißen W und O. Die Nachricht lautet: '+MESSAGE+'.'],
 photo:['Die Botschaft weist aus dem digitalen Arbeitszimmer hinaus.','Sucht das durch den persönlichen Hinweis bestimmte Familienbild.','Falls der Umschlag fehlt, bittet Simon um Übergabe. Die Tresorkarten lassen sich auch hier anzeigen.'],
 safe:['Schlüssel und Stern bilden einen untrennbaren Zweierblock.','Was passiert, wenn dieser Block nicht an erster Stelle steht?','Schlüssel – Stern – Zirkel – Winkel.']
};
export const CARDS = 'Karte A: Jedes Zeichen kommt genau einmal vor: Zirkel, Schlüssel, Winkel, Stern.\n\nKarte B:\nDer Zirkel steht nicht an erster Stelle.\nDer Schlüssel befindet sich unmittelbar links vom Stern.\nDer Winkel steht rechts vom Zirkel.';
export const CLUES = {
 letter:['Ein Brief von Sven und Simon',LETTER],
 coin:['Die Sternmünze','Auf der Rückseite der leichten Münze erscheint ein achtzackiger Stern.'],
 message:['Die geheime Botschaft',MESSAGE],
 seal:['Das erste Siegel','Der Tresor ist offen. Siegel I gehört euch. Die zweite Haselnuss wartet in der Halle.'],
 seal2:['Das zweite Siegel','Die Märchentruhe ist offen. Die dritte Haselnuss leuchtet in der Weihnachtshalle.']
};
