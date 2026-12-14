# Big Quest · Stand 6 und 7 vergleichen

Der Vergleich öffnet auf dem PC die beiden Fachansichten nebeneinander. Links ist die bisherige Quest „Time & Numbers“ aufgeklappt. Rechts lassen sich die fünf Lernverläufe wechseln. Auf schmalen Bildschirmen startet Stand 7, „Vergleich“ ordnet beide Fassungen untereinander an. Über die Themenauswahl springen beide Ansichten zum selben Bereich. „Gesamter Styleguide“ öffnet die beiden Startseiten mit Bedienfeldern. Die Beispiele enthalten keine aktiven Familienkonten.

## Direkt im Browser mit lokaler Adresse

Im Repository-Stamm mit Node.js starten.

```sh
node docs/styleguide/vergleich/starten.mjs
```

| Ansicht | Adresse, solange der Prozess läuft |
|---|---|
| Vergleich | http://127.0.0.1:8765/ |
| Originalansicht Stand 6 | http://127.0.0.1:8765/stand-6/ |
| Originalansicht Stand 7 | http://127.0.0.1:8765/stand-7/ |

Strg+C beendet die Vorschau. Der Prozess lauscht nur auf der lokalen IPv4-Adresse. Er liefert ausschließlich diese drei HTML-Antworten aus. App, Git-Verzeichnis und übrige Dateien sind keine Routen. Es gibt keine Benutzeranmeldung. Andere Prozesse auf demselben Rechner können die Seiten abrufen. Keine Portweiterleitung einrichten. Die Vorschau verändert weder die Sichtbarkeit des Repositorys noch die Berechtigungen bei GitHub.

## Mitnehmbar als einzelne Datei

```sh
node docs/styleguide/stand-7/export.mjs --check
node docs/styleguide/vergleich/bauen.mjs
```

Die Datei Big-Quest-Styleguide-Vergleich-6-7.html aus dem aktuellen Ordner im Browser öffnen. Zum Speichern außerhalb des Arbeitsbaums kann ein Ausgabepfad als erstes Argument angegeben werden. Die Vergleichsdatei ist eine abgeleitete Ausgabe. Sie gehört weder ins App-Paket noch in eine zusätzliche Kopie der Quellverwaltung.

Stand 6 verwendet die [Quellen des bisherigen Styleguides](../../../styleguide/index.html) mit den 15 Bildvorlagen. Stand 7 verwendet die [versionierte Einzelausgabe](../stand-7/Big-Quest-Styleguide-7.html). Für einen historischen Vergleich den zugehörigen Git-Commit auschecken. Der Vergleich blendet die zusätzliche Navigation der Einzelansichten in der direkten Seitenauswahl aus, passt die Spaltenbreite an und isoliert die Einstellungen der Versionen. Inhalte und Bewertung bleiben unverändert.

## Prüfung und Veröffentlichung

Mit Playwright und Chromium nach dem Erzeugen der Vergleichsdatei ausführen. Die lokale Vorschau vorher beenden. Bei Bedarf CHROMIUM_PATH setzen.

```sh
node docs/styleguide/vergleich/pruefen.mjs
```

Der Test prüft die Originaladressen, verbotene Pfade und Methoden, den bytegenauen Export, die Ansichten bei 390 und 1366 Pixeln und alle sieben Themen mit und ohne Server. Als optionales Argument kann der Pfad zur erzeugten Datei übergeben werden.

Eine dauerhaft erreichbare Veröffentlichung ist eine eigene Entscheidung. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) kann auch Inhalte aus privaten Repositorys öffentlich bereitstellen. [Private Veröffentlichung](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site) setzt eine Organisation mit GitHub Enterprise Cloud voraus. Für einen geschützten Onlinezugang zuerst die Sichtbarkeit der Quellen und die Berechtigung der Leser prüfen. Vor Freigabe mit einem abgemeldeten Browser und einem nicht berechtigten Konto auch die direkten Versionsadressen testen. In diesem Paket sind kein Hosting, keine Veröffentlichungsaktion und kein externer Dienst eingerichtet.
