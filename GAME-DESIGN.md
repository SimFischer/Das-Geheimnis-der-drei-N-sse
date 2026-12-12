# Das Geheimnis der drei Nüsse
*Ein Weihnachtsabenteuer für zwei*

**Version:** 0.1 – abgestimmtes Konzept, Detailrätsel noch auszuarbeiten (12.12.2026)

## 1. Vision
Ein persönliches, kooperatives Point-and-Click-Escape-Adventure für zwei Erwachsene am Weihnachtsabend. Drei magische Haselnüsse öffnen drei Kapitel; jedes Kapitel liefert ein goldenes Siegel. Erst alle drei Siegel öffnen die zentrale Weihnachtskiste und enthüllen das Geschenk: ein dreiteiliges Wandbild nach eigener Wahl. Das gemeinsame Erlebnis ist Teil des Geschenks.

Ziel: 45–60 Minuten ohne Zeitdruck (Planungswert, nach Testlauf anpassen). Ein iPad im Querformat, Safari, deutsche Sprache. Wechsel aus Entdecken, Logik, Geschicklichkeit, Kreativität, Musik, realer Spurensuche und Kommunikation. Keine Punkte, keine schulische Quizoptik, keine Strafen. Beide sollen unabhängig von Spielerfahrung beitragen können.

## 2. Spielschleife und Dramaturgie
Raum erkunden → Gegenstände untersuchen → Hinweise sammeln → Rätsel lösen → Gegenstand oder Zugang freischalten → Kapitel-Siegel erhalten → zur Halle zurückkehren. Die drei Kapitel werden nacheinander freigeschaltet. Innerhalb eines Raumes dürfen Gegenstände frei untersucht werden. Keine bloße Abfolge von Quizdialogen. Fortschritt wird durch sichtbare Veränderungen der Welt vermittelt. Inventar und Notizbuch bewahren relevante Hinweise; gelöste Rätsel bleiben gelöst.

## 3. Prolog – Die geheimnisvolle Weihnachtskiste
Verschneites Herrenhaus mit warm erleuchteten Fenstern; dezenter Schneefall. Eingang antippen → Weihnachtshalle mit Kamin, Baum, Tisch, Kiste mit drei Siegelvertiefungen, drei Haselnüssen und Brief.

Entwurf des Briefs:
> Liebe Mama, lieber Papa, in alten Märchen heißt es, dass drei Haselnüsse genügen, um das Schicksal zu verändern. Ganz so einfach möchte ich es euch dieses Weihnachten allerdings nicht machen. Vor euch liegt eine Kiste, die ein besonderes Geheimnis birgt. Drei Nüsse weisen euch den Weg. Wissen allein wird euch nicht ans Ziel bringen: Ihr braucht Einfallsreichtum, ein gutes Auge, gegenseitiges Vertrauen und vielleicht ein wenig Weihnachtsmagie. Manche Hinweise findet ihr hier. Andere befinden sich näher, als ihr denkt. Viel Erfolg! Euer Simon

Erste Nuss leuchtet, öffnet sich beim Antippen animiert und enthüllt einen Schlüssel für das Arbeitszimmer. Die Halle bleibt zentraler Hub.

## 4. Kapitel I – Das Geheimnis des Schatzmeisters
Historisches Arbeitszimmer mit Messing, dunklem Holz, Schreibtisch, Schublade, Bilderrahmen, Waage und Tresor.

| ID | Station | Interaktion | Ergebnis |
|---|---|---|---|
| I1 | Verdächtige Münzen | Neun Münzen, eine leichter; zwei Wägungen auf interaktiver Balkenwaage; Drag-and-drop oder Antippen | Falsche Münze mit Symbol auf Rückseite |
| I2 | Geheime Botschaft | Münzsymbol öffnet Schublade; Pigpen-Geheimschrift anhand eines Schlüssels im Raum entschlüsseln | Hinweis auf reale Fotowand |
| I3 | Fotowand | Hinter einem bestimmten Familienbild einen Umschlag suchen | Karten mit Symbolen und Reihenfolgeregeln |
| I4 | Tresor | Vier Symbolwalzen korrekt einstellen | Animierte Tresoröffnung, Siegel I |

I1: Wägung nur mit gleich vielen Münzen pro Seite; tatsächliche Gewichtslogik; zwei Wägungen pro Versuch; keine Strafe bei Neustart. I2: Botschaft als Entwurf „Wo die Zeit vergeht, doch Erinnerungen bleiben, findet ihr die nächste Spur.“ Ein zweiter, konfigurierbarer Hinweis identifiziert genau ein Foto. Das Foto und der reale Versteckhinweis werden vom Gastgeber festgelegt. I4: eindeutige Lösung durch logisch vollständige Regeln; vor Implementierung testen.

## 5. Kapitel II – Die Kammer der drei Nüsse
Zweite Haselnuss erschließt ein winterliches Märchenschloss. Atmosphäre klassischer mitteleuropäischer Wintermärchen, Anspielungen auf Drei Haselnüsse für Aschenbrödel; eigenständige Illustrationen statt Filmstills.

| ID | Station | Interaktion | Ergebnis |
|---|---|---|---|
| II1 | Drei Verwandlungen | Jagd-, Ball- und Brautkleidung aus passenden Kleidungsstücken zusammensetzen | Schatulle mit Zugang zur Waldlichtung |
| II2 | Die Meisterschützin | Stilisiertes Armbrust-Zielscheiben-Minispiel: antippen/ziehen, zielen, loslassen; nur unbelebte Ziele | Einladung zum Ball |
| II3 | Geheimnis des Maskenballs | Sechs Gäste befragen, Aussagen im Notizbuch vergleichen, gesuchte Person anhand von zwei Beweisen identifizieren | Hüterin der zweiten Nuss |
| II4 | Prüfung der Kreativität | Drei Haushaltsgegenstände spontan auswählen; gemeinsam eine Weihnachtsgeschichte erfinden, unterstützt durch drei zufällige Vorgaben (Genre, Figur, Besonderheit) | Gastgeber übergibt Umschlag mit Code |
| II5 | Märchentruhe | Code eingeben | Animierte Öffnung, Siegel II |

II2: drei Runden (großes festes Ziel, langsames Pendelziel, mehrere Ziele); unbegrenzte Versuche, keine Zeitwertung. II3: vollständiger Detektivfall mit eindeutiger Beweisführung noch zu schreiben; kein plumpes Wer-lügt-Quiz. II4: keine automatisierte Bewertung der Kreativität, keine KI zur Laufzeit. Gastgeber entscheidet über Freigabe. Keine vorbereiteten Gegenstände notwendig.

## 6. Kapitel III – Die Nacht der Geheimnisse
Dritte Nuss öffnet das verschneite Dorf. Top-down-Karte mit begehbaren Wegen, Laternen, Häusern und drei zentralen Orten. Touch-Bewegung wie im Krippenspiel. Werkstatt → Kirche → Maschinenhaus; Zugang durch erspielte Schlüssel. Keine Apotheke und kein Nachrichtenquiz.

### III1 – Verzauberte Papierwerkstatt
Inspiriert von Stempeln, Stanzen und Papiergestaltung. Vollständig digital, keine vorbereitete reale Bastelaufgabe.
- Schichtstempel: vorgegebenes Motiv aus mehreren Stempeln, Farben, Positionen und Ausrichtungen rekonstruieren.
- Stanzformen: Papierstücke verschieben, drehen und überlagern; Aussparungen enthüllen bei korrekter Anordnung ein Symbol.
- Freie Weihnachtskarte: gemeinsam gestalten, mindestens drei unterschiedliche Stempel, zwei Farben und ein Stanzmotiv; keine ästhetische Bewertung.
- Werkzeuge: Stempel, Stempelkissen, Karton, Stanzen, Dekoration, Ebenen, Drehung, Löschen/Rückgängig. Touch-Alternativen zu Drag-and-drop. Tolerante Positionsprüfung.
- Abschluss: Karte schwebt, faltet sich, wird versiegelt; Schatulle öffnet sich und liefert Kirchenschlüssel. Optionaler lokaler Kartenexport, wenn Kernspiel fertig.

### III2 – Die verstummte Kirche
Orgel und Glockenspiel. Traditionelle Weihnachtsmelodien anhören und Titeln zuordnen; korrekt zugeordnete Notenblätter liefern Zahlen für einen Code. Anschließend Tonfolgen mit fünf animierten Glocken nachspielen (3, 5, 7 Töne; Wiederholen möglich). Schlüssel/Zugang zum Maschinenhaus.
Audio per Web Audio API mit selbst erzeugten gemeinfreien Originalmelodien; keine fremden Aufnahmen ohne Lizenz. Liedauswahl und überprüfte Tonfolgen noch festzulegen. Audio startet erst nach bewusster Berührung; Lautstärke/Mute und alternative visuelle Hilfe.

### III3 – Das geheimnisvolle Maschinenhaus
Gemütliche Retro-Musikwerkstatt mit analogen Synthesizern, roten Anzeigen, Messing und Holz. Anspielungen auf elektronische Musik (Mensch–Maschine, Computerwelt, Taschenrechner, Roboter, Modellzug); keine Originalaufnahmen oder Albumgrafiken erforderlich.
Interaktiver 8-Schritt-Sequencer mit Bass, Schlagzeug, Synthesizer und Glockenspiel. Referenzfolge anhören und fehlende Schalter ergänzen. Visueller Laufbalken, erneutes Anhören, originale synthetische Klänge. Zielmuster und Hinweise noch auszuarbeiten.

### III4 – Die Mensch-Maschine
Kooperatives asymmetrisches Rätsel nach dem Prinzip eines Bedienungshandbuch-Spiels. Eine Person sieht das iPad, die andere ausschließlich ein gedrucktes Handbuch. Kommunikation ist nötig, Rollenwechsel nach zwei Modulen. Kein Countdown, keine Explosion, keine Bestrafung.
- Kabel: Farben, Anzahl und Statussymbol anhand gedruckter Regeln interpretieren, richtige virtuelle Verbindung trennen.
- Symbole: vier ungewöhnliche Zeichen beschreiben; Handbuch liefert passende Reihe und Eingabereihenfolge.
- Stempelcode: gedrehte/gespiegelte/überlagerte Zeichen beschreiben und nach Regeln auswählen.
- Tonfolge: sichtbare Anzeigen und hörbare Tonfolge mit Handbuchregeln in eine Eingabe übersetzen.
Jedes gelöste Modul schaltet seine Statusanzeige um. Handbuch und App müssen aus derselben festgelegten Regelspezifikation abgeleitet und gemeinsam getestet werden. Kein Modul darf Informationen der anderen Rolle voraussetzen, die nicht verbal vermittelbar sind.

Nach vier Modulen erscheinen zwei Handflächen. Beide berühren gleichzeitig je eine Fläche für wenige Sekunden. Multi-Touch mit getrennten Pointer-IDs; alternative Bestätigung bei technischen oder motorischen Schwierigkeiten. Maschine startet, Licht und kurze originale Synthesizerfolge, Schublade fährt heraus: Siegel III.

## 7. Finale – Drei Nüsse. Drei Siegel. Drei Bilder.
Rückkehr zur Halle. Alle Nüsse geöffnet. Die Spieler setzen drei Siegel selbst in die Kiste ein; jedes rastet ein und aktiviert goldene Linien. Nach dem dritten Siegel: Verriegelungen drehen, Kerzen flackern, Licht fokussiert auf Kiste, Deckel öffnet sich langsam. Drei verhüllte Bilderrahmen erscheinen, Tücher gleiten herunter. Effekte über getrennte Bildschichten, CSS/SVG/JS; keine abrupten Dialogwechsel.
Text nacheinander:
**Drei Nüsse. Drei Siegel. Drei Bilder.**

> Liebe Mama, lieber Papa, ihr habt Geheimnisse entschlüsselt, eure Geschicklichkeit bewiesen, Geschichten erfunden und gemeinsam alle Herausforderungen gemeistert. Nun fehlt nur noch eine letzte Entscheidung. Und die überlasse ich euch.
>
> **Ich schenke euch ein dreiteiliges Wandbild für euer Wohnzimmer – ganz nach eurem Geschmack.**
>
> Ihr sucht es aus. Ich schenke es euch.
>
> Frohe Weihnachten! Euer Simon

Gutschein bleibt nach Abschluss jederzeit abrufbar. Finale erneut abspielbar, ohne Spielfortschritt zurückzusetzen. Keine festgelegte Motivauswahl oder Budgetangabe.

## 8. Gestaltung und Bedienung
Handgezeichneter, hochwertiger Comic-/Storybook-Stil, gemütliches europäisches Wintermärchen, organische Konturen, malerische Flächen, natürliche Materialien, warme Lichtstimmung. Erwachsene Zielgruppe; nicht kitschig, nicht fotorealistisch, kein generischer 3D-Look. Maschinenhaus bleibt stilistisch Teil derselben Welt. Referenzbilder für Herrenhaus, Halle und Papierwerkstatt sind separat beauftragt; erst nach Sichtung verbindlich.
Diegetische UI: Tasche als Inventar, Notizbuch für Hinweise, Laterne für Hilfe, dezentes Messingzahnrad für Einstellungen. Lesbare Dialoge, große Touchflächen, keine Hover-Abhängigkeit, keine eingebrannten UI-Texte in Bildern. 4:3 als vorläufige Szenenbasis; an tatsächliche iPad-Viewport-Größe adaptieren, Hotspots proportional an Bildkoordinaten binden.

## 9. Physische Materialien und Gastgeber
Nur mitbringbare Materialien: Umschlag für Fotowand (kurz vor Spielbeginn hinter ausgewähltem Bild verstecken), Umschlag für Kreativitätsprüfung (persönlich übergeben), gedrucktes Maschinenhandbuch. Keine vorbereiteten Bastelmaterialien, keine vorherigen Arbeiten im Haus.
Versteckter Gastgebermodus: aktuelle Lösungen und Codes anzeigen, gezielt überspringen, Kapitel freischalten, zurücksetzen mit Bestätigung. Clientseitige Spoilerhürde, keine echte Authentifizierung. Hinweise abgestuft: sanfter Tipp → konkreter Tipp → Lösung/Freigabe. Keine Sackgassen.

## 10. Technischer Rahmen
Statische GitHub-Pages-Web-App, HTML/CSS/Vanilla JS, lokale Assets, keine Konten, kein Backend, keine Laufzeit-KI. Versionierter localStorage-Spielstand mit Kapitel, Inventar, Rätselzuständen, Karte, Finale; robuste Wiederaufnahme und Fallback bei gesperrtem Speicher. Pointer Events, zugängliche Tap-Alternativen, Audio nach Nutzerinteraktion, reduzierte Animationen bei Bedarf. Relative Pfade, keine unnötigen Abhängigkeiten.
Wiederverwendung erst nach Quellcodeprüfung: Rettet-das-Krippenspiel (Kiste, Schlösser, walk.js, Speicherung), Escape-Room-10-Gebote (Waage, Puzzle, bonus-echo.js, Glaswerkstatt), Spurenleser (Dialoge, Notizbuch, Beweisführung), TafelArena (Bildenthüllung). Nur relevante Module übernehmen, Herkunft und Anpassungen dokumentieren. Bestehende Repositories unverändert lassen.

## 11. Entwicklungsphasen und Abnahme
1. Technische Bestandsaufnahme (REUSE.md) und konkrete Rätselspezifikationen (PUZZLES.md).
2. Spielhülle, Speicher, Hotspots und Inventar; funktionsfähige Platzhalter.
3. Prolog, Kapitel I, II, III modular implementieren.
4. Asset-Spezifikation mit Ebenen, Dateinamen, Formaten, Hotspots und Laufwegen (ASSETS.md); Referenzstil abstimmen (ART-DIRECTION.md).
5. Finale und Druckmaterialien; Illustrationen integrieren.
6. Vollständiger Testlauf auf tatsächlichem iPad in Safari, inklusive Neuladen, Audio, Multi-Touch, falscher Eingaben, Hinweisen, Gastgebermodus und Druckhandbuch.

Priorität: ein vollständig spielbares Abenteuer vor optionalen Extras. Kürzungen bei Bedarf zuerst bei freien Kartenexporten, zusätzlichen Animationen und dekorativen Varianten, nicht beim Kern der drei Kapitel oder Finale.

## 12. Offene Entscheidungen
- Exakter Foto-Hinweis und Umschlagcodes; keine privaten Familienfotos oder identifizierenden Wohnungsdetails in öffentliches Repository aufnehmen.
- Eindeutiges Tresorregelwerk; vollständiger Maskenballfall; konkrete Kleidungsstücke.
- Stempel-/Stanzmotive und Lösungstoleranzen; Liedauswahl und Tonfolgen; Sequencer-Zielmuster.
- Vier abgestimmte Maschinenmodule samt druckbarem Handbuch.
- Referenzbilder, endgültige Auflösung, Gerätegröße, Asset-Layer und Hotspot-Koordinaten.
- Tatsächliche Wiederverwendbarkeit vorhandener Module, Testaufwand und Spieldauer.
- Öffentliches Repository enthält Spoiler; keine vertraulichen Daten hinterlegen. Veröffentlichung des spielbaren Builds getrennt von dieser Planungsphase.

Dieses Dokument definiert das abgestimmte Gesamtkonzept, noch nicht alle endgültigen Rätseldaten. Detailentscheidungen als Entwürfe kennzeichnen und mit PUZZLES.md abgleichen, bevor sie implementiert werden.
