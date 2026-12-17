# F-019 · S01 · Sichtvergleich der geöffneten Quest

Nova · BQ:477:F019:UX:01 · 17.12.2026 · [F01 in #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819702046) · BQ-PI03-E03 · Ziel unverändert. [U01 da1e8342](https://github.com/pahlborn/bis-school-app_src/tree/da1e834205db4a29328c2df27512e5c9053d151f) → [F-019 f999dc24](https://github.com/pahlborn/bis-school-app_src/tree/f999dc247747cf19a751ff27fac7a0e8d792b085). [R07.21](https://github.com/pahlborn/bis-school-app_src/tree/2e5af3d1442f42890b132bea399b055ca586a355) liefert das Gestaltungsmuster. Der Nachtrag F01 aktualisiert den dortigen offenen Arbeitsstand.

**Sichtbefund.** In „Time & Numbers“ folgt auf den Untertitel direkt der Lernverlauf. Der Abstand zur Trennlinie beträgt in allen 320 Ansichten 22 px. Zuvor belegte die Zusatzzeile bei 100 % Schrift 27,23 px und bei 150 % je nach Umbruch 36,86 oder 65,72 px. Sie entfällt in 256 Ansichten. Die 64 Kontrollen ohne bisherigen Zusatz behalten ihren Abstand. Die aktuellen Themenmarkierungen einschließlich M und E und der Lernverlauf stimmen vor und nach der Änderung in Text und DOM überein. Untertitel, Umbrüche und Zeilenzahl blieben gleich. Keine Worttrennung im Untertitel und kein horizontaler Überstand der gemessenen App-Bereiche.

## Vergleichsbilder mit synthetischen Daten

| Fall | R07.21 | U01 | F-019 |
|---|---|---|---|
| M → C · 11/14 · DE 390 hell | [Muster](R07.21/MC-390-de-light-100.png) | [vor](vor/MC-390-de-light-100.png) | [nach](nach/MC-390-de-light-100.png) |
| M → C · US 320 dunkel 150 % | [Muster](R07.21/MC-320-en-dark-150.png) | [vor](vor/MC-320-en-dark-150.png) | [nach](nach/MC-320-en-dark-150.png) |
| M → C · 11/14 · DE 820 hell 150 % | [Muster](R07.21/MC-820-de-light-150.png) | [vor](vor/MC-820-de-light-150.png) | [nach](nach/MC-820-de-light-150.png) |
| M bleibt · 11/12 · US 1280 dunkel | [Muster](R07.21/MM-1280-en-dark-100.png) | [vor](vor/MM-1280-en-dark-100.png) | [nach](nach/MM-1280-en-dark-100.png) |
| M in Pause · DE 390 dunkel | [Muster](R07.21/Pause-390-de-dark-100.png) | [vor](vor/Pause-390-de-dark-100.png) | [nach](nach/Pause-390-de-dark-100.png) |
| M ohne Einzelbelege oder Datum · DE 320 dunkel | [Muster](R07.21/M0-320-de-dark-100.png) | [vor](vor/M0-320-de-dark-100.png) | [nach](nach/M0-320-de-dark-100.png) |
| E → C · US 320 dunkel 150 % | Zusatzfall | [vor](vor/EC-320-en-dark-150.png) | [nach](nach/EC-320-en-dark-150.png) |
| E bleibt · DE 1280 hell | Zusatzfall | [vor](vor/EE-1280-de-light-100.png) | [nach](nach/EE-1280-de-light-100.png) |
| E → C ohne Einzelbelege und Baumdatum · US 390 hell | Zusatzfall | [vor](vor/E0-390-en-light-100.png) | [nach](nach/E0-390-en-light-100.png) |

**Gestaltungsabgleich.** 224 Kombinationen aus den sieben Musterfällen Z02, Z01, Z04, Z12, Z11, Z08 und Z07. Untertitel, Schrift, Farbe, Abstand, Trennlinie und sichtbarer Verlaufstext stimmen im Abgleich mit R07.21 überein. Die App umrandet die Schuleinstufung wie zuvor. Das eingebettete Muster zeigt eine Füllfarbe. Bei 320/390/820/1280 px sind die App-Karten 254/324/486/786 px und die Musterkarten 238/308/714/820 px breit. Bei 820 px und 150 % Schrift benötigen beide Sprachen im Muster eine Zeile, in beiden App-Ständen zwei. Bei 320 px DE und 150 % Schrift benötigt der Untertitel im Muster vier Zeilen, in der App drei. Der Überstand in zehn solchen Musteransichten tritt in der App nicht auf. Im US-Bild mit 320 px und 150 % Schrift stehen „C 50%“ und „M 80%“ im Balken bereits vorher eng beieinander. Der Lernverlauf bleibt auftragsgemäß unverändert.

**Wiederholung.** Die erste Messreihe erfasste 320, 390 und 1280 px. Für die vollständige U01-Matrix wurden beide App-Stände und R07.21 mit allen vier Breiten neu gemessen. Alle 648 zuvor gemessenen Zeilen stimmen mit der Wiederholung überein.

**Eingabe und Gegenprobe.** Lokales synthetisches Elternkonto → Maths → Time & Numbers öffnen. Die vorhandene F-018-Prüfhilfe liefert Fallwerte und Datum 13.12.2026. Abweichend davon erhalten die drei E-Fälle zunächst 5/6 auf Klassenstufe und 4/4 auf Stufe 3. Ein weiterer Fehlversuch auf Klassenstufe führt zu C bei 5/7. E0 behält die gewerteten Einträge und lässt die Einzelbelege und das Baumdatum weg. Weitere Kontrollen sind Schule M mit aktuellem C und undatiertem Baumerfolg, drei Einträge und leere Daten. 10 Fälle × DE/US × hell/dunkel × 320/390/820/1280 px × 100/150 % berechnete Schrift. Chromium lokal mit Touch-Simulation. Die 150-%-Probe setzt Schriftgrößen im Browser. Geräte, Browserzoom, Vorlesesoftware, Rechte, Kindwechsel und Kinderansicht sind außerhalb dieses Sichtvergleichs.

**Registerbeleg.** Empfang 20:28:35 UTC · ATLAS-EL R03 und §3 @6b321cd · BQ-AGENTS, [Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md) und Textleitlinie @236c22d gelesen, übergebene Prüfsummen bestätigt. Fachübergreifende Statusdarstellung für Eltern · Nova prüft die visuelle Zuordnung. S01 R01 trennt frühere Erfolge vom aktuellen Stand, geprüft an M/E gefolgt von C. S11 R02 vermeidet Doppelungen, geprüft bei bleibendem M/E und fehlenden Einzelbelegen. Englische Stufenbegriffe und Datumsangaben bleiben im Verlauf erhalten. Keine neue Lernaufgabe, keine Freigabe. Rückgabe an Atlas1-BQ für Atlas0-BQ.

## Nachvollziehen

[Ergebnis](Ergebnis.txt) · [Vorher](vor/run.json) · [Nachher](nach/run.json) · [Muster](R07.21/run.json). Die Laufdateien protokollieren Zeiten in UTC, Versionen, HTML- und Eingabeprüfsummen. Daneben stehen Messreihen in rows.tsv und die über Schlüssel zugeordneten Texte in texts.tsv. [Messskript](vergleich.mjs) und [Paarprüfung](pruefen.py) mit Node 22, Playwright samt Chromium und Python 3. In einer Arbeitskopie des Belegordners die Variablen auf die zwei sauberen Checkouts und die R07.21-HTML-Datei setzen. Playwright muss für Skript und beide Checkouts verfügbar sein.

```sh
node vergleich.mjs vor "$VOR" . da1e834205db4a29328c2df27512e5c9053d151f
node vergleich.mjs nach "$NACH" . f999dc247747cf19a751ff27fac7a0e8d792b085
node vergleich.mjs R07.21 "$MUSTER" . 2e5af3d1442f42890b132bea399b055ca586a355
python3 pruefen.py
```
