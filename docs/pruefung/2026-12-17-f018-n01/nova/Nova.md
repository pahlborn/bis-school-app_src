# Übungsstand vor der Evaluation

**Nova · F-018-US01 · N01 · Z06-A · 17.12.2026**
PI 03 · BQ-PI03-E03 · [Ziel R01](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md) unverändert. [Auftrag](https://github.com/pahlborn/bis-school-app_src/pull/462#issuecomment-7799412017), [Freigabe F01](https://github.com/pahlborn/bis-school-app_src/blob/1e152434d2daf87c8d1e603e7a58fcf7a1226e6f/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-F01.md), [Kriterien](https://github.com/pahlborn/bis-school-app_src/blob/eac764a4512eab8c4416562c1caee8c1a4c3aa9e/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-R01.md). Beobachtung für Atlas1-BQ zur unabhängigen Nachprüfung durch Atlas0-BQ.

**Ergebnis.** Eltern sehen in allen drei Zeitfällen bereits vor dem Öffnen weiterer Details, wann das Kind in Big Quest geübt hat und wann die Schule es danach eingestuft hat. Der Treffertext ordnet die sechs richtigen Antworten der früheren Übung zu. Zwei getrennte Markierungen zeigen die Quellen. Die Mondsichel erscheint an Tag 22. Das M bleibt erhalten.

## Bildvergleich

Die Bilder zeigen synthetische Fälle am 16.12.2026. Die Schule hat am 12.12. C vergeben. Die Spalten zeigen von links nach rechts [R07.11](https://github.com/pahlborn/bis-school-app_src/blob/ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.11.html), [PR #462 vor N01](https://github.com/pahlborn/bis-school-app_src/blob/0424d0ea4ae18db1bcba8e50ac3ef53762384f34/index.html), N01 und lokale Kombination mit [#467](https://github.com/pahlborn/bis-school-app_src/pull/469/commits/07d78aa20f405febb91826bbf759e8f0414bdedb). [Prüfsummen und Umfang](Quellen.tsv) · [Messungen pro Variante](Vergleich.tsv).

| R07.11 · A1 · 10.12. | Vorher | N01 | Lokal mit #467 |
|---|---|---|---|
| ![Vorlage am Tag 6](bilder/A1-R07.11.png) | ![Schule vor undatiertem M](bilder/A1-vorher.png) | ![Datiertes M vor der Schule](bilder/A1-n01.png) | ![Tag 6 gemeinsam](bilder/A1-lokal.png) |
| **R07.11 · A2 · 25.11.** | **Vorher** | **N01** | **Lokal mit #467** |
| ![Vorlage am Tag 21](bilder/A2-R07.11.png) | ![Tag 21 ohne Übungsdatum](bilder/A2-vorher.png) | ![Tag 21 ohne Mond](bilder/A2-n01.png) | ![Tag 21 gemeinsam](bilder/A2-lokal.png) |
| **R07.11 · A3 · 24.11.** | **Vorher** | **N01** | **Lokal mit #467** |
| ![Vorlage am Tag 22](bilder/A3-R07.11.png) | ![November nach Dezember](bilder/A3-vorher.png) | ![Tag 22 mit Mond](bilder/A3-n01.png) | ![Tag 22 gemeinsam](bilder/A3-lokal.png) |

Die drei Bildzeilen zeigen Deutsch, hell, 390 px, 100 % Schrift. Die Links führen zu den vollständigen PNGs aus Chromium.

| Weitere Ansichten | Vorlage | Vorher | N01 | Lokal mit #467 |
|---|---|---|---|---|
| A3 · US, dunkel, 1280 px | [S](bilder/US-R07.11.png) | [V](bilder/US-vorher.png) | [N](bilder/US-n01.png) | [I](bilder/US-lokal.png) |
| A3 · US, dunkel, 390 px, 150 % | [S](bilder/gross-R07.11.png) | [V](bilder/gross-vorher.png) | [N](bilder/gross-n01.png) | [I](bilder/gross-lokal.png) |
| A1 · ganze Karte, letzte Spalte nativ | [S](bilder/Karte-R07.11.png) | [V](bilder/Karte-vorher.png) | [N](bilder/Karte-n01.png) | [I](bilder/Karte-lokal.png) |

## Aussage und Darstellung getrennt geprüft

| Fall | Z · Aussage aus den Eingaben | S · Vorlage, Vorher und Ergebnis |
|---|---|---|
| A1 · 6 Tage | M vom 10.12. liegt vor der Schulevaluation. | Vorher C mit Linie zu „Aktueller Übungsstand“ ohne Datum. N01 und Kombination wie R07.11 mit Datum, gefülltem M, danach umrandetem C und ohne Verbindung. |
| A2 · 21 Tage | Das M vom 25.11. ist noch ohne Pausenhinweis gültig. | Vorher gleiches undatiertes M wie A1. Beide neuen Stände zeigen den 25.11. vor dem 12.12. ohne Mond. |
| A3 · 22 Tage | Die Pause ändert das M vom 24.11. nicht. | Vorher der 24.11. nach dem 12.12. Nun zuerst der letzte Übungsstand mit Sichel, dann die Schule. Der Datumsbezug steht auch in der Überschrift der Ergebnisdetails. |
| A4 · bisherige Fälle | Die vorhandenen Lernverläufe bleiben erhalten. | Alle elf Fälle direkt gegen beide Vorlagen, vorher, N01 und lokale Kombination geprüft. Die fachlichen Sonderfälle, Zugriffsrechte, Fokus und Rückweg gehören zu den getrennten Prüfaufträgen. |

**Die elf bisherigen Fälle** beziehen sich auf den synthetischen Stichtag 13.12.2026. [R07.10](https://github.com/pahlborn/bis-school-app_src/blob/9d7c28d8e40eb424845af89dca4e8e158395da13/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.10.html) enthält diese Fälle und keine A-Vorlagen. Bei 176 Vergleichen waren das gerenderte Karten-HTML und die Verlaufsmessungen beider Guides gleich. Die folgende Tabelle gilt je Zeile für Vorlage, bisherige App, N01 und lokale Kombination. Die letzte Spalte zeigt die Höhendifferenz des Verlaufs zur Vorlage bei 150 % Schrift für alle drei App-Stände in CSS-Pixeln.

| Fall | Z · Beleg | S · Verlauf | Höhe bei 150 % |
|---|---|---|---:|
| 01 | 11/12, 92 % | Vier verbundene Stationen bis M | +4,66 bis +29,62 |
| 02 | 11/14, 79 % | Bestätigung bleibt, letzte Station C | +34,28 bis +59,25 |
| 03 | 12/15, 80 % | Letzte Station wieder M, eine Bestätigung | +4,66 bis +29,62 |
| 04 | 11/12 nach Pause | Letztes M mit Datum und Mond mit Stern | +4,65 bis +29,63 |
| 05 | 9/13 nach Pause | Offenes Lernziel, letztes C mit Datum und Sichel | +4,65 bis +59,25 |
| 07 | Keine Einträge | Erklärung ohne Stufe und ohne Scheinnull | 0 |
| 08 | 2/3 | Drei von sechs Segmenten, noch keine Einstufung | 0 |
| 09 | 5/6, 83 % | Nur M aus Übungen, kein Zielnachweis | 0 |
| 10 | 4/5 | Schul-M umrandet und fünf von sechs Segmenten | −4 bis 0 |
| 11 | 4/6, 67 % | Schul-M mit eigener C-Einstufung verbunden | −4 bis +25,63 |
| 12 | 5/6, 83 % | M ohne bekanntes Datum, Datenlücke und kein Mond | 0 |

## Messung und sichtbare Unterschiede

- 14 Fälle × 2 Sprachen × 2 Fensterbreiten × 2 Farbmodi × 2 Schriftgrößen ergeben 224 Vergleiche. 48/48 Zeitvarianten auf dem bisherigen PR zeigen den Befund A01. Der sichtbare Verlaufstext und die Anzahl der Zeilenfragmente je Textstück stimmen bei N01 und der Kombination in 224/224 Fällen mit R07.11 überein. Bei 100 % stimmen in 112/112 Fällen die gemessenen Rechtecke von Verlauf, Stufen und Textfragmenten sowie die Merkmale von Markern, Linien, Symbolen und Ergebnisbalken überein. Die Positionen beziehen sich auf den Beginn des Verlaufs. Rundung und Rasterung können im PNG einzelne Pixel verschieben.
- R07.11 zeigt in A1–A3 beide Einstufungen bei 100 % mit 208 × 37,59 px bzw. 224 × 37,59 px. Bei 150 % erreicht M im Guide 71,25 px, C 45,63 px Höhe. Die App wahrt die gleich großen Felder gemäß [R02 Nr. 3](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-018-R02.md). Dadurch wächst der Verlauf gegenüber der Vorlage um rund 25,63 px schmal und 3,34 px breit. Bei den bisherigen Fällen beträgt die Höhendifferenz mit großer Schrift −4 bis +59,25 px. In S01–05 zeigt der Guide Schul-C gefüllt, die App bewahrt die vorgeschriebene Umrandung. Der transparente Innenraum lässt die Kartenfläche durchscheinen.
- Die Anwendung bewahrt nach R02 Nr. 2 den berechtigten Zielnachweis nach dem Verlauf. Zu A1–A3 gibt es in der App damit „Wie ist der Stand des Lernziels?“ zusätzlich zur Vorlage. Konkrete Hilfen, Fokushinweise und tatsächliche Schul- und Protokolldaten unterscheiden sich vom Beispiel. Testschalter und Entwicklungsvermerk erscheinen nur im Guide. In der Kombination zeigt die Themenzeile aus #467 den Titel über der Karte. Die 224 vergleichbar breiten Verläufe und die Messwerte der 944 einzeln geöffneten Details entsprechen N01.
- Bei jeder Ansicht waren zunächst alle Unterdetails geschlossen. Der Prüfer aktivierte jede vorhandene Zusammenfassung per DOM-Klick einzeln, maß die offene Ansicht und schloss sie wieder. R07.11 ergab 896 offene Ansichten, die drei App-Stände je 944. Kein gemessener horizontaler Überlauf. Physische Geräte, Safari, VoiceOver und Produktivbetrieb liegen außerhalb dieses Prüflaufs. Die unabhängige Abnahme bleibt bei Atlas0-BQ.

| Fenster | Guide innen | Guide-Karte | #462 nativ | Mit #467 nativ | Gemeinsame Messbreite |
|---:|---:|---:|---:|---:|---:|
| 390 | 374 | 374 | 354 | 324 | 354 |
| 1280 | 860 | 820 | 824 | 786 | 820 |

Der Prüfer rendert den vollständigen, prüfsummengesicherten Styleguide unter `#quest`. Er gleicht über den jeweiligen Elterncontainer die Kartenbreite an und misst die CSS-Schriften mit Faktor 1 und 1,5. Das Prüfskript stoppte im ersten Kombinationsversuch bei einer tatsächlichen Breite von 324 px. Es erwartete 354 px. Die Themenübersicht von #467 hat einen zusätzlichen Rahmen. Der erneute Lauf erfasst deshalb zuerst die native Innenkarte und gleicht erst dann ihre äußere Themenzeile an. Die Verläufe selbst behalten ihr CSS. Für den zusätzlichen HTML-Abgleich wurde der flüchtige Parameter `kind` des Evaluationslinks im Messabzug vereinheitlicht, nachdem zwei Wiederholungen mit zufällig erzeugten Testkonten unterschiedliche Kennungen erzeugt hatten. Bei der separaten Gegenprobe wurden fehlende lokale Lizenz- und Inhaltsdateien aus den Testständen ergänzt. Diese Nachbesserungen am Prüfaufbau ließen den Produktstand unverändert.

**Gegenprobe nach dem Protokollfilter.** Die [Kontrolle](Kontrolle.tsv) vergleicht pro Arbeitsbaum den Zwischenstand mit dem vollständig erneut vermessenen Stand. In 224 Renderings pro Baum stimmen die HTML-Prüfsummen der jeweiligen Themenkarte überein. Das sind 28 verschiedene Kartentexte und -strukturen aus 14 Fällen und zwei Sprachen. Größe und Farbmodus ändern das CSS. Die HTML-Messung erfolgt vor der Schriftvergrößerung. Die Gegenprobe gilt für diese Eingabedaten. Die gezielten fachlichen Tests mit abweichenden Protokollen sind getrennt zu bewerten.

## Reproduktion

Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux und Node 22.24.0. Die absoluten Pfade `ALT`, `NEU` und `GEMEINSAM` zeigen auf die drei Arbeitsbäume mit den in [Quellen.tsv](Quellen.tsv) genannten Prüfsummen. Der letzte enthält die lokale Kombination. Führt der Abgleich zu einer Abweichung, bricht das Skript ab. Die TSV-Werte 1 und 0 kennzeichnen Gleichheit und Abweichung. Höhe und Breite sind CSS-Pixel.

```bash
set -eu
OUT="$(mktemp -d)"
for version in 10 11
do
  ref=9d7c28d8e40eb424845af89dca4e8e158395da13
  if [ "$version" = 11 ]; then ref=ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417; fi
  git -C "$NEU" show "$ref:docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.$version.html" > "$OUT/R07.$version.html"
  node verlauf.mjs "R07.$version" "$OUT" "$OUT/R07.$version.html"
done
node verlauf.mjs vorher "$OUT" "$ALT"
node verlauf.mjs n01 "$OUT" "$NEU"
node verlauf.mjs lokal "$OUT" "$GEMEINSAM"
node pruefen.mjs "$OUT" "$OUT/bericht"
```

Für die optionale historische Gegenprobe werden zusätzlich die beiden Zwischenstände aus `Kontrolle.tsv` benötigt. Die Variablen `VOR_N01` und `VOR_GEMEINSAM` verweisen auf diese gesicherten Arbeitsbäume.

```bash
HTML_ONLY=1 node verlauf.mjs n01 "$OUT/kontrolle" "$VOR_N01"
HTML_ONLY=1 node verlauf.mjs lokal "$OUT/kontrolle" "$VOR_GEMEINSAM"
node pruefen.mjs "$OUT" "$OUT/bericht" "$OUT/kontrolle"
```
