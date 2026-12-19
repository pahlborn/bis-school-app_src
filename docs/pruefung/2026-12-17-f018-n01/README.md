# F-018-US01 · N01 · Übungsstand vor der Evaluation

**Atlas1-BQ für Atlas0-BQ · 17.12.2026 · PI 03 · BQ-PI03-E03 · [Ziel R01](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md)**

**Die Eltern können beide Daten vor dem Öffnen weiterer Details einordnen.** Wenn der letzte belegte Übungsstand vor der jüngsten passenden Schulevaluation liegt, erscheint er als erste Station. Der spätere Schulwert steht darunter. Der Treffertext bezieht sich auf die frühere Übung. Die Karte zieht keine Entwicklungslinie zwischen beiden Quellen.

[Auftrag N01](https://github.com/pahlborn/bis-school-app_src/pull/462#issuecomment-7799412017) · [A01](https://github.com/pahlborn/bis-school-app_src/blob/b069ca9286cc5ff9671b45d80a51c1681441fc46/docs/konzept/entscheidungen/440/F-018-R02-A01.md) · [Kriterien](https://github.com/pahlborn/bis-school-app_src/blob/eac764a4512eab8c4416562c1caee8c1a4c3aa9e/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-R01.md) · [Freigabe F01](https://github.com/pahlborn/bis-school-app_src/blob/1e152434d2daf87c8d1e603e7a58fcf7a1226e6f/docs/konzept/entscheidungen/440/F-018-US01-Z06-A-F01.md) · [Vorprüfung](https://github.com/pahlborn/bis-school-app_src/pull/462#issuecomment-7801079975) · [bisherige elf Fälle und Z06](../2026-12-16-f018-r02/README.md)

## Prüfstände und Zuständigkeit

Die [Rückgabe von #467](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7800540748) ging dem Start von N01 voraus. [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), Auftrag und Entscheidungstexte wurden als geprüfte Volltexte an Nova, LEXA, Argus und Sentinel übergeben. Alle bestätigten den Stand. Die technische Abnahme und die Entscheidung über die Integration liegen bei Atlas0-BQ.

| Stand | SHA-256 der index.html im Quellbaum |
|---|---|
| [Vorher · #462 bei 0424d0ea](https://github.com/pahlborn/bis-school-app_src/commit/0424d0ea4ae18db1bcba8e50ac3ef53762384f34) | `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3` |
| [N · #462 bei b9c5f6b](https://github.com/pahlborn/bis-school-app_src/commit/b9c5f6baf592b42b143f3e4af06000c5109712d9) | `41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598` |
| [Paket A · #469 bei 07d78aa2](https://github.com/pahlborn/bis-school-app_src/commit/07d78aa20f405febb91826bbf759e8f0414bdedb) | `800f314845bde9ca2223313f48ec832d7b55f056f5e9a82248737e243cd1ce29` |
| J · gemeinsame lokale Probe, keine Änderung von #469 | `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d` |

Der maßgebliche [Gesamtstyleguide R07.11](https://github.com/pahlborn/bis-school-app_src/blob/ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.11.html) hat SHA-256 `0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c`. Er enthält die drei neuen Karten. R07.10 dient dem Bestandsvergleich. #460, #466 sowie die Bewertungs-, Zähl-, Ziel-, Speicher- und Synchronisationsregeln sind unverändert. Zwischen der Basis von #462 und main `793b95c5` änderten sich ausschließlich Dokumente. Die öffentliche TEST-Fassung `1adb86cd` wurde nur gelesen.

## Z · fachlicher Nutzen und S · sichtbare Umsetzung

[Vorher und nachher in vier Bildspalten](nova/Nova.md) · [Vorher im Replay](atlas/red.log) · [Wiederholung](atlas/green.log). Stichtag 16.12.2026, Schule C am 12.12., sechs richtige Erstversuche auf Klassenniveau, M. Synthetische Eingaben ausschließlich im Test.

| Fall | Z · Soll und beobachtetes Ergebnis | S · Vorher und beobachtetes Ergebnis auf N und J |
|---|---|---|
| A1 | 10.12. vor 12.12., 6/6 und 100 % gehören zur Übung. Die Aussage benennt den Zeitraum vor der Evaluation in DE und US. | Bisher undatiertes aktuelles M nach C. Nun datiertes gefülltes M vor datiertem umrandetem C. Zwei getrennte Marker. |
| A2 | 25.11., genau 21 Tage. M bleibt M. | Statt undatiertem M nach C jetzt beide Daten in der richtigen Reihenfolge, Punkt ohne Pausensymbol. |
| A3 | 24.11., 22 Tage. Die Pause ändert keine Einstufung. | Statt November nach Dezember jetzt der letzte Übungsstand mit Datum und Sichel vor C. Kein Stern. |
| A4 | Gleicher, späterer, fremder oder unbekannter Bezug, ungültige oder künftige Werte und weniger als sechs Einträge begründen keine frühere eigene Stufe. Die reguläre Zielhistorie bleibt erhalten. | Quellen, Treffer und Pausendarstellung kommen aus den vorhandenen Daten. Datum im Übungsdetail, Vorname oder neutrale Formulierung, wechselnde Stufen und Teiltreffer. Schulquelle, Tastatur, Fokus und Kindwechsel separat geprüft. |

Die Datumsprüfung nutzt den bestehenden letzten Übungstag sowie die für dieses Thema gewerteten Einträge. Sie schließt gemischte Datensätze mit unklaren Wertungstagen aus. Ein späterer Tipp, ein Beispiel oder eine Wiederholung allein verschiebt den Zeitpunkt nicht. Eine vorab gezeigte Lösung kann als gewerteter Eintrag zählen. Bei unvollständig belegten Erstversuchen beschreibt der Treffertext die Wertung. Der [Anwendungscode](../../../index.html) enthält keine Fallauswahl oder Testuhr.

**Unterschiede zur Vorlage.** Der offene Lernzielstatus bleibt als eigener geschlossener Aufklapper nach dem Ergebnis erreichbar. Die Markierung im Fuß bezieht sich auf das tatsächlich zugewiesene Ziel. Die vorhandene Elternhilfe und die Quellenverknüpfung bleiben nutzbar. Der Vorlagenhinweis „In Entwicklung“ gehört zum Muster. Vergrößerte Einstufungsfelder behalten gemäß R02 die gleiche Höhe. Die zusätzliche äußere Themenzeile von #469 verändert die natürliche Innenbreite. Nova vergleicht deshalb zusätzlich gleiche Kartenbreiten.

**A4 und Freigabegrenze.** Beim direkten Fach- oder Themenlink sperrt N die Karte für reine Schulfreigaben mit der vorhandenen Lernberechtigung. In der alten Fächerübersicht von #462 allein kann eine solche Freigabe weiterhin einen Übungswert im zugänglichen Fachnamen lesen. Dieser bereits in #467 untersuchte Befund liegt außerhalb der Themenkarte. [N allein](argus/uebersicht-neu.log) zeigt sieben Fachschaltflächen, [J mit #469](argus/uebersicht-beide.log) zeigt dieser Rolle keine. Die gemeinsame Berechtigungsprüfung setzt beide Korrekturen voraus. Atlas0-BQ sollte diese Abhängigkeit bei der Integrationsreihenfolge berücksichtigen.

## Nachweise und Grenzen

| Prüfbereich | N · #462 | J · mit #469 |
|---|---|---|
| [Nova](nova/Nova.md) | 224 Karten, 944 einzeln geöffnete Details, 0 horizontale Überläufe | dieselben 224 und 944, Verlauf und Detailmessungen bei gleicher Breite identisch |
| [LEXA](lexa/README.md) | 24/24 Sprachansichten, 34 Replay-Ansichten, zusätzliche Tippkontrolle. R07.2 mit 22 Vergleichen, 14 Quellen und 44 Varianten | gleicher Sprachbefund, zusätzlich 32/32 Texte für #469 |
| [Argus](argus/README.md) | 28 Eingaben und 11 Zusatzvarianten je viermal, 12/12 Themenzugriffe, Vorbehalt RA5 zur Übersicht | dieselben Proben, RA5 in der Kombination geschlossen |
| [Sentinel](sentinel/README.md) | 6/6 Zeitfälle und 267/267 Datensätze zu Rollen, Rückwegen, Gegenproben und Bedienung | 6/6 und 267/267 |
| Elf bisherige Fälle · 390/820/1280 px, DE/US, hell/dunkel, 100/150 % | [264/264 mit Z und S](atlas/matrix-N.tsv) | [264/264 mit Z und S](atlas/matrix-J.tsv) |
| Z06 · fremde, fehlende und ausstehende Quelle, Namen, Stufen, Lösung, gekürztes Protokoll und Pause | [18/18](atlas/exceptions-N.tsv) | [18/18](atlas/exceptions-J.tsv) |
| Gezielte Tests | [100/100](atlas/target.log) inklusive F-018, #446, #457, Stand 7 und Quellschutz | [40/40](atlas/joint.log) F-018, dazu [188 Prüfungen und Katalog](atlas/f17final.log) aus #469 |
| Lokaler Testbau mit Inhaltsprüfung | [bestanden am Codecommit](atlas/checkbuild.log) | [bestanden im lokalen Entwurf](atlas/buildJ.log) |

[Reproduktion und Zuordnung der Protokolle](Probe.md) · [gemeinsamer Bedienweg](atlas/weg2.log). Auf J zeigten alle zwölf Kombinationen von Tag, Sprache und Breite dasselbe M auf der Übersicht und in der Themenzeile. Öffnen per Leertaste zeigte M vor C mit beiden Daten. Nach Schließen und Rückkehr hatte die richtige Fachschaltfläche den Fokus und denselben Übungsstand. Die Familie kann ein echtes offenes Ziel und die berechtigte Quelle weiter untersuchen.

Die vollständigen CI-Ergebnisse des Nachweisstands werden am [PR #462](https://github.com/pahlborn/bis-school-app_src/pull/462) festgehalten.

### Erstläufe und Wiederholungen

- Vorher scheiterten drei von drei Reihenfolgen im Replay und sechs von sechs Sprachfällen im Browser. Die Einstufungen selbst stimmten. Der gleiche [Prüfvergleich](atlas/red.inc) besteht auf N.
- Im ersten Entwurf wurde die Einzahl bei fehlendem Erstversuchsbeleg nachgebessert. Ein Rollenpilot über einen Dateistandwechsel dient ausschließlich der Fehlersuche. Die abschließenden Läufe verwenden feste Quellprüfsummen.
- Am Zwischenstand `fd78f5ac` erkannten Argus und Sentinel die fehlerhafte Zuordnung nach späteren reinen Hilfen. [Dauerhafter Test vor Filterkorrektur](atlas/hint-red.log) mit 38/39, anschließend auch mit Tipp und Beispiel erfolgreich. Die Rollenprüfungen und der Bildschirmvergleich wurden auf N und J wiederholt.
- Der erste [Zusatztest für den gemeinsamen Weg](atlas/weg-pilot.log) setzte für die letzte Station `display:none` am Pseudoelement voraus. Chromium erzeugt bei `content:none` trotz des berechneten Werts `block` kein Element. Der [korrigierte Test](weg.mjs) erkennt beide Arten, die Linie auszuschließen. 12/12 bestanden. Sentinel prüfte auch eine künstliche Verbindung als Gegenprobe.
- Der erste Rollenlauf auf N brach nach 233 Kontrollen bei der Aufnahme einer bereits verlassenen Karte ab. Sentinel zog den Aufnahmezeitpunkt vor und wiederholte den kompletten Lauf. Details zu den Prüfaufbauten und ihren Grenzen stehen in den vier Rollenberichten.

Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Synthetische Konten, Ereignisse und Schultexte. Die Bildschirmbreiten, Farbschemata und Schriftvergrößerungen sind simuliert. Keine Aussage über echte Geräte, Safari oder VoiceOver. Die gemeinsame Probe belegt den lokal erzeugten Quellstand. Für eine spätere Integration ist der tatsächliche gemeinsame Commit gesondert zu prüfen. Kein Merge, keine Auslieferung.
