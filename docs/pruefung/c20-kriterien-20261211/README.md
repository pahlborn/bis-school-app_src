# C20 · gemeinsamer Kriterienbaustein · 0.166.4-beta

Kriterien in „Evaluation übernehmen“, Korrektur und Neu-Zuordnung verwenden den veröffentlichten Baustein `fieldset.bq-fieldset` samt Legend. Die normale Variante trägt zusätzlich `bq-card`. Die bisherige eigene Formatierung gilt für diese Kriterien nicht mehr. Die Darstellung anderer nativer Feldgruppen bleibt erhalten; Werte, Abläufe, Payload und Berechtigungen bleiben unverändert.

Basis ist main `56f5172`. Der genehmigte Originalcommit `c930b0dfd145fe31661d488263abcc03ef4279e2` ist unverändert als Vorfahr enthalten. Seine drei Styleguide-Dateien sind byteidentisch übernommen. Andere Styleguide-Dateien, `docs/styleguide/` und Datenmodule sind unverändert. Kein Merge nach main und keine Veröffentlichung. PR #419 bleibt für Claudes späteren Abschluss offen.

[App und Vorlage nebeneinander](bilder.md) · [Quellen und Bildhashes](bildauswahl.json) · [aktuelle vollständige CI](https://github.com/pahlborn/bis-school-app_src/pull/421/checks). Release-Hinweise EN/DE und Handbuchnotiz gehören zum Entwurf.

## Schutzprüfungen und tatsächliche Tests

Die gemeinsame Inverse akzeptiert nur den vollständigen alten oder den vollständigen originalen C20-Dreierstand. Mischstände, fremde Bytes und neue Pfade scheitern; anschließend wird jeder übrige geschützte Guide-Pfad gegen die bisherige Basis geprüft. Die ursprünglichen Index-, Sicherheits-, Daten- und Nachbarassertions bleiben nach exakter C20-Rückführung erhalten. Keine Prüfung wurde entfernt oder abgeschwächt.

|Prüfung|Tatsächlicher Beleg|
|---|---|
|Kriterien und bisherige Teil-1/2-Guards|7/7 bestanden, einschließlich dynamisch hinzugefügter Kriterien, altem falschem Fallback als Gegenprobe und unveränderter Kalender-/Geburtstags-/Story-Darstellung.|
|Version und vollständiger bisheriger UI-Erhalt|13/13 bestanden; ursprüngliche Fakten, Aktionen, Felder und Gegenproben bleiben erhalten.|
|Unabhängige Guardprüfung|26 gezielte Kontrollen über 520 geschützte Guide-Pfade: exakter alter/neuer Stand, Mischstände, Hunk-/Nachbar-/Viertdatei-/Neupfad- sowie Daten- und Sicherheitsmutationen.|
|Separater Teil-3-Guard|1/1 vollständiger betroffener Guard in #420 bestanden, mit positiven und negativen C20-Proben; siehe unten.|
|Gebautes Familien- und Testsystem|Die ersten vollständigen CI-Fälle scheiterten ausschließlich an alten Patchnummer-Erwartungen 2 statt 4. In `c681d10` wurden genau diese zwei Werte angepasst; alle übrigen Dateibytes bleiben gleich. Beide vollständigen Fälle bestehen danach gezielt 2/2.|
|Offizielle Bildmatrix|[Run 48862134815](https://github.com/pahlborn/bis-school-app_src/actions/runs/48862134815), Quelle `9eaf158`: 48 Paarreferenzen, 72 verschiedene native JPEG80-Dateien, alle 382 erfassten Eingabehashes gegen den Git-Stand sowie Bildhashes und Maße geprüft.|

Die vollständige CI und endgültige unabhängige Abnahme werden am abschließenden PR-Kopf separat im PR mit Lauf und Testzahl ausgewiesen. Frühere Teilprüfungen werden nicht als aktueller Gesamtlauf ausgegeben. Ein versehentlich zusätzlich gestarteter lokaler Volltest wurde beendet (Exit 143), nicht als bestanden gewertet und nicht wiederholt. Die Rohbelege und eigenen Rollenabschlüsse bleiben in den bestehenden Prüfdateien als historische Entwicklungsstände erhalten. Tatsächlicher technischer Autor und unabhängiger Prüfer sind getrennte Codex-Agenten; dies ist keine Claude-Abnahme.

## Vergleich Seite 9 Schritte 3/6/8 und Seite 5.5

|Stelle|Ergebnis und ausdrücklich erhaltene Abweichung|
|---|---|
|Gemeinsame Kriteriengruppe|App und ausgeführte Vorlage: Grid, Abstand 8 px, äußerer Abstand 0, Innenabstand 10 px; Legend Stärke 800 mit 2 px seitlichem Abstand. Der alte eigene Fallback wird durch Gegenprobe erkannt.|
|Seite 9 · Schritt 3|Die unveränderte Vorlage zeigt drei statische Kriterien, die synthetische App-Extraktion ein tatsächlich verarbeitetes Kriterium. Werte, Einstufungen und Quellenbelege werden für Bilder nicht verändert.|
|Seite 9 · Schritte 3/6/8|Die normale App-Variante behält ihre bestehende innere `bq-stack`-Struktur mit 12 px; die Vorlage hat direkte Felder im äußeren 8-px-Raster. Dies ist eine begrenzte Darstellungsabweichung, keine verbliebene alte Fieldset-Regel oder Behauptung vollständigen Pixelgleichstands.|
|Seite 9 · Schritte 6/8|Die Vorlage entfernt ihren früheren inneren Zurück-Knopf entsprechend dem bestehenden App-Ablauf. Der übergeordnete Rückweg „‹ Evaluations“ und die bestehenden Eingabe-/Korrekturschritte bleiben erhalten; keine neue Quelle für die Korrektur.|
|Seite 5.5|App behält zwei Originalkriterien, Guide-Demo eines. Die innere veröffentlichte Form-Grid-Rezeptur bleibt erhalten.|
|Seite 5.5 bei 820 px|Natürliche Fieldsetbreiten App 486 px und Guide 714 px ergeben Inhalte 464/692 px. Zwei Spalten benötigen nach unveränderter CSS-Regel 235 + 235 + 12 = 482 px; deshalb App eine und Guide zwei Spalten. Die bestehende App-Grenze von 560 px wird nicht für das Bild verändert.|

Die Matrix enthält 390/530/820 px, App DE/EN sowie Honig hell/dunkel. Die originale Vorlage bleibt deutsch. Im Repo stehen nur 32 sichtbare Original-Viewports (16 Paare); die vollständigen Bilder liegen im Actions-Artefakt. Kein universeller Pixelgleichstand und kein physischer Safari-/iPad-Nachweis.

## Teil-3-Anschluss und zurückgestellter Punkt

In #420 ergänzt `1eb7ea6` ausschließlich zwei identische Guide-Helper/Allowance-Dateien und den bestehenden Teil-3-Guard mit zusätzlichen Positiv-/Negativfällen. Die App, Version, Styleguide und `src/module/` bleiben dort unverändert. Auch alle bisherigen Index-/Berechtigungs-/Restore-/Sync-Negativassertions bleiben bestehen. Die getrennte [vollständige CI des Guard-Nachtrags](https://github.com/pahlborn/bis-school-app_src/actions/runs/48861690704) ist von der eigenen C20-CI zu unterscheiden. Eine spätere Integration beider App-Deltas muss ihre dann konkrete Index-Inversenreihenfolge und Version erneut prüfen; der reine Guide-Guard-Nachtrag ersetzt diese Integration nicht.

Der optionale Anzeigename eingeladener Eltern ist nach Peters ausdrücklicher Entscheidung [im Backlog](../../konzept/backlog.md) für später zurückgestellt. Es gibt keinen fingierten Termin und keine Namensanbindung. Teil 4 wird nicht vorgezogen; Merge und Veröffentlichung sind nicht freigegeben.
