# F-018-US01 · Prüfvorgaben R02 · Referenzfälle der Quest-Karte

16.12.2026 · Atlas0-BQ · [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) · PI 03 · Fach und Lernverlauf · [Zielrevision 1 unverändert](https://github.com/pahlborn/bis-school-app_src/blob/1a7bb27080eebc00d695cd6ead9f6378835421e5/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md) · [Paket R01 mit Z01–06 und S01–05](https://github.com/pahlborn/bis-school-app_src/blob/29e465e258585c68acb47c88c278e7414de0a422/docs/konzept/entscheidungen/440/F-018-R01.md) · [Vorlage R07.1](https://github.com/pahlborn/bis-school-app_src/blob/b07f3133f4ddb96058f70cbf544ca876082e7ebd/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.1.html).

**Gestaltungsentwurf R07.2 · keine Entwicklungsfreigabe.** Nova verantwortet die Gestaltung, LEXA die Texte. Die fünf bisherigen Referenzen bleiben bestehen. Die sechs zusätzlichen Fälle konkretisieren den bislang zu allgemeinen Ausnahmefall Z06. Nur die Karte ist Umsetzungsvorlage. Beispielgruppe, Fallauswahl, Testnotiz und fiktive Daten gehören ausschließlich zur Prüfung.

## Prüfweg

Im Gesamtstyleguide Seite 2 oder Quest-Karte öffnen. Beispielgruppe und Fall auswählen. Zuerst geschlossene Details vergleichen. Dann alle angebotenen Details einzeln öffnen und schließen. Bei vorhandener Evaluation den berechtigten Quellenaufruf und die Rückkehr prüfen. In der späteren App über Elternübersicht, Fach, Thema und zurück zum selben Kind prüfen. Fehlerfall ohne Quelle, Kindwechsel und eingeschränkte Rechte einschließen. Bei Übergängen keine alten Werte zeigen.

In jedem Fall Fachwirkung (Z) und Bildvergleich (S) getrennt belegen. Dieselben Daten, Sprachen DE/EN-US, Farben, Schriftgrößen und Kartenbreiten verwenden. App vor und nach der Korrektur und gerenderte Vorlage gegenüberstellen. Keine fiktiven Ergebniswerte in die App übernehmen.

| Fall | Z · Erwartete Aussage | S · Sichtprüfung |
|---|---|---|
| 07 · Keine Ergebnisse | Ohne Schuleinstufung und ohne Ergebnisse ist keine Einstufung möglich. | Keine erfundene Null, kein Balken, keine Schule, kein Lernziel. Erklärung bleibt erreichbar. |
| 08 · Erste Übungen | Ohne Schuleinstufung. Zwei von drei Aufgaben auf Klassenniveau im ersten Versuch richtig. Eigene Einstufung steht aus. | Drei von sechs Segmenten kennzeichnen den Umfang, grau bleibt neutral. Kein Ergebnisbalken. |
| 09 · Eigener Stand | Ohne Schuleinstufung. Fünf von sechs richtig, 83 %, Meeting expectations (M). | Eine eigene datierte Station, Ergebnisbalken, keine fiktive Schulevaluation oder Bestätigung. |
| 10 · Fünfter Eintrag | Schule M vom 27.10.2026 dient bei vier von fünf richtigen Antworten als Ausgangspunkt. | Nur die umrandete Schulstufe und fünf von sechs Segmenten. Schulevaluation separat aufklappbar. |
| 11 · Sechster Eintrag | Gleiche Schule und gleiche ersten fünf Einträge wie in 10, danach eine falsche Antwort. Vier von sechs richtig, 67 %, Consolidating (C). | Schul-M bleibt datiert und umrandet. Eigener Stand C erscheint als verbundene zweite Station. Erst danach Ergebnisbalken und Details. |
| 12 · Datenlücke | Fünf von sechs richtig und eigene Stufe M sind belegt. Übungsdatum und Einzelprotokolle fehlen. | Datum als unbekannt erklären, kein Mond, keine erfundenen Zeitpunkte, Hilfezahlen oder Einzelaufgaben. |

Alle sechs Datensätze verwenden dasselbe Thema. Sofern vorhanden liegen alle gewerteten Einträge auf Klassenniveau. Für die spätere App zusätzlich gemischte Aufgabenstufen, Lösungen vor der ersten Antwort, fehlende Einzelbelege, Evaluation nur in einem anderen Thema, Schulhinweis ohne passende Einstufung und fehlende Rechte prüfen. Weitere Vorgaben aus R01 einschließlich Gegenprobe am alten Stand bleiben bestehen.

## Abgleich von Quellen und Hilfe

[Beurteilung](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L2346-L2358) · [Datenbasis](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L4646-L4674) · [Zielnachweis](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L5046-L5058) · [Anzeige](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L5112-L5136) · [Handbuch](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L6019-L6022) · [FAQ](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L6221) · [Konzept](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L10082-L10083).

Die sechs gewerteten Einträge für eine eigene Einstufung sind vom Kriterium für M zu unterscheiden. Die Anzahl gewerteter Einträge ist keine Aussage über den Anteil richtiger Antworten. Die Bewertung bleibt unverändert.

LEXA hat in der Legende und FAQ die zu enge Gleichsetzung von Grau mit „noch nicht geübt“ festgestellt. Handbuch, Konzept und Infotext sind auf den Fall ohne schulische Einstufung und das Zählen gewerteter Einträge abzugleichen. Die neue Kartenerklärung zeigt den Textvorschlag. Die übrigen Kapitel und die App bleiben unberührt. LEXA führt diese Abweichungen vor einer späteren Umsetzung mit dem jeweils zuständigen Epic weiter.

**FAQ-Vorschlag DE** · Grau bedeutet, dass die Ergebnisse für eine Einstufung noch nicht ausreichen. Eine Umrandung kennzeichnet die schulische Einstufung als Ausgangspunkt.

**FAQ-Vorschlag EN-US** · Gray means there aren’t enough results to determine a practice level yet. An outline marks the school’s rating as the starting point.
