# Auftrag an Atlas: Paket 3, Schritt 1 · Übersicht, Fachansicht, Hilfe

**Status: Entwurf vom 30.11.2026, wartet auf Peters Freigabe.** Erst nach Freigabe umsetzen (`docs/konzept/fahrplan.md`, Regel 1).

Grundlagen: Klickdummy „Elternbereich Entwurf“ **Version 197** (Seiten 1, 2, 3; Peter stellt ihn bereit), Backlog `docs/konzept/backlog.md` (Paket 3: 3.1–3.21, Prüfung des Klickdummys, Einträge vom 30.11.), `docs/konzept/textleitlinie.md` (vor allem Regel 4, 8, 9 und **Regel 10: Leitsprache amerikanisches Englisch**), `docs/konzept/leitbild.md`. Ausgangsstand: `main` mit 0.160.0-beta (Paket 2).

Paket 3 kommt in drei Schritten (Backlog 3.15): **1 Übersicht, Fachansicht, Hilfe** (dieser Auftrag) · 2 Evaluations & Aufgabensteuerung, Evaluations, Ausblick des Kindes · 3 ⚙️ Einstellungen und Dialoge.

## Grundregeln für diesen Schritt

- **Nichts verschwindet ohne Peters Entscheidung** (3.15). Was erst in Schritt 2 oder 3 einen neuen Ort bekommt, bleibt bis dahin an seinem heutigen Ort und funktioniert weiter.
- **Übergabe vom Klickdummy:** Er legt Aufbau, Reihenfolge, Texte und Zustände fest. Platzhalter nicht übernehmen: Beispieldaten, „[Name]“ (in der App der echte Name), Emoji-Flaggen (die App hat eigene Grafiken, `flagsHTML`). Nummern in Überschriften wie „1 · Auf einen Blick“ und Beschriftungen über Zuständen („Nach „Freigeben““) gehören zum Klickdummy, nicht in die App.
- **Sprache:** Jeder neue oder geänderte Text entsteht auf amerikanischem Englisch, Deutsch ist die Übersetzung (Regel 10). Der Klickdummy ist deutsch; die englischen Fassungen schreibst du sinngemäß, Begriffe aus Schule und Toddle im Original (Regel 4). Liste alle neuen englischen Texte im PR auf; Peter sieht sie in Paket 5 durch.
- **„Practise Today“ / „Practice your skills“:** Der Name wird erst in Paket 5 umgestellt (3.20). Elterntexte nennen den Namen deshalb über **eine** Stelle im Code, damit er sich später an einer Stelle ändern lässt.
- **Zahlen** nur aus vorhandenen Funktionen oder kleinen Helfern mit Test (3.13).
- **Reihenfolge:** Fächer und Quests stehen überall in der Reihenfolge der App (`SUBJECTS`, `items`) – bei Eltern und Kind gleich (Peter 30.11.).

## A · Übersicht (Klickdummy Seite 1)

1. **„Auf einen Blick · [Name]“** wie 3.1: Seit Ihrem letzten Besuch, Titel mit nächstem Ziel, Das gelingt, Daran arbeiten wir, Idee für zu Hause; rechts klein „Ihr letzter Besuch: Wochentag, Datum“; Quests in den Zeilen sind Links in ihr Fach; kein gemeinsamer „Mehr dazu“-Knopf; „Daily Quick Tip“ entfällt.
2. **„Wo steht [Name]?“:** Fächer in der Reihenfolge der App; je Fach der Name fett und darunter klein „5 von 10 Quests frei“ (Anzahl freigegebener von allen Quests der Jahrgangsstufe); Me as a Learner und Events unter „Weitere“ ohne „frei“. Farblegende wie Klickdummy.
3. **„Was [Name] gefällt“** bleibt (3.2), **„Explain it to me“** heißt so (3.3).
4. **Hinweisleisten** (3.18): Datenumzug und Schuljahr-Frage erscheinen immer und zählen nicht mit. Von den übrigen höchstens zwei gleichzeitig in der Rangfolge **Neu hier › Meldung des Kindes › Sicherung › Übungsblätter**; die nächste wartet. „👋 Neu hier?“ führt zu „Erste Schritte“ in der Hilfe (3.5). Die Leiste „Meldung des Kindes“ bekommt in diesem Schritt nur ihren Platz in der Rangfolge; sie erscheint erst, wenn das Kind in Schritt 2 melden kann.
5. **Entfällt** (Peter 28.11.): die Learning-goal-Übersicht auf der Übersicht (`gapOverviewHTML`); Learning goals stehen in der Fachansicht (B) und ab Schritt 2 unter Evaluations & Aufgabensteuerung.
6. **Bleibt** (Peter 28.11.): Testdaten-Zeile mit „▶ Als Testkind spielen“, Abgleich-Zeile, Kapitel „Das Big Quest Konzept“ (bis zum Handbuch-Abgleich), „🛠 Administration“ (nur Admin), „🏫 Evaluations“ und „Übungsblätter“ als Kapitel bis Schritt 2.
7. **Kopfzeile** bleibt in diesem Schritt wie heute (Kind-Auswahl, Flaggen, Hilfe, ⚙️, Abmelden). Der Knopf „Evaluations & Aufgabensteuerung“ (EN „Evaluations & Practice Settings“) kommt mit seiner Seite in Schritt 2.
8. **Hilfetext „Wie entsteht die Einschätzung?“** (`index.html` ~4790 DE, ~4806 EN): „Die Einschätzung ist ein Hinweis; die Verantwortung liegt bei den Eltern.“ an den Wichtigen Hinweis angleichen – EN „The summary is for guidance only; Big Quest cannot take responsibility for learning success or for decisions.“ · DE „Die Einschätzung ist lediglich ein Hinweis; die Verantwortung für den Lernerfolg und für Entscheidungen kann Big Quest nicht übernehmen.“

## B · Fachansicht (Klickdummy Seite 2)

1. **Aufbau je Quest** wie 3.10: Kennzeichen rechts, Zeile „Assessment“ mit „Evaluation TT.MM. ›“, Schrittleiste (Evaluation · Übt · M erreichen/erreicht · Gehalten; „Gehalten: 5 von 6 beim ersten Versuch richtig“), Balken mit C 50 % / M 80 %, „Details zum Übungsstand“ aufgeklappt. Unter der Überschrift „Maths · 5 von 10 Quests frei“.
2. **Reihenfolge:** offene Quests in der festen Reihenfolge des Fachs, nicht „Fokus zuerst“.
3. **Kurzbeschreibung** unter dem Quest-Namen aus `QUEST_INFO[…][lang][0]`, ohne den Zusatz „(Ausblick)“. **Rounding Road:** in `QUEST_INFO` und `HELP_Q` (EN und DE) die Tausender ergänzen, passend zum Standard M-N3 (EN z. B. „Rounding to tens, hundreds and thousands – with the number line and the halfway point.“ · DE „Auf Zehner, Hunderter und Tausender runden – mit dem Zahlenstrahl und der Mitte.“).
4. **Schilder rechts:**
   - nur **„🎯 Im Fokus“**, nicht klickbar; ohne Fokus kein Fokus-Schild (kein „Nicht im Fokus“);
   - **Stand-Schild** wie auf der Quest-Karte des Kindes (Paket 4): 🌱 „wächst“ (gespielt, noch nicht sicher) · 🍃 „sicher seit TT.MM.“ · 🍎 „Extending seit TT.MM.“ – höchster je erreichter Stand. Ein kleiner Helfer mit Test liefert Stand und Datum; Paket 4 nutzt ihn für die Quest-Karte mit. Grundlage: die festgehaltenen sicheren und Extending-Quests (`treeLedger`, `secure`/`extending`). Gibt es zu einem schon erreichten Stand kein Datum, erscheint das Schild ohne Datum; ab jetzt wird das Datum beim ersten Erreichen gespeichert;
   - **„🆕 Neuland“** für noch nie gespielte, freigegebene Quests.
5. **„So können Sie [Name] helfen“** (3.11): Überschriften 🎯 Ziel · 🔎 Hier übt [Name] noch · 👀 Hilfreich ist oft · 💬 Fragen, die weiterhelfen · 🏫 So zeigt es die Schule · 💡 Ideen für zu Hause; Ziel zuerst; „Hier übt [Name] noch“ = Aufgabenart mit der niedrigsten Quote (mindestens 3 Aufgaben, unter 50 %) mit Beispiel. Die Sätze selbst werden später in der Textdurchsicht umgeschrieben (Textleitlinie, Abschnitt Umsetzung) – in diesem Schritt nur Überschriften und Aufbau.
6. **„👀 Aufgaben ansehen“** je Quest (Befund 18, A): öffnet eine Runde so, wie das Kind sie sieht (englisch, mit Tipp, Beispiel, Erklärung). Antworten werden geprüft, aber nicht gespeichert: keine Sterne, kein Einfluss auf Übungsstand, Abzeichen, Titel, Wissensbaum. Oben in dieser Ansicht einmal: EN „This is how [name] sees these tasks. Your answers are not saved.“ · DE „So sieht [Name] diese Aufgaben. Ihre Antworten werden nicht gespeichert.“ Unter den Knöpfen steht kein Hinweis. „📄 Übungsblatt“ bleibt daneben.
7. **„🔭 Coming up“** unter den offenen Quests (ersetzt „Ausblick: Themen für später“ in der Fachansicht, gleiche Funktion, Liste `unlocked`): die gesperrten Quests des Fachs in derselben Reihenfolge wie beim Kind, je mit Kurzbeschreibung und Knopf **„Freigeben“**; danach steht die Quest bei den offenen Quests, mit Bestätigung und „Rückgängig“. Platz für die Meldung des Kindes („[Name]: „We did this at school!“ · TT.MM.“) vorsehen; sie erscheint ab Schritt 2. Darunter der Link zu allen Fächern (bis Schritt 2 zum heutigen Ort der Freigaben).
8. **Fokus und Learning goals bis Schritt 2:** Der Umschalter Automatisch/Manuell und die Fokus-Auswahl bleiben funktionsfähig, aber nicht mehr auf jeder Quest-Karte: kompakt am Seitenende an der Stelle der Zeile „🎯 Fokus · Automatisch · gilt für alle Fächer“. Die Learning-goal-Knöpfe heißen schon jetzt wie in 3.12 („Dieses zuerst üben“, „Nicht mehr extra üben“, „Wieder extra üben“, auch nach Schließen durch die Eltern). Umzug und Rückfragen (3.8c) folgen in Schritt 2.
9. **Fußzeile:** EN „Learning goals come from the teacher’s evaluations. You can see this summary – and, with your permission, a teacher.“ · DE „Learning goals stammen aus den Evaluations der Lehrkraft. Diese Einschätzung sehen Sie und, mit Ihrer Freigabe, eine Lehrkraft.“ (statt „Diese Einschätzung sehen nur Sie“, Befund 9).

## C · Hilfe (Klickdummy Seite 3)

1. **Aufbau** wie 3.6: „👋 Erste Schritte“ (7 Schritte mit Links), „Kurz beantwortet“ (13 Fragen, je „Mehr im Handbuch ›“), „🛠️ Meldungen und Lösungen“, „Mehr erfahren“ (Handbuch: Steuerung, Belohnungen, Evaluations, Daten und Sicherheit), „📖 Leitgedanken von Big Quest“ mit Motto. Texte wie im Klickdummy. Ersetzt den alten Leitfaden für Erwachsene (`guideAdultFor`); Fragen, die es dort gibt und die im Klickdummy fehlen, im PR auflisten, nicht stillschweigend streichen.
2. **Wege und Namen:** Wegbeschreibungen folgen dem Aufbau von ⚙️ (Einstellungen für Ihr Kind / für die Familie). Wo heute „Verwalten“ steht, heißt es „Evaluations & Aufgabensteuerung“; bis Schritt 2 zeigt der Verweis auf den heutigen Ort. „Passwort vergessen?“ mit Wiederherstellungscode und BQ-2001 (Befund 13); „Evaluation übernehmen“ (Befund 12); „Benutzername“.
3. **iPad-Eintrag** „Big Quest auf dem iPad mit Swift Playgrounds“ und der Zusatz „oder auf dem iPad „Aus Toddle“ holen“ erscheinen **nur in der iPad-Hülle** (`bigQuestNativeImport`); „Nach einem Update verbinden Sie das iPad einmal neu.“
4. **„🛠️ Meldungen und Lösungen“** (3.19): Kapitel und Einträge auf- und zuklappbar; Einträge BQ-1001 und BQ-2001 wie im Klickdummy (Was ist passiert · Was bedeutet das für Ihr Kind · Was Sie tun können). Nummern sind fest, werden nie neu vergeben. „✉️ Per E-Mail melden“ öffnet das Mailprogramm mit Nummer, Version, Gerät, Browser, Datum und freiem Feld, ohne Daten des Kindes; **vorher die Rückfrage „Sie verlassen Big Quest“** (A5). Die Adresse steht an **einer** Stelle im Code; solange sie leer ist, erscheint der Knopf nicht (eine Adresse für Big Quest legt Peter später an; keine private Adresse).

## Nicht in diesem Schritt

- Seite „Evaluations & Aufgabensteuerung“ mit Kopfzeilen-Knopf, Quests freigeben, Rückfragen beim Umschalten, Evaluations-Seite, Ausblick und Meldung des Kindes: Schritt 2.
- ⚙️ Einstellungen, Dialoge (Familie, Profil mit Geburtstag nur Tag und Monat, Freigabe, Sicherung mit „Erreichtes bleibt“ inkl. Abzeichen), 3.21, F-006 B, „Benutzername“ in den Dialogen: Schritt 3.
- Umbenennung „Practise Today“ → „Practice your skills“ und britische → amerikanische Schreibweise: Paket 5.
- Neuland-Zeile über Fragen „🆕 New!“ und Quest-Karte des Kindes: später (Kinderbereich).

## Abnahme

- Funktionsliste (Backlog, „Funktionsliste Elternbereich“) für Übersicht, Fachansicht, Hilfe nach dem Umbau aktualisieren: was wohin gewandert ist, was bis Schritt 2 am alten Ort bleibt.
- Alle bestehenden Tests grün, keiner abgeschwächt; neue Tests für die Helfer (Anzahl frei, Stand-Schild mit Datum, Rangfolge der Hinweisleisten) und für „Aufgaben ansehen speichert nichts“.
- Version **0.161.0-beta**, Release-Hinweis EN und DE, kurzer Eintrag in `docs/konzept/handbuch-notizen.md`.
- **Prüfliste für Peters Test** im PR (höchstens 10 Punkte), z. B. Übersicht mit zwei Leisten in der richtigen Rangfolge; Fachansicht in fester Reihenfolge mit Schildern; „Aufgaben ansehen“ ändert keine Sterne; „Coming up“ → Freigeben → Rückgängig; Hilfe mit Meldungen und Lösungen.
- Eigener Zweig, PR gegen `main`, kein Merge ohne Peters Ja. **Keine Veröffentlichung**; veröffentlicht wird nur über Peters lokalen Chat.
- Bei Unklarheiten nicht raten, sondern nachfragen.
