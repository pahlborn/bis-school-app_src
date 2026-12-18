# BQ:456:D:V02-N01 · Elterntexte · Entwurf

PI 07 E01/E02 und PI 08 E01 F-014 · #456 7851283547, 7851252339, 7850612016, 7850844007. Peters Teilziel bleibt unverändert. „Eltern können Big Quest jederzeit ohne Unterbrechung nutzen. Während im Hintergrund Daten aktualisiert werden, bleiben ihre aktuelle Ansicht, ihre Auswahl, ihre Leseposition und begonnene Eingaben erhalten.“

**Empfehlung.** Beide Aussagen in einer gemeinsamen Anzeige erhalten. Das Fragezeichen bietet bei beiden Meldungen direkten Zugang zu beiden Artikeln. Der Pfeil wiederholt ausschließlich die Synchronisierung. Das ⓘ erklärt in allen Fällen den Status.

| Fall | US | DE |
|---|---|---|
| Beide | Big Quest couldn’t finish syncing your data. The data shown may be out of date. 1 entry was rejected. | Die Datensynchronisierung konnte nicht abgeschlossen werden. Die angezeigten Daten sind möglicherweise nicht aktuell. 1 Eintrag wurde zurückgewiesen. |
| Nur BQ-3001, Teilstand | Big Quest couldn’t finish syncing your data. The data shown may be out of date. | Die Datensynchronisierung konnte nicht abgeschlossen werden. Die angezeigten Daten sind möglicherweise nicht aktuell. |
| Nur BQ-3002 | 1 entry was rejected. / {n} entries were rejected. | 1 Eintrag wurde zurückgewiesen. / {n} Einträge wurden zurückgewiesen. |
| Keiner, bestätigtes Beispiel | Last synced at 12:35 PM | Zuletzt synchronisiert um 12:35 Uhr |

Erfolgszeit nur bei belegtem letzten Erfolg, auch vor einem späteren Fehlschlag. Ohne Bestätigung im regulären Zustand „Not synced yet“ / „Noch nicht synchronisiert“. Während des Abrufs „Syncing data…“ / „Daten werden synchronisiert …“. Bei n > 1 in beiden betroffenen Fällen Plural. Bei n = 0 entfällt der Satz. Nur ungelesene aktuelle Zurückweisungen der berechtigten Bereiche zählen. Ein Wechsel der Berechtigung erfordert erneute Zuordnung auch offener Details.

**Zugängliche Namen der Symboltasten**

| Symbol und Geltung | US | DE |
|---|---|---|
| ⓘ immer | Explain sync status | Synchronisierungsstatus erklären |
| ↻ Teilstand mit erlaubtem Neuversuch | Check again | Erneut prüfen |
| ? nur BQ-3001 | Open sync help | Hilfe zur Synchronisierung öffnen |
| ? nur BQ-3002 | Open rejected entry details | Details zu zurückgewiesenen Einträgen öffnen |
| ? beide | Open help for syncing and rejected entries | Hilfe zur Synchronisierung und zu zurückgewiesenen Einträgen öffnen |

Ohne Meldung weder ↻ noch ?. Bei alleiniger Zurückweisung, laufendem Abruf, Wartefrist oder erforderlicher Neuanmeldung kein ↻. Konkreten Grund und verfügbare Aktion erhalten. „Log in again“ / „Neu anmelden“ bleibt eine eigene Aktion. Bei Zeitüberschreitung gilt „Try again“ / „Erneut versuchen“. Bei Frist lokale Uhrzeit konsistent ausgeben. Im IST mischt US „12:35 PM“ und „13:35“ (erst.log Z. 7).

**Hilfe und Rückweg.** Einzelziel direkt geöffnet. Bei beiden oben zwei Sprungziele zu den geöffneten Artikeln „Sync failed“ / „Synchronisierung fehlgeschlagen“ und „Sync entries not accepted“ / „Abgleicheinträge nicht übernommen“. Je Eintrag Zeitpunkt und Grund soweit belegt. Bei „Hide“ / „Ausblenden“ erklären „This hides the notice. It doesn’t resolve the rejection.“ / „Damit blenden Sie die Meldung aus. Die Zurückweisung bleibt bestehen.“ Ohne zugängliche Einträge weder Taste noch Anleitung zum Ausblenden. Bei weiter bestehender Störung bleibt BQ-3001, bei erfolgreichem Abgleich und weiter bestehender Zurückweisung BQ-3002. Rückkehr über „‹ Overview“ / „‹ Übersicht“ zum auslösenden Element, ersatzweise zum Status. ⓘ und Handbuch „Data and security“ / „Daten und Sicherheit“ müssen den gemeinsamen Ort erklären. Der bisherige Verweis unter den Kopf und auf sichtbare Aktionstexte passt dann nicht mehr.

**Erstprobe.** 18 synthetische Komponentenansichten US/DE in Chromium, je vier Grundfälle und fünf Gegenfälle, UTC 1735734900000 als letzte Bestätigung. Siehe erst.log. Isoliert aus #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872 index.html 9367–9400, 9672–9683, 9705–9716 mit vorgegebenen Zuständen. „expired“ setzt lediglich n auf null. Beide Links gleichzeitig im gerenderten IST belegt. Reale Erreichbarkeit, Rechtewechsel und Aktionsfolgen separat bei Sentinel und Argus. Erstbefunde aus V01 lexD/erst.log bleiben erhalten, insbesondere der Verweis auf „Hide“ bei leerer Liste. Weitere Bezüge 7290–7341, 7471/7484, 8285, 8378/8394, 9425, 9695–9727. Keine Messung am Entwurf, keine Familien- oder Geräteprobe.

**Rückgabe.** /root/lexa an Atlas2-BQ, 18.12.2026. Vorbefassung #447 und V01. edit-with-lexa inkl. Produktprofil, bq-lexa-parents R01 und Fachprofile R05 neu vollständig geladen. R05 ac537987, QP03 R01 und Rollen-R01a a53a8797 mit §3 und fünf Regeln, ATLAS-EL R03, R03, text05, R07.30 bab4dd58 Kap. 19. Elternbedienung und Sprachgleichheit, keine Lernaufgabe, keine Selbstabnahme.
