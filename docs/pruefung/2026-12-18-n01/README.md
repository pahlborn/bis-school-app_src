# N01 · Stellenwerte, Protokoll und Elternhilfe

18.12.2026 · Atlas1-BQ → Atlas0-BQ · [#477 N01 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668) · [Entwurf #478](https://github.com/pahlborn/bis-school-app_src/pull/478) · [Register](Register.md) · [Prüfwege](Pruefung.md) · [Archiv](SHA256SUMS)

**T01 bis T04 umgesetzt und mit Hinweisen zur unabhängigen Abnahme vorgelegt. T05 ist als Analyse abgeschlossen.** Eine Kollision von Blattkennungen kann eine frühere Antwort aus einer anderen Runde desselben Kindes sichtbar lassen. [Entscheidung vor Freigabe erbeten](#t05). F01 bleibt unter Vorbehalt. Keine Veröffentlichung.

![Stellenwerttafel mit der 6 in der Hunderterspalte in der App und in der Vorlage](nova/T01.png)

## Ziel

PI 03 R01 › BQ-PI03-E03 › 03.03 › 03-B. [Ziel der Initiative](https://github.com/pahlborn/bis-school-app_src/blob/bdf38c2ae75421db8a304778752db7edca39eeb9/docs/styleguide/stand-8/PI-03-Ziel-R01.md) und [Ziel des Kapitels](https://github.com/pahlborn/bis-school-app_src/blob/1a7bb27080eebc00d695cd6ead9f6378835421e5/docs/konzept/entscheidungen/440/F-018-Ziel-R01.md) sind vorhanden. Ziel unverändert. Eltern sollen nachvollziehen können, was ihrem Kind gelingt und wie sie es beim nächsten Schritt unterstützen können. Die erste Antwort bleibt beim richtigen Beispiel. Die Zahlen in den Übungsdetails bleiben ihrer Zeile zugeordnet.

**PI 07 · Zielentwurf R01 für diesen Weg.** Eltern finden in Big Quest die Hilfe, die sie für ihren nächsten Schritt brauchen. Sie erkennen die beschriebenen Bereiche an den Bezeichnungen auf dem Bildschirm wieder. Ein Oberziel fehlte im PI-Verzeichnis von R07.25. Im Kapitel BQ-PI07-E02 bleibt der bisherige Entwurf erhalten. Ergänzung zur Unterstützung beim Üben gemäß [#459 R03](https://github.com/pahlborn/bis-school-app_src/issues/459#issuecomment-7763793876) und [N01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838703668) im [bestehenden Kapitel](styleguide/README.md). Der Auftrag deckt die konkrete Korrektur. Die Zielergänzung ist als Entwurf gekennzeichnet und bedarf der Freigabe durch Peter. Kein neuer Startseitenbereich. Keine Übernahme aus #481.

| Führendes Kapitel | Story und Befund | Abnahmeweg |
|---|---|---|
| BQ-PI03-E03 | F-018-US03 · K01-A01-N01 = N01-01. Als Elternteil möchte ich auch bei großer Schrift erkennen, welchen Wert eine Ziffer hat. | [T01](#t01) · [Browserprüfung](../../../tests/stand7-c.test.mjs) · [Vorlage](styleguide/README.md) |
| BQ-PI03-E03 | F-018-US02 · N01-02. Ich möchte Antworten und richtige Erstversuche auch auf einem schmalen Bildschirm auseinanderhalten. | [T02](#t02) · [Browserprüfung](../../../tests/stand7-c.test.mjs) |
| BQ-PI03-E03 | F-018-US03 · N01-03. Ich möchte hören, wohin beide Zeiger zeigen, und die Zeit selbst bestimmen. | [T03](#t03) · [Uhrtests](../../../tests/module/n01.test.mjs) |
| BQ-PI07-E02 | N01-04. Ich möchte von der Hilfe zur gleichnamigen Rubrik in der Quest meines Kindes finden. Übergabe an BQ-PI03-E03. | [T04](#t04) · [Verweise](../../../tests/elternbereich-f5.test.mjs) · [Info](../../../tests/info.test.mjs) · [Sichtbare Ziele](../../../tests/elternbereich-f6.test.mjs) |
| BQ-PI03-E03 | F-020 Z02/S02 · N01-05. Kann eine alte Antwort noch der richtigen Runde zugeordnet werden? Nur Untersuchung der bestehenden Story. | [T05](#t05) · [Reproduktion](argus/T05.md) |

## T01

[Zur Story](#ziel) · [App-Änderung](https://github.com/pahlborn/bis-school-app_src/commit/17e9d94f2b02676b04f7d7898ac45b798c3d53d9) · [Bilder](nova/T01.png) · [Messwerte und Grenzen](nova/Bericht.md) · [Gesamtstyleguide für #460](styleguide/README.md)

In 4.605 steht die 6 unter 100. Nur die numerische Eltern-Stellenwerttafel bekommt bei schmaler Breite 6 px horizontalen Zellinnenabstand und ungeteilte Zahlköpfe. Vorher 12/48 Umbrüche in der App, 16/48 in der Vorlage. Jetzt in beiden 0/48 und keine Überbreite der Tafel. 96 Zusatzwerte und 384 Vergleiche anderer Tabellen einschließlich der ursprünglichen Wortköpfe. Gegenprobe 4.065 mit 6 unter 10. Die Vorlage verwendet ein eigenes Raster. Dessen zweizeilige Variante bleibt unverändert. Separater Bestand der Vorlage bei 150 % DE in der Klassenniveautabelle mit 13 px Überbreite bei 320 und 3 px bei 330. Andere Tabellen blieben auftragsgemäß unverändert.

## T02

[Zur Story](#ziel) · [Umbruch](https://github.com/pahlborn/bis-school-app_src/commit/8ea97db8111d1f1361b00ef374321d81e2416965) · [Zusatz für unbekannte Werte](https://github.com/pahlborn/bis-school-app_src/commit/202c2f69c7a6bb92ba9a35cec6a79ea0178b5375) · [Vorher und nachher](nova/T02.png) · [Randfälle](nova/rand.mjs)

„Aufgaben beantwortet“ bleibt in der richtigen Spalte. Die Wörter können untereinander stehen. Kein Wort wird geteilt. Bei schmalem Inhalt bekommen die beiden Protokollzeilen kompaktere Innenabstände. Die Schrift bleibt gleich. 14 Antworten an 3 Tagen, davon 11 beim ersten Versuch richtig, mit der Folgezeile verglichen. 6/48 Worttrennungen vorher, jetzt keine. Bei unbekannter Anzahl, null, einer und 200 Antworten an 200 Tagen zuvor 26/192, jetzt keine. Die zugehörigen Zahlen und „Keine Angabe“ bzw. „Unknown“ sind lesbar.

## T03

[Zur Story](#ziel) · [Beschreibung](https://github.com/pahlborn/bis-school-app_src/commit/69758543e6cc21a6e57f298918cb5c3e586c94fc) · [Ziffern](https://github.com/pahlborn/bis-school-app_src/commit/1fc8e36b09ede8708a945adead0527f5846d0fe1) · [Bild](sentinel/eltern-1005.png) · [Geometrie](nova/T03.png) · [16 Namen](atlas/labels.json) · [Sprachprüfung](lexa/LEXA.md) · [AX-Baum](sentinel/QA-Bericht.md)

„Analogue clock“ beschrieb weder die Zeiger noch die Sprache. Für jede vollständig mit der gespeicherten Grafik abgeglichene Uhr übernimmt die Elternhilfe die geprüften Parameter des Zeichners. 01.1/01.2 zeigen die abgelesene Uhr, 33.1/33.2 die Ausgangsuhr der Zeitspanne. Ohne passenden Bildbeleg gibt es keine Zeigerbehauptung. Der Name für 10:05 lautet „Analoge Uhr. Der lange Zeiger zeigt auf die 1. Der kurze Zeiger steht knapp nach der 10.“ In US „Analog clock. The long hand points to 1. The short hand is just past 10.“ Er nennt keine zusätzliche Lösung. Markierung, Sprachangabe und Name gehören nur zur Elternkopie. Deren zwölf Ziffern sind aus dem Lesefluss genommen. Die CSS-Breite von 184 px hängt jetzt an einem eigenen Attribut. Kinderaufgabe und Zeichner sind unverändert.

LEXA und Argus verglichen je 1.269 generierte Uhren in DE/US. Sentinel prüfte 474 lokalisierte Namen im Chromium-Zugänglichkeitsbaum und 26 negative Fälle. Keine zusätzlichen benannten Nachfahren. 624 Größenprüfungen, 16 Bildprüfsummen unverändert. Drei EP02-Einstiegsuhren haben wie zuvor undefinierte Größenattribute im Original-SVG. Chromium meldet die Attribute, die Darstellung der Elternhilfe stimmt. Kein Nachweis hörbarer Sprachausgabe.

## T04

[Zur Story](#ziel) · [Titel und Verweise](https://github.com/pahlborn/bis-school-app_src/commit/851b72a8c67bce8dcdc8adf9c70f14a2732132b9) · [Prüfung](sentinel/t04.mjs) · [Bildweg](atlas/t04-bild.mjs)

| Aufruf aus dem Anwenderhandbuch bei 390 px und 150 % | K01 | N01 |
|---|---|---|
| DE mit synthetischem Vornamen | [Kurzform](atlas/T04-de-K01.png) | [So können Sie Alpha helfen](atlas/T04-de-N01.png) |
| US ohne Vornamen | [Kurzform](atlas/T04-en-K01.png) | [How you can help your child](atlas/T04-en-N01.png) |

Im Handbuch unter „Steuerung und Übungsstand“ führt der vorhandene Link zur Unterstützung beim Üben. Dort erzeugt eine eigene Funktion die fünf sichtbaren Regeln. Die fünfte verwendet nun denselben Titel wie die Quest, auch bei Kindwechsel und ohne Vornamen. Ohne Namen steht im Deutschen „So können Sie Ihrem Kind helfen“. Abweichendes Glühbirnensymbol entfernt. Der ältere Infodialog liest den Titel beim Öffnen. Keine Änderung der zutreffenden FAQ, der Handbuchtexte, des separaten Learning-Goals-Entwurfs oder historischer Versionshinweise. Die bisherige Quelle PT.how ist im aktiven Weg unbenutzt.

Eltern und berechtigte Lehrkraft. 12/12 passende Verweise, sechs Handbuchwege der Eltern, jeweils 288 Ansichten für Titel und FAQ, acht isolierte Zusatzhilfen einschließlich Sonderzeichen. Der alte Zusatzdialog hatte im geprüften Weg keinen aktiven Auslöser.

## T05

[Zur Story](#ziel) · [Zwischenbefund](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7838989505) · [Argus mit Schritten und Risiko](argus/T05.md) · [Wiederholung durch Atlas1-BQ](atlas/nreplay.log)

**Ursache der neuen kontrollierten Fälle bestätigt. Historische Ursache offen.** Verschiedene Ereignisse mit gleicher Zeit allein erhalten alle acht Blätter. Eine doppelte Blattkennung bei unterschiedlichen Ereigniskennungen reduziert die Anzahl in der TEST-Ableitung auf sieben. Bei einer erzwungenen Kollision im Verdrängungstest 13/14, bei mindestens 1 ms Abstand 14/14. Sind alle sieben neuen Blattkennungen identisch, bleiben zwei Blätter und 13/14. Die früheren drei erfolgreichen Wiederholungen und die fehlende ursprüngliche Kennungsspur sind dokumentiert. Bei verlorener Herkunft blendet die Hilfe vorsorglich ältere Antworten derselben Quest aus. Das kann korrekte Beispiele unterdrücken.

**Risiko bei zwei Geräten desselben Kindes.** Im lokalen Abgleich kamen jeweils 14/14 Ereignisse an. Bei 1 ms Abstand blieb die Hilfe wie erwartet allgemein. Bei Kollision unter derselben Blattkennung und demselben Ergebnisindex fehlte in der Ableitung ein Versuch. Eine ältere Antwort 346 zur richtigen Aufgabe, aber einer früheren Runde, erschien in DE und US. Kein Beleg für eine Antwort eines fremden Kindes. Die Häufigkeit im Einsatz ist unbekannt. Die Versuche mit gesteuerter Uhr und lokalen Daten sind keine Messung der produktiven Synchronisierung.

**Empfehlung an Atlas0-BQ.** Vor Freigabe der Hilfe das Risiko entscheiden. Blattkennungen, Konfliktbehandlung der Ereignisse, Verknüpfung von Aufgabe und Ergebnis und sichere allgemeine Hilfe bei ungeklärten Altbeständen separat beauftragen. Im Verdrängungstest eindeutige Erzeugungszeiten sicherstellen und Kollisionen in eigenen Gegenproben bewahren. N01 verändert weder diese Prüfung noch Kennungen, Zuordnung, Speicherung oder Lernlogik.

## Abgrenzung und Reihenfolge

[#475](https://github.com/pahlborn/bis-school-app_src/pull/475) vor [#478](https://github.com/pahlborn/bis-school-app_src/pull/478). #479 ist bereits in K01 enthalten. [Vergleich und Rücksetzpunkt](https://github.com/pahlborn/bis-school-app_src/commit/3b911a6b56adae6a566331e56f6b4e3c76630be4) · [Produktdiff](https://github.com/pahlborn/bis-school-app_src/compare/3b911a6b56adae6a566331e56f6b4e3c76630be4...202c2f69c7a6bb92ba9a35cec6a79ea0178b5375) · [T01–T04 und Schutzprüfungen](https://github.com/pahlborn/bis-school-app_src/commit/0e45acef81f58f6a9053b79b7871b9461e5e6dd4) · [T04-Nachprüfung der Hilfetitel](https://github.com/pahlborn/bis-school-app_src/commit/e9b5dd1b8a0f1ee0d01d6c68ce37afa40abef6d4) · [Vorlagenbeilage](https://github.com/pahlborn/bis-school-app_src/commit/b17fb44ada6d4af517eee5a6d1f7a46bc33c96e9). Ausschließlich index.html ändert das Produkt. HTML SHA-256 `b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206`. Der endgültige Entwurfscommit mit allen Belegen und die GitHub-Läufe stehen in [#477](https://github.com/pahlborn/bis-school-app_src/issues/477). Keine Änderungen an Lernzielen, Einstufung, Aufgabenauswahl, Rollen, Kind, Daten oder Ereignissen.

**Hinweis für spätere Versionsinformationen.** Die Zahlen in der Stellenwerttafel und im Übungsprotokoll bleiben bei großer Schrift lesbar. Die Vorlesefunktion erhält eine Beschreibung der beiden Uhrzeiger. Die Tipps zum Üben finden Sie in der Quest unter dem Titel, den die Hilfe nennt.
