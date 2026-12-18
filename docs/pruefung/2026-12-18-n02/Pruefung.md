# BQ:477:N02 · Prüfprotokoll R01

[Ziel und T01–05](README.md) · [Register](Register.md) · [Prüfregeln](Pruefregeln.md) · [Revisionsfolge](atlas/Stand.txt) · [PR #486](https://github.com/pahlborn/bis-school-app_src/pull/486)

**Fortschreibung** · S04 mit dem [abschließenden Produktstand ae482106](Nachtrag.md) und den erneuten Prüfungen aller vier Rollen folgt auf dieses Protokoll. Die folgenden Stände bis S03 sind Vorläufe.

## Daten und Verfahren

Vergleich ab [N01](https://github.com/pahlborn/bis-school-app_src/commit/0950d3b49ab1875939fa012a6770863e1f69c7dc) auf separaten Ständen. [Produkt am Ende der Nacharbeit](https://github.com/pahlborn/bis-school-app_src/commit/8ceb8e0747b58b23d9ce3e508ae632ff5c196e34). Nur synthetische Eingaben. Live und Test bezeichnen lokale Bauarten. Externe Konten, Nutzerbestände, Geräte oder produktive Server kamen in diesen Prüfungen nicht zum Einsatz. Die tatsächliche Übertragung wurde lokal geprüft, in der CI laufen die bestehenden Tests mit deren Testumgebungen.

- Die beiden Testreihen verwenden jeweils feste Zeitpunkte innerhalb ihrer Paarvergleiche. [Argus](argus/S02.md) am 18.12.2026 um 12 Uhr UTC, Seeds 476 und 477. [Sentinel](sentinel/QA-Bericht.md) mit Blattzeit 16.12.2026 12 Uhr UTC. Die 14 bzw. 18 Ereignisse sind unterschiedliche Abläufe. Belege sind Zuordnungen pro Aufgabe, Versuch, Kind, Wiederholung und sichtbarem Beispiel.
- [Nova](nova/S02.md) bestätigt die beiden Aufgabensummen vor dem Vergleich. [LEXA](lexa/Pruefregeln-S02.md) prüft 56 alte und 64 neue lokale Datenstände vor der Auswertung. Für die Textprobe u. a. 08.1 und 04.1, die Sprachumschaltung und ein neues belegtes Beispiel. Nova prüfte 56 Registeransichten, den Rückweg des Entwurfs, 96 Geometrieproben und 24 Darstellungen des Dialogs. Keine Gleichsetzung mit einer Freigabe für die neu vorgeschlagenen Ziele.
- [Sentinels Verlauf](sentinel/QA-Bericht.md) zeigt 158/216 erfüllte Vergleichsproben auf #478, 216/216 schon im ersten Korrekturstand, zugleich noch weitere Fehler außerhalb dieser 216. Z06 insgesamt 285/285, darunter zehn Tab- und zehn Fokusfälle. Der bis dahin einzige weitere Produktunterschied betraf Sprache und Dialogbeschreibung. Danach 22/22 und 91/91 auf b189a8e5 sowie drei lokale Abgleichläufe. Überschneidungen werden nicht summiert.
- [Aufgabenabgleich](argus/Z04.md) mit 208 passenden und 208 abweichenden vollständigen Schlüsseln, zwei opaken Altschlüsseln, Wiederherstellung und schrittweisem Lesen. Bei erkennbarer Mehrdeutigkeit bleibt das Schreiben gesperrt. Die Gegenbeispiele ohne Vorgeschichte sind ausdrücklich Teil des Urteils.

## Phasen

**[V1-Datenweg](argus/S02.md)** · Offline je sieben eigene Ereignisse. Während des Abrufs bleibt die Elternansicht leer, dann liegen 14 Ereignisse im Zwischenstand und null in der App. Erst nach Freigabe sind alle drei geordneten Protokolle gleich. Je zwei Blätter, zwei zugehörige Versuche und Wiederholungen, allgemeine Hilfe DE/US. Nach signiertem Geräteentzug erzeugt A lokal ein weiteres Ergebnis. Das berechtigte Elterngerät verwirft genau dieses Ereignis mit `geraet-nicht-angemeldet`. Die bestätigten Protokolle und Projektionen bleiben auf den anderen Geräten gleich. Das abgelehnte Ergebnis bleibt lokal auf A. Getrennte Folgeprüfung des Hinweises und der Historie.

**[Bedienweg im Browser](sentinel/QA-Bericht.md)** · Vier synthetische Kinder, je vier Bereiche. Nach der Anmeldung erzeugte die Elternansicht einen lokalen glance_set-Eintrag. 16/16 und die letzte Zeit allein bedeuteten daher noch keinen bestätigten Zustand. Zusätzlicher Abruf mit expliziter Bestätigung, identischen Profil-IDs und ohne offenen Eintrag. Gehaltener Abruf zeigt Syncing data, realer HTTP 401 am lokalen Dienst führt zu Connect again mit alter Bestätigungszeit. Gültiger Zugriff bestätigt 16/16. Ein absichtlich ungültiges Lernpaket wird mit `format` abgewiesen. 15/16, eine aktuelle Zurückweisung mit einer Detailzeile und unveränderter letzter Bestätigung. Nächster Abruf 16/16, aktueller Zähler null, Historie erhalten. Diese Prüfung der Bedienung ist vom gerätebezogenen Ereignisfall getrennt.

## Erstfehler und Nacharbeit

| Verantwortlich · Ausgangslage | Abweichung und Nachweis | Änderung und Gegenprobe |
|---|---|---|
| Atlas1-BQ · T01–04 | Zeitkennung, erste passende Alt-ID, nach Restore falsches Verwerfen und veraltete Beispiele. [Vorbefund](argus/Z01.md) und [RA-1](argus/Z02.md). | Zufallskennung, Auswahl kontrolliert, Wiederherstellung über die verfügbare Historie geprüft. Eindeutige Altbestände als Positivprobe. [RA-Nachlauf](argus/Z04.md). |
| Atlas1-BQ · Verwerfen während einer Kinderantwort | Erneutes Lesen mit blockierender Rückfrage und auch ein Timer genügten nicht. Z04 nur 3/10, Z05 4/10 Tabproben. [Sentinel](sentinel/QA-Bericht.md). | BQ-Dialog und Prüfung direkt vor der Aktion. Z06 und Nachtrag mit echtem dritten Tab. Die alte Warteprobe bleibt ein Erstbeleg. Der neue Test wartet begrenzt auf Speichern und Dialogaktionen. |
| Nova, LEXA, Sentinel, Argus · Aufbau | [Farbzustand und Mischstände](nova/S02.md), [Eingabe und Versionswechsel](lexa/Pruefregeln-S02.md), [Großschreibung, Optionspräfixe und Anfangsstatus](sentinel/QA-Bericht.md), [Erwachsenenkennung](argus/S02.md). | Eindeutige Eingaben und Sollzustände erneut geprüft. Bei Nova und LEXA fehlen einzelne vor den fünf Regeln überschriebene oder nicht separat archivierte Rohvorläufe. Befunde und vorhandene Belege bleiben erhalten. Keine nachträgliche Rekonstruktion als Originalmessung. |
| Atlas1-BQ · frühe Schutzläufe im beweglichen Arbeitsbaum | [59/82](atlas/schutz1.log.gz) während US01/02 und [81/82](atlas/schutz2.log.gz) im Dialogumbau. Alter Test setzte zwei verschiedene Erzeugungen mit derselben ID einer Wiederübertragung gleich. Historische Quell- und Funktionswerte, PDF und UI-Vergleich meldeten Differenzen. | Eigener Fall mit unverändertem Ereignis und zusätzlicher Konfliktfall. Exakte Rückführung der drei Dateien und betroffenen Funktionen für die historischen Tests. Dialog über die neue Schaltfläche bedienen, PDF auf Code prüfen. Diese Vorläufe haben keinen einheitlichen Prüf-SHA und sind kein Abnahmestand. |
| Atlas1-BQ · Sandbox der neuen Fälle | [5/7](atlas/neu1.log) ohne Seitenstruktur, zwei Nullzugriffe beim Neuzeichnen. | Vollständigen Seitenaufbau einschalten. [7/7](atlas/neu2.log). |
| Atlas1-BQ · identische Klicks | [110/111](atlas/schutz3.log.gz) und CI 3. Feste Uhr und Aufgabenseed lieferten jetzt unterschiedliche Blattschlüssel. Jede Zuordnung enthielt den jeweiligen Zufallswert. | Gleiche zwei 128-Bit-Eingaben nur für den Bauvergleich. Nach jedem Klick echte Kennung prüfen. Sämtliche Feldvergleiche bleiben bestehen. [2/2](atlas/vergleich1.log) und [111/111](atlas/schutz4.log). Freie Zufallswerte separat in den N02-Fällen. |
| Atlas1-BQ · CI 4 | Zwei zusätzlich geschützte Vergleiche von showResults meldeten die geänderte Auswahl des Restblatts. | In den beiden erwarteten Quelltexten nur den einen alten Suchausdruck durch activeSheet() ersetzen. Keine Änderung an Belohnung, Baum oder Titel. [24/24](atlas/ep1.log). |
| Atlas1-BQ · CI 1 | Die Live-Quelle enthielt in einem nicht ausgeführten Pfad das Wort mergeLog. Das verletzt US11.1. | Ordnung und Ermittlung der Konflikte ins V1-Lesemodul verschoben. Rahmenprüfung unverändert. [Nachprüfung](argus/S03.md). |

[Erster CI-Lauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295261870) · [Fehlerauszüge](atlas/CI1.txt) · [erste Bildläufe](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295261887). Die historische Ursache des 13/14-Laufs ist weiterhin unbekannt. Die neuen Versuche erklären sie nicht.

## Nachprüfung auf 8ceb8e07

Prüfstand vor den Nachweisen `8ceb8e0747b58b23d9ce3e508ae632ff5c196e34`. [CI 1](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295261870) hatte 1.860 von 1.864 bestanden. Die vier Fehlschläge sind oben einzeln behandelt. [Lokale Gegenprobe mit 134/134](atlas/schutz5.log) einschließlich der vier Fälle, ohne Ausfälle, Abbrüche oder übersprungene Tests. Nach der Korrektur zusätzliche Prüfung der betroffenen Wege durch alle vier Rollen.

- [Argus](argus/S03.md) · 8/8 direkte Vergleiche der Reihenfolge und der Sperren vor und nach Auslagerung, alte Kennungen, Wiederherstellung und Entzug. Unveränderter US11.1-Test bestanden.
- [Sentinel](sentinel/S03.md) · US11.1 im ersten Stand reproduziert und danach bestanden. 95/95 live und 126/126 test, 16 direkte Gegenproben, DE/US, Altbestände, Wechsel und tatsächliche Ablehnung.
- [Nova](nova/S03.md) · T03 in beiden Sprachen und Abgleichreihenfolgen, vier gleiche Darstellungen, beide AB-Bilder bytegleich.
- [LEXA](lexa/S03.md) · 16/16 sichtbare und zugängliche Texte unverändert, 40 bestätigte Rücklesungen. 08.1 mit belegter 89, allgemeiner Hilfe und danach 87.

Die beiden vorhandenen CI-Workflows erhalten als zusätzlichen Zielzweig nur die Basis von #478. Unveränderte Testbefehle, keine neue Bereitstellung. Die CI zum letzten SHA einschließlich dieses Archivs samt Jobzahlen und Artefakten wird in [#486](https://github.com/pahlborn/bis-school-app_src/pull/486) und [#477](https://github.com/pahlborn/bis-school-app_src/issues/477) verlinkt. Keine Schlussfolgerung aus einem älteren grünen Lauf.

## Reproduktion

Vollständige Git-Historie für die Quellvergleiche, Node 22, Playwright und Chromium wie im Verify-Workflow. Aus dem Projektverzeichnis in einer lokalen Prüfumgebung. Der zweite Arbeitsbaum ist die Referenz. Die Proben der Rollen im jeweiligen Bericht mit dessen ausgewiesenen Revisionen und Verzeichnisstruktur starten. Die vollständige Regression wird in der CI in sechs Teile zerlegt.

```bash
git worktree add --detach ../n02-vorher 0950d3b49ab1875939fa012a6770863e1f69c7dc
sha256sum index.html src/module/ableitung.mjs src/module/lesen.mjs
node --test --test-concurrency=2 tests/module/{*guard*,ueh-r01,n01,n02,rahmen,ep05-ci-scope,titel,ableitung,lesen,schnappschuss}.test.mjs tests/{pdf,blaetter,ableitung-vergleich,ui-korrektur-erhalt}.test.mjs
node werkzeug/testinstanz.mjs
node docs/pruefung/2026-12-18-n02/atlas/start.mjs
npm test
(cd docs/pruefung/2026-12-18-n02 && sha256sum --quiet -c SHA256SUMS)
```

[Quellen und Prüfsummen](atlas/Stand.txt) · [Testbau](atlas/bau2.log) · [lokaler Start](atlas/start2.log). 18 Kontrollen, fünf Dateien. 7.456.037 Bytes HTML auf 8ceb8e0, identische HTTP-Antwort auf Loopback und sichtbare Geräteverbindung im Chromium. Keine Anmeldung an einem realen Dienst. Der Bau setzt Commit und Bauzeit ein. Eine andere Ausgabesumme bei neuer Revision oder Zeit ist zu erwarten.

Die älteren Prüfungen erhalten nur bei exakten Dateisummen bzw. Funktionswerten den [geprüften N01-Ausgangstext](../../../tests/n02-inversen.mjs). Jede zusätzliche Änderung muss die Schutzprüfungen erreichen. [Negativkontrollen](../../../tests/module/n02.test.mjs). Die wiedergegebenen Erstprotokolle sind teils komprimiert, mit `gzip -dc` lesbar. Die Grenzen der Laborprüfung umfassen externe Geräte und Dienste, Safari, physische Drucke, tatsächliche Sprachausgabe und die spätere gemeinsame Integration mit U02.

**Archivform.** Drei lesbare Kopien wurden am Zeilenende von Leerzeichen befreit. [Originale](atlas/originale) enthält LEXA.md, grades-s02.mjs und den US11.1-Erstfehler US11-ax.tap als bytegenaue gzip-Dateien sowie die beiden ursprünglichen Rollenverzeichnisse der Prüfsummen. Die Summen direkt unter lexa und sentinel gelten für die lesbaren Kopien. Geprüfte Eingaben und Resultate sind unverändert.
