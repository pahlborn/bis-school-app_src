# [BQ:I01:QA:QA_REPORT:V1]

Sentinel · 17.12.2026 · PI 03 · [I01 in #467](https://github.com/pahlborn/bis-school-app_src/issues/467#issuecomment-7804242745) und #440 · F-017 F01 US01 R02 und US02 R01, F-018 US01 R02 mit N01 Z06-A R01 · [A02](https://github.com/pahlborn/bis-school-app_src/blob/37597d01f1921635c1c4dfc6683e1ef3a96d5e46/docs/konzept/abnahme-469-462-R01.md). ATLAS-EL R03 und 27/27 Prüfsummen der übergebenen Originale geprüft.

**PASS_WITH_LIMITS** für die lokalen Browserprüfungen von I01 auf `fa5f8f27f87241895167e1f6fc5e2426779c1b32`. SHA-256 der index.html entspricht J, `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d`. Die Vorschau bleibt ein gesonderter Befund.

## Beobachtungen

| Kriterium und Lauf | Soll und Ergebnis | Exit | Dauer |
|---|---|---:|---:|
| A02 · main · preview | 4/4 Rückwege verlieren Position und Fokus, beide Browserfehlerkontrollen bestanden | 1 | 6537 ms |
| A02 · I01 · preview | 4/4 Rückwege verlieren Position und Fokus, beide Browserfehlerkontrollen bestanden | 1 | 15281 ms |
| F-017 US01/02 · all | 264/264 im F01-Umfang, beide ergänzenden Vorschauprüfungen fehlgeschlagen | 1 | 54278 ms |
| F-017 Tastatur · semantics | 52/52 für Tab-Folge, zugängliche Namen, Zustand und Fokusrückgabe | 0 | 18352 ms |
| F-017 Markierungen · geometry | 30/30 zu Ausrichtung und Platz bei bis zu zehn RS-Markern | 0 | 12723 ms |
| F-017 Themenzeile · arrows | 6/6 für genau einen Pfeil, geschlossen rechts und offen unten | 0 | 12414 ms |
| F-018 Z06-A1 bis A4 · integration | 267/267, davon 200 Kartenansichten und 67 ergänzende Kontrollen | 0 | 126924 ms |

Die Prüfungen überschneiden sich. Die Zahl der beobachteten Einzelwerte beschreibt keine unabhängigen Testfälle. [Fach und Themenkarte](390-de-light-expanded.png) · [abweichende Einstufungen bei 67 %](CM-parent-en-1280-dark-1.png) · [Rohdaten aller Läufe](Messungen.json.gz).

- Auf dem **Fachrückweg** stellte die App Position und Fokus in allen sieben Bereichen wieder her. Beim separaten Rückweg zum Link in „Auf einen Blick“ stimmte der Ausschnitt. Dort blieb der Fokus auf BODY (DE und US). Enter und Leertaste öffneten und schlossen die Themen an Ort und Stelle. Antippen von Markierung, Text oder Pfeil löste jeweils genau eine Aktion aus. Das gesperrte Thema blieb gesperrt. Der Direktlink auf ein fremdes Kind wurde abgefangen, die Rückkehr zum berechtigten Kind gelang.
- Die Kontrolle der **Rollen und Zeitangaben** zeigte den erwarteten Verlauf. Die Übung vom 10.12., 25.11. oder 24.11. stand jeweils vor der Schulevaluation vom 12.12. Nur am 22. Tag erschien der Mond. Gleiche, spätere, unbekannte oder unvollständige Daten und eine andere Quest erzeugten keine frühere Einordnung. Ein späterer Hinweis oder Beispielaufruf änderte den Stand nicht. 120 Detailbedienungen und 28 vollständige Quellenrückwege mit sichtbarem Fokus gelangen. Der Direktweg bei widerrufener, abgelaufener oder fehlender Freigabe wurde gesperrt. Bei isoliertem Schulrecht enthielt die direkt aufgerufene Fachseite keine Lernkarten. Der gesonderte RA5-Nachweis zur Übersicht liegt im Aufgabenbereich von Argus.
- Die **Negativkontrolle** erkannte sowohl einen künstlich eingefügten Text als auch eine künstliche Verbindungslinie zwischen beiden Quellen. Nach dem Entfernen war der ursprüngliche Zustand wieder vorhanden.

## Rücksprung aus der Aufgabenvorschau

Über Maths und Time & Numbers den Auslöser „Aufgaben ansehen“ zentrieren, mit Enter öffnen und über Browser-Zurück oder Beenden schließen. Erwartet sind die ursprüngliche Position und der Fokus auf dem Auslöser. Die isolierte Prüfung misst beide Rückwege 300 ms nach Rückkehr. Die Prüfgrenze für die Positionsabweichung liegt unter zwei CSS-Pixeln.

| Stand | DE 390 hell | US 1280 dunkel | Fokus nach Rückkehr |
|---|---|---|---|
| main 793b95c5 | 1452 → 0 | 849 → 0 | BODY |
| I01 | 721 → 0 | 508 → 0 | BODY |

Der Fehler bestand bereits vor I01 und ist außerhalb der freigegebenen Themenzeile separat unter #456 D weiterzuverfolgen. Er erklärt die drei Prozesse mit Exit 1. Die Einzelmessungen in `all` erfassen die vertikale Position des Auslösers. Der isolierte Lauf `preview` protokolliert den Scrollstand und den tatsächlich fokussierten Knoten. Diese Messgrößen sind verschieden.

## Durchführung und Grenzen

Synthetische Daten auf lokalen Kontenservern mit echter App-Anmeldung. Keine realen Konten oder externen Dienste. Debian 13, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless. F-017 am simulierten 13.12., DE 390 × 850 hell und EN-US 1280 × 910 dunkel, zusätzlich 320 px und 150 % Root-Schrift. F-018 am simulierten 16.12., beide Sprachen und Farbschemata bei 390, 820 und 1280 px, 150 % Kartenschrift bei 820 px. Kein Safari, VoiceOver oder physisches Gerät. RA5 einschließlich Negativlauf auf #462, Vorlagenvergleich, Hilfe, Handbuch und Gesamtsuite werden gesondert belegt.

Der Lauf in `/workspace/work/i01/sentinel` nutzte `REAPER=/workspace/work/r433/reap.py` als lokalen Prozesshelfer. Für die Wiederholung sind separate saubere Arbeitskopien und installierte Projektabhängigkeiten erforderlich. Das Hauptskript ruft unverändert die SHA-geprüften Messprogramme aus den beiden Entwicklungsnachweisen auf. Jeder Modus erzeugt ein eigenes neues Verzeichnis.

```sh
node ablauf.mjs "$MAIN" 793b95c5291056023b617595c33992253082731e main-preview preview "$F017"
for modus in preview all semantics geometry arrows integration
do
  node ablauf.mjs "$I01" fa5f8f27f87241895167e1f6fc5e2426779c1b32 "$modus" "$modus"
done
gzip -dc Messungen.json.gz
```

`F017` bezeichnet #469 bei `07d78aa20f405febb91826bbf759e8f0414bdedb`. Die Rohdaten führen Startzeit UTC, Laufzeit, Exit, Skript- und Dateiprüfsummen, Commit, Git-Status vorher/nachher und Messwerte je Fall. Alle sieben Erstläufe sind enthalten. Keine Wiederholung oder ausgelassene Prüfung in diesem Teilauftrag. Git-Status und Eingabeprüfsummen blieben je Lauf unverändert. Lern- und Sperrspeicher waren in den jeweiligen Vorher-Nachher-Vergleichen gleich. Browserkontexte und lokale Server wurden geschlossen. Keine Projektänderung durch Sentinel. Rückgabe an Atlas1-BQ für die unabhängige Abnahme durch Atlas0-BQ.
