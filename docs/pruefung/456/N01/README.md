# BQ:456:D-U01:N01 · Messnachweis zur Leseposition

**Der US-Lesefall bleibt auf dem Endstand bei 512 → 512 px.** Der sichtbare Link „Rounding Road ›“ steht vor und nach der Bestätigung bei Y 76,921875 px. Die frühere Verschiebung der Scrollposition um 43 px trat hier nicht auf. In der deutschen Ansicht bleibt der Kartenanfang stabil. Der Link innerhalb der Karte rückt um 20,015625 px nach oben. Diese Beobachtung bleibt der unabhängigen Beurteilung zugeordnet.

PI 07 Orientierung und Hilfe › BQ-PI07-E01 Navigation › D-US03 › LES-T01–03 · [F01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840049566) · [Nachweisprüfung](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7848707635) · [N01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7848859505) · [Eingang](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7851359488) · [Profilergänzung](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7850612016)

## Messstand und Abgrenzung

Am 18.12.2026 nach der [Rückgabe von D-06 R02](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7851344577) zuerst die [Nachweise von #492](https://github.com/pahlborn/bis-school-app_src/tree/f12f53c5f8c950f94196edbdff2444e2b3e5b872/docs/pruefung/2026-12-18-d-u01) geprüft. Die ursprüngliche Leseposition.csv enthält vor und S02. Die bisherigen S03-Reihen zu Bedienung und Fokus decken den geforderten Vergleich nicht ab. Deshalb getrennte Messung am unveränderten Endstand. Alle Änderungen dieses Zweigs liegen unter docs/pruefung/456/N01. Keine Änderung von App, Tests, Prüfschwellen, Berechtigungen oder Gesamtstyleguide.

| Rolle des Stands | Commit | SHA-256 von index.html |
|---|---|---|
| Vorher, US 512 → 555 | 0950d3b49ab1875939fa012a6770863e1f69c7dc | b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206 |
| S02, US 512 → 512 | 06bacfa5d22eb7e77a00e426e02053af611d12d8 | 19358a4717ea38a6b76e00b5a8c0f323fb474e369a4f3782edbc34d534214d25 |
| S03 und Prüfstand #492 | fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc und f12f53c5f8c950f94196edbdff2444e2b3e5b872 | 9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5 |

## Was sichtbar blieb

[Phasen und Rohzeilen](atlas/Phasen.csv) · [Nova](nova/Leseposition.csv) · [Sentinel](sentinel/Bericht.md) · [Gegenvergleich](nova/Vergleich-S02.csv). Werte in CSS-Pixeln, Y relativ zum Fenster. Negative Positionen liegen oberhalb des Fensterrands.

| Fall | Scrollposition ausstehend → bestätigt | Kartenanfang | Link | Beobachtung |
|---|---|---|---|---|
| LES-T01/03 · US dunkel 1280 × 900, 16 px | 512 → 512 | −19,844 → −19,844 | 76,922 → 76,922 | Link ganz sichtbar. Maximaler Scrollweg 1059 → 1102. |
| LES-T01/03 · DE hell 390 × 844, 16 px | 200 → 200 | 356,125 → 356,125 | 510,672 → 490,656 | Link ganz sichtbar. Einleitender Absatz wechselt von drei Zeilen auf zwei. |
| LES-T02 · US eigene Bewegung | 512 → 662 → 662 | −169,844 → −169,844 | −73,078 → −73,078 | Link bereits außerhalb. Sichtbare Folgeüberschrift 200,844 → 244,344. |
| LES-T02 · DE eigene Bewegung | 200 → 350 → 350 | 206,125 → 206,125 | 360,672 → 340,656 | Kein Rücksprung. Link bleibt sichtbar. |
| LES-T02 · Tastatur US / DE | 512 → 512 / 0 → 0 | −19,844 / 556,125 stabil | 76,922 → 76,922 / 710,672 → 690,656 | pGlance-round-0 bleibt jeweils aktiv, Rahmen vor und nach der Bestätigung vollständig sichtbar. |
| LES-T03 · Seitenanfang US / DE | jeweils 0 → 0 | 492,156 / 556,125 stabil | 588,922 stabil / 710,672 → 690,656 | Anfang bleibt erreicht. |
| LES-T03 · Seitenende US / DE | 1059 → 1102 / 1736 → 1824 | außerhalb | außerhalb | Untere Scrollgrenze bleibt erreicht. Der Link ist dort kein sichtbarer Anker. |

**Ablauf** · Identisches synthetisches Profil nach A → B → A. Frühe Ansicht vor Anforderung, ausstehender Transport, vier Tabs, vor Bestätigung gewählte Position, danach bestätigte Antwort. Die ausstehende Antwort wird erst nach der Messung freigegeben. „vor“ in den ursprünglichen Skripten ist der letzte Messpunkt während der offenen Anfrage. In US steht ScrollY nach A → B → A und nach vier Tabs bei 0. Erst die gezielte Bewegung stellt 512 ein. In DE steht der Kartenanfang vor dem Statuswechsel bei 597,1875, während der Anfrage vor der Bewegung bei 556,125 und nach dem Scrollen auf 200 bei 356,125. Die Tabelle vergleicht jeweils die Position direkt vor und nach der Bestätigung.

**Verschiebung im Inhalt** · Im US-Fall mit eigener Bewegung bleibt der angeschnittene Lernzielabsatz oben bei −40,328125. Seine Höhe wächst durch die Prognose von 65,25 auf 108,75. Die vollständig sichtbare nächste Überschrift rückt daher um 43,5 px nach unten. Der frühere 43-px-Fehler betraf ScrollY. Die unterschiedliche Wirkung ist an [Messwerten](nova/lesen-n01/sicht.jsonl), [vorher](atlas/lauf02/en-dark-1280-16-wechsel-vor.png) und [nachher](atlas/lauf02/en-dark-1280-16-wechsel-nach.png) belegt. DE zeigt den geänderten Zeilenumbruch [während](atlas/lauf02/de-light-390-16-lesen-vor.png) und [nach dem Abgleich](atlas/lauf02/de-light-390-16-lesen-nach.png). Die DE-Bilder vor Bestätigung weichen gegenüber S02 bei Nova in 17 und bei Sentinel in 18 Randpixeln ab (höchstens 3 bzw. 5 Kanalstufen, Ursache offen). Nach Bestätigung sind beide Bildpaare bytegleich. [Auswertung von Argus](argus/abgleich-01.log). Keine neue Toleranz oder fachliche Entscheidung über diese internen Verschiebungen.

## Arbeitsregister

Quellen wie [R02](https://github.com/pahlborn/bis-school-app_src/blob/03049abe7029518dd2a8ded8fade35686468b18e/docs/pruefung/456/D06/R02/Referenzen.sha256) einschließlich ATLAS-EL R03 bei 6b321cdf, Rollen R01 bei a53a8797 und fünf Prüfregeln, Gesamtstyleguide 8 R07.30 bei bab4dd58, PI 07 und E01, [Kompetenzregister R04](https://github.com/pahlborn/bis-school-app_src/blob/225d64fff0e0f24a1ba6562d0a375405d9569af8/docs/kompetenzen/REGISTER.md) mit verbindlicher [Ergänzung R05](https://github.com/pahlborn/bis-school-app_src/blob/ac53798775a3da81b6dde56215d41faeab4404a0/docs/kompetenzen/REGISTER.md). Basisrollen und Spezialisierungen vollständig geladen. Drei Instanzen aus der Entwicklung von D-06 R02, jeweils ohne frühere eigene Mitarbeit an #492. GitHub-Archivspur. Keine unabhängige Freigabe durch Mitwirkende.

| Instanz, Empfang UTC | Einsatz und Beitrag |
|---|---|
| Atlas1-BQ /root | An #492 vorbefasst. operate-as-atlas 1.4, orchestrate-agent-work 16./21.10., bq-codex R01, bq-specification R01. Bestandsprüfung, Fallzuordnung, zusätzliche Messung vollständig sichtbarer Ziele und Vergleich aller Reihen. |
| Nova /root/nova_d06 19:38:57 | create-vision-with-nova und bq-nova R01, QP02 R01. 10 Abläufe, 52 Stufen, [Rohdaten](nova/lesen-n01/lauf.jsonl) und Bildpaare. |
| Sentinel /root/sentinel_d06 19:39:04 | qa-agent-sentinel und bq-sentinel R01, QP01 R01. 6 Abläufe, 32 Stufen, [Rohdaten](sentinel/lauf01/lauf.jsonl). |
| Argus /root/argus_d06 19:39:15 | review-agent-argus und bq-argus R01, QP04 R01. [Revisionen und Fallvergleich](argus/Befund.md), einschließlich der früheren Stände und des Datenbezugs. |

## Nachvollzug

Chromium 141.0.7390.37, UTC, feste App-Zeit 18.12.2026 22:00 UTC. Pro Fall 34 Übungsereignisse und ein Schulimport. 35 eindeutige gespeicherte Ereignisse. Technische Kennungen je Anlage neu, identischer Inhaltsdigest `dea621780ef014e922cef6cd97cf6236a40aabcfc1ea5f985f2d1ff6dffc7ac7`. In beiden Bereichen bestätigter Abschluss, Prognose vorhanden, 0 aktuelle Zurückweisungen. Die Ablehnung und sonstige D-U01-Abläufe bleiben beim getrennten Prüfauftrag. Hier wurde nur der fehlende Bestätigungsfall gemessen.

Die erste ergänzende Atlas-Messung protokollierte vor Initialisierung des Zählers und brach ab. [Erstlauf](atlas/mess01.log) erhalten. Vor der ersten Anforderung wird der Zähler nun als noch nicht verfügbar ausgewiesen. [Zweiter Lauf](atlas/lauf02/lauf.jsonl) mit 10 vollständigen Fällen, davon [US mit eigener Bewegung](atlas/lauf02/lauf.jsonl#L46-L48). Keine Änderung am Fall oder erwarteten Ergebnis. Nach dem Kopieren der ersten Teilablage fehlte dem Vergleich vorübergehend Novas Verzeichnis. Den Vergleich nach Zusammenführung erneut ausgeführt.

Aus dem Repository mit Python 3 reproduzierbar. Die Prüfung umfasst Rohzeilen, Phasenfolge, Ereignisse, Bestätigung und S02-Abgleich. CSV-Dateien sind mit LF gespeichert, im Argus-Log sind abschließende Leerzeichen entfernt. Rohmessungen und Bilder bleiben bytegleich.

```sh
python3 docs/pruefung/456/N01/atlas/verify.py
(cd docs/pruefung/456/N01 && sha256sum -c SHA256SUMS)
```

[Auftrag und Rückgabe in #456](https://github.com/pahlborn/bis-school-app_src/issues/456) · direkt an Atlas0-BQ. Keine Integration, kein Merge, keine Auslieferung. Die Entscheidung über die Positionsunterschiede sowie die Anschlussprüfung #483 bleiben separat.
