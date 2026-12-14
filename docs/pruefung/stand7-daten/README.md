# Stand 7 · Was zählt die Quest-Karte?

14.12.2026 · Atlas0-BQ · Vorprüfung zu [Paket C](https://github.com/pahlborn/bis-school-app_src/blob/d1a26c3ee673c5eb83bc9153e694c27d4b546b6c/docs/styleguide/stand-7/UMSETZUNG.md) · Keine Änderung der App.

## Befund

Bei einer einzigen beantworteten Aufgabe kann die Elternansicht bis zu drei Aufgaben melden. [assessQuest](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L4469-L4484) zählt jede Protokollzeile mit der Versuchsnummer 1. Nach einer ersten falschen Antwort können auch ein Beispiel und die Lösung dieselbe Nummer tragen. Das kann neben der Anzahl auch den angezeigten Belegumfang und die Tendenz beeinflussen. Die ursprünglichen „13 Aufgaben“ aus dem Bildschirmfoto lassen sich ohne das zugehörige Protokoll nicht nachträglich korrigieren.

Die [Berechnung des Übungsstands](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L2256-L2270) verwendet einen eigenen Datenbestand. In jeder Probe entstand dort genau ein Eintrag. Der [Lernverlauf](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L2615) unterscheidet bereits Hilfsereignisse von Antworten. Diese Unterscheidung ist auch für die Detailtabelle geeignet.

## 13 Klickfolgen

Jeweils eine synthetische Rundungsaufgabe in einem neuen Browserkontext. Die bisherige Anzahl entspricht dem Wert vor der Darstellung. Bei null blendet die Karte die Anzahl aus. Die letzte Spalte zählt nur Einträge im Fenster für Klassenniveau.

| Ablauf | Bisherige Anzahl | Aufgaben mit eigener Antwort | Klassenniveau |
|---|---:|---:|---:|
| Direkt richtig | 1 | 1 | 1 |
| Falsch, dann richtig | 1 | 1 | 1 |
| Tipp, richtig | 1 | 1 | 0 |
| Tipp, Beispiel, richtig | 1 | 1 | 0 |
| Tipp, Lösung vor eigener Antwort | 0 | 0 | 0 |
| Falsch, Lösung gewählt | 2 | 1 | 1 |
| Falsch, Beispiel, richtig | 2 | 1 | 1 |
| Falsch, Beispiel, Lösung gewählt | 3 | 1 | 1 |
| Tipp, Beispiel, Lösung vor eigener Antwort | 0 | 0 | 0 |
| Zweimal falsch, Lösung automatisch | 1 | 1 | 1 |
| Tipp, falsch, Lösung automatisch | 2 | 1 | 0 |
| Zwei Antwortoptionen, falsch, Lösung automatisch | 2 | 1 | 1 |
| Unterstützungsstufe, Tipp, richtig, kein Beispiel angeboten | 1 | 1 | 0 |

Fünf dieser gezielt ausgewählten Abläufe zeigen die Überzählung. Daraus ergibt sich keine Fehlerquote für reale Kinder. Der gleiche Ablauf mit Tipp und richtiger Antwort kann mit oder ohne verfügbares Beispiel vorkommen. Eine fehlende Zeile für den Aufruf belegt nicht, dass die Schaltfläche angeboten wurde.

## Vorschlag für die Elternansicht

| Deutsch | US-Englisch | Datenregel |
|---|---|---|
| Aufgaben beantwortet | Questions answered | Erste Antwort pro Bearbeitung. Zeilen mit hintShown, exampleShown oder solutionShown ausschließen. Wiederholungen derselben Aufgabe nicht pauschal über qid zusammenfassen |
| Beim ersten Versuch richtig | Correct on the first try | Richtige erste Antworten im jeweils bezeichneten Ausschnitt. Bei der Einstufung bleiben Zähler und Nenner aus yearLevelEv zusammen |
| Tipp aufgerufen | Hint requested | Nur hintShown. Der automatische Tipp nach einem Fehler zählt nicht |
| Beispiel aufgerufen | Example requested | Nur exampleShown. Auch dann zählen, wenn die nächste Antwort falsch war |
| Lösung angezeigt | Answer shown | solutionShown umfasst bewusst aufgerufene und automatisch angezeigte Lösungen |

**Kurzer Erklärungstext** · „Big Quest zeigt die Lösung manchmal automatisch an, etwa nach zwei falschen Antworten.“
**US-Englisch** · “Big Quest sometimes shows the answer automatically, for example after two incorrect answers.”

Für die bestehende Datenlage „Keine Angabe“ verwenden, wenn das Angebot einer Hilfe unbekannt ist. „Nicht angeboten“ und „0×“ nur bei belegtem Angebotsstatus. Die bisherige Zahl „mit Hilfe“ umfasst auch richtige zweite Versuche ohne angeforderten Tipp. Das Protokoll enthält höchstens 200 Einträge über alle Themen, das Klassenniveau höchstens 20 passende Einträge pro Quest. Keine lebenslange Gesamtzahl oder identische Zeiträume behaupten. Bei ausschließlich angezeigten Lösungen die Aktivität getrennt von eigenen Antworten zeigen.

## Reproduktion und Grenzen

[Browserprobe](probe.mjs) mit Node 24, Playwright 1.56.1 und Chromium 141. Vom Repository-Stamm mit vorhandenem Playwright ausführen. Bei Bedarf CHROMIUM_PATH setzen.

```sh
node docs/pruefung/stand7-daten/probe.mjs
BQ_BAUART=test node docs/pruefung/stand7-daten/probe.mjs
node --test tests/showme.test.mjs tests/beispiele.test.mjs
```

Die Probe ergänzt nur im lokalen Testserver einen lesenden Zugang. Sie protokolliert die bisherige Zählung und prüft die Trennung von Antwort und Hilfe. R bedeutet richtig, F und X sind unterschiedliche falsche Antworten, T steht für Tipp, B für Beispiel und L für Lösung. Die Zahl davor ist die Versuchsnummer. Die Spalte simulated enthält eine gesonderte Kontrollrechnung mit elf richtigen früheren Antworten und dem beobachteten Eintrag. Sie stellt keine reale Einstufung dar.

Identische Ergebnistabellen auf main bf8c8fd und #434 5bc470f sowie in der Testbauart auf 5bc470f. Dort bestanden zusätzlich 11 bestehende Tests. Nur lokale synthetische Multiple-Choice-Aufgaben. Vor Übernahme Übungsblätter, Eingabefelder, Sortieraufgaben, abgeschnittene Protokolle und Altdaten ergänzend prüfen. Für die spätere Abnahme die sichtbare Anzahl direkt gegen die tatsächlichen Erstantworten prüfen. Weder Bewertungslogik noch 21-Tage-Regel oder Speicherformat ändern.
