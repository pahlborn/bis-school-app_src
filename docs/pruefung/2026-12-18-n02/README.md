# BQ:477:N02 R01 · Blattkennungen und Zuordnung

18.12.2026 · Atlas1-BQ → Atlas0-BQ · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7839792241) · [Entwurf #486](https://github.com/pahlborn/bis-school-app_src/pull/486) · [Arbeitsregister](Register.md) · [Prüfung und Erstbefunde](Pruefung.md) · [Prüfsummen](SHA256SUMS)

**Prüfstand für die Rückgabe** · [S04 · Wiederverwendung einer alten Kennung nach Verwerfen oder Verdrängung](Nachtrag.md). Geltender Produktstand [ae482106](https://github.com/pahlborn/bis-school-app_src/commit/ae4821068a2dbf5d3fbf6886173398e76c2f954c). Der Nachtrag ergänzt T04 und T05 und enthält die erneute Prüfung aller vier Rollen.

**Zur unabhängigen Gesamtabnahme.** Der [N01-Stand #478](https://github.com/pahlborn/bis-school-app_src/tree/0950d3b49ab1875939fa012a6770863e1f69c7dc) lässt gleichzeitige Blätter zusammenfallen. Selbst bei vollständig übertragenen Ereignissen kann dann ein altes Antwortbeispiel erscheinen. [T05-E/F](../2026-12-18-n01/argus/T05.md) und [N01-A01](N01-A01.md) sind die Ausgangspunkte. [Produktänderungen](https://github.com/pahlborn/bis-school-app_src/compare/0950d3b49ab1875939fa012a6770863e1f69c7dc...ae4821068a2dbf5d3fbf6886173398e76c2f954c) ausschließlich in index.html, src/module/ableitung.mjs und src/module/lesen.mjs. Die [Testfälle](../../../tests/module/n02.test.mjs) gehören zum Entwurf. Keine Freigabe zur Zusammenführung oder Auslieferung.

## Ziel

Das Kind kann auf dem gewählten Blatt weiterarbeiten. Eltern sehen nur belegbare Beispiele. Ziel unverändert nach [N02](N02.md). [Gesamtstyleguide R07.30](https://github.com/pahlborn/bis-school-app_src/blob/bab4dd58e0b95371cc9b6c62252e0dc566e3abb7/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) → Register → **Üben und Lernen › Arbeitsblätter** sowie **Betrieb und Daten › Start und Abgleich**. Betroffene Anzeige unter **Lernentwicklung verstehen › Fach und Lernverlauf**. Zuordnung im vorhandenen Register geprüft. Kapitel und Zielstatus stehen in [Novas Abgleich](nova/Z01.md), je Fall ist Z die Zielprobe und S die gesonderte Gestaltungsprobe.

| Story R01 | Führendes Epic | Zielstatus und Weg zu den Belegen |
|---|---|---|
| BQ:477:N02:US01 · Kind und Eltern unterscheiden ihre Blätter | BQ-PI05-E02 Arbeitsblätter | PI05 und E02 Zielentwürfe R01 · [T01](#t01) · [T02](#t02) |
| BQ:477:N02:US02 · Beim Abgleich bleiben Versuche zugeordnet | BQ-PI08-E01 Start und Abgleich | PI08 und ergänzendes E01-Ziel als Entwürfe R01 · [T03](#t03) · [T04](#t04) · [T05](#t05) |

Die [separate, rücknehmbare Beilage](nova/R07.30-N02.patch) ergänzt die fehlenden Ziele und verweist vom Register auf T01–05. Entscheidung über diese Entwürfe bei Peter. BQ-PI08-E01 R04 gilt weiterhin nur für F-014. BQ-PI03-E03 R01 bleibt unverändert und ist der Prüfpunkt für die Auswirkung von US02 auf die Elternhilfe. Codehinweise im vorhandenen Hilfetext und Kinderhandbuch dienen der Blattwahl. Kein neues Lernziel. #460 und #481 unverändert belassen.

## T01

**US01 · Z01** · In derselben Millisekunde auf einem oder zwei Geräten ein Blatt erstellen, auch mit gleicher Nummer und gleichem Tag. Bei N01 genügte die Uhrzeit als Kennung. Jetzt entstehen offline je 16 Zufallsbytes mit Web Crypto. Die ganze Kennung ist der Schlüssel im bestehenden V1-Format. Erneute Lieferung desselben Ereignisses zählt über dessen Ereignis-ID einmal. [Datenprobe](argus/Z04.md) · [Funktionsprobe](sentinel/QA-Bericht.md)

**S01** · [Gegenüberstellung](nova/Nova.md). Die ersten acht Hex-Zeichen dienen dem Ablesen in Kinderliste, Runde, Elternbereich und Papier- bzw. PDF-Köpfen. Der Kurzcode wählt kein Blatt aus. Auch die PDF-Datei trägt ihn. Gleiche sichtbare Blattbezeichnungen bleiben im erkennbaren Konflikt gesperrt. Die dort untersuchten dreiseitigen Zahlenblätter haben wie bisher keinen eigenen Kopf auf der Fortsetzungsseite.

## T02

**US01 · Z02** · In beiden Bauarten aus mehreren Blättern das zweite wählen, Aufgabe lösen oder direkt Lösung aufrufen, Wiederholung kontrollieren und nur das unberührte dritte verwerfen. Ein Klick bleibt an Kind, Kennung, Nummer, Tag, Schreibsprache und geordnete Aufgaben gebunden. Ein Wechsel, ein neuer Versuch oder widerrufener Zugriff verhindert die veraltete Aktion. [Erstfehler und echte Tabs](sentinel/QA-Bericht.md) · [Berechtigungsfälle](argus/Z04.md)

**S02** · [DE/US, Fokus und Umbruch](nova/Z05.md) · [Zugängliche Beschreibung](lexa/Nachtrag.md). Im offenen BQ-Dialog kann die Kinderantwort eintreffen. Bei Bestätigung wird der Stand erneut gelesen. Abbrechen und Esc erhalten das Blatt. [320 px bei 150 %](nova/dialog/de-320-150-dark.png) · [US](nova/dialog/en-320-150-dark.png)

## T03

**US02 · Z03** · Zwei synthetische Geräte für dasselbe Kind. Gleichzeitige und um 1 ms versetzte Erzeugung, beide Lieferfolgen und erneute Zustellung. Je zwei neue Blätter, zwei zugehörige Versuche und Wiederholungen. Aufgabenbezug und Ergebnis geprüft. 14 Ereignisse allein hätten den N01-Fehler übersehen. [V1](argus/Z04.md) · [Abrufphasen](Pruefung.md#phasen)

**S03** · [Elternhilfe](nova/Nova.md) · [Sprachprüfung](lexa/LEXA.md). Bei Erstversuchen 843 und 346 und anschließend direkt aufgerufener Lösung erscheint in DE und US kein altes Beispiel 346. Hilfe und Entwicklungskennzeichnung bleiben vorhanden.

## T04

**US02 · Z04** · Ein eindeutiges altes Blatt bleibt nutzbar. Doppelte Altkennung, widersprüchliche Aufgabe, wiederverwendete Kennung nach Wiederherstellung und verspätetes Ergebnis bzw. Verwerfen gesondert geprüft. Verschiedene Erzeugungen mit gleicher Kennung werden nicht als erneute Lieferung behandelt. Vor einer Korrektur werden die erkennbare Aufgabenkennung und die Eindeutigkeit geprüft. Bei bekannter widersprüchlicher Belegung kann auch eine beabsichtigte Aktion gesperrt bleiben. [RA-1](argus/Z02.md) · [Nachprüfung und V1-Grenze](argus/Z04.md)

**S04** · [Blattwahl und Konflikthinweis](lexa/LEXA.md) · [Papierfälle](nova/Nova.md). Betroffene Einträge werden ausgeblendet. Die Eltern erfahren den Grund und können ein neues Blatt erstellen. Unklare persönliche Beispiele entfallen zugunsten der allgemeinen Hilfe. Kein Rückgriff auf den ersten Treffer.

## T05

**US02 · Z05** · Nach acht neuen Blättern können Blatt und spätes Ergebnis im abgeleiteten Stand fehlen. Das verfügbare V1-Protokoll begrenzt die Verwendung älterer Antworten anhand der tatsächlichen Ereignisfolge je Aufgabe. Eine spätere belegte 87 wird wieder gezeigt. [Vorher](argus/Z01.md) · [Nachher und Gegenproben](argus/Z04.md) · [Kind- und Themenwechsel](sentinel/QA-Bericht.md)

**S05** · [DE/US](lexa/LEXA.md) · [Sichtprüfung](nova/Nova.md). Ursprüngliches Beispiel, allgemeine Hilfe und neues Beispiel getrennt verglichen. Kein Themen- oder Kindübertrag in den geprüften Abläufen.

## Grenzen und Rückweg

- Es gibt keine Migration, keine Änderung am V1-Vertrag, an Lernregeln, Bewertungsmaßstäben, Rechten oder realen Beständen. Die Zuordnung entscheidet, ob ein Ergebnis sicher angewendet werden kann. Bei Verdrängung eines Teils einer Doppelkennung werden die restlichen gleich gekennzeichneten Blätter ebenfalls aus der sichtbaren Auswahl genommen. Damit können weniger als acht bleiben.
- Ein isolierter alter Schnappschuss kann frühere Belegungen bereits verloren haben. Dann können unerkennbare Altfehler fortbestehen, bis hin zu einer alten Antwort oder zum Verwerfen eines ersetzten Blattes. [Konkrete Gegenbeispiele](argus/Z04.md). Keine Behauptung, beliebige verlorene Daten wiederherstellen oder alle gleichzeitigen Schreibzugriffe absichern zu können. Die Ursache des historischen 13/14-Laufs bleibt ungeklärt.
- Der eigene Entwurf kann zurückgestellt werden. [Rücksetzpunkt #478](https://github.com/pahlborn/bis-school-app_src/commit/0950d3b49ab1875939fa012a6770863e1f69c7dc) enthält keine N02-Änderung. Bei einem isolierten Prüfstand diesen Commit separat auschecken, Testbau neu erstellen, nur synthetische Testprofile verwenden. Kein Zurückschreiben alter Daten. Keine Übernahme von U02 ohne Einzelabnahme und eigenen Auftrag.
