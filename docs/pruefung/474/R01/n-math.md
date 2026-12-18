# #474 · U01 · Nacharbeit zu R01 · Befunde 2 und 3

18.12.2026 · PI 03 › BQ-PI03-E03 › F-018-US03 · Ziel unverändert · Codex-Fachentwickler /root/codex_457. Basis #479 fefc1bd91a9e16e0b349851e5d2b5b6c13454237 auf #475. [Rückgabe Atlas1-D](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835031902) und K01. ATLAS-EL R03 6b321cd. AGENTS, Textleitlinie und Register R02 236c22d5. Elterntexte R02 und R07.13 8accfbb7, fachliche Zuordnung R06.

## Auswahl für die Elternhilfe

**S01 R01.** Für eine Tageszeit braucht die Familie einen Hinweis aus der Geschichte. Uhrzeit und Aufwachen allein unterscheiden 6:50 AM und 6:50 PM nicht. Die Frage zur Tageszeit bleibt dort aus. Beobachtbares Verständnis bei einer passenden Aufgabe ist, dass das Kind den Tageshinweis nennt und die passende Uhrzeit samt Minuten auswählt.

**S02 R01.** Für jede Zerlegung die Summe prüfen, bei Mia zusätzlich die bereits gezeigte Zerlegung ausschließen. Nur der gespeicherte Satz mit allen vier Originaloptionen und richtigem Lösungsindex wird akzeptiert. Eine Fremdoption derselben Form genügt nicht.

| Aufgabe | Ausgang | Richtige Alternative | Übrige neue Summen | Hilfe |
|---|---|---|---|---|
| 1.000 km | 500 + 500 | 650 + 350 | 900 und 1.100 | 16.1 |
| 600 km | 200 + 200 + 200 | 350 + 150 + 100 | 900 und 800 | 16.1 |
| 900 km | 300 + 300 + 300 | 450 + 250 + 200 | 1.000 und 1.100 | 16.1 |
| 905 | 500 + 400 + 5 | 600 + 300 + 5 | 950, 805 und 1.005 | 16.1 |

**S11 R02.** Der vorhandene Absatz 16.1 fragt nach der Summe. Neuheit und Teilezahl allein lassen alle neuen Alternativen übrig. Damit ist 16.2 in den überprüften Generatoren ohne positiven Fall. Die HTML-Aufgabe C01 bleibt ausgeschlossen. Die deutsche Frage für die zugelassenen Aufgaben wurde unverändert weiterverwendet.

## Geprüfter Bereich

- Alle drei Formen aus anotherWayQ in src/module/zahlenfragen.mjs. Alle sechs Zeilen von STK_MC in src/module/aufgabenbanken.mjs. Die Gegenrechnung bleibt 21.1, die Kapazität 15.2, Zehnerwahl 13.2, Zerlegung 905 jetzt 16.1 und Schlusskontrolle 22.5. Bei 22.4 fehlt im Original der Bezug auf Aufkleber. Alle Optionen tragen eine Beschriftung. Die Zuordnung und die nachträglich auf Zählen eingeengte deutsche Frage entfallen. Kein positiver Originalfall für 22.4 in dieser Bank.
- Alle zwölf AMPM-Einträge aus src/module/zahlenfragen.mjs. Acht mit Tageshinweis zugelassen. Frühstück, Abendessen gemäß R02-Gegenprobe, Sonnenaufgang, Nachmittag, Mittagspause, Nacht, Morgenversammlung und ausdrücklicher Abend. Mahlzeiten sind hier im üblichen Sinn der Lernaufgabe verstanden. Ohne Tageshinweis entfallen Aufwachen, Zubettgehen, Schulbeginn und Abfahrt des Schulbusses. Die Einordnung einer täglichen Gewohnheit würde eine nicht belegte Annahme erfordern.
- Keine Änderung der R02-Absätze oder der Aufgaben. Bei ausgeschlossener Form liefern die isolierten Funktionen einen leeren Schlüssel und keinen deutschen Aufgabentext. Die aufrufende Hilfe entscheidet über weitere geeignete Beispiele oder allgemeine Hilfe.

## Isolierte Eigenprobe

Node, appSandbox im Modus live mit ausschließlich synthetischen lokalen Daten. Ausgangsmenge aus WORLDS[world].build mit Seed 474, je Quest 200 Aufrufe, höchstens 100 Beispiele je gruppierter Promptform. Die beiden neuen Funktionen als isolierte Deklarationen geladen. Jede der 21 Originalformen in allen 24 Optionenreihenfolgen mit mitgeführtem Lösungsindex geprüft. 16 positive Formen mit 384 richtigen Zuordnungen und unverändertem deutschem Aufgabenwortlaut. Fünf negative Formen mit 120 korrekten Auslassungen. Je positivem Durchlauf Fremdoption, falscher Lösungsindex, veränderte Frage und zusätzliches Bild geprüft. Alle 1.536 Mutationen abgewiesen. Die weiteren 8.469 Datensätze außerhalb der 21 Formen lieferten denselben Schlüssel wie die bisherige Funktion. Reihenfolgen sind keine neuen Aufgaben-IDs. Keine Aussage über alle möglichen Generatorwerte, tatsächliche Familien, Geräte, Integration, Darstellung oder den separaten Befund 1. Abnahme durch Atlas1-D bleibt offen.
