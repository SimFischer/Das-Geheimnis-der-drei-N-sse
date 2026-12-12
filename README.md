# Das Geheimnis der drei Nüsse

Phase 1: spielbarer Prolog und Kapitel I mit austauschbaren geometrischen Platzhaltern. HTML, CSS, SVG und Vanilla JavaScript; keine Installation von Laufzeitpaketen, kein Backend und keine externen Assets.

## Lokal starten

Node.js 22 oder neuer:

~~~sh
npm start
~~~

Dann http://127.0.0.1:4189 öffnen. Alternativ einen beliebigen statischen Webserver verwenden. ES-Module funktionieren nicht zuverlässig durch Doppelklick auf index.html.

~~~sh
npm test
~~~

GitHub Pages kann dieses Verzeichnis direkt ausliefern. Alle Spielpfade sind relativ; keine Buildstufe erforderlich. Die Pages-Veröffentlichung wurde in dieser Phase nicht eingerichtet.

## Enthalten

- Herrenhaus, Halle und Arbeitszimmer; proportionale Hotspots und austauschbare SVG-Hintergründe.
- Persönlicher Brief, erste Nuss, Schlüsselanwendung, drei Nusszustände und Siegelplätze.
- Neun Münzen mit Pointer-Drag und Tap-Alternative, tatsächliche Gewichte, zwei gültige Wägungen pro Versuch, Protokoll und kostenloser Neustart.
- Sternmünze zum Öffnen der Schublade, Pigpen-Nachricht und Alphabet aus derselben Glyphendefinition, gemeinsame Zuordnung gleicher Zeichen und alternative Texteingabe.
- Fotospur mit lokalem persönlichen Hinweis oder mündlicher Gastgeberhilfe.
- Wiederverwendbare Walzenmechanik, Tresoröffnung, Siegel I, Rückkehr und leuchtende zweite Nuss.
- Automatische versionierte Speicherung, Inventar, Journal, dreistufige Hinweise, Gastgeberfreigaben, Klang-/Animationsdienste und reduzierte Bewegung.

Kapitel II/III und das Geschenkfinale sind noch nicht implementiert. Die zweite Nuss ist nach Kapitel I freigeschaltet und zeigt dies an; sie startet noch kein weiteres Kapitel.

## Vorbereiten und spielen

1. Auf dem später verwendeten iPad die Spieladresse öffnen.
2. Einstellungen öffnen und fünfmal auf die Überschrift „Einstellungen“ tippen. Alternativ #gastgeber an die Spieladresse anhängen.
3. Sitzungscode: **Simon**. Dies schützt nur vor versehentlichen Spoilern; es ist keine Authentifizierung.
4. Persönlichen Fotohinweis eingeben und lokal speichern. Er wird separat vom Spielstand nur im Browser dieses Geräts gespeichert, niemals ins Repository oder an einen Server übertragen. Ohne Konfiguration nennt der Gastgeber das Foto mündlich.
5. Zwei Tresorkarten aus dem Gastgeberbereich bzw. PUZZLES.md in den Foto-Umschlag legen. Bei unzugänglichem Versteck persönlich übergeben.
6. Gastgeberbereich sperren; Brief lesen. Die Nuss gibt einen Schlüssel. In der Tasche auswählen, danach Arbeitszimmertür antippen. Dasselbe Prinzip öffnet später die Stern-Schublade.

Der Gastgeber kann einzelne Stationen einschließlich ihrer Voraussetzungen freigeben. Reset löscht nach Bestätigung nur den Spielstand; der lokale Fotohinweis bleibt erhalten. Zum Entfernen den Hinweis leeren und erneut speichern.

Speicherung gilt für diesen Browser und diese Origin. Bei gesperrtem Speicher bleibt das Spiel im RAM bedienbar und meldet das deutlich. Ungültige, fremde oder unbekannt versionierte Daten werden nicht überschrieben; ein bestätigter Reset im Gastgeberbereich erlaubt einen Neuanfang. Version 1 ist das erste implementierte Schema; es gibt noch keine ältere Implementierung, die migriert werden müsste. Spätere Schemaversionen benötigen explizite Migrationen.

## Inhalte und Grafiken austauschen

- data/game.js: Texte, Symbole, Lösung, Hinweise und Gegenstände.
- data/scenes.js: Hintergründe, Hotspots und Aktionen. Bildbasis 1200×900, Hotspots in Prozent derselben Fläche.
- assets/scenes/: einfache funktionale SVG-Platzhalter; später durch passende SVG-, WebP- oder PNG-Dateien ersetzen und Dateipfad in data/scenes.js anpassen. Hintergrund und Trefferfläche bleiben getrennt.
- js/mechanics/: Waage, Chiffre, Walzenschloss; js/core/: Zustand, Speicherung, Eingabe, Szenen und Dienste.

Kein privater Fotohinweis, keine Familienfotos und keine lokalen Save-Daten gehören in einen Commit. Die mitgelieferten Grafiken bestehen nur aus einfachen geometrischen Formen und ersetzen keine endgültige Art Direction. Kernobjekte benutzen keine Emojis.

## Gezielte Wiederverwendung

Die Quellen wurden für diese Implementierung erneut gelesen:

| Neue Datei | Übernommener / angepasster Kern |
|---|---|
| js/core/state.js | Spurenleser js/state.js: requiresAll/requiresAny/excludes; js/engine.js: deduplizierte Effekte, Commit 292d668567ca4e285f51d0e723785042be5111b8 |
| js/core/save.js | Spurenleser js/save.js: injizierbarer Storage, Typ-/ID-Validierung und Fehlerfallback; dasselbe Commit, neues Gesamtschema |
| js/ui/dom.js | Spurenleser js/app.js: ein Dialog mit Fokus-Rückgabe; dasselbe Commit |
| js/mechanics/lock.js | Rettet-das-Krippenspiel js/engine.js STEP.dial und js/acts.js act3Rings: zyklische Auf/Ab-Walzen; Commit 467bd9261122b44cd2fe191ed8954771ee32b859, nun konfigurierbare ID-Listen |

Die Waage, Pigpen-Bedienung und gemeinsame Pointer-Abbruchlogik sind gemäß REUSE.md neue Bausteine. Keine alte Engine oder ganze Anwendung wurde importiert. Die bestehenden vier Quellrepositories wurden nicht verändert.

## Validierung

Acht automatisierte Node-Tests bestanden: vollständiger Spielpfad, alle neun möglichen leichten Münzen in der Gewichtslogik, ungültige Wägungen, isolierter Neustart, Chiffre-Zuordnung/Normalisierung, Eindeutigkeit aller 24 Tresorpermutationen, Speicher-Roundtrip und korrupte/gesperrte Daten, Pointer-Tap/Drag/Cancel/Abort. Wiederholte Freigaben und Siegeleinsätze erzeugen keine Duplikate.

Im Chromium-Browser wurde der tatsächliche Weg vom Eingang über Brief, Schlüssel, zwei Wägungen, Sternmünze, Schublade, Chiffre, Fotohinweis bis zur Tresoröffnung durchgespielt. Gemeinsame W-Zuordnung an beiden Vorkommen bestätigt. Danach Wiederaufnahme in der Halle, zweite Nuss, Siegeleinsatz, erneutes Neuladen und Wägungsprotokoll geprüft. Gastgeberzugang und Funktionen sichtbar geprüft. Keine Konsolenfehler im abschließenden Lauf. Layout zusätzlich bei 1024×768 angesehen.

Noch auf dem echten iPad/Safari abzunehmen: Finger-Drag mit Capture-Abbruch, Browserleisten und Hochformat, Audio nach Sperren/Tabwechsel, lokale Speicherrestriktionen und reduzierte Bewegung. Chromium mit kleinerem Viewport ersetzt keinen Safari-Gerätetest. Die lokale Fotosuche und der vorbereitete Umschlag benötigen einen realen Gastgeber-Testlauf.

Maßgeblich für Kapitel I ist PUZZLES.md (Version 0.3 zum Implementierungsstart, vor Commit mit Version 0.5 abgeglichen: Kapitel-I-Details unverändert). Die irrtümliche feste Buchstabenanzahl aus dessen Klammerhinweis wird nicht übernommen: die Glyphen werden aus dem tatsächlichen Text erzeugt. GAME-DESIGN.md und die parallel gepflegten Spezifikationen bleiben unverändert.
