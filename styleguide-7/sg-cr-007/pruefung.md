# SG-CR-007 · Bildvergleich und Prüfungen

[Zurück zum Nachtrag](README.md) · [Auftrag und Abschlussbericht](https://github.com/pahlborn/bis-school-app_src/issues/428)

## Vergleich

Gleicher lokaler Testaufbau vor und nach der Anpassung. Die Bilder stammen aus [Phase 1](https://github.com/pahlborn/bis-school-app_src/commit/802e217614085051c7341ad3875d92496fb44a34) und dem [geprüften Webstand von Phase 2](https://github.com/pahlborn/bis-school-app_src/commit/9323537f32a96605c6c29c68a2866c9b8a7067b9). Jeder Durchgang verwendet eine eigene synthetische Familie. Die ausgewählte Beispielperson und die Uhrzeit können sich unterscheiden. Die Bilder sind unveränderte Ausschnitte des jeweiligen Browserfensters. Anklicken öffnet die Originalgröße.

| Situation | Vorher | Nachher |
|---|---|---|
| 390 px · DE, hell, große Schrift, reduzierte Bewegung · Start | [![vorher · 390 px · DE, hell, große Schrift, reduzierte Bewegung · Start](bilder/start-vorher.png)](bilder/start-vorher.png) | [![nachher · 390 px · DE, hell, große Schrift, reduzierte Bewegung · Start](bilder/start-nachher.png)](bilder/start-nachher.png) |
| 390 px · EN-US, hell · Hinweis nach fünf Sekunden | [![vorher · 390 px · EN-US, hell · Hinweis nach fünf Sekunden](bilder/hinweis-vorher.png)](bilder/hinweis-vorher.png) | [![nachher · 390 px · EN-US, hell · Hinweis nach fünf Sekunden](bilder/hinweis-nachher.png)](bilder/hinweis-nachher.png) |
| 390 px · EN-US, hell · begrenzte Übersicht nach Frist | [![vorher · 390 px · EN-US, hell · begrenzte Übersicht nach Frist](bilder/frist-vorher.png)](bilder/frist-vorher.png) | [![nachher · 390 px · EN-US, hell · begrenzte Übersicht nach Frist](bilder/frist-nachher.png)](bilder/frist-nachher.png) |
| 390 px · DE, hell, große Schrift · Dienstfehler | [![vorher · 390 px · DE, hell, große Schrift · Dienstfehler](bilder/dienst-vorher.png)](bilder/dienst-vorher.png) | [![nachher · 390 px · DE, hell, große Schrift · Dienstfehler](bilder/dienst-nachher.png)](bilder/dienst-nachher.png) |
| 390 px · DE, dunkel · neuer Versuch mit Tastaturfokus | [![vorher · 390 px · DE, dunkel · neuer Versuch mit Tastaturfokus](bilder/retry-vorher.png)](bilder/retry-vorher.png) | [![nachher · 390 px · DE, dunkel · neuer Versuch mit Tastaturfokus](bilder/retry-nachher.png)](bilder/retry-nachher.png) |
| 820 px · DE, dunkel, reduzierte Bewegung · Dienstfehler | [![vorher · 820 px · DE, dunkel, reduzierte Bewegung · Dienstfehler](bilder/tablet-vorher.png)](bilder/tablet-vorher.png) | [![nachher · 820 px · DE, dunkel, reduzierte Bewegung · Dienstfehler](bilder/tablet-nachher.png)](bilder/tablet-nachher.png) |
| 1366 px · EN-US, dunkel · bestätigter Abschluss | [![vorher · 1366 px · EN-US, dunkel · bestätigter Abschluss](bilder/desktop-vorher.png)](bilder/desktop-vorher.png) | [![nachher · 1366 px · EN-US, dunkel · bestätigter Abschluss](bilder/desktop-nachher.png)](bilder/desktop-nachher.png) |
| 390 px · EN-US, hell · automatische Erholung ohne Klick | [![vorher · 390 px · EN-US, hell · automatische Erholung ohne Klick](bilder/timer-vorher.png)](bilder/timer-vorher.png) | [![nachher · 390 px · EN-US, hell · automatische Erholung ohne Klick](bilder/timer-nachher.png)](bilder/timer-nachher.png) |

## Ergebnisse vom 12. Dezember 2026

Node 22.24.0, Playwright 1.56.1, Chromium 141 auf Linux. Je Revision 13 getrennte Browserkontexte mit vier synthetischen Kindern und je vier neuen Einträgen. Lokaler, verschlüsselter Speichernachbau. Bildschirmbreiten 390, 820 und 1366 px, je DE und EN-US, hell und dunkel, zusätzlich 390 px mit 150 % Schrift. Reduzierte Bewegung bei 390 und 820 px. Pro Fall vier Aufnahmen, insgesamt 52 je Revision. Die Tabelle zeigt acht ausgewählte Paare.

| Beobachtung | Phase 1 | Phase 2 |
|---|---|---|
| Start mit sichtbarem Profilzähler | 13 von 13 | 0 von 13 |
| Fehler mit sichtbarem technischen Code | 13 von 13 | 0 von 13 |
| Wiederholung mit Tab und Eingabetaste nach HTTP 503 | 12 von 12 | 12 von 12 |
| Automatische Erholung nach blockiertem Abruf | 1 von 1 | 1 von 1 |
| Ergebnis pro Fall | 16 von 16 Änderungen, vier Profile, keine Duplikate | 16 von 16 Änderungen, vier Profile, keine Duplikate |
| Beobachtete Speicheranfragen pro 503-Fall | 100 beim Laden, 44 bei Wiederholung | 100 beim Laden, 44 bei Wiederholung |
| Beobachtete Speicheranfragen bei Frist | 1 beim Laden, 104 im automatischen Lauf | 1 beim Laden, 104 im automatischen Lauf |

Bei der Fristprobe erschien das bedienbare Menü im ersten beobachteten Bild rund 14,9 Sekunden nach der ersten sichtbaren Startmeldung. Die automatische Prüfung endete rund 31 Sekunden nach dem Neuladen. In allen 13 Fällen verschwanden Warnung und ausstehender Stand im selben beobachteten Bild wie die Bestätigung. Das misst die Anzeige nach dem Abschluss, keine garantierte Netzlaufzeit. In den 52 neuen Stichproben gab es keinen sichtbaren technischen Code, keine doppelte Statusmeldung und keinen horizontalen Überlauf des Dokuments oder der untersuchten Statusbereiche.

Zwei zusätzliche Sprachproben mit einer ungültigen Antwort in einem Pflichtbereich prüfen die deutsche Voreinstellung und die ausdrückliche Wahl von EN-US. Bei erneuter Störung bleibt die Eingabetaste nutzbar. Bei Erholung wird die Uhrzeit einmal gemeldet. Eine weitere stille Prüfung erzeugt keine zusätzliche Abschlussmeldung. Die Tests erfassen DOM-Änderungen und Fokus, keine Sprachausgabe.

## Testgruppen

| Gruppe | Ausführbare Nachweise |
|---|---|
| Abgleich | [Isolierte Fälle mit 16 Änderungen](../../tests/bq-sync-001.test.mjs), [Status und Sperre](../../tests/bq-sync-status.test.mjs), [Ansage auf allen Elternseiten](../../tests/lieferung6.test.mjs), [Abgleich in der App](../../tests/abgleich-app.test.mjs), [Start und Rückkehr](../../tests/paket3-schritt2.test.mjs) |
| Zeitverhalten, Bedienung und Fehler | [Phase-2-Browserproben](../../tests/bq-sync-002.test.mjs) für 299/300 ms, 5/15 s, Abbruch, ausbleibende Antwort, Bytefortschritt, Sprache, Tastatur, Speicherfehler, Kontowechsel und doppelte Schreibversuche |
| Konten und Einladungen | [Anmeldung](../../tests/konto-anmeldung.test.mjs), [Ersteinrichtung](../../tests/erstanmeldung-browser.test.mjs), [Einladungen und Geräte](../../tests/konto-einladungen.test.mjs), [Wiederherstellung](../../tests/wiederherstellung-erfolgspfad.test.mjs), [Profil](../../tests/anzeigenamen-browser.test.mjs), [Familie, Export und Löschen](../../tests/familienfassung.test.mjs) |
| Sicherung und Audio | [Sicherung aus der Übersicht](../../tests/stufe1-p1.test.mjs), [Bestätigung nach erneutem Zeichnen](../../tests/paket3-schritt3.test.mjs), [Aufnahme mit simuliertem Mikrofon](../../tests/aufnahme.test.mjs), [Sicherungsformat](../../tests/module/sicherung.test.mjs), [Daten und Audio](../../tests/stufe1-p4.test.mjs), [Rücknahme](../../tests/eltern-styleguide-teil3.test.mjs) |
| Import und Auswertung | [Simulierte Übergabe und späte Antworten](../../tests/evaluation-eltern-browser.test.mjs), [Einwilligung](../../tests/module/evaluation-consent.test.mjs), [Reihenfolge und Freigabe](../../tests/eltern-styleguide-teil2.test.mjs), [Offline-Prüfung](../../tests/module/evaluation-offline-rotation.test.mjs) |
| Ausgabe und Update | [Fokus nach Abbruch](../../tests/paket-s-teil3-schritt2.test.mjs), [PDF, Abbruch und Elternbestätigung](../../tests/eltern-styleguide-teil1.test.mjs), [Versionswechsel während und nach der Runde](../../tests/version.test.mjs) |
| Bestandsschutz | [Quelltextvergleich gegen Phase 1 mit Mutationsproben](../../tests/module/bq-sync-002-guard.test.mjs), [Vergleich der gerenderten Inhalte und Aktionen](../../tests/ui-korrektur-erhalt.test.mjs) |

Für eine Wiederholung zuerst die isolierte Matrix allein laufen lassen. Die gesamte Testsuite ist unter [package.json](../../package.json) registriert. Die Ergebnisse für den endgültigen Commit stehen im [GitHub-Protokoll](https://github.com/pahlborn/bis-school-app_src/issues/428).

```sh
node --test tests/bq-sync-001.test.mjs
node --test --test-concurrency=3 tests/bq-sync-002.test.mjs tests/bq-sync-status.test.mjs tests/abgleich-app.test.mjs tests/f011.test.mjs tests/module/{bq-sync*,f011,abgleich,geraeteabgleich,github,evaluation-offline-rotation,kinddaten,konto,einladung}.test.mjs
npm test
```

Der lokale Gesamtlauf nutzt dieselbe Testauswahl mit drei parallelen Testdateien. Zeitproben der gemeinsamen Darstellung ersetzen keinen vollständigen Gerätetest jeder Fehlerart in jedem Vorgang. Nicht abgedeckt sind echter iPad-Betrieb, VoiceOver, native Systemblätter, reale Kamera- und Mikrofonberechtigungen, externe Dienste und der ursprüngliche PC. Die [Vorgangstabelle](README.md#vorgänge-und-grenzen) ordnet die Grenzen den betroffenen Ansichten zu.
