# Argus · U01 · Prüfung der Korrekturen an R3

**Historischer Zwischenstand.** Die nachträgliche Gegenprobe „Ablauf während einer Vorschau ohne Kindkennung“ fand eine weitere Abweichung. Maßgeblich ist die [erneute Prüfung an R4](README.md).

[U01 in #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941) · 17.12.2026 UTC · unabhängige Code- und Rechteprüfung für Atlas1-BQ. Ausgangsstand #475 `3967a661cf022ccc6b5e02f78a620fac4f1bfd63`, siehe [Vorprüfung](Vorpruefung.md). Ergebnis am Commit **`3bf91a5b9a60051e4ad24611a45b1fd99c2f9345`** mit SHA-256 `c1ec040b771def7b41b2b44d5a5435e0dd7f85ee736c6b6e21e5efadd9ce1342` für index.html.

**[BQ:477:RA:RA_AGREED:V3] · PASS für den geprüften Teilstand.** Die sechs Schutzdateien bestehen mit 8/8, die [beiden zusätzlichen Teilprüfungen](teil-r3.log) mit 4/4. Eine geänderte App oder geänderte Prüfungen erfordern einen erneuten Vergleich.

## Was die Wiederholung zeigt

**76 von 76 Browserprüfungen** bestanden. Jeweils DE 390 × 844 mit Touch-Emulation und US 1280 × 844. Synthetische Schülerinnen und Schüler Alpha und Beta, Elternkonto und Lehrkraft in der vorhandenen lokalen Kontenumgebung. Echte Anmeldewege. Lernstände, Berechtigungsdaten und Widerruf sind eingesetzte Testwerte. Der simulierte 16.12.2026 und 19.12.2026 liegen vor und nach Ende der Freigabe am 18.12. Keine Seitenfehler.

| Protokoll am Endstand | Fälle | Ergebnis |
|---|---:|---|
| [ra5-r3.log](ra5-r3.log) | 20 | Schule allein schützt Lernwerte auch in zugänglichen Fachnamen und beim Themen-Direktweg. Lernzugriff zeigt C mit 67 % ohne Schulquelle. Wechsel zurück, Widerruf und Ablauf sperren erneut. |
| [rollen-r3.log](rollen-r3.log) | 12 | Wechsel Eltern → Lehrkraft. Eltern erhalten beide Aktionen. Am reinen Schulkind startet die Vorschau auch per URL nicht. Am berechtigten Lernkind Vorschau ohne Blatt und Rückkehr ohne Änderung beobachteter Speicherfelder. |
| [ablauf-r3.log](ablauf-r3.log) | 8 | Widerruf und Ablauf zwischen Darstellung und Betätigung sperren Vorschau auf der noch angezeigten Karte und beim erneuten Aufruf. |
| [ohne-kind-r3.log](ohne-kind-r3.log) | 4 | Zwei Lernfreigaben, alte Themen-URL ohne Kindkennung. Nach Widerruf des ersten Kindes bleibt die Vorschau gesperrt. Kein Wechsel auf das zweite Kind. |
| [start-r3.log](start-r3.log) | 12 | Erste Lehrkraft-Anmeldung nach Vorschau-Direktlink aus Kinderansicht. Beim reinen Schulkind weder Thema noch Vorschau, Blatt, Tagesfrage oder dazugehörige Hilfen. Nach Wechsel zu Beta ist die Vorschau zulässig. Widerruf während dieser Vorschau sperrt bei Browser-Zurück (DE) und Beenden (US). |
| [rueckweg-r3.log](rueckweg-r3.log) | 12 | Karte 1 → Time & Numbers → aufgeklappte Daten → Vorschau. Beide Ausstiege stellen geöffnete Karte, Fokus und Position wieder her. DE 1245 px, US 925 px, jeweils 0 px Differenz. Weiter zurück zum ursprünglichen Glance-Link, Fokus und Position stimmen. |
| [blatt-r3.log](blatt-r3.log) | 8 | Eltern öffnen bei beiden Kindern ein befülltes Blatt ohne Namen des anderen Kindes. Schließen bzw. Escape führt zur offenen Karte zurück. Fokus auf Blattauslöser und gleiche Scrollposition. |

## Erstabweichungen und Korrekturen

1. **MAJOR · bestätigt und behoben.** Die erneute Prüfung aller 14 ursprünglichen Abweichungen ergab am Commit `d837b838803395cc0a1678465649fa75a6deac1d` insgesamt 52/52 bestandene Browserprüfungen in den vier zugehörigen `*-neu.log`. Beim Rückweg merkt sich die App den Auslöser, richtet den Fokus ohne erneutes Scrollen aus und unterscheidet mehrere Vorkommen eines Glance-Themas über Thema und laufende Nummer. Der eigene Browserfall hat ein Vorkommen.
2. **MAJOR · bestätigt und behoben.** Zusätzlicher Fall bei #475 und d837b838 in [ohne-kind-alt.log](ohne-kind-alt.log) und [ohne-kind-neu.log](ohne-kind-neu.log). Bei zwei Lernfreigaben zeigte `#eltern/fach/maths/numbers` zunächst Alpha. Nach Widerruf und Enter auf der noch sichtbaren Aktion lief die Vorschau unter Betas Kennung mit Alphas Namen. Rechteprüfung und angezeigtes Kind fielen gemeinsam auf Beta zurück, während der Speicherbereich bei Alpha blieb. Bei 3bf91a5b bindet renderSheets die sichtbare Kennung. parentTaskAccess gleicht aktive Zuordnung, Lernrecht, geladenes Kind und tatsächlichen Speicherbereich ab. Auch endParentPreview prüft diese Kennung erneut. Ein Entzug während einer geöffneten Vorschau ist beim nächsten Ausstieg nachgewiesen. Keine Aussage über eine sofortige Fernsperre.
3. **MAJOR · Prüfaufbau korrigiert.** Der erweiterte Stand `e880f9f0180929f444e2126b09d107650d2be556` hat dieselben App-Bytes wie d837b838. [Erste Tests](guard-serie.log) 7/8. Die Länge der historischen Funktion in settings-guard.test.mjs schnitt die aktuelle renderSheets ab. Bei 3bf91a5b wird die ganze laufende Funktion am echten Quellanfang geprüft. [Wiederholung](guard-serie-r3.log) 8/8 einschließlich Korruptionsprobe. In zwei Erstprotokollen wurden nur die absoluten Arbeitsverzeichnisse durch relative Pfade ersetzt.

## Quellvergleich und Gegenproben

- [Erste strenge Probe](schutz-neu.log) meldete bei d837b838 zwei Unterschiede im Abgleich. Bei der erweiterten Prüfung bleiben 62 von 64 ausgewählten Funktionen unverändert. Die zwei übrigen Funktionen lassen sich mit genau zwei Anzeigeänderungen bytegenau auf #475 zurückführen. kontoAbgleich aktualisiert die sichtbare Statuszeile im Hintergrund, kontoAbgleichLauf stellt einen fehlenden Fehlerhinweis wieder her. Die Gegenproben zu Wartezeit und Bestätigung schlagen wie beabsichtigt an. Zeitstempel entstehen weiterhin nur nach bestätigtem Abgleich ohne offenen Entwurf. Keine veränderten Lernregeln, Speicher- oder Taktverfahren im geprüften Diff.
- [Zusatzprüfung R2](u01-schutz-r2.log) und [Wiederholung R3](u01-schutz-r3.log) vergleichen Quelltexte mit der Git-Historie, keine Änderung auf dem Datenträger. Alle 29 einzelnen U01-Funktionsmutationen und 37 ältere Funktionsmutationen bleiben jeweils als fremde Änderung sichtbar. 20 Dateimutationen in der neuen Prüfung und je 13 in F-017, F-018 und UI-011. Die Sätze überschneiden sich. Die historische Rückführung gilt ausschließlich bei exakter Übereinstimmung. Die drei älteren Modullisten berücksichtigen tagesinhalte.mjs. Die Prüfschritte für die Statistik folgen der neuen Reihenfolge und prüfen dieselben sieben Schlüssel. Die veränderten V4-Fußabstände, Knopfpolster und Gewichtung entsprechen den qactions-Vorgaben in R07.18. Die CI-Zielzweige wurden um den Integrationszweig erweitert.
- [Uhr und Tageswechsel R3](zeit-r3.log) sowie [R2](zeit-r2.log) sind zusätzliche isolierte Prüfungen in der App-Sandbox. Je Zeitzone Europe/Berlin und America/New_York alle 1440 Minuten eines Tages in DE und US, fehlende Zeitwerte, offener Entwurf, Ende der Sitzung und Erhalt der Wartezeit. Je Zeitzone 1462 Tageswerte für Eltern und Kind über 2026 und 2028 gegen Originalreihenfolge. Der unveränderte Umlauf der 365 Fragen wiederholt an Tag 366 die erste Frage. Am Beginn und Ende der Sommerzeit läuft ein sichtbarer Mitternachtstimer nach 23 bzw. 25 Stunden. Verbergen stoppt ihn, Anzeigen aktiviert ihn erneut. Die Zeitwerte sind gezielt eingesetzte Prüfdaten.
- **Registeranwendung**. U01 · #472 236c22d5eae27daf47ad4c161163e3b600901eb1 · F-018-US02 / F-016 · Eltern und Kind · Hilfezählung und Gesprächseinstieg · Argus · R02 · BQ-S01 R01 und BQ-S11 R02 · S01 trennt angezeigte Lösung von bewusst aufgerufenem Tipp, S11 eröffnet mit „Was fällt dir dazu ein?“ bzw. „What comes to mind?“ eine offene Frage · Gegenprobe automatischer Hinweis und alternative Vermutung des Kindes · Argus, erfüllt im Codevergleich · keine Familienbeobachtung. Der Text benennt den ersten Versuch und lässt spätere Erfolge offen. Ein Hinweis beweist keine Fähigkeit. Ein eigener Gedanke wäre ein beobachtbares Zeichen der Auseinandersetzung. Der Starttipp ist freiwillig und zunächst geschlossen. Keine Antwort-, Speicher-, Bewertungs- oder Sterneaktion in der Tagesfrage. S02 R01 gelesen, keine eigene US03-Fachbearbeitung.

## Reproduktion

Node 22.24.0, Chromium 141.0.7390.37, installierte Projektabhängigkeiten und Git-Historie. Aus der App-Wurzel ausführen. Die Skripte zusammen belassen. A auf den relativen Pfad dieses Nachweisordners setzen.

```bash
A=./argus
for probe in ra5 rollen ablauf ohne-kind start rueckweg blatt zeit u01-schutz
do
  sh "$A/$probe.sh" || exit 1
done
node --test --test-concurrency=1 tests/module/{u01,i01,f017,f018,ui-011,settings}-guard.test.mjs
node --test --test-concurrency=1 tests/module/eltern-styleguide-teil{1,2}-guard.test.mjs
```

Auf #475 für den Ausgangsschutz `sh "$A/schutz.sh"` ausführen. Die roten Browserproben liefern Exit 1. Diese Prüfung umfasst keinen Druck oder PDF-Export, keine Hardware- oder Screenreaderabnahme, keine eigene vollständige CI und keine fachliche Abnahme von #474. Die einzelne Schülerin bzw. der einzelne Schüler ist im gesamten Bericht synthetisch. Zur unabhängigen Abnahme des gemeinsamen Stands entscheidet Atlas0-BQ.
