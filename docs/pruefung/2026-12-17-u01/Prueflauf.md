# U01 · Prüfablauf und Befunde

17.12.2026 · Atlas1-BQ · Alle Ergebnisse gelten für die jeweils benannten Stände. Prüfumgebung lokal mit Node 22.24.0, Playwright 1.56.1, Chromium 141 auf Linux. GitHub Actions mit den bestehenden Ubuntu-24.04-Workflows. Synthetische Daten, Tastatur und emulierter Touch ohne Hover. Kein Test mit echten Konten, physischem iPad, VoiceOver oder Safari.

## Befunde und Wiederholungen

1. [Frühe Funktionsprüfung](atlas/uscheck1.log) mit 63 bestandenen Fällen. [Erster Schutzlauf](atlas/ug1.log) 27/30. Zwei Dateilisten berücksichtigten das geänderte Tagesmodul noch nicht. Der Test für Einstellungen schnitt renderSheets auf die alte Länge ab. [Zweiter Lauf](atlas/ug2.log) 30/31. Die tatsächliche Funktion wird jetzt vollständig gelesen. Nur die geprüften Dateien und Funktionen werden über ihre exakten Hashes auf I01 zurückgeführt. [Gegenmutationen](argus/Nachtrag-R6.md) erhalten die Prüfung gegen fremde Änderungen.
2. [Erster Darstellungsvergleich](atlas/uv1.log) 21/25. Ein historischer Vergleich der Sicherungsvorschau wich ab. Ursache ungeklärt, unverändert in der [Wiederholung](atlas/u-verify.log) bestanden. V4 verwendete ältere Schrift und Abstände. Nur die im neuen Auftrag festgelegten Eigenschaften des Referenzfußes sind an R07.18 angeglichen. Der Strukturtest samt absichtlich falscher Anordnung bleibt aktiv. Historische Seiten erhalten zu ihrem alten Aufruf die passenden Module. Die heutige Hilfeprüfung mit historischer E-Mail-Konfiguration lädt die aktuellen Modulabhängigkeiten.
3. [Erste CI](https://github.com/pahlborn/bis-school-app_src/actions/runs/50058668316) bei `e880f9f` mit Fehlern in historischen Seiten, Hilfekonfiguration, V4, Funktionsprüfung und einmaligem Verlust des Ausführungskontexts beim Abgleich. Der letzte Befund blieb in der Wiederholung aus, Ursache offen. [Lokale Wiederholung](atlas/u-verify.log) 31/31, [C20, L6 und V4](atlas/u-matrix4.log) 12/12. Die vollständigen Testgruppen und Bildschirmserien laufen seit `e880f9f` auch für diese I01-Basis. Geändert wurden nur die beiden Zweigfilter.
4. Rechteprüfung auf alten Themenlinks ohne Kindkennung. [Argus](argus/README.md) und [Sentinel](sentinel/README.md) dokumentieren getrennt den Zugriff nach Widerruf und den anschließenden stillen Wechsel auf ein anderes berechtigtes Kind. Beide Probleme sind behoben. Ein eigener [Zwischenlauf](atlas/ubind1.log) wurde wegen geänderter Quellbytes verworfen. Ein [Test mit fehlerhaftem Sprachselektor](atlas/uboundt.log) scheiterte. [Wiederholung](atlas/uboundt2.log) und [Erweiterung mit Widerruf während der Vorschau](atlas/uboundt3.log) je 4/4.
5. [Zweiter vollständiger Lauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50060418446) auf `0f5a63f` mit 1.710/1.711, keine Auslassungen. In der BQ-3001-Hilfe fehlte der ausdrückliche Bezug auf den lokalen Speicher. [Beide Bildserien](https://github.com/pahlborn/bis-school-app_src/actions/runs/50060418531) bestanden. In `d8718d8` ist die Aussage aus #475 in beiden Sprachen wiederhergestellt. [15/15](atlas/u-roles5.log) einschließlich der unveränderten Speicherprobe. Die Hilfeprüfung fordert nun zusätzlich beide Sätze ausdrücklich.
6. `815dbf0` benennt den Zurückpfeil in der Elternvorschau „Vorschau beenden“ bzw. „Exit preview“. [4/4](atlas/u-roles6.log) und [LEXA](lexa/R5.md) in beiden Sprachen. Keine weiteren Produktänderungen seit der Rechteprüfung außer dem Speicherhinweis und diesem zugänglichen Namen. [Lokaler Testbau](atlas/u-build6.log) mit 18 bestandenen Kontrollen. Der frühere [Entwurfsbau](atlas/u-build4.log) war wegen einer noch nicht eingecheckten Teständerung gekennzeichnet.
7. Die endgültigen GitHub-Läufe werden nach dem Push mit exaktem Kopf, Prüfsummen und Ergebnis in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477) verknüpft. Ergebnisse früherer Stände ersetzen diese Prüfung nicht.

## Reproduktion

Vollständige Git-Historie einschließlich #475, Node 22 und die Abhängigkeiten aus package.json verwenden. Im sauberen Repository ausführen.

```sh
npm install --no-package-lock
npx playwright install chromium --only-shell
sha256sum --quiet -c docs/pruefung/2026-12-17-u01/atlas/Pruefstand.sha256
(cd docs/pruefung/2026-12-17-u01 && sha256sum --quiet -c SHA256SUMS)
node --test --test-concurrency=2 tests/module/u01-wege.test.mjs tests/module/u01-guard.test.mjs tests/module/f014.test.mjs tests/f016.test.mjs
npm test
node werkzeug/testinstanz.mjs
node werkzeug/eltern-styleguide/teil3-matrix.mjs /tmp/u01-teil3
node werkzeug/eltern-styleguide/c20-matrix.mjs /tmp/u01-c20
```

Die integrierten Tests öffnen selbst isolierte Browserkontexte mit synthetischen Konten. Der lokale Testbau in `dist-test/` enthält keine Familienkonten und keine echten Schuldaten. Für die Rechteproben die Kontenhilfen der Tests nutzen. Eigene Bild-, Vergleichs- und Prüfskripte sind mit ihren jeweiligen Laufparametern in den Rollenberichten verlinkt. Die GitHub-Prüfung teilt denselben Testbefehl vollständig in sechs Gruppen mit jeweils drei parallelen Dateien auf.

Die Gesamtprüfsumme erfasst die hier abgelegten Dateien ohne die Liste selbst. Enthaltene Textprotokolle sind teils von ANSI-Sequenzen und nachgestellten Leerzeichen bereinigt. Die ursprünglichen SHA-256-Listen zu isolierten Arbeitsständen beziehen sich auf jene Stände. Die Protokolle enthalten keine Bereitstellungslinks oder Zugangsdaten zu Testfamilien.

## Nachprüfung auf dem gemeinsamen Teilstand

[265802a](https://github.com/pahlborn/bis-school-app_src/commit/265802ab8524b7afb99de07aee8c435b35121810) · [Testbau](atlas/ubuildEnd.log), 18/18. Auf diesem Commit hat Atlas1-BQ die Vergleichsprogramme aus den Rollenberichten am sauberen Arbeitsbaum wiederholt. Beide Messreihen mit 672 und 64 Zeilen, die beiden Textlisten und sämtliche 16 zugehörigen PNGs stimmen bytegenau mit den hinterlegten Nova-Dateien überein. Das Auszählungsskript suchte zunächst ein separates Rollenbild im Nova-Ordner. Der Vergleich wurde auf die beiden Nova-Serien begrenzt und das [separate Rollenbild](atlas/F018-CM.png) zugeordnet.

- [96 Rückwege](atlas/rueckweg.json.gz), [44 direkte Themenwege](atlas/aktionen.json.gz), [44 Fachwege](atlas/kachel.json.gz) jeweils mit 22 Blattdialogen und Fokus am Auslöser. [11 Widerrufsfälle](atlas/widerruf2.json.gz), [acht Sonderwege](atlas/sonderwege.json.gz), [16 schmale Profile](atlas/schmal.json.gz).
- [267 Rollen- und Quellenprüfungen](atlas/roll.json.gz), [16 Fälle der historischen Erfolge](atlas/erfolg.json.gz), [32 Übersichtsvergleiche](atlas/uebersicht.json.gz), [sechs Tageswechsel](atlas/mitternacht.json.gz) und [83 Bestandstests](atlas/schutz.json.gz). Alle genannten Prüfprogramme meldeten Erfolg.
- Der erste Lauf auf e880f9f endete in Gruppe 5 mit Abbruch nach der Speicherprüfung. Auf 265802a schlug in [Gruppe 1](https://github.com/pahlborn/bis-school-app_src/actions/runs/50062403833/job/154336330928) wie bereits beim ersten Lauf der dritte Aufruf eines realen Abgleichs im E1-Test fehl. Playwright meldete einen verlorenen Ausführungskontext. Die [frühere Untersuchung](../anzeigenamen/README.md) dokumentiert dieselbe Meldung bei Freigabe des Promise-Objekts durch Chromium. Die unmittelbare Ursache dieses Laufs ist damit nicht bewiesen.
- Nun verwendet auch dieser dritte Aufruf den bestehenden Helfer actualSync. Dieser hält den echten Aufruf bis zum Ergebnis, gibt Fehler weiter und lässt den Test bei Zeitüberschreitung fehlschlagen. Keine neue Wiederholung im Test, keine Änderung an den Aussagen des Tests oder an der App. [5/5 einschließlich negativer Kontrollen](atlas/uE1fix.log) und [drei Einzelwiederholungen](atlas/uE1fix2.log) lokal bestanden. Der darauffolgende CI-Lauf prüft die vollständige Fassung einschließlich dieser Testkorrektur. Sein Kopf und die Ergebnisse stehen in #477.
