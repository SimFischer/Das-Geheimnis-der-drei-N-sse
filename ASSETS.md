# Asset-Spezifikation · Implementierungsphase 3B

Stand 13.12.2026. Abgeleitet aus den tatsächlichen Szenenkoordinaten und Mechaniken. Die ursprünglichen Layerverträge bleiben erhalten; aktuelle Phase-3A/3B/3B+-Ergänzungen und bereits gelieferte Objekte stehen weiter unten. Vorhandene Bild-/Audiodateien bleiben unverändert.

Phase 3B+ ist vorgezogen und wird vor Phase 3C abgenommen. Die historischen Tabellen bleiben Herkunfts-/Austauschvertrag; der aktuelle Integrationsstand steht am Ende. Die Hallenkoordinaten wurden neu montiert, die sechs gelieferten Waagenbilder integriert. Originaldateien bleiben unverändert.

## Vorhandene Illustrationen und Integration

Alle zehn WebP-Hintergründe unter assets/scenes/ bleiben erhalten. Aktiv verwendet werden:

| Szene | Exakter Bildpfad | Montage- und Interaktionsanker (gemalte Hotspots in %, zusätzliche Objekte siehe Raumvertrag unten) |
|---|---|---|
| Eingang | assets/scenes/herrenhaus.webp | Gemalte Eingangstür: 35,50,14,24 |
| Halle | assets/scenes/weihnachtshalle.webp | Tisch: Brief und Nüsse mit sichtbaren Alpha-Grenzen und Auflagepunkten in data/staging.js; Kiste 65,48,22,20 |
| Arbeitszimmer | assets/scenes/schatzmeister.webp | Gemalte Waage 46,33,9,11; mittlere Schublade 45,78,21,10; Rahmen/Fotospur 33,35,12,9; zusätzlicher Alphabetrahmen 65,16,15,19; Tresorfuß bei (1187,598), sichtbare Höhe 196 im 1448×1086-Raum |
| Schloss | assets/scenes/maerchenschloss.webp | Gemaltes Tor 83,44,7,11 |
| Kleiderkammer | assets/scenes/kleiderkammer.webp | Gemalter Schrank 3,8,24,58; Figurenfuß (720,880), Montagehöhe 485; gemeinsamer Körper-/Kostümcanvas |
| Lichtung | assets/scenes/waldlichtung.webp | Einstieg Zielspiel 38,35,24,35; Minispiel verwendet dieselbe Illustration |
| Ballsaal | assets/scenes/ballsaal.webp | Sechs individuelle Fuß-/Höhenanker und Alpha-Konturen in data/staging.js, keine gleichmäßige Reihe; Buch auf Kaminsims, Brief auf Fenstersims, Truhe separat vorn auf Parkett |
| Kirche | assets/scenes/kirche.webp | Gemalte Orgel mit Brief 58,23,18,37; Memory-Buch flach auf Banksitz bei (280,875), 90×30 Montagepixel; zusätzliche programmatische Glockengruppe an rechter Wand 83,27,15,20 |
| Maschinenhaus | assets/scenes/maschinenhaus.webp | Gemaltes linkes Pult 24,37,23,14; mittleres Kooperationspult 47,33,22,17. Nach Erfolg vier programmatische Lampen bei 49,33 mit 18% Breite. |

papierwerkstatt.webp ist seit Phase 3A aktiv. Arbeitstisch 29,49,47,30; gemalte Musterkarte 76,59,15,12; Schatullenplatz 82,9,13,12 (jeweils Prozent x,y,w,h). Kirche und Maschinenhaus sind seit Phase 3B aktive Innenräume. Die zusätzliche winterdorf.webp ist die Dorfkarte; alle zehn ursprünglichen Hintergründe bleiben unverändert aktiv.

Die drei unveränderten Referenzen referenz-herrenhaus.png, referenz-weihnachtshalle.png und referenz-papierwerkstatt.png unter assets/references/ definieren Material, Pinselstruktur, Perspektive und Licht. Keine weiteren endgültigen Illustrationen wurden erzeugt.

Die aktiven Hintergründe haben eine gemeinsame 4:3-Bildfläche. Der Renderer verwendet contain innerhalb genau desselben 4:3-Containers: keine Beschneidung, keine von Hotspots abweichenden Ränder. Die Prozentwerte oben gelten unabhängig von der Viewportgröße. Primäre Navigation liegt als Tür oder beschrifteter Weg in den Bildern. „Objekte zeigen“ aktiviert bei Bedarf Beschriftungen; Fokus bleibt sichtbar.

## Bereits eingetroffene Figuren und Gegenstände

Alle sieben Figuren sind eingebunden, einschließlich der parallel hochgeladenen Dateien:

| Dateipfad | Format / Größe | Zustand / Einsatz |
|---|---|---|
| assets/characters/gast-fuchs.png | PNG, 1024×1536 | Baronin von Winterfeld, maskiert |
| assets/characters/gast-hirsch.png | PNG, 1024×1536 | Graf von Tannberg, maskiert |
| assets/characters/gast-schwan.png | PNG, 1024×1536 | Madame Rosalie, maskiert |
| assets/characters/gast-eule.png | PNG, 1024×1536 | Fräulein Silbermond, maskiert |
| assets/characters/gast-rabe.png | PNG, 1024×1536 | Herr von Morgenstern, maskiert |
| assets/characters/gast-schmetterling.png | PNG, 1024×1536 | Gräfin Goldhain, maskiert |
| assets/characters/gast-eule-enttarnt.png | PNG, 1024×1536 | Fräulein Silbermond nach erfolgreicher Beweisführung |

Figuren werden unbeschnitten mit object-fit: contain in der Spielwelt sowie in Dialogen angezeigt. Maskiert/enttarnt sind getrennte Zustände, keine Bildbearbeitung. Die vollständige Freistellung und eine einheitliche Fußlinie sind bei weiteren Varianten beizubehalten. Transparenz wird direkt vom PNG übernommen.

assets/objects/brief-versiegelt.png ist auf dem Hallentisch und für Briefplatzhalter eingebunden. Andere bereits vorhandene Objekte (Tasche, Notizbücher, Laterne, Schlüssel, Modellzug, Holzstempel, Stempelkissen) bleiben erhalten und müssen nicht erneut generiert werden. Holzstempel, Kissen und offenes Notizbuch sind in Phase 3A aktiv; weitere UI-Layer bleiben separat integrierbar.

data/asset-manifest.js enthält den zuletzt abgeglichenen Bestand optionaler Figuren/Objekte. Ein späterer Upload allein aktualisiert dieses Manifest nicht: nach Sichtprüfung den Pfad ergänzen. So fordert das Spiel keine fehlenden PNGs an und produziert keine 404-Serie. Die SVG-Platzhalter bleiben Fallback, nicht endgültige Art Direction.

## Noch benötigte malerische Rasterobjekte

Für den finalen Storybook-Look werden diese Materialobjekte als Rasterillustrationen benötigt. Technisch bleibt das Spiel bis dahin vollständig mit Vektorplatzhaltern spielbar. Kein Hintergrund und kein Text soll in die freigestellten Objekte eingebrannt werden. Empfohlenes Format PNG mit echtem Alpha, sRGB, ohne weiße/schwarze Matte.

| Exakter Dateipfad | Empfohlene Größe | Transparenz / Perspektive | Bewegliche Teile und Zustände | Spielposition / technische Besonderheit |
|---|---|---|---|---|
| assets/objects/weihnachtskiste.png | 1200×800 | Alpha; leicht erhöhte Frontalansicht, passend zur Tischplatte der Halle | geschlossener Korpus als Phase-2-Gesamtzustand, drei leere Siegelvertiefungen | Historischer Phase-2-Gesamtzustand. Seit 3B+ Korpus/Deckel bei 65,48,22,20; Gesamtgrafik bleibt unverändert erhalten. Keine fest eingezeichneten Siegel oder Texte. |
| assets/objects/weihnachtskiste-deckel.png | 1200×800 | Alpha; identische Leinwand/Kamera zum Gesamtzustand | separater Deckel, Scharnierlinie horizontal hinten | Seit Phase 3B+ zusammen mit Korpus montiert; Finale noch nicht implementiert. Geschlossene Referenz und offener Deckel müssen pixelgenau ausgerichtet sein. |
| assets/objects/weihnachtskiste-korpus.png | 1200×800 | Alpha; gleiche Kamera und Leinwand | Korpus ohne Deckel, dunkler Innenraum | Seit Phase 3B+ aktiver Korpus unter dem separaten Deckel. Raster-Layer enthält keine dynamischen Lichter. |
| assets/objects/haselnuss-geschlossen.png | 512×512 | Alpha; leicht von oben, warme Beleuchtung | geschlossene Schale, unbeschriftet | Drei Instanzen auf dem Hallentisch; Pfad bereits als Option vorgesehen. Randabstände identisch zur offenen Variante. |
| assets/objects/haselnuss-offen.png | 512×512 | Alpha; gleiche Kamera/Leinwand | zwei geöffnete Schalenhälften, leer | Geöffneter Zustand der ersten/zweiten Nuss. Schlüssel und Portal bleiben separate Spielinformationen. |
| assets/objects/tresor.png | 800×1000 | Alpha; historisches Metall, frontal/leicht erhöhte Sicht | geschlossene Tür, keine eingebrannten Codes | Arbeitszimmer 74,35,16,22; erhaltener Gesamtzustand, seit 3B+ aktiver Layeraufbau. Symbolwalzen bleiben SVG/HTML im Nahdialog. |
| assets/objects/tresor-korpus.png | 800×1000 | Alpha; gleiche Kamera | offener Korpus ohne Tür, Innenraum frei | Seit Phase 3B+ aktive illustrierte Öffnung mit separater Tür und Griff. Keine fest eingezeichnete Siegelbelohnung. |
| assets/objects/tresor-tuer.png | 800×1000 | Alpha; gleiche Leinwand | Tür mit Scharnier links, Griff separat bevorzugt | Gesondertes Türlayer für rotateY-Öffnung. Integration zusätzlich zum Gesamtpfad nötig. |
| assets/objects/tresor-griff.png | 256×256 | Alpha; frontal | neutraler drehbarer Griff | Im Türlayer mittig verankern; Drehpunkt bei 50/50, nicht perspektivisch vorverzerrt. |
| assets/characters/ankleidefigur.png | 1024×1536 | Alpha; neutrale frontale Ganzfigur | identische Figur/Pose für alle drei Anlässe | Kleidungsdialog links, Szenenvorschau in Kleiderkammer. Seit Phase 3B+ Grundfigur und neun PNG-Kleidungslayer auf gemeinsamer Leinwand. |
| assets/costumes/jagd-kopf.png | 1024×1536 | Alpha; exakt passend zur Grundfigur | gefiederte Kappe | Kopf-Slot Jagd, Anker im gemeinsamen Koordinatensystem; keine automatische Skalierung einzelner Teile. |
| assets/costumes/jagd-gewand.png | 1024×1536 | Alpha; frontal, gleiche Pose | braungrünes Gewand mit Hose | Gewand-Slot Jagd; Arme/Handlage mit Grundfigur abstimmen. |
| assets/costumes/jagd-schuhe.png | 1024×1536 | Alpha; gleiche Pose | hohe Lederstiefel | Fuß-Slot Jagd; Fußlinie bei allen Varianten identisch. |
| assets/costumes/ball-kopf.png | 1024×1536 | Alpha; gleiche Pose | silberner Haarschmuck | Kopf-Slot Ball. |
| assets/costumes/ball-gewand.png | 1024×1536 | Alpha; gleiche Pose | rosé-silbernes Ballkleid | Gewand-Slot Ball; kein Schauspielerporträt/Filmstill. |
| assets/costumes/ball-schuhe.png | 1024×1536 | Alpha; gleiche Pose | verzierte Ballschuhe | Fuß-Slot Ball; unterem Kleidsaum zugeordnet. |
| assets/costumes/hochzeit-kopf.png | 1024×1536 | Alpha; gleiche Pose | Brautschleier | Kopf-Slot Hochzeit; Schleier über oder hinter Körper getrennt planen, feste Ebenenreihenfolge. |
| assets/costumes/hochzeit-gewand.png | 1024×1536 | Alpha; gleiche Pose | weißes Brautgewand | Gewand-Slot Hochzeit. |
| assets/costumes/hochzeit-schuhe.png | 1024×1536 | Alpha; gleiche Pose | helle Brautschuhe | Fuß-Slot Hochzeit. |
| assets/objects/maerchentruhe.png | 900×650 | Alpha; erhöhte Frontalansicht, warmes Holz | geschlossene Truhe ohne Ziffern | Seit Raumkorrektur: Fuß (1035,1000), sichtbare Höhe 90 im 1448×1086-Ballsaal, eigener Korpus-/Deckelaufbau. |
| assets/objects/maerchentruhe-korpus.png | 900×650 | Alpha; gleiche Kamera/Leinwand | Korpus mit Innenraum ohne Deckel | Nahdialog II5, Licht und Siegel separat. |
| assets/objects/maerchentruhe-deckel.png | 900×650 | Alpha; gleiche Kamera/Leinwand | beweglicher Deckel, Scharnier hinten | Nahdialog II5; seit Phase 3B+ aktiver PNG-Deckel auf gemeinsamer Leinwand. |

Grundfigur und alle neun Kleidungsdateien sind geliefert, auf exakt 1024×1536 geprüft und seit Phase 3B+ in wardrobe.js aktiv. Keine unnötigen 27 Ganzfigurenkombinationen generieren: eine Grundfigur plus neun Teile reicht. Die drei vollständigen Montagen wurden visuell geprüft; die PNG-Layer sind aktiviert. Vor Freigabe müssen alle 27 Auswahlkombinationen in jedem Anlass visuell plausibel bleiben.

## Programmatische Elemente und heutige Platzhalter

Logische Symbole und variable Zustände müssen exakt, skalierbar und mit den Spieldaten verbunden bleiben. Die Körper von Waage und Münzen sind in Phase 3B+ auf das unten spezifizierte Rasterset umgestellt; Symbole, Zahlen und variable Zustände bleiben Code.

| Geplanter exakter Exportpfad, falls separate Datei gewünscht | Format / Empfehlung | Alpha / Perspektive | Bewegliche Bestandteile / Varianten | Aktueller Einsatz und Vertrag |
|---|---|---|---|---|
| assets/ui/siegel-i.svg, assets/ui/siegel-ii.svg, assets/ui/siegel-iii.svg | SVG, viewBox 0 0 128 128 | transparenter Hintergrund; frontal | Goldrand und eindeutige Markierung I/II/III | Derzeit gemeinsame symbol('seal')-Definition und getrennte Zustands-IDs; dynamische Inschrift bevorzugt. Eine dekorative Rastertextur wäre optional. |
| assets/ui/waage.svg | heutiger Inline-SVG-Platzhalter, viewBox 0 0 600 130 | transparent; frontal im Nahdialog | Träger fest, Balken/Schalen momentan gemeinsame Gruppe | Aktueller Drehpunkt 300/35 in balance.js. Künftig getrennte Rasterebenen nach [Waagenvertrag](#waage-rastervertrag); gemalte kleine Raumwaage bleibt erhalten. Dieser SVG-Export ist kein zusätzlicher Generierungsauftrag. |
| assets/ui/muenze.svg | heutiger CSS-/SVG-Platzhalter | transparent; frontal | dynamische Nummer und achtzackiger Stern bleiben programmatisch | Künftig ein gemeinsames neutrales Raster-Grundmotiv für alle neun Münzen. Keine neun nummerierten Rasterdateien und kein optischer Hinweis auf die leichtere Münze. |
| assets/ui/tresorsymbole.svg | SVG, vier lokale Symbole | transparent; frontal | Schlüssel, Stern, Zirkel, Winkel | symbol() in dom.js; stabile IDs, keine Emoji-/Fontabhängigkeit. |
| assets/ui/pigpen.svg | SVG-Glyphen aus einer Definition | transparent; frontal | 26 Zeichen und Punkte | glyph() in cipher.js erzeugt Brief und Legende. Keine separate Raster-Geheimschrift erzeugen. |
| assets/ui/zielscheibe.svg | SVG, viewBox 0 0 200 200 | transparent; frontal | konzentrische Ringe; intakt/getroffen, leichte Pendelbewegung | Aktuell CSS im Zielspiel. Mindestdurchmesser auf iPad deutlich über 64 CSS px; Trefferzone aus denselben Koordinaten. Raster-Holztextur optional, Ringe und Treffer bleiben programmatisch. |
| assets/ui/armbrustzeichen.svg | SVG, viewBox 0 0 128 128 | transparent; frontal | dekoratives Symbol, keine Ballistik | Inventar „Zeichen der Waldlichtung“; als Textgegenstand vorhanden. Optionales Motiv. |
| assets/ui/codewalze.svg | SVG/HTML, frei skalierbar | transparent; frontal | aktuelle Ziffer/Symbol, Auf/Ab, Einrasten | Gemeinsames lock.js. Niemals Code in Rasterbild einbrennen. |
| assets/ui/marker.svg | SVG, 64×64 viewBox | transparent; frontal | Marker verschieben, Schussimpuls | Aktuell CSS. Logische Position getrennt von Bildschirmkoordinaten. |

Die genannten SVG-Pfade sind optionale Exporte der heutigen Inline-Definitionen, keine fehlenden Pflichtdateien. Logische Formen werden nicht als Rasterbilder neu beauftragt. Ausdrücklich geplante Ausnahme sind die materiellen Körper von Waage und Münzen nach dem folgenden Vertrag; ihre Zahlen, Symbole und Rechenregeln bleiben programmatisch.

## Integrationsregeln

- Keine vorhandenen PNG-/WebP-Dateien beschneiden, umfärben oder neu komprimieren.
- Neue Varianten behalten identische Leinwand, Kamera, Objektgröße und Anker. Alpha statt Hintergrundmatte; keine eingebrannten Labels.
- Szenenlayer sind dekorativ, die darüberliegenden HTML-Hotspots besitzen lesbare Namen und Tastaturfokus. Touch braucht keine Hover-Hilfe.
- Bilder zum Betrachten wiederverwenden, nicht erneut als Data-URLs im Save ablegen. Lokaler Spielstand enthält nur IDs und Rätselwerte.
- Figuren bei Szenenwechsel laden; keine Vorladung sämtlicher Kapitel-III-Assets.
- Nach jedem neuen Asset: Manifest/Renderer, Sichtprüfung bei 1024×768, Hitboxen, Transparenz und Wiederaufnahme prüfen. Herkunft/Version ergänzen.
- Weitere Kapitel-III-Layer und Finale außerhalb der Werkstatt haben noch keine implementierten Positionen.

## Phase 3A · tatsächlicher Bestand und neue Verträge (13.12.2026)

Parallel eingetroffen und unverändert erhalten: Weihnachtskiste (Gesamtbild, Korpus, Deckel), beide Nusszustände und Tresor (Gesamtbild, Korpus, Tür, Griff). Die vier Gesamt-/Nussbilder wurden einzeln visuell geprüft und im Manifest aktiviert. Der Szenenrenderer nutzt sie direkt; Kisten-Siegel liegen proportional in den drei Bildvertiefungen. Historischer Stand vor 3B+: damals noch nicht verdrahtet. In 3B+ sind die vorhandenen Layer ausgerichtet und animiert; siehe aktuellen Status unten. Die früheren Tabellenzeilen bleiben als Layervertrag bestehen; diese Dateien sind jetzt keine fehlenden Generierungsaufträge mehr.

Geliefert und im vollständigen Git-Baum geprüft: ankleidefigur.png, alle neun Dateien unter assets/costumes/ sowie maerchentruhe.png samt Korpus/Deckel. Grundfigur und Kleidung sind in Phase 3B+ unverändert auf gemeinsamer Leinwand montiert. AUDIO-SOURCES.md bleibt als Herkunfts-/Genehmigungsdokument unverändert erhalten; alle zehn dort genannten Audiodateien sind seit Phase 3B eingebunden.

Holzstempel, geöffnetes Stempelkissen und offenes Notizbuch sind seit der Basteltisch-Überarbeitung selbst die Touchwerkzeuge der Papierwerkstatt (siehe [Basteltisch-Materialvertrag](#basteltisch-materialvertrag)); logische Abdrücke bleiben ausschließlich SVG.

### Noch benötigte Rasterillustrationen

| Exakter Dateipfad | Format / Auflösung | Transparenz / Perspektive | Bewegliche Teile / Zustände | Spielposition / technische Besonderheiten |
|---|---|---|---|---|
| assets/scenes/winterdorf.webp | WebP, exakt 1600×1200 | deckend; Norden oben, erhöht gezeigte Fassaden innerhalb der festgelegten Grundrisse | statische Karte, ohne Spielfigur oder freischaltabhängige Lichter | **Geliefert, gesichtet und aktiv.** Gebäude/Wege passen zur [Layoutvorgabe](docs/WINTERDORF.md). Unveränderte Illustration, proportional ohne Beschnitt. Kein weiterer Generierungsauftrag. |
| assets/characters/dorf-figur.png | PNG, 384×512 | echtes Alpha; zur Karte passende stehende Winterfigur | optional später Gehframes | **Geliefert, gesichtet und aktiv.** Für gute Sichtbarkeit Bildfläche x=-48,y=-84,w=96,h=128 Weltpixel relativ zur gespeicherten Position. Bodenkontaktpunkt im Rasterbild unverändert bei 50%/65,625%; Kollisionsradius unabhängig 16. Bounds zentral in VILLAGE_ART. |
| assets/objects/papierwerkstatt-schatulle-korpus.png | PNG, 900×650 | Alpha; erhöhte Frontalansicht passend zur Werkbank | Korpus ohne Deckel, leeres dunkles Inneres | Erfolgsdialog, zentriert unten in 330 CSS px hoher Animationsfläche; 190×160 CSS px contain. Gemeinsame Leinwand mit Deckel. Nicht die Weihnachtskiste mit drei Siegelplätzen verwenden. Aktuell eigenes schlichtes SVG. |
| assets/objects/papierwerkstatt-schatulle-deckel.png | PNG, 900×650 | Alpha; exakt gleiche Kamera/Leinwand | separater Deckel; geschlossen / durch CSS angehoben | gleicher Layercontainer; Scharnier bei 50%/38% der lokalen Objektfläche. Keine fest eingezeichneten Partikel oder Schlüssel. Renderer vor Aktivierung auf PNG-Layer umstellen. |
| assets/objects/wachssiegel.png | PNG, 256×256 | Alpha; frontal, leicht plastisch | neutraler roter Wachsfleck, ohne Text oder Lösung | Kartenmitte (43%/43%, 30×30 CSS px) während Faltung; optionaler Materialtausch der bereits funktionierenden CSS-Form. Keine zusätzliche Spielprüfung. |
| assets/objects/papierschluessel.png | PNG, 800×300 | Alpha; frontal/leicht erhöhte Sicht, waagerecht | separater papierartiger Schlüssel mit Messingglanz | Erfolgsdialog mittig, 160 CSS px breit, top185; geschlossen verborgen / nach Öffnung sichtbar. Nicht das 5×5-Maskenmotiv als Belohnungsbild verwenden. Aktuell SVG. PNG benötigt kleine Rendereranpassung. |

Karte und Figur sind bereits geliefert. Werkstatt-Schatulle und Papierschlüssel bleiben Rasteraufträge für die passende Materialwirkung. Das Wachssiegel kann als CSS bleiben, falls kein eigener Rasterauftrag gewünscht ist. Alle funktionalen Platzhalter wurden ohne endgültige Illustrationsgenerierung erstellt.

### Bewusst programmatisch

| Quelle / möglicher Exportpfad | Format / Auflösung | Transparenz / Perspektive | Zustände / Position | Technischer Vertrag |
|---|---|---|---|---|
| js/ui/paper-art.js; optional assets/ui/stempelmotive.svg | SVG, lokale Motivfläche bis 32×20, Papier viewBox 0 0 100 100 | transparent, exakt frontal | acht Stempelmotive, vier Tinten; Bewegung/Drehung/Größe in Dokumentdaten | Vorlage und Werkstück verwenden dieselben Formen. Kein Rastermuster, keine eingebrannte Lösung. |
| js/ui/paper-art.js; optional assets/ui/papiermasken.svg | SVG, viewBox 0 0 100 100, fünf Zellen je Achse | echte Löcher durch evenodd-Pfade | A gerade; B 0/90/180/270°, beide anhebbar, Ebene tauschbar | Exakte Daten aus PUZZLES.md. Goldbasis sichtbar nur durch gemeinsame Löcher; Prüfung berechnet das AND. |
| js/ui/paper-art.js; optional assets/ui/stanzmotive.svg | SVG, lokale 20×20 | transparent, frontal | Stern, Baum, Herz, Schneeflocke, Rahmen | Frei bewegliche Papiermotive, keine Lösungspositionen. |
| js/ui/workshop.js + css/workshop.css | SVG/HTML/CSS, skalierend | frontal; Faltung als dekorative Perspektivbewegung | Kartonfarben, Schleifen rot/gold, drei Schriftzüge, Partikel, Wachssiegel-Fallback | Karte bleibt JSON, Text bleibt Text. Keine Rasterisierung im Save, kein Upload. |
| assets/maps/winterdorf-layout.svg; docs/winterdorf-layout.svg | SVG 1600×1200 | deckend, orthografisch | funktionale Karte / annotierte Art-Vorlage | Aus data/village.js generiert. Gestrichelte Flächen im Dokument sind Gebäude/Hindernisse plus 16 px Abstand; keine endgültige Illustration. |

Die optional genannten Exportdateien sind keine fehlenden Laufzeitdateien. Inline-SVGs vermeiden zusätzliche Downloads und garantieren identische Logik-/Vorlagengeometrie.

## Phase 3B · Musik, Kirche, Maschinenhaus und Animation

Die beiden vorhandenen 4:3-Hintergründe sind unverändert integriert. Die Orgel, das linke Musikpult und das mittlere Kooperationspult verwenden Trefferflächen auf dem gemalten Gegenstand. Memory-Buch, Glocken, Symbolleiste und Nahansichten bleiben austauschbare programmatische Platzhalter. Vier Lampen und Fensterlicht werden als separate Effekte gerendert.

| Bereits vorhandener exakter Pfad | Format / tatsächliche Auflösung | Transparenz / Perspektive | Aktueller Einsatz / Zustände / technische Besonderheit |
|---|---|---|---|
| assets/objects/modellzug.png | PNG, 1536×1024 | Alpha, seitliche Modellansicht | Aktiv im Musik-Erfolgsdialog; 220 CSS px hohe Bühne, Bildcontainer 60% breit, 220 px hoch, unten -5 px. Alpha-Rand bleibt unverändert; Räder auf programmatischen Schienen. Bewegung translateX(-20%) → translateX(65%) in 2800 ms. Bei reduzierter Bewegung direkte Enddarstellung. Keine Spielbedingung an Bewegung gekoppelt. |
| assets/objects/schluessel.png | PNG, 1536×1024 | Alpha, dekorative Frontalansicht | Aktiv als separater Maschinenhausschlüssel im Glocken-Erfolgsdialog; 140×95 CSS px contain. Vor Erfolg verborgen, danach bereit, nach Aufnahme dauerhaft im Inventar. Keine zusätzliche Türprüfung. |
| assets/audio/christmas/*.mp3 | zehn unveränderte Originaldateien, 8.432.640 Byte zusammen | nicht zutreffend | Exakte Einzelnamen und Genehmigung in AUDIO-SOURCES.md; alleiniger Audiokatalog data/music.js. Bedarfsladen, eine Wiedergabe, keine Dateinamen als Spiellösung, keine Audiodaten im Save. Technische Byte-Prüfung aller zehn bestanden. Hörprüfung der Startpunkte noch offen, Fallback ab 0 mit Vollwiedergabe. |

### Optionale noch fehlende Materialillustrationen

Die folgenden fünf Dateien sind seit Lieferung 103ada0 geprüft und in Phase 3B+ aktiv. Sie verbessern die Materialwirkung; die zugrunde liegenden Rätsel bleiben unverändert. Keine Lösungen, Titel, Notenfolgen, Schalter oder Beschriftungen einbrennen.

| Exakter künftiger Dateipfad | Format / Empfehlung | Alpha / Perspektive | Bewegliche Teile / Zustandsvarianten | Spielposition / Vertrag |
|---|---|---|---|---|
| assets/objects/notenblatt-leer.png | PNG, 600×800 | Alpha, frontal flach, warmes leeres Papier | eine neutrale Papiertextur genügt | Fünf Notenblatt-Kacheln im Musikdialog. Symbole, Titelwahl und enthüllte Ziffer immer HTML/SVG darüber. Dekorative Notenlinien sind keine Melodietranskription. |
| assets/objects/orgelleiste-leer.png | PNG, 1400×280 | Alpha, frontal, geschnitztes Holz | eine statische Leiste ohne Zeichen | Orgelcode-Nahdialog, fünf gleichmäßig verteilte freie Symbolplätze; Symbole aus ORGAN_SYMBOLS dynamisch darüber. Keine feste Ziffernfolge. |
| assets/objects/kirchenglocke.png | PNG, 512×640 | Alpha, frontal, Messingkörper, Aufnahme mittig oben | generischer Glockenkörper, neutral; fünf Instanzen unterschiedlich skalieren | Fünf Glockentaster in der Nahansicht; gemeinsame lokale Fläche 100×110. Aufhängung bei 50%/5,5%; Körper schwingt um oberen Mittelpunkt. Symbole und Tonhöhen separat programmatisch. Kein eigener Rasterauftrag pro Glocke nötig. |
| assets/objects/kirchenglocke-kloeppel.png | PNG, 512×640 | Alpha, gleiche Kamera/Leinwand | separater Klöppel, neutral; Bewegung über Transform | Optional zur Glocke, identischer Anker; keine fest gerenderten Leucht-/Schwungzustände nötig. Seit Phase 3B+ Raster-Klöppel hinter dem Glockenkörper; Symbole bleiben SVG. |
| assets/objects/sequencer-rahmen.png | PNG, 1800×900 | Alpha, exakt frontal, flach | statisches Retro-Metall-/Holzgehäuse; Innenfläche frei | Optionaler Rahmen um die 4×8-Matrix im Dialog. Dynamische Schalterfläche bleibt rechteckig, frei skalierbar und getrennt. Keine Schalter, LEDs, Zahlen, Logos oder Kabelprüfung im Raster. |

### Weiterhin programmatisch, keine Rastergenerierung

- js/ui/music-art.js: Mond, Glocke, Krone, Rose, Tor, Stern, Tanne, Herz, Schneeflocke, Kerze und Schlüssel-Fallback. Symbole ohne Font/Emoji-Abhängigkeit, dieselben IDs in Spiel, Journal und Leiste.
- Glocken: eine gemeinsame SVG-Körperform, fünf Größen und feste C4/D4/E4/G4/A4-Zuordnung. Licht/Schwingen über CSS/Animationsdienst, synchrone Hervorhebung aus dem Audiocursor.
- Sequencer: 32 echte HTML-Knöpfe, vier fest aktive Kontakte, acht Schrittanzeigen, Solo-Knöpfe, Referenzhilfe und vier rote Lampen. Bei Referenz ohne Hilfe niemals Zielschalter einblenden.
- Fensterlicht, Schienen, Kontrolllampen und „BEDIENUNG NUR ZU ZWEIT“ als CSS/HTML. Bewegungsreduktion und Abbruch bleiben vom gespeicherten Erfolg getrennt.
- Alle elektronischen Klänge und Glocken aus eigener Synthese. Keine Kraftwerk-Aufnahmen, Logos, Albumcover oder nachgebildeten Kraftwerk-Melodien.

## Überarbeitungsphase · gemeinsame räumliche und grafische Abnahme

**Planungsstand nach dem ersten praktischen Spieltest, 13.12.2026.** Umsetzung für den bisherigen Spielumfang in Phase 3B+ vor Mensch-Maschine und Finale. Materialkörper dürfen malerische Rasterillustrationen erhalten; Symbole, Zahlen, Rätselgeometrie und variable Zustände bleiben programmatisch. Vorhandene Dateien zuerst ausrichten und integrieren, bevor neue Varianten beauftragt werden.

### Objektplatzierung, besonders auf dem Hallentisch

Für **jeden** interaktiven Gegenstand in jeder Szene vor der grafischen Freigabe dokumentieren:

| Prüfpunkt | Verbindliches Abnahmekriterium |
|---|---|
| Perspektive | Kamerahöhe und sichtbare Ober-/Seitenflächen passen zur Umgebung; kein frontal gemaltes Objekt auf einer anders geneigten Tischfläche. |
| Position / Auflagepunkt | Sichtbare Fuß-/Kontaktlinie statt Mittelpunkt der transparenten PNG-Leinwand verankern. Anker in proportionalen Szenenkoordinaten erfassen; transparente Ränder bei der Ausrichtung berücksichtigen. |
| Größe | Größenverhältnis zu Tisch, Händen, Nachbarobjekten und Hintergrund glaubwürdig; Lesbarkeit über eine Nahansicht sichern, statt Weltobjekte beliebig zu vergrößern. |
| Oberfläche / Kontaktschatten | Grundfläche liegt vollständig auf der vorgesehenen Fläche. Ein kurzer weicher Kontaktschatten verbindet das Objekt mit ihr; ein großer universeller Schlagschatten darf kein Schweben erzeugen. |
| Licht | Lichtquelle, Farbtemperatur, Glanz und Schattenrichtung passen zu Kerzen/Fenstern der Szene und den verbindlichen Stilreferenzen. Selbstschatten im Objekt, äußere Kontaktschatten als getrennte Ebene. |
| Räumliche Überlagerung | Vorderkante, Deckel, Figuren und Nachbarobjekte verdecken einander in glaubwürdiger Reihenfolge. Fokus und nötige Interaktionen bleiben erkennbar. |
| Bedienung | Trefferfläche folgt dem wahrgenommenen Gegenstand und bleibt mindestens 48×48 CSS px bei Spielgröße; dekorative Vordergrund-/Schattenlayer blockieren keine Eingaben. |

In der **Weihnachtshalle** Kiste, drei Nüsse und Brief als gemeinsame Anordnung abnehmen: Kontaktpunkte auf der tatsächlichen Tischplatte, keine Grundfläche vor der Vorderkante, keine schwebenden Nüsse, keine perspektivisch flachgeklebte Kiste. Die bisherigen Werte in data/scenes.js und den Tabellen oben sind ausdrücklich noch keine freigegebenen neuen Platzierungen. Nach dem Ausrichten neue Anker und Ebenen gemeinsam dokumentieren. Eine benötigte Perspektivvariante unter neuem Dateinamen planen; vorhandene Originaldateien nicht überschreiben oder eigenmächtig verändern.

Tür-/Übergangsflächen ebenfalls raumweise prüfen. Gemalte Türen bevorzugen; andernfalls dezente, beschriftete Pfeile innerhalb der Szene. Pfeile, Beschriftungen und Sperrzustände bleiben HTML/SVG, keine in Hintergründe eingebrannten Navigationslösungen. Endgültige Übergangskoordinaten nach Bildprüfung festlegen, nicht ungeprüft aus der oberen Menüleiste übertragen.

<a id="waage-rastervertrag"></a>

## Waage · verbindlicher Raster- und Animationsvertrag

### Geltung, Stil und gemeinsame Zeichenfläche

Die handgemalte Waage hat in Phase 3B+ die schematische Nahansicht vollständig ersetzt. Der frühere SVG-Raum 600×130 mit Drehpunkt (300,35) wird nicht mehr verwendet; aktiv ist die folgende Montagefläche 1600×1000. Die kleine gemalte Waage im Arbeitszimmer und ihre Szenenkoordinaten werden dadurch nicht automatisch verändert.

- Logische Montagefläche: **1600×1000**, Ursprung links oben; x nach rechts, y nach unten. Alle folgenden Montagekoordinaten beziehen sich darauf und werden gemeinsam proportional skaliert.
- Einheitliche leicht erhöhte Frontalansicht ohne seitliche perspektivische Flucht. Historische Messing-/Holzwaage, handgemalte Oberflächen, warme Lichtführung von links oben, passend zu Schatzmeister und vorhandenen Stilreferenzen. Beide gleich langen Hebelarme müssen auch perspektivisch gleichwertig erscheinen.
- PNG, sRGB, echtes Alpha, keine schwarze/weiße Matte, kein beschnittener Schattenrand. Einzelteile dürfen nach Export nicht automatisch zugeschnitten oder unterschiedlich normalisiert werden. Exakte Leinwände und Anker sind Bestandteil des Liefervertrags.
- Keine Münznummern, Sterne, Gewichtsangaben, Beschriftungen oder Lösungshinweise in die Rasterbilder einarbeiten. Alle neun Münzen verwenden dasselbe Grundmotiv; die Fälschung ist vor der Lösung optisch nicht erkennbar.

### Dateipfade, Leinwände und Montagepunkte

Alle sechs folgenden Dateien sind **am 13.12.2026 geliefert und in Phase 3B+ implementiert**. Unterschiedliche Leinwandgrößen sparen unnötig große transparente Bitmaps; die angegebenen lokalen Anker dürfen deshalb nicht durch pauschales Zentrieren ersetzt werden.

| Exakter Dateipfad | Exakte Leinwand | Bildinhalt / lokale Anker | Montage auf 1600×1000 / Zustände |
|---|---|---|---|
| assets/objects/waage/staender.png | 1600×1000 | Feststehender Ständer und Fuß; sichtbare Lagerachse bei (800,260), Bodenkontakt mittig bei (800,900). Fuß ungefähr innerhalb x=580–1020, y=820–920. Kein Balken, keine Schalen. | Unverändert bei (0,0), nie drehen. Eine neutrale Variante für alle Ergebnisse; äußerer Kontaktschatten separat. |
| assets/objects/waage/balken.png | 1280×160 | Balken einschließlich beider Endösen; Drehpunkt lokal (640,80). Aufhängungen links (120,80), rechts (1160,80). Keine fest gemalten Ketten oder Schalen. | Neutrale linke obere Ecke (160,180). Globaler Drehpunkt P=(800,260); beide Arme 520 px. Dieselbe Datei für neutral/links/rechts; Bewegung per Transform. |
| assets/objects/waage/schale-hinten.png | 480×480 | Oberer Aufhängering, beide Ketten, hinterer Rand und Schalenkörper. Oberer Anker H=(240,24); Kettenanschlüsse am Rand links (64,300), rechts (416,300). Innenraum für separat gerenderte Münzen freihalten. | Zwei unabhängige Instanzen, eine je Seite. Ursprung jeweils rotierter Balken-Endpunkt minus H. Nicht spiegeln; Lichtquelle bleibt gleich. Keine Münzen einmalen. |
| assets/objects/waage/schale-vorne.png | 480×480 | Nur vordere Lippe/Vorderwand derselben Schale; sichtbarer Bereich ungefähr x=32–448, y=376–448. Rest transparent. Exakt gleiche Kamera und Kontur wie schale-hinten.png. | Je eine Instanz vor den Münzen; dieselbe Position wie zugehörige hintere Schale. Darf Münzränder verdecken, aber keine nötige Nummer unlesbar machen. |
| assets/objects/waage/lagerkappe.png | 128×128 | Feste vordere Lagerabdeckung; Achsmitte lokal (64,64). Keine beweglichen Balkenteile. | Ursprung (736,196), Mittelpunkt auf P. Verdeckt das Gelenk des darunter drehenden Balkens; bleibt selbst fest. |
| assets/objects/waage/muenze-basis.png | 256×256 | Eine neutrale handgemalte Goldmünze mit dezenter Kantenstärke, zur Schale passender Ansicht; Gesichtszentrum/Nummernanker (128,128), Materialkontur mit mindestens 16 px transparentem Außenrand. Keine Zahl, kein Stern, kein abweichendes Fälschungsmerkmal. | Neun Instanzen für IDs 1–9, auch in der Ablage. Nummer und spätere Sternseite programmatisch aufsetzen; ein gemeinsames Materialbild genügt. |

Die Vorder-/Hinterteile sind anhand einer gemeinsamen Montageansicht zu liefern und zu prüfen. Schalenkörper und Ketten einer Seite werden zusammen verschoben; der obere Ring liegt dabei immer exakt auf seinem Balken-Endpunkt. Ein generiertes Gesamtbild ist nur eine Sichtreferenz und ersetzt diese freigestellten Ebenen nicht.

### Drehung, Aufhängung und Ebenenreihenfolge

Neutral: P=(800,260), linker Endpunkt Aₗ=(280,260), rechter Endpunkt Aᵣ=(1320,260). Bei Winkel θ, positiv im Uhrzeigersinn, gilt für den Abstand d=520:

~~~text
Aₗ(θ) = (800 − d·cos θ, 260 − d·sin θ)
Aᵣ(θ) = (800 + d·cos θ, 260 + d·sin θ)
Schalenursprung je Seite = A(θ) − (240,24)
~~~

Die Schalen bleiben im Bildschirmkoordinatensystem aufrecht und ihre Ränder waagerecht. Sie werden an den aktuellen Endpunkt verschoben, **nicht starr mit dem Balken gedreht**. Bei einer verschachtelten Transformationsgruppe wäre eine passende Gegendrehung nötig; bevorzugt Schalen unabhängig im gemeinsamen Montagekoordinatensystem positionieren. Es dürfen weder Ketten vom Balken abreißen noch Aufhängungen gegeneinander wandern.

Zeichenreihenfolge von hinten nach vorn:

1. Tisch-/Raumunterlage der Nahansicht und separat erzeugter weicher Fuß-Kontaktschatten bei (800,900).
2. Feststehender Ständer.
3. Beweglicher Balken, um P gedreht.
4. Hintere Schalen samt Ketten und oberem Ring, an Aₗ/Aᵣ aufgehängt.
5. Münzinstanzen und ihre programmatischen Nummern innerhalb der jeweiligen Schale; Ablagemünzen in der eigenen zugeordneten Fläche.
6. Vordere Schalenlippen zur räumlichen Überdeckung.
7. Feste Lagerkappe vor dem Balkengelenk.
8. Fokus, Auswahl, großzügige Touchflächen und situative Rückmeldung. Dekorative Bilder/Schatten selbst fangen keine Eingaben ab.

### Animations- und Bedienungsanforderungen

- Gewichtslogik unverändert aus js/core/state.js verwenden: neun IDs, bestehende Massen/Fälschung, nur zwei gültige Wägungen pro Versuch, gleich viele Münzen pro Seite als Voraussetzung, vorhandene Protokollierung und Teilneustart. Kein neuer Vergleich anhand von Pixeln oder Animationen.
- Für die **Ergebnisdarstellung** weiterhin θ = −7° × compare-Ergebnis verwenden: +1 → linke Seite schwerer/links unten; −1 → rechte Seite schwerer/rechts unten; 0 → waagerecht. Die Grafik entscheidet nie selbst, welche Seite schwerer ist.
- Wiegebewegung ungefähr 700–1000 ms, weich beschleunigt/gebremst; höchstens sehr kleine gedämpfte Nachbewegung bis insgesamt ±8°. Ständer und Lagerkappe bewegen sich nicht. Schalenpositionen aus demselben aktuellen θ ableiten, damit Drehung und Aufhängung während der ganzen Animation verbunden bleiben.
- Die bestehende automatische Leerung nach einer gültigen Wägung erhalten. Eine kurze Ergebnisanimation darf die protokollierte Verteilung zeigen; anschließend leere Schalen wieder neutral darstellen. Keine dauerhaft schief stehende leere Waage. Das Ergebnis bleibt im Notizbuch, ohne eine neue Wägung zu zählen.
- Umlegen, Ziehen und Vorschauen dürfen keine zusätzliche Gewichtsprüfung oder verbrauchsfreie Lösungshinweise auslösen. Erst die bestehende gültige Aktion „Wiegen“ liefert eine Gewichtsrelation.
- Alle neun Münzen bleiben einzeln wählbar, verschiebbar und nummeriert; auch bei dichter Belegung muss die Tap-Alternative funktionieren. Nummern bleiben lesbar und vor Schalenlippen erkennbar. Nicht ausschließlich kleine gemalte Bildbereiche als Touchziele verwenden.
- Münzgrundmotiv etwa 128 Montagepixel groß einsetzen und die Bedienfläche auf dem tatsächlichen iPad mindestens 48×48 CSS px halten. Bei wenig Platz Nahansicht/Bedienbereich anpassen, keine unbedienbar kleinen Münzen erzeugen.
- Erfolgsdrehen zur Sternseite nur nach bestätigter Lösung; Stern als programmatisches achtzackiges Motiv. Drag-Abbruch stellt die letzte gültige Ablage wieder dar; Grafikbewegung verändert keine Gewichte oder gespeicherten Plätze.
- Spielstand vor/ohne Animationsabschluss sichern. Bei Reload die tatsächlichen Ablagen wiederherstellen, kein laufendes Wiegen fortsetzen. Reduced Motion zeigt den verständlichen Ergebniszustand kurz oder direkt und kehrt bei leeren Schalen neutral zurück. Keine Pflicht zu Klang, Pendeln oder Warteanimation.

**Abnahme vor Integration:** Montage bei 0°, −7° und +7° prüfen, einschließlich Kettenanschlüssen, waagerechten Schalen, freiem Bildrand und Kontakt zum Untergrund. Gleiche/ungültige Belegung, beide Gewichtsrichtungen, volle Ablagen, Tap/Drag, zwei gültige Wägungen, Neustart und Wiederaufnahme testen. Bildtausch darf weder die Fälschung sichtbar verraten noch fachliche Testergebnisse ändern.

<a id="materialpruefung-ueberarbeitung"></a>

## Materialprüfung der übrigen Rätsel · geplanter Austausch

Dies ist die Prüfliste für die spätere Überarbeitungsphase, keine Behauptung bereits abgenommener Grafik. **Zuerst vorhandene Illustrationen verwenden.** Bereits gelieferte Kostüme, Truhen, Tresorteile, Werkzeuge, Figuren, Schlüssel und Modellzug nicht erneut beauftragen. Zusätzliche Varianten erst nach Prüfung ihrer tatsächlichen Perspektive/Anker konkretisieren.

| Bereich | Material-/Rasterprüfung | Was programmatisch und fachlich unverändert bleibt |
|---|---|---|
| Halle / Prolog | Brief, Nüsse und Kiste glaubwürdig auf der Tischfläche montieren; vorhandene Öffnungszustände, Korpus und Deckel prüfen. Schatten und Vordergrundüberlagerung ergänzen. | Siegelbelegung, Inventarstatus, situative Hervorhebung und Raumübergänge. |
| I1 Waage | Verbindliches neues Rasterset oben; keine weitere schematische Gesamtwaage als endgültige Grafik. | Massen, Münz-IDs, Nummern, Stern, Wägungszahl und Ergebnisprotokoll. |
| I2/I3 Geheimschrift / Fotospur | Vorhandene Briefillustration und passende Papier-/Rahmenmaterialien nutzen; Schublade als Gegenstand inszenieren. Keine privaten Familienfotos als Repository-Asset. | Gemeinsame Pigpen-Glyphen, Zuordnung, lesbarer Klartext und lokal konfigurierter Fotohinweis. |
| I4 Tresor | Vorhandenen Korpus, Tür und Griff ausrichten und als glaubwürdige Öffnung integrieren; sterilen Ersatzkasten im Erfolgsdialog ersetzen. | Walzen, vier logische Zeichen, Prüfung und Siegelvergabe. |
| II1 Verwandlungen | **Logikrätsel umgesetzt:** geöffneter Kleiderschrank, Brief, Grundfigur, drei Haselnüsse, Vorschaugrafiken aus den Kleidungslayern (siehe [Kleiderkammer-Materialvertrag](#kleiderkammer-materialvertrag)). | Slots, gewählte Teile, Anlasshinweise und Prüfung aller Kombinationen. |
| II2 Meisterschützin | Zielscheiben auf Materialwirkung prüfen: Holzträger/Rand bei Bedarf handgemalt, vorhandene Einladung nutzen. Erst nach Sichtprüfung neuen Rasterbedarf festlegen. | Ringe, Zielzone, Marker, Bewegung, tatsächliche Trefferprüfung und Trefferzustände. |
| II3 Maskenball | Vorhandene sieben Figuren erhalten; Fundstücke, Dialograhmen und Notizbuch als zusammengehörige Papier-/Spielweltansichten gestalten. | Aussagen, Sprecher, Belege und logische Beweisprüfung. |
| II4 Kreativitätsvorgaben | Die drei Generatoren auf passende Gehäuse-/Papiermaterialien prüfen; keine fremdartigen Formularkästen. Neue Rahmen erst nach gestalterischer Abnahme spezifizieren. | Zufallsvorgaben, Text, einmaliges Neuwürfeln und reale Kreativität ohne Bewertung. |
| II5 Märchentruhe | Bereits gelieferte Gesamtgrafik sowie Korpus/Deckel ausrichten und den generischen Kistenplatzhalter ersetzen. | Codewalzen, lokaler Code, Freischaltung und zweites Siegel. |
| III1 Werkstatt | **Basteltisch umgesetzt** mit vorhandenen Werkzeugen, Kissen, Musterbuch und Arbeitstisch-Nahansicht; weitere Materialien nach dem [Basteltisch-Materialvertrag](#basteltisch-materialvertrag). Schatulle/Wachssiegel/Papierschlüssel nach bestehenden Verträgen. | Gemeinsame Stempelgeometrie, Farben, tatsächliche transparente Papiermasken, Kartenelemente, Undo und Mindestprüfung. Keine fertigen Lösungsbilder. |
| III2 Kirche | Optionale Papier-, Holzleisten- und Glockenkörper aus dem bestehenden Phase-3B-Vertrag prüfen. Memory-Karten und Orgel als zusammenhängende Gegenstandsansichten gestalten. | Titelzuordnung, Symbole/Ziffern, Kartenordnung, Tonfolgen und synchrone Hervorhebung. |
| III3 Sequencer | Malerische Materialwirkung des Retro-Pults verbessern; vorhandenen Modellzug und optionalen leeren Gehäuserahmen verwenden. | 32 echte Schalter, feste Kontakte, acht Schritte, Solo/Referenz und Klang-/Zielmatrix. Keine Zielschalter einbrennen. |
| III4 Mensch-Maschine / Finale | **Nach funktionaler Fertigstellung:** Gehäuse, Steckermaterial, Handbuchrahmen, Kisten-/Tuchlayer und Gutscheinpapier gegen das bestehende Konzept prüfen; anschließend fehlende Materialdateien spezifizieren. | Regelzeichen, Codes, Transformationssymbole, Zustandsanzeigen, Handflächenbestätigung, Siegel-/Finalelogik und variable persönliche Texte. |

Bei einer Neubearbeitung immer Dateipfad, Format, Leinwand, Alpha, Perspektive, Anker, Ebenen, bewegliche Teile und Varianten vor dem Generierungsauftrag festhalten. Die drei vorhandenen Stilreferenzen bleiben verbindlich. Körper und Materialien vermitteln das Weihnachtsmärchen; die variablen Rätselinformationen bleiben scharf, lesbar und programmatisch korrekt.



<a id="basteltisch-materialvertrag"></a>

<a id="kleiderkammer-materialvertrag"></a>
## Kleiderkammer · Logikrätsel-Materialvertrag (II1)

Verwendet ausschließlich vorhandene Illustrationen; keine Originaldatei verändert.

| Verwendung | Datei | Einbindung |
|---|---|---|
| Geöffneter Schrank | assets/objects/kleiderschrank-offen.png (1800×1800, Alpha) | quadratisch in voller Höhe; Innenraum gemessen: Seitenwände 26,5–73,5 %, oberer Boden bis 33 %, Stange 37 %, mittlerer Boden 72 %, unterer Boden 84 %. Kopfschmuck 19,5–33 %, Gewänder 36,4–71 %, Schuhe 73,5–83,5 %. Seit dieser Überarbeitung im Asset-Manifest. |
| Grundfigur | assets/characters/ankleidefigur.png | im Raum allein (schlichte Grundkleidung); Verwandlung legt die unveränderten 1024×1536-Layer darüber. |
| Kleidungslayer | assets/costumes/*.png (9 × 1024×1536) | **unverändert** für Figur und Verwandlungsanimation. |
| Vorschaugrafiken | assets/costumes/vorschau/*.png (9 Dateien, neu) | aus den Layern erzeugt: Alpha-Begrenzung + 12 px Rand. Kopfschmuck 2× hochskaliert (261–276 px breit), Gewänder auf 540 px Höhe verkleinert, Schuhpaare enger zusammengesetzt (384 bzw. 460 px breit, 2×). Nur Schrank und Nussplätze. |
| Haselnüsse | assets/objects/haselnuss-geschlossen.png, haselnuss-offen.png | Nussköpfe I–III; während der Verwandlung geschlossen → offen. |
| Brief | assets/objects/brief-versiegelt.png | antippbarer Umschlag; der Brieftext ist HTML auf CSS-Papier. |

Optional, nicht nötig für die Funktion (greifen erst nach Manifest-Eintrag und Codeanpassung):

| Datei | Größe | Anforderungen |
|---|---|---|
| assets/costumes/vorschau/*-hd.png | je ≥ 2× Anzeigegröße | eigens gemalte Schrankansichten (Gewänder auf Bügel, Kopfschmuck liegend, Schuhpaar nebeneinander), transparent, gleiche Beleuchtung von links oben; besonders für den kleinen silbernen Haarschmuck. |
| assets/objects/brief-offen.png | 1400×1000 | aufgefaltetes Briefpapier mit gebrochenem Siegel, leere Schreibfläche ≥ 70 % für HTML-Text, Alpha. |
| assets/objects/haselnuss-schale-leuchtend.png | 512×512 | geöffnete Nuss mit warmem Innenlicht für den Verwandlungsmoment, Alpha. |
## Papierwerkstatt · Basteltisch-Materialvertrag

Die überarbeitete Werkstatt (siehe PUZZLES.md III1) zeigt alle Werkzeuge als Gegenstände auf einem Tisch. Sie verwendet ausschließlich bereits vorhandene Illustrationen; fehlende Materialien sind vorerst CSS/SVG. Keine Originaldatei wurde verändert, beschnitten oder umgefärbt. Zuschnitt, Färbung und Etiketten geschehen nur zur Laufzeit per CSS.

### Aktive Montage (vorhandene Dateien)

| Datei | Verwendung | Technische Montage |
|---|---|---|
| assets/closeups/papierwerkstatt-arbeitstisch.webp (1600×1200) | Tischfläche des gesamten Musterbuch-Dialogs | `background: center/cover`; die Dekoration an den Bildrändern darf von Werkzeugen überdeckt werden. |
| assets/objects/holzstempel.png (1448×1086, Alpha) | jeder Holzstempel der Stempelkiste (4 beim Kranz, 8 bei der Karte) und Andruckanimation auf dem Papier | Sichtbarer Stempel liegt bei x 21–79 %, y 8–90 % der Leinwand. Darstellung per Laufzeit-Zuschnitt: Bild 172 % × 122 % des Knopfs, Versatz −36 %/−10 %, Knopf-Seitenverhältnis 0,94. Motivetikett (cremefarbenes Feld mit SVG-Motiv) über der Blockvorderseite: links 10 %, oben 62 %, 66 % × 34 % des Knopfs. Etikett in Holzbraun #4A2F1D, nach dem Einfärben in Tintenfarbe. Andruck: 24 % der Papierbreite, Unterkante des Blocks (90 % Bildhöhe) auf dem Tippunkt. |
| assets/objects/stempelkissen.png (1448×1086, Alpha) | vier Stempelkissen | Zuschnitt: Bild 135 % × 122 %, Versatz −17,6 %/−9,8 %, Seitenverhältnis 1,2. Filzfläche als Polygon in Prozent der Originalleinwand: (18,6 55,1) (69,1 46,5) (83,9 69,2) (32,5 81,2). Darüber liegt eine CSS-Fläche in der Tintenfarbe (radialer Verlauf, Deckkraft 0,93). Farbname unter jedem Kissen. |
| assets/objects/notizbuch-offen.png (1536×1024, Alpha) | aufgeschlagenes Musterbuch rechts oben | Bild 122 % Breite, Versatz −10,4 %/−9,3 %, Container 1,43:1. Seitenflächen im Container: links x 7 %, rechts x 53 %, je 41–42 % breit, y 8 %, Höhe 76 %. Inhalt (Beispielkranz, Fortschritt, Schlüsselmotiv, Checkliste) bleibt HTML/SVG. |

### Benötigte bzw. empfohlene Materialillustrationen

Alle Dateien: PNG mit echtem Alpha (kein eingebrannter Hintergrund, kein Schachbrett), Draufsicht schräg von vorne oben wie holzstempel.png und stempelkissen.png, warmes Werkstattlicht von links oben, Malstil der drei Referenzen unter assets/references/. Keine Lösungen, Motive, Zahlen oder Schrift einbrennen; Motive und Texte bleiben programmatisch. Aktivierung erst nach Leinwand-/Alpha-Prüfung durch Eintrag in data/asset-manifest.js. Bis dahin bleibt der CSS-Ersatz aktiv.

| Exakter Dateipfad | Format / Auflösung | Inhalt und Zustände | Spielposition / Renderervertrag | Priorität |
|---|---|---|---|---|
| assets/objects/werkstatt/stempelkiste-offen.png | PNG, 1200×1100 | geöffnete flache Holzkiste mit **einem** großen, leeren Innenfach (dunkler Filzboden), ohne Stempel; Rand max. 7 % je Seite; aufgeklappter Deckel optional hinter dem Kasten im oberen 12 % | ersetzt das CSS-Tablett `.stamp-box` als Hintergrund (`100% 100%`). Stempel bleiben eigene Touchziele und werden im Innenfach angeordnet (2×2 Kranz, 3 Spalten Karte). Innenfläche x 7–93 %, y 14–93 % | hoch |
| assets/objects/werkstatt/wortstempel.png | PNG, 1600×360 | langer Holzleistenstempel von vorne/oben, leere glatte Vorderseite für ein Etikett, ohne Schrift | ersetzt die CSS-Holzleiste `.word-stamp`. Etikettfläche x 8–92 %, y 30–80 %; Text wird programmatisch gesetzt | mittel |
| assets/objects/werkstatt/holzstempel-hell.png | PNG, 1448×1086, **gleiche Kamera, Leinwand und Blockposition wie holzstempel.png** | Variante in hellerem Holz mit flacherem Griff zur Unterscheidung der Karten-Stempel (Rentier, Geschenk, Herz, Baum) | gleiche Zuschnitt- und Etikettwerte wie holzstempel.png, damit beide austauschbar sind | niedrig |
| assets/objects/werkstatt/motivstanzer.png | PNG, 900×900 | Hebel-Motivstanzer aus Messing/Gusseisen, Hebel oben, Stanzöffnung vorne leer | Dekoration neben der Motivschale der Karte; optionaler Andruck beim Aufkleben eines Stanzmotivs | mittel |
| assets/objects/werkstatt/motivstanzer-hebel.png | PNG, 900×900, gleiche Leinwand wie motivstanzer.png | nur der Hebel, Drehpunkt bei 50 %/30 % der Leinwand | animiert um max. 18° nach unten; gemeinsam contain-skaliert, nie einzeln beschnitten | niedrig |
| assets/objects/werkstatt/motivschale.png | PNG, 900×560 | flache Porzellan- oder Holzschale, leer | ersetzt die CSS-Schale `.punch-tray`. Innenfläche x 10–90 %, y 18–82 %; die fünf goldenen Stanzmotive und zwei Schleifen bleiben SVG-Touchziele darin | mittel |
| assets/objects/werkstatt/karton-creme.png, karton-bordeaux.png, karton-tannengruen.png | PNG, je 600×480 | je ein leicht schräg liegender Kartonbogen mit feiner Büttenkante, Farben genau #F4E6CB / #8C3945 / #294D3D | ersetzt die farbigen Flächen der Kartonbögen (`.paper-sheet`). Die Karte selbst bleibt SVG in derselben Farbe | mittel |
| assets/objects/werkstatt/papierstruktur.png | PNG, 1024×1024, **nahtlos kachelbar**, Graustufen | Papierfaser-/Büttenstruktur ohne Farbe | optional als `mix-blend-mode: multiply` über Karte und Kranzpapier; darf Abdrücke nicht verfälschen (max. 12 % Abdunklung) | niedrig |
| assets/objects/werkstatt/schleife-rot.png, schleife-gold.png | PNG, je 512×384 | Satinschleife in Bordeaux bzw. Honiggold, von oben | nur als Werkzeug in der Motivschale; auf der Karte bleibt die Schleife SVG (Größe/Drehung/Speicherung) | niedrig |
| assets/objects/werkstatt/goldfolie.png | PNG, 1100×1100 | glänzende, leicht geknitterte Goldfolie, deckend, quadratisch, ohne Muster | ersetzt den Verlauf der `.foil-art` (viewBox −5…105). Muss in jeder 20er-Rasterzelle gleich hell genug für das Schlüsselmotiv sein | niedrig |

**Nicht als Raster bestellen:** ausgestanzte Papierlagen A/B (Löcher müssen exakt aus MASK_A/MASK_B entstehen), Stempelabdrücke, Motivetiketten, Beispielkranz, Schlüsselmotiv, Checklisten.

## Phase 3B+ · aktueller Integrationsstand (13.12.2026)

Maßgeblich ist dieser Status gegenüber den historischen Zeilen oben. Keine Originalillustration zugeschnitten, umgefärbt oder überschrieben.

| Bereich | Aktive Dateien / Montage | Offene Lieferung oder Abnahme |
|---|---|---|
| Menü | inventar-tasche.png, notizbuch-geschlossen.png, laterne.png; beschriftete Taster mindestens 48×48 CSS px | praktischer Fingerlauf |
| Halle | weihnachtskiste-korpus/-deckel.png auf gemeinsamer 1200×800-Leinwand, Verhältnis 3:2; x65%, y48%, w22%, h20%. Material steht am unteren Rand der Touchfläche. Nüsse x40/48/56%, y61/60/59%, w6%, h8%; Brief x23%, y59%, w16%, h11%, flach/leicht gedreht. Schatten separat in CSS. | persönliche visuelle Abnahme am iPad; Finale bleibt gesperrt |
| Tresor | Korpus/Tür 800×1000, Griff 256×256; Türscharnier bei 20%/50% des unveränderten Gesamtcanvas, Griff bei 40%/51%, w24%, h8%. Tür öffnet 105°; Siegel liegt zwischen Korpus und Tür. | Geräteanimation prüfen |
| Märchentruhe | Gesamtbild/Korpus/Deckel 900×650; Ballsaal-Fuß (1035,1000), sichtbare Höhe 90; Grundraster 1448×1086; Öffnung mit angehobenem Deckel. | persönliche visuelle Abnahme |
| Ankleide | Grundfigur plus alle neun PNGs mit exakt 1024×1536 aktiv. Keine Einzelteile beschnitten; Kopf zuletzt, Schuhe bei langen Kleidern hinter dem Saum. | persönliche visuelle Abnahme, keine 27 Ganzfiguren bestellen |
| Waage | alle sechs assets/objects/waage/*.png mit exakt den Vertragsmaßen aktiv. Montage 1600×1000, P=(800,260), H=(240,24), d=520; unabhängig aufrechte Schalen. Geprüfte Geometrie −8°…+8°. | realer Finger-Drag/Safari |
| Dorf/Zug | winterdorf.webp 1600×1200 und dorf-figur.png 384×512 aktiv; Fußanker und Weggeometrie erhalten. modellzug.png weiterhin aktive dekorative Belohnung. | tatsächliche iPad-Leistung |
| Werkstattmaterial | Basteltisch: papierwerkstatt-arbeitstisch.webp als Tischfläche, holzstempel.png je Stempel mit Motivetikett, stempelkissen.png mit eingefärbtem Filz, notizbuch-offen.png als Musterbuch. Materialadapter für Schatulle, Wachssiegel und Papierschlüssel vorbereitet. | optionale Basteltisch-Materialien laut [Vertrag](#basteltisch-materialvertrag); Schatullen-Korpus/-Deckel, wachssiegel.png und papierschluessel.png aus obigem Vertrag fehlen; CSS/SVG bleiben funktional | Schatullen-Korpus/-Deckel, wachssiegel.png und papierschluessel.png aus obigem Vertrag fehlen; SVG/CSS bleiben funktional |
| Musikmaterial | Alle fünf Rasterdateien aus Commit 103ada0 mit Vertragsmaßen geprüft und aktiv. Symbole in den fünf Vertiefungen der Orgelleiste ausgerichtet, Matrix im 2:1-Retrogehäuse. | reale Geräteabnahme; keine Lösung/Titel/Ziffer/Schalter im Raster |

**Waagenlaufzeit:** Der Publikationscheck und Geometrie-/PNG-Test sichern das vollständige Sechser-Set ab; die alte schematische Waage ist vollständig entfernt. Originalbilder bleiben in ihren Canvasmaßen. Ständer → Balken → hintere Schalen → Münzen/Nummern → vordere Lippen → Lagerkappe. Die HTML-Münzen mit 52×52 CSS px dienen zugleich als Tap-/Drag-Alternative, grafische Schalen akzeptieren dieselben Ablageaktionen. Die Ergebnisanimation nutzt den bereits gespeicherten unveränderlichen Wägungsdatensatz und kehrt danach zur tatsächlichen leeren Neutralstellung zurück. Neue Eingabe, Dialogabbruch oder Reload dürfen die gespeicherte Gewichtslogik nicht verändern. Keine dauerhafte Schieflage leerer Schalen.

**Materialadapter:** js/ui/materials.js und ui/music-art.js. Fehlende Dateien erst nach Leinwand-/Alpha-/Ankerprüfung ins Manifest aufnehmen. Die Kirchendateien sind seit Lieferung 103ada0 aktiv; die noch fehlenden Werkstattdateien werden nicht angefordert. Keine 404 als normale Lieferprüfung. Kistenlayer werden gemeinsam contain-skaliert, niemals einzeln auf ihre sichtbaren Pixel beschnitten.

**Schriften:** assets/fonts/CormorantGaramond-latin.woff2 und Lora-latin.woff2, je etwa 38 KB; Lora-OFL.txt und CormorantGaramond-OFL.txt sowie Quellen in assets/fonts/README.md. Lokal geladen, deutsche Zeichen enthalten, keine CDN-Abhängigkeit.

Die Schalenmünzen werden mittig in perspektivisch flachen Reihen auf der Innenfläche angeordnet (128×82 Montagepixel), mit separatem Kontaktschatten und lesbarer, unverzerrter Nummer. Vorne liegende Lippen überdecken die Münzränder. Die Nahansicht verwendet die vorhandene Arbeitszimmerillustration als reine CSS-Hintergrundvergrößerung; keine Datei wird geändert. Nach der Ergebnispose fahren die bereits entleerten Schalen sanft in die Neutralstellung zurück. Die Sternmünze zeigt nach bestätigter Auswahl ein programmatisches Polygon mit genau acht äußeren und acht inneren Eckpunkten.

Nachgeliefert in Commit 103ada0 und integriert: notenblatt-leer.png (600×800), orgelleiste-leer.png (1400×280), kirchenglocke.png und kirchenglocke-kloeppel.png (je 512×640), sequencer-rahmen.png (1800×900). Unveränderte Originale, keine eingebrannten Lösungszeichen. Klöppel hinter dem Glockenkörper, dynamisches Symbol davor. Orgelsymbole liegen in den fünf Vertiefungen bei etwa 18/34/50/66/82 Prozent; Sequencer-Fläche bleibt im proportionalen 2:1-Rahmen mit mindestens 48 px Schaltern.


<a id="raeumliche-montage"></a>

## Raumkorrektur Phase 3B+ · Größen, Konturen und Oberflächen

Maßgeblich für zusätzliche Objekte sind **data/staging.js** und **js/ui/staged-object.js**, dargestellt mit css/spatial.css. Alle PNGs bleiben unverändert und behalten ihren vollständigen Canvas. Sichtbare Alpha-Grenzen (Schwelle 32/255) bestimmen die Montage, nicht die transparenten Außenränder. Bilder und mindestens 48×48 CSS px große Touchflächen sind getrennt. Es wird keine Grafikdatei beschnitten; der vollständige Canvas wird innerhalb des bemessenen Rahmens registriert.

### Ballsaal · physische Bezugspunkte

Grundbild 1448×1086, Positionen x/y in dessen Pixelkoordinaten, y jeweils Fußpunkt auf dem Parkett. H ist die Höhe der sichtbaren Kontur; die Browserdarstellung skaliert proportional. Gegenprüfung an Tür, Fenstersimsen, Kamin und perspektivisch zurückweichendem Parkett.

| Gast | Fußpunkt x/y | H | Raumbezug |
|---|---|---|---|
| Fuchs A | 195 / 875 | 450 | vorn beim Kamin, frei unterhalb des Buchs |
| Hirsch B | 475 / 755 | 390 | weiter hinten beim linken Fenster |
| Schwan C | 675 / 930 | 455 | vordere Mitte, größere perspektivische Erscheinung |
| Eule D | 930 / 810 | 405 | mittlere Tiefe beim zentralen Fenster |
| Rabe E | 1125 / 750 | 400 | weiter hinten beim rechten Fenster |
| Schmetterling F | 1290 / 940 | 460 | vorn rechts, Tür bleibt erkennbar |

Die tatsächlichen Figuren sind bei 1024×768 etwa 227–267 CSS px hoch statt zuvor etwa 150–160. Vorder- und Hintergrundgrößen sind bewusst unterschiedlich. Eule und enttarnte Eule verwenden deckungsgleiche Konturen und denselben Fußpunkt, ohne Größensprung. Z-Reihenfolge folgt der Bodentiefe. Weiche braune Kontaktschatten unter Sohlen/Saum, zurückhaltende Laufzeitkorrektur sepia(.07), saturate(.94), brightness(1.02). Keine Änderung am Originalbild.

Trefferflächen der Gäste folgen einer aus 16 Alpha-Bändern abgeleiteten Silhouette mit kleiner Toleranz; transparente Bereiche fangen dadurch keine Nachbarfigur ab. Nur die Trefferfläche wird begrenzt, die Illustration bleibt unbeschnitten. Geprüft: Kopfhöhe, Oberkörper und unterer Körper jedes Gastes treffen jeweils den eigenen Hotspot.

Garderobenbuch: vorhandenes notizbuch-geschlossen.png, Auflage bei (225,420) auf dem Kaminsims, sichtbare Höhe 70. Terrassenbrief: brief-versiegelt.png flach auf dem freien rechten Teil des mittleren Fenstersimses, Auflage (815,570), 76×29, −5° Drehung. Märchentruhe: vorhandene gemeinsame 900×650-Layer auf eigener freier Parkettfläche bei (1035,1000), sichtbare Höhe 90, Breite etwa 184; weicher Bodenschatten. Ihr Rahmen überschneidet keine Gastfigur.

### Übertragung auf die anderen Räume

| Raum | Sichtprüfung / Anpassung |
|---|---|
| Herrenhaus / Schloss | Gemalte Tür-/Torhotspots an Architektur geprüft, keine zusätzlichen schwebenden Körper |
| Halle | Brief Auflage (445,736), 168×63, −7°; Nussfüße (625,740), (770,731), (910,725), jeweils Höhe 32. Geöffnete Schalen werden auf denselben Auflagepunkt registriert. Kleine tatsächliche Nüsse mit unabhängigen 48px-Treffern; Prolog weiterhin normal spielbar. Kiste weiterhin auf Tischfläche. |
| Arbeitszimmer | Tresor-Basis aus sichtbaren PNG-Grenzen bei (1187,598), Höhe 196, Schatten auf freiem Boden hinter dem Schreibtisch. Waage, Rahmen und Schublade an vorhandener Architektur geprüft. |
| Kleiderkammer | Körper und alle neun Kostümlayer als gemeinsame Vereinigung vermessen: (147,14,723,1441) innerhalb 1024×1536. Fuß (720,880), Montagehöhe 485. Ausreichende Körpergröße gegenüber Schrank und Spiegel, alle Kostüme gleicher Bodenanker. |
| Waldlichtung | Vorhandene zielscheibe-holz.png, PNG 1024×1024 mit Alpha, aktiv: Materialkörper statt glattem Farbkreis. Standfüße/Schatten setzen auf Schnee auf. Ringe, Zielzone, Bewegung und Trefferlogik bleiben Code. Keine Änderung der Treffergeometrie. |
| Papierwerkstatt | Werkzeuge, Musterkarte und Schatullenhotspot liegen auf den gemalten Tisch-/Regalflächen; kein frei hinzugefügtes schwebendes Rasterobjekt. |
| Kirche | notizbuch-offen.png flach auf der Sitzfläche der vorderen linken Bank bei (280,875), 90×30, −3°. Glockengruppe mit sichtbarer Holzaufhängung statt frei schwebender Einzelglocken; Eingabe und Tonfolgen unverändert. |
| Maschinenhaus | Pulte, Zug und Regale gehören bereits zur Illustration; Lampen an der Front des mittleren Geräts geprüft. Keine neue Kooperationsmechanik. |
| Winterdorf | Eigenständiger Kartenmaßstab, Fußanker der Spielfigur und Gebäudezugänge geprüft; Wegfindung und Kollision unverändert. |

Alle Räume tatsächlich bei 1024×768 im Browser gesichtet; Ballsaal maskiert/enttarnt geprüft, Quellenbilder nicht bearbeitet. Screenshots und Grenzen in TESTPLAN.md. Bei neuen PNGs mit anderen transparenten Rändern Metadaten neu ermitteln und erneut am Bild abnehmen. Reproduzierbare Alpha-Prüfung ohne Bildänderung: node scripts/inspect-sprites.mjs assets/characters/gast-fuchs.png. Das Werkzeug unterstützt RGBA8-PNGs ohne Interlacing; aktuelle Dateien entsprechen diesem Vertrag.

## Finale · Bildschichten (Phase 4)

**Web-Kopien:** Das Spiel lädt die verkleinerten WebP-Dateien aus assets/finale/web/ (Pfade in data/finale.js). Wird ein Original in assets/finale/ ersetzt, muss auch die gleichnamige Web-Kopie neu erzeugt werden.

**Laufendes Paar im Winterdorf:** assets/characters/dorf-mann.webp und dorf-frau.webp, je 1024×1024 mit Alpha, Raster 4×4 (Zeilen: nach unten, links, rechts, oben; je vier Laufphasen; Füße bei 92 % der Zellhöhe). Aktiv, sobald beide in data/asset-manifest.js stehen; bis dahin läuft dorf-figur.png.

Pakete 10A–C sind integriert: drei Rahmen und Tücher, Präsentationshintergrund, Gutscheinpergament und siegel-basis.png (512×512, sichtbarer Kreis 16–496). Das gemeinsame Raster-Siegel trägt römische HTML-Ziffern in Belohnungen, Inventar, Kiste und Finale; Positionen, Zeiten und Texte stehen getrennt in data/finale.js, Animation und Interaktion in js/ui/finale.js und css/finale.css. Vorhandene Kistenebenen (weihnachtskiste-korpus.png, weihnachtskiste-deckel.png, gemeinsame 1200×800-Leinwand) bleiben unverändert.

Komposition: 16:10-Bühne (Referenz 1600×1000), auf jedem Bildschirm eingepasst. Kiste mittig, Mitte bei 50 % / 76,5 %, Breite 34 % (CHEST_LAYOUT.stage); Lichtaustritt aus der Öffnung bei etwa 50 % / 71 %. Rahmen als Mittelanker: links 22 % / 40 % (Breite 22 %, −1,2°), Mitte 50 % / 38 % (26 %), rechts 78 % / 40 % (22 %, +1,2°); sie steigen aus der Kistenöffnung auf.

| Datei | Leinwand | Anforderungen |
|---|---|---|
| assets/finale/bilderrahmen-links.png · -mitte.png · -rechts.png | je 1000×1250 (4:5), Alpha | frontal, ohne Perspektive (Neigung macht der Code). Rahmen füllt die Leinwand bis zum Rand; Rahmenbreite 8,5 % der Breite, das Innenfenster 8,5–91,5 % ist **vollständig transparent** (darunter liegt die warme, leuchtende Bildfläche). Holz oder Antikgold, historisch; Licht warm von unten (Kiste). Drei zueinander passende Varianten, Mitte darf reicher sein. |
| assets/finale/stoff-links.png · -mitte.png · -rechts.png | je 1100×1375 (4:5), Alpha | Tuch, das den Rahmen ganz verhüllt: Rahmen liegt auf der Leinwand bei x 50–1050, y 50–1300; Stoff oben über eine Kante gelegt, unten frei hängender Saum. Bordeaux (links, rechts) und Creme (Mitte), weiche Falten, goldene Reflexe/Borte, keine Motive. Bewegung: Code zieht das Tuch nach unten (Ankerpunkt oben Mitte, leichtes Kippen nach hinten). |
| assets/finale/geschenk-hintergrund.webp | 1600×1000 (16:10), Alpha erlaubt | blendet mit dem Öffnen des Deckels hinter den Rahmen ein (über der abgedunkelten Halle). Dunkel-warm, weiches Licht von der Kistenöffnung (50 % / 71 %) nach oben, zarter Goldstaub; Ränder dunkel. Keine Rahmen, keine Kiste, kein Text. |
| assets/finale/gutschein-pergament.png | 2400×1600 (3:2), Alpha erlaubt | Pergament für den Gutschein (Bildschirm, Notizbuch, Druck), gestreckt auf die Karte; Goldornamente im Rand, ruhige Mitte ≥ 80 % für HTML-Text. Ersetzt Rahmenlinien und Eckornamente. Auch der vollständige Abschlussbrief liegt auf diesem Pergament; Text bleibt HTML. |

Ebenenreihenfolge (unten → oben): Präsentationshintergrund → Hallenkopie mit Nüssen und Brief (im Kinomodus transparent) → Abdunklung → Kiste (Lichthof, Korpus, Innenlicht, Ornament-SVG, Siegel, Fugenlicht, Deckel) → Vignette → Bühne (Lichtkegel, Strahlen, Rahmen: Bildfläche → Rahmen → Tuch, Textzeilen) → Partikel → Bedienung → Brief/Gutschein.