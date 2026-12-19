# [BQ:477:F020:QA:QA_REPORT:V1] · Sentinel · Z01

## 1. Auftrag und Stand

Atlas1-BQ → Sentinel `/root/sentinel_f020` · Auftrag [BQ:477:F020:QA:01] · 18.12.2026 UTC · Beginn 08:27:22, Empfang 08:27:33, letzter Browserabschluss 08:32:09, Kontrollprüfung 08:32:37. Zeiten aus der Linux-Shell und der Node-Uhr. Kosten unbekannt.

Big Quest, pahlborn/bis-school-app_src, #477 F-020 F01, PI 03 R01, E03, 03.03, 03-B. Ziel unverändert. Unabhängige lokale Browserregression für die Übungsdetails der Eltern und der Lehrkraft mit Lernfreigabe. Beide Arbeitskopien mit abgelöstem HEAD.

| Stand | Commit | SHA-256 index.html |
|---|---|---|
| Vor, #478 | a124646f0365ec9583cce97c939cec94d606fab6 | 482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7 |
| Nach, Z01 | 6df312dbe9647e3386e82bf0e23d77c9850cd862 | fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8 |

17/17 Prüfsummen im übergebenen Referenzsatz bestätigt. Stand.txt, Start.txt Regeln 1–4 und §3, F020, K01, U01, ATLAS-EL R03 @6b321cdf, BQ-AGENTS, Register R02 und Textleitlinie @236c22d5 gelesen. Das Register wurde auf die fachübergreifende Statusanzeige am Beispiel Mathematik angewandt. BQ-S01 R01 verlangt belegte Aussagen. Fehlende Antwortdaten blieben unbekannt. BQ-S11 R02 vermeidet doppelte Angaben. Die Übungsdetails enthalten keine konkrete Wiederholungsaufgabe. Gegenprobe zu BQ-S02 R01 mit geänderter Aufgabenstellung, fehlender Antwort und geänderten Zahlen. 7.309 ist wegen der 9 ungerade, 7.312 wegen der 2 gerade. Keine fachliche Abnahme der Elternhilfe. S03, S04, S10 und S20 bleiben offen.

## 2. Urteil

**PASS für den beauftragten Z01-Vergleich samt Regression.** 88 von 88 Paaren stimmen in Anzahl und übrigen Details überein. Vorher standen in 40 Ansichten 64 konkrete Beispiele. Nachher war keines mehr im Übungsstand. Die gemeinsame Prüfung von Z02 mit #479 bleibt offen.

## 3. Abdeckung

Je Fassung elf Zustände × zwei Rollen × zwei Sprachen × zwei Fenstergrößen. Wiederholte Ansichten zählen einzeln. Beide vorhandenen Rubriken wurden gemeinsam geöffnet, soweit vorhanden. Getrennte Zusatzprobe mit einem tatsächlichen Klick im synthetischen Kinderkonto und Sprachwechsel im Elternkonto. Keine übersprungenen oder blockierten Pflichtfälle für diesen Teilauftrag. Ein ungültiger erster Zusatzlauf ist unter 6 dokumentiert.

## 4. Prüfmatrix

| Kriterium | Test-ID in Rohbelegen | Status | Soll und beobachtetes Ergebnis je Stand |
|---|---|---|---|
| Z01 Anzahl | ZERO, ONE, TWO, FOUR | passed | 0 ohne Zeile, 1 im Singular, 2 und 4 im Plural. Eine zusätzliche andere Quest zählt nie mit. Bei 4 blieben alle vier gezählt. |
| Z01 Grenzen | NO_RESPONSE, CHANGED_TASK, NO_LOG, MIXED | passed | Fehlende Erstantwort, unpassende ID und fehlendes Protokoll lassen eine Vormerkung bestehen. Zwei bei einer belegten und einer unbelegten Antwort. |
| Z01 Rest | DUE_ONLY, EMPTY und alle übrigen | passed | 72 sichtbare Zählzeilen, 80 vorhandene Detailblöcke, 8 leere Fälle ohne Block. Nur Vormerkung ohne Ergebnis bleibt sichtbar. Im DOM-Vergleich nach Abzug der alten Beispielliste und ihrer Überschrift stimmen alle 80 Detailblöcke exakt überein. |
| F-019 und Kind | alle 11 IDs | passed | 80 Wechsel über die Kinderauswahl. Kopf ohne alte Marken, auch im zugänglichen Namen. Bei bewerteten Fällen 10/12 M für Alpha und 8/12 C für Beta. Baumdaten mit M-Datum bzw. früherem E ohne Datum. |
| Rechte | teacher, revoked, expired | passed | Lernfreigabe erlaubt Vorschau. Blatt und Evaluationslink fehlen bei Lehrkraft. Widerruf vor Start und Ablauf während der Vorschau führen je viermal zur fokussierten Sperrmeldung. Die Themenkarte des anderen Kindes bleibt geschlossen. |
| Rückkehr | RETURN, focusDelta | passed | Beenden und Browser-Zurück je achtmal, Blatt und Übersicht je viermal. Fokus am Auslöser, Abweichung 0 CSS-Pixel bei maximal 2 erlaubt. Beide Rubriken nach Vorschau weiter offen. |
| Daten | stored | passed | due, ev, attempts und treeLedger für beide Kinder vor und nach jedem Kartenweg identisch. |
| Eingabe bis Elternkarte | klick2.jsonl | passed | Fehlwahl erzeugt eine Antwort und eine automatische Lösung, eine offene Wiederholung für den Folgetag. DE/US-Zähler erhalten. Das konkrete Beispiel entfällt. |
| Z02 | gemeinsamer Stand #479 | not tested | Ausdrücklich ausgenommen, keine Kombination und keine Ersatzhilfe. |

## 5. Ausführung und Reproduktion

Linux, Python 3.12.14, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless. Je Stand die lokalen Helfer aus tests/app-hilfen.mjs und tests/konten-hilfen.mjs mit appLesen, lokaler Bauart live und synthetischen Konten über 127.0.0.1. Externe Browseranfragen blockiert. App-Zeit 16.12.2026 12 Uhr UTC. Browserkonten per Login und Ersteinrichtung, Daten der Matrix direkt je Kind im lokalen Speicher. 390 × 844 mit Touch-Emulation und dunkler Präferenz, 1280 × 980 mit Tastatur und heller Präferenz, jeweils DE und US. Zusatzprobe 820 × 1100, synthetische Aufgabe über bridgeNext bereitgestellt. Antwort, Protokoll und Vormerkung entstanden durch den Klick in Maths → Numbers.

Aus einem beschreibbaren QA-Ordner mit den beigefügten Skripten ausführen. Die Variablen VOR und NACH bezeichnen saubere Arbeitskopien der genannten Commits mit vollständigen Modulen und Tagesdaten. Playwright und Chromium wie oben bereitstellen. Die Ausgabedateien müssen neu sein. Die beigefügte Kopie von reap.py entspricht dem verwendeten lokalen Prozesshelfer.

```bash
export TMPDIR="$PWD" NODE_USE_ENV_PROXY=0
python3 reap.py node f020-pruefung.mjs "$VOR" "$NACH" neu-matrix.jsonl
python3 reap.py node f020-klick.mjs "$VOR" "$NACH" neu-klick.jsonl
gzip -dc probe1.jsonl.gz
```

Matrix 08:30:15–08:31:58 UTC, 103,342 s, Exit 0, erster Lauf. Rohdaten in probe1.jsonl.gz mit Skript-, Eingabe- und Modulbau-Prüfsummen, Fällen und Rückkehrwerten. Zusatzprobe V2 08:32:03–08:32:09, 6,650 s, Exit 0. Die Rohbelege enthalten keine echten Personen, Zugangsdaten oder kompletten HTML-Quellen.

## 6. Erstabweichung

**invalid** im Zusatzlauf V1, 08:31:32–08:31:37 UTC, 4,383 s, Exit 1 auf a124646f, klick1.jsonl. Der Prüfaufbau erwartete für einen Fehlklick bei zwei Optionen genau einen Rohdatensatz. answerMC und showWorked schreiben zusätzlich die automatische Lösungsanzeige. V2 prüft zwei getrennte Datensätze mit derselben Aufgaben-ID, die sichtbare Lösung, eine gezählte Antwort und eine Vormerkung. Gleiche Aufgabe, identische Klicks und Sollwerte der Oberfläche auf beiden Ständen. Rückwärtsanwendung von klick-v1-zu-v2.diff rekonstruiert V1 bytegenau. Keine Produktabweichung beobachtet.

## 7. Regression und Kompatibilität

Chromium mit den angegebenen Browserkonfigurationen. Keine Aussage über Safari, reale Geräte, 150 % Schrift, andere Fächer oder einen vollständigen Kinderbereichstest.

## 8. Unversehrtheit

Beide Arbeitskopien vor und nach den Läufen sauber, SHA und HTML-Prüfsummen bestätigt. Browserkontexte sowie lokale Testserver geschlossen. Temporäre Browserprofile entfernt. Nur QA-Dateien im eigenen Bereich. Keine Produktänderung oder externe Aktion.

## 9. Beleggrenzen

Lokaler Funktionsnachweis. Keine Bereitstellung, keine Prüfung der gemeinsamen TEST-Instanz, kein CI- oder Bildurteil. Der vorhandene Hilfetext wurde per Prüfsumme auf Gleichheit verglichen. Das ist keine Abnahme der neuen Hilfe.

## 10. Übergabe

Atlas1-BQ erhält die Ergebnisse für 6df312dbe9647e3386e82bf0e23d77c9850cd862. Gemeinsamen Stand erst nach positiver unabhängiger Rückgabe von Atlas1-D zu #479 prüfen. Keine Merge-, Auslieferungs- oder Nutzerfreigabe.
