# Elternbereich · Teil1 · Nachtrag 11.12.2026

Peters Nachtrag zum offenen Draft[#417](https://github.com/pahlborn/bis-school-app_src/pull/417) ergänzt Teil1 und ersetzt die bisherige Bildablage. Version bleibt **0.166.1-beta**. Kein Merge oder Deployment; Teile2–4 warten jeweils auf den Vorgänger-Merge.

Aktueller Produkt-/Testcheckpoint: `50a94d0`. Index-SHA256: `2199e1cc63a470f8238ec89b1f2aec6b36699e2cb2bd502153501cfb0ef92e2c`. Die ursprüngliche Basis ist `7d494108`; der vorige abgenommene Entwurfsstand ist `a072ce94`. Historische Tests1505/1505 aufa072 sind keine Tests dieses Nachtrags.

- [Vorher/Nachher einschließlich aller fünf neuen Punkte](vorher-nachher.md)
- [DE/EN-Wortlaut](texte-de-en.md)
- [Erhaltene App-Zusätze und ausdrückliche Abweichungen](beibehalten.md)
- [Aktuelle Bildauswahl und Actions-Matrix](bilder.md)

## Aktueller Nachweisstand

Die Quelländerung betrifft ausschließlich vier Texte einschließlich ihrer literal sicheren Namenseinsetzung und die unaufgerufene Alt-Funktion `schoolSubjectHTML`. Der echte Name wird wie im deutschen Titel maskiert. Alle vorhandenen Ziele bleiben bestehen. Die neue exakte Sechs-Hunk-Inverse für die fünf Punkte stellt jeden a072-Indexbyte wieder her, bevor die unveränderten bisherigen Teil1/F-011/E1/L6-Pins prüfen. Negative Mutationen werden weiterhin abgewiesen. Die alten Schulimport-Tests prüfen die erhaltenen Inhalte jetzt an den tatsächlichen Evaluation-Details.

Eigene aktuelle vollständige gezielte Tests, unabhängige Prüfung und neue vollständige PR-CI: **noch in Arbeit, kein aktueller Gesamt-PASS behauptet**. Der Testbau auf50a hat alle Such-/Datenschutzprüfungen bestanden; wegen noch nicht eingecheckter Nachweisdaten korrekt als Entwurf markiert. Zwei vorhandene Vorschautests hatten im ersten ungekörnten Lauf keine numerische Frage in ihrer zufälligen Runde (37/39); ihr Rohfehler bleibt im Arbeitsnachweis. Ein reproduzierbarer synthetischer Seed wirkt ausschließlich während des synchronen echten `startRound`-Aufrufs im Testinstrument und wird danach zurückgesetzt. Keine Produktgenerator-/RNG- oder Sicherheitsänderung, alle starken Interaktions-/No-write-/Wiederherstellungsassertionen bleiben.

Die alte Migration bleibt historisch präzise belegt: Commit `1d7731586a4c127e85ab586bc114a3b17d1d5cae`,2/2 **vor** der Entfernung der Doppelblöcke, [Bindung](evidence/migration-checkpoint.json), [Roh-TAP](logs/migration-before-deletion.log). Lernverlauf in der passenden Quest und Bewertungen/nächste Schritte/ATL über die echte Evaluation bleiben erhalten. Die lebendige Elternvorschau behält echte Fragen, Antworten, Hilfe, Next und Abschluss ohne Lernschreibvorgang; Kinderknoten, Listener und Ausgabe werden wiederhergestellt.

## Bildablage und Größen

Alle822 alten Teil1-Bilder wurden aus dem aktuellen Dateistand entfernt. Die863 damaligen öffentlichen Dateien einschließlich Rohbildern/Provenienz sind unverändert außerhalb des Quellbaums archiviert und vollständig byteweise gegen a072 geprüft; die Git-Historie bleibt unverändert. Kein Bild aus der ursprünglichen Basis wurde entfernt. Der aktuelle Stand erhält36 native JPEGs, sobald die vollständige aktuelle Actions-Matrix abgerufen und geprüft ist. Die dauerhafte Regel für Teile1–4 steht im [Backlog](../../konzept/backlog.md).

Vorher, gemessen aufa072:2686 verfolgte Dateien /347416872Bytes im Git-Dateibaum, darin822 Teil1-Bilder /134745680Bytes. Nachher: wird nach der36er-Auswahl exakt gemessen. Diese Summen sind Dateibaum-Blobs; sie behaupten keine Verkleinerung der bestehenden Git-Historie oder des berichteten serverseitigen364-MB-Speichers.

Der Transport wurde bereits tatsächlich mit einem nativen390×844-App/Guide-Paar geprüft: [Actions-Probe](https://github.com/pahlborn/bis-school-app_src/actions/runs/48717834703/artifacts/16487729195), ZIP samt beiden JPEGs/Receipt heruntergeladen und geprüft. Dies ist **keine** vollständige Matrix oder Produktabnahme. Die vollständige neue Matrix wird separat mit echtem Artefakt-Link nachgeführt,90Tage Aufbewahrung.

#app, styleguide/, docs/styleguide/, Aufgaben-/Lern-/Generator-/Daten-/Abgleich-/Sicherheits-/Berechtigungslogik bleiben gegenüber a072 unverändert. Ausschließlich sichtbar gekennzeichnete synthetische Produktdaten; keine echten Konten-/Kinddaten, Zugangsdaten oder privaten Journalpayloads. Native Browseraufnahmen sind keine physische Safari/iPad-Abnahme. Autor: tatsächlicher Codex; Atlas veröffentlicht nur denselben Draft.
