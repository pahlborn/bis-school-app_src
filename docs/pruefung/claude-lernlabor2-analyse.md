# Eigene Analyse: Lernlabor 2 im Vergleich mit Big Quest und Oxford/Ontario

Auftrag **BQ-LL2-CLAUDE-ANALYSE-20261217 V1** ([`docs/konzept/auftrag-claude-lernlabor2-analyse.md` @ `be4a9cb`](https://github.com/pahlborn/bis-school-app_src/blob/be4a9cb7640a7f1e4fab470b281cbdb7ad94c0b3/docs/konzept/auftrag-claude-lernlabor2-analyse.md)) · Prüfdatum 17.12.2026 · Ziel V2 [`docs/konzept/lernlabor2-grade3.md` @ `7c52599`](https://github.com/pahlborn/bis-school-app_src/blob/7c52599a7b21c9b03c91c565fec03c4d05086580/docs/konzept/lernlabor2-grade3.md) gelesen. Den im Auftrag genannten Leitfaden ATLAS-EL R03 habe ich in agentarium @ `6b321cd` gelesen, und der Stand stimmt mit dem Auftrag überein.

Ich habe nur geprüft und berichtet. An BQ, am Labor, an Quellen und an Tests habe ich nichts geändert.

## Kurzfassung für Peter

- **erledigt:** Ich habe das Labor selbst bedient: 19 Aufgabenarten, 4 BQ-Gruppen (Maths, English, Science, Uhr) und den Papierweg, auf Deutsch und Englisch, breit und schmal. Danach habe ich den Code des Labors und von BQ `main` gelesen und 4 Buchstellen nachgeschlagen.
- **als Nächstes:** Die Hilfen müssen pro Aufgabe mit den Zahlen der Aufgabe geschrieben werden, und „Zeig mir ein Beispiel“ braucht eigene neue Zahlen. Erst dann taugt eine Aufgabenart für BQ.
- **brauche von dir:** nichts.
- **Gesamteindruck:** Lernlabor 2 ist deutlich besser als V12. Es ist ruhig, kindgerecht und ehrlich beschriftet. Die Tipps verraten das Ergebnis nicht mehr. Als Katalog zum Auswählen taugt es, als Übernahmepaket noch nicht.
- **Größter Nutzen:** Zu jeder Aufgabe gibt es mehrere Bedienwege mit denselben Zahlen, einen Vergleich nebeneinander und einen Papierweg. Peter kann damit wirklich wählen.
- **Hauptmangel:** Die Hilfen sind pro Familie geschrieben und nicht pro Aufgabe. Sechs Rechenarten haben wortgleich denselben Tipp. „Anderes Beispiel“ zeigt die zweite Aufgabe derselben Art komplett gelöst.
- **Zweiter Mangel:** Einige Bedienwege nehmen dem Kind genau den Denkschritt ab, um den es geht. Das betrifft die Sprünge beim Ausgleichen, das Prismennetz und die gleichzeitigen Befehlsfolgen.
- **Empfehlung:** Erst Hilfen und Texte für eine kleine Auswahl von etwa 12 Arten nacharbeiten, dann diese Auswahl auf Papier mit dem Kind ausprobieren. Danach erst über BQ reden.

## 1. Antwort auf die Leitfrage

**Ist Lernlabor 2 eine verständliche, fachlich tragfähige Grundlage, um Aufgabenarten und Bedienwege für BQ auszuwählen?**

- **Als Auswahlgrundlage: ja.** Fach, Bereich, Art und Beispiel lassen sich wie in BQ wählen. Die Wege einer Art lassen sich mit denselben Ausgangsdaten wechseln und nebeneinander vergleichen (Bild 09). Das ist genau das, was Peter für „gleiche Aufgabe, verschiedene Bedienwege“ braucht.
- **Fachlich:** Die Arten sind an Quellen gebunden. Meine Stichproben passen: Ausgleichen bei Oxford S. 30, Vorhersage vor dem Aufdecken bei Ontario D2.2, Code schreiben und ändern bei Ontario C3.1/C3.2.
  - Mehrere Erklärtexte enthalten aber falsche oder fremde Sätze (Befund 4).
- **Verständlichkeit:** Die Oberfläche ist für ein Kind verständlich. Viele Texte in Tipps, Lösungen und Papieraufträgen sind es nicht. Beispiele sind „Anschlussplatz“, „gleichwertige Plättchen“, „Flächendarstellung“, „günstiges Bündel“ und „Modellfiguren zählen Würfel“.

**Macht es das Denken eines etwa achtjährigen Kindes besser sichtbar?**

- **Teilweise.** Wo das Kind den entscheidenden Zwischenschritt selbst erzeugt, wird sein Denken sichtbar.
  - Beispiele: Tausch im Stellenwertmaterial, eigenes Zwischenergebnis in „Zahlensätze bauen“, Regel mit Begründung bei Funktionsmustern, Vorhersage vor dem Aufdecken bei Daten.
- Wo die Darstellung den Schritt selbst ausrechnet oder vorgibt, sieht man ihn nicht (Befund 3).
- Und die Rückmeldung nutzt das Sichtbare kaum. Ein falscher Zwischenschritt bekommt denselben allgemeinen Satz wie jeder andere Fehler (Befund 5).

## 2. Stand, Werkzeuge und was ich tatsächlich bedient habe

| Gegenstand | Stand |
|---|---|
| Lernlabor-Lieferung | `7c52599a7b21c9b03c91c565fec03c4d05086580`. Der Zweigkopf `be4a9cb` fügt nur den Auftrag hinzu. |
| `docs/prototypen/lernlabor2.html` | 3.393.919 Byte, SHA256 `b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28` (selbst berechnet) |
| Quellenmatrix | `docs/konzept/lernlabor2-grade3-quellenmatrix.json`, SHA256 `7ce472df…a8109c8` (selbst berechnet) |
| BQ | `main` = `793b95c5291056023b617595c33992253082731e`, 0.166.12-beta |
| Werkzeuge | Playwright 1.63.0 mit Chromium 158.0.8127.36, Node 22. Die HTML-Datei ist über `file://` geöffnet, jeder Netzwerkzugriff war gesperrt. In keinem Lauf gab es Konsolenfehler. |
| Breiten | 1280 × 900 und 390 × 844 |
| Sprachen | Deutsch durchgehend. Englisch für 3 Arten sowie den Sprachwechsel mitten in einer Bearbeitung. |

**Bediente Labor-Arten (19).** Ablauf jeweils: Prüfen ohne Eingabe, alle Tipps, anderes Beispiel, Lösung, Papierweg.

- **Zahlen und Rechnen:** G3-NUM-READ, G3-OPS-COMPENSATE, G3-OPS-REORDER, G3-OPS-COLUMN-SUB
  - COMPENSATE: beide Wege, eigene Fehl- und Richtigeingaben, ungültige Eingabe „abc“, Wegwechsel, Vergleichsansicht, Sprachwechsel.
  - COLUMN-SUB: Beispiel 1 und Beispiel 2 verglichen.
- **Brüche, Geld, Muster:** G3-FRAC-READ, G3-MONEY-CHANGE, G3-PAT-FUNCTION
- **Uhr und Messen:** G3-TIME-READ, G3-TIME-SET, G3-TIME-TRANSLATE, G3-MEASURE-SCALE, G3-MEASURE-UNIT-INVARIANCE
- **Geometrie:** G3-GEO-NET, G3-GEO-TRANSFORM-BUILD
- **Daten und Code:** G3-DATA-GRAPH-READ, G3-DATA-VENN, G3-DATA-POPULATION, G3-CODE-CONCURRENT

**BQ-Gruppen im Labor (4):**
- `numbers:mental` (Maths),
- `opinion:opinionFact` (English),
- `forces:varCtrlQ` (Science),
- `numbers:clockRead` (Vergleich mit G3-TIME-READ).

**Papierweg:** Bei allen Arten oben habe ich den Text gelesen und die Rückkehr bedient. Den Partnerauftrag der Code-Aufgabe habe ich gesondert geprüft (Abschnitt 4).

**Nicht ausgeführt:**
- iPad, WKWebView und Touch,
- ein Kind,
- die 3 Studios,
- JSON-Export und HTML-Download,
- Tastatur und Screenreader,
- vollständig richtiges Lösen von Geld und Uhr stellen,
- die übrigen 110 Arten.

Ich habe aus simulierten Eingaben **kein** Kind- oder Geräteverhalten und **keine** Lernwirkung abgeleitet.

**Kennzeichnung:**
- **[beobachtet]** = selbst im Browser gesehen
- **[Code]** = in einer Quellzeile gelesen
- **[Quelle]** = Buchseite
- **[Folgerung]**, **[Vorschlag]**, **[unbekannt]**

Ich habe mir meinen Eindruck gebildet, bevor ich den Atlas-Prüfbericht gelesen habe. Den Bericht habe ich danach nur überflogen, als mögliche Gegenbelege.

## 3. Befunde

Die Schwere gibt an, wie stark ein Befund einer Übernahme nach BQ im Weg steht. Der Typ sagt, was für ein Problem es ist. Eine didaktische Hypothese ist kein Softwarefehler.

### Befund 1 · Tipps sind pro Familie geschrieben, nicht pro Aufgabe

**Schwere:** hoch · **Typ:** didaktische Konstruktion

- **Wo:** G3-OPS-COMPENSATE v0, G3-NUM-READ v0, G3-TIME-TRANSLATE v0, G3-MEASURE-UNIT-INVARIANCE v0, jeweils bei „Zeig mir, wie“.
- **Beobachtung [beobachtet]:**
  - Bei 58 + 29 sagt der Tipp „Zerlege die Veränderung in selbst gewählte Schritte“ und „Du kannst über ein günstiges Bündel hinausgehen und passend zurückspringen“ (Bild 02). Er nennt weder 29 noch 30 noch 1.
  - „sechshundertsieben“ schreiben: Der Tipp handelt vom Tauschen, nicht von der leeren Zehnerstelle.
  - „zwanzig vor acht am Abend“: Der Tipp ist derselbe wie beim Uhr-Stellen. Zu „vor“ oder zu Abend = 19 Uhr sagt er nichts.
  - Bei der Längenmessung ohne Lineal heißt es: „Der Rand eines Lineals ist nicht immer null.“
- **Beleg [Code]:**
  - `texte-numerik-geld.mjs` Z. 169–236: Dieselben zwei Sätze stehen wortgleich bei 6 Arten (PARTITION, BRIDGE, COMPENSATE, STRATEGY, LINE-ADD, LINE-SUB).
  - `texte-raum-messen.mjs` Z. 51: Tipps gibt es je Gruppe (`clock`, `measure` …). TIME-SET und TIME-TRANSLATE teilen `clock`, UNIT-INVARIANCE bekommt `measure` mit dem Lineal-Satz.
- **Gegenbeispiele:**
  - **[Quelle]** Oxford erklärt Ausgleichen mit den Zahlen der Aufgabe: „Add 1 to round 39 to 40, and then subtract 1 to undo the addition“ (Oxford S. 30, PDF S. 34).
  - **[Code]** BQ `main` macht es bei Runden und fehlendem Teil genauso (`index.html` `guidance()` ab Z. 2205: „Find 347 between 300 and 400 …“).
  - **[beobachtet]** G3-TIME-READ im Labor zeigt, dass es geht: „Welche Stunde hat der kurze Zeiger zuletzt passiert?“, danach „Fünferschritte, dann die übrigen Minutenstriche“.
- **Bedeutung für das Kind [Folgerung]:** Genau in dem Moment, in dem es feststeckt, bekommt es einen abstrakten Satz. Es wird dann eher gleich „Beispiel“ oder „Lösung“ drücken. Damit fehlt die Hilfe, die BQ vom Labor eigentlich lernen soll.
- **Kleinste Verbesserung [Vorschlag]:**
  - Pro Art zwei Tipps als Vorlage mit den Zahlen der Aufgabe, z. B. „29 ist fast 30. Rechne 58 + 30. Wie viel hast du zu viel dazugetan?“
  - Zuerst nur für die etwa 12 Arten, die in die engere Wahl kommen.
- **Unsicherheit:** Die Beobachtung ist sicher. Wie stark es dem Kind schadet, ist ungeprüft.

### Befund 2 · „Zeig mir ein Beispiel“ verbraucht die zweite Aufgabe derselben Art

**Schwere:** hoch · **Typ:** Konstruktionsfehler in der Logik

- **Wo:** alle 129 Labor-Arten. Nachgeprüft an G3-OPS-COLUMN-SUB v0 und v1.
- **Beobachtung [beobachtet]:**
  - Das „andere Beispiel“ zu 604 − 278 ist 503 − 167, vollständig gelöst.
  - 503 − 167 ist genau die Aufgabe „Beispiel 2“ derselben Art.
  - Umgekehrt zeigt Beispiel 2 als „anderes Beispiel“ 604 − 278.
- **Beleg [Code]:** `dispatcher.mjs` Z. 9: `return f.generate(task.typeId, task.variant===0?1:0)`. Keine Familie definiert ein eigenes `parallel`.
- **Vergleich [Code]:** BQ `bridgeFor()` (`index.html` Z. 2267) erzeugt neue Zahlen und hängt sie als Übung an.
- **Bedeutung für das Kind [Folgerung]:** Nach einmal „Beispiel“ ist die zweite Aufgabe der Art gelöst gesehen. Für ein ganzes Schuljahr mit Wiederholung taugt das nicht. Die Lernspur wäre verfälscht.
- **Kleinste Verbesserung [Vorschlag]:** Das andere Beispiel aus einem dritten, erzeugten Zahlensatz derselben Struktur bauen. Für 604 − 278 wäre das z. B. 702 − 345, wieder mit Null bei den Zehnern.
- **Unsicherheit:** gering.

### Befund 3 · Mehrere Bedienwege nehmen den entscheidenden Denkschritt ab

**Schwere:** mittel bis hoch · **Typ:** didaktische Hypothese

**a) G3-OPS-COMPENSATE, Weg „Eigene Sprünge“**
- **Beobachtung [beobachtet]:**
  - Das Kind gibt nur +30 und −1 ein. Das Labor berechnet die Landepunkte und schreibt „1. 58 + 30 = 88, 2. 88 − 1 = 87“ darunter. „Meine Antwort“ ist dann Abschreiben.
  - Der Zahlenstrahl geht von 0 bis 200 in Zwanzigern. Der Sprung −1 ist ein Strich, und die Beschriftungen 88 und 87 stehen übereinander (Bild 01).
  - Im Weg „Zahlensätze bauen“ muss das Kind das Zwischenergebnis selbst schreiben. Dieser Weg zeigt das Denken.

**b) G3-GEO-NET**
- **Beobachtung [beobachtet]:**
  - Die Netzform und die Plätze sind vorgezeichnet. Das Kind wählt nur, welches Teil auf „Anschlussplatz 1–5“ kommt.
  - Schon im Startzustand steht da: „Diese Anschlussanordnung bildet ein gerades Dreiecksprisma.“
  - Die Beschriftungen überlagern sich und das Dreieck (Bild 05, schmal in Bild 10).
- **Beleg:** Die Matrix verlangt „Benötigte Flächen bestimmen, Faltung vorhersagen“.

**c) G3-CODE-CONCURRENT**
- **Beobachtung [beobachtet]:** Der digitale Weg enthält keinen Code. Er ist eine Vorhersagetabelle zu zwei vorgegebenen Folgen (Bild 06).
- **Beleg [Code]:** `texte-daten-logik.mjs` Z. 689: „Eigene Befehlsfolgen schreibst und änderst du im Papier-/Partnerauftrag.“
- **Quelle [Quelle]:** Ontario C3.1 verlangt „writing and executing code … concurrent“, C3.2 „read and alter existing code“ (Ontario Grade 3, Teil 1, S. 141).
- **Matrix:** Die Matrix beschreibt als digitalen Weg „Zwei Befehlsbahnen mit gemeinsamem Takt bauen“. Das ist nicht gebaut.

**Für alle drei**
- **Bedeutung für das Kind [Folgerung]:** Es kann richtig antworten, ohne den Ausgleich, die Faltung oder eine Befehlsfolge selbst gedacht zu haben. Gerade beim Programmieren hilft die digitale Ausführung am meisten, und hier fehlt sie.
- **Kleinste Verbesserung [Vorschlag]:**
  - **Ausgleichen:** Den Zahlenstrahl auf den nötigen Ausschnitt zoomen (50–100). Das Kind tippt den Landepunkt selbst ein.
  - **Netz:** Zwei oder drei Netze zur Wahl, darunter eines, das sich nicht falten lässt. Den Lösungssatz erst nach dem Prüfen zeigen.
  - **Code:** Zwei Streifen mit je 3–4 Befehlskarten, die das Kind selbst legt und ablaufen lässt. Der Papierauftrag bleibt als Ergänzung.
- **Unsicherheit:** mittel. Laut Atlas-Bericht hat Argus F01 (Folgen schreiben und ändern) über den Papierweg gelöst. Ich halte das nur für eine Teillösung.

### Befund 4 · Falsche oder fremde Sätze in Lösungen und Beschriftungen

**Schwere:** mittel · **Typ:** Inhaltsfehler

| Wo | Beobachtung [beobachtet] | Beleg [Code] |
|---|---|---|
| G3-DATA-VENN, Lösung und anderes Beispiel, DE und EN | In einem Zahlen-Venn (gerade / Vielfaches von 3) steht „Nicht rot umfasst auch andere Farben als blau.“ (Bild 04) | `texte-daten-logik.mjs` Z. 565 und 1254 |
| G3-DATA-GRAPH-READ, Lösung | „3.5 × 2 = 7“ mit Dezimalpunkt im Deutschen. Dazu „Am Balken liest du vom Ende waagerecht zur Skala“ im Bilddiagramm ohne Balken (Bild 04). | `renderer-daten-logik.mjs` Z. 216 (Zahl ungeformt), `texte-daten-logik.mjs` Z. 601 |
| G3-OPS-COLUMN-SUB, Lösung | „5 / 9 / 14 − 2 / 7 / 8 = 3 / 2 / 6“ (Bild 03). Das ist die dichte Zeichenfolge, die einem Achtjährigen nicht hilft. Die Material-Bilder darüber sind gut. | Lösungstext des Renderers |
| G3-OPS-REORDER | Eingabefeld „Teilprodukt / Zwischensumme“ in einer reinen Addition. Der Papierauftrag verlangt „offene Zahlengerade und Rechentabelle“, was nicht zum Umordnen passt. | `texte-numerik-geld.mjs` Z. 798 und 205 |

- **Bedeutung für das Kind [Folgerung]:** Gerade in der Lösung, die erklären soll, liest es Unpassendes.
- **Kleinste Verbesserung [Vorschlag]:**
  - Einen Textdurchgang über Lösungen und Beschriftungen der engeren Auswahl machen.
  - Zahlen nach Sprache formatieren.
  - Die dichte Zeichenfolge durch einen Satz pro Tausch ersetzen, z. B. „1 Hunderter wird zu 10 Zehnern: 5 H, 10 Z, 4 E.“
- **Unsicherheit:** gering.

### Befund 5 · Die Rückmeldung nutzt nicht, was das Kind zeigt

**Schwere:** mittel · **Typ:** didaktische Hypothese mit kleinem Bedienmangel

- **Beobachtung [beobachtet]:**
  - Im Weg „Zahlensätze bauen“ habe ich „58 + 30 = 89“, dann „− 1 = 88“ und die Antwort 88 eingegeben. Die Rückmeldung lautet: „Prüfe deine Einträge am Auftrag und an deiner Darstellung.“ Dieselbe Meldung kam bei 88 im Sprungweg.
  - „abc“ als Sprung wird stumm verworfen. Es bleibt bei „Noch keine eigenen Schritte“.
  - Prüfen ohne Eingabe ergibt mal „Ergänze …“, mal einen Sachhinweis zu nicht vorhandenen Einträgen. Beispiele sind G3-FRAC-READ („Halte das Ganze gleich …“) und G3-MONEY-CHANGE („Prüfe Nennwerte und Beträge …“).
- **Beleg [Code]:** `texte-numerik-geld.mjs` Z. 707 (`nmg-revise`).
- **Bedeutung für das Kind [Folgerung]:** Das Labor zeichnet den Weg auf, antwortet aber nicht darauf. Das Kind weiß nicht, welcher Schritt nicht stimmt.
- **Kleinste Verbesserung [Vorschlag]:**
  - Den ersten falschen Schritt nennen, ohne die Lösung zu sagen: „Schau dir 58 + 30 noch einmal an.“
  - Ungültige Eingaben kurz melden.
  - Bei leerer Eingabe immer nur „Ergänze …“ anzeigen.
- **Unsicherheit:** Die Beobachtung ist sicher. Die Priorität ist eine Einschätzung.

### Befund 6 · Der BQ-Spiegel im Labor zeigt weniger Hilfe als BQ selbst

**Schwere:** mittel, für den Vergleich · **Typ:** Abweichung des Spiegels

- **Beobachtung [beobachtet]:**
  - `numbers:clockRead` und `forces:varCtrlQ` zeigen im Labor „Kein Tipp zu diesem Beispiel“ (Knopf gesperrt).
  - BQ-Gruppen haben im Labor nur ihren BQ-Weg und Papier, keinen zweiten Bedienweg.
- **Beleg [Code]:**
  - `bq-hinweis-redaktion.md`: 401 von 708 BQ-Tipps sind im Labor zurückgehalten. Bei der Uhr lautet der Grund „Zeigerbild … hier nicht visuell geprüft“ (`bq-hinweis-freigaben.json`).
  - BQ `main` zeigt dem Kind diesen Tipp aber: „Look at the short hand for the hour. Then count the long hand’s minutes in steps of five.“ (`index.html`, `guidance()`, Eintrag `numbers`).
- **Bedeutung [Folgerung]:**
  - Wer im Labor „BQ gegen Labor“ vergleicht, sieht BQ schlechter, als es ist.
  - Für das Ziel „bestehende BQ-Aufgaben ergänzen“ zeigt das Labor die neuen Wege nur an eigenen G3-Arten, z. B. Uhr lesen. Es zeigt sie nicht an der BQ-Gruppe selbst.
- **Kleinste Verbesserung [Vorschlag]:** Im Spiegel den BQ-Tipp so zeigen, wie BQ ihn zeigt, mit einem Vermerk. Pro BQ-Gruppe einen Verweis auf die passende G3-Art setzen.
- **Unsicherheit:** Das Zurückhalten war bewusst. Ich stelle nur den Vergleichseffekt fest.

### Weitere kleine Beobachtungen [beobachtet]

- **Uhr stellen:** Wie in V12 gibt es nur ±60/±5/±1-Knöpfe ab 12:00. Für 5:47 sind mindestens 11 Klicks nötig, Ziehen geht nicht. Die „12“ wird vom Zeiger verdeckt (Bild 07).
  - Für Peters Uhr-Stufen wäre das Ziehen des Minutenzeigers mit mitlaufendem Stundenzeiger der natürliche Hauptweg. Auf dem iPad habe ich das nicht geprüft.
- **Bewegungen (TRANSFORM):** Die Lösung zeigt nur das Endbild (Bild 08), nicht den Zwischenstand nach dem Schieben. Das Endbild selbst habe ich nachgerechnet, es stimmt.
- **Sprachmischung:** Im Fach-Breadcrumb steht „Maths · Time, rounding, problems, data“ auf Englisch neben deutschen Bereichsnamen.
  - BQ-Gruppen zeigen in der deutschen Oberfläche englische Tipps. Das entspricht BQ, wirkt im Labor aber gemischt.
  - Englischer Uhr-Tipp: „Recreate your own prediction and compare.“
- **Anderes Beispiel bei BQ:** Bei `numbers:mental` wechselt das andere Beispiel die Rechenart (450 + 360 → 150 − 130).
- **Papiertexte:** Sie sind lang und an Erwachsene gerichtet und enden oft mit derselben Floskel. Bei Daten sind sie für Balken und Venn wortgleich.
- **Kleinigkeit:** Es fehlt ein Leerzeichen in „passen zusammen.Mit Unterstützung bearbeitet.“

## 4. Stärken [beobachtet]

1. **Kindgerechte Oberfläche:** Fach- und Bereichskarten wie in BQ, eine ruhige Aufgabenkarte, „Für Erwachsene“ eingeklappt darunter.
   - Bei 390 px klappt die Auswahl nach der Wahl zu.
   - In keinem geprüften Fall läuft die Seite seitlich über (Bild 10).
2. **Das V12-Hauptproblem ist behoben:** In allen 19 Arten verrät „Zeig mir, wie“ in zwei Schritten nicht das Ergebnis.
   - Beispiel und Lösung erscheinen erst danach, ausdrücklich angefordert.
   - Danach steht „Mit Unterstützung bearbeitet“. Das passt zu BQs Unterscheidung zwischen Hilfe und Lösung.
3. **Dieselben Daten über alle Wege:**
   - Sprünge und Zahlensätze blieben beim Wegwechsel und beim Sprachwechsel erhalten.
   - „Wege vergleichen“ zeigt beide Wege nebeneinander (Bild 09).
   - Die Lösung trägt nichts in die Antwortfelder ein.
4. **Starke Einzelbausteine:**
   - **G3-TIME-READ:** Tipp und Lösung arbeiten schrittweise und bildlich. Das passt zur Forschung zum Uhrlesen, die im Handbuch zitiert ist.
   - **G3-MEASURE-SCALE:** Waage 0–100 g mit 25-g-Abständen, Lösung schrittweise.
   - **G3-OPS-COLUMN-SUB:** 604 − 278 mit Null bei den Zehnern und Tauschmaterial.
   - **G3-PAT-FUNCTION:** Die Regel mit Begründung kommt vor der Anwendung.
   - **G3-DATA-POPULATION:** Erst vorhersagen, dann aufdecken (Ontario D2.2).
   - **G3-TIME-TRANSLATE:** Ein 24-Stunden-Band als eigener Weg.
   - **G3-MONEY-CHANGE:** Der Münzsatz ist ein Parameter (Euro, 1–50 Cent).
5. **Ehrliche Beschriftung:** „Gezeichnetes Modell – keine reale Messung“, „Synthetische Modellwerte“, „Das ist kein automatisches Richtigurteil“ beim Papierweg.

## 5. Zwei Prüffragen aus dem Auftrag

**Papierweg zum Programmieren (G3-CODE-CONCURRENT).**
- Der Partnerauftrag deckt Ontario C3.1/C3.2 ohne Gerät ab. Er hat 5 Schritte und etwa 250 Wörter:
  - je 3 Befehle pro Streifen schreiben,
  - auf ein gemeinsames Signal ausführen,
  - mit nacheinander ausgeführten Folgen vergleichen,
  - einen Befehl ändern und vorhersagen,
  - wiederholen.
- **[Folgerung]** Fachlich ist das richtig. Ein Achtjähriger kann es aber nicht allein lesen und braucht einen Partner und einen Erwachsenen.
- Als Ergänzung ist das gut. Als einziger Ort, an dem das Kind Code schreibt und ändert, reicht es nicht (Befund 3c).

**Deckt die Matrix echte Lernhandlungen ab oder zählt sie nur Zeilen?**
- Beides.
  - Jede der 129 Arten nennt echte Handlungen (`requiredActions`, z. B. „Faltung vorhersagen“, „getrennte Ereignisfolgen verfolgen“). Das ist gut.
  - Aber alle 259 Weg-Einträge tragen den Status `proposal-not-implemented`, auch die, die im Labor gebaut sind [Code: Auswertung der JSON].
- Die Matrix sagt also nicht, ob das Kind die verlangte Handlung im Labor tatsächlich ausführt.
- An meiner Stichprobe trifft das bei GEO-NET nur teilweise und bei CODE-CONCURRENT digital nicht zu.
- Die Zahlen 129 / 177 / 708 / 64 belegen Umfang, nicht Ausführbarkeit.
- **[Vorschlag]** Pro Handlung eine Spalte „im Labor ausführbar: ja / teilweise / nur Papier“.

## 6. Einordnung gegenüber BQ (Code `main` @ `793b95c` gelesen)

| Art im Labor | In BQ heute | Was das Labor dazu bringt | Einordnung |
|---|---|---|---|
| TIME-READ | `clockRead`: Auswahl aus 4, Minuten in Fünfern, ein allgemeiner Uhr-Tipp | Eigene Ablesung, schrittweiser Bild-Tipp | schon in BQ (Auswahl) · neuer Labor-Weg |
| TIME-SET | nicht vorhanden | Uhr mit gekoppelten Zeigern über Knöpfe | nur im Labor |
| TIME-TRANSLATE | `clockPick` (Wort → Bild), `ampm` | 24-Stunden-Band | teilweise in BQ · neuer Labor-Weg |
| MEASURE-SCALE | `kitchenScaleQ` | Ablesen mit Abstandsrechnung | schon in BQ · neuer Labor-Weg |
| MEASURE-UNIT-INVARIANCE | nicht gefunden | zwei Einheiten auf derselben Strecke | nur im Labor |
| NUM-READ | `placeValue`, `expandedZeroQ` (Auswahl) | Stellenwertmaterial legen | schon in BQ (Auswahl) · neuer Labor-Weg |
| OPS-COMPENSATE | `mental`: Auswahl, eine Erklärung für alle | Sprünge und Zahlensätze | schon in BQ (Auswahl) · neuer Labor-Weg |
| OPS-COLUMN-SUB | `subtract4Q` als Sachaufgabe | Tauschmaterial, Spalten | neuer Labor-Weg |
| FRAC-READ | `shadedQ` | Menge legen, Fläche teilen | schon in BQ · neuer Labor-Weg |
| DATA-GRAPH-READ | `barReadQ`, `scaleStepQ` | Bilddiagramm mit halbem Bild | schon in BQ · neuer Labor-Weg |
| MONEY-CHANGE, DATA-VENN, GEO-NET, GEO-TRANSFORM-BUILD, CODE-CONCURRENT, DATA-POPULATION | nicht vorhanden (Suche ohne fachlichen Treffer) | jeweils eigene Werkzeuge | nur im Labor |
| PAT-FUNCTION | nicht geprüft | Regel und Begründung | ungeklärt |
| alle Labor-Arten | — | Weg-Aufträge in der Matrix | bloßer Vorschlag, solange nicht im Labor bedient |

## 7. Vergleich mit meinem V12-Bericht

Ich vergleiche mit [PR 455](https://github.com/pahlborn/bis-school-app_src/pull/455) @ `0c54c39`. Alles hier ist nur an meiner eigenen Stichprobe in LL2 geprüft.

- **Tipps verraten das Ergebnis:** In LL2 nicht mehr beobachtet (19 Arten).
- **Erwachsenen-Konsole zwischen den Schritten:** Sie ist weg.
- **Stellenwertmaterial mit wertgleichem Tauschen:** Es ist weiter vorhanden und weiter stark.
- **„Eine Erklärung pro Familie“ beim Kopfrechnen:** Das Problem besteht in anderer Form weiter (Befund 1).
- **Uhr stellen nur per Knopf:** unverändert.

**Zum Atlas-Prüfbericht** `docs/pruefung/2026-12-16-lernlabor2-grade3.md`: Ich habe ihn nur überflogen.
- Er meldet PASS für UI und Hilfen nach der Nacharbeit.
- Befund 1, 2, 4 und 6 habe ich darin nicht gefunden.
- Ob sie in einzelnen Kommentaren in [PR 252](https://github.com/pahlborn/bis-school-app_src/pull/252) stehen, habe ich nicht geprüft **[unbekannt]**.

## 8. Empfehlungen (höchstens 3, in dieser Reihenfolge)

1. **Hilfen und „anderes Beispiel“ für die engere Auswahl neu schreiben.**
   - Etwa 12 Arten, z. B. Uhr lesen und stellen, Ausgleichen, Spaltensubtraktion, Brüche lesen, Waage, Bilddiagramm, Vorhersage bei Daten, Wechselgeld.
   - Pro Art zwei Tipps mit den Zahlen der Aufgabe und ein drittes, erzeugtes Beispiel.
   - **Nutzen:** hoch. Das ist der Teil, den BQ übernehmen soll.
   - **Aufwand:** mittel, pro Art Texte und ein kleiner Generator.
   - **Risiko:** gering. Neue Texte brauchen einen Sprachdurchgang.
2. **Textdurchgang über Lösungen und Rückmeldungen derselben Auswahl.**
   - Fehler aus Befund 4 beheben.
   - Die dichte Notation ersetzen.
   - Den ersten falschen Schritt benennen und Leer-Meldungen vereinheitlichen.
   - **Nutzen:** mittel bis hoch.
   - **Aufwand:** klein bis mittel.
   - **Risiko:** gering.
3. **Danach Papiertest mit dem Kind an 4–5 dieser Arten,** je mit zwei Bedienwegen. Erst dann über eine Übernahme nach BQ entscheiden.
   - Ausgleichen, Prismennetz und gleichzeitige Folgen nur aufnehmen, wenn sie vorher nach Befund 3 umgebaut sind.
   - **Nutzen:** Er zeigt, welcher Weg beim Kind wirklich trägt.
   - **Aufwand:** ein bis zwei Sitzungen.
   - **Risiko:** Es ist eine Einzelbeobachtung und kein Wirksamkeitsnachweis.

## Bildbelege

Alle Bilder liegen in [`belege/claude-lernlabor2-analyse/`](belege/claude-lernlabor2-analyse/). Sie sind eigene Aufnahmen aus Chromium, Labor-HTML-SHA256 `b222fbdc…`.

| Bild | Inhalt |
|---|---|
| 01 | Ausgleichen, Sprungweg mit automatischen Landepunkten |
| 02 | Ausgleichen, allgemeiner Tipp |
| 03 | Spaltensubtraktion, Ende der Lösung mit dichter Notation |
| 04 | Venn-Lösung mit fremdem Satz, Bilddiagramm mit „3.5“ |
| 05 | Prismennetz, Startzustand |
| 06 | Gleichzeitige Folgen, digitaler Weg |
| 07 | Uhr stellen, Startzustand |
| 08 | Bewegungen, Lösung |
| 09 | Wege vergleichen mit erhaltenem Zustand |
| 10 | Uhr stellen und Prismennetz bei 390 px |
