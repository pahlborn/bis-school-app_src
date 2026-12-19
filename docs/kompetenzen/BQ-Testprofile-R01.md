# Big Quest · BQ-QA-002 · Testprofile R01

**Entwurf zur unabhängigen Profilprüfung · 18.12.2026.** Ergänzung zum [BQ-Kompetenzregister R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md). Keine Änderung der allgemeinen Agentarium-Rollen. Die vier Profile sind vorgeschlagen. Eine Prüfung der App steht aus.

## Zuständigkeit und Start

Atlas-4-Test-BQ koordiniert die Anwenderprüfung mit Peter. Sentinel führt die Funktionsprüfung. Nova, LEXA und Argus liefern getrennte Fachurteile. Wer einen Prüfgegenstand entwickelt oder verfasst hat, darf ihn erläutern. Die unabhängige Prüfung übernimmt eine unbeteiligte Instanz. Atlas0-BQ bewertet die Rückgaben. Peter entscheidet über die Nutzerabnahme.

**[P02 · Auftrag #488](https://github.com/pahlborn/bis-school-app_src/issues/488)** · Jetzt prüft eine unbeteiligte Instanz je Profil die unten beschriebene Probe anhand gekennzeichneter synthetischer Beispiele, zunächst ohne Musterlösung. Die Profilprüfung ist bestanden, wenn sie den korrekten Kontrollfall akzeptiert, die Abweichung im Fehlerfall erkennt, den Sollzustand begründet und eine passende Gegenprobe benennt. Bei Lücken Profil überarbeiten und erneut prüfen. Erst nach Freigabe mit Revision und Zuständigkeit in das aktualisierte Register aufnehmen.

**Später** startet [BQ-NAV-001](https://github.com/pahlborn/bis-school-app_src/issues/483) erst auf dem gemeinsam bereitgestellten Stand nach Umsetzung des Gesamtstyleguides. Atlas0-BQ benennt Build, Commit, Styleguide-Revision und freigegebene Umgebung. [Smoke-Tests](https://github.com/pahlborn/bis-school-app_src/issues/485) sind separat spätestens für V2 vorgesehen.

## BQ-QP01 R01 · Sentinel · Prozessketten und Regression

Bei jedem integrierten Prüfstand die erreichbaren Wege aus App und Styleguide abgleichen. Für Eltern, Kind, Lehrkraft und weitere berechtigte Rollen je Ansicht alle Einstiege, Ziele, Rückwege, Dialoge und Klappbereiche erfassen. Auch verschachtelte Bereiche kombinieren. Startzustand, Pfeil, erreichbaren Inhalt und für Hilfstechniken gemeldeten Zustand vergleichen. Bei Aktualisierung, Fehler, Neuversuch, Kindwechsel und Rechteentzug erneut prüfen. Keine alten Inhalte im neuen Kontext zulassen.

Die [fünf Entscheidungen aus #456](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840405798) einschließlich Teststabilität anwenden. Identische Datenstände belegen. Vor, während und nach dem Abgleich sowie bei Zurückweisung getrennt messen. Erstfehler erhalten, instabile Fälle untersuchen und ungeklärte Ursachen ausweisen. Keine pauschalen Wartezeiten, künstliche Nachsteuerung oder gelockerten Kriterien.

**Profilprobe** · Ein Menü sieht nach dem Abgleich gleich aus, aber eine schon begonnene Auswahl geht verloren. Den Fehler durch Drücken vor und Loslassen nach der Aktualisierung nachweisen. Ohne Auswahl keine Navigation, mit erlaubter Auswahl genau eine.

## BQ-QP02 R01 · Nova · Nutzerführung und visuelle Zugänglichkeit

Bei jeder betroffenen Ansicht Vorher und Nachher mit identischem Inhalt vergleichen. DE/US, hell/dunkel, schmal bis breit, große Schrift sowie Touch, Maus und Tastatur einbeziehen. Fokusrahmen, aktive Zeile, Leseposition, Überlagerungen und Umbrüche beurteilen. Bei bewusstem Scrollen keine automatische Rückkehr. [T06](https://github.com/pahlborn/bis-school-app_src/issues/483#issuecomment-7840199326) umfasst sämtliche Informationssymbole.

**Profilprobe** · Beim Pisolala-Symbol reagiert die Mitte, der sichtbare Rand verfehlt den Dialog. Eine nutzbare Fläche von mindestens 44 × 44 CSS-Pixeln, unabhängige Nachbarschalter, Öffnen per Tastatur, Schließen und Rückfokus nachweisen. Einen gemessenen Rahmen allein nicht als Bediennachweis werten.

## BQ-QP03 R01 · LEXA · Sprache und Verständlichkeit

Bei betroffenen Texten die tatsächlich sichtbaren Bezeichnungen, zugänglichen Namen, Hilfetexte und Handbuchwege in DE und US-Englisch vergleichen. Für Navigation gilt die Textleitlinie. Bei Mathematik BQ-S01 R01 und BQ-S02 R01 verwenden, für Eltern zusätzlich BQ-S11 R02. Kindertexte auf verständliche Handlung und Altersangemessenheit prüfen. BQ-S03, S04, S10 und S20 bleiben reserviert. Fehlende Fachabdeckung offenlegen.

**Profilprobe** · Die Hilfe erklärt das Beenden des Extra-Übens als Lernerfolg. Den Widerspruch zur Themenlegende in beiden Sprachen erkennen. Bei Elternhilfen zuerst eine unabhängige Leseprobe gemäß Register dokumentieren. Eine Agentenprobe belegt keine Familienrückmeldung.

## BQ-QP04 R01 · Argus · Fachlogik und Nachweise

Bei jeder Rückgabe Soll und tatsächlichen Nachweis unabhängig vergleichen. Bei Mathematik-Elternhilfe dieselben drei aktiven Fachprofile wie LEXA anwenden. Originalantwort, Zuordnung und Gegenbeispiel prüfen. Bei [N02](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839792241) trotz vollständiger Ereigniszahl Blatt und Versuch je Kind prüfen. Zwei Offline-Geräte, gleiche Millisekunde, umgekehrte Reihenfolge und mehrdeutige Altbestände berücksichtigen.

**Profilprobe** · [U02 D03](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839904865) bestätigt Number Combinations. Bei Word Problems ist derselbe Standard zugeordnet. Ohne eigenen Nachweis bleibt dort die Scheibe ohne Pfeil. Ohne Lernziel entfallen Symbol, Zielzeile und Lernzielkarte.

## Gemeinsame synthetische Kette und Rückgabe

Kind A löst eine Aufgabe → Eltern öffnen das passende Thema → Lernziel und Hilfe aufklappen → Abgleich verzögern und fortsetzen → zurückkehren → zu Kind B wechseln → Zugriff entziehen. Sentinel prüft den Ablauf, Nova die sichtbare Bedienung, LEXA die Erklärung und Argus die Herkunft des Ergebnisses.

Je Fall gemäß [Auftragsvorlage](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md) und [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) dokumentieren.

- PI, Epic, Story, Test-ID, Rolle, Profilrevision, Vorbefassung, Quelle und Prüfstand.
- Ausgangslage, Schritte, Soll, Ist, Belege, Gegenprobe, Fehler-ID und Priorität.
- Geprüft/gesamt je Rolle, bestanden, fehlgeschlagen, blockiert oder ungeprüft. Simulation, echte Geräte, Safari und VoiceOver getrennt ausweisen. Keine Selbstkorrektur, Veröffentlichung oder pauschale Freigabe.
