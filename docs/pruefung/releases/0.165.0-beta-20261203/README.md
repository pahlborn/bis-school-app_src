# Veröffentlichung 0.165.0-beta · 03.12.2026

Paket S, Teil 3: Gestaltung aus PR #379 und Aufbau des Elternbereichs aus [PR #381](https://github.com/pahlborn/bis-school-app_src/pull/381). Nach Peters Merge- und Veröffentlichungsfreigabe ausschließlich auf https://big-quest-test.github.io/ veröffentlicht.

- Quelle: `0aa8c057706625fa807831ef021dab52996b0ddd`; vollständiger Quellbaum identisch mit dem bereits geprüften PR-Kopf `ed11719`.
- Sicherung: `sicherung/stand-test-0.165.0` auf genau diesem Quellstand.
- Auslieferung: `c6cadb430376eb9e38f48a25caac1a49704aab35`. Nur `index.html` geändert; die übrigen Auslieferungsdateien und Probeseiten bleiben erhalten.
- Ganzer Testumfang auf dem Merge-Stand: **1.395/1.395**, keine übersprungenen oder abgebrochenen Fälle. Der ursprüngliche lokale `npm test` mit sieben Prozessen meldete zwei UI-Zeitüberschreitungen (1.393/1.395). Beide Fälle bestanden danach unverändert einzeln und in der vollständigen Wiederholung mit drei Prozessen, wie im bestehenden CI-Runner. Keine App-, Test-, Assertion- oder Zeitlimitänderung; der fehlgeschlagene erste Lauf bleibt im lokalen Prüfarchiv erhalten.
- Originaler Bau- und Veröffentlichungsweg: **18/18** Suchprüfungen, kein Entwurf, zentrale CSS genau einmal eingebettet. Auslieferungsbau 349, Hash `0aa8c05`.
- [Pages-Auslieferung](https://github.com/big-quest-test/big-quest-test.github.io/actions/runs/47163767227): Build und Deploy erfolgreich. `--live-pruefen`: **gleich**.
- Alle fünf tatsächlich per HTTPS geladenen Dateien sind bytegleich zum Build. Diese unveränderten öffentlichen Bytes wurden in sechs frischen anonymen Browserkontexten dargestellt: 390/768/1280 px, jeweils hell/dunkel, Touch nur bei 390/768. Kein Überlauf und keine Seitenfehler; alle 24 eingebetteten Adventsbilder decodieren in 512 × 512 px. Zwei kritische Originalbilder (390 hell und 1280 dunkel) zusätzlich persönlich angesehen.

[Maschinenlesbarer Nachweis](nachweis.json). HTTP-Prüfungen verwenden den dokumentierten Cloudproxy mit Node `--use-env-proxy`; TLS-Prüfung blieb aktiv. Die Browserprüfung nutzt die zuvor tatsächlich geladenen unveränderten Bytes am öffentlichen Ursprung und meldet das ausdrücklich, statt einen echten Kontentest vorzutäuschen. Für diese anonymen Browserprüfungen wurden keine Anmeldung und keine Kontenspeicher-, Toddle- oder E-Mail-Zugriffe verwendet; sie verarbeiten keine echten Konten- oder Kinderdaten. Die Screenshots und vollständigen lokalen Protokolle bleiben im Prüfarchiv `/workspace/work/bq-release-01650-control-20261203`.

Das Produktivsystem wurde nicht veröffentlicht. Peters Geräteprüfung und der Test mit einer echten älteren Sicherung stehen separat vor der Freigabe für die Kinder aus; die gemeinsame [12-Punkte-Prüfliste](../../paket3-und-s3-peter-checkliste.md) bleibt maßgeblich. Dieser Dokumentnachtrag ändert keine App und keine Fahrplan-Regel.
