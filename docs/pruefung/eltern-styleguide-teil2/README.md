# Elternbereich · Styleguide Teil 2 · 0.166.2-beta

Teil2 ist als geprüfter Entwurf in [PR #418](https://github.com/pahlborn/bis-school-app_src/pull/418) abgegeben: Aufgabensteuerung (4/14), Evaluations (5) und Evaluation übernehmen (9), mit Seite19 als Hinweisreferenz. Der vollständige [CI-Lauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/48795026051) auf `26f247b2e28689419200ae56ce57f64f7567d774` ist grün: **1522/1522 Tests,0Fehler/Abbruch/übersprungen**. Die aktuelle [Bildmatrix](https://github.com/pahlborn/bis-school-app_src/actions/runs/48795026006/artifacts/16528320857) enthält45Zustände/540Paare/810nativeJPEGs; [40 ausgewählte aktuelle Bilder](bilder.md) zeigen auch die letzten C27/C28-Korrekturen.

Die Darstellung verwendet direkt die gemeinsamen Bausteine. Fokusgruppen, Moduswechsel, Filter und Datumsliste entsprechen der ausgeführten Vorlage; Sortieren entfällt ausdrücklich. Bestätigung erhält den vollständigen Page9-Rahmen und einen funktionierenden Rückweg. Manuelle Hinweise stehen in ihren zugehörigen Gruppen; ohne Evaluation bleibt die ursprüngliche Pause-Erklärung einmal am Ersatzort und Gruppe2 entfällt. Fertige Übungsblätter besitzen den kanonischen vollständigen Aufklappkasten mit allen sechs Ergebnissen. Bestehende Daten, Aktionen, Quellenbelege, Fassungen, Studios und Berechtigungen bleiben.

- [Aktuelle Prüfungen, genaue Grenzen und Repo-Größe](pruefung.md) · [maschinenlesbarer Abschlussnachweis](checks-final.json)
- [Vorher/Nachher](vorher-nachher.md) · [neue/geänderte Texte DE/US-EN](texte-de-en.md)
- [Beibehaltene App-Funktionen und ursprüngliche Ziele](beibehalten.md) · [Rezeptbefunde](ra-disposition.md)
- [Vorlagengrenzen und erhaltene Abläufe](offene-vorlagenpunkte.md)

**Ein Gestaltungsrest bleibt offen:** Für Kriterium-Fieldset und Legend fehlt ein gemeinsamer Produktbaustein (C20). Workbench-CSS wird weder kopiert noch über eine zusätzliche `.sg`-Klasse eingeschleust; der vorhandene kanonische Produktfallback bleibt. [Konkrete Übergabe an Atlas2](shared-css-bedarf.md). Der vorhandene Extraktions-/Editorablauf bleibt nach ausdrücklichem Inhaltsabgleich bis zur Ergänzung seiner Vorlage erhalten (C21/C23). An diesen Stellen wird keine vollständige visuelle Identität behauptet.

`styleguide/`, `docs/styleguide/` und `src/module/` bleiben bytegleich zur Basis1fb063d. Die App behält ihre maximale Inhaltsbreite560px; die Bildschirmbreiten390/530/820px werden ohne künstliche Gleichbreite mit dem Guide verglichen. Alle Produktdaten der Nachweise sind synthetisch. Kein echter Provider-Versand, keine physische Safari-/iPad- oder Kundenabnahme. Kein externer Claude-Review wird behauptet.

Der letzte Abgabeschritt ergänzt ausschließlich diese Dokumentation und die40 Artefaktbilder; alle375 erfassten Code-/Test-/Producer-/Styleguide-Dateien bleiben exakt wie beim grünen Implementierungslauf. Der aktuelle CI-Status dieses Dokumentationskopfs wird im PR verlinkt. **Nicht gemergt, nicht veröffentlicht**; das Testsystem bleibt0.166.0-beta.
