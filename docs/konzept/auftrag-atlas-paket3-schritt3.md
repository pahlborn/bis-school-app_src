# Auftrag an Atlas: Paket 3, Schritt 3 · ⚙️ Einstellungen und Dialoge

**Status: von Peter am 01.12.2026 zur Umsetzung freigegeben.** **Beginn erst, wenn Schritt 2 gemergt ist** (Fahrplan, Regel 2).

Grundlagen: Klickdummy „Elternbereich Entwurf“ **Version 197** (Seiten 6, 7, 8, 10, 11; Peter stellt ihn bereit), Backlog `docs/konzept/backlog.md` (3.9, 3.16, 3.21, Befund 11 und 18, Einträge vom 30.11. zu den Seiten 6–11, Prüfliste Apple-Vorgaben A5, A10, A1), Fehler-Backlog `docs/fehler-backlog.md` (F-001, F-002, F-003, F-005, F-006), `docs/konzept/textleitlinie.md` (Regel 4, 8, 9, 10). Grundregeln wie in den Aufträgen zu Schritt 1 und 2.

**Vorab (ergänzt 02.12.):** Deinen Bildvergleich `vorlagenabgleich-v1.md` legst du als eigenen kleinen PR unter `docs/styleguide/vorlagenabgleich-0162.md` ins Repo, ohne Code-Änderung. Jeden Befund ordnest du „Inhalt/Funktion“ oder „Gestaltung“ zu; Befunde, die Peters Test von 0.162 blockieren, markierst du gesondert. Funktionsbefunde nimmt Claude mit Peters Ja in Abschnitt G auf; Gestaltungsbefunde gehen an Atlas 2 (Styleguide-Bestandsaufnahme). Die vorlagengetreue Nachbesserung von 0.162 setzt du nicht um. Danach beginnst du mit A.

## A · ⚙️ Einstellungen (Klickdummy Seite 6, Backlog 3.9)

1. Zwei Teile, Unterkapitel aufklappbar: **„Einstellungen für [Name]“** (gilt nur für dieses Kind): Persönliche Einstellungen · Extras · Kalender-Erinnerung (freiwillig) · Sicherung & Daten (mit „noch nie gesichert“ bzw. Datum der letzten Sicherung im Titel) · Zugriff & Freigaben (nur mit Konto). **„Einstellungen für die Familie“** (gilt für alle Kinder und Geräte): Familie (nur mit Konto) · Meine Geräte (nur mit Konto, „Weiteres Gerät verbinden“). „Über Big Quest“ immer sichtbar (Inhalt aus Paket 2, Version aktuell).
2. **Extras:** je ein Schalter, voreingestellt „ein“: Pisolala-Geschichten (mit der vorhandenen Spannungs-Stufe), Jokes (auch zur Begrüßung), Word of the Day, Mystery Question, Explain it to me. Ein ausgeschaltetes Extra erscheint beim Kind und auf der Übersicht nicht mehr.
3. **Kalender-Erinnerung** bleibt wie heute; nur **F-005**: Der Link in der Kalenderdatei nimmt die Adresse, von der Big Quest gerade läuft, statt der festen alten Adresse (Test prüft die erzeugte Datei). Neuentwurf erst in v2.
4. Der zweite Knopf „Abmelden“ unten in ⚙️ entfällt (steht in der Kopfzeile).

## B · Dialog Familie (Klickdummy Seite 7)

1. Kinder mit „🔑 Neues Passwort“, „📄 Daten“, „🗑️ Löschen“; „➕ Kind anlegen“; „➕ Zweiten Elternteil einladen“; offene Einladungen mit „Zurückziehen“; **„🗑️ Mein Konto löschen“** (Apple 5.1.1(v), A10).
2. **Kind anlegen** in drei Schritten: Vorname · Benutzername (3 bis 20 Zeichen: kleine Buchstaben, Ziffern, Punkt oder Bindestrich) · „Wo übt Ihr Kind?“: „📱 Auf einem eigenen Gerät“ (QR-Code, ohne Kamera Benutzername und Startcode) **oder „💻 Auf diesem Gerät“ mit „Auf diesem Gerät anmelden“ (F-002, Lösung B)**: Das Elternteil wird abgemeldet, die erste Anmeldung des Kindes öffnet sich mit dem Startcode. Vorher prüfen und im PR berichten: Abmelden oder nur Elternbereich schließen; Ablauf auf einem Gerät, auf dem schon ein Geschwisterkind übt („Who's here?“). Startcodes nur persönlich zeigen, nie in Protokollen.
3. **Zweiten Elternteil einladen:** Benutzername, QR-Code und Startcode, 7 Tage gültig, „✉️ Als E-Mail-Entwurf sichern“ mit vorheriger Rückfrage „Sie verlassen Big Quest“ (A5).
4. **F-003:** neutrale Texte, z. B. „Die eingeladene Person sieht danach dieselben Kinder wie Sie.“, „Danach wählt die Person ein eigenes Passwort.“; dazu die übrigen Stellen aus F-003 („Don’t calculate for her.“ → „… for your child.“ usw.). Suche nach she/her/er im Quelltext von `index.html` und `src/module` (Aufgaben mit erfundenen Figuren ausgenommen).
5. **„Benutzername“ überall** (Befund 11): alle Stellen mit „Anmeldename“ im Code (DE) angleichen, EN „User name“; Tests mit wörtlichen Texten mit.

## C · Dialog Profil und Schule (Klickdummy Seite 8)

1. **Profil ändern:** Vorname, Nachname (freiwillig), **Geburtstag nur Tag und Monat** (Apple 5.1.4(a); Hinweis „nur Tag und Monat, für den Geburtstagsgruß“), Emoji mit „kein Emoji“ (Eltern können es entfernen). Geburtstagsgruß und „Your birthday is coming in … days“ arbeiten nur mit Tag und Monat. **Gespeicherte Geburtsjahre** (Peter 30.11.; angepasst 02.12., weil signierte Einträge des Abgleichs nicht nachträglich änderbar sind): (a) Das Jahr erscheint nirgends mehr – Anzeige, Geburtstagsgruß, „📄 Daten“, Ansicht der Lehrkraft, neue Sicherungsdateien und neue Schnappschüsse rechnen nur mit Tag und Monat, auch wenn ein alter Eintrag ein Jahr enthält; (b) öffnet ein Elternteil den Elternbereich und enthält der aktuelle Geburtstag ein Jahr, schreibt die App einen neuen Eintrag ohne Jahr (der jüngste Eintrag zählt); (c) signierte alte Einträge bleiben unverändert, ihre Bereinigung erfolgt mit dem Speicherwechsel (Backlog, A4) und wird im PR ausdrücklich als offen ausgewiesen. Tests zu (a) und (b).
2. **Schule und Klasse ändern:** Jahrgangsstufe (Pflicht), Klasse und Schule (freiwillig); Hinweis, wenn es für eine Stufe noch keine Aufgaben gibt.
3. **3.21:** „Angaben löschen“ entfällt; jedes Feld lässt sich leeren; Hinweis „Jedes Feld lässt sich leeren. Alle Daten zusammen löschen Sie unter Familie › 🗑️ Löschen oder unter Über Big Quest › Daten exportieren und löschen.“ `profileDelete` und seine Rückfrage samt Tests anpassen, ohne Prüfungen zu schwächen.
4. Die Schuljahr-Frage auf der Übersicht bleibt (3.18).

## D · Dialog Freigabe und Ansicht der Lehrkraft (Klickdummy Seite 10, Befund 18)

1. **Freigabe erteilen:** Benutzername der Person auf dem heutigen Freigabeweg, Text etwa „Benutzername der Person, die Sie freigeben möchten (z. B. die Lehrkraft)“; **die Prüfung „nur Lehrkräfte und der Admin“ bleibt offen** (Peter 02.12.: fehlende bestätigte Zuordnung von Lehrkraftrolle und Schlüsseln; eigener Sicherheitsauftrag, Backlog A17), kein Text, der sie verspricht, im PR als offen ausweisen; Häkchen „Lernstand · immer dabei“ und „**Evaluations**“ (statt „Schuldaten“), Dauer 1–90 Tage, Zusammenfassung mit „Geburtstag (Tag und Monat)“ statt „Geburtsdatum“; eine neue Freigabe ersetzt eine laufende derselben Person; Protokoll.
2. **Ansicht der Lehrkraft** (Befund 18, Teil 1): dieselben Seiten wie die Eltern, nur lesend – Übersicht, Fachansicht (mit „👀 Aufgaben ansehen“), Evaluations nur mit Häkchen „Evaluations“, Evaluations & Aufgabensteuerung nur zum Anschauen, ⚙️ nicht; oben die Leiste „Lehrkraft-Ansicht · nur lesend · Freigabe bis TT.MM.“. Was davon heute schon besteht, angleichen; was fehlt, im PR benennen. „Antworten des Kindes ansehen“ (Teil B) kommt später mit eigenem Häkchen.

## E · Dialog Sicherung und Zurückspielen (Klickdummy Seite 11)

1. Jetzt sichern, letzte Sicherung, Sicherung zurückspielen mit Rückfrage. Anzeige der Sicherung: „Sicherung vom TT.MM.JJJJ: [n] Antworten · [n] Übungsblätter · [n] Aufnahmen“; Hinweis „Der jetzige Stand wird ersetzt. Sie können das danach einmal rückgängig machen. Erreichte Titel, Sterne, Abzeichen und der Wissensbaum bleiben erhalten. Ein Erstbonus wird nicht erneut vergeben.“ Nach dem Zurückspielen: „✓ Zurückgespielt: … Titel, Sterne und Abzeichen bleiben, wie sie waren.“, „↩️ Zurückspielen rückgängig machen“.
2. **Erreichtes bleibt** (Peter 30.11.): `applyRestore` führt **auch die Abzeichen** zusammen (je Abzeichen der höhere Stand), wie heute schon Titel, Sterne, Wissensbaum und Gesamtzahl. Test dazu.
3. **F-006, Weg B:** Zurückspielen funktioniert auch im Testbau (Ereignisse, `EV_LESEN`, „task 6“); vorher prüfen und berichten, ob ältere Sicherungsdateien weiter lesbar sind.
4. Die drei Meldungen bei unpassender Datei (keine Sicherung von Big Quest · gehört zu einem anderen Kind · beschädigt oder verändert) bekommen feste Nummern im Bereich 5 (3.19): **BQ-5001, BQ-5002, BQ-5003**, mit Einträgen unter „Meldungen und Lösungen“ (Was ist passiert · Was bedeutet das für Ihr Kind · Was Sie tun können). Die Texte entwirfst du nach dem Muster von BQ-1001; Peter sieht sie im PR durch.

## F · Kleiner Fehler im Kinderbereich

**F-001:** Der gewählte Daumen 👍/👎 bei Witz, Pisolala und Word of the Day ist deutlich hervorgehoben, dazu kurz „Thanks!“; ein zweiter Druck auf denselben Daumen ändert nichts. Speichern und „👎 bei einem Witz blendet ihn aus“ bleiben unverändert.

## G · Abweichungen aus Schritt 2 bei Inhalt und Funktion (ergänzt mit Peters Ja, 02.12.)

Gefunden bei Peters Test von 0.162.0-beta. Nur Inhalt und Funktion; die übrige Gestaltung kommt mit dem Paket „Styleguide und Gestaltung“ nach Paket 3.

1. **Fachnamen** wie in der App (`SUBJECTS`): „Maths“, „Science“, „English“, „Deutsch“, „Library & Reading“ – in beiden Sprachen, auch in der Liste der Evaluations (heute dort „Mathe“). Begriffe der Schule bleiben im Original (Textleitlinie Regel 4).
2. **„Quests freigeben“ ohne erfundene Zusätze:** Fach- und Gruppenzeilen zeigen „x von y Quests frei“ (z. B. „Zahlen und Rechnen · 4 von 4 Quests frei“), nicht „4 / 4 neu“ oder „Grade 3 neu“. Der Hinweis „neu“ steht nur an einer Quest als schwächster Hinweis in der Rangfolge Meldung des Kindes › Areas of Development › neu; nach oben wandert nur der wichtigste Hinweis (Backlog 3.8a).
3. **Schalter statt Häkchen** in „Quests freigeben“: Sammelschalter je Fach und Gruppe mit den drei Zuständen ein / teils / aus, je Quest ein / aus (3.8a, Klickdummy Seite 4). „Quests manuell auswählen“ behält die Haken.
4. **Elternbereich ohne den Titel des Kindes:** „Big Quest“ mit Motto steht nur auf der Startseite des Kindes. Der Elternbereich beginnt mit seiner Kopfzeile „Elternbereich · [Benutzer]“, Kind-Auswahl und Navigation (Klickdummy Seite 1). *(Ersetzt am 02.12.2026 mit Peters Ja: Der Elternbereich zeigt oben den großen Titel „Big Quest“ mit Motto wie im Kinderteil, ohne Begrüßung und ohne Zeile mit dem Kind; darunter die Kopfzeile „Elternbereich“. Umsetzung mit Paket S, Teil 3; in Schritt 3 keine Änderung.)*
5. **Ladefortschritt in der eingestellten Sprache** (P02-01, `docs/styleguide/vorlagenabgleich-0162.md`): Ist Englisch eingestellt, erscheint der Fortschritt beim Laden auf Englisch, nicht „x von x geladen“. (Ergänzt mit Peters Ja, 02.12.)
6. **Sprachwechsel ohne Verrutschen** (P02-06): Nach einem Wechsel zwischen English und Deutsch bleibt die Ansicht an derselben Stelle. Die Ursache benennst du im PR. (Ergänzt mit Peters Ja, 02.12.)
7. **Aktiver Fokusmodus sichtbar** (P02-08, VA-02): „Automatisch“ und „Manuell“ unterscheiden sich sichtbar; der aktive Modus ist mit einem vorhandenen Baustein der App hervorgehoben (z. B. wie ein Hauptknopf), keine neuen Farben oder Größen. Die endgültige Gestaltung kommt mit dem Paket „Styleguide und Gestaltung“. (Ergänzt mit Peters Ja, 02.12.)

## Nicht in diesem Schritt

- Umbenennung „Practise Today“ → „Practice your skills“, Kachel 🎯, britische → amerikanische Schreibweise, englische Textdurchsicht: Paket 5.
- Quest-Karte des Kindes und übrige Belohnungen: Paket 4.
- Kalender-Erinnerung neu, BQ-1001 mit automatischem Wiederholen, Testkind-Auswahl: v2.
- Trinkgeld (A15): vor Stufe 3.
- Speicher statt GitHub (A4): Paket 6 bzw. vor Stufe 3.
- Optische Nachbesserung von 0.162 und Umstellung auf zentrale Bausteine: Paket „Styleguide und Gestaltung“ (Fahrplan, Paket S). Neue Elemente in diesem Schritt baust du mit den vorhandenen Bausteinen der App; keine neuen Farben, Schatten oder Größen. Dateien unter `docs/styleguide/` bearbeitet Atlas 2.

## Abnahme

- Funktionsliste im Backlog für ⚙️ und die Dialoge aktualisieren; damit ist Paket 3 vollständig.
- Alle bestehenden Tests grün, keiner abgeschwächt; neue Tests u. a. für: Extras-Schalter, Link der Kalenderdatei, „Auf diesem Gerät anmelden“ (auch mit Geschwisterkind), Geburtstag ohne Jahr und Löschen gespeicherter Jahre, Profil ohne „Angaben löschen“, Abzeichen beim Zurückspielen, Zurückspielen im Testbau, Daumen-Rückmeldung, Ladefortschritt auf Englisch, Ansicht nach Sprachwechsel, sichtbarer aktiver Fokusmodus.
- `docs/fehler-backlog.md`: F-001, F-002, F-003, F-005, F-006 auf „umgesetzt“ setzen.
- Version **0.163.0-beta**, Release-Hinweis EN und DE, Eintrag in `docs/konzept/handbuch-notizen.md`, Prüfliste für Peters Test (höchstens 10 Punkte). **Bildschirmfotos** der geänderten Seiten (Desktop und Handybreite) neben der passenden Seite des Klickdummys im PR; Merge erst nach Vergleich durch Claude und Peters Ja.
- Eigener Zweig, PR gegen `main`, kein Merge und keine Veröffentlichung ohne Peters Ja.
- Bei Unklarheiten nicht raten, sondern nachfragen.
