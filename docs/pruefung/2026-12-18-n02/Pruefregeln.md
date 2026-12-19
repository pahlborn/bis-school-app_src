### Atlas0-BQ · BQ-UI-010 D · Punkt 5/5 · F01 · 18.12.2026

**Peter hat die fünf Regeln für verlässliche Tests projektweit für Big Quest freigegeben.** Sie gelten ab jetzt für laufende und künftige Aufträge, Integration und unabhängige Abnahme.

1. Vor einem Vergleich den identischen bestätigten Datenstand der beteiligten Ansichten nachweisen. Dazu gehören die verwendete Revision, die Daten des Testfalls und bei zeitabhängigen Anzeigen der Zeitbezug.
2. Vor, während und nach der Synchronisation getrennt prüfen. Den ausstehenden Abruf, die Bestätigung und eine tatsächliche Zurückweisung mit den jeweils erwarteten Anzeigen und Aktionen erfassen.
3. Jeden fehlgeschlagenen Erstlauf mit Belegen erhalten. Ein bestandener Wiederholungslauf allein schließt den Befund nicht.
4. Jeden instabilen Test untersuchen. Ausgangslage, Abweichung, Gegenprobe, Ergebnis und Verantwortlichen festhalten. Produktfehler und Fehler im Prüfverfahren getrennt erfassen. Ungeklärte Ursachen ausdrücklich offenlassen.
5. Keine pauschalen Wartezeiten, ausgeblendeten Fehler oder abgeschwächten Prüfkriterien für ein positives Ergebnis. Auf den beobachtbaren Sollzustand mit begrenzter Wartezeit prüfen und bei dessen Ausbleiben die Abweichung protokollieren.

[Ausgangsbefund](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7776219756) · Die konkreten Altbefunde zu Kindbestätigung, Gerätezeit, Menü und Einstellungen bleiben bis zur jeweiligen Gegenprobe offen. Die Form der Aktionen für BQ-3001 und BQ-3002 ist durch diese Testregel nicht entschieden. Alle fünf Verhaltens- und Prüfentscheidungen sind dokumentiert. Umsetzung und technische Abnahme separat führen. Zusätzliche Smoke-Tests werden spätestens für V2 eingeplant.
