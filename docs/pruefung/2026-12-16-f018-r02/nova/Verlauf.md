# F-018-US01 R02 · Visueller Vergleich der Quest-Karte

Nova · 16.12.2026 · PI 03 „Lernentwicklung verstehen“ · Epic „Fach und Lernverlauf“ · Zielrevision 1 unverändert · Übergabe an Atlas1-BQ für die unabhängige Prüfung durch Atlas0-BQ.

**Prüffrage.** Sehen Eltern die belegten Stationen einschließlich des aktuellen oder letzten Standes in einer einzigen Folge? Die Bilder zeigen jeweils die vollständige Karte im selben Zustand. Links steht die [freigegebene Vorlage R07.2](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html), in der Mitte [main vor der Korrektur](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html), rechts der [Korrekturstand](https://github.com/pahlborn/bis-school-app_src/blob/dff3ef0391a870b5c675db0774ee1cbcfb3688c7/index.html). Ausschließlich synthetische Daten der gemeinsamen Prüffunktion, Stichtag 13.12.2026. Die [Z-Prüfungen](../README.md) zur Lernlogik, zu Berechtigungen und zur Bedienung dokumentiert Atlas1-BQ gesondert. Z06 hat keine zwölfte Bildvorlage.

## Vergleich je Fall

Die Bildlinks zeigen DE, hell, 100 % Schrift, Fenster 820 px, Karte 752 px, geschlossene Unterdetails. Die Spalte „Soll und Kandidat“ beschreibt den sichtbaren Kern des Verlaufs. Die unten aufgeführten Unterschiede gelten zusätzlich.

| Bild | Vorher | Soll und Kandidat |
|---|---|---|
| [S01](S01.png) | Standard und Stärken vor „erreicht“, Aufklapper und zweite Überschrift vor „aktuell“ | Vier verbundene Stationen C → M → M → M, danach 11/12 und 92 % |
| [S02](S02.png) | Aktuelles C steht außerhalb der früheren Bestätigung | C → M → M → C, 11/14 und 79 %, Erklärung zur M-Schwelle |
| [S03](S03.png) | Erneutes M ist vom Nachweis getrennt | C → M → M → M, einmalige Bestätigung, 12/15 und 80 % |
| [S04](S04.png) | Letzter Stand und Pausenhinweis stehen in einem separaten Abschnitt | Vier Stationen bis zum letzten M vom 04.09.2026, Mond mit Stern, 11/12 |
| [S05](S05.png) | Fokus und Lernzielhinweise unterbrechen die beiden Stationen | Schul-C und letztes C vom 04.09.2026, Mondsichel und offenes Ziel, 9/13 |
| [S07](S07.png) | Leerer Schulblock und eine Stufenanzeige trotz fehlender Ergebnisse | Ein erklärender Satz ohne Stufe, Balken oder erfundene Null |
| [S08](S08.png) | 67-%-Balken trotz zu weniger Einträge | Erste Ergebnisse, neutraler Status, drei von sechs Segmenten und 2/3 richtig |
| [S09](S09.png) | Undatierter Stand nach leerem Schulblock | Eine eigene datierte M-Station, 5/6 und 83 %, keine künstliche Strecke |
| [S10](S10.png) | Schul-M zweimal sowie 80-%-Balken und Segmente | Nur der umrandete Ausgangspunkt der Schule, fünf von sechs Segmenten, 4/5 richtig |
| [S11](S11.png) | Schultext und weitere Hinweise vor dem eigenen C | Schul-M verbunden mit gefülltem C, danach 4/6 und 67 % |
| [S12](S12.png) | Fehlendes Datum kurz benannt, leerer Schulblock | Eine M-Station, Datum ausdrücklich unbekannt, 5/6 und 83 %, fehlende Einzeldaten erklärt, kein Mond |

## Messung und sichtbare Unterschiede

**264 Kombinationen.** Alle elf Fälle wurden in jeweils 24 Varianten gerendert. Die Prüfung umfasst 3.552 Kartenansichten mit geschlossenen oder einzeln geöffneten Details. Davon entfallen 1.056 auf die Vorlage, 1.176 auf den Ausgangsstand und 1.320 auf den Kandidaten.

**Ergebnis.** Alle 264 Verläufe stimmen im sichtbaren Text, in den gemessenen Zeilenumbrüchen, den Farben der eigenen Stufen sowie der Reihenfolge und Beschriftung der zur Vorlage gehörenden Details überein. Alle 132 Varianten bei 100 % Schrift stimmen auch in der Lage und Größe der Stationen, der Verbindung und der Ergebnisse überein. Die elf Bildtafeln wurden zusätzlich einzeln gesichtet. Es gab keinen gemessenen horizontalen Überlauf.

Bei 150 % sind die Einstufungen einer Karte einheitlich groß. Gegenüber der Vorlage unterscheiden sich 84 Stufenanordnungen. In 76 Varianten verschiebt sich dadurch auch der Beginn der Details. Die Balkenbreiten bleiben gleich. Die Segmente in S10 liegen in allen vier schmalen Varianten mit großer Schrift 4 px höher, bei unveränderter Anzahl, Größe und Farbe. Die Unterschiede an Schulstufen und offenen Details sind unten aufgeschlüsselt.

Der folgende Abgleich verwendet jeweils genau ein geöffnetes Detail derselben Funktion. Textgleichheit bezieht sich auf den vollständigen Inhalt einschließlich der Überschrift, mit vereinheitlichten Leerzeichen. Die letzte Spalte zeigt die kleinste und größte Differenz der Höhe in CSS-Pixeln, Kandidat abzüglich Vorlage.

| Bereich | Vergleiche | Textgleich | Gleicher Beginn bei 100 % Schrift | Höhendifferenz |
|---|---:|---:|---:|---:|
| Evaluation | 168 | 0 | 84/84 | 39,19 bis 101,28 |
| Zielnachweis | 120 | 0 | 60/60 | 422,31 bis 1.452,78 |
| Ergebnisdetails | 240 | 24 | 120/120 | 0 bis 921,74 |
| Erklärung | 264 | 264 | 132/132 | 6 bis 12 |

- **Schulstufe.** In S01 bis S05 zeichnet R07.2 das Schul-C gefüllt. R02 Nr. 3 verlangt einen umrandeten schulischen Ausgangspunkt. Die App kennzeichnet daher auch C mit einem Rand. In S10 und S11 lässt die App den Kartenhintergrund durchscheinen. R07.2 setzt dieselbe Fläche ausdrücklich als Hintergrund. Beide Unterschiede sind in den 168 Farbabweichungen der Messliste enthalten.
- **Größere Schrift.** Bei 150 % bricht „Meeting expectations (M)“ um. Die App reserviert die Höhe der längsten Stufe für alle benoteten Stationen. „Consolidating (C)“ behält so die gleiche Fläche wie M. Beispielsweise wächst der Verlauf S01 DE auf 338 px Kartenbreite von 965,28 auf 994,91 px. Die nachfolgenden Markierungen, Kennzahlen und Details verschieben sich mit. Bei 100 % sind die Stufen 208 oder 224 px breit und 37,59 px hoch. In S10 nimmt das umrandete M bei 150 % 71,25 statt 75,25 px ein. Die App gleicht die beiden Rahmenkanten durch kleinere Innenabstände aus.
- **Rahmen der App.** Das Thema bleibt per Pfeil auf- und zuklappbar. Nach den Details folgen die vorhandenen Hilfen, gegebenenfalls Fokus- oder Übungshinweise und berechtigte Aktionen. Die Karten sind deshalb höher. Für die Stilprobe zählt die vollständige Reihenfolge bis zum letzten Detail der Vorlage. Zusätze erscheinen in den Bildern und den Messwerten.
- **Offene Details.** Die App bewahrt zusätzliche Schulangaben und den bestehenden Lernzielnachweis. Die Ergebnisdetails trennen Klassenniveau und protokollierte Aktivitäten im gesamten Thema, auch wenn beide Zahlen einmal übereinstimmen. Fehlen Belege über verfügbare Hilfen oder einzelne Aufgaben, bleibt das sichtbar. Eine beispielhafte „0×“ oder eine fiktive Einzelaufgabe aus der Vorlage darf die App nicht übernehmen. Geöffnete Detailflächen unterscheiden sich daher in Text, Aufbau und Höhe.

## Vorgehen

Prüflauf in Chromium 141.0.7390.37 unter Linux, Playwright 1.56.1, Node 22.24.0, ein CSS-Pixel pro Bildpixel. Deutsch und US-Englisch, hell und dunkel, 100 % und 150 % auf alle berechneten Schriftgrößen im Kartenbaum. Dafür werden zuerst alle Ausgangsgrößen erfasst und danach je Element einmal skaliert. Das prüft größere Schrift unabhängig vom Browserzoom. Für die beiden App-Stände wurde das identische Datenmodul `f018-fixture.mjs` verwendet. Die Sprachen beziehen sich auf die tatsächliche Wahl im Elternmenü und auf gerenderte Texte. Die App versieht die Karte im geprüften Stand ausdrücklich mit `lang=de` oder `lang=en-US`.

| Fensterbreite | R07.2 iframe | Karte R07.2 | Karte App nativ | Gemeinsame Messbreite |
|---:|---:|---:|---:|---:|
| 390 | 338 | 338 | 354 | 338 |
| 820 | 752 | 752 | 524 | 752 |
| 1280 | 1212 | 820 | 824 | 820 |

Die Vorlage wird als vollständige Originaldatei unter `#seite-2` gerendert. Erst nach SHA-256-Prüfung wählt das Werkzeug im eingebetteten Dokument die Beispielgruppe und dann den Schalter mit der gespeicherten Fallnummer. Bei Z01–05 sind die Werte von `data-i` 0–4, bei Z07–12 5–10. Die Reihenfolge der sichtbaren Knöpfe weicht davon ab. Alle Ansichten sind 1280 px hoch. Der Ausschnitt umfasst bei Bedarf den über die Fensterhöhe hinausgehenden Kartenteil. Der App-Prüfaufbau verwendet mobile Chromium-Emulation mit Touch, die Vorlage das Standardfenster von Chromium bei denselben Abmessungen.

In der App wird zunächst die native Breite gemessen. Nur für die Gegenüberstellung stellt das Werkzeug den Elterncontainer `.pquests` auf die gemessene Vorlagenbreite und zentriert ihn. Bei 820 px Fensterbreite hebt es zusätzlich die Begrenzung des äußeren `#app` auf. Die Kartengestaltung bleibt für beide App-Stände unverändert. Die Referenz- und Altbilder entstehen über den Karten-Locator in Playwright. Im Korrekturstand erfasst Chromium direkt den Kartenbereich einschließlich der Fläche unterhalb der sichtbaren Fensterhöhe. Die gemeinsame Prüffunktion schließt die Unterdetails ausdrücklich für den Vergleich. Sie werden einzeln geöffnet, vermessen, aufgenommen und geschlossen. Den tatsächlichen Anfangszustand und den Quellenrückweg prüft Sentinel unabhängig.

Fundstellen in R07.2 sind die eingebetteten Kartenstile in Zeilen 2560–2653, 2661–2672 und 2691, die Fälle und Steuerung in 2700, 2719–2740 und der Kartenaufbau in 2757–2780. Die Referenz verwendet bei S01–05 die genaue Trefferquote für die Balkenbreite und bei S09, S11, S12 den gerundeten Wert. Das Material zur Steuerung außerhalb der Karte dient nur dem Test.

## Nachweise lesen

- [Messungen.tsv](Messungen.tsv) enthält je Variante die Breiten, Kartenhöhen, Verlaufs- und Stufenrechtecke, Linienanzahl, Füllbreite der Ergebnisbalken sowie die Segmentzahl. Rechtecke sind x, y, Breite, Höhe in CSS-Pixeln relativ zur linken oberen Kartenecke. S bezeichnet das Soll, V den Altstand und N den Kandidaten.
- [Zustaende.tsv](Zustaende.tsv) enthält für jede geschlossene und einzeln geöffnete Ansicht Kartenmaße, Position und Höhe des offenen Details, horizontalen Überlauf sowie die ersten zwölf SHA-256-Zeichen von sichtbarem Kartentext und PNG. Die vollständigen PNGs und JSON-Messungen entstehen lokal bei der Reproduktion. Die elf Bildtafeln enthalten Originalausschnitte ohne Skalierung.
- [Pruefung.json](Pruefung.json) nennt die Quellprüfsummen und alle Varianten mit Messunterschieden. `box` erfasst das Verlaufsrechteck, `position` die Stationen und Texte, `levels` die Stufenrechtecke, `levelColors` Füllung, Schrift und Rahmen, `decoration` Markierungen und Linien, `meters` Balken und Schwellen und `details` die Details der Vorlage einschließlich ihrer Position. Bereits eine Verschiebung der y-Koordinate löst einen Eintrag aus. Die Differenzliste ersetzt keine Sichtprüfung.
- [Historischer Abgleich](legacy.json) ergänzt R01. Bei je 120 geschlossenen Ansichten von Stand 7 und R07 stimmten die erhobenen Text-, Geometrie- und Stilmerkmale nach Angleichung mit R07.2 überein. Stand 7 rendert im Test zunächst eine 784 px breite Karte. Dessen iframe erhielt deshalb die gemessene R07.2-Framebreite. Die fünf ursprünglichen Fälle blieben maßgeblich.

## Reproduktion

Für die Reproduktion werden die zwei App-Arbeitsverzeichnisse und die drei HTML-Quellen aus der Git-Historie benötigt. Als Arbeitsverzeichnis der App-Prüfungen dient jeweils die zugehörige Wurzel. Die [Prüffunktion](../f018-fixture.mjs) ist für beide Stände identisch. Sie stellt den lokalen Elternzugang her, lädt synthetische Lern- und Schulwerte und macht nur im Prüflauf die vorhandene Darstellung erneut aufrufbar. Playwright muss für beide App-Verzeichnisse und dieses Werkzeug auflösbar sein. Es werden nur lokale synthetische Konten erzeugt.

```bash
# Umgebungsvariablen ALT und NEU sind absolute Pfade auf die zwei Quellstände.
# Aufruf im Verzeichnis dieses Berichts.
set -eu
PRUEFUNG="$PWD"
FIXTURE="$PRUEFUNG/../f018-fixture.mjs"
AUSGABE="$(mktemp -d)"
git -C "$NEU" show 770b59d4f024bfc03fd458d9a4b440beb1c834d0:docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html > "$AUSGABE/R07.2.html"
node capture.mjs guide "$AUSGABE/soll" "$AUSGABE/R07.2.html"
(cd "$ALT" && node "$PRUEFUNG/capture.mjs" before "$AUSGABE/vorher" "$ALT" "$FIXTURE")
(cd "$NEU" && node "$PRUEFUNG/capture.mjs" after "$AUSGABE/nachher" "$NEU" "$FIXTURE")
node compare.mjs "$AUSGABE/bericht" "$AUSGABE/soll" "$AUSGABE/vorher" "$AUSGABE/nachher"
git -C "$NEU" show 56065da95d795ca50faa7cb64ef0381456292dec:docs/styleguide/stand-7/Big-Quest-Styleguide-7.html > "$AUSGABE/SG7.html"
git -C "$NEU" show 035fb090a89632cf4c5a0725b90251bafb8b73e5:docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.html > "$AUSGABE/R07.html"
node legacy.mjs "$AUSGABE/soll" "$AUSGABE/historisch" "$AUSGABE/SG7.html" "$AUSGABE/R07.html"
```

## Laufgrenzen und Wiederholung

Die Endmessung verwendet `index.html` mit SHA-256 `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3`. Der zur Messung eingefrorene Stand stimmt in der App und den geladenen Hilfsmodulen mit `dff3ef0` überein. Sechs danach angepasste Testdateien werden vom Bildwerkzeug nicht importiert. Die Vorabstände `824c907f` und `90227c6f` wurden während der Nacharbeit abgelöst. Die Messreihen wurden nach 190 beziehungsweise 125 Varianten beendet und für den Endstand von vorn begonnen. Keines dieser Bilder wurde für die Endauswertung übernommen.

Die erste Erprobung mit alleiniger Verbreiterung von `.pquests` verschob den mobilen Bildausschnitt um sechs Pixel. Nach Korrektur des äußeren Containers wurde die vollständige Altreihe neu aufgenommen. Bei einer isolierten Wiederholung von S01 auf 820 px stimmten Maße und Texte aller 16 Zustände überein. In zwei PNGs der Vorlage unterschied sich ausschließlich die letzte Bildzeile am unteren Rand. Die Hashwerte identifizieren den jeweiligen Lauf.

**Grenzen.** Sichtprüfung und DOM-Messungen an synthetischen Karten. Keine Aussage zu pixelweiser Identität, physischen Geräten, Safari, VoiceOver oder bereitgestellten Instanzen. Die unabhängige Abnahme bleibt bei Atlas0-BQ.
