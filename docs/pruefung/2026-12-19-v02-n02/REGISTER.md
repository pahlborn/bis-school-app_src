# BQ:456:V02-N02 · Arbeitsregister · 19.12.2026 UTC

Atlas0-BQ → Atlas2-BQ → Atlas0-BQ · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7863179654) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7863954290) · [Entscheidungsvorlage](README.md). Gestaltungsfreigabe bei Peter.

## Stand und Zuständigkeit

- V02-N01 @ `87db140ba10a07d08fffc4c83a8d58a5d52fad73` ist Bild- und Dokumentationsbasis. Der linke Bildstand rekonstruiert den N01-Entwurf auf dem dokumentierten synthetischen Elternprofil. Der App-Prüfstand bleibt #492 `f12f53c5f8c950f94196edbdff2444e2b3e5b872`. R07.30 @ `bab4dd58`, Kapitel 19 Nr. 5 und 12. Dokumentationszweig `atlas2-bq/456-v02-n02`. [Vorherige Rückgabe](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7851653072)
- PI 08 E01 F-014 R04 führt Bedeutung und Darstellung der bestätigten Zeit. PI 07 E01 D-US05 QA-T02/05 führt die Prüfbezüge für Statuswechsel, E02 die unverändert getrennten Hilfen. Z01 und LES-T01–03 gelten für die spätere integrierte Darstellung. [Quellen und Regeln aus N01](../2026-12-18-v02-n01/REGISTER.md)
- [Kompetenzregister R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md), QP R01 und [Profilvorgaben](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850612016). Bibliotheksdatei Big-Quest-Atlas-Arbeitsstand.md ohne direkten Lesezugang. Auftrag, Daten und Berichte waren über GitHub und den Arbeitsstand zugänglich.

## Beiträge und tatsächliche Laufzeit

| Instanz | Modellwahl und Zweck | Geladene Skills und Ergebnis |
|---|---|---|
| /root · Atlas2-BQ | GPT-6.2 Sol, Mittel angefragt. Modell bestätigt, tatsächliche Denktiefe von Atlas nicht separat belegt. | operate-as-atlas und orchestrate-agent-work wie N01, bq-process R01 und bq-specification R01 vollständig geladen. Vorbefassung N01. Übernahme, reproduzierbarer Quellenabgleich 12/12, Einbau in R07.30, Gegenproben und Rückgabe. |
| /root/argus_n02 | GPT-6.2 Sol, Hoch beim Start gesetzt. Mehrdeutige Feldherkunft und Kontextgrenzen. | review-agent-argus mit Prüfvertrag und bq-argus R01, QP04 R01. Erneute Quellprüfung in eigener Instanz. Identische GitHub-Daten, 9/9 gezielte Ablaufgegenproben mit simuliertem Transport, 4/4 bestehende Browsertests nach Korrektur des Browser-Starts. [Protokoll](Argus/argus-probe.log) |
| /root/sentinel_n02 | GPT-6.2 Sol, Mittel beim Start gesetzt. Begrenzte lokale Ablaufprobe. | qa-agent-sentinel samt QA-Vertrag (Belegstand 16.10., Lieferpraxis 21.10.), bq-sentinel R01, QP01 R01. Vorbefassung durch Einsicht in N01-Belege. Echter App-Ablauf mit lokalem synthetischem Transport, kontrollierter Uhr, zwei Sprachen und Abgleich nach Frist. [Prüfbericht](Sentinel/Bericht.md) |
| /root/nova_n02 | GPT-6.1 Terra, Mittel beim Start gesetzt. Layout bei 16 und 32 px Schrift. | create-vision-with-nova und bq-nova R01, QP02 R01. Neue Instanz ohne Beteiligung an N01. Acht Bilder erstellt, zwei von Nova einzeln gesichtet. [Bildbericht](Nova.md) |
| /root/lexa_n02 | GPT-6 Luna, Mittel beim Start gesetzt. Abgegrenzte DE/US-Leseprobe. | edit-with-lexa und bq-lexa-parents R01, Fachprofile R05 einschließlich S11 R02. N01 gelesen. Zeitbezug, kurzer Wortlaut und Neuversuch geprüft. [Textprüfung](LEXA-Parents.md) |

## Prüfung der Vorlage

- V02-N02 zeigt „Letzter Versuch um … · nicht abgeschlossen“ und „Zuvor erfolgreich um …“. Der feste Bildvergleich lässt Peters bisherige Warnung vollständig stehen. In der bedienbaren Textprobe reicht unter dem Ergebnis der Satz zur möglicherweise fehlenden Aktualität. Das ist eine vorzulegende Kürzung. Die zweite Zeile entfällt beim bestätigten aktuellen Lauf. [DE/US-Gegenproben](Gestaltungsprobe.log)
- Bei Tageswechsel verwendet der Entwurf beide lokalen Kalenderdaten. Bei fehlendem oder fremdem Versuchswert bleibt die Uhrzeit weg. Das einzelne Ergebnis einer bestätigten Operation gehört zur selben Operation wie deren erfasster Beginn, bei mehreren inneren Durchläufen zur letzten belegten Phase. Gleiche Rohwerte, Uhrwechsel oder fehlende Werte erfordern Kontextbelege. Der Zähler der Berichte ist kein allgemeiner Schlüssel für Versuch und Ergebnis. [Sentinel](Sentinel/first.jsonl) · [Argus](Argus/argus-probe.log)
- Im ersten Entwurf wurde die Zeitprobe durch den zu breiten Selektor der alten Bedienprobe überschrieben. Nach Eingrenzung des Selektors wurden 48/48 Kombinationen in Chromium gerendert, DE/US bei 320, 390 und 1280 px. Datum, fehlende Zeiten, Einzelzeile, Bilddekodierung und getrennte Bedienprobe kontrolliert. Browsertreiber und synthetische Quellen prüfen Darstellung und Ablauf in verschiedenen Tests. Geräte, Safari, VoiceOver und die integrierte Leseposition bleiben offen.
