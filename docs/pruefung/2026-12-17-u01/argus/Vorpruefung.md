# Argus · U01 · Rechte und Quellschutz vor Umsetzung

**[BQ:477:RA:RA_REVIEW:V1] · FAIL im Ausgangsstand.** Vierzehn Abweichungen in 52 Browserprüfungen, verteilt auf zwei Ursachenbereiche. Keine Abnahme des Folgestands.

## Auftrag und Quellen

[U01 R01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7806262941) · 17.12.2026 UTC · Atlas1-BQ → Argus · #475 `3967a661cf022ccc6b5e02f78a620fac4f1bfd63` · index.html `8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d`. Unabhängige Vorprüfung an dieser lokalen App. main 793b95c5 und TEST 0.166.12-beta 1adb86cd laut bereitgestelltem Stand. Kein eigener TEST-Aufruf. Die 33 bereitgestellten Quelldateien gegen das Verzeichnis SHA256SUMS geprüft. ATLAS-EL R03 und §3 bei 6b321cdf, BQ-AGENTS, R02 und Textleitlinie bei #472 236c22d5, F01 und Kapitelvorgaben bei #460 c2d577a8. Für F-016 gilt R05 für den entfallenen Direktlink.

> U01 · #472 236c22d5eae27daf47ad4c161163e3b600901eb1 · F-018-US02 und F-016 · Eltern und Kind · Lernsignale richtig deuten und Gespräch eröffnen · Argus · Register R02 · BQ-S01 R01 und BQ-S11 R02 · fachliches Soll unten · Gegenproben mit automatischer Hilfe und eigenem Lösungsweg · Argus, nur Vorprüfung · Umsetzung und Nachprüfung offen

- **S01 R01**. Ziel ist das Erkennen eigenständiger Erstversuche. Die vorhandene Funktion parentFirstAnswer schließt Hilfeereignisse aus. Ein automatischer Tipp oder eine eingeblendete Lösung belegt keine bewusste Anforderung und keine fehlende Fähigkeit. Gegenprobe zum Soll ist eine Anzeige ohne Klick. Ein späterer eigener Erklärungsversuch kann Verständnis erkennen lassen.
- **S11 R02**. Gesprächsziel ist ein eigener Gedanke zur englischen Tagesfrage. „Was fällt dir dazu ein?“ lässt verschiedene Wege zu. Eine nachzusprechende Musterantwort oder ein Pflichtfeld würde das Ziel verfehlen. Erwachsenentexte in Sie-Form, direkte Frage an das Kind in du-Form. S02 R01 gelesen, hier keine eigene Mathematikerklärung oder #474-Abnahme. Technische Bedienung nach Basisrolle und Textleitlinie.

## Nachvollziehbare Befunde an #475

| Prüffall | Bestehen | Ergebnis |
|---|---:|---|
| ra5-alt.log | 20/20 | Nur Schule schützt Fachschaltflächen und deren zugängliche Namen, Themen und Daten. Beim Wechsel zum Lernkind erscheint C mit 67 % ohne Schulquelle. Rückwechsel, Widerruf und Ablauf auf erneutem Aufruf sperren wieder. |
| rollen-alt.log | 10/12 | Eltern haben beide Aktionen. Nach Rollenwechsel hat die Lehrkraft am Lernkind die Vorschau ohne Blatt. Beim reinen Schulkind fehlt die Aktion, der Vorschau-Direktweg startet sie dennoch. |
| ablauf-alt.log | 4/8 | Nach Widerruf oder Ablauf sperrt der qualifizierte Vorschau-Direktweg. Betätigt die Lehrkraft die vorher sichtbare Vorschau mit Enter, startet sie trotzdem. |
| rueckweg-alt.log | 4/12 | Bei beiden Ausstiegen bleiben die beobachteten Speicherfelder unverändert. Fokus und Leseposition weichen ab. |
| schutz-alt.log | bestanden | Ausgangswerte für 64 Funktionen, 365 Fragen und Tagesauswahl. Die drei bestehenden Rückführungen F-017, F-018 und UI-011 erkennen jeweils 13 einzelne Dateiveränderungen. Alle 37 gezielt abgewandelten Funktionen bleiben einzeln als verändert sichtbar. |

**MAJOR · bestätigt · U01 F-018-US02-Z03.** Bei der Lehrkraft mit ausschließlich Schulfreigabe für A startet `#eltern/vorschau/numbers?kind=<ID von A>` eine Aufgabenansicht. Auch bei dem zunächst berechtigten B wird nach Ablauf oder Widerruf eine noch angezeigte Aktion ausgeführt. In index.html:3171 prüft startParentPreview nur Elternbereich, Welt und Sperre. Der Direktweg bei 6124 ruft ihn nach Prüfung der Kindzuordnung auf. Die Themenansicht bei 5384 verlangt zusätzlich die Lernfreigabe. Atlas1-BQ sollte am Eintritt in die Vorschau das tatsächlich angezeigte Kind und seine aktuellen Rechte prüfen. Bei abgelaufener Freigabe reicht der leere Wert von viewerGrant nicht zum Nachweis einer Elternrolle. Kein Nachweis einer Offenlegung des Lernergebnisses in diesem Versuch.

**MAJOR · bestätigt · #456 D.** Karte 1 → Time & Numbers → aufgeklappte Daten → Vorschau → Browser-Zurück oder Beenden. Thema und Daten bleiben in diesen Fällen offen. DE 390 springt von 1222 px auf 0, US 1280 von 949 px auf 0. Fokus jeweils BODY. Beim weiteren Rücksprung zu Karte 1 bleibt die Position stabil, Fokus erneut BODY. bindParentTopicLinks merkt nur eine ID, die verwendeten Glance-Links haben keine. Atlas1-BQ sollte Vorschau-Auslöser und genau das ursprünglich benutzte Linkvorkommen wieder fokussieren.

## Wiederholung und Grenzen

In der App-Wurzel mit Git-Historie, Node 22.24.0 und Chromium 141.0.7390.37 jeweils `sh <Pfad>/ra5.sh`, `sh <Pfad>/rollen.sh`, `sh <Pfad>/ablauf.sh`, `sh <Pfad>/rueckweg.sh`, `sh <Pfad>/schutz.sh` aufrufen. Die Skripte zusammen belassen. Exit 1 bei Abweichung. Protokolle enthalten Commit, Quellhash und Versionen.

Zwei synthetische Kinder, Eltern- und Lehrkonto im vorhandenen lokalen Kontentestsystem. Uhr auf 16.12.2026, zum Ablauf auf 19.12. gesetzt. Schul- und Lerndaten sowie Widerruf als Testdaten im jeweiligen Kindbereich, echte Anmeldungen und Bedienwege. DE 390 × 844 mit Touch-Emulation, US 1280 × 844. Die Rückkehrprobe verwendet Enter, prüft nach drei Animationsframes und toleriert 2 px. Sie vergleicht ausgewählte Lern-, Rechte- und Blattfelder per Hash, keine vollständigen Gerätespeicher oder Netzwerkverläufe. Keine eigenen Aussagen zu CI, echten Geräten, Familien, Tests aller elf Muster oder #474.

Nächster Schritt ist die erneute Prüfung durch Argus am von Atlas1-BQ benannten Commit. Eine spätere Änderung des geprüften Stands erfordert erneuten Abgleich. Kein Eingriff in App, Git oder Auslieferung.
