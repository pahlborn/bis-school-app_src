# BQ-ÜH-001 · U01 · Nacharbeit R01 zu #479

18.12.2026 · Atlas-4-WorkerBQ-Übüngshinweise → Atlas1-D zur erneuten unabhängigen Abnahme. [Entscheidung](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835031902) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835270737) · [K01](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7807383936). Basis #475 3967a661cf022ccc6b5e02f78a620fac4f1bfd63. Vorprüfung fefc1bd91a9e16e0b349851e5d2b5b6c13454237. Produkt und Tests 4dae223d56738864aa02e76ad2cf948c72247e21. Der abschließende Nachweiscommit und die CI-Ergebnisse stehen in #474.

## Soll und Ergebnis

[Matrix](matrix.csv) · [Browseranzeigen](anzeigen.json) · [Sichtvergleich](n-bilder/vergleich.csv) · [Prüfsummen](SHA256SUMS). 24 Quests, 74/74 Fälle DE und US. Dieselben 112 Ausgangsproben und 96 weiteren Aufgaben je Sprache wie zuvor. Jede Zeile enthält die historische Prüfkennung, die neue Auswahl, beide Testnamen und die SHA-256 des sichtbaren Texts in UTF-8. Die alte Bedingung beschreibt den Ursprung. Maßgeblich ist die Spalte „Auswahl R02 jetzt“. In JSON ist selected die geprüfte Sollkennung, visible der ausgelesene Inhalt. Keine neuen IDs durch Umsortierung.

| Befund | Gegenprobe und Ergebnis |
|---|---|
| 08.1 · aktuelle Vormerkung | Nach 89 statt 90 und Lösung vor dem nächsten Versuch entfällt 89. Nach Fehler und Lösung im selben Durchgang bleibt der Fehler sichtbar. Neue Erstantwort und späterer richtiger Erstversuch geprüft. Auch ein falsches Blatt kann neu vormerken. Zuordnung über Blatteintrag, ausschließlich in der lokalen Auswertung. Nach Verdrängung aus den letzten acht Blättern können ältere gültige Beispiele derselben Quest vorsorglich entfallen. Jüngere eigene Antworten und andere Quests bleiben möglich. |
| 16.2 · Summenauswahl | 450 + 450 = 900, 600 + 500 = 1.100, 650 + 350 = 1.000. Alle neu, alle zweiteilig. Bei 600, 900, 1.000 und 905 wird 16.1 verwendet. Die unveränderte Frage trägt die Bedingung „andere“. 16.1 allein prüft nur die Summe. Kein positiver Originalbeleg für 16.2. |
| 22.4 und 02.1 · Kontext | Alle vier Beschriftungen ohne Gegenstand tragen keine Auswahl. Kein Zählen hinzuübersetzt. Kein positiver Originalbeleg für 22.4. Auch Aufwachen, Zubettgehen, Schulbeginn und Bus ohne Zeitanker entfallen. Acht der zwölf Geschichten bleiben, darunter Abendessen gemäß R02. Mahlzeiten und Sonnenaufgang im üblichen Aufgabenkontext, keine Gewissheit über Familienroutinen. Bei fehlendem geeigneten Beispiel allgemeine Hilfe. |

408 unveränderte Anzeigen, vier Wechsel auf 16.1 und vier allgemeine Hilfen (22.4 q und 02.1 q je DE/US). Pro Sprache 206 konkrete Anzeigen mit 110 unterschiedlichen R02-Absätzen. Nur ein positiver Beleg in der Matrix bei 02.1, 12.1, 13.2, 15.2, 22.1–3, 22.5, 38.2, 44.2–3, 45.1, 66.2, 67.2–3, 72.2. Keine Vollerhebung möglicher Generatorwerte. Die Verständnishürden an 01.2, 40.1, 50.1, 59.2 und 74.1 aus der Entscheidung bleiben. Kein neuer Wortlaut. Status „In Entwicklung“ und „In development“ unverändert.

## Register und Arbeitsteilung

PI 03 › BQ-PI03-E03 › F-018-US03 · [#466 F01](https://github.com/pahlborn/bis-school-app_src/issues/466#issuecomment-7804417717) · Eltern, Mathematik und Bestandsabgleich anderer Fachquests DE/US. Ziel unverändert. Eltern und Kind können die eigene Bearbeitung gemeinsam nachvollziehen. ATLAS-EL R03 und Agentarium 6b321cd. AGENTS, Textleitlinie und [Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md) bei 236c22d5. R06 und Gesamtstyleguide R07.13 bei 8accfbb7. Vorrang der [Elterntexte R02](https://github.com/pahlborn/bis-school-app_src/blob/8accfbb713705ba037f2b984e08149517ba4ba3c/docs/konzept/entscheidungen/440/F-018-US03-Elterntexte-R02.md), Blob db52ecb8773917c9c2375d13ec958405bd8c0adb.

- Atlas prüfte Auswahl, Abgrenzung, Gegenproben und Nachweise. S01 R01 am eigenen Versuch und am erneuten Einstieg. S02 R01 an Summen, Einheiten und Zeitankern mit [Codex-Fachlauf](n-math.md). S11 R02 an der Tragfähigkeit der Elternfrage mit [LEXA](n-lexa.md) und [unbeteiligter Leseprobe](blind.md). S03/S04 offen, nur Bestandsvergleich.
- [Nova](n-nova.md) prüfte 390/1280 px, [Sentinel](n-sentinel.md) die Verläufe und [Argus](n-argus.md) unabhängig Zuordnung, Gegenproben und Speichergrenze. Codex-Vertretungen. Zwischenstände sind chronologisch dokumentiert. Maßgeblich sind die Schlussurteile an 99fea206. Genannte lokale Laufdateien sind Arbeitsprotokolle. Bildtabelle hier mit LF und neu berechnetem Manifest. Keine Familien- oder Geräteabnahme.
- Nur Elternauswertung geändert. Keine Änderungen an Lernlogik, Speicherung, Design, Aufgaben, Kinderhilfe, F-019 oder F-020. Lokaler Vergleich mit #478 282e0082 lässt index.html bytegenau rücknehmen. Die drei gemeinsamen Prüfdateien tests/f017-inversen.mjs, tests/f018-inversen.mjs und tests/module/i01-guard.test.mjs benötigen wie bisher Abstimmung durch Atlas1-BQ nach Abnahme. Keine Integration oder Veröffentlichung.

## Wiederholung

Vollständige Historie, Node 22.24.0, Playwright 1.56.1, Chromium 141. Im Repo nach Einrichtung gemäß [Vorbericht](../README.md) mit synthetischen Konten ausführen.

```sh
node --test tests/module/ueh-*.test.mjs
BQ_BAUART=test node --test tests/module/ueh-r01.test.mjs
node tests/ueh-pruefen.mjs 16.2 de 390 --check
node tests/ueh-pruefen.mjs 02.1 en 1280 --check
(cd docs/pruefung/474/R01 && sha256sum -c SHA256SUMS && cd n-bilder && sha256sum -c SHA256SUMS)
```

136/136 grün, darunter 14 Verlaufstests zusätzlich in beiden Bauarten bestätigt. Gegenproben am Vorgänger rot, danach weitere rote Zwischenstände bei Blattwechsel und Verdrängung. Bei der Testentwicklung HTML und sichtbaren Text getrennt, vier neue Optionen bei 905 berücksichtigt, Sprachwechsel über die App gesetzt und beim separaten Durchlauf die Quest der jeweiligen zweiten Aufgabe verwendet. Die gespeicherten Ausgangsfragen sind unverändert. Die Prüfkennung im Aufruf bezeichnet die ursprüngliche Eingabe.
