# Lieferung 2B · Vergleich, Textlink-Korrektur und Nachweise

Basis: `79d2cd5b3ec4cc99ba0fd2bc6118c030d03015bf` (main nach PR #366), Klickdummy „Elternbereich Entwurf“, Version 197; Link bei Peter. Nur sichtbare Beispieldaten/Platzhalter. Alle 15 Seiten sind jetzt erreichbar; keine App-Änderung oder Veröffentlichung.

## Bildmatrix

Klickdummy/BQ werden ohne Skalierung jeweils mit 820 CSS-px dargestellt (Desktop 1720 × 900). Auswahl Peter: 1280 × 900 im 820px-BQ-Einzelvergleich; 390 × 900 responsive BQ-Seite. Hell/Dunkel für Auswahl Peter aus tatsächlichem emuliertem Geräte-Farbmodus.

| Seite | Original-Soll | Beide (820px je Seite) | Peter 390 hell | Peter 390 dunkel | Peter 1280 hell | Peter 1280 dunkel |
|---|---|---|---|---|---|---|
| 12 | [Soll](bilder/soll-12-voll.jpg) | [Vergleich](lieferung2-b-bilder/seite-12-dummy-beide-1720.jpg) | [Bild](lieferung2-b-bilder/seite-12-peter-390-light.jpg) | [Bild](lieferung2-b-bilder/seite-12-peter-390-dark.jpg) | [Bild](lieferung2-b-bilder/seite-12-peter-1280-light.jpg) | [Bild](lieferung2-b-bilder/seite-12-peter-1280-dark.jpg) |
| 13 | [Soll](bilder/soll-13-voll.jpg) | [Vergleich](lieferung2-b-bilder/seite-13-dummy-beide-1720.jpg) | [Bild](lieferung2-b-bilder/seite-13-peter-390-light.jpg) | [Bild](lieferung2-b-bilder/seite-13-peter-390-dark.jpg) | [Bild](lieferung2-b-bilder/seite-13-peter-1280-light.jpg) | [Bild](lieferung2-b-bilder/seite-13-peter-1280-dark.jpg) |
| 15 | [Soll](bilder/soll-15-voll.jpg) | [Vergleich](lieferung2-b-bilder/seite-15-dummy-beide-1720.jpg) | [Bild](lieferung2-b-bilder/seite-15-peter-390-light.jpg) | [Bild](lieferung2-b-bilder/seite-15-peter-390-dark.jpg) | [Bild](lieferung2-b-bilder/seite-15-peter-1280-light.jpg) | [Bild](lieferung2-b-bilder/seite-15-peter-1280-dark.jpg) |

## Fließtextlink-Korrektur, alle Seiten (Backlog PR #367)

Der gemeinsame Helper `inlineLink` und die Klasse `.bq-inline-link` sind ausschließlich für echte Prosa-/Textkontexte vorgesehen (WCAG 2.2, 2.5.8, Inline-Ausnahme). Normales Inline-Layout, geerbte Schrift und Zeilenhöhe, keine Paddings/44px Mindestgröße, sichtbare Unterstreichung und Tastaturfokus. Freistehende Links, Schalter und Knöpfe bleiben ≥44×44; Kontrastprüfung gilt weiterhin auch für Prosalinks. Die beiden Arten sind im Katalog getrennt demonstriert.

- S. 1: „Das gelingt“, „Daran arbeiten wir“ sind normale Absätze und der Komma-/Klammeranschluss bleibt natürlich; „Weitere: Me as a Learner · Events“ entspricht der zusammenhängenden Vorlagenzeile.
- S. 5: sämtliche Wirkungslinks sowie „In der Hilfe“ in der Fragezeile.
- S. 6: „Mehr“ im aufgeklappten Backup-Absatz, „Nach neuer Version suchen“ in der Versionszeile. Vier eigenständige Rechtslinks bleiben 44px.
- S. 9: „Datenschutzerklärung.“ als Inline-Link, Punkt direkt im Text anschließend. Nicht extern angebundene Links sind reine lokale Beispiele.
- Alle anderen Seiten untersucht; eigenständige Textaktionen, Handbuchlinks und Navigation bleiben unverändert.

| Seite | 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
|---|---|---|---|---|
| 1 | [Bild](lieferung2-b-bilder/textlinks-1-390-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-1-390-dark.jpg) | [Bild](lieferung2-b-bilder/textlinks-1-1280-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-1-1280-dark.jpg) |
| 5 | [Bild](lieferung2-b-bilder/textlinks-5-390-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-5-390-dark.jpg) | [Bild](lieferung2-b-bilder/textlinks-5-1280-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-5-1280-dark.jpg) |
| 6 | [Bild](lieferung2-b-bilder/textlinks-6-390-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-6-390-dark.jpg) | [Bild](lieferung2-b-bilder/textlinks-6-1280-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-6-1280-dark.jpg) |
| 9 | [Bild](lieferung2-b-bilder/textlinks-9-390-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-9-390-dark.jpg) | [Bild](lieferung2-b-bilder/textlinks-9-1280-light.jpg) | [Bild](lieferung2-b-bilder/textlinks-9-1280-dark.jpg) |

S. 6 wird für die Belege zusätzlich mit geöffnetem Sicherungsabschnitt aufgenommen, um den Inline-Link sichtbar zu zeigen. Historische Bildmatrix 1/2A bleibt als historischer Prüfstand erhalten.

## Erfassung der Referenzen und verbleibende Abweichungen

Die Vollseiten wurden in Play/Fill bei 820px Originalbreite erfasst und mit überlappenden Screenshot-Kacheln anhand der Scrollpositionen zusammengesetzt. S. 12 misst 820 × 1033px (Vorlage 1100px), S. 13 820 × 633px (Vorlage 700px). Der Anmelde-Toast verdeckt die untersten 67px leeren Seitenhintergrund; dieser Rand ist nicht im Bild, sichtbare Inhalte sind vollständig.

- **S. 12 My badges:** drei nummerierte Musterabschnitte, fünf erreichte Abzeichen in derselben Reihenfolge und mit denselben Anzahlen/Stufenfarben; drei vollständige Detailkarten einschließlich der Fortschrittsbalken (3/5 und 7/15) und Texte; zwei neue Abzeichen-/Stufen-Meldungen. Die frei stehenden Titel und der warme Seitenhintergrund entsprechen der Kindervorlage (neuer wiederverwendbarer Token; Dunkelmodus verwendet den bestehenden BQ-Hintergrund). Abweichungen: klickbare Abzeichen-Chips ≥44px sind höher als Soll, statische Abzeichen bleiben kompakt; Level-Farbtexte sind dunkler als die blassen Vorlagefarben für ≥4,5:1, dunkle Farbvarianten aus BQ-Tokens abgeleitet; BQ-Karten-/Spacing-Tokens und reflowende Raster statt fester Dreispalten bei schmalen Ansichten. Freie vertikale Restfläche des Artboards wird nicht künstlich nachgebildet. Das Antippen eines Abzeichens markiert es lokal, hebt eines der drei in der Vorlage vorhandenen Detailmuster hervor. Für Amazing Attitude und Mission Finisher stehen in der Vorlage keine Detailbeschreibungen; deshalb keine erfundenen Details, lediglich Auswahlzustand. Keine echte Verleihung oder App-Daten.
- **S. 13 Practice your skills:** beide Kacheln mit/ohne Namen einschließlich Punkt-Überschriften, Ziel- und Play-Symbole, exakt belegtem Titel und Untertitel. Die Vorlage hat bewusst eine kräftigere, farbige Kachelschattierung als ein gewöhnlicher Elternknopf; diese Darstellung ist im Klickdummy-Preset Bestandteil der Kachel, die Peter-Auswahl wendet ihren dezenten Knopfschatten an. Dunkle Farbvariante verwendet die kontrastfähigen Akzent-/On-Akzent-Tokens; responsive Umbrüche im Namen/Kacheltext statt fester Breiten, keine künstliche Füllhöhe. Die Kacheln sind echte Demo-Buttons (Normal, Tastaturfokus, gedrückt und deaktiviert im Katalog), starten aber keine Übung oder Datenverarbeitung, da der Klickdummy diese Seite als Kachelmuster zeigt.
- Alle sichtbaren Modelltexte, Zahlen und Namen sind Platzhalter der Vorlage, keine echten Daten.

- S. 15 Maths / Ausblick: alle fünf offenen Questkarten (Best/New!), fünf gesperrte Quests (Time Passes bereits Asked), alle Titel/Untertexte, Abschnittsmarker und Rückmeldung in der Vorlage-Reihenfolge. Farben der Karten-Quadrate und Kanten aus Soll-JPEG angenähert; warmer Kinder-Hintergrund hell, gemeinsame BQ-Tokens dunkel. Die Report-Knöpfe sind statt der ca. 34px der Vorlage mindestens 44×44px, bei schmaler Breite auf eigener Zeile. „We did this at school!“ setzt lokal ✓ Asked und aktualisiert die Rückmeldung, OK schließt sie; keine tatsächliche Meldung/Übertragung. Offene Quests der Vorlage sind statische Beispielkarten, kein Lernstart erfunden.
- S. 15 Soll-Bild: 820×1300px, aus überlappenden Fill-Screenshots zusammengefügt. Der Anmeldetoast in den untersten 66px verdeckt einen Teil der leeren Ecke des Bestätigungsrahmens und Hintergrunds; nur die Toastregion ist neutral in der Hintergrundfarbe abgedeckt. Alle Inhalte einschließlich vollständigem OK-Knopf erhalten. Keine realen Daten oder privaten Links.

Der unabhängige Soll-Abgleich ergab: S. 13 die zweite Kachel geringfügig tiefer durch gemeinsame Abstände; dekorative Icon-Fläche minimal dunkler für ≥4,5:1 in der Messung (Alpha .10 statt .17). S. 15 größere Meldetasten und Rückmeldekarte ohne starken Schatten im Klickdummy-Preset. Die offenen Quests sind auch in der Vorlage als statische Texte/Karten (keine Buttons/Links im beobachteten AX-Baum) dargestellt. Die übrigen sichtbaren Schilder, Werte, Karten und Texte in allen drei Seiten sind vorhanden.

**Unterschiedliche Soll-Fassungen:** S. 12 Abzeichen-Chips Bronze/Silber/Gold und Fortschrittsbalken unterscheiden sich optisch von den Übungsstands-/Evaluationsschildern S. 1/2/5/9; S. 13 die farbige Übungskachel unterscheidet sich vom gewöhnlichen Hauptknopf; S. 15 die Kinder-Questkarten mit farbiger Kante unterscheiden sich von den Eltern-Questkarten/Sperrzeilen in S. 2/4. Alle Vorlagenfassungen bleiben erhalten; keine Festlegung über die spätere App-Umsetzung.

## Prüfprotokoll

- Atlas: 24 neue Renderkontexte, 96 Bedienelement-Vorkommen, 31 Bildbelege (15 Kinderseiten + 16 Textlink-Korrekturen), 20 zusätzliche Prosa-Kontexte (56 Inline-Link-Vorkommen), Interaktionsprüfung. Regressionsprüfungen Lieferung 1: 64 Kontexte/8574 Control-Vorkommen; Lieferung 2A: 80 Kontexte/1724, jeweils PASS.
- Argus: unabhängige visuelle Soll-Prüfung aller drei neuen Seiten PASS_WITH_NOTES, Inline-Review PASS.
- Sentinel: 104/104 unabhängige Prüfungen, 9348 reguläre Control-Vorkommen ≥44×44, 360 echte Prosaanker mit Inline-Ausnahme; Mindesttextkontrast 4,656:1. Tastaturwahl, Meldung/OK, Fokus-Rückkehr, alle 15 Seiten, kein Root-Overflow, keine HTTP-/JS-Fehler.
- Kein physischer iPad-/Safari-Test. Kein Deployment.
