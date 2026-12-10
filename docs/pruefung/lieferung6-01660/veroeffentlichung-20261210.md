# Veröffentlichung 0.166.0-beta · Testsystem · 10.12.2026

Peter hat Merge und Veröffentlichung am 10.12.2026 im lokalen Chat ausdrücklich freigegeben. PR [#396](https://github.com/pahlborn/bis-school-app_src/pull/396) ist normal gemergt. Veröffentlicht wurde ausschließlich [die Testinstanz](https://big-quest-test.github.io/).

- Quelle: `de7ef7e78f51cd482ee6b8df4f4f911ad7afb033`, Main nach PR #396; Quellbaum `e8d4a711672569de92560a87260946e19e11b272`, identisch mit geprüftem PR-Kopf `8f1ebd1`.
- Unveränderlicher Sicherungszweig: `sicherung/stand-test-0.166.0` auf genau diesem Main; Remote-Referenz geprüft.
- Vollständige deklarierte Standardtests auf diesem Main, bewährte CI-Parallelität 3: **1.484/1.484 bestanden**, 0 Fehler/Abbrüche/Skips/Todos. Start 12:30:03 UTC, Abschluss 2026-12-10T12:50:56.196713+00:00. Quellstand vorher/nachher gleich und sauber. Keine Filter oder abgeschwächten Grenzen.
- Bereits vor Merge: vollständige [PR-CI](https://github.com/pahlborn/bis-school-app_src/actions/runs/48536855711) 1.484/1.484 und unabhängige abschließende Nachprüfung 13/13. Diese Ergebnisse bleiben ihren jeweiligen Quellständen zugeordnet.
- Offizieller Bau `node werkzeug/testinstanz.mjs`: **18/18** Suchprüfungen. Version **0.166.0-beta**, N384, Hash `de7ef7e`, Build 10.12.2026 13:51, kein Entwurf.
- Offizielle Veröffentlichung mit `npm run testinstanz:veroeffentlichen -- --ziel … --text …`; alle eingebauten Prüfungen unverändert.
- Auslieferungs-Commit: `849d9516064daab4f079a6113846b55448564658`; vorher `598463d`. Nur `index.html` geändert, sämtliche Unterordner und übrigen Dateien erhalten. Push und Remote-Main geprüft.
- [Pages-Bau und Bereitstellung](https://github.com/big-quest-test/big-quest-test.github.io/actions/runs/48550088187) sowie [Versionsprüfung](https://github.com/big-quest-test/big-quest-test.github.io/actions/runs/48550091006) erfolgreich auf diesem Auslieferungs-Commit.
- Offizielles `node werkzeug/testinstanz-veroeffentlichen.mjs --live-pruefen`: **gleich**. Node 24 benutzt dafür den geerbten verwalteten Proxy bei aktivierter TLS-Prüfung; die Produktprüfung wurde nicht geändert.
- Alle fünf öffentlichen Dateien mit frischen GET-Anfragen gelesen und byteweise mit dem Build verglichen: **5/5 gleich**.
- Acht frische anonyme Chromium-Ansichten der unveränderten öffentlichen Bytes: 390×844, 768×1024, 1024×768 und 1280×900, jeweils hell/dunkel; ohne Seitenfehler oder horizontalen Überlauf. Touch-Ansichten ohne Hover geprüft. Alle externen Anfragen blockiert, keine Provider-Schreibversuche. Dies ist kein authentifizierter Geräte- oder physischer Safari/iPad-Test.

## Öffentliche Dateien

| Datei | SHA-256 der live gelesenen und bytegleichen Datei |
| --- | --- |
| index.html | `5d3d5ed96290d93f74f331b9a9076d1df5c152c79868b086f5c8fc659b8d796d` |
| manifest.webmanifest | `3fd8fd91f56de3813d2c7135afd4b15959bf567b4662b4ac29d5a73ba807d689` |
| icon-180.png | `3c63f5f3182aa21558d379836eee4e42b391e59ce417f48eff175c08efe29ee6` |
| icon-192.png | `a7978e221d0a4644f99ddde5a687178677fcad59787ac52f2400dc736ef81add` |
| icon-512.png | `0f812cebfc6dfe6c9199d51537d847a193dcf0c304ed0bf7d37a40a7c5ff6988` |

## Einordnung

Der [F-011-Quellbericht](f011-20261210/README.md) und die sechs Sprach-/Farbbilder behalten ihre tatsächlichen Erstellungsstände. Diese Notiz ergänzt den späteren vollständigen Main-Test und die Veröffentlichung. Frühere rote Läufe werden nicht nachträglich als bestanden ausgegeben. Die konkrete ursprünglich hängende Geräteanfrage bleibt ohne Geräteprotokoll unbestimmt; der native Fehlerpfad und die Korrekturen wurden reproduziert. Die fachliche Geräteabnahme bleibt bei Peter.

Diese Nachführung ändert keine App-, Test-, Styleguide- oder Versionsdatei. Sie dokumentiert die Veröffentlichung; es folgt daraus keine erneute Veröffentlichung derselben Version.
