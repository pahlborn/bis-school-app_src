# Argus · F-020 · Z01/S01

**[BQ:477-F020:RA:RA_AGREED:V1]** · Auftrag [BQ:477:F020:REV:01] · Atlas1-BQ → /root/argus_f020 · 18.12.2026 UTC. Erster lokaler Zeitbeleg 08:27:15, Empfangsprüfung 08:27:21, Produktabgleich 08:28:27, letzter Prüflauf beendet 08:33:12. Eigenmeldung der Rolle.

**PASS_WITH_NOTES für Z01/S01.** BQ-PI03-E03 · 03.03 · 03-B. Ziel unverändert nach PI 03 R01 und [#477 F01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7834720136). Z02/S02 und die Gesamtabnahme bleiben offen.

## Umfang

pahlborn/bis-school-app_src · atlas1-bq/u01-elternuebersicht-v1. Ausgang `a124646f0365ec9583cce97c939cec94d606fab6`, Produkt `6df312dbe9647e3386e82bf0e23d77c9850cd862`, mit Tests `1d6e8d1cd86393c96db6659285ec4aa88d8963bf`. Vollständiger Diff mit vier Produktblöcken und vier Testdateien. Prüfsummen der beiden index.html in vergleich.log.

17/17 Übergabeprüfsummen bestätigt. Regeln 1–4 und §3, ATLAS-EL R03 @6b321cdf, Projektanweisungen, Register R02 und Textleitlinie @236c22d5 gelesen. Fachübergreifende Statusanzeige für Eltern und berechtigte Lesende. S01 R01 trennt Zahl und Antwortbeleg. S11 R02 vermeidet doppelte Ansprache. S02 R01 grenzt Mathehilfen auf belegte Originale ein. Bei der synthetischen Erstwahl 8.150 ist nur 8.149 ungerade. Beide Werte entfallen hier. Für die spätere Hilfe bleiben Lösung und Zuordnung separat nachzuweisen. Keine neuen Fachtexte, keine Abnahme offener Profile.

## Befunde

- **RA-01 · NOTE · confirmed.** index.html L4764–4765 definiert noch answerText und responseText. Im geprüften App-Code gibt es nach Wegfall von parentReviewExample keine Aufrufe. Kein Anzeigeeffekt, kein Änderungsbedarf für F-020. Atlas1-BQ kann das bei späterer Pflege berücksichtigen.
- **RA-02 · NOTE · confirmed.** #479 separat gelesen bei `fefc1bd91a9e16e0b349851e5d2b5b6c13454237`. In index.html L5662 besteht der Altaufruf. Ein späterer Rückfall würde die Beispiele doppeln. Atlas1-BQ prüft nach positivem Urteil von Atlas1-D die gemeinsame Fassung, beide geöffneten Rubriken und die Quellprüfungen erneut. Keine Kombination vorgenommen.

## Abgleich

| Kriterium | Ergebnis | Beleg |
|---|---|---|
| Z01 · richtige Anzahl, übrige Details erhalten | passed | index.html L4791–4835 und 4872 zählen alle Vormerkungen zum Thema, auch bei fehlender Zuordnung und zukünftigem Termin. Null ergibt keine Zählzeile. |
| S01 · keine konkreten Wiederholungen in Details | passed | vergleich.log · 264 Vergleiche der ganzen Fachansicht. Bei 120 Fällen enthielt der frühere HTML-Code zusammen 192 Listeneinträge. Nach Abzug nur der alten Blöcke stimmen die SHA-256-Werte paarweise überein. |
| Rechte, Kindbezug und gespeicherter Stand | passed | L3196, 5455–5474, 6102, 6773, 6784. Zusätzlich 24 Wechsel A→B→A und 48 Ablehnungen ohne Lernfreigabe, bei Widerruf, Ablauf oder fehlender Freigabe. Schaltfläche zur Vorschau für Berechtigte, zum Blatt nur für Eltern. Vergleich der Lern- und Blattdaten vor und nach Ausgabe. |
| F-019 im betroffenen Pfad | passed | L5461 vor Auswertung. Questkopf ohne frühere Zusätze, Lernverlauf erhalten. |
| Schutzwirkung | passed | schutz.log · 5 Quellprüfungen und 2 gezielte Chromium-Tests erfolgreich. Dieselben neuen Tests am Vorgänger mit erwarteten Fehlern in sohelfen.test.mjs L102 und stand7-c.test.mjs L157. |
| Z02/S02 gemeinsam | blocked | Abhängigkeit #479. Zuordnung, Auswahl, Status, Ersatzfall und Rückwege am gemeinsamen Stand offen. |

## Beleggrenzen und Auswirkungen

Lokale VM mit synthetischen Konten, eingesetztem Sitzungskontext, 11 Zuständen je Thema, Zahlen, Kräfte und Anleitung, DE/US, zwei Rollen und beiden Bauarten. Die Browserläufe prüfen die gezielt geänderten Fälle der lokalen Bauart live. Keine eigene Prüfung der Gesamtsuite, CI, Auslieferung, echten Geräte, Familien oder gemeinsamen Hilfe. Keine Änderungen an Aufgaben, Datenformaten, Lernlogik, Rechten, Kinderansicht oder Dokumentation im Diff. Keine Migration.

Bei der Vorbereitung fehlten im Teilcheckout Dateivorlagen für den Build. Für die Gegenprobe fehlte anfangs advent-grafiken.json. Die Skripte laden die benötigten Dateien aus den jeweiligen Git-Ständen. Die erste Suchregel traf auch die bestehende allgemeine Frage „Which number is greater?“. Eingrenzung auf die konkrete Testfrage, Zahlen und Marker. Der unabhängige Vergleich des gesamten übrigen HTML blieb bestehen.

**Offene Entscheidung** · Keine neue Nutzerentscheidung. **RA_AGREED** gilt für den geprüften Teilstand 1d6e8d1c. Atlas1-BQ hält den gemeinsamen Auftrag bis zum gesonderten Nachweis offen.

## Wiederholung

Node 22.24.0, Git-Verlauf, Playwright 1.56.1 mit Chromium. Im Checkout 1d6e8d1c ein leeres Unterverzeichnis verwenden, damit Node die installierten Abhängigkeiten findet. Beide Skripte erzeugen lokale Prüfordner. Die Logs enthalten die kompakten Resultate.

```bash
node /pfad/zur/beilage/vergleich.mjs ..
bash /pfad/zur/beilage/schutz.sh ..
```
