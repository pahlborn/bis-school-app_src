# Zählprobe und Lernverlauf

[Übersicht](README.md) · [Bildpaare](Bedienung.md) · [Testläufe](Pruefungen.md)

## 13 Klickfolgen aus #438

Die [ursprüngliche Vorprüfung](../stand7-daten/README.md) wurde vor der Änderung auf `e0ada47` wiederholt. Der Anwendungscode entspricht `f8c32ff`. Die [erweiterte Probe](../stand7-daten/probe.mjs) kontrolliert zusätzlich die tatsächlich ausgegebenen Werte. Jeweils ein frischer Browserkontext und eine synthetische Rundungsaufgabe pro Fall, im normalen Build und in der Testbauart. Beide Bauarten liefern je Spalte dieselben Werte. Die Werte der neuen Anzeige wurden auf `cfd3a78` nochmals geprüft.

**Alt** und **neu** zählen beantwortete Aufgaben. Bei null blendete die alte Karte die Anzahl aus. **T / B / L** sind die separat gespeicherten Aufrufe von Tipp, Beispiel und Lösungsanzeige. Null bedeutet hier, dass kein Ereignis vorliegt. Die Oberfläche zeigt bei unbekanntem Angebot „Keine Angabe“ oder „Unknown“. **Klasse** zählt Einträge in der Auswertung auf Klassenniveau. **Wertung** gibt für den jeweils einzigen Bewertungseintrag das Paar aus Stufe und Erfolg (1 oder 0) wieder.

| Kürzel | Ablauf | Alt | Neu | T / B / L | Klasse | Wertung vorher | Wertung nachher |
|---|---|---:|---:|:---:|---:|:---:|:---:|
| R | Sofort richtig | 1 | 1 | 0 / 0 / 0 | 1 | 2, 1 | 2, 1 |
| FR | Falsch, dann richtig | 1 | 1 | 0 / 0 / 0 | 1 | 2, 0 | 2, 0 |
| TR | Tipp, richtig | 1 | 1 | 1 / 0 / 0 | 0 | 1, 1 | 1, 1 |
| TBR | Tipp, Beispiel, richtig | 1 | 1 | 1 / 1 / 0 | 0 | 1, 1 | 1, 1 |
| TL | Tipp, Lösung vor eigener Antwort | 0 | 0 | 1 / 0 / 1 | 0 | 1, 0 | 1, 0 |
| **FL** | Falsch, Lösung | **2** | **1** | 0 / 0 / 1 | 1 | 2, 0 | 2, 0 |
| **FBR** | Falsch, Beispiel, richtig | **2** | **1** | 0 / 1 / 0 | 1 | 2, 0 | 2, 0 |
| **FBL** | Falsch, Beispiel, Lösung | **3** | **1** | 0 / 1 / 1 | 1 | 2, 0 | 2, 0 |
| TBL | Tipp, Beispiel, Lösung vor eigener Antwort | 0 | 0 | 1 / 1 / 1 | 0 | 1, 0 | 1, 0 |
| FX | Zweimal falsch, automatische Lösung | 1 | 1 | 0 / 0 / 1 | 1 | 2, 0 | 2, 0 |
| **TF** | Tipp, falsch, automatische Lösung | **2** | **1** | 1 / 0 / 1 | 0 | 1, 0 | 1, 0 |
| **F-2-binary** | Zwei Optionen, falsch, automatische Lösung | **2** | **1** | 0 / 0 / 1 | 1 | 2, 0 | 2, 0 |
| TR-1 | Unterstützungsstufe, Tipp, richtig | 1 | 1 | 1 / 0 / 0 | 0 | 1, 1 | 1, 1 |

Fünf Überzählungen entfallen. Bei FBL hatten drei Zeilen dieselbe Versuchsnummer. Die neue Anzeige berücksichtigt nur Zeilen mit `attempt === 1` ohne `hintShown`, `exampleShown` oder `solutionShown`. Eine spätere Bearbeitung mit gleicher Aufgaben-ID zählt erneut. Automatische Tipps werden nicht als Aufruf erfasst. Ob eine Lösung automatisch erschien oder angefordert wurde, lässt sich im Altbestand nicht trennen. Die Karte nennt daher beides „Lösung angezeigt“ bzw. „Answer shown“.

Die ursprüngliche Einstufungsprobe ergänzt elf feste, richtige Antworten um die jeweilige Wertung. Sie ergibt in allen 13 Fällen vorher und nachher M. TL und TBL behalten ihren Bewertungseintrag ohne eigene Antwort. Auch sechs aufeinanderfolgende TL ergeben null beantwortete Aufgaben, sechs Tipps, sechs Lösungsanzeigen und sechs gewertete Einträge. Bei dieser Gegenprobe tritt an die Stelle des schulischen Ausgangspunkts C die berechnete Stufe RS. Das erklärt die Formulierung in Legende, Handbuch und FAQ. Die Bewertungsregel bleibt unverändert.

## Was die Zahlen aussagen

- **Aktivität** · Der Speicher umfasst maximal 200 Protokollzeilen über alle Themen. Die Anzeige nennt nur den darin belegten Ausschnitt. Bei vollständig verdrängten Antwortzeilen lässt sich die Zahl der eigenen Antworten nicht aus den erhaltenen Wertungen ableiten. Die [Probe zu C1](Nacharbeit.md) unterscheidet das von der belegten Null bei TL oder TBL. Bei einem älteren Besuchswert aus der früheren Zählweise lässt sich aus einem kleineren aktuellen Wert keine Übungspause ableiten. Die Besuchszeile bleibt dann neutral.
- **Tendenz** · Vier zusätzliche Lösungszeilen bei derselben Aufgaben-ID ändern die Stichprobe von 7, 15 bzw. 16 Erstantworten nicht. Bei 7 und 15 erscheint keine Tendenz, bei 16 zeigt die Probe eine steigende Tendenz. Die beiden Hälften benötigen je mindestens drei belegte Tage. Die Quote verwendet weiter richtige Erstversuche ohne Hilfemarkierung. Die Karte verzichtet auf interne Bezeichnungen zum Belegumfang.
- **Klassenniveau** · Bis zu 20 jüngste Wertungen der Stufe 2 bilden den gemeinsamen Ausschnitt für Zähler, Nenner und Prozent. Bei leerem Ausschnitt gibt es kein erfundenes 0 %. Die Einstufung kommt aus `standOf`. Sie kann auch andere Stufen berücksichtigen.
- **Quellen und Belege** · Schuldatum, Einstufung und Text bleiben an ihre Quelle gebunden. Ein abweichender Entwicklungsbereich behält sein eigenes Ziel. Geprüft sind u. a. RS, E, mehrere Bewertungen, keine Evaluation, fehlende Namen, unsichere Bestätigung, andere Quest und fehlendes Datum. Ein konkretes Wiederholungsbeispiel erscheint nur bei passender Aufgabe, Erstantwort und Lösung. Die Probe erklärt die gesuchte ungerade Zahl 8.149 und die Eingabe 8.150, mit lokalisierter Schreibweise in beiden Sprachen.

## Vergleich der Lernzustände

Argus verglich mit [diesem Ablauf](vergleich.mjs) und Zufallsstartwert 440007 je 14 Datensätze in zwei Bauarten. Die synthetische Uhr beginnt am 18. Oktober 2026 um 12 Uhr UTC. Die Tabelle zeigt gemeinsame Ergebnisse vor und nach der Änderung. **Stufe 2** ist die Anzahl der Wertungen im Ausschnitt, **fällig** die Zahl der zu diesem Zeitpunkt fälligen Wiederholungen.

| Messpunkt | Einstufung | Bestätigt | Stufe 2 | fällig | Pause |
|---|---|---|---:|---:|---|
| school | C | nein | 0 | 0 | nein |
| reached | M | nein | 6 | 0 | nein |
| pending | M | nein | 11 | 0 | nein |
| confirmed | M | ja | 12 | 0 | nein |
| firstDue | M | ja | 12 | 1 | nein |
| threeDays | M | ja | 13 | 0 | nein |
| sevenDays | M | ja | 14 | 0 | nein |
| done | M | ja | 15 | 0 | nein |
| extended | E | ja | 15 | 0 | nein |
| lower | C | ja | 18 | 0 | nein |
| assisted | C | ja | 18 | 0 | nein |
| pause21 | C | ja | 18 | 4 | nein |
| pause22 | C | ja | 18 | 4 | ja |
| support | RS | ja | 20 | 4 | nein |

Alle 28 Datensätze sind in ihrer jeweiligen Bauart auf `e0ada47`, `c693264` und `cfd3a78` identisch. [Argus-Messwerte](argus.json) Verglichen wurden auch die Zeitpunkte und Belege für Erreichen und Bestätigung, offene Ziele, gespeicherte Antworten, Wertungen und Verlauf, Wiederholungsstufen, Fälligkeitsdaten, Fokus, acht Tagesaufgaben, sechs Blattaufgaben und die angepasste Runde. Der Aufruf der Fachansicht ließ die untersuchten Daten unverändert.

| SHA-256 der serialisierten 14 Datensätze | Vorher und nachher |
|---|---|
| Normaler Build | `98350f9a685c0258a4607f6fe68cd70a2bb36101d0cbe0bfd737f87dd167b1bc` |
| Testbauart | `7ba844f4e1787cd1d73aee7d354b16935a4a7af7d683f71873d6153296bd4acc` |

Die Werte belegen diese synthetischen Abläufe. Weder der ursprüngliche Einzelfall eines Kindes noch eine allgemeine Fehlerquote lassen sich daraus ableiten.
