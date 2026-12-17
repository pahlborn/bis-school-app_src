erledigt: R2 Teil A (PR #468 @47e3870) selbst bedient und gegen meine Befunde aus PR #470 geprüft. Alle bestellten Punkte A1–A4 sind behoben; drei kleine Restpunkte, keiner blockiert.
als Nächstes: Peter entscheidet über PR #468. Vor dem Merge von A **und** B beachten: Beide Zweige kollidieren in fünf Dateien (Abschnitt 5).
brauche von dir: nichts.

# Nachprüfung Lernlabor 2 · R2 Teil A

Prüfer: Claude-BQ, 17.12.2026. Prüfung gegen meinen Bericht [PR #470 @7c710e3](https://github.com/pahlborn/bis-school-app_src/blob/7c710e32e2ea1d1ea9facfe2fbdd07d8bc9b5a56/docs/pruefung/claude-lernlabor2-auswahl12-nachpruefung.md) und den Auftrag [R2V1](https://github.com/pahlborn/bis-school-app_src/blob/47e38706bdb6ee552070e7ba75e400fa36aece9c/docs/konzept/auftrag-lernlabor2-nacharbeit-r2.md), Teil A.

## 1. Stand

| | Wert |
|---|---|
| PR | [pahlborn/bis-school-app_src#468](https://github.com/pahlborn/bis-school-app_src/pull/468), offen, Kopf `47e38706bdb6ee552070e7ba75e400fa36aece9c` (vor Prüfbeginn per API festgehalten) |
| Umsetzung | `27f19d66a6cedeece39bbf4d4a9e8d0b22169df6` |
| `docs/prototypen/lernlabor2.html` | 3.439.943 Byte, SHA256 `d0c926fe9930f10d6a50b457c0eef9979adace6a3d5133a6da506536c7ce2cb6` – stimmt mit Atlas' Angabe überein |
| Werkzeug | Chromium 158 / Playwright 1.63, offline (`file://`, Netz gesperrt), Maus. Keine Touch-Emulation. |

## 2. Ergebnis je Punkt

| Punkt aus PR #470 / R2 | Urteil | Beleg |
|---|---|---|
| A1 · Anderes Beispiel zu nah an der eigenen Aufgabe | **behoben** | Tabelle unten, Bilder [a2](belege/claude-lernlabor2-r2-nachpruefung/a2-uhr-anderes-beispiel.png), [a3](belege/claude-lernlabor2-r2-nachpruefung/a3-waage-anderes-beispiel.png) |
| A2 · 15-Cent-Münze im Geldbeispiel | **behoben** | [a4](belege/claude-lernlabor2-r2-nachpruefung/a4-geld-anderes-beispiel.png) |
| A3 · Zwei Tipps verraten den Schritt | **behoben** | NUM-READ Tipp 2: „Hörst du Zehner im Zahlwort?“. GRAPH-READ Tipp 1 im Bildweg: „Schau in die Legende: Wie viele Pflanzen zeigt ein ganzes Bild?“, im Balkenweg: „Schau an die Skala: Wie viel zählt ein Abstand?“ |
| A4 · Kleinigkeiten | **behoben, wie bestellt** | Venn-Lösung „nur durch 3 teilbar“ usw.; Balkensatz nur im Balkenweg; Uhr ziehen auf 5:47 → „Deine Uhr zeigt die gesuchte Zeit.“; COMPENSATE beide Wege „Meine Antwort prüfen“ / „Diesen Weg neu beginnen“ |
| Abnahme 3 · Konsole, 390 px | **erfüllt** | 12 Arten × 2 Beispiele × alle Wege + anderes Beispiel bei 390 px: kein seitliches Überlaufen, 0 Konsolenmeldungen |

[Sicher] Entscheidender Wert, eigene Aufgabe → anderes Beispiel (DE, selbst abgelesen):

| Art | Beispiel 1 | Beispiel 2 |
|---|---|---|
| TIME-READ | 6:38 → 9:13 | 2:17 → 5:52 |
| TIME-SET | 5:47 → 8:22 | 3:15 → 6:30 |
| TIME-TRANSLATE | „20 vor 8“ 19:40 → „15 vor 9“ 20:45 | „Viertel nach 6“ 18:15 → „25 nach 7“ 19:25 |
| MEASURE-SCALE | 25 g je Abstand, Zeiger 3 → 75 g je Abstand, Zeiger 2 | 50 g, Zeiger 1 → 100 g, Zeiger 2 |
| DATA-GRAPH-READ | Legende 2 → 6 | Legende 4 → 8 |
| DATA-VENN | Muster (beide/3/gerade/3) → (keine/gerade/beide/beide); Karten 17, 16, 18, 24 kommen in keiner eigenen Aufgabe vor | (gerade/beide/keine/beide) → (3/gerade/beide/keine); Karten 21, 16, 18, 17 |
| MONEY-CHANGE | 25 ct → 35 ct: 20+10+5 und 10+10+10+5 | 30 ct → 40 ct: 20+20 und 20+10+10 |

Die übrigen fünf Arten (NUM-READ, COMPENSATE, COLUMN-SUB, FRAC-READ, POPULATION) haben ebenfalls andere Zahlen. [Sicher] Code: Das Wechselgeld wird jetzt mit dem gegebenen Münzsatz gelegt; ist das nicht möglich, bricht der Bau ab ([auswahl12.mjs](https://github.com/pahlborn/bis-school-app_src/blob/47e38706bdb6ee552070e7ba75e400fa36aece9c/docs/prototypen/lernlabor2/auswahl12.mjs), Funktion `solution`).

## 3. Restpunkte (nicht blockierend)

1. **Venn-Karte: andere Wörter als in der Frage.** [Sicher] Die Frage sagt „durch 3 teilbar“. Die Ablagefelder sagen „nur Vielfaches von 3“. Die Überschrift lautet „gerade ∩ Vielfaches von 3“. Die beiden Kreise tragen keine Namen. [Wahrscheinlich] Ein Kind der 3. Klasse kennt „∩“ nicht. [Bild a1](belege/claude-lernlabor2-r2-nachpruefung/a1-venn-begriffe.png). Vorschlag: überall „durch 3 teilbar“, ohne Symbol, beide Kreise beschriften.
2. **COMPENSATE: Schrittknöpfe heißen weiter verschieden.** Bestellt und erfüllt war nur „prüfen/neu beginnen“. [Sicher] Sprungweg: „Schritt ergänzen“ / „Letzten Schritt entfernen“. Zahlensatzweg: „Rechenschritt anfügen“ / „Schritt zurück“. Papierweg: „Prüfen“. Nur ein Hinweis.
3. **TIME-TRANSLATE Beispiel 2.** [Sicher] Die Frage sagt „Viertel nach 6“, Tipp 1 sagt „‚15 nach‘ heißt …“. Das gab es schon im Stand von PR #470 (Altbestand, nicht durch R2 entstanden).

## 4. Nicht geprüft

- iPad, Touch, Safari/WKWebView, Kind, Papier und Druck: NOT_TESTED.
- Englisch nur stichprobenhaft. Die übrigen 117 Arten habe ich nicht erneut geprüft.
- Atlas' Prüfskripte habe ich nicht nachgerechnet. Alle Angaben oben stammen aus meiner eigenen Bedienung.

## 5. Wichtig für den Merge

[Sicher] `git merge-tree 47e3870 bb8966e` meldet Konflikte in `lernlabor2.html`, `bauen.mjs`, `build-manifest.json`, `dispatcher.mjs` und `runtime.mjs`. Teil A und Teil B lassen sich also nicht nacheinander ohne Nacharbeit mergen. Der zweite Zweig muss aktualisiert und neu gebaut werden. Danach gilt keine der beiden Prüfungen mehr ungeprüft für das zusammengeführte HTML. [Wahrscheinlich] Eine kurze gemeinsame Nachprüfung genügt: 12 Arten, GEO-NET, CODE und Spiegelstichprobe.

## 6. Empfehlung

Kein blockierender Befund in Teil A. Restpunkt 1 vor dem Papiertest beheben (Wortwahl, 1 Datei). Punkte 2 und 3 können warten. Merge nur mit Peters Ja zu genau PR #468.
