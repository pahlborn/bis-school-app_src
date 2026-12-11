# Elternbereich · Styleguide Teil 2 · 0.166.2-beta

Teil2 gleicht Aufgabensteuerung (4/14), Evaluations (5) und Evaluation übernehmen (9) an den ausgeführten Styleguide im Peter-Preset an; Seite19 liefert die Hinweisbausteine. Basis ist der tatsächliche Squash von Teil1 `1fb063dbda71cf84c81454c583131f8a3a1883f2`. Technischer Autor ist Codex, ein eigenständiger Prüfer kontrolliert Quelle und gerenderte Oberfläche. Kein externer Claude-Review wird behauptet.

Die Aufgabensteuerung verwendet dieselben kompakten Fokuszeilen in Automatisch und Manuell, behält Abgeschlossen auch leer und lässt ohne Evaluation in Manuell Gruppe2 weg. Fach › Gruppe › Quest, Fokuszähler, Studios, Freigaben und sämtliche Übungsblattergebnisse bleiben. Evaluations behalten Datenstand, Originaltexte, Quellenbelege, alle vorhandenen Filter, Datumsliste, Korrekturen und Fassungsverlauf; Sortieren entfällt ausdrücklich. Echte manuelle Eingabe, Quellenprüfung, Vorschau, Bearbeiten und Neu-Zuordnung bleiben vollständig.

Die normale Bestätigung zeigt nun den vollständigen Page9-Rahmen. Der echte Zurückknopf führt zur vorhandenen Evaluationsliste und löscht nur den flüchtigen Anzeigehinweis; „Fertig“ leitet einmal an das ursprüngliche Öffnen weiter. Remap5.5 und Rücknahme5.4 bleiben im Evaluationsrahmen. Gesperrte bestätigte Quests und manueller Fokus verwenden ihre jeweils eigenen tatsächlichen Guide-Kästen. Offene/in Arbeit/fertige Blätter nutzen die drei richtigen gemeinsamen Statusvarianten.

- [Vorher/Nachher und verbindliche Ausnahmen](vorher-nachher.md)
- [Neue/geänderte Texte DE/US-EN einschließlich aller konsolidierten Copy-Befunde](texte-de-en.md)
- [Beibehaltene App-Funktionen und ursprüngliche Ziele](beibehalten.md)
- [Bildpaare und vollständige Actions-Matrix](bilder.md)
- [Tatsächliche Prüfungen und Grenzen](pruefung.md)
- [Genau disponierte Rezeptbefunde](ra-disposition.md)
- [Vorlagengrenzen und beibehaltene Abläufe](offene-vorlagenpunkte.md)

**Ein Gestaltungsrest bleibt offen:** Für Kriterium-Fieldset und Legend fehlt ein gemeinsamer Produktbaustein. Workbench-CSS wird weder kopiert noch über eine zusätzliche `.sg`-Klasse eingeschleust; der vorhandene kanonische Produktfallback bleibt. [Konkrete Übergabe an Atlas2](shared-css-bedarf.md). Der vorhandene Extraktions-/Editorablauf bleibt bis zur Ergänzung seiner Vorlage nach dem ausdrücklichen Inhaltsabgleich erhalten (C21/C23); keine Daten werden durch Demo-Selects ersetzt. An diesen Stellen wird keine vollständige visuelle Identität behauptet.

Die App bindet `styleguide/bausteine.css` direkt ein. `styleguide/`, `docs/styleguide/` und `src/module/` bleiben bytegleich zur Basis. Bestehende App-Maximalbreite560px bleibt; verglichen werden tatsächliche Bildschirmbreiten390/530/820px. App- und Guide-Hosts werden nicht künstlich gleichgezogen. Der Guide bleibt Deutsch/Peter-Preset/Honig hell und dunkel. Alle Produktdaten der Nachweise sind synthetisch. Kein echter Provider-Versand, keine Veröffentlichung oder Änderung an gespeicherten Daten, Generatoren, Sicherheit, Berechtigungen oder Abgleich.

Der saubere Autorcheckpoint und die aktuellen engen Prüfungen stehen im [maschinenlesbaren Nachweis](checks-copy-review.json). Vollständige aktuelle PR-CI, verifiziertes Actions-Artefakt und unabhängige Schlussrückgabe werden vom Integrator an genau diesem Quellenstand ergänzt. Bis dahin bleibt dies ein Entwurf, kein Gesamt-UI-, Safari-/iPad- oder Kunden-PASS. Kein Merge, keine Veröffentlichung.
