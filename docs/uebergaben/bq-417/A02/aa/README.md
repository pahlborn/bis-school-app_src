# BQ-417-A02 · App #508 · 11 bestanden, 042 teilweise bestanden

[Originalauftrag mit PI, Bildbezug und Abnahmekriterien](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7950875075) · [Exklusive Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7950912548) · #460

Unabhängige Prüfung durch Atlas-4-Test-BQ, ohne Entwicklungsbeteiligung. QP01–04 R01 gemäß Register R06 als Prüfperspektiven für Funktion, Darstellung, Sprache und Datenidentität. Chromium 153, hell, DPR 1, 16.12.2026 12 Uhr UTC, Elternansicht, synthetische Daten. Je Vergleichspaar gleiche Breite, Zeit, Eingaben, Rolle und Sprache. Die Bildpaare zeigen links die Basis und rechts den Kandidaten. R06-Fallzuordnung aus dem [Originalbericht](https://github.com/pahlborn/bis-school-app_src/blob/1cb5b60a512243e7da0873fdb499e14cebf9de34/docs/uebergaben/bq-417/BQ-Eltern-Befunde-417-R06.html) mit Blob 51ce7fdfa48bd4adc5eabdf5d59a0ffa2832ae0d. Keine echten Konten, keine Änderung von Produktdaten, keine Aussage zu Live-Synchronisation, Safari oder physischem Gerät. Nutzerabnahme bei Peter.

[Quellvergleich 6db779ea → 5d79cd10](https://github.com/pahlborn/bis-school-app_src/compare/6db779ea6537f05edc5be1a8cd282f74cbc5d557...5d79cd10f63c369909f48e51eff9f6c0c886cad8) · Geprüfte Blobs a7112d17506662231cb34dd772fca31a37127daf → fffc800e2f4d5ba0afd8305716f6169d1bcf1830. DE und US, Höhe 950 CSS-px. [R07.31](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html) als Vorgabe. Kein Kandidat für 004, 005, 022, 060 und 063.

| BQ-VIS-417 | R06 | Ergebnis | Bilder je Breite |
|---|---|---|---|
| 003 | b11 | Erste Schritte und Handbuchauswahl geschlossen. Klick öffnet, Enter schließt. Im Handbuch öffnet der gezielte Aufruf das Kapitel Steuerung mit Mia. | [390](003-390.png) · [1024](003-1024.png) |
| 006 | b17 | Das Konzept von Big Quest und Das Konzept lesen, vorhandene US-Entsprechung. Klick auf denselben Anker principles mit Mia. | [390](006-390.png) · [1024](006-1024.png) |
| 040 | ar11 | Ungültiges Format ergibt BQ-5001 unmittelbar vor der unveränderten Meldung. | [390](040-390.png) · [1024](040-1024.png) |
| 041 | ar12 | Sicherung von Leo statt Mia ergibt BQ-5002 vor der bisherigen Meldung. | [390](041-390.png) · [1024](041-1024.png) |
| 042 | ar13 | Nur Sicherung bestanden. Veränderte Datei sowie erzwungene Fehler bei Wiederherstellung und Rücknahme zeigen BQ-5003. Allgemeiner Grundsatz bleibt wegen BQ-3001/3002 und V02-N04 offen. | [390](042-390.png) · [1024](042-1024.png) |
| 044 | st0 | Drei Infosymbole entfernt. Mehr im Handbuch führt zum selben Kapitel und selben Kind wie in der Basis. | [390](044-390.png) · [1024](044-1024.png) |
| 047 | st2 | Erstaufruf und Zurücksetzen nach leerer Trefferliste auf dieses Schuljahr. Alle und acht Wochen ausgewählt. Zum 31. Juli sind 01.08.2025 und 31.07.2026 enthalten, am 1. August nur 01.08.2026. | [390](047-048-390.png) · [1024](047-048-1024.png) |
| 048 | st2 | Alle vier Aufgaben unter Alle unverändert bis auf die entfallene Zählerzeile. Filter auf acht Wochen und leere Trefferliste bedient. | [390](047-048-390.png) · [1024](047-048-1024.png) |
| 050 | st4 | Reguläres Detail ohne Fassungsverlauf. Zwei gespeicherte Fassungen und beide Aktionen erhalten. Konfliktfall mit Auswahl und Verlauf textgleich. | [390](050-390.png) · [1024](050-1024.png) |
| 052 | st5/st8 | Manuelle und Korrekturvorschau ohne zusätzliche Namenszeile über dem Titel. Mia bleibt als Ziel und im Kopf erhalten. Die Zuweisung ist im Quellvergleich unverändert. | [390](052-390.png) · [1024](052-1024.png) |
| 053 | st6 | Bei normaler Übernahme entfällt der grüne Abgleichblock. Wirkungsanzeige bleibt für den gleichen Fokus erhalten. Im manuellen Zustand identischer Satz und Wechselangebot wie in R07.31. Im automatischen Zustand fehlt dieser Hinweis in beiden App-Ständen. | [390](053-390.png) · [1024](053-1024.png) |
| 054 | st7 | Nur der zusätzliche Lernzielhinweis unter der Einstufung der Korrektur entfällt. M-N1 bleibt C, manuelle Neuerfassung unverändert. Berechnung und Zuordnung im Quellvergleich unverändert. | [390](054-390.png) · [1024](054-1024.png) |

## Prüfaufbau und Gegenproben

[Messdaten](final.json) · [Kriterien](check.py) · [Navigation](navigation.json) · [Vorlage 053, 390](053-R0731-390.png) · [Vorlage 053, 1024](053-R0731-1024.png). Die Fokusprüfung bezieht sich auf den Modus Manuell und die Wechselaktion. Unterschiedliche Beispieldaten zu einzelnen Lernzielen werden nicht gegeneinander gewertet. Die synthetische App verwendet Mia, Maths, M-N1 und eine gespeicherte Vorfassung. App-Ansichten und Fehlerfunktionen wurden lokal mit Testmodulen aufgerufen, Zugriffsberechtigung und Evaluationsziel simuliert. Die beiden Zusatzfälle ar14 und ar15 sind lokale Gegenproben für Wiederherstellung und Rücknahme. Keine echte Datenübernahme. Die Navigation wurde separat mit den tatsächlichen Klicks und dem Routenwechsel für Hilfe, Aufgabensteuerung und Konzept ausgeführt.

Der [erste Lauf](first.json) verwendete bei angefordertem US in der Testumgebung weiterhin Deutsch, beim [manuellen Fokus](manual.json) weiterhin Automatisch. Das Ereignismodul ignorierte direkte Schreibzugriffe auf den lokalen Speicher. Beim [Versuch ohne Testmodule](live.json) fehlte schoolEvaluationStandards. Im [abschließenden Aufbau](final.cjs) werden nur die Daten für Sprache, Namen und Fokus am Lesezugriff vorgegeben. Die gemessenen Zustände wurden für beide Stände vor der Auswertung geprüft. Für die Navigation siehe [navigation.cjs](navigation.cjs). Basis und Kandidat im Verzeichnis app als before.html und stage1.html, Skripte und Messdaten in aa/proof, Rohbilder in aa/raw.

Die allgemeine Frage von 042 zu sichtbaren Nummern im Abgleich bleibt getrennt. Insbesondere erlauben die internen Kennzeichnungen für BQ-3001 und BQ-3002 kein positives Gesamturteil aus den belegten Sicherungsfällen.
