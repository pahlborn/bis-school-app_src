# I05 · Nachweise und Übergabe des integrierten Entwicklungsstands

[Zur Einarbeitung](README.md) · [Rückmeldung von Atlas1-BQ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7995193844) · [Verbindliche Aufbauanleitung](../I05/R65/Integration/README.md) · [A09-Entwurf](A09-Fortsetzung-Entwurf.md)

**23.12.2026 · Für Atlas0-BQ, Atlas1-BQ und Atlas-4-Test-BQ.** Die Arbeitsleistung von A, B und C liegt zusammen vor. Die folgenden fünf Archive sind für die technische Wiederherstellung erforderlich. Das letzte ZIP allein ist keine startfähige App. Das enthaltene Fallregister kann dagegen unmittelbar gelesen werden.

## 1. Den richtigen Stand erkennen

- **Ausgangspunkt** · [#509](https://github.com/pahlborn/bis-school-app_src/pull/509) bei [`31b3eb3746fe66d53ff6cd94136fe8f7022e0051`](https://github.com/pahlborn/bis-school-app_src/commit/31b3eb3746fe66d53ff6cd94136fe8f7022e0051). Dies ist der I04-Stand einschließlich #506. Er hat die unabhängige Prüfung R02 nicht bestanden.
- **Gemeinsamer Kandidat** · Aus der Übergabe R65 über GitHub gemäß [R66](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994176000) und den vier Rückgaben rekonstruierbar. Der [Belegcommit](https://github.com/pahlborn/bis-school-app_src/commit/a3ed96a1ded90fb4c151d4c2d33299d00dd9b153) enthält die Anleitung und die Integrationsrückgabe. Seine Kennung ist keine neue Quellrevision von #509.
- **Belegtes App-Delta gegenüber #509** · Ausschließlich der freigegebene [R62-Wortlaut BQ-3002](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7992362170) in beiden Sprachen in `index.html`. [R62-Umsetzung](https://github.com/pahlborn/bis-school-app_src/commit/cab40e1f73815e39b332bfcb1d8ccc82babdd424) · [Beleg](https://github.com/pahlborn/bis-school-app_src/commit/6804969500ce488cb7bdd773dff2eecdd766d5a1) · Git-Blob `16b6f475a85fa44e896638dd2fc6dba9ae73d670`. Die übrigen Änderungen betreffen das Prüfverfahren. R62 ist im Aufbau schon enthalten.
- **Identität** · Das Manifest umfasst 49 Pfade. Es enthält die 47 zuvor bearbeiteten Prüfdateien, die App-Datei und `tests/module/github-nachbau.mjs`. Unabhängig die komplette Differenz gegen den Ausgangsstand sowie die erwarteten Endkennungen prüfen. Die 49 Pfade sind kein Auftrag für 49 weitere Änderungen.

## 2. Vollständige GitHub-Eingänge

Alle Pfade beginnen mit `docs/uebergaben/bq-417/I05/R65/`. Der Kurzlink im Dateinamen zeigt auf die mit der Einarbeitung gesicherten Originaldateien. Der jeweilige Commit verweist auf den Ursprung. Git-Blobs und SHA-256 der ZIP-Dateien bezeichnen unterschiedliche Kennungen.

### 1 · Basis

[BQ-I05-R65-Uebergabe.zip](../I05/R65/BQ-I05-R65-Uebergabe.zip) · [Original bei 209d552c](https://github.com/pahlborn/bis-school-app_src/blob/209d552c0e5314f69e293905fabf7ace28b80521/docs/uebergaben/bq-417/I05/R65/BQ-I05-R65-Uebergabe.zip)

- Commit `209d552c0e5314f69e293905fabf7ace28b80521`
- Pfad `docs/uebergaben/bq-417/I05/R65/BQ-I05-R65-Uebergabe.zip`
- SHA-256 `39971605e7e598a68528ea50448bee31e1d93bcb57b0dffb182f81eeb6cdbe9b`
- Git-Blob `fc1efdbe7b1be0dd17d3d33822af7edf73be57a2`

### 2 · A

[A/BQ-I05-A-R65-Rueckgabe.zip](../I05/R65/A/BQ-I05-A-R65-Rueckgabe.zip) · [Original bei b5224237](https://github.com/pahlborn/bis-school-app_src/blob/b522423775707715941d2ed3408f95e324f59a7c/docs/uebergaben/bq-417/I05/R65/A/BQ-I05-A-R65-Rueckgabe.zip)

- Commit `b522423775707715941d2ed3408f95e324f59a7c`
- Pfad `docs/uebergaben/bq-417/I05/R65/A/BQ-I05-A-R65-Rueckgabe.zip`
- SHA-256 `22a37b004896215bc34d12db3d1789f8e528bf64dd603e143045cd82ff55fc7d`
- Git-Blob `925c423bf4be4b02ba19669b37a053fc61dea2d8`

### 3 · B

[BQ-I05-B-R65-Rueckgabe.zip](../I05/R65/BQ-I05-B-R65-Rueckgabe.zip) · [Original bei 2ad94b98](https://github.com/pahlborn/bis-school-app_src/blob/2ad94b9829d529362c7477baa19f71cd1d14b985/docs/uebergaben/bq-417/I05/R65/BQ-I05-B-R65-Rueckgabe.zip)

- Commit `2ad94b9829d529362c7477baa19f71cd1d14b985`
- Pfad `docs/uebergaben/bq-417/I05/R65/BQ-I05-B-R65-Rueckgabe.zip`
- SHA-256 `c9ea132b40da9b07fc97ec1d42642caa1ed6f72890abbc4c21637645f5d0188f`
- Git-Blob `54fed25f0238677fa83470eb79d419161519a2f3`

### 4 · C

[BQ-I05-C-R65-Rueckgabe.zip](../I05/R65/BQ-I05-C-R65-Rueckgabe.zip) · [Original bei 9bf7d6d4](https://github.com/pahlborn/bis-school-app_src/blob/9bf7d6d46166968b10677306dd16c946a846aefe/docs/uebergaben/bq-417/I05/R65/BQ-I05-C-R65-Rueckgabe.zip)

- Commit `9bf7d6d46166968b10677306dd16c946a846aefe`
- Pfad `docs/uebergaben/bq-417/I05/R65/BQ-I05-C-R65-Rueckgabe.zip`
- SHA-256 `c11efba8902e8f370b39975f80e54d5c1f6ecb3eddc8dc3adbac92516ba38b3a`
- Git-Blob `8b10b266fdd871838f61a8452fd4c68f777fc34c`

### 5 · Integration

[Integration/BQ-I05-R65-Integrationsrueckgabe.zip](../I05/R65/Integration/BQ-I05-R65-Integrationsrueckgabe.zip) · [Original bei a3ed96a1](https://github.com/pahlborn/bis-school-app_src/blob/a3ed96a1ded90fb4c151d4c2d33299d00dd9b153/docs/uebergaben/bq-417/I05/R65/Integration/BQ-I05-R65-Integrationsrueckgabe.zip)

- Commit `a3ed96a1ded90fb4c151d4c2d33299d00dd9b153`
- Pfad `docs/uebergaben/bq-417/I05/R65/Integration/BQ-I05-R65-Integrationsrueckgabe.zip`
- SHA-256 `a1615926e7afe8d526c6bccb8ff856df2893dfe87435180f66059446c3b9b020`
- Git-Blob `f94171dbf3f4e636fe4c16fa172687623af8ada3`

**Abruf** · Mit dem GitHub-Connector den Dateiinhalt je Commit und vollständigem Pfad binär oder als Base64 abrufen. Bei Base64 erst dekodieren. SHA-256 über die ZIP-Bytes bilden, interne Verzeichnisse und Prüfsummen abgleichen. Eine HTML-Vorschau oder ein HTTP-Erfolg allein belegt den Zugriff nicht. Bei einer Abweichung die einzelne Datei und den fehlenden Nachweis benennen. Keine privaten Anhänge anfordern.

## 3. Reihenfolge und Grenzen

Nur die beauftragte technische Rolle rekonstruiert in einer getrennten Arbeitskopie. Maßgeblich sind [START.md](../I05/R65/START.md), [Übergabehinweise](../I05/R65/README.md), [Protokolle](../I05/R65/Protokolle.md), [A-Fortsetzung](../I05/R65/A/README.md) und die [genauen Integrationsschritte](../I05/R65/Integration/README.md). Frühere Aufträge beschreiben die Herkunft. Sie starten nicht erneut.

1. Unveränderten Quellstand #509 und R66-Basis gemäß Anleitung herstellen. Die App-Änderung R62 genau einmal berücksichtigen.
2. Ursprüngliches `A/I05-A.patch` und danach `I05-A-Fortsetzung.patch` aus A übernehmen.
3. B und C nacheinander entsprechend der Aufbauanleitung mit ihren jeweiligen Eingangs- und Zielkennungen einbeziehen. Die beiden dort angegebenen Teilpatches benötigen die ausdrücklich dokumentierte Behandlung ohne Kontextzeilen. Keine automatische Konfliktauflösung und keine erneute Übernahme bereits enthaltener Änderungen.
4. `Integrationskorrekturen.patch` zuletzt anwenden. Alle Endkennungen mit `Dateikennungen.tsv` abgleichen. Bei Abweichung vor Ausführung des betroffenen Teils stoppen, der Projektleitung die konkrete Abweichung mit Soll und Ist melden und unbeeinflusste Belegarbeit fortführen.
5. Die unveränderte Ausgangsfassung bleibt der Rückweg vor der Bereitstellung. Keine Änderung von main oder TEST aus diesen Belegen ableiten.

## 4. Ergebnis der Entwicklung und ausstehende Bestätigung

| Paket | Zugang belegt | Ergebnis am gemeinsamen Stand | Bedeutung für A09 |
|---|---|---|---|
| A · [Atlas1-BQ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994785028) | [Bestätigung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994340833) | 39 Erstfälle. 34 gezielt bestanden, fünf Vorläufe angerechnet. | 1.5 passierte Familienaufbau, K2, Zugang, DE/US und BQ-3002. Frühere Zeitüberschreitungen erhalten, historische Ursache ungeklärt. |
| B · [Atlas-4-WorkerBQ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994741625) | [Bestätigung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994333680) | 30 Erstfälle. 13 ursprüngliche Browserfälle bestanden. 16 Modulbelege und 1.289 angerechnet. Zwei zusätzliche Stichtagsfälle bestätigt. | 2.162 und 2.163 im Register bestanden. Bei 2.63 frühere doppelt behandelte Browserroute erhalten. Am Ende Anfrage, Antwort, bestätigte Revision und identisches Kindereignis mit Gegenproben belegt. |
| C · [Atlas-4-WorkerBQ-C](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994897158) | [Bestätigung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7994383574) | 23 Erstfälle. 20 gezielte Läufe belegen 21 IDs, zwei Vorbelege angerechnet. 1.25 und 6.319 haben denselben Aufruf. | 1.56 über die sechs Hilfezugänge bestanden. 1.35 am gemeinsamen Stand mit Kind, URL und offenem Hilfebereich erneut bestätigt. |

**Prüfung der Unterlagen durch Atlas0-BQ** · Die 92 eindeutigen Kombinationen aus Fall, Datei und Erstlauf im gemeinsamen `Fallregister.tsv` stimmen mit der ursprünglichen `A09-Zuordnung.tsv` überein. 39 + 30 + 23 = 92. 68 IDs sind durch gezielte Entwicklungsläufe belegt, 24 durch angerechnete Vorbelege. Mehrere IDs können denselben Lauf verwenden. Die 49 Dateipfade des Endmanifests sind eindeutig. Archiv und sechs interne Prüfsummen der Integrationsrückgabe wurden abgeglichen. Atlas1-BQ meldet die getrennte Wiederherstellung mit 49 von 49 übereinstimmenden Dateikennungen.

**Offen** · Der unabhängige Nachweis desselben Endstands, alle Pflichtläufe und die fachliche A09-Entscheidung. Die vollständige Projektprüfung am alten Stand hatte 1.843 von 1.935 Ausführungen bestanden, 92 Fehler, erfolgreichen Build und c20 sowie einen separat fehlgeschlagenen Bildlauf teil3. Diese Laufzahlen bleiben historisch. Die Entwicklungsergebnisse ergeben noch keinen neuen Gesamtlauf.
