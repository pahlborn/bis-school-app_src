# LEXA · N02 R01 · Nachtrag zum Verwerfen

18.12.2026, 12:23:44–12:24:13 UTC · 153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e · index.html SHA-256 acb5ab9cb12e8907bc99bda196785f09fa0fcab62ac2d5a1854114b96ca6bb97. Nur #discardSheetDlg gegenüber Z03. Basisrolle und Textleitlinie wie in [LEXA.md](LEXA.md).

**Wortlaut bestanden.** In Chromium 141 je ein synthetisches Blatt pro Bauart erstellen, in der Elternliste Verwerfen aufrufen, abbrechen und mit anderer Sprache wiederholen. In allen vier Aufrufen stimmen Nummer, Datum und Code mit der Liste überein. Titel und Folge entsprechen dem bisherigen Browserdialog. „Dieses Blatt verwerfen?“ / „Discard this sheet?“ ist der zugängliche Name. „Abbrechen“ / „Cancel“ erhält den Anfangsfokus. „Verwerfen“ / „Discard sheet“ ist eindeutig. Nach Abbruch bleibt das Blatt erhalten.

**Erstbefund auf 153e918f.** Die deutschen Dialoge erben lang=en. Blatt und Folge erscheinen als Absätze im Zugänglichkeitsbaum, die Dialogbeschreibung ist leer. Empfehlung an Atlas1-BQ für die Vorlesefunktion ist, die Dialogsprache passend zu setzen und beide Absätze per aria-describedby zu verbinden. Kein Screenreadertest, keine erneute Tab- oder Gesamtprüfung.

## Nachprüfung · beide Befunde geschlossen

2026-12-18 · 12:25:22–12:25:35 UTC · 89899af0eae9b2ad0a4b28cc75f337e0e8116b89 · index.html SHA-256 9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce.

In allen vier Durchgängen stimmen die Sprache am Dialog, sein zugänglicher Name und die Beschreibung mit dem sichtbaren Inhalt überein. Chromium 141.0.7390.37 liefert über Accessibility.getPartialAXTree die Rolle dialog und die folgenden Werte zu den synthetischen Blättern. aria-describedby verbindet discardPaper und discardConsequence. Der Anfangsfokus bleibt auf Abbrechen bzw. Cancel. Abbrechen erhält das Blatt. Keine Prüfung der tatsächlichen Sprachausgabe.

| Bauart | lang | Name | Beschreibung |
|---|---|---|---|
| live | en-US | Discard this sheet? | Sheet 1 · Dec 18, 2026 · 97DCD46F It simply won’t count. |
| live | de | Dieses Blatt verwerfen? | Blatt 1 · 18.12.2026 · 97DCD46F Es zählt dann einfach nicht. |
| test | en-US | Discard this sheet? | Sheet 1 · Dec 18, 2026 · BBBECE6E It simply won’t count. |
| test | de | Dieses Blatt verwerfen? | Blatt 1 · 18.12.2026 · BBBECE6E Es zählt dann einfach nicht. |
