# Technische Abnahme und Testveröffentlichung · 0.165.1-beta

Alle 28 beauftragten UI-Punkte sowie K01–K03 sind umgesetzt und technisch unabhängig geprüft. PR [#385](https://github.com/pahlborn/bis-school-app_src/pull/385) ist gemergt. **0.165.1-beta** wurde am **04.12.2026** auf https://big-quest-test.github.io/ veröffentlicht. Produktion bleibt unberührt. Peters manueller Test und eine echte ältere Sicherung bleiben vor der Freigabe für die Kinder offen.

## Quellstände und Sicherung

| Gegenstand | Stand |
|---|---|
| Freigegebene Vorlage | `4e4996d73fa3da544a77ce160732b78ffe80bc8d`, Auswahl Peter (02.12.) |
| Geprüfter PR-Kopf | `7c5b26efa833a19f1479b34a6f5cbdb99c8a3080` |
| Veröffentlichter Quellstand auf main | `fa488abe3ffe6b150f37c2550b5442649364dee3` |
| Identischer vollständiger Git-Quellbaum beider Stände | `f75e2062f36f63fd4b4f2faf67fa13c244150a94` |
| Sicherungszweig vor Veröffentlichung, nach Push zurückgelesen | `sicherung/stand-test-0.165.1` auf `fa488ab` |
| Auslieferungs-Commit | `big-quest-test/big-quest-test.github.io@63adc6676a50b039a1e07b7744ac4f70ed1c2f95` |
| Öffentlicher Versionsstempel | `0.165.1-beta`, `fa488ab`, kein Entwurf |

## Funktion, Quellprüfung und Bildvergleich

Die vollständige [CI 47330251440](https://github.com/pahlborn/bis-school-app_src/actions/runs/47330251440) bestand auf dem geprüften Kopf **1.426/1.426 Tests**, ohne Fehler, Skip, Todo oder Abbruch. Alle sieben tatsächlichen Jobprotokolle und die sechs abschließenden Testzusammenfassungen wurden unabhängig abgeglichen. Der ganze Quellbaum des veröffentlichten Merge-Commits ist bytegleich mit diesem geprüften Git-Baum; dies ist keine Behauptung eines zusätzlich manuell ausgeführten vollständigen Testlaufs auf dem Merge-Hash.

Der erneute Gesamtabgleich umfasst alle 16 Vorlagengegenstücke und zusätzliche Appseiten/Dialoge: 75 Fälle in vier Konfigurationen (390/1280, hell/dunkel), 1.212 tatsächliche Zustands-/Konfigurationseinträge und 3.118 originale Bildschirmaufnahmen. Endergebnis der beauftragten technischen Prüfung: **300 PASS_WITH_LIMITS**. Die Herkunft bleibt ausdrücklich getrennt:

| Tatsächlicher Prüfstand | Fälle | Zustände | Originalbilder |
|---|---:|---:|---:|
| `7c5b26e`, abschließend neu ausgeführt und angesehen | 12 | 44 | 146 |
| `a119381`, mit geprüftem Nachweis unverändert gültig | 16 | 96 | 428 |
| `8343a85`, mit geprüftem Nachweis unverändert gültig | 44 | 272 | 430 |
| `f41f3be`, mit geprüftem Nachweis unverändert gültig | 228 | 800 | 2.114 |

Dies ist kein 300-Fälle-Wiederholungslauf auf dem letzten Commit. Argus prüfte die genaue Änderung, die tatsächlichen Zustands-/Bild-/Quellbindungen, sämtliche 602 geordneten Deklarationsvorkommen, die unveränderten 546 gewöhnlichen Funktionsprüfungen und die tatsächlichen CI-Protokolle. Sentinel verantwortet Ausführung und Nachweis. Nova prüfte die jeweiligen Originalbilder gegen die echte Vorlage. Alte FAIL/OPEN wurden nicht durch Gleichheitsbehauptungen zu PASS erklärt. [17 tatsächliche Rollenberichte im Wortlaut](https://github.com/pahlborn/agentarium/blob/9292c942837b47f7cb55acbd19849ad11717e64e/handoffs/bq-ui-final-review-20261204/independent-reports.md) und [16 originale Bildpaare mit Herkunft](https://github.com/pahlborn/agentarium/blob/9292c942837b47f7cb55acbd19849ad11717e64e/handoffs/bq-ui-final-review-20261204/photo-manifest.json); die Bildpaare stehen nebeneinander im PR.

Die abschließend gefundene blaue Kennzeichnung „von Ihnen gewählt“ wurde nicht durch einen früheren PASS entschuldigt. Eine einzige bestehende Variantenangabe wählt nun das vorhandene Grün. Die alten Aussagen bleiben historisch; alle zwölf betroffenen Fälle wurden neu ausgeführt und visuell geprüft. Echter Gegenbeweis: dieselbe neue Farbprüfung scheitert am tatsächlichen alten Quellstand.

## Tatsächlicher Claude-Vergleich

[Erster tatsächlicher Lauf](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7411349649): alle acht Metadaten und 32 Originalbilder geöffnet, 15 Paare als stimmig beurteilt; Bildpaar 08 zunächst wegen eines vermeintlichen Hell-/Dunkel-Widerspruchs blockiert. Die echte zurückgegebene PNG-Nutzlast, Prüfsummen, Pixelwerte und Novas eigene Sichtung bestätigen beide Bilder dunkel. Keine Bild-, App- oder Kriterienänderung.

Die [gezielte tatsächliche Nachprüfung nur dieses Paars](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7411510628) nahm den früheren Befund ausdrücklich zurück und bestätigt **„geprüft, in Ordnung“** für die bisherigen 15 Paare plus Paar 08 auf genau `7c5b26e`. Originale Blockierung und Korrektur bleiben dokumentiert. Die tatsächlichen Werkzeugprotokolle belegen alle Eingaben und bytegleichen PNG-Nutzlasten; Claude führte keine Quell-, CI- oder Hardwareprüfung aus. Persönlicher Umfang: 32 Originale im ersten Lauf und zwei unveränderte Originale bei der Nachprüfung, nicht alle 3.118 Bilder. Gemeldete tatsächliche Kosten beider externen Läufe zusammen: USD 0,5903595; native Agentenkosten unbekannt.

## Öffentliche Veröffentlichung geprüft

Die unveränderten Originalwerkzeuge `testinstanz.mjs` und `testinstanz-veroeffentlichen.mjs` wurden auf sauberem main-Quellstand verwendet. **18/18 Bauprüfungen** bestanden. [Pages 47335199981](https://github.com/big-quest-test/big-quest-test.github.io/actions/runs/47335199981) und [Versionsprüfung 47335201788](https://github.com/big-quest-test/big-quest-test.github.io/actions/runs/47335201788) erfolgreich. `--live-pruefen`: **gleich**.

Alle fünf öffentlichen Dateien wurden tatsächlich über HTTPS geladen und sind bytegleich mit dem Build. Diese unveränderten öffentlichen Bytes wurden in sechs frischen anonymen Browserkontexten dargestellt (390/768/1280, hell/dunkel), ohne Seitenfehler oder horizontalen Überlauf. Keine Anmeldung oder Schreibvorgänge beim Datenanbieter. Alle 24 eingebetteten Kalenderillustrationen decodieren mit 512×512 Pixeln. Im Auslieferungs-Repository änderte sich nur `index.html`; alle 14 übrigen Dateien außerhalb der fünf Auslieferungsdateien blieben bytegleich. [Maschinenlesbarer Veröffentlichungsnachweis](veroeffentlichung.json).

## Grenzen und offen

- Kein physischer Safari-/iPad-/Drucktest und kein Test mit einer echten älteren Sicherung behauptet. Peters Test bleibt offen.
- Der geprüfte blasse 155-Aufgabentyp im aus dunklem Modus erzeugten PDF ist für genau diesen Fall gegenüber dem echten bisherigen Stand `0aa8c05` vollständig bytegleich. Als bestehender Lesbarkeitsbefund im Backlog erfasst; andere Schrift-/Tabellenbesonderheiten und physischer Ausdruck nicht geklärt.
- UI-017 erlaubt ausdrücklich die bestehende Textvorschau; der Demo-Quest-Auswahlschalter ist keine neue Bearbeitungsfunktion dieses Auftrags. Kataloglücken M/E-Outline und M-Fortschritt binden vorhandene Tokens, keine zweite Palette. Geschützte Styleguide-Dateien unverändert.
- Paket 4/5/A17 und neue Lern-/Belohnungs-/Speicherregeln bleiben außerhalb. Die separate Langfassung des Adventskalenders (PR #347) wurde nicht vorgezogen; der veröffentlichte bisherige Geschichtenstand bleibt erhalten.
