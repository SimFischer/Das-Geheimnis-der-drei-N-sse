# Modulare Architektur

Stand: 12.12.2026. Technischer Entwurf für [GAME-DESIGN.md](GAME-DESIGN.md), Version 0.1. Herkunft, Quellpfade, Kopplungen und Wiederverwendungsklassen stehen in [REUSE.md](REUSE.md). Dieser Stand implementiert ausschließlich Dokumentation. Beim abschließenden Abgleich wurde der neue [PUZZLES.md-Entwurf](PUZZLES.md) aus Commit a611a9b28a74e842a64491dd9d3eea867f001980 für Kapitel I/II berücksichtigt und unverändert erhalten. Die folgenden Pfade, Schnittstellen und Datenbeispiele sind Vorschläge für spätere Phasen; sie existieren noch nicht als Spielcode.

## 1. Leitentscheidung

Eine statische Anwendung mit HTML, CSS, SVG und Vanilla-JavaScript-ES-Modulen. Kein Framework, Buildzwang, Backend, Datenbank oder Laufzeit-KI. Ein Einstiegspunkt, ein gemeinsamer Zustand, eine Szenenanzeige, ein Dialoglayer und eine kleine Menge wiederverwendbarer Mechaniken.

HTML bedient Text, Knöpfe, Inventar und Dialoge. SVG dient interaktiven Vektorelementen, Waage, Stempeln, Stanzen und Maschinenanzeigen. Canvas bleibt auf Dorfbewegung und sparsame dekorative Partikel begrenzt. Bestehende Canvas-Wegfindung weiterverwenden; keine neue Spieleengine einführen.

Die drei Kapitel bleiben sequenziell, die Halle jederzeit erreichbarer Hub. Innerhalb freigegebener Räume steuern Hotspots und Bedingungen freie Untersuchung. Kein Umbau in eine lineare Quizserie. Gesammelte Hinweise, sichtbare Weltveränderungen und tatsächliche Gegenstandsverwendung tragen den Fortschritt.

## 2. Vorgeschlagene Struktur

~~~text
index.html
css/
  base.css                 Layout, Text, Touchgrößen, Fokus, Dialoge
  world.css                Szenenlayer, Hotspots, Licht, Inventar/Journal
  mechanics.css            klar abgegrenzte Mechanikklassen
  sequences.css            Öffnungen, Freischaltungen, Finale
js/
  app.js                   Start, Laden, Dienste verbinden
  core/
    state.js               Anfangszustand, Aktionen, Invarianten, Bedingungen
    save.js                Laden, Validierung, Versionen, Storage-Fallback
    scenes.js              Raumwechsel, Layer, proportionale Hotspots
    input.js               Pointer-/Tap-Aktionen und Koordinaten
    audio.js               Freigabe, Master-Gain, Klänge, Scheduling, Stop
  ui/
    dialog.js              ein Modal, Fokus und Rückkehr
    journal.js             Hinweise, Personen, Aussagen
    inventory.js           Besitz, Auswahl und Anwendung
    help-host.js           gestufte Hinweise, Einstellungen, Gastgeber
    sequences.js           abbrechbare Öffnungs-/Finaleabläufe
  mechanics/
    lock.js                Zahlen, Buchstaben, Symbole über eine Schnittstelle
    balance.js             Münzgewichte, Schalen, Versuche
    cipher.js              Pigpen-Glyphen, Legende und Buchstabenzuordnung
    wardrobe.js            Kleidungs-Slots und kombinierte Vorschau
    aim.js                 Zielen/Loslassen, drei Runden
    investigation.js       Befragungsregeln und Beweispaare
    walk.js                extrahierter Walk-Kern und Darstellung
    workshop.js            SVG-Objekte, Stempel/Masken, Undo, Prüfung
    music.js               Melodienzuordnung, Echo und 8-Schritt-Sequencer
    machine.js             vier Handbuchmodule und Handflächenabschluss
data/
  game.js                  stabile IDs, Kapitel, Belohnungen, Inventardefinitionen
  scenes.js                Hintergründe, Layer, Hotspots, Ein-/Ausgänge
  puzzles.js               Rätselparameter und noch abzustimmende Lösungen
  dialogues.js             Figuren, Gesprächsknoten, Aussagen und Effekte
  machine-rules.js         gemeinsame freigegebene Regeln App/Handbuch
  sequences.js             Schritte, Ebenen und Textreferenzen
assets/
  scenes/ characters/ objects/ ui/ fonts/
print/
  machine-manual.html      statisch druckbare Fassung derselben Regelversion
tests/
  core.test.mjs            Zustand, Speicher, Bedingungen
  puzzles.test.mjs         Waage, Beweisregeln, Musik-/Maschinenprüfungen
  maps.test.mjs            neue Dorfkarte, Wege, Zugänge
GAME-DESIGN.md
REUSE.md
ARCHITECTURE.md
~~~

Es sind Verantwortungsgrenzen, kein Zwang zu vielen winzigen Dateien. Zum Beispiel zunächst music.js mit drei internen Spieltypen, machine.js mit vier internen Modulen und workshop.js mit einem internen Objektmodell. Erst bei tatsächlichem Umfang aufteilen. Kein Plugin-Loader, Eventbus, universelles ECS oder komplexes Routing nötig. Rätselfamilien werden über eine einfache Map Mechanikname → mount-Funktion registriert.

PUZZLES.md enthält bereits Entwürfe für Kapitel I/II und wird separat ergänzt/abgestimmt. ASSETS.md und ART-DIRECTION.md sind später geplant. Diese Bestandsaufnahme ändert keines dieser Inhaltsdokumente und ersetzt keine offenen Entscheidungen.

## 3. Abhängigkeiten und Zuständigkeiten

~~~mermaid
flowchart TD
    Data["Spieldaten und lokale Assets"] --> App["app.js"]
    App --> State["core/state.js"]
    App --> Save["core/save.js"]
    App --> Scenes["core/scenes.js"]
    State --> Save
    Scenes --> UI["Dialog · Journal · Inventar · Hilfe"]
    Scenes --> M["Aktive Mechanik"]
    M --> State
    UI --> State
    M --> Input["core/input.js"]
    M --> Audio["core/audio.js"]
    Scenes --> Seq["ui/sequences.js"]
    Seq --> Audio
~~~

Die Pfeile beschreiben Nutzung/Datenfluss; die konkrete Verdrahtung erfolgt in app.js. Insbesondere importiert state.js weder DOM noch Speicher. app.js speichert nach erfolgreichen Aktionen und rendert betroffene Ansichten. save.js kennt nur Zustandsschema, Datenregister und Storage, keine Mechaniken. Eine Mechanik importiert keine andere Mechanik und navigiert nicht eigenmächtig ins nächste Kapitel.

- **Daten** beschreiben Texte, Symbole, Lösungsmuster, Belohnungen, Bedingungen, Koordinaten und Grafiken. Keine DOM-Funktionen und kein ausführbarer Code in Textfeldern.
- **Zustand** entscheidet, ob eine Aktion erlaubt ist, aktualisiert Fortschritt und vergibt Belohnungen genau einmal.
- **Szenen/UI** projizieren Zustand in sichtbare Layer, Dialoge, Journal und Inventar.
- **Mechanik** verarbeitet den aktuellen Rätselzustand und meldet Eingaben/Erfolg zurück.
- **Dienste** liefern Eingabe, Audio und abbrechbare Animationen.

Wiederverwendete Herkunft: S tokens/meets/applyEffects für Bedingungen und Effekte; S save.js als Speichermuster; K STEP.dial/act3Rings für lock.js; K Walk.create für walk.js; S entries/showNotebook für journal.js; G bonus-echo für den Echoanteil in music.js. Der übrige Plan behauptet keine vorhandenen fertigen Module.

## 4. Kleiner Modulvertrag

Jede interaktive Mechanik erhält beim Mounten dieselben Angaben:

| Feld | Inhalt |
|---|---|
| root | DOM-Bereich innerhalb des Szenen-/Dialoglayers |
| definition | rein deklarative Parameter der aktuellen Instanz |
| state | aktueller Teilzustand; nach außen nur lesend verwenden |
| dispatch(action) | geprüfte Aktion an den gemeinsamen Zustand, mit Ergebnis |
| services | input, audio, dialog und reduzierte Animationseinstellung |
| signal | AbortSignal der aktiven Instanz |

Die Mount-Funktion liefert mindestens **destroy()**, bei laufenden Abläufen zusätzlich **pause() / resume()**. Callback-Funktionen werden beim Mounten übergeben; sie stehen nicht in den Inhaltsdateien. Ein globaler Store mit kleinem subscribe/dispatch-Vertrag genügt; keine zusätzliche Zustandsbibliothek.

Bei normalen Eingaben sendet das Modul beispielsweise „Walze drehen“, „Münze umlegen“ oder „Aussage gehört“. Die Prüfregel liefert ein Ergebnis, der Kern akzeptiert die Lösung und deren Datenbelohnung. Es gibt genau einen Vergabeweg für Schlüssel, Hinweis, Siegel und Kapitelzugang. Gelöste Rätsel können untersucht oder abgespielt werden, ohne erneut Gegenstände zu erzeugen.

Vor jedem Szenenwechsel wird die alte Instanz zerstört: Timer und requestAnimationFrame abbrechen, ResizeObserver lösen, Pointer Capture beenden, Audioquellen stoppen, Eventlistener entfernen. AbortSignal für DOM-Listener nutzen; Timeouts, Animationen und Audioquellen zusätzlich explizit sammeln. Keine ungeprüfte Übernahme alter setTimeout-Ketten.

### Inhalte und Koordinaten

Szenendaten enthalten imageSize, Layerdateien und Hotspots mit id, Bounds/Shape, label, actionId und Bedingung. Hotspot-Positionen beziehen sich auf Bild-/Weltkoordinaten, niemals auf die aktuelle Browserfensterbreite. Dialog- und Inventartexte bleiben HTML-Text, keine eingebrannten Bildtexte.

4:3 ist die vorläufige Bildbasis des GDD. Der Szenencontainer passt vollständig in den verfügbaren Bereich und darf Ränder zeigen. Nur die tatsächlich gezeichnete Bildfläche zählt für Hotspots; Letterboxing durch object-fit: contain muss bei Koordinaten abgezogen werden. Für SVG-Eingabe clientX/clientY über inverse Bildschirmmatrix in viewBox-Koordinaten übersetzen. Für Canvas das Verhältnis von CSS-Rechteck zur logischen Welt benutzen, nicht rohe Bitmap-Pixel.

Gehkarte und Hintergrund dürfen andere logische Auflösungen haben. Die Karte aus K arbeitet bereits mit 1600×1000-Weltkoordinaten; diese sind kein Zwang, sämtliche Szenen auf 16:10 umzustellen.

## 5. Zustand, Fortschritt und Wiederaufnahme

Ein möglicher Speicherumschlag, ohne endgültige Rätseldaten:

~~~json
{
  "schemaVersion": 1,
  "contentVersion": "draft-1",
  "gameId": "drei-nuesse",
  "updatedAt": "ISO-Zeitstempel",
  "state": {
    "sceneId": "hall",
    "chapter": 0,
    "solved": [],
    "flags": [],
    "inventory": [],
    "clues": [],
    "people": {},
    "insights": [],
    "locations": [],
    "dialogueVisits": [],
    "puzzles": {},
    "map": {},
    "seals": { "earned": [], "inserted": [] },
    "finale": { "unlocked": false, "completed": false },
    "settings": { "muted": false, "volume": 0.5, "reducedMotion": false }
  }
}
~~~

Schema ist Entwurf. S meets kann auf dem inneren state arbeiten; tokens müssen bei Bedarf über einen kleinen Adapter um solved/weitere Freigaben ergänzt werden. Alle IDs erhalten eindeutige Präfixe, damit ein Inventarobjekt nicht zufällig dieselbe Freigabe wie eine Aussage erzeugt.

### Invarianten

- Rätselstatus, Kapitelzugang und Belohnungen werden durch explizite Aktionen gemeinsam konsistent geändert. Ein zweites „gelöst“ ist wirkungslos.
- chapter bezeichnet den höchsten freigegebenen Kapitelstand, sceneId den aktuellen Aufenthaltsort. Wiederbesuch alter Räume setzt chapter nicht zurück.
- Schlüssel, Münze und Siegel haben stabile IDs. Eingesetzte Siegel sind eine Teilmenge der verdienten Siegel; doppelte Einsätze sind ausgeschlossen. Verbrauchte Gegenstände können als Flag erhalten bleiben, verschwinden aber aus der Tasche.
- Kapitel II wird erst nach Siegel I freigegeben, Kapitel III erst nach Siegel II. Alle drei verdienten Siegel erlauben den Finaleweg; geöffnet wird die Kiste erst nach drei eigenhändig eingesetzten Siegeln.
- Gastgeberüberspringen ruft dieselben Abschluss-/Belohnungsaktionen in definierter Reihenfolge auf. Ein willkürliches chapter = 3 ohne nötige Schlüssel erzeugt keine gültige Wiederaufnahme.
- Finale completed wird unabhängig von laufenden visuellen Schritten gespeichert. Wiederholung verändert weder solved noch inventory. Der Gutschein bleibt separat erreichbar.

### Was gespeichert wird

| Bereich | Dauerhafter Teilzustand | Nicht speichern |
|---|---|---|
| Waage | Münzverteilung, leichte Münze dieses Versuchs, abgeschlossene Wägungen/Ergebnisse, Auswahl | aktive Ziehgeste oder halbfertiger Schalenwinkel |
| Schlösser/Kleidung | Walzenindizes, gewählte Teile, bestätigte Verwandlungen | Fokus, Hover, laufende Einrastanimation |
| Pigpen | Buchstabenzuordnung nach Glyphen-ID, geprüfter Abschluss | aktiver Bildschirmtastatur-Fokus |
| Ermittlungen | gehörte Aussagen, Hinweise, Gesprächsbesuche, gültige Identifikation | offene Modalposition |
| Dorf | letzter sicherer Punkt/Ort und Zugänge | laufender Pfad, gedrückte Tasten |
| Werkstatt | Objektinstanzen mit Motiv/Farbe/x/y/Winkel/Ebene, bestätigte Teilaufgaben | SVG-DOM, Bilddaten, Pointerzustand |
| Musik | abgeschlossene Runden, Eingabemuster/Sequencer-Schalter | AudioContext, Timer und laufender Abspielcursor |
| Maschine | Modulkonfiguration samt Regelversion, Eingaben, bestätigte Module | aktive Handflächenpointer |
| Finale | verdiente/eingesetzte Siegel, unlocked/completed | Animationstimer oder Partikel |

Objekt-IDs und Konfigurationen werden pro Versuch nur einmal festgelegt und gespeichert. Für I1 zunächst den festen Standardfall aus PUZZLES.md verwenden; keine zusätzliche Randomisierung nötig. Laden oder falsche Eingabe würfeln keine neue Lösung. Kreativitätsvorgaben ebenso für den aktuellen Durchlauf festhalten, einschließlich verbrauchter einmaliger Neuwürfeloptionen je Kategorie. Dauer und Winkel bleiben reine Konfiguration; ein optionaler Export ist kein Kernspielbedarf.

### Speicherablauf

Ein eigener localStorage-Schlüssel, zum Beispiel drei-nuesse.save.v1. GitHub-Pages-Projekte eines Kontos können dieselbe Origin teilen; vorhandene Projektschlüssel weder lesen noch löschen. Nach bedeutenden Aktionen speichern, während Drag-Bewegungen nur Darstellung aktualisieren und bei Abschluss übernehmen. Werkstattänderungen/Undo atomar übernehmen; keine synchronen Writes in jedem Animationsframe.

1. Zugriff auf Storage mit try/catch, auch beim Lesen.
2. JSON, gameId, Schema-/Inhaltsversion sowie Typen, Größenlimits, bekannte IDs und Invarianten prüfen.
3. Bekannte alte Versionen über gezielte Migrationen aktualisieren. Unbekannte neuere Version oder korrupte Daten erklären und vor Reset/Überschreiben bewahren; im Speicher neu anfangen darf die Sicherung nicht sofort überschreiben.
4. Bei Speicherfehler im RAM weiterspielen und sichtbaren Speicherstatus ausgeben. Nicht erfolgreiche Writes als gespeichert melden.
5. Nach pagehide nur bestmöglich sichern; nicht ausschließlich auf dieses Ereignis verlassen.
6. Bei Wiederaufnahme Szene aus gültigem Fortschritt rekonstruieren, Audio per neuer Berührung starten. Unsichere Kartenposition zum sicheren Eingang korrigieren.
7. Keine Animation ist Voraussetzung für Persistenz: fachlichen Abschluss vor der Belohnungsanimation speichern; nach Abbruch gesicherten Endzustand darstellen. Bei Reload während des Finales Gutschein/erneutes Abspielen anbieten, statt eine Halböffnung zu rekonstruieren.

Ein begrenzter Undo-Verlauf für die Werkstatt kann zunächst nur im RAM bleiben; das aktuelle Layout muss persistieren. Nach Reload UI entsprechend erklären. Kleine vollständige Objekt-Snapshots sind hier verständlicher als ein allgemeines Command-Framework.

## 6. Mechanikzuordnung zum verbindlichen Konzept

| Spielabschnitt | Zusammensetzung | Fachliche Prüfung / neue Daten |
|---|---|---|
| Prolog/Halle | scenes + inventory + sequences | Brief, erste Nuss, Arbeitszimmerschlüssel; drei spätere Siegelplätze |
| I1 | balance + input | tatsächlicher Gewichtsvergleich, zwei gültige Wägungen, Neustart |
| I2/I3 | cipher, Szenen-/Hinweisdaten, Symbolbedingung, Journal | gemeinsame Pigpen-Glyphentabelle/Legende und Zuordnungstastatur gemäß PUZZLES.md, konfigurierter Fotohinweis; keine privaten Fotos hochladen |
| I4 | lock mit vier Symbolwalzen + sequences | Symbolregeln und Startzustand aus dem Kapitel-I-Entwurf übernehmen und vor Implementierung prüfen |
| II1 | wardrobe + SVG-Layer | drei zusammengesetzte Verwandlungen mit je drei Slots gemäß PUZZLES.md |
| II2 | aim + input + Animationsschleife | drei Zieltypen, unbegrenzte Versuche, keine Zeitwertung |
| II3 | Dialoge + investigation + journal | sechs Gäste; je Kategorie Grundspur plus relevanter Zeugenbeleg gemäß PUZZLES.md; logische Eindeutigkeit |
| II4/II5 | Vorgabenauswahl, Journal, Gastgeberumschlag, lock | Vorgaben speichern, einmaliges Neuwürfeln je Kategorie; Gastgeber entscheidet, konfigurierbarer Code öffnet Märchentruhe |
| III Dorf | walk + Szenenzugänge | Werkstatt → Kirche → Maschinenhaus; neue Wege und Schlüssel |
| III1 | workshop, gemeinsames Objektmodell für drei Aufgaben | Basteltisch: Kranz nach Motivzählung, Stanzüberlagerung, freie Karte (siehe PUZZLES.md III1) |
| III2 | music: Melodienwahl und Echo | überprüfte originale/gemeinfreie Tonfolgen, fünf Glocken, 3/5/7 Töne, visuelle Hilfe |
| III3 | music: 8-Schritt-Sequencer | Bass/Drums/Synth/Glockenspiel, Referenz und fehlende Schalter |
| III4 | machine + audio + input | vier Handbuchmodule, Rollenwechsel nach zwei, zwei Handflächen mit Alternative |
| Finale | inventory + sequences | drei selbst eingesetzte Siegel, Kiste, Tücher, Text/Gutschein und Wiederholung |

Weder Paar-Memory noch Kachelpuzzle werden als zusätzliche Station eingeplant. Ihre vorhandenen Teilalgorithmen werden nur verwendet, wenn sie den geforderten Mechaniken tatsächlich dienen.

### Kapitel I gemäß Rätselentwurf

Die Waage protokolliert Münznummern und Gewichtsrelation im Notizbuch. Nichtleere gleich große Schalen sind Voraussetzung; nach der ersten gültigen Wägung werden die Schalen geleert. Der Standardfall bleibt fest, Neustart setzt ausschließlich I1 zurück. Den Moment der zulässigen Münzauswahl vor Implementierung exakt am Entwurf ausrichten.

cipher.js ist ein kleiner neuer Baustein: dieselbe Glyphendefinition erzeugt Nachricht und Alphabetlegende, die Zuordnungstabelle ist der gespeicherte Teilzustand. Ein Buchstabenwechsel korrigiert alle gleichen Glyphen. Keine sofortige Richtig-/Falschwertung pro Taste; Abgabe prüft normalisierten Klartext. Glyphen-ID und Buchstabe trennen, keine fontabhängige Pigpen-Darstellung. Eine vollständige Texteingabe kann als Alternative dienen. Die Nachricht und die vier Tresorsymbole kommen aus PUZZLES.md, nicht aus diesem Architekturentwurf.

Der kürzere Chiffretext im Kapitel-I-Entwurf ist eine dort dokumentierte Abweichung vom GDD-Entwurf. Vor Inhaltsimplementierung den abgestimmten Stand bestätigen; in dieser Phase bleiben beide Dateien unverändert.

### Kapitel II gemäß Rätselentwurf

Die Kostümwahl hat drei Slots je Verwandlung und wird erst bei Abgabe geprüft. Das Zielspiel trifft über Marker-/Zielüberlappung zum Auslösezeitpunkt; dekorative Fluganimation verändert das Ergebnis nicht. Alternative Schusstaste und Tap-Steuerung sind Teil derselben Mechanik.

Beim Maskenball speichert das Journal Aussagen wortgetreu mit Sprecher und Themenregister. Zwei Kategorien bestehen jeweils aus einer Grundspur und einem relevanten Zeugenbeleg; beide Kategorien müssen zur gewählten Person passen. Vier Informationsstücke sind somit beteiligt. Nicht lediglich „zwei Checkboxen gewählt“ oder eine Punktesumme prüfen. Die Kandidatenschnittmenge und zulässigen Belege stehen in Daten. Keine Täter-/Motiv-/Straflogik aus Spurenleser übernehmen.

Kreativitätsvorgaben und die einmalige Neuwürfelmöglichkeit pro Kategorie persistieren. Die Anwendung bewertet die Geschichte nicht; erst der reale Gastgeberumschlag liefert den konfigurierten Code für die Märchentruhe.

### Werkstatt ohne große Grafikbibliothek

Ein Objektmodell für alle drei Teilaufgaben: id, motifId, toolKind, colorId, x/y, rotation, mirrored und z. Renderer erzeugt SVG-g mit transform; Motive als lokale SVG-Symbole, Stanzen als Masken. Kein eval, kein freier SVG-/HTML-Import.

Für die Rekonstruktion Lösung und Nutzerlayout in denselben Koordinaten vergleichen: passende Motive/Farben, tolerante Distanz und Winkeldifferenz modulo 360; äquivalente symmetrische Motive berücksichtigen. Keine Pixel-für-Pixel-Übereinstimmung. Für Stanzen muss die spätere PUZZLES.md festlegen, welche Überlagerung das Symbol tatsächlich freilegt; daraus eine deterministische Prüfung ableiten. Rotation, Ebenenwechsel, Löschen, Undo und Tap-Platzierung als große Buttons. Keine externe freie Zeichenbibliothek erforderlich.

### Audio mit einem gemeinsamen Dienst

Ein AudioContext, ein Master-Gain, instrumentbezogene Klangfunktionen; Instanzen geben Audioquellen beim Verlassen frei. Playback per bewusstem Startknopf. Die Rhythmusplanung des Sequencers richtet sich nach AudioContext.currentTime mit kurzem Vorausplanungsfenster; requestAnimationFrame zeigt nur den passenden Schritt an. setTimeout allein ist keine zuverlässige musikalische Uhr.

Tonfolgenspiel, Melodien und Sequencer verwenden geprüfte Daten, keine Aufnahmen aus Filmen oder Alben. Bei Verbergen der Seite pausieren/stoppen und nach Rückkehr bewusst neu starten. Exakt fortlaufende Musik im Hintergrund wird nicht benötigt. Mute, Lautstärke und visuelle Hilfe gehören zum Kern.

### Eine Regelspezifikation für App und Handbuch

machine-rules.js ist eine fest versionierte, deklarative Tabelle für Kabel-, Symbol-, Stempelcode- und Tonfolgenmodul. App-Validator und druckbare Handbuchdarstellung beziehen dieselben IDs, Reihenfolgen und Regeln. Vor dem Spielen eine statische Druckfassung aus dieser Version erzeugen; auf ihr Regelversionskennung ausweisen. Dafür genügt ein kleines lokales Prüf-/Erzeugungsskript, keine Buildkette für das Spiel und keine Laufzeit-KI.

Anzahl und Kombinationen begrenzen, damit Tests alle zulässigen Konfigurationen durchgehen können. Genau eine gültige Eingabe pro Konfiguration, verständliche verbale Beschreibung und Übereinstimmung von App/Print nachweisen. Handbuch enthält die benötigten Regeln, App die vorgesehenen Beobachtungen. Ein Rollenwechselhinweis erscheint nach zwei Modulen. Kein Countdown, keine Explosion, keine Bestrafung.

Handflächenabschluss: Zuordnung Fläche → pointerId, zwei unterschiedliche aktive Kontakte, durchgehende Haltedauer über performance.now. Abbruch bei pointerup/cancel/Capture-Verlust/Verbergen; ein einzelner Finger darf beim Wechsel zwischen Flächen nicht genügen. Alternative gemeinsame Bestätigung explizit erreichbar. Zeitwerte bleiben Konfiguration.

## 7. UI, Hinweise und Animation

Inventar, Notizbuch, Laterne und Einstellungen sind ständig erreichbare, gut lesbare HTML-Knöpfe mit lokalen Grafiken. Auswahlzustände brauchen Form/Text zusätzlich zu Farbe. Zentrale Dialoghülle nutzt native dialog-Funktionalität mit Fokusführung, Schließen und Fokus-Rückgabe. Vorhandenes S openDialog/closeDialog liefert dafür einen Ausgangspunkt; alle Schließwege und Touch-Scroll auf dem Gerät prüfen.

Gestufte Hinweise aus Daten: sanft → konkret → Lösung/Freigabe. Letzte Stufe löst über denselben Zustandspfad; keine Parallelverwaltung von „übersprungen“. Lösungen und Codes im Gastgebermodus anzeigen, gezielt überspringen, Kapitel freigeben, Reset mit Bestätigung. Clientseitige Sitzungshürde wie S teacher-access; weder Geheimhaltung noch Authentifizierung behaupten.

Animationsabläufe erhalten nur Layerreferenzen, Schritte und Dienste. Beispielhafte Phasen: Verriegelungen drehen → Lichtfokus → Deckel → Rahmen → Tücher → persönliche Texte. Fachlicher Endzustand und Abspielstatus getrennt. destroy/skip/replay landen auf demselben fertigen Bild. Bei reduzierter Bewegung kurze Überblendung oder direkte Enddarstellung; die Information bleibt vollständig.

Großflächige Beleuchtung sparsam über Opacity-Layer, Bewegung vorwiegend über transform. Keine Timerlogik an CSS-animationend allein hängen: Animationen können deaktiviert/unterbrochen werden. Mit Animation-Finished/Abbruch plus definierter Enddarstellung arbeiten.

## 8. iPad-Safari: Risiken und Abnahme

Browserdetails wurden anhand der verlinkten Dokumentation geprüft (Abruf 12.12.2026). Die Behandlung ist ein Entwurf, kein bestandener Gerätetest. iPad-Modell, iPadOS/Safari-Version und tatsächlicher Viewport sind vor der Implementierungsabnahme festzuhalten.

| Risiko / konkreter Bezug zum Altcode | Vorgesehene Behandlung und Gerätetest |
|---|---|
| Browser übernimmt Scroll-/Zoomgeste und sendet pointercancel; bisherige Pointerfragmente decken kein vollständiges Drag-Cleanup ab | touch-action vor Geste auf der Interaktionsfläche festlegen; none nur auf Spielflächen, pan-y in Lesebereichen, manipulation auf Buttons. Capture, cancel und lostpointercapture behandeln; Ziehen aus Fläche, Abbruch und Tap-Alternative testen. [MDN touch-action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action), [Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) |
| Zwei Kontakte und Systemgesten beim Maschinenabschluss | Kontakte nach ID führen, Capture getrennt, auf Verbergen zurücksetzen; zwei Finger/two hands, Anheben einer Hand, Herausziehen und alternative Bestätigung auf echtem Gerät testen. [Pointer Capture](https://developer.mozilla.org/en-US/docs/Web/API/Element/setPointerCapture) |
| Safari-Leisten verändern nutzbare Höhe; alte Spiele verwenden 100vh-Abzüge oder feste 1920×1080-Bühnen | Layout mit stabilem verfügbarem Szenenbereich; svh/dvh nach gewünschtem Verhalten, 100vh-Fallback, Safe-Area-Padding. Browserleisten sichtbar/versteckt und Split View prüfen. Keine proportional winzigen 1920px-Bedienflächen. [MDN Längeneinheiten](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length) |
| Sichtbares Bild und Hotspots verschieben sich bei Letterboxing/Rotation | Ein gemeinsamer Bildrahmen für Layer und Hotspots, Koordinaten aus dessen Rechteck, ResizeObserver; Hochformat freundlich zum Drehen auffordern, Fortschritt dabei erhalten. Vorläufige 4:3-Basis ist keine Gerätegrößenannahme. |
| Audio wird erst nach Berührung freigegeben und kann nach Tabwechsel/Sperren unterbrochen sein | Context beim bewussten Start erzeugen/resume, Zustand prüfen, verständlichen Neustartknopf und visuelle Alternative anbieten. Alte tone/audioCtx-Helfer besitzen keine vollständige Wiederaufnahme. Hintergrund/Sperre/Kopfhörer/Mute testen; historische WebKit-Bugs bedeuten keine pauschale Aussage über die Zielversion. [MDN Context-State](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/state), [resume](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/resume) |
| Timer/Animationen werden im Hintergrund ausgesetzt | Beim Verbergen aktive Runde pausieren, Quellen und gehaltene Eingaben freigeben. Kein automatischer Versuchverbrauch, kein Zeitdruck. Sequencer nach Rückkehr neu starten. |
| localStorage kann fehlschlagen oder später entfernt werden; „lokal gespeichert“ ist keine dauerhafte Garantie | S-Validierungsansatz erweitern, sichtbarer RAM-Fallback, kleine JSON-Daten statt Bild-/Audiobasen. Reload und beschädigte/alte Daten testen. Ein optionaler späterer Export ist Zusatzschutz, keine Voraussetzung für Kernspiel. [WebKit Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/) |
| Safari-Trackingprävention kann Script-Speicher nach ausbleibender Interaktion entfernen | Nicht garantieren, dass ein Probe-Spielstand bis Weihnachten bleibt. Auf dem Zielgerät vor dem eigentlichen Abend prüfen. Die dokumentierte Sieben-Tage-Regel bezieht sich auf Safari-Nutzung ohne Interaktion mit der Site, nicht pauschal sieben Kalendertage für jeden Spielstand. [WebKit Tracking Prevention](https://webkit.org/tracking-prevention/) |
| SVG-Transform-Ursprung, Masken und überlappende hit areas | transform-box/origin explizit, Grafik und Trefferfläche trennen, SVG-defs-IDs pro Instanz eindeutig. Schlossbügel, Stanzen und gedrehte Formen auf Ziel-Safari prüfen. Keine unsichtbaren Grafiklayer, die Eingabe abfangen. |
| Große Grafiken und hochauflösende Canvas-Flächen belasten Speicher | Lokale passend dimensionierte Assets, nur aktuelle/benachbarte Szenen vorladen, DPR wie K begrenzen; Partikelzahl klein, entladbare Bildreferenzen. Wiederholt Kapitel wechseln und Vollbild-Finale testen. |
| Textdialog, Bildschirmtastatur und Touch-Zoom | Schrift ausreichend groß, Dialoghöhe/Scroll begrenzen, Fokus sichtbar; lieber Walzen/Taster für Codes. Zoom nicht global deaktivieren. Größere Schrift, lange deutsche Texte und Tastaturöffnung prüfen. |
| Vollbild und Ausrichtungssteuerung sind geräteabhängige Komfortfunktionen | Kernspiel funktioniert mit normaler Browserleiste; keine Pflicht zu Fullscreen-API, Home-Screen-Installation oder programmgesteuertem Landscape-Lock. Feature-Erkennung für optionale Knöpfe. |
| Kartenexport ist später optional | Zunächst keinen Export implementieren. Falls später gewünscht: lokale Assets/Schriften, SVG→Bild und Teilen/Download separat auf Safari testen; Spielfortschritt nicht daran knüpfen. |

### Mindestabnahme auf dem tatsächlichen Gerät

1. Frischer Start, spätere Wiederaufnahme und Neuladen nach jedem Belohnungstyp; gelöste Rätsel bleiben gelöst, alle Schlüssel/Siegel konsistent.
2. Jede Ziehaktion mit Finger und Tap-Alternative; Cancel während Drag, Resize und Dialogwechsel. Keine doppelten Klick-/Pointeraktionen.
3. Waage mit gleich/ungleich vielen Münzen, zwei gültigen Wägungen und Neustart; reale Fotospur und Gastgebercode führen ohne digitale Sackgasse weiter.
4. Wiederholte Befragung, korrektes Beweispaar und falsche Identifikation; Hinweise führen zurück ins Spiel.
5. Dorfwege, Eingänge, gesperrte/freigegebene Ziele, gespeicherte Position und Rückkehr zur Halle.
6. Werkstatt mit Rotation, Ebenen, Aussparungen, Undo, Materialkriterien; Neuladen bewahrt das aktuelle Layout.
7. Audio freigeben, muten, Lautstärke ändern; Sperrbildschirm/Tabwechsel und Rückkehr während Echo/Sequencer. Visuelle Hilfe bleibt nutzbar.
8. Vier Appmodule mit exakt passender Druckhandbuchversion durchspielen; Rollenwechsel und Handflächen gleichzeitig, getrennt und über Alternative.
9. Finale unterbrechen, neu laden und wiederholen; drei Siegel erzeugen keine Duplikate, Gutschein ist dauerhaft wieder erreichbar.
10. Reduzierte Animation, größere Schrift, sichtbare Browserleisten und niedrigerer verfügbarer Platz; Speicherfehler/ungültige Save-Daten mindestens per kontrollierter Testumgebung simulieren.

## 9. GitHub Pages und spätere Umsetzung

Relative Modul- und Assetpfade mit expliziter .js-Endung. Keine absoluten /assets-Pfade, weil das Projekt unter einem Repository-Unterpfad läuft. Dateinamen und Groß-/Kleinschreibung exakt. Lokale Schriften mit Lizenzhinweisen; kein CDN nötig. ES-Module über HTTP(S) testen, nicht per file-URL.

Für die spätere Veröffentlichung genügt Pages aus main/root oder ein minimaler Pages-Workflow ohne Produktionsbuild. Noch keinen spielbaren Build veröffentlichen und keine bestehende Pages-Konfiguration verändern. Offlinefähigkeit wird durch „statisch“ nicht automatisch garantiert; Service Worker und Installationslogik sind für diese Architektur nicht erforderlich.

### Reihenfolge nach Freigabe der nächsten Entwicklungsphase

1. Spielhülle, Zustand, Speicher, proportionale Hotspots und Journal/Inventar mit Platzhaltern.
2. Ein extrahiertes Walzenschloss und eine Gehkarte als Integrationsnachweis; Fehlerfälle auf iPad prüfen.
3. Gemeinsame Pointer-/Tap-Eingabe und Waage, dann Prolog/Kapitel I.
4. Garderobe, Zielen, Dialoge/Beweisführung und Gastgeberablauf für Kapitel II.
5. Werkstatt, Musik und Maschine; Handbuch parallel aus derselben Spezifikation.
6. Layerassets, Finale und physische Materialien integrieren, vollständigen gemeinsamen Gerätetest durchführen.

Vor dem jeweiligen Schritt müssen die zugehörigen Rätseldaten in PUZZLES.md ausreichend feststehen. Unabhängige technische Hüllen dürfen später mit klar markierten Platzhaltern entstehen; fehlende Eindeutigkeit darf nicht durch erfundene Lösungen verdeckt werden.

Gezielte Logiktests ohne Browser reichen für Bedingungen, Idempotenz, Save-Migrationen, Gewichtsvergleiche, Beweispaare, Folgenprüfung und Handbuchregeln. Echte UI-/Audio-/Mehrfingertests bleiben auf Safari nötig. Vorhandene S-Tests liefern Prüfmuster; K tests/check.mjs liefert die Idee der Karten-Erreichbarkeitsprüfung. Diese Dokumentationsphase hat keine Tests ausgeführt und keinen Prototyp erzeugt.

## 10. Offene Eingaben und technische Entscheidungen

- Kapitel-I-Symbolregeln und Pigpen-Variante liegen in PUZZLES.md als Entwurf vor; vor Implementierung fachlich prüfen. Kapitel-II-Kleidung, Beweisstruktur und Truhencode liegen ebenfalls als Entwurf vor; Kapitel III bleibt offen. Fotohinweis und Umschlagcodes lokal konfigurieren, keine privaten Bild-/Wohnungsdaten veröffentlichen.
- Motive und Toleranzen der Werkstatt, überprüfte Melodien/Tonfolgen, Sequencer-Muster und vier Maschinenregelwerke: vor jeweiliger Implementierung spezifizieren.
- iPad-Modell/Systemversion, endgültige Asset-Layer, Hotspot-Koordinaten und Dorfwege: mit Referenzen und Gerät verifizieren.
- Es wird keine neue Abhängigkeit benötigt. Ein externer Editor/Export oder ein Framework wäre erst bei konkretem belegtem Bedarf zu bewerten.
- Herkunftskommentare und Rechteinformationen bei jeder tatsächlichen Extraktion ergänzen; alle vier Ursprungsrepositories unverändert lassen.

Diese Entscheidungen präzisieren die Technik innerhalb des GDD. Spielkonzept, Rätselinhalte und Veröffentlichungszeitpunkt bleiben dadurch unverändert.
