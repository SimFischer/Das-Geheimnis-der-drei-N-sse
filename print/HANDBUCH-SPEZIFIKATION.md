# MENSCH–MASCHINE
## Technisches Bedienungshandbuch · MM-1.0 · Ausgabe 24.12.2026

Produktionsvorlage für die druckbare Fassung; nicht selbst das fertige Druckhandbuch. Maßgebliche Regeln: PUZZLES.md, III4. Die endgültige HTML-Druckfassung muss dieselben SVG-Symbole und Regeldefinitionen wie die App importieren. Keine Startkonfigurationen, Lösungen oder Gastgebercodes im Spielerhandbuch.

## Seite 1 – Inbetriebnahme
MENSCH–MASCHINE / Technisches Bedienungshandbuch / Ausgabe 24.12.2026 / MM-1.0

BEDIENUNG NUR ZU ZWEIT

Eine Person bedient das Steuerpult. Die andere hält dieses Handbuch bereit. Das Steuerpult darf der Handbuchperson nicht gezeigt werden; die Bedienperson darf nicht ins Handbuch schauen. Beschreibt euch Anzeigen, Zeichen und Farben so genau wie möglich. Nach zwei erfolgreich entriegelten Modulen werden die Rollen getauscht. Keine Eile: Fehler können korrigiert werden. Sobald alle vier Kontrollleuchten grün sind, folgt die gemeinsame Aktivierung auf dem Steuerpult.

## Seite 2 – Modul 01 / Kabelsalat
Prüfen Sie die Kabel von oben nach unten. Wenden Sie ausschließlich die erste zutreffende Regel an.

1. Zeigt die Statusanzeige eine Kerze und ist mindestens ein weißes Kabel vorhanden, trennen Sie das erste weiße Kabel.
2. Sind genau zwei rote Kabel vorhanden und zeigt die Statusanzeige einen Stern, trennen Sie das zweite rote Kabel.
3. Ist kein gelbes Kabel vorhanden, trennen Sie das letzte blaue Kabel, sofern ein blaues Kabel vorhanden ist.
4. Trifft keine der vorherigen Regeln zu, trennen Sie das letzte Kabel.

Die Nummerierung beginnt oben. Fragen Sie nach Statuszeichen, Kabelfarben und Reihenfolge. Virtuelle Spielverbindungen, keine reale Elektroinstallation.

## Seite 3 – Modul 02 / Geheime Zeichen
Lassen Sie sich alle vier Zeichen auf dem Steuerpult beschreiben. Suchen Sie die Reihe, die sämtliche vier Zeichen enthält. Lesen Sie die betreffenden Zeichen von links nach rechts vor. Überspringen Sie Zeichen, die nicht auf dem Pult erscheinen.

Drucklayout: fünf Reihen A–E mit jeweils sechs gleich großen SVG-Zeichen, keine ausgeschriebenen Symbolnamen in der Haupttabelle. Nachfolgende Bezeichner sind ausschließlich Produktions-IDs.
| Reihe | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| A | Spirale | Anker | Vogel | Mond mit Punkt | Sanduhr | Welle |
| B | Gabelstern | Welle | Mond mit Punkt | Vogel | Anker | Spirale |
| C | Mond mit Punkt | Gabelstern | Sanduhr | Spirale | Schlüssel | Welle |
| D | Vogel | Anker | Gabelstern | Spirale | Sanduhr | Schlüssel |
| E | Schlüssel | Mond mit Punkt | Welle | Vogel | Sanduhr | Anker |

## Seite 4 – Modul 03 / Stempelcode
Lassen Sie sich die drei Motive nacheinander beschreiben. Der Nordpfeil zeigt stets nach oben. Vergleichen Sie die Orientierung jedes Motivs mit den Abbildungen. Achten Sie auf Spiegelungen, nicht allein auf die Drehrichtung. Lesen Sie die drei Ziffern in der Reihenfolge der Karten auf dem Steuerpult vor.

Drucklayout: drei Motivblöcke (Wimpel, Zweig, Schlüssel), je zwei Reihen zu vier Abbildungen. Jede Abbildung enthält das transformierte SVG, einen unveränderten Nordpfeil außerhalb des Motivs und die Ziffer. Keine Startkarten oder Beispielcodes. Spiegelung lokal horizontal vor Drehung im Uhrzeigersinn; identischer Transformationsmittelpunkt wie in App.
| Motiv | Zustand | 0° | 90° | 180° | 270° |
|---|---|---|---|---|---|
| Wimpel | normal | 2 | 7 | 4 | 9 |
| Wimpel | gespiegelt | 6 | 1 | 8 | 3 |
| Zweig | normal | 5 | 0 | 9 | 2 |
| Zweig | gespiegelt | 3 | 8 | 1 | 7 |
| Schlüssel | normal | 4 | 6 | 0 | 8 |
| Schlüssel | gespiegelt | 9 | 2 | 5 | 1 |

## Seite 5 – Modul 04 / Elektronisches Gedächtnis
Fragen Sie zuerst nach dem Statuszeichen. Lassen Sie sich anschließend die gesamte Licht- und Tonfolge beschreiben. Wählen Sie die passende Spalte der Übersetzungstabelle. Übersetzen Sie jedes Zeichen einzeln und geben Sie die übersetzte Folge in unveränderter Reihenfolge durch.
| Gezeigtes Zeichen | STERN | MOND | KERZE |
|---|---|---|---|
| Kreis | Quadrat | Stern | Dreieck |
| Dreieck | Kreis | Quadrat | Stern |
| Quadrat | Stern | Dreieck | Kreis |
| Stern | Dreieck | Kreis | Quadrat |

Tastenlegende: Rot/Kreis, Grün/Dreieck, Blau/Quadrat, Gold/Stern. Farbe und Form redundant darstellen.
Nach vier grünen Kontrollleuchten: Handbuch beiseitelegen und die Anweisungen auf dem Steuerpult gemeinsam befolgen.

## Druckgestaltung und technische Abnahme
Fünf A4-Seiten, Hochformat, Retro-Technikhandbuch: cremeweißer Grund (drucksparsam möglichst weiß), schwarze technische Linien, rote Akzente, klare Typografie, Seitenzahl und MM-1.0 in Fußzeile. Keine vollflächigen dunklen Hintergründe, keine externen Fonts. Mindestschriftgröße 11 pt, Symbole großzügig und kontrastreich. @media print und explizite Seitenumbrüche. Die finale druckbare Datei print/machine-manual.html wird mit der Maschinenimplementierung aus dem gemeinsamen Regel-/Symbolmodul erzeugt. Vor Freigabe Druckvorschau kontrollieren: genau fünf Seiten, keine abgeschnittenen Tabellen, alle acht Varianten je Motiv klar unterscheidbar, keine Lösungen im Spielerhandbuch. Testdurchlauf zu zweit mit physischem Ausdruck.
