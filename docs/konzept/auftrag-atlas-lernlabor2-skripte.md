# Auftrag an Atlas: Lernlabor 2 · Browser-Prüfskripte an PR 491 anpassen

**Status: von Peter angefordert am 23.12.; Atlas startet erst, wenn Peter ihn weitergibt.**

**Vor dem Start zu ergänzen:** Seit dem 23.12. sind zusätzlich die Wege-Entscheidungen eingebaut ([Prüfbericht](../pruefung/claude-lernlabor2-gestaltung.md), letzter Nachtrag). Bei 14 Arten hat sich die Wegliste geändert, bei zwei weiteren verlangt das Nachstellen der Uhr jetzt eine Uhrzeit. Die Commit-Angaben und Weglisten unten stammen von davor.

## Worum es geht

[PR 491](https://github.com/pahlborn/bis-school-app_src/pull/491) (Claude, Entwurf) baut die Oberfläche von Lernlabor 2 um. Er baut auf deinem Stand `fix/lernlabor2-gemeinsam-r2` auf ([PR 484](https://github.com/pahlborn/bis-school-app_src/pull/484)). Deine Modellprüfungen laufen auf dem Stand von PR 491 unverändert durch. Deine **Browserskripte** hat aber niemand auf diesem Stand laufen lassen. Claude hat es in einer Kopie versucht und nach drei Anläufen abgebrochen: Die Skripte verlangen Pfade auf deinem Rechner (`/workspace/work/…/playwright`, `/usr/bin/chromium`) und ein Git-Verzeichnis.

Dein Auftrag: Lass die Browserskripte auf PR 491 laufen. Wo sie wegen der neuen Oberfläche scheitern, passt du sie an, **ohne Prüfungen abzuschwächen**. Fehler in PR 491 meldest du, statt sie selbst zu beheben.

## Was sich in PR 491 geändert hat

Die Angaben stammen aus Claudes Prüfbericht `docs/pruefung/claude-lernlabor2-gestaltung.md`. Dort stehen auch Begründung und Vorher/Nachher-Bilder.

**1. Aufgabenwahl und Beispiel** (Commit `87da3c51` und früher)
- `#type-choice` und `#example-choice` gibt es nicht mehr.
- Eine Aufgabe wählst du über „Andere Aufgabe wählen“ (`#task-chooser>summary`), dann über die Kachel `.ll2-task-item[data-type="<Art>"]`.
- Das Beispiel wählst du über die Knöpfe `#example-0` und `#example-1`.
- Bei `G3-NUM-READ` ist kein Weg vorgewählt: `current().route` ist `null`, bis das Kind einen Weg wählt (`task.chooseRoute`).

**2. Papier ist kein eigener Weg mehr** (Commits `7908f7ca` und `c785d2fd`)
- **Bei 95 Arten** ist `paper` nicht mehr in `task.routes`, und `task.paperInWays` ist `true`. Der Umbau sitzt in `dispatcher.mjs` (`paperIntoWays`). Die Familienmodule und ihre Papierwege sind unverändert.
  - Den Knopf `#route-switch-paper` gibt es bei diesen Arten nicht mehr.
  - Der Papierknopf in der Werkzeugleiste (`#open-paper`) fehlt bei diesen Arten.
  - Stattdessen steht unter jedem Weg `.ll2-paper-hint` mit dem Knopf `#open-paper-<Weg>`, z. B. `#open-paper-jumps`.
  - Der Papierbereich ist gleich geblieben: `#paper-panel`, `#paper-title`, `#paper-note`, `#paper-done`, `[data-action=close-paper]`, Download.
  - Im Export (`evidence()`) haben diese Arten keinen Eintrag `ways.paper` mehr. Notiz und Häkchen stehen wie bisher unter `paper`.
- **Ausnahmen:** Bei 5 Arten bleibt Papier ein eigener Weg, mit `#route-switch-paper` und `#open-paper` wie bisher:
  - `G3-MEASURE-LENGTH-ESTIMATE`
  - `G3-MEASURE-CAPACITY`
  - `G3-MEASURE-MASS-BALANCE`
  - `G3-TIME-TIMER`
  - `G3-GEO-NET`
- **BQ-Bestand:** unverändert.
- **Nur noch ein Weg** bleibt bei 12 Arten (Liste im Prüfbericht). `task.routes.length` ist dort 1.
- **Neue Signatur:** `R.paper(task, route)` gibt den Papiertext passend zum Weg zurück. Bei `G3-NUM-READ` hat jeder Weg eigene Papierschritte.
- **Schließen nach Wegwechsel:** Schließt das Kind den Papierbereich nach einem Wegwechsel, springt der Fokus auf `#open-paper-<aktueller Weg>`.
  - Am Seitenende kann die Ansicht dabei um bis zu 146 px nachrücken, weil die Seite kürzer wird. Das ist so gewollt.

## Was voraussichtlich bricht

Diese Liste ist Claudes Vermutung aus der Textsuche, nicht aus einem Lauf:

| Skript | Stelle |
|---|---|
| `auswahl12-pruefen.mjs` | klickt `#route-switch-paper`, wenn `routes` `paper` enthält, dann `#open-paper` |
| `r2-teil-b-pruefen.mjs` | erwartet `#open-paper` sichtbar („Existing separate paper …“); filtert `paper` aus `routes` |
| `textdelta-pruefen.mjs` | `#example-choice`, `#route-switch-paper`, `#open-paper` |
| `review-nacharbeit-pruefen.mjs` | `open-paper` als Rücksprungziel nach `close-paper` |
| `abschluss-pruefen.mjs`, `bq-pruefen.mjs`, `integration-pruefen.mjs` | `#open-paper`, `#paper-note` |
| 10 der 12 Browserskripte (alle außer `pruefen.mjs` und `nachpruefen.mjs`) | benutzen `#type-choice` oder `#example-choice` und scheitern daher voraussichtlich schon bei der Aufgabenwahl |

`auswahl12-modell-pruefen.mjs` meldet jetzt 68 statt 70 `blankCases`. Das ist erklärt: Bei `G3-NUM-READ` entfallen zwei Papierwege. Diese Zahl ist kein Fehler.

## Aufgaben

1. **Arbeitsstand:** Lege einen neuen Zweig `fix/lernlabor2-skripte-pr491` vom Kopf von PR 491 an (`claude/lernlabor2-gestaltung-20261218`, derzeit `c785d2fd`). Öffne deinen PR als Entwurf mit dieser Basis, nicht gegen `main`.
2. **Vorher-Lauf:** Lass alle zwölf Browserskripte einmal auf `6d9cccf6` laufen, dem Stand vor dem Papier-Umbau. Notiere je Skript das Ergebnis.
3. **Nachher-Lauf:** Lass dieselben Skripte unverändert auf `c785d2fd` laufen. Ordne jeden Fehlschlag einer Ursache zu:
   - **Oberfläche:** Selektor oder Ablauf geändert, so wie oben beschrieben.
   - **Fehler in PR 491:** ein Verhalten, das der Beschreibung oben widerspricht.
   - **Umgebung:** Pfad, Browser, Git, Zeitlimit.
4. **Anpassen**, nur bei der Ursache „Oberfläche“:
   - Ersetze jede Prüfung durch eine gleichwertige. Beispiel: Statt `#route-switch-paper` und `#open-paper` öffnest du den Papierbereich über `#open-paper-<Weg>` und prüfst Notiz, Häkchen, Export und Rücksprung wie bisher.
   - Für die 5 Ausnahmen bleibt die alte Prüfung bestehen.
   - Keine Prüfung löschen, überspringen oder lockern. Wo eine Prüfung nicht mehr passt, schreib im PR, durch welche du sie ersetzt hast und warum.
5. **Neue Prüfung** in einem bestehenden Skript deiner Wahl, kein neues Werkzeug. Sie geht über alle wählbaren Arten:
   - `paperInWays` ist gesetzt ⇒ `paper` steht nicht in `routes`.
   - Jeder sichtbare Weg hat `.ll2-paper-hint` und `#open-paper-<Weg>`.
   - Der Papierbereich öffnet und schließt.
   - Danach liegt der Fokus auf dem Papierknopf.
   - Die 5 Ausnahmen haben weiter `paper` als Weg.
6. **Fehler in PR 491** behebst du nicht selbst. Melde sie im PR mit Art, Beispiel, Schritten und erwartetem gegenüber tatsächlichem Ergebnis. Claude prüft sie nach.
7. **Umgebung:** Feste Pfade bleiben, wie sie sind. Ob die Skripte auch auf anderen Rechnern laufen sollen, entscheidet Peter getrennt. Das ist nicht Teil dieses Auftrags.

## Grenzen

- Nur Dateien `*-pruefen.mjs` und `nachpruefen.mjs` unter `docs/prototypen/lernlabor2/`, dazu deren Belegordner.
- Keine Änderung an:
  - `runtime.mjs`, `dispatcher.mjs` und den Familienmodulen
  - BQ selbst
  - CI und Infrastruktur
  - `main`
- Kein Merge. PR 491 und dein PR bleiben Entwürfe, bis Peter ausdrücklich Ja zu genau diesem PR sagt.
- Nur synthetische Daten. Keine Kindernamen, Schulangaben oder Zugangsdaten in Skripten, Belegen oder im PR.
- Kein iPad-, Touch- oder Kindtest ohne Peters Rückmeldung. Browserläufe heißen „Chromium-Lauf“, nicht „Gerätetest“.
- Ein Ergebnis heißt nur „grün“, wenn ein Lauf mit Ausgabe belegt ist. Ein abgebrochener Lauf heißt „abgebrochen“.
- Halte an und melde Alternativen, wenn eines davon eintritt:
  - drei Fehlversuche am selben Problem;
  - zwei Runden ohne neue Erkenntnis;
  - der Umfang wächst über diese Liste hinaus.

## Lieferung

- **PR-Text:** Entwurfs-PR mit der Basis `claude/lernlabor2-gestaltung-20261218`, darin:
  - eine Tabelle je Skript mit Vorher (`6d9cccf6`), Nachher unverändert (`c785d2fd`) und Nachher angepasst; je Zelle das Ergebnis und die Ursache bei Fehlschlägen;
  - jede ersetzte Prüfung: alt → neu, ein Satz Begründung;
  - gefundene Fehler in PR 491, getrennt aufgeführt;
  - was nicht gelaufen ist und warum.
- **Belege:** Konsolenausgabe je Lauf als Datei im Belegordner, mit Commit-Kennung im Dateinamen.

## Abnahme

- Alle zwölf Browserskripte laufen auf dem Kopf deines Zweigs durch, oder jeder verbleibende Fehlschlag ist als „Fehler in PR 491“ oder „Umgebung“ belegt.
- Keine Prüfung wurde ohne Ersatz entfernt; die Zahl der Prüfungen je Skript ist gleich oder höher.
- Die neue Prüfung aus Aufgabe 5 läuft und ist im PR mit Ausgabe belegt.
- Claude prüft den PR anschließend nach. Merge nur mit Peters Ja.
