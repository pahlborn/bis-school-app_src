# U01 · Sichtprüfung der Elternübersicht

**Ergebnis für [3bf91a5b](https://github.com/pahlborn/bis-school-app_src/tree/3bf91a5b9a60051e4ad24611a45b1fd99c2f9345)** · Kein verbliebener blockierender Sichtbefund im geprüften Umfang. Die ursprünglichen Wortbrüche bei schmalen Hilfetabellen sind behoben. Nova hat 672 Hauptmessungen und 64 zusätzliche Kartenvergleiche auf dem Endstand mit synthetischen Konten und Testdaten ausgeführt. [Auswertung](Ergebnis.txt) sowie [Referenz](R07.18/messung.tsv), [Vorher](I01/messung.tsv) und [Endstand](U01/messung.tsv) dokumentieren auch Unterschiede. Die Entscheidung über die unabhängige Abnahme bleibt bei Atlas0-BQ.

## Prüfgrundlage

- Auftrag [#477 U01 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941), [PI 03 und Gesamtstyleguide R07.18](https://github.com/pahlborn/bis-school-app_src/tree/c2d577a86f2345dd77ba160c9c74b225e8f70dc2/docs/styleguide/stand-8) sowie F-014 R04, #457 R06.1-F01 und M01-A02, F-018-US02 F01 und R01, F-015 F01 und F-016 F01 mit R04/R05. Prüffrage ist, ob Eltern beim ausgewählten Kind Stärken, Hilfen und Interessen erkennen und gemeinsam mit dem Kind ins Gespräch kommen können.
- [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md) und [BQ-Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md) einschließlich Textleitlinie bei Arbeitsbeginn gelesen. S01 R01 stützt die Prüfung der offenen Einladung und des freiwillig aufklappbaren Tipps. Nach S11 R02 bleiben das kurze Ziel für Erwachsene und der Impuls für das Kind erkennbar getrennt. Keine neue pädagogische Hilfe entworfen.
- [Quellabgleich](Quellabgleich.txt) gegen vier Originaldateien. R07.13 enthält dieselbe Funktion `ratingsCard` und dasselbe eingebettete `cardDocument` wie R07.18. Die Statusformulierungen in `status014` stimmen mit R07.5 überein. R07.3 zusätzlich über Maths → Time & Numbers geöffnet und die zwei Erstversuchszeilen in elf Fällen aus dem Browser gelesen.
- Vorher ist [#475 bei 3967a661](https://github.com/pahlborn/bis-school-app_src/tree/3967a661cf022ccc6b5e02f78a620fac4f1bfd63), einschließlich #469 und #462. Der erste gemeinsame Prüflauf bezog sich auf `9da248e84eb7601248e1e7eeaae58a7b2623f71d`, SHA-256 der index.html `4eb6aa8f19a5a3407827830d8fc76d7aed74102c95700ddf33af92ffeece4351`.

## Was die Messungen zeigen

| Bereich | Referenz | #475 vorher | U01 nachher |
|---|---|---|---|
| Elternkopf · DE erfolgreich | [Vorlage](R07.18/F014-normal-390-de-light-100.png) | [vorher](I01/F014-normal-390-de-light-100.png) | [nachher](U01/F014-normal-390-de-light-100.png) |
| Elternkopf · US laufend | [Vorlage](R07.18/F014-loading-320-en-dark-150.png) | [vorher](I01/F014-loading-320-en-dark-150.png) | [nachher](U01/F014-loading-320-en-dark-150.png) |
| Elternkopf · DE Fehler | [Vorlage](R07.18/F014-error-320-de-light-150.png) | [vorher](I01/F014-error-320-de-light-150.png) | [nachher](U01/F014-error-320-de-light-150.png) |
| Karte 1 · Übung und Titel | [Gestaltungsbeispiel](R07.18/K1-Start-390-de-light-100.png) | [vorher](I01/K1-Start-390-de-light-100.png) | [nachher](U01/K1-Start-390-de-light-100.png) |
| US02 · Z01 | [Vorlage](R07.18/US02-Z01-390-de-light-100.png) | [vorher](I01/US02-Z01-390-de-light-100.png) | [nachher](U01/US02-Z01-390-de-light-100.png) |
| US02 · Z01 Fußzeile | [Vorlage](R07.18/US02-Z01-390-de-light-100-actions.png) | [vorher](I01/US02-Z01-390-de-light-100-actions.png) | [nachher](U01/US02-Z01-390-de-light-100-actions.png) |
| US02 · Z08 | [Vorlage](R07.18/US02-Z08-320-en-dark-150.png) | [vorher](I01/US02-Z08-320-en-dark-150.png) | [nachher](U01/US02-Z08-320-en-dark-150.png) |
| US02 · Z12 | [Vorlage](R07.18/US02-Z12-820-de-light-100.png) | [vorher](I01/US02-Z12-820-de-light-100.png) | [nachher](U01/US02-Z12-820-de-light-100.png) |
| Karte 3 · sechs Einträge | [gleiche Daten](R07.18/F015-6-390-de-light-100.png) | [vorher](I01/F015-6-390-de-light-100.png) | [nachher](U01/F015-6-390-de-light-100.png) |
| Karte 3 · sieben Einträge | [gleiche Daten](R07.18/F015-7-320-en-dark-150.png) | [vorher](I01/F015-7-320-en-dark-150.png) | [nachher](U01/F015-7-320-en-dark-150.png) |
| Karte 4 · Eltern | [Vorlage](R07.18/F016-Eltern-390-de-light-100.png) | [vorher](I01/F016-Eltern-390-de-light-100.png) | [nachher](U01/F016-Eltern-390-de-light-100.png) |
| Karte 4 · Kind | [Vorlage](R07.18/F016-Kind-390-de-light-100.png) | kein Kinderzugang | [nachher](U01/F016-Kind-390-de-light-100.png) |

### F-015 · gleiche Daten und gleiche Kartengröße

Zunächst die [unveränderte Referenz](R07.18/F015-Basis-390-de-light-100.png) gemessen. Einige Beispieltitel weichen vom App-Katalog ab. Die Vorlage zeigt Karte 3 auch beim Sprachwechsel auf Deutsch. Für den direkten Vergleich erhielt eine Browserkopie der Referenzkarte ausschließlich die tatsächlichen Beispieltitel, Symbole, Überschriften, Hinweise und Zeilenzahl. Die App rendert echte Katalogeinträge aus synthetisch gesetzten Bewertungen. Natürliche Kartenbreiten bei 320/390/820/1280 px in der Vorlage 268/338/752/1212 px, in #475 284/354/524/824 px. Der Vergleich nutzt jeweils die kleinere Breite. Die drei Abstände in Reihenfolge Titel → Hinweis, Hinweis → erster Eintrag und zwischen Einträgen betragen in der Vorlage jeweils 12 px. #475 zeigte 16/32/28 px. Bei 338 px Kartenbreite, DE und 100 % Schrift war die alte Karte mit sechs Einträgen 504,63 px hoch, die Referenz 367,80 px. Bewertungszeilen in beiden Fällen 2/1/1/1/1/2 Textzeilen. Das ausgewogene Umbrechen der Überschrift in der App kann die Wortverteilung bei identischer Höhe verändern.

Null Bewertungen haben keine Vorlage. Hier wird der leere Zustand der App ausgewertet. Für einen, sechs und sieben Einträge werden im Skript alle sichtbaren Zeilen einschließlich Daumen, Inhaltssymbol und Reihenfolge gegen die erwarteten jüngsten Einträge geprüft. Die siebte, älteste Bewertung blieb wie vorgesehen außerhalb der Liste. Alle 96 direkten Paare entsprechen bei Abständen, Kartenhöhe, Zeilenzahl, Schrift, Farben und Texten der angeglichenen Referenz. In allen 128 App-Paaren mit und ohne Bewertungen blieb der Text unverändert. Die Abstände messen jetzt jeweils 12 px.

### F-014 · Elternkopf

Die früheren Muster in #475 meldeten „Zuletzt geprüft um 14:25“ und „Last checked at 14:25“. Die neue Statuszeile benennt den Datenabgleich in beiden Sprachen. Im Fehlerbeispiel stehen nach dem vorgegebenen kurzen Status der konkrete Grund und die zuletzt bestätigte Zeit. Das ist bei echtem Fehlerkontext mehr Text als in der Demo. Der laufende Status steht allein. Die Infofläche bleibt neben dem Text erreichbar. Die App verwendet 14 px mit 21,7 px Zeilenhöhe, die Vorlage 14 px mit 20,3 px. Die frühere 6-px-Auskragung des Infoknopfs über die Zeile in 64 Profilen entfällt.

### Karte 1 · T-003, T-006 und T-010

Die Ausgangsserie zeigt vier Übungstage im Siebentagefenster, zuletzt am 1. Januar. Ein einzelner neuerer richtiger Versuch in Time & Numbers verdrängt Rounding Road und Units & Measuring nicht. Der Titel bleibt Explorer mit zwei von drei sicheren Quests. Für [dieselbe letzte Antwort nach sechs sicheren Versuchen](Karte1/U01/K1-Sicher-390-de-light-100.png) erscheinen Time & Numbers und Rounding Road sowie Investigator mit drei von sechs sicheren Quests. Das Bild ist bytegleich mit [#475](Karte1/I01/K1-Sicher-390-de-light-100.png). Entfernt die Testreihe die belegenden Versuche und behält nur die Resultate, wird der Zeitpunkt als nicht sicher bestimmbar gekennzeichnet. Die Liste der zuletzt geübten sicheren Themen entfällt. Der Titel darf auf die vorhandenen Resultate zurückgreifen.

Die [zwei zusätzlichen Verläufe](Karte1/U01/texte.tsv) und der Ausgangsfall zusammen ergeben 96 Paare vor und nach der Umsetzung. Datum, sichere Themen, Titeltexte, Tabellenmaße und sichtbare Links stimmen mit #475 überein. Das Gestaltungsbeispiel der Vorlage zeigt andere Daten und einen aktiven Zielvorschlag. Die Inhaltsgleichheit gilt für die beiden App-Stände. Der Vergleich hebt weder die Resthinweise aus M01-A02 noch die anderen T-Fälle pauschal auf.

### F-018-US02 · Themenkarte

Die elf Fälle ergeben 352 geöffnete Themenkarten je Stand. Die Elternaktionen stehen unterhalb der Angaben, beim schmalen Muster untereinander und bei ausreichend Platz nebeneinander. Die Vorlage überlässt die Zeilenhöhe der Aktionen dem Browser. Die App verwendet bei 15 px Schrift 22,2 px, bei 150 % Schrift 33,3 px. Beide Ziele messen mindestens 44 px in der Höhe. Die erste Tabelle unterscheidet den ersten Versuch auf Klassenniveau von der Hilfenutzung. Gegenüber #475 wechseln die Zeilen von Gewicht 500 auf 475 und die Werte von oben zu mittiger Ausrichtung. Erläuterung und Schalttexte sind farblich nachgeordnet. Die vorhandenen weiteren Protokollinformationen erscheinen in einer separaten Tabelle. In der Demo sichtbare offene Wiederholungen entstehen nur mit passenden App-Daten. Die Testdaten enthalten keine fälligen Wiederholungen.

- Z01–05 enthalten 11/1, 11/3, 12/3, 11/1 und 9/4 richtige und nicht richtige Erstversuche sowie 1×/1×/2× für Tipp, Beispiel und angezeigte Lösung. Z08–11 enthalten 2/1, 5/1, 4/1 und 4/2 sowie einen Tipp und zwei unbekannte Werte. Z07 hat keine solche Detailtabelle. Z12 zeigt den Hinweis auf fehlende Einzelangaben. Diese Zahlen wurden gegen die älteren R07.3-Fälle und die Freigabe R07.18 abgeglichen.
- Bei #475 brachen „Unknown“ und „Angabe“ bereits in zusammen 24 Profilen innerhalb des Wortes um. Der Endvergleich prüft die Werte und die Hilfezeilen separat. Die Wertespaltenbreite weicht in 42 Profilen vom Muster ab. Die Buchstaben bleiben sichtbar. Die Erklärung zur automatischen Anzeige und die drei englischen Bedienbezeichnungen stehen bei den Hilfen. Die Prüfung umfasst die sichtbare Elternansicht und die tatsächlichen Schaltflächen, keine Ausführung der Aktionen durch die Messhilfe.

### F-016 · gleiche Frage und verschiedene Rollen

Die Testuhr steht für die Gesprächskarte am 1. Januar 2026. Die App verwendet die normale Auswahl der Tagesfrage. Die englische Frage über das Buch im Regen ist in beiden Rollen gleich. Der Status steht bei der Überschrift. Das Kind erhält Kompass und geschlossenen Einstieg. Die Eltern sehen vor der Frage das Kurzziel und danach den offenen Gesprächseinstieg, ohne direkten Hilfeverweis. Beide Rollen und Sprachen sind in der Vorlage über die Tagesfragenansicht zugänglich. Bei #475 gibt es allein die ursprüngliche Elternkarte mit allgemeinem Begleittext. Der zusätzliche [schmale US-Fall](U01/F016-Kind-320-en-dark-150.png) zeigt das Umbrechen des Status bei großer Schrift.

### Erstbefunde und Prüfgrenzen

- US02 im ersten Prüfstand. Bei 390 px DE 100 % teilte die zusätzliche Protokolltabelle [„Tagen“](Erstbefund/US02-Z01-390-de-light-100.png) in „Tage“ und „n“. Bei 320 px US 150 % zerfiel [„Unknown“](Erstbefund/US02-Z08-320-en-dark-150.png) in drei Zeilen. Die Tabellen selbst passten in die Karte. Als weitere Kontrolle misst das Skript deshalb bei jedem Wort der Wertespalte die Zeilenposition der Textfragmente. In der Vorlage selbst gibt es im Extremfall 320 px und 150 % Schrift horizontale Überstände auf der geöffneten Themenkarte. Diese Grenzprobe ist eigenständig zu betrachten.
- Bei der ersten Quellenprobe blieb die Vorschau ohne direkten Weg zur Seite 1 aus. R07.3 hat noch kein `#topic17`, daher erfolgte die Wiederholung im vorhandenen iframe. Die ältere Kontenhilfe für Themenfälle erzeugt keine Synchronisierungszeile. Der Kopf wird über die lokale moderne Kontenhilfe geprüft. Im ersten U01-Durchgang fiel eine echte Aktualisierung des lokalen Testkontos in die beiden letzten Messungen des US-Fehlerfalls bei 1280 px dunkel. Für die isolierte Darstellung wartet die Nachprüfung bei jedem Muster auf den Abschluss des laufenden Abgleichs und hält ausschließlich in der Testsitzung den nächsten geplanten Timer an. Deaktivierte Automatik wäre für einen Verfahrenstest ungeeignet. Das Prüfergebnis zum Kopf betrifft nur die sichtbare Darstellung.
- Alle Bilder zeigen synthetische Beispiele. Chromium im lokalen Testaufbau mit Touch-Unterstützung, keine Gerätefreigabe. Die 150-%-Probe setzt jeden berechneten Schriftgrad auf das 1,5-Fache. Browserzoom, physische Geräte, Safari, VoiceOver und reale Nutzerdaten waren kein Teil dieses Vergleichs. Der Test misst die beschriebenen Ausschnitte. Kindwechsel, Rollenrechte, Tastaturpfade, Blatt, Navigation und tatsächlicher Synchronisationsablauf benötigen eigene Verhaltensnachweise. US03 bleibt dem separaten Auftrag #474 vorbehalten.

## Nachprüfung und Einordnung

Für den Zwischenstand `d837b838803395cc0a1678465649fa75a6deac1d` belegt die [geöffnete Karte](Erstbefund/zwischenstand-d837b838.png), dass „Unknown“ wieder in die Zelle passte. Die linke Beschriftung „requested“ und im deutschen Vergleich „aufgerufen“ brachen noch mitten im Wort um. [Gegenprobe](Erstbefund/polster.txt) bei 320 px und 150 % auf Z08 und Z01 mit einem zusätzlichen Stil nur im Testbrowser. Format je Zelle ist Breite, horizontale Innenabstände, Abstand zum ersten und letzten Wortfragment und gegebenenfalls das geteilte Wort. Die Variante `atlas` hält in beiden Sprachen außen 6 px und innen 2 px frei. Sie zeigt die Bezeichnungen vollständig und gibt „Unknown“ mehr Rand als die engere zweite Variante. [DE-Probe](Erstbefund/versuch-Z08-de.png).

[Endstand 3bf91a5b](https://github.com/pahlborn/bis-school-app_src/tree/3bf91a5b9a60051e4ad24611a45b1fd99c2f9345) mit index.html SHA-256 `c1ec040b771def7b41b2b44d5a5435e0dd7f85ee736c6b6e21e5efadd9ce1342`. Der [Quellvergleich](https://github.com/pahlborn/bis-school-app_src/compare/d837b838803395cc0a1678465649fa75a6deac1d...3bf91a5b9a60051e4ad24611a45b1fd99c2f9345) zeigt als einzige neue Gestaltung die Regel für Hilfen bei Containerbreite bis 300 px. Die weiteren Änderungen in index.html binden Vorschau, Rückkehr und Übungsblatt an den ausgewählten Kindzugang. Die übrigen Darstellungsmodule blieben unverändert. Der vollständige Browservergleich mit diesem Zwischenstand zeigte in allen 264 US02-Profilen ab 390 px sowie allen 320 übrigen Hauptmessungen unveränderte gemeinsame Messwerte. Von 88 Profilen bei 320 px änderten sich 52 Tabellen- und Kartenhöhen und 32 Wertespaltenbreiten. Alle 352 US02-Profile auf dem Endstand blieben ohne geteilte Wörter in den Hilfebeschriftungen und Werten. Die Originalvorlage hat in 28 dieser Profile bei 320 px und 150 % Schrift horizontale Überstände.

### Zuordnung und Reproduktion

U01 #477 · [Registerquelle](https://github.com/pahlborn/bis-school-app_src/tree/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen) · Tagesfrage, fachübergreifend · Kinder und Eltern · freiwilliges Erkunden · Nova, Sichtprüfung · R02 · S01 R01 und S11 R02 · sichtbarer Freiraum beim Einstieg, getrennte Eltern- und Kinderperspektive · beide Rollen mit gleicher Frage in DE und US · eigene Browserprüfung, fachliche Abnahme getrennt · keine Anwenderstudie.

Je Bereich 32 Kombinationen aus DE und US, hell und dunkel, 320/390/820/1280 px sowie 100/150 %. Knappere oder breitere Inhaltsflächen entstehen durch den echten App-Rahmen. Nur für F-015 werden die Kartenbreiten zusätzlich angeglichen. Der erste TSV-Wert `box` ist die Breite, danach folgt die Höhe. Schriftangaben stehen für Pixel, Zeilenhöhe und Gewicht. `text`, `secure` und `tags` verweisen auf die ersten zwölf SHA-256-Zeichen der zusammengefassten Texte in der zugehörigen `texte.tsv`. Die Kontrollwerte `horizontal` und `maxExcess` messen das Überstehen sichtbarer Kindelemente gegenüber dem Ausschnitt und die Differenz zwischen scrollWidth und clientWidth. Toleranz 1 px für Rundung. `splitWords` erfasst Wortbrüche der Tabellenwerte. Der Endlauf prüft mit `splitHelp` auch die Zeilenbeschriftungen der Hilfen.

Die Browserprüfungen laufen lokal mit Node 22, Playwright und Chromium. Die Messhilfe erwartet unveränderte Git-Arbeitsverzeichnisse für #475 und U01 sowie die vier unveränderten HTML-Dateien. Die Skripte und die jeweiligen App-Tests müssen das Paket `playwright` auflösen können. Aufruf aus diesem Ordner mit absoluten Pfaden in `ALT`, `NEU` und `REF`. Die Quellprüfung erwartet die archivierten Versionen als `R07.3.html`, `R07.5.html`, `R07.13.html` und den vollständigen Dateinamen für R07.18. Die Original-Hashes stehen in [Quellabgleich.txt](Quellabgleich.txt). Die Skripte erzeugen nur lokale Prüfdateien.

```bash
OUT="$(mktemp -d)"
ALT_ID=3967a661cf022ccc6b5e02f78a620fac4f1bfd63
NEU_ID=3bf91a5b9a60051e4ad24611a45b1fd99c2f9345
SG="$REF/Big-Quest-Styleguide-8-Doku-R07.18.html"
node quellen.mjs "$REF/R07.3.html" "$REF/R07.5.html" "$REF/R07.13.html" "$SG"
node u01.mjs R07.18 "$SG" "$OUT" c2d577a86f2345dd77ba160c9c74b225e8f70dc2
node u01.mjs I01 "$ALT" "$OUT" "$ALT_ID"
node u01.mjs U01 "$NEU" "$OUT" "$NEU_ID"
SCOPE=glance node u01.mjs I01 "$ALT" "$OUT/Karte1" "$ALT_ID"
SCOPE=glance node u01.mjs U01 "$NEU" "$OUT/Karte1" "$NEU_ID"
python3 vergleich.py "$OUT"
```

Die App-Helfer lesen die gebündelte Seite lokal und ergänzen nur Testzugriff auf die Darstellung und den Synchronisierungsstatus. Der Endlauf verwendet für identische Schulvorgaben einen gemeinsamen Testzugang und setzt die Übungsdaten für jeden Fall neu. Die Prüfung kontrolliert die Gleichheit der Schulvorgaben vor jedem Fall. Die älteren App-Vergleiche öffneten je Fall einen Testzugang. Die Abrufreihenfolge und die Anordnung der Messspalten sind für die Auswertung unerheblich.

Für eine Wiederholung der damaligen CSS-Gegenprobe kann `node Erstbefund/probe.mjs "$ZWISCHENSTAND" "$OUT"` mit dem Zwischenstand d837b838 verwendet werden. Die Nachprüfung auf 3bf91a5b nutzt die dort implementierten Regeln ohne hinzugefügten Stil.
