# Learning Goals · Ziel und Prozess R01

18.12.2026 · Atlas0-BQ · #459 · [Gesamtstyleguide #460](https://github.com/pahlborn/bis-school-app_src/pull/460) · [Handbuch #481](https://github.com/pahlborn/bis-school-app_src/pull/481) · Zielentwurf zur Freigabe

## Einordnung

[Gliederung R03](https://github.com/pahlborn/bis-school-app_src/blob/466b3a73f5a292b681e748148f5fc5ea5b560772/docs/konzept/entscheidungen/459/R03.md) ordnet Lernziele und Prioritäten der Aufgabensteuerung zu. R07.23 enthielt für die folgenden Einträge keine eigene Zielsetzung. BQ-PI03-E03 behält seine freigegebene Zielsetzung für die Lernentwicklung. Die Darstellung in PI03 und Berechnung in PI05 unterstützen die Steuerung in PI04.

### BQ-PI04

Eltern können schulische Rückmeldungen einordnen, mit den Übungen ihres Kindes verbinden und entscheiden, welche Themen Big Quest berücksichtigen soll. Sie erkennen, was die Schule empfohlen hat und was Big Quest aus den Übungsergebnissen ableitet.

### BQ-PI04-E03

Eltern können nachvollziehen, warum ihr Kind ein Thema übt, welches Lernziel gerade zusätzlich berücksichtigt wird und welche Ziele warten. Sie erkennen, wann ein Lernziel erreicht, bestätigt oder das zusätzliche Üben beendet wurde. Sie können die Reihenfolge ändern, zusätzliche Übungen beenden oder wieder aufnehmen und die Themen selbst auswählen. Dabei bleibt die Bewertung der Schule erhalten.

### BQ-PI07-E02

Eltern finden im Anwenderhandbuch zu einer Anzeige oder Entscheidung eine verständliche Erklärung und den passenden Bedienweg. Bei Learning Goals können sie die Empfehlung der Lehrkraft, die Auswahl der Übungen und den aktuellen Übungsstand voneinander unterscheiden.

## BQ-PI04-E03 · Learning Goals · US01

Als Elternteil möchte ich verstehen, warum ein Thema ausgewählt wurde und was eine Änderung bewirkt, damit ich mein Kind begleiten und die Auswahl bewusst steuern kann.

| Prüffall | Erwartung |
|---|---|
| LG-Z01 · Schulischer Hinweis trotz M | Die Empfehlung bleibt als Rückmeldung nachvollziehbar. Aus M allein folgt kein zusätzliches Üben. |
| LG-Z02 · Erreichen und Bestätigen | Die Eltern können anhand von fünf aus sechs erklären, warum nach dem Erreichen weitere Antworten nötig sind. |
| LG-Z03 · Eingriff | Eltern erkennen, was Priorisieren, Beenden, Wiederaufnehmen und manuelle Auswahl ändern. |
| LG-Z04 · Aktueller Stand | Ein dokumentierter Erfolg und späterer Unterstützungsbedarf können nebeneinander bestehen. |

## Technischer Nachweis · Ist-Stand 282e0082

| Schritt | Verhalten und Code |
|---|---|
| 1 · Übernahme | [Import und aktive Fassungen](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/ableitung.mjs#L387-L443) sowie [Zusammenführung](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/ableitung.mjs#L486-L510). Bei mehreren Kriterien gilt die schwächste Einstufung je Standard, sofern keine Korrektur vorliegt. |
| 2 · Eignung | [Standardkatalog](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/standardkatalog.mjs#L1-L46) und [offene Ziele](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2728-L2767). Jüngste gültige Einstufung RS oder C, N wird zu RS. Nur Hauptstandards verfügbarer Quests. |
| 3 · Reihenfolge | [Elternwahl vor Automatik](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2749-L2794). RS vor C, älteres Datum vor neuerem, dann ID. Bereits abgedeckte Ziele können zurückstehen. |
| 4 · Fokus | [Drei Quellen](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2712-L2717) und [Empfehlungen und Modus](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2933-L2948). Zugeordnete Empfehlungen aus Importen der letzten 56 Tage, sonst auch ältere. Eigener Übungsbedarf ohne reine Schulwerte. |
| 5 · Auswahl | [Gemischte Runde](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/practise-heute.mjs#L57-L89), [zusätzliche Aufgaben](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2903-L2922), [Blatt](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L4406-L4415). Bis zu zwei reservierte Plätze bei acht Aufgaben, einer bei sechs auf dem gemischten Blatt. Keine absolute Themenobergrenze. [Pilot](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L9413-L9454) hat eine eigene Auswahl. |
| 6 · Ergebnis | [Erstversuch und Lösung](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/ableitung.mjs#L97-L106), [Blatt](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/ableitung.mjs#L150-L156). Hilfe zählt zur Grundlage. |
| 7 · Stufe | [Grenzwerte](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/wissen.mjs#L1-L6), [Berechnung](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2431-L2475). M ab sechs mit mindestens 80 Prozent auf Klassenniveau, höchstens 20 aus 60 Ergebnissen. E zusätzlich mindestens vier mit 70 Prozent aus bis zu zwölf anspruchsvolleren Aufgaben. |
| 8 · Bestätigung | [Sechsergruppen](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/lueckenverlauf.mjs#L6-L42). Fünf selbstständig richtige Erstlösungen in sechs Folgeaufgaben. Neue Gruppe ohne Wartezeit. [Eine passende Quest genügt](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/lueckenverlauf.mjs#L98-L101). |
| 9 · Abschluss | [Elterneingriffe](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L2783-L2794), [Historie](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/src/module/lueckenverlauf.mjs#L120-L158). Spätere Fehler allein öffnen nicht erneut. Neuere Bewertungen können ein neues Ziel begründen. |
| 10 · Anzeige | [Überblick](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L5088-L5117), [Quest-Karte](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L5423-L5478), [Steuerung](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L6867-L6909), [Evaluation](https://github.com/pahlborn/bis-school-app_src/blob/282e0082fd0ab9bcaf782610d32a7aa04af31bcb/index.html#L9574-L9590). |

## F-022.1 · Empfehlung zur Entscheidung

Die separate Kennzeichnung „Areas of Development (Lehrkraft)“ am Kartenende entfallen lassen. Die Rückmeldung mit Quelle und Datum bei der Evaluation bzw. im Hinweis der Schule erhalten. Die Aufgabensteuerung erklärt die Auswahl je nach Modus. Keine Änderung der Auswahlregeln. Entscheidung offen.

## Offene Prüfpositionen aus der Recherche

LG-P01 Nebenstandards ohne eigenes zusätzliches Üben. LG-P02 Grundlagen zählen bei der Bestätigung. LG-P03 Bestätigung bei zwischenzeitlichem Rückgang unter M möglich. LG-P04 Eine Hauptquest genügt bei mehreren. LG-P05 Wiederaufnahme verhindert automatischen Abschluss für dieselbe Bewertung. LG-P06 Ältere Hinweise können einfließen. LG-P07 Bei manueller Auswahl kann die Karte weiterhin „wird extra geübt“ anzeigen. Keine dieser Positionen ist ein erteilter Änderungsauftrag.

Argus prüfte den Aussagegehalt der Kennzeichnung, Lexa die Elternperspektive. Die vorangegangene Codeprüfung umfasste acht simulierte Verläufe der Berechnungsfunktionen. Der Handbuchentwurf beschreibt das bestehende Verhalten. Die Zielversionen und die Empfehlung sind noch nicht freigegeben.
