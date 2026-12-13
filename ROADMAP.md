# Entwicklungsstand und nächste Schritte

Stand 13.12.2026 · Phase 3B.

## Erledigt

- Technische Bestandsaufnahme und Architektur; Herkunft der gezielt übernommenen Logik dokumentiert.
- Spielhülle, Prolog und Kapitel I mit tatsächlichen Gewichten, gemeinsamer Pigpen-Definition, Inventaranwendung, Journal, Hinweisen und Gastgebermodus.
- Vorhandene Illustrationen für Herrenhaus, Halle und Schatzmeister integriert, Hotspots an Tür, Tisch, Waage, Rahmen und Schublade angepasst.
- Schloss, Kleiderkammer, Waldlichtung und Ballsaal mit bestehenden Illustrationen.
- II1: drei Anlässe, drei Slots, sichtbare Kleidungsvarianten, Freischaltung der Waldlichtung.
- II2: festes Ziel, langsames Pendelziel, drei feste Ziele; echte Überlappungsprüfung, unbegrenzte Versuche, Tap/Schusstaste und Ziehen/Loslassen, Bewegungshilfe.
- II3: sechs Gäste, zwölf wortgetreue Aussagen, zwei Grundspuren, thematisches Journal, gespeicherte Auswahl und kategorienweise Beweisprüfung. Parallel eingetroffene Gäste-PNGs inklusive enttarnter Eule eingebunden.
- II4: drei gespeicherte Vorgaben, je eine freiwillige Neuwürfelung, reale Geschichte ohne Bewertung/Aufnahme.
- II5: vierstelliger lokal konfigurierbarer Code, Öffnungsanimation, Siegel II, Rückkehr und dritte Nuss.
- Schema 2 mit Migration vorhandener Phase-1-Spielstände; kein Löschen fremder/ungültiger Speicherstände.
- .nojekyll und relative Pfade für GitHub Pages; manuelle Aktivierung beschrieben in README.md.
- ASSETS.md und TESTPLAN.md mit aktuellem Inventar, Austauschverträgen und konkreter Abnahme.
- III-Einstieg: dritte Nuss mit Öffnungsanimation, begehbares Dorf, gespeicherte Position, Gebäude-/Hinderniskollision und direkte Ortsauswahl. Verbindliche Layoutvorlage und Bildvertrag unter docs/.
- III1a: neun toleranzgeprüfte Kranzabdrücke mit eindeutiger Zuordnung, Tap/Drag, Drehung und Hinweis-Schablone.
- III1b: originale 5×5-Masken, transparente Löcher, echte geometrische Überlagerung, genau eine passende B-Drehung.
- III1c: frei gestaltete Karte mit Stempeln, Stanzmotiven, Schleifen, Schriftzügen, drei Größen, Ebenen und rein formaler Mindestprüfung.
- Dokumenthistorie pro Arbeit, bestätigter Teilreset, lokale Karte im Journal, Schatullenanimation und einmaliger Papierschlüssel. Kirche nach Aufnahme zugänglich; dort endet Phase 3A.
- Schema 3 mit Migration aus beiden Altversionen; 26 Tests und Browserdurchlauf der Werkstatt bei 1024×768.
- III2a: fünf originale HymnKey-Weisen, gemeinsame Zuordnungsprüfung, Symbol-Ziffern-Paare im Journal, Hörprobe/Vollwiedergabe und stumme Textindizien.
- III2a.2: fünf musikalische Memory-Paare, einmal gemischte persistente Reihenfolge, aufgedeckte Karten und bewusstes Wiederverdecken falscher Paare.
- Orgel: geschnitzte Leiste nach Memory, wiederverwendetes fünfstelliges Schloss, genau Code 52947 nach beiden Musikaufgaben.
- III2b: fünf synthetisierte Glocken, drei explizite Folgen, synchrone Hervorhebung, langsames/visuelles/geführtes Nachspielen, einmaliger Schlüssel und Maschinenhauszugang.
- III3: 4×8-Matrix, feste reparierte Kontakte, zwei Durchläufe zu 500 ms je Schritt, Referenz/eigene Sequenz/Solo, visuelle Hilfe, exakte Prüfung und Modellzug-/Lampenfreischaltung.
- Ein gemeinsamer AudioContext mit vorausgeplanter Synthese, nur eine MP3 bzw. Sequenz gleichzeitig, bedarfsgeladene Originaldateien und definierter Stop bei Abbruch/Seitenwechsel.
- Schema 4 mit Migration der Phase-3A-Spielstände. Alle 40 Tests erfolgreich; normaler Zustandspfad vom Prolog bis zur Kooperationsfreigabe ohne Gastgeberfreigaben.
- Vorhandene Kirchen-/Maschinenhausbilder, neue Dorfkarte/Spielfigur, Modellzug und vorhandener Schlüssel gesichtet und aktiv. Keine Originalbild-/Audiodatei verändert.

## Noch vor dem Geschenkabend

1. Verbleibende Rasterobjekte gemäß ASSETS.md integrieren: Ankleidefigur/Kleidung, Märchentruhe und Werkstattobjekte. Dorf und Spielfigur sind aktiv. Kiste, Nüsse und Tresor als Gesamtbilder aktiv; separate Öffnungslayer noch ausrichten.
2. GitHub Pages ist aktiv und der öffentliche Start geprüft. Nach jedem Release versionierte Importe/Manifest mit check:publish und anschließend tatsächlichen Pages-Deploymentstand sowie Spielstart kontrollieren.
3. Echten iPad-Safari-Lauf durchführen: Finger-Drag, Scroll-/Pointer-Abbruch, Browserleisten, Audio nach Rückkehr und Speicherausfall.
4. Probelauf mit zwei Erwachsenen und realen Umschlägen. Persönlichen Fotohinweis und Truhencode nur lokal auf dem Spielgerät konfigurieren.
5. Zehn HymnKey-Aufnahmen tatsächlich hörprüfen, geeignete Einstiegspunkte und Klangbalance auf dem Spielgerät bestätigen. Bis dahin ausdrücklich der Fallback ab Dateianfang mit Vollwiedergabe; siehe docs/AUDIO-REVIEW.md.

## Nächste Entwicklungsphase · noch nicht implementiert

- Kapitel III Rest: Kooperationsmaschine mit vier Handbuchmodulen, Abschlussbestätigung und drittem Siegel.
- Werkstattobjekte und optionale Materialrahmen für Musikdialoge gemäß ASSETS.md ersetzen verbleibende Platzhalter.
- Optionaler PNG-Kartenexport erst nach Fertigstellung des Kernspiels.
- Druckhandbuch aus derselben Regelspezifikation; vorhandene print/HANDBUCH-SPEZIFIKATION.md erhalten und vor Umsetzung lesen.
- Finale mit drei eingesetzten Siegeln und dauerhaftem Gutschein.
- Hörabnahme der gelieferten Originalaufnahmen, realer Safari-Lauf und vollständiger Spieleabend-Test.

PUZZLES.md bleibt die maßgebliche Detailbeschreibung. Parallel hochgeladene Bilder und Planungsdateien werden vor jedem Commit gegen den aktuellen Branch abgeglichen. Keine Force-Pushes, keine Änderungen an den vier Quellrepositories.

## Öffentlicher Startfehler · behoben am 13.12.2026

- Fehlendes paper-rules.js ins Repository aufgenommen; dadurch lädt die vollständige Modulabhängigkeit auch auf GitHub Pages.
- Importfreier Bootstrap mit sichtbarer Fehler-/Neuladeanzeige und HTML-Fallback statt leerem Bildschirm.
- 44 Tests sowie Veröffentlichungskontrolle anhand tatsächlich versionierter Pfade. Öffentlicher Herrenhaus-/Prologstart erfolgreich geprüft; keine Spielmechanik oder Speicherstruktur geändert.
