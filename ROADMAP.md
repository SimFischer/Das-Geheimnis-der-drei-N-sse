# Entwicklungsstand und nächste Schritte

Stand 13.12.2026 · Phase 3B+ · Überarbeitung vorgezogen, Abnahme ausstehend.

## Verbindliche Priorität nach dem ersten praktischen Spieltest

1. Zuerst Phase **3B+** für sämtliche bisher spielbaren Kapitel überarbeiten: Immersion, intuitive Spielführung und grafische Qualität.
2. **Phase 3C beginnt erst nach Abnahme dieser Überarbeitung.** Mensch-Maschine, Handbuch, drittes Siegel und Finale werden hier noch nicht implementiert.

Gestaltungsziel: Zwei Erwachsene sollen auf dem iPad im Querformat ein liebevoll gestaltetes Weihnachtsmärchen erleben. Navigation, Gegenstände und Rätsel sollen zur Spielwelt gehören; technische Bedienoberflächen dürfen die Atmosphäre nicht bestimmen. GAME-DESIGN.md und die fachlichen Rätselregeln bleiben maßgeblich.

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
- III1a: neun toleranzgeprüfte Kranzabdrücke mit eindeutiger Zuordnung, Tap/Drag, Drehung und Hinweis-Schablone. *(Abgelöst durch die Basteltisch-Überarbeitung: nur noch Motivzählung.)*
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

1. Phase 3B+ praktisch abnehmen; fehlende Werkstattmaterialien nach Lieferung prüfen und integrieren. Erst danach Phase 3C und Finale funktional abschließen.
2. GitHub Pages ist aktiv und der öffentliche Start geprüft. Nach jedem Release versionierte Importe/Manifest mit check:publish und anschließend tatsächlichen Pages-Deploymentstand sowie Spielstart kontrollieren.
3. Echten iPad-Safari-Lauf durchführen: Finger-Drag, Scroll-/Pointer-Abbruch, Browserleisten, Audio nach Rückkehr und Speicherausfall.
4. Probelauf mit zwei Erwachsenen und realen Umschlägen. Persönlichen Fotohinweis und Truhencode nur lokal auf dem Spielgerät konfigurieren.
5. Zehn HymnKey-Aufnahmen tatsächlich hörprüfen, geeignete Einstiegspunkte und Klangbalance auf dem Spielgerät bestätigen. Bis dahin ausdrücklich der Fallback ab Dateianfang mit Vollwiedergabe; siehe docs/AUDIO-REVIEW.md.

## Phase 3C · erst nach Abnahme von Phase 3B+

- Kapitel III Rest: Kooperationsmaschine mit vier Handbuchmodulen, Abschlussbestätigung und drittem Siegel.
- Druckhandbuch aus derselben Regelspezifikation; vorhandene print/HANDBUCH-SPEZIFIKATION.md erhalten und vor Umsetzung lesen.
- Finale mit drei eingesetzten Siegeln und dauerhaftem Gutschein.
- Hörabnahme der gelieferten Originalaufnahmen, realer Safari-Lauf und vollständiger Spieleabend-Test.

Der optionale PNG-Kartenexport bleibt nachrangig. Die folgende Überarbeitung ist auf Wunsch vorgezogen; die funktionale Erweiterung bleibt bis zur Abnahme zurückgestellt.

<a id="ueberarbeitungsphase"></a>

## Eigenständige Überarbeitungsphase · Immersion, Spielführung und grafische Qualität

**Status: Phase 3B+ umgesetzt im vorhandenen Spielumfang, technische Veröffentlichung/Abnahme siehe TESTPLAN.md.** Auslöser sind die Beobachtungen des ersten praktischen Spieltests. Diese Phase hat Vorrang vor Phase 3C. Keine neuen Pflichtspiele, keine Änderungen an Lösungen, Gewichten, Codes oder Freischaltbedingungen.

### 1. Räumliche Navigation innerhalb der Illustrationen

- Alle Räume und ihre Ein-/Ausgänge erfassen: Herrenhaus, Halle, Arbeitszimmer, Schloss/Kleiderkammer, Waldlichtung, Ballsaal, Winterdorf, Werkstatt, Kirche, Maschinenhaus sowie die späteren Abschlussbereiche.
- Gemalte Türen und Durchgänge unmittelbar antippbar machen. Wo die Illustration keinen passenden Durchgang zeigt, einen dezenten Pfeil mit gut lesbarem Zielnamen innerhalb des Bildrandes vorsehen. Keine neue Tür an eine räumlich unglaubwürdige Stelle setzen.
- Rückwege ebenfalls in der Szene erkennbar anbieten; verfügbare und noch verschlossene Übergänge nachvollziehbar unterscheiden. Ein verschlossener Übergang gibt einen kurzen atmosphärischen Hinweis, ohne die Rätsellösung zu verraten.
- Kleine Schaltflächen am oberen Bildschirmrand dürfen nicht der notwendige Weg zum nächsten Raum sein. Die bisherige Navigation bzw. direkte Ortsauswahl kann als zusätzliche barrierearme Alternative erhalten bleiben.
- Pfeile und Übergänge dürfen weder Hinweise verdecken noch Gegenstandsanwendungen abfangen. Trefferflächen mit proportionalen Bildkoordinaten, auf dem Gerät ausreichend groß und ohne Hover bedienbar.

### 2. Organischer Einstieg und nachvollziehbare nächste Handlung

- Prolog als kurze, in die Geschichte eingebettete Lernfolge prüfen: Eingang → Brief → erste Nuss → Schlüssel in der Tasche → Anwendung am Arbeitszimmerzugang.
- Nach einer Belohnung erkennbar machen, was gefunden wurde, wo es aufbewahrt wird und welche neue Handlung nun möglich ist. Tasche, passendes Gegenstück oder neuer Übergang dürfen einmalig und dezent hervorgehoben werden.
- Für den ersten Schlüssel einen kurzen situationsbezogenen Hinweis auf Tasche und passenden Zugang vorsehen. Die Spieler sollen die Anwendung selbst ausführen und das Prinzip anschließend auf andere Gegenstände übertragen können.
- Hervorhebungen nach erfolgreicher Handlung beenden; bereits gelesene Einführungen nicht bei jedem Raumwechsel wiederholen. Keine dauerhaft eingeblendeten Lösungen, erzwungenen Tutorialfenster oder überladenen Erklärtafeln.
- Die freiwillige Laterne bleibt die gestufte Lösungshilfe. Atmosphärische Wegweisung und die Erklärung einer Bedienhandlung ersetzen keine Rätselentscheidung.
- Anschließend dieselbe Nachvollziehbarkeit bei Sternmünze, Einladungen, Siegeln und allen Schlüsseln prüfen. Fehlanwendungen freundlich und innerhalb der Geschichte quittieren.

### 3. Glaubwürdige Objektplatzierung in sämtlichen Szenen

- Für jeden interaktiven Gegenstand Perspektive, Position, Größe, tatsächlichen Auflage-/Fußpunkt, Kontaktschatten, Licht und räumliche Überlagerung prüfen. Transparente Bildränder nicht mit dem sichtbaren Objekt verwechseln.
- **Weihnachtshalle zuerst:** Weihnachtskiste, drei Haselnüsse und Brief gemeinsam auf der Tischfläche neu abstimmen. Keines der Objekte darf vor der Tischkante schweben, einsinken oder aufgrund unterschiedlicher Kamerawinkel wie aufgeklebt wirken.
- Aktuelle Prozentkoordinaten sind ein technischer Iststand, keine gestalterische Abnahme. Endgültige Anker erst anhand der tatsächlichen Illustration und freigestellten Objektkonturen festlegen; die Prüfkriterien stehen in ASSETS.md.
- Vordergrundkanten, Möbel und Figuren dürfen Objekte glaubwürdig verdecken, aber keine nötige Interaktion unauffindbar machen. Dekorative Ebenen fangen keine Eingaben ab.
- Raumweise abnehmen und Befunde festhalten, einschließlich Inventarobjekten, Nahansichten, Freischaltungen und Finale. Vorhandene Illustrationen zuerst integrieren/ausrichten; neue Varianten nur bei belegtem Bedarf, Originale erhalten.

### 4. Malerische Qualität der Rätsel und zusammenhängende Gestaltung

- Die Balkenwaage erhält handgemalte Rasterebenen für Ständer, Balken und separate Schalen sowie ein gemeinsames Goldmünzenmotiv. Verbindlicher [Raster- und Animationsvertrag in ASSETS.md](ASSETS.md#waage-rastervertrag). Gewichtsvergleich, zwei gültige Wägungen, Neustart und Notizbuch bleiben unverändert.
- Alle anderen Rätsel anhand der [Material-/Platzhalterprüfung](ASSETS.md#materialpruefung-ueberarbeitung) prüfen: Tresor/Truhen, Ankleidefigur und Kostüme, Zielscheiben, Fundstücke, Werkstattpapier, Glocken und Musikpult sowie später Mensch-Maschine und Finale.
- Körper, Materialien und Rahmungen bei Bedarf durch passende Illustrationen ersetzen. Logische Symbole, Zahlen, Geheimzeichen, Stempel-/Stanzgeometrie, Schalter und variable Zustände bleiben programmatisch und aus den bestehenden Daten erzeugt.
- Rätsel als Nahansicht eines Gegenstands inszenieren: Papier auf einem Tisch, Schloss an einer Truhe, Schalter an einem Instrument. Inventar, Notizbuch, Dialoge und Hinweise visuell zusammenführen; lesbare Beschriftungen und klare Bedienzustände erhalten.
- Verbindliche Stilreferenzen unter assets/references/ berücksichtigen. Keine Sammlung voneinander unabhängiger Formular-, Tabellen- oder Minispieloberflächen entstehen lassen.

### 5. iPad-Bedienung und Abnahme der Überarbeitungsphase

- Zu kleine Knöpfe, Münzen, Schlosswalzen und Hotspots vergrößern. Primäre Touchziele mindestens 48×48 CSS px auf dem tatsächlich gerenderten iPad-Viewport; sichtbare Grafik und großzügige Trefferfläche dürfen getrennt sein, sich aber nicht gegenseitig blockieren.
- Querformat bei 1024×768 und auf dem realen Ziel-iPad mit Safari-Leisten prüfen. Falls die Fläche nicht reicht, eine passende Nahansicht oder klaren Scrollbereich anbieten, statt die Steuerung immer kleiner zu skalieren.
- Tap-Alternativen zu Drag, Fokusmarkierung, lesbare Schrift, Kontrast, reduzierte Bewegung und die bestehenden Abbruch-/Speicherregeln erhalten. Auffindbarkeit darf nicht ausschließlich von Farbe, Hover oder Animation abhängen.
- Erneuter gemeinsamer Test mit zwei Erwachsenen: Prolog ohne mündliche Bedienungsanleitung bewältigen; nach dem ersten Gegenstand wissen, wie er eingesetzt wird; sämtliche Raumwechsel ohne obere Navigationsleiste finden.
- Halle und anschließend jeden Raum bei Spielgröße visuell abnehmen. Waage in Gleichgewicht und beiden Neigungen prüfen; Münzen, Ketten und Schalen bleiben verbunden und bedienbar.
- Bestehende fachliche Regressionstests, gespeicherte Spielstände und vollständigen bisherigen Spielweg bis zur Kooperationsfreigabe erhalten. Auf GitHub Pages erneut tatsächlich veröffentlichte Dateien und Bedienbarkeit prüfen. Die Überarbeitungsphase gilt erst nach einem erneuten praktischen iPad-Spieltest als abgeschlossen.

PUZZLES.md bleibt die maßgebliche Detailbeschreibung. Parallel hochgeladene Bilder und Planungsdateien werden vor jedem Commit gegen den aktuellen Branch abgeglichen. Keine Force-Pushes, keine Änderungen an den vier Quellrepositories.

## Öffentlicher Startfehler · behoben am 13.12.2026

- Fehlendes paper-rules.js ins Repository aufgenommen; dadurch lädt die vollständige Modulabhängigkeit auch auf GitHub Pages.
- Importfreier Bootstrap mit sichtbarer Fehler-/Neuladeanzeige und HTML-Fallback statt leerem Bildschirm.
- 44 Tests sowie Veröffentlichungskontrolle anhand tatsächlich versionierter Pfade. Öffentlicher Herrenhaus-/Prologstart erfolgreich geprüft; keine Spielmechanik oder Speicherstruktur geändert.


## Phase 3B+ · umgesetzter Umfang und offene Abnahme

- Warmes Pergament-/Walnusssystem in css/storybook.css; lokale Lora/Cormorant-Garamond-Webfonts samt OFL-Lizenzen. Tasche, Notizbuch und Laterne als vorhandene Illustrationen.
- Bildproportionale Raumwege mit Zielnamen und Rückwegen in jeder bisherigen Szene; gemalte Eingangstüren bleiben antippbar. Die Ortsauswahl im Dorf ist nur eine zusätzliche Alternative.
- Prologhinweise folgen dem gespeicherten Zustand; Tasche und Arbeitszimmerweg werden nach Schlüsselaufnahme/-auswahl gezielt hervorgehoben. Keine Rätsellösungen eingeblendet.
- Hallentisch neu montiert: Brief, drei Nüsse und Kiste stehen innerhalb der Tischfläche, Kontaktschatten angepasst. Korpus/Deckel der Kiste, Tresor mit beweglicher Tür/Griff und Märchentruhe mit Deckel eingebunden.
- Die sechs parallel gelieferten Waagenteile sind unverändert integriert, exakte Leinwände und Aufhängungsgeometrie geprüft. Aufrechte Schalen, beide Neigungen, Münznummern und achtzackiges Belohnungssymbol bleiben programmatisch.
- Ankleidegrundfigur und alle neun Kostümlayer geprüft und aktiv; gemeinsame 1024×1536-Leinwand, drei vollständige Verwandlungen ohne neue Rasterbilder.
- Winterdorf/Spielfigur, Modellzug, Werkstattwerkzeuge und Buch erhalten. Gelieferte Notenblätter, Orgel-Symbolleiste, Glockenkörper/Klöppel und Sequencer-Rahmen aktiv. Optionale Materialadapter für noch fehlende Werkstattschatulle/Wachs/Papierschlüssel vorbereitet.
- 47 Tests bestehen (alle 44 bisherigen plus drei Geometrie-/Navigations-/Prologregressionen). Screenshots und Stationsprüfungen bei 1024×768; genaue Grenzen in TESTPLAN.md. Speicherformat, Rätselparameter und Freischaltbedingungen unverändert.
- Offen: fehlende Rastermaterialien liefern und visuell abnehmen; tatsächlicher Fingerlauf auf iPad/Safari, Hörabnahme der Originalaufnahmen und persönlicher praktischer Spieltest. **Keine automatische Abnahme und kein Beginn von 3C.**

Öffentlich geprüft: Deployment 7b3adab erfolgreich; 113 HTTP-Prüfungen ohne Fehler, 41 Moduldateien passend zum Release. Öffentlicher Start mit erhaltenem Spielstand, Navigation/Inventar, Rasterwägung und Wiederaufnahme sowie alle Menüwerkzeuge bestätigt. Details und verbleibende Grenzen in TESTPLAN.md.


## Nachtrag · Bedienkomfort und Einstellungen

Vollbildknopf mit browserabhängigem Rückweg und Safari-/Home-Bildschirm-Hinweis; dynamische, weiterhin unbeschnittene Bildfläche. Sichtbarer bestätigter Neustart in den Einstellungen, gemeinsamer Reset auch für Gastgeber. Nur Spielfortschritt neu, persönliche Angaben und allgemeine Einstellungen bleiben. Quellen-Menü entfernt, Dokumentation/Lizenzen und HymnKey-Musikabschluss erhalten. 55 Tests bestehen; tatsächlicher Chrome-Vollbildwechsel, Abbrechen/Neustart und erhaltende Speicherung geprüft. Reale iPad-Safari-Abnahme weiterhin offen. Phase 3C beginnt weiterhin erst nach gestalterischer Abnahme.


## Phase 3B+ · Raumkorrektur nach Maskenball-Spieltest

Sechs Gäste anhand sichtbarer Alpha-Konturen neu montiert, etwa 227–267 CSS px Körperhöhe bei 1024×768 statt Miniaturmaßstab. Unterschiedliche Abstände, Tiefen und Bodenschatten, körpernahe Trefferflächen. Kleineres handgemaltes Buch auf Kaminsims, flacher Terrassenbrief auf Fenstersims, Truhe auf eigener freier Parkettfläche. Enthüllung ohne Fuß-/Größensprung. Raumprüfung auf alle bisherigen Schauplätze übertragen; Ankleidefigur, Nussgrößen, Tresor-Bodenkontakt, Kirchenbuch und Zielscheibenmaterial korrigiert. 57 Tests erfolgreich; Browserprüfung aller sechs Dialoge, beider Fundstücke und normaler Beweisabgabe. Originalassets und Regeln unverändert. Persönliche gestalterische Abnahme und reale Safari-Prüfung weiter offen; Phase 3C bleibt zurückgestellt.

Veröffentlicht mit dfced4b; GitHub-Pages-Start, Interaktionen und Wiederaufnahme geprüft, 120 öffentliche Dateiprüfungen ohne Fehler. Gestalterische und reale Safari-Abnahme stehen weiterhin aus.

## Überarbeitung · Papierwerkstatt als Basteltisch

Anlass: Praktischer Spieltest. Die Werkstatt wirkte trotz funktionierender Mechanik wie ein Grafikprogramm (Textschaltflächen, verschachtelte Scrollbereiche, Richtungstasten, strenge Toleranzen).

- **Basteltisch:** Ein einziger Arbeitsplatz auf der Arbeitstisch-Nahansicht. Stempelkiste mit gemalten Holzstempeln (Motivetikett je Stempel), vier Stempelkissen in echter Tintenfarbe, Papier in der Mitte, aufgeschlagenes Musterbuch rechts. Im iPad-Querformat alles gleichzeitig sichtbar, kein Scrollen. Hochformat gestapelt.
- **Stempeln:** Stempel → Kissen → Papier, kurze Andruckanimation, Abdruck sofort sichtbar. Werkzeug und Farbe bleiben aktiv; beliebig viele Abdrücke. Abdrücke direkt auswählen, mit dem Finger verschieben, am goldenen Griff drehen, über ✕ entfernen, auf der Karte über den Größengriff skalieren. Bisherige Tasten nur noch im optionalen Untermenü „Weitere Bedienung“.
- **Kranz vereinfacht:** Erfolg bei mindestens vier grünen Zweigen, vier roten Beerengruppen und einem goldenen Stern; Lage, Drehung und Zusatzschmuck frei. Automatische Erkennung und Meldung „Wunderschön! Euer Weihnachtskranz ist vollendet.“ Bestehende Spielstände mit vollendetem Kranz bleiben gültig.
- **Papierlagen:** Ausgeschnittene Bögen mit Rand und Fasertextur neben einer Goldfolie; antippen legt auf bzw. hebt ab, goldener Drehgriff an der grünen Lage. Maskenprüfung unverändert, automatische Erkennung.
- **Freie Karte:** gleiche Werkzeuge plus Wortstempel, sichtbare Kartonbögen, Schale mit gestanzten Goldmotiven und Schleifen. Checkliste im Musterbuch, „Karte gemeinsam vollenden“ darunter. Keine ästhetische Bewertung.
- **Materialien:** ASSETS.md enthält den [Basteltisch-Materialvertrag](ASSETS.md#basteltisch-materialvertrag) für optionale Stempelkiste, Wortstempel, Motivstanzer, Motivschale, Kartonbögen, Papierstruktur, Schleifen und Goldfolie. Sie greifen automatisch, sobald sie im Asset-Manifest stehen.
- Unverändert: Speicherformat (Schema 4), Rückgängig/Wiederholen/Teilreset, Gastgeberfreigaben, Belohnung, Papierschlüssel, Kirchenfreigabe, übrige Rätsel. 56 Tests bestehen.
- Persönlicher Spieltest der neuen Werkstatt bestanden (Rückmeldung: „ist super so“); in main übernommen, gemeinsam mit der Raumkorrektur 58 Tests erfolgreich.
- **Offen:** realer iPad-Safari-Lauf (Finger-Drag, Drehgriff). **Phase 3C beginnt weiterhin erst nach der Gesamtabnahme.**

## Überarbeitung · Kapitel II1 als Logikrätsel

Anlass: Praktischer Spieltest. Die Dropdown-Ankleide mit vorausgewählten Stücken und verräterischen Namen war nur eine Klickaufgabe.

- **Kleiderkammer-Nahansicht:** geöffneter Kleiderschrank mit neun einzeln greifbaren Stücken (aus den Layern erzeugte Vorschaugrafiken), versiegelter Brief mit sieben Hinweisen, Aschenbrödel in Grundkleidung, drei Haselnüsse I–III mit je drei Plätzen. Im iPad-Querformat ohne Scrollen.
- **Bedienung:** Ziehen oder Antippen; Stücke zwischen Nüssen tauschen, in den Schrank zurücklegen, alles zurücklegen. Keine Sofortbewertung, neutrale Namen, Teilfortschritt gespeichert, Touchziele ≥ 48 px.
- **Prüfung:** „Den Zauber lösen“ erst bei neun verteilten Stücken; falsche Ordnung bleibt erhalten. Test: genau eine der 216 vollständigen Zuordnungen erfüllt die Hinweise.
- **Erfolg:** Nüsse öffnen sich nacheinander, goldenes Licht verwandelt Aschenbrödel in Jägerin, Ballgast und Braut; überspringbar und wiederholbar. Danach unverändert Schatulle und Waldlichtung.
- **Speicherstand:** Inhaltsversion `phase3b-2`; Dropdown-Stände werden migriert, vollendete Verwandlungen bleiben vollendet.
- 61 Tests bestehen. **Offen:** persönlicher Spieltest der Kleiderkammer und Finger-Drag auf realem iPad-Safari. **Phase 3C bleibt zurückgestellt.**
