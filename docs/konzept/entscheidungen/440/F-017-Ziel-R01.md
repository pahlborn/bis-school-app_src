# F-017 · Wo steht das Kind? · Zielrevision 1

16.12.2026 · Atlas0-BQ · PI 03 · Elternübersicht Seite 1, Karte 2 · Fachautorin LEXA. Peter hat auf die Frage zum [Zielentwurf 1](https://github.com/pahlborn/bis-school-app_src/blob/39036bd58f98abfb949463f941f9e2636e5313ab/docs/konzept/entscheidungen/440/F-017-Zielentwurf-01.md) mit „das ist ok so“ zugestimmt. Wortlaut unverändert. Freigabe des Epic-Ziels, keine Freigabe einer Änderung an Oberfläche, Bewertung oder App.

## Freigegebenes Ziel

Eltern sollen sich einen Überblick darüber verschaffen können, was ihrem Kind in den einzelnen Fächern bereits gelingt und wo es Unterstützung brauchen könnte.

Für jedes Fach soll erkennbar sein, wie viele der zugehörigen Quests dem Kind zum Üben offenstehen und wie weit es in den einzelnen Themen ist. Dabei sollen Eltern unterscheiden können, ob die Einstufung auf einer schulischen Evaluation oder auf den Übungsergebnissen in Big Quest beruht. Fehlt für ein Thema noch die Grundlage für eine Einschätzung, soll auch das deutlich werden.

So können Eltern gezielt ein Fach öffnen und sich den Lernverlauf zu einem Thema genauer ansehen.

## Zielabgleich P01 · Styleguide R07.2

[Geprüfte Vorlage](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html) · SHA-256 d359759254f789220e7c543daefd2a3eb869a5c5c4d7bf684b550e9305d1cca2. Atlas0-BQ hat die deutsche Vorlage in Chromium bei 390 und 1200 px von der Übersicht zur Maths-Karte und zum Fall „Erste Übungen“ geprüft. Alle fünf Fächerzugänge bei 1200 px betätigt. Quellenvergleich mit dem App-Code. Keine neue App-Abnahme.

- [Übersicht](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html#L3319-L3327) und [Kapitel](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html#L3361) enthalten Fächer, Freigabezahlen, Einzelmarkierungen, Legende und den Weg ins Fach. Eine zusammenfassende Note ist nicht vorgesehen.
- „5 von 10 Quests frei“ folgt der früheren Entscheidung. Der Zweck „zum Üben verfügbar“ und der Unterschied zum Lernerfolg sind nicht eindeutig. Science zeigt drei freigegebene Quests und drei graue Markierungen. Kein Beleg für einen Zählfehler.
- Die Legende und [FAQ](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html#L1366) sagen bei Grau „noch nicht geübt“. Das freigegebene Beispiel „Erste Übungen“ zeigt bereits 2 von 3 richtig und noch keine Einstufung. [Berechnung](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L2346-L2358). Für den Wechsel vom schulischen Ausgangspunkt gelten sechs gewertete Einträge. Sechs beantwortete Fragen sind nicht gleichbedeutend, siehe [Handbuch](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L6020-L6022). Die Bedeutung gefüllter und umrandeter Markierungen sollte eindeutig sein.
- Die Übersicht nennt die Themen der einzelnen Segmente nicht. Sie erlaubt eine Orientierung im Fach. Der genaue Themenbezug muss beim Öffnen nachvollziehbar sein. In Maths fehlt auf Seite 1 jede M-Markierung, während Seite 2 standardmäßig für Time & Numbers den aktuellen Stand M zeigt. Getrennte Beispieldaten bilden keinen konsistenten durchgängigen Prüffall. Kein belegter Produktfehler.
- Nur [Maths ist in der Vorlage als Fachwechsel verdrahtet](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html#L3587). Die übrigen Kacheln erlauben keinen vollständigen Navigationstest. Deutsch hat in der Vorlage zwei Beispielquests, im [aktuellen Katalog](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L2575-L2583) eine Quest und ein Studio. Nullfall und Einzahl fehlen in der regulären Übersicht. Die App hat eine [allgemeine Fachnavigation](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L5014-L5027).

## Folgerung

Die Zielsetzung bleibt bestehen. Für die spätere Bearbeitung mit Nova und LEXA die Beispiele und Legende angleichen, die Bedeutung der Zahlen einschließlich Einzahl prüfen, vorhandene Hilfe knapp abgleichen und Herkunft und Thema von der Übersicht bis zur Detailansicht mit denselben Daten nachweisen. Nur die betroffenen Fundstellen vorlegen. Keine Neufreigabe der sechs F-018-Karten erforderlich. Diese Feststellung ändert weder R07.2 noch laufende Entwicklungsaufträge.
