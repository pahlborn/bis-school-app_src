# Auftrag an Atlas 2: Big Quest Styleguide, Lieferung 4 · Vollständigkeit des Elternbereichs

**Status: von Peter am 05.12.2026 zur Umsetzung freigegeben.**

Zweck: Peter hat am 05.12.2026 festgelegt: **Der Styleguide enthält alle relevanten Inhalte der App. Was nicht im Styleguide steht, wird nicht gebaut.** Claude hat dafür den Elternbereich der App vollständig mit dem Styleguide abgeglichen. Lieferung 4 ergänzt alles, was fehlt, und passt an, was hinter Peters Entscheidungen zurückliegt. Danach stimmt Peter die geänderten Seiten nacheinander ab; erst dann gleicht Atlas 1 die App an.

Grundlagen:
- **`docs/konzept/inhaltsabgleich-styleguide.md`** (verbindliche Liste; jede Zeile hat eine Nummer).
- `docs/konzept/auftrag-atlas-styleguide-lieferung1.md` bis `…-lieferung3.md` (alle Grundregeln gelten weiter).
- `docs/konzept/auftrag-atlas-paket-s-teil3.md`, Abschnitt „Ergänzung 05.12.2026“ (H01–H04).
- `docs/konzept/textleitlinie.md`.

## Grundregeln dieser Lieferung

1. **Inhalt aus der App, Gestaltung aus dem Styleguide.** Texte, Felder, Knöpfe, Reihenfolge und Zustände kommen aus der heutigen App (Stand PR #387); die Gestaltung ausschließlich aus `bausteine.css`. Ausnahmen nur, wo der Inhaltsabgleich oder dieser Auftrag etwas anderes festlegt.
2. **Nichts erfinden.** Wo die App einen Platzhalter zeigt (z. B. „Wird ergänzt.“), zeigt der Styleguide denselben Platzhalter. Kein neuer Ablauf, keine neue Regel, kein neuer Text.
3. **Keine echten Daten.** Namen als [Name], [Name 2], [benutzername]; Daten und Zahlen synthetisch.
4. **Kein Klickdummy-Gegenstück** für neue Inhalte: Wo links kein Klickdummy-Bild steht, steht „Kein Gegenstück im Klickdummy (Inhaltsabgleich 05.12.)“.
5. **Rückverfolgbar.** Jede Ergänzung trägt im PR die Nummer aus dem Inhaltsabgleich (z. B. „6.1“). Keine Nummer bleibt ohne Ort.

## A · Ergänzen (alle Zeilen „aufnehmen“ im Inhaltsabgleich)

Jede Zeile „aufnehmen“ erscheint auf der genannten Seite als eigener Zustand oder geöffneter Bereich, mit allen in der Zeile genannten Inhalten. Zusätzlich:

1. **Neue Seite 17 „Das Konzept von Big Quest“** (Zeile 1.7): Kopfzeile wie Seite 16, darunter „‹ Zurück“. Alle Kapitel aus der App in derselben Reihenfolge, als ein-/ausklappbare Abschnitte; das erste offen. Erreichbar über „Mehr erfahren“ (Seite 3, die vier Themen springen zum passenden Kapitel) und „Leitgedanken lesen ›“ (Seite 16). Nicht mehr auf der Übersicht.
2. **Neue Seite 18 „Administration“** (Zeile G6): nur in der Ansicht „Admin“; im Menü „☰“ als Eintrag „🛠 Administration“ vor „Abmelden“. Inhalte wie in Zeile G6.
3. **Lehrkraft-Ansicht** (Zeile G5) auf den Seiten 1, 2 und 5: Zeile „Lehrkraft-Ansicht · nur lesend · Freigabe bis …“, Menü ohne ⚙, ohne Knöpfe zum Ändern; dazu Seite 1 ohne zugeordnetes Kind.
4. **Seitenübergreifende Zustände** (G1–G4, G7–G9) einmal im Bausteinkatalog und je einmal auf Seite 1 im Zusammenhang.
5. Seiten 17 und 18 auf der Hauptseite und in „Alle Seiten“ ergänzen; Routen `#seite-17`, `#seite-18`.

## B · Anpassen (alle Zeilen „anpassen“)

1. **3.2** Hilfe-Antwort „Wie kann ich mein Kind unterstützen?“ mit dem vollständigen Inhalt aus „🤝 So unterstützen Sie Ihr Kind“.
2. **4.4** Entscheidungen H01–H04: Quest-Karte auf Seite 2 zusätzlich im geschlossenen Zustand (beim Öffnen der Seite geschlossen); „Zu Automatisch wechseln“ auf den Seiten 4, 9 und 14 als `primary`; Texte zu geschlossenen Learning goals wörtlich nach H04.
3. **7.1** Seite 7, Einladung: „Einladung sichern“ und Rückfrage-Text nach der Ergänzung zu Teil 3 (03.12.); „Als E-Mail-Entwurf sichern“ entfällt.

## C · Nicht aufnehmen (alle Zeilen „entfällt“)

Diese Inhalte erscheinen im Styleguide nicht. Wo der Styleguide sie heute zeigt, werden sie entfernt.

## D · Hilfe-Themenkacheln als Links (S01 aus PR #387)

Die Themenkachel unter „Mehr erfahren“ (Seite 3) ist in der App ein echter Link. `bausteine.css` bekommt dafür ein Rezept für `a`-Elemente (Textfarbe, keine Unterstreichung, Fokusrahmen, Mindestgröße 44 × 44), gleich aussehend wie die heutige Knopf-Kachel. Im Katalog beide Formen zeigen.

## E · Bedienfeld

Neu nur: **Ansicht „Eltern / Lehrkraft / Admin“** (für A.2 und A.3) und **Zustand „Laden / Fehler“** (für G1). Voreinstellungen bleiben; „Klickdummy“ bleibt die Voreinstellung beim Öffnen. Die Ergänzungen gelten in allen Voreinstellungen.

## Nicht in dieser Lieferung

- Änderungen an der App (`index.html`, `src/module/`, App-Tests, Version, Release): später, Atlas 1, nach Peters Abstimmung.
- Kinderbereich (Seiten 12, 13, 15): keine Änderung.
- Neue Texte außer H04; Textdurchsicht bleibt Paket 5.

## Abnahme

- Jede Zeile „aufnehmen“ und „anpassen“ des Inhaltsabgleichs ist umgesetzt; im PR eine Tabelle **Nummer → Seite → Zustand/Bereich**. Jede Zeile „entfällt“ ist im Styleguide nicht (mehr) zu sehen.
- `bausteine.css` bleibt einzige Quelle der Gestaltung.
- Bildschirmfotos im PR: jede geänderte und jede neue Seite in „Auswahl Peter“, hell und dunkel, 390 und 1280; dazu jeder neue Zustand einmal (390, hell).
- Automatische Prüfung wie bisher: Seiten laden ohne Fehler, Tippflächen ≥ 44 × 44 px (Links im Fließtext ausgenommen, WCAG 2.5.8), Kontrast ≥ 4,5 : 1 in „Klickdummy“ und „Auswahl Peter“, hell und dunkel. Neu: Ansicht „Lehrkraft“ ohne ⚙ und ohne Knöpfe zum Ändern; Seite 18 nur in der Ansicht „Admin“.
- Ein PR, eigener Zweig gegen `main`, nur Dateien unter `styleguide/` und `docs/styleguide/`.
- **Reihenfolge beim Merge:** Erst prüft Claude in Peters Chat und meldet „geprüft, in Ordnung“. Eine Prüfung durch einen eigenen Prüfer von Atlas zählt dafür nicht. Danach gibt Peter das Merge-Ja. Claude stellt den Stand danach auf Peters private Seite.
- Bei Unklarheiten nicht raten, sondern nachfragen.
