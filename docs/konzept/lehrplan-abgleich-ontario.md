# Abgleich Ontario Grade 3 mit den Mathe-Quests

Stand 09.12.2026 · Grundlage: offizielles Ontario-Extrakt Grade 3 (siehe `lehrplan-quellen.md`) und die Aufgabengeneratoren im Code (`index.html`, `src/module/zahlenfragen.mjs`, `src/module/rundungsfragen.mjs`) · **internes Dokument**

Geprüft wurden 12 Bereiche mit Mathe-Inhalt:
- Mathe: numbers, round, combos, wordprob, detective, times\*, fractions\*, area\*, elapsed\*, mass\*
- Science: units, graphs

\* Diese Quests sind in der Vorschau gesperrt, bis die Eltern sie freischalten.

Bewertung:
- **ja** = Aufgaben treffen das Ziel im Kern.
- **teils** = nur ein Teil des Ziels oder nur Lesen statt Tun.
- **nein** = keine Aufgabe.

## Ergebnis

| | Anzahl |
|---|---|
| ja | 11 |
| teils | 16 |
| nein | 19 |
| **Summe** | **46** |

Ohne die 5 gesperrten Quests sinkt die Abdeckung deutlich, denn Einmaleins, Brüche, Fläche, Umfang und Masse fallen dann weg.

## Ziel für Ziel

| Ziel | Inhalt (Kurzform) | App | Wo in der App |
|---|---|---|---|
| B1.1 | Zahlen bis 1000 lesen, zerlegen | ja | numbers: Stellenwert, erweiterte Schreibweise, fehlende Teile (meist 4-stellig) |
| B1.2 | Zahlen bis 1000 vergleichen, ordnen | ja | numbers (größte und kleinste), detective (> <), 4-stellig |
| B1.3 | Runden auf Zehner und Hunderter | ja | round: Zahlenstrahl mit Mitte, Begründen; zusätzlich Tausender |
| B1.4 | Zählen bis 1000, auch in 50er-, 100er- und 200er-Schritten | teils | numbers: Sprünge auf dem Zahlenstrahl; times: Zählen in 2ern, 5ern, 10ern im kleinen Zahlenraum |
| B1.5 | Stellenwert | ja | numbers: Stellenwerttafel, Null als Platzhalter |
| B1.6 | Faires Teilen, Ergebnisse vergleichen | teils | fractions\*: Hälfte, Drittel, Viertel von n (nur ganzzahlige Anteile) |
| B1.7 | Gleichwertige Brüche (Halbe, Viertel, Achtel) | nein | – |
| B2.1 | Rechengesetze, Mal und Geteilt als Umkehrung, Probe | teils | wordprob: Probe mit der Umkehraufgabe, aber nur bei Plus und Minus |
| B2.2 | Einmaleins 2, 5, 10 und Geteilt-Aufgaben | teils | times\*: Malaufgaben, keine Geteilt-Aufgaben |
| B2.3 | Kopfrechnen und Überschlagen bis 1000 | ja | numbers, combos, round, wordprob: Kopfrechnen, „Ist das sinnvoll?“, Überschlag |
| B2.4 | Schriftliche Verfahren verstehen | teils | wordprob: Subtraktion in zwei Schritten (4-stellig), Probe |
| B2.5 | Plus- und Minus-Sachaufgaben bis 1000 | ja | wordprob, stickers: Ganzes und Teile, zwei Schritte |
| B2.6 | Mal bis 10 × 10, Geteilt bis 100 ÷ 10, Felder | teils | times\*: Punktfelder, gleiche Gruppen; kein Geteilt |
| B2.7 | Mal- und Geteilt-Sachaufgaben | teils | times\*: Gruppen-Sachaufgaben, nur Mal |
| B2.8 | Zähler als wiederholte Addition des Stammbruchs | teils | fractions\*: gefärbte Teile zählen |
| B2.9 | Verhältnisse 1:2, 1:5, 1:10 | nein | – |
| C1.1–C1.3 | Wiederholende Muster erkennen, erzeugen, fortsetzen | nein | – (skipQ ist ein wachsendes Muster, kein wiederholendes) |
| C1.4 | Muster zwischen Zahlen bis 1000 | teils | times\*: Zählfolgen |
| C2.1 | Variablen | teils | combos, wordprob: Platzhalter „?“ |
| C2.2 | Gleichwertige Terme | teils | combos: verschiedene Summen mit gleichem Ergebnis, nur Plus |
| C2.3 | Gleichwertige Beziehungen bis 1000 | ja | combos (278 + ? = 503), detective (> < =) |
| C3.1–C3.2 | Code schreiben und verändern | nein | – |
| D1.1 | Daten nach Merkmalen sortieren (Venn, Carroll) | nein | – |
| D1.2 | Daten erheben | nein | (Science-Quest forces fragt nach dem Versuch, nicht nach dem Erheben) |
| D1.3 | Diagramme mit Quelle, Titel, Beschriftung, Skala | ja | graphs: „Was fehlt?“, Skalen in 2er-, 5er-, 10er-Schritten; nur Lesen, kein Zeichnen |
| D1.4 | Mittelwert und Modus | nein | – („average“ steht nur als Wort in einer Tabelle) |
| D1.5 | Daten analysieren | ja | graphs, detective, units: Balken, Linien, Tabellen, Schlussfolgerung |
| D2.1–D2.2 | Wahrscheinlichkeit, Vorhersagen | nein | – |
| E1.1–E1.3 | 3D-Körper, Zusammensetzen, Kongruenz | nein | – |
| E1.4 | Wegbeschreibungen mit Drehungen | nein | – |
| E2.1 | Umfang | ja | area\*: Umfang berechnen, Fläche oder Umfang? |
| E2.2 | mm, cm, m, km | teils | units: cm und m umrechnen, Lineal; kein mm, kein km |
| E2.3 | Volumen mit nicht standardisierten Einheiten | teils | mass\*: ml und l (Grade-4-Stoff) |
| E2.4 | Masse mit Balkenwaage, nicht standardisiert | teils | mass\*, units: g und kg, Küchenwaage (Grade-4-Stoff) |
| E2.5 | Unterschiedlich große Einheiten | nein | – |
| E2.6 | Uhr analog und digital | ja | numbers: Uhr lesen, Uhr wählen, AM/PM; keine Sekunden |
| E2.7 | Flächen vergleichen durch Abdecken | teils | area\*: Fläche oder Umfang unterscheiden |
| E2.8 | Fläche mit nicht standardisierten Einheiten | nein | – |
| E2.9 | Fläche in cm² und m² | teils | area\*: Kästchen zählen, ohne cm² |
| F1.1 | Wechselgeld | nein | – |

## App-Inhalte über Ontario Grade 3 hinaus (Ontario Grade 4)

| App-Inhalt | Ontario |
|---|---|
| Zahlen und Stellenwert bis 9999, Vergleichen 4-stellig | Grade 4 B1.1, B1.2 (bis 10 000) |
| Runden auf Tausender | Grade 4 B1.3 |
| 4-stellige Subtraktion | Grade 4 B2.4 |
| g ↔ kg, ml ↔ l | Grade 4 E2.1 |
| Zeitspannen (Quest elapsed) | Grade 4 E2.3; Ontario zu Grade 3: „The focus in Grade 3 is on the first question“ (Wie spät ist es?) |
| Fläche über Reihen × Spalten | Grade 4 E2.5 |

Die Zahlen bis 9999 und das Runden auf Tausender stehen in den bekannten Schulstandards (`standardkatalog.mjs`, M-N1 bis M-N3). Die Schule geht im Zahlbereich also selbst über Ontario Grade 3 hinaus, obwohl ihr Guide „up to 1,000“ sagt.

## Ontario-Hilfen, die die App schon nutzt

| App | Ontario |
|---|---|
| Runden mit Zahlenstrahl und Mittelpunkt | B1.3, Key Concepts: „rounded based on the midpoint“ |
| Ganzes-und-Teile-Modell, Zahlenstrahl für fehlende Teile | B2.3: „Number lines … and part-whole models“ |
| Stellenwerttafel, erweiterte Schreibweise, Null als Platzhalter | B1.5, Key Concepts |
| Punktfelder: „erst die Reihen, dann die Punkte in einer Reihe“ | B2.6: das Array als Modell |
| Einmaleins über Zählen in Schritten | B2.2, Note: doubles, halving, skip counting |
| Diagramm braucht Titel, Beschriftung, Skala; Skalen 2, 5, 10 | D1.3, Key Concepts und Note: „scales of 2, 5, and 10“ |
| Überschlag als Probe | B2.3: estimation by rounding |
| Fehler als Lerngelegenheit, Tipp und zweiter Versuch | Strang A: „learning from mistakes is an important part of the learning process“ |

## Ontario-Hilfen, die sich sinnvoll nutzen lassen

1. **Key Concepts als Prüfmaßstab für Tipps und Erklärungen.** Zu jedem Ziel sagt Ontario, was verstanden sein muss. Die Tipps der App lassen sich Ziel für Ziel dagegen prüfen.
2. **Kopfrechenstrategien (B2.3, Note).** Ontario nennt konkrete Wege:
   - 726 + 38 rechnen als 726 + 4 = 730, dann + 34.
   - 839 + 9 rechnen als + 10 − 1.

   Die App erklärt beim Kopfrechnen nur „erst die Hunderter, dann die Zehner“.
3. **Geteilt als fehlender Faktor (B2.1, B2.2).** 16 ÷ 2 lässt sich als ? × 2 = 16 stellen. Das Punktfeld der App reicht dafür schon. Geteilt fehlt bisher ganz.
4. **Runden je nach Situation (B1.3).** Ob auf- oder abgerundet wird, hängt vom Zusammenhang ab, zum Beispiel beim Bezahlen. Die App rundet immer nur nach der Mitte.
5. **Faires Teilen mit Rest (B1.6).** Beispiel: 4 Bänder für 3 Kinder ergibt je 1 und ein Drittel. Das wäre ein natürlicher Einstieg in die Brüche. Die App teilt nur ohne Rest.
6. **Grundlagenaufgaben für Messen nach Ontario-Reihenfolge (E2.3, E2.4, E2.7, E2.8).** Erst vergleichen und mit nicht standardisierten Einheiten messen (Balkenwaage, Abdecken), dann Standardeinheiten. Das passt zur Stufe „Grundlage“ der App.
7. **Musteraufgaben (Sample Tasks).** Zu fast jedem Ziel gibt es Aufgaben zum Anfassen, die als Übungsblatt oder Aufgabe ohne Bildschirm taugen.
8. **Lücken für neue Quests,** gewichtet danach, was Ontario und der Schul-Guide nennen und was auch im Oxford-Buch fehlt:
   - Geld und Wechselgeld (F1.1, im Guide in Euro)
   - wiederholende Muster (C1)
   - Wahrscheinlichkeitssprache (D2.1)
   - Mittelwert und Modus (D1.4)
   - 3D-Körper (E1.1)
   - gleichwertige Brüche (B1.7)
   - einfaches Coding (C3)
9. **Leistungsstufen.** Ontario Level 4 heißt „high degree of effectiveness“, ausdrücklich nicht Stoff einer höheren Klasse. Für Herausforderungsaufgaben spricht das für tieferes Anwenden statt Grade-4-Stoff. Ob die App das so hält, ist hier nicht geprüft.

Texte aus Ontario werden in der App nicht wörtlich übernommen (Urheberrecht, Textleitlinie). Nur die Ideen dienen als Vorlage.
