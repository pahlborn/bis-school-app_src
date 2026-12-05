# Bildvergleich · Styleguide V4, Runde 2

**Historischer Bildstand `43c14bc` / Dokumentationsstand `f61022e`.** Die später bestätigte [H01–H04-Ergänzung](h0104.md) hat eigene aktuelle Nachweise. Frühere Hold-Beschriftungen und diese Originalbilder bleiben an ihren damaligen Stand gebunden.

**72 zugeordnete Konfigurationen · 144 Hauptpanels. Kein pauschales visuelles PASS.**

Aktuelle App-Aufnahmen: `43c14bc` (Produktcode byteidentisch zu `5e557b7`), Chromium 141.0.7390.37, synthetische lokale Daten, 390×900 mit Touch/coarse/kein Hover und 1280×900 mit Maus/Hover, jeweils hell/dunkel. Elternsprache Deutsch, HTML-/Kindersprache Englisch. Die 390-Medien sind vor **und** nach jeder Aufnahme protokolliert; dies ist Browseremulation, kein physisches Telefon-/Safari-/iPad-Ergebnis.

Quelloriginale: unveränderter Styleguide `4e4996d`, Peter02.12. Es sind die tatsächlich archivierten `#alle`- bzw. Komponentenaufnahmen, keine neuen Screenshots. Der Galerie-Seitenrahmen misst typischerweise 374/1248 px, die App hat andere Rahmen-/Querybreiten. Die native `compare(n)`-Vorlage hat dagegen eine feste 820-px-BQ-Fläche, auch bei schmalem Viewport. Daher belegt derselbe Viewport keine gleiche Komponentenbreite; die exakten Maße/Medien jedes Paars stehen im Manifest. Alte wiederverwendete Desktop-Quellen haben teilweise nur ihren ursprünglichen Auswahl-/Theme-/Breitennachweis.

**Alle 300 aktuellen App-Originale und 218 Quelloriginale** einschließlich sämtlicher langer Scrollbereiche liegen unverändert im [ZIP mit vollständiger Offlinegalerie](nachweise/originale.zip). Entpacken und `galerie.html` öffnen. [Vollständiges Manifest mit Originalhashes, Bereichs-/Querymaßen und Medien](nachweise/gallery-manifest.json) · [Build: 18 Prüfungen und 10 Outputhashes](nachweise/build-summary.json). Die unten eingebundenen Bilder sind unveränderte einzelne Rohphasen; sie behaupten keine Vollseitenaufnahme.

Die App läuft für diese Bilder in der bestehenden lokalen Testfixture: synthetische Konten/Schuldaten und Testmodule, Zugriff auf den vorhandenen Darstellungsadapter sowie ein protokollierender Ersatz für die tatsächliche externe Öffnung. Es wurde keine externe Seite geöffnet und keine echte Evaluation versendet. Quelldatei-Hash, tatsächlich ausgelieferter Fixture-Hash und Capture-Harness-Hash sind getrennt je Aufnahme gebunden; das Bild ist keine unveränderte produktive Deployment-Datei.

Die Begleittexte erklären pro Seite die tatsächliche Zuordnung und ihre Grenze. Offene Entscheidungen bleiben im [Restbacklog](restbacklog.md); die [43 Controlfamilien](controlfamilien.md) sind keine 43 Vollabnahmen.

## P01 · Übersicht

Titel/Motto und Fachkacheln sind hier sichtbar. Echte synthetische Fortschrittsdaten und beibehaltene Zusatzdetails weichen von der Demo ab; H05 bleibt.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-01-full-default-390-light](nachweise/bilder/quelle/01-full-default-light-390-part001.png) | ![p1-overview, Phase 0](nachweise/bilder/app/p1-overview-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-01-full-default-390-dark](nachweise/bilder/quelle/01-full-default-dark-390-part001.png) | ![p1-overview, Phase 0](nachweise/bilder/app/p1-overview-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-01-full-default-1280-light](nachweise/bilder/quelle/01-full-default-light-1280.png) | ![p1-overview, Phase 0](nachweise/bilder/app/p1-overview-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-01-full-default-1280-dark](nachweise/bilder/quelle/01-full-default-dark-1280.png) | ![p1-overview, Phase 0](nachweise/bilder/app/p1-overview-1280-dark-phase000.png) |

## P02 · Fach und Quest

Offene Quest mit Assessment und Übungsstand; Footer und Schulhistorie folgen in eigenen Scrollphasen. Äußere Klappkarte und Startzustand bleiben wegen H01 erhalten; keine vollständige Kompositionsfreigabe.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-02-full-default-390-light](nachweise/bilder/quelle/02-full-default-light-390-part001.png) | ![p2-quest-source-open, Phase 0](nachweise/bilder/app/p2-quest-source-open-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-02-full-default-390-dark](nachweise/bilder/quelle/02-full-default-dark-390-part001.png) | ![p2-quest-source-open, Phase 0](nachweise/bilder/app/p2-quest-source-open-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-02-full-default-1280-light](nachweise/bilder/quelle/02-full-default-light-1280-part001.png) | ![p2-quest-source-open, Phase 0](nachweise/bilder/app/p2-quest-source-open-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-02-full-default-1280-dark](nachweise/bilder/quelle/02-full-default-dark-1280-part001.png) | ![p2-quest-source-open, Phase 0](nachweise/bilder/app/p2-quest-source-open-1280-dark-phase000.png) |

## P03 · Hilfe

Drei Kapitel, echte geöffnete Standard→Quest-Zuordnung und spätere Themenkacheln sind in den Originalphasen erreichbar. Der Anchor-Kachel-Textreset bleibt S01; keine frei ergänzte App-Regel.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-03-full-default-390-light](nachweise/bilder/quelle/03-full-default-light-390-part001.png) | ![p3-more-topics, Phase 0](nachweise/bilder/app/p3-more-topics-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-03-full-default-390-dark](nachweise/bilder/quelle/03-full-default-dark-390-part001.png) | ![p3-more-topics, Phase 0](nachweise/bilder/app/p3-more-topics-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-03-full-default-1280-light](nachweise/bilder/quelle/03-full-default-light-1280.png) | ![p3-more-topics, Phase 0](nachweise/bilder/app/p3-more-topics-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-03-full-default-1280-dark](nachweise/bilder/quelle/03-full-default-dark-1280.png) | ![p3-more-topics, Phase 0](nachweise/bilder/app/p3-more-topics-1280-dark-phase000.png) |

## P04 · Automatische Aufgabensteuerung

Gezeigt werden vorhandene C/RS-Ziele und ihre belegten kompakten Zeilen. Übergeordnete Evaluation und erhaltene Aktionen kommen hinzu. Das ist keine Freigabe aller M/E-/Abschlusshistorien (H04/H05).

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-04-full-default-390-light](nachweise/bilder/quelle/04-full-default-light-390-part001.png) | ![p4-weak-goals-compact, Phase 1](nachweise/bilder/app/p4-weak-goals-compact-390-light-phase001.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-04-full-default-390-dark](nachweise/bilder/quelle/04-full-default-dark-390-part001.png) | ![p4-weak-goals-compact, Phase 1](nachweise/bilder/app/p4-weak-goals-compact-390-dark-phase001.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-04-full-default-1280-light](nachweise/bilder/quelle/04-full-default-light-1280-part001.png) | ![p4-weak-goals-compact, Phase 1](nachweise/bilder/app/p4-weak-goals-compact-1280-light-phase001.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-04-full-default-1280-dark](nachweise/bilder/quelle/04-full-default-dark-1280-part001.png) | ![p4-weak-goals-compact, Phase 1](nachweise/bilder/app/p4-weak-goals-compact-1280-dark-phase001.png) |

## P05 · Evaluationen

Tatsächliche Elternliste mit geöffneter synthetischer Evaluation und wartendem Eintrag. Andere Rollen/Freigaben sind durch eigene Verhaltenstests begrenzt geprüft; ein Elternbild ersetzt sie nicht.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-05-full-default-390-light](nachweise/bilder/quelle/05-full-default-light-390-part001.png) | ![p5-native-evaluation-open-pending, Phase 0](nachweise/bilder/app/p5-native-evaluation-open-pending-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-05-full-default-390-dark](nachweise/bilder/quelle/05-full-default-dark-390-part001.png) | ![p5-native-evaluation-open-pending, Phase 0](nachweise/bilder/app/p5-native-evaluation-open-pending-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-05-full-default-1280-light](nachweise/bilder/quelle/05-full-default-light-1280-part001.png) | ![p5-native-evaluation-open-pending, Phase 0](nachweise/bilder/app/p5-native-evaluation-open-pending-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-05-full-default-1280-dark](nachweise/bilder/quelle/05-full-default-dark-1280-part001.png) | ![p5-native-evaluation-open-pending, Phase 0](nachweise/bilder/app/p5-native-evaluation-open-pending-1280-dark-phase000.png) |

## P06 · Einstellungen

Vorhandene Gruppen für Kind und Familie; Über Big Quest ist am eigenen bestehenden Ziel. Native Kalender-/Gerätefolgen bleiben H06/H07.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-06-full-default-390-light](nachweise/bilder/quelle/06-full-default-light-390-part001.png) | ![p6-settings, Phase 0](nachweise/bilder/app/p6-settings-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-06-full-default-390-dark](nachweise/bilder/quelle/06-full-default-dark-390-part001.png) | ![p6-settings, Phase 0](nachweise/bilder/app/p6-settings-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-06-full-default-1280-light](nachweise/bilder/quelle/06-full-default-light-1280.png) | ![p6-settings, Phase 0](nachweise/bilder/app/p6-settings-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle Bild 1248px; Rahmen nicht protokolliert | ![SG-06-full-default-1280-dark](nachweise/bilder/quelle/06-full-default-dark-1280.png) | ![p6-settings, Phase 0](nachweise/bilder/app/p6-settings-1280-dark-phase000.png) |

## P07 · Familie

Eine tatsächlich vorhandene synthetische Familie mit einem Kind; die Quelle zeigt andere Beispielschritte. Ausstehende Einladung als Zusatzbild; kein vollständiger Mehrpersonenablauf.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-07-full-default-390-light](nachweise/bilder/quelle/07-full-default-light-390-part001.png) | ![p7-family, Phase 0](nachweise/bilder/app/p7-family-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-07-full-default-390-dark](nachweise/bilder/quelle/07-full-default-dark-390-part001.png) | ![p7-family, Phase 0](nachweise/bilder/app/p7-family-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-07-full-default-1280-light](nachweise/bilder/quelle/07-full-default-light-1280-part001.png) | ![p7-family, Phase 0](nachweise/bilder/app/p7-family-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-07-full-default-1280-dark](nachweise/bilder/quelle/07-full-default-dark-1280-part001.png) | ![p7-family, Phase 0](nachweise/bilder/app/p7-family-1280-dark-phase000.png) |

## P08 · Profil und Schule

Geöffnetes bestehendes Profilformular mit Tag/Monat und vorhandenen Auswahlmöglichkeiten. Ungezeigte Picker-/Schulfolgen sind nicht abgenommen (H08).

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-08-full-default-390-light](nachweise/bilder/quelle/08-full-default-light-390-part001.png) | ![p8-profile-open, Phase 0](nachweise/bilder/app/p8-profile-open-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-08-full-default-390-dark](nachweise/bilder/quelle/08-full-default-dark-390-part001.png) | ![p8-profile-open, Phase 0](nachweise/bilder/app/p8-profile-open-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-08-full-default-1280-light](nachweise/bilder/quelle/08-full-default-light-1280-part001.png) | ![p8-profile-open, Phase 0](nachweise/bilder/app/p8-profile-open-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-08-full-default-1280-dark](nachweise/bilder/quelle/08-full-default-dark-1280-part001.png) | ![p8-profile-open, Phase 0](nachweise/bilder/app/p8-profile-open-1280-dark-phase000.png) |

## P09 · Evaluation übernehmen

Echter Schritt „Vor dem Senden prüfen“ mit lokal bereinigtem Text und sichtbarer Einwilligung/Abbrechen. Kein realer Versand an Claude; andere Editor-/Fassungszustände bleiben H10.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-09-full-default-390-light](nachweise/bilder/quelle/09-full-default-light-390-part001.png) | ![p9-review-adjacent-cancel, Phase 0](nachweise/bilder/app/p9-review-adjacent-cancel-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-09-full-default-390-dark](nachweise/bilder/quelle/09-full-default-dark-390-part001.png) | ![p9-review-adjacent-cancel, Phase 0](nachweise/bilder/app/p9-review-adjacent-cancel-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-09-full-default-1280-light](nachweise/bilder/quelle/09-full-default-light-1280-part001.png) | ![p9-review-adjacent-cancel, Phase 0](nachweise/bilder/app/p9-review-adjacent-cancel-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-09-full-default-1280-dark](nachweise/bilder/quelle/09-full-default-dark-1280-part001.png) | ![p9-review-adjacent-cancel, Phase 0](nachweise/bilder/app/p9-review-adjacent-cancel-1280-dark-phase000.png) |

## P10 · Zugriff und Freigaben

Reales Formular und rollenunabhängiger bestehender Erklärungstext; leere Person und gesperrte Aktion bleiben wirksam. Die Zusammenstellung aus Übersicht/Formular ist H09, kein neues Rollenversprechen.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-10-full-default-390-light](nachweise/bilder/quelle/10-full-default-light-390-part001.png) | ![p10-grants-disabled-check, Phase 0](nachweise/bilder/app/p10-grants-disabled-check-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-10-full-default-390-dark](nachweise/bilder/quelle/10-full-default-dark-390-part001.png) | ![p10-grants-disabled-check, Phase 0](nachweise/bilder/app/p10-grants-disabled-check-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-10-full-default-1280-light](nachweise/bilder/quelle/10-full-default-light-1280-part001.png) | ![p10-grants-disabled-check, Phase 0](nachweise/bilder/app/p10-grants-disabled-check-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-10-full-default-1280-dark](nachweise/bilder/quelle/10-full-default-dark-1280-part001.png) | ![p10-grants-disabled-check, Phase 0](nachweise/bilder/app/p10-grants-disabled-check-1280-dark-phase000.png) |

## P11 · Sicherung und Daten

Absichtlich ungültige synthetische Datei mit sichtbarem BQ-5001. Das ist weder eine echte ältere Sicherung noch eine Abnahme aller Export-/Löschdialoge (Q04/H11).

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-11-full-default-390-light](nachweise/bilder/quelle/11-full-default-light-390-part001.png) | ![p11-invalid-restore, Phase 0](nachweise/bilder/app/p11-invalid-restore-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-11-full-default-390-dark](nachweise/bilder/quelle/11-full-default-dark-390-part001.png) | ![p11-invalid-restore, Phase 0](nachweise/bilder/app/p11-invalid-restore-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-11-full-default-1280-light](nachweise/bilder/quelle/11-full-default-light-1280-part001.png) | ![p11-invalid-restore, Phase 0](nachweise/bilder/app/p11-invalid-restore-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-11-full-default-1280-dark](nachweise/bilder/quelle/11-full-default-dark-1280-part001.png) | ![p11-invalid-restore, Phase 0](nachweise/bilder/app/p11-invalid-restore-1280-dark-phase000.png) |

## P12 · Vorhandenes Abzeichen

Nur der bestehende Abzeichen-Chip mit ×2 in der Kinderstartseite ist das aktuelle Gegenstück. Die vollständige Demo „My Badges“ wurde nicht erfunden; Seitenkomposition bleibt H12.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 196px; Quelle 374px | ![SG-12-full-default-390-light](nachweise/bilder/quelle/12-full-default-light-390-part001.png) | ![p12-existing-badges, Phase 0](nachweise/bilder/app/p12-existing-badges-390-light-phase000.png) |
| 390-dark; App-Rahmen 196px; Quelle 374px | ![SG-12-full-default-390-dark](nachweise/bilder/quelle/12-full-default-dark-390-part001.png) | ![p12-existing-badges, Phase 0](nachweise/bilder/app/p12-existing-badges-390-dark-phase000.png) |
| 1280-light; App-Rahmen 658px; Quelle 1248px | ![SG-12-full-default-1280-light](nachweise/bilder/quelle/12-full-default-light-1280-part001.png) | ![p12-existing-badges, Phase 0](nachweise/bilder/app/p12-existing-badges-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 658px; Quelle 1248px | ![SG-12-full-default-1280-dark](nachweise/bilder/quelle/12-full-default-dark-1280-part001.png) | ![p12-existing-badges, Phase 0](nachweise/bilder/app/p12-existing-badges-1280-dark-phase000.png) |

## P13 · Kinderstart / Practise Today

Vorhandene einzelne Practise-Today-Kachel mit Sternsymbol, echte Fächer und saisonaler Bestand. Kein neuer Namenszweig, keine neue Belohnungs-/Lernregel.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-13-full-default-390-light](nachweise/bilder/quelle/13-full-default-light-390-part001.png) | ![p13-child-practice, Phase 0](nachweise/bilder/app/p13-child-practice-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-13-full-default-390-dark](nachweise/bilder/quelle/13-full-default-dark-390-part001.png) | ![p13-child-practice, Phase 0](nachweise/bilder/app/p13-child-practice-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-13-full-default-1280-light](nachweise/bilder/quelle/13-full-default-light-1280-part001.png) | ![p13-child-practice, Phase 0](nachweise/bilder/app/p13-child-practice-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-13-full-default-1280-dark](nachweise/bilder/quelle/13-full-default-dark-1280-part001.png) | ![p13-child-practice, Phase 0](nachweise/bilder/app/p13-child-practice-1280-dark-phase000.png) |

## P14 · Manuell / pausierte Learning goals

Quelle SG-14-manual-primary und echter manueller Zustand mit pausierten Zielen. Beibehaltene Herkunft/Datum/Aktionen und Fach→Gruppe→Quest-Hierarchie sind nicht identisch zur flachen Demo (H02/H03).

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 308px | ![SG-14-manual-primary-390-light](nachweise/bilder/quelle/14-manual-primary-light-390-part001.png) | ![p14-manual-paused, Phase 1](nachweise/bilder/app/p14-manual-paused-390-light-phase001.png) |
| 390-dark; App-Rahmen 354px; Quelle 308px | ![SG-14-manual-primary-390-dark](nachweise/bilder/quelle/14-manual-primary-dark-390-part001.png) | ![p14-manual-paused, Phase 1](nachweise/bilder/app/p14-manual-paused-390-dark-phase001.png) |
| 1280-light; App-Rahmen 824px; Quelle 1174px | ![SG-14-manual-primary-1280-light](nachweise/bilder/quelle/14-manual-primary-light-1280-part001.png) | ![p14-manual-paused, Phase 0](nachweise/bilder/app/p14-manual-paused-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1174px | ![SG-14-manual-primary-1280-dark](nachweise/bilder/quelle/14-manual-primary-dark-1280-part001.png) | ![p14-manual-paused, Phase 0](nachweise/bilder/app/p14-manual-paused-1280-dark-phase000.png) |

## P15 · Kinderfach / Coming up

Echte offene Quests und darunter gesperrte Schul-Themen. Zusätzliche Originale zeigen reale Bestätigung und angefragten Zustand; unterschiedliche Fortschritts-/Sterndaten bleiben erhalten.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-15-full-default-390-light](nachweise/bilder/quelle/15-full-default-light-390-part001.png) | ![p15-coming-up, Phase 0](nachweise/bilder/app/p15-coming-up-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-15-full-default-390-dark](nachweise/bilder/quelle/15-full-default-dark-390-part001.png) | ![p15-coming-up, Phase 0](nachweise/bilder/app/p15-coming-up-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-15-full-default-1280-light](nachweise/bilder/quelle/15-full-default-light-1280-part001.png) | ![p15-coming-up, Phase 0](nachweise/bilder/app/p15-coming-up-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-15-full-default-1280-dark](nachweise/bilder/quelle/15-full-default-dark-1280-part001.png) | ![p15-coming-up, Phase 0](nachweise/bilder/app/p15-coming-up-1280-dark-phase000.png) |

## P16 · Über Big Quest

Tatsächliche eigene About-Seite mit unverändertem Zurück-Button, Leitgedanken, Version 0.165.2 und bestehenden Zielen. Quellendemo 0.160.0 und aktuelle Bauzeit sind absichtlich verschiedene Daten.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 374px | ![SG-16-full-default-390-light](nachweise/bilder/quelle/16-full-default-light-390-part001.png) | ![p16-about, Phase 0](nachweise/bilder/app/p16-about-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 374px | ![SG-16-full-default-390-dark](nachweise/bilder/quelle/16-full-default-dark-390-part001.png) | ![p16-about, Phase 0](nachweise/bilder/app/p16-about-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 1248px | ![SG-16-full-default-1280-light](nachweise/bilder/quelle/16-full-default-light-1280-part001.png) | ![p16-about, Phase 0](nachweise/bilder/app/p16-about-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 1248px | ![SG-16-full-default-1280-dark](nachweise/bilder/quelle/16-full-default-dark-1280-part001.png) | ![p16-about, Phase 0](nachweise/bilder/app/p16-about-1280-dark-phase000.png) |

## MENU · Elternmenü mit Fokus

Fokussiertes Menü mit genau den vier vorgegebenen Link-Verbrauchern; Sprache/Abmelden/Menü bleiben Buttons. Katalog-Komponentenbreite und App-Kopf sind verschieden; Rezeptvergleich, keine Geometriegleichheit.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 338px | ![SG-0K-component-11-390-light](nachweise/bilder/quelle/0K-component-11-light-390-part001.png) | ![menu-open, Phase 0](nachweise/bilder/app/menu-open-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 338px | ![SG-0K-component-11-390-dark](nachweise/bilder/quelle/0K-component-11-dark-390-part001.png) | ![menu-open, Phase 0](nachweise/bilder/app/menu-open-390-dark-phase000.png) |
| 1280-light; App-Rahmen 824px; Quelle 294px | ![SG-0K-component-11-1280-light](nachweise/bilder/quelle/0K-component-11-light-1280-part001.png) | ![menu-open, Phase 0](nachweise/bilder/app/menu-open-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 824px; Quelle 294px | ![SG-0K-component-11-1280-dark](nachweise/bilder/quelle/0K-component-11-dark-1280-part001.png) | ![menu-open, Phase 0](nachweise/bilder/app/menu-open-1280-dark-phase000.png) |

## EXIT · Externe Quellen-Rückfrage

Tatsächlich geöffnete Quellen-Rückfrage in Über Big Quest. Die Quelle SG-03-exit-mail-open zeigt dieselbe Rückfragefamilie für E-Mail; Wortlaut, Auslöser und Ziel unterscheiden sich bewusst. Dies ist nicht die Modus-Rückfrage.

| Konfiguration | Quelloriginal | Aktuelle App · ausgewählte Rohphase |
| --- | --- | --- |
| 390-light; App-Rahmen 354px; Quelle 308px | ![SG-03-exit-mail-open-390-light](nachweise/bilder/quelle/03-exit-mail-open-light-390-part001.png) | ![external-exit-open, Phase 0](nachweise/bilder/app/external-exit-open-390-light-phase000.png) |
| 390-dark; App-Rahmen 354px; Quelle 308px | ![SG-03-exit-mail-open-390-dark](nachweise/bilder/quelle/03-exit-mail-open-dark-390-part001.png) | ![external-exit-open, Phase 0](nachweise/bilder/app/external-exit-open-390-dark-phase000.png) |
| 1280-light; App-Rahmen 550px; Quelle 1174px | ![SG-03-exit-mail-open-1280-light](nachweise/bilder/quelle/03-exit-mail-open-light-1280-part001.png) | ![external-exit-open, Phase 0](nachweise/bilder/app/external-exit-open-1280-light-phase000.png) |
| 1280-dark; App-Rahmen 550px; Quelle 1174px | ![SG-03-exit-mail-open-1280-dark](nachweise/bilder/quelle/03-exit-mail-open-dark-1280-part001.png) | ![external-exit-open, Phase 0](nachweise/bilder/app/external-exit-open-1280-dark-phase000.png) |

## Zusätzliche echte Zustände und untere Bereiche

Alle übrigen Phasen bleiben im ZIP; die Auswahl hier ergänzt die Hauptpaare. Die Modus-Rückfrage gehört zu P14 und wird ausdrücklich von der externen Quellen-Rückfrage getrennt. Fokus nach Neuaufbau ist ein Momentbild; die tatsächliche Keine-Außenwirkung-/Weiter-einmal-Prüfung steht in den Verhaltenstests.

### Quest-Footer

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p2-quest-source-open-390-light-phase001.png](nachweise/bilder/app/p2-quest-source-open-390-light-phase001.png) | ![390-dark, p2-quest-source-open-390-dark-phase001.png](nachweise/bilder/app/p2-quest-source-open-390-dark-phase001.png) | ![1280-light, p2-quest-source-open-1280-light-phase001.png](nachweise/bilder/app/p2-quest-source-open-1280-light-phase001.png) | ![1280-dark, p2-quest-source-open-1280-dark-phase001.png](nachweise/bilder/app/p2-quest-source-open-1280-dark-phase001.png) |

### Beibehaltene Schulhistorie

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p2-quest-source-open-390-light-phase005.png](nachweise/bilder/app/p2-quest-source-open-390-light-phase005.png) | ![390-dark, p2-quest-source-open-390-dark-phase005.png](nachweise/bilder/app/p2-quest-source-open-390-dark-phase005.png) | ![1280-light, p2-quest-source-open-1280-light-phase003.png](nachweise/bilder/app/p2-quest-source-open-1280-light-phase003.png) | ![1280-dark, p2-quest-source-open-1280-dark-phase003.png](nachweise/bilder/app/p2-quest-source-open-1280-dark-phase003.png) |

### Echte Standard→Quest-Zuordnung

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p3-mapping-open-390-light-phase002.png](nachweise/bilder/app/p3-mapping-open-390-light-phase002.png) | ![390-dark, p3-mapping-open-390-dark-phase002.png](nachweise/bilder/app/p3-mapping-open-390-dark-phase002.png) | ![1280-light, p3-mapping-open-1280-light-phase001.png](nachweise/bilder/app/p3-mapping-open-1280-light-phase001.png) | ![1280-dark, p3-mapping-open-1280-dark-phase001.png](nachweise/bilder/app/p3-mapping-open-1280-dark-phase001.png) |

### Themenkacheln / offener Anchor-Rezeptpunkt

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p3-more-topics-390-light-phase005.png](nachweise/bilder/app/p3-more-topics-390-light-phase005.png) | ![390-dark, p3-more-topics-390-dark-phase005.png](nachweise/bilder/app/p3-more-topics-390-dark-phase005.png) | ![1280-light, p3-more-topics-1280-light-phase003.png](nachweise/bilder/app/p3-more-topics-1280-light-phase003.png) | ![1280-dark, p3-more-topics-1280-dark-phase003.png](nachweise/bilder/app/p3-more-topics-1280-dark-phase003.png) |

### Beibehaltene manuelle Hierarchie

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p14-manual-selection-open-390-light-phase002.png](nachweise/bilder/app/p14-manual-selection-open-390-light-phase002.png) | ![390-dark, p14-manual-selection-open-390-dark-phase002.png](nachweise/bilder/app/p14-manual-selection-open-390-dark-phase002.png) | ![1280-light, p14-manual-selection-open-1280-light-phase001.png](nachweise/bilder/app/p14-manual-selection-open-1280-light-phase001.png) | ![1280-dark, p14-manual-selection-open-1280-dark-phase001.png](nachweise/bilder/app/p14-manual-selection-open-1280-dark-phase001.png) |

### Echte Schul-Themen-Bestätigung

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p15-confirmation-390-light-phase000.png](nachweise/bilder/app/p15-confirmation-390-light-phase000.png) | ![390-dark, p15-confirmation-390-dark-phase000.png](nachweise/bilder/app/p15-confirmation-390-dark-phase000.png) | ![1280-light, p15-confirmation-1280-light-phase000.png](nachweise/bilder/app/p15-confirmation-1280-light-phase000.png) | ![1280-dark, p15-confirmation-1280-dark-phase000.png](nachweise/bilder/app/p15-confirmation-1280-dark-phase000.png) |

### Schul-Thema angefragt

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p15-requested-390-light-phase002.png](nachweise/bilder/app/p15-requested-390-light-phase002.png) | ![390-dark, p15-requested-390-dark-phase002.png](nachweise/bilder/app/p15-requested-390-dark-phase002.png) | ![1280-light, p15-requested-1280-light-phase001.png](nachweise/bilder/app/p15-requested-1280-light-phase001.png) | ![1280-dark, p15-requested-1280-dark-phase001.png](nachweise/bilder/app/p15-requested-1280-dark-phase001.png) |

### Über Big Quest: unterer Bereich

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p16-about-390-light-phase001.png](nachweise/bilder/app/p16-about-390-light-phase001.png) | ![390-dark, p16-about-390-dark-phase001.png](nachweise/bilder/app/p16-about-390-dark-phase001.png) | ![1280-light, p16-about-1280-light-phase000.png](nachweise/bilder/app/p16-about-1280-light-phase000.png) | ![1280-dark, p16-about-1280-dark-phase000.png](nachweise/bilder/app/p16-about-1280-dark-phase000.png) |

### Ausstehende synthetische Einladung

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p7-pending-invitation-390-light-phase000.png](nachweise/bilder/app/p7-pending-invitation-390-light-phase000.png) | ![390-dark, p7-pending-invitation-390-dark-phase000.png](nachweise/bilder/app/p7-pending-invitation-390-dark-phase000.png) | ![1280-light, p7-pending-invitation-1280-light-phase000.png](nachweise/bilder/app/p7-pending-invitation-1280-light-phase000.png) | ![1280-dark, p7-pending-invitation-1280-dark-phase000.png](nachweise/bilder/app/p7-pending-invitation-1280-dark-phase000.png) |

### Beibehaltene Übersichtdetails

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p1-retained-facts-open-390-light-phase003.png](nachweise/bilder/app/p1-retained-facts-open-390-light-phase003.png) | ![390-dark, p1-retained-facts-open-390-dark-phase003.png](nachweise/bilder/app/p1-retained-facts-open-390-dark-phase003.png) | ![1280-light, p1-retained-facts-open-1280-light-phase002.png](nachweise/bilder/app/p1-retained-facts-open-1280-light-phase002.png) | ![1280-dark, p1-retained-facts-open-1280-dark-phase002.png](nachweise/bilder/app/p1-retained-facts-open-1280-dark-phase002.png) |

### Aktueller Auslöser nach Neuaufbau

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, external-exit-focus-after-redraw-390-light-phase001.png](nachweise/bilder/app/external-exit-focus-after-redraw-390-light-phase001.png) | ![390-dark, external-exit-focus-after-redraw-390-dark-phase001.png](nachweise/bilder/app/external-exit-focus-after-redraw-390-dark-phase001.png) | ![1280-light, external-exit-focus-after-redraw-1280-light-phase001.png](nachweise/bilder/app/external-exit-focus-after-redraw-1280-light-phase001.png) | ![1280-dark, external-exit-focus-after-redraw-1280-dark-phase001.png](nachweise/bilder/app/external-exit-focus-after-redraw-1280-dark-phase001.png) |

### Eigenständige Modus-Rückfrage, keine externe Rückfrage

| 390 hell | 390 dunkel | 1280 hell | 1280 dunkel |
| --- | --- | --- |
| ![390-light, p14-return-confirm-390-light-phase001.png](nachweise/bilder/app/p14-return-confirm-390-light-phase001.png) | ![390-dark, p14-return-confirm-390-dark-phase001.png](nachweise/bilder/app/p14-return-confirm-390-dark-phase001.png) | ![1280-light, p14-return-confirm-1280-light-phase000.png](nachweise/bilder/app/p14-return-confirm-1280-light-phase000.png) | ![1280-dark, p14-return-confirm-1280-dark-phase000.png](nachweise/bilder/app/p14-return-confirm-1280-dark-phase000.png) |

## Tatsächliche Sichtung und Grenzen

Codex hat bei dieser Zusammenstellung 390-hell-Originale der 16 Seiten sowie Menü/externe Rückfrage und ausgewählte weitere Phasen persönlich angesehen; zusätzlich unter anderem dunkle 1280-Originale der automatischen/manuellen Steuerung und Coming up sowie sechs Quelloriginale. Root prüfte getrennt die 300 Hashes und alle 72 Pflichtzuordnungen und sichtete sechs priorisierte Originale. Diese Stichproben sind kein persönliches Ansehen aller 300 Bilder und kein Vollseiten-PASS. Die Metadaten führen deshalb `visualPassCount: 0`.

Der erste schmale Capture-Versuch scheiterte an einer isolierten Referenzfixture: ohne Viewport-Metadatum galt dort nicht derselbe schmale Kontext, sodass 18 statt der kanonischen schmalen 14 px verglichen wurden. Nur die Capture-Referenz erhielt den passenden Viewport-Kontext; die tatsächlich geltende Regel bleibt `min(var(--bq-pad),14px)` bei engem Querycontainer. Die 1280-Originale und bereits fertigen 390-Originale blieben erhalten; nur fehlende 390-Zustände wurden ergänzt. Keine App-, CSS- oder Erwartungsänderung.

Alle Kopien und ZIP-Mitglieder sind mit SHA256 gegen ihre Rohoriginale geprüft; keine Bearbeitung, Montage oder nachträgliche Umfärbung. Die vollständige reguläre CI bleibt bis zum tatsächlichen Repository-Lauf offen.
