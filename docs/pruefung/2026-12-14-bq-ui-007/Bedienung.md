# Bedienung und Bildvergleich

[Übersicht](README.md) · [Datenprüfung](Daten.md) · [Testläufe](Pruefungen.md)

Sentinel prüfte den normalen lokalen Build mit einem synthetischen Familienprofil. Vorher ist `e0ada47`, nachher `cfd3a78`. Die App in `b6381f0` ist bytegleich. Die Änderung betrifft ausschließlich einen Test zum Öffnen der Details. Die SHA-256-Prüfsumme der geprüften `index.html` lautet `2688bc7a9e72a37e8f9ae77fa98d8e66c37981354c5a0553d1cbb7e34db5b130`. Für den [Vergleich von C1 und C2](Nacharbeit.md) ist der direkte Vorgänger `c693264` der Ausgangsstand.

## A bis C im direkten Vergleich

Die Aufnahmen zeigen denselben Ausschnitt im jeweiligen Ausgangs- und Zielzustand. Die 18 Paare decken jede Breite mit DE hell bei 16 px und EN-US dunkel bei 24 px ab. Die vollständige Messmatrix unter der Tabelle umfasst auch die übrigen Kombinationen.

| Breite × Höhe | Sprache | Modus | Schrift | A · Übersicht | B · Hilfe | C · Time & Numbers |
|---|---|---|---:|---|---|---|
| 390 × 844 | DE | hell | 16 | [vorher](vorher/A-390-16-de-light.png) · [nachher](nachher/A-390-16-de-light.png) | [vorher](vorher/B-390-16-de-light.png) · [nachher](nachher/B-390-16-de-light.png) | [vorher](vorher/C-390-16-de-light.png) · [nachher](nachher/C-390-16-de-light.png) |
| 390 × 844 | EN-US | dunkel | 24 | [vorher](vorher/A-390-24-en-dark.png) · [nachher](nachher/A-390-24-en-dark.png) | [vorher](vorher/B-390-24-en-dark.png) · [nachher](nachher/B-390-24-en-dark.png) | [vorher](vorher/C-390-24-en-dark.png) · [nachher](nachher/C-390-24-en-dark.png) |
| 820 × 1180 | DE | hell | 16 | [vorher](vorher/A-820-16-de-light.png) · [nachher](nachher/A-820-16-de-light.png) | [vorher](vorher/B-820-16-de-light.png) · [nachher](nachher/B-820-16-de-light.png) | [vorher](vorher/C-820-16-de-light.png) · [nachher](nachher/C-820-16-de-light.png) |
| 820 × 1180 | EN-US | dunkel | 24 | [vorher](vorher/A-820-24-en-dark.png) · [nachher](nachher/A-820-24-en-dark.png) | [vorher](vorher/B-820-24-en-dark.png) · [nachher](nachher/B-820-24-en-dark.png) | [vorher](vorher/C-820-24-en-dark.png) · [nachher](nachher/C-820-24-en-dark.png) |
| 1280 × 900 | DE | hell | 16 | [vorher](vorher/A-1280-16-de-light.png) · [nachher](nachher/A-1280-16-de-light.png) | [vorher](vorher/B-1280-16-de-light.png) · [nachher](nachher/B-1280-16-de-light.png) | [vorher](vorher/C-1280-16-de-light.png) · [nachher](nachher/C-1280-16-de-light.png) |
| 1280 × 900 | EN-US | dunkel | 24 | [vorher](vorher/A-1280-24-en-dark.png) · [nachher](nachher/A-1280-24-en-dark.png) | [vorher](vorher/B-1280-24-en-dark.png) · [nachher](nachher/B-1280-24-en-dark.png) | [vorher](vorher/C-1280-24-en-dark.png) · [nachher](nachher/C-1280-24-en-dark.png) |

- **A** · Auf dem Ausgangsstand war die Zeile zur Aufgabenwahl in allen 24 automatischen Fällen sichtbar. Jetzt fehlt sie durchgängig. Der Menüweg bleibt erhalten. Die separaten App-Tests variieren zusätzlich manuelle Auswahl und fehlende Evaluation. Alle 120 Navigationspfeile erreichen den rechten Innenrand, in zwölf Konfigurationen bricht mindestens ein Fachname um.
- **B** · Aus vier Bereichen werden fünf Einstiege. Geprüft wurden sieben Aktionen unter „Erste Schritte“ inklusive Familienverwaltung, die vier Kapitel und der eigene Konzeptlink. Bei der ersten Prüfung auf `3cfe1cd` zeigten die aufgeklappte Farbfrage und das Kapitel zur Steuerung bei 390 × 844 und 24 px in DE hell und EN-US dunkel die vier Stufen und die korrigierte Erklärung zu sechs gewerteten Einträgen, ohne horizontalen Überstand.
- **C** · Bei Demo stehen zwölf Erstantworten, ein Beispiel und eine Lösungsanzeige in 14 Protokollzeilen. Früher zeigte die Karte 14 Aufgaben. Jetzt sind es zwölf, davon elf im ersten Versuch richtig, und einmal 92 %. In allen 24 Konfigurationen folgen auf die Schulbewertung C die Stufen M erreicht, M bestätigt und aktuell M. Die vier Badges sind gleich groß, die Überschriften bleiben frei. Die vier Überstände bei kleiner Breite und großer Schrift sind beseitigt.

## Tastatur und Trefferflächen

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux, Gerätepixelfaktor 1. Die Werte für die Schrift wurden an Wurzel und Dokumentkörper gemessen. In jedem isolierten Browserkontext wurde mit Tab, Umschalt+Tab, Eingabetaste und Leertaste navigiert. Die erste Hilferubrik und die Quest öffnen und schließen über den Kopf, der Pfeil dreht sich. Ein Fach führt zur Fachansicht. Die Details und die Erklärung zum Übungsstand waren in allen 24 Fällen zuerst geschlossen. Für die Aufnahmen von C wurden beide per Tastatur geöffnet, geschlossen und per Klick erneut geöffnet. Der Fokus blieb beim Schließen am jeweiligen Bedienelement.

Vorher bestanden alle 480 ausgewählten Trefferflächen, nachher alle 672 (120 in A, 360 in B, 192 in C). Pro Aktion wurden die 1.936 ganzzahligen Positionen im mittleren 44 × 44-Feld und vier Achsenproben auf tatsächliche Erreichbarkeit geprüft. Die Messung gilt für die ausgewählten eigenständigen Aktionen. Eingebettete Textlinks sind ausgenommen. 192 von 192 Fokusproben nachher waren sichtbar. Keine unbehandelten Seitenfehler.

Die Spalte **Abstand** gibt die Spannweite zwischen Pfeil und rechtem Innenrand der fünf Fachkacheln in CSS-Pixeln an. **Überstand** betrifft die geöffnete Quest-Karte. Beide Spalten lesen sich von vorher nach nachher. **Minimum** ist die kleinste gemessene Seitenlänge einer eigenständigen Aktion nachher, in CSS-Pixeln.

| Breite × Höhe | Sprache | Modus | Schrift | Abstand | Überstand | Minimum | Trefferflächen |
|---|---|---|---:|---:|---|---:|---:|
| 390 × 844 | DE | hell | 16 | 129 → 0 | nein → nein | 44 | 28/28 |
| 390 × 844 | DE | dunkel | 16 | 129 → 0 | nein → nein | 44 | 28/28 |
| 390 × 844 | EN-US | hell | 16 | 129 → 0 | nein → nein | 44 | 28/28 |
| 390 × 844 | EN-US | dunkel | 16 | 129 → 0 | nein → nein | 44 | 28/28 |
| 390 × 844 | DE | hell | 24 | 127 → 0 | ja → nein | 44 | 28/28 |
| 390 × 844 | DE | dunkel | 24 | 127 → 0 | ja → nein | 44 | 28/28 |
| 390 × 844 | EN-US | hell | 24 | 127 → 0 | ja → nein | 44 | 28/28 |
| 390 × 844 | EN-US | dunkel | 24 | 127 → 0 | ja → nein | 44 | 28/28 |
| 820 × 1180 | DE | hell | 16 | 210 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | DE | dunkel | 16 | 210 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | EN-US | hell | 16 | 210 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | EN-US | dunkel | 16 | 210 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | DE | hell | 24 | 208 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | DE | dunkel | 24 | 208 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | EN-US | hell | 24 | 208 → 0 | nein → nein | 44 | 28/28 |
| 820 × 1180 | EN-US | dunkel | 24 | 208 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | DE | hell | 16 | 360 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | DE | dunkel | 16 | 360 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | EN-US | hell | 16 | 360 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | EN-US | dunkel | 16 | 360 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | DE | hell | 24 | 358 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | DE | dunkel | 24 | 358 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | EN-US | hell | 24 | 358 → 0 | nein → nein | 44 | 28/28 |
| 1280 × 900 | EN-US | dunkel | 24 | 358 → 0 | nein → nein | 44 | 28/28 |

**Rückkehr zur Evaluation** · Am Ausgangsstand und am ersten Entwicklungsstand fiel der Fokus in drei von drei Fällen auf den Seitenkörper zurück. Geprüft wurde der Schul-Link aus der geöffneten Quest mit Enter und anschließendem Browser-Zurück. Jetzt bleibt der Fokus sofort und nach 500 ms am ursprünglichen Link im Sichtfeld, mit 3 px Kontur, geöffneter Quest, geöffneten Details und geöffneter Erklärung. Auch der Rückweg aus dem Konzept gelang in allen drei Fällen. Getestet wurden 390 DE hell 24, 820 EN-US dunkel 24 und 1280 DE dunkel 16. Die Rollen- und Kapiteltests stehen im [Prüfprotokoll](Pruefungen.md).

## Fünf Verläufe

Die [Kartenprüfung](../../../tests/stand7-c.test.mjs) erzeugt diese synthetischen Zustände. Für jede Sprache wurde die Größe der Badges bei 390 und 820 px verglichen. Die Bildausschnitte stammen aus dem 820-px-Fenster. Alle zehn Aufnahmen waren auf `cfd3a78` und `b6381f0` bytegleich. Der Prozentwert ist eine gerundete Anzeige. Die App übernimmt die Einstufung aus der bestehenden Berechnung.

| Fall | Klassenniveau | Bild DE | Bild EN-US |
|---|---|---|---|
| Schulstand C, M erreicht und bestätigt | 11 von 12 · 92 % | [Tag 1](verlauf/de-day1.png) | [Day 1](verlauf/en-day1.png) |
| Wieder C nach Bestätigung | 11 von 14 · 79 % | [Tag 2](verlauf/de-day2.png) | [Day 2](verlauf/en-day2.png) |
| Wieder M, keine neue Bestätigung, noch keine Pause | 12 von 15 · 80 % | [Tag 21](verlauf/de-day21.png) | [Day 21](verlauf/en-day21.png) |
| Tag 22, Ziel bestätigt, Datum und Mond mit Stern | 11 von 12 · 92 % | [Pause](verlauf/de-moon-star.png) | [Break](verlauf/en-moon-star.png) |
| Tag 22, Ziel offen, Datum und Mondsichel | 9 von 13 · 69 % | [Pause](verlauf/de-moon.png) | [Break](verlauf/en-moon.png) |

Beide Pausensymbole messen 16 × 16 CSS-Pixel und haben erklärenden Text. Ohne Datum wird keine Pause behauptet. Die Pause selbst ändert die Stufe nicht.

## D · Elternstart aus #429

Der [separate Browserlauf](elternstart.mjs) verwendet eine lokale Testfamilie, eine simulierte Speicherquelle, ein Fenster von 390 × 844 und reduzierte Bewegung. Alle zwölf Bildpaare sind **bytegleich**. Die erneute Aufnahme auf `cfd3a78` stimmt in jedem Fall mit beiden archivierten Bildern überein. Die Auswahl der Fehlerfälle beruht auf einer blockierten Antwort bis zur Frist, einer unvollständigen Auflistung, einem simulierten Verbindungsabbruch und einer abgewiesenen Freigabe. Die Abbildungen zeigen jeweils den betroffenen Bereich.

| Fall | Deutsch | Englisch |
|---|---|---|
| Lernstand wird geprüft | [DE vorher](vorher/D-de-work.png) · [DE nachher](nachher/D-de-work.png) | [EN-US vorher](vorher/D-en-work.png) · [EN-US nachher](nachher/D-en-work.png) |
| Rückkehrhinweis ab 5 s | [DE vorher](vorher/D-de-later.png) · [DE nachher](nachher/D-de-later.png) | [EN-US vorher](vorher/D-en-later.png) · [EN-US nachher](nachher/D-en-later.png) |
| Frist abgelaufen | [DE vorher](vorher/D-de-timeout.png) · [DE nachher](nachher/D-de-timeout.png) | [EN-US vorher](vorher/D-en-timeout.png) · [EN-US nachher](nachher/D-en-timeout.png) |
| Unvollständige Quelle | [DE vorher](vorher/D-de-partial.png) · [DE nachher](nachher/D-de-partial.png) | [EN-US vorher](vorher/D-en-partial.png) · [EN-US nachher](nachher/D-en-partial.png) |
| Keine Verbindung | [DE vorher](vorher/D-de-offline.png) · [DE nachher](nachher/D-de-offline.png) | [EN-US vorher](vorher/D-en-offline.png) · [EN-US nachher](nachher/D-en-offline.png) |
| Fehlender Zugriff | [DE vorher](vorher/D-de-access.png) · [DE nachher](nachher/D-de-access.png) | [EN-US vorher](vorher/D-en-access.png) · [EN-US nachher](nachher/D-en-access.png) |

Bei Teilstand, fehlender Verbindung und fehlendem Zugriff blieb das lokale Menü vorhanden. Der Neuversuch per Enter führte nach Wiederherstellung der Quelle in beiden Sprachen zurück zum fokussierten Menü. Abmelden per Tastatur während eines blockierten Abrufs verhinderte, dass nach dessen Freigabe Menü oder Ladeanzeige wieder erscheinen. Die separaten Grenzwertprüfungen decken 299 und 300 ms, 5 und 15 s ab.

Die künstlich erzeugte Fristmeldung prüft das Verhalten an der Zeitgrenze. Die reale Ursache der bekannten Zeitüberschreitung beim Elternstart bleibt bis TestFlight offen. Physische Geräte, Safari/WebKit, native Bedienung und VoiceOver wurden nicht geprüft.
