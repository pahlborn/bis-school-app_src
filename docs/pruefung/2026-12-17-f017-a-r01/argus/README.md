[BQ:BQ-F017-A:RA:RA_AGREED:V3]

## Argus · unabhängige Prüfung · 17.12.2026

**PASS_WITH_NOTES** für den F01-Produktdiff und die unten ausgewiesenen Nachweise zu #467, BQ-PI03-E02, Ziel R01 unverändert, US01 R02 und US02 R01. Nur Archivspur. Es besteht keine Freigabe für Merge oder Auslieferung.

| Lokale Prüfung | Basiscommit | SHA-256 von index.html |
|---|---|---|
| A2 | 793b95c5291056023b617595c33992253082731e | 53c794e534b22ff17dc07ac03e78c24d2abf87e236833755c59d06162960a4f0 |
| I2 | 0424d0ea4ae18db1bcba8e50ac3ef53762384f34 | 42ac90cb1d5c4a206c173f48de9a032d8845b305f79042effcd5fd8c42386696 |
| A3 | 793b95c5291056023b617595c33992253082731e | 800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29 |
| I3 | 0424d0ea4ae18db1bcba8e50ac3ef53762384f34 | 16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6 |

A3 entspricht dem geprüften Produktcommit `f89a64c42df6d78e5737adc58d6e224df02268d5` einschließlich elf Testdateien. I2/I3 sind separate lokale Integrationen mit #462. Referenz R07.10 vom Commit 9d7c28d8, SHA-256 fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b. ATLAS-EL R03 und Regelwerk 1.4 über geprüfte Volltexte.

### Befunde und Gegenproben

- **A01 · MAJOR, bestätigt und behoben.** Bei lokalem Lernstand und alleiniger Schulfreigabe fehlte der Anzeigeschutz in der Fachübersicht und im direkten Fachweg. Die GUI erteilt regulär immer eine Lernfreigabe. Das Bereichsmodell kennt auch die Schulfreigabe allein (src/module/bereiche.mjs, Abschnitte 6–9 und 124 ff.). Beide Ausgangsstände zeigten 6 Fehler bei 42 Prüfungen. A2, I2, A3 und I3 bestehen jeweils 42/42 mit synthetischen Konten, einschließlich widerrufener, abgelaufener und fehlender Freigabe, unbekanntem Kind und Direktaufrufen. Die gesonderte Probe mit einer Kindmeldung fand in A2 noch den Hinweis samt Fachlink trotz fehlender Lernfreigabe. Die einzige Änderung in A3/I3 ist die Unterdrückung dieses Hinweises. Die 7 Wege der Zusatzprobe sind danach je Stand grün. Die Zusatzprobe zählt einzelne verletzte Bedingungen, darunter zwei in der Ausgangsübersicht.
- **A02 · NOTE, bestätigt.** R07.10 zeigt in English ein umrandetes M und drei Striche. Der Hauptstandard E-W1 gilt für opinion, sentences und examples gemeinsam (src/module/standardkatalog.mjs, Zeile 14). Mit E-W1=M und weniger als sechs gewerteten Einträgen je Thema sind drei umrandete M und ein Strich korrekt. Der echte Katalog geht vor. Die angezeigten vier Freigaben stimmen.
- **A03 · NOTE, geprüft.** Zehn offene Maths-Quests mit RS bei 320, 390 und 820 px und 24 px Grundschrift zeigen in den gemessenen Karten und Einzelmarkierungen keinen horizontalen Überlauf. Die Messung belegt keinen Test an einem physischen Gerät.

### Prüfmatrix im unabhängigen Umfang

| Kriterien | Urteil | Beleg |
|---|---|---|
| US01 Z01/S01 | passed | Fünf Werte 5/10, 3/3, 4/4, 1/1 und 0/2. Kein Marker bei null. Fachreihenfolge und Zusatzwege erhalten. Gemeinsame Zählung und Filter für Studios, Sperre und Archiv quellgleich. |
| US01 Z02/S02 | passed | 2/3 ohne Schule bleibt ohne Einstufung. Bei Schulwert C ergeben 5/5 eine Kontur C, 5/6 ein eigenes M, 4/6 ein eigenes C. E-W1 siehe A02. Die 21-Tage-Grenze bleibt bestehen. An Tag 21 fehlt der Mond, an Tag 22 erscheint er. |
| US01 Z03/S03 · US02 Z03/S03 | passed | In allen elf Zuständen gleiche Markierungen und Herkunft in Übersicht und Themenliste, Öffnung vor Ort und Abgleich nach Rückkehr. Geprüft mit eigenen Assertions auf den gemeinsamen synthetischen Eingangsdaten. |
| US01 Z04/S04 | passed im Quellenvergleich | FAQ und Handbuch DE/US unterscheiden sechs gewertete Einträge von sechs beantworteten Fragen und erklären den Strich trotz erster Übungen. Sprachabnahme bei LEXA. |
| US02 Z01/S01 · Z02/S02 | passed im Produktdiff und für die Öffnung | Ein natives summary mit Markierung, Name und Pfeil. Die Karte folgt direkt unter der Zeile. Tastatur, Fokus, Ausschnitt und visuelle Maßprüfung in der Breite liegen bei Sentinel und Nova. |

Die separaten Quellenproben prüfen je 30 geschützte Funktionen ohne die Inversen der historischen Tests. Von den erfassbaren bestehenden Funktionsdeklarationen änderten sich jeweils sieben in der Präsentation und Navigation. Lernlogik, 21-Tage-Regel, Rechtefunktionen, Freischaltung, Hilfekarteninhalt und Datenpfade bleiben im Diff unverändert. Kein Eingriff in src, styleguide oder werkzeug. Die angepassten historischen Prüfungen folgen dem neuen Themenkopf, den geänderten Legenden und dem Pfeil. Der Quellschutz bleibt an exakte Hashes gebunden. Geprüfte Testdateien siehe teststand.sha256. Zusätzlich gesichtete Atlas-Protokolle zeigen den roten A2-Test zu Kindmeldungen, die drei grünen F-017-Prüfungen im A3-Lauf und 34 bestandene Prüfungen im I3-Lauf. Diese Protokolle zählen getrennt von den hier dokumentierten eigenen Läufen.

### Nachvollziehen und Grenzen

Die Konsolenproben laufen aus dem jeweiligen App-Stamm mit Node 22, Playwright und Chromium über `sh /pfad/zur/...-probe.sh`. Für die Quellenprobe `F017_BASE` auf den jeweiligen Basiscommit setzen. Für die Referenzprobe `F017_FIXTURE` auf die gemeinsame f017-fixture.mjs setzen (SHA-256 4cf8ed38d2c673e5cd1f1e883236a1c780e493282498b1b262ad1d382326ceb0). Die Herkunftsprobe gibt Messdaten zur Auswertung aus. Der Stern in der Klassenspalte kennzeichnet die Schule. In den Kandidaten enthält die Textspalte zusätzlich das sichtbare Kürzel.

Alle Browserdaten sind synthetisch und lokal. Die Prüfung umfasst die Fachwege und die zugehörigen Freigaben. In der A2-Zusatzprobe war bei bestehendem Lernzugriff eine lokal gespeicherte Kindmeldung sichtbar. Der Umgang mit solchen Meldungen bei bestehendem Lernzugriff gehört nicht zu F01 und sollte wegen der Einordnung von topic_requested in kind:privat getrennt geprüft werden. Keine Bewertung der gesamten Veröffentlichungskette, keine Prüfung einer echten Instanz und keine Entscheidung für Peter. Die vollständige Suite, der Build und die PR-CI bleiben getrennte Nachweise von Atlas1-BQ. Keine offene Produktentscheidung im geprüften Umfang. Rückgabe an Atlas1-BQ zur Weitergabe an Atlas0-BQ. Bei geänderten Ständen die Unterschiede erneut prüfen.
