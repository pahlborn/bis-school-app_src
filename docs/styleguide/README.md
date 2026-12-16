# Big Quest · Gesamtstyleguide 8

**[Freigegebene HTML-Fassung öffnen](stand-8/Big-Quest-Styleguide-8.html)** · [Änderungsprotokoll und Prüfbelege](stand-8/AENDERUNGEN.md) · [Seitenzuordnung zur App](../planung/2026-12-15-bq-ui-009.md)

Peter hat Stand 8 E3 am 15. Dezember 2026 freigegeben. Die Einzeldatei enthält das gemeinsame Verzeichnis, die Seiten, ihre Unterseiten und die historischen Vergleiche. Auf GitHub über „Download raw file“ herunterladen und lokal im Browser öffnen. Für die Beispiele ist keine Anmeldung erforderlich.

## Wo finde ich was?

| Bereich | Einstieg im Styleguide | Umsetzung |
|---|---|---|
| Übersicht, Titel und sechs Bewertungen | Seiten 1 und 20 | [#446](https://github.com/pahlborn/bis-school-app_src/issues/446) |
| Einstellungen für das ausgewählte Kind | Seite 6 | [Seiten und Rückwege](../planung/2026-12-15-bq-ui-009.md) |
| Meine Familie | Seite 7 | [Prüfbericht](../pruefung/2026-12-15-bq-ui-009/README.md) |
| Mein Profil, Zugang und Geräte | Seite 21 | [Geräteprüfung](../pruefung/2026-12-15-bq-ui-009/geraete/README.md) |
| Lernverlauf, Hilfe und Warteanzeigen | Verzeichnis und Beispiele aus Stand 7 | [Umsetzung Stand 7](stand-7/UMSETZUNG.md) |

Die Freigabe betrifft die Gestaltung. Den tatsächlichen Auslieferungsstand dokumentieren die jeweiligen Aufträge und Prüfberichte. [#456](https://github.com/pahlborn/bis-school-app_src/issues/456) führt die offenen Prüfpunkte separat.

## Frühere Fassungen

[Stand 6 und 7 vergleichen](vergleich/README.md) · [Stand 7 als HTML](stand-7/Big-Quest-Styleguide-7.html) · [Änderungen zu Stand 7](../../styleguide/stand-7/AENDERUNGEN.md) · [Quellen Stand 7](../../styleguide/stand-7/) · [Stand 6](../../styleguide/index.html) · [Frühere Lieferungen](../../styleguide/README.md)

[Bestandsaufnahme](bestandsaufnahme.md) · [Inhaltsabgleich](../konzept/inhaltsabgleich-styleguide.md) · [Abgleich Lieferung 5](lieferung5-abgleich.md)

## Pflege

Vor einer Änderung den aktuellen Code, neuere Entscheidungen und TEST abgleichen. Neue Gestaltungen in einer eigenen Version des Gesamtstyleguides vorlegen. Datum, Anlass, bisheriges und neues Verhalten, Seiten, Entscheidung und Prüfung dokumentieren. Frühere Fassungen und Vergleichsbilder erhalten. Erst nach Freigabe der konkreten Vorschau und eigenem Auftrag in der App umsetzen. Der Styleguide bleibt interne Entwicklungsdokumentation.

### Historische Exportanleitung für Stand 7

Die folgenden Befehle gelten ausschließlich für Stand 7. Stand 8 ist als eigenständige HTML-Datei versioniert.

Vom Repository-Stamm aus mit Node.js und für die Browserprüfung mit Playwright ausführen. Bei Bedarf CHROMIUM_PATH auf den vorhandenen Browser setzen.

```sh
node docs/styleguide/stand-7/export.mjs
node docs/styleguide/stand-7/export.mjs --check
node styleguide/stand-7/pruefen.mjs
node styleguide/stand-7/pruefen.mjs docs/styleguide/stand-7/Big-Quest-Styleguide-7.html
```

Der [Export](stand-7/export.mjs) bindet Skripte, Stile, Schriften, Bildvorlagen und die Quest-Karte lokal ein. Der zweite Aufruf vergleicht die erzeugte Fassung bytegenau mit der eingecheckten Ausgabe. Die Einzeldatei gehört im selben Pull Request zu den Quellen. Sie ist ausschließlich Entwicklungsdokumentation und gehört nicht in das öffentliche App-Paket.

**Prüfung am 14.12.2026** · Quelle und Ausgabe bestanden je 60 Kombinationen der Quest-Karte sowie die Navigation zu vier Handbuchzielen, den Neuversuch, die Evaluation und das Änderungsprotokoll. In einer zusätzlichen Offline-Prüfung mit der Admin-Vorschau ließen sich 20 Seiten und 15 eingebettete Vergleichsbilder ohne HTTP-Anfrage und ohne JavaScript-Fehler öffnen. Lokales Chromium mit Beispieldaten. Die Prüfung umfasst keine Ausführung der App auf Apple-Geräten.
