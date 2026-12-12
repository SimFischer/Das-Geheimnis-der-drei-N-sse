# Technische Wiederverwendung

Stand: 12.12.2026. Grundlage: [GAME-DESIGN.md](GAME-DESIGN.md), Version 0.1; dessen Inhalt wurde nicht verändert. Diese Bestandsaufnahme enthält keine Spielimplementierung und legt keine offenen Rätselinhalte fest. Architekturvorschlag: [ARCHITECTURE.md](ARCHITECTURE.md). Beim abschließenden Abgleich war zusätzlich [PUZZLES.md](PUZZLES.md) in Commit a611a9b28a74e842a64491dd9d3eea867f001980 vorhanden: Kapitel I und II liegen dort als konkrete Entwürfe vor. Sie wurden gelesen und unverändert erhalten; Hinweise auf offene Rätseldaten beziehen sich auf deren Abnahme, Gastgeberkonfiguration oder Kapitel III.

## 1. Ergebnis und Prüfgrenze

Gezielt einzelne Logik- und Darstellungsbausteine übernehmen. Als Grundlage eignen sich die bedingten Effekte und das Journal aus Spurenleser, die Walzenschlösser und Bewegung aus Rettet-das-Krippenspiel sowie das Tonfolgenspiel aus Escape-Room-10-Gebote. Keine der vier Anwendungen ist als Ganzes eine passende Spielhülle.

Wichtigste Abweichungen zwischen Erwartung und tatsächlichem Code:

- Die „Waage der Liebe“ ist eine textbasierte Zuordnungsaufgabe. Es gibt im geprüften Stand keine interaktive Balkenwaage mit Münzgewichten.
- Pointer-Eingaben sind vorhanden, aber kein fertiges allgemeines Touch-Drag-and-drop mit Ablagezielen.
- Kostüme werden als vollständige Rollen zugeordnet; mehrere Kleidungsstücke zu drei Verwandlungen zusammenzustellen ist eine Erweiterung.
- Die vorhandene Glaswerkstatt färbt feste SVG-Flächen. Frei positionierbare Stempel, Ebenen, Aussparungen und Undo fehlen.
- Die Schatzkiste wechselt überwiegend zwischen offener und geschlossener Darstellung. Ein langsam schwingender Deckel samt drei Siegeln und Bilderenthüllung ist noch kein vorhandenes Gesamtmodul.
- Spurenleser prüft Verdächtige, Beweisgewichte und Motivfolgen. Die im Konzept verlangte eindeutige Identifikation anhand von zwei Beweisen ist damit noch nicht spezifiziert.

Geprüft wurden Repository-Dateibäume, HTML-Einstiegspunkte und tatsächlicher JS-/CSS-Code. Bei Krippenspiel und 10 Gebote wurden sämtliche JS-, CSS- und HTML-Dateien auf die gesuchten Mechaniken durchsucht; bei TafelArena ebenso, mit Detaillektüre von wortraten, jeopardy und ausgewählten boss-Effekten. Spurenleser: Engine, Zustand, Speichern, Journal, UI/Hostzugang, Falldaten und vorhandene Testfälle. Dateinamen oder README-Versprechen allein wurden nicht als Implementierungsnachweis gewertet.

Dies ist eine statische Quellcodeanalyse. Die vorhandenen Spiele und Tests wurden hier nicht ausgeführt; insbesondere sind Touch, Audio und Animationen noch nicht auf dem Ziel-iPad validiert. „Direkt“ bedeutet fachlich ohne Änderung extrahierbar, nicht bereits im neuen Spiel eingebaut oder gerätegeprüft.

## 2. Reproduzierbare Quellenstände

Links in den folgenden Abschnitten beziehen sich auf diese eingefrorenen Stände. Kürzel gelten nur innerhalb dieses Dokuments.

| Kürzel | Repository | Geprüfter Commit |
|---|---|---|
| K | Rettet-das-Krippenspiel | [467bd9261122b44cd2fe191ed8954771ee32b859](https://github.com/SimFischer/Rettet-das-Krippenspiel/commit/467bd9261122b44cd2fe191ed8954771ee32b859) |
| G | Escape-Room-10-Gebote | [1f7d36a7aa72b9712ceb2c15167878e9b639cd13](https://github.com/SimFischer/Escape-Room-10-Gebote/commit/1f7d36a7aa72b9712ceb2c15167878e9b639cd13) |
| S | Spurenleser | [292d668567ca4e285f51d0e723785042be5111b8](https://github.com/SimFischer/Spurenleser/commit/292d668567ca4e285f51d0e723785042be5111b8) |
| T | TafelArena | [3db190cb7d8410e0445fdf973288ccdd7865bbb6](https://github.com/SimFischer/TafelArena/commit/3db190cb7d8410e0445fdf973288ccdd7865bbb6) |
| Ziel | Das-Geheimnis-der-drei-N-sse | [143bd88ca1ac2bdb7aa2d69d1eaab8552d77e445](https://github.com/SimFischer/Das-Geheimnis-der-drei-N-sse/commit/143bd88ca1ac2bdb7aa2d69d1eaab8552d77e445), GDD-Blob 7d25023b8ba7b57c6afe47db7a48ba6c937ea0d2 |

Bewertung: **D** = direkt übernehmbare isolierte Logik/CSS; **A** = vorhandenen Baustein gezielt anpassen; **N** = im untersuchten Stand fehlend, neu entwickeln. Diese Bewertung ersetzt keine spätere Abnahme.

## 3. Abdeckung der angefragten Mechaniken

| Mechanik / Zielstation | Einstufung | Konkreter Befund und bevorzugte Quelle |
|---|---|---|
| Animierte Schatzkisten und Schlösser / Prolog, I4, II5, Finale | A + N | K: chestSVG und Schloss-CSS; neue Siegelvertiefungen, Haselnuss-, Tresor- und Deckelchoreografie |
| Interaktive Balkenwaage / I1 | N | G: curriculum.js „sortieren“ ist kind: match; keine Masse, Schalen oder Wägungsbegrenzung |
| Zahlen- und Buchstabenschlösser / II5, Umschläge | A | K: STEP.dial; zyklische Auf/Ab-Taster, Antwortprüfung |
| Symbolschloss / I4 | A | K: act3Rings; Optionen je Walze statt Stringlänge als Modell verwenden |
| Drag-and-drop mit Touch / I1, III1, Finale | N, kleine Eingabefragmente A | K: Pointer-Koordinaten; G: Pointer Capture bei Sprungtastern; kein Drop-Modul |
| Kostümauswahl / II1 | A + N | K: showAct2/actorDialog; Teile-Slots und kombinierte Vorschau neu |
| Figurendialoge / II3 | A | S: choose/enter/meets und renderGame; K: dlgShell als schlanke Overlay-Anregung |
| Notizbuch / kapitelübergreifend | A, Kern teilweise D | S: entries und showNotebook, datengesteuerte Tabs und bekannte Hinweise |
| Inventar / Schlüssel, Münze, Siegel | A + N | S: applyEffects und Journal; Anwenden/Verbrauchen/Einsetzen fehlt |
| Detektivische Beweisführung / II3 | A + N | S: accuse, unlockInsights, accusationForm; neue eindeutige Zwei-Beweis-Regeln |
| Top-down-Bewegung und Wegfindung / Kapitel III | A | K: Walk.create, Breitensuche, Kollisionsrechtecke, Touchziele |
| Puzzlemechaniken / III1 | A + N | G: showPuzzle mit Tauschen/Schieben; Stempelrekonstruktion und Stanzüberlagerung neu |
| Merkspiele / III2 | A | G: bonus-echo für Tonfolgen; K: GAMES.memory für Paare nur Reserve |
| Freie Gestaltung / III1 | A + N | G: showPaint für SVG-Färbung; bewegliche Formen und Undo neu |
| Spielfortschritt / gesamtes Spiel | A | S: versionierte Save-/Load-Validierung; neues Gesamtschema und Migrationen |
| Animierte Freischaltungen / Schlüssel, Siegel, Finale | A + N | K: act3Door/Schloss-CSS; G: finaleCinema; T: buildPuzzle/.pc.on als optionaler Einzelbaustein |

Ein vorhandenes Puzzle oder Paar-Memory ist kein Anlass, zusätzliche Stationen einzuführen. Das GDD bleibt maßgeblich.

## 4. Extraktionskatalog

### R01 — Kiste, Bügel und Zustandsdarstellung (A)

Quelle: K [js/art.js, chestSVG, ab Zeile 52](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/art.js#L52), dazu LOCK_POS und icon im selben Modul. CSS: [css/style.css, Zeilen 123–136](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/css/style.css#L123), ergänzend .art/.has-art ab 462 und .opened .lock ab 525.

Vorhanden: SVG-Korpus, offene/geschlossene Deckelgruppen, optionale WebP-Ebenen, stationsbezogene Schlösser, Tastaturattribute; Bügel dreht über transform, Halo blendet ein, geschlossene Schlösser pulsieren. showUnlocked in js/engine.js ab 197 rendert einen neuen Bildschirm mit aktuellem solved-Zustand.

Abhängigkeiten: icon, LOCK_POS, Stationen mit id/name/short/icon, solved-Array; CSS-Variablen für Messing/Licht; optional assets/scene/chest-{closed,open}.webp und assets/ui/lock-{id}[-open].webp. Bildpfade sind fest eingebaut; erfolgreiche onload-Ereignisse schalten Bilddarstellung hinzu.

Anpassen: Parameter für Ebenen/IDs, eindeutige SVG-defs-Präfixe bei mehreren Instanzen, drei Siegelplätze statt sechs Stationsschlösser, passende Beschriftung/ARIA. Zustandswechsel am bereits eingeblendeten Element auslösen, damit Übergänge sichtbar werden. SVG-Fallback und Bilddarstellung getrennt testen.

Grenze: .opened überblendet zwei Deckelbilder/-gruppen. Das ist keine echte langsame Scharnieröffnung. Haselnüsse, drehende Verriegelungen, Siegelrasten und verhüllte Bilder brauchen eigene Layer und Ablaufdaten.

### R02 — Gemeinsames Walzenschloss (A; hohe Priorität)

Quellen: K [js/engine.js, STEP.dial, ab 301](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/engine.js#L301) und [js/acts.js, act3Rings, ab 375](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/acts.js#L375). Daten: js/content-acts.js, RINGS. CSS: .dial/.wheel sowie .ring/.ring-val und .ring.locked .ring-val in css/style.css.

STEP.dial hat Ziffern oder Buchstabenalphabet, zyklische Auf/Ab-Schalter und Codevergleich. act3Rings hat je Walze eigene Optionen und vergleicht ausgewählte Indizes; passende Walzen leuchten zeitversetzt auf und spielen chime.

Abhängigkeiten: h, icon, feedback, shake; bei RINGS zusätzlich S, save, shelf-/Header-Funktionen, nextAct3 und Audio. Diese Verbindungen entfernen, nicht die gesamte engine.js übernehmen.

Ziel: ein Modul mit options je Walze, stabilen Symbol-IDs, gespeicherten Indizes und Lösung als ID-Liste. Dadurch Zahlen-, Buchstaben- und Symbolvariante ohne drei Implementierungen. Texte/Icons kommen aus Daten. STEP.dial verwendet answer.length und Stringverkettung; das ist für mehrteilige Symbol-IDs bzw. Unicode-Symbole ungeeignet. Vier Tresorwalzen konfigurieren; keine feste Dreierzahl übernehmen. Einrastanimation über Ergebnis-Callback auslösen, Kapitelbelohnung zentral vergeben.

### R03 — Waage (N; kein physikalischer Vorgänger)

Nachweis: G [curriculum.js, Station sortieren, Zeile 53](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/curriculum.js#L53) und [script.js, matching, Zeile 52](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/script.js#L52). Eine Karte erhält eine Kategorie durch Antwortknöpfe. Auch minigames.js enthält keine Münzwaage; diese Datei ist im aktuellen index.html nicht eingebunden.

Neu nötig: neun Münz-IDs, genau eine leichtere, linke/rechte Ablage, Gewichtsvergleich, Prüfung gleicher Münzanzahl, maximal zwei gültige Wägungen pro Versuch, Auswahl der falschen Münze und kostenloser Neustart. Ungültige Wägungen verbrauchen keinen Versuch. Münzen dürfen nie gleichzeitig an zwei Orten sein. Abweichung kann als normierte Masse modelliert werden; keine Physikbibliothek nötig. SVG-Schalenwinkel aus Vergleich -1/0/+1 animieren.

Wiederverwenden: später dasselbe Pointer-/Tap-Modul wie Werkstatt und Siegel. Sachlogik isoliert testen: alle neun möglichen leichten Münzen, Gleichgewicht, ungleiche Anzahl, dritter Versuch, Neustart und Wiederaufnahme.

### R04 — Touch-Eingaben (Fragmente A; Drag-and-drop N)

Quellen: K [js/walk.js, toWorld und pointerdown ab 226](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/walk.js#L226), js/acts.js: act3Dark/move ab 240 und js/games.js: pos ab 56. G [bonus-climb.js, ab 159](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/bonus-climb.js#L159) nutzt setPointerCapture für gehaltene Steuerknöpfe. Das ist kein Verschieben von Gegenständen.

Neu: pointerdown/move/up/cancel, Capture-Verlust, Drag-Schwelle, Rückgabe bei ungültigem Ziel, hitTest und Koordinatenumrechnung für HTML/SVG. Maus, Finger und Stift nutzen dieselben Aktionen. Jede Aktion auch durch „Gegenstand antippen → Ziel antippen“, mit sichtbarer Auswahl und Abbrechen. Keine Pflicht zu Zwei-Finger-Rotation oder langen präzisen Gesten. Drehung über große Knöpfe.

Nicht mehrere kleine Pointer-Implementierungen kopieren. Gemeinsames Modul; nur III4 benötigt ausdrücklich getrennte gleichzeitig aktive Pointer-IDs.

### R05 — Kostüme (A; Zusammenstellung N)

Quelle: K [js/acts.js, showAct2/actorDialog, Zeilen 30–130](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/acts.js#L30); Daten COSTUMES und ACTORS in js/content-acts.js; CSS .basket/.costumes/.cdot und Dialogklassen.

Vorhanden: Kostümkorb, Auswahlknöpfe, Prüfung c.id === a.id, bestätigte Lieferung, veränderte Figurendarstellung. Abhängigkeiten: Walk, globale S.act2, Header, Bücherregal, STEP.mc, save, shuffle, icon, feedback.

Ziel II1: den Auswahl-/Bestätigungsablauf extrahieren, ohne Gehkarte, Bibelfragen und Rollenlogik. Konfigurierbare Kleidungs-Slots, Teile-IDs, drei erwartete Kombinationen und Ebenenvorschau ergänzen. Bereits bestätigte Verwandlungen speichern. Der aktuelle PUZZLES.md-Entwurf nennt bereits neun Elemente in drei Slots (Kopf, Gewand, Schuhe); sie werden als Daten und passende Layer eingebunden.

### R06 — Dialoge, Journal und Inventar (A; einzelne Kernfunktionen D)

Quellen: S [js/state.js, tokens/meets](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/state.js), [js/engine.js, applyEffects/enter/choose](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/engine.js), [js/notebook.js, entries](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/notebook.js) und [js/app.js, renderGame ab 130, showNotebook ab 194](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/app.js#L130).

meets prüft requiresAll/requiresAny/excludes; applyEffects fügt Hinweise/Inventar/Orte/Flags ohne Duplikate hinzu. Diese Logik ist bei gleichem Feldvertrag direkt nutzbar. Änderungen am Zustandsschema brauchen einen Adapter. Journal-Tabs zeigen bekannte Hinweise, Personen, Erkenntnisse, Orte und Gegenstände. Personenfakten können vom Wissensstand abhängen.

Abhängigkeiten: entries importiert archivePresentation aus data/presentation.js; js/app.js hängt an adventure-Daten, globalem main/drawer/nav, icon/escape und der kompletten Lesespielnavigation. CSS aus css/app.css für .notebook-tabs/.notes-list/.note und Drawer gezielt extrahieren; keine vollständige Lesebuchoberfläche importieren. Alternative Dialoghülle: K js/acts.js, dlgShell ab 82; diese hat stärkere globale Kopplung.

Ziel: Gesprächsknoten mit speakerId, Text und Optionen in Daten; erneute Befragung ohne Endzustandssperre. Journalprojektion an neuen Zustand anbinden. Generische Personenpräsentation statt taschenuhr-spezifischem Import. Inventarliste wiederverwenden, aber Auswahl, Anwenden an Hotspot, Schlüsselverbrauch und selbstständiges Einsetzen der drei Siegel neu ergänzen. Besitz und bereits eingesetzt getrennt speichern.

### R07 — Beweisführung (A + neue Prüfregel)

Quelle: S [js/engine.js, accuse/unlockInsights](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/engine.js), [js/app.js, accusationForm/submitAccusation ab 175](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/app.js#L175), Daten in data/taschenuhr.js. Vorhandene Fälle in tests/engine.test.mjs prüfen unter anderem schwache Beweise, falsche Personen, wiedereinsteigbare Ermittlungen und einmalige Erkenntnisse.

accuse dedupliziert Beweise, beschränkt sie auf bekannte clues, prüft strongWeight/minStrong/minScore sowie culprit und wählt danach über Motiv/Bedingungen eine Ergebnisszene. Das korrekte Motiv ist nicht alleiniger allgemeiner Erfolgsfilter: Es beeinflusst die nachfolgende Ergebniswahl. Daher nicht unverändert als Zwei-Beweis-Logik deklarieren.

Wiederverwenden: bekannte Beweise auswählen, Personenliste, Freigaben und abgeleitete Erkenntnisse. Neu spezifizieren: zulässige Beweispaare pro Person und eindeutige Zielperson, inklusive Gegenprobe für alle sechs Gäste. Keine beliebige Punktesumme als Ersatz für logische Eindeutigkeit. Fehlversuche führen zum Weiterermitteln; keine Sackgasse, Warnstrafe oder unerwünschtes schlechtes Ende übernehmen. Der aktuelle PUZZLES.md-Entwurf konkretisiert den Fall: zwei Kategorien mit je Grundspur und Zeugenaussage, also vier Informationsstücke. Das neue Prüfmodell muss diese Struktur statt einer beliebigen Zweierauswahl abbilden.

### R08 — Bewegung und Wegfindung (A; sehr guter Kandidat)

Quelle: K [js/walk.js, Walk.create ab 162](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/walk.js#L162). Hilfen: loadImg/img ab 6, drawPerson/drawSprite; Karten CHURCH_MAP/BETHLEHEM_MAP im selben File. CSS .walk canvas in css/style.css ab 371.

Vorhanden: Canvas, proportionale Eingabekoordinaten, ResizeObserver, begrenzte Pixeldichte, Rechteckkollision, Rasterweite 20/Weltfigur-Radius 16, Breitensuche mit acht Nachbarn und Diagonal-Eckprüfung, Sichtlinienglättung, spots/onReach, pause/resume/teleport/walkTo/destroy. Kein A*. Diagonale Schritte werden gleich gewichtet; die Suche garantiert damit keinen geometrisch kürzesten Weg, was für das gemütliche Dorf ausreichend sein kann.

Abhängigkeiten: Kartenformat mit w/h/start/obstacles, optionale guards, Sprite-/Bildhilfen und drawBg/drawSpot-Callbacks. Neue Dorfkarte und Figurenassets liefern. Wachen/Sichtkegel und vorhandene Bethlehem-/Kircheninhalte weglassen. Weltkoordinaten beibehalten, unabhängig von 4:3-Darstellung.

Erforderlich: Position nach Ankunft/Verlassen speichern und validiert wiederherstellen (API.player ist vorhanden, persistiert aber nicht selbst); zugangsgesperrte Gebäude über zentrale Bedingungen steuern. Zielpunkte vor Eingängen statt innerhalb von Hindernissen. DOM-Alternative für wichtige Ortsziele, damit Canvas keine rein visuelle Bedienung erzwingt. Bei blur/pagehide Tasten leeren und Schleife pausieren. Bisher zeichnet die Schleife auch bei pause weiter; bei versteckter Seite anhalten. Aktive Instanz beim Szenenwechsel explizit destroy.

K tests/check.mjs enthält bereits Erreichbarkeitsprüfungen für alte Karten. Prüfidee für neue Karte übernehmen, nicht alte Hindernisdaten oder alte Zielannahmen.

### R09 — Puzzle und Papiergestaltung (A + erhebliche N-Anteile)

Quelle: G [bonus-window.js, showPuzzle Zeilen 47–84 und showPaint 86–115](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/bonus-window.js#L47); Darstellung in bonus.css (.window-*, .paint-*, .pane).

Puzzle: 3×3-Tausch per zweimaligem Tippen und Schieben in Lücke; neighbors/isSolved/tap, Vergleichsbild und optionale Richtig-Markierung. Schiebemodus wird durch gültige Züge gemischt, bleibt damit lösbar. Abhängigkeiten: KapelleBonus.register, B.util.shuffle, ctx.{el,button,data,save,done}, festes IMG-Cropping aus assets/kapelle.png. Aktueller Puzzle-Zwischenstand ist nur lokal in showPuzzle; gespeichert werden Abschluss/Einstellungen/Bestwerte, nicht order/moves.

Für ein später wirklich benötigtes Kachelpuzzle sind Nachbar-/Tauschlogik direkt extrahierbar; Host-/Bild-/Speicheranbindung anpassen. Das GDD verlangt jedoch Stempel und Stanzen, kein zusätzliches Schiebepuzzle.

Glaswerkstatt: feste SVG-Pfade, Farbauswahl, Radierer, Füllen, Zufallsvorschlag, Licht und gespeichertes Farbarray. Übernehmbar sind Palette, Auswahlrückmeldung, SVG-Klick-/Tastaturbedienung und Speichermuster. Kein freies Verschieben, Drehen, Ebenenmodell oder Undo vorhanden.

III1 neu auf SVG-Gruppen aufbauen: Stempelinstanzen mit Motiv/Farbe/Position/Winkel/Ebene; Aussparungen über Masken, toleranter Positions-/Winkelvergleich und begrenzte Undo-Snapshots. Freie Karte nach Materialkriterien prüfen: mindestens drei verschiedene Stempel, zwei Farben, ein Stanzmotiv. Keine ästhetische Bewertung. SVG-Masken und grafische Motive können erst mit späteren Assets abschließend beurteilt werden.

### R10 — Tonfolgen und Merkspiele (A)

Quellen: G [bonus-echo.js](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/bonus-echo.js), Audiohilfe in [bonus.js, util.tone](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/bonus.js), CSS .echo-* in bonus.css.

Vorhanden: Vorspielen, Eingabesperre während Wiedergabe, Wiederholen, Tempo/Sound, visuelle Hervorhebung, Hilfe, Fehlerfeedback, Timerliste und stop-Cleanup. Abhängigkeiten: B.register/B.util, ctx.commandments, zehn feste SYMBOLS/TONES, Steinpositionen und feste neun Runden.

Ziel III2: fünf Glocken, explizite Folgen aus Daten mit Längen 3/5/7. Der vorhandene Code spielt stets das Präfix 0..n und prüft i === st.pos; das muss auf sequence[st.pos] umgestellt werden, damit Wiederholungen und beliebige Tonreihen funktionieren. Rundencheckpoint speichern; laufendes Audio beim Neuladen nicht automatisch fortsetzen. Bestwerte, Lerntexte und Leistungswertung entfernen.

K [js/games.js, GAMES.memory ab 122](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/games.js#L122) bietet sechs Paar-Karten mit .mcard/.up/.found (css/style.css ab 281). Nicht für das GDD-Tonfolgenspiel einsetzen; nur Reserve. Abhängigkeiten gameShell/shuffle/MEMORY_PAIRS/icon/saveBest/mount; kein kompletter gespeicherter Zwischenstand, Fehlpaar-Timeout braucht Cleanup.

K js/acts.js: audioCtx/bell/chime/bells ab 493 liefern einen synthetischen Glockenklang als Ausgangspunkt. G util.tone erzeugt einfache Oszillatortöne. Beide brauchen gemeinsame Audiofreigabe/resume, Master-Lautstärke und Stop-Verwaltung. Melodienzuordnung und achtstufiger Mehrspur-Sequencer sind neue Logik, auch wenn sie die Klangerzeugung nutzen.

### R11 — Speicherung und Gastgebermodus (A)

S [js/save.js](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/save.js) ist der beste Ausgangspunkt: versionierter Schlüssel, Abenteuer-ID, Zustandstypen, bekannte IDs und Fallback bei Storage-Fehlern; Storage injizierbar für Tests. load prüft allerdings ein fallspezifisches Schema, verwirft Versionsabweichungen und besitzt keine Migration. Für das neue Gesamtschema umarbeiten; fehlerhafte Altdaten nicht still überschreiben. js/app.js persist zeigt bei Fehlern einen Hinweis.

K js/engine.js load/save ab 13 hat nur flaches Object.assign und ignorierte Schreibfehler. Das ist für verschachtelte Rätsel-/Werkstattzustände zu schwach. G script.js meldet Speicherfehler, sein Zustand ist aber auf Stationen/Lernwege zugeschnitten.

K [js/savecode.js](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/savecode.js) komprimiert genau 21 Fortschrittsbits plus Prüfsumme in sechs Zeichen; gebunden an alte Stationen, Rollen, Figur, Name und Teilfunde. Es enthält keine vollständigen Werkstatt-/Rätselzustände. Nicht als generisches Save-System übernehmen. Ein optionaler späterer JSON-Export wäre einfacher und vollständiger.

Gastgeber: S [js/teacher-access.js](https://github.com/SimFischer/Spurenleser/blob/292d668567ca4e285f51d0e723785042be5111b8/js/teacher-access.js) bietet Sitzungssperre mit In-Memory-Fallback, keine Authentifizierung. S js/teacher.js stellt Lösungstexte dar, hat aber keine vollständigen Kapitelsteuerungen. K js/engine.js showTeacher ab 690 zeigt zusätzlich Freischaltungen/Reset. Sitzungshürde aus S und konkrete Bedienideen aus K anpassen; sämtliche Eingriffe über dieselben Zustandsaktionen wie normales Spielen. Bestätigung nur für Reset; Gastgebercode ist öffentlich auffindbar.

### R12 — Freischaltungen und Finale (A + neue Choreografie)

Quellen: K [js/acts.js, act3Door ab 430](https://github.com/SimFischer/Rettet-das-Krippenspiel/blob/467bd9261122b44cd2fe191ed8954771ee32b859/js/acts.js#L430), css/style.css ab 691: .finale.s1–s4, .fin-open, .fin-sentence; keyframes rattle/burst. G [script.js, finaleStage/finaleCinema, Zeilen 38–40](https://github.com/SimFischer/Escape-Room-10-Gebote/blob/1f7d36a7aa72b9712ceb2c15167878e9b639cd13/script.js#L38) plus .finale-* in scenes.css: Vorher-/Nachher-Bilder, Licht, Partikel, Wiederholung, Überspringen und Reduced-Motion-Abfrage.

Direkt brauchbar: isolierte Transform-/Opacity-Keyframes nach Umbenennen/Scoping und passende CSS-Übergänge. Anpassung nötig: DOM-Layer, neue Bilder, Texte, Zeitplan, Timer-Cleanup und getrennte Fortschrittsaktion. K setzt mehrere Timeouts ohne gemeinsame Abbruchliste; diese nicht unverändert übernehmen.

T [wortraten/app.js, buildPuzzle ab 152](https://github.com/SimFischer/TafelArena/blob/3db190cb7d8410e0445fdf973288ccdd7865bbb6/wortraten/app.js#L152) und [wortraten/style.css, .pc.on/keyframes fly ab 145](https://github.com/SimFischer/TafelArena/blob/3db190cb7d8410e0445fdf973288ccdd7865bbb6/wortraten/style.css#L145) zerlegen ein Bild in Ausschnitte und lassen sie einfliegen. render schaltet bisher pro Fehlversuch ein Teil frei. Abhängigkeiten: S.max/S.pic, G, pics(), #puzzle, render, feste Fläche 580×500 und 1920×1080-Bühnenskalierung. Für belohnende Enthüllung Fehlerkopplung entfernen, relativen Rahmen nutzen, Fisher-Yates statt sort(Math.random) und gecancelte Bildloads absichern. Das ist eine Teile-Enthüllung, keine Animation herabgleitender Tücher. Für das verbindliche Finale sind K/G näher am Bedarf; T nur optionaler Effektvorrat. Jeopardy besitzt Kartenflips, liefert dafür keinen besseren Kern.

### R13 — Kapitel-I-Abgleich: Pigpen und konkrete Parameter (N/A)

Der inzwischen hinzugekommene [PUZZLES.md-Entwurf](https://github.com/SimFischer/Das-Geheimnis-der-drei-N-sse/blob/08ae2d70ecfece6f7d988c96730cc91e7c45a07d/PUZZLES.md) präzisiert die erste Phase: Münze 8 als Standard, Massen 10/9, nummerierte Wägungsprotokolle, Sternmünze, explizite Pigpen-Variante und vier benannte Tresorsymbole. Diese Werte gehören in Rätseldaten, nicht in wiederverwendbare Mechaniken. Ein Zufallsgenerator für die Münze ist zunächst unnötig.

Ein passendes Pigpen-Eingabemodul wurde im geprüften Altcode nicht gefunden. Neu: eine gemeinsame SVG-Glyphentabelle für Alphabetlegende und Nachricht, große Buchstabentasten, Mapping Glyphen-ID → Buchstabe, automatische Übernahme wiederholter Glyphen, globale Korrektur und Prüfung erst bei Abgabe. Umlaute/AE und Leerzeichen gemäß Entwurf normalisieren; Zeichenanzahlen aus Daten berechnen. Die vereinfachte Alternative ist eine vollständige Texteingabe. Journal, Dialog und Tastengrundgestaltung können aus den übrigen Bausteinen stammen.

Die Tresorfolge und Regeln liegen bereits als Entwurf vor; lock.js benötigt dafür keine eigene Sonderlogik, nur vier Optionslisten, Startindizes und den konfigurierten Lösungscode. Vor Implementierung Spezifikation und Lösung testen. Der Foto-Hinweis bleibt lokal konfigurierbar. Der kürzere Pigpen-Text in PUZZLES.md weicht ausdrücklich vom GDD-Entwurf ab; diese Bestandsaufnahme übernimmt keine eigenmächtige redaktionelle Änderung an einem der beiden Dokumente.

### R14 — Ergänzung des Kapitel-II-Entwurfs

Der weitere Inhaltsstand [a611a9b](https://github.com/SimFischer/Das-Geheimnis-der-drei-N-sse/blob/a611a9b28a74e842a64491dd9d3eea867f001980/PUZZLES.md) wurde beim Commitabgleich gelesen. Die Wiederverwendungsbewertung bleibt bestehen, die Konfiguration ist nun konkreter: Garderobe mit drei Slots; Zielen über Marker-/Zielüberlappung ohne Ballistik; Einladung als Gegenstand; Ermittlungsjournal mit wortgetreuen Aussagen und Themenregister; Beweisprüfung pro Kategorie mit Grundspur und relevantem Zeugen; Kreativitätsvorgaben mit einmaligem Neuwürfeln je Kategorie; konfigurierbarer vierstelliger Truhencode.

Für investigation.js bedeutet dies: Kandidatenmenge aus den Merkmalen schneiden und die eingereichten Zeugenbelege getrennt nach Kategorie validieren. Die Lösung des Entwurfs und Aussagen nicht als gewichteten Täterfall aus Spurenleser nachbauen. Gespräche dürfen keine automatisch ausformulierte Lösung erzeugen. Dieser Abgleich ist keine vollständige inhaltliche Rätselabnahme.

## 5. Direkt übernehmbare Kleinteile

| Baustein | Herkunft | Grenze |
|---|---|---|
| Fisher-Yates shuffle(list, random) | G core.js | Keine Fremdabhängigkeiten; RNG-Injektion ist für reproduzierbare Prüfungen nützlich |
| tokens/meets | S js/state.js | Unverändert nur bei passendem Feldvertrag; global eindeutige IDs |
| Deduplizierendes Hinzufügen | S js/engine.js applyEffects | Besitz-/Verbrauchslogik damit noch nicht abgedeckt |
| neighbors/isSolved und Tauschen | G bonus-window.js | Nur isolierte Logik; Bilder, N und Speicher außen anbinden |
| Bügeltransform/Halo, rattle/burst/fly | K css/style.css; T wortraten/style.css | Jeweils passenden Layervertrag, lokale Selektoren und Reduced-Motion ergänzen |

Es gibt kein vollständig unabhängiges großes Modul, das unverändert alle Anforderungen erfüllt. Die Einsparung entsteht durch kleine Extraktionen und das Vermeiden vier konkurrierender Zustands-/UI-Systeme.

## 6. Notwendige Neuentwicklungen und Umfang

| Neuanteil | Wiederverwendbare Grundlage | Relativer Aufwand / Unsicherheit |
|---|---|---|
| Balkenwaage und Zwei-Wägungen-Zustand | gemeinsame Eingabe, SVG | mittel; fachlich klar, gezielt testbar |
| Robustes Pointer-/Tap-Verschieben | Koordinatenhilfen, Capture-Beispiel | mittel; iPad-Gesten und Abbruchfälle |
| Stempel-/Stanzwerkstatt samt Undo | SVG-Palette/Flächenbedienung | hoch; größter UI-/Geometrie-Neuanteil |
| Armbrust-Zielen und drei Zielrunden | Pointer-Koordinaten, requestAnimationFrame | mittel; keine vorhandene passende Abschussmechanik |
| Melodienzuordnung und 8-Schritt-Sequencer | Oszillatortöne, Glockenklang | mittel bis hoch; Audio-/Visualsynchronisierung |
| Vier Mensch-Maschine-Module und Druckhandbuch | Buttons, Walzen, Audio, Journalregeln | hoch; gemeinsame Regelspezifikation und Lösbarkeitsprüfung |
| Zwei-Handflächen-Bestätigung | Pointer Events | klein bis mittel; echte Mehrfingertests und Alternative |
| Finale mit drei eingesetzten Siegeln und drei Tüchern | Layer-/Licht-/Textanimationen | mittel bis hoch; Aufwand abhängig von Asset-Layern |
| Kapitelgraph, Hotspots, robuste Gesamtspeicherung | S Bedingungen/Effekte/Save | mittel; zentral statt mehrfach lösen |

Aufwand ist relativ, keine Stunden- oder Tokenprognose. Kapitel I/II sind inzwischen in PUZZLES.md konkretisiert; Kapitel III und grafische Assets fehlen noch. Pigpen-Darstellung/Zuordnungstastatur, reale Fotospur, Kreativitätsvorgaben und Gastgeber-Umschlagcode brauchen teilweise neue Daten und kleine Mechanik-/UI-Bausteine, keine zusätzliche große Engine. Für Pigpen ist auch die Zuordnung wiederholter Glyphen samt globaler Korrektur neu; reine Textanzeige reicht gemäß dem Kapitel-I-Entwurf nicht.

## 7. Schlanke Übernahmereihenfolge

1. Für jede spätere Extraktion nur die hier benannte Datei/Funktion plus direkte Abhängigkeiten laden; Commit und Herkunft im neuen Modul als Kommentar dokumentieren.
2. Gemeinsamen Zustands-/Speichervertrag festlegen. Danach S meets/applyEffects und Save-Grundmuster isolieren.
3. Ein Walzenschloss, Journal und eine Walking-Instanz an dieselbe Hülle anschließen. So Kopplungsprobleme früh prüfen.
4. Pointer-/Tap-Baustein einmal entwickeln und für Waage, Werkstatt und Siegel nutzen.
5. Echo-Logik auf konfigurierbare Folgen anpassen; Audio gemeinsam verwalten.
6. Erst danach die belegten Lücken entwickeln. Keine alten Spiele, Inhalte, Score-/Lehrerportale oder kompletten Stylesheets mitkopieren.

Bei tatsächlicher Übernahme Rechte/Lizenz der jeweiligen Dateien und Assets dokumentieren. Die geprüften Dateibäume enthalten keine allgemeine LICENSE-Datei; daraus folgt keine pauschale Asset-Freigabe. Eigene/neue Illustrationen und lokale Schriften gemäß GDD nutzen. K index.html lädt derzeit Google Fonts extern; diese Abhängigkeit nicht übernehmen.

## 8. iPad-Safari: Übernahmerisiken

Die konkrete technische Behandlung und Gerätetestliste stehen in [ARCHITECTURE.md](ARCHITECTURE.md#8-ipad-safari-risiken-und-abnahme). Besonders relevant sind Pointer-Abbrüche, dynamische Browserleisten, Audio nach Rückkehr aus dem Hintergrund, fehlende Persistenzgarantie von localStorage, SVG-Transform-Ursprünge und nicht bereinigte Timer.

Kein Ergebnis dieser Bestandsaufnahme behauptet einen bereits bestandenen Safari-Lauf. Vor Implementierung fehlen insbesondere die endgültige Dorfkarte, Werkstattgeometrie, Audiofolgen und eindeutigen Rätselspezifikationen.
