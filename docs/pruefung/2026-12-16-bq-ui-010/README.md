# BQ-UI-010 · Prüfung und Korrekturen am 16. Dezember 2026

[Auftrag #456](https://github.com/pahlborn/bis-school-app_src/issues/456) · [Phase 0 vor der ersten Änderung](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7761113253) · [Nachprüfung nach #452](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7761242931) · [Bildpaare](BILDER.md)

**Zur Abnahme durch Atlas0-BQ.** Geändert wurden die Pfeile von sieben Aufklappbereichen und ein dekoratives Symbol in der Lehrkräftehilfe. Der sichtbare Fokus bei asynchronem Abgleich bleibt ein offener Befund mit hoher Priorität. Die Namensdarstellung bleibt wie bisher. Die Vorschläge zu A und D benötigen Peters Freigabe.

## Grundlage

- Ausgangsstand [7ec0159](https://github.com/pahlborn/bis-school-app_src/blob/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/index.html) und [TEST 3719513](https://github.com/big-quest-test/big-quest-test.github.io/commit/3719513e4ff30ac4062f14164d1aa67fd6212b36), 0.166.10-beta. Alle fünf abgerufenen Dateien entsprachen dem ausgelieferten Build. HTML-SHA-256 `ad506e51cdfdbe5988cd3fcfadc2750b2d50849191b542a33c2ce1a4db9bd7ff`.
- Während der Messungen kam [#452](https://github.com/pahlborn/bis-school-app_src/pull/452) auf main hinzu. [7ba372e](https://github.com/pahlborn/bis-school-app_src/commit/7ba372e9250c1e6944e6f737a20435bc40d36671) ändert acht Dokumentationsdateien. App, Module, Werkzeuge und Tests sind gegenüber 7ec0159 bytegleich.
- Gegenproben auf dem sauberen lokalen Arbeitsstand `45f8585`. Genau seine Produktänderungen sind in `c0c20bc` auf der neuen Basis enthalten. SHA-256 der HTML-Quelle `a626d081812ab09b84624b395812df029607d74672209805f8143bac142e0ef7`, des lokal gebauten Kandidaten `ce3d9f0b26e5c58a222b5e48c57db88b2f69875e6ec6ddc5b39a0b0085534ac0`. Der Bau auf `fe6ce3c` nach dem ergänzenden Testschutz unterscheidet sich nur in Buildzähler, Commitkennung und Zeitangaben.
- Playwright 1.56.1, Chromium 141.0.7390.37 unter Linux. Synthetische Familien und Freigaben, lokaler GitHub-Nachbau, kontrollierte Netzantworten. 390×844, 820×1180 und 1280×900 CSS-Pixel mit 16 px, 24 px und 24 pt (= 32 px) Grundschrift, DE und EN-US. Komponenten mit festen Größen behalten diese. Keine Geräteschriftvergrößerung, physischen Geräte, Safari, Firefox, Edge, VoiceOver oder realen Netzlaufzeiten.

## A · Was steht in den Klammern?

[Konzept](../../konzept/anzeigenamen.md) · #423, #436, #439, #454. Der Kopf wird [beim Aufbau](https://github.com/pahlborn/bis-school-app_src/blob/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/index.html#L6711) und [nach Änderungen](https://github.com/pahlborn/bis-school-app_src/blob/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/index.html#L8314-L8317) gleich zusammengesetzt. `kontoEigenerName` liest die eigene Personenangabe. Der [Einladungswert](https://github.com/pahlborn/bis-school-app_src/blob/7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef/src/module/einladung.mjs#L263-L277) kann sie initial liefern. Ausdrücklich geleert bleibt leer. `kontoProfilSchreiben` speichert `person_set` mit `displayName`. Der Abgleich prüft den wirksamen Wert und schützt offene Änderungen.

| Eingabe | Anzeige nach Speichern, Kindwechsel und Neuladen |
|---|---|
| Keine oder ausdrücklich geleert | `alex.beispiel` |
| `Alex` | `Alex (alex.beispiel)` |
| `alex.beispiel` | `alex.beispiel (alex.beispiel)` |
| `Alex(Anzeigename)` | `Alex(Anzeigename) (alex.beispiel)` |

LEXA hat in DE bei 390 px und in EN-US bei 1280 px das eigene Profil geöffnet, jeden Wert gespeichert, abgeglichen, Max und wieder Mia gewählt und neu geladen. In zwei getrennten Browserkontexten wurden konkurrierende Änderungen mit beiden Konfliktentscheidungen und der Sonderfall desselben Zielwerts geprüft. Atlas1-BQ hat zusätzlich in beiden Sprachen je eine Einladung durch Admin und Elternkonto eingelöst und die Erstübernahme, Profil und Neuladen geprüft. Die 20 Profilfälle mit 402 Prüfschritten sowie vier zusätzliche Einladungsfälle bestanden je Fassung. Alle 170 Profilformularaufnahmen waren bytegleich, bei 224 Kopfaufnahmen wurden Name und Kind unabhängig von der Uhrzeit verglichen. Nur den Zusatz mit dem Anmeldenamen erzeugt die App. Aus dem sichtbaren Ergebnis lässt sich die frühere Eingabequelle eines konkreten Kontos nicht bestimmen. Keine Bereinigung und keine Änderung von Identitäten oder Konfliktlogik.

## B · F-012 und SG-CR-002

[Peters Entscheidung vom 10.12.](../../fehler-backlog.md#L174-L178) · [Umsetzung Stand 7](../../styleguide/stand-7/UMSETZUNG.md) · [Messwerte](pfeile.csv)

- **Navigation.** `settingsViewHTML` → `accountSettingsHTML` → `settingsRow`. Extras und Kalender-Erinnerung führen per Enter auf eigene Seiten. Beide haben 10 px rechten Abstand. Der Rückweg fokussiert die richtige Zeile. In 18 Kombinationen blieben die Aufnahmen der Einstellungen bytegleich. Fächer nutzen eine eigene Spalte, Themen ihre Navigationsmarkierung.
- **Bestehende Aufklappbereiche.** `bqRecipes` und `bqPresent` ordnen u. a. Karten, FAQ, Übungsstand und Verlauf den vier Gestaltungsklassen zu. Quest und Details zum Übungsstand blieben in 72 Kontrollbildern bytegleich.
- **Weitere Bedienelemente.** Familienauswahl mit Textbuttons gemäß E3, Aktionslinks, Menüs und eigene Umschalter behalten ihre Darstellung. Für die frühere Infoansicht und `parentOverviewHTML` ließ sich kein gleichwertiger aktueller Kontoweg belegen. Keine globale Änderung von `summary` oder Pfeilzeichen.

**Reproduktion.** Per Tab bzw. Umschalt+Tab zum Auslöser, Enter zum Öffnen und Leertaste zum Schließen. Abstand zwischen rechtem Zeilenrand und Pfeil in CSS-Pixeln, geschlossen bei 390 px und 16 px Grundschrift in DE. `right:10px` mit gedrehtem Rahmen ergibt 8,3 px Außenabstand. Die separate Messung der Anmeldung rundet auf ganze Pixel.

| Weg und Funktion | Vorher | Nachher |
|---|---:|---:|
| Anmeldung → Hilfe, `LOGIN_HELP_KONTO` | 249 | 8 |
| Mathematik → Rounding Road → Übungsblatt → Hilfe, `parentSheetPresentation` außerhalb des Elterncontainers | 79 | 8,3 |
| Hilfe → Konzept → Quellen → Schule und Lehrplan, `parentConceptHTML` mit `.psrc` | 157 | 8,3 |
| Kind → Advent → Bildnachweise, `renderAdvent` während des Advents | 227 | 8,3 |
| Kind → Events → Archiv, `openSubject` | 183 | 8,3 |
| Admin → Hilfe → BQ-3002 → Verlauf, `syncRejectionsHTML` mit einem synthetischen lokalen Eintrag | 90 | 8,3 |
| Im selben Verlauf → Technische Diagnose | 50 | 8,3 |

Die [drei zusätzlichen Selektorzeilen](../../../index.html#L615-L620) nutzen die bestehende Regel samt 30 px Platz für den Pfeil. Nova hat zwei Quellengruppen und die übrigen Wege außer der separat von Atlas1-BQ vermessenen Anmeldung sowie zwei Kontrollen geprüft. 486 Zustände je Fassung, zuvor neun Auffälligkeiten an der Pfeilbox oder der Breite des Auslösers, anschließend keine. Alle 324 Nachher-Ausschnitte zeigen Abstand zwischen Text und Pfeil. Forschung nutzt in fünf von 18 Konfigurationen eine zusätzliche Zeile, Schule, Verlauf und Diagnose in jeweils einer. Im Blatt ändert der Dialog schon vorher seine Breite beim Öffnen, etwa von 272 auf 1077 px Auslöserbreite bei 1280/16. Der Pfeil folgt der rechten Zeilenkante. Die getrennte Prüfung von Anmeldung, Verlauf und Diagnose umfasst je 54 Zustände. Die native Bedienung bleibt erhalten.

## C · Kurz beantwortet / Quick answers

[Messwerte](hilfe.csv) · [Lehrkräfteweg](../../../index.html#L6258-L6261) · [E3-Referenz](vor/ref-3-teacher.png)

Eltern- und Lehrkräftehilfe per Tastatur öffnen, FAQ und Unterstützungsfrage auf- und zuklappen. Das zuvor fehlende ❓ steht jetzt vor der unveränderten Überschrift und trägt `aria-hidden="true"`. Der zugängliche Name bleibt in allen 18 Kombinationen gleich. Die 18 Aufnahmen der geschlossenen Eltern-FAQ sind bytegleich. Zehn zusätzliche Sprach- und Rollenfälle decken Eltern sowie Lehrkräfte und Admins mit Freigabe für Lernen bzw. Lernen und Schule ab. Eltern haben zwölf Fragen, der eingeschränkte Weg weiter nur `support`. Die Rollenwahl über `isTeacher` und `viewerGrant`, der Inhalt und die Zugriffsrechte sind unverändert.

## D · Sichtbarkeit bei Kindwechsel und Wiederholen

[Messprotokoll mit sichtbarem Bezugspunkt vor und nach jedem Schritt](fokus.csv) · [Info und Pisolala](raender.csv) · [Auslieferungsbericht #451](https://github.com/pahlborn/bis-school-app_src/issues/451#issuecomment-7748041507)

Sentinel prüfte eine synthetische Familie mit zwei Kindern, 34 Antworten, drei Übungstagen und Lernziel. In 36 Fällen wurden 540 Schritte gemessen. Je Kombination gibt es einen normalen Abgleich und einen absichtlich verzögerten mit BQ-3001 und Wiederholen. Weitere sechs gezielte Kontrollen verwenden ab der Kindwahl ausschließlich die Tastatur. In allen 690 vergleichbaren Schritten blieben Scrollwert, Bezugshöhe und Fokusgeometrie identisch. Nur zwei Bezugstexte zeigten eine andere Uhrzeit. Die weiteren 18 Zeilen stammen aus der Ausgangskontrolle mit Elementfoto. Die Spalten `vor` und `nach` bezeichnen die beiden App-Fassungen. Die Schritte stehen untereinander. `Bezug` ist ein sichtbarer Textausschnitt, `BezugY` seine Oberkante, `Oben` und `Unten` die Fokusgrenzen im Sichtfenster. Leere Felder stehen für fehlende Geometrie oder die reine Ausgangskontrolle mit zusätzlichem Elementfoto.

| Schritt | Beobachtung |
|---|---|
| Mia → Max → Mia von oben | `scrollY` bleibt 0. Das richtige Kind und dessen Prognose werden angezeigt. |
| Normaler Abgleich | Das zweite Vorkommen des gewählten Themas behält den Fokus. Absolute Scrolländerung 0–174 px. |
| Fehler trifft ein | In 2/18 Fällen liegt der zuvor sichtbare Themenlink vollständig unter dem Sichtfenster, bei 390 px und 24 pt in beiden Sprachen. |
| Wiederholen fokussieren | 390/16 DE mit gezielter Fokussierung 501 → 53 px. Ein zusätzliches Elementfoto der Karte im Kontrolllauf verändert den Ausgangspunkt und reproduziert 521 → 53 px. Mit reiner Tab-Navigation hier 0 → 0. |
| Enter und Arbeitsstatus | Scrolländerung durch Enter 0 px in 18/18. Der Arbeitsstatus liegt in 7/18 Fällen vollständig oberhalb des Sichtfensters. |
| Spätere Bestätigung nach aktivem Wechsel zurück zum Thema | 18/18 behalten denselben Link und Scrollwert. Der Link bewegt sich im Sichtfenster um 68,8–328,7 px nach oben. |
| Tastaturkontrolle ohne Rückfokus | Bei Fehlereingang 4/6 Themenlinks, nach Enter 3/6 Statusziele und bei Bestätigung 4/6 Menüziele vollständig außerhalb. Das nächste Tab erreicht wieder ein sichtbares Ziel. |

**Reproduktion DE 390×844 bei 24 pt.** Nach der Kindwahl viermal Tab, BQ-3001 einblenden und 1,15 s warten. Die Themenoberkante wandert von 400,9 auf 968 px bei `scrollY` 1392 → 1219. Viermal Umschalt+Tab zu Wiederholen, Enter, Antwort freigeben. Bei unverändertem `scrollY` 700 liegt das Menü anschließend bei −473,1 px. Auch bei DE 390/16 kann der Themenlink nach Tab mit `scrollY` 0 von 799,2 auf 999 px wandern. Ein erfolgreicher Abgleich und die Wiederherstellung des logischen Fokus belegen keine Sichtbarkeit.

`refreshPendingGlance`, `parentLoadingAuffrischen` und [restoreReading](../../../src/module/ansichtszustand.mjs#L31-L36) schützen die Zuordnung und Leseposition. Das Layout ändert sich währenddessen. Für diesen Konflikt gibt es in #425, #428, F-011 und SG-CR-007 keine abschließende Prioritätsregel. **Offen für Atlas0-BQ und Peter.** Keine Eingriffe in die Fokusführung, den Abgleich oder die Startarchitektur.

Die Infofläche am Abgleich ragt in 34/36 Fällen 6 px in den Innenrand, mit mindestens 9 px bis zur Karte. Bei Pisolala in EN-US 390/24 px ragt sie in 2/36 Fällen 4 px in den Zwischenraum, mit 2,1 px Abstand zum Schalter. Alle 72 Schaltflächenzentren waren per Trefferprüfung erreichbar. Kein abgeschnittener Text und kein horizontaler Seitenüberlauf. Die Textrechtecke schneiden die größere Klickfläche in 34 von 72 Messungen je Fassung (32 bei Pisolala und zwei am Abgleich). Bei Pisolala ist 28-mal nur der Textknoten „·“ betroffen und viermal auch benachbarter Text. Die Kontakte sind in `TextboxKontakt` ausgewiesen. In den zusätzlichen Tastaturfällen kommen sechs von zwölf Messungen hinzu. Der Abstand zum Schalter bleibt positiv. **Offen** bleibt, ob am Textrand versehentlich die Hilfe ausgelöst wird. Eine Überdeckung einzelner Buchstaben lässt sich allein aus den Rechtecken nicht ableiten. Vor einer Änderung die 44-px-Bedienfläche mit mehr Abstand im nächsten interaktiven Entwurf prüfen.

## E · Dokumentation und Entscheidungsvorschläge

Die drei Einstiege auf main verweisen nun auf den [Gesamtstyleguide 8](../../styleguide/README.md) mit [Historie](../../styleguide/stand-8/AENDERUNGEN.md). Die freigegebene Datei unterscheidet sich von E3 nur in Browser-Titel und Freigabezeile. Die Kontozeile der App, der Sonderfall eines ausdrücklich gleichlautenden Namens, Titel, leere Schulangaben und rollenabhängige Hilfe bleiben beim Vergleich mit Beispieldaten gesondert zu betrachten. Die historischen Tests kannten nach #452 nur Stand 7. Der Prüfer fordert nun auch die fünf neuen Dateien und beide geänderten Einstiege in den geschützten Verzeichnissen exakt wie in 7ba372e und führt die vorherigen Prüfungen weiter aus. Sechs Gegenproben in einer isolierten Kopie erkannten zusätzliche, fehlende und veränderte Dateien, einschließlich Stand 7.

### Vorschläge von Nova und LEXA für die nächste interaktive Gesamtfassung

- Atlas0-BQ kann A mit allen vier Feldzuständen, Einladung und getrennt sichtbarem Benutzernamen im Profil demonstrieren. Für die noch nicht freigegebene Variante mit einem Namen im Kopf schlägt LEXA folgende Texte vor. DE „Oben auf der Seite zeigt Big Quest Ihren Anzeigenamen. Wenn Sie das Feld leer lassen, zeigt Big Quest Ihren Benutzernamen.“ EN-US „Big Quest shows your display name at the top of the page. If you leave this field blank, Big Quest shows your user name.“ Den Hinweis zur möglichen Mehrfachverwendung von Anzeigenamen erhalten.
- D mit getrennt auslösbarem Fehler, Wiederholen und Bestätigen demonstrieren. Bei weiterhin aktivem Status das bestehende Folgeziel Menü sichtbar halten. Bei zwischenzeitlicher Navigation exakt die gewählte Themenverknüpfung erhalten. Bei verdecktem oder verlorenem Sichtbezug minimal nachführen, ohne eine spätere Benutzerbewegung aufzuheben. Ein Ersatzziel bei verschwundenem Thema separat freigeben lassen. Die vorhandenen Texte „Erneut versuchen“ / „Try again“ und „Pisolala-Geschichten“ / „Pisolala stories“ benötigen dafür keine Kürzung.

## Erneute Prüfung

`node --test tests/module/ui-010.test.mjs tests/elternbereich-f1.test.mjs tests/module/settings-guard.test.mjs tests/module/glance-guard.test.mjs` prüft die CSS-Regeln mit Zeilenumbruch, Tastatur, Rollen und die exakte Wiederherstellung der geschützten früheren Quellstände. `node werkzeug/testinstanz.mjs --ziel <lokaler Ordner>` baut die isolierte Fassung. `npm test` umfasst die Gesamtsuite. Die Tabellen und Bildschirmfotos stammen aus zusätzlichen, lokal ausgeführten Prüfabläufen. Die genauen GitHub-Läufe und der Schlussvergleich von Argus werden im [Auftrag](https://github.com/pahlborn/bis-school-app_src/issues/456) dokumentiert.
