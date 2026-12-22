# A05 · BQ-VIS-417-005 · Build 417 · R44 · PI 07.02 und 06.01 · 22.12.2026

**Einzelurteil im geprüften Umfang · bestanden. Empfehlung an Atlas0-BQ zur Bestätigung von 005 auf U05.**  
[Originalauftrag und Entscheidung](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960787778) · [Übernahme Atlas-4-Test-BQ](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960821484) · [Rückgabe U05](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960960706) · [Prüfregister R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md) · [Entscheidung 09./10.12.](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/backlog.md#L169)

## Direktvergleich · b13 · Handbuch → Belohnungen

| CSS-Breite | R07.31 · Beispiel | U04 | U05 · DE | U05 · en-US | U05 · DE | U05 · anderes Kind |
|---|---|---|---|---|---|---|
| 390 | [Kapitel](390-entry.png) · [Seite 12](390-badges.png) | [ohne Link](390-vorher.png) | [mit Link](390-entry-de.png) | [Practice Pro](390-detail1-en.png) | [Mission Finisher](390-detail2-de.png) | [Leo](390-empty-de.png) |
| 1024 | [Kapitel](1024-entry.png) · [Seite 12](1024-badges.png) | [ohne Link](1024-vorher.png) | [mit Link](1024-entry-de.png) | [Practice Pro](1024-detail1-en.png) | [Mission Finisher](1024-detail2-de.png) | [Leo](1024-empty-de.png) |

[Referenz 83d1a7b9, Z. 3414](https://github.com/pahlborn/bis-school-app_src/blob/83d1a7b9b1f79a6d044041b428943847f72f8f6f/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html#L3414) und Z. 2156–2164, Blob bd8f28f34eaa85120d3172e7b797d97fddb9d39b. Die Referenzbilder zeigen Beispieldaten. Der Vergleich gilt für Einstieg und Antippen erreichter Abzeichen. Die acht Beispiele, Vergabe und Feier gehören nicht in die Elternansicht.

[U04 f9d50a46](https://github.com/pahlborn/bis-school-app_src/commit/f9d50a46799d7cec2c2fa459bc9fca16583615b7) → [U05 b2a891f9](https://github.com/pahlborn/bis-school-app_src/commit/b2a891f98051f5d1e8daed4636d6e4bec13ae702), Entwurf #508. Git-Blobs von index.html c03332684929a60b6480960447274a2e373494dc → 83d0cf861d03efaebbfb8cda4e2cf873cee221ce. Geändert ist nur index.html. Der Kinderstart, die Vergabe, Rollen und Speicherfunktionen bleiben unverändert. [Elternansicht und Details](https://github.com/pahlborn/bis-school-app_src/blob/b2a891f98051f5d1e8daed4636d6e4bec13ae702/index.html#L8139-L8187) · [Kindwechsel](https://github.com/pahlborn/bis-school-app_src/blob/b2a891f98051f5d1e8daed4636d6e4bec13ae702/index.html#L8953).

## Was geprüft wurde

- Die Kapitelkarte endet mit „Abzeichen ansehen ›“ bzw. „View badges ›“. Der Link öffnet die Elternansicht für dasselbe Kind. Zurück führt mit Fokus zum Einstieg. Vorher verlor der Wechsel zu Leo im Kapitel die Route und ließ Mia im Kopf stehen. U05 hält den Kindbezug im Kapitel und in der Abzeichenansicht. Ein offenes Detail von Mia verschwindet beim Wechsel zu Leo.
- Synthetische Daten, Elternkonto mit beiden Kindern. Mia hat 35 Sterne, 10 verschiedene Übungstage, Problem Solver 5 (Silber), Mission Finisher 15 (Gold) und fünf gestrichene Abzeichen. Practice Pro erscheint einmal in Bronze trotz des gespeicherten Altwerts 99. Leo hat drei Sterne und fünf Tage. Altwert 72, gestrichenes Brave Spark und Zähler null erzeugen keine Anzeige. Keine erfundene Leerstandsmeldung.
- Die Zählung folgt dem vorhandenen Kinderstart Z. 3965–3975 und 4119–4121 sowie den Erklärungen Z. 12409 und 12504 von U04. Die neuen Vergaberegeln der Karriereplanung wurden nicht angewendet. Bei beiden Breiten blieben in 176 aufgezeichneten Zuständen (12 U04 und 164 U05) alle acht lokalen Kinderschlüssel identisch. [Auswertung](verify.py). Die Zustände zählen als Belege eines Falls.
- DE → en-US → DE im Kapitel, in der Liste, in jedem der drei geöffneten Details und bei leerer Liste. Je Breite 25 Aktivierungen mit genau einem Klickereignis. Der Einstieg misst 167 × 44 CSS-Pixel. Bei den abgerundeten Abzeichen treffen die Mitte und alle vier Kantenmitten. Die außerhalb der Rundung liegenden Rechteckecken sind frei. 390 mit Touch, 1024 mit Tastatur und Maus.
- Zusatzprobe mit synthetischer Kontozuordnung. Abgleichstand vor Abruf, ausstehender Abruf, bestätigter Abruf ohne Änderungen und zweite Abfrage mit Formatabweisung. Das reale Modul abgleich.mjs verarbeitet den lokalen Testtransport. Die Testumgebung übergibt den Bericht an die Anzeige. Eine Ablehnung, kein neues Ereignis, keine Änderung an Problem Solver. Nach synthetischem Entzug der Zuordnung zu Mia ist ihr Inhalt ausgeblendet. Dunkles Systemdesign und 150 % CSS-Grundschrift als gesonderte Stichprobe.

## Belege und Grenzen

[390.zip](390.zip) und [1024.zip](1024.zip) enthalten PNG und JSON unter runs/before2 und runs/after. Gleiche Dateinamen für entry-de, entry-en und entry-de2 vergleichen. list, detail, detail1, detail2, empty, return, leo-return und mia-return zeigen den weiteren Weg. Die JSON-Dateien enthalten je nach Schritt Ansichtsinhalt, zugängliche Namen, Fokus, Geometrie, Ereignisse und Datenstand. [Zusatz.zip](Zusatz.zip) enthält runs/extra2 mit den Abgleichphasen, Kindwechsel im Kapitel, Schriftprobe und Entzug.

[Pruefung.zip](Pruefung.zip) enthält Skripte und Protokolle. Chromium 153.0.8010.0, 390 bzw. 1024 × 900 CSS-Pixel, Zeitbezug 22.12.2026 12:00 UTC. Lokale Testbauart mit eingebundenen U04-Modulen, synthetischen Konten und direktem Einstieg ins Kapitel. Keine Anmeldung an einem Dienst. Keine Live-Synchronisation, echten Geräte, Safari-, VoiceOver- oder Familienprobe. Kein Merge, keine Integration, keine TEST-Bereitstellung. Keine Aussage zu weiteren IDs oder Nutzerabnahme.

[Erstlauf.zip](Erstlauf.zip) bewahrt die Erstbelege. Der erste Referenzselektor ließ das sichtbare › weg, die korrigierte exakte Bezeichnung öffnete Seite 12. Der erste Vorlauf diente der Erprobung der Daten, für den Paarvergleich gilt before2 mit allen drei relevanten Namen und Altwerten. Im ersten Zusatzlauf blieb ein Paket mit unbekannter Schlüsselversion wartend (abgleich.mjs Z. 209), die erwartete Ablehnung blieb aus. Im zweiten Lauf wurde ein ungültiges Paketformat eingespeist (Z. 207). Das Modul wies es mit „format“ zurück. Beide Ursachen lagen in den Eingaben der Prüfkoordination. Kein Wiederholen der 61 früher bestätigten Fälle.

## Getrennte Prüfbeiträge

Atlas-4-Test-BQ koordinierte und führte den gemeinsamen Browserlauf durch. Keine Mitwirkung dieser Instanz an der App-Änderung. Alle vier Prüfrollen erhielten den vollständigen Auftrag unverändert einschließlich der Bild- und Originalvorgaben. Keine weiteren Unteraufträge. Die Rollenurteile beziehen sich auf dieselbe ID und dieselben Belege. Die Empfehlungen zu Modell und Denktiefe im Auftrag belegen keine tatsächliche Laufzeitkonfiguration.

| Profil | Beitrag | #473 | Bestanden | Fehlgeschlagen | Blockiert | Ungeprüft |
|---|---|---|---|---|---|---|
| QP01 Sentinel R01 | Ablauf, Zustandswechsel und Rückweg | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960840482) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961024323) | 1 | 0 | 0 | 0 |
| QP02 Nova R01 | Referenz, Bedienbarkeit und Fokus | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960915292) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961066721) | 1 | 0 | 0 | 0 |
| QP03 LEXA R01 | Sprache und zugängliche Texte | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961008659) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961037089) | 1 | 0 | 0 | 0 |
| QP04 Argus R01 | Zuordnung, Rechte und Nachweise | [Übernahme](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7960944526) · [Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/473#issuecomment-7961069208) | 1 | 0 | 0 | 0 |
