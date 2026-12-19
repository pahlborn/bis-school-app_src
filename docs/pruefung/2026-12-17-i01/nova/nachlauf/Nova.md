# I01 · Nachprüfung des gespeicherten Erfolgs

Nova · 17.12.2026 · PI 03 · [Korrektur 9f56311d](https://github.com/pahlborn/bis-school-app_src/commit/9f56311de0e483deb58e1a099d4ea473fff83745) · [Vorgänger 6866027d](https://github.com/pahlborn/bis-school-app_src/commit/6866027d6dc9a67aae8f28e65b76a01ef5720c14) · [Erstprüfung](../Nova.md)

**Prüflücke.** Die elf Referenzfälle und die drei Zeitfälle im Erstlauf enthielten keinen gespeicherten Erfolg für das geöffnete Thema. Sie konnten den Fehler im Kartenkopf deshalb nicht aufdecken. Die separate Gegenprobe mit „Rounding Road“ bestätigt den CI-Befund am Vorgänger. Der Text „Extending seit 30.11.2026“ war im Dokument vorhanden, beim Aufklappen jedoch unsichtbar.

**Korrektur.** Der Kartenkopf zeigt wieder den gespeicherten Erfolg mit Datum. Der geschlossene Themenindex behält die aktuelle Einstufung. Der Zusatz steht oberhalb des Lernverlaufs und lässt dessen Stationen zusammen. Die korrigierte CSS-Regel ist die einzige Abweichung der `index.html` von Referenz J.

| Vorher · 320 px | Korrigiert · 320 px | Korrigiert · 320 px, 150 % |
|---|---|---|
| ![Erfolg fehlt](J-extending-320-de-light-100.png) | ![Gespeichertes Extending mit Datum](V2-extending-320-de-light-100.png) | ![Das Datum passt auf die zweite Zeile](V2-extending-320-de-light-150.png) |

[Englisch, dunkel, 320 px, 150 %](V2-extending-320-en-dark-150.png) · [Englisch, dunkel, 768 px, 150 %](V2-extending-768-en-dark-150.png) · [„sicher“ mit Datum, 320 px, 150 %](V2-secure-320-de-light-150.png)

**Sichtbarkeit.** Das synthetische Erfolgsprotokoll enthält „sicher“ vom 29.11. und im Extending-Fall zusätzlich „Extending“ vom 30.11.2026. Jeweils 16 Profile in Deutsch und US-Englisch, hell und dunkel, bei 320 und 768 px, 100 und 150 % Schrift. Alle 32 offenen Karten zeigen das richtige Datum. Bei 320 px und 150 % steht es vollständig in der zweiten Zeile. Bei 768 px genügt eine Zeile. Der Abstand zum Verlauf beträgt 22 px. Kein horizontaler Überstand. Vor dem Öffnen und nach dem Schließen ist der Erfolg verborgen. [Messwerte einschließlich Gegenprobe](Erfolge.tsv)

**Redaktionelle Grenze.** Im isolierten CI-Beispiel gibt es einen gespeicherten Erfolg, aber keine Übungseinträge. Die neutrale Themenzeile und der Hinweis „Für dieses Thema liegen noch keine Übungsergebnisse vor“ können neben „Extending seit 30.11.2026“ widersprüchlich wirken. Die räumliche Trennung macht die Herkunft des Unterschieds nur teilweise deutlich. Ob dieser Datenzustand im regulären Betrieb entsteht, bleibt offen. Atlas0-BQ sollte die Textfrage bei der Abnahme getrennt beurteilen. Die Prüfung umfasst keine Text- oder Regeländerung.

## Wiederholung der gemeinsamen Serie

[Alle 224 Profile](Abgleich.tsv) · [Stände und Prüfsummen](Quellen.tsv). Der [ursprüngliche Abgleich](../Nova.md) beschreibt die Referenzen und den Prüfweg. Beide vollständigen Vorlagenmessungen aus diesem Auftrag wurden wiederverwendet.

Beim ersten Durchgang am korrigierten Stand wich eine Farbmessung ab. Der Wechsel zu Dunkel war bei A2, 1280 px, DE, 100 % angefordert. Die Übersicht lieferte noch die helle Palette. Die nächste Messung und die Themenliste zeigten bereits die dunkle Palette. [Erstbefund](Erstlauf.tsv). Das Prüfsystem wartet nun auf das tatsächlich aktive Farbschema. Die erneute vollständige Serie stimmt in allen 224 Profilen mit den Messungen am ursprünglichen Integrationsstand überein. Die Hinweise zur Rahmengröße und zur gemeinsamen Schulquelle E-W1 gelten weiter.

Chromium unter Linux, synthetische lokale Testdaten. Die Gegenprobe ist ein Test des sichtbaren Ergebnisses. Sie ersetzt keine Prüfung von Safari, VoiceOver und physischen Geräten.

## Reproduktion

Im Verzeichnis dieses Berichts. `APP` zeigt auf den Korrekturcommit. `G10` und `G11` sind die beiden im Erstbericht verlinkten HTML-Dateien.

```bash
set -eu
OUT="$(mktemp -d)"
mkdir "$OUT/alt"
git -C "$APP" archive 6866027d6dc9a67aae8f28e65b76a01ef5720c14 index.html src tests werkzeug styleguide styleguide-7 docs/inhalte docs/lizenzen manifest.webmanifest package.json | tar -xf - -C "$OUT/alt"
node erfolg.mjs "$APP" "$OUT/erfolg" "$OUT/alt"
node serie-v2.mjs R07.10 "$G10" "$OUT"
node serie-v2.mjs R07.11 "$G11" "$OUT"
node serie-v2.mjs I01 "$APP" "$OUT" 9f56311de0e483deb58e1a099d4ea473fff83745
node ../vergleichen.mjs "$OUT" "$OUT/bericht"
```
