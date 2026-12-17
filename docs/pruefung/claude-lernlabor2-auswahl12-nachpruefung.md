# Nachprüfung: Lernlabor 2, Auswahl von 12 Aufgabenarten

Auftrag **BQ-LL2-NACHARBEIT-AUSWAHL12-20261217 V1** ([`docs/konzept/auftrag-lernlabor2-auswahl12.md` @ `b81f544`](https://github.com/pahlborn/bis-school-app_src/blob/b81f54470b8524997279c826b732a806adc5225e/docs/konzept/auftrag-lernlabor2-auswahl12.md)), Lieferung [PR 468](https://github.com/pahlborn/bis-school-app_src/pull/468), Stand `753acd3` · Prüfdatum 17.12.2026.

Ich prüfe gegen die Befunde 1–5 aus meinem Bericht in [PR 465](https://github.com/pahlborn/bis-school-app_src/pull/465). An BQ, am Labor, an Tests und an Quellen habe ich nichts geändert.

## Kurzfassung

- **erledigt:** Ich habe alle 12 Arten selbst bedient, jeweils Beispiel 1 und 2. Geprüft habe ich:
  - Tipps, anderes Beispiel, Lösung, Prüfen ohne Eingabe und Papierweg, auf Deutsch, dazu 5 Arten auf Englisch;
  - beim Ausgleichen falsche, ungültige und richtige Eingaben;
  - die Uhr bis 5:47 gezogen;
  - alles in 1280 und 390 px.
- **als Nächstes:** „Zeig mir ein Beispiel“ ist bei 6 der 12 Arten noch zu nah an der eigenen Aufgabe. Beim Wechselgeld zeigt es eine 15-Cent-Münze. Atlas sollte das noch beheben, bevor der Papiertest geplant wird.
- **brauche von dir:** nichts.
- **Gesamteindruck:** Die Nacharbeit ist sorgfältig.
  - Die Tipps beziehen sich jetzt auf die eigene Aufgabe und nennen ihre Zahlen.
  - Die Rückmeldung nennt den ersten falschen Schritt.
  - Beim Ausgleichen rechnet das Kind die Landepunkte selbst aus.
  - Die Uhr lässt sich ziehen, und der kurze Zeiger läuft mit.
- **Offen:** Befund 2 ist nur teilweise behoben. Befund 4 hat einen neuen Inhaltsfehler.

| Befund aus PR 465 | Stand |
|---|---|
| 1 · Tipps pro Familie | **behoben** (zwei kleine Anmerkungen) |
| 2 · Anderes Beispiel verbraucht Aufgabe | **teilweise behoben**: bei 6 von 12 Arten zu nah an der eigenen Aufgabe |
| 3 · Weg nimmt Denkschritt ab (nur COMPENSATE + Uhr ziehen) | **behoben** · 3b Prismennetz / 3c Code bleiben laut Auftrag **offen** |
| 4 · Falsche Sätze in Lösungen | **behoben**, aber **ein neuer Fehler** (15-Cent-Münze) |
| 5 · Rückmeldung nutzt Gezeigtes nicht | **behoben** (eine kleine Textanmerkung) |

## Stand und Werkzeuge

| Gegenstand | Stand |
|---|---|
| Liefercommit | `b81f54470b8524997279c826b732a806adc5225e` (Umsetzung `7ed0b5c`) |
| Gilt auch für | Lieferstand `753acd3d41e353ade79b0a581b51c56a3e524cc1` (Kopf von PR 468). Gegenüber `b81f544` ändert er nur 3 Zeilen im Atlas-Bericht `docs/pruefung/2026-12-17-lernlabor2-auswahl12.md`. Die Labor-HTML ist byte-gleich, SHA256 `a55d5559…` am Stand `753acd3` selbst nachgerechnet. Meine Bedienergebnisse gelten deshalb unverändert. |
| `docs/prototypen/lernlabor2.html` | 3.437.371 Byte, SHA256 `a55d5559bed097d30dccbeeb8f6d92c5fe656f68535256ab32bc7b3618c30bb2` (selbst berechnet, stimmt mit der Angabe überein) |
| Werkzeuge | Playwright 1.63.0, Chromium 158.0.8127.36. Die HTML-Datei ist über `file://` geöffnet, jeder Netzwerkzugriff war gesperrt. In keinem Lauf gab es Konsolenfehler. |
| Breiten | 1280 × 900 und 390 × 844. Bei 390 px gab es kein seitliches Überlaufen (TIME-SET, COMPENSATE, GRAPH-READ, MONEY). |
| Code gelesen | `auswahl12.mjs`, Änderungen an `dispatcher.mjs`, `runtime.mjs`, `renderer-daten-logik.mjs`, `texte-daten-logik.mjs` |

**Nicht ausgeführt:**
- iPad und echtes Touch. Die Uhr habe ich mit Maus-Pointer-Ereignissen gezogen, nicht mit Touch-Emulation.
- Ein Kind und der Papiertest.
- Englisch für die übrigen 7 Arten.
- Die übrigen Wege jeder Art im Detail. Ich habe den Standardweg, den Papierweg und bei COMPENSATE beide Wege bedient.

Den Atlas-Bericht habe ich erst nach meinen eigenen Läufen gelesen.

**Kennzeichnung:**
- **[beobachtet]** = selbst im Browser gesehen
- **[Code]** = in einer Quellzeile gelesen
- **[Folgerung]**, **[Vorschlag]**

## Befund 1 · Tipps · behoben

**[beobachtet]** Alle 24 Fälle (12 Arten × 2 Beispiele) haben zwei Tipps mit Zahlen oder Daten der eigenen Aufgabe. Kein Tipp nennt die Antwort vollständig. Beispiele:

- **COMPENSATE 58 + 29:** „29 ist fast 30. Rechne zuerst 58 + 30.“, danach „Du hast mehr als 29 dazugetan. Wie viel musst du wieder wegnehmen?“ Das ist genau das Muster aus dem Auftrag.
- **TIME-TRANSLATE:** Es gibt jetzt eigene Tipps:
  - „„20 vor“ heißt: Die nächste Stunde ist noch nicht erreicht. Gehe von ihr 20 Minuten zurück.“
  - „„Am Abend“ ist wichtig. Zähle bei der Stundenzahl 12 dazu …“
  - Bei „Viertel nach“ steht „15 nach“. EN ist gleichwertig.
- **COLUMN-SUB 604 − 278:** „Kannst du von 4 Einern 8 Einer wegnehmen?“, danach Hunderter → Zehner → Einer tauschen.
- **MONEY, MEASURE-SCALE, VENN, POPULATION:** Die Tipps nennen Preis und Betrag, Endwert und Abstände, die erste Karte und die A-Daten.

**Zwei Anmerkungen [Folgerung]:**
- **G3-NUM-READ:** Beide Tipps zusammen nennen „6 Hunderter“, „7 Einer, aber keine Zehner“ und fragen „Welche Ziffer hält die Zehnerstelle frei?“. Damit ist der eigentliche Denkschritt, die Null als Platzhalter, fast vorgegeben.
  - **[Vorschlag]** Tipp 2 nur „Hörst du Zehner im Zahlwort?“.
- **G3-DATA-GRAPH-READ:** Tipp 1 „Ein ganzes Bild steht für 2 Pflanzen“ liest die Legende vor. Der Auftrag verlangt aber, genau diesen Wert aufzuschreiben.
  - **[Vorschlag]** Tipp 1 lieber „Schau in die Legende: Wie viele Pflanzen zeigt ein ganzes Bild?“.

## Befund 2 · Anderes Beispiel · teilweise behoben

**[Code]** Das andere Beispiel ist jetzt ein dritter, erzeugter Datensatz (`auswahl12.mjs` Z. 70–86) und nie mehr Beispiel 1 oder 2. Das ist behoben.

**Gut gelöst [beobachtet]:** NUM-READ, COMPENSATE, COLUMN-SUB, FRAC-READ, POPULATION.
- Beispiele: 607 → 101, 58 + 29 → 53 + 39, 604 − 278 → 702 − 345 (wie im Auftrag), 503 − 167 → 601 − 245.
- Bei POPULATION bleibt B beim anderen Beispiel geschlossen.

**Noch zu nah an der eigenen Aufgabe:**

| Art | Regel [Code] | Wirkung [beobachtet] |
|---|---|---|
| TIME-READ, TIME-SET | `p.time=(p.time+60)%720` (Z. 80) | Nur die Stunde wechselt, die Minuten bleiben gleich: 6:38 → 7:38, 5:47 → 6:47, 3:15 → 4:15. Das Beispiel zeigt die Minutenstellung der eigenen Aufgabe vollständig gelöst. |
| TIME-TRANSLATE | `p.time+=60` (Z. 81) | „20 vor 8 am Abend“ → „20 vor 9 am Abend“, gelöst als 20:40. Für die eigene Aufgabe muss man nur 1 abziehen. |
| MEASURE-SCALE | `p.pointer=2` (Z. 79) | Dieselbe Waage (0–100 g bzw. 0–200 g, 4 Abstände). Das Beispiel rechnet „100 ÷ 4 = 25, jeder Abstand 25 g“ vor, also genau den entscheidenden Schritt der eigenen Aufgabe. Wäre der eigene Zeiger schon bei 2, wäre das Beispiel die eigene Aufgabe. |
| DATA-VENN | `p.numbers.map(n=>n+6)` (Z. 82) | +6 ändert weder gerade/ungerade noch die Teilbarkeit durch 3. Die Lösung des Beispiels hat Karte für Karte dasselbe Muster wie die eigene Aufgabe (Bild 03). Dazu kommt eine Karte doppelt vor: 15 bei Beispiel 1, 12 bei Beispiel 2. |
| DATA-GRAPH-READ | `p.pictures+=1` (Z. 83) | Gleiche Legende (2 bzw. 4). Das ist weniger schlimm, weil Tipp 1 die Legende ohnehin nennt. |

- **Bedeutung für das Kind [Folgerung]:** Bei Uhr, Waage und Venn kann es die Lösung des Beispiels fast unverändert auf die eigene Aufgabe übertragen. Dann hat es den entscheidenden Schritt nicht selbst gemacht.
- **Kleinste Verbesserung [Vorschlag]:**
  - **Uhr:** auch die Minuten ändern, mit gleicher Art („vor“ bleibt „vor“), z. B. 5:47 → 8:22.
  - **Waage:** anderer Endwert oder andere Zahl von Abständen.
  - **Venn:** z. B. +5 oder neu gewählte Zahlen, sodass das Muster sich ändert und keine Karte doppelt vorkommt.
  - **Diagramm:** andere Legende.

## Befund 3 · Bedienwege (nur COMPENSATE und Uhr) · behoben

**COMPENSATE [beobachtet]** (Bild 01):
- Der Zahlenstrahl zeigt nur 50–100 mit Einerstrichen. Der Sprung −1 ist sichtbar, und keine Beschriftung überlagert eine andere.
- Das Kind trägt zu jedem Sprung den Landepunkt selbst ein.
- **Falscher Landepunkt** (58 + 30 = 89): Er wird zunächst angenommen. Beim Prüfen kommt „Schau dir 58 + 30 noch einmal an.“ Dieselbe Meldung kommt im Weg „Zahlensätze bauen“.
- **Ungültige Eingabe** „abc“: Es kommt „Gib Sprung und Landepunkt als ganze Zahlen ein.“
- **Nur die Antwort 87 ohne Schritte:** Es kommt „Ergänze deinen ersten Schritt und seinen Landepunkt.“
- **Richtige Schritte, aber Antwort 86:** Es kommt „Vergleiche deine Antwort mit deinem letzten Schritt.“
- **Richtig:** Es kommt „Deine Sprünge und deine Antwort passen zusammen.“

**TIME-SET, „Minutenzeiger ziehen“ [beobachtet]** (Bild 02):
- Ich habe den blauen Griff mit der Maus über 5 volle Runden bis 5:47 gezogen. Der kurze Zeiger läuft gekoppelt mit, und der Zustand ist 347 Minuten.
- Die „12“ ist im Startzustand frei, auch bei 390 px.
- Falsche Stunde (4:47): Es kommt „Schau auf den kurzen Zeiger …“.
- Falsche Minute (5:52): Es kommt „Schau auf den langen Zeiger …“.
- **Anmerkung [Folgerung]:** Ab 12:00 braucht 5:47 mehr als fünf Runden Ziehen. Das ist wie bei einer echten Lernuhr. Mit „+60 min“ geht es schneller. Ob das auf dem iPad angenehm ist, ist ungeprüft.

**Offen laut Auftrag:** 3b (Prismennetz) und 3c (gleichzeitige Befehlsfolgen) gehören nicht zu den 12 Arten und sind nicht nachgearbeitet.

## Befund 4 · Lösungen und Texte · behoben, ein neuer Fehler

**Behoben [beobachtet / Code]:**
- **Venn:** Der rot/blau-Satz ist ersetzt (`texte-daten-logik.mjs`, DE und EN).
- **Bilddiagramm:** Es zeigt jetzt „3,5 × 2 = 7“ bzw. „4,5 × 2 = 9“ über `Intl.NumberFormat` (`renderer-daten-logik.mjs` Z. 216). Der Balkensatz ist aus dem Bild-Begründungstext entfernt.
- **Spaltensubtraktion:** Sie erklärt jetzt in Sätzen, z. B. „1 Hunderter wird zu 10 Zehnern: 5 Hunderter, 10 Zehner, 4 Einer.“
- **Papiertexte:** Sie sind kurz, nummeriert, an das Kind gerichtet und nennen die Zahlen der Aufgabe.

**Neuer Fehler [beobachtet]** (Bild 04):
- Beim Wechselgeld, Beispiel 1, zeigt das andere Beispiel (55 Cent, bezahlt 90 Cent) eine Münze „15“ und den Satz „Zum Beispiel 20 + 15 und 10 + 10 + 10 + 5 Cent.“
- Den Münzsatz 1, 2, 5, 10, 20, 50 Cent gibt die Aufgabe selbst an. Eine 15-Cent-Münze gibt es darin nicht.
- **Ursache [Code]:** `familie-numerik-geld.mjs` Z. 622 bildet immer „20 + (Rest − 20)“. Bei 35 Cent ergibt das 15. Der neue Datensatz (Preis − 10) erzeugt diesen Fall erst.
- **[Vorschlag]** Beide Münzreihen aus dem Münzsatz bilden, z. B. 20 + 10 + 5 und 10 + 10 + 10 + 5.

**Kleinigkeiten [beobachtet]:**
- Die Venn-Lösung sagt weiter „Nur zweite Eigenschaft“ statt „nur durch 3 teilbar“.
- Die Bilddiagramm-Lösung endet mit „Im Balkendiagramm steht ein Abstand auf der Skala für 1 Pflanze.“, obwohl sie ein Bilddiagramm zeigt.
- In COMPENSATE heißen die Knöpfe je nach Weg „Prüfen“ / „Neu anfangen“ oder „Meine Antwort prüfen“ / „Diesen Weg neu beginnen“.

## Befund 5 · Rückmeldung · behoben

**[beobachtet]**
- Prüfen ohne Eingabe ergibt in allen 24 Fällen auf Deutsch nur „Ergänze deine Einträge oder zeige deinen ersten Schritt.“ Im Englischen kommt die passende Entsprechung.
- Ungültige Eingaben werden gemeldet: im Sprungweg mit eigenem Text, in „Zahlensätze bauen“ mit „Diese Eingabe passt hier nicht …“.
- Der erste falsche Schritt wird benannt (siehe Befund 3).
- Bei POPULATION bleibt die Lösung gesperrt, bis die Vorhersage festgehalten ist.

**Kleinigkeit:** Die richtige Uhr meldet „… Deine Erklärung kann anschließend besprochen werden.“ Im Weg „Minutenzeiger ziehen“ gibt es aber kein Erklärfeld.

## Empfehlung

Vor dem Papiertest sollte Atlas drei kleine Änderungen machen, nur in `auswahl12.mjs` und in der Geld-Lösung:

1. Die Regeln für das andere Beispiel bei TIME-READ, TIME-SET, TIME-TRANSLATE, MEASURE-SCALE, DATA-VENN und DATA-GRAPH-READ so ändern, dass sich der entscheidende Wert unterscheidet (Befund 2).
2. Beim Wechselgeld nur Münzen aus dem Münzsatz zeigen.
3. Tipp 2 bei NUM-READ und Tipp 1 bei GRAPH-READ zurücknehmen, wie oben vorgeschlagen.

Alles andere aus den Befunden 1, 3, 4 und 5 ist für die 12 Arten erledigt.

## Bildbelege

Alle Bilder liegen in [`belege/claude-lernlabor2-auswahl12-nachpruefung/`](belege/claude-lernlabor2-auswahl12-nachpruefung/).

| Bild | Inhalt |
|---|---|
| 01 | COMPENSATE mit eigenen Landepunkten |
| 02 | Uhr auf 5:47 gezogen und geprüft |
| 03 | Venn, anderes Beispiel mit gleichem Muster |
| 04 | Wechselgeld, anderes Beispiel mit 15-Cent-Münze |
