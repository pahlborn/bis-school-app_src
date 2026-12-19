# [BQ:477-F019:RA:RA_AGREED:V8] · F01 · 17.12.2026

**1 · Auftrag und Stand** · Argus, /root/argus_f019, für Atlas1-BQ. Unabhängige Prüfung zu [#477, Nachtrag F01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819702046), BQ-PI03-E03 „Fach und Lernverlauf“, Ziel R01 unverändert. Repository pahlborn/bis-school-app_src, Zweig atlas1-bq/u01-elternuebersicht-v1. UTC am 17.12.2026 ab erster Zeitmessung 20:30:26, Dreiervergleich 20:34:47–20:35:07, Modultests 20:35:43–20:35:53. Unveränderliche Produktstände

- U01 #478 · `da1e834205db4a29328c2df27512e5c9053d151f`
- Zwischenstand · `5a1a373ecd602c88f7cf775a454f44bd616d0402`
- Korrektur · `f999dc247747cf19a751ff27fac7a0e8d792b085`
- Prüfstand · `803cb0b96c4e3ca841b4531bdee3e9c639047629`. Nur neun Prüfdateien ergänzt oder angepasst. Die Hashwerte des Arbeitsbaums vor und nach dem Testlauf stimmen mit diesem Commit überein. Abgleich um 20:36:41 UTC in `testdelta.sha256` dokumentiert.

**2 · Urteil** · PASS_WITH_NOTES. Im geprüften Umfang ist der Befund behoben. Die unabhängige Prüfung der Anzeige im Browser sowie die CI gehören zur getrennten Gesamtabnahme.

**3 · Umfang** · Vollständige Produktdifferenz und Teständerungen gelesen. Skill review-agent-argus mit Prüfvertrag. 14 Prüfsummen der beigefügten Referenzen bestätigt, Startregeln 1–4 und §3, ATLAS-EL R03 @6b321cdf, BQ-Anweisungen, Register R02 und Textleitlinie @236c22d5 angewandt. Eltern und berechtigte Erwachsene, fachübergreifende Statusdarstellung. S01 R01 schützt vor einer Diagnose aus früherem M/E bei neuerem C. S11 R02 vermeidet eine zweite Statuszeile. Der originale Schulbegriff und die Herkunft der Evaluation bleiben erhalten. Keine Mathematikerklärung oder Bewertung offener Profile. F01 hat den älteren Hinweis in R07.21 Zeile 1200 und PI-Abgleich 03-A ersetzt.

**4 · Befund A01 · MAJOR · confirmed · behoben durch Atlas1-BQ** · Bei 5a1a373e entfiel in `index.html:5493` auch der Aufruf von `focusTopics()`. Bei automatischem Fokus ruft er über `focusAuto`, `activeGapQuests` und `openGaps` gegebenenfalls `gapSave` auf. Ein Fach ohne offene Karten hat keinen zweiten Aufruf über eine Quest. Synthetische Gegenprobe mit Schul-C für M-N1, zwölf gewerteten Einträgen, davon elf richtig, ohne gespeicherten Abschluss. Beim Aufruf von Library & Reading mit beiden Quests gesperrt fehlten Datum und Verbrauchsgrenze. In f999dc24 steht der Aufruf wieder nach der Rechteprüfung vor dem Aufbau der Karten (`index.html:5490–5497`).

| Eltern · leeres Fach | U01 | Zwischenstand | Korrektur |
|---|---|---|---|
| Abschluss und verbrauchte Antworten, beide Bauarten | 13.12. / 12 | fehlt / 0 | 13.12. / 12 |
| Ereignisse gap_state für Abschluss im Testbau | 1 | 0 | 1 |
| Kontrolle Maths mit Karten | 13.12. / 12 | 13.12. / 12 | 13.12. / 12 |

Bei der Lehrkraft mit beiden Freigaben blieb die Speicherung in allen Fällen aus. Der entfallene Baumaufruf selbst berechnete nur eine Ansicht (`src/module/wissensbaum.mjs:23–30`). Baumereignisse und Kinderschreibrechte bleiben getrennt.

**5 · Abnahmematrix** · Die Angaben beziehen sich auf meine lokalen Prüfungen mit synthetischen Daten unter Node 24.22.3.

| Kriterium | Status | Beleg |
|---|---|---|
| Z01 · Früheres M/E mit und ohne Datum, neueres C, unveränderte Stufen M/E, fehlende Einzelbelege | passed | DE/US, Bauarten live und test. 19 Karten je zugelassenem Fall. Nach Abzug nur des früheren Kopfzusatzes liefert der Fachrenderer bytegleiche Ausgaben inklusive Themenzeichen, Pausen und Verlauf. |
| Rechte, Fokus, Lernzielbestätigung | passed | A01 und Rollenvergleich. Eltern mit und ohne Baumdaten, Lehrkraft mit Lernfreigabe bzw. beiden Freigaben, Admin mit beiden. Keine Karten bei reiner Schulfreigabe, Ablauf oder Widerruf. Keine Übungsblätter für Leseberechtigte. |
| Z02 · Kinderbaum, Erstdaten, Dialog, SVG | passed | Gleiche Prüfsummen für Baumdaten und Kinderausgabe, drei Blätter und zwei Früchte. Erhalt und Wiederholung durch Modultests geprüft. |
| Erhalt bestehender Schutzprüfungen | passed | Neun Testdateien geprüft. Fokus über Auswahl bzw. Berechnung, M-Füllfarbe am tatsächlichen Element `.qh-bar > i`, Quellprüfungen auf die neue Fassung begrenzt. 23/23 Modultests, `guard.tap`. |
| S01/S02 · Sichtprüfung, zugängliche Ausgabe, Direktaufruf und Kindwechsel im Browser | not tested | Browserprüfungen als Quelltext geprüft. Ausführung und Bildvergleich durch Sentinel und Nova gesondert belegen. |
| Vollständige Regression, Testbuild, CI | not tested | Bei Atlas1-BQ nachzuführen. |

**6 · Grenzen und Reproduktion** · Der Node-Sandbox-Vergleich prüft erzeugte Inhalte und Speicherzustände. Eine erste Erweiterung der Probe übergab die Sprache unkodiert, was an der DE/US-Vorbedingung auffiel. Nach JSON-Kodierung lief die vollständige Matrix. Die neue Projektprobe `f019.test.mjs` greift die Argus-Gegenprobe auf und zählt dafür als Regression. Den unabhängigen Nachweis liefert der Vergleich an den drei tatsächlichen Ständen. Keine echten Konten, kein GitHub-Schreibzugriff, kein Geräteversuch.

```bash
TZ=UTC node vergleich.mjs /pfad/da1e834 /pfad/5a1a373 /pfad/f999dc2
# Im Repository mit der ergänzten Testfassung und vollständiger Git-Historie
sha256sum --check /pfad/zur/Beilage/testdelta.sha256
TZ=UTC node --test --test-concurrency=1 --test-reporter=tap tests/module/{f019,i01-guard,u01-guard,f017-guard,f018-guard,elternuebersicht,wissensbaum}.test.mjs
```

**7 · Auswirkungen** · Geändert sind die Ausgabe der Elternköpfe samt zugehöriger Formatierung und die Prüfungen. Keine Schnittstellen- oder Speichermigration. F-020 und #479 ausgeklammert. Frühere Freigaben und R07.21 dienen als Referenz.

**8 · Offene Entscheidungen** · Keine fachliche Rückfrage aus dem geprüften Umfang.

**9 · RA_AGREED** · Gilt für 803cb0b9 mit Produktstand f999dc24. Atlas1-BQ ordnet die übrigen Nachweise zu. Bei Abweichung die Differenz prüfen. Keine Freigabe für Merge oder Auslieferung.
