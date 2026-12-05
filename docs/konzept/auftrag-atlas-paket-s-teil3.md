# Auftrag an Atlas 1: Paket S, Teil 3 · App auf den Big Quest Styleguide umstellen

**Status: von Peter am 03.12.2026 zur Umsetzung freigegeben.**

Zweck: Die App bekommt die Gestaltung, die Peter im Styleguide festgelegt hat, und den Aufbau des Elternbereichs aus seiner Durchsicht vom 03.12. Danach testet Peter Paket 3 und Teil 3 zusammen (Fahrplan, Paket 3, „Test“).

Grundsätze (Leitbild): **11** „Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.“ (Aufgabensteuerung läuft automatisch, Eltern werden nicht zum Eingreifen verleitet; Leitgedanken auf „Über Big Quest“). **12** „Alles, was Big Quest tut, ist nachvollziehbar.“ (Rückfrage nennt, was beim Verlassen geschieht; „Über Big Quest“ an einem Ort). **9** Eltern tragen die Verantwortung (Einstieg zu Evaluation übernehmen bleibt auffindbar).

Grundlagen:

- **Styleguide auf `main`, Stand `4e4996d`:** `styleguide/index.html`, `styleguide/bausteine.css`, Seiten 1–16, Katalog. Maßgeblich ist die Voreinstellung **„Auswahl Peter (02.12.)“** (Peters endgültige Auswahl, Backlog 03.12.).
- Backlog-Abschnitt „Peters Durchsicht des Styleguides (Peter 03.12.)“ mit „Entschieden (Peter 03.12.)“, der endgültigen Auswahl und den drei Hinweisen aus Claudes Durchsicht von Lieferung 3.
- Backlog-Einträge vom 02.12.: Farbmodus folgt dem Gerät; Kopf im Elternbereich (ersetzt G.4); Hinweise zu Lieferung 2 Teil A (Textlinks im Fließtext).
- `docs/konzept/auftrag-atlas-paket3-schritt3.md` (D.1 gilt weiter, siehe Schritt 1, Punkt 6), `docs/konzept/textleitlinie.md`, `docs/konzept/leitbild.md`.

Teil 3 kommt in **zwei Schritten mit je einem PR**. Schritt 2 beginnt erst, wenn Schritt 1 gemergt ist (Fahrplan, Regel 2).

## Schritt 1 · Gestaltung auf die Bausteine umstellen

Inhalt, Texte und Abläufe bleiben in diesem Schritt wie in 0.163.0. Nur das Aussehen ändert sich.

1. **Eine Quelle der Gestaltung:** Die App übernimmt Farben, Schriften, Größen, Abstände, Rundungen, Schatten und Bausteine aus `styleguide/bausteine.css` mit den Werten von „Auswahl Peter (02.12.)“. Keine zweite, abweichende Kopie. Wie die App die Datei einbindet oder beim Bauen übernimmt, legst du im PR dar. Die bisherigen eigenen Farben, Schatten und Größen der App entfallen, soweit ein Baustein sie ersetzt.
2. **Änderungen an `bausteine.css`** macht nur Atlas 2. Braucht die App etwas, das dort fehlt, nennst du es im PR; nichts Eigenes daneben bauen.
3. **Umfang:** alle Seiten mit Gegenstück im Styleguide, Elternbereich (Seiten 1–11, 14) und Kinderbereich (Seiten 12, 13, 15). Im Kinderbereich nur das Aussehen; Namen und Inhalte bleiben (Umbenennung „Practise Today“: Paket 5; Quest-Karte und Belohnungen: Paket 4).
4. **Farbmodus folgt dem Gerät** (hell oder dunkel nach Einstellung des Geräts); kein fester Modus. Kontrast ≥ 4,5 : 1 in beiden Modi.
5. **Tippflächen:** Knöpfe, Schalter und alleinstehende Links mindestens 44 × 44 px. Textlinks mitten im Fließtext sind davon ausgenommen (WCAG 2.2, 2.5.8) und bekommen keine Höhe, die Zeilen auseinanderzieht.
6. **Freigabe (Seite 10):** Der Styleguide zeigt den Satz „Nur Lehrkräfte und der Admin können eine Freigabe bekommen.“ In der App gilt weiter der Text aus Paket 3, Schritt 3, D.1, ohne dieses Versprechen, bis der Sicherheitsauftrag A17 umgesetzt ist.
7. **Nicht aus dem Styleguide übernehmen:** Bedienfeld, Umschalter „Klickdummy / BQ / Beide“, Demo-Knöpfe und Demo-Zustände (z. B. „Benutzername vergeben“, „mit / ohne Evaluation“), Beschriftungen für den Vergleich.
8. **Leerraum unter zugeklappten Karten** (z. B. „Kurz beantwortet“ auf der Hilfe) nicht übernehmen; zugeklappte Karten enden knapp unter ihrer Überschrift.
9. Version **0.164.0-beta**.

## Schritt 2 · Aufbau des Elternbereichs umbauen

Aufbau wie im Styleguide (Seiten 1, 3, 6, 7, 11, 16 und Katalog) und im Backlog „Entschieden (Peter 03.12.)“.

1. **Kopfzeile auf jeder Elternseite:** links „Elternbereich · [Name] ▾“ (Kindauswahl), rechts „Hilfe“ und „☰“. Großer Titel „Big Quest“ mit Motto **nur auf der Übersicht**, ohne „Hi, [Name]!“ und ohne Zeile mit dem Kind (ersetzt G.4). Mit nur einem Kind zeigt „[Name]“ kein ▾ und öffnet nichts.
2. **Menü „☰“**, in dieser Reihenfolge: Evaluations & Aufgabensteuerung · ⚙ Einstellungen · Sprache „Deutsch / English“ als Wörter (gewählte markiert, keine Flaggen) · Über Big Quest · Abmelden (abgesetzt). EN: „Evaluations & Practice Settings“ · „⚙ Settings“ · „Language“ · „About Big Quest“ · Abmelden wie heute auf Englisch. Der bisherige Knopf „Evaluations & Aufgabensteuerung“, die Flaggen, „⚙“ und „Abmelden“ verschwinden aus der Kopfzeile. Bedienung wie im Styleguide: Tipp, Tastatur, Escape, Tipp daneben; Fokus zurück auf den Knopf; `aria-expanded`.
3. **Ansicht der Lehrkraft:** Kopfzeile gleich; im Menü nur, was die Lehrkraft heute sehen darf (kein ⚙). Was du dafür entscheiden müsstest, im PR nennen statt raten.
4. **Übersicht:** ruhige Zeile „🎯 Aufgaben wählt Big Quest automatisch · Anpassen ›“ (EN „🎯 Big Quest picks the tasks automatically · Adjust ›“) zu Evaluations & Aufgabensteuerung; bei Manuell sinngemäß „🎯 Aufgaben wählen Sie selbst · Anpassen ›“ (EN „🎯 You choose the tasks · Adjust ›“). Solange keine Evaluation eingetragen ist: „Noch keine Evaluation eingetragen. Evaluation übernehmen ›“ (EN „No evaluation added yet. Bring in an evaluation ›“), führt zu Evaluation übernehmen.
5. **Hilfe:** „👋 Erste Schritte“ und „Kurz beantwortet“ als getrennte, ein-/ausklappbare Abschnitte; „Erste Schritte“ beim Öffnen offen. Der Schritt „Evaluation übernehmen“ führt zu Evaluation übernehmen. Die Karte „📖 Leitgedanken von Big Quest“ entfällt hier.
6. **Rückfrage beim Verlassen von Big Quest** an jeder Stelle, die Big Quest verlässt (Sammlung im Backlog zu Seite 7): Überschrift nennt die Handlung, erster Satz „Sie verlassen Big Quest.“ (EN „You are leaving Big Quest.“), danach was geschieht, Knöpfe „Weiter“ / „Abbrechen“. Texte DE wie im Styleguide (`exitMessages`); dazu für Links in den Quellen: „Quelle öffnen“ · „Sie verlassen Big Quest. Die Seite öffnet sich im Browser.“ EN sinngemäß nach Textleitlinie, im PR auflisten. Die Rückfrage erscheint beim auslösenden Knopf, nicht als Fläche ohne Zusammenhang.
   *(Ergänzt am 03.12.2026 mit Peters Ja, auf Rückfrage von Atlas 1: Einladung und Kalender sichern bzw. teilen tatsächlich Dateien. Einladung: Überschrift und Knopf „Einladung sichern“ / “Save invitation”; Text „Sie verlassen Big Quest. Sie können die Einladung als Datei sichern oder über die Teilen-Funktion Ihres Geräts weitergeben.“ / “You are leaving Big Quest. You can save the invitation as a file or share it using your device.” Kalender: Überschrift bleibt „Kalenderdatei sichern“; Text „Sie verlassen Big Quest. Sie erhalten eine Kalenderdatei, die Sie in Ihrer Kalender-App öffnen können.“ / “You are leaving Big Quest. You will receive a calendar file that you can open in your calendar app.” Die Funktionen bleiben. Alle übrigen Stellen, die noch „E-Mail-Entwurf“ nennen (z. B. „Nicht dabei? …“ unter der Einladung, Hilfe, Handbuch-Notizen), werden angeglichen.)*
7. **Familie:** Liste „Kinder“ ein-/ausklappbar, beim Öffnen offen. **Kind anlegen auf einer Karte:** Vorname, darunter Benutzername, der sich beim Tippen des Vornamens von selbst füllt (Kleinbuchstaben, ä → ae, ö → oe, ü → ue, ß → ss, ohne Leer- und Sonderzeichen, höchstens 20 Zeichen), bis man ihn selbst ändert; Regeln für Benutzernamen wie heute. „Kind anlegen“ prüft wie heute; ist der Name vergeben, steht „Dieser Benutzername ist schon vergeben. Bitte wählen Sie einen anderen.“ direkt am Feld. Die Karte „✅ [Name] ist angelegt“ bleibt.
8. **⚙ Einstellungen:** Die Karte „Über Big Quest“ entfällt.
9. **Sicherung & Daten:** neuer Abschnitt „Daten exportieren und löschen“ mit dem, was heute unter „Über Big Quest“ dahinter liegt, unverändert in der Funktion. Verweise auf den alten Ort (Hilfe, Handbuch-Notizen, Texte) zeigen auf den neuen.
10. **Neue Seite „Über Big Quest“** (aus dem Menü): Beschreibung · Leitgedanken (Motto, „Big Quest unterstützt Familien beim Üben. Die Entscheidungen bleiben bei Schule, Eltern und Kindern.“, „Leitgedanken lesen ›“ zum bisherigen Ziel der Leitgedanken-Karte) · „Aufgaben für“ und Version mit „Nach neuer Version suchen“ · Datenschutz, Impressum, Hinweis zu Big Quest, „Daten exportieren und löschen ›“. Inhalte und Funktionen wie heute, nur am neuen Ort.
11. Version **0.165.0-beta**.

## Ergänzung 05.12.2026: Peters Entscheidungen zu den Rückfragen aus PR #387

*(Mit Peters Ja vom 05.12.2026, auf die Rückfragen von Atlas 1 im Restbacklog `docs/pruefung/styleguide-v4-runde2/restbacklog.md`. Umsetzung im selben PR #387, Version bleibt 0.165.2-beta.)*

1. **H01 · Quest-Karten in der Fachansicht:** Die ganze Karte bleibt auf- und zuklappbar und ist beim Öffnen geschlossen (Entscheidung Peter 01.12., 0.161.1). Geöffnet sieht sie aus wie im Styleguide, mit den inneren Klappbereichen.
2. **H02 · Quests manuell auswählen:** Der Aufbau Fach › Gruppe › Quest mit „x im Fokus“ je Ebene bleibt (Paket 3, Schritt 2, Punkt 6). Haken, Schalter und Zeilen wie im Styleguide.
3. **H03 · „Zu Automatisch wechseln“:** überall als gefüllter Hauptknopf (`primary`), wie auf Seite 4 des Styleguides: Aufgabensteuerung bei Manuell, Aufgabensteuerung ohne Evaluation und Evaluation übernehmen, Schritt „Bestätigt“.
4. **H04 · Texte zu geschlossenen Learning goals** (`src/module/lueckentexte.mjs` und `index.html`). Nur Texte, kein geändertes Verhalten. EN ist Leitsprache (Textleitlinie, Regel 10).
   1. Statt „Closed by you; by your decision.“ / „Von Ihnen geschlossen; auf Ihre Entscheidung hin.“: **“You chose “Stop extra practice.””** / **„Sie haben „Nicht mehr extra üben“ gewählt.“**
   2. Statt „Newer evaluation: Meeting expectations (M) or Extending (E).“ / „Neuere Evaluation: Meeting expectations (M) oder Extending (E).“: **“Evaluation: [Stufe].”** / **„Laut Evaluation: [Stufe].“** Dabei steht die tatsächliche Stufe der Evaluation, also „Meeting expectations (M)“ oder „Extending (E)“.
   3. Kurze Erklärung „Geschlossen“: Der letzte Satz „A newer evaluation M/E or your decision also closes it.“ / „Auch eine neuere Evaluation M/E oder Ihre Entscheidung schließt es.“ wird ersetzt durch **“You can also end extra practice yourself: “Stop extra practice.” It is also closed if the evaluation shows Meeting expectations (M) or Extending (E).”** / **„Sie können das Extra-Üben auch selbst beenden: „Nicht mehr extra üben“. Zeigt die Evaluation Meeting expectations (M) oder Extending (E), ist es ebenfalls geschlossen.“**
   4. Hilfe „Learning goals“: Der Absatz, der mit „A newer evaluation M/E or your decision also closes the learning goal.“ / „Auch eine neuere Evaluation M/E oder Ihre Entscheidung schließt das Learning goal.“ beginnt, wird ersetzt durch **“You can also end extra practice yourself: “Stop extra practice.” It is also closed if the evaluation shows Meeting expectations (M) or Extending (E). With “Resume extra practice,” Big Quest practices it extra again until you choose “Stop extra practice.” Later mistakes produce a note; the learning goal stays closed.”** / **„Sie können das Extra-Üben auch selbst beenden: „Nicht mehr extra üben“. Zeigt die Evaluation Meeting expectations (M) oder Extending (E), ist es ebenfalls geschlossen. Mit „Wieder extra üben“ übt Big Quest es wieder extra, bis Sie „Nicht mehr extra üben“ wählen. Spätere Fehler geben einen Hinweis; das Learning goal bleibt geschlossen.“**
   5. Der englische Knopf zu „Wieder extra üben“ heißt überall **“Resume extra practice”** (heute an einer Stelle „Practice it again“).
   6. Hintergrund (Peter 05.12.): Die Schule bewertet denselben Standard nicht noch einmal. Texte sprechen deshalb nicht von einer „neueren Evaluation“. Die Regel im Code, dass eine spätere Evaluation mit C oder RS ein Learning goal wieder öffnet, bleibt unverändert.
   7. Tests, die diese Texte wörtlich prüfen, werden angepasst, ohne Prüfungen zu schwächen.

## Nicht in diesem Teil

- Umbenennungen und englische Textdurchsicht: Paket 5. Quest-Karte und Belohnungen: Paket 4.
- Prüfung „nur Lehrkräfte und der Admin“ bei der Freigabe: Sicherheitsauftrag A17.
- Punkte für V2 (Wechsel der Jahrgangsstufe, Evaluation übernehmen rechtlich, Adventskalender abschaltbar).
- Dateien unter `styleguide/` und `docs/styleguide/` (Atlas 2).
- Veröffentlichung: nur nach Peters Ja über seinen lokalen Chat, auf dem Testsystem. Nichts kommt in die App der Kinder vor Peters Test und dem Test mit einer echten älteren Sicherung.

## Abnahme (je Schritt)

- Alle bestehenden Tests grün, keiner abgeschwächt. Neue Tests mindestens für: Farbmodus nach Gerät; Tippflächen ≥ 44 × 44 px außer Textlinks im Fließtext; Kontrast in hell und dunkel (Schritt 1). Menü und Kindauswahl per Tastatur und Escape, Fokus zurück; Menü der Lehrkraft-Ansicht ohne ⚙; Zeile „Aufgaben wählt …“ bei Automatisch und Manuell; Hinweis ohne Evaluation; Rückfrage an jeder Stelle, die Big Quest verlässt; Benutzername aus dem Vornamen, nach eigener Änderung unverändert, vergeben am Feld; „Daten exportieren und löschen“ am neuen Ort funktioniert; Seite „Über Big Quest“ (Schritt 2).
- **Bildvergleich:** jede geänderte Seite der App neben der Styleguide-Seite in „Auswahl Peter“, hell und dunkel, 390 und 1280 px; dazu Menü offen und Rückfrage offen. Abweichungen je Seite mit Grund.
- Release-Hinweis EN und DE, Eintrag in `docs/konzept/handbuch-notizen.md`, Funktionsliste im Backlog angleichen. Nach Schritt 2: Prüfliste für Peters Test von Paket 3 und Teil 3 zusammen (höchstens 12 Punkte).
- Eigener Zweig je Schritt, PR gegen `main`. **Reihenfolge beim Merge:** Erst prüft Claude und meldet „geprüft, in Ordnung“. Danach gibt Peter das Merge-Ja.
- Bei Unklarheiten nicht raten, sondern nachfragen.
