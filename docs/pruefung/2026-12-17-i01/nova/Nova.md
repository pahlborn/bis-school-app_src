# I01 · Vom Fach zum Lernverlauf

Nova · 17.12.2026 · PI 03 · [Auftrag I01](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804242745) · [gemeinsamer Commit fa5f8f27](https://github.com/pahlborn/bis-school-app_src/commit/fa5f8f27f87241895167e1f6fc5e2426779c1b32)

Die fachlichen Ziele R01 bleiben unverändert. [F-017 Paket A](https://github.com/pahlborn/bis-school-app_src/blob/d2fcc53b9882d38901c2f7d617cc72a653bf4f87/docs/konzept/entscheidungen/440/F-017-Paket-A-F01.md) führt von der Übersicht zur Themenzeile. [F-018 mit Z06-A](https://github.com/pahlborn/bis-school-app_src/blob/1e152434d2daf87c8d1e603e7a58fcf7a1226e6f/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-F01.md) erklärt dort die Einstufung. Der SHA-256-Wert der `index.html` stimmt mit der [gemeinsamen Referenz J](https://github.com/pahlborn/bis-school-app_src/blob/37597d01f1921635c1c4dfc6683e1ef3a96d5e46/docs/konzept/abnahme-469-462-R01.md) überein.

**Befund.** In den geprüften Fällen erkennen Eltern dieselbe Einstufung in der Fachübersicht und der geöffneten Zeile. Im Zeitfall bleibt die grüne M-Markierung für die frühere Übung sichtbar. Die Karte ordnet zuerst das M mit Datum und danach die spätere Schulbewertung C ein. Die beiden Quellen erscheinen ohne Verbindungslinie. Die Trefferangabe bezeichnet ausdrücklich die Übung vor der Evaluation.

## Bildvergleich mit synthetischen Konten

A1, DE, hell, 390 px, 100 % Schrift. Die dritte Zeile zeigt den Verlauf bei geschlossenen Unterdetails. [Vollständige geöffnete Themenkarte in der App](bilder/I01-A1-all.png)

| [R07.11](https://github.com/pahlborn/bis-school-app_src/blob/ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.11.html) | Gemeinsamer Stand I01 |
|---|---|
| ![Fächer im Guide](bilder/R07.11-A1-home.png) | ![Fächer in I01](bilder/I01-A1-home.png) |
| ![Themen im Guide](bilder/R07.11-A1-list.png) | ![Themen in I01](bilder/I01-A1-list.png) |
| ![Übung vor der Schulevaluation im Guide](bilder/R07.11-A1-card.png) | ![Übung vor der Schulevaluation in I01](bilder/I01-A1-card.png) |

| Weitere Aufnahmen | Fächer | Themen | Verlauf |
|---|---|---|---|
| Z10 · [R07.10](https://github.com/pahlborn/bis-school-app_src/blob/9d7c28d8e40eb424845af89dca4e8e158395da13/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.10.html) · DE, hell, 390 px | [Übersicht](bilder/R07.10-Z10-home.png) | [Kontur](bilder/R07.10-Z10-list.png) | [Schul-M](bilder/R07.10-Z10-card.png) |
| Z10 · I01 · DE, hell, 390 px | [Übersicht](bilder/I01-Z10-home.png) | [Kontur](bilder/I01-Z10-list.png) | [Schul-M](bilder/I01-Z10-card.png) |
| A3 · I01 · US, dunkel, 390 px, 150 % | [Übersicht](bilder/I01-A3-150-home.png) | [Füllung](bilder/I01-A3-150-list.png) | [Pause](bilder/I01-A3-150-card.png) |
| A3 · I01 · US, dunkel, 1280 px | [Übersicht](bilder/I01-A3-US-home.png) | [Füllung](bilder/I01-A3-US-list.png) | [Pause](bilder/I01-A3-US-card.png) |

## Was auf dem Weg erhalten bleibt

| Prüfung | Z · fachliche Aussage | S · sichtbares Ergebnis |
|---|---|---|
| F-017 US01 | Freigaben zählen die verfügbaren Quests. | Zwei Spalten. Die fünf Fachkarten zeigen 5/10, 3/3, 4/4, 1/1 und 0/2. Ohne Freigabe zeichnet die App keine Markierung. |
| F-017 US02 | Ausgewähltes Thema und Einstufung bleiben zugeordnet. | „Time & Numbers“ steht direkt über der Karte. Die erste Zeile ist 44 px hoch. Der 16 × 16 px große Pfeil dreht von rechts nach unten. Die Karte beginnt 8 px unter der Zeile. Der Fokus kehrt zur Maths-Karte zurück. |
| F-018 Z01–05 | Nach Bestätigung bleibt die frühere Zielerreichung sichtbar. Übungspausen ändern die Einstufung nicht. | In den fünf Beispielen erscheint nacheinander M, C, M, M und C. Z04 und Z05 behalten ihre Pausenkennzeichnung. |
| F-018 Z07–12 | Erst der sechste gewertete Eintrag erlaubt die eigene Einstufung. Fehlende Daten bleiben erkennbar. | Z07/Z08 grau mit Strich, Z09 eigenes M. Z10 umrandetes Schul-M wird bei Z11 zum gefüllten Übungs-C. Z12 eigenes M mit unbekanntem Datum. |
| F-018 A1–A3 | Sechs richtige Erstversuche am 10.12., 25.11. oder 24.11. liegen vor dem Schul-C vom 12.12. | M bleibt in Übersicht und Thema gefüllt. Die Karte zeigt die beiden Daten in aufsteigender Folge. An Tag 21 bleibt der Punkt, an Tag 22 erscheint die Sichel. |

**Unterschiede.** Der gemeinsame Schulstandard E-W1 des synthetischen Kontos betrifft drei Englischthemen. Die App zeigt drei umrandete M. Im Guide ist nur eines eingezeichnet. Der tatsächliche Platz hängt vom Rahmen ab. Bei 390 px sind Übersicht und Themenliste im Guide 338 px und in der App 354 px breit. Bei 1280 px sind es 1212 und 824 px. Der Verlauf selbst hat 276 bzw. 292 px schmal und 754 bzw. 721,13 px breit. Daher unterscheiden sich einzelne Umbrüche. Die Bilder verwenden jeweils den natürlichen Rahmen. Der Fokusrand hängt vom zuvor aktivierten Bedienelement ab. Im Guide lässt sich die Beispielauswahl über „Time & Numbers“ öffnen. In der App hat jedes verfügbare Thema einen eigenen Pfeil.

## Prüfumfang und Grenzen

[Quellen und Prüfsummen](Quellen.tsv) · [Messwerte aller Profile](Abgleich.tsv). Ein Stern hinter einer Einstufung bezeichnet den Schulwert. Die Spalte „Rückkehr“ zeigt das Kürzel nach dem Rückweg. Die Werte 1 und 0 bezeichnen bei Vergleichen Übereinstimmung und Abweichung.

Die Serie umfasst 14 Fälle × 2 Sprachen × 2 Farbmodi × 2 Fensterbreiten. Pro Weg wurden Übersicht, Themenliste und geöffneter Verlauf in zwei Schriftgrößen gemessen. 112 Wege ergeben 224 Profile und 672 Zustandsmessungen je vollständiger Serie. Das Skript misst zuerst die normale Schrift, setzt dann die berechneten Schriftgrößen auf 150 % und stellt sie vor dem nächsten Tastendruck wieder her. Navigation mit Eingabetaste und Leertaste, Rückkehr über die Schaltfläche der Fachansicht. Die Schalter für die 14 Beispielfälle werden ausschließlich im Guide genutzt. Die App lief mit synthetischen Elternkonten über das Testmodul `evidenceFixture`. Ein Sprachwechsel über das Elternmenü aktualisierte die Anzeige nach dem Einsetzen der Testdaten. Für die elf ursprünglichen Fälle gilt der 13.12.2026, für A1–A3 der 16.12.2026.

R07.10 und R07.11 stimmen bei allen 176 gemeinsamen Profilen in den erfassten Merkmalen überein. R07.11 enthält zusätzlich 48 Zeitprofile. Alle 224 Verlaufstexte stimmen nach Vereinheitlichung der Leerzeichen mit der Vorlage überein. Bei den gemessenen Containern gab es keinen horizontalen Überstand.

**Erstläufe.** R07.10, R07.11, I01 und der gemeinsame Abgleich liefen jeweils im ersten vollständigen Durchgang ohne Abbruch oder Prüffehler. HEAD und Prüfsumme der App wurden vor und nach dem Lauf bestätigt.

Chromium unter Linux. Dieser Lauf deckt den Weg mit berechtigtem Lernzugriff über Maths ab. Die Prüfung von Rollenwechsel, RA5, Hilfen und der separaten Vorschau liegt bei den dafür beauftragten Rollen. Keine Aussage zu physischen Geräten, Safari oder VoiceOver. Die unabhängige Abnahme bleibt bei Atlas0-BQ.

## Wiederholung

Aufruf im Ordner dieses Berichts. `APP` zeigt auf den Arbeitsbaum des angegebenen Commits. `G10` und `G11` sind die vollständigen verlinkten HTML-Dateien.

```bash
set -eu
OUT="$(mktemp -d)"
node serie.mjs R07.10 "$G10" "$OUT"
node serie.mjs R07.11 "$G11" "$OUT"
node serie.mjs I01 "$APP" "$OUT" fa5f8f27f87241895167e1f6fc5e2426779c1b32
node vergleichen.mjs "$OUT" "$OUT/bericht"
```
