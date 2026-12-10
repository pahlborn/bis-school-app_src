# Elternbereich · Styleguide Fassung2 · Teil1

**Autorstand für Entwurf-PR, keine Veröffentlichung.** Übersicht1/20, Fach2, Hilfe3 und Konzept17 sind an die vorhandenen kanonischen Bausteine angeglichen. Die gemeinsamen Hinweise folgen Referenz19. Informationsmigration, lebendige Elternvorschau und unveränderte Kinderansicht sind gezielt geprüft. Die endgültige vollständige Paketsuite und die abschließenden unabhängigen Prüfergebnisse gehören erst nach ihrem tatsächlichen Lauf in den PR.

Produktcommit: `231b33567114acf745ceea2b926f17f6332fb42a` · Tree `edce6f0f1da1720fea3e7f6bf0b0f6be99718cb8` · Version `0.166.1-beta`.

Index-SHA256: `1076a50975db2c293f210300d08e67d69beae4053f066fc680636e37bdf9e017`. Nach diesem Produktstand folgen nur Test-/Dokumentationsnachweise. Basis: `7d49410810f6a120a5858a54d2bcd042a96ba3c1`.

- [Vollständige Vorher-/Nachher-Liste](vorher-nachher.md)
- [Neue/geänderte DE-/EN-Ausgaben](texte-de-en.md)
- [Erhaltene App-Zusätze und Grenzen](beibehalten.md)
- [396 App-/Guide-Bildpaare](bilder.md), [Quellen-/Hashmanifest](evidence/manifest.json)
- [Testläufe, genaue Kommandos und Bindungen](evidence/author-checks.json)
- [Buildbeleg mit fünf Artefakt-Hashes](evidence/build.json)

## Informationserhalt vor Entfernung

Der echte Migrations-Zwischenstand `1d7731586a4c127e85ab586bc114a3b17d1d5cae`, Tree `6575fd29204345ad6ad744e333f0de680a1c6811`, wurde **vor** dem Entfernen der Doppelblöcke mit2/2 Tests geprüft. Der alte Übersichts-/Schul-/Fachblock war beim Lauf noch vorhanden. [Quell-, Test- und Logbindung](evidence/migration-checkpoint.json), [unverändertes Roh-TAP](logs/migration-before-deletion.log). Dieser historische Vorabnachweis wird nicht durch einen nachträglichen Finaltest ersetzt.

Der vollständige Lernverlauf liegt nun in der richtigen geöffneten Quest. Zwei Quests desselben Standards behalten getrennte echte Antwortnachweise. Historische erste/letzte Antworten, Gruppen, sechs Marken, unbekannte frühere Selbstständigkeit und spätere Unsicherheit bleiben erreichbar. Ein tatsächlicher Evaluation-Link führt zu Bewertung, nächsten Schritten und ATL. Erst danach wurden die beschlossenen Doppelblöcke entfernt.

## Aktuelle Autorprüfung

Auf dem exakten Produktindex liefen26 unterschiedliche betroffene Testfälle erfolgreich, verteilt auf27 Testausführungen; ein Order-Fall wurde nach Ergänzung des tatsächlichen Next-Klicks gezielt erneut ausgeführt. Keine dieser Ausführungen wurde übersprungen. Node `v22.23.4`, Chromium `141.0.7390.37`, vorhandenes Playwright; keine Installation.

| Lauf | Tatsächliches Ergebnis | Rohbeleg |
|---|---|---|
|Zwei betroffene Browserdateien: Teil1 und ursprünglicher Paket3-Schritt1 |18/18; einschließlich beider alten live/test-No-write-Flows mit echten richtigen/falschen Antworten, Tipp, Beispiel, Lösung, Next, Abschluss, Abort, Reload, EN, Routenwechsel und Kind-Schreibgegenprobe |[18 Fälle](logs/interactive-preview-18.log)|
|Echte generierte Order-Frage, originale Aufgaben-/Artwork-/Styleschutz- und UI-Erhaltsprüfung |4/4; vollständiger vorhandener Whole-index-Inversenpfad und echte Verlust-/Mutationsgegenbeispiele |[4 Fälle](logs/order-and-original-guards-4.log)|
|Order tatsächlich mit Next; voller Lernverlauf bei390/530/768/820/1024 in DE/EN samt echtem Überlauf-Gegenfall |2/2 |[2 Fälle](logs/order-next-and-geometry-2.log)|
|Vorhandene drei Teil1-Modulguards |3/3; Fragen, Daten, Berechtigungen, F-012, Nachbarbytes, Kinderblatt und tatsächliche Native-Predicates geschützt |[3 Fälle](logs/interactive-exact-module-guards.log)|

Der erste Order-Rohbeleg mit4/4 bestätigt die sichtbare Next-Aktion; der spätere2/2-Beleg klickt sie tatsächlich und prüft erneut die unveränderten Lerndaten. Die stärkere Testzeile ist der einzige Testdelta nach231; die früheren Logs bleiben unverändert.

Die aktuelle exakte Teil1-Inverse benennt46 Quellhunks und43 geänderte/zusätzliche Darstellungsfunktionen;571 übrige Funktionsdarstellungen bleiben gleich. Der vollständige Index wird zuerst bytegenau auf main7d494108 zurückgeführt, danach laufen die ursprünglichen F-011/E1/L6/STEP1-Schutzketten. Es wurden keine alten Pins, Schwellwerte oder Sicherheitsprüfungen pauschal erneuert. Die neue Vorschau verwendet dieselben Antwort-/Hilfen-/Rundenhandler mit Eltern-DOM-Hooks und kanonischen Klassen. Aufgabenbank, Generatoren, lokale Speicherung, Abgleichmodule, Sicherheitsgrenzen sowie `styleguide/` und `docs/styleguide/` sind gegenüber main unverändert.

Der frühere vollständige Diagnoselauf mit1482 Fällen (1420 bestanden,62 fehlgeschlagen) ist ein historischer roter Arbeitsbeleg. Der spätere vollständige Lauf auf dbd9c94 wurde absichtlich unterbrochen und trägt keinen abschließenden Testcount; er ist kein PASS. Beide bleiben im Arbeitsnachweis erhalten. Eine vollständige grüne Paketsuite für den endgültigen PR wird hier ausdrücklich **noch nicht** behauptet. CI verwendet die vorhandenen sechs Shards mit je Parallelität3; auf dem einzelnen Fünfkernhost wurde kein unnötiger zusätzlicher Volltestlauf gestartet.

## Unabhängige begrenzte Quellenprüfung

Argus meldete für den unveränderlichen Produkt-/Teststand231b335 **PASS_WITH_NOTES**:11/11 eigene Fälle und79 negative Schutzprüfungen,0 Fehler/Skip, tatsächliches Ende10.12.2026 22:37:54UTC. Atlas hat den Bericht vollständig gelesen und den Hash geprüft: `f59bbeee7d74420340d8125b494a9ae86f4f5506b7780d35ca9dac3c2ab66083` (`review/argus-final/review.md` im Kontrollarbeitsraum). Das ist eine begrenzte Quellen-/Teststärke-/Guard-Prüfung und keine vollständige UI-, CI-, Claude- oder Kundenfreigabe. Die abschließende unabhängige UI-Prüfung und der tatsächliche PR-CI-Status werden separat von Atlas beigefügt.

## Bildnachweise und Quellenübernahme

Die396 Paare decken33 benannte Zustände vollständig in jeweils12 Konfigurationen ab:390/530/820px × Honig hell/dunkel × App DE/EN; Guide immer originales DE. Sie referenzieren576 unterschiedliche Komponentenoriginale. Insgesamt690 Komponentenoriginale einschließlich ausdrücklich überholter früherer Bilder bleiben mit Herkunft erhalten. Zusätzliche damalige Viewport-Kontexte sind vorhanden, sofern im Originalreceipt benannt. Alle final verwendeten Bilder wurden erneut gegen ihre SHA256 geprüft und enthalten keinen horizontalen Beschnitt.

- Quelle058: ursprüngliche492 Komponentenoriginale. Nicht betroffene Zustände werden durch die genau begrenzte Quellendifferenz übernommen; ihre damaligen Zeitstempel und Quellen bleiben stehen. Die alte Vorschau, die drei offenen vollen Lernverläufe und DE-Hilfe-all-open werden als Finalpaare ersetzt.
- Quelleaba: DE-Evaluation-FAQ und DE-Hilfe-all-open wurden nach der genau einen deutschen Satzkorrektur erneut aufgenommen; spätere Vorschau-Hooks und Lernverlauf-Selektoren sind dort nicht aktiv.
- Quelle787:36 neue Verlaufspaare nach Ausschluss der alten Listenpadding-Regel. Die Klasse wird nur vom Elternzweig `gapJourneyHTML(...,quest)` erzeugt; der einzige übergebende Aufrufer ist `parentQuestJourney`. Im tatsächlichen Kinder-DOM ergab die Probe vorher und nachher0 Vorkommen. Spätere Vorschau-Hooks berühren diese Szenen nicht.
- Independent Sentinel231: Die tatsächlich frische FAQ-Prüfung liefert12/12 Konfigurationen auf exakt committed231, einschließlich der sechs zusätzlichen EN-FAQ-Paare. Ihre18 Originale und unveränderte Receipt sind gesondert mit der tatsächlichen Sentinel-Identität aufgenommen; dies ist kein Autor-Neulauf. Die älteren ABA-FAQ-Bilder bleiben historisch erhalten; ABA-Hilfe-all-open wird weiter durch Quellengleichheit übernommen.
- Quelle231:72 neue Paare für echte MC-/Numerik-Anfangs-, Hilfe- und Fehler-/Lösung-/Next-Zustände, dazu12 neue Order-Paare. Die MC-/Numerik-Originale entstanden beobachtet auf HEADfe70fc8 plus uncommitted Index1076a509; genau dieser ganze Index wurde anschließend in231b335 committed. **1076a509 ist ein Datei-Hash, kein Commit.** Die unveränderten ursprünglichen Receipts dokumentieren diese Herkunft. Order entstand auf committed231.

Die inerte Guide-Demo hat keine lebendige Hilfe-/Fehler-/Next- oder Order-Entsprechung. Diese tatsächlichen App-Zusätze bleiben nach Regel3/5 erhalten und sind als solche beschriftet. Es wurden keine passenden Guide-Szenen erfunden. Die vorherige vollständig deaktivierte Zwischenfassung ist verworfen und wird nicht als Finalnachweis gezählt. Ebenfalls bleiben die früheren ungültigen Vergleichscanvas-Versuche außerhalb dieser finalen Matrix erhalten; kein bearbeitetes Bild ersetzt ein Original.

Keine Guide-Datei, keine Inhaltsbreite und kein Generator wurden für die Fotos umgeschrieben. Synthetische lokale Konten-/Lernbelege sind gekennzeichnet; keine echten Konten, Anbieteraufrufe, Zugangscodes oder Kindkennungen wurden in den Bericht übernommen. Der Build enthält keine Konten- oder Schuldaten. Kein Push, PR, Merge oder Deployment durch den Autor; Atlas veröffentlicht ausschließlich den beauftragten Entwurf-PR.
