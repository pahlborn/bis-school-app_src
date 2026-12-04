# UI-Nachbesserung · Umsetzungszuordnung 0.165.1-beta

Vorlage: `4e4996d`, Auswahl Peter (02.12.); Ausgangs-App `0aa8c05`, Integrationsbasis `1cd366d`. Diese Liste beschreibt den Implementierungsstand, keine unabhängige Abnahme. Prüf-/Bildbelege zum fixierten Kandidaten werden separat ergänzt.

| ID | Korrektur | Implementierung | Zugeordnete Eigenprüfung |
|---|---|---|---|
| UI-001 | Innenbereich und drei Gruppen | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-002 | Themenzeilen mit Herkunft und Aktionen | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-003 | Aktive, nachfolgende und abgeschlossene Ziele | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-004 | Rückfrage beim Moduswechsel | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-005 | Questleisten und Legende | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-006 | Kompakte Evaluations-Zusammenfassung | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-007 | Kontexthilfe und Gründe-Legende | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-008 | Hinweise bei Freigabezeilen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-009 | Übungsblatt-Zusammenfassungen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-010 | Zusammengehöriger Import-Einstieg | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-011 | Kartenkopf mit Titel, Metadaten und Stufen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-012 | Wirkung in Big Quest verständlich zeigen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-013 | Gegliederte Details und Zuordnungen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-014 | Kompakte Geburtstag-/Emoji-Felder | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-015 | Berechtigungen, Zusammenfassung und Protokoll | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-016 | Ersetzte Namen im Prüftext sichtbar machen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-017 | Zuordnungsvorschau räumlich verbinden | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-018 | Questliste und Symbol-/Statusplätze | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-019 | Play-Zeichen der Übungskachel | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-020 | Handzeiger bei unbeweglichen Chips | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-021 | Erledigt/Zukünftig/Aktuell korrekt unterscheiden | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-022 | Schulausgangspunkt als Outline kennzeichnen | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-023 | Sechs-Antworten-Anlaufleiste | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-024 | Statistik als Kennzahlkarten | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-025 | Explain-it-Innenbereich | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |
| UI-026 | Themenkacheln mit Untertiteln | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-027 | Doppelte Extras-Überschrift | umgesetzt; unabhängige Abnahme ausstehend | tests/styleguide-ui-korrektur.test.mjs |
| UI-028 | Ersten Schritt an vorhandenen Geräteweg anpassen | umgesetzt; unabhängige Abnahme ausstehend | bestehende betroffene Tests und unabhängiger Vorlagenabgleich |

K01: äußere Kategorien aufklappbar und zunächst offen, bisherige innere Kapitel weiterhin zunächst geschlossen; dies erhält den bisherigen Einstieg. K02: vorhandene Pisolala-Werte1/2/3 als kanonische Radioauswahl, unveränderte Speicherung/Höchstgrenze. K03: gefüllte Übersicht mit echten lokalen `content_vote`-Ereignissen geprüft; Zeilenformat angeglichen, keine neue Inhaltsbewertung.

QA001: Vergleich muss dieselben Zustände zeigen (S4Auto/S14Manuell und passende offene Rückfrage), auch die unteren Bereiche. QA002: neue Integrationstests prüfen die sichtbare Zustands-/Quellunterscheidung, Breiten-/Listenanordnung und tatsächlich bestätigte Modusänderung zusätzlich zur bisherigen Funktionsprüfung.

Eigene beobachtete Prüfbelege (synthetische, isolierte Konten; Chromium):

- `tests/styleguide-ui-korrektur.test.mjs`: tatsächliche Auswertung und 0/1/2/5/6/12/18 Antworten; 4/6 halten nicht, neue 5/6-Gruppe hält. Aktuell/erledigt/zukünftig und Outline werden über berechnete Farben geprüft. Echter Kinderdaumen füllt die Elternübersicht über Abgleich.
- `tests/ui-korrektur-erhalt.test.mjs`: aktuelle Basis 0.165 gegen Kandidat über 27 tatsächliche Ansichts-/Zustandsbesuche. Außerhalb der benannten Umbauten bleiben Wörter/Zahlen in gleicher Reihenfolge; umgebaute Bereiche behalten ihre bisherigen Fakten sowie Aktionen und logischen Felder. Echte Gegenproben verstecken einen Fachnamen, eine Hilfeaktion, ein Profilfeld und den sichtbaren Prüftext: die Prüfung schlägt jeweils an, obwohl Modelldaten unverändert bleiben. Am ersten technischen Zwischenstand waren es 564 unveränderte gewöhnliche Funktionsdeklarationen. Nach den ausdrücklich benannten UI-Renderern schützt die aktuelle Prüfung 546 gewöhnliche Deklarationen bytegenau; maßgebliche Konstanten, unveränderte Daten-/Einwilligungsmodule und der exakte Modus-Schreibteil bleiben zusätzlich geschützt.
- Die bestehende historische Prüfung 0.164 → 0.165 bleibt gegen ihre exakten zwei damaligen Quellstände erhalten; sie wird nicht als Schutz der neuen Änderung ausgegeben. Details: [Testvertrag](testvertrag.md).
- Bestehende Styleguide-Prüfung: 108 Kontexte (27 Zustände × 390/1280 × hell/dunkel), echte Zielgrößen/Kontrast/Überlauf/zugeklappte Karten. Die letzte-Kind-Löschung wird eigens bei beiden Breiten und Sprachen geprüft; danach erscheint keine erfundene kindbezogene Überschrift.
- Neue Modusrückfrage: bestätigen, abbrechen, Escape, Tastatur-Häkchen, Rückgabe des ursprünglichen Zustands sowie Navigation/Abmelden/neuere Auswahl mit einer inzwischen abgetrennten alten Antwort. Kein verspäteter Schreibvorgang.
- Sichtbarer Prüftext: echter Enter und eingefügter HTML-artiger Klartext bleiben exakt im benannten Textfeld und im erlaubten Prepare-Aufruf; keine aktive Bild-/Skriptmarkierung. Sichtbares Feld und Mindestgröße haben eigene Gegenproben. Während des Versands ist der Text nicht bearbeitbar. Verlassen widerruft eine zuvor nachweislich gültige Einmalerlaubnis; die noch ausstehende native Vorbereitung darf anschließend keinen Send-Aufruf auslösen.
- Argus-Befunde aus `d1c30d7` korrigiert: abgeschlossene bzw. von Eltern offen gehaltene Ziele behalten diesen Status auch bei Manuell; eine manuelle Standardzuordnung wird nicht als Aussage der Lehrkraft zu Areas of Development ausgegeben. Die vorhandenen Zuordnungslinks bleiben erhalten.

Die unabhängige Gesamtprüfung und der endgültige Bildvergleich liegen bei Atlas mit Argus/Nova/Sentinel. Diese Zuordnung behauptet weder physische Safari-/Tablet-Prüfung noch Veröffentlichung. Der heutige neutrale Freigabewortlaut bleibt erhalten; A17 sowie Paket 4/5 bleiben offen.

Nachprüfung AR-UIFIX-03/04/05: Der Vorher-Bau wird einschließlich aller damaligen Module fixiert; tägliche Frage und gefüllte Feedback-Zeile haben echte Verlust-Gegenproben. Bei zwei nacheinander geklickten sichtbaren Fokus-Häkchen kann ein abgebrochener alter Handler die neue Rückfrage nicht mehr entfernen oder deren Tastaturfokus übernehmen. Eine ältere Einstufung zeigt die aktuelle Grundlage auch dann, wenn die abweichende neue Note dasselbe Datum trägt. Die ursprüngliche Fassung `05b68b0` und ihre Prüfbelege bleiben historisch; die neue fixierte Fassung wird separat übergeben. Keine fachliche Zustands-/Auswahlregel geändert.

Nova NV-UIFIX-01: Die Übersicht zeigt Me as a Learner und Events als ruhige Textlinks. Die unveränderten vollständigen Status-/Leisten-/Fokusinformationen und ihre Fachlinks bleiben unter „Details zum Übungsstand“ erreichbar; kein neues Modell und keine Advent-Inhaltsänderung. Eigenprüfung umfasst beide Breiten, Anfangszustand, echte Navigation/zurück und aufgeklappte Informationen.

Nova NV-UIFIX-02: Die sieben Ziele unter „Erste Schritte“ sind eigenständige unterstrichene Textlinks mit mindestens44px Tippfläche. Ziele, Beschriftungen und Aktionsattribute bleiben erhalten. Nur die jeweils bereits als Schrittüberschrift vorhandene doppelte Unterzeile entfällt. Alle sieben Ziel-/Zurück-Pfade werden mit unverändertem Kind geprüft; andere Themenkarten bleiben unverändert.

Nova NV-UIFIX-03: FAQ-Routen bleiben im Satz als echte Fließtextlinks mit unverändertem Wortlaut/Ziel; Standalone-Links und Themenkacheln bleiben getrennt. NV-SYS-01: Sicherung und Export/Löschen haben eigene Karten bei vollständiger bisheriger Information und Aufklappung. NV-C01/C02: Fach-H1 und volle Breite der Coming-up-Zeilen ohne äußere Zusatzkarte, unveränderte Rücknavigation und Schulmeldung. Jeweils tatsächliche Route-/Geometrie-/Rückkehrprüfungen und der aktuelle Vorher/Nachher-Inhaltsschutz; keine fachliche Regel geändert.

Konsolidiert NV04–10: echte Code-Badges, semantisch gefärbte unveränderte Stufennamen, gescannte Folgen-/Schrittlisten, vier echte zentrale Themenziele mit bestehendem Inhalt und Rückkehr in beiden Sprachen. Innenüberschriften/optionale Hinweise/Warnung, Extras-Trennung und Pisolala-Inset sowie kompakte Wochentags-Checks nutzen vorhandene Bausteine; More/Open und Freigabe haben ihre vorgesehenen Prioritäten. NV-SYS-03: ohne Evaluation Basisfläche statt Inset, nur leere Gruppen entfernt, alle19 realen Fallback-Zeilen erhalten. Der tatsächliche15-Sekunden-Ladehinweis folgt Kopf/Abgleich. Alle ursprünglichen Fach-/Speicher-/Berechtigungsregeln bleiben unverändert; die endgültige unabhängige Abnahme folgt auf dem neuen fixierten Kandidaten.

## Zweite unabhängige Durchsicht und CI-Folgekorrekturen

Die Befunde A01–A11, B-NV01–07 und C01–C15 aus der Durchsicht von dd87b36 sind im folgenden technischen Kandidaten berücksichtigt; die alte Durchsicht ist dadurch keine Abnahme des neuen Stands. Die ursprünglichen UI-001–028/K01–03 und AR01–05 bleiben erhalten. Schwerpunkte:

- Semantische Bausteine behalten ihre Farben und Prioritäten: Schul-Outline ohne alten neutralen Überrand, echte C/M-Fortschrittsfarbe, Warnung/Fehler/Erfolg, New/growing-Status, primäre Bestätigung/Freigabe, gefährliche endgültige Löschaktionen, Fehlertexte bei Anmeldung/PDF. Explizite kanonische Varianten werden vom alten Adapter nicht mehr zurückgesetzt.
- P02 behält vollständige Schul-/Übungsstufennamen, kompakte Outline, Inline-Ziele, ruhige zusätzliche Schultabelle und alle echten Daten; kommende Quests behalten Freigabe/Undo und ihre Reihenfolge.
- Aufgabensteuerung enthält die beiden bisherigen Untergliederungen innerhalb derselben Karte; echte Übungsblatt-Zahlen, Ergebnisse und Verwerfen bleiben in kompakten Summary-Zeilen. Manuell verwendet den vorgesehenen flachen Aufbau.
- Familie, Profil, Freigaben und Import verwenden vorhandene Karten/Inset-/Frage-/Ergebnisbausteine mit allen vorhandenen Formularen, Namen, QR-/Startcodes, Protokollen, Rechten und Aktionen. Eine gültige Sicherungsvorschau löscht ausschließlich die alte Fehlermeldung. Versteckte Passwortmanager-Felder behalten Semantik und kleine tatsächliche Geometrie.

Zugeordnete Eigenprüfungen: `styleguide-ui-reparatur.test.mjs`, `styleguide-ui-korrektur.test.mjs`, aktueller Erhaltungscheck mit wirklichen historischen Modulen und die präzise umgestellten bestehenden Prüfpfade. Der Testvertrag beschreibt jede notwendige Gegenstück-Zuordnung und ihre Grenzen. Vollständige CI, neue Bildschirmfotos und unabhängige Abnahme des endgültigen Commits bleiben Atlas' nächste Schritte; keine Veröffentlichung wird durch diese Implementierungsnotiz behauptet.

R3-Folgekorrektur: Die sechs tatsächlichen CI-Befunde, die fünf begrenzten visuellen Hinweise aus dem R3-Vergleich, die fehlende `npm test`-Aufnahme der Reparaturdatei und der anschließend bestätigte44px-Tabellenziel-Befund sind im nächsten technischen Kandidaten berücksichtigt. Unveränderte strenge Messungen (108 Darstellungszustände), aktuelle Fakten-/Aktions-/Feldprüfungen, reale generierte Familien-/Testfassungen und der neue Tabellenziel-Gegenbeleg sind zugeordnet. Dies ist weiterhin keine unabhängige Abnahme des neuen Commits.

Abschließende kleine Darstellungsnachprüfung R5: ein einzelner Kontolösch-Pfeil; Coming-up mit vorhandenem Schlosszeichen-Baustein, mobiler Freigabezeile und ruhigem Gesamtlink; vollständige Lehrkraft-/Selbst-Einstufungen in der ruhigen Kriterientabelle; Details als dunkle Aufklappung im hellen Einsatz; sekundäres Fertig bei Einladungen; sachlich unveränderte Geburtstags-/Wiederherstellungsfehler in Fehlerfarbe; Vorschau-Trennlinien; Rücknahme mit beiden Aktionen im Fragefeld; echte Sicherungszahlen als Erfolgsmeldung. Beim Bearbeiten des bereinigten Textes bleibt ausschließlich `[Name]` markiert, bei unverändertem Klartext, Zeilenumbrüchen, Cursor und Einmalerlaubnis. Die zunächst vermutete doppelte Vorschau-Meldung wurde von Nova nach Quellprüfung zurückgenommen; vorhandene zufällige Ermutigung bleibt bestehen. Neue eigene Prüfungen und der genaue Einfluss auf die unabhängige Nachprüfung werden getrennt übergeben; hier wird keine unabhängige Abnahme behauptet.
