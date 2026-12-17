# F-019 · Durchführung und Prüfgrenzen

17.12.2026 · Atlas1-BQ · [U01 R01](../2026-12-17-u01/README.md) · ausschließlich synthetische Daten. Lokale App-Bauarten `live` und `test` bezeichnen Prüfkonfigurationen auf dem Rechner. Es gab keinen Schreibzugriff auf die veröffentlichten Instanzen.

**Quellstand.** Vergleich `da1e834205db4a29328c2df27512e5c9053d151f` mit `f999dc247747cf19a751ff27fac7a0e8d792b085`. SHA-256 der `index.html` vorher `5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a`, nachher `482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7`. Die Testergänzungen bei `803cb0b96c4e3ca841b4531bdee3e9c639047629` und die Abgabe verwenden dieselben Produktbytes. Hauptzweig `793b95c5`, I01 `3967a661` und #479 `fefc1bd9` beim Quellenabgleich unverändert. TEST `1adb86cd`, Version 0.166.12-beta. Ausgelieferte HTML-Datei und TEST-Commit mit gleichem SHA-256 `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35`.

## Ausgeführte Prüfungen

| Nachweis | Ergebnis |
|---|---|
| [Anzeige und Gestaltung](nova/Nova.md) | 320 gleiche App-Eingaben vor/nach, 224 Mustervergleiche. 320, 390, 820 und 1280 px, 100/150 % Schrift, DE/US, hell/dunkel. 256 Zeilen entfernt, 64 Kontrollen unverändert. Keine neuen Überstände. Unterschiede der Kartenbreite zur Vorlage und die bereits enge Balkenbeschriftung bei 320 px und 150 % sind im Bericht vermerkt. |
| [Bedienung](atlas/aktionen.json) | 44/44, je 22 Eltern und Lehrkraft, DE/US. Keine unerwartete Speicheränderung oder Browserfehler. |
| [Rückwege](atlas/rueckweg.json) | 96/96, je 32 Rückkehrvorgänge zur Übersicht, per Zurück und beim Beenden. Tastatur und Touch ohne Hover, Fokus und Position. |
| [Rollen und Lernverlauf](atlas/rollen.json) | 267/267, erneuter Lauf der F-018-N01-Integration. Einschließlich Quellenzugriff und begrenzter Einsicht. Keine Speicherabweichungen. |
| [Geänderte Prüfungen und angrenzende Fälle](atlas/Regression.tap) | 41/41 bestanden. Das leere Fach wird in beiden Bauarten geprüft. Der Kindwechsel prüft die tatsächliche Einstufung und den Namen. |
| [U01-Schutztests](atlas/schutz.json) | 83/83 bestanden. Einschließlich Glance, Synchronisation, F-017, F-018, Bewertungen und Tagesinhalte. |
| [Testbau](atlas/Build.txt) | Lokal auf 803cb0b9, alle 18 Prüfungen bestanden. Build ohne eingebettete Schuldaten, Familienpasswort oder Konten. Keine Veröffentlichung. |

Die Prüfgruppen überschneiden sich. Die vollständige CI für den eingereichten Commit wird getrennt in #477 nachgewiesen. Keine physische Geräteprobe, keine Sprachausgabe und kein Test mit einer realen Familie.

## Erstfehler, Nachprüfung und Gegenproben

- Bei `5a1a373e` entfiel mit dem versteckten Fokusetikett der automatische Abgleich. [A01](argus/Argus.md) ist durch `f999dc24` behoben. Es gibt keine Änderung der Berechnungsregeln, des Schulzugriffs oder der Datenstruktur.
- [Negativkontrollen](atlas/Negativkontrollen.tap) mit identischen neuen Tests gegen frühere Produktstände. Die beiden Kopfprüfungen schlagen auf `da1e8342` erwartungsgemäß fehl. Das fehlende Speichern bei leerem Fach fällt in beiden Bauarten auf `5a1a373e` auf. Alle vier Fälle bestehen in der korrigierten Fassung. Leerzeichen am Zeilenende des TAP-Protokolls entfernt.
- [Erstlauf der zwei betroffenen Browsersuiten](atlas/Erstlauf.tap.gz) mit 24/25. Die bisherige Farbprobe konnte zwei fehlende Werte vergleichen. Die neue strenge Prüfung wartete zunächst auf das veraltete Element `.paccuracy`. Sie prüft nun die tatsächliche Füllfarbe von `.qh-bar > i` gegen `--bq-marker-m`. Im [Wiederholungslauf](atlas/Regression.tap) ist der Fall 25 bestanden.
- Die Fokus-Erwartungen wanderten von unsichtbaren Tags zu den tatsächlichen Auswahlfeldern und zur aktiven Berechnung. Die Mutationsprobe der I01-Quellprüfung greift den verbliebenen Untertitelselektor an. Nur die beiden Nachher-Prüfsummen für `index.html` und `parentSubjectHTML` wurden angepasst. Die [Testdateien](argus/testdelta.sha256) entsprechen der geprüften Version.
- Der zusätzliche exakte Bildvergleich von Sentinel ergibt zwei Läufe mit Exit 1. Bei 3/16 bzw. 6/8 Paaren unterscheiden sich zwei von 550.560 Pixeln um maximal 7/255 je Kanal. [Kontrollmessung](sentinel/pixel.json) und [Grenzen](sentinel/QA_REPORT.md). Das Verhalten und die zugänglichen Texte stimmen überein. Die Ursache der Schwankung ist offen.

## Lokale Wiederholung

Vollständige Git-Historie, installierte Projektabhängigkeiten und Chromium. Atlas nutzte Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Für die Produktvergleiche einen sauberen Checkout `f999dc24` unter `$PRODUKT` angeben. `$OUT` ist ein frischer Ausgabeordner. Die Prüfsummen der Agenten beziehen sich jeweils auf deren Unterordner.

```bash
D=docs/pruefung/2026-12-17-f019
(cd "$D" && sha256sum --check SHA256SUMS)
sha256sum --check "$D/argus/testdelta.sha256"
node --test --test-concurrency=2 tests/{elternbereich-c1,elternbereich-d1,schule,paket3-schritt1,styleguide-ui-korrektur}.test.mjs tests/module/{i01-guard,u01-guard,f01*-guard,u01-wege,f019}.test.mjs
PIN=482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7
P=f999dc247747cf19a751ff27fac7a0e8d792b085
S=docs/pruefung/2026-12-17-u01/sentinel
node "$S/aktionen.mjs" "$PRODUKT" "$P" "$PIN" "$OUT/action" matrix
node "$S/rueckweg.mjs" "$PRODUKT" "$P" "$PIN" "$OUT/wege" matrix
node docs/pruefung/2026-12-17-f018-n01/sentinel/rollen.mjs "$PRODUKT" "$PIN" "$OUT/roll" integration
node "$S/schutz.mjs" "$PWD" "$(git rev-parse HEAD)" "$PIN" "$OUT/schutz" matrix
node werkzeug/testinstanz.mjs
npm test
```

[Argus](argus/Argus.md), [Nova](nova/Nova.md), [LEXA](lexa/README.md) und [Sentinel](sentinel/QA_REPORT.md) dokumentieren ihre eigenen Eingaben und Laufwege.
