# V4 · Runde 2 · tatsächlicher Restauftrag

Ausgangspunkt ist der fehlgeschlagene, unveränderliche R1-Zwischenstand `5e6c6036d9651831f777ca72129bdf070c0cd833`. Auftrag CODEX-R2-01 folgt den tatsächlichen abgeschlossenen Team- und getrennten unabhängigen R1-Analysen. Atlas hat die ergänzende QA eingeordnet und den technischen Schnitt freigegeben. Keine Merge-, Push- oder Veröffentlichungsfreigabe.

| ID | Tatsächlicher Befund | Quelle / genau begrenzter Schnitt |
| --- | --- | --- |
| R2-01 | Argus ARGUS-R1-01: Eltern behalten den Katalog; Lehrkraft und lesender Admin mit Schulfreigabe verlieren ihn. | Bestehenden Katalog unter den Evaluations für diese bisher berechtigten Rollen erhalten. Eltern-Hilfe behalten; reine Lernfreigabe weiterhin ohne Katalog. Keine Rollenregel oder neue Seite. |
| R2-02 | Nova NOVA-R1-F01: Footer und actions auf demselben Knoten strecken beide Aktionen. | Original `styleguide/lieferung2-23.js:113–117`: Footer enthält innere actions-Zeile. Native Aktionen/Hook/Text und äußerer Quest-Klappbereich bleiben erhalten. |
| R2-03 | Unabhängig IR1-001: kompakter Pfeil übernimmt alte 20,8 px und Endausrichtung. | Original `styleguide/styleguide.js:73`: kompakter Pfeil ohne alte pnav-arrow-Klasse. Nur diese Kollision entfernen; keine neue CSS-Regel. |
| R2-04 | Sentinel/Atlas: vier Kopf-/Menüziele haben falschen nativen Typ. | Original `styleguide/styleguide.js:25–31`, CT-05/R01-001: genau pHelp/pPractice/pSettings/pAbout als A mit echten kindbezogenen Zielen. Bestehende Varianten und Rollenfilter behalten. |
| R2-Q01 | Vollständiger R1-Testlauf: Update nach Kinderrunde überschreitet 10 s. | Alte und neue Produktquelle vergleichen, begrenzte Timing-Reproduktion. Nur nachgewiesene Testvoraussetzung korrigieren; kein vermuteter Produktfix. |

Die ursprünglichen vollständigen Berichte und Backlog-Versionen bleiben in der Auftragskontrolle erhalten: `argus-r1/final-report-5e6c603.md`, `nova-r1/audit-report.md`, `independent-r1/r1-final-report.md`, `round2-backlog-v1.md`, `round2-backlog-v2.md`. R2-04 ist die einzige zusätzliche, durch Atlas eingeordnete Produktkorrektur aus der ergänzenden QA.

Unverändert gehalten: offene Peter-Frage zu äußeren Quest-Karten und Startzuständen; manuelle Hierarchie/Zählungen; P4/P14-Varianten; M/E-Erklärungsepoche; einzigartige Schul-/Zusammenfassungs-/Blattergebnisdaten; unbebilderte Bearbeitungsabläufe. Das fehlende Anchor-Rezept der P3-Themenkacheln geht an den Quelleneigentümer; kein App-Override und keine Umstellung zu Buttons. Geerbte PDF-Minusdarstellung bleibt außerhalb dieses UI-Auftrags. Die frühere externe-Link-Sichtbarkeitsverletzung hat keine festgestellte Ursache; ihre echte Sichtbarkeitsprüfung bleibt erhalten.
