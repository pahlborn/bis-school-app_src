# K01 · Reproduktion und Grenzen

Linux, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, synthetische Konten und Aufgaben. Alle Bauarten lokal. [Abnahme von Atlas1-D](Abnahme.md) und [eigene Rollen](Register.md) getrennt. CI auf dem letzten Commit mit identischen Produktbytes wird in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477) verlinkt. Die nachfolgenden Prüfungen überlappen sich und werden nicht addiert.

## Weg durch die App

1. Mit dem synthetischen Elternkonto Maths und Time & Numbers öffnen. Einen Fehler bei der Auswahl der geraden Zahl vorgeben, etwa 89 statt 90. Die Übungsdetails und die Hilfe gleichzeitig öffnen. Nur die Übungsdetails zählen die offenen Wiederholungen. Die Hilfe zeigt Aufgabe, erste Antwort, Frage zum Lösungsweg und Ergebnis. Die Entwicklungskennzeichnung muss offen und geschlossen sichtbar bleiben.
2. Beim nächsten Start derselben Aufgabe zuerst die Lösung anzeigen. Das alte Beispiel muss entfallen, die Vormerkung bleibt. Mit 87 als neuer erster Antwort und danach mit einer richtigen 90 wiederholen. Auch mit zwei und drei offenen Wiederholungen, weiterer Quest, ohne Beleg, bei widersprüchlicher ID und nach Verdrängung eines Blattes testen. [Echte Klickfolge](sentinel/weg.mjs).
3. Deutsch und US-Englisch, Kind und Rolle wechseln. Erlaubte Vorschau öffnen, Zurück und Beenden per Touch und Tastatur auslösen. Fokus, Scrollposition, Kind, offene Rubriken, fehlende Blattrechte der Lehrkraft und Widerruf prüfen. [Rollenfälle](sentinel/QA-Bericht.md) und [U01-Prüfweg](../2026-12-17-u01/README.md).
4. Für F-019 früheren Erfolg mit neuerem C verwenden. Im Kopf steht kein zusätzlicher Baumstatus. Verlauf, Datum, aktuelle Stufe und Kinderbaum bleiben erhalten. Die früheren Referenzbilder stehen im [F-019-Bericht](../2026-12-17-f019/README.md).

## Gemeinsame Schutzwirkung

[Quellenprüfung](argus/delta.py) über die drei festgehaltenen Revisionen. [K01-Hilfen](../../../tests/k01-inversen.mjs) prüfen den vollständigen SHA-256 und laden die beiden Einzelstände über ihren exakten Commit und ihre bisherigen Prüfsummen. [I01 und K01](../../../tests/module/i01-guard.test.mjs) setzen nur das CSS der Elternhilfe und den Helferblock auf die Z01-Fassung, führen den Vorgang rückwärts aus und prüfen beide Funktionsmengen. Unbekannte Änderungen an Hilfe, Zählung, Rechten oder benachbarten Funktionen bleiben für die historischen Tests sichtbar. Frühere Prüfsummenlisten im Verzeichnis 474 gelten an ihren dokumentierten Einzelcommits. Der gemeinsame Stand hat eine eigene App-Prüfsumme.

[11/11 Schutzprüfungen](atlas/guards.tap) und [23/23 gezielte Prüfungen](atlas/ziel.txt) auf `594d8b75`. Neuer [dauerhafter gemeinsamer Test](../../../tests/stand7-c.test.mjs) auf `d098bd87`. Die gleiche Datei wurde mit den Testhilfen jedes Standes ausgeführt. [#478 vor K01](atlas/probe-vor.tap.gz) erkennt die fehlende Kennzeichnung. [#479](atlas/probe-worker.tap.gz) erkennt die alte Liste. [K01](atlas/probe-nach.tap.gz) besteht. [Eingangsstände](atlas/beide.log).

## Wiederholen aus der Projektwurzel

Vollständiger Git-Verlauf mit #475 und beiden Elterncommits erforderlich. Für die neuere gemeinsame Prüfung den aktuellen #478-Stand verwenden. Für die archivierten Messreihen einen sauberen Arbeitsbaum von `594d8b75a77bbb8c13b5beb51f081e9bdad9e375` anlegen. Die Prüfskripte und Belege in diesem Ordner liegen auf dem späteren Dokumentationscommit.

```bash
out=$(mktemp -d)
beleg=docs/pruefung/2026-12-18-k01
(cd "$beleg" && sha256sum --quiet -c SHA256SUMS)
node --test --test-concurrency=2 tests/{sohelfen,stand7-c}.test.mjs tests/module/{eltern-styleguide-teil1-guard,i01-guard,u01-guard,f01*-guard}.test.mjs
BQ_UEH_RESULTS="$out/anzeigen.json" node --test --test-concurrency=1 tests/module/ueh-*.test.mjs
node -e "require('node:assert/strict').deepEqual(require(process.argv[1]),require('./docs/pruefung/474/R01/anzeigen.json'))" "$out/anzeigen.json"
node "$beleg/atlas/ersatz.mjs" "$out/ersatz"
node "$beleg/atlas/zeit.mjs" "$out/zeit"
node werkzeug/testinstanz.mjs
npm test
```

- [136/136](atlas/matrix.txt) mit 416 Anzeigen. Der anschließende Bytevergleich meldete das Dateiende. Die archivierte R01-Datei hat genau ein zusätzliches abschließendes LF. Der Vergleich aller JSON-Felder und der [unabhängige R02-Abgleich](lexa/R02.json) bestätigen die Übereinstimmung.
- [118/118 mit TEST-Ersetzungen](atlas/neutral.txt) · [Daten](atlas/neutral.json.gz). [Skript](atlas/ersatz.mjs) wendet auf Anwendung und synthetische Daten dieselben Namensersetzungen an. Ausschließlich der Titel und sein Vorkommen im vollständigen Anzeigetext ändern sich bei 23.1 US q/q2 und 42.1 DE/US q2. [Testbau](atlas/testbau.txt) mit 18 Suchprüfungen und 7.443.683 Bytes auf dem Integrationscommit.
- [Zusatzprüfung von Argus](argus/Argus.md) in der TEST-Projektion zuerst 13/14, unverändert dreimal 14/14. Im ersten Versuch gab es sieben statt acht Blätter. Identische Millisekunden erzeugen im Bestandsverhalten gleiche Kennungen. Diese Ursache ist für den ersten Lauf ohne Kennungsspur nicht bewiesen. [Vier Verdrängungsfälle pro Bauart](atlas/uhr.txt) mit je 1 ms Abstand und unveränderten fachlichen Erwartungen bestanden. Die [kontrollierte Uhr](atlas/zeit.mjs) wirkt nur auf eine temporäre Kopie des Tests. Der Worker-Test und die Anwendung bleiben unverändert.

## Regression der übrigen Kapitel

Die [Skripte von U01](../2026-12-17-u01/sentinel/README.md) verwenden den sauberen gemeinsamen Stand, seine vollständige Revision und die HTML-Prüfsumme. Die [Ergebnisse](atlas/wege/) enthalten pro Lauf Messungen und Standbeleg. [Erste Serie](atlas/wege/wege1.txt) mit 8 Sonderwegen, 6 Wechseln der Tagesfrage, 32 Übersichten, 16 schmalen Fällen, 11 Widerrufsfällen, 96 Rückwegen und 267 Rollenfällen. [Zweite Serie](atlas/wege/wege2.txt) mit 44 Aktionen über den direkten Weg und 44 über die sichtbare Fachkachel, 12 F-014/F-016-Prüfungen und 83 Schutztests.

Die alte Zusatzprüfung [erfolg.mjs](../2026-12-17-u01/sentinel/erfolg.mjs) brach beim Zugriff auf das mit F-019 entfernte Element ab. [Erstlauf](atlas/wege/erfolg-alt.json). [Aktualisierte Prüfung](atlas/erfolg-k01.mjs) mit demselben Aufruf wie die ursprüngliche Prüfung, jetzt mit ausdrücklich fehlender Zusatzzeile bei weiterhin geprüftem Verlauf, Fokus, Überlauf und unverändertem Speicher. [16/16](atlas/wege/erfolg-k01.json).

**Darstellung** · Die [U01-Serie](../2026-12-17-u01/nova/u01.mjs) erneut mit `U01 APP AUSGABE COMMIT` und für Karte 1 zusätzlich mit `SCOPE=glance` ausführen. Die Messdaten zu U01 und Karte 1 liegen [hier](atlas/bild/). Für die direkte Gegenprobe `SCOPE=topic` auf dem Vorgänger und auf dem gemeinsamen Stand verwenden. Die [isolierte Gegenprobe](atlas/bild/kontrolle/kopf.diff.gz) setzt nur auf der lokalen Browserseite den geschlossenen Hilfetitel zurück. [Vergleich](atlas/bild/vergleich.txt) über `vergleich.py` mit dem Arbeitsverzeichnis als Argument. Unterverzeichnisse `gesamt/U01`, `gesamt/Karte1/U01`, `vorher/U01` und `kontrolle/U01` mit entpackten Messdateien. [Aktueller Styleguide-Vergleich](nova/Pruefung.md) und [Statusbilder](nova/Bericht.md) getrennt.

**F-019** · Die [Sichtprüfung](../2026-12-17-f019/nova/) wurde mit dem neuen Nachher-Commit und der zugehörigen HTML-Prüfsumme wiederholt. [Identische Werte und Texte](atlas/bild/F019.sha256) in [320 Prüfungen](atlas/f019.txt). Der ältere [Textvergleich](atlas/bild/lexa-alt.txt.gz) meldete die neue Kennzeichnung im zugänglichen Namen der Hilfe. Der [angepasste Vergleich](atlas/bild/lexa-k01.mjs) fordert nun den vollständigen Status genau an dieser Stelle. [54/54 Vergleiche und acht Hilfeausgaben](atlas/bild/lexa-k01.json.gz) bestanden.

**Kinderweg** · [Skripte](../2026-12-17-f019/sentinel/QA_REPORT.md) mit Nachher-Commit und App-Prüfsumme aktualisiert. [16 Wege](atlas/bild/lauf.json.gz) mit identischen Funktionen und [vier neue Erfolge](atlas/bild/zuwachs.json.gz). Der strikte PNG-Vergleich scheitert in 3/16 Dialogen bei 1024 px. Die [Pixelanalyse](atlas/bild/pixel.json.gz) ordnet die SHA-256-Werte den bereits archivierten PNGs zu. Jeweils nur (530,374) und (542,374), höchstens 7/255 je Kanal. Der Eintrag `bild` dieser Analyse stammt aus der archivierten Wiederholung von F-019. `lauf` und `zuwachs` sind neue K01-Läufe. Keine Behauptung vollständiger Pixelgleichheit.
