# Nova · Sichtprüfung BQ:477:U01:K01:UX:01

**Die Trennung funktioniert. Bei 320 px und 150 % Schrift bleiben die Zahlköpfe in 04.1 schwer lesbar.** Der Befund besteht bereits in #479. Der gemeinsame Stand 594d8b75 zeigt ihn unverändert. [Bild mit R07.25](04.1-Bestand.png) · [Getrennte CSS-Gegenprobe](css-probe/Befund.md)

## Was Eltern sehen

| Prüfung in der geöffneten Mathematikansicht | Befund im gemeinsamen Stand |
|---|---|
| 0, 1, 2 und 3 offen | In 352/352 Ansichten enthält der Übungsstand höchstens die Anzahl der Wiederholungen. Bei null entfällt die Zeile. Abstand zur folgenden Rubrik durchgehend 18 px. Der Karteninhalt außerhalb der Hilfe entspricht nach Normalisierung 282e0082. |
| [Eine Aufgabe](D1-390-de-light-100.png) und [drei offen](D3-1280-en-dark-100.png) | 128 Ansichten zeigen ein Beispiel, 96 zeigen zwei. Bei dreien bleiben die beiden jüngsten. Aufgabe, Optionen, erste Antwort, Elternfrage und Lösung sind erkennbar. Keine Beispiele außerhalb der Hilfe. Das HTML der Hilfe entspricht 4421d18c in 352/352 Fällen. |
| [Uhr](C1-390-de-dark-100.png) | Kurzer Zeiger zwischen 6 und 7, langer auf der 6. Die erste Antwort 6:25, der Schritt um fünf Minuten und 6:30 als Lösung sind ablesbar. Die Zeigerspitze liegt nahe an der 6. |
| [Allgemeine Hilfe](X1-390-en-dark-100.png) | 128 Ansichten. Ohne passenden Bezug oder bei unklarer Blattherkunft ist der sichtbare Hilfetext derselbe wie bei null offenen Aufgaben. Keine zugeschriebene Antwort. Die bisherigen drei Blöcke bleiben, der Quellenfuß aus 282e0082 entfällt wie in #479. Auch ohne Namen ist die Anrede lesbar. |
| Status und Größen | „In Entwicklung“ und „In development“ bleiben in 352/352 Fällen geöffnet und geschlossen einzeilig sichtbar, 13 bzw. 19,5 px. Kleinster rechnerischer Textkontrast der Hilfe 6,41 zu 1. Keine horizontale Überschreitung der geöffneten Rubriken. Der Umbruch in „beantwortet“ in der deutschen Protokolltabelle bei 320/150 % bleibt wie zuvor in 22 Ansichten. |

**04.1.** Bei 320/150 % in 12 von 352 Ansichten mit Stellenwerttafel als zweitem Beispiel zerfallen 1.000, 100 und 10 auf zwei Zeilen. US zeigt denselben Effekt mit Komma. Die 6 unter 100 lässt sich damit schwer zuordnen. Der Lösungssatz mit 600 bleibt lesbar. Bei 390/150 % passen die Zahlen in der App. Die [Probe](css-probe/04.1-Probe.png) belegt eine mögliche lokale Abhilfe. Keine Änderung übernommen.

**Vorlage und Produkt.** R07.25 und R07.13 stimmen bei 160/160 verglichenen Messungen und Texten überein. Zwei von vier Bilddateien sind bytegleich. Die Unterschiede der übrigen liegen innerhalb der Illustrationen bzw. des unteren Hilfebereichs. Die eingebettete Beispielslogik ist auch in R07.18 und R07.21 gleich. Die Vorlage bietet eine kürzere Anzahlzeile ohne die zweite Protokolltabelle, eine grüne Gesprächsfrage, die Knopfgrafik und „Warum das so ist“. Die App zeigt die direkte Frage fett und die Lösung ausdrücklich entsprechend dem Vorrang von Elterntexte R02. Zwei Beispiele haben 20 statt 14 px Zwischenraum. Die allgemeine Hilfe der Vorlage hat eigene ausführliche Heimbeispiele. Auch dort bricht 04.1 bei 320 und 390 px mit 150 % Schrift um. Nur in der Vorlage bei 320/150 % DE überschreiten die Details den Rand um 13 px. Der blaue Fokusrahmen hängt vom Eingabeweg ab.

## Grundlage und Grenzen

Nova für Atlas1-BQ · PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B. Übernahme 18.12.2026 10:30:25 UTC. Messreihen 10:35:05 bis 10:38:26 UTC. Zuvor Z01-Sichtvergleich, keine Produktbearbeitung. [K01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7837709221), Regelpaket 21/21, Start 1–4 und §3, ATLAS-EL R03 und Rulebook 1.4 bei 6b321cdf, Rollen R01 bei 34546a6c, BQ-AGENTS, Register R02 und Textleitlinie bei 236c22d5. R06 und Elterntexte R02 bei 8accfbb7. Abnahme Atlas1-D gilt nur für 4421d18c.

BQ-S01 R01 wurde an der belegten ersten Wahl 8.150 und der letzten Ziffer geprüft, BQ-S02 R01 an 8.149, 600 in 4.605 und der Uhrzeit. Für BQ-S11 R02 ist die Frage „Welche Ziffer steht ganz rechts?“ unmittelbar aus den sichtbaren Zahlen beantwortbar. Bei 04.1 erschwert die Tabelle den nächsten Schritt. Die gesonderte Aufgabe 4.052 + 100 mit Lösung 4.152 hat keine eigene Transferfrage. Keine fachliche Gesamtabnahme, keine Beurteilung anderer Profile, Geräte, Familien oder der Berechtigungen.

Die Zahlen sind lokale synthetische Messfälle in Chromium. Je App-Stand elf Fälle und 32 Darstellungsvarianten, je Vorlage fünf vorhandene Beispielszenarien in denselben Varianten. Sichtkontrolle an ausgewählten Originalausschnitten. Schriftvergrößerung auf HTML-Elementen, kein Browserzoom. Die SVG-Instrumente blieben unskaliert. Kontrastschätzung aus berechneten Text- und Hintergrundfarben, ohne SVG. Ein Vorlauf zeigte, dass eine Höhenmessung an verdeckten Kindelementen den geschlossenen Zustand nicht sicher belegt. Der ausgewertete Lauf prüft das geschlossene Element, seinen sichtbaren Kopf, den Status und die Wiederöffnung. [Reproduktion](Pruefung.md)
