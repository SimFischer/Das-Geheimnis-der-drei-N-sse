# Rätselbuch – Das Geheimnis der drei Nüsse

Version 0.2 | 12.12.2026
Grundlage: GAME-DESIGN.md. Dieses Dokument wird kapitelweise ergänzt. Kapitel I und II sind als implementierbare Entwürfe ausgearbeitet; Kapitel III und Finale folgen. Gastgeberabhängige Angaben sind ausdrücklich konfigurierbar.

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
Zielzeit 12–18 Minuten (Entwurf). Zweite Nuss öffnet das Schlossportal; Schlossaußenansicht führt in Kleiderkammer. Abfolge: Verwandlungen → Waldlichtung → Einladung → Maskenball → Kreativität → Märchentruhe → Siegel II. Die Geschichte ist eine eigenständige Märchenvariation, kein Nacherzählen des Films.

### II1 – Die drei Verwandlungen
**Spieltext:** „Drei Nüsse, drei Gewänder. Doch die Kleider der geheimnisvollen Reiterin sind durcheinandergeraten. Findet für jede Verwandlung das passende Gewand.“
Drei aufeinanderfolgende Ankleideszenen mit identischer neutraler Grundfigur, gleicher Pose und Perspektive. Je Szene drei Slots: Kopfbedeckung/Haarschmuck, Gewand, Schuhwerk. Kleidungsoptionen bleiben auswählbar; keine sofortige Richtig/Falsch-Anzeige, Prüfung erst bei „Verwandlung vollenden“.
- Jagd: gefiederte Jagdkappe, braungrünes Jagdgewand mit Hose, hohe Lederstiefel.
- Ball: silberner Haarschmuck, festliches rosé-silbernes Ballkleid, verzierte Ballschuhe.
- Hochzeit: Brautschleier, weißes Brautgewand, helle Brautschuhe.
Die Zuordnungen sind illustrative Spielentscheidungen, keine Prüfung exakter Filmkostüme. Drei kleine gereimte bzw. bildliche Hinweise im Raum machen die Lösung auch ohne Filmwissen möglich:
1. „Durch Schnee und Wald führt mich mein Pferd; ein warmes Kleid ist Goldes wert.“
2. „Im Kerzenschein der Tanz beginnt, wo seidne Stoffe kostbar sind.“
3. „Wenn zwei sich endlich wiederfinden, soll heller Schleier sie verbinden.“
Passende Gewänder werden auf der Figur sichtbar (SVG/PNG-Schichten, alternativ vollständige Zustandsbilder plus Auswahlvorschau). Jede abgeschlossene Verwandlung erhält ein Nusssymbol. Falsche Kombination: „Dieses Gewand passt noch nicht ganz zum Anlass.“ Hinweise: Anlass beachten → unpassende Schuhart ausschließen → vollständige Kombination zeigen.
**Erfolg:** Schatulle öffnet sich und enthüllt ein kleines märchenhaftes Armbrustsymbol; dieses führt zur Waldlichtung.
**Assets:** Eine Grundfigur, neun zusammenpassende Kleidungs-/Accessoire-Elemente oder drei vollständige Kostümzustände; Schatulle; Symbol. Keine exakten Filmstills oder Schauspielerporträts.

### II2 – Die Meisterschützin
**Spieltext:** „Die Einladung zum Ball liegt hinter einem alten Zauber. Trefft die drei Ziele, damit er sich löst.“
Stilisiertes digitales Zielspiel auf winterlicher Waldlichtung, ausschließlich unbelebte Holz-Zielscheiben. Kein realistischer Waffensimulator. Ein sichtbarer Zielmarker wird per Finger verschoben; separate Taste „Schießen“ oder Loslassen nach aktivem Ziehen löst eine kurze dekorative Fluganimation aus. Trefferprüfung allein über Überlappung Zielmarker/Zielzone zum Auslösezeitpunkt. Keine Ballistik, kein Wind, keine realistischen Waffendaten.
Runde 1: großes festes Ziel. Runde 2: langsam horizontal pendelndes Ziel. Runde 3: drei feste Ziele nacheinander in beliebiger Reihenfolge. Unbegrenzte Versuche; getroffene Ziele bleiben markiert; keine Zeitwertung. Große Zielbereiche (mindestens ca. 64 CSS px auf iPad), Trefferzonen großzügig. Nach mehreren Fehlschüssen Option, Bewegung zu verlangsamen oder anzuhalten. Alternative Tap-Steuerung.
**Erfolg:** Eine Schriftrolle fällt vom letzten Ziel und entfaltet sich: „Einladung zum königlichen Maskenball – heute Abend im großen Saal.“ Einladung ins Inventar, Ballsaal zugänglich.
**Assets:** Waldlichtung, stilisierte Zielscheibe (intakt/getroffen), Einladung, dekoratives Armbrustmotiv optional.

### II3 – Das Geheimnis des Maskenballs
**Rahmen:** Sechs Gäste tragen Masken. Einer von ihnen ist Aschenbrödel, die Hüterin der zweiten Nuss. Sie möchte erkannt werden, ohne ihre Verkleidung offen preiszugeben. Niemand ist Täter; alle Aussagen über die Beobachtungen sind wahr. Die Aufgabe lautet, die unbekannte Person anhand zweier voneinander unabhängiger Merkmale eindeutig zu bestimmen. Das Rätsel ist eine eigenständige Geschichte, nicht Filmtrivia.

**Einführung (Ballmeister):**
> Willkommen zum königlichen Maskenball! Unter unseren sechs Gästen befindet sich die Hüterin der zweiten Nuss. Sie hat zwei Spuren hinterlassen. Findet heraus, was in der Garderobe und auf der winterlichen Terrasse geschah. Erst wenn ihr beide Spuren zusammenführt, könnt ihr ihre Identität beweisen.

**Gäste und Figurenbriefing:**
| ID | Name | Maske | Kleidung | Garderobenmarke | Terrasse |
|---|---|---|---|---|---|
| A | Baronin von Winterfeld | Fuchs | bordeauxrotes Samtkleid | Eiskristall | vor Glockenschlag |
| B | Graf von Tannberg | Hirsch | dunkelgrüner Rock | Tannenzweig | nach Glockenschlag |
| C | Madame Rosalie | Schwan | cremefarbenes Kleid | Eiskristall | nicht draußen |
| D | Fräulein Silbermond | Eule | silbrig-roséfarbenes Kleid | Eiskristall | nach Glockenschlag |
| E | Herr von Morgenstern | Rabe | nachtblauer Rock | Tannenzweig | vor Glockenschlag |
| F | Gräfin Goldhain | Schmetterling | goldockerfarbenes Kleid | Tannenzweig | nach Glockenschlag |

Alle tragen gut unterscheidbare Masken; Farben sind nur visuelle Orientierung, keine alleinige Informationsquelle. D ist Aschenbrödel. Weibliche oder männliche Rollen dürfen nicht als Ausschlusskriterium nötig sein; in diesem Spiel ist die Verkleidung frei gewählt.

**Gespräche:** Jede Figur hat zwei Fragen: „Was wisst ihr über die Garderobe?“ und „Was geschah auf der Terrasse?“. Die Aussagen werden wortgetreu mit Sprecher und Themenregister gespeichert. Kein automatischer Lösungshinweis.
| Gast | Garderobe | Terrasse |
|---|---|---|
| A | „Die Dame mit der Schwanenmaske und ich bekamen beide eine Marke mit Eiskristall.“ | „Der Rabe und ich kehrten noch vor dem Glockenschlag von der Terrasse zurück.“ |
| B | „Meine Marke zeigt einen Tannenzweig. Die des Raben übrigens auch.“ | „Nach dem Glockenschlag ging ich hinaus. Die Eule und der Schmetterling waren ebenfalls dort.“ |
| C | „Als ich meinen Mantel abgab, bekam die Eule dieselbe Marke wie ich.“ | „Ich blieb den ganzen Abend im Saal. Der Fuchs kam kurz vor dem Glockenschlag herein.“ |
| D | „Ich habe meine Garderobenmarke sicher verwahrt. Madame Rosalie hat sie gesehen.“ | „Ich erinnere mich an den Glockenschlag. Danach war die Luft draußen herrlich klar.“ |
| E | „Die Gräfin Goldhain erhielt eine Tannenzweigmarke, genau wie ich.“ | „Der Hirsch behauptete beim Abendessen, er sei vor dem Glockenschlag draußen gewesen. Das kann nicht stimmen: Bis zum Glockenschlag saß er neben mir im Saal.“ |
| F | „Der Fuchs zeigte mir stolz seinen Eiskristall. Meine eigene Marke trägt einen Tannenzweig.“ | „Als die Glocke verstummte, ging ich gemeinsam mit dem Hirsch auf die Terrasse. Dort begegnete uns die Eule.“ |

**Zwei zusätzliche untersuchbare Spuren:**
- Garderobenbuch (Hotspot am Rand des Saals): „Die Hüterin der zweiten Nuss hinterlegte einen Mantel unter einer Marke mit Eiskristall.“ Keine Namen.
- Terrassenbrief (Hotspot nahe Fenster/Terrassenzugang): „Die Hüterin trat erst nach dem Glockenschlag auf die Terrasse.“ Keine Namen.

**Widerspruch:** E berichtet eine frühere unzutreffende Behauptung des Hirsches. B bestätigt in seiner aktuellen Aussage ausdrücklich den späteren Besuch; dies ist eine harmlose Verwechslung und keine zweite geheime Identität. Die zeitliche Einordnung wird durch F unabhängig bestätigt. Die Spieler sollen Aussagen und Fundstücke abgleichen, nicht einfach den Gast wählen, dem ein Widerspruch zugeschrieben wird.

**Logik:** Eiskristall = A,C,D. Nach Glockenschlag = B,D,F. Schnittmenge = D. Beide Merkmale sind für die Lösung nötig. Die Beweise dürfen in beliebiger Reihenfolge ausgewählt werden.
**Beweisführung:** Gast wählen; zwei Beweiskarten einsetzen, je eine aus Kategorie Garderobe und Terrasse. Akzeptierte Kombinationen: Garderobenbuch + Terrassenbrief als Grundspuren, zusätzlich Zuordnung über mindestens je eine relevante Zeugenaussage (C Garderobe, B oder F Terrasse). Benutzeroberfläche zeigt je Kategorie die Grundspur und lässt eine Zeugenaussage auswählen; vier Informationsstücke insgesamt. Erst dann „Vermutung vortragen“. Bei falscher Person: „Prüft, ob beide Spuren wirklich zu derselben Person führen.“ Bei falschem Beleg gezielt auf betreffende Kategorie hinweisen, keine Antwort verraten.
**Hinweise:** 1. Sucht erst die beiden Spuren im Raum. 2. Wer besitzt einen Eiskristall? Wer war nach dem Glockenschlag draußen? 3. Eiskristall: Fuchs, Schwan, Eule. Terrasse: Hirsch, Eule, Schmetterling. Nur Eule passt zu beidem.
**Erfolg:** Fräulein Silbermond legt die Maske ab. „Ihr habt mich gefunden. Doch die zweite Nuss öffnet sich nicht allein durch kluges Kombinieren. Jetzt ist eure Fantasie gefragt.“ Freischaltung II4.
**Assets:** Sechs freigestellte Figuren, ein zusätzliches unmaskiertes Gesicht/Zustandsbild für D, Garderobenbuch, Terrassenbrief, sechs Masken-Icons, Ballmeister optional nur als Textdialog.

### II4 – Die Prüfung der Kreativität
**Spieltext:**
> Nicht jedes Schloss braucht einen Schlüssel. Manche öffnen sich nur durch Fantasie. Sucht in eurem Zuhause drei Gegenstände, die auf den ersten Blick überhaupt nichts miteinander zu tun haben. Erfindet daraus gemeinsam eine Weihnachtsgeschichte, in der alle drei eine entscheidende Rolle spielen. Erzählt sie dem Hüter dieses Abenteuers.

Drei digitale Würfel mit je sechs möglichen Vorgaben:
- Genre: Krimi, Märchen, Liebesgeschichte, Abenteuer, Komödie, Geistergeschichte.
- Hauptfigur: Weihnachtsmann, Königin, Hausmeister, sprechendes Rentier, vergesslicher Zauberer, übermotivierter Engel.
- Wendung: verschwundenes Geschenk, Verwechslung, Missverständnis, unerwarteter Besuch, geheimnisvoller Brief, plötzliches Weihnachtswunder.
Je Kategorie genau ein zufälliges Ergebnis; einmaliges freiwilliges Neuwürfeln pro Kategorie, gespeicherte Ergebnisse bleiben bei Neuladen erhalten. Keine Uhr. Beide sollen etwas zur Geschichte beitragen; Gastgeber entscheidet ohne formale Bewertung. Keine Aufnahmen, keine KI.
**Erfolg in der realen Welt:** Gastgeber überreicht zweiten Umschlag. Drucktext: „Die Fantasie hat ihren Zauber bewiesen. Euer Schlüssel zur Märchentruhe lautet 2412.“ Code als lokaler Standard, im Gastgebermodus konfigurierbar.

### II5 – Die Märchentruhe
Vierstelliger Code per Walzen oder großen Zifferntasten. Standard 2412; bei falscher Eingabe keine Sperre. Hinweise: Umschlag beim Gastgeber erhalten → Code auf Karte lesen → Gastgeberfreigabe. Öffnungsanimation mit warmem Licht, Siegel II aufnehmen, Rückkehr zur Weihnachtshalle. Dritte Nuss leuchtet.

## Kapitel III – Die Nacht der Geheimnisse
Noch auszuarbeiten: III1 Papierwerkstatt, III2 Weihnachtsorgel und Glockenspiel, III3 Sequencer, III4 vier asymmetrische Maschinenmodule mit synchronisiertem Handbuch.

## Finale
Choreografie und Abnahmekriterien folgen; Grundablauf im GAME-DESIGN.md.
