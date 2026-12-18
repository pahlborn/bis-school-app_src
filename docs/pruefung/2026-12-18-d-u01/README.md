# BQ-UI-010 D · D-U01 · R01

**Zur unabhängigen Gesamtabnahme durch Atlas0-BQ.** PI 07 › BQ-PI07-E01 Navigation im Elternbereich · 18.12.2026 · [#456](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840405798) · [Entwurf #492](https://github.com/pahlborn/bis-school-app_src/pull/492).

Eltern können beim Abgleich am sichtbaren Tastaturziel oder am gelesenen Inhalt bleiben und eine begonnene Menüauswahl abschließen. Beim Verlust des Zugriffs gilt die vorhandene Sperre. Unter Einstellungen › Extras öffnet auch die Kante des Infozeichens die Pisolala-Hilfe. Lernlogik, Synchronisationsverfahren, Startarchitektur, gespeicherte Datenformate, Rechte und Produkttexte bleiben unverändert.

[Register und Revisionen](REGISTER.md) · [Prüfverfahren und Erstfehler](PRUEFUNG.md) · [Bilder](nova/Gegenueberstellung.html) · [Prüfsummen](SHA256SUMS)

## Abnahmestand

- **N01-A01** ist der Vorher- und Rücksetzpunkt #478 bei `0950d3b49ab1875939fa012a6770863e1f69c7dc`. #482 und #486 wurden abgeglichen und nicht integriert.
- **S02** bei `06bacfa5d22eb7e77a00e426e02053af611d12d8` ist der erste gemeinsam geprüfte Produktstand. Die ursprüngliche Bildserie gehört zu diesem Stand.
- **S03** bei `fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc` ergänzt die erneute Prüfung einer inzwischen unzugänglichen Kindroute. SHA-256 der index.html `9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5`. Die Nachprüfung umfasst diese Änderung und die Gegenproben der übrigen Wege. `189702c8a206d78ad32d5164d7bf269ecd0f481f` ergänzt nur den 503-Test. Der Dokumentationskopf und die zugehörigen vollständigen CI-Läufe stehen in der [Rückgabe in #456](https://github.com/pahlborn/bis-school-app_src/issues/456) und im PR.

## Von den fünf F01 zur Prüfung

Alle Storys verwenden die Zielrevision F01 vom 18.12.2026. **Z** benennt den Zieltest, **S** den getrennten Vergleich mit R07.30. Für jede Story gilt die vollständige Fallgruppe der verlinkten Entscheidung. Die Kürzel S02/S03 für die übergebenen Produktstände stehen unabhängig von den nachfolgenden Testkennungen.

| Story und Freigabe | Zielprüfung · Soll und Ist | Styleguidevergleich und Beleg |
|---|---|---|
| [D-US01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7839877286) · D-01-T01–04 | Z01 · Sichtbares Ziel erhalten, bei Wegfall im Kapitel bleiben. Auf N01 lag der aktive Themenlink nach dem Fehler teilweise außerhalb, nach erfolgreicher Wiederholung folgte stets das Menü. Im Entwurf bleiben Themenlink, Arbeitsmeldung und bestätigter Status mit Kontur sichtbar. Bei Wegfall eines Themas wird die Überschrift desselben Abschnitts erreicht. | S01 · 3 px Kontur plus 2 px Abstand. In DE 390/32 lag der Themenlink bei Sentinel auf N01 bei y 968–1011. Auf S02 liegt er bei 795,41–838,41 im 844 px hohen Fenster. [Vergleich](sentinel/S02/Bericht.md) · [S03](sentinel/S03/Ablauf.csv) · [BQ-3002](lexa/LEXA-S03.md). |
| [D-US02](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7839996677) · MENÜ-T01–03 | Z02 · Beim Import der fünften Antwort blieb vorher kein Menü der 36 Vergleichsfälle erhalten. Der neue Stand erhält den verbundenen Link. Tastatur, Maus und Touch vor, während und nach dem Abruf, keine Eingabe, Escape, Namensänderung, Kind-, Rollen- und Rechtewechsel sind getrennt geprüft. | S02 · Aktive Zeile bleibt an gleicher Stelle, neue Beschriftung nach dem Schließen. [36 Bild- und Datenpaare](nova/Menue.csv) · [Gesten](sentinel/S02/Ablauf.csv) · [Widerruf und Ablauf](argus/r3/Befund.md). |
| [D-US03](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840049566) · LES-T01–03 | Z03 · Ohne sichtbares Tastaturziel den Inhalt über den Statuswechsel hinweg verankern. Keine Rückkehr nach einer eigenen Bewegung. Bei aktivem Ziel Vorrang für die sichtbare Kontur. Die bestätigte Verschiebung von 512 auf 555 entfällt. | S03 · Kein pauschaler Pixelabzug. Am Seitenanfang bleiben neue Meldungen sichtbar. An der unteren Grenze kann die Änderung der maximalen Scrollhöhe maßgeblich sein. [Lagen und Grenzen](nova/Leseposition.csv) · [Gegenprobe](argus/Erstbefund.md). |
| [D-US04](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840198680) · D-02-T01–03 | Z04 · Mindestens 44 × 44 CSS-px, richtige Hilfe, Rückfokus und unabhängige Nachbarschalter. Zuvor 20 von 72 sichtbaren Symbolkanten verfehlt. Am Endstand 72 von 72 vollständige Raster, 23.616 von 23.616 Symbolpixeln erreichbar. | S04 · Unveränderte Darstellung in Ruhe. Lokal 44 × 46 px transparente Fläche, enger um das Symbol geführter aktiver Rahmen bei gleicher Stärke, Farbe und Abstand. Kein Text- oder Symbolkontakt. [S02](nova/Matrix.csv) · [S03](nova/S03.csv) · [Verfahren](nova/Nachvollzug.md). |
| [D-US05](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840277761) · QA-T01–05 | Z05 · Der Vergleich setzt bestätigte, übereinstimmende Testdaten voraus. Prüfungen unterscheiden ausstehenden Abruf, tatsächliche Annahme, Ablehnung, Verbindungsfehler und Wiederholung. | S05 · 60 Rahmen, 21 Eigenschaften pro Karte. Die Prüfung beider Fehleraktionen bleibt von der offenen Gestaltungsfrage getrennt. [Einzelnachweise](PRUEFUNG.md) · [unabhängige Sicht](sentinel/S03/Zusatzsicht.md). |

## Unabhängige Bedienprüfung

[Sentinels 108 direkte Vergleichsfälle](sentinel/S03/Vergleich.csv) mit denselben fachlichen Eingaben. Die Zeilen für den Fehlerweg sind aufeinanderfolgende Messungen an denselben 36 Fällen. Insgesamt bestanden auf S03 alle 160 beauftragten Bedienproben einschließlich der zusätzlichen Fehler- und Zugriffswege.

| Kontur oder Aktion | N01-A01 | S02 | S03 |
|---|---:|---:|---:|
| Menü bleibt offen, ausgewählte Zeile sichtbar und Eingabe führt genau einmal zum Ziel | 0/36 | 36/36 | 36/36 |
| Themenziel bei direkter Bestätigung | 36/36 | 36/36 | 36/36 |
| Themenziel nach dem Fehler | 22/36 | 36/36 | 36/36 |
| Wiederholtaste | 34/36 | 36/36 | 36/36 |
| Arbeitsmeldung | 24/36 | 36/36 | 36/36 |
| Ziel kSync nach Wiederholung | 0/36 | 36/36 | 36/36 |
| Gesondert gemessener nächster manueller Tab nach Abschluss | 70/72 | 64/72 | 64/72 |

Nach Wiederholung geht der zusätzliche Tab vom neuen Ziel kSync aus, zuvor vom Menü. Der nächste Fokuspunkt ist damit ein anderer. Die 8 angeschnittenen Folgerahmen bleiben sichtbar ausgewiesen. [Ergebnisse und Einschränkungen](sentinel/S03/Bericht.md) · [Argus RA7/RA8](argus/r3/Befund.md).

## Direkter Bildvergleich

US, hell, 390 × 844, 32 px. Die Position des aktiven Ziellinks ist am unteren Rand der beiden Aufnahmen zu vergleichen. Bei Pisolala sind Zeichen und Textabstand in Ruhe unverändert. Die kleinere Kontur ist nur am fokussierten Zugang sichtbar.

| Zustand | N01-A01 | S02, auf S03 gegengeprüft |
|---|---|---|
| Abgleichfehler | [Vorher](nova/bild-vor/en-light-390-32-retry-BQ-3001.png) | [Nachher](nova/s02-en/en-light-390-32-retry-BQ-3001.png) |
| Während der Wiederholung | [Vorher](nova/bild-vor/en-light-390-32-retry-wiederholen.png) | [Nachher](nova/s02-en/en-light-390-32-retry-wiederholen.png) |
| Nach Bestätigung | [Vorher](nova/bild-vor/en-light-390-32-retry-bestätigt.png) | [Nachher](nova/s02-en/en-light-390-32-retry-bestätigt.png) |
| Pisolala mit Fokus | ![Fokus vorher](nova/bild-vor/en-light-390-32-retry-storycap-fokus.png) | ![Fokus nachher](nova/s02-en/en-light-390-32-retry-storycap-fokus.png) |

## Prüfgrenzen und Rückfragen an Atlas0-BQ

1. **Zieltexte.** Die verbindlichen Teilziele sind in F01 beschrieben. Für PI 07 und E01 liegt ein [reversibler Ergänzungsvorschlag für R07.30](nova/R07.30-D-U01-R01.diff) vor. Bitte Einordnung und Rückverweise im nächsten Gesamtstand entscheiden. Es wurde keine zweite Gesamtfassung erzeugt.
2. **Pisolala.** Die bisherige Außenkontur hätte benachbarte Schrift berührt. Die isolierte Regel behält 3 px und 2 px bei und führt den Fokus sichtbar enger. Bitte diesen technischen Unterschied ausdrücklich mit dem freigegebenen Erscheinungsbild abgleichen. Der Zugang Abgleich wurde nicht geändert.
3. **Meldungen und Wortlaut.** BQ-3001/3002 einschließlich Form der Aktionen bleiben offen. [LEXA R01](lexa/LEXA-R01.md), [S02](lexa/LEXA-S02.md) und [S03](lexa/LEXA-S03.md) dokumentieren unter anderem generische Info-Namen, Sprachvererbung, Hinweise auf nicht verfügbare Aktionen, Zeit-/Mengenangaben und die Kindwahl nach einem Zugriffsverlust. Kein eigener Textentscheid.
4. **Tastatur außerhalb der Aktualisierung.** Das erste manuelle Tabben kann in DE 1280/32 bereits vor dem Wechsel einen angeschnittenen Rahmen ergeben. Auch ein weiterer bewusster Tab nach Abschluss berührt in einzelnen Fällen den Fensterrand. Vorher und Nachher sind getrennt dokumentiert. Die automatische Nachführung greift ausschließlich bei der Aktualisierung. Bitte die allgemeine Tab-Führung bei #483 einordnen.
5. **Gültigkeit.** Lokaler Chromium 141 unter Linux, synthetische Familien und emulierte Touch-Eingaben. DE/US, hell/dunkel, 390 × 844, 820 × 1180 und 1280 × 900, 16/24/32 px. Die Wirkung von Freigabeablauf und lokal vorliegendem Widerruf ist ab dem ersten erneuten Prüfanlass belegt. Zustellung des Widerrufs über einen echten Dienst, reale Geräte, Safari und VoiceOver bleiben ungeprüft. Historische Ursachen ohne Originalmessung bleiben offen. #485 ist getrennt.

Kein Merge, keine Veröffentlichung und keine Änderung an TEST, LIVE oder TestFlight.
