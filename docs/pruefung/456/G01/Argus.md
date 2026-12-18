[BQ:456:D-06:G01:RA:RA_REVIEW:V1]

## 1 · Prüfstand und Auftrag

18.12.2026, Quellenabruf 19:12–19:13 UTC. Atlas-4-Test-BQ an /root/d06argus, unabhängige Belegprüfung. Keine Vorbefassung an Entwicklung, Tests oder A01. Basis Argus 16.10.2026 mit Nachtrag 21.10. und Vertrag, BQ-Argus R01, ATLAS-EL R03, Register R05 ac537987 gegenüber R03 e079b456 mit unveränderter QP04 R01 für Datenzuordnung. Basis.md, Vorgaben.md und Stand.md vollständig gelesen. Elternnavigation, Textleitlinie und S11 R02 zur Trennung beobachteter Wirkung und Vermutung, keine Mathematikbewertung.

PI07 · BQ-PI07-E01 · D-06 · #456 · #493 auf #492 f12f53c5 · pahlborn/bis-school-app_src @ f472468c36d8c74da803605ded60cfc5d11d6b3c · #494 G01. Ziel unverändert nach #456/7849572043 und R07.30-D06 Patch S. 19 und 3. Quellbelege direkt vom fixierten Commit, index.html Blob b27bc6dad41fba00bf654f51e681a44e5559c400 und tests/module/d06.test.mjs Blob 0bcf5ccd6604d8752db6d09232f870ced8c2b0bc. A01-Bericht #493/7850044866.

## 2 · Urteil

FAIL. A01 bleibt abgelehnt. Kein eigener App-Lauf.

## 3 · Abdeckung im Zwischenstand V1 (Gesamtzahlen siehe Nachtrag V2)

6/6 Ursachenzuordnungen statisch nachvollzogen, davon zwei mit nachfolgend beschriebenen Abweichungen im aufrufenden Ablauf. 2/2 zugewiesene A01-Befunde fachlich geprüft, beide fehlgeschlagen. G01-Auszug g01.json SHA-256 66cbbbb81d8ac7bb5837ce2b862a55ef8b9fab34d45cb5dd29ca0a7981f74bae enthält 6/6 fehlgeschlagene Gruppen, bei 5/6 stimmen Summen und Zahl der Fehlereinträge überein (1.569 Fälle, 1.537 bestanden, 32 fehlgeschlagen, je 0 übersprungen, abgebrochen, todo). Build und beide Bildjobs erfolgreich gemeldet. verify (1) ohne SHA, Zahlen und Fehlereinträge in dieser Datei. Gesamtzahl daraus blockiert. Atlas-4-Test-BQ ergänzt Originalprotokoll separat. Gruppe 5, evaluation-eltern-browser.test.mjs 941/1309 mit verbliebenem Objekt, belegt für sich keinen Entwurfsverlust. Ursache offen.

## 4 · Befunde und vorbereitete synthetische Gegenproben

- A01-02 · P1 · BLOCKER · confirmed (Quellpfad). D06-03/04/05. index.html 7109 und 7207–09 verwerfen ab dem zweiten Fragezeichen den Rest. Bei Entwurf alt0 und #eltern?x=?&kind=dead bleibt x= ohne Ziel. 7287 greift nicht, 7295–96 kann ohne Fehleransicht den Entwurf löschen (10933), 7193 lässt die Route ohne Ziel zu. 8296–8304 bevorzugt gültige bisherige Auswahl bzw. Sitzung und erst dann das erste Profil. Der Bericht belegt die erste Auswahl für seinen Fall. Kein Nachweis fremder Rechte. Atlas1-BQ muss das vollständige Ziel bei Linkbildung und Auswertung erhalten und den Entwurf schützen. Prüfpaar mit gleichem Entwurf, erlaubtem anderen Erstprofil und ohne Nachweis zu dead, #eltern?x=&kind=dead und #eltern?x=?&kind=dead müssen beide zu BQ-2007 ohne Wechsel führen. Bei #eltern?kind=alt0&x=?&kind=dead muss wegen doppeltem Ziel BQ-2002 erscheinen. Bei bewusst gewähltem erlaubtem Ziel Abbruch mit unverändertem Titel, Profil und Fokus prüfen, Bestätigung nur bei erneut belegter Berechtigung. Auch 10586 schneidet die Abfrage im Verlauf ab. Nach erfolgreicher Entfernung bei beiden Schreibweisen die Zuordnung zum selben Elternkonto prüfen.
- A01-03 · P2 · MAJOR · confirmed (Quellpfad). D06-01/03/05. 7095–7104 prüfen Berechtigung und Inhalt getrennt. 8284–88 akzeptieren Sitzung, Passwortschlüssel oder bei ID_STORAGE jeden Kindschlüssel ohne Wertprüfung. Damit unterdrückt bereits grants: [] am richtigen Präfix BQ-2004 (7993, 8005). Auch 7132–34 kann dadurch eine unbrauchbare Alternative anbieten. Atlas1-BQ muss fachlichen Inhalt für genau das Ziel belegen. Gegenprobe ohne Testprofil, Sitzung oder Passwort, Zugriff über unveränderte Familienmitgliedschaft, fester Tag und identische Revision. Kein Eintrag, nur leere grants oder nur Lernstand eines anderen Kindes müssen BQ-2004 ergeben. Erst ein gültiger Lernstand desselben Kindes eröffnet die Ansicht und ermöglicht es als Alternative für ein anderes Ziel. Danach bei unveränderten Daten Zugriff entziehen, Namen und Lerninhalt sperren. Gesondert Passwort allein und Sitzung allein prüfen.

## 5 · Akzeptanzmatrix

Nur statische Kriterien, keine Laufzeitfreigabe. Zuordnung nach index.html 7113–34, 7187–96 und 10584–89 sowie isolierten Assertions in d06.test.mjs.

| Kriterium | Status | Nachweis und Gegenfall |
|---|---|---|
| BQ-2002 ungültiger Pfad, leeres oder mehrfaches Ziel | failed | Zweites Fragezeichen kann Mehrfachziel verdecken. Eine einzelne unbekannte ID reicht nicht. |
| BQ-2003 Ende einer Freigabe | passed | Fehlendes aktuelles Recht, passender Empfänger und gültige ID, vergangener Ablauftag oder eingetretener Widerruf. Fremder Empfänger, heute gültig oder künftiger Widerruf allein reichen nicht. |
| BQ-2004 Zugriff ohne lokalen Inhalt | failed | A01-03. Katalogziel 2004 statt 3002 vorhanden. |
| BQ-2005 Familienzuordnung | passed | Zuordnungsfunktion verlangt Entfernung für genau Kind und Elternkennung. Anderes Konto ohne Nachweis führt im neutralen Fall zu 2007. Durchgängiger Verlauf und echte Kontentrennung ungeprüft. |
| BQ-2006 Vorschau | passed | Vorschaukontext ohne spezifischeren Beleg. Bei passendem beendetem Recht hat 2003 Vorrang. |
| BQ-2007 unklare Ursache | passed | Rückfall der Entscheidung ohne belegte Ursache. Erreichbarkeit bei abgeschnittenem Ziel siehe A01-02. |
| Name und Alternativen | blocked | 7128–34 verlangt passenden Datensatz, aktuelles Recht und reales Profil. Anzahl geeigneter Alternativen durch A01-03 unsicher. |

## 6 · Grenzen

Modultests setzen Zugriff und Zeit teilweise künstlich, übergeben der Ursachenfunktion bereits ausgewertete Flags und prüfen weder vollständige URL noch kidHasData. Chromium DE/US mit synthetischen Konten laut A01. Eigene Simulation, Geräte, Safari, VoiceOver, echte Konten, Netzabgleich, Zurückweisung und Auslieferung ungeprüft. Kein Abgleich der Rohbilder oder vollständigen CI-Protokolle. Vor, während und nach Abgleich sowie bei tatsächlicher Zurückweisung Rechte, Ziel, Eingabe und Anzeige getrennt sichern. Erneut prüfen wertet lokal aus.

## 7 · Auswirkungen

Risiko lokaler Entwurfsverluste und irreführender Auswahl. Kein Beleg für unberechtigten Zugriff, Löschung gespeicherter Lernstände oder nötige Migration.

## 8 · Entscheidungen

Keine neue Produktentscheidung für Peter. R02 gilt.

## 9 · Rückgabe

RA_REVIEW f472468c an Atlas-4-Test-BQ. Atlas1-BQ liefert R02 mit roten und grünen Gegenproben. Hier Stopp bis gesonderter Rückgabe. Keine Freigabe.

## Nachtrag V2 · 18.12.2026 19:14 UTC · RA_REVIEW

Der ergänzte G01-Auszug (SHA-256 8e0bc1f6e389e85df79eb7275b3b4da25275362f96c0df1dc6b2fbba00e7948c) schließt die Zahlenlücke aus Abschnitt 3. Neun unterschiedliche Job-IDs tragen denselben vollständigen Prüf-SHA. Verify (1), Job 155371053303, ergänzt 294 Fälle, 287 bestanden, 7 fehlgeschlagen. Die sieben Einträge liegen an den Logzeilen 842, 21942, 43359, 43379, 64849, 64887 und 64976. Erster Fehler ist Test 41, tests/eltern-styleguide-teil1.test.mjs:177:1, Rückvergleich der Ausgangsfassung.

Unabhängige Addition über Gruppen 1–6 ergibt 1.863 Tests, 1.824 bestanden, 39 fehlgeschlagen (7/8/6/2/7/9). Je Gruppe stimmen Statussumme und Zahl der Fehlereinträge mit den Zählern überein. Alle 39 Fundstellen aus Pfad, Zeile und Spalte sind verschieden. Je null abgebrochen, übersprungen oder todo. Build und beide Bildjobs erfolgreich, ohne Fallzahlen im Auszug. Geprüft wurde die ergänzte Datei. Die Zähler allein belegen weder Filterfreiheit noch 39 verschiedene Fehlerursachen. FAIL und weitere Grenzen bleiben bestehen.
