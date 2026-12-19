[BQ:477-I02:RA:RA_REVIEW:V1]

## Auftrag, Stand und Register

Atlas1-BQ → /root/argus_i02 · 19.12.2026 UTC, erster Zeitbeleg 10:24:45. #477 I02 R01, V01 Punkt 4, ergänzender Zuordnungsabgleich mit Sentinel zu Punkt 1. PI 07 E01 D-06/D06-04 und PI 02 E03, angeschlossen PI 03 E03 F-022 U02 US02/T06–07 D03 sowie PI 05 E02 und PI 08 E01 N02 US01/T01–02 und US02/T03–05. Eltern sollen dem gewählten Kind zugeordnete Eingaben und Nachweise behalten. Leitbild 4/5/11/12. Entwicklungsbeitrag, für spätere Abnahme vorbefasst. Keine eigene Abnahme. Eigene Modellvariante und Denktiefe nicht belegt.

pahlborn/bis-school-app_src, Ausgang #478 0950d3b49ab1875939fa012a6770863e1f69c7dc, I02 aus #482, #486 und #499. Prüfversion index.html SHA-256 9ad513efd5a548dba7df3175fcdf8807e9bfe23f1226f5c0d7fd06462aedbbb3. Kein eigener Git- oder Veröffentlichungsauftrag. Zuordnung zum Integrationscommit durch Atlas. Vergleich #499 2b9339de696fd1146d98d5885503a94bad5e61d5, Index b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d.

Argus Basis 16.10. mit Nachtrag 21.10.2026 und Prüfvertrag, bq-argus Rev. 1, QP04 R01 gemäß R06 ea193865. R06 führt das QP04 aus R03 weiter. ATLAS-EL R03, Auftrag und fünf Prüfregeln, Prozess und Rulebook 1.4, R07.30 als Referenz, Textleitlinie. S01 R01 trennt beobachtete Antwort und Lernstand, S02 R01 prüft Zahlen und Zuordnung, S11 R02 trennt erklärbare Originalauswahl und unbelegte Rekonstruktion. Keine neue pädagogische Aussage, Familienprobe oder gestalterische Beurteilung.

## Urteil und Befund

**RA_REVIEW. Pflichtfolge im beschriebenen Umfang bestanden. Zusatzprobe zur unmittelbaren Bearbeitbarkeit nach erneuter Freigabe fehlgeschlagen.** Keine pauschale Freigabe.

I02-RA-01 · MAJOR · confirmed in der Teilsimulation. Während prepare oder nach send Zugriff auf A entziehen, Antwort während der Sperre abschließen, A erneut berechtigen und „Erneut versuchen“ wählen. Erwartet war ein nach erledigter Anfrage wieder bearbeitbarer Entwurf. Die Daten bleiben erhalten und während der Sperre verdeckt. Danach bleiben Text schreibgeschützt sowie Zurück und Senden deaktiviert. Alle vier Sprach-/Phasenkombinationen betroffen. Der Knopf „Abbrechen“ im Formular hebt die Sperre auf, erhält Titel und bereinigten Text und setzt den Fokus auf den Titel. Die separate Bestätigung zum Profilwechsel hat eine andere Wirkung. Kein zusätzlicher Versand.

Ursache aus dem Quellvergleich abgeleitet. index.html 11611–11637 prüft active() über current() und damit über das aktuell erlaubte Ziel. Während der Sperre wird die Antwort verworfen, job.finish() beendet die Tätigkeit, das Zurücksetzen von d.busy unterbleibt. Die neue Anzeige verwendet den alten Entwurf. Gegenprobe #499 identisch in 499.log, Vergleich work.log. Keine reine Integrationsabweichung. Atlas1 an Atlas0 zur Einordnung und separaten Entscheidung über Nacharbeit. Bei einer Korrektur ausschließlich den betroffenen Auftrag abschließen, ohne neue Berechtigung, automatischen Wiederholungsversand oder Übernahme einer alten Antwort. Unabhängig im Kontoaufbau durch Atlas-4-Test-BQ nachprüfen.

## Matrix mit Soll und Ist

Synthetische Daten. Chromium 153.0.8010.0, Playwright. DE 390 × 844 Tastatur, US 820 × 844 Touchsimulation. aligned.log und captures.log mit qa-parent, qa-first und qa-second, lokalen IDs p, alt0, alt1, feste Zeit 16.12.2026 12:00 UTC. Vormals Alias0/1 am 19.12. 10:00 UTC. Identische Eingaben je Vergleich, verschiedene isolierte Kontexte und Einwilligungs-IDs. Kein Test mit echten Konten.

| Fall | Soll, Beobachtung und Rohbeleg | Urteil |
|---|---|---|
| A03-RA-03 | parentTaskAccess, viewedKid, d06Choices mit gültiger/fehlender/defekter Einrichtung und ohne/mit Fehlversuch. Nur Eltern und Lehrkraft mit Lernfreigabe erhalten den erlaubten Zugang. Ohne Übungsdaten kein Ersatzziel. Widerrufen, abgelaufen oder ohne Recht kein Zugang. rights.log, lokale Rechtefunktionen. | passed 60/60 |
| A03-RA-04 | Einwilligung nur für bereinigten Text, Kontext und Evaluation. Abbruch des Verlassens erhält den Auftrag, Verwerfen löst cancel aus. Bei anderem Kind, Autor oder anderer Ansicht null send. rights.log, simuliertes Aktualitätsprädikat. | passed 10/10 |
| D06-04 resume, resume-legacy | Mit und ohne kind-Parameter. Titel und Quelle vor Entzug erfassen. Bei Entzug Formular verdeckt, Fokus pRouteUnavailable, Hilfe BQ-2007, abgebrochener Wechsel hält Fokus am Ersatzziel. Nach erneuter Freigabe nur A mit denselben Feldern und null send. | passed DE/US |
| cancel-switch | Vor Einwilligung keine Aktion. Beide Namen ersetzt. Einwilligung und prepare, Profilwechsel abgebrochen. Fokus am angeforderten Kind, A bleibt ausgewählt. Anschließend genau ein send und Antwort in A, Fokus title. | passed DE/US |
| discard, sent-switch | Bestätigter Wechsel vor oder nach send. Fokus pKidTrigger, Formular A entfernt. In B neuen Titel eingeben, A antwortet verspätet. Titel und Fokus in B unverändert, null bzw. ein vor dem Wechsel begonnenes send, jeweils ein cancel für die alte Kontext-/Evaluations-ID. | passed DE/US |
| reject | Brücke weist prepare mit SYNTHETIC-REJECT zurück. Formular A mit bereinigter Quelle und Titel wieder zugänglich, Fehler am Entwurf und null send. | passed DE/US |
| revoke-prepare, revoke-send | Während Entzug kein sichtbarer Altinhalt, keine zusätzliche Übermittlung. Nach erneuter Freigabe nur A. Automatische Bearbeitbarkeit verfehlt, manueller Rückweg in allen vier Fällen erfolgreich. | failed 4 Zusatzprüfungen, I02-RA-01 |
| Blattbindung | binding.second.log je Sprache und Originalfrage 08.1/04.1. Aktives Blatt erkannt. Doppelte ID, geänderte Aufgabe und gleiches Blatt in anderem Kind abgewiesen. Rückkehr zu A erlaubt. Bei Entzug parentTaskAccess für beide false. stillSelected allein kann true bleiben und ist kein Rechtenachweis. | passed 24/24 Funktionsabfragen |

Formularlauf 42/46 gezählte Einzelprüfungen in 16 Abläufen, dazu feste Eingangsbedingungen per assert. Vergleich und Bildwiederholung nicht addiert. Bilder consent-*.png und title-*.png sind Ausschnitte der Teilfixture ohne Produktgestaltung. Maßgeblich für die Sperre sind readonly, aiDisabled, backDisabled und busy in den Protokollen.

## Nachweisgrenzen und Erstfehler

G03-Prüfaufbau, HTML lokal mit Modulersatz, ohne normale Startfolge. Für die Formularfolge echte Ziel-, Formular-, Wechsel- und Einwilligungslogik, simulierte Kontoverknüpfung, Pilotfreigabe, Profilbereitschaft, Kriterienübernahme und verzögerte lokale Brücke. Keine echte Netzübermittlung, native Hülle, Safari, VoiceOver oder Geräte. Die gesonderten Rechte- und Einwilligungsproben verwenden die unveränderten Inhalte von rechte.mjs und evaluation-consent.mjs bis auf die im Aufbau sichtbare Moduleinbettung und Kontovorgabe. Kein allgemeiner Nachweis einer Synchronisation mit produktiver Infrastruktur.

Erstfehler unverändert in first.log, second.log und binding.log. Die erste Seite wartete beim erneuten Laden 3500 ms vergeblich auf load. Ursache des Browser-Timeouts ungeklärt, Folgelauf mit getrennten Seiten je Fall. Der zweite Aufbau verglich fehlende Schlüssel statt tatsächlich vorhandenem null und las data-d06-child nicht aus. 12 Messfehler durch Vergleich mit null und Auslesen der Ziel-ID berichtigt. Vier Sperren bleiben bestehen. Beim ersten Blattlauf überschrieb ein lokaler Erwartungswert die Browservariable, danach getrennte Variablen und 24/24. Verantwortung für Prüfaufbau Argus. Erststände probe.first.py, probe.second.py, binding.first.py. Kein fachliches Kriterium entfernt. Reproduktion aus dem gemeinsamen Arbeitsordner mit BQ_CHROMIUM=/tmp/chromium python -u I02/argus/aligned.py I02/work/index.html sowie analog binding.py und check.py. Der Lauf aligned.py endet wegen der vier Befunde mit Status 1.

## Kontogegenproben und Zuordnungsprüfung

Originalfälle aus tests/evaluation-eltern-browser.test.mjs gegen lokalen Kontonachbau mit synthetischer Familie, echtem Formular- und Ereignisweg und simulierter Importbrücke. Andere Kontoreferenzen und laufende Systemzeit dieser Originaltests sind nicht mit der festen Teilfixture gleichgesetzt. EV4 7/7 und EV6 5/5 bestanden. ev4.log erfasst native guards und child guard. Nach Abbruch, Abmeldung und echtem Wechsel in der lokalen Anwendung keine Übernahme der verspäteten Antwort und kein Evaluation-Ereignis. EV4-more.log erfasst die übrigen fünf EV4-Fälle einschließlich Vorschau ohne Ereignis, Doppelbestätigung mit einem Ereignis, Revision und Korrektur. EV6-more.log erfasst fünf Fälle einschließlich zurückgewiesener veralteter Zuordnung, Kindwechsel mit getrenntem Hinweis und Leserecht der Lehrkraft. Kein Entzug während des Versands in diesen zwölf Originalfällen.

Gegenprüfung der Rohdaten von Sentinel, kein zusätzlicher Browserlauf. n02.second.log 6/6 und d03.second.log 11/11 mit den fachlichen Kriterien aus tests/module/n02.test.mjs und f022-sentinel.test.mjs verglichen. Frühe ENOENT-Abbrüche fehlender Advent-Assets in beiden first.log bleiben erhalten. Bei Aufgabe 08.1 ist 90 die einzige gerade Option. 89 ist eine alte Antwort, nach Lösungsaufruf kein personenbezogenes Beispiel, nach eigener neuer Antwort 87 wieder 87 mit Lösung 90. Die 3 in 9,397 in 04.1 steht für 300 und gehört zu einer anderen Aufgabe. turn.test.first.jsonl zeigt u. a. den Wechsel von 89 zur allgemeinen Hilfe auch nach Verdrängung aus der Acht-Blatt-Liste und die neue 87.

reconcile.py und reconcile.log prüfen cross.test.third.jsonl für dasselbe synthetische Kind, zwei Geräte je Paar, beide Lieferfolgen und wiederholte Übermittlung. In jeder Reihenfolge 18 eindeutige Ursprungseinträge, gleiche Blätter, Versuche und Wiederholungen in beiden Richtungen. A/B bezeichnen hier Geräte, nicht Kinder. Auszug mit Hashpräfixen der Protokolle, Zeit ab 16.12.2026 12:00 UTC.

| Gerät | Blatt und Zeit | Frühere freie Übung, Lösung | Folge nach Lösungsaufruf auf Blatt 1, Index 0 |
|---|---|---|---|
| A | 75a56190fa9d, +3 ms | 843 statt 842 | +151 ms no, Versuchsschlüssel 9d3564f44453, keine Antwort |
| B | 602872f370af, +3 ms | 346 statt 347 | +251 ms no, Versuchsschlüssel 3270369f03c8, keine Antwort |
| B1 | 112df21ae4a4, +4 ms | 346 statt 347 | +251 ms no, Versuchsschlüssel e2169144088c, keine Antwort |

Erstprobe merge.test.first.jsonl hatte auch für B1 +3 ms. Diesen Messfehler an Sentinel gemeldet. merge.test.second.jsonl und cross.test.third.jsonl belegen getrennt die Wanduhrdifferenz +4 ms und die gespeicherte Differenz +1 ms. Gleiche Zeit separat 0/0. Alte doppelte Schlüssel als Gegenprobe ohne Blattbuchung. Bei den sechs Varianten je DE/US keine alten Antwortbeispiele. 12/12 Kartenabgleiche mit M-N4 und eigenem Nachweis über zwölf synthetische Einträge für Number Combinations. Dort bestätigt, Word Problems bleibt offen, Time & Numbers ebenfalls offen und Round ohne Zielzeile oder Zielkarte. Der Lernzielbeleg stammt aus eigener Zusatzfolge, nicht aus den Blattlösungen.

cross.test.first.jsonl brach vor den Vergleichen ab. cross.test.second.jsonl zeigt zunächst gehalten im Kindkontext, dann nur erreicht bei den Eltern. Der Schulimport im gemeinsamen Ereignisstand ist dort nicht belegt. cross.test.third.jsonl enthält den geprüften school_import, die gespeicherte journey und die aktuelle Elternansicht. Die Ableitung verwendet diese Ereignisquelle in src/module/ableitung.mjs 504–529. Die neue Probe bestätigt den gemeinsamen Stand, keine nachträgliche Aufwertung des früheren Laufs. Genaue Eingrenzung des Aufbaus durch Sentinel.

## Rückgabe

**PASS_WITH_NOTES für V01/4 im vorgegebenen G03-Rahmen. RA_REVIEW wegen I02-RA-01.** Zusatzbefund vor erneuter Freigabe zur Entscheidung an Atlas0. Keine Änderung an Produkt, Datenformaten, Migration, Berechtigungen oder Dokumentationszweigen. Keine Anerkennung als unabhängige Abnahme, kein Schließen von #495. Die Kontogegenprobe für den Zusatzbefund bleibt offen. Standwechsel erfordert Delta-Abgleich.
