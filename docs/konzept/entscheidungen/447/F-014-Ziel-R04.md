# F-014 · Ziel R04 · freigegeben

16.12.2026 · PI 08 Betrieb und Daten · BQ-PI08-E01 Start und Abgleich · Teilziel zur Synchronisationsanzeige im Elternbereich. Peter hat die folgende Fassung im Projektchat mit „ja, so ist es.“ bestätigt.

Eltern sollen erkennen können, wann die Daten von Big Quest zuletzt erfolgreich synchronisiert wurden.

## Entscheidung und Umfang

[Zielentwurf R01](https://github.com/pahlborn/bis-school-app_src/blob/853e997f0cf7d589e01d51f9adbfa11d702d8133/docs/konzept/entscheidungen/447/F-014-Zielentwurf-R01.md) wurde im Gespräch vereinfacht. R02 beschränkte das Ziel auf die Zeitangabe. R03 mit zusätzlicher manueller Synchronisierung wurde verworfen. Die abschließende Bestätigung erhält R04. [F-014 R02 im Fehlerbacklog](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/docs/fehler-backlog.md#L214-L226) ist ein eigener Versionsverlauf.

| Zustand | Deutsch | US English |
|---|---|---|
| Erfolg | Zuletzt synchronisiert um 14:25 Uhr | Last synced at 2:25 PM |
| Laufend | Daten werden synchronisiert … | Syncing data… |
| Fehler | Synchronisierung fehlgeschlagen | Sync failed |

Zeit im Beispiel. In der App zählt der [zuletzt bestätigte Abgleich der Sitzung](https://github.com/pahlborn/bis-school-app_src/blob/227c78e954d4f44bb9a4774f4573ce4f2c462e39/index.html#L7679-L7684). Die Automatik, Wartezeiten, Fehlerursachen, Wiederholung im Fehlerfall und Zugriffsrechte bleiben unverändert. Kein neuer Schalter, keine neue Geste. Die Freigabe betrifft nur F-014.

## F-014-US01 · R01

Als Elternteil möchte ich den Zeitpunkt der letzten erfolgreichen Synchronisierung erkennen, damit ich die Uhrzeit dem Datenabgleich zuordnen kann.

- F-014-Z01/S01 · Bestätigte Uhrzeit von der Übungszeit unterscheiden. Elternkopf, Hilfe und Statusbeispiele im Styleguide R07.5 vergleichen. Kein bedienbares Synchronisationssymbol.
- F-014-Z02/S02 · Laufenden und fehlgeschlagenen Vorgang erkennen. Fehlergrund und vorhandenen Neuversuch erhalten. Beim erneuten Versuch darf der vorherige Fehler nicht als aktueller Zustand stehen bleiben.
- F-014-Z03/S03 · Keine neue Zeit ohne bestätigten Abgleich. Bei der späteren App-Prüfung mit dem Code vergleichen und die unveränderte Automatik separat nachweisen.

Keine App-Änderung oder Gesamtfreigabe.