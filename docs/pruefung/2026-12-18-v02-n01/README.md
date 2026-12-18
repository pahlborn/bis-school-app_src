# Ein gemeinsamer Hinweis im Elternbereich · V02-N01

![Elternübersicht mit abgelehntem Eintrag. Links der heutige Zustand, rechts der Vorschlag mit einer gemeinsamen Anzeige.](Vergleich.png)

[Bedienbare Kopie des Gesamtstyleguides](R07.30-V02-N01.html) · [PDF mit sechs Bildtafeln](V02-N01.pdf) · [Register](REGISTER.md) · [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7851283547)

**Empfehlung für Peter.** Abgleich und Zurückweisungen im selben Feld zeigen. Die beiden Ursachen und Hilfeartikel getrennt erhalten. Eltern sehen genau einmal, wie aktuell die Anzeige ist und wie viele Einträge sie prüfen können. Der Preis ist ein zusätzlicher Schritt zur Artikelauswahl, falls beides gleichzeitig auftritt. Eine einzige allgemeine Hilfe würde den konkreten Grund und die Möglichkeit zum Ausblenden verdecken.

Die HTML-Datei herunterladen und lokal öffnen. In Kapitel 19 Nr. 5 beginnt der Vergleich. Nr. 12 verweist zurück. Unter „Die Wege ausprobieren“ sind Neuversuch, Artikelauswahl, Details, Ausblenden, Rückwege und die Statusinformation bedienbar. Die Auswahl wechselt auch zu Wartefrist, Neuanmeldung und Entzug. Die Beispiele enthalten feste Testdaten. Die Hilfe ist gekürzt. Der Wechsel zum nächsten Ergebnis erfolgt über die Beispielauswahl. Die Anwendung und ihr Datenbestand bleiben unberührt.

## Vier tatsächlich erreichte Fälle

Die Folgen bezeichnen die lokalen Berichte innerhalb eines Laufs. Während eines Abrufs bleibt die bisherige Folge maßgeblich. Alle vier Fälle wurden in DE und US mit 16 und 32 px Grundschrift bei 390 × 844 beobachtet. [Sentinel](nSen/Bericht.md) · [Erstlauf](nSen/first.log) · [Gegenprobe](nSen/check.log)

|Sichtbare Hilfe|Auslöser und Ende|Ansicht und Nachweis|
|---|---|---|
|Beide|Folge 5 enthält einen tatsächlich nicht entschlüsselbaren Eintrag im persönlichen Pflichtbereich. Der letzte Erfolg stammt aus Folge 4. Das Fragezeichen bietet beide Artikel. ↻ prüft erneut.|[Ist](Bilder/de-both-390-Ist.png) · [Entwurf](Bilder/de-both-390-Soll.png) · [Bericht](nB/deboth.json)|
|Nur BQ-3001|In Folge 3 fehlt die Verbindung. Eltern können es erneut versuchen. Nach dem erfolgreichen Abruf in Folge 4 verschwindet die Warnung. Auch nach dem Ausblenden in Folge 7 bleibt nur diese Warnung.|[Ist](Bilder/de-offline-390-Ist.png) · [Entwurf](Bilder/de-offline-390-Soll.png) · [Bericht](nB/deoffline.json)|
|Nur BQ-3002|Beim angehaltenen Neuversuch nach Folge 5 läuft der Abgleich. Der bisherige Eintrag bleibt einsehbar. Keine allgemeine Fehlermeldung und kein weiterer Neuversuch. Nach der Bestätigung in Folge 6 entfallen beide Hilfeaktionen.|[Ist](Bilder/de-wait-390-Ist.png) · [Entwurf](Bilder/de-wait-390-Soll.png) · [Zwischenstand](nB/dewait.json)|
|Keiner|Bestätigt und ohne aktuellen ungelesenen Eintrag in den Folgen 2, 4 und 6. Die Uhrzeit bezeichnet den letzten erfolgreichen Abgleich dieser Sitzung. Ohne Nachweis keine Uhrzeit. Während des Abrufs tritt die Arbeitsmeldung an ihre Stelle.|[Ist](Bilder/de-ok-390-Ist.png) · [Entwurf](Bilder/de-ok-390-Soll.png) · [Folge 6](nB/definal.json)|

## Was die Symbole tun

- **↻** führt zum vorhandenen Neuversuch. „Erneut prüfen“ / “Check again” beim Teilstand, „Erneut versuchen“ / “Try again” bei Verbindungsfehler oder Zeitüberschreitung. Bei laufendem Abruf, alleiniger Zurückweisung, Wartefrist oder erforderlicher Neuanmeldung entfällt die Taste. Bei einer Sperre die erlaubte Uhrzeit beibehalten, bei Geräteentzug „Neu anmelden“ zur Anmeldung für Erwachsene. Bei Zugangsstörungen den vorhandenen Weg „Gerät neu verbinden“ erhalten. Dienststörung, fehlende Freigabe und Ablauf der 15-Sekunden-Frist für das Öffnen müssen unterscheidbar bleiben.
- **Fragezeichen im Kreis** öffnet bei einem Grund den passenden aufgeklappten Artikel. Bei beiden führt eine Auswahl zu „Synchronisierung fehlgeschlagen“ unter `#eltern/hilfe/BQ-3001` oder zu „Abgleicheinträge nicht übernommen“ unter `#eltern/hilfe/BQ-3002`. Der zweite Weg zeigt [Zeit und Grund vor dem Ausblenden](Bilder/de-Detail.png). Der [heutige Artikel](nB/dedetail.txt) zeigt die Taste zuerst. Das Modell ordnet sie dem konkreten Hinweis nach. Die internen Kennungen bleiben unsichtbar.
- **ⓘ** erklärt die letzte Bestätigung. Sie sagt nichts über den Zeitpunkt des Übens. Eine Warnung kann neben einer früheren Bestätigung stehen. [DE/US, zugängliche Namen und Folgeänderungen](nLex/LEXA.md). Vor einer Umsetzung müssten die Ortsangaben in Info, Hilfe und Handbuch „Daten und Sicherheit“ mitgezogen werden. Die Anleitung zum Ausblenden gehört nur zu einer vorhandenen Aktion, siehe BQ-BUG-002 in #495.

**Rückweg.** Heute führt „‹ Übersicht“ zurück zum selben Kind, der beobachtete Fokus liegt auf BODY. Im Modell führen Zurück und Escape zur gewählten Zeile, anschließend zum Fragezeichen. Bei Einzelziel direkt zurück zum Fragezeichen. Beim Wegfall der Aktion erhält der Status den Fokus. Der tatsächliche Abgleich muss bei unverändertem Ziel Fokus, Leseposition und Eingaben bewahren. Nach eigenem Scrollen keine automatische Rückkehr. Bei Entzug alte Auswahl und Detailinhalt verwerfen. Ein aktualisiertes Bild allein belegt das nicht.

## Warum ein verschwundener Eintrag keine Entwarnung ist

**Bestätigung.** Eine aktuelle Zurückweisung in einem Pflichtbereich verhindert die Bestätigung. Nach dem erfolgreichen Eltern-Neuversuch stieg die Erfolgszeit, es blieben null aktuelle und ein historischer Eintrag. Ob der verworfene Inhalt übernommen wurde, folgt daraus nicht. Ein erfolgreicher Klick mit weiter abgewiesenem Pflichtinhalt wurde nicht beobachtet. Bei Lehrkraft und Admin war in der [Modulprobe](nArg/Bericht.md) ein bestätigter Personenbereich mit einer zugänglichen Zurückweisung außerhalb des Pflichtumfangs vereinbar. Für diesen Fall bleibt die Zahl ohne Pauschalwarnung erhalten. Kein Beleg für einen solchen Elternklick.

**Ausblenden.** Beim erneuten Fehler der Folge 7 entfernt die Quittung nur die Anzeige für die angemeldete Person. Der Bericht enthält weiterhin eine Zurückweisung. Die Erfolgszeit ändert sich nicht. BQ-3001 bleibt bedienbar. Die Zählung gilt für alle aktuell erlaubten Bereiche der Person, unabhängig vom ausgewählten Kind. Bei einer neuen Beobachtung oder geänderten Berechtigung Liste und Zahl aus derselben gefilterten Menge neu bestimmen. Nur bei mehr als null Einträgen die Zahl zeigen. Singular und Plural siehe LEXA-Parents.

**Fehlgeschlagener Folgeabruf.** In Folge 9 waren beide Hilfen vorhanden. Die Sperrantwort HTTP 429 in Folge 10 ersetzte den Bericht. Null aktuelle, drei historische Einträge, letzte Bestätigung weiter aus Folge 8. Das ist keine Quittung oder Behebung. Der Entwurf zeigt daher den Sperrgrund und vermeidet jede Erfolgsaussage. Eine Änderung der Speicher- oder Zählregeln wäre ein eigener Auftrag.

[Schmale Ansicht mit großer Schrift](Bilder/de-both-320-Soll.png) · [US](Bilder/en-both-390-Soll.png) · [Dunkler Fokus](Pruefung/DE-Dunkel.png) · [Nova](nNov/Nova.md)
