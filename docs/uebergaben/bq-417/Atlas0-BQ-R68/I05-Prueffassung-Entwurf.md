# Entwurf für Atlas1-BQ · Prüffassung von I05 festschreiben

**Vorlage für die Projektleitung. Keine Beauftragung oder Berechtigung durch das Ablegen dieser Datei.** [Einarbeitung](README.md) · [Nachweise](Nachweise.md)

Nur falls die technische Festschreibung noch fehlt. Der bisherige R65-Auftrag schloss Änderungen an Branch-Referenzen und CI ausdrücklich aus. Vor Verwendung den aktuellen Zweig, bereits laufende Prüfungen und Freigabeumfang abgleichen. Peter muss mit dem Start auch die genau begrenzte Fortschreibung und die dadurch ausgelösten regulären Prüfungen freigeben. Diese Vorlage rechtfertigt keinen zweiten Prüf-PR. Ist der identische Stand bereits vorhanden, genügt dessen Zuordnung für [A09](A09-Fortsetzung-Entwurf.md).

```text
Operate as Atlas.

Atlas1-BQ · Codex-Chat · Fortsetzung BQ-417-I05
PI01–08 gemäß Einzelregister und gemeinsamem Fallregister

Ziel ist, den exakt zurückgegebenen Kandidaten als prüfbare Quelle für A09
auf dem bestehenden Weg nachzuweisen. A, B und C sind zurückgegeben.
Keine Neuimplementierung, keine neuen Prüfannahmen.

Atlas1-BQ · Identität des integrierten Stands und technische Fortschreibung · GPT-6.3 Astra · hoch · Gestapelte PRs, gemeinsame Dateien und automatische Pflichtläufe hängen zusammen.
Profile operate-as-atlas, orchestrate-agent-work, bq-codex, bq-architecture, bq-specification und bq-test zur Eigenkontrolle.

Argus · Belegkette, vollständige Differenz und Zielzweig lesend gegenprüfen · GPT-6.3 Astra · mittel · Verwechslung von Belegcommit und App-Quelle verhindern.
Profile review-agent-argus und bq-argus. Getrennte Instanz, keine unabhängige A09-Abnahme.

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

Prüfe zuerst #508 und #509, Quell- und Zielzweig, Basis, bestehende
Workflowauslöser und Läufe. Der erwartete gemeinsame Quellzweig heißt
feat/bq-417-p03-eltern-r01
Erwarteter Ausgangscommit 31b3eb3746fe66d53ff6cd94136fe8f7022e0051
Beide PRs nutzen denselben Quellzweig. Weise die Wirkung für beide aus.

Falls der exakte Kandidat schon vorliegt, dessen Identität belegen und
ohne erneute Änderung zurückgeben. Bei abweichendem Stand, fremdem
Delta oder unklarer Freigabe vor Schreibzugriff an Atlas0-BQ melden.

Rekonstruiere den Kandidaten getrennt exakt nach der Aufbauanleitung.
Prüfe alle 49 Endkennungen und das vollständige Delta, einschließlich
gemeinsamer Tests und des ausschließlich genehmigten R62-App-Deltas.
Erwarteter App-Blob 16b6f475a85fa44e896638dd2fc6dba9ae73d670.
Kein zweiter Einbau von #506, #508 oder R62. Kein weiterer Produktumfang.

Nur bei ausdrücklich durch Peter freigegebener Fortschreibung dieses
Zweigs einschließlich dadurch ausgelöster regulärer GitHub-Prüfungen
den identischen Stand in einem Schritt auf dem bestehenden Zweig
festschreiben. Vorherigen Kopf sichern und unmittelbar davor vergleichen.
Kein Force-Push, kein Umhängen der PRs, kein neuer PR. Workflows unverändert
lassen. Keine manuellen Doppelläufe und keine private Gesamtsuite.

Lies die veröffentlichte Quelle zurück. Gib Atlas0-BQ in #473 Quellcommit,
vollständigen Vergleich, Manifestabgleich, Änderungsgrenzen, Rückweg und
vorhandene Laufverweise für Atlas-4-Test-BQ zurück. Fehlende oder
fehlgeschlagene Läufe ausdrücklich benennen und Erstbelege erhalten.
Die unabhängige A09-Entscheidung bleibt bei Atlas-4-Test-BQ.
```
