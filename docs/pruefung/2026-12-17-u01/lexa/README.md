# LEXA · U01 · DE und US-Englisch · 17.12.2026

[Auftrag #477 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941) · [Prüfschritte](Probe.md). Atlas1-BQ erhielt die Startmeldung vor der Bearbeitung. Gelesen und abgeglichen wurden die vier Startregeln und § 3, [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), Rollenprofil edit-with-lexa, Projektanweisung, Textleitlinie und [Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md). 33 bereitgestellte Dateien mit SHA-256 abgeglichen. Die Nachweise trennen Text, Bedienung und fachliche Berechnung gemäß #459 R03.

## Vorprüfung

- [Freigaben aus #460, R07.18](https://github.com/pahlborn/bis-school-app_src/blob/c2d577a86f2345dd77ba160c9c74b225e8f70dc2/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.18.html) · SHA-256 `c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23`. Die dynamische Vorlage für Karte 2 liegt im eingebetteten Dokument. Für Karte 4 wurden beide Rollen und Sprachen mit geöffnetem Tipp gelesen.
- [TEST 0.166.12-beta](https://github.com/big-quest-test/big-quest-test.github.io/commit/1adb86cd1eae86ce828c9f7cd346d203dda8bee1) · gelieferte Datei `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35` statisch geprüft. „Zuletzt geprüft“ und „Last checked“ stehen etwa in Zeilen 26004, 26017 und 27724. Die Einstellung in Zeile 25435 verweist auf die Elternübersicht. Kein eigener TEST-Aufruf.
- [#475](https://github.com/pahlborn/bis-school-app_src/commit/3967a661cf022ccc6b5e02f78a620fac4f1bfd63) enthält bereits #469 und #462 mit N01. [Vorlage und App](Vorher.jsonl), [Status](Status-vorher.txt), [Modultests](Karte1-vorher.txt). Chromium 141, synthetische Daten, Standardlauf 820 × 1200 px. Für den direkten Vergleich wurde aus einer ersten 5/6-Probe der passende 11/12-Fall mit zusätzlichen deutschen Aufgaben aufgebaut. Die ersten Platzhalter für die Kontozustände wurden anhand des Codes durch die tatsächlich eingesetzten Werte ersetzt. Nur diese Wiederholung ist ausgewertet.

| Kapitel und Ziel | Befund vor U01 und erforderlicher Abgleich |
|---|---|
| F-014-US01 R04 | Bisher „Last checked at 14:25“ auch während der Aktualisierung. R07.18 Zeile 3400 verlangt „Last synced at 2:25 PM“, „Syncing data…“, „Sync failed“. DE mit „Uhr“. Hilfe und Handbuch müssen den letzten Erfolg der Sitzung von der Übungszeit unterscheiden. Grund bei Fehler erhalten. |
| #457 R06.1-F01 | Zwei geübte sichere Themen unter einem Stern, 7-Tage-Bezug, Datum, Titelbedingungen und höchste Stufe bereits vorhanden. 18 von 18 Modultests bestanden. Siehe T-Hinweise. |
| F-017 und F-018-US01 | Die technische I01-Abnahme und die bereits vorhandenen Zeiten samt Quellen bleiben Ausgangspunkt. Früherer Erfolg neben aktuellem C ist eine eigene redaktionelle Frage. |
| F-018-US02 F01 | „Correct“ und „Incorrect“ bzw. „Richtig“ und „Falsch“ werden erst durch die Überschrift eingegrenzt. In R07.18 nennen beide Zeilen den Erstversuch. Die Erklärung zur automatischen Lösung nach einer falschen Antwort fehlt bislang. Die echten Aufgabentexte und die Trennung von unbekannter Hilfe, fehlendem Protokoll und leeren Themen sind bereits vorhanden. |
| F-015 F01 | Sieben freiwillige Wortbewertungen, sechs jüngste von „happy“ bis „kind“ mit eindeutigen Daumen. Schutz des Wortlauts und der Reihenfolge. Die Abstände sind Gegenstand der Sichtprüfung. |
| F-016 R04, R05, F01 | Elternhinweis ohne Ziel oder Entwicklungsstatus, kein Kinderzugang bei der Tagesfrage. Die alte Einstellung erwähnt nur die Übersicht. R07.18 Zeilen 3514–3521 liefern beide Kurzfassungen. Der deutsche Langtext steht in den Zeilen 1486 und 3295. Dort fehlt die US-Fassung. Geliefert wurden eine sinngleiche Übertragung, die Elternansprache ohne Namen und die Bezeichnung für beide Rollen. R05 streicht den direkten Hilfelink auf der Elternkarte. |

## Registeranwendung von LEXA

Für U01 gilt Register R02 bei 236c22d5. LEXA hat die folgenden Profile im Volltext gelesen und die Gegenproben redaktionell beurteilt. Die Kommentare sind keine unabhängige Abnahme.

| Adressat und Zweck | Profil, Entscheidung und Gegenprobe |
|---|---|
| Eltern, Bedienung und Status in PI 08 und PI 03 | Basisrolle und Textleitlinie. Zeitformat, Sitzungsbezug, Fehlergrund und unbekannte Werte getrennt prüfen. Aus Hilfeklicks folgt keine Aussage über Können oder Eigeninitiative. Die englischen oder deutschen Schaltflächen bleiben auch bei Sprachwechsel erkennbar. |
| Kind, allgemeiner Gesprächsimpuls zur englischen Tagesfrage | BQ-S01 R01. Eine eigene Frage oder Vermutung finden und einen Weg zum Prüfen überlegen. „Was möchtest du herausfinden?“ lässt den Einstieg offen. Erst der aufklappbare Tipp regt Ausprobieren oder Nachschlagen an. Ein mögliches Zeichen wäre, dass das Kind eine Veränderung am Papier beschreibt oder eine neue Frage stellt. Für ein Gedankenspiel bleibt eine eigene Idee möglich. |
| Eltern, Gespräch eröffnen und bei Bedarf vertiefen | BQ-S01 R01 und BQ-S11 R02. „Was fällt dir dazu ein?“ und „What comes to mind?“ funktionieren unmittelbar. Die Eltern hören erst zu und greifen eine Idee auf. Im Langtext zeigt der Vergleich mit trockenem und angefeuchtetem Altpapier, was Regen an einem Buch ändern kann. Beim Thema Kühe bleibt dies ausdrücklich ein Beispiel zu einer anderen Tagesfrage. Weder Fachwissen noch eine Musterantwort wird verlangt. |

BQ-S02 R01 ist gelesen. Es wurde keine neue Mathematikhilfe erstellt. Die unveränderten Schaltflächentexte sind Bedienhinweise. Keine Prüfung anhand von Originalausgaben aus Ontario oder Oxford. BQ-S03, S04, S10 und S20 sind offen. Keine Prüfung mit Familien, keine Fachfreigabe der 365 Fragen und keine Beurteilung der gesonderten US03 aus #474.

## Bereits vorhandene Befunde zu #457

Die [T-Liste aus #473](https://github.com/pahlborn/bis-school-app_src/blob/d0dc15fe3ad5d6d460127ce910bdd6319c424e28/docs/fehler-backlog.md#L201-L212) wurde mit den Hinweisen aus M01-A02 und den [Sprachbefunden zu #457](https://github.com/pahlborn/bis-school-app_src/blob/3967a661cf022ccc6b5e02f78a620fac4f1bfd63/docs/pruefung/2026-12-16-bq-ui-011/LEXA.md) abgeglichen. Die Stichproben erlauben keine pauschale Schließung.

| Bezug | DE und US |
|---|---|
| T-001 bis T-003 | Symbole gehören zur freigegebenen Karte. Der Balken bei offenem Lernziel ist kein eigenständiger Textfehler. Visuelle Gewichtung und Ausrichtung gehören in den Sichtvergleich. |
| T-004, T-010 | „Rounding Road“ und „Anleitung schreiben“ erscheinen am gleichen Tag unter einer gemeinsamen Überschrift. Die Modultests prüfen ältere tatsächlich geübte M/E-Themen trotz neuerem Einzeltreffer bei C. |
| T-005, T-009 | Ohne Namen ergeben sich „Ihr Kind“ und „Your child“ in Karte 1. Das erklärt den früher gemeldeten technischen Wert bei vorhandenem Profilnamen nicht. Eine Klammer im Namen und der Login sind getrennt zu behandeln. Keine Bereinigung von Profilen und kein neues Urteil über #456 A. |
| T-006, T-007 | Erstbesuch, unbestätigt und unklar ergeben je einen Hinweis ohne fingiertes Datum. Teilweise bekannte Aktivität ist durch „mindestens“ und „at least“ eingeschränkt. Nicht jede zeitliche Überlagerung wurde redaktionell geprüft. |
| T-008 | Modulproben unterscheiden belegbare Prognose und fehlende Grundlage. Die fachliche Gültigkeit eines Wertes belegt noch keine Verständlichkeit in allen Zielkombinationen. |

Der Satzanfang bei mehreren fehlenden Professor-Bedingungen wiederholt sich in beiden Sprachen. Die zusätzliche US-Rückfrage zum Prüfen der Apfelaufgabe hat keine deutsche Entsprechung. Der Rechenweg 12 − 5 + 3 ergibt 10. Das sind frühere Hinweise aus M01-A02. Kein Auftrag zur freien Neufassung.

## Endprüfung am App-Stand d837b838

[Erstlauf und Wiederholung](Erstlauf.txt) dokumentieren die übereinstimmenden Ergebnisse auf 9da248e und d837b838. Es gab in den ausgewerteten Sprachläufen keine Produktfehler.

[Code](https://github.com/pahlborn/bis-school-app_src/commit/d837b838803395cc0a1678465649fa75a6deac1d) · SHA-256 der index.html `0c093c85b40c3c58288cfe1e93374be15524b8da3e088394485f076275176d79`. Die Prüfung verwendet Node 22.24.0, Playwright 1.56.1 und Chromium 141.0.7390.37. [Protokoll der Elternkarten](Nachher.jsonl).

### Elternkopf · F-014-US01

Die Probe mit Testkonto und gestellter Uhr zeigt [zuvor](Info-vorher.txt) „Last checked at 14:25“ und [jetzt](Info-nachher.txt) „Last synced at 2:25 PM“ bzw. „Zuletzt synchronisiert um 14:25 Uhr“. Die Info-Schaltfläche erklärt ausdrücklich, dass das Kind zu einem anderen Zeitpunkt geübt haben kann. Im [Handbuch](Rollen-nachher.jsonl) sind Sitzung, laufender Vorgang und Fehler mit Verweis auf die Meldung erklärt. Die [vier simulierten Zustände](Status-nachher.txt) trennen den noch fehlenden Zeitpunkt von Erfolg, laufendem Abgleich und Teilfehler. Der bisherige Zeitpunkt bleibt beim Fehler klar als letzter Erfolg gekennzeichnet. Die BQ-3001-Hilfe in index.html ab Zeile 8599 nennt Grund, mögliche Verzögerung und den erneuten Versuch. Diese Zeilen wurden im Quelltext geprüft.

### Geöffnete Themen · F-018-US02

Die [Vergleichsprobe](Probe.md) bestätigt beide Sprachen. In Time & Numbers stimmen die ersten sieben Tabellenzeilen einschließlich der Zahlen 11 und 1 sowie die Erklärung mit R07.18 überein. Unter „Hilfen in diesem Thema“ erscheinen je nach tatsächlicher Aufgabe folgende Schaltflächentexte.

| Eintrag | Time & Numbers | Anleitung schreiben |
|---|---|---|
| Hint requested / Tipp aufgerufen · 1× | Show me how | Zeig mir, wie |
| Worked example requested / Beispiel aufgerufen · 1× | Show me an example | Zeig mir ein Beispiel |
| Answer shown / Lösung angezeigt · 2× | Show me the answer | Zeig mir die Lösung |

Die letzte Zeile ist keine Behauptung über einen bewussten Klick. Die Erklärung nennt die automatische Anzeige nach einer falschen Antwort. Automatische Tipps zählen nicht mit. „Unknown“ und „Keine Angabe“ stehen im Fall 5/6 dreimal ohne erfundene Null. Das vollständig fehlende Einzelprotokoll bleibt als fehlend beschrieben. Ohne Übungsergebnisse entfällt der Detailblock. Der ergänzende Abschnitt über protokollierte Aufgaben und Tage bleibt von der Einstufung getrennt.

Die reduzierte Probe ohne aktives Lernziel hat bewusst nur „Practice details“ bzw. „Details zum Übungsstand“. Der Vergleich prüft hier die Tabellen und die Erklärung. Die Fußzeile in index.html Zeile 5504 verwendet wie R07.18 Zeile 2883 „View tasks“ / „Aufgaben ansehen“ und „Practice sheet“ / „Übungsblatt“. Bei Lehrkräften entfällt der zweite Eintrag. Diese Zuordnung folgt aus der Quellprüfung. Funktions- und Rechteproben am Rückweg gehören zum separaten Testnachweis.

### Bewertete Inhalte · F-015

Gerenderte Überschrift, Hinweis sowie Reihenfolge und Daumen der sechs jüngsten von sieben Bewertungen sind je Sprache vor und nach der Anpassung identisch. R07.18 zeigt bei der Musterliste die deutsche Beschriftung. Die US-Fassung wurde auf Erhalt gegenüber #475 geprüft. Keine Aussage über die visuelle Geometrie aus diesem Wortlautvergleich.

### Lerngespräch · F-016

[Vorher](Rollen-vorher.jsonl) konnte ohne Vorname sogar „ein Gespräch mit ,“ erscheinen. [Danach](Rollen-nachher.jsonl) beziehen die Extras beide Rollen ein. Zwölf Karten ergeben nach der Anpassung an Datum und Namen den Wortlaut der Freigabe. Die 365 Einträge blieben unverändert, SHA-256 `a1776e0f4b33cff612d91aa39ff8f12ded299f2fbf0cd7c6feff0f1476440505`.

| Kalendertag 2026 | Englischer Originalimpuls in beiden Rollen | Gegenprobe im Elterntext |
|---|---|---|
| 1 | Explain why we do not leave a book in the rain. | Mias Neugier |
| 19 | Explain what you would do if you were an animal for a day. | Ihr Kind / your child |
| 331 | Explain why cows eat grass and make milk. | Max’ Neugier |

Die Kinderkarte enthält den Kompass und den zunächst geschlossenen Tipp. Auf der Elternkarte folgt der Gesprächseinstieg ohne Hilfelink. Die vier Absätze in Hilfe und Handbuch sind in jeder Sprache identisch. Deutsch entspricht dem Wortlaut der Vorlage. US-Englisch erhält Neugier, eigenständige Fragen, das Beispiel mit Altpapier und die Freiwilligkeit ohne Bewertung oder Sterne. „Open in the manual“ schließt an „User manual“ in der App an. Nach Browser-Zurück erhielt der Link wieder den Fokus.

### Auf einen Blick · #457

Alle [acht Texte](Vorlagen-Karte1.jsonl) ergeben nach Vereinheitlichung von Leerraum den Wortlaut von R07.18. Aktivität mit Ziel und Neuigkeiten, erster Besuch, Pause mit und ohne offenes Ziel in beiden Sprachen. Die acht Ergebniszeilen von #475, 9da248e und d837b838 haben jeweils SHA-256 `64908ae91517a660673e029bfeb9e545ed514f242fcedeb81b26f03d32e5198d`. Diese Prüfung setzt die Daten der Vorlage im Arbeitsspeicher ein. [18 Modultests](Karte1-nachher.txt) mit getrennten Gegenproben bestanden.

### Erhaltene Einstufung, Verlauf und Hilfe · I01

Auf dem [ersten integrierten Prüfstand 9da248e](https://github.com/pahlborn/bis-school-app_src/commit/9da248e84eb7601248e1e7eeaae58a7b2623f71d) mit SHA-256 `4eb6aa8f19a5a3407827830d8fc76d7aed74102c95700ddf33af92ffeece4351` bestanden die 38 I01-Sprachwege im ersten Lauf. Geprüft wurden elf Referenzfälle, Z06-A1 bis A3, gleiches Datum, späteres Üben, unbekanntes Datum, anderer Standard und ein früher Tipp in beiden Sprachen. Zwölf dieser Wege enthalten FAQ und Handbuch einschließlich Linkfokus bei Rückkehr. Die 38 Ergebniszeilen sind bytegleich mit den [Zeilen 2 bis 39 aus I01](https://github.com/pahlborn/bis-school-app_src/blob/3967a661cf022ccc6b5e02f78a620fac4f1bfd63/docs/pruefung/2026-12-17-i01/lexa/Weg.txt#L2-L39). SHA-256 `df98599b190cbae56f4ade936b1351b9db8331877b40da5b5cf15057328161ae`. Z06-A4 mit späterem Üben ist eine Gegenprobe zur Abgrenzung des früheren Standes.

**Getrennter Altbefund.** In den [24 Erfolgsproben](Erfolge.txt) auf d837b838 ist der frühere Erfolg sichtbar und zugänglich oberhalb des Lernverlaufs. Geprüft wurden 320 und 1280 px in Standardschrift sowie 390 px mit Kartenschrift 150 %. „Extending seit 30.11.2026“ und „secure since Nov 29, 2026“ stehen neben einem jüngeren Consolidating (C). „Seit“ bzw. „since“ kann einen bis heute fortdauernden Stand nahelegen. Angegeben ist der früheste gespeicherte Erfolg. Bei fehlendem Datum erscheint kein Datum. Der [Hinweis aus I01](https://github.com/pahlborn/bis-school-app_src/blob/3967a661cf022ccc6b5e02f78a620fac4f1bfd63/docs/pruefung/2026-12-17-i01/lexa/nachlauf/README.md) bleibt zur getrennten Textentscheidung bei Atlas0-BQ.

## Nachtrag am Stand 3bf91a5b

[Vergleich ab d837b838](https://github.com/pahlborn/bis-school-app_src/compare/d837b838803395cc0a1678465649fa75a6deac1d...3bf91a5b9a60051e4ad24611a45b1fd99c2f9345) · [Quellnachweis](Textvergleich.txt). Unter den Produktdateien wurde nur index.html geändert. Die neue Regel bis 300 px verändert horizontale Zellabstände. Die Auswahl des Kindes wird bei Vorschau und Übungsblatt nochmals geprüft. Alle acht Zeichenketten der geänderten Zeilen einschließlich der beiden Vorschauhinweise sind identisch. Der Textvergleich belegt keine erneute Browserprüfung auf 3bf91a5b.

**Ergebnis der redaktionellen Prüfung.** LEXA fand in den geprüften Wortlauten keine neue Abweichung, die eine Änderung der freigegebenen Texte erfordert. Die älteren Hinweise bleiben getrennt. Sichtvergleich, Geräte, vollständige Rechteprüfung, Synchronisationsverfahren und unabhängige Abnahme sind durch diesen Bericht nicht abgedeckt.
