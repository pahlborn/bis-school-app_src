# I01 · Vom Fach zum Lernverlauf

17.12.2026 · Atlas1-BQ für Atlas0-BQ · [PR #475](https://github.com/pahlborn/bis-school-app_src/pull/475) · [Auftrag #467](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804242745) und [#440](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7804248354) · [Abnahme der beiden Ausgangsstände](https://github.com/pahlborn/bis-school-app_src/blob/37597d01f1921635c1c4dfc6683e1ef3a96d5e46/docs/konzept/abnahme-469-462-R01.md)

**Ziel unverändert.** PI 03 · Eltern erkennen vom Fach bis zur Themenkarte denselben belegten Stand, die Herkunft und die zeitliche Reihenfolge. BQ-PI03-E02 · F-017 Paket A US01 R02 und US02 R01. BQ-PI03-E03 · F-018 US01 R02 mit N01 Z06-A. Es gelten [Paket A F01](https://github.com/pahlborn/bis-school-app_src/blob/d2fcc53b9882d38901c2f7d617cc72a653bf4f87/docs/konzept/entscheidungen/440/F-017-Paket-A-F01.md) und [Z06-A F01](https://github.com/pahlborn/bis-school-app_src/blob/1e152434d2daf87c8d1e603e7a58fcf7a1226e6f/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-F01.md).

**Zur unabhängigen Prüfung.** Der [korrigierte Stand](https://github.com/pahlborn/bis-school-app_src/commit/9f56311de0e483deb58e1a099d4ea473fff83745) enthält eine begründete CSS-Abweichung von J. Sie erhält den sichtbaren Erfolg mit erstem Datum aus #469. Der separate Prüfnachweis ändert ausschließlich diesen Dokumentationsordner. Die abschließenden CI-Läufe, ihr genauer Prüfsummenstand und die Rückgabe stehen in [#467](https://github.com/pahlborn/bis-school-app_src/issues/467). Keine Entscheidung über Merge oder Auslieferung.

## Eingang, Verantwortliche und Sicherung

Vor der Zusammenführung wurden die [Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804476535), Auftragsfassungen, neueren Entscheidungen, PRs, tatsächlichen Git- und TEST-Stände sowie [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) gegen den aktuellen Leitfaden geprüft. Atlas1-BQ hat die Originale für die Rollen lokal bereitgestellt. [27 Eingangsprüfsummen](atlas/referenzen.sha256) bezeichnen diese Lesekopien. Nova, LEXA, Argus und Sentinel bestätigten vor der Umsetzung jeweils den Zugriff, die Revision, die Startregeln und den eigenen Prüfumfang. Archivspur in GitHub. Eine separate Bibliotheksdatei „Big-Quest-Atlas-Arbeitsstand.md“ war über die verfügbare Suche nicht erreichbar. Für I01 gelten die verlinkten Originale.

| Gegenstand | Commit | SHA-256 der index.html |
|---|---|---|
| main · Rücksetzpunkt | `793b95c5291056023b617595c33992253082731e` | `c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8` |
| [#469](https://github.com/pahlborn/bis-school-app_src/pull/469) | `07d78aa20f405febb91826bbf759e8f0414bdedb` | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| [#462](https://github.com/pahlborn/bis-school-app_src/pull/462) | `ec79f318096b6606a1bce6aa76fc8ce038987fbe` | `41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598` |
| Erste Zusammenführung · J | `fa5f8f27f87241895167e1f6fc5e2426779c1b32` | `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d` |
| Fußzeilenprüfung · unveränderte App | `6866027d6dc9a67aae8f28e65b76a01ef5720c14` | wie J |
| Korrigierter Prüfstand | `9f56311de0e483deb58e1a099d4ea473fff83745` | `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d` |

[Gesicherte Ausgangsstände](atlas/saved) · [Konfliktprotokoll](atlas/merge.log) · [Quellvergleich](atlas/referenceK.log). Der eigene Zweig `atlas1-bq/i01-f017-f018` begann auf main. Nach Vorziehen auf #469 hat der Integrationscommit exakt #469 und #462 als Eltern. In der ersten Dateiinventur wurde #462 unmittelbar mit main verglichen. Das zählte die beiden Dokumente aus #463 fälschlich mit. Der Vergleich je Zweig ab dem gemeinsamen Vorfahren bestätigt 390 geänderte Pfade einschließlich eines neuen Schutztests. Beide Dokumente blieben auf main-Stand. Bei Rücknahme genügt es, PR #475 zurückzustellen. Die beiden Eingänge bleiben verfügbar. TEST bei der Vorprüfung `1adb86cd1eae86ce828c9f7cd346d203dda8bee1`, ausgelieferte HTML-Datei `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35`.

## Sieben Entscheidungen in vier Dateien

| Konflikt | Entscheidung und Kontrolle |
|---|---|
| K1 · index.html, CSS | Äußere Themenzeile mit Markierung, Titel und Pfeil. Die Verlaufsstile betreffen die innere Karte. Beide Vergleichsskripte erzeugen am ersten gemeinsamen Commit exakt J. Die nachfolgende einzelne Abweichung ist unten belegt. |
| K2 · index.html, parentSubjectHTML | Eine Lernfreigabeprüfung am Facheingang und die gesondert berechtigte Übersicht. Aufklappen, Sprachangabe und Rückweg aus Paket A umschließen den datierten Verlauf mit Schulquelle, Ziel, Belegen und Übungsdetails. |
| K3 · lieferung6-nachtrag | Offene Abschnitte mit Schulquelle, Zielnachweis und vier Schritten separat prüfen. [Messwerte](atlas/layout.log) bei 390 und 820 px ergeben 324 und 494 px Containerbreite, also zwei Spalten. Zusätzlich 320 px mit 254 px unter 19 rem für die einspaltige Ansicht. |
| K4 · styleguide-v4 | Markierung in der Themenzeile und Sichtbarkeit des geöffneten Inhalts prüfen. Schuldetail, umrandete Einstufung und beide Elemente der Schulstation erhalten. Der gesonderte Fußzeilenvergleich erforderte die unten dokumentierte Korrektur. |
| K5, K6, K7 · ui-011-inversen | Beide Imports, übereinstimmende Rekonstruktion der Gesamtdatei und Verkettung beider Funktionsprüfungen. In beiden Freigabedateien betreffen geänderte Hashes nur die Gesamtdatei und die geteilte Funktion `parentSubjectHTML`. Zwei neue Tests prüfen die Kombination einschließlich abweichender Bytes, anderer Dateinamen und veränderter Funktionen. |

Die automatischen Zusammenführungen in `elternansicht.test.mjs` und `styleguide-ui-korrektur.test.mjs` sind Teil der Konfliktsuite. Keine Einführung von F-018-US02, #466, #460, #472, #473 oder dem separaten Auftrag #474. Keine Änderung der Berechnung, des Zählens, der Speicherung oder der 21-Tage-Regel.

## Warum der erste gemeinsame Stand korrigiert wurde

Die [erste vollständige Regression](https://github.com/pahlborn/bis-school-app_src/actions/runs/50043463692) auf fa5f8f27 ergab **1694/1696**. In der Reihenfolge der sechs Teile bestanden 298/299, 306/306, 207/207, 217/217, 392/392 und 274/275. Kein Abbruch, keine Auslassung. Build und [beide Bildschirmserien](https://github.com/pahlborn/bis-school-app_src/actions/runs/50043463428) bestanden.

1. **Fußzeile (Teil 6).** Bei 390 px hell verglich die V4-Prüfung 292 px verfügbare Innenbreite mit 324 px äußerer Abfragebreite. Die geöffnete Karte beansprucht beidseits 15 px Abstand und 1 px Rand. Der Referenzaufbau bildet nun beide unabhängig vom Fuß gemessenen Breiten ab und prüft beide Größen. Toleranz, Geometrie, Schaltflächen und Gegenproben bleiben erhalten. [Lokal 30/31](atlas/conf1.log), [gezielt 1/1](atlas/footer1.log), [Wiederholung 31/31](atlas/conf2.log). Argus unabhängig 12/13 und 13/13. [Meldung](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804751861).
2. **Bleibender Erfolg (Teil 1).** Enter öffnete das Thema. Die CSS-Regel aus #462 blendete zugleich alle Angaben in `.phead .pqchips` aus. Das Auslesen des DOM-Textes allein in #462 erkannte das nicht. Die [unveränderte Sichtbarkeitsprüfung von #469 scheiterte auch lokal](atlas/mil1.log). [Meldung](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804857562). Gegenüber J ändert sich genau [ein CSS-Selektorblock](https://github.com/pahlborn/bis-school-app_src/compare/6866027d6dc9a67aae8f28e65b76a01ef5720c14...9f56311de0e483deb58e1a099d4ea473fff83745) um 100 Bytes. Im geöffneten Kopf vor dem Verlauf sind ausschließlich schon vorhandene, bleibende Erfolge „sicher“ und „Extending“ wieder sichtbar. Der Fokushinweis bleibt dort verborgen. Geschlossene Zeile und Stationen, Daten, Text und JavaScript bleiben bytegleich. Die [erneute Prüfung](atlas/mil2.log) und der [Zusatztest](atlas/mil3.log) belegen das erste Datum sowie ein unberührtes Thema. Die beiden Hashes der Gesamtdatei wurden auf den exakten korrigierten Stand festgelegt. Eine weitere Mutation prüft den neuen Selektor.

## Ergebnis am korrigierten Stand 9f56311d

Die Fälle überschneiden sich. Die Zahlen werden deshalb je Lauf ausgewiesen. Nur synthetische Daten unter Linux mit Node 22.24.0, Playwright 1.56.1, Chromium 141 headless. Berechtigungen bei Navigation und Rollenwechsel geprüft. Keine Geräte-, Safari-, VoiceOver- oder Synchronisierungsabnahme.

| Verantwortung | Nachweis und Beobachtung |
|---|---|
| Atlas1-BQ · Integration | [86/86](atlas/reg3.log) einschließlich Schutz, Paket 3, F-017, F-018 und „Auf einen Blick“. [188 Fachprüfungen und 7 Katalogfälle](atlas/pathsK.log) bestanden. Das alte Skript für den gemeinsamen Weg verweigerte danach erwartungsgemäß die abweichende SHA-256. [Wiederholung](atlas/weg.sh) mit korrigierter Importbasis und exakter neuer SHA-256, unveränderte Fachkriterien, [12/12](atlas/wegK.log). [Lokaler Testbau](atlas/build3.log) mit Suchlauf, fünf Dateien, 7 336 010 Bytes HTML. Keine Übertragung. |
| Atlas1-BQ · Z und S | [Elf Referenzfälle, 264/264](atlas/nachlauf/matrix.tsv) und [18/18 Ausnahmen](atlas/nachlauf/exceptions.tsv) mit DE/US, 390/820/1280 px, hell/dunkel, 100/150 % in der Hauptserie. Ergebniszeilen identisch zum [Erstlauf](atlas/matrix.tsv). Tag 21 noch Punkt, Tag 22 Pause. Quellen nur bei belegter früherer Übung chronologisch sortiert. |
| Nova · Gestaltung | [Ausgangsvergleich mit Bildern](nova/Nova.md) und [Wiederholung mit sichtbarem Erfolg](nova/nachlauf/Nova.md). 224/224 Profile, 176 gemeinsame Profile R07.10 und R07.11 und 48 Zeitfälle. Eine erste Farbmessung bei A2 erfasste während der Umschaltung noch hell. Nach Warten auf das aktive Farbschema war der vollständige Vergleich identisch. 16/16 Extending und 16/16 sicher mit Datum bei 320/768 px ohne Überstand. |
| LEXA · Fachsprache | [38 Wege](lexa/README.md), [Nachprüfung](lexa/nachlauf/README.md). Je zwölf FAQ-/Handbuchwege und 32 Sprachprüfungen L1–L16 in DE/US stimmen überein. Neues CSS zeigt 24/24 belegte Erfolge. Die alte Regel verdeckte alle acht Gegenproben. |
| Argus · Rechte und Quellschutz | [Negativkontrolle und Erstbefunde](argus/README.md) und [Nachprüfung](argus/nachlauf/README.md). Auf #462 allein waren 4/20 Fälle rot. Bei reiner Schulfreigabe erschienen sieben Fachschaltflächen und im zugänglichen Namen von Maths ein Übungs-M, auch nach Rückwechsel. Der Direktweg war bereits gesperrt. Vier weitere Meldungen im Pilotlauf stammten aus dem allgemeinen Legendentext. In der Integration 20/20 einschließlich Widerruf, Ablauf und berechtigtem Lernzugriff mit C und 67 %. Die zusätzliche Erfolgsprobe bestand 20/20, die unabhängige Schutzprobe erkannte 37/37 Funktionsabweichungen. **Keine isolierte Auslieferung von #462.** |
| Sentinel · Bedienung und Grenzfälle | [Erstmessung](sentinel/README.md) und [Nachlauf](sentinel/nachlauf/README.md). 264/264 im F01-Umfang, 52/52 Tastatur und zugängliche Namen, 30/30 Geometrie, 6/6 Pfeile, 267/267 für Z06-A1 bis A4 und Rollen einschließlich Kindwechsel, 12/12 neue Erfolgskontrollen. Die 267 enthalten 200 Kartenansichten. 120 Detailbedienungen und 28 vollständige Quellenrückwege. Beide absichtlichen Störungen erkannt. |

## Getrennte Befunde zur Abnahme

- **Aufgabenvorschau (#456 D).** Browser-Zurück und Beenden verlieren Scrollposition und Fokus bei main, J und korrigiertem Stand in jeweils vier von vier Fällen. DE 390 hell und US 1280 dunkel auf main 1452/849 → 0, auf J 721/508 → 0 und korrigiert 749/536 → 0, Fokus jeweils BODY. Die zwei zusätzlichen Vorschaufälle im Gesamtlauf von Sentinel und der isolierte Vorschautest bleiben rot (Exit 1). Die regulären Fach- und Quellenrückwege bestanden.
- **[„Auf einen Blick“](sentinel/fokus/README.md).** Browser-Zurück stellt 208 bzw. 77 px wieder her. Der Fokus springt bereits auf main vom Link auf BODY. Beide gesonderten Kontrollläufe endeten deshalb mit Exit 1. Dasselbe Verhalten nach der CSS-Korrektur.
- **Sprachrisiko.** Ein früherer Erfolg kann neben einem späteren C oder ohne erhaltene Einzelübungen stehen. „Seit“ bzw. „since“ aus #469 kann einen fortdauernden Stand nahelegen. Bei fehlendem Datum wird keines ergänzt. Das [Bild bei 150 %](nova/nachlauf/V2-extending-320-de-light-150.png) zeigt den isolierten Fall. Atlas0-BQ sollte die Unterscheidung zwischen erstem Erfolg und aktuellem Stand redaktionell beurteilen. Unveränderte ältere Hilfeformulierungen „6 eigene Antworten“ und der mögliche Kontoname in der allgemeinen Überschrift sind im LEXA-Bericht getrennt erfasst.

## Wiederholung

Vollständiger Checkout des gemeinsamen PR mit Git-Historie, installierten Projektabhängigkeiten und Chromium. Aus dem Projektstamm ausführen. Die beiden Skripte für den Referenzvergleich stammen aus den jeweiligen Entwicklungsnachweisen. Das Manifest enthält die Rohprotokolle der Erst- und Wiederholungsprüfungen. Interne Prüfsummen der Rollen beziehen sich jeweils auf deren eigenes Verzeichnis.

```sh
p=docs/pruefung/2026-12-17-i01
python3 "$p/atlas/quelle.py"
sha256sum -c "$p/atlas/application.sha256"
(cd "$p" && sha256sum -c SHA256SUMS)
bash "$p/atlas/weg.sh"
node --test --test-concurrency=2 tests/{lieferung6-nachtrag,styleguide-v4,styleguide-ui-korrektur,elternansicht,paket3-schritt1}.test.mjs
node docs/pruefung/2026-12-17-f017-a-r01/check.mjs
node docs/pruefung/2026-12-17-f017-a-r01/catalog.mjs
t=docs/pruefung/2026-12-16-f018-r02
out=$(mktemp -d)
for s in matrix exceptions
do
  node "$t/sentinel/$s.mjs" . "$t/f018-fixture.mjs" "$out/$s"
done
node werkzeug/testinstanz.mjs --ziel "$out/build"
npm test
```
