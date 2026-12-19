# Nova · #477 · F-022 U02 · Sichtvergleich

## Auftrag und Referenzen

PI 03 › BQ-PI03-E03 › 03.03 › 03-B und PI 07 › BQ-PI07-E02. R01 (#477, 7839489211) bestimmt die Zustände und Tests. R02 (7839566709) bestimmt Zuständigkeit und Ausgangsbasis. Grundlage sind ATLAS-EL R03, Rollen R01, Register R02, Textleitlinie und Agentarium §3. Nova prüft die visuelle Wirkung im Browser mit synthetischen Konten. Keine Produktänderung und keine Abnahme.

* Vorher nach N01 `0950d3b49ab1875939fa012a6770863e1f69c7dc`, SHA-256 der index.html `b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206`.
* Nachher D03 `c1f3b6c456c424f9c6f5aac8d0c8ec809d7be3a1`, SHA-256 der index.html `4b15be1f2cb733eecec9fad40375e1f72ff261547c576be2fd505df0249de9c0`. Die CSV führt die tatsächlich geladene Version je Bild.
* Gesamtstyleguide R07.30 und Drei-Zustände-PNG aus #460 bei `bab4dd58e0b95371cc9b6c62252e0dc566e3abb7`. Lokale Prüfsummen stimmen mit dem Quellenvermerk überein. HTML `84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12`, PNG `85e2e89dcf8c07b84cbd8e62722e05606f1317cbbcd257f20488a395f9b29f05`.
* Die beiden SVG aus target30 stimmen in Breite, Höhe, viewBox, allen Kindelementen und deren Attributen mit R01 überein. Gemäß Quellenkorrektur werden alle **vier** Pfade nur für gehalten gezeichnet. Fünf Kreise bleiben in beiden Formen gleich.

## Abgrenzung und Daten

Die Darstellung stammt aus Chromium 141.0.7390.37 mit Playwright 1.56.1 und Node 24.22.3. Beide Läufe nutzen die lokale App mit eingesetzten Gestaltungselementen und Schriften, den Konten-Testserver und regulärer Anmeldung. Die Schulkriterien und Übungsstände stammen aus dem Skript. Die internen IDs der synthetischen Konten und die Passwörter werden zur Laufzeit erzeugt. Die Messung erfolgt bei festem Testdatum 13.12.2026 mit reduzierter Bewegung.

Der Sichtvergleich umfasst je 18 Ansichten in DE und US bei 390 × 844, 820 × 980 und 1280 × 980 CSS-Pixeln, hell und dunkel, Grundschrift 16 und 24 px. 150 % meint Textvergrößerung über Wurzelschrift und die App-Schriftvariable. Fest gesetzte Größen bleiben erhalten. Die Bilder zeigen vollständige Elementausschnitte und können höher als der sichtbare Bildschirm sein. Die Kinderansicht bleibt in der verwendeten Kontoeinstellung englisch. Es gibt keine Aussage zu Browserzoom, Hardware, anderen Browsern, Betriebssystem-Kontrastmodi oder zur Sprachausgabe eines Screenreaders.

Die synthetische Evaluation vom 27.10.2026 enthält vier Zuordnungen. Die vorgegebenen Zustände sind für beide Läufe gleich. Das Skript hinterlegt die Übungsschritte im lokalen Konto. Es spielt keine Antworten per Tastatur nach.

| Test | Thema und Daten | Erwartete Wirkung |
|---|---|---|
| US01 T01 | Data Detective, M-N2 schulisch M | Kein Lernzielsymbol, keine Lernzielzeile, keine Belegkarte |
| US01 T02 | Time & Numbers, M-N1 schulisch C | Offene Scheibe und tatsächlicher Zielinhalt |
| US01 T03 | Word Problems, M-N4 schulisch C, M erreicht am 28.11. | Scheibe ohne Pfeil, Text grenzt Erreichen von Bestätigung ab |
| US01 T04 | Rounding Road, M-N3 schulisch C, M am 28.11., fünf von sechs eigenständig am 04.12. | Scheibe mit Pfeil und Bestätigung mit Datum |
| US02 T05–06 | Kind, manueller Focus, Auf einen Blick, Fach mit mehreren Zielen, beide Legenden, Themen, Nachweise, Aufgabensteuerung | Offenes Ziel im Fach hat Vorrang. Focus bleibt Text. |
| US02 T08 | Freigabe learning und school an Lehrkraft, Einstieg ins Thema Rounding Road | Nur der hier berechtigte Zugang wird bewertet. |
| US03 T09–10 | FAQ goal und Handbuch practice-focus | Beide Symbolformen mit Erläuterung in beiden Elternsprachen |

T07 und weitere T08-Gegenfälle wie Kindwechsel und gesperrte Direktlinks liegen bei Sentinel. Die zwei Kinderkacheln für das aktive und das bereits abgeschlossene Thema unterscheiden den Übungsauftrag vom Nachweis im Elternbereich. Ein neues Kindersymbol für inaktive Aufträge würde die vorhandene Bedeutung verändern.

### Profile

BQ-S01 R01 fordert einen konkreten Lerngegenstand. Der Blick geht zuerst zum Thema und zum beschriebenen Können. Ein schulisches M allein trägt keine Bestätigung. BQ-S02 R01 fordert eine prüfbare Stellenwertbeziehung. In 4.605 bzw. 4,605 steht die 6 an der Hunderterstelle für 600. Eine 6 an der Zehnerstelle wie in 4.065 stünde für 60. Das Kind könnte selbst die Stelle zeigen und den Wert begründen. Dies ist ein Prüfkriterium, keine beobachtete Leistung. BQ-S11 R02 trennt den Einstieg für Eltern von der Vertiefung. Die Statuszeile sollte vor dem Lernverlauf lesbar sein, der Nachweis erst auf Wunsch. Das reservierte Kinderprofil S10 bleibt offen.

## Wiederholen

In einem leeren Prüfverzeichnis das Produkt als `app/` bereitstellen. Die Skripte `nova.mjs` und `nova-compare.py` liegen daneben. Playwright 1.56.1, Chromium und Python 3 müssen verfügbar sein. Die Basis wird separat aus Git ausgelesen. Browserläufe einzeln ausführen.

```sh
mkdir nova-original
git -C app archive 0950d3b49ab1875939fa012a6770863e1f69c7dc index.html src tests/konten-hilfen.mjs tests/testbau-leser.mjs werkzeug styleguide package.json docs/inhalte docs/lizenzen | tar -x -C nova-original
for stand in alt neu historie
do
  for sprache in de en
  do
    node nova.mjs "$stand" "$sprache" || exit 1
  done
done
python3 nova-compare.py
(cd nova-bilder && sha256sum -c SHA256SUMS)
```

Die Rohbilder und Browsermessungen liegen nach dem Lauf in `nova-alt`, `nova-neu` und `nova-historie`. Die Datei `vergleich.csv` enthält eine Zeile je Vergleich, zwei Bildprüfsummen, beide HTML-Prüfsummen, Geometrie, Status, zugängliche Namen und Messhinweise. Die Pfade der 20 ausgewählten Paare sind relativ zur CSV. Leere Pfade kennzeichnen die übrigen lokal reproduzierbaren Ausschnitte. PNG-Prüfsummen gelten für diesen Lauf. Andere Geräte, Renderingbibliotheken und Schriftumgebungen können abweichen. Vorher und Nachher sind gleiche Kontoszenarien in zwei Produktständen. Der R07.30-Vergleich bewertet die maßgeblichen Gestaltungsmerkmale anhand der Originaldateien. Er behauptet keine Pixelgleichheit mit den drei isolierten Musterkarten.

## Abgleich am Produkt

R07.30 zeigt das Zielzeichen rechts vom Quest-Namen und die Zielzeile unter der Beschreibung vor dem Lernverlauf. Die Vorprobe hatte das Zeichen links und die Zeile erst im geöffneten Nachweis. Beide Abweichungen sind im geprüften Stand korrigiert. Gegenüber dem Original-PNG bleiben produktbedingte Unterschiede sichtbar. In der App bilden Schul- bzw. Übungsmarkierung und Klapppfeil mit dem Titel einen bedienbaren Kopf, die Beschreibung steht im Detailbereich. Die Referenz zeigt dreimal Time & Numbers ohne diesen Rahmen. Hier dienen drei Themen als echte, unterschiedlich zugeordnete Inhalte. Die Zielzeile hat den fett gesetzten Einstieg, 12 px oberen Abstand und Zeilenhöhe 1,45. Diese Unterschiede erlauben weiterhin, Thema, Inhalt und Stand getrennt zu lesen.

* In der Kinderansicht ersetzt die offene Zielscheibe das Puzzle bei Learning goal. Die manuelle Auswahl zeigt Focus ohne Zielscheibe. Der Stern der Belohnung steht getrennt. Das schon abgeschlossene Thema erhält keinen Auftrag für zusätzliches Üben.
* Neben dem Thema steht das Zielzeichen nach dem Namen. Im bestehenden Nachweis steht es vor dem Titel. Die Ergebniszeile bleibt bei geschlossenem Nachweis lesbar. Ein fehlendes Ziel erzeugt auch keine leere Klappkarte.
* Die offene Scheibe allein unterscheidet T02 und T03 bewusst nicht. Das leistet die Statuszeile. Der Bestätigungszähler ist gemäß D02 (#477, 7839792821) getrennt vom ersten Erreichen zu lesen. Die Erklärung in der Anleitung ordnet die sechs Aufgaben zeitlich nach Erreichen ein. D01 trennt die Anforderung Klassenniveau beim erstmaligen Erreichen vom Nachweis beim Halten.
* Das Beispiel im Handbuch steht im neuen Aufklapper im vorhandenen Kapitel. Der Bildvergleich öffnet ihn per Eingabetaste. In der Basis ohne diesen Aufklapper ist der entsprechende Kapitelausschnitt kürzer.
* Für D03 gilt die von Peter gewählte Variante 1. In der Themenlegende ist ausschließlich die Bestätigung im jeweiligen Thema gemeint. Die Fächerlegende behält ihren Bezug auf die Zusammenfassung. Die offene Scheibe kann auch nach beendetem Extra-Üben weiter gelten.
* Die zusätzliche gemeinsame Ansicht in decision/D03 stammt aus dem separaten Grenzfalllauf des Workers auf dem früheren D03-Stand `6f6f9cf5` (SHA-256-Präfix der HTML-Datei). Nova hat die acht Bildprüfsummen mit proof.json abgeglichen, die sichtbare Zuordnung und die beiden Begründungen in DE und US geprüft. Nur Number Combinations trägt den Pfeil. Nach Ende durch die Eltern bleibt Time & Numbers ohne Pfeil. Das Ende bei Word Problems durch die Bestätigung desselben Standards in Number Combinations wird eigens erklärt, ohne den Pfeil zu übernehmen. Diese ergänzende Sichtprüfung zählt nicht zu den 432 Paaren.

## Nachlauf D03 und Beleggrenzen

Die N01-Aufnahmen bestehen aus 408 Ausschnitten und 24 ergänzenden Ausschnitten der Themenlegende mit identischen Eingaben. Das vorliegende Skript erfasst beide Legenden in einem Lauf. Das Vergleichsskript prüft die synthetischen Eingaben und Browserversionen sowie die HTML-Versionen je Lauf.

Die erste deutsche Produktseite wurde mit `fdf18428a4c7a4a50444acc5e1cc9f620462c31c` geladen (SHA-256 `37c393581e0f4b674f7cfa94dcf970aa7415b2ebed8ea6c4beddfd5c2f06620d`). Während der Aufnahme wechselte die Datei auf c1f3b6c. Der einzige Unterschied in index.html betrifft Zeile 7733. Der Handbuchlink steht jetzt direkt am letzten Erklärungssatz in der FAQ statt in einem eigenen Absatz. Das Vergleichsskript stellt durch Rücknahme genau der beiden sprachabhängigen Absatzänderungen die frühere Prüfsumme wieder her. Alle zwölf betroffenen deutschen FAQ-Bilder wurden auf c1f3b6c mit `node nova.mjs faq de` wiederholt. Die US-Serie und die M/E-Proben liefen bereits vollständig auf c1f3b6c. Damit stammen 228 der 432 neuen Ausschnitte direkt aus c1f3b6c und 204 unveränderte deutsche Ausschnitte aus fdf1842. Für die Wiederholung am Endstand genügt die obige Schleife. Für FAQ und Handbuch gelten die benachbarten Statuswörter als zugängliche Information. Das wiederholte Zeichen ist dekorativ.

Der Ergänzungslauf `historie` prüft unabhängig von den 432 Paaren den Erhalt eines früheren Verlaufs bei schulischem M und E. Die synthetische Eingabe enthält einen zum Evaluationsdatum gespeicherten Abschluss durch Eltern für Word Problems (M) und einen App-Abschluss für Rounding Road (E). Geprüft werden beide Sprachen bei 390 px, 150 % und dunkler Darstellung. Die Eingaben zeigen einen gespeicherten Sonderfall. Sie sind kein Nachweis über die Häufigkeit solcher Daten oder die Entstehung bei regulärer Übung. Die vier zusätzlichen Bilder und die Tastaturprobe des Handbuchlinks sind in `historie.csv` belegt.

Die Browserprüfung erfasst das echte DOM und die zugänglichen Namen mit Playwright. Die beiden Sprachen werden getrennt geprüft. Bei den drei Nachweisen pro Sprache prüft das Skript den geschlossenen Anfangszustand, öffnet mit Eingabe und schließt mit der Leertaste. Der Fokus bleibt auf dem Auslöser. Diese Tastaturprobe erfolgt beim Wechsel der Zustände bei 820 px, 100 % hell. Die übrigen Größen variieren die Anzeige des Zustands. Der beim Aufklappen sichtbare Fokusrand liegt in der FAQ eng über der ersten Textzeile, bereits in N01 sichtbar.

Die Matrix prüft die SVG-Kindelemente samt Attributen, Reihenfolge, viewBox und Darstellung bei 22 × 22 CSS-Pixeln. Sie misst Breiten an HTML-Elementen mit einer Toleranz von einem Pixel. In den zwölf Ansichten von „Auf einen Blick“ bei 100 % meldet die innere Symbolzelle sechs Pixel mehr Scrollbreite als Innenbreite. Die 22 px breite SVG-Box steht in einem 20 px breiten Feld mit sichtbarem Überlauf. Es bleiben 8,39 px Abstand zum Text, bei 150 % sind es 22,59 px. Kein Text und kein Teil der Zielscheibe werden dort abgeschnitten. Die CSV hält die Messwerte fest.

## Urteil

**Die Sichtprüfung nach D03 ist bestanden.** Von 432 Paaren sind 404 Bildpaare verändert und 28 bytegleich. Die Einzelprüfung weist 336 offene, 96 erreichte und 240 bestätigte Symbole über alle Ausschnitte aus. Alle 672 Vorkommen entsprechen in Größe und Form der Vorlage. 216 tragen einen zugänglichen Namen im Browser, 456 sind bei erläuterndem Text oder Wiederholung dekorativ ausgeblendet. Die früher doppelt vorhandenen Namen sind im zugänglichen Baum beseitigt.

Für T03 weist die Karte das erstmalige Erreichen am 28.11. aus. In der ersten Gruppe für die Bestätigung sind getrennt davon 0 von 6 bearbeitet. Der Zähler nennt das D02-Kriterium. T04 zeigt die Bestätigung vom 04.12. und fünf positive Markierungen aus sechs Erstversuchen. Der Ausgang der unabhängigen Gesamtprüfung bleibt Atlas0-BQ vorbehalten.

### Ergänzendes Ergebnis zu T01 und zum Handbuchlink

Alle vier historischen M/E-Proben erhalten den eigenen, zunächst geschlossenen Aufklapper „Lernverlauf zum Thema“ bzw. „Topic learning journey“. Es erscheinen weder aktuelle Zielzeile noch Zielscheibe noch ein zweiter Nachweis. Im Verlauf bleibt die vierte Stufe „Lernziel bestätigen“ samt historischen Markierungen lesbar. Das ist bei der Beurteilung einer früheren Übungsfolge vom aktuellen Lernzielstatus zu unterscheiden. Die Tastatur öffnet und schließt den Verlauf und führt in beiden Sprachen über den Link im letzten Erklärungsabsatz zum richtigen Handbuchkapitel.

Beim Abgleich der PNG-Prüfsummen mit der vorigen D03-Matrix änderten sich ausschließlich die 24 FAQ-Bilder. Auf schmalen Bildschirmen kann der unterstrichene Link im Satz auf zwei Zeilen umbrechen. In der Sichtprobe blieb er vollständig lesbar.
