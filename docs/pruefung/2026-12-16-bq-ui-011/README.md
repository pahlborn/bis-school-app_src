# BQ-UI-011 · 5.10 Auf einen Blick · Prüfstand R01

16.12.2026 · Team Agentarium 2 · Atlas-4-Worker-BQ · [#457](https://github.com/pahlborn/bis-school-app_src/issues/457) · [Prüf-PR #461](https://github.com/pahlborn/bis-school-app_src/pull/461) · [Vorprüfung](https://github.com/pahlborn/bis-school-app_src/issues/457#issuecomment-7766847658). [ATLAS-EL R02](https://github.com/pahlborn/agentarium/blob/0dfc67139e541221f3686f68c33b159e82002b89/ATLAS-ENTWICKLUNGSLEITFADEN.md) gelesen und von den beteiligten Rollen bestätigt.

Initiative 03, Epic „Auf einen Blick“. Ziel unverändert nach [R04](https://github.com/pahlborn/bis-school-app_src/blob/f594cf3cc41b01b1cc3b5447736d31345cb30512/docs/konzept/entscheidungen/457/R04.md). [R06.1-F01](https://github.com/pahlborn/bis-school-app_src/blob/13b3e27611febba8238406a283edadc376b4db53/docs/konzept/entscheidungen/457/R06.1-F01.md) gibt die Gestaltung auf den Seiten 1 und 20 vor. Der Abgleich mit den [Fällen aus R02](https://github.com/pahlborn/bis-school-app_src/blob/f594cf3cc41b01b1cc3b5447736d31345cb30512/docs/konzept/entscheidungen/457/R02.md) folgt bei der Tabelle und dem Balken der jüngeren Freigabe.

## Geprüfte Änderungen

Ausgang 955e974, TEST 3719513. Codex-Vertretung mit Peters Zustimmung im Auftragschat. ef9d666 ersetzt einzelne Erfolgsberichte und ordnet die Karte nach der Referenz. 6fd1a71 ergänzt nach Argus die Nachweisgrenze der Prognose, den Fokus bei gespeicherten Titeln und den Linkfokus bei Abgleich. 96c593b ergänzt Regressionstests. 2f1a5e9 ändert ausschließlich die Trennlinie der Titelwerte nach Nova. Produkt-SHA-256 `c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8`. Nur index.html ist Produktcode. Keine Änderung der Titel- oder Bewertungsregeln, der 21-Tage-Regel, des Starts oder der Speicherung.

| Story | Zielprüfung Z | Sichtprüfung S |
|---|---|---|
| 457-US1 | Tage getrennt vom Besuch, lückenhafte Quellen, erster Besuch, keine Meldung eines von den Eltern geschlossenen Ziels als Erfolg | Datum einmal, erreichte Ziele vor Abzeichen, neutraler leerer Zustand |
| 457-US2 | Erst berechtigte M/E mit Übung, dann zwei jüngste. C verdrängt weder E noch M, auch bei einer richtigen Antwort. | Symbol, hängender Einzug, zwei verlinkte Themen und Inhalte, keine Erfolgsschablone |
| 457-US3 | Mehrere Quests, bestätigte Daten, verdrängte Nachweise, Abgleichfehler und Kindwechsel | Schulstufe und bedingte Prognose getrennt, kein Balken |
| 457-US4 | Mehrere offene Kriterien, höchster Titel, tatsächliche Fächerzahl | Tabelle ohne Aufklappen, zugeordnete Werte und Erklärung |
| 457-US5 | Hilfen zum gewählten Thema, Rotation, Pause mit und ohne offenen Schwerpunkt | Eine passende Frage am Schluss, sofern ein Thema vorliegt |

## Nachweise und Grenzen

- [Fachfälle](../../../tests/module/glance.test.mjs), [Kindwechsel](../../../tests/module/glance-sync.test.mjs), [Besuch und Rechte](../../../tests/elternbereich-e3.test.mjs). Historische Quellprüfungen erkennen ausschließlich den eingetragenen Dateihash und die geprüften Funktionsfassungen. Ein geändertes Nachbarbyte bleibt sichtbar.
- [Nova](nova/README.md) · [120 Fälle](nova/Vergleich.csv) und [lokal zu öffnender Vergleich](nova/Vergleich.html) mit 240 Bildern im selben Ordner. Der äußere Rahmen der App bleibt unverändert. Identische Kartenbreiten wurden separat gemessen. Der synthetische Zähler 1 von 2 bei zwei verschiedenen Fächern dient allein dem Vergleich. Die echte Berechnung ergibt 2 von 2.
- [LEXA](LEXA.md) · Vollständige Karten in DE und EN-US. Die Hinweise zu mehreren Titelbedingungen und einer vorhandenen Hilfsvariante bleiben redaktionelle Hinweise außerhalb der acht Referenztexte.
- Sentinel · [Synthetische Fälle und sechs manipulierte Gegenproben](sentinel/Karten.txt), [Fokus von zwei auf einen Link](sentinel/Fokusprobe.txt). Die Fokusprobe isoliert die originale Aktualisierungsfunktion mit simulierten Eingängen. Das reale Zusammenspiel mit lokalem Speicher prüft der separate Kindwechseltest. Ausführung im Repository unter Linux mit Node 24, Playwright 1.56.1 und System-Chromium.

```bash
d=docs/pruefung/2026-12-16-bq-ui-011/sentinel
cat "$d"/{fixtures,abfrage,negative}.txt | node --input-type=module
node --input-type=module < "$d/fokus.txt"
node --test tests/module/glance*.test.mjs tests/elternbereich-e3.test.mjs tests/module/ui-011-guard.test.mjs
```

Der verbindliche Endstand mit den unabhängigen Rückgaben, vollständiger Regression und Build wird in #457 geführt. Atlas0-BQ entscheidet über die Abnahme. Keine Auslieferung, kein Merge und kein physischer Gerätetest.
