# Argus · K01 R01 · F-019 und F-020

**[BQ:477-U01-K01:RA:RA_AGREED:V1] PASS_WITH_NOTES** für den [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7837709221) an Atlas1-BQ. PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B. Bei `594d8b75a77bbb8c13b5beb51f081e9bdad9e375` auf #478 bleiben Übungsstand und konkrete Bearbeitung getrennt. Elternstände #478 `282e0082`, #479 `4421d18c`, Basis #475 `3967a661`. Vollständige SHA in roh.log.

Argus /root/argus_f020 · Eigenmeldung 18.12.2026 UTC. Erster lokaler Beleg 10:30:46, Regelprüfung 10:30:51, letzter Browserlauf beendet 10:37:18. Z01 zuvor unabhängig geprüft. Keine Mitarbeit an Text oder App. 21/21 Referenzprüfsummen, ATLAS-EL R03 und §3 bei 6b321cdf, Rollen R01 bei 34546a6, BQ-AGENTS, Register R02 und Textleitlinie bei 236c22d5. Maßgeblich sind Abnahme #474, Elterntexte R02, R06 und R07.25 L1184–1185.

## Abgleich und Gegenproben

| Kriterium | Ergebnis | Eigener Nachweis |
|---|---|---|
| Zusammenführung und Schutz | passed | delta.py · Von 223 Pfaden gegenüber #478 stimmen 215 mit #479 überein. index.html und zwei Testdateien entsprechen dem bytegenauen Dreifachvergleich. Fünf manuell geprüfte Schutzdateien verbinden die bisherigen Prüfungen. Neun Quelltests bestanden. Lernlogik, Aufgaben, Daten und Rechte ohne Änderung gegenüber #478. Keine Migration. |
| F-019, Z01/S01, Z02/S02 | passed | stand.mjs · 20 Zustände × 2 Rollen × 2 Sprachen × 2 lokale Bauarten. Beide Rubriken in der VM geöffnet. Karte ohne Hilfe wie #478, Hilfe wie #479. Zählung 0/1/2/3, höchstens zwei belegte Beispiele in Listenfolge, Ersatzfall, Status, Kopf ohne alte Erfolgsausgabe. Acht A→B→A-Folgen, 16 Ablehnungen. |
| Rechte und Rückweg | passed | Fünf Chromium-Tests einschließlich Lehrkraft, Widerruf, gesperrter Quests, Vorschau, Beenden, Browser-Zurück und Blatt. Bildschirmgrößen 390 und 1280. |
| Auswahl gemäß R02 | passed | fach.mjs · Für die 416 synthetischen Eingaben Wortlaut direkt aus R02, Erst- und Sollantwort sowie Auswahl geprüft. Pro Sprache 206 konkret, 2 allgemein, 24 Quests, 74 Fälle, 110/112 Absätze positiv, davon 16 nur einmal. Keine positive Zuordnung zu 16.2 oder 22.4. |
| Nacharbeit 08.1 | passed | S01 R01 · Kind erklärt gerade und ungerade über die Endziffer. Frage nach der Ziffer ganz rechts. 89 endet auf 9, 90 auf 0. Neue Lösung vor Versuch verdrängt 89, nach einem Versuch bleibt dessen Antwort. Neue 87, spätere richtige 90, gleiche, andere und verdrängte Blattaufgabe geprüft. |
| Nacharbeit 16.2, 22.4 und 02.1 | passed | S02 R01 und S11 R02 · 19 Generatoraufgaben je Sprache, 42 konkrete und 15 allgemeine Hilfen bei falscher Erstantwort, 76 veränderte Eingaben abgewiesen. 305 allein begründet keine der vier Beschriftungen, Kontrolle 22.2 konkret. Tageszeit und Minuten unterscheiden, acht von zwölf Kontexten konkret. |

## Hinweise und Grenzen

- **RA-1 · MINOR · confirmed.** tests/module/ueh-r01.test.mjs L154. TEST-Bauart zunächst 13/14, sieben statt acht Blätter. Drei unveränderte Wiederholungen je 14/14. Bauart live 14/14. uhr.mjs zeigt auf allen drei Ständen bei gleicher Millisekunde eine statt acht IDs, bei 1 ms Abstand acht. index.html L4446 und ableitung.mjs L144 erklären den Effekt. Die IDs des ersten Fehllaufs fehlen. Empfehlung an Atlas1-BQ für den Testaufbau ist eine steuerbare Uhr mit 1 ms Fortschritt je Blatt. Keine Ausweitung des Produktauftrags.
- **RA-2 · NOTE · confirmed.** index.html L5103, 5525. Die Frage nach den Teilen der Summe führt zur Gegenrechnung. 450 + 450 ergibt 900, 600 + 500 ergibt 1.100, 650 + 350 ergibt 1.000. Erst „andere“ in der sichtbaren Aufgabe schließt 500 + 500 aus. Auch 600, 900 und 905 geprüft. Atlas1-BQ sollte die gemeinsame Anzeige bewahren. Die unbeteiligte Agentenprobe mit 800 hat Atlas1-BQ vorab gemeldet.
- **RA-3 · NOTE · confirmed.** L4968, 5674 ff. Frühstück und Dinner sind kontextübliche Zeitanker. Aufwachen um 6:50 reicht nicht. Unklare Blattherkunft kann gültige ältere Beispiele desselben Themas verdrängen. Atlas1-BQ übernimmt diese Grenzen aus #474.

Quellenregister 15a18394, SHA-256 eb9689ad…affab gelesen. Ontario Curriculum Mathematics 2020, Grade 3, Teil 1 PDF S. 75, 77–79 B1.1, 100, 102, 110–112 B2.3/5 und Teil 2 S. 41–42 E2.6. Facchinetti, Oxford Mathematics PYP 3, 2019, Druckseiten 2–3, 6–8, 12, 30, 44–46. Registerbeleg für Zerlegung, Endziffer, Erklärung und AM/PM. Erratum 692 − 687 = 5 berücksichtigt. Keine Original-PDF-, Familien-, Geräte-, Gesamtregressions- oder CI-Prüfung. S03/S04/S10/S20 offen. VM mit synthetischer Sitzung, keine Live-Daten. Im Vorlauf war die Zugriffsprüfung nur in #478 und im gemeinsamen Stand vorhanden. Ein erlaubter Hinweis auf Kind B bei gesperrtem Kind A blieb zulässig. Zwei identische Workflow-Deltas waren bereits in beiden Elternständen enthalten.

Keine neue Nutzerentscheidung. **RA_AGREED** für den beschriebenen Umfang. Atlas1-BQ gibt an Atlas0-BQ zur Gesamtprüfung zurück.

## Wiederholung

Node 22.24.0, Playwright 1.56.1, Git 2.56.1, Python 3. Pfade für die drei sauberen Checkouts und die R02-Datei einsetzen. Die Läufe überschneiden sich.

```bash
python3 delta.py "$nach"
node stand.mjs "$vor" "$worker" "$nach"
node fach.mjs "$nach" "$r02"
node uhr.mjs "$vor" "$worker" "$nach"
node --test "$nach"/tests/module/{f017-guard,f018-guard,stand7-guard,i01-guard,u01-guard,ueh-r01}.test.mjs
BQ_BAUART=test node --test "$nach"/tests/module/ueh-r01.test.mjs
node --test "$nach"/tests/module/{ueh-browser,u01-wege}.test.mjs
```
