# Lieferung 6 · E1 / F-007 · 08.12.2026

**Der ersetzende E1-Auftrag ist im Kandidaten 0.166.0-beta technisch umgesetzt. 52 verschiedene betroffene Fälle sind begrenzt grün geprüft.** Die vollständige Standard-CI auf dem abschließenden Integrationshead und die Abnahme folgen separat. Die übrigen offenen Punkte aus dem [Hinweisfarben-Nachtrag](../hinweisfarben-20261208/README.md), insbesondere der tatsächliche C2-Kontrastfehler und die Schriftabgrenzung, bleiben bestehen.

Peter hat am 08.12. ausdrücklich auf die Untersuchung der ursprünglichen Geräteursache verzichtet. Seine Einordnung als ältere Einträge vom 23./25.11. ist eine Kundenangabe, keine beobachtete Geräteanalyse dieser Umsetzung. Es wurden keine Kennungen, Schlüssel oder weiteren Ursachendetails angefordert. Der [datierte ersetzende Auftrag](../../../konzept/auftrag-atlas-app-angleich-lieferung6.md) und F-007 im Fehler-Backlog sind entsprechend ergänzt; historische Nachweise bleiben unverändert.

## Die sechs Regeln

| Regel | Umgesetztes und geprüftes Verhalten |
| --- | --- |
| Nur zuletzt beobachteter Abgleich | Eltern lesen ausschließlich die tatsächlich gespeicherte aktuelle Beobachtung. Zwölf ältere gemischte Verlaufseinträge allein erzeugen **0 Meldungen und 0 Elternzeilen**. Kein Datums- oder Altersgrenzwert. |
| Späterer erfolgreicher Bereichsabgleich | Erst eine tatsächlich vollständige erfolgreiche Beobachtung desselben Bereichs erledigt dessen Meldung. Andere Bereiche, fehlgeschlagene, ausgelassene, ausstehende oder unvollständige Versuche belegen keine Erledigung. |
| Gleiche Zählung und Liste | Kopfzeile und Elternliste verwenden dieselbe berechtigte ungelesene Menge, einschließlich nach „Erledigt“. Ein zusätzlicher abweichender Schweregradfilter entfällt in dieser Anzeige. |
| Tatsächlicher Grund | Alle tatsächlichen Gründe des bestehenden Erzeugers sind beschrieben. Ein bislang fehlender Anzeigeeintrag wird nicht mehr als „unknown“ dargestellt. Fehlt im Erzeugerbericht ein Grund, lautet die technische Diagnose ehrlich „Ablehnung ohne Grund“; keine erfundene Ursache. |
| Sicherheitsprüfung unverändert | Annahme-, Validierungs-, Zugangs- und Bereichsrechte bleiben unverändert. Die geänderte Vollständigkeitsangabe ist Beobachtungsmetadatum. Es werden keine Sicherheits- oder Lerneinträge geändert, um eine Meldung zu beseitigen. |
| „Erledigt“ bleibt | Die gerätelokale Lesebestätigung gilt nur für die angemeldete Person und die tatsächlich gezeigte Beobachtung. Neuladen erhält sie; eine neue Beobachtung erscheint wieder. Ein alter Knopf nach Sitzungs-/Rechtewechsel quittiert nichts. |

**„Erledigt nach Bereichserfolg“ beschreibt den Lebenszyklus der Meldung. Es behauptet nicht, dass der ursprünglich zurückgewiesene Inhalt später übernommen oder repariert wurde.**

Gespeicherter Verlauf und technische Angaben werden ausschließlich für tatsächlich berechtigte Admins innerhalb ihrer unveränderten Bereichsrechte gerendert. Ein geschlossenes oder verstecktes Aufklappelement reicht dafür nicht: Für Eltern und Lehrkräfte fehlen diese Inhalte im DOM, auch über direkte Routen und nach Rollenwechsel. Beim Abmelden verschwindet privilegierter DOM-Inhalt. Die echte Adminroute belegt zwölf ältere Einträge und zusätzlich den bisherigen Verlaufshöchstbestand von 1.000 Einträgen. Der bestehende Höchstbestand bleibt bestehen; es gibt keine neue Verlaufslöschung oder V2-Migration.

Eine spätere globale Beobachtung und die Erledigung eines bestimmten Bereichs sind getrennte Fakten. Ein Bericht zu einem anderen Bereich kann die zuletzt gezeigte Elternmenge ändern, bestätigt aber keine Erledigung des vorherigen Bereichs. Fehlt ein tatsächlicher Bericht, wird daraus keine erfolgreiche Beobachtung erfunden. Alter Verlauf ohne beobachtbare Reihenfolge bleibt in der Admin-Diagnose ehrlich als unbekannter früherer Status gekennzeichnet.

## Kleiner tatsächlicher Nachweis

Ausschließlich synthetisches Kind und bestehende lokale Produkt-Fixtures; keine echten Kinderdaten oder technischen Kennungen in den Bildern. Die neue Ablehnung entsteht im tatsächlichen bestehenden Leserpfad, nicht durch eine ähnliche Nachbauoberfläche.

| Tatsächlicher Zustand | Elternmeldung | Elternliste | Erhaltener Verlauf |
| --- | ---: | ---: | ---: |
| Nur zwölf ältere gemischte Einträge | 0 | 0 | 12 |
| Neue tatsächlich beobachtete Ablehnung | 1 | 1 | 13 |
| Danach vollständiger erfolgreicher Abgleich desselben Bereichs | 0 | 0 | 13 |

| Originalzustand | 390px | 820px |
| --- | --- | --- |
| Nur alter Verlauf | ![Alter Verlauf · 390](old-history-header-390.png) | ![Alter Verlauf · 820](old-history-header-820.png) |
| Neue Ablehnung | ![Neue Ablehnung · 390](new-rejection-header-390.png) | ![Neue Ablehnung · 820](new-rejection-header-820.png) |
| Späterer Bereichserfolg | ![Bereichserfolg · 390](later-success-header-390.png) | ![Bereichserfolg · 820](later-success-header-820.png) |
| Tatsächliche neue Detailzeile | ![Neue Detailzeile · 390](new-rejection-details-390.png) | ![Neue Detailzeile · 820](new-rejection-details-820.png) |

Alle acht PNGs sind unveränderte Browseroriginale der tatsächlichen Elemente. Keine Masken, Retusche oder nachträgliche Bildbearbeitung. [Unveränderte Capture-Metadaten](metadata.json) enthalten Quell-/Harnesshashes, tatsächliche Browser-Version, Viewport, UTC-Aufnahmezeiten und Originalhashes. Die sichtbaren Zeitangaben verwenden die lokale Browserdarstellung. Dies ist Browseremulation, kein physischer iPad-/Safari-Nachweis.

Die Aufnahmen sind ausdrücklich an den Produkt-/Test-/Harness-/Notiz-Freeze **`d3430d3eaacd93644c494640825291c5724f82ad`** gebunden. Eine anschließend gezielt geprüfte unvollständige aktuelle Beobachtung hätte dort noch fälschlich als vollständig gegolten. Die echte Gegenprobe war zunächst rot. **`a03afa209e4cc122a46991fcf309b0dc4a27f435`** verschärft ausschließlich dieses Vollständigkeitsmetadatum und ergänzt die genaue Gegenprobe sowie ihre bytegebundene Inverse. Die gleichen tatsächlichen Standardzustände bestehen danach erneut; Renderer, Farben, Texte, übriger Beobachtungszustand und Capture-Harness bleiben bytegleich. Die [Quellenäquivalenz](source-equivalence.json) begründet die Weiterverwendung der unveränderten normalen Aufnahmen. Kein altes Original wird auf den späteren Commit umbeschriftet.

## Tests, Quellen und Grenzen

**52 verschiedene Fälle grün:** E1-Modul 5, E1-Browser 3, bestehende Abgleichbrücke 10, Diagnose-Leser 4, L6-Browser 7, strikter UI-Erhalt 1, bisherige moderne Diagnose 5, Lesebestätigungs-Modul 3, Version 12 sowie je ein gezielter bestehender Abgleich- und Familienfassungsfall. Nach der engen letzten Vollständigkeitskorrektur bestehen die gesamten betroffenen Brücken-/E1-Gruppen erneut: **18/18**. Der zusätzliche englische aktuelle Meldungs-/Lesebestätigungsfall besteht ebenfalls. [Tatsächliche Befehle und Zählungen](test-results.json).

Die früheren exakten Quell-/CSS-Inversen und ihre Gegenproben bleiben erhalten. Die neue E1-Inverse erlaubt ausschließlich die konkreten geänderten Funktionen und Beobachtungsmetadaten und bindet alle übrigen Bytes. Der UI-Erhaltsvergleich prüft die vollständige alte und neue statische BQ-3002-Hilfekarte, bevor er nur diesen autorisierten Textwechsel projiziert; eine neue Gegenprobe erkennt einen versteckten Absatz. Kein beliebiger Diagnosebereich wird ausgenommen. Alte E2-Verlaufsprüfungen liegen auf dem tatsächlichen Adminweg; Elternzählung und Elternliste werden weiterhin vollständig geprüft. Der Standardbefehl wurde ausschließlich um eine Browser-Testdatei ergänzt; das neue Modul wird durch die bestehende Modultest-Auswahl erfasst. Keine neuen Skips, erhöhten Zeitgrenzen oder gelockerten Prüfungen.

Die erste rote Vorbereitung, die frühere vollständige Hilfekarten-Prüfung gegen den neuen freigegebenen Wortlaut, der bereits weitergelaufene letzte Bericht im alten großen Lebenszyklus-Test und die gezielte Vollständigkeits-Gegenprobe bleiben im [Fehlerverlauf](fail-history.json) dokumentiert. Es wurde keine Geräteursache daraus abgeleitet.

Main **`bba861599b10c4de80cc4913a69e0cdcea40af2f`** ist per normalem Merge **`b5f2eb0209d0a8182df8816d4a01900bc1e0e1e2`** mit den Eltern `d3c070367216586ad27472843ab04b5ad57e5e35` und genau diesem Main integriert. Das bringt nur dessen zehn Planungszeilen; V2 wird nicht umgesetzt. Alle **520 geschützten Dateien** entsprechen bytegenau Main; frühere Bild- und Prüfnachweise bleiben unverändert. Keine Veröffentlichung und kein Merge nach Main. Eine vollständige Standard-CI wurde lokal nicht doppelt ausgeführt; sie folgt auf dem endgültigen Integrationshead.
