# Fahrplan der Änderungen

Stand 03.12.2026 · Peters Vorgabe: Änderungen in sinnvoller Reihenfolge und sinnvollen Paketen, damit das Projekt nicht aus den Fugen gerät.

## Regeln

1. **Ein Paket = ein Auftrag an Atlas = eine Freigabe durch Peter.** Was nicht in einem freigegebenen Paket steht, wird nicht umgesetzt.
2. **Nacheinander, nicht nebeneinander.** Pakete, die dieselben Dateien ändern (vor allem `index.html`), laufen nie gleichzeitig.
3. **Erst entscheiden, dann beauftragen.** Ein Paket geht erst an Atlas, wenn alle Fragen darin entschieden sind (Klickdummy, Texte, Namen).
4. **Neue Ideen kommen in den Eingang** (unten), nicht in ein laufendes Paket.
5. **Jedes Paket nennt die Grundsätze aus `docs/konzept/leitbild.md`,** denen es dient, und hält sich an `docs/konzept/textleitlinie.md`. **Jedes Paket ergänzt das Anwenderhandbuch** um das, was es in Big Quest ändert (Notizen genügen, bis das Handbuch steht).
6. **Kein langer Umbau-Zweig.** Jedes Paket hat einen eigenen kurzen Zweig mit PR und Tests; main ändert sich nur nach Peters Ja. Veröffentlicht wird nur über Peters lokalen Chat mit Freigabe, nie automatisch.
7. **Sicherungspunkte:** vor dem Umbau und vor jeder Veröffentlichung ein Sicherungszweig `sicherung/…` auf genau dem Stand, der live ist oder live geht.
8. **Backlog pflegen (Peter, 28.11.):** Ergänzungen von `docs/konzept/backlog.md`, `docs/fehler-backlog.md` und `docs/konzept/handbuch-notizen.md` darf Claude ohne Rückfrage mergen – sie sind Sammlung, kein Auftrag. Aufträge, Regeln und Änderungen an Leitbild, Textleitlinie oder diesem Fahrplan nur mit Peters ausdrücklichem Ja.

## Sicherungspunkte

Seit dem 28.11.2026 nach der Bestandsaufnahme vom 27.11. angelegt (Git-Tags lassen sich aus dieser Umgebung nicht hochladen, deshalb Zweige; nicht löschen, nicht verschieben):

| Zweig | Stand | bedeutet |
| --- | --- | --- |
| `sicherung/stand-test-0.152.8` | `6b14cc1` (Merge #245) | Quellstand des Testsystems big-quest-test.github.io, 0.152.8-beta, veröffentlicht 24.11.2026 15:51 (Veröffentlichungs-Commit `18f9b83` im Auslieferungs-Repo) |
| `sicherung/stand-alt-test-v148` | `b24890c` | Quellstand der alten Testadresse, Legacy v148, Build 06.11.2026 07:14 |
| `sicherung/vor-umbau-2026-11-28` | `81b5a96` (Merge #250) | main vor dem Umbau, Quellstand 0.152.9-beta |
| `sicherung/stand-test-0.152.9` | `81b5a96` (Merge #250) | Quellstand des Testsystems, 0.152.9-beta mit den Quest-Kennzeichen (J), veröffentlicht am 28.11.2026 (Veröffentlichungs-Commit `07830de`, `--live-pruefen` gleich, 1.279/1.279 Tests) |
| `sicherung/stand-test-0.160.0` | `865202f` (Code wie Merge #315, `e5f4c2a`; danach nur `docs/`) | Quellstand des Testsystems, 0.160.0-beta mit Paket 2, veröffentlicht am 30.11.2026 (Veröffentlichungs-Commit `85746ec`, `--live-pruefen` gleich, 1.288/1.288 Tests; Motto, Abzeichen und „Über Big Quest“ geprüft) |
| `sicherung/stand-test-0.161.0` | `4a691b9` (Merge #333) | Stand vor der Veröffentlichungsprüfung am 01.12.2026; wegen drei Testfehlern nicht veröffentlicht. Dieser Sicherungspunkt bleibt unverändert. |
| `sicherung/stand-test-0.161.0-freigabe` | `a8d6387` (Merge #334; enthält #333) | Quellstand des Testsystems, 0.161.0-beta mit Paket 3, Schritt 1 und freigegebener Adventskorrektur, veröffentlicht am 01.12.2026 (Veröffentlichungs-Commit `13867f4`, `--live-pruefen` gleich, 1.307/1.307 Tests). |
| `sicherung/stand-test-0.161.1` | `b49ac90` (Merge #340) | Quellstand des Testsystems, 0.161.1-beta mit den elf Nachbesserungen zu Paket 3, Schritt 1, veröffentlicht am 01.12.2026 (Quelle `b49ac90`, Veröffentlichung `b92bc5d`, `--live-pruefen` gleich, 1.323/1.323 Tests auf unverändertem Main; unabhängige Branch-QA PASS, öffentliche Dateien und DE/EN-Browserprüfung bestanden). |
| `sicherung/stand-test-0.162.1` | `6106e06` (Merge #345; enthält #344 und #343) | Quellstand des Testsystems, **0.162.1-beta** mit Paket 3, Schritt 2 und bebilderter Nussknacker-Geschichte im Adventskalender, veröffentlicht am **01.12.2026** (Veröffentlichungs-Commit `5dd71dc`, `--live-pruefen` gleich, **1.366/1.366 Tests auf genau diesem Main**; unabhängige Quellen-QA PASS, alle fünf öffentlichen Dateien bytegleich zum Build, EN/DE-Elternansichten und Kinderkalender mit 24 lokal decodierten Bildern geprüft). |
| `sicherung/stand-test-0.165.0` | `0aa8c05` (Merge #381; enthält #379) | Quellstand des Testsystems, **0.165.0-beta** mit Paket S, Teil 3, Schritt 1 (Gestaltung) und Schritt 2 (Aufbau des Elternbereichs), veröffentlicht am **03.12.2026** (Auslieferungs-Commit `c6cadb4`, `--live-pruefen` gleich, vollständige **1.395/1.395 Tests mit CI-Parallelität 3**, 18/18 Bauprüfungen; alle fünf öffentlichen Dateien bytegleich zum Build, sechs anonyme Browseransichten und 24 decodierte Adventsbilder). |
| `sicherung/stand-test-0.165.1` | `fa488ab` (Merge #385; geprüfter Quellbaum identisch mit `7c5b26e`) | **0.165.1-beta**, 28 Styleguide-Nachbesserungen und erneuter Gesamtabgleich, veröffentlicht am **04.12.2026** auf dem Testsystem. Auslieferung `63adc66`, `--live-pruefen` gleich; 1.426/1.426 Tests auf dem identischen Quellbaum, 18/18 Bauprüfungen, fünf öffentliche Dateien bytegleich, sechs anonyme Browseransichten und 24 decodierte Kalenderbilder. [Abnahme](../pruefung/styleguide-ui-korrektur-01651/abnahme.md). |
| `sicherung/stand-test-0.165.2` | `0d150b2` (Merge #387; App-/Testdateien wie freigegebener PR-Kopf `17d8082`, zusätzlich zwei Konzeptdateien auf main) | **0.165.2-beta**, weitere Styleguide-Nachbesserungen einschließlich H01–H04, veröffentlicht am **07.12.2026** auf dem Testsystem. Auslieferung `598463d`, `--live-pruefen` gleich; 18/18 Bauprüfungen, fünf öffentliche Dateien bytegleich, acht anonyme Browseransichten. PR-CI 1.436/1.436; zusätzlicher Main-Lauf 1.435/1.436, anschließend unveränderte gesamte betroffene Testdatei 9/9; erster roter Lauf bleibt dokumentiert. [Veröffentlichungsnachweis und Grenzen](https://github.com/pahlborn/bis-school-app_src/pull/387#issuecomment-7476934864). |
| `sicherung/stand-test-0.166.0` | `de7ef7e` (Merge #396; Quellbaum wie geprüfter PR-Kopf `8f1ebd1`) | **0.166.0-beta**, App-Angleichung an Lieferung 6 und Abgleich-/Ladekorrekturen einschließlich F-011, veröffentlicht am **10.12.2026** auf dem Testsystem. Auslieferung `849d951`, `--live-pruefen` gleich; vollständiger Main-Lauf **1.484/1.484**, 18/18 Bauprüfungen, fünf öffentliche Dateien bytegleich, acht anonyme Browseransichten. [Veröffentlichungsnachweis](../pruefung/lieferung6-01660/veroeffentlichung-20261210.md). |
| `sicherung/vor-ui-v4-2026-12-04` | `fa488abe3ffe6b150f37c2550b5442649364dee3` | Sicherung des veröffentlichten Quellstands 0.165.1-beta vor dem V4-Umbau; am 04.12.2026 erstellt und gepusht. |

Der Quellstand des bisherigen Produktivsystems (Legacy v148, Veröffentlichung `7a988ef` vom 06.11.2026 06:40) ist nicht eindeutig belegt und hat deshalb keinen Sicherungspunkt.

## Stand der bisherigen Aufträge (`docs/konzept/auftrag-atlas-elternbereich.md`)

| Abschnitt | Stand | weiter |
| --- | --- | --- |
| C Begriffe, G Sicherungs-Hinweis | umgesetzt (#245) | – |
| J Symbole bei der Quest-Auswahl | umgesetzt (#248) | – |
| B Evaluations-Seite, F Übungsblätter unter „Verwalten“, H Fächerzeilen | freigegeben, nicht umgesetzt | dürfen weiterlaufen; passen zum neuen Klickdummy |
| **E „Was deinem Kind gefällt“ entfällt** | freigegeben, nicht umgesetzt | **angehalten (28.11.):** der neue Klickdummy behält den Abschnitt („Was Mia gefällt“) → Paket 3 |
| **A Fokus** | freigegeben, nicht umgesetzt | **angehalten:** wird durch die Aufgabensteuerung im neuen Klickdummy (Seite 4) ersetzt → Paket 3 |
| **D „Verwalten“ statt „Einstellungen“** | freigegeben, nicht umgesetzt | **angehalten:** ersetzt durch die Trennung „Verwalten“ (Evaluations, Aufgabensteuerung, Übungsblätter) und „⚙️ Einstellungen“ (Seite 6) → Paket 3 |

## Pflegezweig der laufenden Beta

`beta/0.152` – angelegt am 28.11.2026 auf `81b5a96`, dem damals als 0.152.9-beta veröffentlichten Stand der Testinstanz. Hier landen nur Fehlerbehebungen, die Tester brauchen, mit Nummern 0.152.10, 0.152.11 … – jede mit Peters Freigabe, eigenem PR gegen `beta/0.152` und Veröffentlichung über Peters lokalen Chat. Was dort behoben wird, kommt zusätzlich nach main.

Gefundene Fehler stehen in `docs/fehler-backlog.md`.

Der Umbau läuft auf main ab **0.160.0-beta** (Peter, 28.11.; 0.153.x ist durch ältere Proben belegt). Der Rückweg bei Problemen: den Stand aus `beta/0.152` mit der nächsthöheren Nummer erneut veröffentlichen.

## Stufen bis zum App Store (Peter 30.11.)

1 **GitHub** (heute, Testinstanz) · 2a **TestFlight intern** (bis 100 Personen im eigenen App-Store-Connect-Team, ohne Prüfung durch Apple) · 2b **TestFlight extern** (andere Familien; der erste Build jeder Version geht durch den Beta App Review) · 3 **App Store**.

Jede Stufe hat Bedingungen, die vorher erfüllt sein müssen (Prüfliste „Apple-Vorgaben“ im Backlog, Abschnitt „Spätestens vor“). Themen späterer Stufen werden früh mitgeprüft, damit nichts Überflüssiges gebaut wird und kein großer Umbau nötig ist. Jede Stufe beginnt erst, wenn die vorige erfolgreich war.

| Stufe | Was davor passiert |
| --- | --- |
| 1 · GitHub | Pakete 2, 3, **Styleguide und Gestaltung**, 4 in dieser Reihenfolge (Peter 02.12.) |
| vor 2a | Paket 6 „Echte App“ (A2, A3, A9, A13) |
| vor 2b | endgültige Datenschutzerklärung (A8), Paket 5 Englisch und Handbuch |
| vor 3 | Apple-Speicher umsetzen (A4), Marken prüfen (A7), Trinkgeld (A15) |

**Pensum (Peter 30.11.):** pro Nachricht eine Entscheidung, pro Sitzung höchstens ein Brett im Klickdummy; neue Themen in den Eingang, nicht ins laufende Paket.

## Pakete in dieser Reihenfolge

| Nr. | Paket | Inhalt | Voraussetzung | Stand |
| --- | --- | --- | --- | --- |
| 1 | **Grundlagen** (nur Dokumente) | Leitbild, dieser Fahrplan, Anhalten von A und D; Wichtiger Hinweis; Textleitlinie Regel 8 | – | erledigt (PR #253) |
| 2 | **Rechtliche Bereinigung** (App, klein; dringend, weil das Testsystem unverschlüsselt öffentlich ist) | Textdurchsicht aus dem Leitbild: IB/PYP und Motto der Schule entfernen, neues Motto, Leitsatz im Wissensbaum, Über Big Quest und Wichtiger Hinweis neu, Zitate der Schule im Konzept ersetzen, Rückmeldungen, Code-Kommentare, Quizfrage „ATL“, Pisolala „Risk-taker“, Quellengruppe; **Abzeichen-Namen** | Paket 1 gemergt; Abzeichen-Namen endgültig (Regel „Name ohne Steigerung“) | umgesetzt (PR #315), veröffentlicht am 30.11.2026 als 0.160.0-beta auf dem Testsystem; Quelle `865202f`, Veröffentlichung `85746ec`, Sicherung siehe oben |
| 3 | **Elternbereich neu** (ersetzt A, D und E) | Klickdummy-Seiten 1–6 als Abschnitt I: Übersicht, Fachansicht, Hilfe, Verwalten mit Aufgabensteuerung, Evaluations, ⚙️ Einstellungen; Extras-Schalter, Start auf Englisch, Learning-goal-Punkte aus dem Backlog, Vormerkungen; Apple-Entscheidungen A5 (Links nur im Elternbereich, Hinweis „Sie verlassen Big Quest.“) und A14 (Hinweis, Erlaubnis und Vorschau mit ersetzten Namen bei „Evaluation übernehmen“). Anmeldung, Konto und Sicherung nur so weit, wie Stufe 1 sie braucht, weil sie vom künftigen Speicher abhängen (A4) | Klickdummy entschieden; Paket 2 umgesetzt | Schritt 1 (Übersicht, Fachansicht, Hilfe) einschließlich der elf Nachbesserungen umgesetzt (PR #333, #334 und #340), veröffentlicht am 01.12.2026 als 0.161.1-beta auf dem Testsystem; Quelle `b49ac90`, Veröffentlichung `b92bc5d`, Sicherung siehe oben. Schritt 2 (Evaluations & Aufgabensteuerung, Evaluations, Ausblick des Kindes, Titel, Warteseite): umgesetzt (PR #344), veröffentlicht am 01.12.2026 gemeinsam mit dem Nussknacker-Adventskalender (PR #345; Kalendergestaltung aus #343) als **0.162.1-beta** auf dem Testsystem; Quelle `6106e06`, Veröffentlichung `5dd71dc`, Sicherung siehe oben; Schritt 3 (⚙️ Einstellungen und Dialoge, F-001/002/003/005/006, Ansicht der Lehrkraft): Auftrag freigegeben 01.12. (`docs/konzept/auftrag-atlas-paket3-schritt3.md`), Beginn nach Schritt 2 **Schritt 3 umgesetzt (PR #357), am 02.12.2026 als 0.163.0-beta auf dem Testsystem; damit ist Paket 3 umgesetzt.** **Test (Peter 02.12.):** Peters Test von Paket 3 folgt nach der Umstellung auf den Styleguide (Paket S, Teil 3), weil ohne die neue Gestaltung nicht sinnvoll prüfbar; bis dahin bleiben 0.163 und alle späteren Stände auf dem Testsystem und kommen nicht in die App der Kinder. Ausnahme: ein Test mit einer echten älteren Sicherung (Zurückspielen, Erreichtes bleibt) vor der Freigabe für die Kinder. |
| S | **Styleguide und Gestaltung** (nach Paket 3, vor Paket 4; Peter 02.12.) | (1) Bestandsaufnahme durch Atlas 2 als Dokument – erledigt (PR #350). (2) **Big Quest Styleguide** durch Atlas 2 (Peter 02.12.): Hauptseite, je Seite des Klickdummys das Gegenstück im BQ-Stil aus zentralen Bausteinen (`bausteine.css`), Bausteinkatalog, einblendbares Bedienfeld mit Voreinstellungen „Klickdummy“ / „App heute“; Peter probiert aus und hält seine Auswahl fest = Festlegung. Lieferung 1: Hauptseite, Katalog, Bedienfeld, Seiten 1 und 4; Lieferung 2: übrige Seiten. (3) Umstellung der App auf dieselben Bausteine und Umbau des Elternbereichs nach Peters Durchsicht vom 03.12., in zwei Schritten (Gestaltung, dann Aufbau); Bildvergleich vor dem Merge. Ersetzt die optische Nachbesserung von 0.162. | (1) und (2) parallel zu Paket 3; (3) nach Paket 3 | (1) erledigt; (2) erledigt (Lieferung 1–3, PR #355, #364, #366, #368, #376; endgültige Auswahl Peter 03.12.: „Auswahl Peter (02.12.)“, Stand `4e4996d`); (3) Schritt 1 (Gestaltung, PR #379) und Schritt 2 (Aufbau, PR #381) umgesetzt; gemeinsam am 03.12.2026 als **0.165.0-beta** auf dem Testsystem veröffentlicht, Quelle `0aa8c05`, Auslieferung `c6cadb4`, Sicherung siehe oben. Peters Test und die Probe mit einer echten älteren Sicherung bleiben vor der Freigabe für die Kinder offen.  **Nachbesserung:** alle 28 UI-Punkte und K01–K03 umgesetzt (PR #385), am 04.12.2026 als **0.165.1-beta** auf dem Testsystem veröffentlicht. Erneuter unabhängiger Gesamtabgleich und tatsächlicher Claude-Bildvergleich abgeschlossen; [Abnahme und Grenzen](../pruefung/styleguide-ui-korrektur-01651/abnahme.md). Peters Test und die echte ältere Sicherung bleiben offen. **Weitere Nachbesserung:** PR #387 einschließlich Peters H01–H04-Entscheidungen ist gemergt und am **07.12.2026** als **0.165.2-beta** auf dem Testsystem veröffentlicht; Quelle `0d150b2`, Auslieferung `598463d`, Sicherung und getrennte Prüfergebnisse siehe oben. Die weitere Styleguide-Lieferung 4 und spätere App-Angleichung werden damit nicht vorweggenommen.  **Lieferung 6:** App-Angleichung und F-007/F-011 (PR #396) am **10.12.2026** als **0.166.0-beta** auf dem Testsystem veröffentlicht; Quelle `de7ef7e`, Auslieferung `849d951`, Sicherung und Prüfungen siehe oben. Peters Test und die Probe mit einer echten älteren Sicherung bleiben offen. |
| 4 | **Karriereleiter** (Belohnungen) | Sterne, Sternenregen, Titel, Abzeichen-Auslöser und Stufen nach der Analyse vom 28.11. (Befunde 2–10), Frage „vier Belohnungen zu viel?“, Grafik fürs Handbuch | Entscheidungen zur Analyse; Paket 2 umgesetzt (Namen) | Analyse fertig, Entscheidungen offen |
| 5 | **Englisch und Handbuch** | Klickdummy und Elterntexte auf Englisch durchsehen; Handbuch ersetzt nach gemeinsamem Abgleich den Elternteil des Konzepttexts | Pakete 3 und 4 umgesetzt | später |
| 6 | **Echte App** (vor Stufe 2a) | Web-App ins App-Paket, ohne Netz lauffähig, Updates über neue App-Versionen (A2, A3); Privacy Manifest (A9); Apple Developer Program (A13); Richtung für den Apple-Speicher entscheiden (A4); dient als Vorlage für spätere Apps | Paket 3 umgesetzt | später |

**Begleitend vor der Beta:** fachkundige Prüfung von Wichtigem Hinweis, Impressum, Datenschutz, Motto, Abzeichen-Namen und Begriffen aus Toddle (nach Paket 2, vor der Beta mit fremden Familien).

## Eingang (noch keinem Paket zugeordnet)

Ausführlich gesammelt wird im Backlog `docs/konzept/backlog.md` (Sammlung, kein Auftrag); Fehler der laufenden Beta in `docs/fehler-backlog.md`.

- Überschrift „Learner Profile Attributes“ in den Evaluations: behalten oder umbenennen (wird nach Paket 1 entschieden, dann Paket 2 oder 3).
- Alte, weiter erreichbare Instanzen prüfen: alte Testadresse (Legacy v148) und die Proben unter big-quest-test.github.io (Formular, lokaler KI-Pilot, Kamera, Passwort, Zugang). Sie zeigen ältere Texte, ggf. mit IB-Bezug und Motto der Schule; abschalten oder schützen (Entscheidung Peter, gehört zu Paket 2).
