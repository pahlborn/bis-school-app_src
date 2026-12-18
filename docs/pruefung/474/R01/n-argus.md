# Argus · #474 U01 · Nachprüfung R01 nach unabhängiger Agentenprobe

[BQ:BQ-ÜH-001-U01:RA:RA_REVIEW:V1]

18.12.2026 · N01, [Atlas1-D 7835031902](https://github.com/pahlborn/bis-school-app_src/issues/474#issuecomment-7835031902) und K01 · #466 F01 · PI 03 › BQ-PI03-E03 › F-018-US03 · Eltern verstehen eine belegte Bearbeitung im Gespräch mit dem Kind · unabhängige Prüfung Argus · Basis #479 fefc1bd91a9e16e0b349851e5d2b5b6c13454237 auf #475.

Maßstab ATLAS-EL R03 6b321cd, AGENTS, Textleitlinie und Register R02 bei 236c22d5. Fach- und Auswahlregeln R06, R07.13 und verbindliche zweisprachige Elterntexte R02 bei 8accfbb7, Blob db52ecb8. S01 R01, S02 R01 und S11 R02. S03 und S04 bleiben offen. Ausschließlich synthetische Daten.

## Erster Durchgang · SHA-256 index.html 6743bb2b07f7d0d6f7809efdf405416b5b64af609e748df56b4dbcc1198db7e0

**Zuordnung und S01 R01.** Eigene DE/US-Probe mit renderQuestion, observeAttempt und showWorked in der App-Sandbox, Seed 474. Von 89, 90, 87 und 91 endet nur 90 gerade. Nach 89 und anschließender Lösung bleibt der erste Wert erhalten. Neue Runde mit Lösung vor eigener Antwort unterdrückt 89. Ein neuer Fehlversuch 87 wird gezeigt, spätere richtige Erstantwort 90 verdrängt ihn. Protokoll und Vormerkungen beim Lesen bytegleich. Lernziel ist, an der letzten Ziffer die Parität zu erklären. „Welche Ziffer steht ganz rechts?“ Ein Kind, das die 0 benennt und 91 wegen der 1 ausschließt, zeigt den entscheidenden Schritt. Die aufgerufene Lösung selbst belegt keine eigene Antwort.

**Zusatzbefund zur aktuellen Vormerkung.** Auch ein negatives Blattresultat kann dieselbe Aufgabe neu vormerken. Eigene Reproduktion in beiden Sprachen mit buildSheet(['numbers']), erster erzeugter Aufgabe, späterer App-Bearbeitung der gleichen Frage mit Fehlantwort 424 und anschließendem sheetResult für den ersten Eintrag mit Ergebnis no. Das Blatt enthält rec.due gleich der Vormerkungs-ID. Im Protokoll steht hier nur der Blattschlüssel. Die frühere 424 erschien erneut. Auch an 08.1 mit 89 reproduzierbar. Nach R06 Z. 74 keine Antwort aus einem Blattresultat ableiten. Hier ist die Herkunft über den Blattschlüssel trennbar. Rückgabe an Atlas zur Korrektur allein in der Hilfeauswertung.

**Summen und S02 R01.** Eigene Generatorprüfung der drei km-Aufgaben in src/module/zahlenfragen.mjs und der 905-Aufgabe in src/module/aufgabenbanken.mjs. Für jede Auswahl passt genau eine neue Summe. In DE und US bleiben die Ausgangszerlegung und das Wort „andere“ bzw. „another“ in der Frage erhalten. Alle falschen Originaloptionen als Erstwahl geprüft. Die richtige Auswahl bleibt die gespeicherte Lösung.

| Ziel | Bereits verwendet | Andere passende Zerlegung | Summen der übrigen neuen Angebote |
| --- | --- | --- | --- |
| 1.000 km | 500 + 500 | 650 + 350 | 900 und 1.100 |
| 600 km | 200 + 200 + 200 | 350 + 150 + 100 | 800 und 900 |
| 900 km | 300 + 300 + 300 | 450 + 250 + 200 | 1.000 und 1.100 |
| 905 | 500 + 400 + 5 | 600 + 300 + 5 | 950, 805 und 1.005 |

**S11 R02.** Die Frage „Welche Teile ergeben zusammen die gesuchte Summe?“ führt direkt zum Addieren. Die frühere Neuheitsprüfung allein ließ bei Mia drei neue Möglichkeiten offen. Umgekehrt unterscheidet 16.1 isoliert bei Mia die schon verwendete Summe nicht von der neuen. Erst die gleichzeitig sichtbare Aufgabenfrage schließt die Wiederholung aus. So auch die unbeteiligte Agentenprobe an n-blind.json. Keine Familienerprobung. Die geänderte Auswahl nutzt den vorhandenen Absatz 16.1 in beiden Sprachen unverändert.

**Sachbezug und Datenschutz.** Alle zwölf erzeugten AM/PM-Geschichten in beiden Sprachen gegen die Originaloptionen geprüft. Positiv sind Frühstück, Dinner, Sonnenaufgang, Nachmittagstraining, Mittagspause, Nacht, Morgenversammlung und Abendgeschichte. Die R02-Gegenprobe setzt Dinner um halb sieben als Abendessen an. Regionale Bedeutung und übliche Tagesabläufe sind Kontextannahmen. Aufwachen um 6:50, Zubettgehen, Schulbeginn und Busfahrt bleiben ohne sichere Tagesangabe allgemein. Bei 22.4 können 305 Minuten, Zentimeter, Gramm oder Aufkleber jeweils sinnvoll beschriftet sein. Die Frage legt den Gegenstand nicht fest. Keine konkrete Hilfe und keine erfundene deutsche Zählfrage. Fremde Antwort außerhalb der Optionen in allen 17 Fällen verworfen. Gegenprobe zur Tageszeit ist die Unterscheidung 6:30 PM und 6:30 AM mit derselben Minutenangabe.

**Anzeige und Reichweite.** Eigener Vergleich von n-rendered.json mit dem vorherigen Anzeigenbestand und den Originalabsätzen R02. Von 416 Anzeigen ändern sich acht. Je Sprache zweimal allgemeine Hilfe statt Beispiel bei 02.1 q und 22.4 q sowie zweimal 16.1 für die bisherigen 16.2 q und q2. 206 konkrete Anzeigen und zwei allgemeine Hilfen je Sprache. 74 Fälle mit 110 unterschiedlichen positiven R02-Absätzen je Sprache. Kein positiver Nachweis für 16.2 und 22.4, keine Aussage über künftige Erreichbarkeit. Die Matrixkennung benennt die historische Eingabe. Die Zuordnung folgt dem tatsächlich sichtbaren Text. Das Quellenregister und seine im Erstbericht genannten Grenzen bleiben gültig. Eigene Rechnung und Abgleich mit den App-Banken, keine neue Sichtung von Lehrbüchern oder schulische Zuschreibung.

## Nachprüfung · SHA-256 index.html b1c3154ee4c87f4ac84fbcdff4bd24bd8ec1c328c299893f465375f0cd1f4d91

Eigene Probe in Live- und Testbau, jeweils DE und US, über buildSheet und dieselbe erzeugte Frage. Nach App-Erstantwort 424 und negativem Blattresultat verschwindet das Beispiel. Neue App-Erstantwort 244 bleibt sichtbar. Eine neue Runde mit unmittelbarem Lösungsaufruf blendet es aus. sheets, attempts, due und ev blieben beim Lesen gleich. Die Protokollzeile wird nur in der lokalen Kopie der Auswertung um die über rec.key ermittelte ID ergänzt. Keine Wiedergabe einer Blattantwort. Die Tests zur anderen Aufgabe und zum erneuten Versuch sind in n-sheet-live.log und n-sheet-test.log je 10/10 grün.

Eigener Abgleich n-final.json identisch mit n-rendered.json. Bei n-built.json unterscheiden sich ausschließlich die Titel im sichtbaren Text von 23.1 US q/q2 und 42.1 DE/US q2. Erstwahl, Lösung, Bild, Absatz und Status unverändert. Kein Nachweis einer laufenden TEST-Instanz.

**Speichergrenze.** Beim Erzeugen acht weiterer Blätter entfällt der zugehörige Blatteintrag aus der lokalen Ablage. Das negative Ergebnis bleibt im längeren Protokoll ohne direkt identifizierbare Frage erhalten. Eigene Gegenprobe in beiden Bauarten und Sprachen ergibt dann erneut 424. Atlas wurde über das Risiko und den möglichen Verzicht auf ältere unklare Beispiele derselben Quest informiert.

## Schlussprüfung · SHA-256 index.html 99fea206ff7da1ef81a5f854a5ab646144d0bbeea87edc30bcf65f5a7f81b94a

**PASS_WITH_NOTES · RA_AGREED.** Zusatzbefund einschließlich Speichergrenze erledigt. Maßgeblich ist dieser letzte Produktstand.

Eigene Wiederholung mit buildSheet, Seed 474, Live- und Testbau, DE und US. 424 wird nach einer belegten eigenen Fehlantwort angezeigt, nach negativem Ergebnis derselben Blattaufgabe ausgeblendet und bleibt nach acht weiteren erzeugten Blättern ausgeblendet. 244 als neue eigene Erstantwort erscheint. Unmittelbarer Lösungsaufruf in der nächsten Runde nimmt auch diesen Beleg zurück. Die gelesenen Speicherfelder sheets, attempts, due und ev blieben in allen vier Durchgängen unverändert.

Zusätzlich eigene Läufe von tests/module/ueh-r01.test.mjs mit BQ_BAUART=live und BQ_BAUART=test, jeweils 14/14 bestanden. Ein bekanntes anderes Blatt-Item verdrängt die gültige Auswahl nicht. Ein abgelaufenes Blatt einer anderen Quest lässt sie ebenfalls bestehen. Wenn die genaue Aufgabe eines negativen Blattresultats nicht mehr ermittelbar ist, werden ältere Erstbelege derselben Quest in der Hilfe vorsorglich ausgelassen. Dadurch können auch ältere gültige Beispiele desselben Themas entfallen. Jüngere eigene Antworten bleiben möglich. Der Filter kürzt nur die lokale Auswertung, keine Änderung an gespeicherten Werten oder Fälligkeiten. Prüfsumme stimmt mit dem Quellschutz überein, git diff --check gegen fefc1bd ohne Befund.

Die Grenzen der Wortlaute, Quellreichweite und Agentenprobe gelten fort. Kein eigener Gesamtsuiten-, CI- oder Gerätelauf. Übergabe an Atlas-4-WorkerBQ zur erneuten unabhängigen Abnahme durch Atlas1-D. Keine Integrations- oder Veröffentlichungsentscheidung.
