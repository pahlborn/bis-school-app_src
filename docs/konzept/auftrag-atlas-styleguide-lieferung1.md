# Auftrag an Atlas 2: Big Quest Styleguide, Lieferung 1

**Status: von Peter am 02.12.2026 zur Umsetzung freigegeben.**

Zweck: Peter will die Gestaltung von Big Quest nicht in Tabellen festlegen, sondern sehen und ausprobieren (Peter 02.12.). Dafür entsteht eine eigene Seite **„Big Quest Styleguide“**: Jede Seite des Klickdummys steht neben ihrem Gegenstück im Big-Quest-Stil, alle Gegenstücke werden aus denselben zentralen Bausteinen gebaut, und ein einblendbares Bedienfeld verändert Grundwerte und Varianten live. Was Peter dort festhält, ist die Entscheidung für den Styleguide (Fahrplan, Paket S, Teil 2). Die Bausteine sind dieselben, die danach in die App kommen (Teil 3) – es wird nichts abgeschrieben.

Grundlagen: `docs/styleguide/bestandsaufnahme.md` und `docs/styleguide/bilder/` (eigene Bestandsaufnahme, gemergt mit PR #350), `docs/styleguide/vorlagenabgleich-0162.md` (Atlas 1), Klickdummy „Elternbereich Entwurf“ **Version 197** (Link bei Peter), `docs/konzept/fahrplan.md` (Paket S), `docs/konzept/textleitlinie.md`.

## Grundregeln

1. **Keine Änderung an der App:** `index.html`, `src/module/`, `tests/` der App, Version und Release bleiben unberührt; dort arbeitet gleichzeitig Atlas 1 (Paket 3, Schritt 3). Der Styleguide liegt in einem eigenen Ordner (Vorschlag `styleguide/`) und gehört nicht zur ausgelieferten App.
2. **Eine Quelle für die Gestaltung:** Grundwerte als CSS-Variablen und Bausteine als Klassen in **einer** Datei (Vorschlag `styleguide/bausteine.css`), die später unverändert in die App eingebunden werden kann. Die BQ-Seiten verwenden nur diese Bausteine; keine Gestaltung direkt am Element außer echten Laufzeitwerten (z. B. Breite eines Balkens).
3. **Ausgangswerte = Klickdummy.** Die Werte stehen in der Bestandsaufnahme (Spalte „Soll“); fehlende misst du im Klickdummy nach. Die heutige App ist nur die Vergleichsvoreinstellung.
4. **Tippflächen mindestens 44 × 44 pt**, auch wenn das sichtbare Element kleiner ist (z. B. Schalter 38 × 22 mit größerer Wirkfläche). Kontrast mindestens 4,5 : 1 für normalen Text (WCAG 2.2 AA). Wo der Klickdummy darunter liegt, hältst du den Mindestwert ein und vermerkst die Abweichung im PR.
5. **Nur Platzhalter:** [Name], [weiteres Kind], Testdaten; keine echten Namen, Evaluationstexte, Codes oder Passwörter. Das Repo ist öffentlich.
6. Texte der BQ-Seiten wie im Klickdummy (Deutsch); keine Kommentare oder Notizen für uns in den Seiten.
7. Bei Unklarheiten nicht raten, sondern nachfragen.

## A · Hauptseite „Big Quest Styleguide“

1. Kurze Einleitung in einem Satz, Liste der Unterseiten (in Lieferung 1 vorhanden: Seiten 1 und 4; übrige als „folgt“).
2. Link **„Klickdummy komplett“** (öffnet den Klickdummy; Adresse trägt Peter ein, im Repo steht ein Platzhalter) und Link **„Alle BQ-Seiten“** (eine Ansicht mit allen vorhandenen BQ-Seiten untereinander).
3. Link zum Bausteinkatalog.

## B · Unterseiten 1 und 4

Je Unterseite links die Seite des Klickdummys (Bild aus `docs/styleguide/bilder/soll-01.jpg` bzw. `soll-04.jpg`), rechts dieselbe Seite **im BQ-Stil, nachgebaut aus den Bausteinen**, mit demselben Inhalt und derselben Anordnung. Auf schmalen Bildschirmen untereinander, mit Umschalter „Klickdummy / BQ“.

- **Seite 1 · Übersicht:** Kopfzeile Elternbereich (ohne „Big Quest“ und Motto, G.4), Hinweisleisten, Fachzeilen, Coming up.
- **Seite 4 · Evaluations & Aufgabensteuerung:** Evaluations-Karte, Aufgabensteuerung mit Automatisch / Manuell (aktiver Modus sichtbar), Quests freigeben mit Schaltern ein / teils / aus.

Die BQ-Seiten sind zum Anschauen und Ausprobieren der Gestaltung: Aufklappen, Umschalten von Schaltern und Segmenten funktioniert; Daten und Abgleich nicht.

## C · Bausteinkatalog

Jeder Baustein aus Abschnitt B der Bestandsaufnahme in allen Zuständen (normal, gedrückt bzw. ausgewählt, deaktiviert, Tastaturfokus) und Varianten: Knopf (Haupt, Neben, Gefahr, Textlink, Symbolknopf) · Schalter (ein / teils / aus) · Häkchen · Segmente · Eingabefeld und Auswahl · Schild (🌱 🍃 🍎 🆕 🎯) · Karte · Kopfzeile Elternbereich · Navigation · Hinweisleiste (Info, Erfolg, Warnung, Fehler mit BQ-Nummer) · Rückfrage als eigene Fläche · Aufklapper · Listenzeile mit Schalter · Fortschritt · leerer Zustand · Warteseite. Je Baustein der Name, unter dem er in `bausteine.css` steht.

## D · Einblendbares Bedienfeld

Auf jeder Seite des Styleguides über einen Knopf ein- und ausblendbar; Änderungen wirken sofort auf alle Bausteine und Seiten.

1. **Voreinstellungen:** „Klickdummy“ (Ausgang) und „App heute“ (Werte aus der Bestandsaufnahme), jederzeit umschaltbar.
2. **Grundwerte als Regler oder Auswahl:** Akzentfarbe, Hintergrund, Rundung, Schatten (aus / dezent / kräftig), Rahmenstärke, Schrift für Überschriften und für Knöpfe (Nunito / Fredoka), Grundschriftgröße, Abstände (kompakt / normal / großzügig), Höhe der Knöpfe.
3. **Varianten je Baustein**, wo es echte Alternativen gibt, mindestens: Knopf flach / mit Schatten · Sprachwahl als zwei Flaggen / ein Knopf mit aktueller Flagge und DE/EN · Rückfrage als eigene Fläche / Browserfenster (nur angedeutet) · Fachzeilen als Liste / zwei Kacheln nebeneinander · Hinweisleiste als Leiste / als Karte.
4. **Ansicht:** Hell / Dunkel, Handy (390 px) / Desktop (1280 px).
5. **„Auswahl festhalten“:** zeigt alle aktuell gewählten Werte und Varianten als kurzen Text zum Kopieren (Peter gibt ihn an Claude weiter); „Zurücksetzen“ auf die Voreinstellung. Speichern im Browser nur als Bequemlichkeit, die Seite funktioniert auch ohne.
6. Bei jedem Kontrastpaar, das durch Peters Wahl unter 4,5 : 1 fällt, erscheint im Bedienfeld ein Hinweis.

## E · Zugang für Peter

Peter öffnet den Styleguide ohne Anmeldung im Browser, auch auf dem iPad. Schlage im PR den Weg vor (z. B. Datei lokal öffnen oder eigene Adresse neben der Testinstanz); veröffentlicht wird nur nach Peters Freigabe und nicht in die App für die Kinder.

## Nicht in dieser Lieferung

- Unterseiten 2, 3, 5–15: Lieferung 2, nachdem Peter mit Lieferung 1 gespielt hat.
- Umstellung der App auf die Bausteine: Teil 3, eigener Auftrag nach Paket 3, Schritt 3.
- Kinderbereich: nur gemeinsame Grundwerte, keine eigenen Seiten.

## Abnahme

- Hauptseite, Unterseiten 1 und 4, Bausteinkatalog, Bedienfeld wie oben; `bausteine.css` als einzige Quelle der Gestaltung.
- Bildschirmfotos im PR: Unterseiten 1 und 4 in beiden Voreinstellungen, Handy und Desktop, hell und dunkel; das Bedienfeld geöffnet.
- Einfache automatische Prüfung: Seiten laden ohne Fehler; Tippflächen der Bausteine mindestens 44 × 44 px; Kontrast der Voreinstellung „Klickdummy“ mindestens 4,5 : 1.
- Eigener Zweig, PR gegen `main`, nur Dateien im Styleguide-Ordner und unter `docs/styleguide/`. Merge erst nach Durchsicht durch Claude und Peters Ja.
