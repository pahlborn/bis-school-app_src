# C1 und C2 · Nachprüfung der Quest-Karte

[Auftrag und Befunde von Atlas0-BQ](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7709026494) · [Integration](README.md) · [Prüfläufe](Pruefungen.md) · [Stand 7](../../../styleguide/stand-7/stand7.js#L200-L221)

**Vergleich innerhalb von #444** · [`c693264`](https://github.com/pahlborn/bis-school-app_src/commit/c693264ec80edae7bb9bbbc0304a4e375239fd0c) → [`cfd3a78`](https://github.com/pahlborn/bis-school-app_src/commit/cfd3a7888cfaf165cbec3fe1cf45a7e5d9244661). Der abschließende Commit [`b6381f0`](https://github.com/pahlborn/bis-school-app_src/commit/b6381f048f92617dc783ef0263935004f74877d5) ändert ausschließlich die Browserprüfung eines Wiederholungsbeispiels. Die geprüfte App ist bytegleich. Stichtag 14.12.2026, 12 Uhr UTC. Alle Angaben stammen aus synthetischen Familienprofilen. Die Nachprüfung durch Atlas0-BQ steht aus.

## C1 · Was nach einer Pause sichtbar bleibt

Ein Kind bearbeitete am 18.11. zwölf Aufgaben in „Time & Numbers“. Elf waren beim ersten Versuch richtig, das Ziel war bestätigt. Es folgten ausschließlich Antworten in „Fractions“. Das gemeinsame Protokoll enthält höchstens 200 Zeilen. Die Wertungen eines Themas bleiben separat erhalten. Früher verlor die Karte nach 200 neuen Antworten das Datum und das Pausensymbol. Sie meldete einen aktuellen Stand und gleichzeitig elf richtige von zwölf sowie null beantwortete Aufgaben.

| Neuere Einträge in Fractions | Verbliebene Erstantworten in Time & Numbers | Anzeige am 14.12. nach der Korrektur |
|---:|---:|---|
| 0 | 12 | 12 an einem Tag, letzter Übungsstand vom 18.11. |
| 188 | 12 | 12 im vollen Protokoll, Hinweis auf mögliche Lücken |
| 189 | 11 | 11 im Ausschnitt |
| 199 | 1 | 1 im Ausschnitt |
| 200 oder 201 | 0 | Keine Aktivitätszahl. Hinweis auf fehlende Angaben zu Antworten und Hilfen |

**In jeder Zeile** bleiben der 18.11., der Mond mit Stern, M und 92 % erhalten. Im Gegenfall mit neun richtigen Antworten von zwölf bleiben die Mondsichel, C und 75 % erhalten. Die Wertungstabelle bleibt auch ohne Aktivitätszeilen lesbar. Die Karte nennt weiterhin einen echten Nullwert, wenn ein vollständig dokumentierter Ablauf wie Tipp und Lösung vor dem ersten Versuch diesen belegt.

- **Datum** · Es zählt der jüngste gültige Kalendertag der Erstantworten oder Wertungen dieser Quest, auch auf anderen Stufen. Ein alleiniger Tipp verschiebt das Datum nicht. Eine gewertete Lösung vor dem ersten Versuch kann einen neuen Übungstag belegen. Daraus entsteht keine eigene Antwort.
- **Pause** · Am 21. Tag erscheint kein Pausensymbol. Ab dem 22. Tag erscheinen Datum und Symbol entsprechend der Zielbestätigung. Eine neue Antwort im selben Thema beendet die Pause. Bei Rückkehr am 13.12. zeigt die Browserprobe wieder den aktuellen Stand mit 12 von 13 richtigen Antworten. Die zusätzliche Datenprobe deckt die Rückkehr am Stichtag auf Stufe 2 und 3 ab.
- **Fehlendes Datum** · Ohne verwertbaren Tag bei vorhandenen Wertungen steht „Übungsdatum unbekannt“ bzw. „Practice date unknown“. Die Karte behauptet weder Aktualität noch eine Pause. Geprüft wurden auch der 31.11. und ein Datum in der Zukunft.

## C2 · Details und Erklärung

Beim Öffnen der Quest bleiben die Details und „Wie entsteht der Übungsstand?“ bzw. „How is the practice level determined?“ geschlossen. Eltern können beide Abschnitte unabhängig öffnen. Die Erklärung ordnet Aufgaben auf Klassenniveau dem Lernstoff der Jahrgangsstufe zu und beschreibt die letzten bis zu 20 gewerteten Einträge. Für M sind mindestens sechs solche Einträge und mindestens 80 % richtige Erstversuche nötig. Andere Stufen können die Einstufung beeinflussen.

Die Karte zeigt eine Tendenz nur bei ausreichender Grundlage. Die bisherigen Hinweise zum Belegumfang und die Wiederholung einer fehlenden Tendenz entfallen. LEXA prüfte die Formulierungen in DE und EN-US. Sentinel prüfte Öffnen mit Enter, Schließen mit der Leertaste, erneutes Öffnen per Klick und die Rückkehr mit erhaltenem Fokus. [Messmatrix für 24 Konfigurationen](Bedienung.md)

## Direkte Bildpaare

Chromium unter Linux, 820 × 1180 CSS-Pixel. Die erste Ansicht nach dem Öffnen der Quest ist separat ausgewiesen. Für die übrigen Vergleiche wurden die verfügbaren Details und Erklärungen geöffnet. Jede Aufnahme des normalen Builds ist bytegleich mit ihrem Gegenstück im Testbau. Je Zustand ist eine Kopie abgelegt.

| Fall | DE hell | EN-US dunkel |
|---|---|---|
| Vollständiger Verlauf mit 12 Erstantworten | [Vorher](nacharbeit/vorher/open-de-full.png) · [Nachher](nacharbeit/nachher/open-de-full.png) | [Vorher](nacharbeit/vorher/open-en-full.png) · [Nachher](nacharbeit/nachher/open-en-full.png) |
| 199 fremde Einträge, eine Antwort im Ausschnitt | [Vorher](nacharbeit/vorher/open-de-partial.png) · [Nachher](nacharbeit/nachher/open-de-partial.png) | [Vorher](nacharbeit/vorher/open-en-partial.png) · [Nachher](nacharbeit/nachher/open-en-partial.png) |
| 200 fremde Einträge, beim Öffnen der Karte | [Vorher](nacharbeit/vorher/initial-de-missing.png) · [Nachher](nacharbeit/nachher/initial-de-missing.png) | [Vorher](nacharbeit/vorher/initial-en-missing.png) · [Nachher](nacharbeit/nachher/initial-en-missing.png) |
| 200 fremde Einträge, bestätigtes Ziel, M · 92 % | [Vorher](nacharbeit/vorher/open-de-missing.png) · [Nachher](nacharbeit/nachher/open-de-missing.png) | [Vorher](nacharbeit/vorher/open-en-missing.png) · [Nachher](nacharbeit/nachher/open-en-missing.png) |
| 200 fremde Einträge, offenes Ziel, C · 75 % | [Vorher](nacharbeit/vorher/open-de-open.png) · [Nachher](nacharbeit/nachher/open-de-open.png) | [Vorher](nacharbeit/vorher/open-en-open.png) · [Nachher](nacharbeit/nachher/open-en-open.png) |
| Datum unbekannt, C · 75 % | [Vorher](nacharbeit/vorher/open-de-unknown.png) · [Nachher](nacharbeit/nachher/open-de-unknown.png) | [Vorher](nacharbeit/vorher/open-en-unknown.png) · [Nachher](nacharbeit/nachher/open-en-unknown.png) |
| Echte Rückkehr, M · 12 von 13 | [Vorher](nacharbeit/vorher/open-de-return.png) · [Nachher](nacharbeit/nachher/open-de-return.png) | [Vorher](nacharbeit/vorher/open-en-return.png) · [Nachher](nacharbeit/nachher/open-en-return.png) |

## Prüftiefe und Grenzen

- [Sentinel](sentinel.json) · Acht Fälle je Sprache und Bauart. Vorher scheiterte C2 in allen 32 Fällen. Nachher bestanden 32/32 einschließlich C1, Tag 21 und 22. Einstufung, Prozentwert und Bestätigung waren in allen 32 Paaren gleich. Die Datei enthält die einzelnen Messwerte, fehlgeschlagene Kriterien und Bildprüfsummen. `count` mit `null` steht für eine ausgeblendete Angabe.
- [Argus](argus.json) · [46 Fälle](window.mjs) je Sprache und Bauart. 36 Kombinationen aus Zielstatus, Abstand und Anzahl neuer Einträge, zwei Rückkehrfälle, vier Hilfefälle, ein reiner Schulstand und drei Altstände mit fehlendem oder ungültigem Datum. Für die 43 aus Ereignissen abgeleiteten Fälle wurden die Daten vor und nach der Korrektur verglichen. Die drei Altstände variieren gezielt das Datum im Bestand.
- [Dauerhafte Regressionstests](../../../tests/stand7-c.test.mjs#L134) und [Vergleich von 28 Lernzuständen](Daten.md). Nur die Anzeige und ihre Tests wurden geändert. Bewertungsregeln, Auswahl, Fälligkeit, Speicherung und Zugriffsrechte bleiben unverändert. Kein Nachweis für physische Geräte, Safari/WebKit, VoiceOver oder TestFlight.
