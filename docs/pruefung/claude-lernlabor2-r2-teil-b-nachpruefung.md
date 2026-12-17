erledigt: R2 Teil B (PR #476 @bb8966e) selbst bedient und gegen meine Befunde 3b, 3c und 6 aus PR #465 geprüft. Alle drei sind im Kern behoben, mit vier kleinen Restpunkten. Die sechs SVG-Meldungen stammen aus BQ main selbst, nicht aus Teil B.
als Nächstes: Peter entscheidet über PR #476. Vorher Restpunkte B-1 und B-3 beheben lassen. A und B kollidieren beim Merge (Teilbericht A, Abschnitt 5).
brauche von dir: nichts.

# Nachprüfung Lernlabor 2 · R2 Teil B

Prüfer: Claude-BQ, 17.12.2026. Prüfauftrag [BQ-LL2-R2-B-NACHPRUEFUNG V1](https://github.com/pahlborn/bis-school-app_src/blob/bb8966e24d5ae9968b39987077d81ed8b4dd8abb/docs/konzept/auftrag-claude-lernlabor2-r2-teil-b-nachpruefung.md). Maßstab: [R2V1](https://github.com/pahlborn/bis-school-app_src/blob/47e38706bdb6ee552070e7ba75e400fa36aece9c/docs/konzept/auftrag-lernlabor2-nacharbeit-r2.md) Teil B und [PR #465 @a209455](https://github.com/pahlborn/bis-school-app_src/blob/a209455bf4fb16f16e98ee96568821ea90660547/docs/pruefung/claude-lernlabor2-analyse.md).

**Zweckfrage:** Kann ein Kind hier ein Prismennetz selbst auswählen? Ja. Kann es eigene Befehlsfolgen ausführen und nach einer Änderung vorhersagen? Ja, mit einer Hürde bei der zweiten Vorhersage (B-3). Kann es BQ fair mit anderen Bedienwegen vergleichen? Beim Tipptext ja. Bei 53 BQ-Beispielen fehlt BQs Tippbild (B-4).

## 1. Stand

| | Wert |
|---|---|
| PR | [pahlborn/bis-school-app_src#476](https://github.com/pahlborn/bis-school-app_src/pull/476), offen, Kopf `bb8966e24d5ae9968b39987077d81ed8b4dd8abb` (vor Prüfbeginn per API festgehalten), Basis `mock/lernaufgaben-ui-20261128@be4a9cb` |
| Umsetzung | `c1a56febeb370bc47dca3cb57028447488b0d127` |
| `docs/prototypen/lernlabor2.html` | 3.670.167 Byte, SHA256 `3ad3b246d948ab0661115ae86cbb69f87244cdb434fdc4fb08884dc5b95c80f7` – stimmt überein |
| BQ-Bezug | main `793b95c5291056023b617595c33992253082731e`. `origin/main` steht am Prüftag noch dort. |
| Werkzeug | Chromium 158 / Playwright 1.63, offline, Maus, 1280 und 390 px, DE und EN. Keine Touch-Emulation. |

## 2. Befund 3b · G3-GEO-NET — **behoben** (Restpunkte B-1, B-2)

Selbst bedient: beide Beispiele, 1280 und 390 px, ohne Wahl, mit jedem der drei Netze, Tipps, anderes Beispiel und Lösung.

- [Sicher] Es gibt drei Netze. Je Beispiel passt genau eines: in Beispiel 1 Netz 2, in Beispiel 2 Netz 3.
  - Ohne Wahl: „Wähle zuerst ein Netz.“
  - Beide Dreiecke am selben Ende: „Beide Dreiecke landen am selben Ende. Schau auf das andere Ende.“ ([b1](belege/claude-lernlabor2-r2-nachpruefung/b1-netz-falsch-gleiches-ende.png))
  - Falsche Rechteckbreite 4 statt 5: „Ein Rechteckrand passt nicht zur Dreiecksseite. Vergleiche die Längen.“
  - Richtig: [b2](belege/claude-lernlabor2-r2-nachpruefung/b2-netz-richtig.png)
- [Sicher] Ich habe die Geometrie selbst aus den gezeichneten Polygonkoordinaten nachgerechnet, nicht nur das Richtig-Merkmal gelesen.
  - Das richtige Netz besteht aus den Rechtecken 3×4, 4×4 und 5×4. Die Dreiecke 3-4-5 sitzen je einmal oben und unten.
  - Der rechte Winkel jedes Dreiecks liegt an der Ecke zwischen den Rechtecken 3 und 4. Die anliegende Kathete ist 4 bzw. 3 lang. Beim Falten schließt das Netz also beide Enden.
  - Beide falschen Netze sind wirklich falsch: Im einen landen beide Dreiecke am selben Ende. Im anderen ist das dritte Rechteck 4 statt 5 breit.
  - Grenze: Das gilt nur für diese Streifennetze. Einen allgemeinen Faltungssimulator gibt es nicht.
- [Sicher] Der Bestätigungssatz „Die drei Rechtecke passen … Je ein Dreieck schließt ein Ende.“ erscheint erst nach dem richtigen Prüfen.
- [Sicher] Im GEO-NET-Weg steht „Platz 1–5“ statt „Anschlussplatz“. Bei 1280 und 390 px überlagern sich keine Beschriftungen ([b4](belege/claude-lernlabor2-r2-nachpruefung/b4-netz-390.png)). Seitliches Überlaufen: keines.
- [Sicher] Tipps:
  - Tipp 1 nennt die Seiten dieser Aufgabe: „Die Dreiecksseiten sind 3, 4, 5 lang …“.
  - Tipp 2: „Klappe die Dreiecke in Gedanken hoch …“.
  - Das andere Beispiel hat die Maße 6/8/10 mit Länge 6 bzw. 5. Dort steht ein anderes Netz an der richtigen Stelle.

**B-1 · Textfehler im anderen Beispiel.** [Sicher] Dort steht „Andere Maße und eine neue Auswahl. Deine Aufgabe bleibt unverändert.: Netz 1“ (EN gleich, „…as it is.: Net 1“). Zwei Fehler:
- Der Satz wird mit „: Netz 1“ zusammengeklebt.
- Er verspricht eine „neue Auswahl“, es wird aber nur das passende Netz gezeigt. Darüber steht die Frage „Wähle ein Netz und prüfe deine Wahl.“

Ursache: `r2-teil-b.mjs` Z. 157. [Bild b3](belege/claude-lernlabor2-r2-nachpruefung/b3-netz-anderes-beispiel.png).

**B-2 · Zahlen doppelt belegt.** [Wahrscheinlich] Die Dreiecke tragen die Platznummern „4“ und „5“, ihre Seiten sind aber 3, 4 und 5 lang. Darunter steht „Platz 4 und 5: Dreiecksseiten 3, 4, 5“. Ein Kind kann die „4“ im Dreieck für eine Seitenlänge halten. In Beispiel 1 ist auch die Körperlänge 4. Vorschlag: Buchstaben A–E oder Farben statt Nummern.

## 3. Befund 3c · G3-CODE-CONCURRENT — **behoben** (Restpunkte B-3, B-4-Hinweis)

Selbst bedient: Beispiel 1 (3 Karten) und Beispiel 2 (4 Karten), 1280 px; Beispiel 1 zusätzlich bei 390 px.

- Leere Streifen prüfen: „Ergänze die Karten auf beiden Streifen.“
- Eigene Karten, mit Warten:
  - Beispiel 1: A = +1, Warten, +2; B = +2, +1, Warten.
  - Beispiel 2: A = +1, Warten, +2, +1; B = +2, +1, Warten, +3.
- [Sicher] Der Lauf rechnet echt:
  - Gemeinsamer Takt, nach Takt 1: A 1, B 2.
  - Erst A, dann B, nach Takt 3: A 3, B 0.
  - Gesamt: 3 Takte gegen 6 Takte, Endstände gleich ([b5](belege/claude-lernlabor2-r2-nachpruefung/b5-code-vergleich.png)).
- [Sicher] Danach sind die Streifen gesperrt, bis genau eine Karte geändert ist.
  - Prüfen ohne Vorhersage: „Schreibe zuerst deine Vorhersage …“
  - Eingabe „abc“: „Trage für A und B eine ganze Zahl ein.“
  - Erst nach „Vorhersage festhalten“ ist der neue Lauf möglich.
  - Falsch (5/4 statt 4/3): „Prüfe deine Vorhersage für A am Ende des Laufs.“ ([b6](belege/claude-lernlabor2-r2-nachpruefung/b6-code-vorhersage-falsch.png))
  - Richtig, Beispiel 2: „Deine Vorhersage passt zu diesem Lauf.“ ([b7](belege/claude-lernlabor2-r2-nachpruefung/b7-code-vorhersage-richtig.png))
  - Bei 390 px läuft derselbe Ablauf ebenso.
- [Sicher] „Gemeinsamer Takt“, „Takttabelle“ und der Papierknopf sind erhalten. Es gibt zwei Tipps. Das andere Beispiel hat eigene Kartenwerte (A +3/+2/+2, B +1/+3/+3) und eine Takttabelle für beide Läufe. Es verrät nicht die eigene Antwort.

**B-3 · Neue Vorhersage nur über kompletten Neubau.** [Sicher] Nach einer falsch festgehaltenen Vorhersage gibt es nur „Diesen Versuch neu beginnen“. Das löscht beide Streifen. Das Kind muss dann alles wiederholen: 6 bzw. 8 Karten legen, zwei Läufe, die Änderung und die Vorhersage. [Wahrscheinlich] Für ein achtjähriges Kind ist das zu viel Wiederholung. Vorschlag: „Neue Vorhersage“, das Karten und Änderung behält.

**B-4-Hinweis · Die Vorhersage berührt die Gleichzeitigkeit nicht.** [Sicher] Gefragt wird nur nach den Endständen. Die sind aber bei beiden Läufen immer gleich. Das Kasten-Fazit „Ihre Endstände sind gleich. Der zeitliche Ablauf ist anders.“ steht als fertige Aussage da, nicht als Frage. [Vermutung] Ontario C3.2 („how changes … affect the outcomes“) wäre stärker getroffen, wenn nach der Änderung auch ein Zwischenstand oder die Taktzahl vorhergesagt wird. Beispiel: „Wo steht A nach Takt 2 im gemeinsamen Takt?“ Nicht blockierend.

## 4. Befund 6 · BQ-Spiegel — **behoben für den Tipptext** (Restpunkt B-5)

- [Sicher] Ich habe den Tipptext unabhängig nachgerechnet.
  - Grundlage: `guidance()` aus `git show 793b95c:index.html`, Z. 2205–2245. Der Hash des Fragments stimmt mit Atlas' Angabe überein.
  - Sie lief über alle 708 Spiegelbeispiele aus `bq-bestand-main793b95c.json`.
  - Ergebnis: 708 von 708 Texten sind gleich der Atlas-Tabelle.
  - Der echte Aufruf in BQ ist `showHint()` Z. 3511–3512 mit `guidance(q,null,false)`.
- [Sicher] „0 ohne Tipp“ ist richtig: `guidance()` liefert immer einen Text, notfalls den allgemeinen Welt-Tipp.
  - 189 Beispiele haben einen eigenen Aufgabentipp.
  - 53 haben einen Coach-Tipp (Runden, Bezugszahl, fehlender Teil).
  - 466 bekommen nur den allgemeinen Tipp ihrer Welt.
  - Allein 71-mal steht „Read the question again. Which information helps you with the first step?“.
  - Das ist BQs echtes Verhalten, kein Laborfehler. Es zeigt aber: Ein fairer Vergleich mit BQ zeigt oft nur einen allgemeinen Satz.
- [Sicher] UI-Stichprobe, 11 Fälle selbst bedient, Text jeweils wortgleich mit BQ main, Vermerk „So zeigt BQ diesen Tipp“ (EN „This is how BQ shows this hint“) ([b8](belege/claude-lernlabor2-r2-nachpruefung/b8-bq-uhrtipp.png)):
  - clockRead@0 mit Verweis „Andere Bedienwege: Eine Zeigeruhr ablesen“
  - numberParts@1, roundThousandQ@2, benchmarkQ@0, subtract4Q@3
  - varCtrlQ@0, das früher gesperrte Sachbeispiel
  - barReadQ@1, OPINION_MC@5, ANL_MC@2 (DE), TRIP_MC@4, elapsed neuland@0
- [Sicher] Verweise: 177 Gruppen, davon 97 mit und 80 ohne Verweis. Ich habe rund 60 Entscheidungen der Welten numbers, round, combos, wordprob, detective, units, graphs, elapsed und forces gelesen. Sie sind fachlich stimmig. Die Grenzen sind offen benannt, zum Beispiel Liniendiagramm → nur Teilziel.
  - Eine Unstimmigkeit: `graphs:bank:COMPLETE_MC` steht ohne Verweis. Als Begründung steht der Physik-Satz. Die Bank enthält aber „Your bar graph has bars but no names under them“. Die Gruppe `barMissingQ` zum selben Lernziel verweist auf G3-DATA-BAR-BUILD. Klein.

**B-5 · BQs Tippbild fehlt.** [Sicher] Bei 53 der 708 Beispiele (Coach-Familien round, benchmark, round-explain, missing-part) zeigt BQ zum Text ein Bild: Rundungsmodell bzw. Zahlenkarte, `h.visual` in `showHint()`. Der Spiegel zeigt nur den Text. Atlas nennt das offen als nicht ausgeführt. Folge: Gerade bei BQs besten Tipps wirkt BQ im Vergleich schwächer, als es ist. Vorschlag: das Bild mitzeigen oder vermerken „BQ zeigt dazu zusätzlich ein Bild“.

## 5. Die sechs SVG-Konsolenmeldungen — eigene Beurteilung

**Die Abgrenzung von Atlas ist tragfähig. Ich kann sie schärfer fassen.**

- [Sicher] Die Meldungen kommen nur aus `BQ:elapsed:foundation:neuland` 0/1/2. Grund ist das Markup `width="undefined" height="undefined"`, das schon so im Spiegelbestand steht.
- [Sicher] Ursache im BQ-Quelltext von main@793b95c:
  - `src/module/neuland-grundlage.mjs` Z. 65 ruft `visuals.time(h, m)` mit zwei Werten auf.
  - `index.html` Z. 2584 setzt `time: clockSVG`.
  - `clockSVG(h, m, size)` (Z. 1550) schreibt `width="${size}"` (Z. 1563).
  - Ohne `size` entsteht „undefined“. `origin/main` steht am Prüftag noch auf 793b95c.
- [Sicher] Teil B verursacht die Meldungen nicht. Ich habe denselben Ablauf im Basis-HTML `be4a9cb` (SHA256 `b222fbdc…`) und in `bb8966e` bedient. Die Meldungen erscheinen identisch, nach Zahl und Wortlaut. Die Anzahl je Auswahl hängt von der Zahl der Neuzeichnungen ab; deshalb gilt Atlas' „6“ nur für den einmaligen Scan.
- [Wahrscheinlich] Das laufende BQ erzeugt dieselbe Meldung, sobald eine dieser drei Neuland-Uhraufgaben gezeigt wird. Ob und wie groß die Uhr dann erscheint, habe ich in BQ nicht ausgeführt.
- Folgerung: Kein Laborfehler. Es ist ein kleiner BQ-Produktfehler: fehlende Größe beim Uhrbild der Neuland-Grundlage. Er gehört in `fehler-backlog.md` (Peters Entscheidung). Das Labor soll ihn nicht „reparieren“, sonst spiegelt es BQ nicht mehr treu. Eine globale Aussage „alle Konsolen fehlerfrei“ ist weiterhin nicht zulässig. Für GEO-NET, CODE und die bedienten Spiegelfälle außer neuland habe ich 0 Meldungen gesehen.

## 6. Nicht geprüft

- iPad, Touch, Safari/WKWebView, Kind, echtes Ausschneiden und Falten, Ausdruck: NOT_TESTED.
- Alle 708 Spiegelbeispiele in der UI: nur 11 bedient. Den Text habe ich für alle 708 nachgerechnet, außerhalb der UI.
- Die übrigen rund 117 Verweisentscheidungen nicht einzeln geprüft. Die 127 unveränderten Quellarten nicht neu geprüft.
- BQ selbst nicht ausgeführt (Abschnitt 5).
- Atlas' und Sentinels Läufe habe ich nur als Gegenbelege gelesen und nicht wiederholt.

## 7. Empfehlung

Kein blockierender Befund. Vor Papier- oder Kindtest beheben lassen:
- B-1: Textfehler im anderen Beispiel, eine Zeile.
- B-3: „Neue Vorhersage“ ohne Neubau.

B-2, B-4 und B-5 sind Verbesserungen, ohne Eile. Der SVG-Punkt ist ein BQ-Backlog-Eintrag, kein Hindernis für PR #476. Merge nur mit Peters Ja zu genau PR #476. Wegen des Konflikts mit PR #468 nach dem ersten Merge den zweiten Zweig neu bauen und kurz gemeinsam nachprüfen.
