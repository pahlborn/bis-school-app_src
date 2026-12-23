// Canonical Scout IDs; source references and curriculum mapping stay in the source matrix.
// BQ-LL-G3-MOCK-20261216-07 · V2 unchanged · R03@6b321cdf.
// Source R2 d4929a2b: UNIT-INVARIANCE measures one length with two unit lengths.
// Local checks assess these exemplars only; no universal parameter/device/learning-effect claim.
export const RAUM_MESSEN_TYPES = [
  {
    "id": "G3-MEASURE-LENGTH-ESTIMATE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Attribut und Größenordnung erkennen",
      "mm/cm/m/km wählen",
      "Schätzung begründen und prüfen"
    ],
    "analogBoundary": "Schätzen und Prüfen an einem realen Gegenstand mit echtem Lineal; Bildschirmobjekte sind ausdrücklich nur maßstäbliche Modellaufgaben.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "estimate",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  },
  {
    "id": "G3-MEASURE-LENGTH",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Nullpunkt/Anfang und Ende bestimmen",
      "Skala lesen",
      "Wert mit Einheit notieren"
    ],
    "analogBoundary": "Für echte Zentimeter/mm ein reales Lineal verwenden; Bildschirm-Pixel ohne Kalibrierung sind keine physische Längenmessung.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "ruler",
      "distance",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-LENGTH-UNITS",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheiten bündeln",
      "dieselbe Länge anders benennen",
      "Größen vergleichen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "bundle",
      "dual-scale",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-PERIMETER",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Rand von Innenfläche unterscheiden",
      "alle Randteile erfassen",
      "Umfang addieren/vergleichen"
    ],
    "analogBoundary": "Gekrümmte reale Ränder mit Faden und Lineal messen; digitale Kurve ist ein Modell, keine Beobachtung des realen Objekts.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "boundary",
      "unroll",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-PERIMETER-BUILD",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Längenbudget planen",
      "geschlossene Randlinie bauen",
      "Umfang kontrollieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "rectangle-grid",
      "length-sticks",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-AREA-COMPARE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Fläche von Form unterscheiden",
      "Teile zerlegen/verschieben",
      "Flächenerhaltung begründen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "rearrange",
      "count-both",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-AREA-TILE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheit wählen",
      "Oberfläche bedecken",
      "Teilstücke mitzählen",
      "Messfehler erklären"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "tiles",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-AREA-GRID",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheitsfläche wählen",
      "volle/teilweise Einheiten zählen",
      "vergleichen und schätzen"
    ],
    "analogBoundary": "Eine echte 1-cm²- oder 1-m²-Einheit muss am Papier/Material nachgewiesen sein. Raster auf dem Bildschirm trägt nur eine definierte Modellskala.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "count-cells",
      "pair-halves",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-AREA-BUILD",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheitsanzahl festlegen",
      "Form konstruieren",
      "gleiche Fläche und mögliche andere Umfänge erklären"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [
      "CAUTION-OX-AREA-WORDING"
    ],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "draw-area",
      "area-rectangles",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-VOLUME",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Alle Würfel einschließlich verdeckter zählen",
      "Schichten nutzen",
      "Volumina vergleichen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "layers",
      "layer-groups",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-VOLUME-BUILD",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Würfelbudget einhalten",
      "Körper bauen",
      "Skizze und Schichten erklären"
    ],
    "analogBoundary": "Echte Würfel erleichtern verdeckte Schichten und Raumvorstellung; Skizzen werden am gebauten Körper besprochen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "build-cubes",
      "box-dimensions",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-CAPACITY",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Portionseinheit festlegen",
      "vollständig und eben füllen",
      "Zahl und Fehlerquellen protokollieren"
    ],
    "analogBoundary": "Ein realer Füllversuch ist für tatsächliche Gefäße nötig. Eine Animation darf nur das Messprinzip demonstrieren und keine reale Messung bestätigen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "pour-model",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  },
  {
    "id": "G3-MEASURE-CAPACITY-METRIC",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "1000-mL-Bezug nutzen",
      "Behälter ordnen",
      "Mengen kombinieren",
      "Schätzung prüfen"
    ],
    "analogBoundary": "Echte Fassungsvermögen werden mit Messgefäß geprüft; etikettierte Modellmengen sind davon getrennt.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "combine-capacity",
      "capacity-line",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-MASS-BALANCE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Waage nullen",
      "heften/indirekt vergleichen",
      "gleiche Einheiten bis Gleichgewicht zählen"
    ],
    "analogBoundary": "Heben, Heften, Nullen und reale Messung brauchen Material. Digitales Gleichgewicht ist ein ausdrücklich definiertes Modell.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "balance",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  },
  {
    "id": "G3-MEASURE-MASS-METRIC",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheit/Bezugsmasse wählen",
      "leichte/schwere Objekte ordnen",
      "Schätzung am Gewicht prüfen"
    ],
    "analogBoundary": "Eine Massenangabe am Bildschirm beweist keine tatsächliche Masse; reale Schätzung mit Gewicht und Waage kontrollieren.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "mass-order",
      "mass-reference",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-SCALE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Skalenintervall finden",
      "Zeigerwert ablesen",
      "Einheit benennen",
      "gegebenenfalls durch Stückzahl teilen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "scale-line",
      "scale-dial",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-MEASURE-UNIT-INVARIANCE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Gleiches Objekt mit zwei Einheiten messen",
      "Zählzahlen erklären",
      "ungleiche Einheiten nicht direkt vergleichen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "repeat-unit",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-HOUR",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Lage zwischen Stunden erkennen",
      "vor/nach/halbwegs beschreiben",
      "erwarteten Minutenzeiger begründen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "hour-predict",
      "clock-copy",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-READ",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Zeiger/Skalen unterscheiden",
      "Stundenlage und Minutenstriche lesen",
      "Zeit korrekt notieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "clock-read",
      "clock-copy",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-SET",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Zielzeit interpretieren",
      "Minuten einstellen",
      "kontinuierliche Stundenposition kontrollieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "clock-drag",
      "time-fields",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-TRANSLATE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Darstellungen übersetzen",
      "vor/nach-Bezug erklären",
      "12-/24-Stunden-Konvention unterscheiden"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "translate-clock",
      "day-line",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-UNITS",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Einheiten umrechnen",
      "Bruchteile einer Stunde/Minute darstellen",
      "Zahlensystemunterschied erklären"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "time-parts",
      "time-jumps",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-ELAPSED",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Bekannte Zeitgrößen bestimmen",
      "bis Stundenmarke ergänzen",
      "Restdauer addieren/subtrahieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "time-jumps",
      "elapsed-clock",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-TIME-TIMER",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Passende Einheit wählen",
      "starten/stoppen",
      "Anzeige lesen und Messhandlung erklären"
    ],
    "analogBoundary": "Timer-Aufzeichnung allein beweist weder Tätigkeit noch Genauigkeit; Handlung und Ablesung bei Bedarf gemeinsam beobachten.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "timer",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  },
  {
    "id": "G3-GEO-POLYGON",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Seiten/Ecken/Winkel/Parallelität untersuchen",
      "Form benennen",
      "Merkmalsregel begründen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [
      "CAUTION-GEO-DEFINITION"
    ],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "properties",
      "construct-polygon",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-COMPOSE-2D",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Teilformen erkennen",
      "Schnitt oder Verbindung zeigen",
      "neue Form benennen/beschreiben"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "compose",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-SOLID",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Körperfamilie bestimmen",
      "sichtbare/verdeckte Merkmale zählen",
      "Ähnlichkeit/Unterschied erklären"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [
      "CAUTION-GEO-DEFINITION"
    ],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "solid-faces",
      "solid-cards",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-NET",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Benötigte Flächen bestimmen",
      "Faltung vorhersagen",
      "falten und prüfen"
    ],
    "analogBoundary": "Reales Falten ist ein sinnvoller eigenständiger Weg; eine bloße Auswahl des Körpernamens belegt kein selbst konstruiertes Netz.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "net",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-STRUCTURE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Struktur visuell/physisch zerlegen",
      "enthaltene Formen/Körper benennen",
      "Konstruktion erläutern"
    ],
    "analogBoundary": "Das Halten einer Last oder die Stabilität lässt sich aus einem gezeichneten Modell nicht bestätigen; reale Versuche werden begleitet und nicht automatisch bewertet.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "structure",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  },
  {
    "id": "G3-GEO-CONGRUENCE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Längen/Winkel/Flächen vergleichen",
      "Orientierung ändern",
      "Gesamtkörper prüfen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "congruence",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-ANGLE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Scheitel/Arme erkennen",
      "markierten Drehbereich betrachten",
      "kleiner/gleich/größer klassifizieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "angle-benchmark",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-ANGLE-MATCH",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Winkelöffnung vergleichen",
      "deckungsgleich drehen",
      "eigenes Beispiel finden/zeichnen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "angle-match",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-SYMMETRY",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Beide Seiten an gegebener/gesuchter Achse vergleichen",
      "Achsen einzeichnen",
      "alle möglichen Achsen begründen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "axes",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-REFLECT-BUILD",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Abstände zur Achse erhalten",
      "Gegenstücke erzeugen",
      "Gesamtfigur prüfen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "mirror-grid",
      "mirror-pairs",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-TRANSFORM-READ",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Ausgangs-/Zielform vergleichen",
      "Lage-/Orientierungsänderung bestimmen",
      "Transformation benennen"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "transform",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-TRANSFORM-BUILD",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Vektor bzw. Drehzentrum/-umfang wählen",
      "Schritte ausführen",
      "Regel beschreiben"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "transform",
      "transform-program",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-GRID",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Spalte und Zeile verbinden",
      "Referenz lesen/schreiben",
      "alle belegten Felder ermitteln"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "grid-place",
      "cell-references",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-MAP-READ",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Landmarke lokalisieren",
      "angrenzende Straßen/Lage beschreiben",
      "Kartenansicht deuten"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "roads",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-ROUTE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Startorientierung festlegen",
      "relative/absolute Richtung unterscheiden",
      "Weg testen und korrigieren"
    ],
    "analogBoundary": "Gleiche Ausgangsdaten mit Papier und passendem Material bearbeiten; Ergebnis und Weg besprechen.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "navigator",
      "route-program",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open"
  },
  {
    "id": "G3-GEO-MAP-CREATE",
    "family": "raum-messen",
    "interactionGroupId": "IG-GEOMETRY-MEASURE-TIME",
    "requiredActions": [
      "Wichtige Orte/Objekte wählen",
      "Lage und Legende festlegen",
      "Weg für andere formulieren/testen"
    ],
    "analogBoundary": "Freie Raumkarte und Verständlichkeit der Anleitung benötigen menschliche Rückprüfung; eine gespeicherte Zeichnung beweist keine Navigierbarkeit.",
    "sourceCautionIds": [],
    "exemplarVariants": [
      0,
      1
    ],
    "implementedRoutes": [
      "map-create",
      "paper"
    ],
    "componentStatus": "implemented-local-checks-independent-review-open",
    "solutionMode": "discussion"
  }
];
