# Auftrag an Atlas: App an Styleguide Lieferung 6 angleichen · F-007

**Status: von Peter am 07.12.2026 zur Umsetzung freigegeben.**

**Grundlagen:**
- Styleguide auf `main` `e7e6b16` (Lieferung 6, Voreinstellung „Auswahl Peter (02.12.)“), dort vor allem die Kopfzeile, Seite 19 „Hinweise und Meldungen“ und Seite 20 „Übersicht: weitere Zustände“.
- Backlog `docs/konzept/backlog.md`, Abschnitt „App an Styleguide Lieferung 6 angleichen · Peter 07.12.2026“.
- Fehler-Backlog `docs/fehler-backlog.md`, F-007.
- `docs/konzept/textleitlinie.md`.

Ausgangsstand ist App 0.165.2-beta. Die Grundregeln gelten wie in den bisherigen Aufträgen: keine Zugangscodes, Passwörter oder Schlüssel in Protokollen, Tests oder PR-Texten; keine echten Kinderdaten; Sicherheitsdetails nicht öffentlich.

## A · Kopfzeile Elternbereich (Variante A)

1. **Oben die Bedienleiste:** ☰ · Flagge · „Hilfe“ · Abstand · „Abmelden“. Ohne Konten heißt der Knopf „Sperren“. „Abmelden“ bzw. „Sperren“ steht sichtbar in der Leiste und nicht mehr im Menü.
2. **Sprache:** eine einzige Flagge als Grafik (SVG wie früher in `flagsHTML`, auch unter Windows sichtbar). Sie zeigt die *andere* Sprache und schaltet darauf um: bei Deutsch 🇺🇸 mit Bedienhilfe-Name „English“, bei Englisch 🇩🇪 mit „Deutsch“. Die Wörter „Deutsch“ und „English“ im Menü entfallen.
3. **Darunter die Elternzeile:** „👪 Elternbereich“ links, rechts „Kind“ mit der vorhandenen Kinderauswahl ▾. Testkinder bleiben in der Kinderauswahl wie heute.
4. **Darunter die Abgleichzeile** (`kSync`) auf allen Elternseiten, unverändert in Inhalt und Funktion.
5. **Menü ☰:** klappt zwischen Bedienleiste und Elternzeile auf und enthält nur noch die Kapitel „Evaluations & Aufgabensteuerung“, „⚙ Einstellungen“ (nicht für Lehrkräfte), „Über Big Quest“ und für Admins „🛠 Administration“. Bedienung mit Tastatur, Escape und Fokus bleibt so wie heute.
6. Testdaten-Zeile und Lehrkraft-Banner bleiben an ihrem heutigen Platz.

## B · Hinweise, Meldungen und Texte

1. **Seite 19 abgleichen:** Vergleiche jede der 14 Meldungen auf Styleguide-Seite 19 mit der App (Text, Ort, Knopf oder Link) und gleiche jede Abweichung an. Liste alle Abweichungen im PR auf. Bekannt sind:
   - Nr. 7: Text „Der Lernstand von [Name] ist auf diesem Gerät nicht verfügbar.“ mit Textlink „Meldungen und Lösungen ›“. Die zusätzliche Karte entfällt.
   - Nr. 9: Text für Lehrkraft oder Admin ohne Freigabe.
   - Nr. 12: „Details und Lösung ›“.
   - Nr. 13: Frage zum neuen Schuljahr mit den Knöpfen „Ja, Jahrgangsstufe 4“ und „Nein, bleibt 3“, in der höchsten Stufe nur „Ja“.
2. **„gilt nur für dieses Kind“ entfällt:** Auf „Evaluations & Aufgabensteuerung“ steht „Gilt nur für [Name].“ In Einstellungen, Profil und Schule sowie Sicherung & Daten steht nur noch „Einstellungen für [Name]“.
3. **„[Name] meldet: We did this at school!“:** „Ansehen ›“ wird ein kleiner Knopf wie „Jetzt sichern“, kein Textlink.
4. **„Auf einen Blick“:** Bricht eine Zeile mit Symbol um, steht die Fortsetzung eingerückt unter dem Text, nicht unter dem Symbol (Baustein `.bq-icon-line`).

## C · Farbschema Honig

1. Nur im hellen Modus, für die Eltern- und die Kindersicht: Hintergrund `#FAF1D9`, Kacheln und Karten `#FFFCF1`, weiche Flächen `#FDF6E2`, Linien `#E8DBB3`, Knopfrahmen `#DCCB98`. Werte wie im Styleguide (`bausteine.css`, `data-palette="honig"`).
2. Der dunkle Modus bleibt unverändert. Kontrast mindestens WCAG 2.2 AA; bitte mit Messung im PR belegen.

## D · Fächer bleiben zwei Kacheln

Auf der Übersicht unter „Wo steht [Name]?“ stehen die Fächer als zwei Kacheln nebeneinander, wie heute. Nicht wieder einzeilig machen; bitte mit einem Test absichern.

## E · F-007 „BQ-3002 · gespeicherte Zurückweisung“

**Ersetzender Auftrag · Peter 08.12.2026:** Auf die Ursachenklärung wird verzichtet. Peters Einordnung der älteren Einträge ist eine Kundenangabe, keine beobachtete Geräteanalyse. Die folgenden sechs Regeln ersetzen die frühere E1-Metadatenanforderung und jede informelle Löschidee; V2 wird hier nicht umgesetzt:

1. Eltern sehen in Abgleichzeile und Kopfzeile nur Ablehnungen aus dem zuletzt beobachteten Abgleich. Gespeicherter Verlauf erscheint ausschließlich in der berechtigten Admin-Diagnose.
2. Eine Ablehnungsmeldung gilt als erledigt, sobald derselbe Bereich danach vollständig erfolgreich abgeglichen wurde. Dies behauptet keine nachträgliche Übernahme des zurückgewiesenen Inhalts.
3. Zählung und Liste verwenden dieselbe ungelesene aktuelle Menge, auch nach „Erledigt“.
4. Jede künftige Ablehnung speichert ihren tatsächlichen Grund. Ein fehlender Grund wird als technische Diagnose bezeichnet; keine erfundene Sicherheitsursache.
5. Die Sicherheitsprüfung bleibt unverändert. Nichts lockern, nichts überspringen, keine zusätzlichen Bereichsrechte.
6. „Erledigt“ aus Teil E bleibt eine lokale Lesebestätigung. Verlauf und Lernstand werden nicht gelöscht.

Abgabe mit tatsächlichen Tests und altem Verlauf → keine Elternmeldung, neuer Ablehnung → passender Meldung und späterem vollständigem Bereichserfolg → erledigter Meldung. Keine echten Kennungen oder Sicherheitsverfahrensdetails in öffentlichen Nachweisen. Version nach bestehenden Regeln; kein Merge und keine Veröffentlichung. [Umsetzung und Grenzen](../pruefung/lieferung6-01660/e1-20261208/README.md). Die frühere Abnahmeforderung „mit der gefundenen Ursache“ entfällt; es wird keine Geräteursache behauptet.

**Historischer Wortlaut vom 07.12., durch den vorstehenden Auftrag ersetzt:**

1. **Ursache klären:** Warum wurde der Eintrag auf Peters Gerät zurückgewiesen? Grund und Zeitpunkt stehen unter „Details und Lösung“; ohne Zugangscodes. Ist es ein Fehler in der App, behebst du ihn mit Test. Ergebnis im PR.
2. **Gelesene Meldung quittieren:** Unter „Details und Lösung“ gibt es den Knopf „Erledigt“. Danach verschwindet die Meldung aus der Abgleichzeile, bis eine neue Zurückweisung dazukommt. Der Eintrag selbst bleibt für die Diagnose im Admin-Bereich erhalten. Test dazu.

## Nicht in diesem Auftrag

- Hinweise „Später erinnern“ oder „abschalten“: v2 (Backlog, Peter 07.12.).
- Neue Farben im dunklen Modus und die Alternativen Creme, Sand, Pfirsich: nur im Styleguide.
- Dateien unter `styleguide/` und `docs/styleguide/` bleiben unverändert.

## Abnahme

- Alle bestehenden Tests grün, keiner abgeschwächt. Neue Tests mindestens für: Kopfzeile A (Leiste, Flaggenwechsel, Menüinhalt, „Sperren“), Abgleichzeile auf allen Elternseiten, Fächer als zwei Kacheln, F-007 „Erledigt“.
- Bildschirmfotos der geänderten Seiten in iPad-Breite (820 px) und Handybreite (390 px), jeweils neben derselben Styleguide-Seite mit „Auswahl Peter“.
- `docs/fehler-backlog.md`: F-007 gemäß ersetzendem Auftrag vom 08.12. auf „umgesetzt“; Peter verzichtet auf die Ursachenuntersuchung. Keine gefundene Geräteursache behaupten.
- Version **0.166.0-beta**, Release-Hinweis EN und DE, Eintrag in `docs/konzept/handbuch-notizen.md`, Prüfliste für Peters Test (höchstens 10 Punkte).
- Eigener Zweig, PR gegen `main`. Merge erst nach Vergleich durch Claude und Peters Ja. Veröffentlichung nur auf dem Testsystem und nur mit Peters Ja. Vor der Freigabe für die Kinder kommen Peters Test und die Probe mit einer echten Sicherung.
- Bei Unklarheiten nicht raten, sondern nachfragen.
