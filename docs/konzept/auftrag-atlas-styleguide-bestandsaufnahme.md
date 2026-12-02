# Auftrag an Atlas 2: Styleguide, Teil 1 · Bestandsaufnahme

**Status: von Peter am 02.12.2026 zur Umsetzung freigegeben.**

Zweck: Fahrplan, Paket S „Styleguide und Gestaltung“, Teil (1). Die Bestandsaufnahme ist die Grundlage, auf der Peter und Claude jeden Baustein festlegen und dem Klickdummy zuordnen (Teil 2). Danach baut Atlas die Bausteine zentral und stellt alle Seiten um (Teil 3, eigener Auftrag). **Dieser Auftrag ist nur ein Dokument: keine Änderung am Code.**

Grundlagen: Stand `main` beim Start (0.162.0-beta oder neuer; Commit im Dokument nennen), Klickdummy „Elternbereich Entwurf“ **Version 197**, Seiten 1–15 (Peter stellt ihn bereit), Bildvergleich von Atlas 1 `docs/styleguide/vorlagenabgleich-0162.md` (sobald im Repo), `docs/konzept/fahrplan.md` (Paket S), `docs/konzept/textleitlinie.md`.

## Grundregeln

1. **Nur neue Dateien unter `docs/styleguide/`.** Keine Änderung an `index.html`, `src/`, `tests/`, `ios/`, Version, Release-Hinweis, Backlog oder Handbuch-Notizen.
2. **Parallel zu Atlas 1:** Atlas 1 setzt gleichzeitig Paket 3, Schritt 3 um und ändert dabei `index.html`. Du nimmst den Stand von `main` beim Start auf, nennst den Commit und führst am Ende auf, welche Seiten Schritt 3 noch ändert (⚙️, Familie, Profil und Schule, Freigabe, Sicherung, „Quests freigeben“).
3. **Erfassen, nicht entscheiden.** Wo du eine Empfehlung hast, steht sie in einer eigenen Spalte „Vorschlag“. Festgelegt wird in Teil 2.
4. **Bildschirmfotos nur mit Testkind** und Platzhaltern: keine echten Namen, Evaluationstexte, Startcodes oder Passwörter. Breite Desktop 1280 px und Handy 390 px, Ausschnitte statt ganzer Seiten, wo es reicht; Dateien komprimiert unter `docs/styleguide/bilder/`.
5. Bei Unklarheiten nicht raten, sondern nachfragen.

## A · Grundwerte

Für Eltern- und Kinderbereich getrennt, je mit Wert, Fundstelle (Datei und Zeile oder CSS-Klasse), Zahl der Stellen und ob als CSS-Variable angelegt; daneben der Wert im Klickdummy, soweit vorhanden:

1. Farben (Text, Hintergrund, Flächen, Rahmen, Akzent, Erfolg, Warnung, Fehler; Fächerfarben).
2. Schriften: Familien, Größen, Gewichte, Zeilenhöhen.
3. Abstände, Rundungen, Schatten, Rahmenstärken.
4. Breiten und Umbrüche (ab welcher Breite sich das Layout ändert).
5. Hell- und Dunkelmodus: was es heute gibt.

## B · Bausteine

Je Baustein eine Tabelle mit **Ist** (Bildschirmfoto-Ausschnitt, Fundstelle, Varianten, Zustände normal / gedrückt / deaktiviert / Fokus, Zahl der Stellen) · **Soll** (Seite und Ausschnitt im Klickdummy) · **Abweichung** in einem Satz · **Vorschlag**:

Knopf (Haupt, Neben, Gefahr, Textlink, Symbolknopf) · Schalter (ein / teils / aus) · Häkchen · Auswahl in Segmenten (z. B. Sprache) · Eingabefeld · Schild (🌱 🍃 🍎 🆕 🎯) · Karte und Kachel · Kopfzeile Elternbereich · Kopfzeile Kind · Navigation · Hinweisleiste und Meldung (Info, BQ-Nummern) · Rückfrage und Dialog · Aufklapper · Listenzeile mit Schalter · Fortschrittsanzeige · leerer Zustand · Warteseite.

Bausteine, die es nur im Kinderbereich gibt, nur auflisten.

## C · Doppelungen und Ausreißer

Gleiche Aufgabe, verschiedene Gestaltung (z. B. mehrere Knopfarten für dieselbe Rolle); Gestaltung direkt am Element statt über Klassen; feste Pixelwerte, die von den Grundwerten abweichen.

## D · Seitenübersicht

Tabelle: Seite der App ↔ Seite 1–15 des Klickdummys, je ein Bildpaar (App neben Klickdummy), dazu die Nummern der Befunde aus `vorlagenabgleich-0162.md`, die diese Seite betreffen.

## E · Barrierearmut heute

Kontrast der Text-Hintergrund-Paare (Ziel WCAG 2.2 AA: 4,5 : 1, große Schrift 3 : 1), Größe der Tippflächen (Ziel mindestens 44 × 44 pt), kleinste Schriftgröße. Nur messen und auflisten.

## F · Technik heute

Wie die Gestaltung heute im Code organisiert ist (Style-Blöcke, CSS-Variablen, erzeugtes HTML in Modulen). Dazu auf höchstens einer Seite eine Skizze, wie zentrale Bausteine und eine lebende Musterseite technisch aussehen könnten, als Grundlage für Teil 3.

## Abnahme

- `docs/styleguide/bestandsaufnahme.md` mit A–F und die Bilder unter `docs/styleguide/bilder/`; vorne eine Zusammenfassung auf einer Seite mit den zehn größten Abweichungen.
- Eigener Zweig, PR gegen `main`, nur Dateien unter `docs/styleguide/`. Keine Version, kein Release.
- Merge erst nach Durchsicht durch Claude und Peters Ja.
