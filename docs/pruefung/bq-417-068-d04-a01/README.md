# BQ-417-068-D04-A01 · Unabhängige Prüfung und Abschlussvergleich 068

PI 03 E03 · Atlas-4-Test-BQ an Atlas0-BQ. [Verbindlicher D04-Auftrag in #473](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7949428378) · [P01-U01 mit Bildzuordnung](https://github.com/pahlborn/bis-school-app_src/pull/460#issuecomment-7941306723). Vorbefassung als unabhängige Prüfinstanz D02/D03. Keine Mitwirkung an der Umsetzung oder Untervergabe.

## D04-A01 · bestanden

| Prüffall | US · 390 px · dunkel | US · 1024 px · dunkel |
|---|---|---|
| Maths · Absatz unter der Symbollegende | [Markierter Vorher-/Nachher-Vergleich](d04-390.png) | [Markierter Vorher-/Nachher-Vergleich](d04-1024.png) |

Im Styleguide und in der App lautet der erste Satz wortgleich „Learning goals come from the teacher’s evaluations.“. Typografisches Apostroph, Schlusspunkt sowie der zweite Satz „You can see this summary – and, with your permission, a teacher.“ sind exakt belegt. Beide Vorher-/Nachher-Paare haben dieselben Bildmaße. Die Pixeländerungen liegen allein innerhalb des Absatzes. Die Buchstaben im zweiten Satz können mit der neuen Satzlänge anders umbrechen.

Der vollständige Quellvergleich entspricht genau einem Ersatz im US-Zweig. Der gerenderte DOM ist in beiden Breiten bis auf die freigegebene Zeichenfolge identisch. Der DE-Zweig einschließlich des deutschen zweiten Satzes, die Symbollegende und ihr übriger Inhalt sind quellgleich. Einstellungen und Profil sind jeweils DOM- und PNG-bytegleich. App und übrige Artefakte sind vom D04-Commit unverändert.

[Styleguide-Diff #507](https://github.com/pahlborn/bis-school-app_src/compare/d94b77a940d19c84e69c72aefdf2b06c9ad63e61...8545b0798d85c65f0abc165c3978098b8502d789) · [Einzelstelle R07.32](https://github.com/pahlborn/bis-school-app_src/blob/8545b0798d85c65f0abc165c3978098b8502d789/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.32.html#L1558) · [Wortlaut in Build 417](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6718) · [Wortlaut im gerenderten App-Entwurf](https://github.com/pahlborn/bis-school-app_src/blob/a021cbc1dc7fb0e784d44dd0c5ec92b9d47bb61c/index.html#L6739).

## BQ-VIS-417-068 · englischer Abschlussvergleich bestanden

Alle P01-Wortlautzuordnungen aus den zugehörigen Build-417-Quellstellen und ihren drei US-Ansichten in sechs Vergleichen bestätigt. Keine weiteren deutschen UI-Texte in den drei benannten Zuständen festgestellt. Die Überschriften, wortgleichen Bedienbezeichnungen sowie der zugängliche Menüname „Menu“ wurden am Browser überprüft.

| Ansicht und R06-Bildfall | Geprüfte Zuordnung | 390 CSS-px | 1024 CSS-px |
|---|---|---|---|
| Maths · US dunkel · udark2 | Kopf, Coming-up-Texte, fünf Questbeschreibungen, sichtbare Freigabe, Rücknahme, beide Sätze unter der Legende | [R07.31 → R07.32](udark2-390.png) | [R07.31 → R07.32](udark2-1024.png) |
| Einstellungen · US hell · ustandard6 | Kopf, Rücklink, Einstellungstitel mit Mia, Profil/Schule und die zugeordneten Aktionen einschließlich Konto löschen | [R07.31 → R07.32](ustandard6-390.png) | [R07.31 → R07.32](ustandard6-1024.png) |
| Profil · US hell · ustandard21 | Kopf, Rücklink, „Personal details“, „Access and security“ und „Delete my account“ | [R07.31 → R07.32](ustandard21-390.png) | [R07.31 → R07.32](ustandard21-1024.png) |

Die P01-Bilder vergleichen frische Vorlagenaufnahmen mit denselben synthetischen Ausgangsdaten. Die englischen Build-417-Wortlaute wurden außerdem in der verifizierten Originalquelle geprüft. Die R06-Ist-Bilder zu allen sechs Fällen sind vorhanden und dekodierbar. Sie zeigen teilweise andere Namens- und Meldungszustände und wurden als historische Zuordnung genutzt. Die dortige 1024-Soll-Aufnahme für Einstellungen ist weiterhin nicht dekodierbar. Für das markierte Paar wurde die unveränderte R07.31-Datei frisch gerendert. Keine Aussage über die Pixelgleichheit der historischen App-Bilder mit der Vorlage. [P01-Textzuordnungen und Bildverzeichnis](https://github.com/pahlborn/bis-school-app_src/blob/8545b0798d85c65f0abc165c3978098b8502d789/docs/pruefung/bq-417-p01/README.md) · [R06-Bildbericht](https://github.com/pahlborn/bis-school-app_src/blob/1cb5b60a512243e7da0873fdb499e14cebf9de34/docs/uebergaben/bq-417/BQ-Eltern-Befunde-417-R06.html).

D01 entfernte die zusätzliche Zwischenüberschrift. D02 belegt den zugänglichen Freigabenamen. D03 belegt die Freigabe und „Not now“ in gemeinsamer Zeile und enthält die gesondert bestätigte Toleranz des automatischen Umbruchs. Diese vorhandenen Nachweise wurden übernommen und ihre Bedienwege nicht erneut durchlaufen. [D01](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7945197931) · [D02](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7948789325) · [D03](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7949137735) · [Peters Entscheidung zum Umbruch](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7949250637).

## Prüfstand und Grenzen

| Quelle | Fixierter Commit | Geprüfter HTML-Blob |
|---|---|---|
| Vorlage R07.31 | `83d1a7b9b1f79a6d044041b428943847f72f8f6f` | `bd8f28f34eaa85120d3172e7b797d97fddb9d39b` |
| Build 417 | `f2de6d13787270dd24dfedda2c5ddc403def2926` | `b250f8c1a4fa81c243b69aaa202227a88f7f97b4` |
| R07.32 vor D04 | `d94b77a940d19c84e69c72aefdf2b06c9ad63e61` | `fc9c8c75280f4548e7261c14d71e27c8d9e6c9ef` |
| R07.32 mit D04 | `8545b0798d85c65f0abc165c3978098b8502d789` | `d60f7a4ba73431b3f72d06675e863c6cb633d236` |
| App-Entwurf für den gerenderten D04-Satz | `a021cbc1dc7fb0e784d44dd0c5ec92b9d47bb61c` | `291639716046a11a9e39a662d1ffb01a85f789c3` |

Chromium 153.0.8010.0, 390/1024 × 900 CSS-px, DPR 2, UTC 16.12.2026 12 Uhr, US-Schalter der Vorschau, Elternrolle, normaler Ladezustand, synthetische Styleguide-Daten Mia und Alex. App-Textvergleich mit identischer qa31-Dateneinstellung für beide Breiten. QP01–04 R01 in einem unabhängigen Lauf. D04 zwei von zwei Paare und 068 sechs von sechs Prüfungen im beauftragten Umfang bestanden. Kein Fehler im ersten Browserlauf. Live-Synchronisation, Geräte, andere Browser und eine allgemeine Elternbereichsprüfung lagen außerhalb des Umfangs. Kein Merge, keine Bereitstellung. [Messwerte, DOM- und Wortlautergebnisse](messungen.json) · [Erstlauf](erstlauf.log)
