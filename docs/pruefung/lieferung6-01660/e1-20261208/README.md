# Lieferung 6 · E1 / F-007 · 08.12.2026

**Der aktuelle Main ist normal integriert; BQ-3002 verwendet im Kandidaten 0.166.0-beta jetzt den ausdrücklich freigegebenen Knopftext Ausblenden/Hide.** Die aktuelle enge Prüfung und die älteren Prüfstände sind unten getrennt dokumentiert. Vollständige Standard-CI auf dem abschließenden Integrationshead und unabhängige Schlussprüfung stehen noch aus; E1 ist nicht geschlossen. Main korrigiert die zentrale Honig-Feldrahmenfarbe. Die tatsächliche berechnete Kontrastprüfung der aktuellen App und die kanonische Vordergrundfrage bleiben separat offen; der [Hinweisfarben-Nachtrag](../hinweisfarben-20261208/README.md) dokumentiert den früheren Stand.

Peter hat am 08.12. ausdrücklich auf die Untersuchung der ursprünglichen Geräteursache verzichtet. Seine Einordnung als ältere Einträge vom 23./25.11. ist eine Kundenangabe, keine beobachtete Geräteanalyse dieser Umsetzung. Es wurden keine Kennungen, Schlüssel oder weiteren Ursachendetails angefordert. Der neue Entscheid vom 10.12. weist eine Ursachenanalyse dem nächsten Auftrag zu; sie ist kein Teil dieser E1-Integration. Der [datierte ersetzende Auftrag](../../../konzept/auftrag-atlas-app-angleich-lieferung6.md) und F-007 im Fehler-Backlog sind entsprechend ergänzt; historische Nachweise bleiben unverändert.

## Die sechs Regeln

| Regel | Umgesetztes und geprüftes Verhalten |
| --- | --- |
| Nur zuletzt beobachteter Abgleich | Eltern lesen ausschließlich die tatsächlich gespeicherte aktuelle Beobachtung. Zwölf ältere gemischte Verlaufseinträge allein erzeugen **0 Meldungen und 0 Elternzeilen**. Kein Datums- oder Altersgrenzwert. |
| Späterer erfolgreicher Bereichsabgleich | Erst eine tatsächlich vollständige erfolgreiche Beobachtung desselben Bereichs erledigt dessen Meldung. Andere Bereiche, fehlgeschlagene, ausgelassene, ausstehende oder unvollständige Versuche belegen keine Erledigung. |
| Gleiche Zählung und Liste | Kopfzeile und Elternliste verwenden dieselbe berechtigte ungelesene Menge, einschließlich nach „Ausblenden“. Ein zusätzlicher abweichender Schweregradfilter entfällt in dieser Anzeige. |
| Tatsächlicher Grund | Alle tatsächlichen Gründe des bestehenden Erzeugers sind beschrieben. Ein bislang fehlender Anzeigeeintrag wird nicht mehr als „unknown“ dargestellt. Fehlt im Erzeugerbericht ein Grund, lautet die technische Diagnose ehrlich „Ablehnung ohne Grund“; keine erfundene Ursache. |
| Sicherheitsprüfung unverändert | Annahme-, Validierungs-, Zugangs- und Bereichsrechte bleiben unverändert. Die geänderte Vollständigkeitsangabe ist Beobachtungsmetadatum. Es werden keine Sicherheits- oder Lerneinträge geändert, um eine Meldung zu beseitigen. |
| Lokale Lesebestätigung bleibt | Die gerätelokale Lesebestätigung gilt nur für die angemeldete Person und die tatsächlich gezeigte Beobachtung. Neuladen erhält sie; eine neue Beobachtung erscheint wieder. Ein alter Knopf nach Sitzungs-/Rechtewechsel quittiert nichts. |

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

### Aktueller Main und freigegebener Wortlaut · 10.12.2026

Main `43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb` ist durch normalen Merge `e9207249adaf0665c1f24378b10d88ee56836243` mit den Eltern `546ec571a7c9434dfcf40f56d3f5bf7136275125` und genau diesem Main integriert. Der einzige Inhaltskonflikt im Fehler-Backlog ist durch Erhalt beider Eintragsfolgen aufgelöst. Die neuen Main-Entscheide, die Verzichtserklärung vom 08.12. und der noch ausstehende E1-Abschluss bleiben zeitlich unterscheidbar. Eine Ursachenanalyse ist nicht erledigt; sie gehört laut Nachtrag zum nächsten Auftrag.

Der Knopf heißt jetzt **Ausblenden / Hide**. Unter „Was Sie tun können“ steht nach dem unveränderten einleitenden Hinweis exakt: **Mit „Ausblenden“ verschwindet die Meldung aus der Kopfzeile. Behoben ist damit nichts; der Eintrag bleibt für den Admin gespeichert.** Die englische Fassung erklärt dasselbe. Ausschließlich dieser Wortlaut und die Beschriftung ändern sich; die gerätelokale Lesebestätigung, Bereichs-/Sitzungsgrenzen, aktuelle Zählung und Admin-Historie bleiben gleich. Die 57 Moduldateien entsprechen bytegenau dem vorherigen Freeze; die sechs Sicherheitsmodule weiterhin dem Ausgangsstand. Aktive Handbuch- und Veröffentlichungsnotizen nennen den neuen Knopftext.

Alle 520 geschützten Styleguide-Dateien entsprechen bytegenau Main `43874bf`; sie wurden lokal nicht bearbeitet. Der zentrale Honig-Feldrahmen ist dort `#927d4b`, hinzu kommt der zentrale Demonstrationsbaustein für Abzeichen mit Begründung. Die exakten CSS-Inversen kehren nur diese konkreten neuen Main-Bytes zusätzlich um und schützen weiterhin alle ursprünglichen Bytes. Die Feldrahmen-Gegenprobe zielt auf den neuen tatsächlichen Wert. Daraus folgt noch kein gemessener Kontrast der aktuellen App und keine Entscheidung zur Vordergrundausnahme.

**Aktueller enger Nachlauf: 20 verschiedene Fälle.** Der erste Nachlauf bestand 18/20: drei Wortlaut-/Lesebestätigungs-/Hilfetextfälle, vier exakte Quell-/CSS-/Rollen-/Zählungs-/Vollständigkeitswachen und elf Versionsfälle. Der ursprüngliche Auto-Update-Versionsfall erreichte seine bestehende 10-Sekunden-Grenze; im UI-Erhaltsfall war Word of the Day auf der Altseite geöffnet und auf der Neuseite geschlossen. Beide unveränderten Fälle bestanden anschließend jeweils einmal isoliert mit ihren ursprünglichen Aussagen und Zeitgrenzen. Insgesamt sind das **22 Ausführungen für 20 Fälle**, für jeden liegt eine grüne Beobachtung vor. Die zwei ersten roten Belege bleiben erhalten; eine Ursache wird nicht behauptet und es gibt keinen durchgehend grünen ursprünglichen 20-Fälle-Lauf. Keine Skips, erhöhten Zeitgrenzen oder abgeschwächten Aussagen. Die Wortlautprüfungen lesen die tatsächlichen deutschen und englischen Hilfetexte und Knöpfe; die Hilfewachen erkennen weiterhin versteckte Absätze, zusätzliche Absätze und versteckten Zusatztext. Alle gemessenen Quelldateien waren vor und nach jedem Lauf identisch.

Die älteren 55 fokussierten Fälle und die unabhängigen 42 Fälle gehören zum Stand `546ec57`. Ein vollständiger Lauf dieses Standes ist ein eigener Prüfstand und bestätigt keinen späteren Head. Auch der nachstehende aktuelle enge Nachlauf ist keine vollständige Schluss-CI. [Korrektur- und Integrationsprüfergebnisse](correction-results.json).

Die acht Aufnahmen bleiben unverändert historische Originale an `d3430d3`. Ihr damaliger Wortlaut Erledigt/Done wird nicht umbeschriftet; sie sind kein Bildnachweis der neuesten Beschriftung oder der neuesten zentralen Farben. Es gibt keine neue Aufnahmeserie.

### Korrektur nach der ersten Standard-CI

Der erste vollständige Standardlauf auf `a58fe1c4c9965f1bdbcb67ecc2a0ba4f8def7994` endete mit **1.462 Fällen: 1.447 bestanden, 15 fehlgeschlagen**, ohne Abbruch oder Skip. Die Fehlergruppen waren zehn bestehende Konto-/Kind-/Familiendaten-Löschprüfungen mit verbliebenen Beobachtungsreferenzen, vier geräteweite Namespace-/exakte Scannerprüfungen und ein bestehender Kopfzeilenfall. Der damalige Kopfzeilenfehler wurde lokal nicht reproduziert; eine eindeutige Ursache dieses CI-Falls wird nicht behauptet.

Die enge Korrektur ergänzt die aktuellen Beobachtungszeilen und Bereichsstatus an den **bestehenden autorisierten lokalen Löschgrenzen**. Gemeinsam benötigte und fremde Bereiche sowie deren aktuelle Meldungen, Status und Verlauf bleiben erhalten. Die bestehenden Löschpfade bestimmen weiterhin, welche eigenen historischen Daten entfernt werden. Es gibt keine globale Leerung und keine Löschung aufgrund fehlgeschlagener, ausgelassener oder unberechtigter Versuche. Ein späterer expliziter Bericht über einen gelöschten Bereich legt dessen entfernten Beobachtungsstatus nicht wieder an.

Das neue lokale Metadatum ist außerdem als geräteweiter Speicher registriert. Die Scanner verlangen diesen Eintrag und behalten sowohl die bisherige Token-Gegenprobe als auch eine zusätzliche Gegenprobe für den fehlenden Metadateneintrag. Der Kopfzeilentest bewahrt den Nachweis der tatsächlichen Zurückweisung des entfernten Geräts im Verlauf und prüft anschließend einen frischen synthetischen Leserbericht in der tatsächlichen deutschen und englischen Kopfzeile. Die deutsche Prüfung verlangt die korrekte Einzahl oder Mehrzahl; eine ungültige Zwischenform wird ausdrücklich zurückgewiesen. Keine ursprüngliche Testdeklaration wurde entfernt.

**Fokussierter Korrekturstand vor dem aktuellen Main-Merge (`546ec57`): 55 verschiedene Fälle, 55 bestanden, 0 fehlgeschlagen, 0 abgebrochen, 0 übersprungen.** Enthalten sind 34 Lösch-/Export-/Erhaltungsfälle, acht Bau-/Namespace-/Scanner-/Kopfzeilenfälle, elf E1-/UI-Fälle und zwei Reinheits-/moderne Löschfälle. Die Befehle, Laufzeiten, technische Quellbindung und Zählungen stehen in [Korrektur-Prüfergebnisse](correction-results.json). Alle erfassten Quelldateien waren vor und nach jedem Lauf identisch. Die sechs Sicherheitsmodule bleiben bytegleich zum Ausgangsstand; die exakten Inversen und ihre Gegenproben bleiben aktiv. Diese 55 Fälle werden weder zu den älteren Prüfzahlen addiert noch als vollständige Standard-CI ausgegeben.

Die acht Originalaufnahmen und ihre Metadaten bleiben unverändert an `d3430d3` gebunden. Die Korrektur betrifft Löschgrenzen, Metadatenregistrierung und Prüffixtures; sie erzeugt keine neue Aufnahmeserie und beschriftet keine alten Bilder um. Version und unveröffentlichter Entwurfsstatus bleiben unverändert. Der aktuelle Integrationshead benötigt noch die vollständige Standard-CI und unabhängige Schlussprüfung; die damalige unabhängige Delta-Prüfung auf `546ec57` bestand 42/42.

### Ursprünglicher begrenzter Nachweis vom 08.12.2026

**Damals 52 verschiedene Fälle grün:** E1-Modul 5, E1-Browser 3, bestehende Abgleichbrücke 10, Diagnose-Leser 4, L6-Browser 7, strikter UI-Erhalt 1, bisherige moderne Diagnose 5, Lesebestätigungs-Modul 3, Version 12 sowie je ein gezielter bestehender Abgleich- und Familienfassungsfall. Nach der engen letzten Vollständigkeitskorrektur bestanden die gesamten betroffenen Brücken-/E1-Gruppen erneut: **18/18**. Der zusätzliche englische aktuelle Meldungs-/Lesebestätigungsfall bestand ebenfalls. [Unveränderte damalige Befehle und Zählungen](test-results.json). Das war kein Nachweis einer grünen vollständigen Standard-CI.

Die früheren exakten Quell-/CSS-Inversen und ihre Gegenproben bleiben erhalten. Die neue E1-Inverse erlaubt ausschließlich die konkreten geänderten Funktionen und Beobachtungsmetadaten und bindet alle übrigen Bytes. Der UI-Erhaltsvergleich prüft die vollständige alte und neue statische BQ-3002-Hilfekarte, bevor er nur diesen autorisierten Textwechsel projiziert; eine neue Gegenprobe erkennt einen versteckten Absatz. Kein beliebiger Diagnosebereich wird ausgenommen. Alte E2-Verlaufsprüfungen liegen auf dem tatsächlichen Adminweg; Elternzählung und Elternliste werden weiterhin vollständig geprüft. Der Standardbefehl wurde ausschließlich um eine Browser-Testdatei ergänzt; das neue Modul wird durch die bestehende Modultest-Auswahl erfasst. Keine neuen Skips, erhöhten Zeitgrenzen oder gelockerten Prüfungen.

Die erste rote Vorbereitung, die frühere vollständige Hilfekarten-Prüfung gegen den neuen freigegebenen Wortlaut, der bereits weitergelaufene letzte Bericht im alten großen Lebenszyklus-Test und die gezielte Vollständigkeits-Gegenprobe bleiben im [Fehlerverlauf](fail-history.json) dokumentiert. Es wurde keine Geräteursache daraus abgeleitet.

Beim ursprünglichen E1-Freeze wurde Main **`bba861599b10c4de80cc4913a69e0cdcea40af2f`** per normalem Merge **`b5f2eb0209d0a8182df8816d4a01900bc1e0e1e2`** mit den Eltern `d3c070367216586ad27472843ab04b5ad57e5e35` und genau diesem Main integriert. Das brachte nur dessen zehn Planungszeilen; V2 wurde nicht umgesetzt. Damals entsprachen alle **520 geschützten Dateien** bytegenau diesem Main; der neue Merge ist oben dokumentiert. Frühere Bild- und Prüfnachweise bleiben unverändert. Keine Veröffentlichung und kein Merge nach Main. Die vollständige Standard-CI wurde lokal nicht wiederholt; der abschließende vollständige Lauf folgt auf dem endgültigen Integrationshead.
