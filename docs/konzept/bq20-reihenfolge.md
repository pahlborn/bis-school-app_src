# Reihenfolge für BQ 2.0

**Stand:** 25.12.2026 · **Status:** Reihenfolge der zehn Blöcke von Peter **entschieden** („wir folgen der reihenfolge von oben“). Kein Auftrag an Atlas, keine Änderung an BQ, kein Termin.

Grundlage sind die 73 Aufgabenarten, die im Lernlabor 2 mit „Ja“ vorgeschlagen sind (`bq20-vorschlag.mjs`). Auch diese Auswahl ist noch nicht bestätigt.

## Es gibt keinen fertigen IB-Jahresplan

- Die IB beschreibt Mathematik im PYP in vier Entwicklungsphasen und bewusst nicht nach festen Altersstufen. Schulen dürfen das Dokument an ihren Bedarf anpassen (IB, Mathematics scope and sequence, 2009, Abschnitt „How to use …“). Eine Monatsfolge für Grade 3 steht nicht darin.
- Jede Schule plant ihr Jahr selbst. Den Plan dieser Schule bekommen wir nicht (Peter, 25.12.).
- Auch andere Schulen ordnen verschieden. Drei US-Pläne für Grade 3 (Common Core, keine IB-Pläne), Stand der gefundenen Dateien:

| Plan | Reihenfolge |
|---|---|
| [Havre](https://resources.finalsite.net/images/v1742420897/havrek12mtus/av3ikotmnzclftu83yvg/Grade3Math2021.pdf) | Stellenwert, Runden, Plus/Minus, Mal/Geteilt, Brüche, Volumen und Masse, Zeit, Daten, Umfang und Fläche, Formen |
| [Harris County](https://resources.finalsite.net/images/v1725393338/harrisk12gaus/weucftkuuvxzkxur7rcg/Grade-3-Mathematics-Comprehensive-Grade-Level-Overview.pdf) | Mal, Geteilt, Stellenwert und Plus/Minus, zweischrittige Aufgaben und Zeit, Brüche, Länge, Umfang, Fläche, Formen |
| [Fairfield](https://resources.finalsite.net/images/v1788889644/fairfieldschoolsorg/zf5hexnhgxroii6hpekp/Grade33.pdf) | Plus/Minus, Mal, Mal/Geteilt und Fläche, mehrstelliges Plus/Minus, Messen und Brüche, Geometrie, Mal und Brüche vertieft |

Gemeinsam ist allen drei: Rechnen zuerst, Brüche nach dem Einstieg in Mal, Formen spät.

## Die zehn Blöcke

- Blöcke 1 bis 3 fassen die Themen zusammen, die BQ in seinem Kriterienkatalog führt (`src/module/standardkatalog.mjs`: M-N1 bis M-N6, M-D1, M-M1). Der Katalog sagt nichts darüber, wann die Schule sie unterrichtet.
- Blöcke 4 bis 10 folgen der Reihenfolge des Oxford-Buchs PYP 3 (Units 1 bis 10). Ein Buch nach Themen ist kein Zeitplan.
- Die Folge ist fachlich begründet, aber nicht mit dem Unterricht abgeglichen. Die Schule kann anders vorgehen.
- Bewertungen und Konten im Repo sind Testdaten (Peter, 25.12.). Sie belegen keinen Unterrichtsverlauf.

| Block | Inhalt | Anzahl | Woher |
|---|---|---|---|
| 1 Zahlen verstehen | Zahlen lesen · Zahlen ordnen · In Schritten zählen · Zahlen umbenennen · Ziffer und Stellenwert · Stellenweise verändern · Gerade und ungerade | 7 | BQ-Katalog M-N1, M-N2 |
| 2 Runden, Plus, Minus | Runden · Ergebnisse schätzen · Additionssprünge · Subtraktionssprünge · Grundaufgaben erweitern · Durch Zerlegen rechnen · Über den Zehner · Plus-Minus-Familien · Schriftlich addieren · Schriftlich subtrahieren · Veränderung rekonstruieren · Teile und Ganzes · Mengen vergleichen | 13 | BQ-Katalog M-N3 bis M-N6 |
| 3 Längen und Diagramme | Eine Länge messen · Längeneinheiten verbinden · Daten in Striche und Anzahlen übersetzen · Ein Bilddiagramm und seine Skala lesen · Ein Balkendiagramm bauen · Ein Bilddiagramm bauen · Daten vergleichen und Unterschiede berechnen | 7 | BQ-Katalog M-M1, M-D1 |
| 4 Mal und Geteilt | Gleiche Gruppen multiplizieren · Malfakten herleiten · Gleich verteilen · Gleich große Päckchen · Mal-Geteilt-Familien · Mehrere Schritte planen | 6 | Oxford Unit 1 |
| 5 Brüche | Ganze gleich teilen · Brüche lesen · Brüche vergleichen · Brüche auf der Zahlengeraden · Gleichwertige Brüche · Ganze und Reste verteilen | 6 | Oxford Unit 2 |
| 6 Geld | Münzen zählen · Geld auf mehrere Arten legen · Wechselgeld geben | 3 | Oxford Unit 3 |
| 7 Muster und Gleichungen | Musterkern finden · Rechenmuster ausführen · Zahlenmaschine · Wachsende Figuren · Unbekannte Zahl · Gleichungen ausgleichen | 6 | Oxford Unit 4 |
| 8 Fläche, Masse, Volumen, Zeit | Den ganzen Rand messen · Eine Fläche bedecken · Ganze und halbe Flächeneinheiten · mL und L verbinden · g und kg vergleichen · Eine Waagenskala lesen · Den Stundenzeiger deuten · Eine Zeigeruhr ablesen · Eine Uhr stellen · Zeitangaben übersetzen · Stunden und Minuten verbinden · Eine Zeitdauer verfolgen | 12 | Oxford Unit 5 |
| 9 Formen und Karten | Merkmale ebener Formen · Prisma und Pyramide vergleichen · Winkel mit rechter Ecke vergleichen · Symmetrieachsen untersuchen · Eine Bewegung erkennen · Rasterfelder belegen · Eine Karte lesen · Einem Weg folgen | 8 | Oxford Units 6 bis 8 |
| 10 Daten vertiefen, Zufall | Mit Schnittmenge und Außenbereich sortieren · Modalwerte finden · Chancen sprachlich einordnen · Alle Kombinationen bilden · Ein Chancenmodell gestalten | 5 | Oxford Units 9 und 10 |

Nicht alles davon steht in Oxford: Bei einigen Aufgabenarten ist nur Ontario die Quelle. Sie stehen beim passenden Thema.

Die Reihenfolge sperrt nichts. Feste Voraussetzungen zwischen Quests hat Peter bisher nicht freigegeben (`voraussetzungen-entwurf.md`).

## Lücken gegenüber dem BQ-Katalog

- **Zahlen bis 9999 (geschlossen am 25.12.):** M-N1 und M-N2 reichen bis 9999, M-N3 rundet auch auf Tausender; auch Oxford PYP 3 arbeitet beim Stellenwert vierstellig. **Entschieden (Peter, 25.12.): vierstellig.** Im Labor ist jetzt in Block 1 und beim Runden jeweils Beispiel 1 dreistellig und Beispiel 2 vierstellig. Plus, Minus und Schätzen bleiben dreistellig; der Katalog nennt dort keinen Zahlenraum. Ontario verlangt für Grade 3 nur Zahlen bis 1000 (B1.1), vierstellig geht also darüber hinaus.
- **Liniendiagramme:** M-D1 nennt Balken- und Liniendiagramme. Im Labor gibt es dafür keine eigene Aufgabenart.

## Offen

- BQ stellt heute schon vierstellige Fragen (Time & Numbers: `placeValue`, `expandedZeroQ`; Rounding Road: `roundThousandQ`). Die Wege im Labor können jetzt vier Stellen. Ob und wann BQ sie dort bekommt, ist offen.
- Soll das Labor eine Aufgabenart für Liniendiagramme bekommen (Block 3)?
- Wie BQ mit den zwölf Aufgabenarten umgeht, die ein Mensch mitbeurteilen muss (alle auf „Später“).
