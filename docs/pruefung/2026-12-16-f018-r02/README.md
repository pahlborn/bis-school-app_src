# BQ-UI-007 C · F-018-US01 R02 · Lernverlauf im Elternbereich

[Auftrag mit Freigabe F01](https://github.com/pahlborn/bis-school-app_src/blob/8e1b050f8a46f3cb6007da5eb1bdbd2416a41c14/docs/konzept/entscheidungen/440/F-018-R02.md) · [Prüfvorgaben](https://github.com/pahlborn/bis-school-app_src/blob/8b64e8e07773bd130ec21832262917c3b19c059f/docs/konzept/entscheidungen/440/F-018-Pruefvorgaben-R02.md) · [PI 03 ›Fach und Lernverlauf‹, Zielrevision 1 unverändert](https://github.com/pahlborn/bis-school-app_src/blob/1a7bb27080eebc00d695cd6ead9f6378835421e5/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md)

Atlas1-BQ · [PR #462](https://github.com/pahlborn/bis-school-app_src/pull/462) · [Integrations- und Abnahmeprotokoll in #440](https://github.com/pahlborn/bis-school-app_src/issues/440). Die technische Abnahme liegt bei Atlas0-BQ. Ein späterer Vergleich der tatsächlich ausgelieferten Fassung und die Anwenderabnahme durch Peter und Atlas-4-Test-BQ stehen aus.

## Phase 0 am 16.12.2026

[Übernahme](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7775638381) · [Befund vor Änderung](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7775795935) · [Zwischenstand](https://github.com/pahlborn/bis-school-app_src/issues/440#issuecomment-7776423175). Alle vier Rollen bestätigten den Empfang von [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), Belegregeln 1.4 §3, R02 samt R01 und den Ziel- und Prüfvorgaben. Archiv nur in GitHub.

- [main 227c78e, Einbau der Stationen](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L5142-L5145) und TEST 0.166.12-beta am Commit `1adb86cd1eae86ce828c9f7cd346d203dda8bee1`, Zeilen 25030–25033, enthielten dieselbe Trennung. Die öffentliche TEST-Datei entsprach dem Auslieferungscommit. SHA-256 `b984eedf9871c2d25bf95e8c49e42481ce526cc8d430725966920788635afd35`. Abgleich einschließlich #457 und #461. Der Dokumentationszweig #460 wurde nicht integriert.
- [Styleguide 8 R07.2, Seite 2](https://github.com/pahlborn/bis-school-app_src/blob/770b59d4f024bfc03fd458d9a4b440beb1c834d0/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.2.html) direkt gerendert. SHA-256 `d359759254f789220e7c543daefd2a3eb869a5c5c4d7bf684b550e9305d1cca2`. Verbindlich sind fünf bestehende und sechs ergänzte Beispiele.
- [ROT](sentinel/rot.tap) bei korrekten Werten 11/12 und 92 %. Der Test prüft **sämtliche** Kindknoten und den gemeinsamen Container. Zwischen Schulwert und erreichtem Ziel standen unter anderem Standard und Stärken. Die letzte Station lag getrennt hinter Details. [Soll](sentinel/soll.png) · [vorher](sentinel/vorher.png) · [nachher](sentinel/nachher.png) · [GRÜN](sentinel/gruen.tap). Identische [Testdatei](../../../tests/module/f018-verlauf.test.mjs) mit SHA-256 `23f287353dec865a276b1c079aca13e807e7da0134ba5ac16737a2151706d674`.

## Geprüfter App-Stand

[`dff3ef0`](https://github.com/pahlborn/bis-school-app_src/commit/dff3ef0391a870b5c675db0774ee1cbcfb3688c7) · SHA-256 von `index.html` ist `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3`. Spätere Änderungen an Nachweisen und Tests lassen diese Datei unverändert. Linux x64, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37, nur synthetische Daten.

[Elternübersicht → Fach → Thema](../../../index.html). Der Schulwert kommt aus `schoolStandFor`, Zielstationen aus `parentGoalProof` und der aktuellen Quest der passenden Evaluation. `assessQuest` liefert den letzten belegten Stand. Die Anzeige trennt die Zahl aller gewerteten Einträge von den bis zu 20 gewerteten Antworten auf Klassenniveau aus `yearLevelEv` und vom begrenzten Aktivitätsprotokoll. Die Bewertungsfunktionen und die Fachmodule sind unverändert.

### Z · Fachwirkung und S · sichtbare Umsetzung

[Gemeinsame Eingaben](f018-fixture.mjs) · [Ereignisprüfung](../../../tests/module/f018-argus.test.mjs) · [Messwerte pro Fall](sentinel/summary.json) · [Direktvergleich und Abweichungen](nova/Verlauf.md). Die Bilder zeigen jeweils Original, Altstand und Korrektur. Eingaben in zeitlicher Folge, 1 richtig und 0 falsch auf Stufe 2. Stichtag der Bilddaten ist der 13.12.2026. Schule, soweit vorhanden, vom 27.10., bei 04/05 vom 19.08. Der Übergang 10 → 11 verwendet denselben Anfang.

| Fall | Eingabe | Z · fachlich geprüft | S · sichtbar geprüft |
|---|---|---|---|
| 01 | `011111111111` | Schul-C, M am 28.11., bestätigt am 04.12., aktuell M 11/12, 92 % | [Vier Stationen einschließlich eigenem M](nova/S01.png) |
| 02 | 01 + `00` | Bestätigung bleibt, aktuell C 11/14, 79 % | [Letzte Station C und Schwellenhinweis](nova/S02.png) |
| 03 | 02 + `1` | Erneut M 12/15, 80 %. Weiterhin genau eine Bestätigung | [Vier Stationen bis M](nova/S03.png) |
| 04 | 01, früherer Zeitraum | M am 28.08., bestätigt am 04.09., letzter Stand 11/12, 92 % | [Datum und Mond mit Stern](nova/S04.png) |
| 05 | `0011110011111` | Ziel am 04.09. offen, C 9/13, 69 % | [Schule und letzter Stand, Sichel ohne Stern](nova/S05.png) |
| 07 | keine | Keine Ergebnisse, keine Schuleinstufung | [Erklärung ohne Scheinnull, Station oder Balken](nova/S07.png) |
| 08 | `110` | 2/3, noch keine eigene Einstufung | [Neutrale Anzeige, drei von sechs Segmenten](nova/S08.png) |
| 09 | `111110` | Ohne Schule M 5/6, 83 %, kein Lernzielnachweis | [Ein datierter Stand ohne Strecke](nova/S09.png) |
| 10 | `11110` | Schul-M bleibt Ausgangspunkt, 4/5 | [Eine umrandete Schulstufe, fünf Segmente](nova/S10.png) |
| 11 | 10 + `0` | Eigene Stufe C 4/6, 67 % | [Schul-M mit C verbunden, erst dann der Balken](nova/S11.png) |
| 12 | 09 ohne Datum und Einzellog | M 5/6, 83 %. Keine Zeit- oder Hilfeangaben ableitbar | [Unbekanntes Datum, kein Mond, Lücke erläutert](nova/S12.png) |

**Z06 hat keine eigene Bildvorlage.** Zu den [Ausnahmen und Rechteprüfungen](sentinel/README.md) gehören der 21. und 22. Tag, ein Schulwert nur in einem anderen Thema, ein Schulhinweis ohne passende Note, fehlende Quellen und Namen, Teilprotokolle, gemischte Aufgabenstufen, Lösungen vor der ersten Antwort, Quellenrückweg, direkte Links sowie Kind- und Rollenwechsel. Beispiel mit fünf richtigen Antworten auf Klassenniveau und einer Vorablösung ergibt sechs Einträge, 5/5 auf Klassenniveau und dennoch C. Die Karte erklärt die fehlende sechste Antwort auf Klassenniveau. Für Zeit und Bestätigung zählt nur die zugehörige Evidenz.

## Rollen und Grenzen

- **Nova** vergleicht direkt mit der gerenderten Vorlage. 390/820/1280 px Fenster, 338/752/820 px gemeinsame Vergleichsbreite, 354/524/824 px native App-Breite. DE und EN-US, hell und dunkel, 100 % und 150 % Schrift. Die zusätzliche Umrandung für Schul-C folgt R02 Ziffer 3. Bei vergrößerter Schrift reservieren alle Stufen Platz für das längste Etikett. Die Fallauswahl bleibt im Styleguide. Der native Aufklapper der App, Zusatzhilfen, Vorschau und Übungsblatt bleiben erhalten.
- **Sentinel** prüft [Struktur, Pixel, Bedienung und Negativkontrollen](sentinel/README.md) unabhängig von den für den Bildvergleich geschlossenen Details. Die Prüfung umfasst auch den unveränderten Anfangszustand der Aufklapper. 264 Kombinationen, 336 Verbindungen, 30 124 Pixelzeilen, 792 Einzelöffnungen und 18 zusätzliche Ausnahmen.
- **LEXA** prüft [Texte und Rückwege](lexa-pruefung.md) mit [Laufprotokoll](lexa.tap.txt) in beiden Sprachen. [Folgepunkte anderer Kapitel](lexa-abgleich.md) betreffen unter anderem die zu enge Gleichsetzung von Grau mit „noch nicht geübt“. In den geöffneten Details bleiben belegte Schulangaben, frühere Gruppen, Aktivität und Hilfen verfügbar. Ein fehlender Hilfeaufruf belegt kein Angebot. Deshalb steht dort bei unbekannter Verfügbarkeit „Keine Angabe“ statt der im Beispiel bekannten Null.
- **Argus** prüft [Daten und Lernzustände](argus/review-9022.md) und [den überarbeiteten Stand](argus/delta-11cc.md). [Die drei Gegenproben](argus/red-824c.tap) gegen einen frühen Entwurf erkannten einen als aktuell bezeichneten früheren M-Stand, eine unbelegte Zielmarkierung und eine als Antwort bezeichnete Vorablösung. [Erneute Prüfung](argus/delta-11cc.tap). Im Repository enthält der Test unverändert die 31 Prüffälle aus `f018-argus.mjs` und zusätzlich den Nenner bei unvollständiger Folgegruppe.

Die Ergebnisse gelten für die hier genannten Browser- und Datenzustände. Die Schriftvergrößerung ist simuliert. Physische Geräte, Safari und VoiceOver wurden nicht geprüft. Keine Instanzänderung und keine Prüfung einer veröffentlichten Korrektur.

## Wiederholung

Vom Projektstamm mit installierten Abhängigkeiten und Chromium, bei Git mit vollständiger Historie. Die Einzelberichte beschreiben die längeren Durchläufe. Das Original aus #460 für die visuellen Prüfungen separat bereitstellen.

```sh
node --test --test-concurrency=1 tests/module/f018*.test.mjs tests/stand7-c.test.mjs
node --test --test-concurrency=1 tests/module/ui-011-guard.test.mjs tests/module/glance*.test.mjs
npm test
```

Die [Inverse](../../../tests/f018-inversen.mjs) schreibt keine Dateien. Sie rekonstruiert für historische Schutztests ausschließlich die durch [Prüfsummen](../../../tests/fixtures/f018-allowance.json) belegte Änderung. Eine Mutation in einer Funktion oder in ihrem Umfeld bleibt sichtbar. Die neuen Tests laufen auf der tatsächlichen App. Laufstatus, Erstfehler und Wiederholungen mit endgültigem Commit sind im [PR](https://github.com/pahlborn/bis-school-app_src/pull/462) und [in #440](https://github.com/pahlborn/bis-school-app_src/issues/440) getrennt ausgewiesen.

Für das Git-Archiv wurden in drei Protokollen Leerzeichen am Zeilenende entfernt. Die Prüfsummen im Ordner Sentinel beziehen sich auf die archivierten Dateien.
