# Vorlagenabgleich 0.162 · Übergabe an Atlas 2

Stand: 02.12.2026. Übertragen von Atlas 1 gemäß „Vorab“ des [Auftrags Paket 3, Schritt 3](../konzept/auftrag-atlas-paket3-schritt3.md), Stand nach [PR #349](https://github.com/pahlborn/bis-school-app_src/pull/349). Ausgangspunkt dieses Dokumentations-PRs: `01a998e1fc20453988b8a53641826ac83f0a27e5`.

Diese Übergabe dokumentiert elf Kundenbefunde und drei zugehörige Beobachtungen aus dem ersten Bildvergleich. Sie erteilt keine UI-Abnahme. Die optische Nachbesserung von 0.162 gehört zum Paket S; Atlas 1 setzt sie nicht im Schritt 3 um. Nach dieser einmaligen Übertragung bearbeitet **Atlas 2** die Dateien unter `docs/styleguide/`.

## Quellen und Grenzen

- **App:** 0.162.1-beta, veröffentlichte Quelle `6106e06238b591b8e12401e481dc4bdf6cfd5865`. Am 02.12.2026 um 11:31 UTC frisch über HTTPS geladenes `index.html`, bytegleich zum veröffentlichten Build; SHA256 `50e17e356b1990ea598268828599a12be84a6b3edf737cd9c5f6e1b56ad87767`.
- **Vorlage:** Klickdummy ‚Elternbereich Entwurf‘, Version 197 (Link bei Peter). Sechs relevante HTML-Ansichten wurden am 01.12.2026 um 13:47 UTC gesichert. Eine numerische Version war in der öffentlichen Ansicht nicht sichtbar. Dateiverfügbarkeit und Textextraktion belegen keinen vollständigen visuellen Vergleich.
- **Testdaten:** ausschließlich künstliche Konten und ausdrücklich synthetische Evaluationen. Das öffentliche App-HTML wurde unverändert im Browser gerendert; der gesamte Kontenverkehr wurde in eine lokale Speicher-Replica geleitet. Keine echten Namen, Evaluationen, Startcodes, Passwörter oder Familienzugriffe in diesen Bildern.
- **Erfasste Ansichten:** jeweils vier App- und vier Vorlagenansichten bei 1024 × 768 und 768 × 1024 px, jeweils Ausschnitt und Vollbild. Gezielt visuell angesehen wurden zunächst die unten dokumentierten vier Ausschnitte bei 1024 px. Dies ist **kein vollständiger Zustandsvergleich** und noch keine Handyprüfung.
- **Schriften:** Die Vorlage verwendet Fredoka/Nunito über Google. Nur dieser Schrift-CSS-Aufruf wurde lokal mit den gleichnamigen eingebetteten Schriftdateien der App beantwortet. Die HTML- und Layoutregeln der Vorlage blieben unverändert. Daraus wird keine Pixelgleichheit abgeleitet.

## Einordnung der Kundenbefunde

„Testblocker“ bezeichnet eine blockierte Kundenprüfung oder Abnahme. Eine begrenzte Funktionsbestätigung ist keine Abnahme der gesamten Seite. „Teil von …“ ist die Zuordnung von Atlas zum ausdrücklich zurückgestellten Gesamtbereich, kein zusätzlicher von Peter einzeln erklärter Blocker.

| ID | Befund | Einordnung | Testblocker 0.162 | Zuständigkeit / geltender Stand |
|---|---|---|---|---|
| P02-01 | Im englischen Ladebildschirm steht der Fortschritt noch als „x von x geladen“. | Inhalt/Funktion | Nein; als Textbefund erfasst. | P02-01 = G.5; mit [PR #352](https://github.com/pahlborn/bis-school-app_src/pull/352) freigegeben und in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) umgesetzt. |
| P02-02 | Position und Titelgröße des Eltern-Markenkopfs entsprechen nicht der von Peter gezeigten Kinderansicht. | Gestaltung | Nicht als eigener Testblocker erklärt. | **Die frühere Zielvorgabe ist durch G.4 überholt:** Elternbereich künftig ohne Big-Quest-Titel und Motto des Kindes. Die alte Angleichungsforderung nicht mehr umsetzen. |
| P02-03 | Die Lademeldung steht oberhalb des Markenkopfs statt im vorgesehenen Nachrichtenbereich. | Gestaltung | Nicht als eigener Testblocker erklärt. | Atlas 2 / Paket S: Position und Einordnung der Hinweisleiste erfassen. |
| P02-04 | Zwischen Funktionszeile und „Last sync“ fehlt der gewünschte sichtbare Abstand. | Gestaltung | Nein. | Atlas 2 / Paket S. |
| P02-05 | Die Fachkacheln sind zu groß; zwei sollen nebeneinander passen. | Gestaltung | Nein; Auf-/Zuklappen wurde ansonsten bestätigt. | Atlas 2 / Paket S; auf geeigneter Breite zwei kompakte Kacheln prüfen. |
| P02-06 | Bei jedem Sprachwechsel rutscht der Inhalt ungefähr eine Zeile nach oben. | Inhalt/Funktion | **Ja: Sprachwechselprüfung 3 nicht bestanden.** | P02-06 = G.6; mit [PR #352](https://github.com/pahlborn/bis-school-app_src/pull/352) freigegeben und in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) umgesetzt. Historischer Befund: kleine Verschiebung von Peter beobachtet; damals keine Pixelmessung oder belegte Ursache. |
| P02-07 | Die Hilfekapitel wirken wie eine große weiße Fläche und sind optisch nicht klar getrennt. | Gestaltung | Nein; der konkret geprüfte Hilfe-Konzept-Rückweg wurde bestätigt. | Atlas 2 / Paket S. Keine neue Farb- oder Rahmenlösung durch Atlas 1 festlegen. |
| P02-08 | Der aktive Fokusmodus ist am Schalter optisch nicht erkennbar. | Gestaltung | **Teilblocker von P02-10:** Die aktuelle Einstellung ist nicht nachvollziehbar. | P02-08 = G.7; mit [PR #352](https://github.com/pahlborn/bis-school-app_src/pull/352) freigegeben und in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) umgesetzt. Die weitergehende Gestaltung bleibt bei Atlas 2 / Paket S. Unterschiedliche interne `aria-pressed`-Werte ersetzen keine sichtbare Unterscheidung. |
| P02-09 | Die Rückfrage zum Fokuswechsel erscheint am oberen Bildschirmrand. | Gestaltung | Nicht als eigener Funktionsblocker erklärt; der Abbrechen-Pfad wurde bestätigt. | Atlas 2 / Paket S. Der Screenshot zeigt eine Browser-Bestätigungsrückfrage, keinen zusätzlichen technischen Fehler. Zielposition oder neue Dialogtechnik sind noch nicht entschieden. Peters Angabe „Safari, Dell Laptop“ wurde nicht unabhängig zugeordnet. |
| P02-10 | **Die gesamte Seite „Evaluations & Aufgabensteuerung“ entspricht laut Peter nicht der Vorlage; sie ist unübersichtlich und nicht nachvollziehbar.** | Gestaltung | **Ja, ausdrücklich: weitere praktische Tests dieser gesamten Seite zurückgestellt, bis die UI passt.** | Atlas 2 / Paket S für die Vorlagentreue. Bekannte Einzelbefunde bleiben zugeordnet; zusätzliche Funktionen nicht aus diesem Gesamtbefund erfinden. Funktionale Änderungen in Schritt 3 nur nach dem geltenden Abschnitt G. |
| P02-11 | Auch der Evaluationsbereich entspricht nicht der angeforderten Darstellung. | Gestaltung | **Ja: visuelle Abnahme offen.** | Atlas 2 / Paket S. Peter bestätigt Titel und Kriterien mit Einstufungen als vorhanden; Datum und vollständige Liste wurden nicht ausdrücklich bestätigt. Sein Ausschnitt zeigt eine kompakte Übersichtskarte. Zugehörige Übersicht und separate Liste beim Abgleich unterscheiden. |

## Beobachtungen aus dem Bildvergleich

Diese drei Beobachtungen konkretisieren vorhandene Befunde; sie sind keine weiteren Kundenbefunde.

| ID | Beobachtung | Einordnung | Testblocker / Zuordnung |
|---|---|---|---|
| VA-01 | Die Vorlage ordnet die Aktion der Evaluations-Karte rechts an, trennt die Einträge in Zeilen und gruppiert die Stufensummen rechts. Die aktuelle App zeigt Aktion und Einträge überwiegend untereinander bzw. inline. | Gestaltung | Teil von P02-10/P02-11. |
| VA-02 | Bei 1024 und 768 px ist „Automatisch“ intern aktiv, „Manuell“ inaktiv. Hintergrund, Textfarbe und Rahmen beider Modusflächen sind jedoch identisch: transparent, RGB 93/107/128, kein Rahmen. Die Vorlage hebt den aktiven Modus deutlich hervor. | Gestaltung | Teil von P02-08/P02-10. Keine technische Ursache daraus als bewiesen ableiten. |
| VA-03 | Die separate Evaluations-Vorlage zeigt vier Schritt-Karten und getrennte Evaluations-Karten mit Einstufungen, Wirkungsfläche und Details. Die aktuelle App zeigt eine nummerierte Schritteliste und eine Tabelle. | Gestaltung | Teil von P02-11. |

### Evaluations & Aufgabensteuerung · 1024 px

| Vorlage | Aktuelle App |
|---|---|
| ![Vorlage: kompakte Evaluations-Karte und Aufgabensteuerung](../pruefung/bilder/vorlagenabgleich-0162/vorlage-aufgabensteuerung-1024.png) | ![Aktuelle App mit synthetischen Konten: Evaluations-Karte und Aufgabensteuerung](../pruefung/bilder/vorlagenabgleich-0162/app-aufgabensteuerung-1024.png) |

### Separate Evaluations-Seite · 1024 px

| Vorlage | Aktuelle App |
|---|---|
| ![Vorlage: Übernahmekarte, vier Schritte und Evaluations-Karten](../pruefung/bilder/vorlagenabgleich-0162/vorlage-evaluations-1024.png) | ![Aktuelle App mit synthetischen Evaluationen: Schritteliste und darunter folgende Tabelle](../pruefung/bilder/vorlagenabgleich-0162/app-evaluations-1024.png) |

**Zustandsgrenze:** Die App-Aufnahme entstand nach dem Anlegen synthetischer Evaluationen und enthält deren Bestätigungszustand. Dieser zustandsbedingte Zusatz wird nicht als Abweichung zur normalen Vorlagenliste bewertet. Der gemeinsame Aufbau der Schritteliste und der Datenanzeige bleibt vergleichbar. Fiktive Namen, Beispiele, Platzhalter und Editor-Markierungen sind keine zu übernehmenden Produktinhalte.

## Inhalt/Funktion und Abschnitt G

Die Fassung nach PR #349 enthielt G.1–G.4. Mit Peters Ja wurden durch [PR #352](https://github.com/pahlborn/bis-school-app_src/pull/352) G.5–G.7 ergänzt; diese sind in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) umgesetzt:

| G | Freigegebener Umfang | Einordnung |
|---|---|---|
| G.1 | Fachnamen in beiden Sprachen aus `SUBJECTS`, auch in Evaluations. | Inhalt/Funktion |
| G.2 | Fach-/Gruppenzeilen mit „x von y Quests frei“; „neu“ nur an der Quest und gemäß vorgegebener Hinweisrangfolge. | Inhalt/Funktion |
| G.3 | In „Quests freigeben“ Sammelschalter ein/teils/aus und Quest-Schalter ein/aus; die manuelle Fokusauswahl behält Haken. | Inhalt/Funktion |
| G.4 | Big Quest und Motto nur auf der Kinderstartseite; der Elternbereich beginnt mit seiner Erwachsenen-Kopfzeile. | Inhalt/Funktion |
| G.5 | Ladefortschritt in der eingestellten Sprache (P02-01). | Inhalt/Funktion |
| G.6 | Sprachwechsel ohne Verrutschen; Ursache im PR benannt (P02-06). | Inhalt/Funktion |
| G.7 | Aktiver Fokusmodus sichtbar, mit einem vorhandenen Baustein und ohne neue Farben oder Größen (P02-08). | Inhalt/Funktion |

G.5–G.7 sind mit [PR #352](https://github.com/pahlborn/bis-school-app_src/pull/352) freigegeben und in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) umgesetzt; die frühere Zurückstellung dieser drei Punkte ist damit überholt. Die historischen Befunde bleiben erhalten. Weitergehende Gestaltung und zentrale Bausteine gehören Atlas 2 bzw. Paket S; hier wird keine optische 0.162-Nachbesserung beauftragt.

## Bisherige Prüfungen und offene Abnahme

- Peter hat einzelne Wege bestätigt: Auf-/Zuklappen ansonsten erfolgreich, Browser-Zurück aus „Aufgaben ansehen“, ein Hilfe-Konzept-Rückweg, die Erklärung von BQ-3002 und den Abbrechen-Pfad des Fokuswechsels. Das ist keine Gesamtseitenabnahme.
- Fokusprüfung 7 bleibt ausdrücklich zurückgestellt. Der manuelle Fachvergleich war mit nur einem auswählbaren Fach nicht prüfbar; dies ist allein kein Fehlernachweis.
- Atlas hat Fach-, C/RS-, kombinierte und Zeitraumfilter, Leerfall, Rücksetzen und einen C/M-Mischfall selbst im unveränderten veröffentlichten HTML mit fünf synthetischen Evaluationen aus drei Fächern geprüft: **22/22 Browserfälle in EN/DE bestanden**, keine Seitenfehler. Keine Peter-Bestätigung oder physische Safari-/Dell-Abnahme daraus ableiten. Diese Funktionsprüfung ersetzt keine visuelle Prüfung.
- Der vollständige visuelle Zustandsabgleich bleibt offen, insbesondere passende Normalzustände, weitere Fokus-/Learning-goal-Zustände und schmale Ansichten. Die vorliegenden Ausschnitte sind ausdrücklich Teilbelege.
- „Practise Today“ bleibt bis Paket 5; der im Dummy teilweise verwendete spätere Name wird nicht vorgezogen. Vorläufige Handbuchverweise richten sich nach Peters Entscheidung („Mehr dazu“/„Learn more“ zu passenden Konzeptabschnitten). Die neue Kopfzeilenentscheidung G.4 hat Vorrang vor früheren Aussagen dieses Vergleichs.

**Nächste Zuständigkeit:** Atlas 2 verwendet diese Befunde für die Styleguide-Bestandsaufnahme. Die Umsetzung von Schritt 3 A bis G liegt in [PR #357](https://github.com/pahlborn/bis-school-app_src/pull/357) vor; die vorhandenen App-Bausteine wurden verwendet. Die spätere Kundenabnahme der beanstandeten 0.162-Oberflächen bleibt offen.
