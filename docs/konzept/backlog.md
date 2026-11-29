# Backlog – gesammelte Entscheidungen und Ideen

Stand 28.11.2026 · **Backlog = Sammlung, kein Umsetzungsauftrag.** Hier stehen Entscheidungen, Ideen und Prüfpunkte, für alle Agenten lesbar – vor allem aus Peters Durchsicht des Klickdummys (claude.ai-Artefakt „Elternbereich Entwurf“), damit nichts verloren geht. In einen Auftrag an Atlas kommen sie erst, wenn Peter „Auftrag schreiben“ sagt (`docs/konzept/fahrplan.md`, Regel 3). Der Name im Klickdummy ist ein Platzhalter: **[Name]** = Name des Kindes.

## Paket 2 · Rechtliche Bereinigung

Bereits festgehalten in `docs/konzept/leitbild.md` (Textdurchsicht) und im Backlog von `docs/konzept/auftrag-atlas-elternbereich.md`:
- IB/PYP/Learner Profile aus Produkttexten entfernen; Motto der Schule „Believe. Inspire. Succeed.“ durch „Be curious. Be brave. Keep growing.“ ersetzen (Startbildschirm, Geburtstag, Übungsblatt).
- „Über Big Quest“: „Big Quest ist ein spielerisches Übungsangebot für Kinder im Grundschulalter …“; Zeile „Aufgaben für: Grade 3“ (später freigegebene Stufen; Lizenzfrage zurückgestellt). Jahrgangsstufe des Kindes in den Persönlichen Einstellungen, Hinweis bei Stufe ohne Aufgaben dort.
- Wichtiger Hinweis: alle sechs Sätze laut Leitbild.
- Abzeichen umbenennen: Brave Spark, Problem Solver, Creative Cookie, Amazing Attitude, Unplugged Hero, Curiosity Champion, Mission Finisher, Practice Pro (vor der Umsetzung mit Kindern testen; Regel „Name ohne Steigerung“ offen).
- Offen: Überschrift „Learner Profile Attributes“ in den Evaluations behalten oder umbenennen.

## Paket 3 · Elternbereich neu (ersetzt A, D und E)

| Nr. | Eintrag | Stand |
| --- | --- | --- |
| 3.1 | **Übersicht „Auf einen Blick · [Name]“** wie heutiges `glanceHTML`: Seit Ihrem letzten Besuch (Aufgaben, Abzeichen, Titel, geschlossene Learning goals), Titel mit nächstem Ziel, Das gelingt, Daran arbeiten wir, Idee für zu Hause; rechts klein „Ihr letzter Besuch: Wochentag, Datum“; Quests in den Zeilen sind Links in ihr Fach (kein gemeinsamer „Mehr dazu“-Link). „Daily Quick Tip“ entfällt. Titel aus „Wo steht [Name]?“ in den Blick. | entschieden |
| 3.2 | **„Was [Name] gefällt“ bleibt** (letzte Daumen zu Pisolala, Joke, Word of the Day, Mystery Question; 👎 bei Witz „kommt nicht wieder“). Abschnitt E angehalten. | entschieden |
| 3.3 | **Explain it to me** auf der Übersicht (Karte heißt künftig so, DE und EN). | entschieden (Backlog) |
| 3.4 | **Sprachwahl als Flaggen** 🇩🇪/🇺🇸 wie heute (`flagsHTML`, eigene Grafiken), nicht als Text. | entschieden |
| 3.5 | **„👋 Neu hier?“** auf der Übersicht führt zu „Erste Schritte“ statt zum Konzept (`newHereLine`). Prüfen: verträgt sich mit „höchstens zwei Tipp-Leisten“ (Abschnitt F). | entschieden |
| 3.6 | **Hilfe in drei Stufen:** „Erste Schritte“ (7 Schritte: Kind anlegen – eigenes Gerät per Start-QR-Code oder „Auf diesem Gerät anmelden“, weitere Kinder, zweiten Elternteil einladen · Profil und Schule (freiwillig, meist trägt das Kind es selbst ein) · Evaluation übernehmen (freiwillig, das Kind kann sofort loslegen) · Fokus ansehen (freiwillig) · Kalender-Erinnerung (freiwillig) · Lehrkraft freigeben (freiwillig) · Regelmäßig sichern), „Kurz beantwortet“ (12 Fragen, je „Mehr im Handbuch ›“, inkl. Swift Playgrounds solange genutzt), „Mehr erfahren“ (Handbuch: Steuerung, Belohnungen, Evaluations, Daten und Sicherheit), „📖 Leitgedanken von Big Quest“ mit Motto. „Gerät verbinden“ steht nicht in der App-Hilfe (wer sie liest, ist schon verbunden), sondern im Handbuch und in der Einladung. Hilfe kurz und knapp; Bildfolgen nur im Handbuch. | entschieden |
| 3.7 | **Anmeldung:** sichtbarer Zwischenschritt „⏳ Connecting this device …“ bis „✅ Device connected – please log in“; im Elternbereich „⏳ Der Lernstand Ihrer Kinder wird geladen …“ statt „Daten auf dem Gerät des Kindes. Sie sehen sie dort.“ (`myKidsNote`, Tester-Rückmeldung). Vorhandene Logik nutzen (`#kidWait`, `renderVerbinden`). Die Hilfe auf dem Startbildschirm („❓ Help“, beginnt mit „The first time: open the link of your invitation …“) bleibt wie sie ist; sie deckt das erste Verbinden ab (Peter, 28.11.: Gutes nicht umbenennen). | Zwischenschritt und Laden entschieden |
| 3.8 | **Verwalten** (Seite 4): nur Evaluations, 🎯 Aufgabensteuerung, Übungsblätter. Aufgabensteuerung: Fokusthemen mit Gründen (Learning goal, Areas of Development, Übungsstand RS/C), weitere Learning goals, abgeschlossene; Schalter „Learning-goal-Übungen beimischen · eins zur Zeit“. Schalter Automatisch/Manuell einmal unter Verwalten mit „8 Aufgaben je Runde · eine Einstellung für alle Fächer“ (Peter 29.11.: behalten); **Rückfrage in beiden Richtungen** (Peter 29.11.; heute schaltet `setFocusMode` ohne Rückfrage, Manuell → Automatisch löscht die eigene Auswahl): Text vorgeschlagen, siehe unten. Kein Zusatz „· Learning goal“ am Kärtchen „🎯 Im Fokus“ (steht schon in der Zeile darunter). | Aufbau entschieden |
| 3.8a | **Quests freigeben** (heute „Ausblick: Themen für später“ in der Fachansicht, `WORLDS[…].preview`, Liste `unlocked`): gehört zur Aufgabensteuerung unter Verwalten, eine Stelle. Muster (Peter 28.11., Klickdummy Version 148): höchstens drei Ebenen Fach › Gruppe › Quest; Gruppe freiwillig (kleines Fach = einfache Liste); jede Ebene zuklappbar mit „x von y frei“ und Sammelschalter (ein / teils / aus). Alles Inhaltliche kommt aus den Daten, nicht aus der Oberfläche: Reihenfolge der Quests, Gruppennamen, Startpaket (zum Start frei), Jahrgangsstufe (aus dem Profil). Keine Units aus Schulbüchern; eigene Reihenfolge. Quest-Zeile: Name, kurze Beschreibung, Schalter, höchstens ein Hinweis in der Rangfolge Meldung des Kindes › Areas of Development › neu; nach oben (Gruppe, Fach, Blocküberschrift) wandert nur der wichtigste Hinweis. Kind meldet im Ausblick „Hatten wir schon“, Eltern sehen die Meldung mit „Freigeben“ / „Nicht jetzt“. Evaluation bleibt freiwillig, das Kind übt sofort mit dem Startpaket. Für Inhalte (z. B. Klasse 3): je Quest Gruppe, Position, Startpaket ja/nein, ein Hauptstandard und höchstens ein bis zwei Nebenstandards. Später: Gruppe „Wiederholung“ des Vorjahres, standardmäßig frei. Offen: Sammelschalter auf Fach-Ebene (sperrt oder öffnet mit einem Tipp alles, auch das Startpaket) – vorerst so belassen; eine gemeinsame Liste mit „Quests manuell auswählen“ (Zustände gesperrt · frei · im Fokus) – noch nicht entschieden. | entschieden (Klickdummy), Details offen |
| 3.8b | **Lücken in der Steuerung (Analyse 28.11.):** (1) Nennt die Lehrkraft ein noch nicht freigegebenes Thema in den Areas of Development oder als Learning goal, fällt es heute still aus Fokus und Learning-goal-Übungen (`cleanFocus` und `schoolEvaluationQuestions` filtern `isLocked`) – neu: Hinweis beim Thema „Die Lehrkraft nennt dieses Thema … Erst nach der Freigabe übt Big Quest es mit.“ (2) Ohne Evaluation nimmt der Fokus eine feste Liste von acht Themen (`FOCUS`), passend nur für eine Klasse – für andere Familien unklar; Vorschlag: Fokus dann aus dem Übungsstand oder ein Hinweis „Startauswahl, bis die erste Evaluation übernommen ist“. (3) Bei manuellem Fokus wirken neue Evaluations nicht – Hinweis anbieten. (4) Learning goals pausieren bei manuellem Fokus (siehe 3.12). | (1) im Klickdummy, (2)–(3) Vorschlag |
| 3.9 | **⚙️ Einstellungen** (Seite 6): „Einstellungen für [Name]“ (Persönliche Einstellungen · Extras · Kalender-Erinnerung · Sicherung & Daten mit „noch nie gesichert“ im Titel · Zugriff & Freigaben (nur mit Konto)) und „Einstellungen für die Familie“ (Familie · Meine Geräte), Unterkapitel aufklappbar; „Über Big Quest“ immer sichtbar. Extras-Schalter laut Backlog. | entschieden |
| 3.10 | **Fachansicht** (Entwurf 2d): Kennzeichen rechts, Stufen 12 px, Schrittleiste farbig (Evaluation · Übt · M erreichen/erreicht · Gehalten; „Gehalten: 5 von 6 beim ersten Versuch richtig“), Balken mit C 50 % / M 80 %, „Details zum Übungsstand“ aufgeklappt; Zeile „Assessment“ mit „Evaluation 05.11. ›“. | entschieden |
| 3.11 | **„So können Sie [Name] helfen“:** Ziel zuerst; Prüfpunkt „Hier übt [Name] noch“ (Aufgabenart mit niedrigster Quote, mind. 3 Aufgaben, unter 50 %, plus Beispiel; zuerst zählen); Texte nach Textleitlinie Regel 8 als Angebot (statt „Darauf achten“); fachliche Prüfung durch eine Lehrkraft vor der Beta, ohne sichtbaren Hinweis. | entschieden, Texte offen |
| 3.12 | **Learning-goal-Knöpfe:** „Dieses zuerst üben“, „Nicht mehr extra üben“, „Wieder extra üben“ (auch nach Schließen durch Eltern); Zustände „wird extra geübt“, „kommt danach dran“, „abgeschlossen“; bei manuellem Fokus „pausiert“. | Backlog |
| 3.13 | **Regeln für die Umsetzung:** Stufenfarben immer voll, helle Töne nur für Hervorhebungen; jede angezeigte Zahl aus vorhandener Funktion oder kleinem Helfer mit Test; Begriffe „Assessment“ (Teil der Lehrkraft) und „Evaluation“ (einzelne Bewertung mit Datum). | entschieden |
| 3.14 | **Texte kindneutral:** allgemeine Texte „Ihr Kind“, Name nur wo Daten eines Kindes gezeigt werden; keine Pronomen „sie/er/ihr/sein“ für das Kind. Als Regel 9 in `textleitlinie.md` aufgenommen (Peter 29.11.). | entschieden |
| 3.15 | **Funktionen erhalten:** Vor dem Umbau eine Funktionsliste aller Knöpfe und Dialoge des Elternbereichs (heute → neu); nichts verschwindet ohne Peters Entscheidung; alle bestehenden Tests bleiben grün, keiner wird abgeschwächt. Vorschlag: Paket 3 in drei Schritten (Übersicht und Hilfe · Verwalten und Evaluations · ⚙️ Einstellungen), je Schritt kurze Prüfliste für Peters Test. Übergabe: was der Klickdummy festlegt · was bleibt wie in der App · Platzhalter (Daten, [Name], Emoji-Flaggen) nicht übernehmen. Funktionsliste siehe unten. | drei Schritte entschieden (Peter 29.11.); Auftrag erst nach „Auftrag schreiben“ |
| 3.16 | **Dialoge zum Bearbeiten** noch zu entwerfen, in zeitlicher Reihenfolge: Gerät verbinden · Familie · Profil und Schule · Evaluation übernehmen · Quests manuell auswählen · Kalender-Erinnerung · Freigabe erteilen · Sicherung und Zurückspielen. | offen |
| 3.17 | **Start auf Englisch** und englische Textdurchsicht (Backlog); Klickdummy auf Englisch, wenn fertig (Paket 5). | Backlog |
| 3.8c | **Rückfrage beim Umschalten des Fokus (Peter 29.11.):** Automatisch → Manuell: „Sind Sie sich sicher? Mit Manuell wählen Sie die Fokusthemen selbst. Big Quest passt sie nicht mehr an und übt Learning goals nicht extra.“ [Manuell wählen] [Abbrechen] · Manuell → Automatisch: „Sind Sie sich sicher? Ihre Auswahl wird verworfen, Big Quest übernimmt die Aufgabenverwaltung und -steuerung.“ [Ja, automatisch] [Abbrechen]. Langfassung in der Hilfe („Wie wählt Big Quest die Aufgaben aus?“) und in `handbuch-notizen.md`. | entschieden |
| 3.18 | **Hinweisleisten auf der Übersicht (Peter 29.11.):** Datenumzug und Schuljahr-Frage erscheinen immer und zählen nicht mit; von „👋 Neu hier?“, Sicherungs-Tipp und Übungsblatt-Tipp höchstens zwei gleichzeitig, Rangfolge Neu hier › Sicherung › Übungsblätter; die dritte wartet. Schuljahr: fester Beginn 1. August (`schoolYearOf`), keine eigene Einstellung; stimmt die Stufe nicht, ändern Eltern oder Kind sie unter Schule und Klasse. | entschieden |
| 3.19 | **Kapitel „🛠️ Meldungen und Lösungen“ in der Hilfe (Peter 29.11., Klickdummy Version 149):** jede Fehlermeldung bekommt eine feste Nummer „BQ-“ + 4 Ziffern, erste Ziffer = Bereich (1 Daten auf dem Gerät · 2 Anmelden, Konto, Gerät verbinden · 3 Abgleich · 4 Evaluation übernehmen · 5 Sicherung und Zurückspielen); Nummern werden nie neu vergeben. Meldeleiste mit Nummer, Knopf zur Lösung und „Mehr dazu ›“ zum Eintrag. Eintrag: Was ist passiert · Was bedeutet das für Ihr Kind · Was Sie tun können · „✉️ Per E-Mail melden“ (öffnet das Mailprogramm mit Nummer, Version, Gerät, Browser, Datum, freiem Feld; keine Daten des Kindes; Eltern sehen den Text vor dem Absenden). Eigene E-Mail-Adresse für Big Quest legt Peter später an (ggf. eigene Domain); keine private Adresse in der öffentlichen App. Kapitel und jeder Eintrag auf- und zuklappbar, Kapitel startet zugeklappt (Peter 29.11., Klickdummy Version 150). Erster Eintrag **BQ-1001** Datenaktualisierung (`migrNote`/`migrLine`): Leiste „⚠️ Datenaktualisierung konnte nicht vollständig durchgeführt werden. (BQ-1001) [Erneut versuchen] · Mehr dazu ›“ statt „Datenumzug nicht abgeschlossen“. **Für Atlas nach Paket 3:** alle Fehlermeldungen im Code sammeln, nummerieren und als Einträge beschreiben. | entschieden, Katalog nach Paket 3 |

### Funktionsliste Elternbereich: heute → Klickdummy (Abgleich 28.11., zu 3.15)

Stand Code: `main` (0.152.9-beta). „bleibt“ = gibt es heute und im Klickdummy · „ändern“ = gibt es, kommt an andere Stelle oder in neue Form · „neu“ = fehlt im Code · „nicht im Klickdummy“ = gibt es heute, Klickdummy zeigt es nicht – entfällt nur mit Peters Entscheidung (3.15).

| Bereich | heute im Code | Klickdummy | Stand |
| --- | --- | --- | --- |
| Kopfzeile | Elternbereich · Benutzer, Kind-Auswahl (ab 2 Kindern, Testkinder als eigene Gruppe), Flaggen, ❓ Hilfe, ⚙️, Abmelden/Sperren (`parentHeaderHTML`) | Kind, Flaggen, Hilfe, Verwalten, ⚙️, Abmelden | bleibt; „Verwalten“ neu als eigener Knopf |
| Kopfzeile | Zeile „Hier stehen Testdaten“ mit „▶ Als Testkind spielen“; Abgleich-Zeile (Konten) | – | nicht im Klickdummy |
| Übersicht | Hinweiszeilen: Datenumzug, Sicherung („Jetzt sichern“), offenes Übungsblatt, Schuljahr-Frage, „Neu hier?“ (zum Konzept) | Tipps Übungsblätter und Sicherung, „👋 Neu hier?“ → Erste Schritte | ändern (3.5); Datenumzug und Schuljahr-Frage nicht im Klickdummy |
| Übersicht | Learning-goal-Übersicht („n Learning goals: … gehalten · … in Arbeit“, `gapOverviewHTML`) | – | nicht im Klickdummy |
| Übersicht | „Auf einen Blick“ mit Knopf „Mehr dazu → Fach“ (`glanceHTML`) | „Auf einen Blick“, Quests als Links, „Ihr letzter Besuch“ | ändern (3.1) |
| Übersicht | Fach-Kacheln mit Punkten, Zusammenfassung, Farblegende | „Wo steht [Name]?“ mit Fächern und Legende | ändern |
| Übersicht | „Was [Name] gefällt“ (Daumen), „Explain it“ | gleich | bleibt (3.2, 3.3) |
| Übersicht, Kapitel | „Das Big Quest Konzept“ (`aboutSectionsHTML`) | – (Hilfe „Mehr erfahren“ → Handbuch) | nicht im Klickdummy; laut Entscheidung 24.11. bleibt der Konzepttext, bis das Handbuch abgeglichen ist |
| Übersicht, Kapitel | „🤝 So unterstützen Sie Ihr Kind“ (`supportGuideHTML`) | Hilfe-Frage „Wie kann ich mein Kind unterstützen?“ und je Quest „So können Sie [Name] helfen“ | ändern |
| Übersicht, Kapitel | „🛠 Administration“ (nur Admin) | – | nicht im Klickdummy; muss bleiben |
| Übersicht, Kapitel | „🏫 Evaluations“ (`schoolHTML`) | Verwalten › Evaluations, Unterseite Evaluations | ändern (3.8) |
| Übersicht, Kapitel | „Übungsblätter“ (`sheetsPageHTML`, Verwerfen) | Verwalten › Übungsblätter | ändern (3.8) |
| Fachansicht | Quest-Karten: Stand Big Quest, Evaluation-Kärtchen, Gründe (Schule, Learning goal, Übungsbedarf), Anzahl Aufgaben, „So helfen“, Grundlage, Knopf „📄 Übungsblatt“ | Entwurf 2d: Assessment-Zeile, Schrittleiste, Balken C 50 %/M 80 %, Details, „So können Sie [Name] helfen“, „📄 Übungsblatt“ | ändern (3.10, 3.11) |
| Fachansicht | Umschalter Fokus „Automatisch/Manuell“ auf jeder Fachseite, obwohl er für alle Fächer gilt; Fokus-Schalter je Quest | Verwalten › Practise Today „Automatisch/Manuell“ einmal; „Quests manuell auswählen“ | ändern (3.8) |
| Fachansicht | „Ausblick: Themen für später“ mit Freigabe-Schaltern je Fach | Verwalten › „Quests freigeben“ | ändern (3.8a) |
| Fachansicht | Learning goals im Schulblock mit Knöpfen (aktiv setzen, schließen, offen halten) | Verwalten › Aufgabensteuerung, Knöpfe nach 3.12 | ändern (3.12) |
| Verwalten | – | „Learning-goal-Übungen beimischen · eins zur Zeit“, Gründe-Legende, Meldung „Hatten wir schon“ | neu (3.8, 3.8a) |
| ❓ Hilfe | alter Leitfaden für Erwachsene (`guideAdultFor`) | Erste Schritte (7), Kurz beantwortet (12), Mehr erfahren, Leitgedanken | ändern (3.6) |
| ⚙️ Für [Kind] | Pisolala-Spannung (`storyCapHTML`), Kalender-Erinnerung, Name und Geburtstag, Schule und Klasse/Schuljahr | Persönliche Einstellungen · Extras · Kalender-Erinnerung | ändern; Extras-Schalter für Jokes, Word of the Day, Mystery Question, Explain it neu (3.9) |
| ⚙️ Sicherung & Daten | Jetzt sichern, Zurückspielen aus Datei, Rückgängig nach Zurückspielen | gleich, „noch nie gesichert“ im Titel | bleibt; Titelzusatz neu |
| ⚙️ Zugriff & Freigaben | Freigaben für Lehrkraft/Admin (1–90 Tage, Lernstand, optional Schuldaten) | gleich | bleibt |
| ⚙️ Familie, Meine Geräte | Elternteil einladen, Kind anlegen (nur QR, F-002), Passwort; Geräte mit Entfernen | gleich, „Weiteres Gerät verbinden“ | bleibt; F-002 offen |
| ⚙️ Über Big Quest | Version, Daten exportieren und löschen, Datenschutz | Text „spielerisches Übungsangebot …“, „Aufgaben für: Grade 3“, „Nach neuer Version suchen“, Datenschutz, Impressum, Hinweis | ändern (Paket 2) |
| ⚙️ Ende | Abmelden/Sperren | – | nicht im Klickdummy (Abmelden steht in der Kopfzeile) |

Entscheidung Peter 28.11. zu „nicht im Klickdummy“: **bleiben** – Konzept-Kapitel (bis das Handbuch abgeglichen ist), Testdaten-Zeile mit „▶ Als Testkind spielen“, Abgleich-Zeile, Hinweise Datenumzug und Schuljahr-Frage, Administration (nur Admin). **Entfallen** – Learning-goal-Übersicht auf der Übersicht (steht unter Verwalten) und zweiter „Abmelden“-Knopf unten in ⚙️ (steht in der Kopfzeile).

## Paket 4 · Karriereleiter

- **Leitbild der Belohnungen (Peter 28.11.):** ⭐ Sterne „Diese Runde hat sich gelohnt.“ · 🏅 Abzeichen „So lerne ich.“ (Mut, Neugier, Ausdauer, unabhängig vom Ergebnis) · 🌳 Wissensbaum „Ich wachse.“ (sichere Quests im Schulstoff und bei Gewohnheiten, Blüten für Entdeckungen) · 🧭 Titel „Das kann ich.“ (Leistung im Schulstoff). Muss ins Handbuch (siehe `handbuch-notizen.md`).
- **Entscheidungen zu den Befunden der Analyse vom 28.11.** (Grafik „Belohnungen in Big Quest“, Entwurf für das Handbuch):

| Nr. | Befund | Entscheidung |
|---|---|---|
| 1 | Motto der Schule auf Startbildschirm und Geburtstag | Paket 2 (Ersatz durch eigenes Motto) |
| 2 | Amazing Attitude (Glow) für einen Tipp, ohne Tagesgrenze | bleibt vorerst so |
| 3 | Unplugged Hero: Idee nur nach Runden außerhalb von Practise Today, Zufall 1 von 4 | ändern: Idee einmal am Tag nach der ersten Runde, egal welche; nach Practise Today unter der Glow-Frage; „I did it!“ bleibt sofort antippbar |
| 4 | Ungleiches Tempo, Combos doppelt | ändern: Problem Solver höchstens 1 pro Runde; Herausforderung in Number Combinations zählt nur für Creative Cookie; Practice Pro bleibt (50/150 Tage) |
| 5 | Curiosity Champion schon beim Start einer neuen Quest | ändern: zählt erst, wenn die erste Runde in der neuen Quest beendet ist (Ergebnis egal) |
| 6 | Sternenregen feste Schwelle 6, Bonusstern zählt mit | Code bleibt; Konzepttext anpassen: „ab 6 Sternen in einer Runde; der Bonusstern zählt mit“ |
| 7 | Ein Konfetti für mehrere Anlässe (Sternenregen, Titel, Geburtstag, Checkliste) | bleibt; jeder Anlass hat schon einen eigenen Text |
| 8 | Titel und Baum zählen den Stand aus der Evaluation als sicher | bleibt so |
| 9 | Me as a Learner und Events zählen für Titel, nicht im Baum | ändern: eigene Äste am Wissensbaum; zählen nicht mehr für den Titel |
| 10 | Zweiter Versuch zählt für Sterne und Abzeichen | bleibt; im Handbuch erklären (für den Übungsstand zählt nur die erste Antwort) |

- **Titel folgen dem Schuljahr (Peter 28.11.):** Schwellen als Anteil aller Quests der Jahrgangsstufe in den Fächern, auch der noch nicht freigegebenen; Startwerte Investigator 10 %, Scientist 25 %, Professor 50 %, Legend 80 %; Breite (Fächer) und E wie heute; erreichte Titel bleiben. Prozentwerte im Test mit Kindern prüfen. Grund: feste Zahlen werden mit jeder neuen Quest leichter; die höchsten Titel waren nach wenigen Wochen erreichbar.
- **Vorschlag, offen:** eigene Titelleiter je Schuljahr (im neuen Jahr wieder Explorer, Titel des Vorjahres bleiben sichtbar, z. B. „Grade 3 · Legend“).
- **Vorschlag, offen:** Zeile auf der Quest-Karte des Kindes mit dem höchsten je erreichten Stand: 🌱 „Growing – keep going!“ (gespielt, noch nicht sicher) · 🍃 „Secure since …“ (mindestens einmal M) · 🍎 „Extending since …“ (mindestens einmal E); nie gespielt: wie heute „New!“.
- Offen: Regel „Name ohne Steigerung“; Stufennamen der Abzeichen (schlicht/Silber/Gold oder z. B. Seed → Sprout → Bloom).

## Grundsätze (schon gültig)

Leitbild Grundsätze 1–12, Textleitlinie Regeln 1–8, Fahrplan, Beta-Regel – siehe die jeweiligen Dokumente.

## v2 · später

- BQ-1001 Datenaktualisierung: bei einem Fehlschlag automatisch bis zu dreimal bei den nächsten Starts erneut versuchen, erst danach die Leiste zeigen (Peter 29.11.: „kommt in den Backlog für v2“).
