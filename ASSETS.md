# Asset-Spezifikation · Implementierungsphase 3A

Stand 13.12.2026. Abgeleitet aus den tatsächlichen Szenenkoordinaten und Mechaniken. Die ursprünglichen Phase-2-Layerverträge bleiben erhalten; aktuelle Phase-3A-Ergänzungen und bereits gelieferte Objekte stehen weiter unten. Vorhandene Bilddateien bleiben unverändert.

## Vorhandene Illustrationen und Integration

Alle zehn WebP-Hintergründe unter assets/scenes/ bleiben erhalten. Aktiv verwendet werden:

| Szene | Exakter Bildpfad | Interaktive Positionen in Prozent (x, y, Breite, Höhe) |
|---|---|---|
| Eingang | assets/scenes/herrenhaus.webp | Gemalte Eingangstür: 35,50,14,24 |
| Halle | assets/scenes/weihnachtshalle.webp | Tisch: Brief 24,64,12,10; Nüsse 39/49/59,64,7,9; Kiste 67,57,24,16 |
| Arbeitszimmer | assets/scenes/schatzmeister.webp | Gemalte Waage 46,33,9,11; mittlere Schublade 45,78,21,10; Rahmen/Fotospur 33,35,12,9; zusätzlicher Alphabetrahmen 65,16,15,19; zusätzlicher Tresor 74,35,16,22 |
| Schloss | assets/scenes/maerchenschloss.webp | Gemaltes Tor 83,44,7,11 |
| Kleiderkammer | assets/scenes/kleiderkammer.webp | Gemalter Schrank 3,8,24,58; Vorschaufigur 42,29,17,50 |
| Lichtung | assets/scenes/waldlichtung.webp | Einstieg Zielspiel 38,35,24,35; Minispiel verwendet dieselbe Illustration |
| Ballsaal | assets/scenes/ballsaal.webp | Gäste bei x=8/22/36/50/64/78, abwechselnd y=39/44, w=14, h=45; Garderobenbuch 2,69,9,9; Terrassenbrief 49,47,7,7; Beweisformular 88,65,10,9; Truhe 81,79,16,14 |

papierwerkstatt.webp ist seit Phase 3A aktiv. Arbeitstisch 29,49,47,30; gemalte Musterkarte 76,59,15,12; Schatullenplatz 82,9,13,12 (jeweils Prozent x,y,w,h). Die vorhandene Hintergrunddatei bleibt unverändert. Kirche und Maschinenhaus sind als Dorfziele vorhanden; ihre Innenräume folgen später.

Die drei unveränderten Referenzen referenz-herrenhaus.png, referenz-weihnachtshalle.png und referenz-papierwerkstatt.png unter assets/references/ definieren Material, Pinselstruktur, Perspektive und Licht. Keine weiteren endgültigen Illustrationen wurden erzeugt.

Die aktiven Hintergründe haben eine gemeinsame 4:3-Bildfläche. Der Renderer verwendet contain innerhalb genau desselben 4:3-Containers: keine Beschneidung, keine von Hotspots abweichenden Ränder. Die Prozentwerte oben gelten unabhängig von der Viewportgröße. Navigation liegt außerhalb der Bilder. „Objekte zeigen“ aktiviert bei Bedarf Beschriftungen; Fokus bleibt sichtbar.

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
| assets/objects/weihnachtskiste.png | 1200×800 | Alpha; leicht erhöhte Frontalansicht, passend zur Tischplatte der Halle | geschlossener Korpus als Phase-2-Gesamtzustand, drei leere Siegelvertiefungen | Halle 67,57,24,16. Aktueller Renderer lädt diesen Pfad automatisch bei Manifest-Eintrag. Keine fest eingezeichneten Siegel oder Texte. |
| assets/objects/weihnachtskiste-deckel.png | 1200×800 | Alpha; identische Leinwand/Kamera zum Gesamtzustand | separater Deckel, Scharnierlinie horizontal hinten | Für spätere Finale-Layerintegration; Laufzeit in Phase 2 noch nicht verdrahtet. Geschlossene Referenz und offener Deckel müssen pixelgenau ausgerichtet sein. |
| assets/objects/weihnachtskiste-korpus.png | 1200×800 | Alpha; gleiche Kamera und Leinwand | Korpus ohne Deckel, dunkler Innenraum | Späteres Finale; zusätzlich zum aktuellen geschlossenen Gesamtzustand. Raster-Layer enthält keine dynamischen Lichter. |
| assets/objects/haselnuss-geschlossen.png | 512×512 | Alpha; leicht von oben, warme Beleuchtung | geschlossene Schale, unbeschriftet | Drei Instanzen auf dem Hallentisch; Pfad bereits als Option vorgesehen. Randabstände identisch zur offenen Variante. |
| assets/objects/haselnuss-offen.png | 512×512 | Alpha; gleiche Kamera/Leinwand | zwei geöffnete Schalenhälften, leer | Geöffneter Zustand der ersten/zweiten Nuss. Schlüssel und Portal bleiben separate Spielinformationen. |
| assets/objects/tresor.png | 800×1000 | Alpha; historisches Metall, frontal/leicht erhöhte Sicht | geschlossene Tür, keine eingebrannten Codes | Arbeitszimmer 74,35,16,22; aktuelle optionale Gesamtgrafik. Symbolwalzen bleiben SVG/HTML im Nahdialog. |
| assets/objects/tresor-korpus.png | 800×1000 | Alpha; gleiche Kamera | offener Korpus ohne Tür, Innenraum frei | Für spätere Ersetzung der derzeitigen CSS-Öffnung. Keine fest eingezeichnete Siegelbelohnung. |
| assets/objects/tresor-tuer.png | 800×1000 | Alpha; gleiche Leinwand | Tür mit Scharnier links, Griff separat bevorzugt | Gesondertes Türlayer für rotateY-Öffnung. Integration zusätzlich zum Gesamtpfad nötig. |
| assets/objects/tresor-griff.png | 256×256 | Alpha; frontal | neutraler drehbarer Griff | Im Türlayer mittig verankern; Drehpunkt bei 50/50, nicht perspektivisch vorverzerrt. |
| assets/characters/ankleidefigur.png | 1024×1536 | Alpha; neutrale frontale Ganzfigur | identische Figur/Pose für alle drei Anlässe | Kleidungsdialog links, Szenenvorschau in Kleiderkammer. Aktuell SVG. Grundfigur und sämtliche Kleidung müssen dieselbe Leinwand haben. |
| assets/costumes/jagd-kopf.png | 1024×1536 | Alpha; exakt passend zur Grundfigur | gefiederte Kappe | Kopf-Slot Jagd, Anker im gemeinsamen Koordinatensystem; keine automatische Skalierung einzelner Teile. |
| assets/costumes/jagd-gewand.png | 1024×1536 | Alpha; frontal, gleiche Pose | braungrünes Gewand mit Hose | Gewand-Slot Jagd; Arme/Handlage mit Grundfigur abstimmen. |
| assets/costumes/jagd-schuhe.png | 1024×1536 | Alpha; gleiche Pose | hohe Lederstiefel | Fuß-Slot Jagd; Fußlinie bei allen Varianten identisch. |
| assets/costumes/ball-kopf.png | 1024×1536 | Alpha; gleiche Pose | silberner Haarschmuck | Kopf-Slot Ball. |
| assets/costumes/ball-gewand.png | 1024×1536 | Alpha; gleiche Pose | rosé-silbernes Ballkleid | Gewand-Slot Ball; kein Schauspielerporträt/Filmstill. |
| assets/costumes/ball-schuhe.png | 1024×1536 | Alpha; gleiche Pose | verzierte Ballschuhe | Fuß-Slot Ball; unterem Kleidsaum zugeordnet. |
| assets/costumes/hochzeit-kopf.png | 1024×1536 | Alpha; gleiche Pose | Brautschleier | Kopf-Slot Hochzeit; Schleier über oder hinter Körper getrennt planen, feste Ebenenreihenfolge. |
| assets/costumes/hochzeit-gewand.png | 1024×1536 | Alpha; gleiche Pose | weißes Brautgewand | Gewand-Slot Hochzeit. |
| assets/costumes/hochzeit-schuhe.png | 1024×1536 | Alpha; gleiche Pose | helle Brautschuhe | Fuß-Slot Hochzeit. |
| assets/objects/maerchentruhe.png | 900×650 | Alpha; erhöhte Frontalansicht, warmes Holz | geschlossene Truhe ohne Ziffern | Ballsaal 81,79,16,14. Eigener Pfad; künftig in objectFiles nach Sichtprüfung ergänzen. Aktuell Kisten-SVG. |
| assets/objects/maerchentruhe-korpus.png | 900×650 | Alpha; gleiche Kamera/Leinwand | Korpus mit Innenraum ohne Deckel | Nahdialog II5, Licht und Siegel separat. |
| assets/objects/maerchentruhe-deckel.png | 900×650 | Alpha; gleiche Kamera/Leinwand | beweglicher Deckel, Scharnier hinten | Nahdialog II5; aktueller SVG-Deckel bewegt sich bereits über denselben Layergedanken. |

Alle Kleidungsdateien sind ein geplanter Austauschvertrag; derzeit rendert wardrobe.js die sichtbaren Teile als SVG. Keine unnötigen 27 Ganzfigurenkombinationen generieren: eine Grundfigur plus neun Teile reicht. Erst nach Sichtprüfung und Anpassung des Layer-Renderers PNG-Layer aktivieren. Vor Freigabe müssen alle 27 Auswahlkombinationen in jedem Anlass visuell plausibel bleiben.

## Besser programmatisch als SVG/HTML/CSS

Diese Assets müssen **nicht** als Rasterillustration generiert werden. Die logischen Formen müssen exakt, skalierbar und mit dynamischem Zustand verbunden bleiben.

| Geplanter exakter Exportpfad, falls separate Datei gewünscht | Format / Empfehlung | Alpha / Perspektive | Bewegliche Bestandteile / Varianten | Aktueller Einsatz und Vertrag |
|---|---|---|---|---|
| assets/ui/siegel-i.svg, assets/ui/siegel-ii.svg, assets/ui/siegel-iii.svg | SVG, viewBox 0 0 128 128 | transparenter Hintergrund; frontal | Goldrand und eindeutige Markierung I/II/III | Derzeit gemeinsame symbol('seal')-Definition und getrennte Zustands-IDs; dynamische Inschrift bevorzugt. Eine dekorative Rastertextur wäre optional. |
| assets/ui/waage.svg | SVG, viewBox 0 0 600 130 | transparent; frontal im Nahdialog | Träger fest, Balken/Schalen beweglich; links/rechts/gleich | Tatsächliche Waage aus balance.js, Drehpunkt 300/35. Gemalte kleine Waage im Hintergrund bleibt unverändert. |
| assets/ui/muenze.svg | SVG, viewBox 0 0 64 64 | transparent; frontal | Vorderseite mit dynamischer Nummer, Rückseite achtzackiger Stern | Neun Instanzen, große Touchflächen; Gewichte unsichtbare Daten. Keine neun Rastermünzen nötig. |
| assets/ui/tresorsymbole.svg | SVG, vier lokale Symbole | transparent; frontal | Schlüssel, Stern, Zirkel, Winkel | symbol() in dom.js; stabile IDs, keine Emoji-/Fontabhängigkeit. |
| assets/ui/pigpen.svg | SVG-Glyphen aus einer Definition | transparent; frontal | 26 Zeichen und Punkte | glyph() in cipher.js erzeugt Brief und Legende. Keine separate Raster-Geheimschrift erzeugen. |
| assets/ui/zielscheibe.svg | SVG, viewBox 0 0 200 200 | transparent; frontal | konzentrische Ringe; intakt/getroffen, leichte Pendelbewegung | Aktuell CSS im Zielspiel. Mindestdurchmesser auf iPad deutlich über 64 CSS px; Trefferzone aus denselben Koordinaten. Raster-Holztextur optional, Ringe und Treffer bleiben programmatisch. |
| assets/ui/armbrustzeichen.svg | SVG, viewBox 0 0 128 128 | transparent; frontal | dekoratives Symbol, keine Ballistik | Inventar „Zeichen der Waldlichtung“; als Textgegenstand vorhanden. Optionales Motiv. |
| assets/ui/codewalze.svg | SVG/HTML, frei skalierbar | transparent; frontal | aktuelle Ziffer/Symbol, Auf/Ab, Einrasten | Gemeinsames lock.js. Niemals Code in Rasterbild einbrennen. |
| assets/ui/marker.svg | SVG, 64×64 viewBox | transparent; frontal | Marker verschieben, Schussimpuls | Aktuell CSS. Logische Position getrennt von Bildschirmkoordinaten. |

Die genannten SVG-Pfade sind optionale externe Exporte der heutigen Inline-Definitionen, keine fehlenden Pflichtdateien. Ein zusätzlicher Rasterauftrag für diese Elemente spart keine Arbeit.

## Integrationsregeln

- Keine vorhandenen PNG-/WebP-Dateien beschneiden, umfärben oder neu komprimieren.
- Neue Varianten behalten identische Leinwand, Kamera, Objektgröße und Anker. Alpha statt Hintergrundmatte; keine eingebrannten Labels.
- Szenenlayer sind dekorativ, die darüberliegenden HTML-Hotspots besitzen lesbare Namen und Tastaturfokus. Touch braucht keine Hover-Hilfe.
- Bilder zum Betrachten wiederverwenden, nicht erneut als Data-URLs im Save ablegen. Lokaler Spielstand enthält nur IDs und Rätselwerte.
- Figuren bei Szenenwechsel laden; keine Vorladung sämtlicher Kapitel-III-Assets.
- Nach jedem neuen Asset: Manifest/Renderer, Sichtprüfung bei 1024×768, Hitboxen, Transparenz und Wiederaufnahme prüfen. Herkunft/Version ergänzen.
- Weitere Kapitel-III-Layer und Finale außerhalb der Werkstatt haben noch keine implementierten Positionen.

## Phase 3A · tatsächlicher Bestand und neue Verträge (13.12.2026)

Parallel eingetroffen und unverändert erhalten: Weihnachtskiste (Gesamtbild, Korpus, Deckel), beide Nusszustände und Tresor (Gesamtbild, Korpus, Tür, Griff). Die vier Gesamt-/Nussbilder wurden einzeln visuell geprüft und im Manifest aktiviert. Der Szenenrenderer nutzt sie direkt; Kisten-Siegel liegen proportional in den drei Bildvertiefungen. Einzelne Kisten-/Tresorlayer sind erhalten, aber noch nicht animiert verdrahtet und benötigen eine eigene Ausrichtungsprüfung. Die früheren Tabellenzeilen bleiben als Layervertrag bestehen; diese Dateien sind jetzt keine fehlenden Generierungsaufträge mehr.

Im weiteren parallelen Upload kamen ankleidefigur.png, alle neun unter assets/costumes/ genannten Kleidungslayer und maerchentruhe.png samt Korpus/Deckel hinzu. Diese Dateien sind ebenfalls bereits geliefert und werden erhalten. Ihre gemeinsame Leinwand-/Ankerprüfung und die Umstellung des Layer-Renderers bleiben für die nächste Asset-Integration offen; dafür keine erneute Generierung beauftragen. Auch die neu hinzugekommene AUDIO-SOURCES.md bleibt unverändert erhalten; Audioinhalte gehören zur folgenden Phase.

Holzstempel, geöffnetes Stempelkissen und offenes Notizbuch werden unverändert als Werkzeugillustrationen im Musterbuch verwendet. Sie sind Dekoration zu den beschrifteten Touchwerkzeugen; logische Abdrücke sind ausschließlich SVG.

### Noch benötigte Rasterillustrationen

| Exakter Dateipfad | Format / Auflösung | Transparenz / Perspektive | Bewegliche Teile / Zustände | Spielposition / technische Besonderheiten |
|---|---|---|---|---|
| assets/scenes/winterdorf.webp | WebP, exakt 1600×1200 | deckend; orthografische Vogelperspektive, Norden oben | statische Karte, ohne Spielfigur oder freischaltabhängige Lichter | gesamtes Dorf; verbindliche Gebäude-/Wegekoordinaten in [docs/WINTERDORF.md](docs/WINTERDORF.md), grafische Referenz [docs/winterdorf-layout.svg](docs/winterdorf-layout.svg). Nach Sichtprüfung Manifest ergänzen; Renderer ersetzt automatisch den SVG-Platzhalter. Kein Beschnitt. |
| assets/characters/dorf-figur.png | PNG, 384×512 | echtes Alpha; Vogelperspektive passend zur Karte | zunächst stehende Winterfigur; optional später Geh-Sprite als eigener Auftrag | SVG-Bildfläche in der Karte x=-24,y=-42,w=48,h=64 relativ zur gespeicherten Position. Bodenkontaktpunkt auf Rasterbild bei 50%/65,625%; Rest darunter frei für Schatten. Kollisionsradius unabhängig 16 Weltpixel. Manifest aktiviert den Austausch. |
| assets/objects/papierwerkstatt-schatulle-korpus.png | PNG, 900×650 | Alpha; erhöhte Frontalansicht passend zur Werkbank | Korpus ohne Deckel, leeres dunkles Inneres | Erfolgsdialog, zentriert unten in 330 CSS px hoher Animationsfläche; 190×160 CSS px contain. Gemeinsame Leinwand mit Deckel. Nicht die Weihnachtskiste mit drei Siegelplätzen verwenden. Aktuell eigenes schlichtes SVG. |
| assets/objects/papierwerkstatt-schatulle-deckel.png | PNG, 900×650 | Alpha; exakt gleiche Kamera/Leinwand | separater Deckel; geschlossen / durch CSS angehoben | gleicher Layercontainer; Scharnier bei 50%/38% der lokalen Objektfläche. Keine fest eingezeichneten Partikel oder Schlüssel. Renderer vor Aktivierung auf PNG-Layer umstellen. |
| assets/objects/wachssiegel.png | PNG, 256×256 | Alpha; frontal, leicht plastisch | neutraler roter Wachsfleck, ohne Text oder Lösung | Kartenmitte (43%/43%, 30×30 CSS px) während Faltung; optionaler Materialtausch der bereits funktionierenden CSS-Form. Keine zusätzliche Spielprüfung. |
| assets/objects/papierschluessel.png | PNG, 800×300 | Alpha; frontal/leicht erhöhte Sicht, waagerecht | separater papierartiger Schlüssel mit Messingglanz | Erfolgsdialog mittig, 160 CSS px breit, top185; geschlossen verborgen / nach Öffnung sichtbar. Nicht das 5×5-Maskenmotiv als Belohnungsbild verwenden. Aktuell SVG. PNG benötigt kleine Rendereranpassung. |

Karte und Figur sind Pflicht-Rasteraufträge für den finalen malerischen Look; Schatulle/Schlüssel ebenfalls für die passende Materialwirkung. Das Wachssiegel kann als CSS bleiben, falls kein eigener Rasterauftrag gewünscht ist. Alle derzeitigen Platzhalter sind funktional und ohne endgültige Illustrationsgenerierung erstellt.

### Bewusst programmatisch

| Quelle / möglicher Exportpfad | Format / Auflösung | Transparenz / Perspektive | Zustände / Position | Technischer Vertrag |
|---|---|---|---|---|
| js/ui/paper-art.js; optional assets/ui/stempelmotive.svg | SVG, lokale Motivfläche bis 32×20, Papier viewBox 0 0 100 100 | transparent, exakt frontal | acht Stempelmotive, vier Tinten; Bewegung/Drehung/Größe in Dokumentdaten | Vorlage und Werkstück verwenden dieselben Formen. Kein Rastermuster, keine eingebrannte Lösung. |
| js/ui/paper-art.js; optional assets/ui/papiermasken.svg | SVG, viewBox 0 0 100 100, fünf Zellen je Achse | echte Löcher durch evenodd-Pfade | A gerade; B 0/90/180/270°, beide anhebbar, Ebene tauschbar | Exakte Daten aus PUZZLES.md. Goldbasis sichtbar nur durch gemeinsame Löcher; Prüfung berechnet das AND. |
| js/ui/paper-art.js; optional assets/ui/stanzmotive.svg | SVG, lokale 20×20 | transparent, frontal | Stern, Baum, Herz, Schneeflocke, Rahmen | Frei bewegliche Papiermotive, keine Lösungspositionen. |
| js/ui/workshop.js + css/workshop.css | SVG/HTML/CSS, skalierend | frontal; Faltung als dekorative Perspektivbewegung | Kartonfarben, Schleifen rot/gold, drei Schriftzüge, Partikel, Wachssiegel-Fallback | Karte bleibt JSON, Text bleibt Text. Keine Rasterisierung im Save, kein Upload. |
| assets/maps/winterdorf-layout.svg; docs/winterdorf-layout.svg | SVG 1600×1200 | deckend, orthografisch | funktionale Karte / annotierte Art-Vorlage | Aus data/village.js generiert. Gestrichelte Flächen im Dokument sind Gebäude/Hindernisse plus 16 px Abstand; keine endgültige Illustration. |

Die optional genannten Exportdateien sind keine fehlenden Laufzeitdateien. Inline-SVGs vermeiden zusätzliche Downloads und garantieren identische Logik-/Vorlagengeometrie.

