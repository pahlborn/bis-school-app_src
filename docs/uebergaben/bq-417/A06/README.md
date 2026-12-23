# A06 · BQ-VIS-417-005 · Build 417 · b13 · PI07-E02 und PI06-E01 · 23.12.2026

**Einzelurteil für 005 auf U06 · bestanden.** Im Kapitel Belohnungen entfällt „Abzeichen ansehen ›“ / „View badges ›“ vollständig. Kein Ersatz, keine Umleitung und kein zusätzlicher Text. Die Empfehlung an Atlas0-BQ gilt allein für die Korrektur aus [R47](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985350111).

[Auftrag im Wortlaut](AUFTRAG.md) · [Übernahme A06](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985383656) · [Rückgabe APP-U06](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985468562) · [Register R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md) · [Rohbelege und Skripte](A06.zip)

## Bildpaare im selben Kapitel

| CSS-Breite | DE | en-US | zurück zu DE |
|---|---|---|---|
| 390 px | [Vorher](vorher-390-entry-de.png) · [Nachher](390-entry-de.png) | [Vorher](vorher-390-entry-en.png) · [Nachher](390-entry-en.png) | [Vorher](vorher-390-entry-de2.png) · [Nachher](390-entry-de2.png) |
| 1024 px | [Vorher](vorher-1024-entry-de.png) · [Nachher](1024-entry-de.png) | [Vorher](vorher-1024-entry-en.png) · [Nachher](1024-entry-en.png) | [Vorher](vorher-1024-entry-de2.png) · [Nachher](1024-entry-de2.png) |

Die unveränderte [Referenz R07.31, Z. 3414](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html#L3414) zeigt den Einstieg. Für diesen Link gilt seit [R46](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961518289) das geänderte Soll. Die Vorher-Bilder stammen unverändert aus [A05](https://github.com/pahlborn/bis-school-app_src/tree/ce4ce1af3c365452a88f340154f183628635c9b9/docs/uebergaben/bq-417/A05) unter runs/after. Nachher liegt im Archiv unter runs/U06. Alle sechs Bildpaare stimmen bis zum Bereich unter dem Inhaltsverzeichnis pixelgenau überein. Erste abweichende Bildzeilen laut verify.log bei 390 px ab y=1077 (DE) bzw. 997 (US), bei 1024 px ab y=824 bzw. 801.

## Was gleich bleibt

[U05 b2a891f9 → U06 5970cf6b](https://github.com/pahlborn/bis-school-app_src/compare/b2a891f98051f5d1e8daed4636d6e4bec13ae702...5970cf6bbed50c76b71ac78ceb75522083cb5ad0) entfernt nur die alte Zeile 8186 von index.html. Git-Blobs 83d0cf861d03efaebbfb8cda4e2cf873cee221ce → 3bcc68aa0ed5fa4909748bacecb2c591232a9e84. Die [Leseansicht und Zugangsprüfung](https://github.com/pahlborn/bis-school-app_src/blob/5970cf6bbed50c76b71ac78ceb75522083cb5ad0/index.html#L8139-L8172), Zuordnung, Vergabe und Kinderbereich sind im Quellvergleich identisch. Historische Belege zu Liste, Detailansichten und Kindwechsel bleiben in A05. Kein neuer Lauf dieser Funktionen. Der [optionale Fokusversuch](https://github.com/pahlborn/bis-school-app_src/blob/5970cf6bbed50c76b71ac78ceb75522083cb5ad0/index.html#L8523-L8525) im bestehenden Rückweg findet das entfernte Element nicht mehr. Die Rückkehr zum früheren Linkfokus aus A05 ist damit überholt.

Sichtbarer Text, DOM und zugängliche Namen unterscheiden sich ausschließlich durch den entfernten Link und dessen Ziel. Der Fokus beim jeweiligen Aufnahmezeitpunkt war gleich. Ab der Kapitelüberschrift durchlief Tab alle fünf Kapitel und folgende drei unveränderte Ziele, anschließend war BODY aktiv. Die Adressen enthalten hier jeweils den synthetischen Kindbezug ?kind=p_mia.

| Deutsch | US-Englisch | Bestehendes Ziel |
|---|---|---|
| Wie Belohnungen funktionieren › | How rewards work › | Konzeptkapitel außerhalb des Handbuchs · #eltern/konzept/rewards |
| Den Übungsstand verstehen › | Understanding practice status › | Handbuchkapitel · #eltern/handbuch/practice-focus |
| Inhaltsverzeichnis › | Contents › | Handbuchübersicht · #eltern/handbuch |

## Durchführung und Grenzen

Elternrolle mit bestätigter lokaler Zuordnung zu Mia und Leo, Auswahl Mia. Synthetische Daten aus A05 mit 35 Sternen und zehn Übungstagen für Mia, acht identischen Kinderschlüsseln und festem Bezugszeitpunkt 22.12.2026 12:00 UTC. Startzustände und Daten vor jedem Vergleich geprüft. Chromium 153.0.8010.0, 900 px Höhe, 390 px mit Touch und 1024 px mit Maus, jeweils Tastaturprobe. Lokale Testbauart mit direktem Einstieg ins Kapitel. Die 88 Eingaben aus input.txt wurden mit den Repository-Blobs abgeglichen. Die lokale Vorlagenkopie von src/module/github.mjs wich ab und wurde vor dem Lauf im Testverzeichnis durch das Original aus U05 ersetzt.

Beim ersten 390-px-Start überschritt die lokale Seitennavigation die 3500-ms-Grenze vor dem Aufruf der Testdaten. Kein JS-Fehler im Protokoll. Atlas-4-Test-BQ sicherte den Erstlauf unter first/ einschließlich Fehlerbild, Skript und erfolgreicher 1024-px-Prüfung. Bei der gezielten Gegenprobe nur für 390 px erhielt allein das initiale load-Ereignis eine Grenze von 15 Sekunden. DOM und load wurden nach 3801 ms beobachtet. Das belegt, dass die ursprüngliche Startgrenze hier zu kurz sein kann. Die genaue Ursache der Ladezeit ist offen. Die Funktionskriterien und ihre Zeitgrenzen blieben gleich. Keine feste Pause. Skripte aus dem Testverzeichnis mit den verzeichneten Eingaben, Browserpfad und Quellkopien in ../app47 verwenden. Für die erste Ausführung first/a06.mjs ins Testverzeichnis kopieren, als Argumente ../app47/after.html und U06 angeben. a06.mjs im Archivstamm ist die 390-px-Gegenprobe. verify.py prüft Blobs, Quellgrenze, Fokus und Pixel.

Keine Änderung am Abgleich, kein neuer Synchronisationslauf, kein Live-Dienst, keine Geräte-, Safari-, VoiceOver- oder Familienprobe. Keine Gesamtprüfung, Nutzerabnahme, Integration oder Bereitstellung.

## Unabhängige Beiträge

Atlas-4-Test-BQ R01 führte den gemeinsamen Lauf ohne Mitwirkung an APP-U06 durch. Alle vier Instanzen erhielten denselben vollständigen Auftrag unverändert. Keine weiteren Unteraufträge. Die Rollen bewerten denselben Fall. Modell- und Aufwandsangaben im Auftrag sind Besetzungsempfehlungen.

| Profil R01 und Beitrag | Übernahme und Rückgabe in #473 | Gesamt | Bestanden | Fehlgeschlagen | Blockiert | Ungeprüft |
|---|---|---|---|---|---|---|
| QP01 Sentinel · Ablauf | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985467564) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985534478) | 1 | 1 | 0 | 0 | 0 |
| QP02 Nova · Sichtvergleich | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985523229) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985552465) | 1 | 1 | 0 | 0 | 0 |
| QP03 LEXA · Sprachfassungen | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985552418) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985592618) | 1 | 1 | 0 | 0 | 0 |
| QP04 Argus · Daten und Nachweise | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985571019) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7985616930) | 1 | 1 | 0 | 0 | 0 |
