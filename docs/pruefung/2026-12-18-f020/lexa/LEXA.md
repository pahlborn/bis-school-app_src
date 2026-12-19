# F-020 · Z01/S01 · LEXA · Textprüfung 01

**Ergebnis für Atlas1-BQ** · 40 von 40 Paaren stimmen im geprüften Umfang. Bei einer offenen Wiederholung erscheint sichtbar und im Barrierefreiheitsbaum „Reviews · 1 review open“ bzw. „Wiederholungen · 1 Wiederholung offen“. Bei zwei und drei steht der jeweilige Plural. Bei null fehlt die Zählzeile wie bisher. Fehlt auch jede weitere Angabe zum Thema, entfällt die Rubrik. Der Bestand an Vormerkungen umfasst auch spätere Termine. Eine Vormerkung aus einem anderen Thema zählt hier nie mit.

**Auftrag und Stand** · [#477 F01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7834888987) · BQ:477:F020:TEXT:01 · PI 03 R01, BQ-PI03-E03, 03.03 03-B, Ziel unverändert. Startbeleg 18.12.2026 08:27:07 UTC. ATLAS-EL R03 und Start 1–4, §3 @6b321cdf, BQ-AGENTS, Register R02 und Textleitlinie @236c22d5 gelesen, 17/17 Dateien der Übergabe geprüft. Skill edit-with-lexa mit BQ-Profil. Der Wortlaut der Textleitlinie entspricht dem Ausgangsstand. Querverweise im Leitbild und in den Handbuchnotizen geprüft.

| App-Stand | Commit | SHA-256 von index.html |
|---|---|---|
| Vor | a124646f0365ec9583cce97c939cec94d606fab6 | 482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7 |
| Nach | 6df312dbe9647e3386e82bf0e23d77c9850cd862 | fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8 |

**Prüfweg** · 08:31:11–08:31:49 UTC am 18.12.2026. Nur lokale App mit synthetischen Konten, Bauart `live`, Chromium 141.0.7390.37, 820 × 970, Node 22.24.0, Playwright 1.56.1. Je Stand Eltern und Lehrkraft mit Lernstandfreigabe, jeweils US und DE. In Maths › Time & Numbers zehn Fälle je Kombination. Leer, null mit Protokoll, eins, zwei, drei, fehlende Antwort, unpassende ID, fehlendes Protokoll, gemischte Belege und Pause über 21 Tage. Erfasst wurden Rubriktitel, Fokusfähigkeit, Aufklappzustand vor und nach Enter in Chromium AX sowie innerText und ariaSnapshot. In 36 Paaren mit Rubrik blieb die gesamte übrige sichtbare und zugängliche Ausgabe gleich. Vier Leerpaare ohne Rubrik. Das Skript entfernt ausschließlich für den Textvergleich den bekannten Beispielabschnitt des Ausgangsstands aus den gelesenen Zeichenfolgen.

- **S01 R01** · Fachübergreifender Elternstatus. Fehlt das Protokoll, steht der Hinweis auf fehlende Angaben neben der belegten Anzahl. „Unknown“ und „Keine Angabe“ sowie die Hinweise zu automatischen Hilfen bleiben erhalten.
- **S11 R02** · Keine doppelte Erklärung in den Details. Die 28 zuvor angezeigten Beispielpositionen über alle Sprachen, Rollen und Fälle entfallen. Die allgemeinen Tabellenzeilen zu aufgerufenen Beispielen und angezeigten Lösungen bleiben erhalten.
- **S02 R01** · Mathematische Gegenprobe der Testdaten. 8.150 ist gerade und 8.149 ungerade, entsprechend 7.124/7.123 und 6.362/6.361. Der Ausgangsstand zeigte bei gültiger Zuordnung Originalwahl und Lösung, höchstens zwei Beispiele. Bei fehlender Antwort oder unpassender ID erschien keine konkrete Auswahl. Im Nachstand bleibt in allen Fällen allein die Anzahl der Wiederholungen. Keine neue Lernaufgabe, kein Gesprächseinstieg und keine Fachfreigabe der Elternhilfe.

**Hilfe und Handbuch** · Keine durch F-020 Z01 entstandene widersprüchliche Aussage. Geprüft wurden Kurz beantwortet › Farben, Aufgabenauswahl und Unterstützung sowie die Handbuchkapitel „Steuerung und Übungsstand“ und „Belohnungen“ in beiden Elternsprachen. Der Link aus dem ersten Kapitel öffnet die Unterstützung. Bei der Lehrkraft wurde die Unterstützungs-FAQ geprüft. Die untersuchten Texte versprechen keine konkreten Wiederholungsaufgaben in den Details. Die ältere Kurzbezeichnung „💡 So helfen Sie“ bzw. „💡 How you can help“ weicht in beiden Ständen von „So können Sie Demo helfen“ bzw. „How you can help Demo“ ab. Als redaktioneller Altbefund an Atlas1-BQ gemeldet. Die tatsächlich gezeigte FAQ stammt aus `supportGuideHTML`.

**Grenzen** · Kein #479, keine gemeinsame Prüfung Z02/S02, kein Screenreader- oder Gerätetest, keine schulischen Sonderverläufe, keine Prüfung der reservierten Profile. Kein Eingriff ins Produkt. Vorläufe brauchten die im schmalen Checkout zunächst fehlenden Bauquellen und eine Korrektur des Testwegs für kontobezogene Linkparameter und die direkte Rückkehr zur Hilfe. Der erfolgreiche Lauf verwendete die beiden ergänzten, sauberen Arbeitsbäume. Keine Aussage zu TEST, LIVE oder einer Gesamtfreigabe.

**Reproduktion** · In den zwei angegebenen Git-Arbeitsbäumen einschließlich docs/lizenzen und docs/inhalte mit installierten Projektabhängigkeiten und Playwright-Chromium ausführen. Die Datei vergleich.json enthält Zeitmarken, die Fallmatrix, Auszüge und Vergleichshashes.

```sh
node pruefen.mjs /pfad/zu/vor /pfad/zu/nach neulauf.json
```
