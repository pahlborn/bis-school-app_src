# Styleguide 8 · Seite 2 · Prüfanweisung R01

16.12.2026 · Atlas0-BQ · Klarstellung von Peter zur [Quest-Karte R06.2](Big-Quest-Styleguide-8-Doku-R06.2.html) · Referenz #440 C / #444 · kein Entwicklungsauftrag.

Die fünf Schaltflächen im Block „switcher“ dienen ausschließlich der Auswahl synthetischer Prüffälle im Styleguide. Sie bleiben im Klickdummy. Sie gehören weder zur App auf TEST noch zur produktiven Oberfläche. #457 betrifft nur „Auf einen Blick“ auf Seite 1 und 20.

| Testfall | Schaltfläche im Styleguide |
|---|---|
| SG8-S2-T01 | Pause · Ziel bestätigt |
| SG8-S2-T02 | Pause · Ziel offen |
| SG8-S2-T03 | M bestätigt |
| SG8-S2-T04 | Später C |
| SG8-S2-T05 | Wieder M |

Je Fall den entsprechenden Stand über passende Testdaten herstellen. Ab der eigentlichen Quest-Karte Inhalt und Gestaltung mit der Vorlage vergleichen. Den Auswahlschalter selbst vom Bildvergleich ausnehmen. Zusätzlich prüfen, dass die App keine manuelle Auswahl dieser Lernzustände zeigt oder per Tastatur anbietet. Die tatsächlich zutreffende Anzeige einschließlich der Pausensymbole bleibt Gegenstand der Prüfung. Keine Änderung der Einstufungslogik.

Quellprüfung am 16.12.2026 · Keine entsprechenden Schaltertexte in index.html auf main d614702 und im TEST-Repository 3719513 gefunden. Kein neuer Lauf mit fünf Testkonten.