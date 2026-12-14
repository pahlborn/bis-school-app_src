# Big Quest · Styleguide und Entwicklungsdokumentation

[Stand 6 und 7 im Browser vergleichen](vergleich/README.md) · Lokale Adressen und Offline-Ausgabe

**[Stand 7 als interaktive HTML-Datei](stand-7/Big-Quest-Styleguide-7.html)** · [Änderungen gegenüber Stand 6](../../styleguide/stand-7/AENDERUNGEN.md) · [Umsetzung in der App](stand-7/UMSETZUNG.md)

Auf GitHub die HTML-Datei über „Download raw file“ herunterladen und lokal im Browser öffnen. Auf der Startseite führt „Lernverlauf ansehen“ zu den fünf Beispielverläufen. Unter „Hilfe“ liegen die fünf Einstiege. „Warteanzeigen“ enthält den Ablauf eines Neuversuchs. Der Vergleich mit den 15 Vorlagen funktioniert offline. Links zu GitHub und Literatur benötigen eine Verbindung.

## Welche Fassung gilt?

| Zweck | Fundstelle |
|---|---|
| Gestaltungsziel für die App | [Stand 7, bearbeitbare Quellen](../../styleguide/stand-7/) aus [PR #432](https://github.com/pahlborn/bis-school-app_src/pull/432) |
| Prüfbare Einzeldatei | [Big-Quest-Styleguide-7.html](stand-7/Big-Quest-Styleguide-7.html), automatisch erzeugt aus den Quellen desselben Git-Stands |
| Umsetzung und Abnahme | [Arbeitspakete, Codebezug und Prüffälle](stand-7/UMSETZUNG.md) |
| Bisherige Referenz für bestehende App-Tests | [Stand 6](../../styleguide/index.html) und [bisherige Lieferungen](../../styleguide/README.md) |
| Vorgeschichte | [Bestandsaufnahme](bestandsaufnahme.md), [Inhaltsabgleich](../konzept/inhaltsabgleich-styleguide.md), [Abgleich Lieferung 5](lieferung5-abgleich.md) |

Stand 7 beschreibt das Ziel. Welche Teile die App bereits erfüllt, wird je Arbeitspaket durch Commit und Abnahme belegt. Die Nummer des Styleguides ist unabhängig von der App-Version. Die im historischen Vergleich angegebene Grundlage 0.165.2 bezeichnet den damaligen Referenzstand.

## Pflege

Änderungen in den Quelldateien vornehmen. Bei jeder inhaltlichen Änderung im Änderungsprotokoll Datum, Anlass, bisheriges und neues Verhalten, betroffene Seiten, Entscheidung und Prüfnachweis ergänzen. Bei einer neuen Version die vorige Fassung einschließlich ihrer Vergleichsbasis erhalten. Gemeinsame Bausteine vor Änderungen auf Auswirkungen auf frühere Fassungen prüfen.

Vom Repository-Stamm aus mit Node.js und für die Browserprüfung mit Playwright ausführen. Bei Bedarf CHROMIUM_PATH auf den vorhandenen Browser setzen.

```sh
node docs/styleguide/stand-7/export.mjs
node docs/styleguide/stand-7/export.mjs --check
node styleguide/stand-7/pruefen.mjs
node styleguide/stand-7/pruefen.mjs docs/styleguide/stand-7/Big-Quest-Styleguide-7.html
```

Der [Export](stand-7/export.mjs) bindet Skripte, Stile, Schriften, Bildvorlagen und die Quest-Karte lokal ein. Der zweite Aufruf vergleicht die erzeugte Fassung bytegenau mit der eingecheckten Ausgabe. Die Einzeldatei gehört im selben Pull Request zu den Quellen. Sie ist ausschließlich Entwicklungsdokumentation und gehört nicht in das öffentliche App-Paket.

**Prüfung am 14.12.2026** · Quelle und Ausgabe bestanden je 60 Kombinationen der Quest-Karte sowie die Navigation zu vier Handbuchzielen, den Neuversuch, die Evaluation und das Änderungsprotokoll. In einer zusätzlichen Offline-Prüfung mit der Admin-Vorschau ließen sich 20 Seiten und 15 eingebettete Vergleichsbilder ohne HTTP-Anfrage und ohne JavaScript-Fehler öffnen. Lokales Chromium mit Beispieldaten. Die Prüfung umfasst keine Ausführung der App auf Apple-Geräten.
