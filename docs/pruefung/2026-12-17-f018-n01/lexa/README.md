# LEXA · Z06-A · N01 · 17.12.2026

PI 03 · BQ-PI03-E03 · F-018-US01 · Ziel R01 unverändert · [F01](https://github.com/pahlborn/bis-school-app_src/blob/1e152434d2daf87c8d1e603e7a58fcf7a1226e6f/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-F01.md) · [R07.11](https://github.com/pahlborn/bis-school-app_src/blob/ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.11.html#L2844) · [Prüfschritte](Sprachprobe.md)

| Stand | SHA-256 der index.html | Vergleich der Texte mit R07.11 |
|---|---|---|
| PR #462 vor N01 · 0424d0ea | `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3` | 24/24 Ansichten abweichend |
| N01 | `41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598` | 24/24 erfüllt |
| Lokal mit #469 · 07d78aa2 | `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d` | 24/24 erfüllt |

**Fachliche Wirkung Z06-A1 bis A3.** Stichtag 16.12.2026. Am 10.12. und 25.11. fehlte im alten Verlauf das Datum des als aktuell bezeichneten Übungsstands. Die Übung vom 24.11. stand hinter der Evaluation vom 12.12. Jetzt steht das datierte Big-Quest-M jeweils vor dem Schul-C vom 12.12. Nur am 22. Tag erscheint die Pause. Der Trefferanteil gehört zum vorangegangenen Üben. Der Zielnachweis bleibt separat.

**Darstellung S06-A1 bis A3.** Drei Fälle × US/DE × Mia/ohne Namen × 390 px dunkel oder 1280 px hell. In Chromium stimmen pro Ansicht sechs Textfelder einschließlich beider Detailtitel mit der Vorlage überein. Für den 10.12. sieht der Elternteil schon vor Öffnen der Details folgende Texte.

| Fassung | US-Englisch | Deutsch |
|---|---|---|
| Mit Namen | Before the evaluation, Mia answered all 6 questions correctly on the first try. | Vor der Evaluation hat Mia alle 6 Aufgaben beim ersten Versuch richtig beantwortet. |
| Ohne Namen | Before the evaluation, all 6 first answers were correct. | Vor der Evaluation waren alle 6 ersten Antworten richtig. |
| Übungsdetail | Practice details for Dec 10, 2026 | Details zum Übungsstand vom 10.12.2026 |

Je Ansicht fünf Details einzeln geöffnet. Die Übungsdetails beschreiben den damaligen Stand. Ohne Nutzungsbeleg steht bei den drei Hilfen „Unknown“ bzw. „Keine Angabe“. Quelle, Zielnachweis, Erklärung und Elternhilfe stimmen in allen drei Ständen nach Vereinheitlichung der Leerräume überein. Die Prüfsummen beziehen sich auf die in der Sprachprobe gebildeten Textgruppen.

| SHA-256 | Ergebnis |
|---|---|
| `7fdc6d143c67a287ef30593e18d48856c0473189110b2faadb13c8db57c00c64` | Quelle, Zielnachweis, Erklärung und Hilfe aller drei Stände |
| `2563b9242503fa3efc586735dddecbc43eea2c16a9d211916c91fefc72b1f50a` | Verglichene Zeilen und Übungsdetails der beiden Endstände |
| `b079d85f1890acbf2f1d66c43c0dd1c12395a65abc6fdff9a094f5ca3cf30bfd` | Dieselben Bereiche vor N01 |

**Z06-A4 und S06-A4.** 17 Testdatensätze im Replay je Sprache einschließlich A1–A3. Gleiches, fehlendes oder späteres Datum und fehlende Schule ohne neue Vorher-Aussage. Bei Noël und Schul-M 4 von 6 richtig, 67 %, BQ-C. Derselbe Trefferwert ohne Namen mit Schul-RS. Die Einzahl bei nur einer gewerteten Aufgabe stimmt. Bei vorab gezeigter Lösung setzt die Karte keine Antwort voraus. Die 34 Ausgaben beider Endstände mit bereinigtem Verlaufstext sind bytegleich, SHA-256 `d57e05c6af0ab85bd71943a85eac968e2e4c346a656b0a4e260f65b6310bfec9`.

**Abgrenzung und Regression.** N01 allein behält die bisherige [FAQ zur Farbe Grau und die Konzepttexte](../../2026-12-16-f018-r02/lexa-abgleich.md). Die Änderungen dazu gehören zu #469. Auf der lokalen Kombination bestanden L1–L16 in beiden Sprachen. Die 32 Protokollzeilen sind bytegleich mit #469. Die gesonderten Infotexte `overview` und `school` verwenden weiterhin „6 own answers“ bzw. „6 eigene Antworten“. In der Elternübersicht und im Fach Maths gab es dafür keinen Auslöser. Am N01-Kandidaten bestanden gegen R07.2 zusätzlich 22 Referenzvergleiche, 14 Schulquellen mit Rückweg und 44 Sprachvarianten.

**Erstläufe.** Der erste Abruf der Vorlage wartete auf die noch eingeklappte Quest. Nach Öffnen von Time & Numbers war die Karte sichtbar. Zwei Vorläufe am Zwischenstand 58837d7b scheiterten am Hashwechsel während der Prüfung und zählen nicht als Nachweis.

**Zusatzprobe.** Die Zwischenstände fd78f5ac und a02fb6d2 bestanden die Zeitfälle A1 bis A3. LEXA bestätigte den Befund von Argus. Ein Tippaufruf am 11.12. ließ bei Übung am 10.12. und Schul-M vom 12.12. die falsche Reihenfolge bestehen. Auf beiden korrigierten Ständen steht das frühere BQ-C mit 4/6 und 67 % zuerst. Der Tipp ist weiterhin einmal unter „Help recorded across this topic“ bzw. „Protokollierte Hilfen im gesamten Thema“ erfasst.

**Prüfgrenzen.** Synthetische Elternansicht, keine Prüfung realer Geräte, Safari, VoiceOver, Rechtewechsel oder Auslieferung durch LEXA. Die unabhängige Abnahme obliegt Atlas0-BQ.
