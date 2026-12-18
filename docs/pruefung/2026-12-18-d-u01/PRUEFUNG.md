# D-US05 · Prüfverfahren und Erstbefunde

## Was verglichen wurde

| Fall | Kontrollierter Unterschied | Ergebnis und Gegenprobe |
|---|---|---|
| QA-T01 | Bei unveränderter Elternbewertung C für M-N1, manueller Wahl und UTC-Zeit wird nur der Kindabruf zurückgehalten. | In den historischen Fassungen a4e59f2, 0aa8c05 und e0ada47 blieb die Kindprojektion zunächst automatisch ohne Schulstand. Nach Freigabe lag die manuelle Wahl mit denselben relevanten Ereigniskennungen wie beim Elternkonto vor. [Drei Paare](atlas/alt02.log). Der reine Name war in dieser Gegenprobe bereits vorher sichtbar. A01 hatte andere Ausgangsdaten. |
| QA-T02 | Ältere Geräteliste bei gleicher Uhrzeit stehen lassen und ein neues eigenes Ereignis bestätigen. | In e0ada47 um 17:21 UTC zeigt die Liste zunächst und während der Sperre 17:19. Nach Bestätigung bleibt das bestehende Feld bei 17:19, während die aktuelle Rohableitung 17:21 ergibt. Bei Neuaufbau stimmen beide auf 17:21 überein. [Ablauf](atlas/clock.mjs) und [Messung](atlas/clock.log). Der Test bindet die eigenständige Erwartung jetzt an den synchronen Listenaufbau. Anzahl, Erreichbarkeit und exakter Text aller Felder bleiben geprüft. |
| QA-T03 | Bei Freigaben erst Abgleich halten, dann Menü öffnen, zwei Tabs, eine weitere Kindantwort übernehmen, Enter. | Basis verliert das Menü. Im Entwurf bleiben derselbe Knoten und die aktive Zeile erhalten. Die Antwortenzahl steigt um genau eins, die Navigation erst nach Enter um genau einen Verlaufseintrag. [Automatisierung](../../../tests/module/d-u01.test.mjs) und [Menüpaare](nova/Menue.csv). |
| QA-T04 | Aktuelle gegen abgetrennte Karte und vollständiger Normalrahmen gegen Fehlerrahmen. | Alter Kartenknoten nach Datenimport getrennt. Ersatzkarte verbunden, sichtbar und in allen 21 Werten unverändert. Normale Einstellungen weiterhin 60 vollständige Vergleiche gegen die ausgeführte Vorlage. Bei echter Ablehnung weicht BQ-3001 als flex, 46 px Höhe, von der Fließtextregel ab. Das ist separat protokolliert. Die beiden Fehleraktionen sind inhaltlich und per tatsächlichem Aufruf geprüft. Der Normalrahmen gestattet keine Abweichung. Weitere Fehler im Fehlerrahmen schlagen fehl. [Messwerte](atlas/du01c.log). |
| QA-T05 | Status und Revision vor Eingang, bei ausstehendem Abruf, nach Bestätigung, bei Verbindungsfehler und bei echter Zurückweisung. | Lokales verschlüsseltes Testkonto. Eine fehlerhafte Lieferung wird durch den realen Empfänger abgelehnt. Die vorige Bestätigung darf nicht vorgezogen werden. Die beiden Fehlermeldungen, Wiederholung, Sprünge, Ausblenden und abschließende Bestätigung sind getrennt geprüft. [Abläufe](sentinel/S02/Bericht.md) und [zusätzliche Sprachprobe](lexa/LEXA-S02.md). |

Bei den beiden historischen Vergleichen hat jede Version eigene synthetische Konten. Der gemeinsame Zeitpunkt und die Testwerte werden festgehalten. Identische Ereignis-IDs werden je Eltern-/Kindpaar geprüft, keine Identität zufälliger Kontoschlüssel zwischen unabhängigen Sitzungen behauptet. Die kontrollierten Paare belegen mögliche Mechanismen. Die vollständige Kausalkette der früheren roten Originaldurchläufe in [A01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7776219756) ist mangels damaliger Ereignis- und DOM-Protokolle weiter offen.

## Fehlversuche und Korrekturen

1. **Atlas1-BQ, Ausgangsstand.** Die drei Originalfälle bestanden bei Parallelität [3](atlas/qa3vor.log) und [1](atlas/qa1vor.log) jeweils 3/3. Das hebt die historischen Fehler nicht auf. Bei der zusätzlichen Instrumentierung behandelte [alt.mjs](atlas/alt.mjs) den angemeldeten Schüler wie ein Elternkonto, las damit einen leeren Kontoverweis und hielt am falschen Transportmuster. [Erstlauf](atlas/alt01.log). [alt02.mjs](atlas/alt02.mjs) verwendet die aktive Kind-ID, den lokalen Speicher-Endpunkt und die tatsächlichen Textfelder. Die Gerätezeit änderte sich dort durch Zeitfortschritt allein nicht. [clock.mjs](atlas/clock.mjs) trennt durch ein eigenes Ereignis die beiden Revisionen.
2. **Atlas1-BQ, Testverfahren.** Im [ersten Versuch](atlas/qa1nach01.log) erwartete der Prüfer das spätere Vollständigkeitsfeld in zwei älteren Versionen. Diese melden Status, Fehler und Zähler. Der [zweite Versuch](atlas/qa3nach02.log) verlangte in e0ada47 zusätzlich eine Bestätigung von Bereichen außerhalb der Pflichtmenge des aktiven Kontos. Der Test leitet diese Menge jetzt aus der angemeldeten Rolle ab. Die historischen Originale erhalten eine eigenständige Sollmenge aus den konkreten Eingabedaten. [Argus hat fehlende Bereiche einzeln geprüft](argus/r3/Befund.md). Status, Fehler, Ablehnungen und der identische tatsächliche Kinderstand bleiben eigenständige Bedingungen.
3. **Prüfumgebung.** Im eingeschränkten Arbeitsbaum fehlte eine Bilddatei des geschützten Styleguides. [Einzelprüfung](atlas/qa1nach03.log) und [Schutzprüfung](atlas/guards01.log). Die unveränderten Bilder wurden wieder eingelesen. [25/25](atlas/guards02.log) und [3/3](atlas/qa3nach04.log). In S02 fehlende archivierte Bauquellen und die getrennten Nachprüfungen stehen in den Rollenberichten. S03 enthält die erforderlichen Quelldateien direkt.
4. **Unabhängige Einwände.** Die erste Zusatzprobe [du01a](atlas/du01a.log) prüfte die aktuelle Karte allein auf Verbindung und vorhandenen Anzeigewert. Auf Sentinels Einwand wurden Sichtbarkeit, alle 21 Einzelwerte und beide realen Hilfeaufrufe ergänzt. [du01b](atlas/du01b.log), danach [du01c](atlas/du01c.log) mit eindeutiger Zuordnung der festgestellten Fließtextabweichung zu BQ-3001. Der Fall „Thema entfällt“ verlangte im ersten externen Prüfer stets wieder ein Thema. F01 verlangt ein sinnvolles sichtbares Ziel im gleichen Kapitel. Sentinel hat die konkrete Kapitelüberschrift, Kontur und nachfolgende Tab-Reihenfolge separat geprüft. Sämtliche Erstläufe bleiben in den Rollenpaketen.
5. **CI auf 212dd15.** [Originaldurchlauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50347552269) mit 1.859/1.861, [Artefaktlauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50347552291) und [extrahierte Logstellen](atlas/CI-212dd15.json). Zwei Zeitüberschreitungen in bq-sync-nacharbeit.test.mjs, Zeile 197. Nach privatem 503 wurde auf das frühere Ziel pMenu gewartet. Die bestätigte Statusmeldung und das jetzt freigegebene Ziel im selben Kapitel werden getrennt geprüft. [Beide Sprachen bestanden](atlas/s03503.log). In den älteren F-014- und SG-CR-007-Prüfungen ist dieselbe neue Sollposition explizit hinterlegt. Keine Anhebung der Wartezeit, kein Öffnen bis zum Erfolg.

## Lokale Prüfung am Rückgabestand

| Umfang | Ergebnis und konkrete Grundlage |
|---|---|
| Schutz und Bedienung | [25/25 Schutzprüfungen und 16/16 Abgleich- und Navigationsfälle](atlas/s03pruefung.log) auf fe23ed1 einschließlich exakter Umkehr auf #478, Negativproben, F-014 und SG-CR-007. |
| Privatbereich 503 | [2/2 DE und US](atlas/s03503.log) als gesonderte Prüfung des geänderten 503-Tests von 189702c. |
| Abnahmerelevante historische Vergleiche | [3/3 mit Parallelität 3](atlas/s03qa3.log) und [3/3 seriell](atlas/s03qa1.log) einschließlich der 60 Rahmen je Lauf. |
| Testbau | [18/18 Kontrollen, fünf Dateien, tatsächlicher lokaler Browserstart](atlas/bau02.log). Der Browser erhielt exakt die gebaute Datei und erreichte die Anmeldeseite ohne Seitenfehler. |

Die Rollensummen werden im Ordner der jeweiligen Rolle geprüft. Das äußere Manifest bezieht zusätzlich die Register und Auswertungen ein. CSV-Dateien behalten für den bytegenauen Nachweis die ursprünglichen CRLF-Zeilenenden. Referenzpaket.sha256 nennt die empfangenen Vorgaben, die über die permanenten Quellen abrufbar sind.

## Lokale Reproduktion

Die Befehle laufen vom Repository-Stamm mit vollständiger Historie, installierten Projektabhängigkeiten und dem zu Playwright passenden Chromium. Archivierte Programme und Rohdaten sind unter den Rollen und unter [atlas](atlas/) abgelegt. Das Protokoll enthält auch die ursprünglichen Arbeitsverzeichnisse. Pfade für die getrennten Arbeitskopien sind in den Rollenhinweisen erklärt. Alle Konten und Datensätze sind synthetisch. Die beiden temporären Browsertransport-Varianten und das Auslösen von Abgleich und Ereignissen sind ausschließlich Teile der Prüfprogramme.

```sh
export TZ=UTC BQ_SEED=45601
for n in 1 3
do
  node --test --test-concurrency="$n" --test-name-pattern='^HISTORICAL|^Teil3 full settings' tests/paket-s-teil3-schritt1.test.mjs tests/ui-korrektur-erhalt.test.mjs tests/eltern-styleguide-teil3.test.mjs
done
node --test --test-concurrency=1 tests/module/*-guard.test.mjs tests/module/n01.test.mjs
node --test --test-concurrency=1 tests/module/d-u01.test.mjs tests/module/f014.test.mjs tests/bq-sync-002.test.mjs
node --test --test-name-pattern='private 503' tests/bq-sync-nacharbeit.test.mjs
node werkzeug/testinstanz.mjs
node docs/pruefung/2026-12-18-d-u01/atlas/start.mjs
```

Die vollständige Regression wird in sechs Teilen durch den vorhandenen GitHub-Workflow ausgeführt. Die Prüfergebnisse des Dokumentationskopfs einschließlich Build und Bildern werden nach dem Lauf im [PR](https://github.com/pahlborn/bis-school-app_src/pull/492) und in [#456](https://github.com/pahlborn/bis-school-app_src/issues/456) mit der tatsächlich geprüften SHA verknüpft. Die lokale Vorprobe [bau01](atlas/bau01.log) enthielt noch nicht eingecheckte Teständerungen. [bau02](atlas/bau02.log) ist der saubere Produktstand fe23ed1. Die Versionszeile und damit das Build-Hash ändern sich mit dem Kopfcommit.
