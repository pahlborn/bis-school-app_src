# BQ:495:U03 · Entwicklungsnachweise

[Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7865519729) · [Bestätigte Basis #502](https://github.com/pahlborn/bis-school-app_src/commit/a1c68a3178bd03ec739cebbd51409d001e1b621b) · [Gestaltung V02-N04](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864686779)

Ausgang und Rücksetzpunkt ist `a1c68a3178bd03ec739cebbd51409d001e1b621b`. Technischer Entwicklungsentwurf durch Atlas1-BQ. T01-Textzuordnung durch LEXA QP03. Alle Laufdaten stammen aus lokalen Proben mit synthetischen Konten, Node 24.24.0 und Chromium 153.0.8010.0. Der Entwicklungsentwurf geht zur separaten Abnahme an Atlas0-BQ und Atlas-4-Test-BQ.

| Anforderung | Soll und gezielte Beobachtung |
|---|---|
| 001 · Blattidentität | In der lokalen LIVE-Bauart blieb in DE/US beim gehaltenen Enter bis zum Loslassen jeweils das eine Blatt mit derselben ID erhalten. Der bewusste neue Tastendruck öffnete ein zweites Blatt mit eigener ID. Sechs Prüfungen bestanden. Eingabe und Rückfokus kamen vom Browser. Der frühere Aufbauversuch in TEST brach bereits bei der Kontoanmeldung ab. |
| 002 · BQ-3002 | Leere Liste und quittierter Eintrag zeigen weder die Aktion noch ihre Erklärung. Ein sichtbarer Eintrag zeigt beides in DE/US. Die gezielte Transportprobe prüft die tatsächliche Zurückweisung, den Aufruf von BQ-3001 und BQ-3002, Quittierung und Fokus. Die Quittierung verwendet weiter den bestehenden Kontonachweis. |
| 003 · Übungsbeleg | Für beide Ankunftsfolgen der Korrektur über Berliner und New Yorker Tagesgrenzen zeigt die Karte bei leerem aktuellem Nachweis in DE/US keinen Haken. Ein gültiger falscher Versuch zeigt 0 von 1 und den erledigten Übungsschritt. Nullfall, Detail, Kurzleiste und Snapshot sind im aktuellen Code geprüft. |
| 004 · Alternativprofil | Chromium mit tatsächlichem Drücken und Loslassen und kontrollierter Berechtigungsprojektion. Im #502-Ausgang 8/12 bei zwei Alternativen. Im Entwurf 12/12 bei einer und 12/12 bei zwei Alternativen, bei null Alternativen 2/2. Unverändertes Recht führt auch bei beiden Neuzeichnungswerten zu einem einzigen History-Wechsel. Nach Entzug und ohne Klick bleibt der bisherige Pfad offen. |
| 005 · BQ-2004-Folgetab | Von der geschützten Ansichtsroute zu Hilfe, nächster Tab auf E-Mail und Rückweg. In DE/US, hell/dunkel, bei 320×594 und 320×650, mit regulärer und 24-px-Summary-Schrift war der gesamte Fokusring sichtbar. Kleinster gemessener Abstand zur unteren Sichtkante 2,56 CSS-Pixel. |
| V02-N04 · Zeiten und Zurückweisung | Kopfzeile und gemeinsamer roter Hinweis lesen getrennte, kontogebundene Zeitpunkte. Gleiches Minutenfeld zeigt beide Sekunden, verschiedene Minuten zeigen Stunden und Minuten, Tageswechsel zeigt beide Daten. Fehlender Zeitpunkt und fremdes Konto bleiben ohne die entsprechende Zeitangabe. Der Transporttest hält einen Abruf offen, weist ihn zurück und prüft Wiederholung und Bestätigung. Er prüft die 30-Sekunden-Planung, die 429-Sperrdauer und das Ausbleiben vorzeitiger Anfragen. |
| T01 · bestehende Texte | Geräteansicht und Entfernungsdialog erläutern erfasste Aktivität, den ausstehenden Abgleich und den Kinderweg über Startcode und neues Passwort. Die allgemeine BQ-2004-Hilfe nennt „Erneut prüfen“ bedingt, die situationsbezogene Hilfe bleibt erhalten. Pisolala-Hilfe und Infotasten haben profilneutrale beziehungsweise spezifische Texte. Zuordnung im Backlog `3.5`/`3.6`/`3.19` über Erste Schritte, Frage–Handbuch und Meldungen und Lösungen. Die betroffenen Geräte- und Synchronisierungsabsätze liegen im bestehenden Handbuchkapitel `data`. |

## Prüfen

```sh
node --test tests/module/u03.test.mjs tests/module/i02-guard.test.mjs tests/module/u01-guard.test.mjs
node --test --test-concurrency=1 tests/module/f014.test.mjs tests/module/d-u01.test.mjs
```

Die historischen Volltextvergleiche können ausschließlich den exakt gepinnten U03-Stand auf I02 zurückführen. Negative Mutationen im Lernbeleg, Auswahlhandler, Synchronisierungszeiten und in den bisher getesteten Schutzbereichen fallen weiterhin durch die Projektion. Produktproben verwenden den aktuellen Code. Bildschirmmaße und Eingabegegenproben sind in `evidence.json` dokumentiert. Die Ausgangsreproduktionen und Eingabefolgen stehen auch im [I02-Prüfregister](https://github.com/pahlborn/bis-school-app_src/blob/a1c68a3178bd03ec739cebbd51409d001e1b621b/docs/pruefung/477/I02/README.md).

## Offener Beleg

I02-RA-01 reproduzierte in zwei kontrollierten Abläufen die blockierte Evaluation nach einer Antwort, die eintraf, während der Kind-Eintrag aus der lokalen Projektion eines eingerichteten, abgeglichenen synthetischen Kontos ausgeblendet war. Die native Importbrücke war simuliert. Der reguläre Elternweg bietet hier endgültige Kontolöschung. Ein temporärer Entzug mit anschließender Wiedererteilung für dasselbe Eltern-Kind-Konto ist darüber nicht reproduziert. RA-01 bleibt deshalb getrennt und erhielt keine App-Änderung. Die unabhängige Prüfung und der Gerätetest bleiben offen.
