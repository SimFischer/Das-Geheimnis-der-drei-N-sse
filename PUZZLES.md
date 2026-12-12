# Rätselbuch – Das Geheimnis der drei Nüsse

Version 0.1 | 12.12.2026
Grundlage: GAME-DESIGN.md. Dieses Dokument wird kapitelweise ergänzt. Kapitel I ist als implementierbarer Entwurf ausgearbeitet; Kapitel II, III und Finale folgen. Gastgeberabhängige Angaben sind ausdrücklich konfigurierbar.

## Allgemeine Regeln
Kein Zeitlimit, keine Punktwertung, kein Verlust bereits gelöster Rätsel. Je Station drei freiwillige Hinweise (Denkanstoß, konkreter Tipp, Lösung). Falsche Versuche freundlich quittieren, ohne sofort die richtige Lösung zu verraten. Jede Station speichert Abschluss und relevante Fundstücke. Interaktionen per Touch und alternativ Antippen. Nach Erfolg keine erneute Lösung nötig. Die Laterne öffnet Hinweise, das Notizbuch bewahrt bereits gefundene Informationen. Alle Texte und Rätselparameter von der Darstellung trennen.

## Prolog – Die erste Nuss
Brief gemäß GAME-DESIGN.md. Nach Lesen des Briefes erste Nuss antippbar; animierte Öffnung gibt Schlüssel I frei. Die beiden anderen Nüsse bleiben geschlossen. Schlüssel öffnet Arbeitszimmer. Übergang über sichtbare Tür bzw. dezente Szenenverknüpfung, falls Hintergrund keine Tür enthält.

## Kapitel I – Das Geheimnis des Schatzmeisters
Zielzeit 10–15 Minuten als vorläufiger Richtwert. Abfolge: Waage → Münzsymbol → Schublade → Geheimschrift → reale Fotowand → Tresor → Siegel I.

### I1 – Die verdächtigen Münzen
**Fundort:** Schatulle und Balkenwaage auf dem Schreibtisch.
**Spieltext:**
> Ein guter Schatzmeister vertraut nicht allein dem Augenschein. Unter diesen neun Goldmünzen verbirgt sich eine Fälschung. Sie ist leichter als die übrigen. Zwei Wägungen genügen, um sie zweifelsfrei zu finden.

**Daten:** Münzen 1–9, optisch gleich bis auf eindeutige kleine Nummern. Acht Münzen Gewicht 10, falsche Münze Gewicht 9 (interne Einheiten, nicht anzeigen). Standardfall: Münze 8. Keine Randomisierung im ersten Build nötig; bei späterer Randomisierung muss die Lösung dynamisch geprüft werden.

**Bedienung:** Münze ziehen oder antippen und Waagschale auswählen. Schalen und Ablage können vor einer Wägung frei verändert werden. Eine Wägung zählt erst bei Betätigung von „Wiegen“, wenn auf beiden Schalen gleich viele, mindestens eine Münze liegen. Waage kippt zur schwereren Seite oder bleibt waagerecht. Ergebnisse mit Münznummern und sichtbarer Gewichtsrelation im Notizbuch festhalten. Nach erster Wägung Schalen leeren, zweite Wägung ermöglichen. Auswahl einer verdächtigen Münze nach mindestens einer Wägung; optional frühere Lösung erlauben, falls anhand der Wägung eindeutig. Keine weitere Wägung nach zwei. Neustart setzt nur dieses Rätsel zurück.

**Musterlösung:** 1,2,3 gegen 4,5,6 → Gleichgewicht → Fälschung unter 7,8,9. 7 gegen 8 → 8 leichter → Münze 8. Allgemein: zwei Dreiergruppen vergleichen; leichtere Gruppe verdächtig, bei Gleichgewicht die dritte Gruppe. Zwei Münzen aus verdächtiger Dreiergruppe vergleichen; leichtere oder bei Gleichgewicht die dritte ist falsch.

**Hinweise:**
1. Nicht jede Münze muss einzeln gewogen werden.
2. Teilt die neun Münzen in drei gleich große Gruppen. Vergleicht zwei Gruppen.
3. Wiegt zwei einzelne Münzen aus der verdächtigen Dreiergruppe gegeneinander. Bei Gleichgewicht ist die dritte falsch.

**Fehler:** „Diese Münze hat das richtige Gewicht. Die Waage steht euch für einen neuen Versuch bereit.“ Neustart anbieten. Keine unbegrenzten Wägungen innerhalb eines Versuchs. 
**Erfolg:** Münze dreht sich; auf Rückseite eingeritzter achtzackiger Stern. Münze wandert in Inventar. Stern-Schublade wird interaktiv. 
**Assets:** Balkenwaage (beweglicher Balken und Schalen), neun nummerierbare Münzen als wiederverwendbares Motiv, Münzrückseite mit Stern; Schatulle optional. Gewicht und Nummern nicht in Rasterbild einbrennen.

### I2 – Die geheime Botschaft
**Fundort:** Schreibtischschublade mit achtzackiger Sternvertiefung. Gefundene Münze einsetzen. Schublade öffnet sich; chiffrierter Brief kommt zum Vorschein. Ein gerahmtes Alphabet hängt im Arbeitszimmer und lässt sich vergrößern. Vorher frei untersuchbar.
**Spieltext:**
> Nicht jeder Brief ist für fremde Augen bestimmt. Wer den Schlüssel der Zeichen kennt, kann lesen, was andere nur sehen.

**Chiffre:** Pigpen/Freimaurer-Chiffre, eine explizit festgelegte A–Z-Variante. Erste 3×3-Tabelle A B C / D E F / G H I, zweite J K L / M N O / P Q R mit Punkt. Zeichen sind die das jeweilige Feld umgebenden inneren Gitterlinien (keine Außenbegrenzung); Punkt mittig für zweite Tabelle. X-Gitter in Reihenfolge oben S, rechts T, unten U, links V; gleiches Gitter mit Punkt oben W, rechts X, unten Y, links Z. Gitterlegende und codierte Glyphen aus derselben SVG-Datenquelle rendern. Keine Schriftfont-Abhängigkeit, keine Verwechslung durch Drehung. Leerzeichen als Wortabstände.

**Verschlüsselte Klartextnachricht:** WO ERINNERUNGEN AN DER WAND HAENGEN
(32 Buchstaben ohne Leerzeichen: tatsächlich per Stringlänge ermitteln, nicht hart codieren.) Die Anzeige akzeptiert HÄNGEN und HAENGEN sinngemäß; bei Einzelbuchstabenmechanik wird HAENGEN vorgegeben. Diese kürzere Fassung ersetzt den längeren Entwurf im GDD für bessere Bedienbarkeit.

**Interaktion:** Zeichen antippen, Buchstaben über große Bildschirmtastatur zuordnen. Wiederholte Glyphen dürfen automatisch dieselbe Zuordnung übernehmen; Korrektur aktualisiert alle Vorkommen. Alphabetlegende jederzeit einblendbar. Alternativ vollständige Nachricht eingeben. Keine Buchstaben pro Zeichen sofort als richtig/falsch markieren; Prüfung bei Abgabe. Nach Erfolg lesbare Nachricht anzeigen und Gastgeberhinweis aus I3 freigeben.

**Hinweise:**
1. Das gerahmte Alphabet gehört zu diesem Brief.
2. Die Linien zeigen die Position eines Buchstabens im Gitter. Ein Punkt verweist auf das zweite Gitter.
3. Die ersten beiden Zeichen heißen W und O. Bei Bedarf vollständige Nachricht freigeben.

**Erfolg:** Geheimschrift verwandelt sich animiert in Klartext; Verweis auf Fotowand erscheint.
**Assets:** Papierbrief, Schublade/Vertiefung, Rahmen; Chiffre und Legende als SVG.

### I3 – Die Fotowand
**Spieltext:**
> Manche Schätze findet man nicht in diesem Haus. Schaut euch dort um, wo eure eigenen Erinnerungen an der Wand hängen.

**Zweiter Hinweis:** Gastgeber konfiguriert vor Spielbeginn lokal einen konkreten Hinweis auf genau ein Bild (z. B. „Sucht das Foto, das uns alle an [gemeinsames Ereignis] erinnert.“). Keine echten Familieninformationen im öffentlichen Repository. Optional lokaler Modus ohne Foto-Hinweis: Gastgeber nennt das Zielbild mündlich.

**Physische Vorbereitung:** Einen vorbereiteten Umschlag unmittelbar vor Beginn hinter das ausgewählte Bild stecken, ohne Rahmen abbauen oder beschädigen zu müssen. Falls das Verstecken nicht möglich ist, Umschlag bei Erreichen der Station persönlich übergeben. Inhalt: zwei Karten gemäß I4. Keine zusätzliche elektronische Codeprüfung für I3 nötig; der Umschlag liefert notwendige Regeln für I4. Zurück am iPad Tresor antippen.

### I4 – Der Tresor des Schatzmeisters
**Fundort:** Historischer Tresor mit vier drehbaren Symbolwalzen und Griff. 
**Spieltext:**
> Vier Zeichen hüten den Schatz. Nur einmal darf jedes von ihnen erscheinen. Die richtige Reihenfolge steht nicht in diesem Raum.

**Umschlagkarte A:**
DIE VIER ZEICHEN – Schlüssel, Stern, Zirkel, Winkel. Jedes Zeichen kommt genau einmal vor. (Grafische Symbole ohne Positionshinweis; Reihenfolge auf Druckkarte bewusst mischen, z. B. Zirkel, Schlüssel, Winkel, Stern.)

**Umschlagkarte B:**
- Der Zirkel steht nicht an erster Stelle.
- Der Schlüssel befindet sich unmittelbar links vom Stern.
- Der Winkel steht rechts vom Zirkel.

**Lösung von links nach rechts:** Schlüssel – Stern – Zirkel – Winkel.
Eindeutigkeit: Schlüssel/Stern bilden zusammen einen Block. Steht der Block auf Position 2/3 oder 3/4, müssen Zirkel und Winkel die übrigen Plätze belegen; wegen Zirkel vor Winkel müsste der Zirkel an Position 1 stehen, was verboten ist. Also Block auf 1/2, Zirkel 3, Winkel 4. Alle 24 Permutationen wurden rechnerisch geprüft; genau eine erfüllt die drei Regeln.

**Interaktion:** Vier Walzen, je vier Symbole; durch Antippen oder Pfeiltasten drehen, aktuelle Auswahl klar erkennbar. Startzustand nicht Lösung (z. B. Winkel, Zirkel, Stern, Schlüssel). „Tresor öffnen“ prüft vollständige Reihenfolge. Bei falscher Kombination kurzer mechanischer Widerstand, keine Sperre, kein Verlust. 
**Hinweise:**
1. Schlüssel und Stern bilden einen untrennbaren Zweierblock.
2. Überlegt, was passieren würde, wenn dieser Block nicht an erster Stelle stünde.
3. Schlüssel – Stern – Zirkel – Winkel.
Die Hinweise ersetzen im Notfall auch verlorene Umschlagkarten (Gastgebermodus zeigt Druckinhalt).

**Erfolg:** Griff dreht sich, Bolzen ziehen sich zurück, Tür öffnet sich, warmes Licht enthüllt Siegel I. Siegel aufnehmen. Zur Halle zurück; erste Nuss bleibt geöffnet und zweite beginnt zu leuchten. 
**Assets:** Tresor (Tür und Korpus bzw. Zustandsbilder), Symbolwalzen und Griff als separate interaktive Elemente, vier SVG-Symbole, goldenes Siegel I.

## Kapitel II – Die Kammer der drei Nüsse
Noch auszuarbeiten: II1 Verwandlungen, II2 Meisterschützin, II3 Maskenball mit eindeutiger Beweisführung, II4 Kreativitätsprüfung, II5 Märchentruhe.

## Kapitel III – Die Nacht der Geheimnisse
Noch auszuarbeiten: III1 Papierwerkstatt, III2 Weihnachtsorgel und Glockenspiel, III3 Sequencer, III4 vier asymmetrische Maschinenmodule mit synchronisiertem Handbuch.

## Finale
Choreografie und Abnahmekriterien folgen; Grundablauf im GAME-DESIGN.md.
