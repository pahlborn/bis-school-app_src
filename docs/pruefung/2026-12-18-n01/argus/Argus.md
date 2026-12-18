# Argus · N01 R01 · Code und Fachprüfung

**[BQ:477-U01-K01-N01:RA:RA_AGREED:V1] PASS_WITH_NOTES ausschließlich T01–T04.** [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668), [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838767137) · PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B › F-018-US02/03 und F-020. Verweise PI 07 › BQ-PI07-E02. Eltern erkennen auch vergrößert den Lösungsweg, hören die Zeigerstellungen und finden die Hilfe unter demselben Namen. **T05 gesondert RA_REVIEW** wegen der reproduzierten alten Antwort bei Blattkollision, siehe [T05.md](T05.md).

**Rolle und Stand.** Argus /root/argus_f020, 18.12.2026 UTC, Eigenmeldung. K01 und F-020 zuvor geprüft, K01-Erstfehler gemeldet, keine Produktmitarbeit. 11:17:39 erster lokaler Beleg, 28/28 Prüfsummen OK. Start 1–4 und §3, ATLAS-EL R03 und Regelwerk 1.4 bei 6b321cdf, #459 R03, Rollen R01 bei 34546a6, BQ-AGENTS, Textleitlinie und Register R02 bei 236c22d5. Vorgaben N01 R01, A01, Elterntexte R02, R06 und R07.25. Atlas1-BQ meldete vor der T01–04-Prüfung eine unbeteiligte Agentenleseprobe einschließlich 12:55. Keine eigene Familienprobe. Letzter Fall um 11:29:58.

#478, atlas1-bq/u01-elternuebersicht-v1. Entwicklungsstand ohne ausgelieferte Versionsnummer. Vergleich und Rücksetzpunkt 3b911a6b56adae6a566331e56f6b4e3c76630be4. Erststand 851b72a8c67bce8dcdc8adf9c70f14a2732132b9. Nachtrag mit zwei schmalen Zellabständen und aria-hidden an den Ziffern der Elternkopie 202c2f69c7a6bb92ba9a35cec6a79ea0178b5375. Stand einschließlich sieben Testdateien 0e45acef81f58f6a9053b79b7871b9461e5e6dd4. HTML SHA-256 b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206. Diff gelesen, index.html +52/−13. Kinderaufgabe, Auswahl, Einstufung, Rechte, Blattlogik, Speicher und historische Hinweise unverändert. Keine Migration.

## Soll und eigener Befund

| Fall | Status | Nachweis, gleichnamige Skripte und Logs, guard.log zu den Repo-Tests |
|---|---|---|
| T01 · 04.1 | passed | stelle und guard · In 4.605 steht die 6 unter 100. In 4.065 steht sie unter 10. Werte 600 und 60, falsche Position oder Lösung abgewiesen. Acht Tabellen je Sprache, nur zwei erhalten die neue Markierung. Die übrigen sechs bleiben identisch. CSS L50–52 nur bis 550 px. |
| T02 · Protokoll | passed | guard · Bei 320 px und 150 % Schrift bleiben „beantwortet“ und „answered“ je einteilig, Werte und fehlende Angaben in der rechten Spalte. T01-Köpfe einzeilig, Mitte über der Ziffer, Tabelle und Protokoll passen. L798–803 nur bei schmalem Container, Schrift unverändert. |
| T03 · Zeiger | passed | zeiger · 192 Ziffern- und Wortfälle, 24 Einstiegsuhren, 330 Zeitspannen, 720 Endzeiten und 3 weitere Einstiegsaufgaben. Geometrie aus den SVG-Endpunkten, Sollantwort und Name in DE/US geprüft, 2.538 Bezeichnungen. 42 Negativproben mit fehlendem oder geändertem Bild und Bildoptionen. Nach Entfernen nur der neuen Zugänglichkeitsattribute identisch mit K01. |
| T03 · Zugänglichkeitsbaum | passed | ax · Chromium 141, isolierte Originalfragmente. 10:05 und drei EP02-Fälle, je Sprache vier Namen. Ziffern als zusätzliche Textknoten innerhalb der vier Bilder von 48 auf null. 184 × 184 px. Kein Geräte- oder Vorlesetest. |
| T04 · Titel und Wechsel | passed | rechte und guard · 40 Folgen mit und ohne Vorname, Leerzeichen, Sonderzeichen, Kindwechsel und zwei Rollen. Quest, Hilfedialog, Unterstützung und sichtbare FAQ stimmen überein. L5752 ff. maskiert den aktuellen Namen. Die FAQ nutzt über L7629 supportGuideHTML. Die alternative Textzeile im Datenarray ist in diesem Zweig inaktiv. |
| F-019, F-020 und Rechte | passed | rechte · 160 Vorher-/Nachherfälle mit synthetischen Konten, Eltern und Lehrkraft, zwei Sprachen und lokalen Bauarten. Acht A→B→A-Folgen, 16 Ablehnungen. Keine Beispiele im Übungsstand, höchstens zwei in der Hilfe, Status und Verlauf erhalten. |
| Fachzuordnung und Schutz | passed | fach · 208 Eingaben je Sprache, je 206 konkret, 2 allgemein, 74 Fallnummern, 24 Quests. 16.2 fällt auf 16.1 zurück, 22.4 bleibt allgemein. guard · acht Modulprüfungen, fünf Chromium-Tests. Der Rückvergleich greift nur bei passendem SHA der Datei bzw. Funktion. Änderungen an fremden Funktionen bleiben erkennbar. |

**BQ-S01 R01 und BQ-S11 R02.** Ziel ist, die zuletzt erreichte Stunde von der Minutenposition zu unterscheiden. Zur 10:05-Uhr lädt „Welche Stunde zeigt der kurze Zeiger?“ zur eigenen Erklärung ein. Der lange Zeiger auf der 1 bedeutet einen Fünferschritt ab 12. Der kurze steht knapp nach der 10. Wer fünf Minuten weiter auf die 2 zeigt und zehn Minuten nennt, macht den Zusammenhang beobachtbar. Beide Sprachfassungen beschreiben das Bild ohne zusätzliche Zeitangabe. Bei 12:55 steht der lange Zeiger auf 11, der kurze knapp vor 1. „Viertel vor“ passt nur zur 9, etwa bei 11:45. In der rückblickenden Hilfe steht die Erstantwort weiterhin vor der Grafik. Die Auswahl allein begründet keine Diagnose.

**BQ-S02 R01.** Bei 4.605 von rechts Einer, Zehner, Hunderter. Die Null hält die Zehnerstelle. Eine Stelle weiter rechts ist dieselbe 6 nur 60 wert. Die Originalauswahl 60, 600, 6 und 6.000 ist damit eindeutig. Bei Zeitspannen Startbild und Ergebnis getrennt, z. B. 12:45 plus 20 Minuten ergibt 1:05. Register bei 15a18394, SHA-256 eb9689ad04e10b3904bd0eb1697b8ee3284845b0b4d2d745e5b3e7f54a4affab, Profile place-digit, clock und elapsed. Ontario Curriculum Mathematics 2020 Grade 3, Teil 1 B1.5 PDF S. 83–85, Teil 2 E2.6 S. 37–41. Facchinetti, Oxford Mathematics PYP 3, OUP 2019, Druckseiten 2–3, 5 und 82–85. Vierstellige Übertragung über Oxford, Ontario B1.1 bis 1.000. Registerauswertung, keine Original-PDF-Prüfung oder Wirksamkeitsstudie. Erratum 692 − 687 = 5 ohne Fallbezug.

**RA-01 · MINOR · confirmed.** EP02 elapsed ruft clockSVG ohne Größe auf, index.html L2734 und L1700 ff. Die drei SVG enthalten width und height als „undefined“. ax.log zeigt je zwölf bestehende Konsolenmeldungen über beide Sprachen, unveränderte Anzeigegröße. Empfehlung an Atlas1-BQ zur separaten Bestandsprüfung. Keine Änderung der Kinderaufgabe in N01.

**Grenzen.** Im ersten Hashvergleich war die beauftragte neue Tabellenmarkierung noch enthalten, im ersten AX-Vergleich wurden fünf sonstige Zahlen außerhalb der Bilder mitgezählt. Nach Eingrenzung auf den vereinbarten Unterschied bzw. die Bildnachfahren erneut geprüft. Die vollständige Bildschirmserie, der Gesamtstyleguide, Geräte, reale Nutzer, Gesamtregression und CI liegen außerhalb dieser unabhängigen Stichprobe. Keine eigene Freigabe. F01 bleibt unter Vorbehalt. Atlas1-BQ übergibt die Befunde an Atlas0-BQ. Für T01–T04 keine neue Zielentscheidung. T05 bleibt ein getrennt zu entscheidender Bestandsbefund.

## Wiederholung

Node 22.24.0, Playwright 1.56.1, Chromium 141. In einem lokalen Checkout mit den genannten Git-Objekten A auf diesen Belegordner, V auf den Vorher-Checkout, N auf 0e45acef und R auf Elterntexte-R02.md setzen. Synthetische Daten, kein externer Dienst.

```bash
node "$A/rechte.mjs" "$V" "$N"
node "$A/fach.mjs" "$N" "$R"
for p in zeiger stelle ax; do node "$A/$p.mjs" "$V" "$N"; done
cd "$N"
node --test --test-reporter=spec tests/module/{n01,i01-guard}.test.mjs
node --test --test-reporter=spec --test-name-pattern='#477|T17 supporting|grown-ups area: every section' tests/{stand7-c,info,elternbereich-f5}.test.mjs
```
