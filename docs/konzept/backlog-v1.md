# Big Quest · Konsolidierter Backlog und V1

18.12.2026 · Atlas0-BQ · R02 · [Quellstand 793b95c5](https://github.com/pahlborn/bis-school-app_src/commit/793b95c5291056023b617595c33992253082731e) · [Strukturentscheidung #459](https://github.com/pahlborn/bis-school-app_src/issues/459) · [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md)

**Ziel** ist eine abschließbare erste Version, in der Kinder freiwillig üben und Eltern den Lernstand verstehen. Die letzte dokumentierte TEST-Auslieferung ist [0.166.12-beta, Build 414](https://github.com/pahlborn/bis-school-app_src/issues/457). Produktentscheidungen, Umfang einer Version, Entwicklungsauftrag und Auslieferung werden getrennt geführt.

## Entscheidung mit Peter

| Reihenfolge | Gegenstand | Beschluss |
|---|---|---|
| 1 | Wo endet V1? | Offen. Vorschlag von Atlas0-BQ ist die abgenommene Web-Version für den Familienbetrieb. Alternativen sind der erste interne oder der externe TestFlight-Stand. |

Erst nach dem Beschluss folgt der nächste Einzelpunkt. Bereits entschiedene Details bleiben erhalten. Die Aufnahme in diese Übersicht erteilt keine Umsetzungserlaubnis.

## Was zuerst ansteht

1. **Atlas0-BQ** hat die abgegrenzten Funktionen von [#469](https://github.com/pahlborn/bis-school-app_src/issues/469) und [#462](https://github.com/pahlborn/bis-school-app_src/issues/462) geprüft. [Abnahme und Integrationsgrenzen](abnahme-469-462-R01.md). Kein isoliertes Ausliefern von [#462](https://github.com/pahlborn/bis-school-app_src/issues/462). Nach separatem Integrationsauftrag sind die Konflikte zu lösen und die gemeinsame Fassung erneut zu testen.
2. **Atlas0-BQ und Atlas-4-Test-BQ** gleichen die noch offenen Abnahmebefunde mit dem tatsächlich ausgelieferten Stand ab. Peter entscheidet über die Anwenderabnahme. F-013 bis F-016 gehören zur Restliste. [#466](https://github.com/pahlborn/bis-school-app_src/issues/466) bleibt bei Atlas1-D auf die bestehende Elternhilfe begrenzt.
3. **Atlas0-BQ mit Peter** legt die V1-Grenze fest und ordnet die noch nicht eingeplanten Pakete einzeln zu. Paket 4 folgt im bisherigen Fahrplan auf die Gestaltung. Einen neuen Vollumbau des Elternbereichs sieht diese Planung nicht vor.

## Arbeitsübersicht

Die acht Initiativen und 30 Arbeitstitel aus [#459](https://github.com/pahlborn/bis-school-app_src/issues/459) bleiben erhalten. Jede Zeile führt gleichartige Meldungen und Aufträge zusammen. „Bestand“ bezeichnet vorhandene Funktionen, „Nachprüfung“ verlangt einen Abgleich mit dem jüngsten Stand. „Entschieden“ bezieht sich auf die fachliche Richtung. „Abgrenzung“ lässt die Zuordnung zu V1 offen.

### 1 · Zugang und Konten

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Anmeldung und erstes Einrichten | Bestand | Anmeldung, Einladung und erstes Kennwort zusammen prüfen. Veraltete Pilotzugänge getrennt behandeln. [#423](https://github.com/pahlborn/bis-school-app_src/issues/423) |
| Identität und Profil | Nachprüfung | Anzeigename ausgeliefert. T-009 aus [#456](https://github.com/pahlborn/bis-school-app_src/issues/456) A nur mit reproduzierbarem doppeltem Zusatz korrigieren. [#422](https://github.com/pahlborn/bis-school-app_src/issues/422) |
| Zugang schützen und wiederherstellen | Bestand | Wiederherstellung und neue Absicherung erhalten. Hilfetexte und reale Wege abgleichen. [#167](https://github.com/pahlborn/bis-school-app_src/issues/167) |
| Geräteverbindungen | Offen | F-002 in [#357](https://github.com/pahlborn/bis-school-app_src/issues/357) bearbeitet. F-013 Zweck, Aktivität und Entfernen verständlich erklären. Automatisches Verbinden nach Neuinstallation gehört zu V2 ([#450](https://github.com/pahlborn/bis-school-app_src/issues/450)). |

### 2 · Familie und Zusammenarbeit

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Familienmitglieder | Bestand | Kinder anlegen, weitere Eltern und Mitgliedschaften mit [#454](https://github.com/pahlborn/bis-school-app_src/issues/454) abgleichen. Keine erneute Menügestaltung. |
| Kinderprofil und Schule | Bestand | F-004 durch Wegfall der Teil-Löschung ersetzt. Profile, Schule und Klasse erhalten. Jahrgangswechsel separat für V2. |
| Lernstand teilen | Prüfung | RA5 auf gemeinsamer Fassung [#469](https://github.com/pahlborn/bis-school-app_src/issues/469) und [#462](https://github.com/pahlborn/bis-school-app_src/issues/462) prüfen. A17 betrifft dagegen die Bestätigung der Empfängerrolle vor externer Beta. Zustellung an neue entfernte Konten gesondert klären. |
| Einstellungen des Kindes | Bestand | Extras und Kalenderdatei erhalten. F-005 in [#357](https://github.com/pahlborn/bis-school-app_src/issues/357) bearbeitet. Kalenderumbau und saisonale Schalter später. |

### 3 · Lernentwicklung verstehen

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Auf einen Blick | Nachprüfung | [#446](https://github.com/pahlborn/bis-school-app_src/issues/446), [#449](https://github.com/pahlborn/bis-school-app_src/issues/449), [#453](https://github.com/pahlborn/bis-school-app_src/issues/453) und [#457](https://github.com/pahlborn/bis-school-app_src/issues/457) mit [#461](https://github.com/pahlborn/bis-school-app_src/issues/461) zusammenführen. T-001 bis T-008 und T-010 auf dem ausgelieferten Stand prüfen. Sichere Themen, Lernziel, Titel und Aktivität getrennt beurteilen. |
| Wo steht das Kind? | Abnahme | F-017 Paket A [#467](https://github.com/pahlborn/bis-school-app_src/issues/467) / [#469](https://github.com/pahlborn/bis-school-app_src/issues/469). Freigabezahl, Herkunft, Legende, graue Zustände, Themenweg und zugehörige Hilfe gehören zum selben Paket. |
| Fach und Lernverlauf | Abnahme | F-018 US01 [#440](https://github.com/pahlborn/bis-school-app_src/issues/440) / [#462](https://github.com/pahlborn/bis-school-app_src/issues/462) mit N01. US02 Erstversuche, Hilfen und Aufgabenwege separat abgrenzen. US03 [#466](https://github.com/pahlborn/bis-school-app_src/issues/466) nur Text „So können Sie Mia helfen“. [#471](https://github.com/pahlborn/bis-school-app_src/issues/471) und [#472](https://github.com/pahlborn/bis-school-app_src/issues/472) sind keine Freigabe für einen App-Umbau. |
| Interessen des Kindes | Offen | Sechs Bewertungen in [#449](https://github.com/pahlborn/bis-school-app_src/issues/449). F-015 betrifft Abstände. F-001 Rückmeldung bei Daumen in [#357](https://github.com/pahlborn/bis-school-app_src/issues/357) behandelt. Die Wirkung von 👎 auf spätere Witze gesondert überprüfen. |
| Lerngespräch | Offen | F-016 knappe Einführung zu „Explain it to me“. Kein neuer Gesprächsablauf. |

### 4 · Schule und Aufgabensteuerung

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Schulbewertungen übernehmen | Abgrenzung | [#178](https://github.com/pahlborn/bis-school-app_src/issues/178) manuelle Eingabe als eigener Weg. [#185](https://github.com/pahlborn/bis-school-app_src/issues/185), [#186](https://github.com/pahlborn/bis-school-app_src/issues/186), [#195](https://github.com/pahlborn/bis-school-app_src/issues/195), [#197](https://github.com/pahlborn/bis-school-app_src/issues/197) und PRs [#187](https://github.com/pahlborn/bis-school-app_src/issues/187)–#190, [#192](https://github.com/pahlborn/bis-school-app_src/issues/192), [#196](https://github.com/pahlborn/bis-school-app_src/issues/196), [#198](https://github.com/pahlborn/bis-school-app_src/issues/198) als zusammenhängende Pilotgeschichte führen. Produktiver KI-Umfang ungeklärt. |
| Schulbewertungen einordnen | Bestand | Kriterien, Belege und Wirkung auf Lernziele bewahren. [#421](https://github.com/pahlborn/bis-school-app_src/issues/421) und [#462](https://github.com/pahlborn/bis-school-app_src/issues/462) nur mit passender Schulquelle prüfen. |
| Aufgaben steuern | Nachprüfung | 3.8 bis 3.8c, 3.12. Gesperrte Lernziele, fehlende Evaluation und Wechsel automatisch / manuell am aktuellen Stand prüfen. |
| Unterrichtsrückmeldungen | Nachprüfung | „Coming up“ und Unterrichtsmeldung mit Elternentscheidung, Rücknahme und Reihenfolge prüfen. Lokale Meldungen bei geteiltem Lernzugriff gesondert beurteilen ([#467](https://github.com/pahlborn/bis-school-app_src/issues/467)). |

### 5 · Üben und Lernen

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Übungsrunde | Entschieden | F-009 Rechenhilfe mit passenden Sprüngen und Beispiel. Digitales Schmierblatt für alle Quests separat einplanen ([#412](https://github.com/pahlborn/bis-school-app_src/issues/412), [#413](https://github.com/pahlborn/bis-school-app_src/issues/413)). Keine Auswirkung auf Bewertung oder Speicherung. |
| Arbeitsblätter | Bestand | Erstellen, Drucken, Ergebniseingabe und Rückweg bewahren. Mission Finisher nur einmal je Blatt im Paket 4 prüfen. |
| Lernangebote | Abgrenzung | Studios, Vorlesen und Aufnahmen erhalten. Lernlabor [#251](https://github.com/pahlborn/bis-school-app_src/issues/251), [#252](https://github.com/pahlborn/bis-school-app_src/issues/252), [#455](https://github.com/pahlborn/bis-school-app_src/issues/455), [#465](https://github.com/pahlborn/bis-school-app_src/issues/465), [#468](https://github.com/pahlborn/bis-school-app_src/issues/468), [#470](https://github.com/pahlborn/bis-school-app_src/issues/470) mit Jahresziel aus [#463](https://github.com/pahlborn/bis-school-app_src/issues/463) abgleichen. Zwölf Musterarten sind kein Nachweis der vollständigen Jahresabdeckung. |
| Übungsstand berechnen | Bestand | Berechnung, Erstversuche und 21-Tage-Regel schützen. F-018 verändert die Darstellung. Von Schulstufe und Titeln getrennt testen. |

### 6 · Motivation und Entdecken

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Belohnungen | Entschieden | Paket 4 nach Karriereplan V4. F-008, drei Abzeichen, Titel nach Units, Konfetti und Abgrenzung zum Wissensbaum. Zuordnung der Quests noch Entwurf. [#255](https://github.com/pahlborn/bis-school-app_src/issues/255) und [#405](https://github.com/pahlborn/bis-school-app_src/issues/405) als Vorarbeiten behandeln. |
| Rundenrückblick | Entschieden | F-010 alle beteiligten Themen und einheitliche Namen. Ergebniskarte nach F-008 gemeinsam mit der Sternelogik prüfen. |
| Tages- und Sonderinhalte | Bestand | Geschichten, Witze und Advent erhalten. [#347](https://github.com/pahlborn/bis-school-app_src/issues/347) ist ein eigener Textvorschlag. Abschaltbarkeit saisonaler Inhalte für V2. |

### 7 · Orientierung und Hilfe

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Navigation | Nachprüfung | F-012 mit [#458](https://github.com/pahlborn/bis-school-app_src/issues/458) abgleichen. [#456](https://github.com/pahlborn/bis-school-app_src/issues/456) D für Fokus, Menü und Positionsverlust. Rückweg aus Aufgabenvorschau und Linkfokus bei „Auf einen Blick“ getrennt von [#469](https://github.com/pahlborn/bis-school-app_src/issues/469) führen. |
| Hilfe und Handbuch | Offen | 3.5, 3.6 und 3.19 mit [#443](https://github.com/pahlborn/bis-school-app_src/issues/443), [#458](https://github.com/pahlborn/bis-school-app_src/issues/458) und [#469](https://github.com/pahlborn/bis-school-app_src/issues/469) abgleichen. F-003 in [#357](https://github.com/pahlborn/bis-school-app_src/issues/357) bearbeitet. Paket 5 umfasst englische Durchsicht und Handbuch. Veraltete Hinweise auf Geräte und Pisolala gesondert prüfen. |
| Konzept und Produktinformation | Bestand | Paket 2 mit [#315](https://github.com/pahlborn/bis-school-app_src/issues/315) ausgeliefert. Hinweise, Quellen, Namen und Konzept bei relevanten Änderungen synchron halten. Fachprüfung vor fremden Familien offen. |

### 8 · Betrieb und Daten

| Epic-Arbeitstitel | Stand | Zusammengeführter Umfang und nächster Schritt |
|---|---|---|
| Start und Abgleich | Nachprüfung | F-007, F-011 und [#424](https://github.com/pahlborn/bis-school-app_src/issues/424)–#426, [#428](https://github.com/pahlborn/bis-school-app_src/issues/428), [#431](https://github.com/pahlborn/bis-school-app_src/issues/431), [#433](https://github.com/pahlborn/bis-school-app_src/issues/433), [#436](https://github.com/pahlborn/bis-school-app_src/issues/436) mit [#427](https://github.com/pahlborn/bis-school-app_src/issues/427), [#429](https://github.com/pahlborn/bis-school-app_src/issues/429), [#434](https://github.com/pahlborn/bis-school-app_src/issues/434) und [#439](https://github.com/pahlborn/bis-school-app_src/issues/439) abgleichen. F-014 Wortlaut. [#447](https://github.com/pahlborn/bis-school-app_src/issues/447), [#448](https://github.com/pahlborn/bis-school-app_src/issues/448) und [#464](https://github.com/pahlborn/bis-school-app_src/issues/464) sind Prozessdokumentation. Umbau bis TestFlight vertagt. |
| Daten verwalten | Nachweis offen | F-006 in [#357](https://github.com/pahlborn/bis-school-app_src/issues/357). Vor Freigabe für die Kinder echte ältere Sicherung geschützt wiederherstellen und Erreichtes vergleichen. Speicherwechsel und Löschfolgen separat planen. |
| Administration | Nachprüfung | Alte Testinstanzen und Proben inventarisieren. Release-Test T-RELEASE-01652-01 und historische Prüfdaten abgleichen. Spätere Diagnoseautomatik von vorhandener Administration trennen. |

## Bereinigung der bisherigen Einträge

| Bisherige Einträge | Führender Stand |
|---|---|
| Paket 1, Paket 2, Paket 3 | Grundlagen [#253](https://github.com/pahlborn/bis-school-app_src/issues/253), Bereinigung [#315](https://github.com/pahlborn/bis-school-app_src/issues/315), Elternumbau [#333](https://github.com/pahlborn/bis-school-app_src/issues/333), [#344](https://github.com/pahlborn/bis-school-app_src/issues/344) und [#357](https://github.com/pahlborn/bis-school-app_src/issues/357) umgesetzt. Die alten Aufträge A, D und E sind ersetzt. B, F und H nur auf konkrete Restlücken prüfen. Paket S und spätere Korrekturen bleiben eigene Nachweise. |
| F-001 bis F-007, F-011 und F-012 | Umsetzungsbelege und verbleibende Prüfungen gemäß Übersicht. Kein pauschales Schließen aufgrund eines Versionswechsels. |
| T-001 bis T-010 | T-001/002 keine pauschalen Fehler. T-003 Layout, T-004 doppelte Erfolge, T-005 Profilwert, T-006 fehlendes Datum, T-007 mehrfache Hinweise, T-008 Lernzielprognose, T-010 belegte Stärken gegen [#461](https://github.com/pahlborn/bis-school-app_src/issues/461) prüfen. T-009 gehört zum Profil. |
| F-017 und F-018 | Kein zweiter Auftrag für Legende, graue Zustände oder Datum. Freigabe auf Paket A und US01 begrenzt. US02 und US03 sind separat. |
| Karriereplan V4 | Drei Abzeichen ersetzen die alte Achterliste. Problem Solver, Practice Pro und Mission Finisher. Jede gelöste Aufgabe ergibt einen Stern, aufgedeckte Lösungen keinen. Feste Titel nach Units ersetzen Prozentgrenzen. [Zuordnung Grade 3](titel-units-grade3.md) ist ein Entwurf. Jahreskarte und Grow sind gestrichen. |
| Schmierblatt | Die spätere Entscheidung „alle Quests“ ersetzt die offene Ortsfrage. Keine Speicherung und keine Wirkung auf das Ergebnis. Umsetzung separat zuordnen. |
| Lernlabor | Oxford PYP 3 und Ontario Grade 3 als gemeinsames Jahresziel. Übertrag, Geld, Geometrie, Raster, Venn- und Carroll-Diagramme, Code, Bilddiagramme, Strichlisten und Uhren abgleichen. [#468](https://github.com/pahlborn/bis-school-app_src/issues/468) ist eine Auswahl. Prüfberichte [#465](https://github.com/pahlborn/bis-school-app_src/issues/465) und [#470](https://github.com/pahlborn/bis-school-app_src/issues/470) nicht als Produktänderungen behandeln. |
| Dokumentationszweige | [#460](https://github.com/pahlborn/bis-school-app_src/issues/460) enthält u. a. R07.13 für den Text der Elternhilfe. Für die Abnahme gelten R07.10 und R07.11. Bei späterer Integration die neueren Einträge auf main zu F-013 bis F-018 und Lernlabor bewahren. Keine ältere Gesamtdatei über main kopieren. |

## Stufen und zurückgestellte Arbeit

| Zeitpunkt laut Projektplanung | Inhalt |
|---|---|
| Vor Nutzung durch die Kinder | Anwenderabnahme und dokumentierte Wiederherstellung aus einer echten älteren Sicherung einschließlich Lernfortschritt. |
| Interner TestFlight-Stand | Paket 6. A9 und A13 in der Prüfliste. Der Fahrplan zieht A2 und A3 für das lokale App-Paket und Updates bereits hier vor, die ältere Prüfliste nennt extern. Diese Differenz bei der Terminierung klären. |
| Vor externen Familien | Paket 5, fachliche Durchsicht und Datenschutz. A1, A5, A6, A8, A14, A17 einschließlich Elternschutz, Toddle, KI und Rollenbestätigung. A10–A12 als Bestand erneut prüfen. |
| App Store | A4 Speicher, A7 Marken, A15 freiwillige Beiträge, A16 bisherige Produktentscheidung zur Kostenfreiheit. Vor Umsetzung die geltenden Anforderungen neu prüfen. |

**Später / V2** gemäß Backlog und ergänzenden Dokumentationsvorschlägen. Vollständige Einstufungswechsel ([#430](https://github.com/pahlborn/bis-school-app_src/issues/430)), Hilfen im Verhältnis zum Angebot ([#460](https://github.com/pahlborn/bis-school-app_src/issues/460)), Jahresziel, Jahrgangswechsel, Testkinder, britisches Englisch, saisonale Extras, Kalenderumbau, automatische Diagnose, BQ-1001-Wiederholung und Hinweissteuerung. Ferner Anmeldung auf weiteren Geräten ([#450](https://github.com/pahlborn/bis-school-app_src/issues/450)), neue Meldungsführung, CloudKit und Familienfreigabe, Speichergrenzen, IndexedDB und PencilKit. Übergangslösung für Web-Speicherung getrennt prüfen.

## Quellen und Pflege

[Rollen und Auftragsvorlage R01](atlas-rollen-auftragsvorlage-R01.md) gelten für die Vergabe und Rückgabe in Big Quest. R02 ergänzt auf Peters Anweisung die Zuständigkeiten und Prüfvorgaben als Verweis. Die Produktplanung bleibt gegenüber [R01](https://github.com/pahlborn/bis-school-app_src/blob/30c593539828f0ac44ad8a6f6ddf70f30a7f739f/docs/konzept/backlog-v1.md) unverändert.

[Produktentscheidungen](backlog.md) · [Fehler und Beobachtungen](../fehler-backlog.md) · [Fahrplan](fahrplan.md) · [Leitbild](leitbild.md) · [Handbuch](handbuch-notizen.md) · [frühere Aufträge](auftrag-atlas-elternbereich.md)

Bei jeder Entscheidung die betroffene Zeile mit Stand, Freigabe und nächstem Verantwortlichen aktualisieren. Die Originalbelege bleiben erhalten. Diese Übersicht bündelt die bekannten Arbeitspakete. Sie ersetzt weder die Detailkriterien noch eine vollständige Prüfung aller Funktionen.
