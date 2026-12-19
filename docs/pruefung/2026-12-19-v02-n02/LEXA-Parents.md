# V02-N02 · LEXA-Parents · Zeitbezug der gemeinsamen Meldung

PI 07 E01/E02 und PI 08 E01 F-014 · #456, Kommentar 7863179654 · Rückgabe an Atlas0-BQ zur Gestaltung. Entwurf für sichtbare Elternmeldung; keine Freigabe.

## Befund und Textvorschlag

In `/workspace/work/nB/deboth.json` liegt `last` (letzter erfolgreicher Abgleich) bei 19:44:24.506 und `attempt` (letzter Versuch mit Fehler) bei 19:44:24.862 am 18.12.2026 UTC. Beide runden auf dieselbe lokale Anzeigeminute. Die Probe belegt zwei verschiedene Ereignisse, nicht zwei gleichbedeutende Zeitangaben. „Zuletzt synchronisiert“ gehört ausschließlich zum Erfolg; die Zeit des Versuchs darf nicht als Fehlerzeitpunkt bezeichnet werden. Der vorhandene Meldungskern aus V02-N01 bleibt verständlich und die Zurückweisung bleibt separat sichtbar.

| Zustand | DE | US English |
|---|---|---|
| Zwei Läufe; beide Zeiten in derselben Minute | **Letzter Versuch fehlgeschlagen:** 19:44 Uhr<br>**Zuletzt erfolgreich synchronisiert:** 19:44 Uhr | **Last attempt failed:** 7:44 PM<br>**Last successful sync:** 7:44 PM |
| Zwei Läufe; Versuch am anderen Kalendertag | **Letzter Versuch fehlgeschlagen:** 19.12.2026, 00:02 Uhr<br>**Zuletzt erfolgreich synchronisiert:** 18.12.2026, 23:58 Uhr | **Last attempt failed:** Dec 19, 2026, 12:02 AM<br>**Last successful sync:** Dec 18, 2026, 11:58 PM |
| Ein einzelner Lauf, erfolgreich | **Zuletzt synchronisiert:** 19:44 Uhr | **Last synced:** 7:44 PM |
| Ein einzelner Lauf, fehlgeschlagen | **Letzter Versuch fehlgeschlagen:** 19:44 Uhr | **Last attempt failed:** 7:44 PM |
| Fehlgeschlagener Versuch; Zeitwert fehlt | **Letzter Versuch fehlgeschlagen.** | **Last attempt failed.** |

Unter der Zeitangabe bei fehlgeschlagenem Abgleich den bereits belegten Meldungstext verwenden: „Die angezeigten Daten sind möglicherweise nicht aktuell.“ / “The data shown may be out of date.” Bei Zurückweisung zusätzlich und eigenständig: „1 Eintrag wurde zurückgewiesen.“ / “1 entry was rejected.” (Plural: „{n} Einträge wurden zurückgewiesen.“ / “{n} entries were rejected.”). Null Einträge nicht anzeigen. Die Zahl aktueller Zurückweisungen bleibt an die in V02-N01 dokumentierte Berechtigungs- und Aktualitätsfilterung gebunden.

## Regeln und Gegenproben

- Sind zwei Läufe vorhanden, Reihenfolge und Ereignisart immer benennen, auch wenn beide Zeiten dieselbe Minute anzeigen. Gleiche Uhrzeit ist keine Aussage, dass der Versuch erfolgreich war.
- Wenn die lokalen Kalendertage abweichen, bei beiden Zeitpunkten das Datum ausgeben; im selben Datum Uhrzeit genügt. Beispiel oben ist nur Formatprobe, kein App-Zeitwert.
- Bei genau einem Lauf nicht zusätzlich eine zweite Erfolgsmeldung mit demselben Zeitwert erzeugen. Das Ergebnis des vorhandenen Laufs bestimmt die passende Einzelzeile.
- Fehlt ein Zeitwert, keine Uhrzeit, kein Datum und keinen Ersatz wie „gerade“ oder „heute“ erfinden. Status und Unsicherheit über Aktualität bleiben lesbar.
- Fehlgeschlagener Abruf oder Zurückweisung ist kein Erfolg. Zeit des Fehlversuchs nicht „synchronisiert um“ nennen. Ausblenden der Zurückweisung belegt keine Behebung; fehlende Aktualität nicht als sichere Datenbeschädigung formulieren.

## Auftrag und Grenzen

LEXA-Parents · GPT-6 Luna · mittlere Denktiefe empfohlen, begrenzte DE/US-Wortlautprüfung. edit-with-lexa und bq-lexa-parents R01 vollständig geladen; Fachprofile R05 vollständig gelesen, insbesondere S11 R02. Kompetenzregister R06 aus `/workspace/work/n02/R06.md` maßgeblich; angewandte Belege S11 (Elternverständlichkeit, Sie-Form, natürliche US-Fassung) und allgemeine Redaktionsregeln (Ereignis/Ergebnis trennen, nur belegte Zeitpunkte). Vorbefassung: V02-N01, `/workspace/work/nDoc/docs/pruefung/2026-12-18-v02-n01/nLex/LEXA.md`; dortiger Text ist Entwurf. Quelle für Gegenprobe: `/workspace/work/nB/deboth.json`; V02-N01 README/REGISTER sowie #456-Auftrag und Kommentar 7863179654.

Die JSON-Probe belegt zwei verschiedene Millisekundenwerte und die gemeldete Teilablehnung in einem synthetischen Lauf. Sie belegt nicht, wie App-Code Zeitzonen, Locale, fehlende Werte, Kalendertagswechsel oder alleinige Läufe tatsächlich rendert. Keine Produktänderung, keine App-Prüfung, keine Familienleseprobe, keine unabhängige QP03-Abnahme oder Argus-Zeitquellenprüfung. Nova soll den Umbruch im Gesamtstyleguide prüfen; Argus die Herkunft und Gültigkeit beider Zeitfelder, Sentinel Reihenfolge und Einzellauf-Verhalten. Atlas entscheidet über Übernahme.
