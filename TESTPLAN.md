# Testplan und Prüfergebnisse · Phase 3B

Stand 13.12.2026. Die bisherigen Phase-2/3A-Prüfungen bleiben als Regression erhalten; ergänzende Phase-3B-Ergebnisse stehen am Ende.

## Automatisierte Abnahme

Ausführen: npm test (Node.js 22+). Keine Testbibliothek und keine Laufzeitabhängigkeiten notwendig.

| Bereich | Geprüfte Fälle |
|---|---|
| Kapitel-I-Regression | Brief/Nuss/Schlüssel, zwei Wägungen, Sternmünze, Schublade, Chiffre, Tresor, erstes Siegel und idempotente Vergabe |
| Gewichte | alle neun möglichen leichten Münzen, Gleichgewicht, ungültige Schalen, kein Verbrauch ungültiger Wägungen, isolierter Neustart |
| Chiffre/Tresor | 26 unterschiedliche Glyphen, globale Zuordnung, Umlaute/AE, keine Teilfreigabe; alle 24 Tresorpermutationen |
| Kapitel-II-Pfad | vollständige zentrale Aktionen von Nuss II über das Kleiderkammer-Logikrätsel (c2.place/c2.transform), Zielrunden, Beweise, Vorgaben und Code bis Siegel II/Nuss III |
| Kostüme | alle 27 Kombinationen je Anlass, nur richtige vollständige Kombination akzeptiert, keine vorzeitigen Zugänge |
| Zielen | echte Überlappung, bewegliches/festgehaltenes Ziel, beliebig viele Fehlversuche, bereits getroffene Ziele erhalten |
| Maskenball | alle sechs Kandidaten × sechs Garderobenbelege × sechs Terrassenbelege = 216 Kombinationen; exakt zwei akzeptierte Kombinationen: D+C+B und D+C+F |
| Bekannte Beweise | unbekannte Aussagen und fehlende Grundspuren reichen nicht; geleerte Auswahl verwendet keine vorherige unsichtbare Auswahl |
| Dialogdaten | alle zwölf Aussagen stimmen wortgetreu mit PUZZLES.md überein |
| Kreativität | Vorgaben speichern, nur ein Neuwurf pro Kategorie, kein Story-Score; Code inklusive führender Null konfigurierbar |
| Speicher | Migration Schema 1/phase1-1 nach Schema 2, Roundtrip mitten in II, beschädigte/unbekannte/gesperrte Daten, kein Überschreiben ungültiger Saves |
| Eingabe | Tap, Drag-Schwelle, Drop, Pointer-Abbruch, Keyboard-Klick und Abort-Cleanup |
| Szenen | alle Hotspots innerhalb der gemeinsamen proportionalen Bildfläche |

17 Tests bestanden. Keine alten Tests entfernt oder deaktiviert.

## Durchgeführte Browserprüfung

Chromium im eingebauten Browser, lokale statische Anwendung:

- Vorhandener Phase-1-Spielstand wurde ohne Fortschrittsverlust übernommen.
- Nuss II → Schlossportal → Kleiderkammer; alle drei Verwandlungen gespielt.
- Reload während der dritten Verwandlung: die zwei erledigten Anlässe und bereits gewählter Brautschleier blieben erhalten.
- Zielspiel: erster Treffer, Reload im zweiten Durchgang, Bewegung angehalten, drei Ziele einzeln per Tap/Schießen getroffen, Einladung erhalten.
- Ballsaal: beide Fundstücke untersucht, alle sechs Gäste zu beiden Themen befragt.
- Fehlerbeleg geprüft, anschließend korrekte Person mit C/Garderobe und B/Terrasse bestätigt; Enttarnung und Kreativitätsaufgabe zugänglich.
- Drei Vorgaben gewürfelt, eine neu gewürfelt; Reload führte mit erhaltenen Vorgaben zur Codeeingabe.
- Code 2412 öffnete Märchentruhe; Siegel II vergeben, Rückkehr zur Halle und Reload; dritte Nuss als freigeschalteter Ausblick bestätigt.
- Kapitel-I-Hotspots nach Bildintegration erneut geöffnet: Waage/protokollierte Ergebnisse und gelöste Schublade/Fotospur bleiben erreichbar.
- Simulation 1024×768: Halle und Arbeitszimmer mit proportionalen Trefferflächen und vollständiger Bildfläche angesehen. Kein Bild zugeschnitten.

Während dieses Laufs gefundene Fehler wurden korrigiert: Dialog-Build-Funktionen dürfen DOM-Elemente zurückgeben, ohne dass diese als Cleanup aufgerufen werden; Auswahlfelder haben eindeutige Beschriftungen; Ziele werden während Bewegung nicht mehr ständig als neue DOM-Knoten erzeugt. Hinweise/Fehler erscheinen auch innerhalb des aktiven Modals.

Die endgültigen Gästeillustrationen wurden nach ihrem parallelen Upload eingebunden und separat visuell geprüft. Weitere späte Assets erfordern erneut Manifest- und Sichtprüfung.

## Vor Veröffentlichung

- [x] GitHub Pages aktiv; erfolgreiche Veröffentlichung und öffentlich erreichbarer Spiellink beim Start-Hotfix direkt geprüft.
- [ ] Frischen Browserstand auf dem öffentlichen Repository-Unterpfad spielen; relative Pfade inklusive PNG/WebP prüfen.
- [ ] Reale Umschlagkarten und lokalen Truhencode abgleichen.
- [ ] Fotohinweis auf dem tatsächlichen iPad lokal hinterlegen; kein privater Inhalt im Repository.
- [ ] Gastgeberfreigaben, Resetbestätigung und alternative Lösungen mit Gastgeber proben.

## Ausstehende reale iPad-Safari-Abnahme

Die Viewportsimulation ersetzt diese Schritte nicht:

1. Modell, iPadOS-Version und Safari-Version protokollieren; Querformat mit sichtbaren/versteckten Browserleisten, anschließend Hochformat und Split View prüfen.
2. Münzen mit Finger ziehen und per Tap umlegen; Finger verlässt Fläche, zweiter Finger, pointercancel und Dialogwechsel während Geste. Keine doppelte Ablage oder zusätzliche Wägung.
3. Kostüm-Selects per Touch ändern; alle Teile sichtbar, keine unerreichbare Abgabetaste.
4. Zielen per Tap/Schusstaste, Drag/Loslassen sowie Tastatur. Große Trefferflächen, unendliche Versuche, Langsamer/Anhalten. Beim Sperren/Tabwechsel keine unbeabsichtigten Schüsse.
5. Sechs Figuren samt Maske, Namen und Fundstücken deutlich erkennbar. Schriftvergrößerung und lange Zeugenaussagen in den Auswahlfeldern prüfen.
6. Speichern/Neuladen nach jedem Belohnungstyp sowie mitten in Kostümwahl, Zielrunde, Zeugenauswahl, Würfeln und Codeeingabe. Bereits freigeschaltete Gegenstände bleiben einmalig.
7. Audio bewusst aktivieren, stummschalten, Lautstärke ändern; Sperrbildschirm, Tabwechsel und Wiederkehr. Kein Audiozwang zum Lösen.
8. Reduzierte Bewegung über Betriebssystem und Spieleinstellung; alle Belohnungen bleiben verständlich.
9. Speicherverweigerung/Quota simulieren; sichtbarer RAM-Fallback. Unbekannte Save-Version nicht unbemerkt überschreiben.
10. Vollständiger gemeinsamer Test bis zum zweiten Siegel mit echter Fotospur und erzählter Geschichte. Keine automatische Kreativitätsbewertung.

Der historische Phase-3A-Abnahmeweg endete an der Kirchentür. Phase 3B ergänzt nun Kirche und Sequencer; Kooperationsmodule, Siegel III und Finale bleiben ausgenommen.

## Phase 3A · durchgeführt am 13.12.2026

`npm test`: **26/26 bestanden**, einschließlich sämtlicher 17 bisheriger Tests; keine Tests entfernt oder deaktiviert.

| Prüfbereich | Automatisch überprüft |
|---|---|
| Zusammenhängender Spielweg | Frischer Prolog → tatsächliche Münzwägungen → Chiffre → Tresor → alle Verwandlungen/Zielrunden/Beweise/Vorgaben/Code → dritte Nuss → Werkstatt a/b/c → einmaliger Schlüssel → Dorf. Keine Gastgeberfreigabe in diesem Test. |
| Kranz | *Abgelöst durch die Basteltisch-Überarbeitung (siehe unten):* Nur noch Mindestanzahl je Motiv und Farbe (4 grüne Zweige, 4 rote Beeren, 1 goldener Stern). Position, Drehung und Zusatzabdrücke ohne Bedeutung. Fehlendes Pflichtmotiv oder falsche Farbe wird abgewiesen und benannt. |
| Papierlagen | Alle vier B-Drehstellungen bei A=0. Genau B=90° ergibt das originale Ziel-AND. Fehlende Lage ungültig. SVGs besitzen tatsächliche evenodd-Aussparungen. |
| Freie Karte | Drei verschiedene vorhandene Stempelmotive, zwei tatsächliche Stempelfarben, ein Stanzmotiv. Gelöschtes/außerhalb liegendes Motiv zählt nicht; Schleifen-/Papierfarbe ersetzt keine Tinte; Überlagerung erlaubt. |
| Dokumente | Rückgängig/Wiederholen, isolierter Teilreset, abgeschlossene andere Arbeit unverändert, Reload/Roundtrip in b und c sowie vor Schlüsselaufnahme. |
| Migration / Zugriff | Schema 1 und 2 werden in 3 übernommen; bestehende Kapitel/Inventare erhalten. Beschädigte Dokumente, verfrühte Kirche, fehlende Voraussetzungen und Hindernispositionen abgewiesen. |
| Dorf | Alle drei Ziele von Start und jedem Ziel erreichbar. Sämtliche geglätteten Segmente kollisionsfrei. Ungültiger Start und Antippen eines Gebäudeinneren ohne Eindringen. |
| Pointer | Touch-Pointer-Tap und Drag, Koordinatenumrechnung, pointercancel, Capture-Verlust, Fokusverlust und Abort. Abgebrochene Vorschau wird visuell zurückgesetzt; kein Commit der Vorschau. |

### Browserlauf

Chromium, lokale statische App, temporärer Viewport **1024×768** (anschließend zurückgesetzt):

- Bestehender Phase-II-Spielstand automatisch übernommen; dritte Nuss geöffnet und ins Dorf gewechselt.
- Dorf-Eingang angetippt: Figur lief automatisch zur Papierwerkstatt und betrat sie. Direkte Ortsauswahl ebenfalls benutzt.
- Alle neun Kranzabdrücke von Hand über Motiv/Kissen/Papiertap/Bestätigung gesetzt, Zweige mit 45°-Tasten gedreht; normale Prüfung schaltete b frei.
- Beide Papierlagen aufgelegt. Falsche 0°-Überlagerung wurde abgewiesen; B auf 90° gedreht, neu geladen, beide Lagen samt Drehstellung erhalten. Prüfung öffnete c.
- Karte mit Baum/Herz/Geschenk und drei Tinten sowie Stanzstern frei gestaltet. Motiv per Auswahl→Zieltap verschoben, vergrößert, Ebene geändert und gelöscht. Abschlussknopf nach Löschen gesperrt, nach Rückgängig wieder aktiv.
- Reload in der unfertigen Karte: vier Elemente, Größen/Positionen und Historie erhalten. Karte vollendet; Erfolgsdialog zeigte Faltung/Schatulle/Schlüssel. Schlüssel aufgenommen, Kirchentür meldete geöffnet.
- Notizbuch zeigte die gespeicherte Karte. Keine Warnungen oder Fehler in den Browserlogs dieses Laufs.
- Direkte Ortsauswahl zur Kirche, danach Reload: Figur exakt bei der gespeicherten Ankunftsposition (1200,530) wiederhergestellt.
- Neue Kisten-/Nuss-/Tresor-Gesamtbilder einzeln gesichtet und Manifest ergänzt. Halle und Arbeitszimmer bei 1024×768 erneut geprüft, keine fehlgeschlagenen Bildladungen oder Browserfehler. Kistenlayer oben im Hotspot verankert; Siegel relativ zu den Bildvertiefungen positioniert.

Der Browserlauf benutzt Maus-Pointer für die Tap-Alternative. Touch-Pointer-Abbruch wird zusätzlich automatisiert geprüft; dies ist keine Behauptung eines realen Finger-/Safari-Tests.

### Noch abzunehmen

- [ ] Auf echtem iPad/Safari Kranz und freie Karte per Finger ziehen und am goldenen Griff drehen, zweiten Finger aufsetzen, Fläche verlassen, Capture-Abbruch und Tabwechsel prüfen (Basteltisch ohne Werkzeugpalettenscroll).
- [ ] Dorfposition nach Sperren, Browserkill und Wiederaufnahme prüfen. Figur auf freiem Grund, keine weiterlaufende Route im Hintergrund.
- [ ] Browserleisten/Querformat/Split View: Papier, scrollbare Werkzeuge und Musterbuch erreichbar; kein unbeabsichtigtes Seitenscrollen beim Bearbeiten. `dvh`, `:has()` und SVG-evenodd auf Ziel-Safari bestätigen.
- [ ] Reduzierte Bewegung: Erfolg verständlich ohne Faltung/Partikel; Schlüsselaufnahme unabhängig von Animationsdauer und bei übersprungener/geschlossener Animation.
- [ ] Speicherquota/Privatmodus bei langer Karte und Historie; maximal 60 Elemente, je 25 Rückgängig-Schritte, kein Bild im Save. Bei Speicherverweigerung nur RAM und klare Meldung.
- [ ] Gemeinsamer Probelauf einschließlich realer Umschläge bis zur Kirche; tatsächliche Werkstattspielzeit (Ziel 7–10 Minuten) und Verständlichkeit der Masken prüfen.
- [ ] Endgültige Dorfillustration gegen [Layoutvertrag](docs/WINTERDORF.md) und alle Laufwege abnehmen, sobald geliefert.
- [ ] Öffentlichen GitHub-Pages-Unterpfad nach manueller Aktivierung testen. Lokaler Erfolg bestätigt noch kein Deployment.

## Phase 3B · durchgeführt am 13.12.2026

**40/40 Tests bestanden.** Alle 26 bestehenden Tests erhalten; der vorhandene normale Gesamtdurchlauf wurde um Kirche und Sequencer erweitert. Keine Tests entfernt oder deaktiviert.

| Prüfbereich | Automatisch überprüft |
|---|---|
| Zehn Lieder | Zehn eindeutige Titel/IDs/Pfade und ihre Zuordnung zu PUZZLES.md v0.6; fünf Symbol-Ziffern-Paare exakt. Textindizien ohne ausgeschriebenen Lösungstitel. Alle fünf Wahlmöglichkeiten je Notenblatt, gemeinsame Prüfung statt Einzelmarkierung. |
| Memory | Alle 25 möglichen Melodie-/Titelkombinationen: genau fünf richtige Paare. Einmalige Kartenmischung, falsches Paar bleibt offen bis Bestätigung, keine dritte Karte, gespeicherte Ordnung/aufgedeckte Karten/gefundenen Paare. |
| Orgel | Symbolreihenfolge aus gemeinsamer Datenquelle. Alle 120 Permutationen der fünf Ziffern: nur 52947 akzeptiert. Zugang erst nach beiden Musikaufgaben. |
| Glocken | C4/D4/E4/G4/A4; originale drei Folgen der Längen 3/5/7 inklusive Wiederholungen. Falsche Eingabe an jeder Position setzt nur aktuelle Eingabe zurück. Runden und Hilfen bleiben speicherbar, Schlüssel einmalig. |
| Sequencer | Zielmatrix und Startmatrix exakt; alle 32 einzelnen Abweichungen verhindern Erfolg. Vier feste Kontakte unveränderbar, übrige editierbar, Matrix-Roundtrip und einmalige Kooperationsfreigabe. |
| Original-Synthese | Bass Sägezahn/Tiefpass, Kick mit Frequenzabfall, Synth-Puls und Glockenspiel-Partialtöne. Korrekte Grundfrequenzen, keine Medien-/Sampledatei für elektronische Spuren. |
| Audio | Bedarfsladen, ein Besitzer, Aufnahmewechsel, Vorschaugrenze, Vollwiedergabe ab 0 auch bei künftig gesetztem Hörproben-Cue, fehlende Datei und Play-Verweigerung, kein synthetischer Liedersatz. Stop bei Abort und ausstehendem Context-Resume. |
| Scheduling / Lifecycle | AudioContext-Zeitpunkte, zwei Schleifendurchläufe, visueller Cursor im Stummmodus, keine Veränderung der Referenzmatrix. Simulierter Fokus-/Tab-Verlust, pagehide und Dialogwechsel stoppen Quellen/Timer/Cursor. Unterbrochener Context setzt nicht automatisch fort. |
| Speicher / Verlauf | Schema 3→4 erhält Werkstattkarte und Dorfposition; vorherige Migrationen weiter erfolgreich. Unmögliche Freigaben/Teilzustände abgewiesen. Keine Audiodaten oder Dateipfade im Save. |
| Gesamter Spielweg | Frischer Prolog → Kapitel I → II → Werkstatt a/b/c → Kirche mit beiden Musikaufgaben, Orgel und drei Glockenfolgen → Schlüssel → Sequencer → Kooperationsfreigabe, ohne Gastgeberfreigaben. Kein drittes Siegel vor Kooperationsrätsel. |

### Technische Datei-/HTTP-Prüfung

- Alle zehn lokalen Original-MP3s gegen Git-Blob-SHAs des Repositorys geprüft: bytegenau, zusammen 8.432.640 Byte. Frameformat und Laufzeiten geprüft, keine Originaldatei umkodiert oder verändert.
- Lokalen Vorschauprozess nach Serveränderung neu gestartet. MP3-HEAD: 200, audio/mpeg, richtige Länge. Range bytes=0-1: 206 mit zwei Bytes und korrektem Content-Range; ungültiger Bereich: 416. GitHub Pages stellt die Produktionsdateien statisch bereit; öffentlicher Deploymenttest weiterhin separat.
- Vorhandene Kirchen-/Maschinenhausbilder, Modellzug/Schlüssel und neu gelieferte Dorfkarte/Spielfigur visuell geprüft. Grafikmanifest behält parallele Uploads.

### Browserlauf

Chromium im eingebauten Browser, lokale statische App bei 1024×768; anschließend temporären Viewport zurückgesetzt:

- Bestehender Phase-3A-Spielstand übernommen, Kirche per Dorfziel betreten. Neue Innenraum-Hotspots und Bildfläche geprüft.
- Notenblätter: falsche Zuordnung meldete nur Anzahl. Stummmodus verwies aufs Textindiz; danach Original-Hörproben und Vollwiedergabe per bewusster Aktion gestartet/gewechselt/gestoppt. Alle fünf Zuordnungen normal abgegeben.
- Memory: fünf Paare mit Textindizien gespielt, mehrere falsche Paare bewusst wieder zugedeckt. Reload bei einem falschen offenen Paar bewahrte Ordnung und Karten; keine automatische Audio-Wiederaufnahme.
- Geschnitzte Leiste führte über fünf Walzen zum Code 52947 und Glockenspiel. Journal bewahrt die Zuordnungspaare.
- Glocken: Wiedergabe sperrte die Eingabe, sichtbare Hervorhebung geprüft; Stop/Slow/Guided und falsche Glocke geprüft. Nach erster Runde Reload, anschließend beide restlichen Folgen normal gespielt. Schlüssel aufgenommen und Maschinenhaus betreten.
- Matrix: Referenz/Solo mit visueller Hilfe zeigte Laufcursor, veränderte keine Nutzerschalter. Eigene Sequenz gestartet. Zwei gesetzte Schalter über Reload erhalten. Zusätzlicher falscher Schalter verhinderte Erfolg (3/4 Spuren), Entfernen löste Freischaltung aus.
- Modellzug, vier Lampen und Kooperationsschild erreichbar; Reload bewahrte den Zugang. Quellenhinweis im Musikabschluss vorhanden.
- Der erste lokale Modellzug-Ladefehler wurde durch Ergänzen der bereits im Repository vorhandenen Originaldatei behoben. Sicht-/Ladecheck nach dieser Korrektur separat wiederholt.
- Abschließender Sichtcheck: Modellzug und vorhandener Schlüssel laden vollständig; neue Dorfkarte und vergrößerte Spielfigur aktiv, keine fehlenden Bilder. Reduzierte Bewegung zeigte den Zug direkt im Endzustand. Alle fünf Ziffernpaare sichtbar, korrigierte Audioknöpfe mit heller Schrift; abschließende Browserlogs ohne Warnungen/Fehler.

Der eingebettete Browser wechselt beim Öffnen einer Hintergrund-Testtab nicht zuverlässig die Sichtbarkeit der ursprünglichen Seite. Daher wird daraus kein realer Tab-Verlust-Test behauptet. Die Lifecycle-Signale sind automatisiert geprüft; Safari-Gerätetest bleibt offen.

### Vor dem Geschenkabend noch offen

- [ ] **Hörprüfung aller zehn Originalaufnahmen und geeigneter Cue-Punkte:** aktuell dokumentierter Fallback 0/25 Sekunden plus Vollwiedergabe, preview.reviewed=false. [docs/AUDIO-REVIEW.md](docs/AUDIO-REVIEW.md) enthält Tabelle und Prüfablauf. Keine Hörfreigabe nur aufgrund technischer Frameprüfung.
- [ ] Reales iPad/Safari: erste Berührung, MP3-Wechsel, Lautstärke/Mute, Kopfhörer, Glockensynchronität, alle vier Instrumente und musikalische Klangbalance.
- [ ] Sperrbildschirm/Tab-Wechsel/Audio-Unterbrechung während MP3, Glockenvorspiel und Sequencer. Danach kein weiterlaufender Klang/Cursor, keine Eingabesperre, bewusster Neustart möglich.
- [ ] Komplett stummer Spielweg mit Textindizien, Glockenfolge und visueller Solo-Referenzhilfe auf dem Zielgerät.
- [ ] Fingerbedienung aller Matrixfelder und Walzen, große Schrift, Safari-Leisten, Split View und Hochformat. Reduzierte Bewegung: Erfolg verständlich ohne Zugfahrt/Glockenschwingen.
- [ ] GitHub-Pages-Unterpfad und bedarfsgeladene MP3s nach tatsächlicher Veröffentlichung prüfen. Keine Aussagen über bestandene Safari-/Produktionsabnahme aus dem lokalen Chromium-Lauf ableiten.

## Öffentlicher Start-Hotfix · 13.12.2026

Fehler direkt auf https://simfischer.github.io/Das-Geheimnis-der-drei-N-sse/ reproduziert: nur Hintergrund/Titel/Menü, keine Szene. Netzwerkdiagnose zeigte genau einen fehlgeschlagenen Modulabruf: js/mechanics/paper-rules.js, HTTP 404 mit HTML-Fehlerseite. Der erste veröffentlichte Phase-3B-Stand f11d60b enthielt diese lokal vorhandene Datei nicht. Der Import wird schon von Zustand/Speichervalidierung und Werkstatt benötigt; deshalb wurde app.js nicht ausgewertet.

| Prüfung | Ergebnis |
|---|---|
| JavaScript / Modulgraph | Fehlende Datei war die Ursache, keine neue Spiellogik nötig. Hotfix 67ecc0836e807c6dca5e6657ca9087a287a4d9a1 ergänzt das unveränderte Modul. |
| Relative Pfade / Großschreibung | Alle erreichbaren Modulpfade bleiben im Repository-Unterpfad. Neuer Veröffentlichungscheck vergleicht exakte Pfade mit dem Git-Bestand statt nur lokalen Dateien. |
| HTTP / MIME | Übrige Module im öffentlichen Browser mit HTTP 200 und application/javascript geladen; fehlendes Modul zunächst HTTP 404 mit text/html. Nach Korrektur kein weiterer fehlgeschlagener Modulabruf beim Start. |
| Asset-Manifest | Alle darin genannten Pfade im tatsächlichen Repository-Bestand vorhanden. Keine Bilddatei oder Manifest-Zuordnung für den Hotfix geändert. |
| Speicher / Migration | Bestehende Migrationstests und gesamter Spielweg weiterhin erfolgreich. Ursache trat vor Auswertung der Speicherverwaltung auf; kein Spielstand gelöscht oder zurückgesetzt. |
| Tatsächliches Deployment | GitHub-Lauf „pages build and deployment“ für 67ecc0836e807c6dca5e6657ca9087a287a4d9a1 erfolgreich. Danach ausdrücklich die öffentliche Adresse neu geladen und bedient. |
| Öffentliche Bedienung | Erststart zeigte Herrenhaus und Eingang. Eingang → Halle → Brief lesen → erste Nuss → Arbeitszimmerschlüssel im Inventar erfolgreich. |
| Fehleranzeige | Bootstrap ohne statische Imports fängt Modul-/Initialisierungsfehler ab. Verständliche Meldung, technische Details und Neuladen ohne Speicherlöschung. HTML-Ladehinweis auch ohne funktionierenden Bootstrap. |

`npm test`: **44/44 bestanden**, alle bisherigen 40 erhalten. Neue Regressionen: erfolgreicher Szenenaufbau vor Freigabe der Menüknöpfe; fehlendes Modul/Initialisierungsfehler; Timeout mit späterer Erholung; Veröffentlichungscheck erkennt fehlende oder falsch geschriebene Modul- und Manifestpfade auch bei vorhandener lokaler Datei. Veröffentlichungscheck auf dem vorgesehenen Git-Dateibaum: 38 Module vollständig.

Die Hörprüfung und realen iPad-Safari-Tests aus Phase 3B bleiben separat offen. Dieser Hotfix ändert weder Audio-/Rätselparameter noch das Spielstandschema.

### Abschließende öffentliche Prüfung des Startschutzes

- Pages-Deployment für a9f7b3f15c1281736d0bf6d7bf0b153cd77bb83e erfolgreich; tatsächlicher Live-Inhalt zusätzlich über Git-Blob-Hashes abgeglichen.
- 76 öffentliche HTTP-Adressen geprüft: 38 JavaScript-Module, fünf Stylesheets, HTML-Einstieg, 22 Manifestgrafiken und zehn MP3s. Alle HTTP 200; alle Module mit JavaScript-MIME-Typ. Alle geprüften Textdateien bytegenau passend zum veröffentlichten Commit.
- Auf der öffentlichen Adresse Modulabruf paper-rules.js vorübergehend nur in der Testtab blockiert: verständliche Startfehleranzeige mit technischem Detailbereich und Wiederholen-Knopf erschien. Anschließend Blockierung und Test-Cacheeinstellung vollständig aufgehoben.
- „Erneut versuchen“ stellte die gespeicherte Halle mit erstem Schlüssel wieder her. Schlüssel angewendet, Arbeitszimmer/Waage geöffnet sowie Notizbuch, Laterne und Einstellungen bedient. Nach Reload blieb das Arbeitszimmer erhalten, data-startup=ready, keine Netzwerk-/JavaScript-Fehler im normalen Prüflauf.
- Es wurden weder öffentliche Spielstände gelöscht noch Speicher-/Rätselmechaniken für die Reparatur verändert. Der im Testbrowser normal erspielte Fortschritt blieb auch über die simulierte Startstörung erhalten.


## Phase 3B+ · 13.12.2026

**47/47 automatisierte Tests bestanden.** Alle 44 bisherigen Tests unverändert in ihrer fachlichen Aussage erhalten; zusätzlich Aufhängungsgeometrie, vollständige PNG-Maße/Alpha/Manifest, Münzpositionen, achtzackiges Sternpolygon, räumliche Routen mit Sperren und Prologhinweise geprüft. Der bestehende normale Zustandsdurchlauf reicht weiterhin ohne Gastgeberfreigaben vom Prolog bis zur Kooperationsfreigabe. Schema 4 / Inhaltskennung phase3b-1 und sämtliche Lösungen/Freischaltbedingungen bleiben unverändert. Publikationsprüfung prüft jetzt auch lokale CSS-Bilder und Schriftpfade.

### Tatsächliche Browserprüfung bei 1024×768

- Frischer lokaler Start: Herrenhaus → Tür → Brief → erste Nuss → Tasche → Schlüssel auswählen → beschrifteter Arbeitszimmerweg. Keine mündliche Anleitung erforderlich. Tasche und Weg zeigen situationsbezogene Hinweise; Bildfläche und primäre Werkzeuge bleiben frei bedienbar.
- Kapitel I über die Oberfläche gelöst: Münzen bewegen, tatsächliche Wägung, Sternmünze, Inventaranwendung an Schublade, Texteingabe/Prüfung der Botschaft, Fotospur, vier Walzen und illustrierte Tresoröffnung. Bei Prüfung der Layer eine zunächst vom Korpus verdeckte Siegelgrafik korrigiert: Siegel liegt jetzt zwischen Korpus und Tür.
- Kapitel II über die Oberfläche gelöst: alle drei Verwandlungen, Zielscheiben mit angehaltener Bewegung als vorhandene Alternative, alle sechs Gäste und zwölf Aussagen, beide Fundstücke, Eule mit tatsächlich passenden Zeugen C/Garderobe und B/Terrasse, drei Kreativitätsvorgaben, vierstelliger Code, Märchentruhe/Siegel II und dritte Nuss. Sämtliche anderen Kandidaten/Belegkombinationen bleiben zusätzlich automatisiert geprüft.
- Werkstatt: drei Seiten und große Werkzeuge visuell geprüft. Kranz für diesen Grafikdurchlauf über den Gastgeber-Kontrollpunkt freigegeben (die vollständige Kranzarbeit wird im normalen Zustandstest geprüft). Papierlagen A/B mit 90°-Drehung normal gelöst; freie Karte mit drei Motiven, drei Farben und Stanzmotiv über die Bedienoberfläche erstellt und abgeschlossen. Belohnung aufgenommen, Kirche geöffnet. Kein vollständiger manueller Kranzdurchlauf behauptet.
- Kirche: fünf Zuordnungen normal abgegeben; sämtliche fünf Memory-Paare durch Aufdecken/Zurücklegen gefunden; Orgel 52947 und alle drei Glockenfolgen normal eingegeben. Der sichtbare Stummmodus bleibt vollständig lösbar.
- Sequencer: Referenz gestartet/gestoppt, Bass-Schritt 5 gesetzt, Reload, Matrix wieder geöffnet und aktiven Kontakt bestätigt; restliche vier veränderlichen Zielkontakte ergänzt, Erfolg und Modellzug/Kooperationsfreigabe gesehen. Keine Kooperationsmodule, kein Siegel III, kein Finale implementiert.
- Vorhandene Originalbilder, Audio und paralleler Waagen-Upload unverändert erhalten. Ankleidefigur plus neun Kostüm-Layer mit gemeinsamen Canvasmaßen geprüft, vollständige Jagd-/Ball-/Hochzeitsmontagen gesichtet und Hochzeitsvorschau im Browser bestätigt.
- Primäre Welt-Hotspots mindestens 48×48 CSS px; Münztaster 52×52. DOM-Messung an Waage und Sequencer: kein Taster unter 48×48. Paper-Werkzeuge ebenfalls auf mindestens 48 px angehoben; scrollbare Werkzeugspalte beibehalten.
- Keine JavaScript-Fehler im normalen lokalen Prüflauf. Szenen und wichtige Stationen als echte JPEG-Screenshots bei 1024×768 in lokalem, nicht veröffentlichtem test-results/ gesichert (exterior, hall, study, castle, wardrobe, clearing, ballroom, village, workshop, church, machine und Dialoge).

### Verbindliche Waagenabnahme

- Alle sechs PNGs aus Commit 10874cb mit Vertragsmaßen und RGBA geprüft. Keine alte schematische Waage mehr im Renderer. Schalen unabhängig verschoben, nicht mitgedreht; gemeinsamer Drehpunkt P=(800,260), Arm 520, Ringanker H=(240,24).
- Tatsächliche Screenshots: 3bplus-scale-neutral.jpg (0° mit Münzen), 3bplus-scale-left-heavy.jpg (−7°, Münze 1 links / 8 rechts), 3bplus-scale-right-heavy.jpg (+7°, 8 links / 1 rechts). Numerische Browsermessung: Balkenmatrizen cos7°=0.992546 und sin7°=±0.121869; beide Schalen ausschließlich Translation, Rotationsanteile exakt 0.
- Schalenränder waagerecht, Ketten an den bewegten Balkenenden verbunden; Münzen mittig/perspektivisch flach hinter den vorderen Lippen und mit Kontaktschatten. Unveränderte Arbeitszimmerillustration als vergrößerte Unterlage.
- Beide Ergebnisrichtungen, zwei gültige Wägungen, deaktivierte dritte Wägung, protokollierter Teilneustart und Sternmünzen-Belohnung geprüft. Acht äußere und acht innere Polygonpunkte; kein fester Stern im Rastermotiv. Nach Entleeren sanfte Rückkehr, schnelle neue Eingaben/Schließen können keine verspätete Zustandsänderung auslösen.

### Grenzen / noch abzunehmen

Reales iPad/Safari mit Finger-Drag, Pointer-Abbruch, Browserleisten und Audio-Unterbrechungen bleibt offen. Der Browserdurchlauf ersetzt keinen physischen Safari-Test. Gemeinsame Pointer-/Touch-Logik und Abbruchfälle sind automatisiert geprüft, Tap-Alternativen wurden im Browser benutzt. Hörabnahme der zehn Originalaufnahmen bleibt offen. Fehlende Werkstattmaterialien werden nicht als vorhanden ausgegeben; Adapter laden ausschließlich freigegebene Manifestdateien. Persönlicher Spieltest und ausdrückliche Abnahme von 3B+ stehen aus; erst danach darf 3C beginnen.

Öffentliche Prüfung des neuen Stands wird nach dem Deployment unten protokolliert.

Nachlieferung 103ada0: alle fünf Musikmaterialien mit exakten Vertragsmaßen geprüft und eingebunden. Neue Browserbilder der Papierseiten, Glocken und vollständigen 2:1-Sequencerfront erstellt; alle 32 Schalter weiterhin mindestens 48×48. Orgel-Symbolleiste zusätzlich in einer isolierten Ansicht des tatsächlichen Orgel-/Schlossmoduls bei 1024×768 geprüft (test-results/organ-preview.html, ohne Speicherzugriff und nicht veröffentlicht): fünf Symbole mittig in den fünf Vertiefungen. Klöppel hinter dem Glockenkörper, dynamische Zeichen davor.


### Öffentliche Abnahmeprüfung nach Veröffentlichung

- GitHub-Pages-Deployment für 7b3adabc3eb91fb6a9b54fc222ab0c9c27b9a579 erfolgreich. 113 tatsächliche öffentliche HTTP-Adressen geprüft: alle 200, einschließlich 41 JavaScript-Modulen, sechs Stylesheets, Manifestbildern, Original-MP3s und beiden lokalen Webfonts (font/woff2). Alle 48 geprüften Textdateien stimmen per Git-Blob-SHA mit dem veröffentlichten Baum überein; keine fehlenden Module, keine falschen JavaScript-MIME-Typen.
- Direkt auf https://simfischer.github.io/Das-Geheimnis-der-drei-N-sse/ bei 1024×768 gestartet: vorhandener Spielstand wurde im Arbeitszimmer wieder aufgenommen. Keine öffentlichen Spielstände gelöscht. Den echten Erststart im Herrenhaus separat mit frischer lokaler Herkunft geprüft; kein öffentlicher Erststart durch Zurücksetzen vorgetäuscht.
- Öffentliche Bedienung: Rückweg innerhalb der Szene zur Halle, Brief, Tasche/Schlüsselauswahl, Arbeitszimmerweg, Rasterwaage mit Münze 1 gegen 8 und normalem Ergebnis. Reload erhielt Wägung 1/2 samt Protokoll. Notizbuch, Laterne und Einstellungen geöffnet/geschlossen. Abschließend wieder in der Halle; data-startup=ready, Schriften geladen, keine Browser-JavaScript-Fehler.
- Temporäre Viewport-/Touch-Testeinstellungen zurückgenommen. Screenshots 3bplus-public-hall.jpg und 3bplus-public-scale.jpg lokal unter test-results/. Reale Safari-/Hörabnahme und persönliche gestalterische Abnahme bleiben offen.


## Bedienkomfort und Einstellungen · 13.12.2026

**55/55 Tests bestanden**, alle bisherigen 47 erhalten. Neue Regressionen: Eintritt/Knopf-Austritt/externes Escape-Ereignis, WebKit-Präfix, fehlende/abgelehnte API, schnelle Mehrfachtipps; vollständiger Neustart mit unveränderten Einstellungen und separaten Gastgeber-/Fremdschlüsseln; explizite Erholung eines blockierten Spielstands und atomarer Schreibfehler ohne Löschen; Stoppen noch laufender Animationen; synchroner Mechanik-Abbruch ohne Abbruch eines inzwischen neu geöffneten Dialogs. Bestehende Audio-Abbruch-, Migrations- und Gesamtwegtests bleiben erfolgreich. Schema 4 / Inhaltskennung unverändert.

### Tatsächliche Browserprüfung

- Separate Testadresse 127.0.0.1:4191 verwendet; keine bestehenden lokalen oder öffentlichen Spielerstände zurückgesetzt. Bei 1024×768: frischer Herrenhausstart, Brief und erste Nuss, Schlüssel in Tasche, Einstellungen geöffnet. Exakter vorgegebener Warntext und beide Schaltflächen sichtbar. Abbrechen erhielt Schlüssel und Halle; erst Neu beginnen führte mit Tasche 0 und leerem Notizbuch zum Herrenhaus zurück. Reload bestätigte den neuen Anfang.
- Stummmodus aus, Lautstärke 0.7 und reduzierte Bewegung an blieben nach Reset und Reload erhalten. Zuvor gesetzter Test-Fotohinweis und führende Null im Truhencode blieben über den versteckten Gastgeberzugang unverändert abrufbar. Gastgeberzugang bleibt erhalten; ein alter Gastgeber-URL-Anker wird beim Neustart entfernt.
- Eingebetteter Browser ohne Vollbildfreigabe: freundlicher Hinweis mit Home-Bildschirm-Anleitung, weiterhin bedienbar, kein hängen gebliebener Knopf. Keine behauptete echte iPad-Prüfung.
- Aktiver Chrome-Tab: tatsächlicher Fullscreen-API-Eintritt mit Beschriftung Vollbild verlassen, Einstellungen im Vollbild geöffnet/geschlossen, Rückkehr über den Knopf und separat über native Escape-Taste. Alle Header-Taster mindestens 48×48; Vollbildknopf 52×52. Szene mit object-fit:contain und proportionaler 4:3-Fläche. Hintergrundtab-Anforderungen werden vom Browser abgelehnt und freundlich abgefangen; Testtab deshalb für den tatsächlichen Wechsel aktiviert.
- Browser-Prüftab geschlossen, ursprünglicher Spieltab und normaler maximierter Fensterzustand wiederhergestellt; temporäre Viewport-Anpassung zurückgenommen. Screenshots lokal in test-results/settings-confirmation.jpg, settings-restarted.jpg und settings-fullscreen-chrome.jpg.
- Quellen-Menüpunkt fehlt in Einstellungen. Repository-Quellen, beide OFL-Lizenzen, Originalaufnahmen und Genehmigungsdokument nicht verändert; HymnKey-Hinweis im Musikabschluss bleibt. Keine Rätselmechanik oder Lösung geändert; Phase 3C nicht begonnen.

Öffentliche Prüfung folgt nach Deployment dieses Nachtrags. Reale Safari-/Home-Bildschirm-Abnahme bleibt offen.


### Öffentliche Prüfung des Bedienkomfort-Nachtrags

Deployment 08d465fb4b619951264095159cd395f65ae0dc11 erfolgreich. 115 öffentliche HTTP-Adressen liefern 200, einschließlich 43 JavaScript-Modulen. Alle 50 geprüften Textdateien entsprechen per Git-Blob-SHA dem Release; keine Import- oder MIME-Fehler. Direkt auf GitHub Pages bei 1024×768: erhaltener Spielstand in der Halle, neue Reset-Abfrage mit exaktem Text, Abbrechen ohne Verlust des Schlüssels, kein Quellen-Menü. Vollbild über den neuen Knopf erfolgreich betreten und wieder verlassen; 4:3-Szene mit object-fit:contain, Menü erreichbar. Reload erhielt Halle und Inventar, keine JavaScript-Fehler. Die irreversible Bestätigung wurde ausschließlich am getrennten lokalen Testspielstand ausgeführt. Öffentlichen Fortschritt nicht zurückgesetzt. Viewport zurückgenommen; Screenshot settings-public-fullscreen.jpg und settings-public-confirmation.jpg lokal unter test-results/.


## Raumkorrektur / Maskenball · 13.12.2026

**57/57 Tests bestanden**, alle bisherigen 55 erhalten. Ergänzend: Bild-/Fußpunktregistrierung bei verschiedenen Skalierungen; tatsächliche RGBA-Pixel der sechs Gäste gegen Montagegrenzen und 16 Alpha-Bänder geprüft; Eule/Enthüllung deckungsgleich; Truhe außerhalb aller Gastkörper. Diese Rechnungen ergänzen die nachfolgende Sichtprüfung, ersetzen sie nicht.

Tatsächliche Browserprüfung bei **1024×768**:

- Maskierter und enttarnter Ballsaal in räumlicher Gesamtansicht geprüft: erwachsene Körpergröße gegenüber Tür/Kamin/Fenstern, unterschiedliche Parkett-Fußpunkte, weich auslaufende Schatten, freie Gesichter/Säume, separate Truhe. Screenshots spatial-ballroom-masked.jpg und spatial-ballroom-revealed.jpg lokal in test-results/.
- Alle sechs Gäste normal über ihre neuen Trefferflächen geöffnet und jeweils beide Originalaussagen abgerufen; Garderobenbuch und Terrassenbrief angeklickt. Eule mit C/Garderobe und B/Terrasse normal bewiesen. Bestehende automatische Tests prüfen weiterhin alle sechs Kandidaten und erlaubten Belege. Einladungs-Kontrollpunkt für diesen Grafiklauf über Gastgeber hergestellt, keine komplette Neuerarbeitung von Kapitel I behauptet.
- Direkte DOM-Trefferprüfung an Kopf-/Oberkörper-/unterer Körperhöhe: 18/18 Punkte treffen den jeweils richtigen Gast. Kein Nachbargast fängt diese Taps ab. Alle zusätzlichen Trefferflächen mindestens 48×48, auch für kleinere Bücher und Nüsse.
- Eulenrahmen vor/nach Enthüllung exakt identisch: x567.3021, y346.0313, Breite128.5938, Höhe235.1875 CSS px. Kein sichtbarer Positions-/Größensprung.
- Herrenhaus, Halle, Arbeitszimmer, Schloss, Kleiderkammer, Waldlichtung, Ballsaal, Winterdorf, Papierwerkstatt, Kirche und Maschinenhaus gesichtet; Screenshots spatial-*.jpg lokal. Unterlagen/Tischkanten, Architekturmaßstab, Standfüße und Schatten beurteilt. Bemängelte Kleinfigur in Kleiderkammer und senkrecht wirkendes Kirchenbuch korrigiert. Kartenmaßstab im Dorf separat beurteilt.
- Frischer Prolog auf eigener lokaler Herkunft normal durchgespielt: Eingang, Brief, kleine erste Nuss, Schlüssel in Tasche, Anwendung am Arbeitszimmerweg und Tresordialog. Geöffnete Nuss/Schlüssel nach Reload erhalten. Neuer Kirchenbuch-Hotspot öffnet Memory. Keine JavaScript-Fehler im normalen Prüflauf.
- Vorhandene Holz-Zielscheibe unverändert integriert; Ringe bleiben programmatisch, Größen/Hitboxen/Bewegung des Zielspiels unverändert. Bekleidungslayer bleiben vollständig auf gemeinsamer Leinwand.

Keine Originalbilder/Audio, Dialogtexte, Lösungen, Freischaltbedingungen oder Speicherstruktur geändert. Reale iPad/Safari-Fingerabnahme und persönliche gestalterische Abnahme bleiben offen. Öffentliche Prüfung folgt nach Veröffentlichung. Phase 3C nicht begonnen.


### Öffentliche Prüfung der Raumkorrektur

Deployment dfced4b8d544ec49d423792b83365dea9fb55693 erfolgreich. 120 öffentliche HTTP-Adressen liefern 200, einschließlich 46 JavaScript-Dateien und sieben Stylesheets. Alle 54 geprüften Textdateien entsprechen per Git-Blob-SHA dem Release; keine Import- oder MIME-Abweichungen. Direkt auf GitHub Pages bei 1024×768: erhaltener Spielstand in der neu montierten Halle, Brief geöffnet, Arbeitszimmer betreten, Tresordialog geöffnet, Rückkehr und Reload mit erhaltenem Schlüssel. Keine JavaScript-Fehler; Screenshot spatial-public-hall.jpg lokal. Öffentlichen Fortschritt weder zurückgesetzt noch per Gastgeber freigeschaltet. Der vollständige Maskenball-Grafik- und Dialoglauf erfolgte auf der getrennten lokalen Testadresse mit identischem veröffentlichtem Code. Viewport zurückgenommen. Reale iPad/Safari-Prüfung bleibt offen.

## Papierwerkstatt · Basteltisch-Überarbeitung · 13.12.2026

Anlass: Der praktische Spieltest zeigte, dass die Werkstatt trotz funktionierender Mechanik wie ein Grafikprogramm wirkte. Die Werkstatt ist jetzt ein einziger Basteltisch mit sichtbaren Werkzeugen (Details in PUZZLES.md III1, Materialvertrag in ASSETS.md). Speicherformat Schema 4, Inhaltskennung, Belohnung, Papierschlüssel, Kirchenfreigabe und übrige Rätsel sind unverändert. Phase 3C nicht begonnen.

**56/56 Tests bestanden** (bisher 55). Der Kranztest prüft jetzt die neue Regel: beliebige Lage und Drehung, Zusatzabdrücke und mehr als die Mindestanzahl werden akzeptiert. Fehlender Zweig, fehlende Beere, fehlender oder falsch gefärbter Stern sowie grüne statt roter Beeren werden abgewiesen. Neuer Test: frei angeordneter Kranz über den normalen Zustandsweg (w.edit → w.check), unvollständiger Kranz nennt das fehlende Motiv, das Verweilen auf der fertigen Seite (w.task) bleibt ein gültiger Spielstand. Papierlagen- und Kartenprüfung sowie der Gesamtweg unverändert grün. `npm run check:publish`: 43 Module, Manifest vollständig.

### Tatsächliche Browserprüfung (lokal, 1024×768 Querformat)

Lokaler Testserver mit separatem Spielstand; Zustand über die regulären Zustandsaktionen bzw. Gastgeberfreigaben vorbereitet. Klicks mit dem Maus-Pointer als Tap-Ersatz; keine Behauptung eines realen Finger-/Safari-Tests.

- **Ohne Scrollen:** Dialoghöhe = sichtbare Höhe (735 px) auf allen drei Seiten; Stempelkiste, vier Kissen, Papier, Musterbuch und Bedienleiste gleichzeitig sichtbar. Das Zusatzmenü öffnet sich als Überlagerung, ohne die Seite zu verlängern.
- **Kranz:** Papier ohne Werkzeug angetippt → Hinweis und kurzes Aufleuchten der Stempelkiste. Zweigstempel gewählt, Papier ohne Kissen → Hinweis auf Stempelkissen. Grünes Kissen → Etikett grün, zwei Abdrücke ohne erneute Auswahl. Abdruck angetippt → Auswahlrahmen mit Drehgriff und ✕. Griff gezogen → 90° gedreht, Abdruck mit dem Finger verschoben. Freies Papier → Auswahl aufgehoben. Danach weitere Zweige, Beeren rot ×4 und Stern gold frei verteilt → automatische Meldung „Wunderschön! Euer Weihnachtskranz ist vollendet.“, Seitenhaken, „Nächste Seite →“.
- **Papierlagen:** Rote und grüne Lage als ausgeschnittene Bögen mit Rand neben der Goldfolie. Antippen legte beide passgenau auf, die zuletzt aufgelegte oben. Ein Tippen auf den goldenen Drehgriff drehte die grüne Lage animiert um 90° → Schlüsselmotiv sichtbar, automatische Erfolgsmeldung, leuchtende Folie. (Ein erster Testklick in ein Loch des ruhenden Papiers traf nur den Tisch; ruhende Papiere reagieren daraufhin auf ihrer ganzen Fläche.)
- **Freie Karte:** Baum (grün), Herz (rot), Zweig, gestanzter Stern, rote Schleife, Wortstempel „Frohe Weihnachten“ (gold) gesetzt und Karton auf Tannengrün gewechselt. Checkliste im Musterbuch live 3/3 · 2/2 · 1 → „Karte gemeinsam vollenden“ aktiv. Herz ausgewählt: Dreh-, Entfernen- und Größengriff sichtbar. Zusatzmenü listet alle Elemente und alle bisherigen Tastenfunktionen.
- **Hochformat 768×1024:** gestapelte Ansicht (Papier oben, Werkzeuge darunter), der Dialog scrollt als Ganzes, kein seitlicher Überstand. Querformat bleibt die Zielansicht.
- Screenshots wurden im Browserbereich der Arbeitssitzung erstellt und nicht ins Repository übernommen.

### Noch abzunehmen

- [x] Persönlicher Spieltest der neuen Werkstatt bestanden. Nach Zusammenführung mit der Raumkorrektur in main: 58/58 Tests, check:publish 45 Module.
- [ ] Reales iPad/Safari: Fingerziehen von Abdrücken, Drehgriff mit dem Finger, versehentliches Seitenscrollen, `color-mix()` der Kissenfarben (Safari ≥ 16.2), `:has()`.
- [ ] Reduzierte Bewegung: Stempelanimation entfällt, Abdruck erscheint sofort; Folienleuchten statisch.
- [ ] Optionale Basteltisch-Materialien nach Lieferung sichten und ins Manifest aufnehmen.

## Kleiderkammer · Logikrätsel II1 · 13.12.2026

Automatisiert (`npm test`, 61/61):

| Prüfung | Ergebnis |
|---|---|
| Eindeutigkeit | alle 216 vollständigen Zuordnungen gegen die sieben Brief-Hinweise: genau eine passt, sie entspricht der Lösung; Spielprüfung und Hinweisprüfung stimmen für alle 216 überein |
| Spielprüfung | jede der 216 Anordnungen über `c2.place` gelegt und mit `c2.transform` geprüft; 215 abgelehnt mit dem Atmosphäretext, Anordnung unverändert; die eine Lösung öffnet die Waldlichtung |
| Bedienlogik | Platzieren, Tausch zwischen Nüssen, Zurücklegen, Ersetzen aus dem Schrank, Alles zurücklegen; ungültige Art/Nuss abgelehnt; doppelte Stücke und vorgetäuschte Lösung im Spielstand ungültig |
| Speichern/Migration | Teilanordnung übersteht Speichern/Laden; `phase3b-1`-Stände: vollendet → bleibt vollendet, eine erledigte Runde → Nuss I gefüllt, keine → leer |
| Namen | kein Stückname enthält Jagd, Ball, Braut oder Hochzeit |

Browser (lokal, 1024×768 emuliert):
- Kein Dialog-Scrollen (712/712), alle sichtbaren Touchziele ≥ 48 × 48 px.
- Antippen Schleier → Nuss III; Ziehen der Lederstiefel auf Nuss I mit Zieh-Vorschau; Ziehen des Gewands von Nuss II auf Nuss I tauscht beide.
- Neu laden: Teilanordnung (Stiefel I, Schleier III) wiederhergestellt. Brief öffnet sich mit Einleitung und sieben Hinweisen.
- Falsche vollständige Ordnung: Atmosphäretext, Anordnung bleibt gespeichert.
- Richtige Ordnung: drei Nüsse öffnen sich nacheinander, goldener Schleier, Jägerin → Ballgast → Braut, Abschluss „Die drei Verwandlungen sind vollendet.“; Schatulle → Waldlichtung, `clearingOpen` und Armbrustsymbol gesetzt.
- Wiederansehen aus der gelösten Kleiderkammer, Überspringen springt direkt zum Endbild. Keine Konsolenfehler.
- Hochformat 768×1024: gestapelt, keine horizontale Überbreite, Dialog scrollt als Ganzes.

Offen:
- [ ] Persönlicher Spieltest: Ist das Rätsel fordernd, aber ohne Lösungshinweis lösbar?
- [ ] Finger-Drag und Verwandlungsanimation auf realem iPad-Safari.
