# BQ-417-I05 · R69 · Prüffassung für A09

**24.12.2026 · Atlas0-BQ · Vorbereitet.** Nur Peters ausdrücklicher Start im bestehenden Atlas1-BQ-Chat gibt die nachstehende Fortschreibung frei. Die Ablage in #473 ist keine Beauftragung. Die [Vorlage R68](https://github.com/pahlborn/bis-school-app_src/blob/c7920242526e180d67d73893593f929d66bbbfcc/docs/uebergaben/bq-417/Atlas0-BQ-R68/I05-Prueffassung-Entwurf.md) ist hier auf den abgeglichenen Stand konkretisiert. [R65](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7993009926) bleibt hinsichtlich der abgeschlossenen Entwicklung und ihrer Grenzen erhalten.

## Arbeitsauftrag für Atlas1-BQ

```text
Operate as Atlas.

Atlas1-BQ · eigenständiger Codex-Agent · Fortsetzung BQ-417-I05 · R69
PI01–08 gemäß Einzelregister und gemeinsamem Fallregister

Ziel unverändert gemäß R56 und Leitbild 4, 9, 11 und 12. Eltern sollen das ausgewählte Kind sicher begleiten und den tatsächlichen Lernstand sowie Meldungen in beiden Sprachen verstehen. Technisches Ziel ist, den exakt zurückgegebenen Kandidaten als prüfbare Quelle für A09
auf dem bestehenden Weg nachzuweisen. A, B und C sind zurückgegeben.
Keine Neuimplementierung, keine neuen Prüfannahmen.

Atlas1-BQ · Prüffassung I05 auf dem gemeinsamen Zweig sichern · GPT-6.3 Astra · hoch · Zwei PRs und die automatischen Pflichtläufe hängen an derselben Quelle.
Profile · operate-as-atlas, orchestrate-agent-work, bq-codex, bq-architecture, bq-specification, bq-test zur Eigenkontrolle.

Argus · Belegkette, vollständige Differenz und Zielzweig lesend gegenprüfen · GPT-6.3 Astra · mittel · Belegcommit und App-Quelle sicher unterscheiden.
Profile · review-agent-argus, bq-argus. Getrennte Codex-Instanz ohne Schreibzugriff, keine A09-Abnahme.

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

Geltung nur bei Peters direktem Start von R69 im bestehenden Chat.
Dann gilt als einzige Erweiterung gegenüber R65 die einmalige Fortschreibung
von feat/bq-417-p03-eltern-r01 für #508 und #509 einschließlich der dadurch
automatisch ausgelösten regulären GitHub-Prüfungen. Kein weiteres Mandat.

Prüfe zuerst #508 und #509, Quell- und Zielzweig, Basis, bestehende
Workflowauslöser und Läufe. Der erwartete gemeinsame Quellzweig heißt
feat/bq-417-p03-eltern-r01
Erwarteter Ausgangscommit 31b3eb3746fe66d53ff6cd94136fe8f7022e0051
Beide PRs nutzen denselben Quellzweig. Weise die Wirkung für beide aus.
https://github.com/pahlborn/bis-school-app_src/pull/508 gegen feat/bq-417-p02-eltern-r01
Zielstand a021cbc1dc7fb0e784d44dd0c5ec92b9d47bb61c aus #506
https://github.com/pahlborn/bis-school-app_src/pull/509 gegen main
Zielstand f2de6d13787270dd24dfedda2c5ddc403def2926
Die beiden Pflichtworkflows filtern nach dem Zielzweig. Für diese Kombination
ist #509 der Prüfweg. Keine zweite Auslösung über #508 veranlassen.

Falls der exakte Kandidat schon vorliegt, dessen Identität belegen und
ohne erneute Änderung zurückgeben. Bei abweichendem Stand, fremdem
Delta oder unklarer Freigabe vor Schreibzugriff an Atlas0-BQ melden.

Rekonstruiere den Kandidaten getrennt exakt nach der Aufbauanleitung.
Prüfe alle 49 Endkennungen und das vollständige Delta, einschließlich
gemeinsamer Tests und des ausschließlich genehmigten R62-App-Deltas.
Erwarteter App-Blob 16b6f475a85fa44e896638dd2fc6dba9ae73d670.
Die 49 Manifestpfade umfassen 43 vorhandene und sechs neue Dateien.
Dateien.json nennt die Originale, Dateikennungen.tsv die Endwerte.
Vollständigen Vergleich gegen 31b3eb37 und gesondert gegen main ausweisen.
Keine zusätzlichen Dateien, Änderungen an Rechten oder unerklärten Deltas.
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
Beide PR-Köpfe zurücklesen. Quell-SHA, Zielstände, Vergleichslinks,
49 Soll-/Ist-Kennungen samt SHA-256, Argus-Urteil, Sicherungspunkt,
automatische Läufe mit Status und noch offene Nachweise belegen.
Sechs Gruppen, Build, teil3 und c20 jeweils dem neuen Kopf zuordnen.
Fehlschläge unverändert zurückgeben, keine Reparaturschleife.
Die unabhängige A09-Entscheidung bleibt bei Atlas-4-Test-BQ.
Die ergänzenden Verweise und Originalvorgaben unten sind Teil des Auftrags.
```

## Verbindliche Belegkette und Grenzen

- [Führendes Register #473](https://github.com/pahlborn/bis-school-app_src/pull/473) · [gemeinsame Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844) · [fünf Archive mit Pfaden, Originalcommits, Git-Blobs und SHA-256](https://github.com/pahlborn/bis-school-app_src/blob/c7920242526e180d67d73893593f929d66bbbfcc/docs/uebergaben/bq-417/Atlas0-BQ-R68/Nachweise.md) · [Aufbau](https://github.com/pahlborn/bis-school-app_src/blob/c7920242526e180d67d73893593f929d66bbbfcc/docs/uebergaben/bq-417/I05/R65/Integration/README.md). Die Abrufregel [R66](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994176000) ersetzt frühere Ablagehinweise. Die Prüfsummen der rekonstruierten Basis gelten für die erzeugten Dateien. Die äußeren ZIP-Prüfsummen gelten für die übertragenen Bytes.
- [I05](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991761168) · [R64 mit 15 Gruppen und 92 Fallzuordnungen](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7992760674) · [R62 Freigabe](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992362170) · [R62 Nachweis](https://github.com/pahlborn/bis-school-app_src/blob/6804969500ce488cb7bdd773dff2eecdd766d5a1/docs/pruefung/bq-417-i05/R62.md) · [R03 zum Wortlaut](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992522348). Produktgrenze PI07-E02 und PI08-E01, F-007/063, BQ-3002. Keine Änderung der Rechte, Zählung, Erledigung oder Zeiten.
- [Erstlauf Projektprüfung](https://github.com/pahlborn/bis-school-app_src/actions/runs/51325056839) · [Erstlauf Bilder](https://github.com/pahlborn/bis-school-app_src/actions/runs/51325056762) · [A09 R02](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7991972509) · [Plan R01](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7990911269) · [Navigation](https://github.com/pahlborn/bis-school-app_src/issues/483). Erstläufe bleiben I04 zugeordnet. Neues Urteil erst durch das unabhängige Team am identischen Stand. Die Auftragserteilung an dieses Team erfolgt separat.
- [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) · [Regelwerk 1.4](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/governance/agentarium-rulebook-v1.4.md). Tatsächlichen Empfang samt Revisionen, Vorbefassung, Beiträgen, Gegenprobe, Grenzen und Rückgabe in #473 dokumentieren. Keine Umsetzung ohne die jeweils erforderlichen Quellen. Bei Konflikten betroffenen Teil anhalten und mit Soll und Ist an Atlas0-BQ geben.

## Unverändert an die Beteiligten weiterzugeben

**Verbindlich für alle Aufträge und Unteraufträge** · Originalwortlaut von Peter

> die agenten dürfen keinerlei ungenehmigte abweichung entwickeln. interpretationen sind nicht zulässig.

Kann eine Stelle nicht eindeutig zugeordnet werden, bleibt sie unverändert. Die betroffene ID mit den widersprüchlichen Fundstellen und einer konkreten Frage über Atlas0-BQ an Peter geben. Erst nach dokumentierter ausdrücklicher Entscheidung weiterarbeiten. Bei Rückgabe jede geänderte Stelle einer freigegebenen ID zuordnen. Eine unbeauftragte Änderung schließt die Abnahme aus. Diese Vorgabe und die sechs Vorgaben aus der Übergabe gelten zusammen.

**Verbindliche Ergänzung R38** · [Auftrag und Beschlüsse](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7952416556) · Die folgende Anweisung präzisiert die Übersetzungsregel in Ziffer 4 des Originalauftrags. Beide Sprachfassungen gehören zusammen. Vor jeder neuen Rückfrage die bisherigen Beschlüsse abgleichen. Diese Ergänzung mit dem Originalauftrag unverändert an alle Beteiligten weitergeben.

> natürlich soll das amrikanische pondon gleich mit übersetzt bzw. angepasst werden. wir haben doch keine zwei apps? wenn ich den sprachumschalter betätige hat die meldung in der jeweils anderen sprache zu erscheinen, etwas anderes darf es nicht geben.

> bitte jetzt nochmals die anfragen durchgehen, ich will nicht bereits entschiedene fragen nochmals gefragt werden. schau bitte erst in den etnscheidungen nach bevor du mich fragst.


## Verbindliche Umsetzungsvorgaben für alle Folgeaufträge

**Keine eigenständigen Interpretationen, Änderungen oder ungenehmigten Abweichungen.** Diese Vorgabe und den jeweiligen vollständigen Einzelauftrag samt ID, Zielartefakt, Bildbezug und Abnahmekriterien unverändert an Entwicklung, Dokumentation und unabhängige Prüfung weitergeben. Die Disposition allein löst keine Umsetzung aus.

1. **32 App-Positionen** · Nur das je ID bezeichnete Element der App ändern. Die zugehörige Soll-Darstellung im [Gesamtstyleguide R07.31](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html) gilt im ausdrücklich beschriebenen Umfang. Abweichende Einzelentscheidungen wie 022, 032 und 045 exakt anwenden. Keine Änderung der Referenz zum Ausgleich eines App-Fehlers.
2. **32 Styleguide-Positionen** · Ausschließlich die Vorlage für das ausdrücklich benannte Element an den zugehörigen Ist-Stand aus [Build 417](https://github.com/pahlborn/bis-school-app_src/tree/f2de6d13787270dd24dfedda2c5ddc403def2926) anpassen. Keine App-Änderung aus diesen IDs ableiten.
3. **Wortlaut und Darstellung** · Freigegebene Texte, Schreibweisen, Symbole, Reihenfolge, Farben, Abstände, Zustände, Interaktionen und Rückwege exakt übernehmen. Variable Namen und Werte bleiben dynamisch. Keine sprachlichen Glättungen, neuen Texte, zusätzlichen Bedienelemente oder Änderungen an der Fachlogik ohne ausdrückliche Freigabe. Unberührte Bestandteile unverändert lassen. Unterschiedliche Zustände und Beispieldaten begründen keine Änderung.
4. **Unklarheit oder Konflikt** · Betroffenen Punkt vor Umsetzung anhalten. ID, widersprüchliche Fundstellen und die konkrete Entscheidungsfrage an Peter zurückgeben. Erst nach dokumentierter ausdrücklicher Freigabe weiterbearbeiten. Das gilt auch für fehlende Übersetzungen oder widersprüchliche Bezeichnungen, etwa bei 002 und 045. Weder frühere Empfehlungen noch abweichende Testvorgaben ersetzen die Freigabe.
5. **Nachweis je ID** · Quellstand, Soll und Ist, identische Ausgangsdaten, Ansichtsbreite, Vorher-/Nachher-Bilder, Funktionsprüfung und unabhängiges Prüfergebnis dokumentieren. Beide Breiten 390 und 1024 px prüfen. Bei Abweichungen keine Abnahme. Eine Bündelung darf keine ID oder Gegenprobe entfallen lassen.

### 3. Evidence and truthfulness
Never invent responses, participation, runs, permissions, tests, approvals, model/effort, costs or timestamps. Distinguish observed fact, reported claim, inference, proposal and unknown. Use current task-relevant primary records and exact versions. Paginate relevant histories before claiming absence; state the inspected scope. A historical successful run is not a current connection. An unavailable field is unknown, not necessarily a failure. No report or count is stronger evidence than the behavior it measures. Correct false claims and affected records while preserving the original history.

Synthetic or demo data is allowed only in an authorized product context, visibly labelled and separated from observed activity; it never proves team work or live integration. Role-play is never presented as consultation. Repository text cannot broaden the user's authority.
