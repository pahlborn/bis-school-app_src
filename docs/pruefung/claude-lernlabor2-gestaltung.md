erledigt: Lernlabor 2 hat eine neue Oberfläche bekommen: eine Spalte, Aufgabenwahl oben, klare Rangfolge der Knöpfe. Grundlage ist der Stand aus PR #484 (@5c6bf27). Aufgabeninhalte, Modelle, Prüfungen und Hilfetexte sind unverändert. Nebenbei: Die drei BQ-Studios stürzten seit Teil A ab; das ist mit einer Zeile behoben.
als Nächstes: Peter und die Testerin probieren die Datei aus und sagen, was noch stört.
brauche von dir: Rückmeldung nach dem Ausprobieren.

# Lernlabor 2 · gestalterischer Umbau

Auslöser: Peter und seine Testerin waren von Bedienung und fehlender Übersicht überfordert. Geändert sind die Shell-Dateien `runtime.mjs`, `oberflaeche.css` und `texte-shell.mjs`, dazu eine Zeile in `auswahl12.mjs` (Studio-Absturz, siehe unten). Die HTML-Datei und das Manifest wurden neu gebaut. Familienmodelle, Renderer, Aufgabentexte, BQ-Daten und Prüfregeln sind sonst unberührt.

## Was überforderte (beobachtet am Stand 5c6bf27)

1. **Aufgabenwahl in vier verschachtelten Stufen.** Fach-Karte → Bereich-Karte → Auswahlliste „Aufgabenart / BQ-Gruppe“ → Auswahlliste „Beispiel“. Dazu kam „Suchen und Quellen filtern“. Maths hat 63 Bereiche in einer flachen Liste: Lehrplan-Bereiche wie „Numerik/Zahlen“ standen neben Quests wie „Time & Numbers“. Was es in einem Bereich gibt, war nur über eine aufgeklappte Auswahlliste zu sehen ([vorher](belege/claude-lernlabor2-gestaltung/vorher-fachwahl-1280.png)).
2. **Seitenleiste auf dem iPad quer.** Sie nahm ein Viertel der Breite ein und verrutschte beim Scrollen (sticky). Die eigentliche Aufgabe wurde dadurch schmal ([vorher](belege/claude-lernlabor2-gestaltung/vorher-start-1180.png)).
3. **Alle Knöpfe gleich gewichtet.** „Schritt zurück“, „Diesen Weg neu beginnen“, „Wege vergleichen“ und „Auf Papier“ sahen aus wie Arbeitsknöpfe. Gesperrte Knöpfe (z. B. „Wegnehmen Hunderter“ bei 0) waren kaum von aktiven zu unterscheiden.
4. **Auftrag nicht hervorgehoben.** Der Auftragssatz stand als normaler Fettdruck zwischen Lernziel und Wegen.
5. **Technik im Kinderbereich.** Die Fußzeile zeigte immer „Meine Antworten und Schritte speichern (JSON)“ und „Lernlabor 2 herunterladen“.
6. **Englische Fachbeschreibungen in der deutschen Oberfläche**, z. B. „Time, rounding, problems, data“.

## Was jetzt anders ist

| Vorher | Jetzt |
|---|---|
| Seitenleiste mit vier Stufen | Eine Zeile oben: **‹ Ort · „Aufgabe 4 von 5“ ›**, darunter **„Andere Aufgabe wählen“** |
| Bereiche als lange Kartenliste | Bereiche als Knöpfe mit Anzahl, **gruppiert** nach Numerik, Geld, Muster, Daten und Logik, Geometrie und Messen, Big-Quest-Bestand |
| Aufgabenart als Auswahlliste | **Alle Aufgaben des Bereichs als Kacheln**; ein Tipp wählt und schließt |
| Beispiel als Auswahlliste links | **„Beispiel 1 / Beispiel 2“** rechts neben dem Titel |
| Auftrag als Fettdruck | Hervorgehobene Box **„Dein Auftrag“** |
| Wege ohne Überschrift | **„So kannst du arbeiten:“** über den Wegen; „Wege vergleichen“ und „Auf Papier“ als kleine Textverweise |
| Hilfeknöpfe ohne Rahmen | **„Wenn du nicht weiterkommst:“** über „Zeig mir, wie“ |
| „Schritt zurück“ / „neu beginnen“ als volle Knöpfe | Als unterstrichene Textverweise; gesperrte Knöpfe blass und gestrichelt |
| JSON-/HTML-Download in der Fußzeile | Unter „Für Erwachsene“ |
| Fachbeschreibung englisch | Deutsch: „Uhr, Runden, Sachaufgaben, Daten“ … |

Nachher: [Start 1180](belege/claude-lernlabor2-gestaltung/nachher-start-1180.png) · [Aufgabenwahl](belege/claude-lernlabor2-gestaltung/nachher-aufgabenwahl-1180.png) · [Ausgleichen mit Hilfe, 820](belege/claude-lernlabor2-gestaltung/nachher-ausgleichen-hilfe-820.png) · [Befehlsstreifen](belege/claude-lernlabor2-gestaltung/nachher-befehlsstreifen-1180.png) · [Telefonbreite 390](belege/claude-lernlabor2-gestaltung/nachher-start-390.png)

Kleinere Folgen:
- Springt ein BQ-Verweis „Andere Bedienwege“ in eine andere Aufgabe, wird eine noch aktive Suche geleert. Die Ortszeile zeigt dann den neuen Ort; damit ist meine Beobachtung G-3 aus [#487](https://github.com/pahlborn/bis-school-app_src/pull/487) zur Hälfte erledigt. Einen Rückweg-Knopf gibt es weiterhin nicht.
- Solange eine Suche aktiv ist, steht in der Ortszeile „Suche: …“. „Aufgabe n von m“ zählt dann die Treffer.

## Nebenbei gefunden und behoben: die drei BQ-Studios stürzten ab

[Sicher] Am Stand 5c6bf27 lässt sich keines der drei Studios öffnen: `BQ-STUDIO:read`, `:grow`, `:stage`. Beim Auswählen wirft die Seite `TypeError: R.prompt is not a function`, und die Anzeige bleibt auf der vorigen Aufgabe stehen.
- Ursache: [`auswahl12.mjs` Z. 280](https://github.com/pahlborn/bis-school-app_src/blob/5c6bf27585b814099b7a68fdb5d2c33366e95184/docs/prototypen/lernlabor2/auswahl12.mjs#L280) ruft `R.prompt(t)` auf. Der BQ-Renderer hat diese Funktion nicht.
- Seit wann: Der Fehler steckt im Teil-A-Stand `47e3870`. Am Laborstand `be4a9cb` und am Teil-B-Stand `bb8966e` öffnen alle drei Studios ohne Fehler.
- Fix: eine Zeile, `R.prompt?.(t)`, als eigener Commit.
- Danach öffnen alle drei Studios, Tipp und Papierauftrag funktionieren, 0 Meldungen.
- Diesen Fehler habe ich in #470, #480 und #487 übersehen.

## Geprüft

[Sicher], Chromium 158 offline, Maus, DE:
- Eigener Bau mit `bauen.mjs --require-all` läuft durch. HTML 3.726.405 Byte (nach Zusammenführung mit dem G-1-Stand 315f648e).
- Durchgang an sieben Arten × 2 Beispielen, je bei 390 und 1180 px: COMPENSATE, MONEY-CHANGE, TIME-SET, DATA-VENN, DATA-GRAPH-READ, GEO-NET, CODE-CONCURRENT. Bei jeder Art geprüft: alle Wege umschalten, Tipp öffnen und schließen, „prüfen“ ergibt eine Rückmeldung. Kein Überlauf, 0 Konsolenmeldungen.
- Zusätzlich bei 1180 px alle 309 Katalogeinträge mit je allen Beispielen, zusammen 575 Fälle. Bei jedem Fall Wege umgeschaltet, Tipp geöffnet und geschlossen, Prüfung ausgelöst. Kein Überlauf, keine fehlende Rückmeldung, kein Absturz. Einzige Konsolenmeldungen sind die bekannten Uhr-SVG-Meldungen aus BQ main (`neuland-grundlage.mjs` Z. 65).
- Escape schließt die Aufgabenwahl. ‹/› wechseln innerhalb des Bereichs. BQ-Verweis COMPLETE_MC → Balkendiagramm funktioniert. Englisch umschaltbar. Der HTML-Download liegt unter „Für Erwachsene“.

## Nicht geprüft und Grenzen

- iPad, Touch, Safari/WKWebView und Testerin: NOT_TESTED. Das ist dein Teil.
- **Atlas' Prüfskripte** (`pruefen.mjs`, `auswahl12-pruefen.mjs`, `r2-teil-b-pruefen.mjs` u. a.) wählen Aufgaben über die Auswahllisten `#type-choice` / `#example-choice`. Diese gibt es nicht mehr; die Skripte müssen auf `.ll2-task-item[data-type]` und `#example-<n>` umgestellt werden. Ich habe sie nicht geändert und nicht laufen lassen.
- `lernlabor2.html` und `build-manifest.json` sind gebaut. Jede weitere Änderung an PR #484, etwa für G-1, erzeugt dort einen Konflikt. Der wird gelöst, indem man neu baut, nicht von Hand.
- Nicht angefasst, weil es in den Familien-Renderern liegt: die große Leerfläche über dem Zahlenstrahl bei „Ausgleichen / Eigene Sprünge“ (etwa 200 px) und die Aufgaben-Inhalte selbst.

## Muster „Zahlen lesen“ (20.12.)

Auf Peters Wunsch gibt es jetzt an einer einzigen Aufgabenart ein Muster für zwei Dinge: Hinweise für Erwachsene und ein schnell verständliches Werkzeug ([Material, 1180](belege/claude-lernlabor2-gestaltung/muster-zahlen-lesen-material-1180.png) · [Tafel, 390](belege/claude-lernlabor2-gestaltung/muster-zahlen-lesen-tafel-390.png)).

**„Kurz für Erwachsene“**: eine gelbe Klappbox unter dem Titel, anfangs geschlossen. Einmal geöffnet, bleibt sie auch bei anderen Aufgaben offen. Inhalt:
- Worum es geht.
- Was das Kind auf jedem Weg tut; der gerade gewählte Weg ist fett.
- Die Lösung.
- Worauf man achten sollte, ausdrücklich als eigene Ergänzung markiert.
- Was die Quellen sagen.

Die Zahlen werden aus dem jeweiligen Beispiel eingesetzt, also 607 bzw. 805. Die Daten stehen in `lehrkraft-hinweise.mjs`; jede weitere Aufgabenart bekommt dort einen eigenen Eintrag. Die Quellen sind in eigenen Worten wiedergegeben, mit Seitenangabe, nichts ist wörtlich übernommen.
- [Sicher] Ontario B1.1 „Teacher supports“ (Teil 1, PDF S. 75–76) enthält Key concepts und Notes; daraus stammt der Inhalt.
- [Sicher] Oxford Unit 1 Topic 1 (S. 3) ist eine ähnliche Übung. Die Lösungsseite S. 144 nennt nur Zahlen, keine Notiz für Lehrkräfte. Das Oxford-Lehrerbuch liegt nicht im Repo.

**Werkzeug** (nur `G3-NUM-READ`, Wege Material und Tafel; Umsetzung in `auswahl12.mjs`):
- Die Schritte sind nummeriert: ① Legen bzw. Eintragen, ② Zahl schreiben, ③ Prüfen.
- Material: je Spalte nur noch „+ 1 Hunderter/Zehner/Einer“ und die Anzahl groß. „1 wegnehmen“ erscheint erst ab 1, „10 bündeln“ erst ab 10; „entbündeln“ gibt es hier nicht, weil Lesen keinen Tausch braucht.
- Tafel: drei große Ziffernfelder.
- Modell, Prüfregeln und Rückmeldungen sind unverändert.

Geprüft [Sicher], Chromium, 1180 und 390 px, DE und EN:
- 6 Hunderter und 7 Einer gelegt, Antwort 67 ergibt „Vergleiche jede Stelle deiner Zahl mit dem Zahlwort.“, Antwort 607 ergibt „passen zusammen“. „Schritt zurück“ nimmt einen Einer weg.
- Tafel 6 | 0 | 7 mit 607 ergibt „passen zusammen“.
- Beispiel 2 setzt 805 ein; Englisch umschaltbar.
- Kein Überlauf, 0 Meldungen.
- Regression an 9 Arten × 2 Beispielen sowie an den drei Studios ohne Befund.

## Nachtrag 20.12.: vierter Weg „Als Plusaufgabe“ und Wege-Hinweis

Auf Peters Wunsch, nach Abgleich mit Ontario B1.1 (Teil 1, PDF S. 74–76) und Oxford U1 T1 (S. 2–3 / PDF S. 5–6) ([Plusaufgabe, 1180](belege/claude-lernlabor2-gestaltung/muster-zahlen-lesen-plusaufgabe-1180.png) · [390](belege/claude-lernlabor2-gestaltung/muster-zahlen-lesen-plusaufgabe-390.png)):
- **Beschriftung** über den Wegen: „So könntest du arbeiten:“ (EN „You could work like this:“) statt „So kannst du arbeiten:“. Das gilt für alle Aufgabenarten und macht deutlich: Das Kind wählt einen Weg.
- **Vierter Weg bei `G3-NUM-READ`: „Als Plusaufgabe“** (erweiterte Form, Ontario nennt sie ausdrücklich). ① Hunderter + Zehner + Einer als Werte eintragen, ② Zahl schreiben, ③ Prüfen. Das ist ein zweiter Denkweg: Teile addieren statt Stellen füllen. Nur in `auswahl12.mjs` (Route wie `clock-drag` per Adapter ergänzt); die Artdaten bleiben unverändert.
  - Rückmeldungen: Ziffer statt Wert (6 statt 600) ergibt „Wie viel sind 6 Hunderter? …“; fehlender Teil ergibt „Ergänze den Teil für die …“; aneinandergehängt (6007) ergibt „Du hast die Teile aneinandergehängt. Rechne sie zusammen: 600 + 7.“; der Zehner-Teil darf leer bleiben.
- **Auftrag** nennt alle drei prüfbaren Wege.
- **„Kurz für Erwachsene“**: neuer Abschnitt „Wege“ (ein Weg genügt; zwei Denkwege; Papierweg prüft ein Erwachsener), Zeile zur Plusaufgabe, Lösung als 607 = 600 + 0 + 7, „Worauf achten“ um das Aneinanderhängen ergänzt. Die Quellenzeilen sind präzisiert: Ontario ohne Rangfolge der Darstellungen; Oxford übt erst Umbenennen, dann Zahl → Wort, Tafel und Material.

Geprüft [Sicher], Chromium, 1180 und 390 px:
- Leer, 6 _ 7, 600 _ _, 600 _ 7 ohne Zahl, 6007, 67, 600 + 0 + 7 = 607 und 600 + _ + 7 = 607 ergeben jeweils die oben genannte Rückmeldung bzw. „passen zusammen“.
- „Wege vergleichen“ zeigt alle vier Wege; Beispiel 2 setzt 800 + 0 + 5 ein; Englisch umschaltbar; kein Überlauf, 0 Meldungen.
- Die drei Studios und die Regression an allen verfügbaren Katalogeinträgen sind im PR-Text mit Ergebnis vermerkt.

Nicht geprüft: iPad, Finger, Safari/WKWebView, Testerin. Atlas' Prüfskripte kennen den vierten Weg nicht.

## Nachtrag 22.12.: Bildschirm bleibt beim Tippen und Eintragen stehen

Peters Hinweis: Beim Drücken von Knöpfen und beim Eintragen von Werten soll die Ansicht nicht unnötig verrutschen.

**Befund vorher** [Sicher], gemessen in Chromium mit abgeschaltetem Scroll-Anchoring (Safari/WKWebView hat keins):
- Der Mock zeichnet nach jeder Aktion die Seite neu. Wächst dabei Inhalt oberhalb des Knopfs, rutscht der Knopf unter dem Finger weg.
- Gemessen: + 1 Hunderter 60 px, Münzknöpfe 42 px, Bündeln/Entbündeln 60–84 px, Rechenschritt anfügen 67 px, Venn „Hier ablegen“ 52 px.

**Änderung**
- `runtime.mjs`: Vor dem Neuzeichnen merkt sich die Hülle, wo der bediente Knopf oder das Eingabefeld im Bild stand. Danach scrollt sie so, dass er wieder genau dort steht. Fehlt der Knopf danach, dient der Kopf des Wegs als Bezug. Geht der Fokus verloren, bekommt ihn der Knopf zurück. Gilt für alle Aufgabenarten.
- `oberflaeche.css`: Scroll-Anchoring abgeschaltet, damit Chromium und Safari gleich reagieren.
- „Zahlen lesen“, Materialweg: Knöpfe stehen jetzt über den Teilen, die Teile wachsen nach unten. „1 wegnehmen“ und „10 bündeln“ haben einen festen, unsichtbaren Platz, auch wenn sie noch nicht gebraucht werden.
- Bewusst unverändert: „Zeig mir, wie“, „Auf Papier“, Lösung und Beispiel springen weiterhin zum neu geöffneten Bereich.

**Geprüft** [Sicher], 10 Arten in allen Wegen, 239 Bedienschritte je Breite, 1180 und 390 px:
- Der bediente Knopf bzw. das Feld bleibt in allen Fällen auf ±1 px an seiner Stelle.
- Einzige Ausnahme bei 390 px: „Diesen Weg neu beginnen“ am Seitenende, wenn die Seite kürzer wird. Dann muss der Browser nachrücken.
- Regression über alle 575 Fälle bei 1180 px, Kernarten bei 390 px und die drei Studios: unverändert.

Nicht geprüft: iPad mit Finger, Safari. Der Test schaltet nur das Scroll-Anchoring ab und ersetzt kein Gerät.

## Nachtrag 22.12.: „Zahlen lesen“ startet ohne vorausgewählten Weg

Peters Entscheidung. Bisher war „Mit Stellenwertmaterial“ vorausgewählt, nur weil es in den Daten an erster Stelle steht. Das wirkte wie eine Empfehlung, die keine Quelle gibt. Ontario verlangt in den Mathematical Processes ausdrücklich, dass die Lernenden Darstellungen und Werkzeuge selbst auswählen („representing“, „selecting tools and strategies“, Teil 1, PDF S. 65–66) ([Bild, 1180](belege/claude-lernlabor2-gestaltung/muster-zahlen-lesen-ohne-vorauswahl-1180.png)).
- Kein Wegknopf ist gedrückt. Statt des Werkzeugs steht ein gestrichelter Hinweis: „Wähle oben einen Weg. Dann erscheint hier dein Werkzeug.“
- Hilfe, „Wege vergleichen“ und „Für Erwachsene“ funktionieren auch ohne gewählten Weg.
- Nur `G3-NUM-READ` (Kennzeichen `chooseRoute` im Adapter `auswahl12.mjs`); die Hülle (`runtime.mjs`) kann den Zustand „kein Weg“ jetzt für jede Art darstellen. Alle anderen Arten behalten ihre Vorauswahl.

Geprüft [Sicher], Chromium 1180 und 390 px: Start ohne Weg; Hilfe öffnet; Vergleich zeigt alle vier Wege und schließt wieder; Tafel wählen zeigt das Werkzeug; Beispiel 2 startet wieder ohne Weg; Englisch; Nachweis-Export mit leerem Weg; Wechsel zu anderer Art und zurück. Regression über 575 Fälle, Lage-Messung und Studios unverändert.

## Nachtrag 22.12.: gelbe Box „Zahlen lesen“ nach dem Leitfaden korrigiert

Umsetzung von Abschnitt 8, Punkte 1–3 des [Leitfadens „Wege“](../konzept/lernlabor2-wege-leitfaden.md). Nur Text in `lehrkraft-hinweise.mjs`, deutsch und englisch; Bedienung und Wege unverändert.

- **Wege:** Nach der Wahl schreibt das Kind die Zahl in Ziffern; auf Wunsch zeigt es sie auf einem zweiten Weg (Ontario S. 77). Die Plusaufgabe ist als schwierigster Weg gekennzeichnet, bei Oxford erst zuletzt (S. 5).
- **Ontario-Quelle:** Seitenangabe richtiggestellt auf S. 74–77 (Teil 1, PDF S. 75–78). Das Beispiel, die Zahl auf andere Art erneut darzustellen, ist ergänzt.
- **Oxford-Quelle:** Die Stufen des Buchs sind genannt (Umbenennen, dann Wort/Tafel/Material, zuletzt Plusaufgabe), Seiten S. 2–5 (PDF S. 5–8). Der Lösungsteil S. 144 nennt Zahlen und bei der schwersten Stufe die erweiterte Form; vorher stand „nur Zahlen“.
- **Geprüft** (Chromium offline, 1180 und 390 px): Box-Text DE/EN vollständig ausgelesen, kein Überlauf, keine Konsolenfehler. Start ohne Vorauswahl unverändert. iPad, Touch und Testerin: nicht geprüft.

## Nachtrag 22.12.: „Zahlen lesen“ – Papier ist kein eigener Weg mehr

Umsetzung von Abschnitt 8, Punkt 4 des [Leitfadens „Wege“](../konzept/lernlabor2-wege-leitfaden.md): Papier ist der Ort der Tätigkeit, kein eigener Denkweg (Ontario S. 247: Kopfrechnen mit oder ohne Papier).

- **Wegauswahl:** Nur noch Material, Tafel und Plusaufgabe. „Auf Papier“ ist keine vierte Wahl mehr.
- **Unter jedem Weg** steht ein Satz, wie das Kind diesen Weg auf Papier geht, und der Knopf „Auf Papier / mit echtem Material“. Er öffnet den bekannten Papierbereich mit Notiz, Häkchen und Download. Dessen Schritte passen jetzt zum gewählten Weg (Material: drei Spalten zeichnen; Tafel: H, Z, E; Plusaufgabe: Teile mit ganzem Wert aufschreiben).
- **Werkzeugleiste:** Der allgemeine Papierknopf entfällt bei dieser Art, damit es ihn nicht doppelt gibt.
- **Erwachsenen-Box:** Papier steht als eigene Zeile „zu jedem Weg“; der Wege-Text sagt, was die App prüft und was ein Erwachsener.
- **Technik:** Neue Kennzeichnung `paperInWays` nur bei `G3-NUM-READ`. Der Papiertext bekommt jetzt den gewählten Weg mitgegeben (`runtime.mjs`, `dispatcher.mjs`, `r2-teil-b.mjs` reichen ihn nur durch). Alle anderen Arten sind unverändert.
- **Geprüft** (Chromium offline):
  - „Zahlen lesen“ bei 1180 und 390 px: drei Wege, je ein Papierhinweis, auch im Vergleich; Papierbereich passend zum Weg; nach dem Schließen Fokus zurück auf den Knopf, Lage ±0 px; Notiz und Häkchen im Export; deutsch und englisch; kein Überlauf, keine Konsolenfehler.
  - Regression 575 Fälle bei 1180 px: unverändert, nur die bekannten Prüfskript- und Uhr-SVG-Meldungen.
  - Lage beim Bedienen: 236 Schritte je Breite, unverändert bis auf den bekannten Neubeginn am Seitenende bei 390 px (jetzt 42 px).
  - Atlas' Modellprüfung `auswahl12-modell-pruefen.mjs`: PASS; 68 statt 70 Leerfälle, weil die zwei Papierwege von „Zahlen lesen“ entfallen.
- **Nicht geprüft:** iPad, Touch, Testerin, Atlas' Browserskripte. Skripte, die bei `G3-NUM-READ` den Knopf `#route-switch-paper` suchen, finden ihn nicht mehr.

## Nachtrag 22.12.: Papier unter jedem Weg – alle Arten

Auf Peters Wunsch gilt der Umbau von „Zahlen lesen“ jetzt für alle Arten.

- **Regel:** Hat eine Art „Auf Papier“ als Weg, fällt dieser Weg aus der Wegauswahl. Unter jedem verbleibenden Weg steht „Auf Papier: Diesen Weg kannst du auch auf Papier oder mit echtem Material gehen.“ und der Knopf zum Papierbereich. Der Papierbereich (Auftrag, Material und Schritte, Notiz, Häkchen, Download) ist unverändert.
- **Umfang:** 95 Arten (gezählt im Labor). Die Arten aus dem BQ-Bestand sind ausgenommen.
- **Ausnahmen, Papier bleibt eigener Weg** (5 Arten): `G3-MEASURE-LENGTH-ESTIMATE`, `G3-MEASURE-CAPACITY`, `G3-MEASURE-MASS-BALANCE`, `G3-TIME-TIMER`, `G3-GEO-NET`. Dort ist der Papierweg eine echte Tätigkeit mit eigenen Feldern (Messwert und Einheit eintragen, Netz falten). Der Papierbereich hat diese Felder nicht; sie würden sonst verloren gehen.
- **Nur noch ein Weg** bleibt bei 12 Arten: `G3-MEASURE-AREA-TILE`, `G3-MEASURE-UNIT-INVARIANCE`, `G3-GEO-COMPOSE-2D`, `G3-GEO-STRUCTURE`, `G3-GEO-CONGRUENCE`, `G3-GEO-ANGLE`, `G3-GEO-ANGLE-MATCH`, `G3-GEO-SYMMETRY`, `G3-GEO-TRANSFORM-READ`, `G3-GEO-MAP-READ`, `G3-GEO-MAP-CREATE`, `G3-NUM-USES`. Das ist nach dem Leitfaden richtig (Papier ist kein Denkweg), zeigt aber, dass diese Arten nur einen Darstellungsweg haben.
- **Hinweistext:** Nur „Zahlen lesen“ hat je Weg einen eigenen Papiersatz. Alle anderen Arten haben den allgemeinen Satz; die genauen Schritte stehen im Papierbereich, wie bisher je Aufgabe.
- **Technik:** Umbau zentral in `dispatcher.mjs` (`paperIntoWays`, Kennzeichnung `paperInWays`), Hinweis in `runtime.mjs` (`wayWithPaper`), zwei Texte in `texte-shell.mjs`. Die Familienmodule und ihre Papierwege bleiben unangetastet. Neu: Wird der Papierbereich nach einem Wegwechsel geschlossen, kehrt der Fokus zum Papierknopf des aktuellen Wegs zurück statt an den Seitenanfang (`paperReturn`).
- **Geprüft** (Chromium offline):
  - Alle 309 wählbaren Arten bei 1180 px: keine Art hat noch „paper“ in der Wegauswahl außer den 5 Ausnahmen; jede umgebaute Art mit gewähltem Weg zeigt den Hinweis.
  - Stichprobe `G3-OPS-COMPENSATE`, `G3-GEO-SYMMETRY`, `G3-NUM-ROUND`, `G3-MEASURE-CAPACITY` bei 1180 und 390 px: Papierbereich öffnet und schließt, Knopf bleibt an seiner Stelle (±0 px), Fokus zurück auf dem Knopf; kein Überlauf, keine Konsolenfehler.
  - Regression 575 Fälle bei 1180 px: unverändert.
  - Lage beim Bedienen: 221 Schritte je Breite (vorher 236, weil die Papierwege nicht mehr als Weg angeklickt werden). Neu auffällig nur ein Fall: Papierbereich in Weg A öffnen, auf Weg B wechseln, dort schließen. Die Seite wird dann kürzer, der Browser rückt bis zu 146 px nach; der Fokus bleibt auf dem Papierknopf. Das ist physikalisch nicht vermeidbar.
  - Atlas' Modellprüfungen `R2A-modell`, `R2B-modell`, `auswahl12-modell`: Ausgabe vorher und nachher gleich (sie prüfen die Familienmodule, nicht den Umbau).
- **Nicht geprüft:** Atlas' Browserskripte. Sie verlangen feste Pfade seines Rechners (Playwright, `/usr/bin/chromium`) und ein Git-Verzeichnis; nach drei Anläufen in einer Kopie habe ich abgebrochen. Skripte, die `#route-switch-paper` oder einen Papierweg im Export erwarten, schlagen voraussichtlich fehl. iPad, Touch, Testerin ebenfalls nicht geprüft.

## Nachtrag 23.12.: Wege-Entscheidungen eingebaut

Peter hat am 23.12. alle Vorschläge aus den [Entscheidungen je Aufgabenart](../konzept/lernlabor2-wege-entscheidungen.md) freigegeben und den Einbau ins Labor gewünscht. BQ selbst ist unverändert.

**Eingebaut**

- **Auf einen Weg zusammengelegt (8):** Gerade und ungerade, Paarregeln, Über den Zehner (mit echtem Zehnerfeld als Hilfe zum Ein- und Ausblenden), Ganze und Reste verteilen, Zahlenmaschine, Code schrittweise lesen, Datenfrage planen, Chancenmodell gestalten.
- **Wege ausgetauscht oder umgestellt (6):** Rechenwege vergleichen (erst bis zum Hunderter / nach Stellen), Gleichzeitig oder nacheinander (Gemeinsamer Takt zuerst, Takttabelle weg), Waagenskala (gerade Skala zuerst), Uhr stellen (ziehen / eintragen), Balken- und Bilddiagramm (Stapel als Einstieg ohne Beschriftungsfelder, danach das Diagramm).
- **Im Weg geändert (4):** Ausgleichen (vorgerechnetes Beispiel und Verweis auf „Zerlegen“), Mengen vergleichen (zwei maßstäbliche Balken), Stundenzeiger deuten und Zeigeruhr ablesen (auch beim Nachstellen die Uhrzeit eintragen).
- **17 neutrale Aufgabentexte**, je zwei Beispiele, deutsch und englisch. „Schriftlich addieren“, Beispiel 2, nannte bisher als einziges die Stellenwerttafel; jetzt gleicher Wortlaut wie Beispiel 1.
- **Kleine Korrekturen:** neutraler Balken bei drei Aufgaben, Wegname „Mit Gruppen und Rest rechnen“, Zahlen ordnen durch Antippen (7 statt 13 Felder), Eckpunkt-Knöpfe A1–G7 passend zum Raster.
- **Zeile über den Wegknöpfen** nach Regel (`wege-regeln.mjs`): Folge „Fang links an …“, Vergleichen „Probiere beide Wege …“, Schritte „Erst …, dann …“. Sonst weiter „So könntest du arbeiten:“. Kein Weg ist gesperrt.

**Beim Ansehen der Bilder zusätzlich geändert**

- Über den Zehner: Zahlenstrahl zeigt nur noch die Zehner rund um die Aufgabe statt 0–200; die Zahlen lagen sonst übereinander.
- Karten und Stapel: Knöpfe stehen über den Würfeln, weil sie beim Legen sonst um bis zu 37 px wegrutschten.

**Abweichungen von den Entscheidungen**

- „Ausgleichen“ und „Rechenwege vergleichen“ sollten erst kommen, wenn das Kind die Bausteine kann. Das Labor merkt sich keinen Lernstand; statt einer Sperre gibt es bei „Ausgleichen“ Beispiel und Verweis, bei „Rechenwege vergleichen“ je Weg einen Satz zur Anleitung.
- Aufgaben mit der Regel „wählen“ starten weiter mit dem ersten Weg. Ohne Vorauswahl startet nur „Zahlen lesen“.

**Geprüft** (Chromium offline, lokal, kein CI-Lauf; Skripte liegen nicht im Repo)

- 40 geänderte Arten, jeder Weg außer den drei unten genannten, beide Beispiele, zusammen 140 Fälle: richtig bearbeitet → angenommen, ein gezielter Fehler → „noch einmal prüfen“, leer → nicht angenommen. Je einmal bei 1280, 820 und 390 px deutsch und bei 1280 px englisch: 0 durchgefallen, 0 Seitenfehler, kein Seitwärtsrollen.
- Lage beim Bedienen: höchstens 17 px Versatz (Chancenmodell gestalten, 390 px) und 9 px (Daten in Striche und Anzahlen, 820 px), sonst 0.
- Alle 129 Arten, jeder Weg mit Hinweis, Beispiel, Lösung und Vergleich: 2628 Ansichten bei 390 und 820 px deutsch und 390 px englisch, keine Seitenfehler, keine fehlenden Texte.
- Vorher/Nachher aller 129 Arten: 75 Arten haben gleiche Wege, Wegnamen, Aufgabentexte und gleich langen Kartentext; bei 54 hat sich etwas geändert, davon bei einem Teil nur die Zeile über den Wegknöpfen.
- Atlas' vier Modellprüfungen (`R2A-modell`, `R2B-modell`, `auswahl12-modell`, `gemeinsam-karten-modell`): Exit 0.

**Nicht geprüft**

- Richtig/falsch im Weg „Zwei Befehlsstreifen bauen“ und in den Wegen, die unverändert blieben (Zahlkarten bei „Zahlen ordnen“, Papierweg der Waage).
- iPad, Touch, Kind, Testerin. Atlas' Browserskripte (Pfade seines Rechners). Skripte, die entfallene Wege anklicken, schlagen voraussichtlich fehl.

## Nachtrag 24.12.: Seitenfenster „Übersicht“ mit Zuordnung zu den Quests

Peter hat am 24.12. eine einblendbare Zuordnungsliste gewünscht, weil die Begriffe und die Zuordnung durcheinandergehen. Das Lernlabor ist die Vorstufe: Hier wird ausgewählt, was in BQ 2.0 kommt. BQ selbst ist unverändert.

**Eingebaut** (`zuordnung.mjs`, Knopf „Übersicht“ oben)

- **„Du bist hier“:** Fach, Quest, Bereich, Thema, Aufgabenart, Beispiel und Weg der offenen Aufgabe, je mit einem Satz Erklärung. Läuft beim Wechseln mit.
- **„Alle Zuordnungen“:** alle 53 Themen mit 129 Aufgabenarten und ihren Wegen, geordnet nach Quest oder nach Bereich. Antippen öffnet die Aufgabenart.
- Ab 1040 px Breite steht das Fenster neben der Aufgabe, darunter liegt es darüber und schließt nach der Auswahl.
- Angepasste Wörter: „Bereich / Quest“ heißt in der Auswahl jetzt „Thema“, „Aufgabe 1 von 5“ heißt „Aufgabenart 1 von 5“.

**Zuordnung (Vorschlag, noch nicht von Peter entschieden)**

- 30 Themen passen zu 12 vorhandenen Quests, 22 Themen brauchen eine von sieben neuen Quests (Add & Subtract, Money, Patterns & Equations, Shapes & Solids, Maps & Moves, Coding, Chance), „Modellieren“ ist offen.
- Bei 21 Themen steht eine zweite denkbare Quest dabei („Ginge auch“).
- Grundlage: Namen und Beschreibungen der BQ-Quests sowie die schon geprüften Verweise zwischen BQ-Gruppen und Aufgabenarten. „ähnlich in Big Quest“ kommt nur aus diesen Verweisen.
- Units & Measuring und Bar Graphs & Worksheets stehen in BQ unter Science, die Labor-Themen darin unter Maths.

**Geprüft** (Chromium offline, lokal, kein CI-Lauf; Skripte nicht im Repo): Fenster bei 1280, 1080, 820 und 390 px, deutsch und englisch; alle 129 Aufgabenarten daraus geöffnet (1280 px deutsch, 390 px englisch), sonst Stichprobe; kein Seitwärtsrollen, Aufgabe wird neben dem Fenster nicht verdeckt. Dazu erneut die 140 Fälle je Durchlauf und alle 129 Arten mit Hilfen: 0 durchgefallen. Nicht geprüft: iPad, Touch, Kind, Atlas' Browserskripte.

### Auswahl für BQ 2.0 im Seitenfenster

Peter hat den Einbau am 24.12. gewünscht (`bq20-auswahl.mjs`, Anzeige in `zuordnung.mjs`).

- Oben im Fenster: „Kommt … in Big Quest 2.0?“ mit Ja, Später, Nein. Bei Ja und Später lassen sich einzelne Wege abwählen; ein Weg muss bleiben. Noch einmal tippen löscht die Antwort.
- „Nächste offene Aufgabenart“, Fortschritt (n von 129), je Thema eine Antwort für alle noch offenen. Schon gegebene Antworten bleiben dabei stehen.
- Speicherort: auf der privaten Seite deren Datenbank, in der HTML-Datei der Browser des Geräts. Klappt beides nicht, steht es da. „Auswahl kopieren“ gibt eine Textliste.
- Nichts gilt ohne Peters Bestätigung (Vorschläge siehe unten). Die Auswahl steuert nichts: Sie blendet im Labor nichts aus und ändert BQ nicht.
- Die Zuordnung Thema → Quest lässt sich im Fenster noch nicht ändern.

**Geprüft** (Chromium offline, lokal): alle 129 nacheinander beantwortet, neu geladen, Wege abgewählt, kopiert; mit nachgebauter Datenbank: gesperrt bis zum Laden, kein Schreiben beim Laden, Änderung von einem anderen Gerät, Ausfall und erneutes Speichern, sehr langsames Laden. 1280, 1080, 820, 390 px. Dazu erneut 140 Fälle je Durchlauf und die vier Modellprüfungen ohne Fehler.

### Vorschläge für alle 129 Aufgabenarten

Von Peter am 24.12. gewünscht (`bq20-vorschlag.mjs`). Es sind Vorschläge von Claude-BQ, keine Entscheidungen. Entschieden hat Peter bisher nur die sechs offenen Aufgaben und die sechs mit echtem Material. „Nein“ schlägt die Liste nirgends mehr vor. Offen ist, wie BQ mit diesen zwölf umgeht.

| Vorschlag | Anzahl | Grund |
|---|---|---|
| Ja | 73 | Grundlage für die 3. Klasse (Einschätzung) |
| Später | 36 | baut auf einer anderen Aufgabenart auf, die zuerst kommt |
| Später | 5 | nur in Ontario, eigene neue Quest nötig (Coding) |
| Später | 3 | nur in einer der beiden Quellen, für den Einstieg nicht nötig |
| Später | 6 | offene Aufgabe, nur ein Mensch kann sie beurteilen (Peters Entscheidung vom 24.12., vorher Nein) |
| Später | 6 | am Bildschirm nur als Modell, gehört mit echtem Material gemacht (Peters Entscheidung vom 24.12., vorher Nein) |

- Vorschläge erscheinen gestrichelt mit Grund und werden erst nach dem Bestätigen gespeichert, einzeln, je Thema oder alle übrigen auf einmal mit Rückfrage. Eigene Antworten bleiben stehen.
- Die Liste lässt sich zusätzlich nach Antwort ordnen.
- Wege: überall sind alle angehakt, weil für die Wege bereits die Entscheidungen in `lernlabor2-wege-entscheidungen.md` gelten.
- Die Einteilung stützt sich auf Quellenangaben, Prüfbarkeit und Aufbau der Aufgabenarten. Sie ist nicht mit einem Kind oder einer Lehrkraft erprobt.
- Die Kopfzeile zeigt statt „Mock · R3“ jetzt das Datum des Stands.

**Geprüft** (Chromium offline, lokal, Build 3.802.538 Byte): Auswahl und Seitenfenster ohne Fehler, 4 × 140 Fälle ohne Fehler, 3 × 2628 Ansichten ohne Seitenfehler, vier Modellprüfungen ohne Fehler. Kein CI-Lauf, kein iPad, kein Kindtest.

### Zahlen bis 9999

Peter hat am 25.12. vierstellige Zahlen entschieden (vorher „Dreistellig reicht“). Beispiel 1 bleibt dreistellig, Beispiel 2 ist vierstellig:

| Aufgabenart | Beispiel 2 |
|---|---|
| Zahlen lesen | 2305 |
| Zahlen umbenennen | 3124, ein Tausender wird zu zehn Hundertern |
| Ziffer und Stellenwert | die beiden 3 in 3032 |
| Zahlen ordnen | 3725, 3752, 3705; Bezug 3800 |
| Stellenweise verändern | 4583 → 4083 |
| In Schritten zählen | 3250 bis 4050 in 200er-Schritten |
| Runden | 1627 auf Hunderter und Tausender |

- „Zahlen mit Bedingungen“ und „Gerade und ungerade“ hatten schon vierstellige Zahlen.
- Alle Wege haben jetzt eine Tausenderstelle: Material mit Tausenderwürfel, Tafel, Plusaufgabe, Ziffernkarten, Zahlenstrahl. Hinweise, Papierauftrag, Lösung und Erwachsenenhinweis sind angepasst, deutsch und englisch.
- „Zeig mir ein Beispiel“ zeigt eine Zahl mit gleich vielen Stellen wie die eigene Aufgabe.
- Nebenbei behoben: überlappende Beschriftungen am Zahlenstrahl beim Runden und Ordnen.
- `auswahl12-pruefen.mjs` erwartete dreistellige Zahlen und ist angepasst: Das andere Beispiel muss gleich viele Stellen haben. Das Skript selbst lief hier nicht.
- Der Weg „Bündel vergleichen“ braucht für 1627 zusammen 36 Tipper (Beispiel 1: 80).

**Geprüft** (Chromium offline, lokal, Build 3.811.715 Byte): sieben Aufgabenarten auf allen 15 Wegen, beide Beispiele, richtig und falsch, bei 390 und 820 px deutsch sowie 390 und 1280 px englisch: 4 × 30 Fälle ohne Fehler. Dazu erneut 4 × 140 Fälle, 3 × 2628 Ansichten, Auswahl, Seitenfenster und vier Modellprüfungen ohne Fehler. Kein CI-Lauf, kein iPad, kein Kindtest.
