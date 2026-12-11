# Elternbereich · Teil1 · Nachtrag11.12.2026

Peters fünf Korrekturen und die neue Bildablage sind im selben offenen Draft[#417](https://github.com/pahlborn/bis-school-app_src/pull/417) umgesetzt. Version **0.166.1-beta**. Kein Merge oder Deployment; Teile2–4 warten jeweils auf den Vorgänger-Merge.

Produktcheckpoint50a94d0, Index-SHA256 `2199e1cc63a470f8238ec89b1f2aec6b36699e2cb2bd502153501cfb0ef92e2c`. Die ursprüngliche Basis ist7d494108, der vorige abgeschlossene Entwurfsstanda072ce94. Historische1505/1505 aufa072 sind keine Tests dieses Nachtrags.

- [Vorher/Nachher mit allen fünf Punkten](vorher-nachher.md)
- [Aktuelle DE/EN-Wörter und historischer vollständiger Katalog](texte-de-en.md)
- [Erhaltene Zusätze und ausdrücklich entschiedene Zielabweichungen](beibehalten.md)
- [36 Repo-Bilder und vollständiges Actions-Artefakt](bilder.md)
- [Eigene Prüf-/Build-/Artefaktbindung](evidence/nachtrag-checks.json)

Die Quelländerung betrifft vier Texte einschließlich literal sicherer Namenseinsetzung und die unaufgerufene Alt-Funktion `schoolSubjectHTML`. Sowohl HTML-Zeichen als auch JavaScript-Ersetzungstoken im tatsächlichen Namen bleiben wörtlich erhalten; die beiden betroffenen Eltern-Textersetzungen verwenden Rückgabefunktionen. Alle vorhandenen Ziele bleiben. Die exakte Sechs-Hunk-Inverse für die fünf Punkte stellt jeden a072-Indexbyte wieder her, bevor die unveränderten bisherigen Teil1/F-011/E1/L6-Pins prüfen. Negative Mutationen werden weiterhin abgewiesen. Schulimport-Tests prüfen die erhaltenen Inhalte an den tatsächlichen Evaluation-Details.

## Tatsächlich ausgeführte Nachweise

Eigene **61 unterschiedliche gezielte Fälle/61 bestanden/0Fehler/0übersprungen**:54 Fälle aus sieben Dateien einschließlich der bestehenden Mathematik-/Lernmodell-/Katalogguards; anschließend alle fünf E2-Fälle nach der präzisen B4-Erwartungsanpassung sowie die beiden tatsächlich betroffenen C1-/EV6.2-Fälle nach ihrer eingegrenzten Fixture-Korrektur. Die übrigen E2-EN/DE-Werte, Struktur-/Längen-/Quellen-/Negativprüfungen bleiben. Die historische8034-Textkopie bleibt unverändert; die alte Pronomenzeile wird nun zusätzlich als Gegenbeispiel abgewiesen. Sauberer Testbau auf294c309: fünf Artefakte, alle18 Such-/Datenschutzprüfungen bestanden. Kein Deployment.

Der erste ungekörnte eigene39er-Lauf war37/39: zwei `select(type)`-Aufrufe lieferten in zufällig erzeugten Runden null; vollständige damalige Kind-Arrays sind unbekannt. Rohfehler und Bindung bleiben erhalten. Ein reproduzierbarer synthetischer Seed wirkt ausschließlich während des synchronen echten `startRound`-Aufrufs im Testinstrument; danach wird Math.random im finally zurückgesetzt. Echte Builder/Fragen/Handler und alle starken Interaktions-/No-write-/Wiederherstellungsassertionen bleiben. Tatsächliche aktuelle Fragearten und RNG-Wiederherstellung werden geprüft.

**Abschlussgates noch offen:** die neue vollständige PR-CI auf dem abschließenden E2-/Berichtsstand und die terminale unabhängige Prüfung werden von Atlas nach tatsächlichem Abschluss ergänzt. Der294-Lauf hatte drei konkrete Fehler: eine veraltete E2-EN-Erwartung, die56-Tage-Grenze der historischen C1-Fixture und einen während des Lehrer-Menüklicks ersetzten Header. Er wird nicht als Gesamt-PASS ausgegeben. Der aktuelle Abschlussstand wird von Atlas im verlinkten PR mit tatsächlicher vollständiger CI und unabhängiger Prüfung veröffentlicht; dieser Abgabesnapshot behauptet diese noch nicht. Kein übersprungener/abgeschwächter Test und keine simulierte Abnahme.

[Die vollständige aktuelle Bildmatrix](https://github.com/pahlborn/bis-school-app_src/actions/runs/48720856228/artifacts/16490805497) ist tatsächlich als Actions-Artefakt abgerufen:468 Paare/39 Zustände/738 JPEGs, alle Bildhashes geprüft. Im aktuellen Repo bleiben36 native JPEGs, unverändert daraus kopiert. Alle37 früheren Zustände wurden frisch neu erzeugt; keine historische Aufnahme wird als aktuell ausgegeben. Quelle294c309 und finaler Produktindex/Bildproduzenten samt ihren Fixture-Abhängigkeiten sind bytegleich. Nach dem Lauf änderten sich ausschließlich die drei nicht von Bildproduzenten importierten Testdateien E2, C1 und EV6.2; alle drei genauen Hashabweichungen stehen im Auswahlmanifest. Artefakt läuft am11.03.2027,05:27:55UTC ab.

C1 wurde mit unverändertem Test/Produkt und kontrollierter Browseruhr tatsächlich verglichen:10.12.=PASS,11.12.=FAIL an derselben genauen Lehrkraft-Badge-Erwartung. Nur diese historische Fixture läuft jetzt auf10.12.; alle Datums-/Quellen-/Bewertungs-/ATL-Assertions bleiben. Beim Lehrer-Test zeigte die tatsächliche Diagnose noch laufenden Abgleich während Zurück/Menü und weitere echte Renderaufrufe; der lokale Diagnoseversuch selbst bestand. Nur EV6.2 wartet nun über einen lesenden Fixture-Getter auf den echten Abgleichabschluss. Keine Produktänderung, kein Forced-click, keine Timeoutverlängerung, kein gemeinsamer Helper-/Bildproduzentenwechsel. Alle Lehrer-Schreibschutz-, Event-, Altformular- und nativen Kontextguards bleiben. Die ersten roten Rohläufe bleiben erhalten.

## Exakt gemessener Dateibaum

| Messgröße | Vorher aufa072 | Nachher im vorbereiteten Abgabebaum |
|---|---:|---:|
| Git-verfolgte Dateien | 2686 | 1913 |
| Summe aller Git-Dateibaum-Blobs in Bytes | 347416872 | 212001607 |
| Teil1-Bilder | 822 | 36 |
| Teil1-Bildbytes | 134745680 | 2787196 |

Die822 vorigen Teil1-Bilder wurden ausschließlich aus dem aktuellen Dateistand entfernt. Die863 damaligen öffentlichen Dateien einschließlich Rohbildern/Provenienz sind unverändert außerhalb des Quellbaums archiviert und vollständig byteweise gegena072 geprüft; Git-Historie unverändert. Kein ursprüngliches Basisbild entfernt. Diese Blob-Summen behaupten keine Verkleinerung der bestehenden Git-Historie oder des berichteten serverseitigen364-MB-Speichers. Die dauerhafte40-Bilder-/Artefakt-Regel für Teile1–4 steht im [Backlog](../../konzept/backlog.md).

Die Migration bleibt historisch präzise belegt:1d773158,2/2 **vor** der Entfernung, [Bindung](evidence/migration-checkpoint.json), [Roh-TAP](logs/migration-before-deletion.log). Lernverlauf in der passenden Quest, Bewertungen/nächste Schritte/ATL über die echte Evaluation und die lebendige Elternvorschau ohne Lernschreibvorgang bleiben erhalten. Kinderknoten, Listener und Ausgabe werden wiederhergestellt.

#app, styleguide/, docs/styleguide/, Aufgaben-/Lern-/Generator-/Daten-/Abgleich-/Sicherheits-/Berechtigungslogik bleiben gegenübera072 unverändert. Nur sichtbar gekennzeichnete synthetische Produktdaten; keine echten Konten-/Kinddaten, Zugangsdaten oder privaten Journalpayloads. Browseraufnahmen sind keine physische Safari/iPad-Abnahme. Autor: tatsächlicher Codex; Atlas veröffentlicht nur denselben Draft.
