# Auftrag an Atlas 2: Big Quest Styleguide, Lieferung 3

**Status: von Peter am 03.12.2026 zur Umsetzung freigegeben.**

Zweck: Peter hat den Styleguide am 03.12. durchgesehen und den Aufbau des Elternbereichs an mehreren Stellen neu entschieden. Lieferung 3 baut diese Entscheidungen in die Seiten des Styleguides ein. Danach hält Peter seine Auswahl endgültig fest, und die App wird umgestellt (Fahrplan, Paket S, Teil 3).

Grundlagen: dieser Auftrag, `docs/konzept/auftrag-atlas-styleguide-lieferung1.md` und `…-lieferung2.md` (alle Grundregeln gelten weiter), Backlog-Abschnitt „Peters Durchsicht des Styleguides (Peter 03.12.)“ mit dem Teil „Entschieden (Peter 03.12.)“, `docs/konzept/textleitlinie.md`.

**Vorrang:** Wo dieser Auftrag vom Klickdummy abweicht, gilt dieser Auftrag. Das Klickdummy-Bild links bleibt zum Vergleich stehen. Jede Abweichung, die aus diesem Auftrag folgt, wird im PR mit „entschieden 03.12.“ gekennzeichnet; jede andere Abweichung mit ihrem Grund.

## A · Kopfzeile im Elternbereich (alle Elternseiten: 1–11, 14 und die neue Seite 16)

1. **Links:** „Elternbereich · [Name] ▾“. Ein Tipp auf „[Name] ▾“ öffnet die Liste der Kinder ([Name], [Name 2]) zur Auswahl. Die Kindauswahl ist Teil des Titels, kein Menüpunkt.
2. **Rechts:** „Hilfe“ (sichtbar, führt zu Seite 3) und „☰“ (Menü).
3. **Menü „☰“**, Einträge in dieser Reihenfolge:
   1. Evaluations & Aufgabensteuerung (Seite 4)
   2. ⚙ Einstellungen (Seite 6)
   3. Sprache: „Deutsch“ / „English“ als Wörter, die gewählte Sprache markiert. Keine Flaggen.
   4. Über Big Quest (neue Seite 16)
   5. Abmelden (abgesetzt, ganz unten)
4. **Entfällt** in der Kopfzeile: Flaggen, eigener Knopf „Evaluations & Aufgabensteuerung“, eigener Knopf „⚙“, eigener Knopf „Abmelden“.
5. **Bedienung:** Menü und Kinderliste öffnen und schließen per Tipp, per Tastatur (Enter/Leertaste), mit Escape und mit Tipp daneben; danach liegt der Fokus wieder auf dem auslösenden Knopf. `aria-expanded` am Knopf. Alle Einträge mindestens 44 × 44 px.
6. **Titel und Motto:** In der Einstellung „Kopf im Elternbereich: wie im Kinderteil“ (und damit in „Auswahl Peter“) stehen der große Titel „Big Quest“ und das Motto **nur auf Seite 1 (Übersicht)**. Alle anderen Elternseiten zeigen nur die Kopfzeile.
7. Kopfzeile und Menü sind Bausteine in `bausteine.css` und im Katalog, mit allen Zuständen (zu, offen, Eintrag im Fokus).

## B · Übersicht (Seite 1)

1. Ruhige Zeile wie in der Fachansicht: „🎯 Aufgaben wählt Big Quest automatisch · Anpassen ›“ (führt zu Seite 4). Zurückhaltend gestaltet, kein Knopf, keine Warnfarbe.
2. Hinweis, solange keine Evaluation eingetragen ist: „Noch keine Evaluation eingetragen. Evaluation übernehmen ›“ (führt zu Seite 9). Ebenfalls zurückhaltend, als eigener Zustand im Bedienfeld oder auf der Seite umschaltbar („mit / ohne Evaluation“).

## C · Hilfe (Seite 3)

1. „👋 Erste Schritte“ und „Kurz beantwortet“ als **zwei getrennte, ein-/ausklappbare Abschnitte**. Beim Öffnen der Seite ist „Erste Schritte“ offen, „Kurz beantwortet“ zu.
2. Der Schritt „Evaluation übernehmen“ in „Erste Schritte“ führt zu Seite 9.
3. Die Karte „📖 Leitgedanken von Big Quest“ **entfällt** (zieht nach Seite 16).
4. Die Rückfrage zu „✉️ Per E-Mail melden“ steht nicht mehr offen auf der Seite. Sie erscheint erst nach einem Tipp auf „✉️ Per E-Mail melden“, direkt darunter, mit dem Text aus D. Die Beschriftung „Nach ‚✉️ Per E-Mail melden‘ · Rückfrage“ entfällt.

## D · Rückfrage beim Verlassen von Big Quest (Baustein, alle Stellen)

Muster: **Überschrift nennt die Handlung. Erster Satz immer „Sie verlassen Big Quest.“ Danach, was geschieht. Knöpfe „Weiter“ und „Abbrechen“.**

| Stelle | Überschrift | Text |
|---|---|---|
| Hilfe › „✉️ Per E-Mail melden“ | Meldung per E-Mail | Sie verlassen Big Quest. Ihre E-Mail-App öffnet sich mit dem vorbereiteten Text. Sie können ihn vor dem Absenden ändern. |
| Familie › „✉️ Als E-Mail-Entwurf sichern“ | Einladung als E-Mail-Entwurf | Sie verlassen Big Quest. Ihre E-Mail-App öffnet sich mit der Einladung als Entwurf. Sie schicken sie selbst ab. |
| Einstellungen › Kalender-Erinnerung, Kalenderdatei | Kalenderdatei sichern | Sie verlassen Big Quest. Die Kalenderdatei öffnet sich in Ihrer Kalender-App. |
| Evaluation übernehmen › „Toddle öffnen“ | Toddle öffnen | Sie verlassen Big Quest. Toddle öffnet sich. |
| Profil und Schule › „Website der Schule“ | Website der Schule | Sie verlassen Big Quest. Die Website der Schule öffnet sich im Browser. |

1. Auf den Styleguide-Seiten erscheint die Rückfrage an jeder dieser Stellen, die es dort gibt, erst nach dem Tipp, direkt beim auslösenden Knopf. Stellen, die es auf den Seiten nicht gibt, im PR nennen; nichts dafür erfinden.
2. Im Katalog: der Baustein mit zwei Beispielen (Meldung per E-Mail, Toddle öffnen).

## E · Familie (Seite 7)

1. Liste „Kinder“ **ein-/ausklappbar**, beim Öffnen offen.
2. **Kind anlegen auf einer Karte:** Feld „Vorname des Kindes“, darunter Feld „Benutzername“ mit dem Satz „Mit diesem Benutzernamen meldet sich Ihr Kind an. Sie können ihn ändern.“ Der Benutzername füllt sich beim Tippen des Vornamens von selbst (Kleinbuchstaben, ä → ae, ö → oe, ü → ue, ß → ss, ohne Leer- und Sonderzeichen), bis man ihn selbst ändert. Danach direkt „Kind anlegen“.
3. Zustand „Benutzername vergeben“ zum Ansehen: Meldung direkt am Feld: „Dieser Benutzername ist schon vergeben. Bitte wählen Sie einen anderen.“
4. Die Karte „✅ [Name] ist angelegt“ (Startcode, wo übt Ihr Kind) bleibt unverändert. Die bisherige eigene Karte „Kind anlegen · Benutzername“ entfällt.

## F · Einstellungen (Seite 6) und Sicherung & Daten (Seite 11)

1. Seite 6: Die Karte „Über Big Quest“ **entfällt** (zieht nach Seite 16).
2. Seite 11: neuer Abschnitt **„Daten exportieren und löschen“** mit dem, was bisher unter „Über Big Quest“ dahinter lag. Wo es dafür noch keine Gestaltung gibt: eine Zeile mit kurzem Satz und Knopf „Öffnen“, im PR benennen.
3. Seite 11: Der Verweis „Über Big Quest › Daten exportieren und löschen“ entfällt.

## G · Neue Seite 16 „Über Big Quest“

Erreichbar über das Menü „☰“. Kopfzeile wie A, darunter „‹ Zurück“. Links kein Klickdummy-Bild, sondern der Hinweis „Kein Gegenstück im Klickdummy (entschieden 03.12.)“. Route `#seite-16`; auf der Hauptseite und in „Alle Seiten“ ergänzen.

Inhalt von oben nach unten:

1. Beschreibung (Text wie bisher in der Karte „Über Big Quest“ auf Seite 6).
2. **Leitgedanken:** „Be curious. Be brave. Keep growing.“ · „Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.“ · Verweis „Leitgedanken lesen ›“.
3. „Aufgaben für: Grade 3“ · „Version: 0.160.0 (Betaversion) · Nach neuer Version suchen“ (wie bisher).
4. Datenschutz · Impressum · Hinweis zu Big Quest · daneben „Daten exportieren und löschen ›“ (führt zu Seite 11).

## H · Bedienfeld

Keine neuen Regler außer dem Zustand „mit / ohne Evaluation“ aus B.2. Die Voreinstellungen „Klickdummy“, „App heute“ und „Auswahl Peter (02.12.)“ bleiben; „Klickdummy“ bleibt die Voreinstellung beim Öffnen. Die Änderungen A bis G gelten in allen Voreinstellungen, weil sie den Aufbau betreffen, nicht das Aussehen.

## Nicht in dieser Lieferung

- Änderungen an der App (`index.html`, `src/module/`, App-Tests, Version, Release): Teil 3, eigener Auftrag.
- Kinderbereich (Seiten 12, 13, 15): keine Änderung.
- Punkte für V2 aus dem Backlog (Wechsel der Jahrgangsstufe, Evaluation übernehmen rechtlich, Adventskalender abschaltbar).

## Abnahme

- Änderungen A bis G wie oben; `bausteine.css` bleibt einzige Quelle der Gestaltung.
- Bildschirmfotos im PR: jede geänderte Seite und Seite 16 in „Auswahl Peter“, hell und dunkel, 390 und 1280; dazu Menü offen, Kinderliste offen, Rückfrage „Meldung per E-Mail“ offen, „Kind anlegen“ mit Zustand „Benutzername vergeben“ (je 390, hell).
- Liste der Abweichungen vom Klickdummy je Seite: „entschieden 03.12.“ oder Grund.
- Automatische Prüfung wie bisher: Seiten laden ohne Fehler, Tippflächen ≥ 44 × 44 px (Links im Fließtext ausgenommen, WCAG 2.5.8), Kontrast ≥ 4,5 : 1 in „Klickdummy“ und „Auswahl Peter“, hell und dunkel. Neu: Menü und Kinderliste per Tastatur öffnen, mit Escape schließen, Fokus zurück auf dem Knopf.
- Ein PR, eigener Zweig gegen `main`, nur Dateien unter `styleguide/` und `docs/styleguide/`.
- **Reihenfolge beim Merge:** Erst prüft Claude und meldet „geprüft, in Ordnung“. Danach gibt Peter das Merge-Ja. Claude stellt den Stand danach auf Peters private Seite.
