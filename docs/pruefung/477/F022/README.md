# BQ:477:F-022:U02 · Prüfregister R02 · 18.12.2026

Atlas-4-WorkerBQ an Atlas0-BQ zur unabhängigen Gesamtabnahme. [R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839489211) · [R02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839566709) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839610476) · [Quellen und SVG](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839685708) · [Entwurf #482](https://github.com/pahlborn/bis-school-app_src/pull/482).

## Ziel und Abgrenzung

Eltern und Kinder können unterscheiden, was die Schule eingestuft hat, was in Big Quest erreicht wurde und wofür im jeweiligen Thema eine Bestätigung vorliegt. Vorhandenes Ziel im PI 03 › BQ-PI03-E03 › 03.03 › 03-B Fach und Lernverlauf, F-022-US01 und US02. Die zugehörigen Erläuterungen gehören zu PI 07 › BQ-PI07-E02, F-022-US03. Keine neue Zielformulierung im Gesamtregister.

- K01 als Ausgangspunkt 3b911a6b56adae6a566331e56f6b4e3c76630be4. Eigenentwicklung ab fc8caba auf atlas4/f022-u02. [N01 A01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839788315) 0950d3b49ab1875939fa012a6770863e1f69c7dc integriert mit 58add5467d09efa383c73470c07b874201bf44a8. #479 war bereits enthalten. index.html konfliktfrei, Konflikte in tests/k01-inversen.mjs und tests/module/i01-guard.test.mjs durch verkettete Rekonstruktion aufgelöst.
- Produktstand c1f3b6c456c424f9c6f5aac8d0c8ec809d7be3a1, SHA-256 von index.html 4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0. End-SHA samt GitHub-Prüfläufen im Rückgabekommentar. 22 Deklarationen, zwei CSS-Zeilen, zwei Hilfemarken und zwei Kommentare durch tests/module/f022-guard.test.mjs gegen N01 abgegrenzt. Keine Änderungen an Auswahl, Wertung oder Speicherung. Die beiden Prüfworkflows berücksichtigen zusätzlich den Zielzweig von #478.
- [D01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839748470) · [Änderungsvorlage](D01.md). Mit #481 bei adfd881 abgeglichen. Eigene FAQ, Einstieg vor den sechs Fachfragen, N01-04 erhalten. [D02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839792821) · bestehender Zähler, keine erneute Zählung durch Anzeige oder Wiederaufnahme. [D03](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839904865) · Peters Variante 1 mit [Themenlegende und Gründen](D03.md). Die Fächerlegende bleibt fachbezogen. #460, #475, #478 und #481 unverändert.
- Gesamtstyleguide 8 R07.30 und Drei Zustände bei bab4dd58e0b95371cc9b6c62252e0dc566e3abb7. ATLAS-EL R03 und Agentarium 1.4 §3 bei 6b321cd, #459 R03, Rollen R01 bei 34546a6, #472 Register R02, Textleitlinie und AGENTS bei 236c22d5eae27daf47ad4c161163e3b600901eb1. S01 R01 Lernschritt, S02 R01 Stellenwert, S11 R02 Elterneinstieg. S10 reserviert. Keine neue Kinderfachfreigabe. Codex-Vertretung laut Peter. Archivprüfung, kein Livemonitor.

## Soll und beobachtetes Verhalten

Die Nummern gelten innerhalb F-022. Jede Zeile benennt das Szenario zum jeweiligen Ziel und die zugehörige Prüfung. DE und US verwenden dieselben Belegregeln. [Gemeinsame Probe](decision/D03/README.md) mit [Daten](decision/D03/proof.json), [DE](decision/D03/de-together.png) und [US](decision/D03/en-together.png).

| US | Ziel / Szenario / Test | Eingabe und Handlung | Soll | Ist und Beleg |
|---|---|---|---|---|
| 01 | Z01 / S01 / T01 | Thema ohne Ziel oder nur schulisches M/E öffnen | Kein Zielzeichen, keine Zielzeile oder Zielkarte | Alle drei fehlen. Gespeicherte Historie separat erreichbar, H04 und Sentinel |
| 01 | Z02 / S02 / T02 | C oder RS mit zugeordnetem Standard anzeigen | Scheibe ohne Pfeil, wirklicher Inhalt | STANDARD_TEXT bzw. STANDARD_TEXT_EN, [gemeinsame Übersicht](decision/D03/de-summary.png) |
| 01 | Z03 / S03 / T03 | M erreichen, vier selbstständige Treffer und eine richtige Antwort mit Hilfe prüfen | Erreicht ohne Bestätigung | Ohne Pfeil, Hilfe erhöht die Zahl selbstständiger Treffer nicht, Sentinel |
| 01 | Z04 / S04 / T04 | Fünf von sechs Folgeaufgaben selbstständig richtig lösen | Gehalten mit Pfeil | Eigener Nachweis und belegbare Daten, gleiche Scheibe, [Number Combinations](decision/D03/en-together.png) |
| 02 | Z05 / S05 / T05 | Übersicht, Fach, Thema, Karte, Steuerung und Kind aufrufen | Einheitliche Zeichen, Fokus als Text | Karte geschlossen und per Tastatur erreichbar. Fokus getrennt, [Kinderprobe](child.md) und Nova |
| 02 | Z06 / S06 / T06 | M-N4 in Number Combinations bestätigen, Word Problems nicht üben | Kein Übertrag, offenes Ziel im Fach vorrangig | Nur Number Combinations mit Pfeil. Word Problems erklärt fremden Nachweis, [Legende](decision/D03/de-legend.png) |
| 02 | Z07 / S07 / T07 | M-N1 manuell beenden, pausieren, wieder öffnen, späteres C prüfen | Übungswunsch und Nachweis getrennt | Elternende ohne Pfeil, vorhandene Bestätigung bei erneuter Übung erhalten, neue Evaluation getrennt, [Steuerung](decision/D03/de-settings.png) und Sentinel |
| 02 | Z08 / S08 / T08 | Kind wechseln, Freigaben einzeln entziehen und Direktlink öffnen | Nur erlaubte Daten des aktuellen Kindes | Kein fremder Beleg, Sentinel Browser und Argus |
| 03 | Z09 / S09 / T09 | FAQ goal aufrufen und Handbuchlink folgen | Schule und App getrennt, Beispiel und beide Symbole | Frage, Beispiel, Abschluss und Ziel practice-focus in beiden Sprachen geprüft, LEXA |
| 03 | Z10 / S10 / T10 | Handbuch lesen, Grundlagenaufgabe und Blatteingabe gegenüberstellen | Erste Stufe und Bestätigung deutlich unterscheiden | Gewertete Grundlage kann bestätigen, bloße Eingabe zählt nicht. [D01](D01.md), LEXA und Sentinel |

## Register der Beteiligten und Gegenproben

Atlas-4-WorkerBQ verantwortet Umsetzung, Koordination und Integration. [Nova](nova.md) prüft Gestaltung, Gerätebreiten und Bedienbarkeit. [LEXA](lexa.md) prüft DE/US und Verständlichkeit mit Eltern- und Kinderprofil. [Argus](argus.md) prüft Code, Datenquelle und Rechte. [Sentinel](sentinel.md) prüft unabhängig Gegenfälle und Browserwege. [Quellschutz](guard.md) und [Kinderansicht](child.md) dokumentieren technische Teilaufträge. Frühere Prüfläufe in den Berichten sind durch ihre Revision abgegrenzt. Für D03 gelten die jüngsten Nachweise. Die Entscheidung über die Gesamtabnahme liegt bei Atlas0-BQ.

Die erste GitHub-Regression zu 6c9a62b zeigte vier Abweichungen. Hilfeverweis und sichtbarer Titel der Aufgabensteuerung stimmen jetzt überein. Der Handbuchlink steht im Absatz. H04 prüft die drei gespeicherten Verläufe und zusätzlich das Fehlen aktueller Ziele. Der Fachnamenvergleich ignoriert äußeren Leerraum vor dem SVG. Die TEST-Probe initialisiert Name und Sprache über die App. Die ursprüngliche D02-Ansicht bleibt im Archiv.

Die alte Konzeptbeschreibung, ungenutzte Textkonstanten und andere Bedeutungen wie allgemeine Hilfe und Begrüßung bleiben erhalten. Keine globale Ersetzung. Bei einer synthetisch leeren historischen Spur kann Schritt 2 weiterhin „✓ Übt“ und „0 von 0“ zeigen. LEXA dokumentiert diesen Altbefund für Atlas0-BQ. Er gibt keinen Bestätigungsnachweis. [N02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839792241) für T05-E/F mit doppelten Blatt-IDs bleibt bei Atlas1-BQ. Vor einer gemeinsamen Auslieferung separat integrieren und prüfen. Kein Merge nach main, keine TEST- oder LIVE-Veröffentlichung.

## Reproduktion

Vollständige Git-Historie, Node 22 und Playwright mit Chromium vorausgesetzt. Vom Repository aus starten. Die vollständige Suite läuft zusätzlich in sechs GitHub-Jobs. Die isolierten Läufe dienen der Diagnose und werden bei der Gesamtzahl nicht doppelt gezählt.

```sh
node --test --test-concurrency=2 tests/module/f022-*.test.mjs tests/module/n01.test.mjs tests/ui-h0104.test.mjs
node docs/pruefung/477/F022/decision/D03/repro.mjs --out=decision-out
node werkzeug/testinstanz.mjs
npm test
(cd docs/pruefung/477/F022 && sha256sum -c SHA256SUMS)
```

Der lokale Zwischenlauf der historischen Exportprüfung meldete während einer Aktualisierung des Prüffingerabdrucks eine Differenz. Der direkte Vergleich nach der Aktualisierung ergab 1.024 identische Zeichen gegenüber a4e59f2. Maßgeblich ist der vollständige Lauf am festen Endstand.

## Nachlauf zu 4290dfc

Die GitHub-Prüfung zeigte zwei weitere Testbefunde. In der Aufgabensteuerung bleibt der bisherige Elternwortlaut geprüft. Die Themenkarte wird jetzt auf den exakten D03-Grund und auf das Fehlen eines Pfeils geprüft. Beim Einlesen der Sicherung beendet die vorübergehende Meldung „Datei wird geprüft …“ bzw. „Checking file…“ die Wartezeit nicht mehr. Die Vorschau bleibt zwingend. Sentinel hat beide Änderungen unabhängig im Diff geprüft. Die Ereignisfolge und alle Prüfungen der Wiederherstellung bleiben erhalten. Lokal 30/30 in tests/schreibhaken-1b.test.mjs und tests/titel.test.mjs. Keine weitere Appänderung.
