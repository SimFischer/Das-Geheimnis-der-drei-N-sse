# Das Geheimnis der drei Nüsse

Phase 3A: spielbarer Prolog, Kapitel I–II und Beginn von Kapitel III bis zur geöffneten Kirchentür. Mit begehbarem Winterdorf und vollständiger Papierwerkstatt. HTML, CSS, SVG und Vanilla JavaScript; keine Laufzeitpakete, kein Backend und keine externen Assets.

## Lokal starten

Node.js 22 oder neuer:

~~~sh
npm start
~~~

Dann http://127.0.0.1:4189 öffnen. Alternativ einen beliebigen statischen Webserver verwenden. ES-Module funktionieren nicht zuverlässig durch Doppelklick auf index.html.

~~~sh
npm test
~~~

GitHub Pages kann dieses Verzeichnis direkt ausliefern. Alle Spielpfade sind relativ; keine Buildstufe erforderlich. Eine .nojekyll-Datei ist vorhanden. Die Pages-Aktivierung benötigt die unten beschriebenen Repository-Einstellungen; sie wurde mit den verfügbaren Werkzeugen nicht aktiviert.

## Enthalten

- Herrenhaus, Halle und Arbeitszimmer mit den vorhandenen WebP-Illustrationen; proportionale, zurückhaltende Hotspots. „Objekte zeigen“ blendet auf Wunsch Beschriftungen ein.
- Persönlicher Brief, erste Nuss, Schlüsselanwendung, drei Nusszustände und Siegelplätze.
- Neun Münzen mit Pointer-Drag und Tap-Alternative, tatsächliche Gewichte, zwei gültige Wägungen pro Versuch, Protokoll und kostenloser Neustart.
- Sternmünze zum Öffnen der Schublade, Pigpen-Nachricht und Alphabet aus derselben Glyphendefinition, gemeinsame Zuordnung gleicher Zeichen und alternative Texteingabe.
- Fotospur mit lokalem persönlichen Hinweis oder mündlicher Gastgeberhilfe.
- Wiederverwendbare Walzenmechanik, Tresoröffnung, Siegel I, Rückkehr und leuchtende zweite Nuss.
- Automatische versionierte Speicherung, Inventar, Journal, dreistufige Hinweise, Gastgeberfreigaben, Klang-/Animationsdienste und reduzierte Bewegung.

Kapitel II ist vollständig spielbar: drei Kostümverwandlungen, drei Zielrunden, sechs befragbare Gäste mit zwölf gespeicherten Aussagen, zwei Grundspuren und kategorienweise Beweisführung, drei Kreativitätsvorgaben mit je einem Neuwurf sowie Märchentruhe/Siegel II. Alle sieben Gäste-PNGs inklusive enttarnter Eule sind eingebunden. Vorgaben, Teilfortschritt und Eingaben bleiben beim Neuladen erhalten.

Nach Siegel II öffnet die dritte Nuss das Winterdorf. Antippen eines Weges startet die automatische Bewegung; goldene Eingangspunkte führen zu Gebäuden. „Direkte Ortsauswahl“ bietet dieselben Zugänge ohne Gehbedienung. Die Werkstatt enthält Kranzstempeln, geometrische Papierüberlagerung und freie Kartengestaltung. Vollendete Karte → Schatulle → Papierschlüssel → Kirche zugänglich. Kircheninnenraum, Musikstationen, Maschinenhaus und Finale folgen später.

In der Werkstatt: Motiv wählen, Stempelkissen antippen, auf dem Papier eine Position setzen und „Abdruck bestätigen“. Vorhandenen Abdruck antippen und danach ein neues Ziel antippen oder ziehen. Große Dreh-/Bewegungstasten, Elementliste, Rückgängig/Wiederholen und bestätigtes Zurücksetzen je Arbeit ergänzen die Bedienung. Am iPad stehen Papier, scrollbare Werkzeuge und Musterbuch nebeneinander. Die Karte wird ohne Schönheitsbewertung geprüft und lokal als JSON gespeichert; das Notizbuch zeigt sie später erneut. Kein Upload. PNG-Export ist aufgeschoben.

## GitHub Pages veröffentlichen

Vorgesehener öffentlicher Spiellink: https://simfischer.github.io/Das-Geheimnis-der-drei-N-sse/

Aktivierungsstatus: vorbereitet, noch nicht als live bestätigt. Der verbundene GitHub-Connector stellt keine administrative Pages-Methode bereit; die lokale GitHub-CLI ist nicht angemeldet. Es wurde deshalb keine zusätzliche Anmeldung angefordert.

1. Im Repository Settings → Pages öffnen.
2. Unter Build and deployment als Source „Deploy from a branch“ wählen.
3. Branch „main“, Ordner „/(root)“ wählen und Save drücken.
4. Den erfolgreichen Pages-Build unter Actions abwarten, anschließend den oben genannten Link prüfen.
5. Bei 404 Deploymentstatus kontrollieren und exakt den Repository-Unterpfad benutzen.

Dies entspricht der [GitHub-Anleitung zur Veröffentlichungsquelle](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Die statische App benötigt keinen Build und keine Secrets. .nojekyll verhindert eine unnötige Jekyll-Verarbeitung.

## Vorbereiten und spielen

1. Auf dem später verwendeten iPad die Spieladresse öffnen.
2. Einstellungen öffnen und fünfmal auf die Überschrift „Einstellungen“ tippen. Alternativ #gastgeber an die Spieladresse anhängen.
3. Sitzungscode: **Simon**. Dies schützt nur vor versehentlichen Spoilern; es ist keine Authentifizierung.
4. Persönlichen Fotohinweis eingeben und lokal speichern. Er wird separat vom Spielstand nur im Browser dieses Geräts gespeichert, niemals ins Repository oder an einen Server übertragen. Ohne Konfiguration nennt der Gastgeber das Foto mündlich.
5. Zwei Tresorkarten aus dem Gastgeberbereich bzw. PUZZLES.md in den Foto-Umschlag legen. Bei unzugänglichem Versteck persönlich übergeben.
6. Für Kapitel II den vierstelligen Märchentruhen-Code im Gastgeberbereich festlegen (Standard 2412) und denselben Code auf den zweiten Umschlag schreiben. Diese Konfiguration wird separat nur im lokalen Browser gespeichert.
7. Gastgeberbereich sperren; Brief lesen. Die Nuss gibt einen Schlüssel. In der Tasche auswählen, danach Arbeitszimmertür antippen. Dasselbe Prinzip öffnet später die Stern-Schublade.

Der Gastgeber kann einzelne Stationen einschließlich ihrer Voraussetzungen freigeben. Reset löscht nach Bestätigung nur den Spielstand; der lokale Fotohinweis bleibt erhalten. Zum Entfernen den Hinweis leeren und erneut speichern.

Speicherung gilt für diesen Browser und diese Origin. Bei gesperrtem Speicher bleibt das Spiel im RAM bedienbar und meldet das deutlich. Ungültige, fremde oder unbekannt versionierte Daten werden nicht überschrieben; ein bestätigter Reset im Gastgeberbereich erlaubt einen Neuanfang. Schema 3/contentVersion phase3a-1 ergänzt Dorfposition und Werkstattdokumente samt bis zu 25 Rückgängig-Schritten je Arbeit. Schema 1/phase1-1 und Schema 2/phase2-1 werden automatisch erweitert, ohne bestehende Rätsel, Inventar oder Hinweise zu verlieren. Der Storage-Schlüssel bleibt gleich. Belohnung und Animation sind getrennt: Nach Neuladen einer fertigen Karte wartet der Schlüssel weiter in der Schatulle.

## Inhalte und Grafiken austauschen

- data/game.js und data/chapter2.js: Texte, sämtliche Dialoge, Rätselparameter, Hinweise und Gegenstände.
- data/scenes.js: Hintergründe, Hotspots und Aktionen. Bildbasis 1200×900, Hotspots in Prozent derselben Fläche.
- assets/scenes/: acht vorhandene WebP-Hintergründe aktiv; Kirche und Maschinenhaus bleiben für später erhalten. Die ursprünglichen SVG-Platzhalter bleiben unverändert. Hintergrund und Trefferfläche bleiben getrennt.
- data/workshop.js: Muster, Masken, Motive, Farben, Texte und Hinweise. js/mechanics/paper-rules.js: Matching/Masken/Kartenprüfung; js/ui/paper-art.js: gemeinsame SVG-Definitionen für Vorlage und Werkstück.
- data/village.js: Wege, Grundrisse, Kollisionen, Eingänge und Startposition. js/core/navigation.js: isolierte Wegfindung; js/ui/village.js: Bewegung mit Abbruch/Cleanup. Finale Dorfillustration und Figur über VILLAGE_ART + Manifest austauschbar.
- js/core/workshop.js: zentrale Freigaben, Dokumenthistorie und einmaliger Schlüssel. js/ui/workshop.js: Atelier/Animation; js/ui/chapter3.js: Szenenanschluss und Journal.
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

Die Waage, Pigpen-Bedienung und gemeinsame Pointer-Abbruchlogik sind gemäß REUSE.md neue Bausteine. Keine alte Engine oder ganze Anwendung wurde importiert. Die bestehenden vier Quellrepositories wurden nicht verändert.

## Validierung

26 automatisierte Tests bestanden. Einschließlich unveränderter Kapitel-I/II-Regression, zusammenhängendem Zustandspfad vom frischen Prolog bis zur Kirche ohne Gastgeberfreigabe, Stempeltoleranzen, eindeutiger Maskenlösung, Kartenbedingungen, Migration beider Altversionen, Rückgängig/Wiederholen, Speicher-Roundtrip, Touch-Pointer-Vertrag und Erreichbarkeit aller Dorfziele. Siehe TESTPLAN.md für genaue Grenzen.

Im Browser wurden alle Kapitel-II-Stationen bis zum zweiten Siegel durchgespielt, einschließlich Wiederaufnahme mitten in Verwandlungen, Zielrunden und Kreativitätsvorgaben. Alle sechs Gäste wurden zu beiden Themen befragt. Fehlerhafte Belege wurden abgewiesen, gültige Beweise enthüllten die Hüterin. Nach erneutem Laden blieb die dritte Nuss freigeschaltet. Die Kapitel-I-Hotspots und das Layout bei 1024×768 wurden nach Bildintegration erneut geprüft.

Noch auf dem echten iPad/Safari abzunehmen: Finger-Drag mit Capture-Abbruch, Browserleisten und Hochformat, Audio nach Sperren/Tabwechsel, lokale Speicherrestriktionen und reduzierte Bewegung. Chromium mit kleinerem Viewport ersetzt keinen Safari-Gerätetest. Die lokale Fotosuche und der vorbereitete Umschlag benötigen einen realen Gastgeber-Testlauf.

Maßgeblich für Kapitel I ist PUZZLES.md (Version 0.3 zum Implementierungsstart, vor Commit mit Version 0.5 abgeglichen: Kapitel-I-Details unverändert). Die irrtümliche feste Buchstabenanzahl aus dessen Klammerhinweis wird nicht übernommen: die Glyphen werden aus dem tatsächlichen Text erzeugt. GAME-DESIGN.md und die parallel gepflegten Spezifikationen bleiben unverändert.
