# LEXA · Sprachprüfung zu #467 · 17.12.2026

PI 03 · BQ-PI03-E02 · Ziel R01 unverändert · F01 · US01 R02 und US02 R01. Sprachabgleich mit R07.10 (Zeilen 1427, 3252, 3402–3431), Textleitlinie und Handbuch. Synthetisches Elternkonto, Chromium, 390 CSS-Pixel. Die [Sprachprobe](Sprachprobe.md) enthält die Konsolenaufrufe und die getrennten Datensätze.

| Prüfung je Sprache | [main 793b95c5](Altstand.jsonl) | [Kandidat und lokale Integration](Ergebnis.jsonl) |
|---|---|---|
| L1–L4 · Übungszweck, Einzahl, Legende, zugängliche Herkunft von Time & Numbers in Kachel und Themenzeile | 4 Abweichungen | 4 erfüllt |
| L5–L7 · FAQ Farben, Handbuch Steuerung und Übungsstand, dieselbe Zeile zum Schließen | 3 Abweichungen | 3 erfüllt |
| L8 · Rücksprung zum Handbuchlink und Browserfehler | erfüllt | erfüllt |
| L9–L10 · Verknüpfte Hilfe zum Startwert einschließlich Detailkapitel | „6 eigene Antworten“ in drei Sätzen | jeweils gewertete Einträge |
| L11–L15 · 5/10, 3/3, 4/4, 1/1 und 0/2, M/E/RS/C/– in gleicher Folge, zusätzliche Fachnamen, leere Liste und Deutsch 0/1 | neue Struktur hier nicht geprüft | 5 erfüllt |
| L16 · Vorschau bei einer gesperrten Quest | „1 Quests“ und „1 quests“ | „1 Quest“ und „1 quest“ |

Die Markierung mit grauem Strich bezeichnet die fehlende Einstufung. Auch nach den ersten Übungen kann die Einstufung noch fehlen. Wo der Verlauf ausdrücklich keine Übungsdaten enthält, bleibt die Aussage „Noch nicht geübt“ im Ausgangsprodukt sinnvoll. Eine angezeigte Lösung kann auch ohne eigene Antwort zählen. Beide Sprachfassungen erhalten diesen Hinweis und den Hinweis zur Pause von mehr als 21 Tagen.

## Erstbefunde und Nachprüfung

- Vorher waren L1–L7, L9 und L10 je Sprache rot. Der erste Versuch für L10 lief beim Öffnen eines verdeckten Unterkapitels in ein Zeitlimit. Erst der korrigierte Aufruf für die Hauptkapitel belegte den Textbefund.
- Im ersten Kandidaten und seiner Integration waren L1–L15 je Sprache grün. Bei Deutsch 0/1 fiel zusätzlich die falsche Einzahl unter „Coming up“ auf. Der separate Rotbeleg L16 bestätigte die alte Formulierung in beiden Sprachen auf main.
- Nach der Korrektur wurden L1–L16 erneut am Kandidaten und danach an der separaten lokalen Integration mit #462 bei `0424d0ea` ausgeführt. Beide Sprachen bestanden jeweils alle 16 Prüfungen. Die protokollierten Sprachproben stimmen zwischen Kandidat und Integration bytegenau überein. Das Ergebnis enthält sie einmal.

| Stand | SHA-256 von `index.html` |
|---|---|
| Kandidat vor der Singular-Korrektur | `3a9d530dbc2da354d71cab580d67f8dd2adbb2c6d6dee9c4899bbcc1718463cd` |
| Lokale Integration davor | `e608ddeea13f5e9c93c7f2bc657c402ed28120cfdc452e812c5c39c76e1427da` |
| Kandidat nach Korrektur | `53c794e534b22ff17dc07ac03e78c24d2abf87e236833755c59d06162960a4f0` |
| Lokale Integration danach | `42ac90cb1d5c4a206c173f48de9a032d8845b305f79042effcd5fd8c42386696` |

Die Prüfung betrifft die zugänglichen Namen im Chromium-Baum und die genannten Elterntexte. Andere Rollen, reale Screenreader, Geräte und das Karteninnere sind durch diese Sprachprobe nicht abgedeckt.

Prüfgrenze für Atlas0-BQ. Die separaten Infotexte `overview` und `school` im Quelltext verwenden weiterhin den älteren Ausdruck „6 eigene Antworten“. In der geprüften Elternübersicht und im Fach Maths gab es in beiden Sprachen keinen Auslöser für diese Infotexte. Ihr möglicher Einsatz in anderen Bereichen liegt außerhalb des geprüften Wegs.

## Schlussprüfung A3 und I3

| Stand | SHA-256 von `index.html` |
|---|---|
| A3 · Kandidat | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| I3 · lokale Integration | `16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6` |

Der vollständige Vergleich mit A2 und I2 ergab jeweils eine identische Änderung in `parentHomeHTML`. Die Themenmeldung wird nur bei Lernzugriff aufgebaut. Die Elterntexte blieben unverändert. Die erneute Browserprüfung L1–L16 in US und DE bestand an beiden Ständen mit je 32/32 Aussagen im ersten Lauf. Der zeilenweise Vergleich in der Reihenfolge L1–L8, L9, L10, L11–L15 und L16 ergab in beiden Fällen dieselbe [Ergebnisdatei](Ergebnis.jsonl) wie zuvor. Der Berechtigungsnachweis ist gesondert geführt.
