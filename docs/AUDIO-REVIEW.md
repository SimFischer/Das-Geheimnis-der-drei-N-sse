# Technischer Audioprüfstand · Phase 3B

Stand 13.12.2026. Maßgeblich: PUZZLES.md v0.6 und AUDIO-SOURCES.md. Die projektspezifische Genehmigung und Originaldateien bleiben unverändert.

## Ergebnis und Grenze

Alle zehn MP3s sind vorhanden, technisch als MPEG-1 Layer III (160 kbit/s, 48 kHz) lesbar und bytegenau mit dem geprüften Repository-Bestand 2c0be8ff2ab91c0e5429086c11a145757af1fff2 identisch. Zusammen 8.432.640 Byte. Laufzeiten aus den MP3-Frames ermittelt, keine Umkodierung.

Eine verlässliche inhaltliche Hörprüfung war in dieser Arbeitsumgebung nicht möglich. Deshalb wird kein musikalischer Einstiegspunkt als hörgeprüft ausgegeben. Der ausdrücklich erlaubte Fallback aus PUZZLES.md gilt: Start 0 Sekunden, bis zu 25 Sekunden Hörprobe, zusätzlich vollständige Wiedergabe. `preview.reviewed` ist für alle Dateien false. Die öffentliche Spieloberfläche zeigt keine Dateinamen als Lösung.

| Datei unter assets/audio/christmas/ | Dauer ca. s | Start / Probe s | Git-Blob-SHA (unverändertes Original) |
|---|---:|---|---|
| stille-nacht.mp3 | 46.08 | 0 / 25 · nicht hörgeprüft | 3d53672659733fbdb6df9ef23266982e1765d0cf |
| o-du-froehliche.mp3 | 58.536 | 0 / 25 · nicht hörgeprüft | dae8de89272674e6e5fbe5c537119c58248cfd93 |
| ihr-kinderlein-kommet.mp3 | 32.472 | 0 / 25 · nicht hörgeprüft | 8901d551ba3ecb24a6a2a646ec476a09099056d9 |
| leise-rieselt-der-schnee.mp3 | 26.4 | 0 / 25 · nicht hörgeprüft | 0178e6907ef0ce16e798682563051f11c5154446 |
| alle-jahre-wieder.mp3 | 35.256 | 0 / 25 · nicht hörgeprüft | 4e1162067eecdacd693aa6295a42d0f754bd1242 |
| suesser-die-glocken.mp3 | 45.456 | 0 / 25 · nicht hörgeprüft | 0835e3ceb1a10a1dca413ec98233cea686ffa42f |
| vom-himmel-hoch.mp3 | 29.112 | 0 / 25 · nicht hörgeprüft | 38d242a7d908557daf19bf1dcd2a4f29f9fb2782 |
| macht-hoch-die-tuer.mp3 | 56.904 | 0 / 25 · nicht hörgeprüft | d174dc87aa79ff49e68ab3d4eed3771fcbb825a0 |
| es-ist-ein-ros-entsprungen.mp3 | 52.512 | 0 / 25 · nicht hörgeprüft | 50fdea6d0b176d40224aaf7a63efe7bec87a4b44 |
| maria-durch-ein-dornwald.mp3 | 38.904 | 0 / 25 · nicht hörgeprüft | 4071f5ad1a0f9a38e901c019b2edc622e95fc93c |

## Hörprüfung vor dem Geschenkabend

1. Auf dem Ziel-iPad eine angenehme Lautstärke wählen, Spielklang bewusst einschalten und jedes Original vollständig über die Spielknöpfe anhören. Auch Kopfhörer/Lautsprecher und Unterbrechung durch Sperren prüfen.
2. Einen klar erkennbaren, unverzerrten Beginn nach dem Vorspiel suchen; ca. 15–25 Sekunden wählen, die das Lied ausreichend erkennen lassen. Titel und tatsächlich gehörte Aufnahme abgleichen.
3. In data/music.js ausschließlich `preview.start`, `preview.seconds` und nach erfolgter Prüfung `preview.reviewed:true` setzen. Originaldatei nicht schneiden oder ersetzen. Mitprüfen, dass `start + seconds` innerhalb der Datei bleibt.
4. Hörprobe wiederholen, Aufnahme wechseln, ganz anhören, stoppen, Szene verlassen, Tab wechseln und neu laden. Zu keinem Zeitpunkt zwei Aufnahmen/Loops; nach Rückkehr bewusster Neustart.
5. Alle zehn Textindizien und das Memory zusätzlich stumm durchspielen. Fehlende Datei muss verständlich auf das Textindiz verweisen; niemals Ersatzmelodie erzeugen.
6. In TESTPLAN.md Gerät, iPadOS/Safari-Version, Hörprüfergebnis und Datum dokumentieren. Klangbalance der selbst synthetisierten vier Instrumente und Glocken separat bestätigen.

Der gemeinsame Audiokatalog in data/music.js enthält auch Titelzuordnungen und Textindizien; core/audio.js kennt keine Rätsellösungen. AudioContext und HTMLAudioElement, Timer, Quellen und Cursor werden nicht im Spielstand gespeichert. Credits stehen im Musikabschluss und unter Einstellungen → Quellen und Mitwirkende: „Musikalische Begleitung: HymnKey – mit freundlicher Genehmigung, hymnkey.com“.

