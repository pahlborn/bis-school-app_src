# Unabhängiger Eindruck: Lernlabor und aktueller BQ-Code

Auftrag `BQ-LL-CLAUDE-EINDRUCK-20261215` · Prüfdatum 15.12.2026 · Nur Prüfung und Bericht. Es wurde nichts an BQ-Code, Labor, Quellen oder Tests geändert.

## Kurzfassung für Peter

- **erledigt:** Ich habe alle 7 Bedienwege, 6 Bestandsbeispiele mit Hilfen und 2 Werkzeuge im Browser durchgespielt. Dazu kamen der Hilfe-Code des Labors, die BQ-Hilfen auf `main` und 4 Buchseiten.
- **als Nächstes:** Vor jeder Übernahme muss die Labor-Hilfe so umgebaut werden, dass sie das Ergebnis nicht vorwegnimmt.
- **brauche von dir:** nichts.
- **Gesamteindruck:** Das Labor ist sorgfältig gebaut und ehrlich beschriftet, aber didaktisch ungleich. Einige Bausteine lassen ein Kind wirklich selbst denken. Viele andere sagen ihm die Lösung, bevor es denkt.
- **Stärkster Nutzen:** Hunderter, Zehner und Einer tauschen, ohne dass sich der Wert ändert (D1). Dazu kommen eigene Sprünge am Zahlenstrahl (D3), Belegsätze markieren (D5) und echtes Messen ohne vorgetäuschte Bewertung.
- **Größtes Problem:** „Zeig mir, wie“ verrät im Labor oft schon im 2. bis 4. Schritt das Ergebnis. In BQ heißt das „Zeig mir die Lösung“ und wird als Hilfe protokolliert. Eine 1:1-Übernahme würde also Lösungen verraten und den Lernnachweis verfälschen.
- **Empfehlung:** Nichts gesammelt übernehmen. Erst die Hilfe-Regel klären, dann D1 und D3 als einen kleinen BQ-Versuch mit Kind testen.

## 1. Zielsetzung des Lernlabors (mein Verständnis)

Das Lernlabor ist ein Erprobungsraum **vor** BQ. Dort werden Aufgaben, digitale Bedienungen, Erklärhilfen und analoge Alternativen ausprobiert, bevor etwas übernommen wird. Ich messe es an fünf Zielen:

1. **Denken sichtbar machen, nicht nur richtig/falsch.** Gemeint sind Zerlegung, Stellenwertbeziehungen, gewählte Zwischenschritte, Textbelege und kontrollierte Vergleiche. Eine aufwendigere Eingabe ist nicht automatisch besser.
2. **„Show me how“ soll verständlich sein.** Handlung, Darstellung, ein kurzer Satz und die Begründung passen zusammen. Eine dichte Zahlenfolge hilft einem Achtjährigen nicht.
3. **Mental Maths ist ein Strategierepertoire.** Dazu gehören Zerlegen, Ergänzen, Ableiten, Umordnen, Ausgleichen und Gegenprobe, gewählt nach Zahlenstruktur. Es heißt nicht schnell rechnen, und es gibt nicht eine Erklärung je Familie.
4. **Digital nur, wo es dem Verstehen hilft.** Sonst kommen echtes Material, echte Tätigkeit oder ein Übungsblatt zum Einsatz. Ergebnisse werden nicht digital erfunden.
5. **An BQ anschließen, ohne eine zweite Steuerung zu erfinden.** Anschlussstellen sind Aufgabensteuerung, Practice of the day, Übungsblätter und Evaluationen. Oxford und Ontario begründen oder hinterfragen Entwürfe, sie sind keine Produktregeln.

Die Befunde unten prüfen das Labor gegen genau diese Ziele:

| Ziel | Befunde |
|---|---|
| Ziel 1 | 2, 4, 5 |
| Ziel 2 | 1, 7 |
| Ziel 3 | 3 |
| Ziel 4 | Stärken |
| Ziel 5 | 1 und Abschnitt 5 |

Die drei Original-PDFs bleiben laut Peter bewusst im Repo.

## 2. Zweckfrage in eigenen Worten und Antwort

**Frage:** Bringt ein Labor-Baustein ein etwa achtjähriges Kind dazu, einen Zusammenhang selbst herzustellen und seinen Weg zu zeigen? Und ist er so gebaut, dass BQ ihn übernehmen kann, ohne die eigene Hilfe- und Nachweislogik zu brechen?

**Antwort:** Nur teilweise.

- [Wahrscheinlich] **Wirkt, wenn das Kind selbst handelt** und das Ergebnis nicht schon auf dem Bildschirm steht. Das trifft zu auf D1 (Tausch mit Material), D3 B (eigene Sprünge), D5 B (zwei Belegsätze markieren) und „Messen & erklären“.
- [Sicher] **Wirkt nicht**, wo die Aufgabe selbst oder ein immer sichtbarer Text die Lösung enthält:
  - D4: Die Bedeutung steht im Auftrag, und die richtige Schreibweise steht immer unter B.
  - D6: Die Werte stehen an den Balken.
  - D7: Die Modellregel steht in der Kopfzeile.
- [Sicher] Die Hilfen verraten das Ergebnis meist vor dem ausdrücklichen Lösungsschritt (Befund 1).
- [Sicher] Ob ein Kind die Bedienwege versteht, lässt sich im Labor nicht beurteilen. Die Kinderaufgabe ist in eine Erwachsenen-Bewertungskonsole eingebettet (Befund 6).
- [Sicher] Ein echter Kindertest fehlt. Das sagt auch der vorhandene Prüfbericht ehrlich (`docs/pruefung/2026-11-28-lernaufgaben-ui-mock.md`, Z. 91 und 222).

## 3. Geprüfte Stände, Werkzeuge, Belegarten

| Stand | Commit | Version | Rolle |
|---|---|---|---|
| BQ aktuell | `7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef` | 0.166.10-beta | Vergleich für alle BQ-Aussagen |
| Labor-Inhalt V12 | `e0cbc185ee7d5f81d4d7f955a2f9da57a6432c14` | (Mock) | Bedienung, Hilfe-Code, Quellen |
| Laborzweig-Kopf | `15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2` | (Mock) | fügt nur den Auftrag hinzu |
| eingefrorener Bestand | `b738edb` | 0.152.9-beta | nur als Herkunft der 177 Familien genannt, nicht neu geprüft |
| alter Codeabgleich | `43874bf` | 0.165.2-beta | Atlas-Codebelege vom 10.12. **nicht** einzeln nachgeprüft; meine BQ-Aussagen beziehen sich auf `7ec0159` |

- **Labordatei:** `docs/prototypen/lernaufgaben-ui-agnostisch.html`, 3 743 133 Byte, SHA256 `c7b5c133…0bc792e`. Sie ist identisch mit dem im Auftrag genannten Stand.
- **Werkzeuge:**
  - Chromium über Playwright, Fenstergrößen 1280×800, 1280×1000 und 390×844, Sprache DE und EN, ohne Konsolenfehler.
  - `pdftotext` für die Buchseiten.
  - Lesen des Quellcodes.
- **Ausdrücklich nicht geprüft:** iPad, Safari, Screenreader, Lernwirkung bei einem Kind.

**Belegarten:**

| Kürzel | Bedeutung |
|---|---|
| **[Sicht]** | selbst im Browser bedient und abgelesen |
| **[Code]** | Quelltextstelle mit Pfad und Zeile |
| **[Bericht]** | Aussage aus dem vorhandenen Atlas-Prüfbericht, nicht neu gemessen |
| **[Hypothese]** | didaktische Einschätzung, ungeprüft am Kind |

**Stichprobe:**

- Bedienwege D1–D7, jeweils Variante A und B mit Hilfe vollständig.
- Bestandsbeispiele mit Hilfe vollständig:
  - `numbers:generator:mental` v0–v3;
  - `round:generator:roundTenQ` und `round:generator:distanceExplainQ`;
  - `elapsed:generator:elapsedQ`;
  - `graphs:generator:scaleStepQ`;
  - `forces:foundation:GRUNDLAGE:6`.
- Werkzeuge: „Messen & erklären“ und „Skizze zeichnen“.
- Quellen:
  - Oxford PDF-Seiten 13–15 (gedruckt 10–12);
  - Ontario Teil 1 PDF-Seite 101;
  - Ontario Teil 2 PDF-Seiten 9 und 13 (Gesamtauszug 157 und 161).

Die Stichprobe umfasst 6 von 177 Familien. Aussagen über „alle Hilfen“ sind deshalb Hochrechnung.

## 4. Befunde (nach Priorität)

### Befund 1 · Labor-„Zeig mir, wie“ verrät das Ergebnis und passt nicht zur BQ-Hilfelogik

- **Beispiele:**
  - D3 (24 + 18), Hilfe 5 Schritte. Schritt 4 zeigt „34 + 8 = 42“, das Bild zeigt 42 schon an. Schritt 5 sagt „Du landest bei 42“.
  - D4, Schritt 3, nennt „un-happi-ness“.
  - D5, Schritt 3, nennt beide Belegsätze.
  - `graphs:scaleStepQ`, Schritt 2: „Jeder Schritt ist 5 groß“, dazu ein Bild mit 25.
  - `elapsed:elapsedQ`, Schritt 2: „gehen wir 30 Minuten weiter“.
  - `round:distanceExplainQ`, Schritt 3, nennt die beiden Abstände. Das ist die gefragte Antwort, noch vor dem Lösungsschritt.
  - `forces:GRUNDLAGE:6`, Schritt 1: „Warum? Wenn nur eine Sache verändert wird…“ ist bereits die Antwort.
- **Beobachtung:** [Sicht] Die Hilfe rechnet dieselbe Aufgabe mit denselben Zahlen vor.
- **Widerspruch zur Programmdokumentation:** Sie verspricht „Erste Hilfeschritte liefern nicht automatisch die endgültige Antwort“ (`docs/konzept/bedienlabor-digitale-lernaufgaben.md`, Abschnitt „Show me how“). In der Stichprobe hält das nicht.
- **Widerspruch zum Prüfbericht:** Er meldet „725/725 Kontexte“ und „2866 Erklärschritte“ als vollständig geprüft ([Bericht] Z. 197). Diese Prüfung ist strukturell (Schritte vorhanden, Werte endlich). Ob ein Schritt das Ergebnis verrät, kann sie nicht erkennen.
- **Vergleich BQ:** [Code] BQ trennt drei Stufen (`index.html` @7ec0159):
  - „Show me how“ = `showHint`, Z. 3504: ein Denkanstoß aus `guidance`, Z. 2198.
  - „Show me the answer“ = `showWorked`, Z. 3513: protokolliert `solutionShown:true` (Z. 3523) und zählt die Aufgabe als unterstützt.
  - „Show me an example“ = `bridgeFor`, Z. 2260: eine leichtere Parallelaufgabe mit anderen Zahlen.
  - Die Lernnachweis-Auswertung unterscheidet danach (Z. 4548, 4642).
- **Bedeutung für das Kind:** [Hypothese] Wer nach dem ersten Stocken Hilfe öffnet, liest das Ergebnis ab, statt den nächsten eigenen Schritt zu finden. Peters Kritik an der Verständlichkeit wird dadurch nicht gelöst, sondern umgangen: Die Hilfe ist kürzer, nimmt aber das Denken ab.
- **Bedeutung für BQ:** [Sicher] Würde die Labor-Hilfe als BQ-„Show me how“ übernommen, gäbe es Lösungen ohne `solutionShown`-Eintrag. Der Lernnachweis würde dann „ohne Hilfe gelöst“ melden, obwohl das Kind die Lösung gesehen hat.
- **Empfehlung:**
  - Nur der erste, wirklich offene Schritt der Labor-Pläne passt zu BQ-„Show me how“. Beispiel: „Wie weit ist es von 24 bis zur nächsten Zehnerzahl?“
  - Die vollständige Kette gehört zu „Show me the answer“, mit Protokoll.
  - Das Durchrechnen gehört als Parallelaufgabe zu „Show me an example“. Beispiel: 37 + 15 statt 24 + 18.
- **Unsicherheit:** Die Übertragung von 6 Familien auf alle 177 ist hochgerechnet. Belastbar wird es erst mit einer automatischen Prüfung: Kommt das Ergebnis in einem Schritt vor dem Lösungsschritt vor?

### Befund 2 · Aufgabenrahmen verrät die Lösung; A und B sind nicht gleich schwer

[Sicht] in allen Punkten:

- **D1 (2 H + 3 Z + 13 E):** Der gesuchte Wert 243 steht im Auftragstext, in der Empfehlung und als „Dargestellter Wert: 243“ direkt neben dem Material. Variante A („Zahl eingeben“) ist damit Abschreiben.
- **D4 (unhappiness):**
  - Die Bedeutung steht im Auftrag. Die Bedeutungsauswahl in B ist daher trivial.
  - Unter B steht immer „Vor -ness wird happy zu happi-: happiness / unhappiness.“
  - B besteht aus festem Stamm und zwei Schaltern. Das ergibt dieselben vier Ergebnisse wie die vier Auswahlfelder in A.
- **D6 (3/5/2):**
  - Die Daten stehen im Kopf und als Zahl an jedem Balken.
  - Die Fragen in B sind dieselben wie in A. B verlangt nur zusätzlich, zwei Maßstäbe einzustellen.
  - Keine Frage verlangt, eine Skala zu lesen.
- **D7 (Rampe):** Die Kopfzeile nennt die Modellregel „glatt → weit, rau → kurz“. Die Vorhersage wird damit zur Leseaufgabe.
- **D5 A:** Nur zwei Antwortmöglichkeiten, davon eine absurd („weil er rot ist“).

**Bewertung:**

- **Bedeutung für das Kind:** [Hypothese] Das Kind übt Ablesen statt Denken. Ein A/B-Vergleich am Kind würde nichts über die Bedienform aussagen, weil der Inhalt die Schwierigkeit bestimmt.
- **Empfehlung:**
  - Vor jedem Kindertest Auftrag, Kopfzeile und Dauertexte von Ergebnis und Regel befreien.
  - In D6 die Werte an den Balken weglassen und eine Frage zur Skala stellen (siehe Befund 5).
- **Unsicherheit:** Gering. Es handelt sich um sichtbaren Text.

### Befund 3 · Strategiewahl zu schmal, schwierigster Teilschritt fehlt

- [Code] Die Strategie-Regel steht in `docs/prototypen/lernlabor-hilfen.mjs` @e0cbc18:
  - Z. 21: Über den Zehner wird nur ergänzt, wenn die zweite Zahl einstellig ist.
  - Z. 22: Ausgleichen gibt es nur, wenn die zweite Zahl genau 1 unter einer Zehnerzahl liegt (19, 29, …).
  - Sonst wird stellenweise zerlegt.
- [Sicht] D3 (24 + 18) wird deshalb als 24 + 10 + 8 erklärt. Der eigentlich schwierige Schritt 34 + 8 über die 40 kommt in keinem Hilfeschritt vor.
- [Sicht] Ausgleichen (24 + 20 − 2) ist in D3 B unmöglich, weil nur Sprünge nach vorn erlaubt sind.
- [Sicht] `mental` v0–v3 bekommen alle dieselbe Zerlegehilfe. Bei 730 + 280 → 930 + 80 = 1010 wird ein Hunderterübergang verlangt, ohne gezeigt zu werden.
- [Sicht] Die Antwortoptionen zeigen „1,010“, die Hilfe zeigt „1010“.
- [Quelle] Ontario Teil 1, PDF-Seite 101, zeigt Ausgleichen auch mit Abstand 2 (978 − 480 über 980). Dieselbe Seite zeigt Ergänzen und „back down through 10“.
- [Quelle] Oxford PDF 13–15 (gedruckt 10–12) setzt auf Zerlegen in Zehner und Einer beider Zahlen und auf „choose a strategy“. Ausgleichen kommt dort nicht vor.
- Das bekannte Ontario-Erratum auf derselben Seite (692 − 687) habe ich nicht als Muster verwendet.
- **Vergleich BQ:**
  - [Code] `mental()` in `src/module/zahlenfragen.mjs` (Z. 130–135) ist reine Auswahlaufgabe mit genau einer festen Erklärung: „Add or take away the hundreds first, then the tens.“
  - [Code] `numberHops` in `index.html` (Z. 2193) springt nur zum nächsten Zehner und dann zum nächsten Hunderter.
  - Das Labor ist hier also **im Ansatz besser** als BQ. Die Strategie hängt von den Zahlen ab, nur die Regel ist zu eng.
- **Bedeutung für das Kind:** [Hypothese] Das Kind sieht stets denselben Weg und lernt nicht, zwischen Wegen zu wählen. Genau das fordern beide Bücher.
- **Empfehlung:**
  - Den Zehnerübergang im Teilschritt immer ausweisen: „Von 34 bis 40 sind es 6. Wie viel bleibt von 8 übrig?“
  - Ausgleichen bis Abstand 2 zulassen.
  - In D3 B einen Rücksprung erlauben.
- **Unsicherheit:** Ob Abstand 2 für dieses Kind schon passt, ist [Hypothese].

### Befund 4 · Zahlenstrahl in D3 ohne Zehnerstruktur

- **Beobachtung:** [Sicht]
  - Die Striche stehen in Dreierschritten (24, 27, 30 … 42).
  - Die 40 ist nicht hervorgehoben.
  - Landepunkte wie 34 sind nicht beschriftet.
  - Ein einzelner Sprung +18 wird mit dem allgemeinen „Prüfe die Darstellung …“ abgelehnt. Der Text sagt nicht, dass mindestens zwei Sprünge verlangt sind.
  - Auf dem Ausgangsbildschirm wurden 6+6+6 und 6+4+8 angenommen.
- **Bedeutung für das Kind:** [Hypothese] Die Zehnerzahl ist die Brücke, auf die es ankommt. Fehlt sie, bleibt der Strahl ein Lineal ohne Orientierung. Die Ablehnung ohne Grund lässt das Kind raten.
- **Empfehlung:**
  - Zehnerzahlen markieren und Landepunkte beschriften.
  - Textvorschlag für die Ablehnung: „Mach mindestens zwei Sprünge. Wo landest du nach dem ersten?“
- **Unsicherheit:** Gering.

### Befund 5 · D6 prüft das Lesen einer Skala nicht

- **Beobachtung:** [Sicht] Die Werte bleiben beim Maßstabswechsel gleich, das ist korrekt. Die Skala 0–20 verwendet aber Viererschritte, und es gibt keine Frage zur Skala.
- **Quellen:**
  - [Quelle] Ontario Teil 2, PDF 9 (Gesamtauszug 157), D1.3: „Have students use scales of 2, 5, and 10“ sowie Bildsymbol für zwei Kinder.
  - [Quelle] Ontario Teil 2, PDF 13 (161), D1.5: Diagramme mit verschiedenen Skalen vergleichen, „if one picture represents two students, the frequency is double“.
- **Vergleich BQ:** [Code] BQ hat mit `graphs:generator:scaleStepQ` schon eine Skalenfrage (Auswahl). Deren Labor-Hilfe verrät die Lösung (Befund 1).
- **Bedeutung für das Kind:** [Hypothese] Ohne Ablesen über die Skala bleibt die Kernidee „ein Kästchen ist mehr als 1“ ungeübt.
- **Empfehlung:**
  - Balken ohne Zahl zeigen.
  - Skalen 2, 5 und 10 verwenden.
  - Frage: „Wie viele sind es bei Blau?“, zusätzlich ein Bildsymbol für 2.
- **Unsicherheit:** Die Oxford-Datenseiten (PDF 117–124) ließen sich per Text nicht auswerten. Die Aussage stützt sich nur auf Ontario.

### Befund 6 · Kinderaufgabe in einer Erwachsenenkonsole; erster Bildschirm verfehlt

- **Beobachtung:**
  - [Sicht] Zwischen den Aufgabenteilen stehen Umsetzungsstand-Abzeichen, Einschätzungsfelder, Notizen, Quellenkästen und Empfehlungstexte.
  - [Sicht] Bei 1280×800 liegen in D3 die A-Eingabe (y = 940) und die B-Eingabe (y = 1066) unter dem ersten Bildschirm.
  - [Sicht] Bei 390 px liegt die Sprungeingabe bei y = 2243 von 3231. Es gibt keinen waagrechten Überlauf.
  - [Sicht] Unter etwa 1000 px Breite ist die Demo-Navigation eingeklappt.
  - [Sicht] Die Achsenschrift der D6-Minigrafik ist sehr klein.
  - [Bericht] Z. 42 räumt ORIENT-03 als „nicht vollständig erfüllt“ ein.
- **Bedeutung für das Kind:** [Hypothese] So kann man ein Kind nicht vor das Labor setzen. Jede Aussage zur Kinderbedienbarkeit ist deshalb derzeit eine Erwachsenen-Einschätzung.
- **Empfehlung:** Für einen Kindertest je Bedienweg eine Ansicht nur mit der Aufgabe, ohne Bewertungsteile. Papier ist für den ersten Test gleichwertig (siehe Schritt 3).
- **Unsicherheit:** Gering.

### Befund 7 · Rückmeldetexte und kleine Textfehler

- **Beobachtung:**
  - [Sicht] Die Rückmeldungen sind allgemein und an Erwachsene gerichtet, zum Beispiel „Das passt in dieser Beispielaufgabe. Die Erklärung kann zusätzlich besprochen werden.“ und „Prüfe die Darstellung oder das Ergebnis noch einmal.“
  - [Code] Es fehlen Leerzeichen nach Kommas, in DE und EN: `lernlabor-hilfen.mjs` Z. 464 („2 Hunderter,3 Zehner“), Z. 467 („3 Einer:243“) und Z. 487 („Vorhersage,Bedingung“).
  - [Sicht] `forces:GRUNDLAGE:6`: Die Aufgabe ist englisch, die Hilfe deutsch. Derselbe „Warum?“-Satz steht viermal.
  - [Sicht] D2: Der letzte Schritt ist der allgemeine „Lösungsbeleg“ mit Füllsatz.
- **Bedeutung für das Kind:** [Hypothese] Allgemeine Rückmeldung sagt nicht, *was* zu ändern ist. Ein Sprachwechsel mitten in der Hilfe verwirrt.
- **Empfehlung:** Rückmeldung je Fehlerart (siehe Befund 4) und Hilfe in der Sprache der Aufgabe.
- **Unsicherheit:** Gering.

### Stärken (ebenfalls belegt)

- [Sicht] **D1:** Proportionales Material. Bei jedem Tausch erscheint „= 243 / Der Wert bleibt gleich“, und der Rücktausch funktioniert. Das ist der wertvollste Baustein: Wertgleichheit wird sichtbar, ohne dass es jemand sagen muss. Kleine Schwäche: Die 13 Einer liegen als 9 + 4 ohne Fünfer- oder Zehnerbündelung.
- [Sicht] **D2:** Die Zeiger sind korrekt gekoppelt (3:35 → Minutenzeiger 210°, Stundenzeiger 107,5°). Schwäche: Start bei 12:00 und etwa 10 Klicks, kein Ziehen.
- [Sicht] **D5 B:** Genau zwei Belegsätze müssen markiert werden; eine Markierung und drei Markierungen werden abgelehnt. Der Hinweis „keine Ursache belegt“ ist fachlich sauber.
- [Sicht] **Ehrliche Grenzen:**
  - „Messen & erklären“ verlangt Wert, Methode und „mit echtem Material bearbeitet“ und antwortet „Zur menschlichen Besprechung bereit. Das ist keine automatische Richtigbewertung.“ Es erfindet kein Ergebnis.
  - D7 nimmt eine falsche Vorhersage an und bewertet sie nicht als falsch.
  - „Skizze zeichnen“ ist per Tastatur bedienbar und empfiehlt Papier.
- [Code] Die **Strategiewahl hängt von den Zahlen ab** (Zehnerübergang, Ausgleichen, Ergänzen). BQ hat das nicht (Befund 3).
- [Sicht] Umsetzungsstand und Belegrenzen sind **offen beschriftet**. Die Inhalte sind in DE und EN vollständig.
- [Sicht] Das **Quellenregister** `docs/konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json` ist sorgfältig: Seitenkonventionen und Erratum sind ausgewiesen.
- **BQ-Stärken, die das Labor nicht hat:**
  - [Code] Die drei Hilfestufen werden getrennt protokolliert.
  - [Code] Beispiele verwenden andere Zahlen (`bridgeFor`).
  - [Code] Die Rundungshilfe ist gut dosiert: „Find n between lo and hi. The halfway point is mid. Which end is nearer?“ (`guidance`). Sie ist besser als die Labor-Hilfe zu `roundTenQ`, die die Abstände schon in Schritt 3 nennt.

## 5. Zuordnung der geprüften Ansätze

| Ansatz | Stand | Beleg / Anmerkung |
|---|---|---|
| Drei getrennte Hilfestufen mit Protokoll | **bereits in aktuellem BQ** | `index.html` Z. 3324, 3504, 3513–3523 |
| Beispiel mit anderen Zahlen | **bereits in aktuellem BQ** (nur Runden, Ergänzen, Stellenwert) | `bridgeFor` Z. 2260 |
| Skalenschritt erkennen (Auswahl) | **bereits in aktuellem BQ** | `graphs:generator:scaleStepQ` |
| Papierweg / Druckblatt | **bereits in aktuellem BQ** (allgemein) | `printSheet` Z. 4248, `sheetPdf` Z. 4369; die Labor-Papierwege je Familie sind feiner |
| Stellenwerttausch mit Material und Wertgleichheit (D1) | **nur im Labor** | BQ hat Stellenwert-Hinweise mit Bild, aber keinen Tausch |
| Eigene Sprünge am Zahlenstrahl (D3 B) | **nur im Labor** | BQ `numberLine()` (`zahlenfragen.mjs` Z. 65) gibt die Sprünge vor, Auswahlantwort |
| Zahlenabhängige Rechenstrategie | **nur im Labor** | BQ `mental()` hat genau eine Erklärung |
| Belegsätze markieren (D5 B) | **nur im Labor** | – |
| Messen mit echtem Material, ohne Automatikbewertung | **nur im Labor** | BQ-Studios sind Abhak-Listen (`STUDIOS` Z. 2852) |
| „Mindestens zwei Sprünge“-Rückmeldung | **Textvorschlag** | Befund 4 |
| Erster Hilfeschritt als offene Frage | **Textvorschlag** | Befund 1: „Wie weit ist es von 24 bis zur nächsten Zehnerzahl?“ |
| Zehnerübergang im Teilschritt | **Textvorschlag** | Befund 3: „Von 34 bis 40 sind es 6. Wie viel bleibt von 8 übrig?“ |
| Skalenfrage ohne Balkenzahl | **Textvorschlag** | Befund 5: „Ein Kästchen sind 2 Kinder. Wie viele sind es bei Blau?“ |
| Gekoppelte Uhr (D2) | **ungeklärt** | BQ hat Uhrenaufgaben (`clockRead`, `clockPick`, Z. 2168); ob dort der Stundenzeiger mitläuft, nicht geprüft |
| Wortbildung un-/-ness (D4) | **ungeklärt** | BQ `buildWords` (Z. 1742) arbeitet mit Vor- und Nachsilben; Schreibänderung y→i nicht geprüft |
| Ausgleichen mit Abstand 2 für dieses Kind | **ungeklärt** | nur am Kind zu klären |

## 6. Empfohlene nächste Schritte

Diese Schritte sind **keine Integrationsfreigabe**.

1. **Hilfe-Regel festlegen, bevor irgendetwas übernommen wird.**
   - Labor-Hilfe auf BQ-Stufen abbilden:
     - offener Denkanstoß = „Show me how“;
     - vollständige Kette = „Show me the answer“, mit `solutionShown`;
     - Parallelaufgabe = „Show me an example“.
   - Dazu eine automatische Prüfung: Kein Schritt vor dem Lösungsschritt enthält das Ergebnis.
2. **Einen kleinen BQ-Versuch aus D1 und D3 bauen lassen.**
   - Zusammensetzung:
     - Stellenwerttausch mit Wertanzeige;
     - eigene Sprünge mit markierten Zehnerzahlen;
     - Ausgleichen erlaubt;
     - begründete Rückmeldung.
   - Über die vorhandenen Wege `guidance`/`bridgeFor`, ohne neue Infrastruktur.
3. **Erst auf Papier mit dem Kind testen**, dann digital.
   - Dazu D1/D3/D5 ohne Konsole und ohne Lösung im Auftrag.
   - Erst wenn das Kind auf Papier selbst Sprünge und Tausch findet, lohnt die digitale Umsetzung.

## 7. Verbleibende Unsicherheit

- Kein Kindertest. Alle Aussagen zur Lernwirkung sind [Hypothese].
- Nur Chromium, kein iPad/Safari/Screenreader.
- Die Stichprobe umfasst 6 von 177 Bestandsfamilien. Befund 1 ist für den Rest hochgerechnet.
- Die Oxford-Seiten 117–124 sind nicht ausgewertet.
- Die Codebelege des Atlas-Abgleichs vom 10.12. (`43874bf`) habe ich nicht einzeln gegen `7ec0159` nachgeprüft. Meine BQ-Aussagen sind direkt an `7ec0159` belegt.
