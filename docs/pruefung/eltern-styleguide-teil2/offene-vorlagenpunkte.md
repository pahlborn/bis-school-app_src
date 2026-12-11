# Offene Vorlagenpunkte · keine Gesamt-UI-Freigabe

Diese konkreten Fragen liegen bei Peter/Atlas2. Es wird keine ausstehende Antwort vorausgesetzt und kein eigener Ersatz gebaut.

- **C20 / Fieldset und Legend:** [Gemeinsamer Baustein fehlt](shared-css-bedarf.md). Die Demo-Abstände/-Schrift kommen ausschließlich aus geschützter Workbench-CSS; Produktfallback bleibt kanonischer Stack mit ursprünglicher Legend. Beide eigenen Zusatzregeln sind zurückgenommen.
- **C21 / inneres Editor-Zurück:** Guide9-6/8 hat einen eigenen kleinen Rückweg zu9-1. Die bestehende App zeigt Quelle und manuelle Eingabe zusammen; Korrektur hat bewusst keine neue Quelle. Das genaue gemeinsame Importmodell und der Editor-Rückweg müssen vorlagenseitig präzisiert werden. Kein erfundener neuer Schritt/Callback. Der eindeutige Vorschau-Rückweg delegiert bereits an die vorhandene Bearbeitenaktion; Footer-Bearbeiten und Page-Level-Zurück bleiben.
- **C23 / tatsächliches Extraktionsergebnis:** Die App behält ihren vollständigen echten Kriterieneditor mit je eigener Einstufung/Bereich/Originalbeleg und anschließender Vorschau. Die ältere Guide9-3-Demo zeigt Quest-Zuordnungsselects und einen anderen Hinweis. Ihre Übernahme würde bestehende Funktionen/Daten verändern oder einen unwahren Questselect-Hinweis erzeugen. Dieses nicht äquivalente Modell wird ohne konkrete Begrenzung nicht ersetzt.

Unabhängige vollständige UI-Freigabe bleibt deshalb offen. Alle übrigen konkret zugeordneten Änderungen, echte Originalaktionen/No-write-Nachweise sowie aktuelle CI/Bilder werden unabhängig davon fertiggestellt. Native Hüllenlabels und `Practise Today` bleiben tatsächliche Laufzeitdaten/beschlossener Name; zusätzliche Sicherheits-, Freigabe-, Quellen- und Kindfunktionen bleiben erhalten.
