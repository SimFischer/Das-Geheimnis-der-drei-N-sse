# Verbindlicher Bildvertrag für das Winterdorf

Stand 13.12.2026 · Phase 3A. Maßgebliche Koordinaten: data/village.js. Diese Vorgabe betrifft nur die spätere Dorfkarte, verändert weder GDD noch PUZZLES.md.

Die endgültige Illustration wird als **assets/scenes/winterdorf.webp, exakt 1600×1200 px, 4:3, sRGB, deckend** geliefert. Orthografische Vogelperspektive mit Norden oben, ohne Horizont oder perspektivische Fluchtlinien. Winterabend mit Schnee, warmen Fenstern und Laternen, passend zu den drei vorhandenen Stilreferenzen. Keine Spielfigur, Beschriftungen, Marker, Codes oder beweglichen Belohnungen einmalen. Dachüberhänge und Schatten müssen innerhalb der angegebenen Gebäudegrundrisse bleiben; Wege dürfen nicht durch perspektivische Fassaden verdeckt werden.

![Räumliche Referenz mit Kollisionsabstand](winterdorf-layout.svg)

Die grafische Vorlage ist eine technische räumliche Referenz für die Bildgenerierung. Ihre schlichten Rechtecke, Farben und Schrift sind keine Vorgabe für den malerischen Stil. Der hell eingezeichnete Wegebereich und alle Eingänge müssen begehbar bleiben. Rosa gestrichelt: um 16 Pixel erweiterte Hindernisse; diese Hilfslinien nicht in die Illustration übernehmen.

## Grundrisse und Eingänge

Alle Rechtecke: linke obere Ecke x/y, Breite/Höhe in Pixeln; proportional x/1600, y/1200. Laufzeit verwendet diese logischen Bildkoordinaten, unabhängig vom Display.

| Objekt | Grundriss x,y,w,h | Freier Eingang / Interaktionspunkt x,y | Erweiterte Kollision x,y,w,h |
|---|---|---|---|
| Papierwerkstatt | 120,200,340,260 | Südtür bei x300,y460; Ankunft 300,510 | 104,184,372,292 |
| Kirche | 1030,120,330,360 | Südtür bei x1200,y480; Ankunft 1200,530 | 1014,104,362,392 |
| Maschinenhaus | 1080,760,340,240 | Südtür bei x1240,y1000; Ankunft 1240,1050 | 1064,744,372,272 |
| Wohnhaus Südwest | 100,750,280,220 | keine Spieltür | 84,734,312,252 |
| Wohnhaus Nord | 600,100,260,200 | keine Spieltür | 584,84,292,232 |
| Weihnachtsbaum am Platz | 700,480,160,160 | keiner | 684,464,192,192 |
| Brunnen | 500,760,120,120 | keiner | 484,744,152,152 |

Die Figur startet bei **800,1040**. Die Hallenrückkehr erfolgt über die UI außerhalb des Bildes; kein zusätzliches Spielgebäude nötig. Kartenrand ebenfalls mit 16 px Figurabstand. Rasterweite 20 px, Kollisionsradius 16 px. Gebäude sind konservative Rechtecke; keine zusätzlichen Hindernisse auf freien Flächen einzeichnen. Wohnhaus-Türen rein dekorativ.

## Wege und Freiflächen

Schneebedeckte, klar erkennbare Wege mit mindestens **120 px Breite**, an Kurven abgerundet. Mittellinien:

1. (800,1120) → (800,720) → (960,620) → (1200,530).
2. (300,510) → (500,540) → (700,720) → (960,720) → (1240,1050).
3. (800,380) → (960,380) → (960,720).

Der Platz um den Baum bleibt auf allen Seiten frei und schließt an diese Wege an. Zur jeweiligen Tür führt ein kurzer freier Zugang vom Ankunftspunkt. Laternen an (480,500), (980,530), (980,920), (650,940) bleiben schlanke Dekoration am Wegesrand, ohne große Sockel oder zusätzliche Kollisionskörper. Schneehaufen, Zäune, Holzstapel und neue Häuser nur innerhalb bestehender Hindernisrechtecke platzieren. Auf offenem Schnee darf die Figur ebenfalls gehen; Wege sind Orientierung, keine verpflichtenden Schienen.

## Austausch und Abnahme

- Nur das neue Bild liefern; vorhandene Illustrationen nicht ändern. Nach Sichtprüfung `VILLAGE_ART.background` im Asset-Manifest aktivieren.
- Gebäude, Baum, Brunnen und Eingänge durch Überblenden mit der Layoutvorlage prüfen. Alle drei Ziele von allen Ankunftspunkten erreichen, auch per direkter Ortsauswahl.
- Figur separat: assets/characters/dorf-figur.png, PNG mit Alpha, 384×512; Bodenanker bei 50%/65,625%. Seit Sichtprüfung in Phase 3B zur besseren Erkennbarkeit Laufzeitfläche 96×128 Weltpixel (x=-48,y=-84 zum Bodenanker), Kollisionsradius weiterhin 16. Stehende Figur ist geliefert; Bewegung wird technisch interpoliert, Gehframes sind optional.
- Bei geändertem Layout zuerst data/village.js anpassen und `node scripts/village-layout.mjs` ausführen; anschließend Wegtests und Sichtprüfung wiederholen. Keine bloße Verschiebung der Grafik bei unveränderten Kollisionsdaten.
