# BQ:456:D-06:R02 · Prüfstand und Arbeitsregister

18.12.2026 · Atlas1-BQ → Atlas-4-Test-BQ für G02/A02 und direkt an Atlas0-BQ. **Entwicklungsgegenprobe, Abnahme ausstehend.** PI 07 Orientierung und Hilfe › BQ-PI07-E01 Navigation › D-06 › D06-01–05. Eltern sollen das betroffene Ziel erkennen, die zugehörige Hilfe erreichen und selbst über eine begonnene Eingabe entscheiden. Ziel unverändert.

[Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850049067) · [A01 mit Reproduktionen](https://github.com/pahlborn/bis-school-app_src/pull/493#issuecomment-7850044866) · [Ergänzung](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850612016) · [Eingang](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850691393) · [G01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850835338) · [Nachprüfung](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850543232)

## Prüfstand und Rückweg

- Separater Zweig `atlas1-bq/d06-meldungen-r02` ab #493 `f472468c36d8c74da803605ded60cfc5d11d6b3c` (R01, SHA-256 HTML `31df56faf593d2d4440c3b7846f8271f8cf7633cf229a16043e94641b37eca0c`). Ohne Übernahme bleibt dieser Stand verfügbar. Keine Migration und keine Änderung an #492, #493, #494, main oder TEST.
- Erste Tests aa917d1, erste Integration 461319a, Korrektur c6b01f8, letzte Produktänderung `74337918ef0e4b14f5f2757613c6827258539360`. SHA-256 HTML `a555cea465220eb0dd64adb93c274d827c9b95ad4998f05e61550b3b92f5c7fc`. Testpflege und Styleguide f9136d0, isolierte Trennprobe 9431d8e. Danach ausschließlich Nachweise. Exakte Übergabe-SHA in #456. Die ältere README eine Ebene höher beschreibt R01.
- Bei Eingang main 793b95c5, TEST 1adb86cd, 0.166.12 Beta Build 414, SHA-256 HTML `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35`. Reproduziert auf den Quellständen, kein Eingriff in Auslieferung, Bewertungslogik, Lernereignisse, Kinderansichten, Freigaben oder Synchronisationsprotokoll. Pisolala, V01, D-U01 N01 und Z01 getrennt.

## Prüfmatrix

[Vorher 14/14 rot](atlas/pre14b.log) · [Nachher 14/14 grün plus 3 Schutzprüfungen](atlas/finald2.log) · [132 weitere Funktionsprüfungen](atlas/oldprobe3.log) · [Rohdaten einschließlich Erstläufen und Skripten](Rohdaten.zip). Vorher und nachher dieselbe Datei `tests/module/d06-r02.test.mjs`, SHA-256 `53f60347f4b2d2c44e964c3c2fd16a095feeacaee63bde25e1d8175d04f36afc`. Das Ausgangsverzeichnis enthielt nur diese zusätzliche Testdatei. Deutsch und US-Englisch, synthetische Familien, feste Ereignisse, gleicher Zeitbezug.

| A01 | Auswirkung und Änderung | Beobachtung und Gegenbeleg |
|---|---|---|
| 01 · P1 | Nach Wiederfreigabe löschte die Hilfe den Titel. Die Verlassensprüfung erfasst auch Hilfe, Menü, Verlauf, Eingabe, Vorschau und laufende Auswertung. Bei Abbruch bleibt der Fokus erhalten, es gibt keine falsche Erfolgsmeldung. Bei Wegfall der Zuordnung verschwindet das Formular auch ohne explizites kind. | [Codex](codex/Bericht.md) 16/44 → 44/44 isoliert, [gemeinsam 46/46](atlas/codexJoint.log). [Sentinel](sentinel/Vorher.md) 38/78 → [78/78](atlas/qa3.jsonl). [Zusatz](codex/Legacy.md) 4/8 → [8/8](atlas/zugriff3.jsonl), mit und ohne kind. |
| 02 · P1 | Das zweite Fragezeichen in einem Wert verschluckte nachfolgende Parameter. Die Route trennt Pfad und Parameter einmal. Ungültige, mehrfache, leere und unbekannte Ziele wechseln nicht still das Profil. | [Argus](argus/S03.md) 40/40 Zielprüfungen einschließlich gültigem Ziel nach x=? und freiwilliger Auswahl. |
| 03 · P2 | Ein Verwaltungsschlüssel genügte. Jetzt zählen aktuelle fachliche Belege des gewählten Kindes, auch eine falsche Antwort. Die Ersteinrichtung bleibt verfügbar. Ein alter Name allein ist kein Lernstand. | [Befund](argus/Vorbefund.md) · [S01](argus/S01.md) · [S02](argus/S02.md) · [S03](argus/S03.md). D25, T05 und reguläre Registrierung getrennt. 188/188 gewertet einschließlich A01-02, 40 Beobachtungen ohne eigenes Soll. [172 Fälle](argus/S03.jsonl) · [56 Trennfälle](argus/S03T02.jsonl). |
| 04 · P2 | Bei Tastaturbedienung lag die Kontur teils über dem oberen Rand. Die App richtet nach dem Fokussieren die vorhandene Zielposition aus. | [Nova](nova/Nachher.md) 58/96 → 96/96 einschließlich DE 960 BQ-2002. [Vorher](nova/V01/modules-de-light-320-2004.png) · [Endstand](nova/Ende/modules-de-light-320-2004.png) · [Vergleich](nova/Vergleich.csv). R02 zusätzlich 24 Direktziele, 4 Schriftvergrößerungen und 8 Touch-Ziele, 40 Umbruchprüfungen je Stand. Touch belegt keinen Tastaturring. |
| 05 · P3 | „Erneut prüfen“ befindet sich unter der Meldung. Die Hilfe beschreibt zuerst „Zurück“ bzw. „Übersicht“ und die US-Entsprechung. | [LEXA-Parents](lexa/R02.md) 14/14 einschließlich 0/1/2 Alternativen. [Styleguide](atlas/guide2.log) 12/12 Hin- und Rückwege mit Fokus und Tab zur Aktion. |

## G01 einzeln abgeglichen

[Alle 39 Zuordnungen](atlas/G01.csv) anhand [Originalprotokoll](https://github.com/pahlborn/bis-school-app_src/blob/a31fc45dd8b673ce445f6093869293fbabe31741/docs/pruefung/456/G01/g01.json) mit Job, Zeile, Quelle, Testname und Gegenprobe. 1.824/1.863 in G01 bleiben unverändert. **39/39 der zuvor fehlgeschlagenen Fälle bestehen lokal.** Kein Schluss auf den vollständigen Lauf.

| Kennung | Ursache und Prüfschutz |
|---|---|
| Q1 · 30, Q2 · 1 | Die historische Vergleichskette kannte das D-06-Delta aus #493 noch nicht. Q2 ist der unmittelbar vorangehende D-U01-Vergleich. Nur exakte Gesamtdatei bzw. Funktionsbytes werden auf #492 zurückgeführt. Der neue Test prüft SHA, Bereiche und jede einzelne Mutation. Die Originalprüfsummen und älteren Gegenproben bleiben erhalten. |
| X · 3 | Export und Löschen wurden auf einem nicht zurückgeführten Stand verglichen. Derselbe vollständige Vergleich besteht nach exakter Inversion. Keine Änderung an der Export- oder Löschfunktion. |
| M · 1 | Der Vergleich für frühere deutsche Matheideen las wegen derselben unterbrochenen Kette aktuelle Formulierungen. Der unveränderte Test vergleicht wieder die historische Fassung mit dem Leitfaden sowie die heutige Anzeige mit HELP_Q. |
| K1 · 1, K2 · 1 | Alte Erwartungen untersagten die Nummer BQ-2001 bzw. verlangten sieben Meldungen. Nun genau eine passende Überschrift, keine weitere Nennung dort und alle 13 ID/Titel-Paare in beiden Sprachen. Bei Lehrkräften bleiben die ursprüngliche Textgrenze einschließlich BQ-3002 und eigene Grenzen für neue Einträge erhalten. |
| E4 · 1, E6 · 1 | Automatisches Schließen der neuen Rückfrage brach den Wechsel korrekt ab. Explizites Bestätigen genau eines erwarteten Dialogs für laufende Übertragung, manuelle Vorschau und Neuzuordnung. Späte Antworten, Entwurfsverwerfung und Speicherstand weiterhin geprüft. Separate Gegenprobe für Abbruch. |

[Erster gemeinsamer Lauf](atlas/g02local.log) 48/53, fünf fehlende Bildreferenzen im reduzierten Checkout. [Nachladen](atlas/g01five.log) 3/5, während der ersten beiden Prüfungen fehlten noch Bilder aus Lieferung 1. [Beide nach vollständiger Bereitstellung](atlas/g01two.log) 2/2. 53 unterschiedliche Tests, alle Zeilen in der CSV verweisen auf eine tatsächlich bestandene Prüfung. Der lokale Dateiname g02local bezeichnet nur die Auswahl der betroffenen Tests.

## Arbeitsregister · 18.12.2026 UTC

GitHub-Archivspur. [20 geprüfte Referenzen](Referenzen.sha256), [ATLAS-EL R03 und Agentarium 1.4](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), [Rollen R01 mit fünf Prüfregeln](https://github.com/pahlborn/bis-school-app_src/blob/a53a87970b83823be88b6f9bf255c033a8c36d72/docs/konzept/atlas-rollen-auftragsvorlage-R01.md), [R05, QP01–04 R01 und Textleitlinie](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/docs/kompetenzen/REGISTER.md), #459 R03 2e5af3d1. Basis und BQ-Ergänzungen vor Bearbeitung vollständig geladen, einschließlich Rollenbelegen. Zugriff auf den separaten Bibliotheksstand Big-Quest-Atlas-Arbeitsstand.md fehlte. GitHub und Quellstand waren zugänglich. Kein Monitor. Keine Abnahme durch Mitwirkende. Kosten und genaue Modellbelegung sind nicht nachgewiesen.

| Instanz und Empfang | Geladen und eingesetzt | Vorbefassung, Beitrag und Gegenprüfung |
|---|---|---|
| Atlas1-BQ /root | operate-as-atlas Governance 1.4, Fortsetzung 14.11., orchestrate-agent-work 16./21.10., bq-codex R01, bq-specification R01 | #492 vorbefasst. Quellen, Zielbindung, Umsetzung, Gegenproben, Testpflege, Anleitung und Übergabe. |
| /root/codex_d06 19:12:07 | bq-codex R01 mit Rollenreferenz | Neu. A01-01. Entwurfsschutz integriert, Routenübergabe angepasst. Nach Hinweis von Sentinel ergänzte Codex um 19:24 den Schutz ohne kind. |
| /root/sentinel_d06 19:12:19 | qa-agent-sentinel 16./21.10. mit Vertrag, bq-sentinel R01, QP01 R01 | Neu. A01-01/02. Wiederfreigabe, Profilwechsel, Navigation, Abgleich und Entzug. S5/S7 entdeckten die alte Route. Die Instanz endete vor dem Abschlussbericht. Atlas1 hat beide unveränderten Prüfsätze auf 7433791 nach Ergänzung fehlender Lizenzdaten selbst wiederholt. |
| /root/nova_d06 19:12:36 | create-vision-with-nova 16./21.10., bq-nova R01, QP02 R01 | Neu. A01-04. 38 Anschnitte erkannt. [Endmessung](nova/Ende/Befund.md) mit 96 identischen Mess- und Bildvergleichen zu 461319a. |
| /root/argus_d06 19:12:43 | review-agent-argus 16./21.10. mit Vertrag, bq-argus R01, QP04 R01 | Neu. A01-02/03. Leeres, fremdartiges und ungültiges Ereignis getrennt. Altprofil und reguläre Einrichtung geprüft. |
| /root/lexa_parents_d06 19:13:12 | edit-with-lexa, Basis 16./21.10. mit BQ-Ergänzung 12.12., bq-lexa-parents R01 und Fachprofil R05 | Neu. A01-05. Handlungsabsatz DE/US und Autorengegenlese auf 461319a. Keine unabhängige QP03-Prüfung. |

## Guide und Reproduktion

[Gesamtstyleguide R07.30](https://github.com/pahlborn/bis-school-app_src/blob/bab4dd58e0b95371cc9b6c62252e0dc566e3abb7/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) · [kumulativer Änderungsvorschlag](../R07.30-D06.diff) ab Original, nicht zusätzlich auf den R01-Patch anwenden. Mit patch -p1 --fuzz=0 geprüft. SHA-256 Original `84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12`, R01 `22b117e6ce83564f868f128b77ccf75d9135eaef7b386efb8e012e44c90b18a4`, R02 `3f4fe0dea7ea97d6b61c6e48eea09b2e39e335ac9b420b87ea313e4a0d8b3f4b`. PI 07 › E01 › D-06 › Seite 19 Nr. 6/7 › Seite 3, 3.1 › Zurück › Prüftaste. Taste im Guide demonstrativ. Im ersten Probelauf landete der Text im Mailfeld, jetzt im Handlungsabsatz. Original und andere Katalogeinträge erhalten. Keine Freigabe einer neuen Gesamtfassung.

Node 22.24.0, Playwright 1.56, Chromium 141, UTC, BQ_SEED=456062. Abweichende Browser und simulierte Zeit je Fachrolle im Bericht. Aus Projektwurzel mit vollständiger Git-Historie und Referenzbildern ausführen.

```sh
node --test --test-concurrency=1 tests/module/d06*.test.mjs
python3 docs/pruefung/456/D06/browser.py index.html
node docs/pruefung/456/D06/R02/atlas/guide.mjs "$GUIDE_MIT_R02" index.html
```

**Erstabweichungen** · Rohdaten.zip enthält die Originalprotokolle, Prüfsätze und Bilder, ohne zweite Produktdatei. Lesefassungen außerhalb des Archivs ohne Terminalfarben und Zeilenendleerzeichen. a01vor1/2 trafen den falschen Einstieg bzw. falschen Ereignisautor. a01vor3/4 isolierten die zehn Erstfehler. pre14 enthielt zwei Timeouts wegen bereits fehlender Prüftaste, pre14b beginnt die Zusatzfälle vor dem Altnamen. Keine Timeouts in der gewerteten Paarung. browser.py enthielt allein Name und Passwort, vier Alternativen fehlten. Mit tatsächlichen Übungsantworten 132/132, Geometrie separat mit Original-CSS bei Nova. Die ersten Browserdurchläufe zeigten zusätzlich die Einrichtung vor Übungsbeginn, den Textumfang der Lehrkrafthilfe und unterschiedliche Dialogtexte. Beim historischen Teillauf war die neue Dateibindung noch nicht vollständig. Originalvergleiche nach exakter Zuordnung wiederholt. Die 39 Ergebnisse einschließlich der Bildnachläufe stehen in der CSV.

**Grenzen und Übergabe** · Lokale, synthetische Eingaben und simulierter Abgleich einschließlich ausstehender, bestätigter und zurückgewiesener Antwort. Kein Echtnachweis für Gerätewechsel, Kontoentzug, Safari oder VoiceOver. Der zusätzliche Befund ohne kind gehört unmittelbar zu A01-01. Kein weiterer eigenständiger Produktbefund für #495 aus diesen Proben. Atlas-4-Test-BQ führt G02 und A02 mit unvorbefassten Instanzen auf dem übergebenen SHA durch. Atlas0-BQ entscheidet unabhängig. Kein Merge, keine Veröffentlichung.
