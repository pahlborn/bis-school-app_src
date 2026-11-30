# Auftrag an Atlas: Paket 2 · Rechtliche Bereinigung

**Status: von Peter am 30.11.2026 zur Umsetzung freigegeben.**

Grundlage: `docs/konzept/leitbild.md` (Abschnitt „Regeln für Texte und Code“ und „Textdurchsicht“), `docs/konzept/textleitlinie.md` (Regel 4 Originalbegriffe, Regel 9 kindneutral, **Regel 10 Leitsprache amerikanisches Englisch**), Backlog `docs/konzept/backlog.md`, Abschnitt „Paket 2“. Ausgangsstand: `main` (Code wie 0.152.9-beta).

**Warum dringend:** Das Testsystem ist öffentlich erreichbar. Dort stehen heute Motto und Zitate der Schule sowie IB/PYP-Bezüge. Die App verwendet künftig nur eigene Worte von Big Quest (Leitbild, Regel 1). Grundsätze: Leitbild 1, 2, 3 und 11.

## Nicht in diesem Auftrag

- **Logik der Abzeichen** (Auslöser, Stufen Bronze/Silber/Gold, Titel als Anteil): Paket 4. In diesem Auftrag ändern sich nur die angezeigten Namen (Nr. 15).
- Jahrgangsstufe des Kindes in den Persönlichen Einstellungen: Paket 3 (Dialog „Profil und Schule“).
- Alte, weiter erreichbare Instanzen (alte Testadresse v148, Proben unter big-quest-test.github.io): eigene Entscheidung Peters, nicht Teil dieses Auftrags.
- Umstellung britischer Schreibweisen auf amerikanisches Englisch: Paket 5.

## Änderungen

Stellen per Text suchen, die Zeilennummern sind Anhaltspunkte. Englisch ist die Leitsprache; die deutsche Fassung ist die Übersetzung.

| Nr. | Stelle | heute | neu |
| --- | --- | --- | --- |
| 1 | Startbildschirm, Zeile über dem Motto (`index.html` ~548) | „Grade 3 · International Baccalaureate Primary Years Programme“ | entfällt |
| 2 | Startbildschirm, Motto (~550) | „Believe. Inspire. Succeed.“ | „Be curious. Be brave. Keep growing.“ |
| 3 | Geburtstag (~3207) | „… Happy birthday, Name! Believe. Inspire. Succeed.“ | „… Happy birthday, Name! Keep growing.“ |
| 4 | Übungsblatt, Kopfzeile HTML (~3668) und PDF (~3786) | „Believe. Inspire. Succeed.“ | „Be curious. Be brave. Keep growing.“ |
| 5 | Wissensbaum, Regelzeile (`src/module/wissensbaum.mjs`, `rule`) | EN „Grows through knowledge. Everything you have grown stays.“ · DE „Wächst durch Wissen. Alles Gewachsene bleibt.“ | EN „Every quest makes you grow. Everything you have grown stays.“ · DE „Jede Quest lässt dich wachsen. Alles Gewachsene bleibt.“ |
| 6 | Konzept, Liste „Guiding principles of the school and the IB Primary Years Programme“ (EN ~7222–7227) und „Leitgedanken der Schule und des IB …“ (DE ~7129–7134) | drei Zitate der Schule und „IB Learner Profile / Approaches to Learning“ | Überschrift EN „Big Quest’s guiding principles“ · DE „Leitgedanken von Big Quest“. Punkte EN: „Progress is celebrated without comparing.“ · „Your child chooses subject, topic and challenge.“ · „Mistakes are part of learning; taking on a challenge counts, however it turns out.“ · „Think, explain, look back: what went well (Glow), what do I want to practice (Grow)?“ · DE: „Fortschritt wird gefeiert, ohne zu vergleichen.“ · „Ihr Kind wählt Fach, Thema und Herausforderung selbst.“ · „Fehler gehören zum Lernen; eine angenommene Herausforderung zählt, gleich wie sie ausgeht.“ · „Denken, begründen, zurückschauen: Was ist gut gelungen (Glow), was will ich üben (Grow)?“ (keine Anführungszeichen, keine Kursivschrift als Zitat) |
| 7 | Über Big Quest, erster Absatz (EN ~7210, DE ~7117) | „Grade 3 – Big Quest is a privately developed … for a child in Grade 3 at an IB school (Primary Years Programme) …“ | EN „Big Quest is a playful practice app for elementary school children. It follows the topics of the school year and invites children to practice voluntarily, anytime and anywhere – alongside lessons and homework, never instead of them.“ · DE „Big Quest ist ein spielerisches Übungsangebot für Kinder im Grundschulalter. Es begleitet die Inhalte des Schuljahres und lädt ein, zwischendurch und überall freiwillig zu üben – ergänzend zum Unterricht und zu den Hausaufgaben, nie an ihrer Stelle.“ Darunter eine Zeile EN „Tasks for: Grade 3“ · DE „Aufgaben für: Grade 3“ (wie Klickdummy Seite 6). |
| 8 | Wichtiger Hinweis / Please note (DE ~7118, EN ~7211) | sechs Sätze, Satz 2 nennt Schule und International Baccalaureate | Satz 1 unverändert. Satz 2 EN „Big Quest is an independent, privately developed app.“ · DE „Big Quest ist ein unabhängiges, privat entwickeltes Angebot.“ Satz 3 EN „Tasks and code were created with the help of AI; errors are possible.“ · DE „Aufgaben und Programmierung sind mit Unterstützung von KI entstanden, Fehler sind möglich.“ Sätze 4 und 5 unverändert. Satz 6 EN „The information shown in Big Quest is for guidance only; Big Quest cannot take responsibility for learning success or for decisions.“ · DE „Die Anzeigen in Big Quest sind lediglich Hinweise; die Verantwortung für den Lernerfolg und für Entscheidungen kann Big Quest nicht übernehmen.“ Gilt für alle Stellen, an denen der Hinweis steht. |
| 9 | Rückmeldung Glow (~3561) | „🌟 Glow noted. Reflective!“ | „🌟 Glow noted!“ |
| 10 | Rückmeldung ohne Bildschirm (~3565) | „Balanced! 🌿“ | „Unplugged! 🌿“ |
| 11 | Quizfrage in „Glows, Grows & School Life“ (`src/module/aufgabenbanken.mjs`, `NOW_MC`) | „ATL stands for… / Approaches to Learning“ | Frage „Which of these is a <b>learning skill</b>?“ · richtig „Asking questions to find out more“ · falsch „Waiting for someone to tell you“, „Guessing without reading“, „Copying the first answer you see“ · Erklärung „Learning skills help you learn: finding out, thinking, talking and working together.“ |
| 12 | Pisolala-Geschichte (`src/module/geschichten.mjs`, drei Fassungen ~145–147) | „In der Schule nennt man das *Risk-taker*: …“ · „Das ist ein echter *Risk-taker*.“ | „Das nennt man mutig sein: Man probiert etwas Neues, auch wenn es ein bisschen schwer ist.“ (Fassung 2 sinngemäß: „… Man probiert etwas, auch wenn es ein bisschen schwer ist.“) · „Das war richtig mutig.“ · Englische Fassungen (~140–142, Peter 30.11.): „That's called being brave: you try something new, even when it's a little hard.“ · „That's called being brave: you try something, even when it's a little hard.“ · „That was really brave.“ |
| 13 | Quellengruppe (`SOURCE_GROUPS`, ~7010) | DE „IB und Schule“ · EN „IB and school“ | DE „Schule und Lehrplan“ · EN „School and curriculum“. Die Quellen selbst (auch IB) bleiben als Quellenangaben stehen (Leitbild, Regel 4). |
| 14 | Code-Kommentare (~3087–3088, ~6210) | „school mottos“, „school mission: …“, „ATL/Learner profile“ | Verweis auf das Leitbild, z. B. `/* Leitbild, Grundsätze 1–3 */`; keine Zitate von Schule oder IB in Kommentaren (Leitbild, Regel 2) |
| 15 | Abzeichen-Namen (`BADGES`, ~3090) und Konzepttexte zu den Abzeichen (DE ~7193, EN ~7286) | Namen des Learner Profile | Nur die angezeigten Namen ändern, die internen Schlüssel bleiben (keine Umstellung gespeicherter Daten): `riskTaker` → „Brave Spark“ · `thinker` → „Problem Solver“ · `openMinded` → „Creative Cookie“ · `reflective` → „Amazing Attitude“ · `balanced` → „Unplugged Hero“ · `inquirer` → „Curiosity Champion“ · `principled` → „Mission Finisher“ · `knowledgeable` → „Practice Pro“. In den Konzepttexten dieselben Namen mit der bisherigen Beschreibung in Klammern. Namen bleiben Englisch in beiden Sprachen. Die Namen werden noch mit Kindern getestet; spätere Änderungen betreffen nur diese Tabelle und die zwei Konzeptzeilen. |

## Überschrift „Learner Profile Attributes“ in den Evaluations

Entscheidung Peter 29.11. (Backlog, Paket 2): Big Quest schreibt den Begriff nicht mehr fest in den Code (heute `index.html` ~6288/6289, Schlüssel `atl`). Stattdessen zeigt die Evaluations-Seite die Überschrift so, wie sie in der übernommenen Evaluation steht (Zitat). Fehlt sie, heißt der Block EN „Further assessments“ · DE „Weitere Einschätzungen“. Bestehende Evaluations ohne gespeicherte Überschrift zeigen die Ersatzüberschrift.

## Abnahme

- Suche in `index.html` und `src/` findet nicht mehr: „Believe. Inspire“, „Primary Years“, „PYP“ außerhalb der Quellenliste, „IB school“, „IB-Schule“, „International Baccalaureate“ außerhalb der Quellenliste, „Reflective!“, „Balanced!“, „ATL stands“, „Risk-taker“, „Thinker“, „Open-minded“, „Principled“, „Knowledgeable“, „Inquirer“ als Abzeichen-Namen, „Grows through knowledge“, „Wächst durch Wissen“.
- Tests, die die alten Texte prüfen (u. a. `tests/neutral.test.mjs`, `tests/huelle.test.mjs`, `tests/about.test.mjs`), passend ändern, ohne Prüfungen zu schwächen; neue Prüfung für die Abnahme-Suche.
- `npm test` grün.
- Version **0.160.0-beta** (Umbau auf main, Fahrplan); kurzer Eintrag in den Release-Hinweisen in EN und DE.
- `docs/konzept/handbuch-notizen.md`: kurzer Eintrag „Paket 2: Motto, Über Big Quest, Wichtiger Hinweis, Leitgedanken neu“ (Fahrplan, Regel 5).
- Eigener Zweig, PR gegen `main`, kein Merge ohne Peters Ja. **Keine Veröffentlichung** auf das Testsystem; veröffentlicht wird nur über Peters lokalen Chat.
