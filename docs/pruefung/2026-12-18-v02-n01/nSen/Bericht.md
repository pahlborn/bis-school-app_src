# [BQ:456:D:V02-N01:QA_REPORT:V1] · Sentinel · 18.12.2026

**PASS_WITH_LIMITS für die Ablaufprobe.** Alle vier Kombinationen sind auf #492 erreichbar. Nur BQ-3002 erschien während der laufenden Prüfung. Nach bestätigter Wiederholung des betroffenen Pflichtbereichs blieb allein die Historie. Auch ein fehlgeschlagener Folgeabruf kann die sichtbare Zurückweisung ablösen.

PI 07 E01/E02 · D-US01/05 · PI 08 E01 F-014 · #456 Kommentare 7851283547, 7851252339, 7850612016, 7850844007. Stand f12f53c5f8c950f94196edbdff2444e2b3e5b872. R07.30 bab4dd58 Z. 1123–1128 und 1478–1479. /root/sentinel, qa-agent-sentinel samt QA-Vertrag, bq-sentinel Skillrevision 1, QP01 R01 gemäß Register R05 ac537987. Vorbefassung #447 und #456 V01 als Prüfer. Keine Entwicklung oder Selbstabnahme.

## Beobachtungen in der Elternübersicht

Vier getrennte Sitzungen mit je zwei synthetischen Kindern. Je Sprache und Schrift eine Sitzung. Kind A, Zugriffsrecht und vier ursprüngliche Antwort-IDs blieben innerhalb jedes Laufs gleich. Die Nummer der Folge bezeichnet den lokalen Abgleichbericht. Die Testmarke Z2 bedeutet wie in V01 „beide“. Geprüft wurde die Sichtbarkeit der beiden Hilfeaktionen und ihrer Meldungen. Laufende Arbeit ist kein BQ-3001-Fehler.

|Fall und Nachweis|Auslöser, Aktion und Ende|Urteil|
|---|---|---|
|Keiner · Z0, resolved1|Bestätigte Folge 2 und noch keine Ablehnung. Erneute Bestätigung nach Netzausfall in Folge 4. Beide Aktionen fehlen, letzte Erfolgszeit vorhanden.|4/4 passed|
|Nur BQ-3001 · Z1|Unterbrochener Abruf, Folge 3. Banner mit „Erneut versuchen“ und „Meldungen und Lösungen ›“. Die Hilfe öffnet BQ-3001. Nach Freigabe und Klick bestätigt Folge 4.|4/4 passed|
|Beide · Z2|Folge 5. Tatsächlich nicht entschlüsselbarer Eintrag im Personenbereich. Banner „Erneut prüfen“ mit BQ-3001-Hilfe und Kopfzeile mit einer aktuellen Zurückweisung und „Details und Lösung ›“ zu BQ-3002. Beide Artikel einzeln geöffnet und zurückgekehrt.|4/4 passed|
|Nur BQ-3002 · only2|Klick auf Wiederholung, nächsten Zugriff angehalten. Weiterhin Folge 5. „Daten werden synchronisiert … · 1 aktuelle Zurückweisung Details und Lösung ›“ und „Wir prüfen den Lernstand erneut …“. Kein Fehlerbanner, kein zweiter Neuversuch. BQ-3002 öffnet den Artikel mit einem Eintrag. Rückkehr zur Übersicht während der Prüfung möglich.|4/4 passed|
|Erfolg · success2|Abruf fortgesetzt, ohne das abgelehnte Paket aus dem Nachbau zu entfernen. Folge 6 bestätigt, Zeitstempel erhöht, null aktuelle Zurückweisungen, eine historische. Beide Hilfeaktionen verschwunden. Übernahme des früher verworfenen Inhalts ist dadurch nicht bewiesen.|4/4 passed|
|Ausblenden · bothAgain, hidden, hiddenBack|Neue Zurückweisung, Folge 7. „Ausblenden“ im geöffneten Artikel setzt Fokus auf dessen Zusammenfassung. Kopfaktion BQ-3002 und Detailzeile entfallen. Weiterhin eine Zurückweisung im Bericht, zwei in der Historie. BQ-3001 und Wiederholung bleiben bestehen.|4/4 passed|
|Gegenprobe · check.log final, bothThird, pending4, limit|Folge 8 bestätigt. Neue Ablehnung in Folge 9 erzeugt beide. Bei Rückkehrsignal nur BQ-3002 während laufender Prüfung, diesmal ohne Arbeitsbanner. HTTP 429 ergibt Folge 10 mit BQ-3001, Sperrzeit und Hilfe ohne Wiederholtaste. Null aktuelle Zurückweisungen, drei historische. Zeitstempel weiter aus Folge 8. BQ-3002 verschwand hier ohne Behebung und ohne Ausblenden.|2/2 passed bei 16 px|

DE mit Tab und Enter, US mit simuliertem Touch. Beide Links öffnen #eltern/hilfe/BQ-3001 bzw. #eltern/hilfe/BQ-3002 aufgeklappt. „‹ Übersicht“ führt zu #eltern, Fokus BODY. Der Neuversuch setzt den Fokus auf den Arbeitsstatus. Zusatzaktionen wie Ausblenden per Klick. Die Uhrzeit des letzten Erfolgs fehlt während des laufenden Abgleichs in der sichtbaren Zeile. Der frühere Wert bleibt intern gespeichert. ⓘ blieb im Kopf sichtbar.

## Einordnung und Grenzen

index.html 7290–7322, 9361–9398, 9695–9716 und src/module/ansichtszustand.mjs 82–91, 131–158. Sichtbar sind ungelesene Einträge des aktuellen Berichts für berechtigte Bereiche. Die Bestätigung eines Bereichs und das Verschwinden einer Zeile sind getrennte Signale. index.html 9199–9237 und src/module/anmeldung.mjs 517–550 schließen Erfolg mit aktueller Zurückweisung eines Pflichtbereichs aus. Für abweichende Berechtigungsumfänge lässt sich aus dieser Elternprobe kein genereller Ausschluss ableiten. Neuanmeldung und Sperrfrist schließen laut Code den Neuversuch aus. Neuanmeldung und Rechtewechsel hier nur im Code betrachtet.

Chromium 156.0.8078.79 auf Linux, Node 24.22.3, Playwright 1.62.1, 390 × 844 CSS-px, hell, UTC. Lokaler verschlüsselter GitHub-Nachbau, keine Außenanfragen. In nSen liefen bash run.sh de en mit 32 px (first.log, 19:43:26–43 UTC) und bash check.sh de en mit 16 px (check.log, 19:43:50–19:44:05 UTC), beide Exit 0. Originalskripte und Protokolle anbei. Quellstand vorher und nachher sauber, Kontexte und lokale Server beendet.

**Erstbefund QA-N01-01 · invalid für die Zusatzmessung final in first.log.** Das Warten auf einen leeren Laufzeiger endete vor Beginn des Folgeabrufs. Die Probe erfasste zweimal den laufenden Zustand statt der Bestätigung. Der nachgeschaltete Sperrversuch traf deshalb bereits diesen Abruf. In check.log ist final an den bestätigten Zustand gebunden und der Sperrversuch durch einen eigenen weiteren Fehler getrennt. Nur diese beiden 16-px-Läufe belegen den getrennten Zusatzfall. Der erste Erfolg success2 war in allen vier Läufen bestätigt.

Keine Geräte-, Safari-, VoiceOver- oder Gesamtprüfung. Entscheidungsvorlage und Veröffentlichung nicht geprüft. Atlas2-BQ erhält die Ergebnisse zur Einordnung in #456 und #495.
