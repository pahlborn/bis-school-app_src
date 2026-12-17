# Nova · Sichtvergleich #474 · BQ-ÜH-001 U01

PI 03 › BQ-PI03-E03 › F-018-US03. Auftrag E01 und K01. Die Elternhilfe soll Eltern und Kind an der konkreten Aufgabe ins Gespräch bringen. Basis für Darstellung und Status ist der Entwurf [R07.13](https://github.com/pahlborn/bis-school-app_src/blob/8accfbb713705ba037f2b984e08149517ba4ba3c/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.13.html) mit SHA-256 `6afb9548cf51d6953dbbb08f7205e20166caf64cf6e74f124b7afb7ca87d7fc1`. Für den Wortlaut gilt Elterntexte R02, für die Gegenprobe der Gestaltungsstand [R07.12](https://github.com/pahlborn/bis-school-app_src/blob/3ddfc0c8c888f321aed3d1005646ece045423cda/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.12.html) mit SHA-256 `eca88edfcdb271b8914a1da4147e6402e0aa19e9dd39d45d80f52b73d4efc1ac`.

## Sichtvergleich

Die 80 Zeilen in [vergleich.csv](bilder/vergleich.csv) verbinden die PNG-Ausschnitte je Zustand. Jeder Zustand wurde separat aufgenommen. Bytegleiche Bilder teilen sich einen Pfad. DE und US, 390 × 844 und 1280 × 900 CSS-Pixel, Mia und leeres Namensfeld, zu und offen, fünf Fälle. `odd` steht für 8.150 statt 8.149, `clock` für 6:25 statt 6:30, `two` für Parität und Stellenwert, `missing` für eine abweichende Aufgaben-ID und `zero` für keine Vormerkung. Die Anzahl zählt Elemente auch bei geschlossener Hilfe. Die Höhen beziehen sich auf das gesamte Hilfedetail einschließlich Kopf.

R07.12 → R07.13. In allen 80 Paaren bleibt der Hilfekopf gleich. Die beiden Beispielblöcke sind leichter zu überblicken. Bei Mia und deutscher Sprache auf 390 px sinkt die Höhe von 1459 auf 1196 px. Bei Mia und US-Englisch auf 1280 px sind es 931 und 866 px. Die Uhr bleibt bei 60 Teilstrichen. Die Spitzen ihrer Zeiger liegen im Koordinatenraum des SVG mit Mittelpunkt (100 / 100) bei (89,6 / 138,6) und (100 / 162).

## Verfahren und Grenzen

Offline mit Playwright in Chromium 141.0.7390.37, helles Farbschema. Die Probe extrahiert das eingebettete cardDocument aus beiden Styleguides. Für den neutralen Fall wird ausschließlich der Vorname im Speicher geleert. Die App-Probe setzt in der lokalen HTML-Fassung eine Testfunktion vor helpHTML. Die Funktion befüllt den isolierten Browserspeicher mit synthetischen Daten und rendert helpHTML(assessQuest('numbers')) mit bqPresent im nachgebildeten Kartenrahmen im originalen aboutBody. Nutzerdaten, Zugang und Navigation sind nicht Teil dieses Vergleichs. Der Browser öffnet die Hilfe mit Enter und schließt sie mit der Leertaste. Der Fokus wird am summary geprüft. Kein Nachweis der gesamten Tabfolge, von Bildschirmlesern, Mobilgeräten oder tatsächlichem Lernerfolg.

Die App nutzt die Originalgeneratoren oddEven, clockRead und placeValue mit gesteuerter Zufallsfolge. Die Werte der sichtbaren Aufgaben und die im Entwurf gezeigten Antwortreihenfolgen stimmen mit den Eingaben für die App überein. Für die Stellenwertaufgabe hat der Entwurf keine Auswahlzeile. Die App erhält 600, 6, 6.000 und 60. Der Entwurf modelliert Aufgaben über Kennungen und Zahlen. Er enthält keine vollständigen gespeicherten App-Objekte.

Die im Zweierfall verdrängte erste Vormerkung für 4.052 + 100 enthält im Entwurf die Erstwahl 4.053. Die Originaloptionen sind 4.152, 5.052, 3.952 und 4.062. Der Vergleich übernimmt 4.053 als Gegenprobe. 16 weitere App-Ansichten verwenden die gültige Erstwahl 4.062. Das Skript vergleicht den sichtbaren Text beider Wege. Für den Nachweis der Auswahl aus drei gültigen Vormerkungen dient nur der zweite Weg.

## Wiederholung

In einem Prüfverzeichnis liegt der App-Checkout unter `app/`. Das eingebundene Playwright muss Chromium starten können. Die verlinkten HTML-Dateien als `nova-r12.html` und `docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.13.html` ablegen. Die beiden Prüfskripte ins Prüfverzeichnis kopieren. Dort `node nova-test.mjs` und danach `python3 nova-compare.py` ausführen. Die PNGs und die CSV entstehen in `nova/`. Die lokalen JSON-Dateien enthalten je Fall zusätzlich die sichtbaren Texte und die Geometrie.

## Urteil am geprüften Stand

SHA-256 von index.html vor und nach dem Lauf `847965a2b4d1c14e00b6d18da8ffabd19f4b88952c55e616cc14c9768dc79eb1`. Eingebettete App vor Testzugang `a1a9783eb963d3a7dedcd9c9e9c0e323eb935bba37b8a0562a9b370da47b4b24`. [SHA256SUMS](bilder/SHA256SUMS) für 123 verschiedene PNGs und die CSV trägt SHA-256 `5c8341d46036e88faa76a695ae8e577d2b21cb991221e04007f47a15c52a5430`.

**Für die unabhängige Abnahme mit den folgenden Abweichungen vorlegbar.** In allen 80 Vergleichen sind Status und personalisierte oder neutrale Überschrift erhalten. Die erwarteten 0/1/2 Beispiele erscheinen beim Öffnen, ohne horizontalen Überlauf. Bei fehlender Zuordnung sieht die Hilfe aus wie ohne Vormerkung. Die 16 Zusatzproben liefern jeweils denselben sichtbaren Text wie der zugehörige Zweierfall. Das Urteil begrenzt sich auf die Darstellung. Nova hat auch CSS-Vorschläge geliefert. Die unabhängige Produktabnahme bleibt bei Atlas1-D.

| Stichprobe | R07.13 | App | Befund |
|---|---|---|---|
| [DE 390 Mia geschlossen](bilder/de-390-Mia-odd-closed-app.png) | 357 × 55 | 292 × 66 | Im schmaleren Kartenrahmen wandert der Status gut lesbar in eine zweite Zeile. |
| [DE 390 Mia Uhr](bilder/de-390-Mia-clock-open-app.png) | 357 × 862 | 292 × 894 | Beide Zeiger und alle Teilstriche sichtbar, langer Zeiger blau statt grün. Die App zeigt zusätzlich die Rechnung mit fünf Minuten. |
| [DE 390 Mia zwei Aufgaben](bilder/de-390-Mia-two-open-app.png) | 357 × 1196 | 292 × 1092 | Zwei getrennte Blöcke mit gemeinsamer Einleitung. Die vier Stellen stehen in eigenen Tabellenspalten. |
| [US 1280 neutral zwei Aufgaben](bilder/en-1280-neutral-two-open-app.png) | 754 × 866 | 721 × 805 | Beide Rückfragen und alle Antwortoptionen sichtbar, US-Tausenderkomma. |
| [DE 390 neutral fehlender Beleg](bilder/de-390-neutral-missing-open-app.png) | 357 × 603 | 292 × 698 | Bestehende allgemeine Themenhilfe mit Ziel und Alltagsideen gemäß #474 statt der zwei Musterübungen. Kein Versuch behauptet. |

**Gestaltungsgrenzen.** R02 hat Vorrang beim Wortlaut. Die App nennt die erste Antwort neutral und setzt die Gesprächsfrage fett. Die Erklärung steht im R02-Absatz mit eigener Lösungszeile. Der separate Titel „Warum das so ist“ und die grün hervorgehobene Sprechblase des Entwurfs fehlen. Die Stelle der 6 und die Zeiger sind bildlich nachvollziehbar. Im Fall 08.1 bleibt eine Abweichung von R06 S06 und S10. Die App nutzt die letzte Ziffer, der Entwurf zeigt zusätzlich die Paarbildung an Knöpfen. Die Werte 8.150, 8.149 und die Gegenfrage zu 8.148 bleiben erhalten. Die Rückfragen dieser Muster sind kein Beleg für eine eigene Rückfrage in allen 112 Varianten.

**Erstbefund und Nachprüfung.** Bei 3345dc48 berührte die Fokuslinie die Einleitung und die Mathematikfrage stand auf Deutsch noch im englischen Original. Am geprüften Stand stehen die Einleitung mit Abstand zur Linie und die deutsche Frage im Beispiel. Am Mobilformat wuchs die Beschriftung des Maßstabs von etwa 6 auf 10 CSS-Pixel. Die Achsentexte des Balkendiagramms bleiben mit etwa 8 bis 10 px klein.

**Zusatzlauf.** `node nova-all.mjs` prüft die Geometrie aller 112 Varianten mit 208 verfügbaren q- und q2-Datensätzen aus `app/tests/fixtures/ueh-r02.json` (SHA-256 `ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52`). 832 Ansichten mit Mia in DE und US auf 390 und 1280 px. Für diese Probe sind die optionalen Quests im isolierten Speicher freigeschaltet. Alle Ansichten enthalten einen Beispielblock. Kein Hilfebereich läuft seitlich über. Sechs Messhinweise im gedrehten SVG-Achsentext der Balkendiagramme 50.1, 50.2 und 51.1 bei 1280 px, je DE und US. Sichtkontrolle zeigt jeweils die vollständige Achsenbeschriftung im Bild. Die Zusatzprobe prüft die Geometrie, die fachliche Zuordnung und den Wortlaut prüfen andere Rollen.

## Fachprofile nach Register R02

- **S01 R01** · Lernziel ist, an der Aufgabe zu zeigen, was eine Ziffer wert ist. In 4.605 unterscheiden die Spalten 60 und 600. Die Rückfrage verlangt, die 6 für den Wert 60 an die richtige Stelle zu setzen. Bei fehlendem Beleg erscheint keine Aussage zur Antwort des Kindes. Die Darstellung erlaubt keine Diagnose.
- **S02 R01** · Am Originalzifferblatt sind 6:25, 6:30, 6:35 und 7:30 zu unterscheiden. Die erste Wahl und die tatsächliche Lösung liegen fünf Minuten auseinander. Die nicht angebotene 4.053 ist als Gegenprobe dokumentiert. Kein Schluss auf andere Generatoren oder die Unterrichtsmethode.
- **S11 R02** · Eltern können mit der hervorgehobenen Frage zur letzten Ziffer beginnen und anschließend 8.148 prüfen. Ohne Vornamen bleibt die Ansprache neutral. Bei fehlender Antwortzuordnung entfällt die konkrete Nachfrage. Keine Erprobung mit Familien. S03 und S04 bleiben offen.

## Nachprüfung am Commit 8d04a0f2c72dfaa7e91ebdac4efe9c7e27b321b3

Beim Rechteck 31.1 war das rechte Ende von „4 cm“ am SVG-Rand angeschnitten. Im erneut exportierten Prüfbild 43 (SHA-256 `682950a4fd8f983b08a652f6f65232d3247a7de306333bb6e3c926f6c4a70ea5`) sind beide Bögen des m sowie die untere Angabe „8 cm“ vollständig zu sehen. Unabhängige Kontrolle mit `nova-all.mjs` und dem Rechteck 8 × 4 cm in beiden Sprachen. Die rechte Beschriftung ragt bei 390 bzw. 1280 px um 2,31 bzw. 3,70 px über die SVG-Fläche hinaus. Mit `overflow:visible` bleiben zum rechten Rand des Bildbereichs noch 37,90 bzw. 99,83 px Platz. Auch das zweite Rechteck mit 9 × 6 cm passt in beiden Sprachen und Breiten. Die Messdaten zu den acht Ansichten stehen nach dem Lauf unter `bounds` in `nova-all.json`.

Die DOM-Probe liest unter `language` die Sprachangaben von Aufgabe, Auswahlgruppe und gegebenenfalls Bild. Im deutschen Elternbereich bleiben bei 08.2 „Odd“ und „Even“ sowie bei 32.1 die englischen Flächen- und Umfangsoptionen als en-US gekennzeichnet. Die jeweilige Aufgabenüberschrift trägt de. Im US-Elternbereich bleiben die deutschen Anleitungsaufgaben auf Deutsch markiert. Geprüft sind die Attribute und die sichtbare Darstellung. Die Aussprache einzelner Hilfstechniken wurde nicht geprüft.

Alle 80 Vergleiche und 16 Dreierproben wurden wiederholt. Die 123 eindeutigen PNGs sowie die Vergleichstabelle stimmen byteweise mit dem ersten Lauf an index.html mit SHA-256-Anfang e46e0ea2 überein. Das Rechteck gehört zum zusätzlichen Lauf mit 832 Ansichten.

## Nachprüfung zu 40.1 am Commit 125b656b9e6ab14f050835ed1f7a4bcc4c819aaf

SHA-256 von index.html vor und nach dem Lauf `0897855e3adf033c3a462806b1751e293ef874ce2526260bd4b6c2a16dd88031`. Eingebettete App vor Testzugang `0ad658332fa67a4bbf700704d8d56c59f6cb89f32d5a9776c65fe4620aa1c54f`. Geprüfte rendered.json `660246b2b7c871fe51a356d1f61c1329d120a38cb3d34a4557f27a108adcdc38`.

Der erneute Lauf mit nova-all.mjs bestätigt die 832 Ansichten mit denselben sechs Hinweisen zu gedrehten Achsentexten. Für 40.1 wurden die Textgrenzen der Lösungszeile zusätzlich per DOM-Range in beiden Sprachen auf 390 und 1280 px gemessen. In allen acht Ansichten liegen die sichtbaren Textteile im Lösungsabsatz. Bei der Rampenkarte steht hinter „Control“ die belegte Bedingung „The ramp stays at the same steepness.“ Die zweite Aufgabe zeigt „One variable“ ohne diese Bedingung. Die vier Textausgaben entsprechen den Einträgen in rendered.json. Kein neuer Sichtbefund. Die 80 Bildvergleiche betreffen die unveränderten Aufgaben von Time & Numbers und bleiben am oben ausgewiesenen Bildstand.

## Schlussvermerk zu 5d5c67b3d32e0b5b4c8040e272d52ea570c43efb

Der Vergleich mit 125b656 ergab keinen neuen Sichtbefund. SHA-256 von index.html vor und nach dem Lauf `766e4a941f89371254d65b1daef1cdfa71fe9ec0a71d5725211e1701471bc930`, eingebettete App vor Testzugang `85d69e0f5a71cc8a59cf6a6c971208262c1e5c88cb450fc94c2964d61a5d3e39`.

- **Bildidentität.** Beide App-Fassungen wurden mit dem Szenario von `node nova-test.mjs app` neu gerendert. Nach einer Zeitüberschreitung beim Laden der lokalen Seite wurde im Wiederholungslauf das Wartefenster von 4 auf 30 Sekunden erhöht. In allen 80 Zeilen der Vergleichstabelle stimmen die SHA-256-Werte der beiden App-Aufnahmen und der jeweils archivierten App-PNG überein. Alle 16 Zusatzproben sind zwischen den beiden Commits ebenfalls bytegleich. Die Referenzen und das Bildmanifest bleiben unverändert.
- **Darstellung.** `nova-all.mjs` bestätigt 832 Ansichten mit denselben sechs Hinweisen im SVG-Achsentext. In den acht gesonderten Ansichten zu 40.1 beginnt die Rampenbedingung jetzt unter „Control“ auf einer eigenen Zeile. Der gesamte Text bleibt innerhalb des Absatzes. Die andere Aufgabe enthält weiterhin nur „One variable“ als Lösung.
- **Methodenhinweis.** Ohne Vormerkung ist der Vorbehalt zu den Sprunggrößen in wordprob und combos in DE und US auf 390 und 1280 px vollständig sichtbar, ohne Quellenangabe oder Überbreite. In der Kontrollquest numbers erscheint er in keiner der vier Ansichten. Die oben beschriebenen Grenzen des Sichtvergleichs bleiben bestehen.

Archivhinweis · Für Git ist die Vergleichs-CSV auf LF normiert. Das beigefügte Manifest und Vergleichsskript berücksichtigen diese Zeilenenden. Die PNGs sind unverändert.
