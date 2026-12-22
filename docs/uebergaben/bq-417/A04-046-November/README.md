# A04-046 · PI 05.02 · Aufgaben der beiden Novemberbeispiele

[Ergänzung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7953640906) vollständig und unverändert empfangen. QP02 Nova unter Atlas-4-Test-BQ, R06 QP01–04 R01. Vorbefassung ausschließlich [erste unabhängige Prüfung zu 046](https://github.com/pahlborn/bis-school-app_src/tree/49dd9a163d55eb1cf72d33e31d95002c291cd99e/docs/uebergaben/bq-417/A04-046). Kein Entwicklungsanteil. Die ursprüngliche Pfeilprüfung bleibt erhalten.

## Datenidentität

| Synthetischer Fall | Inhalt aus Build 417 | Ergebnisfolge |
|---|---|---|
| 3 · 22.11.2026 · ACC168A7 | Word Problems, Fach Maths | Sechsmal offen |
| 2 · 20.11.2026 · BB5470A7 | Maths und English, abwechselnd | Mit Hilfe, richtig, richtig, dreimal offen |

Unabhängige Wiedergabe der zwei gesicherten Ereignisfolgen aus SG-U03, November 01/wordprob und 04/mix. Das erste Ereignis stimmt jeweils mit dem erzeugten Blatt überein. Alle drei Ergebnisereignisse gehören zu Blatt 2 und den Indizes 0, 1 und 2. Jeweils 12 Uhr UTC am Blattdatum. [App-Referenz](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6742-L6745) mit prüfsummengleichem Test-Build. Die vier deutschen App-Aufnahmen waren bytegleich mit den Quellen. App-Flagge DE → en-US → DE am bereits geöffneten Blatt. Browser Chromium 153.0.8010.0, heller Modus, 390 und 1024 × 1100 CSS-Pixel. Keine echten Konten, Synchronisation oder Endgeräte.

Diese Novemberbeispiele belegen ausschließlich die neu geöffneten Zustände. Die Aufnahme st1 vom 17.12. enthält keine sichtbaren Aufgaben von Blatt 2 und 3. Die geschlossene Vorlage benennt bei Blatt 3 das Thema und die App das Fach. Kopftexte, Datumskürzung und fehlender Blattcode bleiben nach Auftrag bestehen.

## Ergebnis

**Beide neuen Aufgabenreihen bestanden**, jeweils bei 390 und 1024 px. Die zwölf Aufgaben und Ergebnisangaben stimmten in Reihenfolge, Wortlaut und Symbol mit der App überein. Pro Blatt und Breite wurde im aufgeklappten Zustand über die Flagge DE → en-US → DE gewechselt. Alle 72 Zeilenvergleiche stimmten nach Vereinheitlichung der Leerzeichen und Zeilenumbrüche überein. Die Aufgaben selbst bleiben gemäß App englisch. Bei den neuen Ergebnisangaben wechseln Text und Sprachattribut. Der vorgegebene deutschsprachige Kopf bleibt bestehen.

| Blatt | Bildvergleich DE und en-US, jeweils links App und rechts Vorlage |
|---|---|
| 3 | [390](3-390.webp) · [1024](3-1024.webp) |
| 2 | [390](2-390.webp) · [1024](2-1024.webp) |

- Aufklappen per Touch bei 390 px und Enter bei 1024 px. Jeweils nur das gewählte Blatt offen. Keine Eingabefelder oder Aktionen in den sechs Aufgabenzeilen. Keine Veränderung der Kopftexte, Zähler oder vorhandenen Schaltflächen, kein horizontaler Überlauf der Aufgabenzeilen und keine Browserfehler. Unterschiedliche verfügbare Breite in Vorlage und App führt teils zu anderen Zeilenumbrüchen.
- Vor dem Öffnen sind die Aufnahmen der geschlossenen Karte vor und nach der Änderung für jede Breite bytegleich. Schließen per Enter bei 390 und per Maus bei 1024. Nach Rückkehr ist bei 390 nur der Tastaturfokusrahmen am jeweils geschlossenen Blatt neu sichtbar. Bei 1024 sind die Aufnahmen erneut bytegleich.
- [Aufnahmen, Ereignisse und Skripte](Lauf.zip) · run1 enthält die Vorher-Aufnahmen mit Endung baseline und die Nachher-Aufnahmen mit Endungen new, de, en, de2 und back. app-result enthält die App-Referenz. Die ersten Läufe app1.log und sg1.log sind vollständig erhalten. Zur Reproduktion Build 417 unter app bereitstellen, app-result leer anlegen und node appcheck.mjs ausführen. Für die Vorlagendateien before.html und after.html mit python sgcheck.py und einem neuen Ausgabeverzeichnis prüfen. Chromium unter /tmp/chromium, Node und Python mit Playwright erforderlich.

Vorlage R07.32 in #507 · [vorher](https://github.com/pahlborn/bis-school-app_src/commit/e4c83e165648ee47d730fef44e1d3bcdc20bdaed) 5d2bc08741c81be740e8f838ab678b853babe6d0 → [nachher](https://github.com/pahlborn/bis-school-app_src/commit/26a923f96ad32eb4626f0946daf1e0f44391f380) 587c4d8f33fdb5ee2fb3beff813534770903c29a. Lokale Git-Blobs abgeglichen. Urteil nur für 046, keine allgemeine Freigabe.
