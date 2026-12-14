# Big Quest · BQ-UI-007 · Stand 7 in der Elternansicht

14. Dezember 2026 · Atlas1-BQ für die unabhängige Abnahme durch Atlas0-BQ · [Auftrag #440](https://github.com/pahlborn/bis-school-app_src/issues/440) · [Umsetzungsplan](../../styleguide/stand-7/UMSETZUNG.md) · [Änderungsprotokoll](../../../styleguide/stand-7/AENDERUNGEN.md)

**Prüfstand** [`c693264`](https://github.com/pahlborn/bis-school-app_src/commit/c693264ec80edae7bb9bbbc0304a4e375239fd0c) · [Bedienung und Bildpaare](Bedienung.md) · [13 Klickfolgen und 28 Datensätze](Daten.md) · [Läufe, Fehler und Wiederholung](Pruefungen.md)

### Lieferfolge

Die Prüfung begann auf [`e0ada47`](https://github.com/pahlborn/bis-school-app_src/commit/e0ada473d5e42cc9a87c2b423b99da4683074f63) nach #441. Gegenüber `ff4fd64` änderte sich nur die Umsetzungsplanung. Der App-Code entspricht `f8c32ff`, Version 0.166.6-beta nach #439. Die Warteanzeigen aus #429 sowie die Nacharbeiten #434 und #439 sind enthalten.

| Paket | Ziel der Prüfung | Commits in zeitlicher Folge | Ergebnis |
|---|---|---|---|
| A · [#442](https://github.com/pahlborn/bis-school-app_src/pull/442) | main [`e0ada47`](https://github.com/pahlborn/bis-school-app_src/commit/e0ada473d5e42cc9a87c2b423b99da4683074f63) | [`7c70c35`](https://github.com/pahlborn/bis-school-app_src/commit/7c70c35f27779f91ca26be7da2fe6d9d98d1442a) → [`cb681ac`](https://github.com/pahlborn/bis-school-app_src/commit/cb681ac22b2749f274ace65ffc6b65e2c3663aae) → [`5a0c21e`](https://github.com/pahlborn/bis-school-app_src/commit/5a0c21e6cbe507d86db48572ea7384d5151181db) | SG-CR-001–002 · Übersicht ohne Fokuszeile, Menü und Evaluationseinstieg erhalten, Fachnavigation rechts |
| B · [#443](https://github.com/pahlborn/bis-school-app_src/pull/443) | A [`5a0c21e`](https://github.com/pahlborn/bis-school-app_src/commit/5a0c21e6cbe507d86db48572ea7384d5151181db) | [`a53da27`](https://github.com/pahlborn/bis-school-app_src/commit/a53da272efe0a439c82eae399e1455b66b9899c1) → [`2f537cd`](https://github.com/pahlborn/bis-school-app_src/commit/2f537cdcb0b6fba96d05be1d22ab02ba3f91c409) → [`2ee8488`](https://github.com/pahlborn/bis-school-app_src/commit/2ee8488afed87a6ff2cd044ab648cb3de2d7a6ec) | SG-CR-003–006 · Fünf Hilfebereiche, vier Kapitel und ein getrennter Konzeptzugang |
| C · [#444](https://github.com/pahlborn/bis-school-app_src/pull/444) | B [`2ee8488`](https://github.com/pahlborn/bis-school-app_src/commit/2ee8488afed87a6ff2cd044ab648cb3de2d7a6ec) | [`b7b61dc`](https://github.com/pahlborn/bis-school-app_src/commit/b7b61dc72771223efa950dd497299a0a0199d0e4) → [`3cfe1cd`](https://github.com/pahlborn/bis-school-app_src/commit/3cfe1cd8086895cf6bda9a3234e5e04bc821ec46) → [`19e9f68`](https://github.com/pahlborn/bis-school-app_src/commit/19e9f6877cd5a3173acf340415923311dbd36f74) → [`c693264`](https://github.com/pahlborn/bis-school-app_src/commit/c693264ec80edae7bb9bbbc0304a4e375239fd0c) | SG-CR-008–010 und #438 · Lernverlauf, datierte Pausen, Erstantworten und getrennte Hilfsereignisse |
| D · dieses Verzeichnis | C [`c693264`](https://github.com/pahlborn/bis-school-app_src/commit/c693264ec80edae7bb9bbbc0304a4e375239fd0c) | Nachweis zum geprüften Stand | Integration A–C und Rückprüfung SG-CR-007. Nur Dokumentation, Messungen und lokale Prüfskripte |

Die Entwicklungszweige blieben erhalten. B zweigte bei `7c70c35` ab, C bei `2f537cd`. Spätere gemeinsame Änderungen an den Testvorgaben stehen auch in den Folgepaketen. Zum isolierten Lesen der Änderungen eignen sich direkte Baumvergleiche mit `git diff 5a0c21e 2ee8488` und `git diff 2ee8488 c693264`. Die GitHub-Ansicht ab dem gemeinsamen Vorgänger kann zusätzliche identische Testanpassungen zeigen.

### Was sich für Eltern ändert

**A** · Bei automatischer und manueller Auswahl entfällt die bisherige Zeile samt „Anpassen“ bzw. „Adjust“. Bei fehlender Evaluation bleibt der Einstieg zur Übernahme. Die Steuerung im Menü, die Auswahl selbst und weitere Wege dorthin bleiben erhalten. Die neuen Tests unterscheiden eine Navigation von einem Aufklapper und prüfen lange Namen, Umbruch und Tastatur.

**B** · LEXA prüfte deutsche und US-englische Formulierungen sowie die Aufteilung in Erste Schritte, Kurz beantwortet, Meldungen und Lösungen, Anwenderhandbuch und Konzept. „Mehr erfahren“ öffnet `#eltern/handbuch/` mit `practice-focus`, `rewards`, `evaluations` oder `data`. Unbekannte Kapitel führen ins Verzeichnis. Bestehende Konzept-, FAQ- und Fehlerlinks bleiben erreichbar. Direktaufruf, Neuladen und Zurücknavigation werden je Kapitel geprüft. Kind, Zugriffsrechte, offene Bereiche und Fokus bleiben berücksichtigt.

**C** · In „Time & Numbers“ stehen zuerst die Schulevaluation und belegte Meilensteine, dann der aktuelle oder letzte datierte Stand und die Details. Tag 21 bleibt ohne Pausenhinweis, Tag 22 zeigt je nach Bestätigung eine Mondsichel oder einen Mond mit Stern. Fünf der 13 kontrollierten Abläufe zählten zu viele Aufgaben. Bei „falsch, Beispiel, Lösung“ erscheint jetzt eine beantwortete Aufgabe statt drei, dazu je ein Beispiel und eine Lösungsanzeige. Die Bewertung blieb in allen Fällen gleich.

### Abnahmegrenzen

**1.613/1.613 Tests bestanden** im vollständigen integrierten Lauf. Die gezielte Auswahl bestand 73/73, die abschließende Modulprüfung 8/8. Argus bestätigte 28/28 identische Vergleichsdatensätze. Sentinel dokumentierte 24/24 Konfigurationen, 648 Trefferflächen und 144 Fokusproben. [Prüfprotokoll mit den früheren Fehlern und ihren Korrekturen](Pruefungen.md).

Alle Daten sind synthetisch. Geprüft wurde in Chromium unter Linux. Echte Geräte, Safari/WebKit, native Bedienung, TestFlight und VoiceOver bleiben offen. Die Ursache der früher gemeldeten Zeitüberschreitung beim Elternstart ist weiterhin zurückgestellt. Es gab keine Änderung an Startarchitektur, Synchronisationslogik, 21-Tage-Regel, Bewertung, Speicherung oder Aufgabenwahl. Die vollständige Wechselhistorie aus [V2 #430](https://github.com/pahlborn/bis-school-app_src/pull/430) bleibt separat.

Kein Merge, keine Auslieferung, keine Instanzänderung. Die Abnahme durch Atlas0-BQ und Peters Entscheidungen über Merge und Veröffentlichung stehen aus.
