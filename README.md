# Das Geheimnis der drei Nüsse

Phase 3B+: gestalterisch überarbeiteter, spielbarer Prolog, Kapitel I–II und Kapitel III bis zur Freischaltung der Kooperationsmaschine. Mit Winterdorf, Papierwerkstatt, vollständiger Kirche und elektronischem Sequencer. HTML, CSS, SVG und Vanilla JavaScript; keine Laufzeitpakete, kein Backend und keine extern geladenen Assets.

## Lokal starten

Node.js 22 oder neuer:

~~~sh
npm start
~~~

Dann http://127.0.0.1:4189 öffnen. Alternativ einen beliebigen statischen Webserver verwenden. ES-Module funktionieren nicht zuverlässig durch Doppelklick auf index.html.

~~~sh
npm test
~~~

GitHub Pages liefert dieses Verzeichnis direkt aus. Alle Spielpfade sind relativ; keine Buildstufe erforderlich. Eine .nojekyll-Datei ist vorhanden. Die öffentliche Version wurde am 13.12.2026 nach Behebung des unten beschriebenen Startfehlers direkt im Browser geprüft.

## Enthalten

- Herrenhaus, Halle und Arbeitszimmer mit den vorhandenen WebP-Illustrationen; proportionale, zurückhaltende Hotspots. „Objekte zeigen“ blendet auf Wunsch Beschriftungen ein.
- Persönlicher Brief, erste Nuss, Schlüsselanwendung, drei Nusszustände und Siegelplätze.
- Neun Münzen mit Pointer-Drag und Tap-Alternative, tatsächliche Gewichte, zwei gültige Wägungen pro Versuch, Protokoll und kostenloser Neustart.
- Sternmünze zum Öffnen der Schublade, Pigpen-Nachricht und Alphabet aus derselben Glyphendefinition, gemeinsame Zuordnung gleicher Zeichen und alternative Texteingabe.
- Fotospur mit lokalem persönlichen Hinweis oder mündlicher Gastgeberhilfe.
- Wiederverwendbare Walzenmechanik, Tresoröffnung, Siegel I, Rückkehr und leuchtende zweite Nuss.
- Automatische versionierte Speicherung, Inventar, Journal, dreistufige Hinweise, Gastgeberfreigaben, Klang-/Animationsdienste und reduzierte Bewegung.

Kapitel II ist vollständig spielbar: ein Kleiderkammer-Logikrätsel (neun Kleidungsstücke, drei Haselnüsse, Hinweisbrief) mit drei Verwandlungen, drei Zielrunden, sechs befragbare Gäste mit zwölf gespeicherten Aussagen, zwei Grundspuren und kategorienweise Beweisführung, drei Kreativitätsvorgaben mit je einem Neuwurf sowie Märchentruhe/Siegel II. Alle sieben Gäste-PNGs inklusive enttarnter Eule sind eingebunden. Vorgaben, Teilfortschritt und Eingaben bleiben beim Neuladen erhalten.

Nach Siegel II öffnet die dritte Nuss das Winterdorf. Antippen eines Weges startet die automatische Bewegung; goldene Eingangspunkte führen zu Gebäuden. „Direkte Ortsauswahl“ bietet dieselben Zugänge ohne Gehbedienung. Dorfkarte und Spielfigur verwenden die vorhandenen Rasterillustrationen. Die Werkstatt ist ein Basteltisch mit sichtbaren Holzstempeln, Stempelkissen und Musterbuch: Kranzstempeln (nur die Motive zählen), geometrische Papierüberlagerung auf Goldfolie und freie Kartengestaltung. Vollendete Karte → Schatulle → Papierschlüssel → Kirche.

In der Werkstatt: Motiv wählen, Stempelkissen antippen, auf dem Papier eine Position setzen und „Abdruck bestätigen“. Vorhandenen Abdruck antippen und danach ein neues Ziel antippen oder ziehen. Große Dreh-/Bewegungstasten, Elementliste, Rückgängig/Wiederholen und bestätigtes Zurücksetzen je Arbeit ergänzen die Bedienung. Am iPad stehen Papier, scrollbare Werkzeuge und Musterbuch nebeneinander. Die Karte wird ohne Schönheitsbewertung geprüft und lokal als JSON gespeichert; das Notizbuch zeigt sie später erneut. Kein Upload. PNG-Export ist aufgeschoben.

In der Kirche: Orgel und Brief untersuchen → fünf Weihnachtsweisen gemeinsam zuordnen → Symbol-Ziffern-Paare ins Journal → fünf musikalische Memory-Paare → geschnitzte Symbolleiste → fünfstelliger Orgelcode → drei Glockenfolgen → Maschinenhausschlüssel aufnehmen. Falsche Memory-Paare werden erst nach bewusster Bestätigung verdeckt. Gefundene Paare und absolvierte Glockenrunden bleiben erhalten; Wiederholungen und Hilfen sind unbegrenzt. Textindizien, sichtbare Symbolfolgen und geführtes Nachspielen ermöglichen stummes Spielen.

Im Maschinenhaus: Das linke Musikpult öffnet eine tatsächlich editierbare 4×8-Schrittmatrix. Referenz und eigene Sequenz laufen je zweimal, mit Solo-Funktionen und optionaler visueller Referenzhilfe. Reparierte Kontakte bleiben fest aktiv. Alle 32 Felder werden gemeinsam geprüft, zusätzliche Schalter verhindern Erfolg. Danach fährt der vorhandene Modellzug dekorativ an, vier rote Lampen leuchten und „BEDIENUNG NUR ZU ZWEIT“ schaltet die Kooperationsmaschine frei. Ihre vier Prüfmodule, Siegel III und Finale sind noch nicht implementiert.

## Audio

Die zehn unveränderten HymnKey-MP3s liegen lokal unter assets/audio/christmas/. Es gilt die projektspezifische Genehmigung in [AUDIO-SOURCES.md](AUDIO-SOURCES.md). Quellenhinweis im Musikabschluss (der frühere Quellen-Menüpunkt in den Einstellungen ist entfernt): „Musikalische Begleitung: HymnKey – mit freundlicher Genehmigung, hymnkey.com“.

Aufnahmen laden erst nach Antippen einer Hörprobe. Es spielt immer nur eine Aufnahme bzw. ein elektronischer Ablauf. Schließen, Szenenwechsel, Tab-Verlust, Seitenverlassen und neuer Start stoppen die Wiedergabe. Fehlende Dateien bieten ein Textindiz; es werden keine erfundenen Weihnachtsmelodien als Ersatz gespielt. Glocken und die originale elektronische Mini-Komposition entstehen ausschließlich durch Web Audio API.

**Hörprüfung noch offen:** Dateistruktur, Laufzeiten und unveränderte Bytes aller zehn Dateien wurden geprüft. Verlässliche Hörprüfung der musikalischen Einstiegspunkte war hier nicht möglich. Gemäß PUZZLES.md v0.6 starten die bis zu 25 Sekunden langen Hörproben deshalb bei 0; „Ganz anhören“ erlaubt die vollständige Aufnahme inklusive Vorspiel. [docs/AUDIO-REVIEW.md](docs/AUDIO-REVIEW.md) enthält den Prüfstand und die Schritte für die spätere Auswahl geeigneter Startpunkte.

## Öffentliche Version und GitHub Pages

Öffentlicher Spiellink: https://simfischer.github.io/Das-Geheimnis-der-drei-N-sse/

Status: aktiv. Der öffentliche Spielstart mit Herrenhaus, Eingang, Brief und Inventar wurde geprüft. Die folgenden Schritte beschreiben die Konfiguration für eine erneute Einrichtung; eine zusätzliche Aktivierung ist derzeit nicht nötig.

1. Im Repository Settings → Pages öffnen.
2. Unter Build and deployment als Source „Deploy from a branch“ wählen.
3. Branch „main“, Ordner „/(root)“ wählen und Save drücken.
4. Den erfolgreichen Pages-Build unter Actions abwarten, anschließend den oben genannten Link prüfen.
5. Bei 404 Deploymentstatus kontrollieren und exakt den Repository-Unterpfad benutzen.

Dies entspricht der [GitHub-Anleitung zur Veröffentlichungsquelle](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Die statische App benötigt keinen Build und keine Secrets. .nojekyll verhindert eine unnötige Jekyll-Verarbeitung.

Vor jedem Release zusätzlich zu `npm test` im Git-Checkout ausführen:

~~~sh
npm run check:publish
~~~

Dieser Check benutzt die tatsächlich versionierten Dateipfade (`git ls-files`), verfolgt statische und wörtliche dynamische Modulimporte ab index.html und prüft das Asset-Manifest samt exakter Groß-/Kleinschreibung. Eine nur lokal vorhandene, unversionierte Datei lässt die Prüfung fehlschlagen. Bei API-Checkouts ohne .git lässt sich der tatsächliche Git-Dateibaum als JSON-Liste über `node scripts/check-publish.mjs --files-json <datei>` prüfen. Anschließend den erfolgreichen Pages-Deploymentlauf und den öffentlichen Spielstart kontrollieren.

Der Startfehler vom 13.12.2026 wurde durch die im Repository fehlende Datei js/mechanics/paper-rules.js verursacht: 404 brach den gesamten Modulgraphen ab, noch bevor die Anwendung ihre Szene oder Menüaktionen aufbauen konnte. Das Modul ist ergänzt. Eine separate Bootstrap-Datei ohne statische Imports fängt jetzt Lade- und Initialisierungsfehler ab und zeigt eine verständliche Meldung mit Wiederholen-Knopf. Schon das HTML enthält einen Lade-/Neuladehinweis für den Fall, dass auch der Bootstrap nicht geladen werden kann. Spielstände werden dabei nicht gelöscht.

## Vorbereiten und spielen

1. Auf dem später verwendeten iPad die Spieladresse öffnen.
2. Einstellungen öffnen und fünfmal auf die Überschrift „Einstellungen“ tippen. Alternativ #gastgeber an die Spieladresse anhängen.
3. Sitzungscode: **Simon**. Dies schützt nur vor versehentlichen Spoilern; es ist keine Authentifizierung.
4. Persönlichen Fotohinweis eingeben und lokal speichern. Er wird separat vom Spielstand nur im Browser dieses Geräts gespeichert, niemals ins Repository oder an einen Server übertragen. Ohne Konfiguration nennt der Gastgeber das Foto mündlich.
5. Zwei Tresorkarten aus dem Gastgeberbereich bzw. PUZZLES.md in den Foto-Umschlag legen. Bei unzugänglichem Versteck persönlich übergeben.
6. Für Kapitel II den vierstelligen Märchentruhen-Code im Gastgeberbereich festlegen (Standard 2412) und denselben Code auf den zweiten Umschlag schreiben. Diese Konfiguration wird separat nur im lokalen Browser gespeichert.
7. Gastgeberbereich sperren; Brief lesen. Die Nuss gibt einen Schlüssel. In der Tasche auswählen, danach Arbeitszimmertür antippen. Dasselbe Prinzip öffnet später die Stern-Schublade.

Der Gastgeber kann einzelne Stationen einschließlich ihrer Voraussetzungen freigeben. Reset löscht nach Bestätigung nur den Spielstand; der lokale Fotohinweis bleibt erhalten. Zum Entfernen den Hinweis leeren und erneut speichern.

Speicherung gilt für diesen Browser und diese Origin. Bei gesperrtem Speicher bleibt das Spiel im RAM bedienbar und meldet das deutlich. Ungültige, fremde oder unbekannt versionierte Daten werden nicht überschrieben; ein bestätigter Reset im Gastgeberbereich erlaubt einen Neuanfang. Schema 4/contentVersion phase3b-1 ergänzt Liedzuordnungen, einmal gemischte Kartenordnung, gefundene/aufgedeckte Paare, Orgelwalzen, Glockenrunden und Sequencer-Matrix. Schema 1/phase1-1, 2/phase2-1 und 3/phase3a-1 werden gezielt erweitert, ohne bestehende Rätsel, Inventar, Karte oder Dorfposition zu verlieren. Storage-Schlüssel unverändert. Audiodaten, laufende Timer und Abspielcursor werden nicht gespeichert; nach Reload startet kein Klang automatisch. Bereits verdiente Schlüssel bleiben unabhängig von einer unterbrochenen Belohnungsanimation erreichbar.

## Inhalte und Grafiken austauschen

- data/game.js und data/chapter2.js: Texte, sämtliche Dialoge, Rätselparameter, Hinweise und Gegenstände.
- data/scenes.js: Hintergründe, Hotspots und Aktionen. Bildbasis 1200×900, Hotspots in Prozent derselben Fläche.
- assets/scenes/: alle zehn Innen-/Außenillustrationen und winterdorf.webp aktiv. Die ursprünglichen SVG-Platzhalter bleiben unverändert. Hintergrund und Trefferfläche bleiben getrennt.
- data/workshop.js: Muster, Masken, Motive, Farben, Texte und Hinweise. js/mechanics/paper-rules.js: Matching/Masken/Kartenprüfung; js/ui/paper-art.js: gemeinsame SVG-Definitionen für Vorlage und Werkstück.
- data/village.js: Wege, Grundrisse, Kollisionen, Eingänge und Startposition. js/core/navigation.js: isolierte Wegfindung; js/ui/village.js: Bewegung mit Abbruch/Cleanup. Finale Dorfillustration und Figur über VILLAGE_ART + Manifest austauschbar.
- js/core/workshop.js: zentrale Freigaben, Dokumenthistorie und einmaliger Schlüssel. js/ui/workshop.js: Atelier/Animation; js/ui/chapter3.js: Szenenanschluss und Journal.
- data/music.js: zehn Titel/Pfade/Textindizien, Hörprobenparameter, Symbole, Glockenfolgen, Instrumente und Zielmatrix. js/core/music.js: zentrale Prüfungen, Freigaben und Invarianten. js/core/audio.js: gemeinsame Medien-/Syntheseverwaltung, AudioContext-Scheduling und Abbruch.
- js/mechanics/church-music.js und sequencer.js: Bedienung ohne eigene Fortschrittsverwaltung. js/ui/music-chapter.js: Brief, Schloss, Journal, Quellenhinweis und Belohnungsanimationen. Kirchen-/Maschinenhaus-Hotspots in data/scenes.js.
- [docs/WINTERDORF.md](docs/WINTERDORF.md) und [grafische Layoutvorlage](docs/winterdorf-layout.svg): verbindlicher räumlicher Bildvertrag; `node scripts/village-layout.mjs` regeneriert beide SVG-Karten aus demselben Datensatz.
- js/mechanics/: Waage, Chiffre, Walzenschloss, Kostüme, Zielspiel, Beweise, Kreativität. js/core/: Zustand, Speicherung, Eingabe, Szenen und Dienste.
- data/asset-manifest.js: tatsächlich vorhandene optionale PNG-Assets; nach neuen Uploads mit Sichtprüfung aktualisieren.
- [ASSETS.md](ASSETS.md): genaue Dateipfade, Layerverträge und Positionen. [ROADMAP.md](ROADMAP.md) und [TESTPLAN.md](TESTPLAN.md): nächster Umfang und Abnahme.

Kein privater Fotohinweis, keine Familienfotos und keine lokalen Save-Daten gehören in einen Commit. Vorhandene Hintergrund- und Gästeillustrationen werden unverändert verwendet. Fehlende Materialobjekte sind ausdrücklich Platzhalter; die drei Referenzbilder bleiben verbindlich. Kernobjekte benutzen keine Emojis.

## Gezielte Wiederverwendung

Die Quellen wurden für diese Implementierung erneut gelesen:

| Neue Datei | Übernommener / angepasster Kern |
|---|---|
| js/core/state.js | Spurenleser js/state.js: requiresAll/requiresAny/excludes; js/engine.js: deduplizierte Effekte, Commit 292d668567ca4e285f51d0e723785042be5111b8 |
| js/core/save.js | Spurenleser js/save.js: injizierbarer Storage, Typ-/ID-Validierung und Fehlerfallback; dasselbe Commit, neues Gesamtschema |
| js/ui/dom.js | Spurenleser js/app.js: ein Dialog mit Fokus-Rückgabe; dasselbe Commit |
| js/mechanics/lock.js | Rettet-das-Krippenspiel js/engine.js STEP.dial und js/acts.js act3Rings: zyklische Auf/Ab-Walzen; Commit 467bd9261122b44cd2fe191ed8954771ee32b859, nun konfigurierbare ID-Listen |
| js/core/navigation.js | Rettet-das-Krippenspiel js/walk.js Walk.create: Raster-Breitensuche mit acht Nachbarn, Eckprüfung und Sichtlinienglättung; gleicher Commit. Als reines Modul ohne alte Engine extrahiert. Nächstes freies Rasterfeld per minimaler Entfernung statt begrenzter Ringsuche. |
| js/core/music.js und js/mechanics/church-music.js | Escape-Room-10-Gebote bonus-echo.js, Commit 1f7d36a7aa72b9712ceb2c15167878e9b639cd13: Runden-/Positionsprüfung, Eingabesperre, Wiederholung und Cleanup gezielt angepasst. Explizite Folgen ersetzen die dortige Präfixlogik. Audio-Scheduling neu über gemeinsamen Dienst. |
| data/music.js shuffleCards | Fisher-Yates mit injizierbarem Zufall aus core.js desselben Quellcommits; Kartenordnung einmal erzeugen und speichern. |

Die Waage, Pigpen-Bedienung und gemeinsame Pointer-Abbruchlogik sind gemäß REUSE.md neue Bausteine. Keine alte Engine oder ganze Anwendung wurde importiert. Die bestehenden vier Quellrepositories wurden nicht verändert.

## Validierung

57 automatisierte Tests bestanden. Alle bisherigen 55 bleiben erhalten; ergänzend sind Vollbildwechsel, Browser-Fallback, bestätigter Neustart mit erhaltenen Einstellungen/Gastgeberangaben sowie Abbruch laufender Animationen und Dialoge geprüft. Der vollständige Zustandspfad reicht weiterhin bis zur Kooperationsfreigabe. Siehe TESTPLAN.md für genaue Grenzen.

Im Browser bei 1024×768: Kirche vom Phase-3A-Spielstand bis zur Kooperationsfreigabe durchgespielt, einschließlich falschem Memory-Paar und Reload, allen fünf Paaren, Glocken-Checkpoint, Bearbeitung/Speicherung der Matrix, Solo/Referenz und Zurückweisen eines zusätzlichen Schalters. Audiodienst zusätzlich mit kontrollierter Uhr und simulierten Tab-/Fokuswechseln geprüft. Reale Safari-Hör-/Gerätetests bleiben erforderlich.

Im Browser wurden alle Kapitel-II-Stationen bis zum zweiten Siegel durchgespielt, einschließlich Wiederaufnahme mitten in Verwandlungen, Zielrunden und Kreativitätsvorgaben. Alle sechs Gäste wurden zu beiden Themen befragt. Fehlerhafte Belege wurden abgewiesen, gültige Beweise enthüllten die Hüterin. Nach erneutem Laden blieb die dritte Nuss freigeschaltet. Die Kapitel-I-Hotspots und das Layout bei 1024×768 wurden nach Bildintegration erneut geprüft.

Noch auf dem echten iPad/Safari abzunehmen: Finger-Drag mit Capture-Abbruch, Browserleisten und Hochformat, Audio nach Sperren/Tabwechsel, lokale Speicherrestriktionen und reduzierte Bewegung. Chromium mit kleinerem Viewport ersetzt keinen Safari-Gerätetest. Die lokale Fotosuche und der vorbereitete Umschlag benötigen einen realen Gastgeber-Testlauf.

Maßgeblich für Kapitel I ist PUZZLES.md (Version 0.3 zum Implementierungsstart, vor Commit mit Version 0.5 abgeglichen: Kapitel-I-Details unverändert). Die irrtümliche feste Buchstabenanzahl aus dessen Klammerhinweis wird nicht übernommen: die Glyphen werden aus dem tatsächlichen Text erzeugt. GAME-DESIGN.md und die parallel gepflegten Spezifikationen bleiben unverändert.


## Phase 3B+ · Märchenhafte Überarbeitung

Die Spielhülle verwendet warme Pergamentfarben, Walnussholz, Antikgold und dezentes Rot. Cormorant Garamond und Lora sind lokal mit SIL-OFL-Lizenzen eingebunden; Quellen unter assets/fonts/. Tasche, Notizbuch und Laterne nutzen die gelieferten Illustrationen.

Raumwechsel liegen jetzt als gemalte Eingangstüren oder beschriftete goldene Wege in der Szene. Nach dem Brief leuchtet die erste Nuss; nach Schlüsselaufnahme führt ein kurzer Hinweis zur Tasche und nach Auswahl zum Arbeitszimmerweg. Gegenstände anwenden: Tasche öffnen → Gegenstand wählen → Ziel im Raum antippen.

Hallentisch, Kisten-/Tresor-/Märchentruhenlayer und historische Rasterwaage sind überarbeitet. Waage weiterhin mit neun Münzen, unveränderten Gewichten und zwei gültigen Wägungen pro Versuch; die grafischen Schalen und die großen Ablagefelder akzeptieren dieselben Aktionen. Zahlen und Rätselsymbole bleiben Code. Die Ankleidefigur ist eingebunden; noch fehlende Werkstattmaterialien bleiben austauschbar. ASSETS.md enthält den tatsächlichen Lieferstand.

Alle bisherigen Spielstände bleiben kompatibel (unverändertes Schema 4 / Inhaltskennung phase3b-1). Keine Änderung von Lösungen oder Freischaltbedingungen. 47 Tests bestanden; tatsächliche Screenshots bei 1024×768 und Prüfumfang siehe TESTPLAN.md. **Phase 3C und Finale beginnen erst nach persönlicher Abnahme von 3B+.** Reale Safari-/Hörabnahme und ausstehende Materiallieferungen bleiben offen.


## Bedienkomfort und Einstellungen

- Der dezente Vier-Ecken-Knopf in der oberen Menüleiste startet bzw. beendet Vollbild. Escape und browserseitige Änderungen aktualisieren Symbol und Beschriftung. Immer das gesamte Dokument einschließlich Menü und Dialogen; Szenen bleiben proportional im 4:3-Bildraum, ohne Beschneiden. Dynamische Bildschirmhöhe und sichere Ränder werden berücksichtigt.
- Bei fehlender Unterstützung oder abgelehnter Freigabe erscheint ein kurzer Hinweis. Auf dem iPad in Safari: Teilen → Zum Home-Bildschirm (gegebenenfalls unter Mehr) → falls angeboten Als Web-App öffnen. Anschließend über das neue Symbol starten. Kein Offlinebetrieb versprochen; reale Safari-/Home-Bildschirm-Abnahme bleibt erforderlich. Feature-Erkennung statt Geräteannahmen. Grundlagen: [Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API), [Apple: Website auf dem iPad als App öffnen](https://support.apple.com/de-at/guide/ipad/ipad8f1f7a29/ipados).
- Einstellungen → **Spielstand zurücksetzen** öffnet die Sicherheitsabfrage mit **Abbrechen** und **Neu beginnen**. Erst Neu beginnen ersetzt den Spielstand atomar durch einen frischen Anfang am Herrenhaus. Inventar, Notizbuch, Rätsel und Freischaltungen werden geleert; Audio, Animationen und Dorfbewegung gestoppt. Lautstärke, Stummmodus, reduzierte Bewegung, Fotohinweis und Truhencode bleiben bestehen. Der versteckte Gastgebermodus bleibt erreichbar und verwendet denselben bestätigten Reset. Es werden weder localStorage.clear noch fremde Speichereinträge gelöscht.
- Der Menüpunkt Quellen und Mitwirkende ist entfernt. [REUSE.md](REUSE.md), [AUDIO-SOURCES.md](AUDIO-SOURCES.md), [Schriftquellen und Lizenzen](assets/fonts/README.md) und beide OFL-Dateien bleiben vollständig erhalten. Der bestehende HymnKey-Hinweis im Musikabschluss bleibt erhalten.

55 Tests bestehen. Vollbildeintritt und Rückkehr per Knopf/native Escape-Taste in aktivem Chrome-Tab sowie Reset/Abbrechen/Wiederaufnahme auf separater lokaler Testadresse geprüft. Keine Rätsel- oder Speicherformatänderung, kein Beginn von Phase 3C.


## Räumliche Integration der Figuren und Gegenstände

Der Maskenball verwendet größere erwachsene Gäste mit unterschiedlichen Bodentiefen statt einer gleichmäßigen Reihe. Montage anhand der tatsächlich sichtbaren PNG-Konturen; transparente Ränder bestimmen weder Körpergröße noch Bodenkontakt. Kleine Requisiten haben unabhängige große Touchflächen. Buch und Brief ruhen auf Kamin-/Fenstersims, die kleinere Märchentruhe steht frei auf dem Parkett. Eule und enttarnte Eule bleiben gleich groß am selben Fußpunkt.

Die Prüfung wurde auf alle bisherigen Räume übertragen, insbesondere Nüsse/Brief in der Halle, Ankleidefigur, Tresorschatten, Kirchenbuch und Zielscheibenmaterial. Details und reproduzierbare Alpha-Prüfung unter [ASSETS.md](ASSETS.md#raeumliche-montage). Echte Browserbilder bei 1024×768 und Prüfumfang in TESTPLAN.md. 57 Tests erfolgreich; Originaldateien, Dialoge, Rätsellösungen und Speicherformat unverändert.

Öffentliches Deployment dfced4b erfolgreich geprüft: 120 HTTP-Adressen erreichbar, Programmdateien passend zum Release; Start mit erhaltenem Spielstand, Brief, Raumwechsel, Tresordialog und Wiederaufnahme funktionieren. Reale iPad/Safari-Abnahme weiterhin offen.
