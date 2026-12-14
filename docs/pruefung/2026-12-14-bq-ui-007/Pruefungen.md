# Prüfprotokoll für A bis C

[Übersicht](README.md) · [Bildpaare und Elternstart](Bedienung.md) · [Zählprobe](Daten.md) · [Argus-Messwerte](argus.json)

Die Prüfung verwendet ausschließlich synthetische Daten und lokale Builds. Geprüft wurde der Stand `c693264ec80edae7bb9bbbc0304a4e375239fd0c` unter Node 22.24.0 mit Playwright 1.56.1 und Chromium 141.0.7390.37. Paket D fügt ausschließlich Nachweise hinzu. Die verschiedenen Läufe überschneiden sich, ihre Testzahlen werden daher getrennt ausgewiesen.

## Ergebnis

| Prüfung | Umfang und Ergebnis |
|---|---|
| A · gezielt | 7/7 Übersichts- und Navigationsfälle, 13/13 Schutz- und Erhaltungsprüfungen, 4/4 Nachläufe zu C24 und Pfeilen, 1/1 ergänzender Tastaturtest |
| A und B zusammen | 23/23 gezielte Fälle am Entwicklungsstand, einschließlich direkter Kapitel, alter Ziele, Datenschutz und historischem Vergleich. Am aktuellen B-Stand zusätzlich 20/20 mit den Modulschutztests, Stand 7 A und B sowie Paket 3 Nachbesserung. |
| Integrierte Auswahl | 73/73 in 614,1 s am integrierten Stand `19e9f68`. Die anschließende Änderung betrifft nur eine weitere Testdatei, die separat 8/8 besteht. Keine Fehler, Abbrüche oder übersprungenen Tests. Enthalten sind die Warteanzeigen, Profilkonflikte, Schutzprüfungen, Rollen und A–C. |
| Gesamtsuite | **1.613/1.613 bestanden** auf `c693264` am 14.12.2026 von 17:12:11 bis 17:41:41 UTC in 1.769,1 s. 0 Fehler, 0 abgebrochen, 0 übersprungen, 0 ausstehend. |
| Argus | Bei `19e9f68` 11/11 regulär und 11/11 Testbau, je 13 Klickfolgen und 14 Lernzustände, zusätzliche Rollen- und Quellenprüfung. Bei `c693264` alle 8 Wissenstests und 28 Datensätze erneut geprüft. PASS |
| Sentinel | Vorher 24 Konfigurationen mit den erwarteten Abweichungen. Nachher 24/24 bestanden, 3/3 Rückwege und 2/2 zusätzliche Textprüfungen. PASS im geprüften Umfang |
| Elternstart | 2/2 vorher und 2/2 nachher mit jeweils sechs Zuständen pro Sprache. Zwölf identische Bildpaare |
| Lokaler Testbuild | 18/18 Prüfungen, Version 0.166.6-beta, Quellstand `c693264`. Keine Übertragung an eine Instanz |

Die Aufnahmen und Läufe sind den jeweiligen Commits zugeordnet. Ab `3cfe1cd` blieb die App bytegleich. `19e9f68` ergänzt nur die D4-Testvorbereitung und `c693264` passt ausschließlich die Erwartungen im Wissenstest an.

### Automatische GitHub-Prüfungen

- A bei `5a0c21e` · [sechs Testgruppen und Build](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005374), [Bilder](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005407) und [iPad-Paket](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005381) erfolgreich.
- B bei `2ee8488` und C bei `c693264` · [iPad-Paket B](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338033101) und [iPad-Paket C](https://github.com/pahlborn/bis-school-app_src/actions/runs/49344734050) erfolgreich. Die vollständige lokale Suite deckt den integrierten Stand ab. Ein Paketbau ist keine physische Geräteprüfung.

## Befunde und Nachprüfung

1. **Stand 6 und 7** · Schon auf `e0ada47` scheiterten die historischen Prüfungen zu Teil 1 und 2 an den zusätzlichen Styleguide-Dateien. Die [Vergleichshilfe](../../../tests/eltern-styleguide-c20-guide-inversen.mjs) berücksichtigt den freigegebenen Stand 7 bytegenau. [Der neue Schutztest](../../../tests/module/stand7-guard.test.mjs) rekonstruiert für frühere Prüfungen die ursprüngliche `index.html` und prüft Änderungen in und neben den erlaubten Abschnitten. Der historische Vergleich mit 534 Funktionen bleibt erhalten. Die aktuelle Oberfläche wird zusätzlich am laufenden Build geprüft.
2. **Pfeile und Navigation** · Der erste GitHub-Lauf von A meldete in fünf von sechs Testgruppen noch frühere Marker- und Layoutvorgaben. A enthält nun die Prüfungen für rechtsbündige Navigation, drehende Aufklapper und die zugängliche Beschriftung. Die Folgezweige enthalten dieselben Testanpassungen. Bei der Hilfe wurden gezielt die vier bisherigen Konzeptziele unter „Mehr erfahren“ ersetzt. Historische Konzeptlinks, FAQ, Meldungen, Familienzugang und Kapitel bleiben separat geprüft.
3. **Lernverlauf** · Beim ersten Abgleich war ein älterer M/E-Verlauf aus den Details nicht mehr erreichbar. Die Detailanzeige wurde wiederhergestellt. Eine nur berechnete Schließung konnte der Lehrkraft bei gleichzeitiger Bestätigung als offen erscheinen. Die Karte berücksichtigt nun die sichtbaren Schließungen derselben Schulquelle. Eine abweichende oder unsichere Bestätigung wird nicht auf die gewählte Quest übertragen. Rücksprung zur Evaluation und alter Besuchszähler sind in der Nachprüfung korrigiert.
4. **Rollen und Schulquellen** · Eltern sehen ihre eigenen Aktionen. Freigegebene Lehrkraft und Admin sehen bei Leserechten keine Schaltflächen zum Ändern der Lernziele. Auch versuchte Aktionen und ein Sprachwechsel lassen die gespeicherte Lücke unverändert. Nur Lernfreigabe ergibt null Schulevaluationen und keine Schulaktionen auch beim Direktaufruf. Bei widerrufener Freigabe erscheinen keine Karten des Kindes. Die Kapitel bieten nur verfügbare Ziele an.
5. **Testdaten für D4** · Der Testbau wertet Ereignisse aus. Die Rollenfälle verwenden deshalb eine bestätigte Spur ohne gespeicherte Schließung. Der ältere Fall T19/T17 für Eltern scheiterte auch am Ausgangsstand im zusätzlichen Testbaulauf. Die Testvorbereitung fügt dort jetzt einen validierten Schulimport und sechs validierte Erstantworten ein. Die bisherigen Erwartungen sind unverändert. Argus prüfte unabhängig, dass erst die sechste Folgeantwort bestätigt. Ohne Schulimport oder bei zwei Antworten mit Hilfe bleibt die Bestätigung aus.
6. **Zeitangabe** · In einem früheren Auswahllauf auf `3cfe1cd` bestanden 72/73 Fälle. Ein EN-US-Test verglich den Zeitpunkt der einmaligen Bestätigung mit dem Zeitstempel eines späteren Hintergrundabgleichs. Der Vergleich kann bei einem Minutenwechsel scheitern. Eine separate Gegenprobe mit um eine Minute versetzter Browseruhr bestätigte das auf Ausgangs- und Zielstand (2/2). Die sichtbare Zeit lief weiter, die einmalige Ansage blieb beim Zeitpunkt der Wiederherstellung. Der ursprüngliche Test und die Warteanzeigen sind unverändert. Der unveränderte DE- und EN-US-Test bestand anschließend jeweils in der integrierten Auswahl und in der Gesamtsuite.

7. **Schuldatum und Klassenniveau** · Auf `19e9f68` bestanden 1.611 von 1.613 Tests der Gesamtsuite. Die beiden früheren Textvorgaben in [wissen-ohne-tage](../../../tests/module/wissen-ohne-tage.test.mjs) bezogen sich noch auf den alten Detailblock. Der Test prüft das Schuldatum in der Quellzeile beider Sprachen. Bei null und fünf Wertungen ist der schulische Ursprung am Übungsstand erkennbar. Nach sechs falschen eigenen Wertungen verschwindet er als Ausgangspunkt und RS gilt. Im getrennten Fall mit sechs richtigen Wertungen und leerem Aktivitätsprotokoll stehen sechs richtige auf Klassenniveau und null belegte Antworten im letzten Protokoll. Die Tests zur Bestätigung und Aufgabenwahl bleiben erhalten.

## Reproduktion

Vorausgesetzt sind die Projektabhängigkeiten, Chromium für Playwright und eine vollständige Git-Historie für die historischen Vergleiche. Im sauberen Arbeitsverzeichnis des C-Commits laufen die folgenden Befehle mit Bash. Die Bildausgabe liegt außerhalb des Projekts.

```bash
out="$(mktemp -d)"
mkdir -p "$out/verlauf"
BQ_STAND7_IMAGES="$out/verlauf" node --test --test-concurrency=1 tests/bq-sync*.test.mjs \
  tests/module/bq-sync*.test.mjs \
  tests/module/{nacharbeit-433-guard,profilkonflikt-436-guard,stand7-guard}.test.mjs \
  tests/profilkonflikt.test.mjs \
  tests/stand7-{a,b,c}.test.mjs \
  tests/{stufe1-p4,elternbereich-d4,elternbereich-e3}.test.mjs

node --test tests/module/wissen-ohne-tage.test.mjs

for bauart in live test
do
  BQ_BAUART="$bauart" node --test --test-concurrency=1 \
    tests/{elternbereich-d4,elternbereich-e3,stand7-b,stand7-c}.test.mjs
done

node --input-type=module - <<'JS'
import {readFileSync} from 'node:fs';
import {execSync} from 'node:child_process';
const {scripts}=JSON.parse(readFileSync('package.json','utf8'));
const command=scripts.test.replace('node --test --test-concurrency=7 ','node --test --test-concurrency=3 ');
if(command===scripts.test)throw Error('Prüfbefehl kontrollieren');
execSync(command,{stdio:'inherit'});
JS
node werkzeug/testinstanz.mjs --ziel "$out/build"
```

Der vollständige Lauf verwendet die gesamte Dateiliste von `npm test`. Wie in den GitHub-Testgruppen sind drei Dateien gleichzeitig zugelassen, lokal ohne Aufteilung in Gruppen. Die einzelne [Klickprobe](../stand7-daten/probe.mjs) lässt sich auch mit `BQ_BAUART=live node docs/pruefung/stand7-daten/probe.mjs` und `BQ_BAUART=test node docs/pruefung/stand7-daten/probe.mjs` ausführen.

### Separate Vorher-Nachher-Prüfung

Aus dem Stamm von Paket D die beiden Prüfskripte ins temporäre Verzeichnis kopieren. `vorher` und `nachher` bezeichnen saubere, mit den Projektabhängigkeiten versehene Checkouts der angegebenen Commits. Die [Zustandsprobe](vergleich.mjs) schreibt ihre Vergleichsdateien neben die temporäre Skriptkopie. Der [Elternstart](elternstart.mjs) verwendet den lokalen Nachbau der Speicherquelle.

```bash
out="$(mktemp -d)"
cp docs/pruefung/2026-12-14-bq-ui-007/{vergleich,elternstart}.mjs "$out/"
vorher=/pfad/zum/checkout-e0ada47
nachher=/pfad/zum/checkout-c693264
node "$out/vergleich.mjs" "$vorher" e0ada473d5e42cc9a87c2b423b99da4683074f63 before
node "$out/vergleich.mjs" "$nachher" c693264ec80edae7bb9bbbc0304a4e375239fd0c after
(cd "$vorher" && OUT="$out/vorher" node --test "$out/elternstart.mjs")
(cd "$nachher" && OUT="$out/nachher" node --test "$out/elternstart.mjs")
diff -qr "$out/vorher" "$out/nachher"
```
