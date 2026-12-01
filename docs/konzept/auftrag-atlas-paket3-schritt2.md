# Auftrag an Atlas: Paket 3, Schritt 2 · Evaluations & Aufgabensteuerung, Evaluations, Ausblick des Kindes

**Status: Entwurf vom 01.12.2026, wartet auf Peters Freigabe.** Erst nach Freigabe umsetzen (`docs/konzept/fahrplan.md`, Regel 1). **Beginn erst, wenn die elf Nachbesserungen zu Schritt 1 gemergt sind** (Fahrplan, Regel 2: nicht zwei Pakete gleichzeitig in `index.html`).

Grundlagen: Klickdummy „Elternbereich Entwurf“ **Version 197** (Seiten 4, 5, 9, 14, 15; Peter stellt ihn bereit), Backlog `docs/konzept/backlog.md` (3.8, 3.8a, 3.8b, 3.8c, 3.12, 3.16, Prüfliste Apple-Vorgaben A5, A6, A14, Einträge vom 30.11. und 01.12.), `docs/konzept/textleitlinie.md` (Regel 4, 8, 9, 10), Auftrag Schritt 1 (`docs/konzept/auftrag-atlas-paket3-schritt1.md`, Grundregeln gelten weiter). Ausgangsstand: `main` mit 0.161.x (Schritt 1 und Nachbesserungen).

## Grundregeln

Wie in Schritt 1: nichts verschwindet ohne Peters Entscheidung; Klickdummy legt Aufbau, Reihenfolge, Texte und Zustände fest, Platzhalter und Beschriftungen über Zuständen nicht übernehmen; amerikanisches Englisch zuerst, neue englische Texte im PR auflisten; Name der täglichen Runde nur über `PARENT_PRACTICE_NAME`; Fächer und Quests überall in der Reihenfolge der App; Zahlen nur aus Helfern mit Test.

## A · Seite „Evaluations & Aufgabensteuerung“ (Klickdummy Seite 4 und 14)

1. **Name:** DE „Evaluations & Aufgabensteuerung“ · EN „Evaluations & Practice Settings“; Abschnitt „🎯 Aufgabensteuerung“ · EN „🎯 Practice settings“. Knopf in der Kopfzeile der Übersicht zwischen „Hilfe“ und „⚙️“. Weil der Knopf lang ist, steht die Navigation der Kopfzeile in einer eigenen Zeile unter „Elternbereich · Kind“ (Klickdummy Seite 1).
2. **Abschnitt Evaluations:** zuletzt übernommene Evaluations mit Stufen, „Evaluation übernehmen“, „x übernommen · y Awaiting evaluation“, „Alle Evaluations ›“ zur Evaluations-Seite (B).
3. **Abschnitt 🎯 Aufgabensteuerung** (3.8): Schalter Automatisch / Manuell einmal hier mit „8 Aufgaben je Runde · eine Einstellung für alle Fächer“. **Rückfrage in beiden Richtungen** (3.8c), Wortlaut DE wie im Backlog; EN sinngemäß. Heute schaltet `setFocusMode` ohne Rückfrage, und Manuell → Automatisch verwirft die eigene Auswahl – die Rückfrage sagt das. Darunter: 1 · Fokusthemen mit Gründen (Learning goal, Areas of Development, Übungsstand RS/C), 2 · Weitere Learning goals (nacheinander, nur C oder RS), 3 · Abgeschlossen, Knöpfe nach 3.12, Legende „Warum im Fokus“. Kein Zusatz „· Learning goal“ am Schild „🎯 Im Fokus“.
4. **Ohne Evaluation** (3.8b-2, Seite 14): Die feste Liste `FOCUS` entfällt. Big Quest wählt den Fokus aus den freigegebenen Quests nach dem Übungsstand (zuerst RS, dann C); ohne Antworten gilt das ganze Startpaket. Hinweis: DE „Noch keine Evaluation übernommen: Big Quest wählt den Fokus nach dem Übungsstand.“
5. **Manuell** (Seite 14): Fokusthemen „von Ihnen gewählt“; Learning goals „pausiert“ mit Hinweis, dass der Stand gespeichert bleibt; „Zu Automatisch wechseln“ mit Rückfrage.
6. **Quests manuell auswählen** (3.8a): eigener Block, Aufbau Fach › Gruppe › Quest, Haken je Quest, „x im Fokus“ je Ebene, **nur freigegebene Quests** (Gruppe ohne freigegebene Quest: „noch keine Quest freigegeben“); Me as a Learner und Events als eigene Zeilen. Ein Haken stellt auf Manuell (mit Rückfrage).
7. **Quests freigeben** (3.8a): höchstens drei Ebenen Fach › Gruppe › Quest, jede zuklappbar mit „x von y Quests frei“ und Sammelschalter (ein / teils / aus). Quest-Zeile: Name, Kurzbeschreibung aus `QUEST_INFO`, Schalter, höchstens ein Hinweis in der Rangfolge **Meldung des Kindes › Areas of Development › neu**; nach oben wandert nur der wichtigste Hinweis. Hinweis bei einem Thema, das die Lehrkraft nennt, das aber gesperrt ist (3.8b-1): DE „Die Lehrkraft nennt dieses Thema in den Areas of Development. Erst nach der Freigabe übt Big Quest es mit.“ Meldung des Kindes: DE „[Name] meldet am TT.MM.: „We did this at school!““ mit „Freigeben“ / „Nicht jetzt“. Unter dem Block: „Me as a Learner und Events sind immer frei.“ Gruppen, Reihenfolge, Startpaket und Jahrgangsstufe kommen aus den Daten, nicht aus der Oberfläche.
8. **Übungsblätter:** Liste mit Stand und „Verwerfen“, Hinweis, wo neue Blätter entstehen (heute Kapitel „Übungsblätter“ auf der Übersicht).
9. **Umzug aus Schritt 1:** Der Fokus-Umschalter, die Fokus-Auswahl und die Learning-goal-Knöpfe verschwinden aus der Fachansicht; dort bleibt die Zeile „🎯 Fokus · Automatisch · gilt für alle Fächer · Anpassen unter Evaluations & Aufgabensteuerung ›“. Der Link „Alle Fächer“ unter „Coming up“ und die Verweise in der Hilfe führen jetzt hierher. Die Kapitel „🏫 Evaluations“ und „Übungsblätter“ auf der Übersicht entfallen (sie stehen jetzt hier).

## B · Evaluations-Seite (Klickdummy Seite 5)

1. Zurück-Knopf „‹ Evaluations & Aufgabensteuerung“, „Evaluation übernehmen“, darunter die **vier Schritte** als Kurzanleitung: 1 Text holen (auf dem iPad auch „Aus Toddle“) · 2 Vor dem Senden prüfen · 3 Vorschau prüfen · 4 Bestätigen.
2. Filter Fach (Reihenfolge der App), Zeitraum, „Nur mit C oder RS“; Liste mit „Wirkt in Big Quest“, Details in Toddle-Reihenfolge, Korrigieren, Zurückziehen, „⏳ Awaiting evaluation“. Überschriften aus der Evaluation als Zitat (Paket 2). Begriffe aus Toddle im Original.

## C · Dialog „Evaluation übernehmen“ (Klickdummy Seite 9)

1. **Schritt 1 Text holen:** „📋 Text einfügen“; die Karte „📥 Aus Toddle“ nur in der iPad-Hülle (`bigQuestNativeImport`), Text DE „Big Quest übernimmt die in Toddle geöffnete Evaluation direkt.“ (A6: bleibt für diese Version).
2. **Schritt 2 Vor dem Senden prüfen (A14), überall dort, wo Text an Claude geht** (heute über die Brücke zur iPad-Hülle, `bigQuestEvaluation` → `ClaudeClient.swift`): (1) bekannte Namen aus den Kinderprofilen (Vor- und Nachnamen aller Kinder der Familie) auf dem Gerät durch „[Name]“ ersetzen; (2) typische Muster ersetzen („Mr./Ms./Mrs./Miss + Wort“, „Teacher: …“); (3) den so bereinigten Text anzeigen, Eltern können ihn ändern; Hinweis DE „Big Quest schickt diesen Text an Claude (Anthropic, USA). Claude ordnet ihn den Quests zu. Namen hat Big Quest schon durch [Name] ersetzt.“ · Knöpfe „Einverstanden, an Claude senden“ / „Abbrechen“ · Link zur Datenschutzerklärung. **Die Erlaubnis gilt nur für diese eine Evaluation** und wird jedes Mal neu gegeben. Ohne Erlaubnis geht nichts an Claude; die Hülle sendet nur den bestätigten Text. Gibt es im Ablauf keinen Versand an Claude, entfällt Schritt 2.
3. **Schritt 3 Vorschau prüfen**, **Schritt 4 Bestätigt** wie Klickdummy: „Wirkt in Big Quest“; ist eine genannte Quest gesperrt: Hinweis mit „Freigeben“; steht der Fokus auf Manuell: „Der Fokus steht auf Manuell. Diese Evaluation ändert ihn nicht.“ mit „Zu Automatisch wechseln“ → Rückfrage 3.8c (3.8b-3).
4. **Zurückziehen** mit Rückfrage wie Klickdummy.

## D · Kinderbereich

1. **„🔭 Coming up“ beim Kind** (Klickdummy Seite 15, Befund 19): unter den offenen Quests eines Fachs die gesperrten Quests in derselben Reihenfolge wie bei den Eltern, mit 🔒, nicht spielbar, je Quest „We did this at school!“; danach „✓ Asked“ und die Bestätigung „Thanks for telling us! 🙌 Your grown-up will see that you already did [quest] at school and can turn it on.“ Heute zeigt der Code gesperrte Quests dem Kind gar nicht.
2. **Die Meldung erreicht die Eltern** an drei Stellen: Hinweisleiste auf der Übersicht („📣 [Name] meldet: „We did this at school!“ · [Quest] · Ansehen ›“, bei mehreren „[Name] hat 2 Themen gemeldet, die schon in der Schule dran waren · Ansehen ›“; Rangfolge Neu hier › Meldung des Kindes › Sicherung › Übungsblätter, höchstens zwei), in „Coming up“ der Fachansicht und in „Quests freigeben“. Sie verschwindet nach „Freigeben“ oder „Nicht jetzt“. Mehrere Geräte: Die Meldung wird wie andere Ereignisse abgeglichen.
3. **Titel der Startseite** (Peter 01.12.): groß „Big Quest“, darunter das Motto „Be curious. Be brave. Keep growing.“, darunter die vorhandene persönliche Begrüßung. Auf allen anderen Seiten des Kindes (Quest, Runde, Ergebnis) nur eine schmale Leiste mit „Big Quest“ und dem Zurück-Knopf. Anmeldung bleibt „Welcome to Big Quest“. Fenstertitel „Big Quest“. „Grade 3“ steht nicht mehr im Titel, sondern beim Kind unter „My profile“.
4. **Neuland über Fragen:** „🧭 Neu entdeckt · …“ (deutsch und mit dem Explorer-Zeichen) wird „🆕 New! · …“. 🧭 bleibt allein das Zeichen des Titels Explorer.

## E · Warteseite für Eltern nach der Anmeldung (Peter 01.12., ergänzt 3.7)

1. Nach der Anmeldung eines Elternteils erscheint „Welcome to Big Quest“ mit „One moment … Getting your things ready.“ (vorhandener Bildschirm, `kontoKindStart`). Im Hintergrund: Abgleich (`kontoAbgleich`), dann Prüfung, ob Kinder angelegt sind und ihre Daten geladen sind (`kontoKindIstBereit`).
2. **Keine Kinder:** Die Übersicht öffnet sich sofort. **Kinder angelegt:** Die Übersicht öffnet sich, wenn alle geladen sind; bei mehreren Kindern darunter EN „[n] of [m] loaded …“ · DE „[n] von [m] geladen …“.
3. **Nach etwa 15 Sekunden** (an einer Stelle einstellbar) öffnet sich die Übersicht trotzdem, mit der Leiste DE „⏳ Der Lernstand Ihrer Kinder wird noch geladen …“ und „Erneut versuchen“. Schlägt das Laden fehl: Meldung **BQ-3001** mit Eintrag unter „Meldungen und Lösungen“: Titel DE „Lernstand konnte nicht geladen werden“ · EN „Progress could not be loaded“; Was ist passiert: Big Quest konnte die Daten Ihrer Kinder gerade nicht aus dem Speicher holen. Was bedeutet das für Ihr Kind: Es geht nichts verloren; Ihr Kind kann auf seinem Gerät weiter üben. Was Sie tun können: Internetverbindung prüfen, „Erneut versuchen“ tippen, später noch einmal öffnen. EN sinngemäß.

## Nicht in diesem Schritt

- ⚙️ Einstellungen und Dialoge Familie, Profil und Schule (Geburtstag nur Tag und Monat, Löschen gespeicherter Jahre), Freigabe, Sicherung (Abzeichen beim Zurückspielen behalten), 3.21, F-006 B, „Benutzername“ in den Dialogen: Schritt 3.
- Umbenennung „Practise Today“ → „Practice your skills“, Kachel 🎯, britische → amerikanische Schreibweise: Paket 5.
- Quest-Karte des Kindes (🌱/🍃/🍎) und übrige Belohnungen: Paket 4.
- Ausweichweg „Toddle öffnen“ (A6): nur bei Ablehnung durch Apple.

## Abnahme

- Funktionsliste im Backlog für Schritt 2 aktualisieren.
- Alle bestehenden Tests grün, keiner abgeschwächt; neue Tests u. a. für: Rückfrage in beiden Richtungen, Fokus ohne Evaluation ohne `FOCUS`, Meldung des Kindes von „We did this at school!“ bis „Freigeben“/„Nicht jetzt“, Ersetzen der Namen vor dem Senden, kein Versand ohne Erlaubnis, Warteseite mit und ohne Kinder und nach Zeitüberschreitung.
- Version **0.162.0-beta**, Release-Hinweis EN und DE, Eintrag in `docs/konzept/handbuch-notizen.md`, Prüfliste für Peters Test (höchstens 10 Punkte).
- Eigener Zweig, PR gegen `main`, kein Merge und keine Veröffentlichung ohne Peters Ja.
- Bei Unklarheiten nicht raten, sondern nachfragen.
