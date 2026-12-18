# Zwei Hilfen beim Abgleich der Elternübersicht

**Entscheidung für Peter · BQ-UI-010 D · V01 · 18.12.2026**
[Sechs Seiten als PDF](V01.pdf) · [Kopie des Gesamtstyleguides](R07.30-V01.html) · [Register und Prüfstand](REGISTER.md) · [Auftrag #456](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850547911)

**Empfehlung an Atlas0-BQ.** Bei BQ-3001 die heutige Anordnung beibehalten. Bei BQ-3002 den Link direkt unter die Zahl setzen, mit mindestens 44 px Höhe, zusammenhängendem Schlusswort und Pfeil und Platz für die Fokuslinie. Die beiden Entscheidungen sind getrennt möglich. Der Entwurf verändert weder Texte noch Abläufe.

Die HTML-Datei herunterladen und lokal öffnen. Oben führen zwei Links zu den bestehenden Einträgen 5 und 12 auf Seite 19. Die Bildschirmbilder sind feste Aufnahmen. Das Katalogbeispiel unter jedem Vergleich gehört zur Originalfassung. Die Farben, Schriftgrößen und Sprache der Aufnahmen ändern sich beim Umschalten des Katalogs nicht.

## BQ-3001 · Kann ich dem angezeigten Stand vertrauen?

![Links der aktuelle rote Hinweis mit Hilfe neben der Wiederholung, rechts die Alternative darunter](Seite-1.png)

Eltern können den bisherigen Lernstand sehen, obwohl der neue Abruf scheitert. Der Hinweis unter dem Kopf warnt vor einem möglicherweise älteren Stand. Die letzte erfolgreiche Uhrzeit bleibt aussagekräftig. Eine Unterbrechung der Verbindung reicht in der Probe für diesen Hinweis allein.

- **Wiederholen** startet die Prüfung neu. Bei Teilstand heißt die Taste „Erneut prüfen“ / “Check again”, sonst „Erneut versuchen“ / “Try again”. Bei laufender Wartefrist oder erforderlicher Neuanmeldung fehlt die Taste. Die Ursache bestimmt den Hinweis, etwa Verbindungsfehler, vorübergehend nicht verfügbarer Dienst oder fehlender Zugriff. Für den Öffnungsvorgang gilt eine Gesamtfrist von 15 Sekunden. Ein früher Fehler muss diese Frist nicht ausschöpfen.
- **„Meldungen und Lösungen ›“ / “Messages and solutions ›”** öffnet den aufgeklappten Hilfeartikel „Synchronisierung fehlgeschlagen“ / “Sync failed” unter `#eltern/hilfe/BQ-3001`. Das löst keinen manuellen Neuversuch aus. „‹ Übersicht“ / “‹ Overview” führt zurück zum selben berechtigten Kind. Bei bestätigter Erholung entfällt der Hinweis.
- **Bewertung.** Die Aktion trägt gleichzeitig die Klasse für Fließtext und die einer eigenständigen Textaktion. Die Sonderregel mit 46 px Mindesthöhe gewinnt. Der Test für Fließtext verlangt dagegen inline und 0 px Mindesthöhe. Dies erklärt den Befund. Es gibt keinen Beleg dafür, dass eine Verkleinerung den Eltern hilft. Die alternative Textaktion ohne helle Fläche versetzt bei DE 390/16 den Link um 52 px und den folgenden Inhalt um 50 px. US bleibt einzeilig angeordnet. [US-Vergleich](Seite-5.png)

## BQ-3002 · Was wurde nicht übernommen?

![Links die Hilfe im Satz hinter der Zahl, rechts als eigene Aktion direkt bei der Zahl](Seite-2.png)

Der Kopf zählt aktuell ungelesene Zurückweisungen für das angemeldete Konto in den heute zugänglichen Bereichen. Dazu können persönliche, Familien- und freigegebene Bereiche gehören. Die Zahl ist weder ein Fehlerzähler für das ausgewählte Kind noch eine Summe des Verlaufs. Ohne berechtigten aktuellen Eintrag fehlt der Link.

**„Details und Lösung ›“ / “Details and solution ›”** öffnet „Abgleicheinträge nicht übernommen“ / “Sync entries not accepted” unter `#eltern/hilfe/BQ-3002`, gegebenenfalls mit Kindkontext. Die Eltern sehen den verfügbaren Grund und Zeitpunkt. „Ausblenden“ / “Hide” bestätigt die angezeigten, weiterhin berechtigten Hinweise. Der Fokus geht auf die Artikelüberschrift. Die Anzeige im Kopf verschwindet. Die Zurückweisung bleibt im Bericht, der Hinweis BQ-3001 kann bestehen bleiben. Auch hier führt „‹ Übersicht“ zum selben Kind zurück.

**Bewertung.** Im Satz entspricht das aktuelle Ziel dem Inline-Muster von R07.30. 19 px sind die gemessene Zeilenhöhe des Linkrechtecks bei 390/16, kein Verstoß gegen eine universelle 46-px-Vorgabe. Bei DE 1280/16 zerfällt der Link sogar in zwei je 19 px hohe Teile. Das umschließende Rechteck von 40,69 px Höhe enthält dazwischen unbedienbare Fläche. Die vorgeschlagene eigene Aktion erhöht den Kopf bei DE 390/16 um 52 px. Dafür ist der gesamte mittige Bereich von 44 × 44 px erreichbar. Die Info-Taste bleibt ein separates Ziel. [US-Vergleich](Seite-6.png)

![Bei großer Schrift bleibt die Kontur der Variante B beim Tabben im sichtbaren Bereich](Seite-3.png)

**Warum Variante B?** Der erste Entwurf A ließ bei DE 390/32 den Pfeil allein stehen. Selbst nach Tab endete der Link bei 844,08 px im 844 px hohen Fenster. B verteilt den Text ausgewogen und sieht 12 px Scrollabstand vor. Die Kontur einschließlich 3 px Linie und 2 px Abstand endet bei 837,08 px. Der Bildausschnitt verändert sich durch die Tastaturnavigation. Die ursprüngliche Position ohne Fokus bleibt ein eigener Prüffall. [Ist](matched/de-390-32-dark-Ist.png) · [A](matched/de-390-32-dark-A.png) · [B](matched/de-390-32-dark-B.png) · [gleicher Stand](matched/de-390-32-dark.jsonl)

## Gegenprobe · Wann sind beide Aktionen nötig?

![Reguläre Elternübersicht in Deutsch und US-Englisch ohne Warnung und ohne Zurückweisungslink](Seite-4.png)

Im bestätigten Ausgangszustand und beim angehaltenen Folgeabruf ohne frühere offene Zurückweisung fehlen beide Aktionen. Eine tatsächlich nicht entschlüsselbare Übertragung erzeugt in der Probe beide zugleich. Deshalb bleibt im Vergleich der jeweils andere Link unverändert. Ein weiterer Einstieg bei lokal fehlendem Lernstand verwendet den Wortlaut von BQ-3001 und führt zu BQ-3002. Er gehört zu Seite 19 Nr. 7 und ist hier von den beiden Synchronisationsaktionen getrennt.

**Offene Punkte für Atlas0-BQ.** Nach der Rückkehr zur Übersicht lag der Browserfokus auf dem Dokument. Die beobachtete Navigation allein belegt keinen Fokus am Auslöser. Vor einer Umsetzung Rückfokus und Leseposition am gemeinsamen Stand prüfen. LEXA-Parents meldet konkurrierende Handlungshinweise bei Zugriffsproblemen, einen Hinweis auf „Ausblenden“ bei leerer Liste und eine pauschale Kindansprache bei kontoweiten Meldungen. Bei der Zahl 1 verwendet der Artikel den Plural. Die zugänglichen Namen enthalten das sichtbare ›. Der zweite Link ist ohne Zahl wenig eindeutig. Das Handbuch erklärt den Zeitbezug, bietet aber keinen direkten Weg zu diesen Details. Keine Textentscheidung in V01.

[Funktionsprüfung](senD/Bericht.md) · [Bildprüfung](Nova.md) · [Elternverständlichkeit DE/US](lexD/LEXA.md) · [Prüfkette und Grenzen](REGISTER.md)
