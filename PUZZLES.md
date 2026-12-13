# Rätselbuch – Das Geheimnis der drei Nüsse

Version 0.6 | 13.12.2026
Grundlage: GAME-DESIGN.md. Dieses Dokument wird kapitelweise ergänzt. Alle Kapitel und das Finale sind als implementierbare Entwürfe ausgearbeitet; Hörprüfung der MP3s, grafische Prüfung, Druckhandbuch und Gerätetests stehen noch aus. Gastgeberabhängige Angaben sind ausdrücklich konfigurierbar.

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

Die dritte Nuss öffnet das Winterdorf. Die Figuren bewegen sich per Antippen entlang begehbarer Wege. Papierwerkstatt zuerst zugänglich, Kirche nach Erhalt des Papierschlüssels, Maschinenhaus nach Abschluss der Kirche. Optional kurze Weganimation statt freier Bewegung, falls die technische Bestandsaufnahme dies empfiehlt. Keine zusätzlichen Pflichtaufgaben auf dem Dorfplatz.

### III1 – Die verzauberte Papierwerkstatt

**Ziel:** Ein tatsächlich interaktives digitales Stempel- und Papieratelier, inspiriert vom Kartenbasteln. Keine realen Bastelmaterialien, keine Vorbereitung im Haus. Zielzeit für alle drei Teilaufgaben zusammen ca. 7–10 Minuten, im Test zu überprüfen. Der freie Arbeitstisch der vorhandenen Illustration bleibt sichtbar; bei Bedarf öffnet sich eine große Nahansicht der Arbeitsfläche.

**Einführung:** Auf dem Tisch liegt ein Musterbuch neben einer verschlossenen Schatulle.
> Willkommen in meiner Papierwerkstatt! Ein wenig Farbe, ein paar ausgeschnittene Formen und eine gute Idee – mehr braucht es manchmal nicht, um etwas Besonderes zu erschaffen. Vollendet die drei Arbeiten in meinem Musterbuch. Dann soll euch der Schlüssel zur Kirche gehören.

**Gemeinsame Bedienung:**
- Stempel auswählen → auf ein Stempelkissen tippen → auf Papier positionieren → Stempelabdruck durch Antippen bestätigen; kurze Press-Animation, dezente Tintentextur. Ein Abdruck verbraucht keine Tinte.
- Drehung in 45-Grad-Schritten über zwei klar beschriftete Schaltflächen; platzierte Elemente können erneut ausgewählt, verschoben, gedreht und entfernt werden. Bei Tap-Steuerung: Element auswählen, Zielposition antippen.
- Rückgängig und Wiederholen; „Neu beginnen“ mit Bestätigung betrifft nur aktuelle Teilaufgabe.
- Motivfarben aus gemeinsamer SVG-Palette: Tannengrün #294D3D, Bordeaux #8C3945, Honiggold #D9AC63, Winterblau #557C9A; Creme #F4E6CB für Karton. Farbfelder mit Namen, nicht nur Farben.
- Arbeitsfläche und Musterbuch responsiv nebeneinander; kein physisches Bastelzubehör nötig. Vorlagen immer erneut sichtbar. Werkzeuge nicht per Hover verstecken.
- Alle Motivgeometrien als programmierbare Vektoren oder transparente Masken; Oberfläche darf gemalte Holzstempel zeigen, die tatsächlichen Abdrücke und Prüflogik bleiben datengetrieben.

#### III1a – Die Kunst des Stempelns: Der Weihnachtskranz

**Aufgabenstellung:**
> Der Kranz im Musterbuch ist aus einzelnen Abdrücken entstanden. Stempelt ihn nach. Achtet darauf, wie sich die Zweige, Beeren und der goldene Stern ergänzen.

**Material:** Vier Stempeltypen: gerichteter Tannenzweig, Dreiergruppe Beeren, achtzackiger Stern, Schneeflocke (Ablenkung / später freie Gestaltung). Vier Stempelkissen. Cremefarbener quadratischer Karton.

**Konkrete Vorlage:** Ein kleiner grüner Kranz mit vier Zweigabdrücken, vier roten Beerenabdrücken und einem goldenen Stern in der Mitte. Die Zielpositionen beziehen sich auf eine quadratische Arbeitsfläche mit Koordinaten 0–100; x nach rechts, y nach unten. Rotation im Uhrzeigersinn; Zweig-Grundmotiv horizontal mit Spitze nach rechts. Beerenmotiv drehsymmetrisch oder Rotation bei Prüfung ignorieren.

| Abdruck | x | y | Rotation | Farbe |
|---|---:|---:|---:|---|
| Zweig oben | 50 | 25 | 0° | Tannengrün |
| Zweig rechts | 75 | 50 | 90° | Tannengrün |
| Zweig unten | 50 | 75 | 180° | Tannengrün |
| Zweig links | 25 | 50 | 270° | Tannengrün |
| Beeren oben rechts | 68 | 32 | beliebig | Bordeaux |
| Beeren unten rechts | 68 | 68 | beliebig | Bordeaux |
| Beeren unten links | 32 | 68 | beliebig | Bordeaux |
| Beeren oben links | 32 | 32 | beliebig | Bordeaux |
| Stern | 50 | 50 | beliebig | Honiggold |

Zweig-Ausdehnung ca. 32 × 15 Einheiten, Beeren ca. 10 × 10, Stern ca. 20 × 20. Vorlage mit exakt denselben Vektoren wie Arbeitsfläche rendern; bei grafischer Überarbeitung Größen konsistent ändern. Vier Zweige überlappen sich leicht mit den Beeren. Reihenfolge frei; bei überlagernden Abdrücken Zweige unter Beeren darstellen (automatische Ebenen, keine versteckte Reihenfolgenprüfung). Keine millimetergenaue Kopie erforderlich.

**Prüfung:** Für jedes Sollmotiv genau einen passenden tatsächlichen Abdruck gleichen Typs und gleicher Farbe innerhalb Distanz 8 (euklidisch) finden; gerichtete Zweige maximal 15° Abweichung zur Sollrotation. Beeren und Stern ohne Rotationsprüfung. Alle neun müssen zugeordnet sein, kein zusätzlicher Abdruck. Eindeutige Zuordnung per Matching, nicht derselbe Ist-Abdruck für zwei Sollpositionen. Beim Platzieren optional sanftes Einrasten nahe einem neutralen 5er-Raster, nicht direkt auf die richtige Lösung. Bei Abgabe Anzahl korrekt zugeordneter Abdrücke nennen; Motiv, Farbe oder Ausrichtung erst im zweiten Hinweis erläutern.

**Hinweise:**
1. „Beginnt mit den vier grünen Zweigen. Sie bilden den Rahmen für alles Weitere.“
2. „Die Zweige verlaufen im Uhrzeigersinn; die roten Beeren liegen an den vier Übergängen, der goldene Stern in der Mitte.“ Optional transparente Platzierungshilfe zuschalten.
3. Vorlage als schwach sichtbare Schablone auf Arbeitsfläche legen und korrektes Einrasten ermöglichen.

**Erfolg:** Tinte trocknet sichtbar; Kranz leuchtet einmal sanft auf. Erste Seite im Musterbuch erhält ein goldfarbenes Stempelsiegel. Zweite Aufgabe öffnet sich. Dieses Stempelsiegel ist nur ein Kapitel-Fortschrittszeichen, nicht eines der drei Hauptsiegel.

#### III1b – Die Kunst des Stanzens: Das Geheimnis der Papierlagen

**Aufgabenstellung:**
> Zwei gestanzte Papierlagen verbergen gemeinsam ein Zeichen. Legt sie so aufeinander, dass das verborgene Motiv zum Vorschein kommt.

**Konzept:** Kein gewöhnliches Tangram. Zwei echte digitale Papierschablonen mit Fenstern werden über einen goldfarbenen Grundkarton gelegt. Nur dort, wo beide Aussparungen übereinstimmen, ist Gold sichtbar. Die Spieler können beide Papierlagen jederzeit anheben, drehen und über die andere legen.

**Konkrete Geometrie:** Ein quadratisches 5×5-Raster, Zeilen/Spalten je 1–5. Raster ist eine dezente Orientierungshilfe im Bastelbuch, keine sichtbare Zahlenmatrix auf der fertigen Karte. Beide Schablonen haben identische quadratische Außenmaße; sie werden durch Antippen oder Ziehen auf die Arbeitsfläche gelegt und rasten zentriert ein. Drehung hier in 90°-Schritten. Jede Rasterzelle ist entweder eine Aussparung (1) oder Papier (0). Kanten der Aussparungen leicht abrunden; geometrische Masken exakt aus den Daten erzeugen.
- Goldener Grundkarton bleibt fest.
- Rote Schablone A, Ausgangsrotation 0°: 01110 / 11011 / 01110 / 00100 / 00111
- Grüne Schablone B, Ausgangsrotation 0°: 10100 / 11111 / 10111 / 11110 / 10101
- Gesuchtes Goldmotiv (Schlüssel mit rundlichem Kopf, Schaft und Bart): 01110 / 01010 / 01110 / 00100 / 00110.
- Sollzustand: A bei 0°, B bei 90° im Uhrzeigersinn. A wird im Musterbuch bereits ausgerichtet gezeigt und nach dem Auflegen fixiert; nur B muss gedreht werden. Spieler können A anheben/zurücklegen, aber nicht drehen. In dieser Aufgabe keine freien Translationen nach Einrasten.
- Sollmotiv als kleine goldene Zeichnung neben dem Arbeitsplatz zeigen (keine Lösungsausrichtung anzeigen). Beide Masken müssen tatsächlich aufgelegt sein. Prüfe sichtbar gewordene Goldzellen durch logisches AND, nicht bloß eine gespeicherte Drehzahl. Nur Sollmotiv vollständig korrekt.

**Interaktion:** Spieler legen zuerst rote und grüne Papierlage auf. Beim Drehen der oberen Lage verändert sich die sichtbare Goldform unmittelbar. „Muster prüfen“ erst bei beiden aufgelegten Lagen. Papierkante und Schatten erzeugen glaubwürdige Schichtung; Aussparungen müssen transparent sein. Gold leuchtet durch die Öffnungen, nicht durch undurchsichtige Flächen.
**Hinweise:** 1. „Gold kann nur dort durchscheinen, wo beide Papierlagen eine Öffnung haben.“ 2. „Die rote Lage ist bereits richtig ausgerichtet. Dreht die grüne Lage.“ 3. „Dreht die grüne Lage aus ihrer Ausgangsposition einmal im Uhrzeigersinn.“
**Erfolg:** Der goldene Schlüssel glitzert kurz, zweite Buchseite wird versiegelt. Dies ist ein Motiv, noch kein Inventarschlüssel. Dritte Aufgabe öffnet sich.

#### III1c – Die Kunst der Gestaltung: Eure Weihnachtskarte

**Aufgabenstellung:**
> Nun seid ihr selbst die Künstler. Gestaltet gemeinsam eine Weihnachtskarte, die euch beiden gefällt. Verwendet mindestens drei verschiedene Stempelmotive, zwei Stempelfarben und ein ausgestanztes Papiermotiv. Alles Weitere entscheidet ihr selbst.

**Freie Gestaltung:** Kein Muster und keine Bewertung der Schönheit. Gemeinsame Stempelwerkzeuge wiederverwenden. Zusätzliche Motive: Tannenbaum, Herz, kleines Rentier, Geschenk. Papier-Stanzmotive: Stern, Tannenbaum, Herz, Schneeflocke, Rahmen. Drei Kartonfarben (Creme, Bordeaux, Grün), zwei Schleifen (rot/gold) und optional drei kurze auswählbare Schriftzüge („Frohe Weihnachten“, „Ein Fest für zwei“, „Weihnachtszauber“), als gerenderter Text, keine Rastergrafik. Elemente lassen sich verschieben, drehen, löschen, nach vorne/hinten setzen; Größenänderung über drei feste Größen. Keine zusätzliche freie Texteingabe nötig.

**Prüfung:** Anzahl unterschiedlicher vorhandener Stempeltypen ≥3, Anzahl unterschiedlicher tatsächlich verwendeter Stempelfarben ≥2, mindestens ein vorhandenes Stanzmotiv. Nur Elemente innerhalb des Kartenbereichs zählen; gelöschte Elemente zählen nicht. Kartonfarbe und Schleifen zählen nicht als Stempelfarbe. Überlappungen zulässig. Keine Motivposition oder Farbwahl vorgeschrieben. Dezente Aufgabencheckliste aktualisiert sich live, kein Punktestand. „Karte vollenden“ wird erst aktiv, wenn Bedingungen erfüllt; vorher verständlicher Hinweis auf fehlende Elemente.
**Kooperation:** Textimpuls „Eine Person beginnt mit dem Hintergrund und den ersten Motiven. Die andere ergänzt die Karte. Entscheidet zusammen, wann sie fertig ist.“ Kein erzwungener Rollenwechsel oder starre Zugfolge.
**Hinweise:** 1. „Ihr dürft alles frei gestalten – drei verschiedene Stempel sind bereits genug.“ 2. „Denkt an zwei Tintenfarben und ein ausgestanztes Motiv.“ 3. Fehlende Mindestbedingungen konkret anzeigen; Gastgeber kann bei technischen Problemen freigeben.

**Abschlussanimation:** Nach „Karte vollenden“ Bedienelemente ausblenden; Karte hebt sich leicht vom Tisch, goldene Partikel folgen der Kante, Karte faltet sich über eine stilisierte CSS-Animation, ein Wachssiegel erscheint. Schatulle öffnet sich und enthüllt einen separaten Papierschlüssel mit Messingglanz. Schlüssel aufnehmen → Kirche im Dorf zugänglich. Karte als lokales JSON speichern und im Notizbuch wieder betrachtbar machen. PNG-Export nur optional nach Fertigstellung des Kernspiels; keine Uploads oder externen Dienste.

#### III1 – Asset- und Abnahmeliste
- Vorhandener Hintergrund referenz-papierwerkstatt: wiederverwenden, große freie Arbeitsfläche; kein Neurender erforderlich.
- Wiederverwendbare transparente Werkzeuge: Holzstempel-Griff, geöffnetes Stempelkissen, Papierbogen, Schere/Stanze als Dekoration, Musterbuch, Schatulle, Wachssiegel, Papierschlüssel. Stempel-/Stanzmotive als SVG aus zentralem Katalog. Keine fertig eingebrannten Lösungsbilder generieren.
- Vordergrundperspektive der Geräte an vorhandene Werkstatt anpassen. Masken der zweiten Aufgabe ausschließlich programmatisch erzeugen; keine generierten Rasterbilder für logische Aussparungen verwenden.
- Test: korrekt gestempelter Kranz löst aus; falsche Farbe, falscher Zweigwinkel, fehlender oder zusätzlicher Abdruck werden erkannt. Bei großzügiger Toleranz ist eine korrekte Lösung auf iPad möglich.
- Test: alle vier B-Rotationen prüfen; exakt eine ergibt das Sollmotiv. Nach Anheben einer Lage darf keine Lösung freigegeben werden.
- Test: freie Karte akzeptiert beliebige kreative Gestaltung mit den drei Mindestbedingungen; Löschen eines erforderlichen Elements deaktiviert Abschluss wieder.
- Test: Touch ohne Drag möglich; Rückgängig, Neuladen und Hinweisfunktion funktionieren in jeder Teilaufgabe; Wiederaufnahme verliert keine Karte. Schlüssel nur einmal vergeben; Rückkehr zur Werkstatt erlaubt Betrachten der Karte.

### III2 – Die verstummte Kirche
Zielzeit 10–15 Minuten, vorläufig. Papierschlüssel öffnet die Kirche. Auf der Orgel liegt ein Brief:
> Seit vielen Jahren erklingen in dieser Kirche am Weihnachtsabend vertraute Melodien. Doch in dieser Nacht sind die Noten durcheinandergeraten und selbst die Glocken haben ihre Melodie vergessen. Gebt der Kirche ihre Musik zurück. Dann wird sich euch der weitere Weg offenbaren.

#### III2a – Die vertrauten Weihnachtsweisen
Fünf Notenblätter mit Symbolen und verdeckten Ziffern. Antippen spielt die jeweilige instrumentale HymnKey-Aufnahme. Fünf Titel aus gemeinsamer Auswahl eindeutig zuordnen und gemeinsam prüfen. Bei Fehler Anzahl richtiger Zuordnungen nennen. Kein Zeitlimit.

| Symbol | Lied | Ziffer |
|---|---|---|
| Mond | Stille Nacht, heilige Nacht | 4 |
| Glocke | O du fröhliche | 7 |
| Krone | Ihr Kinderlein, kommet | 2 |
| Rose | Leise rieselt der Schnee | 9 |
| Tor | Alle Jahre wieder | 5 |

Nach Erfolg Ziffern aufdecken und im Journal speichern. Die symbolischen Zuordnungen sind reine Rätselmarkierungen, keine inhaltlichen Liedhinweise.

#### III2a.2 – Das musikalische Memory
Zehn verdeckte Karten, fünf Melodiekarten und fünf Titelkarten, Typ durch ein kleines Symbol erkennbar. Je eine Karte jedes Typs aufdecken; Melodie spielt bei Antippen, Titel wird sichtbar. Richtige Paare bleiben aufgedeckt; falsche nach bewusster Bestätigung wieder verdecken. Wiederholung der aktuellen Aufnahme möglich. Keine Zeitwertung, keine Strafe. Kartenreihenfolge einmal mischen und mit gefundenen Paaren speichern. Die fünf Paare:
- Süßer die Glocken nie klingen — suesser-die-glocken.mp3
- Vom Himmel hoch, da komm ich her — vom-himmel-hoch.mp3
- Macht hoch die Tür — macht-hoch-die-tuer.mp3
- Es ist ein Ros entsprungen — es-ist-ein-ros-entsprungen.mp3
- Maria durch ein Dornwald ging — maria-durch-ein-dornwald.mp3

Nach fünf Paaren wird die geschnitzte Symbolleiste untersuchbar: Tor – Krone – Rose – Mond – Glocke. Sie bestimmt die Reihenfolge der fünf Ziffern aus der ersten Aufgabe. Turmschloss **52947**; erst nach beiden Musikaufgaben prüfbar. Erfolg öffnet das Glockenspiel III2b. Keine Sperre bei falschem Code. Hinweise: Symbole im Journal → Leiste lesen → Code nennen.

**Audiovertrag:** Alle zehn Original-MP3s aus assets/audio/christmas/ gemäß AUDIO-SOURCES.md verwenden. Erste fünf: stille-nacht.mp3, o-du-froehliche.mp3, ihr-kinderlein-kommet.mp3, leise-rieselt-der-schnee.mp3, alle-jahre-wieder.mp3. Projektspezifische Genehmigung des HymnKey-Teams für bis zu zehn Aufnahmen ausschließlich in diesem nicht kommerziellen Escape-Spiel wurde vom Projektinhaber mitgeteilt; keine allgemeine freie Lizenz. Keine weiteren HymnKey-Aufnahmen verwenden. Quellenhinweis im Abspann: „Musikalische Begleitung: HymnKey – mit freundlicher Genehmigung, hymnkey.com“. Die MP3s enthalten ein Vorspiel. Pro Datei nach Hörprüfung einen geeigneten Startpunkt und ca. 15–25 Sekunden Hörprobe konfigurieren, vollständige Wiedergabe optional; falls kein geprüfter Startpunkt vorliegt, ab Dateianfang abspielen und längere Wiedergabe erlauben. Originaldateien unverändert lassen. Nur eine Aufnahme gleichzeitig, Wiedergabe ausschließlich nach Nutzeraktion; Stop beim Szenenwechsel, Tab-Verlust und Neustart. Keine Hintergrundmusik während Hörproben. Fehlerhafte/fehlende Dateien klar melden und alternative Textindizien anbieten. Stummmodus: pro Lied ein eindeutiger textlicher Hinweis ohne eingeblendeten Titel, bei Bedarf Lösungshilfe; auch Memory vollständig ohne Audio abschließbar. Keine automatische Anzeige des MP3-Dateinamens als Lösung. Audiozustand nicht persistieren, Zuordnungen und Kartenfortschritt schon.

**Abnahme:** zehn unterschiedliche Pfade, keine Dubletten, alle Titel genau einmal, fünf eindeutige Paare, korrekte Freigabereihenfolge, Reload mitten im Memory, Abbruch und Wiederholung der Wiedergabe, fehlende Datei und Stummmodus, 52947 einzige akzeptierte Reihenfolge; Hörprüfung und realer Safari-Test vor Geschenkabend.

#### III2b – Die vergessenen Glocken
Fünf unterschiedlich große Glocken, sichtbar geordnet von tief nach hoch (links nach rechts): C4 Stern, D4 Tanne, E4 Herz, G4 Schneeflocke, A4 Kerze. Jeweils eindeutiges Symbol; Glocken schwingen und leuchten beim Anschlagen.
- Runde 1: C4 E4 G4.
- Runde 2: G4 E4 C4 D4 G4.
- Runde 3: E4 G4 A4 G4 E4 D4 C4.
Vorspielen per Taste, ca. 650 ms Abstand je Ton; Glocke gleichzeitig hervorheben. Während Vorspielen keine Eingabe. Danach Töne durch Antippen nachspielen. Bei Abweichung freundlich Runde neu anbieten, keine bereits abgeschlossene Runde verlieren. Wiederholen unbegrenzt. Hilfen: langsamere Wiedergabe (1000 ms Abstand) → sichtbare Symbolfolge → geführtes Nachspielen. Stummmodus vollständig visuell möglich. Aktuelle Runde und abgeschlossene Runden speichern, keine laufenden Timer. Echo-Logik aus bonus-echo.js nach REUSE.md adaptieren, explizite Folgen statt alter Präfixlogik.
**Erfolg:** Alle Glocken schwingen; dezenter Lichtschein auf Kirchenfenstern; kurze selbst erzeugte festliche Tonfolge. Schlüssel zum Maschinenhaus erscheint, beim Aufnehmen wird dessen Eingang im Dorf erleuchtet. Keine zusätzliche Türprüfung. Audio stoppen beim Verlassen, bei Tab-Wechsel und bei Neustart.
**Assets:** Kirchenhintergrund, Orgel-Nahansicht optional (programmatische Notenblätter genügen), Pergament, fünf Symbol-Icons als SVG, fünf Glocken aus einem skalierbaren Motiv, geschnitzte Leiste mit programmatisch gesetzten Symbolen, Schlüssel. Keine fest eingebrannten Codes.
**Tests:** Alle Zuordnungen und Memory-Paare eindeutig, 52947 einzige akzeptierte Reihenfolge; Wiedergabe und Eingaben unabhängig von Lautstärke; alle drei Glockenfolgen einschließlich Wiederholungen korrekt; Fehler und Reload verlieren keine abgeschlossenen Runden; tatsächlicher Safari-Audiotest noch erforderlich.

### III3 – Elektronischer Musiksequencer: Die Mensch-Maschine erwacht
Im Maschinenhaus liegt ein Zettel:
> Die Glocken haben ihren Klang wiedergefunden. Doch meine Maschine hat ihren Rhythmus verloren. Hört euch die alte Aufnahme an und bringt die vier Stimmen wieder in Einklang.

Originale elektronische Mini-Komposition, keine Kraftwerk-Melodie nachbilden. Retro-Pult mit acht Schritten, vier Spuren und leuchtender Laufanzeige. Ein Durchlauf dauert vier Sekunden (500 ms je Schritt), zwei Durchläufe pro Hörprobe. Spuren: Bass (C2, kurzer weicher Sägezahn/Tiefpass), Schlagzeug (synthetische kurze Kick), Synth (E4, kurzer heller Puls), Glockenspiel (G5, kurzer metallischer Klang). Klänge deutlich unterscheidbar, keine Fremdaufnahmen. Start/Stop, Referenz anhören, eigenen Rhythmus anhören, Spur solo abhören. Referenz zeigt nur laufenden Schritt und aktuell gewählte Spur, nicht die Zielschalter. Bei visueller Hilfe darf der aktive Referenzschritt der Solo-Spur aufleuchten.

| Spur | Zielschritte (1–8) | Bereits fest aktiv | Fehlende Schalter |
|---|---|---|---|
| Bass | 1, 5 | 1 | 5 |
| Schlagzeug | 3, 7 | 7 | 3 |
| Synth | 1, 4, 6 | 1 | 4, 6 |
| Glockenspiel | 2, 8 | 2 | 8 |

Startmatrix enthält ausschließlich die fest aktiven Schalter. Diese sind optisch als reparierte Kontakte markiert und nicht veränderbar. Alle übrigen Felder schaltbar. Eigene Wiedergabe basiert tatsächlich auf aktueller Matrix. Zielprüfung vergleicht alle 32 Felder exakt; keine zusätzlichen Schalter zulässig. Keine Zeitwertung, kein Limit. Bei falscher Abgabe Anzahl korrekter Spuren anzeigen, keine Lösung automatisch einblenden. Hinweise: jede Spur solo vergleichen → Schrittanzeigen mitzählen / visuelle Referenzhilfe → fehlende Schalter der Reihe nach anzeigen. Bedienung bei stummem Gerät über visuelle Referenzhilfe möglich. Schalterstand speichern; Audio und Cursor nicht persistieren. Scheduling über gemeinsamen Audio-Dienst; Wiedergabe bei Szenenwechsel/Tab-Verlust stoppen, niemals mehrere Loops parallel laufen lassen.
**Erfolg:** Pult spielt die vollständige selbst komponierte Sequenz, ein kleiner Modellzug fährt dekorativ an, vier rote Kontrolllampen leuchten auf. Ein Schild erscheint: „BEDIENUNG NUR ZU ZWEIT“. Das große Kooperationsrätsel III4 wird zugänglich. Kein Siegel vor Abschluss von III4.
**Assets:** vorhandener Maschinenhaus-Hintergrund, optional freigestellter Modellzug, Pult und Schalter als SVG/CSS, vier klar beschriftete Spuren. Kraftwerk-Anspielungen über Gestaltung und Namen der Module, keine Logos/Albumcover/Originalaufnahmen.
**Tests:** Zielmatrix korrekt, jeder einzelne falsche Schalter verhindert Erfolg; Solo und Referenz verändern Nutzermatrix nicht; Audio-Stop, Pause, Reload, Stummmodus, einmalige Freischaltung.

### III4 – Die Mensch-Maschine
Regelversion MM-1.0. Vier Module, festgelegte Startkonfigurationen, ohne Countdown oder Strafe. Eine Person bedient das iPad, die andere liest ausschließlich das ausgedruckte Handbuch. Nach Modul 2 Rollenwechsel. Die App zeigt nur Maschinenzustand, Eingaben und Feedback, das Handbuch nur allgemeine Regeln. Keine Musterlösung im Spielerhandbuch. Gastgeber hat separate Lösungen. Bei Fehler bleibt das Modul unverändert oder die Eingabefolge wird geleert; bereits gelöste Module bleiben gelöst. Kein zufälliges Neuwürfeln. Jedes Modul einzeln speichern. Hinweise auf Wunsch, zunächst nur auf den passenden Handbuchabschnitt verweisen.

**Einführung:** „Die Musikmaschine ist wieder erwacht. Doch ihre vier Sicherungen lassen sich nur gemeinsam entriegeln. Eine Person übernimmt die Steuerung, die andere das Handbuch. Beschreibt euch, was ihr seht. Nach zwei Sicherungen tauscht ihr die Rollen.“

#### III4a – Kabelsalat (virtuelles Spielpult)
Sechs horizontale grafische Verbindungen, von oben nach unten nummeriert. Farben zusätzlich als Text und Muster kennzeichnen. Statuszeichen sichtbar: Stern. Startfarben: Rot, Blau, Gelb, Rot, Weiß, Blau.
Handbuchregeln, in dieser Priorität (erste zutreffende Regel anwenden):
1. Wenn die Anzeige eine Kerze zeigt und ein weißes Kabel vorhanden ist: erstes weißes Kabel.
2. Wenn genau zwei rote Kabel vorhanden sind und das Statuszeichen ein Stern ist: zweites rotes Kabel.
3. Wenn kein gelbes Kabel vorhanden ist: letztes blaues Kabel, falls vorhanden.
4. Sonst: letztes Kabel.
Lösung: Kabel 4. Spieler tippt Kabel an, bestätigt „Verbindung trennen“. Bei korrekter Auswahl ziehen sich grafische Enden zurück, Kontrolllampe grün. Falsche Auswahl verändert keine Verbindung. Hinweis 1: Reihenfolge der Regeln beachten. Hinweis 2: Statuszeichen und Anzahl roter Kabel melden. Hinweis 3: Kabel 4.
Keine Darstellung realer Elektrik oder realer Geräte; rein fiktionale Schaltgrafik.

#### III4b – Geheime Zeichen
Vier Tasten in 2×2-Anordnung. Start: oben links Vogel (seitliches stilisiertes Profil), oben rechts Spirale (einfacher eingerollter Strich), unten links Mond mit Punkt (Sichel und ein Punkt innen), unten rechts Gabelstern (dreizackiges Zeichen mit kleinem Kreis am mittleren Zackenende). Die Formen werden als eigenständige SVG-Pfade definiert und identisch im Handbuch abgebildet. Keine sichtbaren Namen auf den Tasten; barrierearme Beschreibungen über Hilfe verfügbar.
Handbuch zeigt fünf Reihen mit je sechs Zeichen. Reihenfolge links nach rechts ist Eingabereihenfolge; nur Zeichen drücken, die tatsächlich auf dem Pult erscheinen. Genau eine Reihe enthält alle vier.
- Reihe A: Spirale – Anker – Vogel – Mond mit Punkt – Sanduhr – Welle
- Reihe B: Gabelstern – Welle – Mond mit Punkt – Vogel – Anker – Spirale
- Reihe C: Mond mit Punkt – Gabelstern – Sanduhr – Spirale – Schlüssel – Welle
- Reihe D: Vogel – Anker – Gabelstern – Spirale – Sanduhr – Schlüssel
- Reihe E: Schlüssel – Mond mit Punkt – Welle – Vogel – Sanduhr – Anker
Lösung: Reihe B → Gabelstern, Mond mit Punkt, Vogel, Spirale (unten rechts, unten links, oben links, oben rechts). Vier Tasten in Folge drücken, dann prüfen; falsche Folge leeren, keine Teilkorrektheit verraten. Hinweise: alle vier Formen beschreiben → nur eine Reihe enthält alle vier → konkrete Reihenfolge. Nach Erfolg Rollenwechsel mit expliziter Bestätigung, Handbuch übergeben.

#### III4c – Stempelcode
Pult zeigt drei asymmetrische Motive auf drei Karten, jeweils mit Nordpfeil oben als Orientierung. Jedes Motiv hat ein festes Grundsymbol (SVG): Wimpel (senkrechter Stiel links, Dreieck nach rechts oben), Zweig (diagonaler Stiel von links unten nach rechts oben, zwei kurze Äste ausschließlich links oben), Schlüssel (runder Kopf links, Schaft rechts, ein Zahn nach unten). Spiegelung immer zuerst horizontal im lokalen Koordinatensystem, danach Drehung im Uhrzeigersinn um Kartenmitte. Keine sichtbare Angabe zu Spiegelung/Drehung auf dem Pult. Handbuch zeigt je Motiv die Grundform und alle acht Zustände (vier Drehungen, jeweils normal/gespiegelt) mit Ziffern. Dieselbe SVG-Definition und Transformationslogik für App und Druck verwenden. Formen vor Druck visuell auf Unterscheidbarkeit prüfen.
Handbuch-Zifferntabelle (Spalten: 0°, 90°, 180°, 270°):
- Wimpel normal 2,7,4,9; gespiegelt 6,1,8,3.
- Zweig normal 5,0,9,2; gespiegelt 3,8,1,7.
- Schlüssel normal 4,6,0,8; gespiegelt 9,2,5,1.
Startkarten links nach rechts: Wimpel gespiegelt 90°, Zweig normal 270°, Schlüssel gespiegelt 180°. Spieler am Pult beschreibt jeweilige Ausrichtung, Handbuchperson vergleicht mit Abbildungen. Handbuchregel: Ziffern von links nach rechts eingeben. Lösung **125**. Eingabe per drei Ziffernwalzen, keine Sperre. Hinweise: Nordpfeil beachten → erst Spiegelung, dann Drehung anhand Abbildungen bestimmen → Code. Alle acht Zustände pro Motiv müssen grafisch eindeutig sein; falls Zweig symmetrisch erscheint, asymmetrische zusätzliche Knospe ergänzen und gemeinsam im Druck und Pult aktualisieren.

#### III4d – Elektronisches Gedächtnis
Pult zeigt eine Statusanzeige „MOND“, vier Tasten mit eindeutig beschrifteten Farben und Symbolen: Rot/Kreis, Grün/Dreieck, Blau/Quadrat, Gold/Stern. Eine vierteilige audiovisuelle Folge kann wiederholt abgespielt werden. Startfolge: Blau/Quadrat – Rot/Kreis – Gold/Stern – Grün/Dreieck. Jede Taste hat einen eigenen synthetischen Ton; Farbe und Symbol leuchten synchron. Handbuchperson sieht die Folge nicht.
Handbuch enthält drei Übersetzungstabellen, je nach Statuszeichen:
| Gezeigtes Zeichen | STERN | MOND | KERZE |
| Kreis | Quadrat | Stern | Dreieck |
| Dreieck | Kreis | Quadrat | Stern |
| Quadrat | Stern | Dreieck | Kreis |
| Stern | Dreieck | Kreis | Quadrat |
Regel: Folge in der gehörten/gesehenen Reihenfolge übersetzen, nicht umkehren. Spieler beschreibt Status und Zeichenfolge; Handbuchperson übersetzt. Lösung: Dreieck – Stern – Kreis – Quadrat (Grün, Gold, Rot, Blau). Während Wiedergabe keine Eingabe. Eingabe von vier Symbolen, danach prüfen; Fehler leert nur Eingabefolge. Unbegrenzte Wiederholungen, langsame Wiedergabe als Hilfe. Visuell vollständig ohne Audio lösbar. Hinweise: richtige Statusspalte → Zeichen einzeln übersetzen → konkrete Folge.

#### III4e – Gemeinsame Aktivierung
Nach vier grünen Kontrolllampen erscheint „ZWEI MENSCHEN ERFORDERLICH“. Zwei große Handflächen links und rechts. Beide gleichzeitig 3 Sekunden berühren; unterschiedliche Pointer-IDs zählen, pointercancel/Loslassen setzt den kurzen Fortschritt zurück. Keine biometrischen Daten oder Kamera. Alternative „Gemeinsam bestätigen“ mit zwei nacheinander antippbaren Bestätigungen nach Hinweis, falls Multi-Touch nicht funktioniert. Danach gemeinsame Startanimation: goldene Lichtlinien verbinden die Flächen, Anzeigen pulsieren im Takt der Sequenz aus III3, Modellzug fährt, Schublade öffnet sich. Drittes Siegel einmalig vergeben; Rückkehr zur Weihnachtshalle und Finale freischalten. Speicher vor Animation aktualisieren; erneutes Laden ermöglicht Abholung bzw. bereits erfolgte Vergabe ohne Duplikat.

**Handbuch:** Druckfassung mit Deckblatt und vier Modulseiten, Regelversion MM-1.0 deutlich sichtbar; Symbolreihen, Transformationsbilder und Tabellen aus denselben zentralen Daten wie App erzeugen. Gastgeber-Lösung separat. Keine festen Startkonfigurationen oder Lösungen im Spielerhandbuch. App und Handbuch bei Änderungen gemeinsam versionieren. Druckbarkeit in Graustufen sicherstellen; Form- und Farbnamen als redundante Information. Keine externen Fonts oder Ressourcen.
**Abnahme:** Kabelregeln in Prioritätsreihenfolge auswerten, feste Konfiguration ergibt 4; Symbolreihen auf eindeutige Enthaltenseinsprüfung testen; Stempelcode aus Tabellen ergibt 125 und Transformationen visuell prüfen; Übersetzung ergibt Grün–Gold–Rot–Blau. Falsche Eingaben dürfen keine Freigabe auslösen. Rollenwechsel, Neuladen zwischen Modulen, Multi-Touch-Abbruch und Alternative testen. Einen echten Probedurchlauf mit zwei Personen und gedrucktem Handbuch durchführen; insbesondere prüfen, ob Beschreibungen der Zeichen ausreichen und keine Lösung direkt im Handbuch sichtbar ist.

## Finale – Drei Nüsse. Drei Siegel. Drei Bilder.
Alle drei Siegel müssen verdient sein. Rückkehr zur Halle; jedes Siegel separat aus Inventar in eine passende Vertiefung einsetzen (Drag oder Tap). Kein erneutes Verdienen. Nach dem dritten Einsatz erscheint „Kiste öffnen“; erst bewusstes Antippen startet Finale. Animationsentwurf: 0–2 s Siegel leuchten nacheinander, 2–4 s goldene Linien und Verriegelungen, 4–6 s Licht fokussiert auf Kiste und Deckel öffnet sich, 6–9 s drei verhüllte Rahmen erscheinen, 9–12 s Tücher gleiten herunter, 12–15 s drei Textzeilen nacheinander: „Drei Nüsse.“ „Drei Siegel.“ „Drei Bilder.“ Anschließend persönliche Nachricht und Gutschein gemäß GAME-DESIGN.md, dauerhaft abrufbar. Zeiten sind Richtwerte, keine Wartepflicht; Überspringen jederzeit möglich. Keine fremde Musik, nur optional eigene kurze festliche Klangfolge. Reduzierte Bewegung: statische Zustände mit sanften Übergängen. Abschluss vor visueller Sequenz speichern; nach Reload Gutschein und Wiederholung anbieten. Kein Budget oder konkretes Bildmotiv vorgeben. Asset-Layer mit Codex abstimmen: Korpus/Deckel, Siegel, Rahmen, Tücher, Licht. Finale auf tatsächlichem iPad testen.
