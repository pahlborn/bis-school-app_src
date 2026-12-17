# [BQ:F-018-US01-Z06-A-N01:QA:QA_REPORT:V1]

Sentinel · 17.12.2026 · PI 03 · BQ-PI03-E03 · Ziel R01 · F-018-US01 Z06-A R01 · N01 und F01 · [R07.11](https://github.com/pahlborn/bis-school-app_src/blob/ffd804dae5cc59c6616255ee9e0bfbcb2ebfe417/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.11.html). Lokal übergebene Originaltexte mit 19/19 gültigen Prüfsummen, ATLAS-EL R03 und Agentarium 1.4.

## Urteil für die beauftragte Browserprüfung

**PASS_WITH_LIMITS** für die lokalen Browserprüfungen. Kein Freigabeurteil über die Gestaltung. Die erhaltene Zielauskunft ist unten gesondert ausgewiesen.

| Prüfling | index.html SHA-256 | Zeit A1–A3 | Rollen und Ausnahmen |
|---|---|---|---|
| PR #462 vor Korrektur, 0424d0ea4ae18db1bcba8e50ac3ef53762384f34 | `11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3` | 0/6, Exit 1 | Vorläufe |
| N01, b9c5f6baf592b42b143f3e4af06000c5109712d9 | `41157b3ee2311e964b467ea693c3ed79174ef81fa688a98f6097c4de4167d598` | 6/6, Exit 0 | 267/267, Exit 0 |
| Arbeitskopie auf 0424d0ea mit Paket A #467 / #469 (07d78aa2) | `4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d` | 6/6, Exit 0 | 267/267, Exit 0 |

Pro Stand umfasst der Rollenlauf 200 Kartenansichten (192 Eltern-, 8 Lehrkraftansichten) und 67 ergänzende Kontrollen. Darin enthalten sind 120 per Tastatur geprüfte Details und 28 vollständige Quellenrückwege. Der eingeschobene Text und die künstlich eingefügte Linie wurden getrennt erkannt. Nach dem Entfernen war die ursprüngliche Darstellung wiederhergestellt. Die Werte für Übungseinträge, Versuche, fällige Aufgaben und Lernziele blieben im Vergleich vor und nach dem Durchlauf unverändert. Kein Browserfehler im Endlauf.

## Soll und Beobachtung

- Für **Z/S06-A1 bis A3** gilt, dass sechs richtige erste Antworten auf Klassenniveau im selben Thema M und 100 % ergeben. Übung am 10.12., 25.11. oder 24.11., Schule C am 12.12. Zum 16.12.2026 zuerst das gefüllte Big-Quest-Ergebnis mit Datum, darunter die umrandete Schuleinstufung mit Datum, ohne Verbindungslinie. Treffertext und Detailtitel verweisen auf die frühere Übung. Nur an Tag 22 erscheint der Mond. Auf dem Altstand fehlte für A1/A2 das Übungsdatum. Bei A3 stand der 24.11. hinter der jüngeren Evaluation. [Vorher](alt-A1-de.png) · [nachher](neu-A1-de.png) · [Tag 22 vorher](alt-A3-en.png) · [nachher](neu-A3-en.png).
- **Z/S06-A4** zeigt keine Sonderfolge bei gleichem Tag, späterer Übung, fehlendem oder teilweise fehlendem Datum, zukünftiger Schulevaluation, Einstufung eines anderen Themas oder fehlendem Schulrecht. Kontrollwerte [C/M bei 4 von 6 und 67 %](CM-parent-en-1280-dark-1.png), RS/E bei 2 von 6 und 33 %. Mit Vornamen und neutral. Ein späterer Hinweis oder Beispielaufruf ohne neue Antwort verschiebt den Übungsstand nicht.
- Für **Rollen und Tastatur** nutzte ich die App-Anmeldung mit lokaler Kontoumwandlung V1→V2, synthetischen Familienbeziehungen und vorbereiteten Freigaben. Elternteil und Lehrkraft mit beiden Rechten erreichen die richtige Schulquelle per Tab und Eingabetaste. Browser-Zurück stellt Kind, Thema, offenes Detail und sichtbaren Linkfokus wieder her. Enter und Leertaste öffnen und schließen die nativen Detailfelder. Kindwechsel per Auswahl und direkte Themenlinks geprüft. Bei [nur Lernrecht](Lernen-teacher-de-390-light-1.png) fehlt die Schule auch über den Direktlink. [Rückkehr zur berechtigten Quelle](Quelle-teacher-de-390-light-1.png). Ein Sonderdatensatz mit isoliertem Schulrecht zeigte keine Lernkarten. Widerrufene, abgelaufene und fehlende Freigaben sowie ein fremdes Kind bleiben gesperrt.
- Die **Gestaltungsabweichung** betrifft die Detailauswahl. R07.11 zeigt Schule, Übungsdetails und Erklärung. Die App behält bei offenem Ziel zwischen Schule und Übungsdetails das geschlossene, berechtigte Lernziel-Detail und den Zielhinweis im Fuß gemäß R02, Abschnitt „Verbindliche Ausführung“, Punkt 2. In 88 Ansichten des neuen Zeitfalls je Prüfling war das Zusatzdetail vorhanden. Die Kontrolle ergab einen offenen Stand ohne behauptete Bestätigung. Die Beurteilung dieser Abweichung liegt bei Atlas0-BQ.

## Durchführung und Erstabweichungen

Debian 13, Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Synthetische Daten, feste Browserzeit 16.12.2026 12 Uhr UTC. DE/EN-US, 390/820/1280 CSS-px, hell/dunkel, bei 820 px simulierte 150 % Kartenschrift. Browserkontext und lokaler HTTP-Server nach jedem Lauf geschlossen. SHA-256, Git-Status vorher/nachher, Start UTC, Dauer, Skript-Hash, Ergebnis je Fall und Exitcode in `alt.json`, `neu.json`, `integriert.json`, `Rollen.json.gz`, `Integration.json.gz`. Reproduktion aus dem Ordner dieses Berichts mit Node und den installierten Projektabhängigkeiten. Die Variablen bezeichnen jeweils die passende Arbeitskopie, die oben ausgewiesene SHA und ein neues Ausgabeverzeichnis.

```sh
node zeit.mjs "$APP" "$SHA" "$AUSGABE_ZEIT"
node rollen.mjs "$APP" "$SHA" "$AUSGABE_ROLLEN" full
node rollen.mjs "$INTEGRATION" "$INTEGRATIONS_SHA" "$AUSGABE_INTEGRATION" integration
```

Der lokale Start erfolgte in `/workspace/work/n01/sentinel` mit `python3 /workspace/work/r433/reap.py node abgabe/…` zur Prozessbereinigung. Die App-Stände waren `../base`, `../app` und `../integration`. Laufdaten mit `gzip -dc Rollen.json.gz` lesen. Frühe Befunde und Prüfskripte sind in `Vorlaeufe.json.gz` getrennt vom Endergebnis abgelegt.

- Der erste Zeitlauf und die Erweiterung um die Vorlagenformulierung „alle 6“ ergeben vor der Änderung denselben roten Befund. In Rollen-Vorläufen war zunächst ein synthetischer Anmeldename zu lang. Die erste Erkennung synthetischer Quelltexte erfasste auch Nachbartext. Nach eindeutiger Begrenzung blieben nur die Zeitfälle und die zusätzliche Zielauskunft abweichend.
- Beim ersten Rollenlauf am Zwischenstand 58837d7b wechselte die Datei während der Prüfung. Für die Abnahme verworfen. Die zusätzliche Zielauskunft ist separat ausgewiesen. Auf fd78f5ac bestanden zunächst 29/29 Kontrollen. Die Erweiterung um einen alleinigen Hinweis vom 11.12. und ein Beispiel vom 14.12. führte reproduzierbar zu zwei Fehlern in 31 Kontrollen. Beide bestanden im Endlauf in allen 12 Konfigurationen beider Stände.
- Der erste Rollenlauf am Endstand brach nach 233 bestandenen Kontrollen beim Screenshot einer bereits verlassenen Karte ab. Währenddessen wurde die unveränderte App-Datei in b9c5f6ba eingecheckt. Nach Vorziehen des Screenshots vor den nächsten Direktaufruf wurde der komplette Lauf auf b9c5f6ba wiederholt. Der Integrationslauf war davon unabhängig. Die dort verwendete Skriptversion ist über das Feld `script` unter `scripts` in `Vorlaeufe.json.gz` abgelegt. Im Modus `integration` wird dieser Screenshot ausgelassen.

In der Integration zeigten Fach und Themenzeile für A1 in acht Konfigurationen dasselbe M wie die eigene Einstufung. Die vollständige Paarung war eine lokale Arbeitskopie ohne Merge.

## Grenzen und Rückgabe

Nur lokaler Browser mit synthetischen Datensätzen. Keine Abnahme von Safari, VoiceOver, physischen Geräten, Synchronisation oder ausgelieferten Instanzen. Der Vorlagen-Bildvergleich, die elf bisherigen Musterfälle und die Projektgesamtsuite werden gesondert belegt. Keine Projektänderung durch Sentinel. Rückgabe an Atlas1-BQ für Atlas0-BQ zur unabhängigen Abnahme.
