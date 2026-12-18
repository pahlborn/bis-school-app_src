# Nova · BQ:456:D:V01 · Gestaltung der Hilfe in der Elternübersicht

18.12.2026 · PI 07, BQ-PI07-E01 D-US01 und D-US05. Unverändertes Ziel ist ein erkennbares, bedienbares Ziel auch bei einer Aktualisierung. PI 08, BQ-PI08-E01 F‑014 R04 liefert den Status der letzten erfolgreichen Synchronisierung. Ein aktueller Fehler und eine frühere Bestätigung können gleichzeitig zutreffen.

**Rolle und Stand.** /root/nova, create-vision-with-nova (Evidenz 16.10., Delivery 21.10.), bq-nova R01 und QP02 R01. Register R03 gegen R05 ac537987, QP und Rollen R01 mit §3 und fünf Prüfregeln a53a8797, ATLAS-EL R03, Textleitlinie, #459 R03 und Auftrag #456/7850547911 + 7850612016 gelesen. Vorbefassung mit der Startdokumentation #447, keine Mitarbeit am Produktstand #492 f12f53c5f8c950f94196edbdff2444e2b3e5b872. Fachbeitrag zum Vorschlag, keine Selbstabnahme.

**Referenz.** R07.30 bab4dd58, Zeilen 89–113, 158–163, 421, 2580–2605, 3335, 3396 und 3704. Die Vorlage unterscheidet eigenständige Textaktionen und Links im Satz. Ihre Beispiele enthalten andere Formulierungen als #492. Für die Vergleichspaare bleiben die Texte der App erhalten. Zeile 2585 betrifft einen fehlenden lokalen Lernstand nach Direktaufruf und ist kein Beispiel einer tatsächlichen Zurückweisung.

- **S1, BQ-3001.** In der Fehlerleiste unterhalb des Kopfes steht „Meldungen und Lösungen ›“ als eigenständige Aktion neben oder unter der Wiederholung. Die lokale Ausnahme für diesen Link setzt bereits mindestens 46 px Höhe trotz der Klasse für Fließtext (index.html 843–845, 9694–9715). Die in PRUEFUNG.md QA-T04 festgehaltene Abweichung ist zunächst ein Unterschied zur Fließtextregel. Eine verfehlte Berührung ist damit noch nicht belegt. Vorschlag für die Entscheidungskopie ist ein unterstrichener Textlink nach dem Muster für eigenständige Aktionen. So bleibt „Erneut prüfen“ bzw. „Erneut versuchen“ die auffällige Aktion.
- **S2, BQ-3002.** Bei mindestens einer aktuellen Zurückweisung folgt „Details und Lösung ›“ im Text direkt der Anzahl im Kopf (index.html 9396–9398, 9425). Hier greift die Ausnahme für S1 nicht. Eine eigene Zeile unmittelbar beim Zähler hält die Aktion bei großem Text zusammen. Der Preis ist zusätzliche Höhe vor dem Lernstand. Das Informationssymbol muss separat bedienbar bleiben.
- **S0.** Bei regulärer Bestätigung ohne Zurückweisung entfallen beide Hilfeziele. In der Gegenprobe darf auch kein leerer Platz für die vorgeschlagenen Aktionen entstehen.

**Prüfmaßstab.** In jeder Sprache und Größe denselben Datenstand und Zeitpunkt pro Paar beibehalten. Die vollständige Kontur einschließlich 3 px Rahmen und 2 px Abstand prüfen. Aktivierung mit +2 px Versatz separat an Rändern, Ecken und am Nachbarziel beurteilen. Ein sichtbarer Rahmen beweist keinen Treffer. Ersten Fokus, Fokus nach dem Abgleich und den folgenden manuellen Tab getrennt betrachten. Die historischen Anschnitte bei DE 1280 × 900 und 32 px am Themenlink bleiben separat dokumentiert (#492, nova/Bericht.md, Z. 72).

## Gegenprüfung der Entscheidungskopien

Z01 (#456/7850844007) verlangt den Erhalt von Ansicht, Auswahl, Leseposition und Eingaben während der Aktualisierung. Schon bei gleicher Scrollposition kann sich der gelesene Absatz verschieben. Ein Vergleich zweier Gestaltungen zeigt das Platzrisiko, belegt aber keinen Sprung während des Abgleichs.

**Stichprobe.** Alle 24 Bildpaare aus viewD (1i/1s und 2i/2s), zwölf reguläre Einzelbilder (0) und zugehörige JSON-Messungen gesichtet. DE und US jeweils 320×900/32 hell, 390×844/32 dunkel, 390×844/16 hell und dunkel, 820×900/24 hell sowie 1280×900/16 dunkel. Je Paar blieben Textprüfsumme, Status, Verweise, Schriftgröße und Scrollposition gleich. Kein horizontaler Überlauf. In allen zwölf S0-Fällen fehlten beide Hilfelinks wie erwartet. Für S0 fehlt ein zweites Bild zum pixelgenauen Vergleich.

| Ziel | Befund | Empfehlung |
|---|---|---|
| S1 | Im Bestand und Vorschlag jeweils 12/12 vollständige mittige Raster von 44 × 44 CSS-Pixeln. Bei DE 390/16 in beiden Farbschemata rückt der vorgeschlagene Link um 52 px nach unten in eine neue Zeile. US bleibt neben der Wiederholung. | Bestehende Mindesthöhe von 46 px und Platzierung beibehalten. Der Vergleich zeigt keinen Zugewinn im Raster. |
| S2 | Im Bestand 0/12 volle Raster, im Vorschlag 11/12. **Erstfehler DE 390/32 dunkel** im Bild 2s. Ziel von y 784,30 bis 881,08 bei 844 px Fensterhöhe. Das Ende fehlt, 1452/1936 Punkte liegen auf dem Link. | Eigene Zeile beim Zähler nur mit zusammenhängendem Schlusswort und Pfeil sowie sichtbarer Fokuskontur weiterverfolgen. Platzbedarf oberhalb des Lernstands beachten. |

**Getrennte Zusatzprobe.** focusD/de-390-32-dark-2focus.png und zugehöriges JSONL zeigen nach Tab 6 und 49 px Scrollweg „Details und“ über „Lösung ›“. Die Kontur endet bei y 837,08, das Raster erreicht 1936/1936. Diese Variante mit ausgeglichenem Umbruch und Scrollreserve lässt den ursprünglichen Anschnitt als Befund bestehen.

**Grenzen.** Synthetische Chromium-Aufnahmen. Die statischen Raster messen das Element unter jedem Punkt im mittigen Quadrat. Bei umbrochenen Satzlinks kann dessen Mitte zwischen Textteilen liegen. Daraus folgt keine Aussage über reale Fehltipps. Aktive Bedienung, Fokusverlauf während des Abgleichs, Erhalt von Eingaben und Leseposition sowie echte Geräte sind durch diese Sichtung nicht nachgewiesen. Keine Freigabe.
