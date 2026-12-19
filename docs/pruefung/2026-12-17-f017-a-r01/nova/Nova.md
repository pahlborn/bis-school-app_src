# BQ-F017-A R01 · Nova · Gestaltungsvergleich

17.12.2026 · PI 03 · BQ-PI03-E02 · Ziel R01 unverändert · F01 · [US01 R02](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-017-US01-R02.md) · [US02 R01](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-017-US02-R01.md)

[Freigegebene Gesamtvorlage R07.10](https://github.com/pahlborn/bis-school-app_src/blob/9d7c28d8e40eb424845af89dca4e8e158395da13/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.10.html) · [bisherige App 793b95c5](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/index.html) · [Messungen](Messungen.tsv)

**Gestaltungsbefund nach Korrektur des Pfeils.** Die geprüften Fächer und Themen zeigen die freigegebenen Zahlen und Einstufungen an den vorgesehenen Stellen. Die Herkunft bleibt von der Fachkarte bis zur geöffneten Zeile erkennbar. Für diesen Umfang bleibt aus dem Gestaltungsvergleich kein offener Befund. Die unabhängige Abnahme liegt bei Atlas0-BQ.

## Direkter Bildvergleich

Originalaufnahmen in Chromium 141.0.7390.37 unter Linux. Alle App-Bilder verwenden lokal erzeugte synthetische Konten und Beispieldaten. Die Namen stammen aus der Prüfumgebung. Die erste Reihe zeigt die Übersicht bei 390 CSS-Pixeln, die zweite den Themenindex für Maths, die dritte die geöffnete Zeile. Die Bilder lassen sich für die Originalgröße anklicken.

| R07.10 | Vorher | Kandidat |
|---|---|---|
| ![Vorlage Übersicht](guide/Z01-390-de-light-100-overview.png) | ![Bisherige Übersicht](before/Z01-390-de-light-100-overview.png) | ![Neue Übersicht](after/Z01-390-de-light-100-overview.png) |
| ![Vorlage Maths](guide/Z01-390-de-light-100-maths.png) | ![Bisheriges Fach](before/Z01-390-de-light-100-maths.png) | ![Neues Fach](after/Z01-390-de-light-100-maths.png) |
| ![Vorlage aufgeklappt](guide/Z01-row.png) | ![Bisher aufgeklappt](before/Z01-row.png) | ![Neu aufgeklappt](after/Z01-row.png) |

| Profil | Vorlage | Vorher | Kandidat |
|---|---|---|---|
| US, dunkel, 390 px, Schrift 150 % | [Fächer](guide/Z01-390-en-dark-150-overview.png) · [Themen](guide/Z01-390-en-dark-150-maths.png) | [Fächer](before/Z01-390-en-dark-150-overview.png) · [Themen](before/Z01-390-en-dark-150-maths.png) | [Fächer](after/Z01-390-en-dark-150-overview.png) · [Themen](after/Z01-390-en-dark-150-maths.png) |
| US, dunkel, 1280 px | [Fächer](guide/Z01-1280-en-dark-100-overview.png) · [Themen](guide/Z01-1280-en-dark-100-maths.png) | [Fächer](before/Z01-1280-en-dark-100-overview.png) · [Themen](before/Z01-1280-en-dark-100-maths.png) | [Fächer](after/Z01-1280-en-dark-100-overview.png) · [Themen](after/Z01-1280-en-dark-100-maths.png) |
| Übergang zum bestehenden Verlauf | [390](anschluss/guide-390.png) · [1280](anschluss/guide-1280.png) | [390](anschluss/before-390.png) · [1280](anschluss/before-1280.png) | [390](anschluss/after-390.png) · [1280](anschluss/after-1280.png) |

**Separater lokaler Anschluss an #462** · [390 px DE hell](anschluss/combined-390.png) · [1280 px US dunkel](anschluss/combined-1280.png) · [Messung](anschluss/combined.json). Der eingebettete Verlauf beginnt 8 px unter der Zeile. Der Thementitel erscheint genau einmal. Der Ausschnitt zeigt die vorhandene Darstellung der jeweiligen Basis. Die Auswahl der Beispielzustände erscheint nur im Gesamtstyleguide. Inhalt und Gestaltung des Karteninneren sowie #466 sind von F01 ausgenommen. Geprüfte lokale Kombination mit 0424d0ea, index.html SHA-256 `16d56549bd15d9752be5426b74ca1a1199ef913a4cdc4804f12399d3a84880d6`.

## Was Eltern an den Markierungen ablesen können

Fünf Fachkarten und die Reihenfolge der Farben waren in der bisherigen App bereits vorhanden. Die Zahl „1 von 1 Quests frei“, der mittig sitzende Pfeil, die fehlenden Kürzel und „noch nicht geübt“ bei bereits begonnenen Übungen waren vorab sichtbar. In der Fachansicht fehlte die Verbindung von den Farbfeldern zu den einzelnen Themen.

Der Kandidat übernimmt das zweispaltige Raster mit 10 px Abstand, den Pfeil am Titel und die fünf Freigabetexte einschließlich Einzahl und Nullfall. Die Legende nennt vier Stufen und zeigt, wie sich die Einstufung der Schule, die eigene Einstufung und eine noch fehlende Einstufung unterscheiden. Die erste Themenzeile misst bei 390 px DE hell 44 px wie die Referenz, zuvor 97,44 px. Die Zeile trägt eine 32 × 23 px große Markierung und einen 16 × 16 px großen Pfeil. In 44 Profilen stimmen Kürzel, Kontur oder Füllung, Markerfarben und die Folge der fünf Themen in Maths mit der Vorlage überein. Das kleinste gemessene Kontrastverhältnis zwischen Kürzel und Fläche im Fachraster betrug 4,67 zu 1 für RS in der hellen Darstellung und 6,20 zu 1 für Grau in der dunklen Darstellung. Die Berechnung verwendet die aufgelösten CSS-Farben einschließlich der Kartenfläche bei Konturen.

Im Überblick steht jeder Marker für eine freigegebene Quest. Die Maths-Reihe beginnt mit Time & Numbers. Es folgen Rounding Road mit E, Number Combinations mit RS, Word Problems mit C und Data Detective mit Strich. Science zeigt Strich, M, Strich. Deutsch hat eine freigegebene Quest ohne Einstufung. Library & Reading hat keine freigegebene Quest und keinen Marker.

Das Datenmodell der App verwendet bei English für Opinion Writing, Capital Letters & Full Stops und Specific Examples denselben Schulstandard E-W1 ein. In beiden App-Ständen haben deshalb alle drei eine Kontur M. Die Vorlage illustriert eine einzelne Kontur M. Die Korrektur der Darstellung lässt die gemeinsame schulische Quelle bestehen.

| Zustand und erwarteter erster Marker | R07.10 | Bisherige App | Kandidat |
|---|---|---|---|
| Z01 · M bestätigt · Füllung M | [Fach](guide/Z01-tile.png) · [offen](guide/Z01-row.png) | [Fach](before/Z01-tile.png) · [offen](before/Z01-row.png) | [Fach](after/Z01-tile.png) · [offen](after/Z01-row.png) |
| Z02 · Später C · Füllung C | [Fach](guide/Z02-tile.png) · [offen](guide/Z02-row.png) | [Fach](before/Z02-tile.png) · [offen](before/Z02-row.png) | [Fach](after/Z02-tile.png) · [offen](after/Z02-row.png) |
| Z03 · Wieder M · Füllung M | [Fach](guide/Z03-tile.png) · [offen](guide/Z03-row.png) | [Fach](before/Z03-tile.png) · [offen](before/Z03-row.png) | [Fach](after/Z03-tile.png) · [offen](after/Z03-row.png) |
| Z04 · Pause · Ziel bestätigt · Füllung M | [Fach](guide/Z04-tile.png) · [offen](guide/Z04-row.png) | [Fach](before/Z04-tile.png) · [offen](before/Z04-row.png) | [Fach](after/Z04-tile.png) · [offen](after/Z04-row.png) |
| Z05 · Pause · Ziel offen · Füllung C | [Fach](guide/Z05-tile.png) · [offen](guide/Z05-row.png) | [Fach](before/Z05-tile.png) · [offen](before/Z05-row.png) | [Fach](after/Z05-tile.png) · [offen](after/Z05-row.png) |
| Z07 · Keine Ergebnisse · grau mit Strich | [Fach](guide/Z07-tile.png) · [offen](guide/Z07-row.png) | [Fach](before/Z07-tile.png) · [offen](before/Z07-row.png) | [Fach](after/Z07-tile.png) · [offen](after/Z07-row.png) |
| Z08 · Erste Übungen · grau mit Strich | [Fach](guide/Z08-tile.png) · [offen](guide/Z08-row.png) | [Fach](before/Z08-tile.png) · [offen](before/Z08-row.png) | [Fach](after/Z08-tile.png) · [offen](after/Z08-row.png) |
| Z09 · Eigener Stand · Füllung M | [Fach](guide/Z09-tile.png) · [offen](guide/Z09-row.png) | [Fach](before/Z09-tile.png) · [offen](before/Z09-row.png) | [Fach](after/Z09-tile.png) · [offen](after/Z09-row.png) |
| Z10 · 5 Einträge · Kontur M | [Fach](guide/Z10-tile.png) · [offen](guide/Z10-row.png) | [Fach](before/Z10-tile.png) · [offen](before/Z10-row.png) | [Fach](after/Z10-tile.png) · [offen](after/Z10-row.png) |
| Z11 · 6 Einträge · Füllung C | [Fach](guide/Z11-tile.png) · [offen](guide/Z11-row.png) | [Fach](before/Z11-tile.png) · [offen](before/Z11-row.png) | [Fach](after/Z11-tile.png) · [offen](after/Z11-row.png) |
| Z12 · Datenlücke · Füllung M | [Fach](guide/Z12-tile.png) · [offen](guide/Z12-row.png) | [Fach](before/Z12-tile.png) · [offen](before/Z12-row.png) | [Fach](after/Z12-tile.png) · [offen](after/Z12-row.png) |

Der Strich steht sowohl bei fehlenden Ergebnissen als auch nach zwei richtigen von drei gewerteten Aufgaben ohne Schuleinstufung. Nach fünf Einträgen mit schulischem M bleibt dessen Kontur. Vier richtige von sechs gewerteten Einträgen führen in der Gegenprobe zu C mit Füllung. Die Zuordnung wurde an derselben Stelle in Fachkarte, geschlossener und offener Themenzeile verglichen. In der Messwerttabelle steht ein Stern am Kürzel für die Schulquelle. Die Kennungen übernehmen die verknüpften Verlaufsfälle ohne Z06-A. Es gibt keine Fallauswahl in der App.

## Gegenprobe an den in den Storys genannten Fassungen

- [R07.2](stufen/R07.2-overview.png) zeigt bei 390 px einspaltig noch die Muster 2/2 für Deutsch und Library & Reading. Der Weg zu Maths öffnet eine vorhandene Verlaufskarte. Die ursprüngliche Orientierung allein durch Farbe und „noch nicht geübt“ trifft den Fall „Erste Übungen“ nicht.
- [R07.5](stufen/R07.5-maths.png) zeigt die fünf Themen und nutzt einen unterstrichenen Sprung zu den Beispielgruppen. Der Fokus lag nach Enter auf `caseGroup`.
- [R07.10](stufen/R07.10-maths.png) lässt per Enter an Ort und Stelle aufklappen. Der Fokus blieb am Button. Eine Rückkehr zur [Übersicht](stufen/R07.10-overview.png) erhält die gewählte Einstufung. [Messwerte der drei Fassungen](stufen/Stufen.json).
- Die eigenständige Quest-Karte behält in [R07.2](standalone/R07.2.png), [R07.5](standalone/R07.5.png) und [R07.10](standalone/R07.10.png) den Titel. Die elf steuerbaren Fälle in DE hell bei 390 px und US dunkel bei 1280 px ergaben über alle drei Versionen paarweise identische normalisierte Lernverlaufstexte. [Alle 66 Beobachtungen](standalone/Quest.tsv) messen zusätzlich den horizontalen Überstand der Karte. Die zusätzliche Hilfe in R07.10 mitsamt Entwicklungskennzeichen liegt außerhalb von F01.

## Umfang und Grenzen

Pro Stand 44 Profile. Für Z01 wurden 390, 820 und 1280 px, DE und US, hell und dunkel, 100 % und 150 % Schrift kombiniert. Die übrigen zehn Fälle wurden in 390 DE hell und 1280 US dunkel bei 100 % verglichen. Je Profil entstanden drei DOM-Aufnahmen für Übersicht, Fach und geöffnetes Thema. Sichtkontrolle anhand der verlinkten Ausschnitte ergänzt die Messungen. Für 150 % wurden nur die berechneten Schriftgrößen der betrachteten Elemente im laufenden Browser skaliert. Das ist eine Belastungsprobe für Umbrüche. Systemweite Schriftvergrößerung und Safari auf einem physischen Gerät sind damit nicht geprüft.

Die Referenz nutzt die gesamte unveränderte HTML-Datei mit ihrem eigenen Rahmen. Der Start führt direkt zur Übersicht. Der Test öffnet Maths und Time & Numbers per Eingabetaste, stellt den Fall im isolierten Vorlagen-Frame ein, schließt per Leertaste, kehrt über „Übersicht“ zurück und öffnet aus dem gewählten Zustand erneut. In der App erzeugt die gemeinsame Fixture denselben Zustand über Bewertungsdaten. Fachwege, Rechte, Rücksprung und Funktionsregression sind ergänzend separat belegt. Der Guide simuliert nur einen vollständigen Weg. Die produktive Breite folgt dem vorhandenen App-Rahmen. Bei 390 px sind innen 324 px statt 308 px verfügbar, bei 1280 px 786 px statt 1174 px. Die Breite und die zusätzlichen funktionsfähigen Pfeile an den übrigen Themen bleiben deshalb bei der Bewertung getrennt von Farben und Typografie.

## Erstbefunde und Nachprüfung

1. Zwei frühe Navigationsproben warteten auf einen Einstiegslink im Verzeichnis. Die Datei öffnet direkt die Übersicht. Nach Korrektur des Prüfwegs liefen Referenz- und Vorher-Matrix jeweils im ersten vollständigen Lauf durch.
2. In [der ersten Kandidatenmatrix](erstbefund/Messungen.tsv) stimmten die erfassten SVG-Winkel. Die zusätzliche Sichtprüfung entdeckte am [ersten Kandidaten](erstbefund/after-390.png) und in der [ersten lokalen Kombination](erstbefund/combined-390.png) einen zweiten, leicht versetzten Pfeil. Ein vorhandenes Pseudoelement zeichnete über dem SVG. Die ergänzende Messung bestätigte dies bei jeweils 40 von 40 geladenen Zuständen für [Kandidat](erstbefund/after-Pfeile.tsv) und [Kombination](erstbefund/combined-Pfeile.tsv). Die Dateien wurden am Ende dieser gezielten Fehlersuche im Arbeitsverzeichnis bereits aktualisiert. Die Bilder und Prüfsummen der beiden ersten Eingabestände stehen im Ordner `erstbefund`.
3. Atlas1-BQ präzisierte die CSS-Regel. Der vollständige Kandidatenvergleich wurde wiederholt. Der Test kombiniert fünf Themen, offen und geschlossen, zwei Bildschirm- und Sprachvarianten sowie zwei Schriftgrößen. Alle 40 Zustände zeigen jeweils genau einen Pfeil für [Kandidat](anschluss/after-Pfeile.tsv) und [Kombination](anschluss/combined-Pfeile.tsv). Die erneut aufgenommenen Übergangsbilder zeigen keine Dopplung mehr.
4. **Schlussprüfung A3 und I3.** Die letzte Änderung begrenzt die Meldung über einen Themenwunsch auf Zugänge mit Leserecht für das Lernen. Bei den hier verwendeten synthetischen Elternkonten bleiben die F01-Ansichten unverändert. Gegenüber A2 (`53c794e534b22ff17dc07ac03e78c24d2abf87e236833755c59d06162960a4f0`) und I2 (`42ac90cb1d5c4a206c173f48de9a032d8845b305f79042effcd5fd8c42386696`) stimmten im neuen Browserlauf alle 44 Profilmessungen des Kandidaten und erneut je 40 Pfeilprüfungen in App und lokaler Kombination überein. Alle 30 Kandidatenbilder und vier Aufnahmen des Übergangs sind [bytegleich](A3.tsv). Die Rollen ohne Lernzugang gehören zur separaten Rechteprüfung.

## Wiederholung

Angaben jeweils als SHA-256. Die Prüfläufe verwenden ausschließlich synthetische Beispiele.

| Eingabe | Prüfsumme |
|---|---|
| R07.10 | `fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b` |
| index.html vorher | `c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8` |
| index.html Kandidat | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| f017-fixture.mjs | `4cf8ed38d2c673e5cd1f1e883236a1c780e493282498b1b262ad1d382326ceb0` |

Mit Node 22, Playwright und Chromium sowie den Testabhängigkeiten im jeweiligen Checkout. `D` bezeichnet diesen Nachweisordner, `ALT` einen unmodifizierten Checkout der Basis 793b95c5 und `NEU` den Kandidaten. Alle Pfade absolut angeben. `F` ist die zugehörige Fixture. Die Git-Objekte der drei verlinkten Styleguides müssen im lokalen Objektbestand vorliegen.

```bash
F="$D/../f017-fixture.mjs"
OUT="$(mktemp -d)"
P=docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku
git -C "$NEU" show 770b59d4f024bfc03fd458d9a4b440beb1c834d0:"$P-R07.2.html" > "$OUT/r2.html"
git -C "$NEU" show d8031b180ce3a9ca772533be222fb33b1a8bccd7:"$P-R07.5.html" > "$OUT/r5.html"
git -C "$NEU" show 9d7c28d8e40eb424845af89dca4e8e158395da13:"$P-R07.10.html" > "$OUT/r10.html"

node "$D/nova.mjs" guide "$OUT/r10.html" "$OUT/guide"
(cd "$ALT" && node "$D/nova.mjs" before . "$OUT/before" "$F")
(cd "$NEU" && node "$D/nova.mjs" after . "$OUT/after" "$F")
node "$D/abgleich.mjs" "$OUT" "$OUT/Messungen.tsv"
node "$D/entwicklung.mjs" "$OUT/r2.html" "$OUT/r5.html" "$OUT/r10.html" "$OUT/stufen"
node "$D/standalone.mjs" "$OUT/r2.html" "$OUT/r5.html" "$OUT/r10.html" "$OUT/standalone"
node "$D/anschluss.mjs" guide "$OUT/r10.html" "$OUT/anschluss"
(cd "$ALT" && node "$D/anschluss.mjs" before . "$OUT/anschluss" "$F")
(cd "$NEU" && node "$D/anschluss.mjs" after . "$OUT/anschluss" "$F")
(cd "$NEU" && node "$D/pfeile.mjs" after . "$OUT/anschluss" "$F")
# Optional die lokal erzeugte Integration mit PR #462, INTEGRATION bezeichnet deren absoluten Pfad
(cd "$INTEGRATION" && node "$D/anschluss.mjs" combined . "$OUT/anschluss" "$F")
(cd "$INTEGRATION" && node "$D/pfeile.mjs" combined . "$OUT/anschluss" "$F")
```
