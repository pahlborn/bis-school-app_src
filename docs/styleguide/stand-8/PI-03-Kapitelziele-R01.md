# PI 03 · Lernentwicklung verstehen · Kapitelziele zu Karte 3 und 4

17.12.2026 · Atlas0-BQ · Ergänzung R01 zum [freigegebenen PI-Ziel](PI-03-Ziel-R01.md) · [Gliederung #459](../../konzept/entscheidungen/459/R03.md) · Gesamtstyleguide R07.15 · Elternübersicht Seite 1.

> Eltern sollen verstehen, wie sich ihr Kind beim Lernen entwickelt und was es interessiert. So können sie mit ihrem Kind über seine Erfahrungen und Lösungswege sprechen und einschätzen, wie sie es beim weiteren Lernen unterstützen können.

Das freigegebene Ziel der Initiative bleibt unverändert. Im Register fehlten beide Einzelziele. Die nachfolgenden R01-Fassungen formulieren die belegten Entscheidungen aus. Keine neue Produktfreigabe. Die Kennungen entsprechen dem bestehenden Register.

## BQ-PI03-E05 · Lerngespräch

**Ziel R01** · Eltern finden jeden Tag eine Frage, über die sie mit ihrem Kind ins Gespräch kommen können. Beide können gemeinsam überlegen, ohne dass eine richtige Antwort vorgegeben ist.

**Entscheidung und Nutzen** · [Peter, 18.11., Abschnitt 6](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/inhalt-motivation-entscheidungen.md#L87-L88) und [#224](https://github.com/pahlborn/bis-school-app_src/pull/224) legen den Gesprächsanlass im Elternbereich fest. [Handbuchnotizen](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/handbuch-notizen.md#L246) bestätigen das Angebot. Eltern bekommen eine Anregung für einen Austausch über die Gedanken des Kindes. Die App verlangt keine Eingabe und bewertet das Gespräch nicht.

[365 Tageseinträge](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/inhalte/explain-it-daily-365.json) enthalten Gesprächsimpulse ohne Lösungen, einschließlich beabsichtigter Wiederholungen. [Auswahl und Ausgabe](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/src/module/tagesinhalte.mjs#L5-L33) folgen dem Kalendertag. [Elternübersicht](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/index.html#L5036) berücksichtigt den Extraschalter. Die Auswahl folgt keinem ermittelten Lernbedarf. Die Tagesfrage ist von der Mystery Question und der Aufgabenhilfe getrennt.

**F-016 · Story für Karte 4** · Als Elternteil möchte ich vor der Tagesfrage erkennen, wozu sie gedacht ist, damit ich selbst entscheiden kann, ob ich sie für ein Gespräch aufgreife.

- **F-016-Z01** · Zwei Impulse prüfen, z. B. Tag 1 (Buch im Regen) und Tag 331 (Kühe). In beiden Fällen muss der Gesprächsanlass ohne Antworterwartung verständlich sein. Gegenprobe mit einem offenen Gedankenspiel. Kein Eingabefeld, keine Bewertung.
- **F-016-S01** · Für eine künftige Textvorlage genau einen kurzen Satz zwischen Titel und Tagesfrage prüfen. Keine doppelte Aufforderung. DE und US, schmale und breite Ansicht. Bei deaktiviertem Extra oder fehlendem Elternzugriff keine Karte.

**Status** · Der Zweck ist belegt. R07.14 wurde abgelehnt, ebenso der Vorschlag zum Rollentausch. R07.15 zeigt den vorherigen Karteninhalt aus R07.13 zur Orientierung. Die Einführung bleibt offen. Der aktuelle Stand dokumentiert das Ziel, ohne einen neuen App-Text vorwegzunehmen.

## BQ-PI03-E04 · Interessen des Kindes

**Ziel R01** · Eltern können an den letzten sechs freiwilligen Bewertungen erkennen, welche Inhalte ihrem Kind gefallen haben und welche nicht.

[Entscheidung zur freiwilligen Rückmeldung](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/inhalt-motivation-entscheidungen.md#L88) · [Anzeige der Bewertungen](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/src/module/inhaltsfeedback.mjs#L43-L63) · [Gestaltungsfreigabe F-015](../../konzept/entscheidungen/446/F-015-F01.md). Einzelne Rückmeldungen zu Witzen, Pisolala und Word of the Day geben Anhaltspunkte für Interessen. Sie zählen nicht als Lernleistung.

**F-015 · Story für Karte 3** · Als Elternteil möchte ich die letzten Rückmeldungen zusammen überblicken und jede Bewertung dem richtigen Inhalt zuordnen können.

- **F-015-Z01** · Bei sieben gültigen Bewertungen die sechs jüngsten prüfen. Bei weniger Einträgen nur vorhandene zeigen. Keine Einträge aus einem anderen Kinderprofil.
- **F-015-S01** · Mit gleichen Daten und Breiten die Abstände vor und zwischen den sechs Einträgen abgleichen. Auch bei Umbruch und großer Schrift bleibt die Zuordnung klar.

**Status** · Gestaltung R07.13 freigegeben. Der TEST-Abgleich bleibt offen. Die Formulierung des Kapitelziels ist nachgetragen, die Gestaltungsfreigabe bleibt unverändert.

## Prüfgrenze

Quellenabgleich an main 793b95c5291056023b617595c33992253082731e. Die oben beschriebenen fachlichen und gestalterischen Prüfungen sind Kriterien für die App-Abnahme. Kein neuer App-Test und keine Änderung an App, TEST oder LIVE.
