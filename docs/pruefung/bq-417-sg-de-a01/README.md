# BQ-BUG-012 SG-DE · Unabhängige Prüfung bestanden

Atlas-4-Test-BQ · PI 03 E03 · 04.04 · Eltern › Maths › Coming up › Time Passes. Unabhängige Prüfung ohne Vorbefassung an der Umsetzung. [Auftrag](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7949928237) · [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7949960463).

[Vorher 8545b079](https://github.com/pahlborn/bis-school-app_src/commit/8545b0798d85c65f0abc165c3978098b8502d789) · [Nachher 3f6ce08f](https://github.com/pahlborn/bis-school-app_src/commit/3f6ce08f5c451e64346bf5dc0273b3ddf8781c6c) · [App-Sollbeleg](https://github.com/pahlborn/bis-school-app_src/pull/506#issuecomment-7945117902). Das Commit ändert nur die Vorlagendatei R07.32. Der Quellvergleich zeigt einen Sprachmarker an der benannten Bestätigung und zwei zugehörige CSS-Regeln bei höchstens 390 px. Die lokale Vorher-Datei hat den Git-Blob d60f7a4ba73431b3f72d06675e863c6cb633d236, die Nachher-Datei 60584559b1b31a22ffd01ddb60bf2d0831bc48b3.

| Vergleich | 390 CSS-px | 1024 CSS-px |
|---|---|---|
| Dunkel | [Markierter Vergleich](vergleich-390-dark.png) · [DE-Nachher unmarkiert](nachher-de-390-dunkel.png) | [Markierter Vergleich](vergleich-1024-dark.png) |
| Hell | [Markierter Vergleich](vergleich-390-light.png) · [DE-Nachher unmarkiert](nachher-de-390-hell.png) | [Markierter Vergleich](vergleich-1024-light.png) |

**QP01 R01** · In allen acht Paaren „Freigeben“ für Time Passes im Browser angeklickt. Der beobachtbare Vorlagenzustand wechselte von aria-pressed=false auf true. Die Rücknahme war mit Tab erreichbar und stellte per Enter aria-pressed=false sowie dieselbe Liste wieder her. Die Ausgangsbilder der Questzeile sind je Paar bitgleich. Das Beispiel zeigt die Bestätigung bereits vor der Bedienung. Die Browserprobe bestätigt den Schaltzustand mit dem vorhandenen Demo-Rückweg.

**QP02 R01** · DE 390 hell und dunkel. „Rückgängig“ liegt an der rechten Innenkante und ist vertikal mittig. Beide Abweichungen sind 0 CSS-px. Der linke, vierzeilige Text hat 43 CSS-px Mindestabstand zur Taste. Der Tastenrahmen misst 107 × 44 CSS-px. Gegenproben DE 1024 sowie US 390 und 1024 ergeben in beiden Farbschemata bitgleiche Meldungsausschnitte. Der frühere App-Beleg aus qa29 ergibt für DE 390 dieselbe Ausrichtung und Zeilenanzahl.

**QP03 R01** · Text, Sprache, sichtbare und zugängliche Tastenbezeichnung sind je Paar gleich. DE „Rückgängig“, US „Undo“.

**QP04 R01** · Vorlagen-Dummy mit Elternrolle, synthetischem Namen Mia, normalem Ladezustand, Seite 2 und fester Uhr 16.12.2026 12:00 UTC. Chromium 153.0.8010.0, Locale en-US, 900 CSS-px Höhe, DPR 1. Kein Backend im Vorlagenvergleich. Identische Daten je Paar. Vier Perspektiven, jeweils 8 bestanden, 0 fehlgeschlagen, 0 blockiert, 0 ungeprüft im genannten Umfang. Keine Aussage zu Synchronisation, echtem Gerät, Safari, VoiceOver oder Familientest.

Der [Erstlauf](erstlauf.json) blieb im Prüfskript vor dem Klick stehen, weil dessen Locator „Freigeben“ und „Nicht jetzt“ erfasste. Der Klick wurde auf die vorhandene Freigabetaste präzisiert. Der [Nachlauf](messungen.json) prüft dieselben Kriterien und enthält die vollständigen Messwerte. Prüfskript [sg-de.mjs](sg-de.mjs). Nutzerabnahme bei Peter.
