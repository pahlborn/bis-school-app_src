# [BQ:456:D:V01:QA_REPORT:V1] · Sentinel · 18.12.2026

**PASS_WITH_LIMITS für die Funktionsprobe** · Die Hilfen führen zu verschiedenen Zielen. Die 46 px betreffen bei 16 px Schrift allein den Hilfezugang im Banner. Die Gestaltung bleibt offen.

PI 07 · BQ-PI07-E01 · D-US01/05 mit Status PI 08. #456 Kommentare 7850547911 und 7850612016, #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872. Sentinel /root/sentinel, qa-agent-sentinel und BQ-QP01 R01 Skillrevision 1, Register R05 ac537987. Vorbefassung als Prüfer #447, keine Erstellung von #492. R07.30 bab4dd58 Zeile 421 beschreibt den Inline-Link, 1478–1479 die Hilfen. App index.html Zeilen 7308–7340, 9396–9425 und 9695–9726.

## Prüfung und Befund

Je zwei Elternläufe DE und US mit 16 und 32 px Schrift, 390 × 844 CSS-px, hell. DE per Tab und Enter, US über simulierte Berührung, Zusatzaktionen per Klick. Synthetische Zwei-Kind-Familie und verschlüsselter lokaler Transport. Je Lauf zuerst bestätigte Übersicht. Kind A und dieselben vier Antwort-IDs blieben im Lauf erhalten. Vergleiche der beiden Linkhöhen im selben Zustand derselben Seite. Die Zeit bezieht sich auf den jeweiligen Testlauf in UTC.

|Fall|Soll und beobachteter Verlauf|Beleg und Urteil|
|---|---|---|
|Z0|Bestätigt und während des jeweils angehaltenen Folgeabrufs vor der Störung beide Hilfeaktionen abwesend.|4/4 passed · Z0, pending1, pending2|
|Z1|Datentransport unterbrochen. Nur BQ-3001 im Warnbanner, „Erneut versuchen“ und „Meldungen und Lösungen ›“. Der Link öffnet #eltern/hilfe/BQ-3001 aufgeklappt. „‹ Übersicht“ führt zu #eltern mit gleichem Kind. Nach neuem erfolgreichen Versuch verschwindet das Banner.|4/4 passed · Z1, BQ-3001, return BQ-3001, resolved1|
|Z2|Ein tatsächlich nicht entschlüsselbarer Eintrag im Personenbereich erzeugt gleichzeitig BQ-3001 mit „Erneut prüfen“ und in der Statuszeile eine aktuelle Zurückweisung mit „Details und Lösung ›“. Letzterer öffnet #eltern/hilfe/BQ-3002 mit einem Eintrag. Gleicher Rückweg wie Z1.|4/4 passed · Z2, BQ-3002, return BQ-3002. Bei 16 px zusätzlich beide Ziele direkt aus Z2 geöffnet.|
|Z2 Ausblenden|„Ausblenden“ entfernt den ungelesenen Hinweis und die Detailzeile. Fokus auf der Zusammenfassung. Die Zurückweisung im Bericht und BQ-3001 bleiben bestehen.|4/4 passed · hidden, hiddenBack|
|S1/S2|Gemessene Rechteckhöhen BQ-3001 / BQ-3002 bei 16 px in beiden Sprachen 46 / 19 px, bei 32 px 99,1875 / 38 px. Keine Gleichheit. Nach Tab war am jeweiligen Link eine Kontur erfasst. Nach Rückkehr lag der Fokus auf BODY.|4/4 Messungen · small.log und first.log, Z2. Gestaltung und Randtreffer gesondert bewerten.|

## Erstfehler und Gegenprobe

**QA-V01-01 · invalid, Prüfannahme korrigiert.** Nach Ausblenden entfernte die Probe das schon gelesene fehlerhafte Paket aus dem Nachbau und erwartete irrtümlich Bestätigung. first.log und small.log belegen vier Zeitüberschreitungen nach je 7500 ms bei diesem Zusatzschritt. Diagnose mit identischem Ablauf bei 32 px in check.log. Nach Entfernung war der Personenbereich ungültig (removed). Erneutes Bereitstellen genau desselben Pakets und erneute Prüfung ergaben einen vollständigen Folgebericht ohne aktuelle Zurückweisung, beide Aktionen verschwanden (restored, resolved2, 2/2 passed). Die Folgebestätigung belegt keine Übernahme des zurückgewiesenen Inhalts. Der Erstfehler bleibt dokumentiert. Die ersten beiden Skripte initialisierten die zusätzliche Prüfvariable für accessA und linkA nicht. Dafür ausschließlich check.log verwenden. In allen Läufen sind ausgewähltes Kind, owner und Antwortidentität getrennt belegt.

## Nachvollziehbarkeit und Grenzen

Node 24.22.3, Playwright 1.62.1, Chromium 156.0.8078.79 Linux. Im Verzeichnis senD liefen bash run.sh de en → first.log (Exit 1), bash small.sh de en → small.log (Exit 1), bash check.sh de en → check.log (Exit 0). Jeweils UTC-Anfang und Ende im Protokoll. fixture.mjs basiert auf #492 docs/pruefung/2026-12-18-d-u01/sentinel/S03/fixture4.mjs. Für die isolierte Weiterleitung wurde route.fetch mit route.fulfill verwendet. Eigene Bedienfolge, keine Nachfokussierung. Keine externen Zugriffe oder Seitenfehler. Testkontexte und Nachbau beendet, Arbeitsbaum vor und nachher sauber.

Keine reale Geräteprüfung, Safari-, VoiceOver-, Dark-Mode-, Rollenwechsel- oder Gesamtregression. Keine Aussage über die gesamte Trefferfläche. Keine Veröffentlichung oder Selbstabnahme. Atlas2-BQ übernimmt den Befund zur getrennten Gestaltungsentscheidung.
