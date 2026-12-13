# Testplan und Prüfergebnisse · Phase 2

Stand 12.12.2026. Neu angelegt, da TESTPLAN.md im Ausgangsstand fehlte.

## Automatisierte Abnahme

Ausführen: npm test (Node.js 22+). Keine Testbibliothek und keine Laufzeitabhängigkeiten notwendig.

| Bereich | Geprüfte Fälle |
|---|---|
| Kapitel-I-Regression | Brief/Nuss/Schlüssel, zwei Wägungen, Sternmünze, Schublade, Chiffre, Tresor, erstes Siegel und idempotente Vergabe |
| Gewichte | alle neun möglichen leichten Münzen, Gleichgewicht, ungültige Schalen, kein Verbrauch ungültiger Wägungen, isolierter Neustart |
| Chiffre/Tresor | 26 unterschiedliche Glyphen, globale Zuordnung, Umlaute/AE, keine Teilfreigabe; alle 24 Tresorpermutationen |
| Kapitel-II-Pfad | vollständige zentrale Aktionen von Nuss II über drei Verwandlungen, Zielrunden, Beweise, Vorgaben und Code bis Siegel II/Nuss III |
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

- [ ] GitHub Pages aktivieren; Build/Deployment erfolgreich und Spiellink erreichbar.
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

Kapitel III und Finale sind in dieser Phase keine spielbaren Abnahmeziele.
