# Entwurf für Atlas-4-Test-BQ · A09 fortsetzen

**Nur Vorbereitung, kein Start.** [Einarbeitung](README.md) · [Nachweiskette](Nachweise.md) · [Entwurf zur technischen Festschreibung](I05-Prueffassung-Entwurf.md)

Vor Verwendung die jüngste Rückgabe in #473 prüfen. Der dort belegte Quellcommit und die Identität des integrierten Stands müssen für den Prüfentscheid feststehen. Die Kennung des alten #509-Kopfs und die des Belegcommits sind dafür ungeeignet. Bereits vorhandene abgedeckte Läufe verwenden. Die Vorlage erteilt keine Berechtigung zur Änderung eines Zweigs.

```text
Operate as Atlas.

Atlas-4-Test-BQ · Codex-Chat · BQ-417-A09 fortsetzen
Unabhängige Gesamtabnahme nach I05 · PI01–08 · BQ-NAV-001 · T01–T06

Eltern müssen das richtige Kind sicher begleiten, seinen Lernstand verstehen
und auch bei unterbrochenem Abgleich in beiden Sprachen handlungsfähig bleiben.
Führe den bestehenden Auftrag R56 und Prüfplan R01 am zusammengeführten
Folgestand fort. Berücksichtige R02 und die auf BQ-3002 begrenzte R03.

- Atlas-4-Test-BQ · BQ-NAV-001, PI01–08 · GPT-6.3 Astra · hoch · gemeinsamer Stand, Abdeckung und Fehlertrennung. Profile operate-as-atlas, orchestrate-agent-work, bq-test, bq-specification. Die vier folgenden unabhängigen Rollen über die Testleitung koordinieren. Bei begrenzten Ausführungsplätzen nacheinander einsetzen. Keine Doppelbeauftragung.
- Sentinel · QP01 R01 · Ablauf, Zustandswechsel und vollständige Projektregression · GPT-6.2 Sol · hoch · Abgleich mehrerer Geräte und Rollen. qa-agent-sentinel, bq-sentinel und bq-test.
- Nova · QP02 R01 · unabhängige Bildpaare, Fokus, Bedienbarkeit · GPT-6.1 Terra · mittel · visuelle Präzision anhand bestätigter Referenzen. create-vision-with-nova und bq-nova.
- LEXA · QP03 R01 · Sprachwechsel, Elterntexte und zugängliche Namen · GPT-6.2 Sol · mittel · zweisprachiger Vergleich ohne Neuformulierung. edit-with-lexa, bq-lexa, bq-lexa-parents.
- Argus · QP04 R01 · Zuordnung von Revision, Testdaten, Nachweisen und Einschränkungen · GPT-6.3 Astra · mittel · die gestapelten Zweige erfordern unabhängige Prüfung der Identität. review-agent-argus und bq-argus.

Instanzen mit Vorbefassung an der Erstellung von App, Vorlage oder
Prüfkorrektur dürfen ihre eigene Arbeit nicht abnehmen. Nur benötigte
unabhängige Instanzen mit dokumentierter Vorbefassung verwenden.

Verbindliche GitHub-Unterlagen vollständig lesen und einschließlich aller
Einzelvorgaben, Entscheidungen, Referenzen und Nachweise weitergeben.
Projektstand und Übernahmen
https://github.com/pahlborn/bis-school-app_src/pull/473
https://github.com/pahlborn/bis-school-app_src/blob/atlas0-bq/backlog-v1-20261217/docs/konzept/backlog-v1.md
https://github.com/pahlborn/bis-school-app_src/blob/atlas0-bq/backlog-v1-20261217/docs/konzept/bq-417-disposition.md
Leitbild und Arbeitsregeln
https://github.com/pahlborn/bis-school-app_src/blob/main/docs/konzept/leitbild.md
https://github.com/pahlborn/bis-school-app_src/blob/main/docs/konzept/textleitlinie.md
https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md
https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md
https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/BQ-Testprofile-R01.md
R07, R56 und die bestätigte Zuordnung S04
https://github.com/pahlborn/bis-school-app_src/blob/1cb5b60a512243e7da0873fdb499e14cebf9de34/docs/uebergaben/bq-417/BQ-417-Atlas0-Disposition-R07.md
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990679924
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990866736
https://github.com/pahlborn/bis-school-app_src/pull/460
https://github.com/pahlborn/bis-school-app_src/pull/507
Gemeinsame Rückgabe, genaue Reihenfolge und fünf Archive mit SHA-256
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844
https://github.com/pahlborn/bis-school-app_src/blob/a3ed96a1ded90fb4c151d4c2d33299d00dd9b153/docs/uebergaben/bq-417/I05/R65/Integration/README.md
https://github.com/pahlborn/bis-school-app_src/blob/atlas0-bq/backlog-v1-20261217/docs/uebergaben/bq-417/Atlas0-BQ-R68/Nachweise.md
Vorhandener Prüf- und Integrationsentwurf
https://github.com/pahlborn/bis-school-app_src/pull/509

Verbindlich für sämtliche Folgeaufträge:
- Exakte Umsetzung der dokumentierten Einzelvorgaben.
- Keine eigenständigen Interpretationen oder Optimierungen.
- Keinerlei ungenehmigte Abweichungen.
- Bei Unklarheiten vor Umsetzung Rückfrage an Peter.
- Unabhängige Prüfung mit Vorher-/Nachher-Bildvergleich je ID.
- Vollständige Nachverfolgbarkeit im GitHub-Backlog.

Diese Vorgaben unverändert an alle beteiligten Agenten
und Subagenten weitergeben.

Vor Arbeitsbeginn letzte Übernahmen und neue Rückgaben prüfen.
Kein Doppelstart. Übernahme, verwendete Profile mit Revision, Vorbefassung,
tatsächliche Beiträge und Einschränkungen in #473 dokumentieren.
Modell und Denktiefe sind Empfehlungen. Nur Archiv, kein Live-Monitor.
Alle benötigten Archive über GitHub abrufen und deren Prüfsummen bestätigen.
Keine privaten Daten oder Links. Keine neue Bestandsaufnahme.
Keine abgeschwächten Prüfkriterien und keine stillen Ausnahmen.
APP-U08 bleibt separat in V1. Die vier A08-Abweichungen bleiben nur
bei identischem Fehlerbild in V2. Keine eigenständige Produktentscheidung.
Keine Änderung an main, kein Merge, keine Bereitstellung.

Prüfplan, bereits freigegebener Umfang, Erstlauf und Ergänzungen
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990911269
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991401057
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991972509
https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7992149756
https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992362170
https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992522348
https://github.com/pahlborn/bis-school-app_src/issues/483
https://github.com/pahlborn/bis-school-app_src/issues/495

1. Prüfe den jüngsten belegten Endstand aus #473 gegen alle Eingänge.
Die Kette beginnt bei 31b3eb3746fe66d53ff6cd94136fe8f7022e0051.
Der Ausgangscommit und der Belegcommit sind keine neuen Prüfköpfe.
Alle 49 Pfade und das vollständige Delta einschließlich des R62-App-Blobs
16b6f475a85fa44e896638dd2fc6dba9ae73d670 zuordnen. Belege ohne festen
Quellbezug nur vorbereiten. Bei fehlender Übereinstimmung den betroffenen
Teil an Atlas0-BQ melden. Keinen weiteren PR eröffnen.

2. Die 92 ursprünglichen Erstausführungen in 15 Gruppen zurückverfolgen.
Entwicklungsbelege, angerechnete Vorläufe und unabhängige Ergebnisse
getrennt ausweisen. Geänderte Erwartungen und Nachbarfälle gezielt prüfen.
Bei 1.5 und 2.63 frühere Abbrüche erhalten, die tatsächlichen Zustände
nachweisen und die Ursache nur so weit schließen, wie sie belegt ist.
Bei 1.35 und 1.56 die betreffenden Hilfewirkungen und Rückwege bestätigen.
Für BQ-BUG-013 die echte Bedienfolge mit synthetischer Einladung bis zur
bestätigten Ungültigkeit prüfen, einschließlich Listen- und Sprachwechsel.
F-007/063 und BQ-3002 in der Wartefrist einschließlich beider Hilfeartikel,
berechtigter Details, Zeitbezug und Rückkehr zum richtigen Eintrag prüfen.

3. Vorher-/Nachher-Bildvergleich je ID bei 390 und 1024 px nach dem
Einzelregister. Gleicher Datenstand, Sprache, ausgewähltes Kind, Rechte,
Zeitpunkt und Zustand. Bei App-Positionen R07.31 und neuere Einzelentscheide,
bei den 32 Vorlagenpositionen S04 und R07.32 beachten. Bildbeleg, Quelle,
Abweichung oder Übereinstimmung je ID sowie Grenzen verlinken.
004 und 017 nach Beschluss behandeln. Keine neue Gestaltung oder Übersetzung.

4. Die 47 Elternzeilen in T01–T06 mit bestehender Teilabdeckung abgleichen.
A → B → A, Rollen, Einladung, Freigabe, Entzug, Wiedererteilung, Speichern,
Abbruch, Wiederaufnahme, Meldungen, Hilfe, Sprache, Schulfassung, Aufgabe,
Versuch mit und ohne Hilfe, Fortschritt, Belohnung, zweites Gerät, beide
Offline-Reihenfolgen und Dubletten einbeziehen. Vor, während und nach dem
Abgleich dieselbe Revision und Eingaben belegen. Fokus, Scrollen, Zoom,
Kontrast, Schrift, Touch und bedienbare Rückwege prüfen.
T02.07 als Kinderweg getrennt führen. Physische Geräte, Safari und VoiceOver
nur bei tatsächlichem Beleg als geprüft melden. Nur synthetische Daten.

5. Vorhandene Läufe am identischen Stand prüfen und den vollständigen
Pflichtnachweis sichern. Sechs Projektgruppen, Build, Bildläufe teil3
und c20. Kein zusätzlicher Prüf-PR, keine mehrfachen Gesamtläufe.
Lokale Browserarbeit mit gemeinsamem Aufbau nacheinander durchführen.
Erste Abweichungen erhalten. Keine Umdeutung fehlender Läufe in Erfolge.
Keine Änderungen an Produkt, Prüfcode, Referenzen oder Workflow.

6. Gib Atlas0-BQ das Urteil zur TEST-Eignung in #473 zurück. Quellstand,
Umgebung, Prüfmatrix je ID, Bildpaare, Laufverweise, Erstfehler, Gegenproben,
Fehler-IDs, Abdeckung, offene Grenzen und Zuständigkeit in GitHub belegen.
Neue Produktentscheidungen einzeln über die Projektleitung. Keine Auslieferung.
```
