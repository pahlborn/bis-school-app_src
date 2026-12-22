# Time Passes · unabhängige Prüfung der zwei Nachträge

PI 03 E03 · 04.04 · BQ-417-A01 · Atlas-4-Test-BQ · [Prüfauftrag #473](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7945031629). Beide Nachträge und verbindliche Einzelvorgaben vollständig übernommen. Keine Beteiligung an der Umsetzung, keine weitere Vergabe. Einzelurteile nur für diese Änderungen.

## 068-D01 · bestanden

[Auftrag #507](https://github.com/pahlborn/bis-school-app_src/pull/507#issuecomment-7945005285) · BQ-417-P01-US-BQ-VIS-417-068 · [Diff R07.32](https://github.com/pahlborn/bis-school-app_src/compare/86f02fd688e2c0c22859669b656a0105721005ba...d783fd8dc2ac522c26311669fd7f27032aa1b4a5). HTML-Blobs fda04f4167535b14b5346a2df7535e57fd7507bc → f913db9565d25a028be0c751bc4d31576c2455f3. Nur der Absatz mit „Nach „Freigeben““ entfällt. Weitere Dateien des Nachtrags sind acht Entwicklungsbilder und zwei Laufprotokolle.

Vier von vier Paaren bestanden. Nach der Änderung folgt die Bestätigung direkt auf den Klappbereich. Der Abstand sinkt von 44,30 auf die regulären 12 CSS-Pixel. Keine Ersatzüberschrift, kein Platzhalter. Text, Taste und Höhe der Meldung bleiben je Paar gleich. In der Vorlage ist die Bestätigung schon vor dem Klick als Beispiel sichtbar. Die Wahl von Time Passes schaltet aria-pressed von false auf true und Undo bzw. Rückgängig per Klick zurück auf false. Keine Datenfreigabe in der Vorlage.

**Bestehender Unterschied** · DE dunkel 390 px steht „Rückgängig“ in der Vorlage auf beiden Ständen links unter dem Text. Die App richtet die Taste gemäß BQ-BUG-012 rechts aus. 068-D01 erlaubt nur den Entfall der Überschrift. Dieser Unterschied bleibt separat ausgewiesen. Zugänglicher Questname und Satz unter der Legende bleiben offen.

![Orange markiert die Überschrift vorher, Türkis den normalen Abstand nachher](sg-board.png)

## BQ-BUG-012 · bestanden

[Auftrag #495 zu #506](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7945005896) · BQ-417-P02-US-BQ-BUG-012 · [Diff App](https://github.com/pahlborn/bis-school-app_src/compare/c0b580d2414117f827ed64d8e9784bb0aa2683c9...e07e2a2fb4eaea66729d407af424707a015cad16). Blobs index.html 263d7b98752f58184256ca4a337af3359c39ebde → 49022bc41f5d8e3f6d4fc6c5e319cc46284ab6a4. Nur Textspanne und zwei CSS-Regeln für die Bestätigung. Kein fester Zeilenumbruch. Keine Änderung an Wortlaut, dynamischem Namen, Tastenzuordnung oder Rücknahmelogik.

Vier von vier Paaren bestanden. Klick auf die reguläre Freigabe entfernt elapsed aus Coming up. Die Taste der Bestätigung trägt denselben Questschlüssel. Tab erreicht sie, Enter stellt die vollständige Ausgangsliste einschließlich der gesperrten Quest wieder her. Die Bestätigung verschwindet. Die Namen Undo bzw. Rückgängig sind unverändert. Rechtsversatz ist der Abstand zur rechten Innenkante nach Abzug der Innenpolsterung. Alle Maße in CSS-Pixeln.

| Sprache · Breite | Rechtsversatz vorher → nachher | Vertikale Mittenabweichung nachher | Textzeilen nachher | Kleinster horizontaler Abstand Text zur Taste nachher |
|---|---:|---:|---:|---:|
| US · 390 | 101 → 0 | 0 | 2 | 9 |
| DE · 390 | 219 → 0 | 0 | 4 | 21 |
| US · 1024 | 248 → 0 | 0 | 1 | 252 |
| DE · 1024 | 118 → 0 | 0 | 1 | 122 |

Der Text bleibt links ohne Überlagerung. US 390 hat in der 354 px breiten App-Meldung zwei Zeilen, in der 338 px breiten Vorlage drei. Die breite Ansicht benötigt keinen Umbruch.

![Orange markiert die Rücknahme vorher, Türkis nachher](app-board.png)

## Entscheidungsbelege vor der regulären Freigabe

US dunkel 390 px · unveränderte Ausschnitte bei DPR 2. Die sichtbaren Schaltflächen heißen beide „Turn on“. Chromium Accessibility.getFullAXTree und der auf die Questzeile begrenzte ARIA-Auszug belegen die abweichenden Namen. Der Vorname im Styleguide ist synthetisch. Die Unterrichtsmeldung gehört nur zum Musterdatensatz der Vorlage. Die Bilder dienen dem Namensvergleich. Keine Entscheidung zum offenen Text.

| [App Build 417](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926) | Styleguide R07.32 vor 068-D01 |
|---|---|
| ![App](app.png) | ![Vorlage](styleguide.png) |
| AX „Turn on“ | AX „Freigeben: Time Passes“ |

## Prüfumfang und Grenzen

Eltern › Maths › Coming up › Time Passes. Chromium 153.0.8010.0, isoliert, dunkel, 390 und 1024 × 900, DPR 1 für beide Bildtafeln, UTC 16.12.2026 12 Uhr, en-US im Browser und US bzw. DE in der Ansicht. Synthetische Daten je Artefakt über beide Revisionen konstant. App mit berechtigtem Elternkonto und Kind Mia im Fall nv0, fünf gesperrte Quests, reguläre Freigabe ohne Unterrichtsmeldung. Vorlage auf Seite 2 mit Elternrolle, Dummy, normalem Ladezustand, Mia und Beispielmeldung vom 26.11. Vor Klick je Paar bytegleiche Screenshots der Questzeile und identische AX-Auszüge. [Messwerte und Listen](messungen.json) · [Unabhängiger Erstlauf](audit-first.log). Die Messwerte right und center beschreiben Abstände, margin die horizontale Trennung ohne Berücksichtigung der Zeile. Negative Werte allein belegen keine Überlagerung.

Eine unabhängige Instanz nutzte nach Register R06 die vier Prüfperspektiven R01 für jeweils acht Vergleiche. QP01 Bedienfolge, QP02 Bild und Geometrie, QP03 Wortlaut und Namen, QP04 Identität und Zuordnung. Jeweils 8 bestanden, 0 fehlgeschlagen, 0 blockiert, 0 ungeprüft im genannten Umfang. Keine vier separaten Durchläufe. Keine Seitenfehler oder fehlgeschlagenen Fälle im unabhängigen Erstlauf. Der [gesonderte Erstfehler der Vorlagenentwicklung](https://github.com/pahlborn/bis-school-app_src/blob/d783fd8dc2ac522c26311669fd7f27032aa1b4a5/docs/pruefung/bq-417-p01/068-d01/erstlauf.txt) betrifft die feste Bildgrenze. Hier wurden die Ausschnitte aus der gemessenen Position der Meldung bestimmt.

Keine Live-Synchronisation oder Zurückweisung, kein physisches Gerät, Safari, VoiceOver oder Familientest. Keine Gesamtabnahme von 068, P01 oder P02. Keine Integration oder Auslieferung.
