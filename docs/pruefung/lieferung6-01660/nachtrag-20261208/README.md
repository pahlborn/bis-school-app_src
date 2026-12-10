# Lieferung 6 · Nachtrag vom 08.12.2026

**A–D technisch umgesetzt und begrenzt geprüft; C2 durch die freigegebene zentrale Korrektur und tatsächliche Messungen geschlossen. E1 bleibt ausdrücklich offen:** Peters tatsächlich gespeicherter Zeitpunkt und Grund zu F-007 liegen weiterhin nicht vor. Kein vollständiges AA-Urteil, keine eigene Abnahme und keine Veröffentlichung. Die vollständige Standard-CI auf dem abschließenden PR-Head folgt in der Integration.

Die Version bleibt **0.166.0-beta**: derselbe unveröffentlichte Entwurf in PR 396. `package.json` ist die Versionsquelle; `RELEASE_NOTES.current` beschreibt die nächste Veröffentlichung. Die englischen und deutschen Hinweise wurden ergänzt. Der [ursprüngliche Bericht](../README.md), seine Aufnahmebindung, alle damaligen Originale und die [erste rote CI samt genauer Korrektur](../ci-korrektur-02.md) bleiben erhalten.

## A · Exakter Main per normalem Merge

Merge `4db6cb64cdebcaa44eccbee319d0f026a0daac06` hat genau die Eltern `00c006cc5dcf0b2f7b4fce7a5ea65b8a47527e06` und `ead8dbcf2849c57ea7a76dcd07e45524e1569653`. Kein Rebase. Der Main bringt ausschließlich seine vier freigegebenen Styleguide-Dateien mit: Feldkonturen und fünf identische, direkt folgende schmale Ersatzblöcke aus PR 397 sowie Honig als Klickdummy-Vorgabe aus PR 398. Alle **520 geschützten Dateien** entsprechen danach bytegenau diesem Main. Im Feature wurden keine geschützten Dateien bearbeitet.

Der erste Produkt-/Test-/Capture-Stand ist **`6b0f59b41fa45e9aa5e30604bc86dd05b6353a23`**. Die anschließend unabhängig gefundene Schultabelle ist unter **`d05273e47adb718ba0a224ef0ec70899ccb361cf`** korrigiert und erneut eingefroren. [Ursprüngliche unveränderte Metadaten](metadata.json) und [unveränderte zusätzliche Aufnahmebindung](table-supplement.json) nennen ihre jeweiligen Quell-/Helper-Hashes, tatsächliche Browser-Version, Viewport, Medien, Szenen, UTC-Aufnahmezeiten und SHA-256 jedes Originals. Keine alte Aufnahme wird auf den neuen Commit umbeschriftet.

## B · Tatsächlich sichtbare Konturen

Gemessen wird der sichtbare Rahmen gegen **beide** unmittelbar angrenzenden Flächen, innen und außen, mit relativer sRGB-Leuchtdichte. Die folgenden selbst gestalteten Kontrollen liegen innen wie außen auf `#FFFCF1` beziehungsweise `#1A2338`; es sind keine bloßen Token-Proben. Die leeren Nachnamensfelder und ungecheckten Kalenderkästchen besitzen ihren sichtbaren wesentlichen Rahmen. Der Mindestwert ist 3:1.

| Kontext / tatsächliche Kontrolle | Honig hell, innen und außen | Dunkel, innen und außen |
| --- | ---: | ---: |
| Eltern: Eingaben `#ppFirst`, `#ppLast`, `#psClass`, `#psSchool` | 3,44245694 | 4,35569520 |
| Eltern: Auswahlen `#ppMonth`, `#psGrade` | 3,44245694 | 4,35569520 |
| Eltern: ungechecktes `[data-native-check="reminderDay-MO"] .bq-check__box` | 3,44245694 | 4,35569520 |
| Kind / My profile: `#pfName`, `#pfLast` | 3,44245694 | 4,35569520 |
| Kind / My profile: `#pfDay`, `#pfMonth` | 3,44245694 | 4,35569520 |
| Anmeldung: leere `#loginUser`, `#loginPw` | 3,44245694 | 4,35569520 |

My profile besitzt in diesem tatsächlichen Dialog kein Kästchen; die Anmeldeform besitzt weder Auswahlfeld noch Kästchen. Dafür werden keine Kontrollen ergänzt und keine Messwerte erfunden. Die Elternfelder wurden bei beiden Breiten gemessen; die zusätzlichen Kind-/Anmeldungszustände bei 390 px, jeweils in beiden Modi.

Die App überschreibt die aktive Rahmenfarbe dieser drei gemeinsamen Kontrollfamilien nicht. Der vorhandene `.sr.bq-input`-Sonderfall hat absichtlich keinen Rahmen und ist versteckt; er zählt nicht als sichtbarer Nachweis. Die kanonische deaktivierte Gestaltung ist ebenfalls kein aktiver Messfall. Knopf- und Kartenrahmen wurden nicht verändert. Im dunklen Modus ist ausschließlich die am 08.12. freigegebene Feldkontur die erlaubte Farbänderung.

**Native Evaluation-Checkbox:** `input[name="exerciseFocus"]` in der tatsächlichen lokalen Evaluation-Vorschau bleibt nativ. Ihr berechneter CSS-Rahmen ist `none / 0px` und beweist ihre Browserzeichnung nicht. Deshalb wurden die Original-PNG-Pixel am oberen geraden Rahmen und in der Mitte ausgelesen:

| Modus | Tatsächlicher Rahmen / innen / außen | Außenkontrast | Innenkontrast |
| --- | --- | ---: | ---: |
| Hell | `#767676` / `#FFFFFF` / `#FFFCF1` | 4,42246945 | 4,54222496 |
| Dunkel | `#858585` / `#3B3B3B` / `#1A2338` | 4,24246495 | **3,03569097** |

Das ist eine tatsächliche ungecheckte Browserzeichnung, keine pauschale UA-Ausnahme. Eine Umstellung auf `.bq-check` ist deshalb nicht nötig. Die vorhandene Tastaturaktion mit Leertaste und ihr tatsächlicher gespeicherter Entwurfswert wurden in beide Richtungen geprüft. Darstellung anderer physischer Browser wird damit nicht behauptet.

## C · Erzwungene Testkopie ohne Container Queries

Nur die ausgelieferte **Testkopie** ersetzt alle sechs `@container (...)`-Regeln durch `@media (min-width: 999999px)` und alle fünf kanonischen `@supports not (container-type: inline-size)` durch `@supports (display: block)`. Die App besitzt zusätzlich genau einen gleichartig aktivierten eigenen Ersatzblock. CSSOM und tatsächliche Bedingungen belegen **6 inaktive Medienregeln, 5 aktive kanonische Ersatzblöcke und 1 aktiven App-Ersatzblock**. Die geschützte CSS-Datei bleibt unverändert. Ihr SHA-256 ist `9882f1149c48db7b2cf3104b5b99742f74811c9297f0c0200a9565f6126503d3`; die umgeformte Kopie besitzt einen eigenen Hash in den Metadaten.

Der App-Ersatzblock enthält `.bq .info-btn { line-height:1 }` und die anschließend ergänzte Schultabellen-Regel. Die erste tatsächliche Formularmessung fand einen durch die Überschrift geerbten Info-Knopf von **44 × 48,953125 px**; der Ersatzpfad hält die bestehende **44 × 44 px**-Tippfläche. Keine neuen Größen oder Farben. Moderne Browser wenden diesen Ersatzblock nicht an.

**Erhaltener zusätzlicher Fehlerbefund:** Die erste Auswahl der Fach-Spalten unter `6b0f59b` erfasste die weiter unten sichtbare echte `.pschool .dt`-Tabelle nicht. Die unabhängige Prüfung und anschließende eigene Reproduktion fanden dort bei 390 px nutzbare Breiten von **91,171875 / 104,890625 / 67,9375 px**, bei 820 px **114,359375 px** in der dritten Spalte. Die frühere 146-px-Angabe galt deshalb nur für die damals ausgewählten Spalten und war kein vollständiger Fachnachweis.

Der konkrete App-Ersatzblock stapelt jetzt die ursprünglichen Tabellenzeilen/-zellen mit dem vorhandenen `minmax(0,1fr)`-Rezept. Alle drei originalen Überschriften bleiben sichtbar. Drei `data-bq-table-label`-Attribute verwenden dieselben vorhandenen Überschrifttexte; nur im Ersatzpfad zeigt `td::before` diese Beschriftung nochmals am jeweiligen Wert. Keine neuen Texte, Rollen, Größen, Daten- oder Ereignisfolgen. Die native Tabellenstruktur und ihre ursprünglichen impliziten Zuordnungen bleiben erhalten; die tatsächliche Table-/Rowgroup-/Row-/Cell-Struktur wurde mit der ursprünglichen Zellendarstellung verglichen. Eine Gegenprobe schaltet genau diese Darstellung zurück und muss die schmalen echten Tabelleninhalte wieder erkennen.

Gemessen werden äußere Rechtecke **und nutzbare Textbreiten nach Abzug von Rahmen und Padding**. Offene sichtbare `details`-/`dialog`-Vorfahren und alle Einzelwerte stehen im JSON. Ordinalziffern, Schlossbilder und Übungssymbole werden nicht als Textspalten ausgegeben; die folgenden echten Inhalte werden vollständig geprüft.

| Tatsächliche Szene / Inhalt | Kleinste äußere / nutzbare Breite bei 390 px | Bei 820 px |
| --- | ---: | ---: |
| Erste Schritte: `#pFirstSteps .bq-step-row > div` | 294 / 294 | 464 / 464 |
| Fach: Kopftext, Assessment-/Übungsstand-Beschriftung und Inhalt, `.pjourney-mini > span` | 160 / **146** | 245 / **231** |
| Fach: **alle sechs** `#pSchool .dt th` und `#pSchool .dt td` | **324 / 304** | **494 / 474** |
| Formulare: `#pProfileForm .pf-names > .field`, `#pSchoolForm .bq-form-grid > div` | 324 / 324 | 243 / 243 |
| Gesperrte Aufgaben: `.ppreview .bq-locked-copy` | 254 / 254 | 309 / 309 |
| Kind: `#home .bq-practice-copy` | 260 / 260 | 430 / 430 |
| Ergänzend: tatsächliche Aufgaben-Vorschau, `#qPrompt`, `#parentPreviewNote` | 314 / 286 | 484 / 456 |

Diese Werte gelten jeweils hell **und** dunkel. Alle 20 geforderten Zustände wurden auf `d05273e` erneut geprüft und frisch aufgenommen; hinzu kommen vier aktuelle Tabellenaufnahmen. Die vier ergänzenden Vorschauen bestehen ebenfalls im aktuellen Browser-Test: **keine nutzbare Textspalte unter 120 px, kein sichtbarer semantischer Knopf höher als breit, kein horizontaler Seitenüberlauf**. Gemessen werden sämtliche sichtbaren Knöpfe und Knopf-Links der tatsächlichen Szene, einschließlich Info-/Kopfaktionen. Überlauf wird gegen den eingestellten Viewport geprüft; auch eine durch mobile automatische Verbreiterung vergrößerte `innerWidth` wird erkannt.

Der Lernverlauf enthält vier **nicht interaktive `span`-Felder**, keine Knöpfe. Ein bestätigter synthetischer Kriteriums-Eintrag erzeugt die echte Assessment-Verknüpfung und diese vier Felder. „Aufgaben ansehen“ öffnet die vorhandene Kind-Aufgabenoberfläche im Eltern-Vorschaumodus; dort existiert kein zusätzlicher Stufenwähler. Die echten vorhandenen Vorschauknöpfe werden trotzdem geprüft. Es wurde kein ähnliches Ersatzlayout gebaut.

Die Testkopie modelliert ausschließlich fehlende Container-Unterstützung. Touch, grober Zeiger und kein Hover werden mit Desktop-Chromium emuliert. Das ist weder ein physischer iPad-/Safari-Test noch ein Nachweis aller CSS-Eigenschaften eines alten Browsers.

## D · Moderne Originalvergleiche und Tests

**28 frische moderne Vorher-/Nachher-Paare:** 20 sind pixelidentisch; acht unterscheiden sich ausschließlich an den freigegebenen Feldrahmen (vier Formular-, zwei My-profile- und zwei leere Anmeldungszustände). Insgesamt ändern sich 22.740 Pixel. Geometrie, Rahmenbreite/-radius, Schrift, Padding, Hintergrund und Textfarbe bleiben gleich.

Nach der Tabellenkorrektur wurden zusätzlich die vier tatsächlichen modernen Fachbilder bei beiden Breiten/Modi frisch auf `d05273e` aufgenommen und **bytegenau mit den 6b-Nachher-Originalen verglichen**. Sie sind identisch; die moderne Tabelle bleibt `display:table`, und alle drei neuen `td::before` haben `content:none`. Nur der in modernen Browsern inaktive Ersatzblock sowie die unsichtbaren Datenattribute unterscheiden den neuen Produktstand. Die ursprüngliche Pixelprüfung bleibt für die unveränderten Verbraucher gültig; die zusätzliche Aufnahmebindung dokumentiert den neuen tatsächlichen Vergleich.

Die zusätzliche [strikte Pixelprüfung](border-pixel-verification.json) liest die unveränderten Originale. Für jedes geänderte Feld werden alle vier geraden Rahmenkanten aus ihren tatsächlichen alten/neuen Pixeln ermittelt; bei DPR 1 entsprechen diese der beobachteten Rundung der CSS-Kanten auf physische Pixel. Jeder geänderte Pixel muss das daraus folgende **abgerundete Rahmenband mit unveränderter Rahmenbreite** schneiden und darf nicht vollständig innerhalb seiner inneren Rundung liegen. Seine Farbänderung muss zugleich der alten/neuen Rahmenfarbe folgen; nur die unvermeidbare Rundung eines 8-Bit-Kanals um eine Einheit wird berücksichtigt. Ergebnis: **0 geänderte Pixel außerhalb des Rahmenbands, 0 unpassende Farbänderungen, unveränderte Innenflächen**. [Ausführbare, bilderlesende Analyse](border-pixel-verification.py).

Die Gegenproben ändern nur Kopien im Arbeitsspeicher: Ein mittlerer Innenpixel sowie ein Pixel außerhalb der Felder erhalten exakt das erlaubte alte/neue Rahmenfarbpaar. Die Farbprüfung allein akzeptiert beide; die Geometrie verwirft beide. Kein Original-PNG wird geändert. Der erste mathematische Versuch mit ungerundeten CSS-Kanten meldete 112 Grenzpixel und bleibt als Fehlversuch erhalten; die tatsächlichen geraden Originalkanten belegen die anschließende Präzisierung.

**Gezielt 35/35 auf `6b0f59b` bestanden:** Advent 8, ursprüngliche L6-Browserfälle 7, L6-Modul 3, Version 12, zwei benannte ursprüngliche STEP1-/STEP2-Komponentenfälle und drei neue Nachtragsfälle. **Nach der Tabellenkorrektur weitere 12/12 auf `d05273e`:** die drei erweiterten Nachtragsfälle, Advent 8 und die tatsächlich vollständig ausgeführte ursprüngliche UI-Erhaltungsprüfung. Deren geschützte Quellprüfung erlaubt ausschließlich die vier zentral freigegebenen Main-Pfade und verlangt zugleich null weitere geschützte Abweichungen gegenüber dem exakten `ead8dbc`. Die vollständige frühere Quell-/CSS-Inverse und ihre Gegenproben bleiben bestehen; die neue Tabellenfunktion ist vollständig bytegebunden reversibel.

Der Standardbefehl wurde ausschließlich um `tests/lieferung6-nachtrag.test.mjs` ergänzt. Keine alten Kriterien, Rechte, Effekte, Fristen, Skips oder Klickregeln wurden gelockert. Diese begrenzten Ergebnisse ersetzen keine vollständige neue Standard-CI.

Neue Gegenproben erkennen den alten schwachen Feldrahmen, einen fehlenden Ersatzblock, veränderte Nachbarabstände, einen veränderten App-Ersatzblock, eine echte 100-px-Textspalte, einen 44 × 90-px-Knopf und horizontalen Seitenüberlauf. Erste fehlgeschlagene Vorbereitungs-/Prüfschritte sind erhalten: Verwechslung von sechs gesamten mit fünf schmalen Container-Regeln, falscher Hilfe-Routenname, der absichtlich vom regulären Lernverlauf ausgeschlossene alte Ein-Standard-Pilot, mobiler vergrößerter Layout-Viewport und die nicht verlässliche Annahme über das erste assemblierte `style`-Element. Keine dieser Korrekturen nimmt eine echte Textspalte oder einen Fehler aus der Prüfung heraus.

## Direkt sichtbare Originale

- [390 px · hell](vergleich-390-light.md)
- [390 px · dunkel](vergleich-390-dark.md)
- [820 px · hell](vergleich-820-light.md)
- [820 px · dunkel](vergleich-820-dark.md)

**72 unterschiedliche unveränderte PNG-Dateien sind direkt sichtbar.** Die ursprünglichen 84 Aufnahmen enthalten 20 byteidentische Vorher-/Nachher-Doppeldateien; ihre [expliziten SHA-256-Aliase](original-aliases.json) zeigen auf dieselben tatsächlichen PNG-Bytes und behalten beide ursprünglichen Capture-Bindungen. Alle ursprünglichen Dateien bleiben im Aufnahmebestand erhalten. Die spätere Tabellenprüfung erzeugte acht zusätzliche unterschiedliche Originale; ihre weiteren 20 aktuellen Bilder sind byteidentisch mit vorhandenen Originalen und besitzen eigene tatsächliche Aufnahmezeiten/-bindungen. Es wurde kein Bild bearbeitet, zusammengesetzt oder nachträglich als neu aufgenommen ausgegeben.

Die Anmeldungsfelder sind leer; Wiederherstellungs-/Registrierungs-/Zugangscode-Zustände sind ausgeschlossen. Alle Daten sind ausdrücklich synthetische lokale Produkt-Fixtures. Zur lokalen Wiederholung der ursprünglichen Pixelanalyse lassen sich die 20 ausgelassenen Doppeldateien ohne Bildbearbeitung aus den Alias-Bytes wiederherstellen:

```python
import json, shutil
from pathlib import Path
p = Path('docs/pruefung/lieferung6-01660/nachtrag-20261208')
for original, alias in json.loads((p/'original-aliases.json').read_text())['aliases'].items():
    shutil.copyfile(p/alias['file'], p/original)
```

Danach: `python3 docs/pruefung/lieferung6-01660/nachtrag-20261208/border-pixel-verification.py docs/pruefung/lieferung6-01660/nachtrag-20261208`.
