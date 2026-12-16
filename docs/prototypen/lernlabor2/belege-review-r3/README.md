# Unabhängige R3-Nachprüfungen · Originalbelege

Alle vier tatsächlichen nativen Codex-Fachrollen prüften den eingefrorenen ROOT `61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9`, HTML3393554Byte/SHA256 `214904b0f3f389a762f468db8df24a5635c5ccfdc257841219c856b4eef0a71b`. Die Originalberichte und kleinen eigenen Rohbelege sind unverändert in das Produkt-Repo übernommen. Spätere Sprachkorrekturen sind ein getrennt zu prüfender Textdelta, keine Umdatierung dieser Ergebnisse.

| Tatsächliche Rolle | Vollständiger Originalbericht | Eigene Grenze / PR-Rückgabe |
|---|---|---|
| Nova19 | [Bericht](nova19/nova-r3-review.md), [Beobachtungen](nova19/observations.json), [Bildmanifest](nova19/screenshots.json) | PASS für Gestaltungsdeltas;19 eigene Bilder wirklich gesehen. [Unveränderte Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787925366). |
| LEXA20 | [Bericht](lexa20/LEXA-LL2-TEXT-R3-61bb39d-report.md), [Befunde](lexa20/findings.json), [Bild-/Ansichtsumfang](lexa20/visible-review.json) | PASS mit zwei MINOR;128 geänderte Textblätter gelesen,12 Einträge/20 Instanzen erfasst,13 Bilder tatsächlich gesehen. Keine erneute674-Hinweisredaktion. [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787986918). |
| Sentinel21 | [Bericht](sentinel21/QA_REPORT_R3.md), [Manifest](sentinel21/evidence-manifest.json) | Fokussiertes PASS;14 Browserdeltafälle,5 Herleitungsfälle,15 Bindergegenfälle und wirksame Mutanten. Bytegleicher unabhängiger Build; keine erneute708/1376-Serie. [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787927991). |
| Argus22 | [Bericht](argus22/ARGUS-REVIEW-22.md), [UI-Rohbeleg](argus22/ui-audit.json), [statischer Abgleich](argus22/static-audit.json) | PASS_WITH_NOTES;F01/F02 am neuen Stand geschlossen,16 neue UI-Fälle+2 alte Gegenproben,6 Bilder tatsächlich gesehen. Übrige127 Arten qualifizierter Carry-over. [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787926616). |

[Byte-/Hashmanifest der übernommenen Dateien](copy-manifest.json). Relative Dateien im jeweiligen Rollenordner sind die dauerhaften Gegenstücke zu historischen `/tmp`-Pfaden der unveränderten Berichte. Originalmanifeste und abgebrochene/INVALID-Adapterbelege sind erhalten; nichts daraus wird zum bestandenen Produktlauf umbenannt. Die Originalberichte nennen genau, welche Bilder persönlich angesehen wurden; nicht jedes erzeugte Bild gilt als angesehen.

Bewusst nicht dauerhaft kopiert: die vollständige heruntergeladene zweite HTML-Kopie des QA-Laufs sowie reine stdout-Logs. Die primäre Labor-HTML bleibt eine Quelle; der QA-Bericht bindet den tatsächlich geprüften Downloadhash und die Skripthashes. Alle Ausnahmen stehen im Kopiermanifest. Keine originalen Code-/HTML-Abbilder als Prüfarchiv hinzugefügt.

Keine Gesamtfreigabe aus diesen Einzelurteilen. Reale Partnerhandlungen, Kinderverständnis/Lernwirkung, Safari/iPad/Screenreader sind ungeprüft; `file:` bleibt durch die Cloudpolicy blockiert. Das zugelassene echte Chromium-setContent-Verfahren ist kein erfolgreicher Dateiöffnungsnachweis.
