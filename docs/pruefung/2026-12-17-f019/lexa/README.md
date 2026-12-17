# F-019 · LEXA · Textprüfung R01

**Bestanden für den geprüften Umfang.** Der Zusatz zum früheren Wissensbaum-Erfolg entfällt in US-Englisch und Deutsch sichtbar und im Chromium-Accessibility-Baum. Die Themenmarkierung und der Lernverlauf bleiben erhalten. Kein neuer Text erforderlich.

[Auftrag #477 · F01](https://github.com/pahlborn/bis-school-app_src/issues/477#issuecomment-7819702046) · BQ:477:F019:TEXT:01 · PI 03 R01, E03 Fach und Lernverlauf, Ziel unverändert · Z01/S01 · 17.12.2026 UTC. LEXA, Start 20:30:19, Messlauf 20:33:25–20:33:55. Vergleich von `da1e834205db4a29328c2df27512e5c9053d151f` mit `f999dc247747cf19a751ff27fac7a0e8d792b085`. Beide Git-Stände und SHA-256 der index.html vor und nach Messung geprüft.

## Soll und Gegenprobe

Die frühere Kennzeichnung darf weder eine aktuelle Einstufung nahelegen noch als leeres oder vorgelesenes Element zurückbleiben. Die gemeinsame Ausgabe in `parentSubjectHTML` enthält jetzt im aufgeklappten Kopf nur den Untertitel. `focusTopics()` wird weiter ausgeführt. Die fachübergreifende Ausgabe wurde im Code geprüft, die Browserprobe erfolgte in Maths mit ausschließlich synthetischen Konten und Daten.

| Fall | Beobachtung in beiden Sprachen |
| --- | --- |
| Früheres E, danach C ohne Einzelprotokoll | In Rounding Road entfällt „🍎 Extending since Nov 26, 2026“ bzw. „🍎 Extending seit 26.11.2026“. Die Schuleinstufung Extending (E) vom 26.11. und der Übungsstand Consolidating (C) vom 10.12. bleiben getrennt. Die Lehrkraft mit reiner Lernfreigabe sieht nur den Übungsstand. |
| Früheres M, danach C sowie Erfolge ohne Datum | In Number Combinations entfällt „🍃 secure since Nov 24, 2026“ bzw. „🍃 sicher seit 24.11.2026“. Auch „🍃 secure“ bzw. „🍃 sicher“ in Word Problems und „🍎 Extending“ in Data Detective entfallen. |
| Kindwechsel, aktuelles M bzw. E und Pause | Die Themenmarkierungen nennen weiterhin Meeting expectations (M) bzw. Extending (E). In Time & Numbers bleibt das Datum 03.11.2026 beim letzten Übungsstand stehen. |
| Unberührt, begonnen oder im Fokus | „New“ / „Neuland“, „growing“ / „wächst“ und „In focus“ / „Im Fokus“ bleiben unsichtbar und fehlen im AX-Kopf. Kein leerer zweiter Kopfbereich. |

Pro Stand 48 Elternöffnungen bei 320 × 900 dunkel und 1280 × 900 hell mit zwei Profilen und Auswahlwechsel, dazu sechs Öffnungen als Lehrkraft bei 320 × 900 hell. Enthalten sind zehn Direktaufrufe und 44 Öffnungen per Eingabetaste. Von 54 Kartenöffnungen hatten zuvor 18 ein Blatt und 24 einen Apfel, davon je vier ohne Datum. Jetzt sind es null. In allen 54 Paaren stimmen nach Abzug genau dieses Zusatzes der gerenderte Kopftext, der zugängliche Name des Aufklappschalters, der Verlauf und der ARIA-Schnappschuss der geöffneten Karte überein.

## Textgrundlage und Hilfe

Empfang über Atlas1-BQ. Alle 14 Referenzprüfsummen stimmen. Startregeln 1–4 und §3, [ATLAS-EL R03](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), BQ-Projektanweisung, [Register R02](https://github.com/pahlborn/bis-school-app_src/blob/236c22d5eae27daf47ad4c161163e3b600901eb1/docs/kompetenzen/REGISTER.md) und Textleitlinie desselben Stands gelesen. Basisrolle edit-with-lexa mit Big-Quest-Profil vom 12.12.2026 für Eltern und berechtigte Mitlesende. S01 R01 schützt vor einem Urteil über heutiges Können aus einem früheren Erfolg. S11 R02 vermeidet die doppelte Statusangabe. Textleitlinie 3, 4 und 10 sowie Leitbild 9 und 12 schützen Originalbegriffe, Datum und Trennung der Quellen. Keine neue Fachaufgabe.

In der App je Sprache FAQ `colors` und `rewards` geöffnet sowie über die Hilfe die Handbuchkapitel `practice-focus` und `rewards` aufgerufen. Alle acht Texte blieben gleich. Sie erklären die Markierungen, die getrennten Quellen und den Wissensbaum. Keiner setzt den Zusatz im Kopf voraus. Das Konzept zum Wissensbaum beschreibt bleibende Erfolge (finale index.html, Zeilen 10533 und 10628). Die älteren Angaben zu Fachkarten und Quest-Kopf in `docs/konzept/handbuch-notizen.md`, Zeilen 191 und 205, gehören zum Versionsverlauf 0.161.0/1-beta vom 01.12.2026. Für F-019 ergibt sich daraus kein Änderungsbedarf an der aktuellen Hilfe.

## Nachvollziehen

[Prüfskript](vergleich.mjs) und [Messdaten](vergleich.json). Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37. Beide sauberen Git-Arbeitsbäume benötigen Zugriff auf Playwright und den installierten Browser. Der lokale Testserver nutzt die vorhandenen Testhilfen mit synthetischen Konten. Der Browser blockiert externe Anfragen. Angenommene App-Zeit 16.12.2026 12 Uhr UTC.

```sh
node vergleich.mjs /pfad/zu/vor /pfad/zu/final neuer-lauf.json
```

Der hiesige Lauf verwendete zusätzlich den lokalen Prozesswächter `python3 /workspace/work/r433/reap.py` vor dem Node-Aufruf. In den Messdaten enthält `ax` die benannten, nicht ignorierten AX-Knoten des offenen Kopfes in Baumreihenfolge ohne die doppelten Textfragmente der InlineTextBox. `aria` erfasst die geöffnete Karte, `hidden` die früher im DOM vorhandenen ausgeblendeten Kennzeichnungen. Kein Mitschnitt einer Sprachausgabe, keine Geräte- oder Familienprobe. Kinderansicht Z02/S02, Berechnungen, vollständige Rechteprüfung und Freigabe liegen außerhalb dieses Texturteils. Keine Änderungen an App oder GitHub.
