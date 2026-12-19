# BQ:477:N02 · Nachtrag S04 zu T04 und T05

18.12.2026 UTC · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839792241) · [Register](Register.md) · [US02/T04](README.md#t04) · [US02/T05](README.md#t05) · [Prüfung bis S03](Pruefung.md) · [Revisionsfolge ab S03](atlas/Stand-S04.txt)

**Geltender Produktstand** · [ae482106](https://github.com/pahlborn/bis-school-app_src/commit/ae4821068a2dbf5d3fbf6886173398e76c2f954c) auf dem eigenen Zweig für [#486](https://github.com/pahlborn/bis-school-app_src/pull/486). Der Nachtrag ergänzt die [ersten Gegenproben](Pruefung.md#nachprüfung-auf-8ceb8e07). Gesamtstyleguide R07.30, Ziele und fünf Prüfregeln bleiben unverändert. Keine Änderung des V1-Formats. Der bisherige Zwischenstand [be2769f](https://github.com/pahlborn/bis-school-app_src/commit/be2769faaaaf4f8cbf1c4c879875ba350c4c3955) gehört zur Fehleranalyse. [Testlauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50297000885) und [Bilder](https://github.com/pahlborn/bis-school-app_src/actions/runs/50297000830) gelten nur dort.

## Erstfehler

**Z04 und Z05 · Erkennbare Wiederbelegung nach Verdrängung oder Verwerfen.** Gegenprobe durch Atlas1-BQ um 12:40 UTC. Die bisherige Prüfung schützte zwei gleichzeitig sichtbare Altblätter und den Fall einer Wiederherstellung. War das erste Blatt zuvor verworfen oder nach acht jüngeren Blättern aus der Liste gefallen, stand bei der zweiten Erzeugung nur noch das neue Blatt dort. Der komplette Verlauf belegte die alte Kennung aber noch. Eine verspätete Aktion konnte das neue Blatt treffen.

[Identische Fallfolge](atlas/cross.mjs) · [S03](atlas/cross1.log) · [7f35de65](atlas/cross2.log). Bei old-discard und evicted bleibt nun Blatt 11 erhalten, sowohl beim ganzen Verlauf als auch beim schrittweisen Lesen. Der Kontrollfall other verwirft Blatt 11 ordnungsgemäß. Bei together bleiben beide erhalten. Synthetische Zeit 18.12.2026 12 Uhr UTC, Eingaben 08.1 und 04.1. Die Erzeuger verwenden frische Ereignis-IDs. [Argus](argus/s04/S04.md) prüfte die Versionen zusätzlich mit exakt denselben V1-Protokollen.

1. [7f35de65](https://github.com/pahlborn/bis-school-app_src/commit/7f35de65d8d64ca7f614283eef71fc69f88b3221) prüft die frühere Belegung auch ohne Wiederherstellung. Betroffen sind Auswahl, Verarbeitung von Ergebnissen und Verwerfen. Wiederholte Lieferung **eines** Ereignisses bleibt einmalig. [Lokale Probe](atlas/finalextra.log).
2. Argus fand sechs verbleibende Fälle, wenn das erste Blatt als alter Anfangsbestand vorlag und die neue Erstellung selbst in den Aufgaben identisch war. Die alten Erzeuger stellten dies mit gleicher Testuhr und gleichem Seed nach. [ae482106](https://github.com/pahlborn/bis-school-app_src/commit/ae4821068a2dbf5d3fbf6886173398e76c2f954c) behandelt jede selbstständige Erzeugung nach bekannter Belegung als Konflikt. Beim Einlesen eines Schnappschusses zusammen mit seinem vollständigen Verlauf wird die Vorgeschichte aus dem Verlauf bezogen. So wird die im Abbild enthaltene Erstellung nicht doppelt gezählt.
3. [d73fcf65](https://github.com/pahlborn/bis-school-app_src/commit/d73fcf65c65c72afb46f76ab11b5c9c510fd90b9) ergänzt die [Prüfung des Altbestands](../../../tests/module/n02.test.mjs) und die [Schnappschusskontrolle](../../../tests/module/schnappschuss.test.mjs). Kein weiteres Produktdelta.

## Schnappschuss und Informationsverlust

**Erstlauf durch Atlas1-BQ** · [134/135 auf 7f35de65](atlas/schutz6.log.gz). Im historischen Test beginnt der Generator der 200 Folgeereignisse wieder bei s0. Alle acht dort erstellten Kennungen sind unter den 6.000 früheren Ereignissen vergeben, keine davon ist im Abbild der letzten acht Blätter. Der alte Vergleich forderte denselben Stand bei bekannter und bei nicht mehr erkennbarer Kollision. Das ist bei widersprüchlicher Vorgeschichte und unverändertem V1-Abbild nicht erreichbar.

**Originalfolge erhalten.** [Direkte Gegenprobe](atlas/s4proof.log) mit den drei Zeitpunkten des verspäteten Ereignisses. Die isolierte V1-Sicht entspricht in jedem Feld der vollständigen alten N01-Ableitung. Beim kompletten Verlauf greift die Sperre. Vollständiger Verlauf mit Abbild ergibt in jedem Feld den gleichen Stand wie der vollständige Verlauf allein. Die Unterschiede betreffen Versuche, Nachweise, Blattzustand und die davon abhängige Aufgabenhistorie. Die 18 Ergebnisereignisse und das eine Verwerfen der Folge gehen mit dieser Unsicherheit in die Probe ein.

**Zusätzliche Positivprobe.** Bei unabhängigen neuen Kennungen bleibt die bisherige Gesamtgleichheit in beiden Lesewegen verpflichtend. Für die originale Folge vergleicht der Test außerdem sämtliche Felder mit dem erwarteten Stand bei gesperrten Aktionen bzw. bei fehlender Vorgeschichte. [12/12 Schnappschussprüfungen](atlas/snap1.log). Keine Wiederherstellung verlorener Informationen, keine nachträgliche Migration. Wer auch ohne zugängliche Altereignisse eine sichere Rekonstruktion verlangt, benötigt eine eigene Entscheidung zur Herkunftssicherung. Diese ist außerhalb N02.

## Getrennte Nachprüfungen

- [Argus](argus/s04/S04.md) · 24 gemeinsame Eingaben. Gesperrte Doppelbelegungen 0 → 18 → 24, unzulässige Änderungen 20 → 6 → 0. Fünf Positivkontrollen, alte Erzeuger, Schnappschuss mit und ohne Rohverlauf und echte Zurückweisung am lokalen Abgleich.
- [Sentinel](sentinel/s04/S04.md) · Kinderliste, Elternaktionen, DE/US, tatsächliche UI vor und nach Wiederbelegung, T03 und getrennte lokale Abrufphasen. Der erste störende Begrüßungsdialog und seine reguläre Bedienung sind dokumentiert.
- [Nova](nova/s04/S04.md) · Sichtbarkeit und Hinweis nach Verwerfen oder Verdrängung, Zugang zu den anderen Blättern, Elterndarstellung und T03. Keine Änderung an der Gestaltungsvorlage.
- [LEXA](lexa/s04/S04.md) · 30 Fälle je Revision und beide Sprachen, 20 Kollisionsfälle mit Hinweis und zehn Kontrollen ohne Hinweis. Besonderheit der Start-Ereignisse im Erstversuch und belegter identischer Vergleichsstand.

## Wiederholung

Die [neue Schutzprüfung](atlas/schutz7.log) umfasst die 135 lokalen Fälle einschließlich der Schnappschussfolgen. [Testbau](atlas/bau4.log) und [Browserstart](atlas/start4.log) am Testcommit d73fcf65. Den letzten CI-SHA, Artefakte und Abschlussvergleich enthält die Rückgabe in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477). Teilprüfungen mit Überschneidungen sind keine addierbare Gesamtsumme.

Aus dem Repository mit Node 22. Für den zweiten Aufruf liegt der Stand 0950d3b49ab1875939fa012a6770863e1f69c7dc in einem getrennten Checkout zwei Ebenen über dem aktuellen Repository unter app. Die Datei enthält den ursprünglichen Vergleichsaufbau ohne den Aufruf des Test-Runners.

```bash
node --input-type=module < docs/pruefung/2026-12-18-n02/atlas/cross.mjs
(cd tests/module && (sed '/^\/\* ---------- 1 US7.6/,$d' schnappschuss.test.mjs && cat ../../docs/pruefung/2026-12-18-n02/atlas/s4probe.mjs) | node --input-type=module)
node --test --test-concurrency=2 tests/module/{*guard*,ueh-r01,n01,n02,rahmen,ep05-ci-scope,titel,ableitung,lesen,schnappschuss}.test.mjs tests/{pdf,blaetter,ableitung-vergleich,ui-korrektur-erhalt}.test.mjs
```

**Verzeichnisse der Rollen.** Für Skripte mit einem Verweis auf ../abgabe den bisherigen Rollenordner als abgabe und das Unterverzeichnis s04 daneben in einem temporären Verzeichnis bereitstellen. Beispiel für Sentinel, vom Projektverzeichnis aus. Für Nova entsprechend nova wählen.

```bash
rolle=sentinel
quelle="docs/pruefung/2026-12-18-n02/$rolle"
ziel=$(mktemp -d)
cp -R "$quelle" "$ziel/abgabe"
mv "$ziel/abgabe/s04" "$ziel/s04"
(cd "$ziel/s04" && sha256sum --quiet -c SHA256SUMS && python3 check.py)
```

Der [Zwischenlauf be2769f](https://github.com/pahlborn/bis-school-app_src/actions/runs/50297000885) bestand 1.864/1.864. Erst die über diesen Umfang hinausgehende Verdrängungsprobe wies die Lücke nach. Die neue Testsuite enthält zusätzlich die gezielte Wiederbelegung. Abnahme durch Atlas0-BQ steht aus.
