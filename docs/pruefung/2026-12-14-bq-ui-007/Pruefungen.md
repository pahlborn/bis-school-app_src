# Prüfprotokoll für A bis C

[Übersicht](README.md) · [C1 und C2](Nacharbeit.md) · [Bildpaare und Elternstart](Bedienung.md) · [Zählprobe](Daten.md) · [Argus-Messwerte](argus.json)

Die Prüfung verwendet ausschließlich synthetische Daten und lokale Builds. Geprüft wurde der Stand `b6381f048f92617dc783ef0263935004f74877d5` unter Node 22.24.0 mit Playwright 1.56.1 und Chromium 141.0.7390.37. Gegenüber dem geprüften Dateibaum fügt D ausschließlich Nachweise hinzu. Die verschiedenen Läufe überschneiden sich, ihre Testzahlen werden daher getrennt ausgewiesen.

## Nachprüfung auf `b6381f0` · 14.12.2026

Die Gesamtsuite, die erweiterte Auswahl und der lokale Testbau beziehen sich auf `b6381f0`. Die übrigen Messungen stammen vom Stand `cfd3a78` mit identischer App. Die beiden Commits unterscheiden sich ausschließlich im Test [sohelfen](../../../tests/sohelfen.test.mjs#L69).

| Prüfung | Umfang und Ergebnis |
|---|---|
| Integrierte Gesamtsuite | **1.615/1.615** in 1.623,6 s, 21:00:01 bis 21:27:04 UTC. Keine Fehler, Abbrüche oder übersprungenen Tests. Gesamte Dateiliste von `npm test` mit drei parallelen Dateien. |
| Integrierte Auswahl | **88/88** in 590,5 s. Die vorherige Auswahl auf `cfd3a78` bestand 83/83. Der neue Lauf schließt zusätzlich alle fünf Tests aus `sohelfen` ein. Warteanzeigen, Profilkonflikte, Schutzprüfungen, Wissensstand, Rollen und A–C. |
| Bauarten | 13/13 im normalen Build und 13/13 im Testbau. D4 und E3, Hilfe und Quest-Karte einschließlich der Klickfolgen aus #438. |
| Argus | 9/9 Schutz- und Wissenstests. Je Bauart 2/2 C1/C2, 13 Klickfolgen und 13 Rollenansichten. Alle 28 Lernzustände stimmen mit beiden Vergleichsständen überein. Je Sprache und Bauart weitere 46 Datenfälle. [Messwerte](argus.json) |
| Sentinel | Vorher C1 und C2 reproduziert. Nachher 32/32 Fälle in 67,9 s, 24/24 Konfigurationen in 117,7 s und 3/3 Rückwege in 19,6 s. [Messwerte](sentinel.json) und [Bildpaare](Nacharbeit.md) |
| Elternstart | 2/2 in 68,3 s. Alle zwölf Aufnahmen stimmen bytegenau mit `e0ada47` überein. |
| Lokaler Testbau | 18/18 Prüfungen. Version 0.166.6-beta, Quellstand `b6381f0`. Keine Übertragung an eine Instanz. |

Die neuen Tests sichern das Datum bei teilweise oder vollständig verdrängten Protokollzeilen, beide Pausensymbole, die Zeitgrenze, unbekannte Datumswerte, die Rückkehr zum Thema und beide Aufklapper. Beim ersten lokalen Lauf scheiterte die bestehende Klickprobe zur wiederholten Aufgaben-ID, weil sie Text im nun geschlossenen Detailbereich auslas. Sie öffnet diesen Bereich jetzt vor dem Auslesen. Die fachlichen Erwartungen bleiben erhalten. Die gezielte Wiederholung bestand 15/15, die zusätzliche Probe der Quest-Karte im Testbau 6/6.

Auf `cfd3a78` bestanden zunächst 1.614/1.615 Tests der Gesamtsuite. Die Probe zum Wiederholungsbeispiel las den unsichtbaren Text vor dem Öffnen der Details. `b6381f0` prüft zuerst die verborgene Darstellung, öffnet den Bereich und verlangt dann die sichtbare Lösung und die erste Antwort des Kindes. Die Textprüfungen sind unverändert. Anschließend bestanden alle fünf Fälle der Datei und die betroffene Einzelprobe im Testbau.

## Frühere Prüfung bis `c693264`

Die Ergebnisse vor der Nacharbeit dienen der Einordnung. [Frühere Argus-Messwerte](https://github.com/pahlborn/bis-school-app_src/blob/ad10fb4d81845137143bd1b89915222f9955607f/docs/pruefung/2026-12-14-bq-ui-007/argus.json)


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

Die Aufnahmen und Läufe sind den jeweiligen Commits zugeordnet. Von `3cfe1cd` bis einschließlich `c693264` blieb die App bytegleich. `19e9f68` ergänzt nur die D4-Testvorbereitung und `c693264` passt ausschließlich die Erwartungen im Wissenstest an.

### Automatische GitHub-Prüfungen

- A bei `5a0c21e` · [sechs Testgruppen und Build](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005374), [Bilder](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005407) und [iPad-Paket](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338005381) erfolgreich.
- B bei `2ee8488` und C bei `c693264` · [iPad-Paket B](https://github.com/pahlborn/bis-school-app_src/actions/runs/49338033101) und [iPad-Paket C](https://github.com/pahlborn/bis-school-app_src/actions/runs/49344734050) erfolgreich. Die vollständige lokale Suite deckt den integrierten Stand ab. Ein Paketbau ist keine physische Geräteprüfung.

- C nach den Korrekturen bei `cfd3a78` · [iPad-Testpaket](https://github.com/pahlborn/bis-school-app_src/actions/runs/49386091621) erfolgreich. Der [erneute Paketbau auf `b6381f0`](https://github.com/pahlborn/bis-school-app_src/actions/runs/49391588746) war ebenfalls erfolgreich.

## Frühere Befunde und Nachprüfung

1. **Stand 6 und 7** · Schon auf `e0ada47` scheiterten die historischen Prüfungen zu Teil 1 und 2 an den zusätzlichen Styleguide-Dateien. Die [Vergleichshilfe](../../../tests/eltern-styleguide-c20-guide-inversen.mjs) berücksichtigt den freigegebenen Stand 7 bytegenau. [Der neue Schutztest](../../../tests/module/stand7-guard.test.mjs) rekonstruiert für frühere Prüfungen die ursprüngliche `index.html` und prüft Änderungen in und neben den erlaubten Abschnitten. Der historische Vergleich mit 534 Funktionen bleibt erhalten. Die aktuelle Oberfläche wird zusätzlich am laufenden Build geprüft.
2. **Pfeile und Navigation** · Der erste GitHub-Lauf von A meldete in fünf von sechs Testgruppen noch frühere Marker- und Layoutvorgaben. A enthält nun die Prüfungen für rechtsbündige Navigation, drehende Aufklapper und die zugängliche Beschriftung. Die Folgezweige enthalten dieselben Testanpassungen. Bei der Hilfe wurden gezielt die vier bisherigen Konzeptziele unter „Mehr erfahren“ ersetzt. Historische Konzeptlinks, FAQ, Meldungen, Familienzugang und Kapitel bleiben separat geprüft.
3. **Lernverlauf** · Beim ersten Abgleich war ein älterer M/E-Verlauf aus den Details nicht mehr erreichbar. Die Detailanzeige wurde wiederhergestellt. Eine nur berechnete Schließung konnte der Lehrkraft bei gleichzeitiger Bestätigung als offen erscheinen. Die Karte berücksichtigt nun die sichtbaren Schließungen derselben Schulquelle. Eine abweichende oder unsichere Bestätigung wird nicht auf die gewählte Quest übertragen. Rücksprung zur Evaluation und alter Besuchszähler sind in der Nachprüfung korrigiert.
4. **Rollen und Schulquellen** · Eltern sehen ihre eigenen Aktionen. Freigegebene Lehrkraft und Admin sehen bei Leserechten keine Schaltflächen zum Ändern der Lernziele. Auch versuchte Aktionen und ein Sprachwechsel lassen die gespeicherte Lücke unverändert. Nur Lernfreigabe ergibt null Schulevaluationen und keine Schulaktionen auch beim Direktaufruf. Bei widerrufener Freigabe erscheinen keine Karten des Kindes. Die Kapitel bieten nur verfügbare Ziele an.
5. **Testdaten für D4** · Der Testbau wertet Ereignisse aus. Die Rollenfälle verwenden deshalb eine bestätigte Spur ohne gespeicherte Schließung. Der ältere Fall T19/T17 für Eltern scheiterte auch am Ausgangsstand im zusätzlichen Testbaulauf. Die Testvorbereitung fügt dort jetzt einen validierten Schulimport und sechs validierte Erstantworten ein. Die bisherigen Erwartungen sind unverändert. Argus prüfte unabhängig, dass erst die sechste Folgeantwort bestätigt. Ohne Schulimport oder bei zwei Antworten mit Hilfe bleibt die Bestätigung aus.
6. **Zeitangabe** · In einem früheren Auswahllauf auf `3cfe1cd` bestanden 72/73 Fälle. Ein EN-US-Test verglich den Zeitpunkt der einmaligen Bestätigung mit dem Zeitstempel eines späteren Hintergrundabgleichs. Der Vergleich kann bei einem Minutenwechsel scheitern. Eine separate Gegenprobe mit um eine Minute versetzter Browseruhr bestätigte das auf Ausgangs- und Zielstand (2/2). Die sichtbare Zeit lief weiter, die einmalige Ansage blieb beim Zeitpunkt der Wiederherstellung. Der ursprüngliche Test und die Warteanzeigen sind unverändert. Der unveränderte DE- und EN-US-Test bestand anschließend jeweils in der integrierten Auswahl und in der Gesamtsuite.

7. **Schuldatum und Klassenniveau** · Auf `19e9f68` bestanden 1.611 von 1.613 Tests der Gesamtsuite. Die beiden früheren Textvorgaben in [wissen-ohne-tage](../../../tests/module/wissen-ohne-tage.test.mjs) bezogen sich noch auf den alten Detailblock. Der Test prüft das Schuldatum in der Quellzeile beider Sprachen. Bei null und fünf Wertungen ist der schulische Ursprung am Übungsstand erkennbar. Nach sechs falschen eigenen Wertungen verschwindet er als Ausgangspunkt und RS gilt. Im getrennten Fall mit sechs richtigen Wertungen und leerem Aktivitätsprotokoll stehen sechs richtige auf Klassenniveau und damals eine Null für Antworten im letzten Protokoll. Die Nacharbeit C1 lässt diese unbelegte Zahl bei fehlenden Protokollzeilen weg. Die Tests zur Bestätigung und Aufgabenwahl bleiben erhalten.

## Reproduktion

Vorausgesetzt sind die Projektabhängigkeiten, Chromium für Playwright und eine vollständige Git-Historie für die historischen Vergleiche. Im sauberen Arbeitsverzeichnis von `b6381f0` laufen die folgenden Befehle mit Bash. Die Bildausgabe liegt außerhalb des Projekts.

```bash
out="$(mktemp -d)"
mkdir -p "$out/verlauf"
BQ_STAND7_IMAGES="$out/verlauf" node --test --test-concurrency=1 tests/bq-sync*.test.mjs \
  tests/module/bq-sync*.test.mjs \
  tests/module/{nacharbeit-433-guard,profilkonflikt-436-guard,stand7-guard,wissen-ohne-tage}.test.mjs \
  tests/profilkonflikt.test.mjs tests/sohelfen.test.mjs \
  tests/stand7-{a,b,c}.test.mjs \
  tests/{stufe1-p4,elternbereich-d4,elternbereich-e3}.test.mjs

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

Aus dem Stamm von Paket D die drei Prüfskripte ins temporäre Verzeichnis kopieren. `vorher`, `beanstandet` und `nachher` bezeichnen saubere, mit den Projektabhängigkeiten versehene Checkouts der angegebenen Commits. Die [Zustandsprobe](vergleich.mjs) schreibt ihre Vergleichsdateien neben die temporäre Skriptkopie. Die [Datenprobe zu C1](window.mjs) erzeugt je Stand eine Datei mit den beobachteten Werten. Die beiden SHA-256-Prüfsummen stehen unter `window.sha256` in den [Messwerten](argus.json). Der [Elternstart](elternstart.mjs) verwendet den lokalen Nachbau der Speicherquelle.

```bash
out="$(mktemp -d)"
cp docs/pruefung/2026-12-14-bq-ui-007/{vergleich,elternstart,window}.mjs "$out/"
vorher=/pfad/zum/checkout-e0ada47
beanstandet=/pfad/zum/checkout-c693264
nachher=/pfad/zum/checkout-cfd3a78
(cd "$beanstandet" && node "$out/window.mjs" c693264ec80edae7bb9bbbc0304a4e375239fd0c)
(cd "$nachher" && node "$out/window.mjs" cfd3a7888cfaf165cbec3fe1cf45a7e5d9244661)
sha256sum "$out"/window-*.json
node "$out/vergleich.mjs" "$vorher" e0ada473d5e42cc9a87c2b423b99da4683074f63 before
node "$out/vergleich.mjs" "$nachher" cfd3a7888cfaf165cbec3fe1cf45a7e5d9244661 after
(cd "$vorher" && OUT="$out/vorher" node --test "$out/elternstart.mjs")
(cd "$nachher" && OUT="$out/nachher" node --test "$out/elternstart.mjs")
diff -qr "$out/vorher" "$out/nachher"
```
