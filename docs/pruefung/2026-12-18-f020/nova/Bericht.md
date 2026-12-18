# Nova · #477 · F-020 · Z01/S01 · Sichtvergleich

**Die Anzahl bleibt sichtbar.** In 128 von 160 Ansichten gibt es offene Wiederholungen. Die Zahl stimmt an jeder Stelle mit dem Vorher-Stand überein. In den übrigen 32 Ansichten gibt es wie bisher keine Zählzeile. Unter den Details erscheint nach der Änderung weder eine konkrete Aufgabe noch eine Erstantwort oder eine Lösung. Die nächste Rubrik folgt mit **18 CSS-px Abstand** zum letzten Inhaltsblock. Das entspricht in allen vergleichbaren Fällen R07.21.

[DE · 390 px · 1](Vergleich-D1-390-de-light-100.png) · [US · 820 px · 2](Vergleich-D2-820-en-light-150.png) · [US · 1280 px · 3](Vergleich-D3-1280-en-dark-100.png) · [DE · 320 px · 150 %](nach/D3-320-de-dark-150.png)

## Was in beiden geöffneten Rubriken sichtbar ist

Synthetische Daten aus der Elternansicht, Maths, Time & Numbers. Je Fall 32 Paare aus DE und US, 320, 390, 820 und 1280 CSS-px, hell und dunkel, 100 und 150 % Schrift. Die Messung erfasst alle Paare. Die PNGs zeigen sechs ausgewählte Paare vom Protokoll bis zum Beginn der geöffneten Hilfe.

| Fall | Eingabe | Beispiele in Details vorher → nachher | Verkürzung in CSS-px |
|---|---|---|---|
| D0 | Z03 · 0 offen | 0 → 0 | 0 |
| D1 | Z01 · 1 offen | 1 → 0 | 98 bis 369 |
| D2 | Z02 · 2 offen | 2 → 0 | 148 bis 553 |
| D3 | Z02 · 3 offen | 2 → 0 | 148 bis 553 |
| X1 | Z01 · 1 offen, Zuordnung fehlt | 0 → 0 | 0 |

Z01 bis Z03 in der Eingabespalte bezeichnen nur Datensätze der F018-Testhilfe. Die 96 betroffenen Ansichten sind genau um den entfallenen Block kürzer. Bei D0 und X1 stimmen auch die PNG-Dateien je Bildpaar byteweise überein. Die übrige Themenkarte einschließlich Hilfe stimmt über alle Paare im DOM überein, wenn man auf einer Kopie die alte Liste mit ihrer Überschrift ausnimmt und im Evaluationslink den zufällig erzeugten synthetischen Kindschlüssel vereinheitlicht. Der Zusatzstatus im Quest-Kopf aus F-019 erscheint in keinem Paar.

**Grenze vor #479.** Die bisherige Hilfe zeigt in beiden App-Ständen allgemeine Hinweise, keine konkreten Wiederholungsbeispiele und keine Entwicklungskennzeichnung. In den Bildern weist der Pfeil der geöffneten App-Hilfe nach unten, im Styleguide nach oben. Der Nutzen der Trennung lässt sich erst vollständig prüfen, wenn die zugehörigen Aufgaben in der Hilfe auffindbar sind. Z02/S02 und die gemeinsame Prüfung bleiben bei Atlas1-BQ offen. Kein Abruf oder Einbau von #479, keine Produktänderung und keine Freigabe.

## Gestaltung und Referenz

Die App zeigt in den geprüften Rubriken keinen horizontalen Überlauf. Die Zählzeile trennt kein Wort. **Altbefund** in der Protokolltabelle bei DE 320 px und 150 % Schrift in beiden Farbschemata und allen fünf Fällen. „beantwortet“ bricht vor „et“ um. Die Tabelle und die Zählzeile bleiben lesbar. Die drei Rubriktitel sind mindestens 44 CSS-px hoch.

R07.21 enthält Fälle zu D0, D1, D3 und X1. In diesen 128 Gegenproben stimmen Überschrift der Details, Text der ersten Tabelle, Anzahl und Abstand zur Folgerubrik mit dem neuen Stand überein. Die Referenz formuliert die Anzahl kürzer, enthält keine zweite Protokolltabelle und verwendet andere Breiten und Hilfen. D2 hat keinen entsprechenden Referenzfall. Im Styleguide selbst ergibt die 150-%-Simulation 8 Messungen mit Überbreite im Detailabschnitt (13 px, DE 320 px, Dokument 19 px) und 24 in der Hilfe (5 bis 7 px). Das sind Befunde am separaten Beispiel.

## Auftrag und Nachweis

BQ:477:F020:UX:01 · Atlas1-BQ · Nova, lokale Agentenprüfung der Gestaltung · BQ-PI03-E03, 03.03, 03-B, Ziel PI 03 R01 unverändert. Empfang am 18.12.2026 um 08:26:55 UTC. Stand, Start Regeln 1–4 und §3, F020, K01, ATLAS-EL R03 @6b321cdf, BQ-AGENTS, Register R02 und Textleitlinie @236c22d5 gelesen. Alle 17 Prüfsummen der Übergabe stimmen.

- S01 R01 für Eltern und berechtigte Lesende. Zählung beibehalten, auch wenn wie in X1 der konkrete Aufgabenbeleg fehlt.
- S11 R02. Keine zweite Darstellung der Einzelantworten in den Details. Die Erklärung bleibt als eigene Rubrik erreichbar.
- S02 R01 als Abgrenzung zur Mathematikhilfe. 8.149 ist ungerade und die 6 in 4.605 steht für 600. Die zugehörigen Antworten dürfen in den Details nicht mehr erscheinen. Keine Rekonstruktion bei abweichender Aufgaben-ID. Keine fachliche Abnahme der Elternhilfe oder offener Profile.

| Lokale Quelle | Commit | Lauf am 18.12.2026 UTC |
|---|---|---|
| vor | a124646f0365ec9583cce97c939cec94d606fab6 | 08:32:01–08:32:14 |
| nach | 6df312dbe9647e3386e82bf0e23d77c9850cd862 | 08:32:14–08:32:25 |
| R07.21 | 2e5af3d1442f42890b132bea399b055ca586a355 | 08:32:25–08:32:52 |

Vorproben trafen auf fehlende Advent-Manifeste im Sparse-Checkout und zu niedrige Bildausschnitte. Nach Ergänzung der benötigten Quellpfade durch Atlas und Erhöhung der Aufnahmehöhe auf 5400 px liefen alle drei Serien direkt aus den angegebenen Quellen durch. Einen anfänglichen Unterschied des DOM-Prüfwerts führte ich auf den zufälligen Kindschlüssel zurück. Die Produktansicht wurde dafür nicht verändert.

## Nachvollziehen

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux. Lokale App mit synthetischen Konten, gewerteten Antworten, Hinweisen und drei möglichen Vormerkungen. Fester Seitenzeitpunkt 13.12.2026, 12 Uhr UTC. Die Tests öffnen die Rubriken über die bestehenden Bedienelemente. Die Vergrößerung setzt berechnete Schriftgrößen der Karte auf den Faktor 1,5. Sie simuliert weder Browserzoom noch ein physisches Gerät. Kein Safari-, Rollen-, Live- oder vollständiger Regressionstest.

Zur reinen Nachprüfung im Beilagenordner `sha256sum -c SHA256SUMS` und `python3 auswertung.py` ausführen. Für einen neuen Lauf mit installierten Abhängigkeiten jeweils den passenden Checkout einschließlich docs/inhalte, docs/lizenzen und der F018-Testhilfe angeben. Playwright muss für das Skript und beide Arbeitsbäume auflösbar sein.

```sh
node f020.mjs vor "$VOR" "$AUSGABE"
node f020.mjs nach "$NACH" "$AUSGABE"
node f020.mjs R07.21 "$REFERENZ_HTML" "$AUSGABE"
python3 auswertung.py "$AUSGABE"
node tafeln.mjs "$AUSGABE"
```

Je Quelle enthält run.json die Prüfsummen und Laufzeiten, matrix.tsv die Messwerte und text.tsv die Texte zu den Kurzschlüsseln. Die Eingaben entstehen in seed() und werden für beide App-Stände über Prüfsummen verglichen. Die Tafeln stellen die Originalausschnitte im selben Maßstab nebeneinander.
