# Big Quest 0.165.2-beta · Ergebnis der zwei Korrekturrunden

**Prüfstand: letzter lokaler Gesamtlauf 1431/1428/3; die drei bewiesenen Testvoraussetzungen sind korrigiert und gezielt grün. Vollständige reguläre CI noch offen. Kein Merge, keine Veröffentlichung.**

Grundlage: Styleguide `4e4996d73fa3da544a77ce160732b78ffe80bc8d`, Auswahl Peter (02.12.); aktuelle geprüfte V4-Ziele mit ihren ausdrücklichen Sperren. Ausgangspunkt der App `fa488ab` (0.165.1-beta), Integration `badc40b` enthält danach nur Dokumentation. Letzter eingefrorener Produktstand `5e557b7c27d38d23562d9cc0ca994806f03b8a0a`, Tree `22cb624697c7aa2ad88aba0c5d0617887f5962b3`, alle 993 Dateien gebunden. Index-SHA256 `d08c8bbbc375e40ecbdfc9dcfc96ccd29a48084bf422d12574c3fb78c76de30b`; kanonische CSS-SHA256 `2962530e9bdde3d899611b760f00e45ade7acfae73d09696a85df0898de60b4d`.

## Umsetzung und getrennte Prüfungen

1. Codex setzte die eindeutig zugeordneten V4-Verbraucher um. Das Team aus Argus, Nova und Sentinel sowie ein separat gestarteter unabhängiger Prüfer analysierten den eingefrorenen Stand. Tatsächliche Funde: verlorener Katalogzugriff für berechtigte lesende Rollen, falsche innere Footer-Struktur, kollidierende kompakte Fachpfeile und vier falsche native Kopf-/Menü-Verbraucher. Diese Funde wurden als eigener R2-Backlog erfasst; es wurde keine Arbeit erfunden, um eine zweite Runde zu füllen.
2. Codex korrigierte diesen konkreten Restbacklog. Team und ein weiterer, für R2 neu gestarteter unabhängiger Prüfer analysierten den neuen unveränderlichen Stand. Der unabhängige Prüfer fror seine Kriterien anhand der Originalquellen ein, bevor er die spätere aktuelle Umsetzung prüfte; Teamurteile öffnete er nicht. Die vier Korrekturen bestanden die begrenzten Gegenprüfungen. Vorlagenkonflikte und nicht untersuchte Zustände blieben ausdrücklich offen.
3. Im vollständigen Test blieb ein echter Fokusfehler. Eine tatsächliche Ablaufspur und wirksame Alt-/Neu-Gegenproben belegten: derselbe Ansichtskörper konnte bei einem unveränderten fertigen Abgleich unnötig ersetzt werden; die Rückfrage schloss und ihr zuvor fokussierter alter Auslöser wurde entfernt. Die kleine Ergänzung erhält das sichere Abbrechen, vermeidet nur den unnötigen Ladehinweis-Neuaufbau und stellt bei echter Ersetzung den passenden aktuellen Fokus wieder her. Sie ändert keine Erlaubnis, Außenwirkung oder Gestaltung. Das war die Fertigstellung von R2, kein dritter Gestaltungsauftrag.

Die betroffene Ergänzung erhielt weitere begrenzte Gegenprüfungen: Argus führte vier aktuelle Original-/Regressionstests aus; Sentinel sechs Originaltests sowie eigene sinnvolle Vorher-/Nachherproben; der getrennte R2-Prüfer 28 eigene Assertions, einschließlich drittem identischem Link und echter Änderung der Kinddaten. Alle lieferten im geprüften Schnitt keinen neuen umsetzbaren Fehler. Nova prüfte die vollständige Quellkontinuität; Release-Hinweise sind die beabsichtigte sichtbare Textausnahme. Niemand erklärte damit die gesamte App oder alle Browser für fehlerfrei.

## Testhistorie ohne nachträgliches Grünfärben

| Stand | Tatsächlicher vollständiger Lauf | Einordnung |
| --- | --- | --- |
| Änderlicher erster Diagnoseversuch | 1426 / 1374 bestanden / 52 fehlgeschlagen | Nicht abgenommen; Einzelbefunde eingegrenzt. |
| R1 `0892dc0` | 1427 / 1421 / 6 | Fehlgeschlagener Zwischenstand. |
| R1 `5e6c603` | 1427 / 1426 / 1 | Update-Testvoraussetzung und zusätzliche Reviewbefunde danach korrigiert. |
| R2 `142d06f` | 1430 / 1427 / 3 | Performance-, externe-Link- und Retention-Fehler; isolierte Erfolge ersetzten diesen roten Lauf nicht. |
| R2 `142d06f`, kontrolliert ohne parallele Browserarbeit | 1430 / 1429 / 1 | Performance und Retention bestanden; externer Escape-Fokus scheiterte. Der konkrete Fokusmechanismus wurde danach nachgewiesen und korrigiert. |
| Produktstand `5e557b7` | 1431 / 1428 / 3 | Original lokales `npm test`, Parallelität 7. Fehler: Mitternachtsbegrüßung blockiert letzten Auth-Testklick; fehlende DOM-Attribute im Sandboxmodell; direkt eingespeiste V4-Testdaten ohne echten Wiedereintritt in die Ansicht. |
| Derselbe Produktcode, korrigierte Testvoraussetzungen | **Gezielte Originale 3/3; neue DOM-Regression grün. Reguläre vollständige CI noch offen, erwartete 1432.** | Defaultskript und bestehender CI-Workflow bleiben unverändert. Alle deklarierten Tests laufen dort regulär über sechs Shards; kein grüner lokaler 7er-Lauf wird behauptet. |

Die ursprüngliche vollständige Quellenlink-Prüfung ist byteidentisch erhalten; die neue Regression erkennt den alten Fehler sinnvoll, statt bereits beim Testaufbau zu scheitern. Weitere Funktions-/Modul-Ausnahmen sind durch exakte Rücktransformationen und Hashes begrenzt. Alle vorhandenen Schutzdateien bleiben unverändert. Modell, Aufwand und native Kosten sind nicht beobachtbar und werden nicht erfunden.

## Bilder und Abnahmegrenze

Der [endgültige Bildvergleich](bildvergleich.md) und der Build sind auf `43c14bc` tatsächlich erstellt; dessen Produktdateien sind byteidentisch zu `5e557b7`. Der unveränderte Testinstanz-Bauer bestand 18/18 Prüfungen; der verschlüsselte Originalbau bestand seinen internen Entschlüsselungs-/Bytevergleich. Alle zehn Ausgabedateien sind gehasht. Die Galerie enthält 300 aktuelle App-Originale in 108 tatsächlichen Zustandskonfigurationen; 72 Hauptpaare decken die 16 Seiten plus Menü und externe Rückfrage bei 390/1280 hell/dunkel ab. Rohoriginale, Maße, Medien und Grenzen stehen im Bildvergleich. Dies ist kein Vollseiten-PASS. Die vollständige abschließende CI bleibt ein eigener Pflichtnachweis. Bilder müssen ihren tatsächlichen Capture-Commit, Datenzustand, Theme, Sprache, Breite, Pointer-/Hovermedien und Originalhash behalten. Ältere R2-Bilder werden nicht als neue Aufnahmen ausgegeben. Schmaler Desktop ist kein Telefon; Chromium-Emulation ist kein physisches Safari-/iPad-Ergebnis. Abweichende Produktdaten, ausdrücklich behaltene Funktionen und ungelöste Quellkonflikte werden pro Seite benannt.

Der Restbacklog unterscheidet echte verbleibende Entscheide, fehlende Rezepte und Nachweisgrenzen. Eine alte echte Sicherung wurde in dieser synthetischen Prüfumgebung nicht behauptet. Menschliche Abnahme folgt weiterhin dem Auftrag: erst Claude, danach Peters Merge-Ja; keine automatische Veröffentlichung.

## Nachgewiesene Testvoraussetzungen

- Der Auth-Test lief mit der echten aktuellen Uhr und sprang eine Stunde vor. Bei einem Tageswechsel erscheint im Kinderteil korrekt eine neue Begrüßung. Der Test überschreitet Mitternacht nun absichtlich in UTC, bedient den echten Überspringen-Knopf und behält alle Login-/Session-/Logout-Assertions. Die ungeänderte alte Testfassung scheitert am erzwungenen Tageswechsel.
- Ein echtes Browser-Element hat eine lebende, iterierbare `attributes`-Map. Das Sandboxmodell hatte sie nicht. Der Testaufbau erhält diese Schnittstelle; derselbe Ablauf wurde vor/nachher mit Chromium verglichen: vorher fehlend, danach in den hier benötigten mengenbezogenen Zugriffen gleich. Die Attribut-Reihenfolge im Modell kann vom Browser abweichen; der aktuelle Verbraucher arbeitet mit Namen und ist reihenfolgeunabhängig. Eine vollständige Browser-DOM-Nachbildung wird nicht behauptet. Ein neuer Regressionstest schützt genau diesen nachgewiesenen Browservertrag. Es wurde kein künstlicher Fallback in die App eingebaut.
- Der V4-Test speiste Schulereignisse direkt in sein Modell ein, ohne einen echten Ansichtseintritt auszuführen. Das Modell enthielt die zwei berechtigten C/RS-Ziele; die alte Ansicht enthielt noch null Abschlussknöpfe. Der echte Wechsel Übersicht→Steuerung zeigt bei unverändertem Modell beide Knöpfe. Nur dieser Fixture-Eintritt wurde ergänzt; sämtliche Stil-, Daten- und Fehler-Gegenprüfungen bleiben. Eine zusätzliche Assertion verlangt ausdrücklich vorhandene Controls.

Diese Änderung umfasst Tests/Testmodell und die Prüfnotiz. Produktdateien einschließlich der Release-Daten und alle kanonischen Dateien bleiben byteidentisch zum geprüften `5e557b7`. Die vollständige Schlussprüfung verwendet den bestehenden Repository-CI-Workflow, dessen sechs Shards alle unveränderten deklarierten Tests und Grenzen ausführen. Die frühere interne Reihenfolge „erst lokales Grün, dann Bilder“ war keine Peter-Vorgabe; es wurde keine Produkt- oder Prüfanforderung gelockert.

Der abschließende Test-/Dokumentationsstand `43c14bc` ergänzt nur die drei belegten Testvoraussetzungen, eine neue sinnvolle DOM-Regression und deren Prüfnotiz. Produktdateien, Release-Daten, Paket-/Workflowdateien und geschützte Quellen entsprechen `5e557b7`. Die anschließende öffentliche Dokumentation ändert ausschließlich diesen Prüfpfad; Aufnahmen und Build behalten ausdrücklich ihren Capture-/Build-Commit `43c14bc`.


## Ergänzung 05.12.2026 · Peters Entscheidungen H01–H04

Die nachfolgende [begrenzte Umsetzung und Prüfung](h0104.md) gehört weiterhin zu PR #387 und Version 0.165.2-beta. H01/H02 bestätigen den erhaltenen Aufbau und die Anfangs-/Rückkehrzustände. H03 legt drei gefüllte Rückkehr-Hauptknöpfe fest; H04 liefert wörtliche EN-/DE-Texte mit tatsächlicher M-/E-Stufe. Der frühere Stand dieses Dokuments, seine Bilder und Läufe bleiben an die damals angegebenen Commits gebunden. Die Ergänzung übernimmt keinen alten grünen CI-Lauf als neuen Nachweis. H05/H09 bleiben offen; Claude-Abnahme und Peters Merge-Ja werden nicht aus technischen Prüfungen abgeleitet.

Endgültiger Ergänzungsstand: `46d338e` mit tatsächlichem Originalbuild 18/18 und verschlüsseltem Bytevergleich; [64 aktuelle ergänzende App-Originale](h0104.md#kompakte-endgültige-originalbilder), separat gehasht und nach Sprache/Medien gebunden. Die zusätzliche Konzeptwortlautfrage ist durch Peters tatsächliche Antwort geschlossen. Vollständige reguläre CI und menschliche Abnahme des neuen PR-Stands bleiben offen.
