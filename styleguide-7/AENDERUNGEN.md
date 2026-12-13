# Big Quest · Styleguide Stand 7 · Entwurf 1

12. Dezember 2026 · Zur Abstimmung · Seite 2, Quest-Karte

[Interaktiver Vergleich](index.html) · [Bisheriger Styleguide](../styleguide/index.html#seite-2) · [Bisherige Darstellung](../styleguide/lieferung2-23.js)

Grundlage ist Stand 6 vom 7. Dezember 2026 und Big Quest 0.166.5-beta (bf8c8fd9597af1b99012854121ac4d8debd6bf15). Stand 6 bleibt gültig. Dieser Nachtrag betrifft nur die Quest-Karte. App, Aufgabenauswahl, Bewertung und Daten bleiben unverändert.

## Änderungen gegenüber Stand 6

| Kennung | Anlass | Vorschlag |
| --- | --- | --- |
| SG-CR-008 | Das frühere C fällt stärker auf als das inzwischen gehaltene M. | A zeigt den aktuellen Übungsstand zuerst. B zeigt die Abfolge von der Evaluation bis zum gehaltenen M. Die Schulevaluation behält ihr Datum und ihren ursprünglichen Wert. |
| SG-CR-009 | Text, Zahlen und Grafik konkurrieren um Platz. | Der Erklärungstext steht unter dem Balken. 11 von 12 auf Klassenniveau erklären die 92 %. 6 von 6 Folgeaufgaben bestätigen M. Diese Gruppen können sich überschneiden. Die vorhandene Tabelle für alle Schwierigkeitsstufen steht einmal in den aufklappbaren Details. |
| SG-CR-010 | „Selbst gelöst“ unterstellt Wissen über Hilfe außerhalb der App. „Erste Belege“ bleibt unklar. | Die Tabelle nennt den Versuch und die erfasste Hilfe. Die Übersicht verzichtet auf unklare Hinweise zur Datenmenge und auf eine noch nicht erkennbare Tendenz. Die Bewertung ist aufklappbar erklärt. |

Die Pfeile greifen SG-CR-002 auf. Die Änderungen SG-CR-001 bis SG-CR-007 werden mit diesem Vergleich nicht insgesamt abgenommen.

## Offene Prüfung

Bei angezeigter Lösung können mehrere Einträge auf dieselbe Aufgabe entfallen. Deshalb steht die Summe 13 im Beispiel nicht als gesicherte Zahl verschiedener Aufgaben über der Tabelle. Im gezeigten Beispiel wurde die Lösung 0-mal angezeigt. Eine Doppelzählung in diesem konkreten Fall ist nicht nachgewiesen.

## Prüfung und Entscheidung

Chromium mit simulierten Touch-Eingaben, 320, 390, 820 und 1280 CSS-Pixel, Deutsch und US-Englisch, hell und dunkel. Je 48 Kombinationen in der Projektfassung und im eigenständigen Export. Keine horizontalen Überläufe oder Skriptfehler. Schaltflächen und aufklappbare Zeilen mindestens 44 CSS-Pixel hoch. Kein Test auf einem Apple-Gerät.

[Gestaltung mit Nova](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7652993758) · [Redaktion mit LEXA](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7652995474)

Offen bleibt Peters Auswahl zwischen A und B. Eine Übernahme in die App ist mit diesem Entwurf nicht freigegeben.

## 13.12.2026 · Entwurf 2 · Variante B2

[Interaktive Quest-Karte](entwurf-2.html) · [Entwurf 1 zum Vergleich](index.html) · [V2-Backlog](https://github.com/pahlborn/bis-school-app_src/pull/430)

- **SG-CR-008** · Einheitliche Badges für Evaluation, Erreichen, Bestätigung und aktuellen Übungsstand. Die große grüne Hintergrundfläche entfällt. Für Text gelten die vorhandenen kontrastreichen C- und M-Farben, für den Balken die Markierungsfarben der Fächerübersicht.
- **SG-CR-009** · Der heutige Übungsstand steht getrennt unter den historischen Stationen. „Lernziel bestätigt“ mit Datum löst „gehalten seit“ ab. Eine spätere Änderung des Übungsstands lässt den datierten Nachweis unberührt.
- **SG-CR-010** · Die Details unterscheiden Lösungsweg und Antwort. Die Erklärung trennt die Bestätigung anhand von sechs Folgeaufgaben vom aktuellen Bewertungsfenster.
- Die drei Schalter dienen nur der Entwurfsprüfung mit synthetischen Beispielen. 11/12, 11/14 und 12/15 ergeben gerundet 92 %, 79 % und 80 %. Die vollständige Wechselhistorie ist für V2 vorgesehen. Keine Änderung der App oder der Lernregeln.
- Chromium, 320/390/820/1280 px, DE und EN-US, hell/dunkel, drei Beispiele in Projektfassung und Export. 96 Kombinationen mit gleichen Badge-Abmessungen, korrekten Stufen und Prozentwerten sowie ohne horizontalen Seitenüberlauf. Keine Prüfung auf physischen Geräten. Zur Abstimmung.

## 13.12.2026 · Entwurf 3 · Variante B3

[Interaktive Quest-Karte](entwurf-3.html) · [Vorheriger Entwurf](entwurf-2.html)

- **SG-CR-008** · In B2 endete die Zeitachse mit dem bestätigten M, obwohl die aktuelle Einstufung C sein konnte. B3 führt sie bis zum aktuellen Übungsstand fort. Nur der letzte Punkt ist farbig hervorgehoben. Die datierte Bestätigung bleibt als frühere Station erhalten. Im Beispiel „Später C“ zeigen Endpunkt, Badge und Balken übereinstimmend C.
- **SG-CR-009 und 010** · Feinere Schrift für Zeilen, Zahlen und Badges. Der Nachweis mit sechs Folgeaufgaben steht unter „Wie wurde das Lernziel bestätigt?“. Unter dem Balken stehen die aktuellen Ergebnisse und bei 79 % die Grenze für M.
- Die Beispiele veranschaulichen jeweils einen Zeitpunkt. Zwischenzeitliche Stufen werden nicht aus dem aktuellen Stand abgeleitet. Die vollständige Wechselhistorie bleibt BQ-V2-QUEST-001 vorbehalten. Keine Änderung der App oder der Lernregeln.
- Prüfung wie bei B2 mit den drei Beispielzuständen, beiden Sprachen und Farbschemata sowie vier Fensterbreiten. Zur Abstimmung.

## 13.12.2026 · Entwurf 4 · Variante B4

[Interaktiver Entwurf](entwurf-4.html) · [Vergleich mit B3](entwurf-3.html) · [LEXA](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7668483544) · [Nova](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7668479802)

- **SG-CR-008** · Der Prozentwert steht auf derselben Schriftstufe wie die Zeilenbeschriftung (Nunito 16 px, 500). Abfolge der vier Kapitel gemäß Zeitachse. Erreichen und Bestätigung teilen sich ein Kapitel.
- **SG-CR-009** · Eine Tabelle trennt die gewerteten ersten Versuche auf Klassenniveau von den Hilfeaufrufen zum gesamten Thema. Getrennte Bezugsgruppen beibehalten. Nur tatsächlich erfasste Werte angeben. Fehlende Messwerte dürfen nicht als null erscheinen.
- **SG-CR-010** · Kurzfassung der zugehörigen Evaluation mit Rückweg aus der Quellenansicht, Vorname aus dem gewählten Profil, Erklärung des Klassenniveaus und konkret gelöstes Beispiel zur letzten Ziffer. Keine Vermutung zur Fehlerursache oder Zusage einer automatischen Wiederholung.
- **Daten für die spätere Umsetzung** · Zur gleichen Evaluation und zum selben Standard gehörenden Text verwenden. Falls die Zuordnung fehlt, nur die gesicherte Themenbeschreibung anzeigen. Nur mit berechtigtem Ziel zur passenden Evaluation verlinken. Vorname aus dem aktiven Kinderprofil, sonst neutral formulieren. Anknüpfungspunkte im [geprüften App-Stand](https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/index.html) sind playerName, parentEvaluationRow, parentQuestAssessmentHTML und assessment.criteria. Die Kurzdefinition zum Klassenniveau steht bereits im App-Text bei Zeile 8925.
- **Abgrenzung** · Fiktives Profil Mia, Musterwerte und lokal verknüpfte Beispielevaluation. Entwurf zur Abstimmung ohne Zugriff auf Kinderdaten. Keine Änderung der App oder der Lernregeln. Die vollständige Wechselhistorie bleibt V2 vorbehalten.

## 13.12.2026 · Entwurf 5 · Variante B5

[Quest-Karte B5](entwurf-5.html) · [Vorheriger Entwurf B4](entwurf-4.html)

- **SG-CR-010 · Wiedererkennung** · „Evaluation der Schule“ und „School evaluation“ sind in Kapitel und Zeitachse identisch. Kurzfassung und Quellenaufruf bleiben erhalten. Die Einleitung der Übungsdetails benennt die gewerteten Aufgaben und den ersten Versuch.
- **SG-CR-009 · Hilfeaufrufe** · Statt „Lösungsweg angesehen“ getrennt ausweisen, wie oft Tipp (Show me how), Beispiel (Show me an example) und Lösung (Show me the answer) aufgerufen wurden. Die Hilfezeilen beziehen sich auf das gesamte Thema. Ein automatischer Tipp nach einer falschen Antwort zählt nicht als Aufruf. Die Musterwerte 1×, 1× und 0× sind fiktiv.
- **Datenregel** · Für die Umsetzung die protokollierten Aufrufe hintShown, exampleShown und solutionShown getrennt auswerten. Nur bei belegtem Angebot und vollständiger Erfassung 0× ausweisen. „Nicht angeboten“ setzt einen Nachweis für den gesamten betrachteten Umfang voraus. Bei fehlender Information „Keine Angabe“. In den bisherigen Protokollen ist das Angebot je Aufgabe nicht durchgängig belegt. Ein fehlender Aufruf allein genügt nicht. [Hilfeablauf](https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/index.html#L3384-L3438).
- **Prüfung** · Vier Breiten von 320 bis 1280 px, DE und EN-US, beide Farbschemata, drei Beispielstände in Projektfassung und Export. Zusätzlich Namensvarianten und die drei Sonderfälle bei Hilfen auf 320 px geprüft. Keine Prüfung auf physischen Geräten.
- **Status** · Separater Freigabeentwurf. Nach Peters finaler Freigabe B5 auf Seite 2 in den Gesamtstyleguide Stand 7 integrieren, gemeinsame Versionsquelle und Änderungsprotokoll aktualisieren, gegen die übrigen Nachträge abgleichen und die integrierte Fassung prüfen. App und Lernlogik bleiben unberührt.

## 13.12.2026 · Entwurf 6 · Variante B6

[Freigabeentwurf mit fünf Beispielen](entwurf-6.html) · [Vorheriger Entwurf B5](entwurf-5.html)

- **SG-CR-008 · Aktualität je Thema** · Bis einschließlich Tag 21 steht „Aktueller Übungsstand“ an der letzten Station. Nach mehr als 21 Tagen zeigt die Karte „Letzter Übungsstand“ mit Datum und einem dezenten, ungefüllten Punkt. Die Farbe der Einstufung, die Quote und die Bewertung bleiben erhalten. Grundlage ist die [bestehende Aktualitätsregel](https://github.com/pahlborn/bis-school-app_src/blob/ce5c64fdfecead6b7fbb2527548d17b4514781fb/index.html#L4463-L4478).
- **Bestätigtes Ziel** · M wurde erreicht und bestätigt. Beim letzten Üben am 04.09.2026 waren 11 von 12 Antworten richtig (92 %). Die Bestätigung bleibt als datierte Station sichtbar.
- **Damals offenes Ziel** · Am 04.09.2026 waren 9 von 13 Antworten richtig (69 %, C). Das Beispiel enthält keinen Nachweis für das Erreichen oder Bestätigen von M. Die Karte zeigt keine solchen Stationen. Die Angabe zum Lernziel bezieht sich auf den letzten Übungstag.
- **SG-CR-010 · Sprache** · Auch die Details kennzeichnen den früheren Stand. Die Texte beziehen sich nur auf das jeweilige Thema und unterstellen weder einen Grund für die Pause noch einen Leistungsabfall.
- **Prüfung** · Chromium, Projektfassung und Export, fünf Fälle, vier Fensterbreiten (320, 390, 820 und 1280 px), Deutsch und EN-US, hell und dunkel. 160 Kombinationen bestanden. Zusätzliche Grenzprüfung Tag 21/22 mit unverändertem C und 79 %, Namensvarianten und Rückkehr aus der Beispielevaluation. Keine Prüfung auf physischen Geräten.
- **Status** · Fiktive Daten zum 13.12.2026. Nur Entwurf. Die fünf Schalter sind Teil der Vorschau. Die Integration auf Seite 2 des Gesamtstyleguides steht bis zu Peters Freigabe aus. Keine Änderung der App, der Aufgabenwahl oder der Bewertungslogik.

## 13.12.2026 · Entwurf 7 · Variante B7

[Interaktiver Entwurf](entwurf-7.html) · [Vorheriger Entwurf](entwurf-6.html) · [LEXAs redaktionelle Rückgabe](https://github.com/pahlborn/agentarium/issues/147#issuecomment-7669089438)

- **SG-CR-008** · Nach mehr als 21 Tagen ersetzt ein schlafender Mond den letzten Zeitachsenpunkt. [Mond und Stern](icons/moon-star.svg) stehen für ein bestätigtes Ziel, [Mond und Wolke](icons/moon-cloud.svg) für ein damals offenes Ziel. Ein späterer Wechsel der Einstufung ändert den Bestätigungsnachweis nicht. Bei unbekanntem Zielstatus keine Variante aus dem Übungsstand ableiten. Die Textangabe bleibt maßgeblich. Beide Grafiken sind in der Karte dekorativ und ohne Animation.
- **SG-CR-010** · Der Satz über ausgebliebenes Üben entfällt in Deutsch und EN-US. Das Datum ordnet den Stand ein. Der Name steht beim konkreten Ergebnis. Die Schwelle für M bleibt am Balken und in der Erklärung, ohne zusätzliche Aufforderung bei einer längeren Pause.
- **Kinderbereich** · Separates aufklappbares Gestaltungsbeispiel. Beide Varianten verwenden „Here’s where you left off.“ Keine Änderung der Kinderansicht in der App.
- **Prüfung** · 160 Browserkombinationen wie B6, zusätzlich Tagesgrenze, Namensvarianten, Symbolauswahl und Abgleich mit den beiden SVG-Dateien. Keine Prüfung auf physischen Geräten. Entwurf zur Freigabe. Die Integration in den Gesamtstyleguide steht noch aus.

## 13.12.2026 · Entwurf 8 · Vergleich der Pausensymbole

[Interaktiver Vergleich](entwurf-8.html) · [Vorheriger Entwurf](entwurf-7.html)

- **SG-CR-008** · B7 verwendete illustrierte Monde mit 36–40 px in der Zeitachse und 58 px im Kinderbeispiel. B8 verwendet einfarbige Linien in 14, 16 oder 18 px an beiden Stellen. Auswahl von Peter am 13.12.2026 für die Zeitachse und das Kinderbeispiel ist **B · Mond mit 16 px**. Der Mond mit Stern kennzeichnet ein bestätigtes Ziel, die einfache Mondsichel ein damals offenes Ziel.
- A zeigt Lesezeichen mit und ohne Häkchen, B Mond mit und ohne Stern, C Blatt und Keimling. D verwendet ein gemeinsames Ruhezeichen. Die Zielinformation bleibt im Text erhalten. Die Auswahl ist nur für die Entwurfsprüfung bestimmt.
- Bei aktiven Themen bleibt der bisherige Zeitachsenpunkt erhalten. Texte, Übungslogik und 21-Tage-Regel bleiben unverändert. Keine Übernahme in die App oder den Gesamtstyleguide vor der Auswahl.
- Symbole aus [Lucide](https://lucide.dev/icons/) 1.91.0, mit angepasster Strichstärke. Lizenz und Urheberhinweise sind in der HTML-Datei enthalten.
