# LEXA · K01 R01 · BQ:477:U01:K01:TEXT:01

[Auftrag #477](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7837709221) · PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B. Eltern und berechtigte Lesende sollen Übungsstand und konkrete Bearbeitung getrennt nachvollziehen. Ziel unverändert. Rückgabe an Atlas1-BQ. Vorbefassung als Prüferin von Z01. Keine Mitwirkung am Produkttext oder am Merge. Die unbeteiligte Agentenprobe 1.000/800 erfolgte laut Auftrag vor der Prüfung.

**Urteil mit Hinweisen.** Keine neue sprachliche Sperre durch die Integration in #478. Keine Aussage über die Gesamtfreigabe. Die Grenzen der Einstiegsfragen und der nichtvisuellen Bildinformation gelten weiter.

## Beide Rubriken geöffnet

78/78 Dreifachvergleiche der lokalen App. Am 18.12.2026 zwischen 10:35:09 und 10:37:41 UTC in Chromium 141.0.7390.37 mit synthetischen Konten, je Sprache 32 Elternfälle bei 820 px und sieben Lehrkraftfälle mit Lernstandfreigabe bei 390 px. Die sichtbaren Texte und die Playwright-ARIA-Ausgabe stimmen beim Übungsstand mit #478 282e0082 und bei der Elternhilfe mit #479 4421d18c überein. Vollständige SHAs und Zeiten in Vergleich.json.

- 0/1/2/3 Vormerkungen, 30 allgemeine Hilfen, 40 mit einem und acht mit zwei Beispielen. In den Details blieb die Anzahl, bei null entfiel die Zählzeile. Frage, Erstwahl und Lösung nur in der Hilfe. Entwicklungsstatus und neutrale Anrede ohne Vornamen bestätigt. Die zugänglichen Namen beider Auslöser entsprechen der sichtbaren Beschriftung. Chromium AX meldet beide als fokussierbar, vor Enter geschlossen und danach geöffnet.
- Nach 89 statt 90 unterdrücken Lösung vor neuem Versuch, später richtige Erstantwort und unklare alte Blattspur das alte Beispiel. Lösung nach dem Versuch erhält 89, eine neue Erstantwort zeigt 87. Ohne Beleg, bei fremder Auswahl oder unvollständigem Uhrbild bleibt die allgemeine Hilfe. Geprüft mit vorbereiteten Daten, ohne einen echten Blattverlauf zu durchlaufen.
- Die Summen 600/900/1.000 km und 905 ohne Einheit tragen mit der vollständigen Frage. Je acht von zwölf Zeitgeschichten liefern ein Beispiel. Ohne Tageszeit bleiben Schulbeginn, Bus, Aufwachen und Zubettgehen allgemein. Geprüft wurde eine synthetische Erstwahl je Geschichte und zur 305-Aufgabe.
- **Barrierefreiheit eingeschränkt.** Bei 10:05 enthält der Bildknoten „Analogue clock“ und Ziffern 1 bis 12, keine Zeigerstellungen. Die Lösung ist lesbar, der Bildweg allein so nicht nachvollziehbar. Alle vier Uhren der Matrix je Sprache stimmen geometrisch mit der Lösung überein. Das Originalbild und die Einschränkung stammen aus #479.
- **Hilfe und Handbuch.** FAQ zu Farben, Auswahl und Unterstützung sowie Handbuchkapitel zur Steuerung und zu Belohnungen bleiben gegenüber #478 unverändert. Der Handbuchlink öffnet die Unterstützung. Bei der Lehrkraft wurde die Unterstützungs-FAQ geprüft. Es gibt dort kein Versprechen konkreter Beispiele in den Details. Die alte Kurzbezeichnung „💡 So helfen Sie“ bzw. „💡 How you can help“ weicht vom personalisierten Titel ab. Die allgemeine Hilfe nutzt noch „Besser nicht“ bzw. „Better not“. Beides bleibt ein redaktioneller Altbefund.

## 416 Anzeigen aus dem kombinierten Stand

Atlas1-BQ lieferte den Export. Eigener Abgleich am 18.12.2026 um 10:35:09 UTC, mit zusätzlicher Zeigerprüfung 10:38:09 UTC, auf 594d8b75a77bbb8c13b5beb51f081e9bdad9e375. Alle 416 Datensätze stimmen feldweise mit #479 überein. Alle zeigen „In development“ oder „In Entwicklung“. Je Sprache 208 Anzeigen, 24 Quests und 74 Fälle. 206 konkrete Anzeigen enthalten den vorgesehenen R02-Absatz wortgleich. 170 Auswahlen, 30 Zahleneingaben und sechs Reihenfolgen stimmen mit den Testeingaben und Lösungen überein. Je zwei allgemeine Hilfen bei fehlendem Tagesbezug oder Gegenstand. Je Sprache 110 von 112 Absätzen positiv belegt, davon 16 nur einmal. 16.2 und 22.4 ohne positiven Originalfall.

US enthält die 206 ursprünglichen Aufgabenüberschriften einschließlich der deutschen Sprachaufgaben. In DE blieben 114 in Originalsprache, bei 92 mathematischen Übertragungen und acht übersetzten Textbildern wurden Zahlwerte und Sinn verglichen. Auch die ursprünglichen englischen Auswahltexte können in DE erscheinen. Der Abgleich verwendet die Originalaufgaben aus der synthetischen Testdatei, die R02-Tabelle und die festgelegten Ausnahmen. Er liest keinen Sollwortlaut aus der App.

## Belege und Grenzen der Fragestellung

- **S01 R01** · Lernziel bei 08.1 ist, eine gerade Zahl anhand der letzten Ziffer zu erkennen. „What’s the last digit?“ und „Welche Ziffer steht ganz rechts?“ führen zur 0 in 90. Ein Verständniszeichen wäre, auch 1.268 wegen der 8 als gerade einzuordnen. Eine Vormerkung allein belegt keine Antwort.
- **S02 R01** · Bei 16.2 ergibt 500 + 500 dieselbe Summe wie 650 + 350. Erst „another“ bzw. „andere“ schließt die erste Variante aus. Die Kombination aus Aufgabenfrage und R02 16.1 trägt. Die Summenfrage allein reicht hier nicht. 450 + 450 ergibt 900, 600 + 500 ergibt 1.100. Bei 600 km ist 350 + 150 + 100 richtig, 400 + 200 + 200 ergibt 800. 22.4 nennt keinen Gegenstand zu 305. 02.1 setzt bei „Dinner“ ein Abendessen voraus. Der englische Begriff ist regional weniger eindeutig. Mahlzeiten und Sonnenaufgang sind kontextabhängige Anhaltspunkte.
- **S11 R02** · 22.3 fragt nach einem Zwischenergebnis, obwohl die Aufgabe eine Strategie ohne konkrete Zahlen sucht. Erst der Folgesatz zum Aufschreiben des Ergebnisses hilft bei der Auswahl. Je Sprache enthalten alle 206 konkreten Anzeigen eine Einstiegsfrage. Nur fünf tragen zusätzlich „What to look for“ bzw. „Woran Sie es erkennen“. R06 Z11/S11 formuliert dies noch je Beispiel. Diese weitergehende Anforderung ist nicht allgemein belegt. K01 gibt dem R02-Wortlaut Vorrang. Keine freie Neufassung.

## Quellen und Nachprüfung

Regelzugriff 18.12.2026 10:30:33 UTC, Empfang 10:30:38 UTC, Paket 21/21. Skill edit-with-lexa, ATLAS-EL R03 und Start 1–4, §3 @6b321cdf, Rollen R01 @34546a6, BQ-AGENTS, Register R02 und Textleitlinie @236c22d5. R06 und R02 @8accfbb7, Blob db52ecb8773917c9c2375d13ec958405bd8c0adb. Status, Beispielzahl und Einleitung mit R07.13, R07.21 und R07.25 verglichen. Nur Registerzugriff @15a18394. Ontario Mathematics, Grade 3, 2020, B1.1 Teil 1 PDF S. 75, 77–79 und E2.6 Teil 2 PDF S. 37–42. Oxford Mathematics PYP 3, Facchinetti, 2019, „Odd and even“ PDF S. 9–11. Erratum Ontario Teil 1 S. 101 ausgeschlossen. Keine neue Originalquellenprüfung, Familienprobe, Geräte- oder Screenreaderabnahme. Reservierte Fachprofile und Produktfreigabe bleiben außen vor.

Die Vorläufe wurden für leere zweite Eingaben, den Vergleich gleichwertiger Listen aus getrennten JS-Kontexten und die Großschreibung „ANOTHER“ im Original korrigiert. Keine Änderung von App oder Testdaten.

Die Skripte erwarten vollständige, saubere Arbeitsbäume mit Node 22, Playwright 1.56.1, Chromium und Python 3. Pfade relativ zum Verzeichnis des Prüfauftrags mit den drei Prüfskripten im aktuellen Verzeichnis. „anzeigen.json“ ist der von Atlas1-BQ erzeugte kombinierte Export. Die kompakte Beilage enthält nur ausgewählte Textauszüge und Prüfsummen.

```sh
python3 r02.py ref/Elterntexte-R02.md nach/tests/fixtures/ueh-r02.json worker/docs/pruefung/474/R01/anzeigen.json atlas/anzeigen.json R02-neu.json
for stand in vor worker nach
do
  node rubriken.mjs "$stand" "$stand" worker ref/Elterntexte-R02.md "$stand.json"
done
python3 vergleich.py vor.json worker.json nach.json Vergleich-neu.json
```
