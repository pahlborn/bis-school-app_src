erledigt: Die zwölf ausgewählten Arten sind nachgearbeitet und im benannten Chromium-Umfang lokal bestanden.<br>
als Nächstes: Claude prüft gegen Befunde 1–5 aus PR465; danach kann Peter den Papiertest planen.<br>
brauche von dir: Den veröffentlichten Prüfauftrag an den externen Claude weitergeben; in diesem Chat fehlt der direkte Startkanal. Kein Merge-Ja jetzt nötig.

54 vollständige Prüfkontexte, 152 leere UI-Prüfungen und 120 Hilfebilder aus zwei Läufen am identischen HTML. Die drei früheren Gesamt-FAILs bleiben erhalten; ein einzelner durchgehend bestandener Gesamtlauf wird nicht behauptet.
[Auftrag V1](../konzept/auftrag-lernlabor2-auswahl12.md) · [PR468](https://github.com/pahlborn/bis-school-app_src/pull/468) · [Lauf-/Bildindex](../prototypen/lernlabor2/belege-auswahl12/README.md) · [maschinenlesbarer Abnahmeindex](../prototypen/lernlabor2/belege-auswahl12/abnahme-index.json).

| Art | Vorher | Jetzt | Bilder beider Beispiele |
|---|---|---|---|
|G3-TIME-READ|Uhrhilfe bereits brauchbar, anderes Beispiel war Aufgabe 2.|Tipps mit konkreter Stunde; eigenständiges weiteres Beispiel.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-time-read)|
|G3-TIME-SET|Nur Knöpfe/Felder; Familienhilfe.|Minutenzeiger ziehen mit gekoppelter Stunde; Knöpfe und routegerechte Tipps bleiben.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-time-set)|
|G3-TIME-TRANSLATE|Tipps des Uhrstellens.|Eigene vor/nach-Hilfe und Tageszeit für 24 Stunden.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-time-translate)|
|G3-NUM-READ|Tauschtipp statt Hilfe zur leeren Zehnerstelle.|Hunderter/Einer aus dem Zahlwort und freie Zehnerstelle, ohne die Zielzahl zu nennen.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-num-read)|
|G3-OPS-COMPENSATE|Automatische Landepunkte, zu großer Zahlenstrahl.|Selbst eingetragene Landepunkte, enger Ausschnitt und sichtbarer −1; erster falscher Schritt benannt.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-ops-compensate)|
|G3-OPS-COLUMN-SUB|Dichte Slash-Notation.|Kurzer Satz pro Tausch, Materialbilder erhalten; neues Beispiel mit Null bei den Zehnern.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-ops-column-sub)|
|G3-FRAC-READ|Allgemeiner Sachhinweis bei leerem Versuch.|Teile/Kreise passend zum Weg, gezielte Teilrückmeldung und reine Ergänze-Meldung.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-frac-read)|
|G3-MONEY-CHANGE|Allgemeiner Münzhinweis.|Preis und bezahlter Betrag in den Tipps; leere und betroffene Eingaben unterscheiden.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-money-change)|
|G3-MEASURE-SCALE|Allgemeine Messhilfe.|Konkrete Endzahl und gleiche Abstände aus der Waagenaufgabe.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-measure-scale)|
|G3-DATA-GRAPH-READ|Dezimalpunkt im DE; fremder Balkensatz und vermischter Bild-/Skalenwert.|3,5/3.5; Bildwert und Balkenabstand getrennt erklärt, Singular richtig.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-data-graph-read)|
|G3-DATA-VENN|Fremder Satz über rot/blau.|Zahlenregeln gerade/durch 3 und Tipps zur konkreten Karte.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-data-venn)|
|G3-DATA-POPULATION|Familienhilfe; eigenes Urteil vor B muss erhalten bleiben.|Hilfe mit A-Daten, zwei Vorhersagen vor B; drittes Beispiel ohne Aufdecken der eigenen B-Daten.|[DE, gegebenenfalls EN](../prototypen/lernlabor2/belege-auswahl12/README.md#g3-data-population)|

Nicht ausgeführte Prüfungen:

- iPad/Safari/WKWebView und physische Touch-Hardware; Touch wurde in Chromium emuliert.
- Kind/Papiertest, tatsächliches Drucken, direkte Dateiöffnung und Lernwirkung.
- Vollständige eigenständige EN-Bedienprüfung aller zwölf Arten; die verlangte UI-Abnahme enthält drei Arten in EN.
- Screenreader und vollständiger Funktionstest aller übrigen Aufgabenarten. Kein neuer Produkt-CI-/npm-Gesamtlauf.
- Externe Claude-Nachprüfung am neuen Stand; kein Empfang oder Start nachgewiesen.
- GEO-NET/CODE-CONCURRENT aus Befund3b/3c und der BQ-Spiegel aus Befund6 wurden ausdrücklich nicht nachgearbeitet. Sie liegen außerhalb dieser zwölf Arten und gelten nicht als behoben.

Stand, Autorschaft und Prüfumfang:

- HTML: **3437371 Byte**, SHA256 **`a55d5559bed097d30dccbeeb8f6d92c5fe656f68535256ab32bc7b3618c30bb2`**. Umsetzung `7ed0b5c86f74facea7157bd8b7a3eb346f96a6af`; abschließende Testergänzung `54fbc60` änderte kein HTML.
- Native Codex-Vertretung: technische Umsetzung und eigene Modell-/gezielte Browserchecks; [24 Parallel-/68 Leerfälle und gezielte Modelle](../prototypen/lernlabor2/auswahl12-modell-lauf.json), [vier Textkorrekturen/28 gezielte DE/EN-Browserfälle](../prototypen/lernlabor2/auswahl12-modell-textkorrektur-lauf.json). Atlas: Integration, Bildlauf und Abschlussvergleich. Keine Ausführung durch Claude behauptet.
- LEXA: Vorlagen und seedbezogene Codelektüre für zwölf Arten; echte integrierte UI-Probe von drei Arten am früheren f4f069c. Vier Befunde wurden vom technischen Autor korrigiert und durch aktuelle gezielte Autoren-UI-Nachweise plus Atlas-Abgleich nachgewiesen; kein nachträgliches pauschales LEXA-PASS.
- Nova: begrenzter Gestaltungsbeitrag aus Codelektüre für Zahlenstrahl und Uhrgriff. Sentinel: unabhängige C1/C2-/Vier-Fälle-Probe am alten f4f069c; [unveränderte Originalrückgabe](../prototypen/lernlabor2/belege-auswahl12/sentinel-f4f069c/QA_REPORT.md), keine Gesamtfreigabe. Die nachfolgenden vier Textkorrekturen änderten die Pointer-/Sprungmechanik nicht.
- Aktueller Atlas-Lauf: Chromium156.0.8078.79, Playwright1.56.1, Node24.22.1, exakte HTML-Bytes offline via setContent. DE beide Beispiele aller zwölf Arten bei1280/390px; EN beide Beispiele von TIME-TRANSLATE, COLUMN-SUB, GRAPH-READ bei390px. Keine beobachteten Konsolen-/Seitenfehler und kein seitliches Überlaufen in diesen Zuständen.
- BQ-Spiegel, Quellenmatrix, Original-PDFs und V12 byteweise unverändert. Alle297 Nichtauswahl-Katalogeinträge (945 Varianten) in generate/initial/evaluate/solution/parallel identisch zur Basis be4a9cb. Das beweist Modellgleichheit, keinen erneuten kompletten UI-Test. Die ausdrücklich erlaubten gemeinsamen B1-Textkorrekturen bleiben als Ausnahme sichtbar.
- ZielV2/BQ-LL-G3-E1 unverändert; A/B→LL2-S3, C→LL2-S2, Nachweis→LL2-S4. ATLAS-EL R03@6b321cdf wurde durch die eingesetzten Rollen tatsächlich gelesen. BQ-Bezug bleibt eingefroren auf main793b95c/0.166.12-beta; keine Produktänderung.

Die automatischen Ergebnisfilter prüfen vollständige explizite Antwortformen. Datengebundene Teilzahlen wie 4 Einer in 604 sind keine Ergebnisnennung. Code-/Textprüfung ergänzt die Automatik; daraus folgt kein belegtes Kinderverständnis. Die drei Gesamt-FAILs dokumentieren Fehler bzw. einen fehlenden vorgeschriebenen Schritt der Prüfroutine und werden nicht als Produktfehler oder als bestanden umbenannt.

Transport der Nachprüfung: [Prüfauftrag an Claude im Original-PR465](https://github.com/pahlborn/bis-school-app_src/pull/465#issuecomment-7800619199). Er ist auf GitHub veröffentlicht, nicht ausgeführt. In den verfügbaren Werkzeugen gibt es keinen direkten Claude-Aufruf; auch kein bestehendes `claude`-Kommando wurde gefunden. Kein neuer Startkanal oder Relay wird dafür gebaut. Peters Weitergabe startet die externe Sitzung; eine weitere Entwicklungsfreigabe ist dafür nicht nötig.
