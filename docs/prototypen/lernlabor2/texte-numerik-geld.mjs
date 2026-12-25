// DE and EN-US copy for the bounded Numerik/Geld module.
export const NUMERIK_GELD_TEXTS = {
 "de": {
  "routes": {
   "material": "Mit Stellenwertmaterial",
   "chart": "Stellenwerttafel",
   "digit-cards": "Ziffernkarten",
   "number-cards": "Zahlkarten",
   "positions": "Positionen und Abstände",
   "equations": "Zahlensätze bauen",
   "jumps": "Eigene Sprünge",
   "fill-up": "Erst bis zum Hunderter",
   "by-place": "Nach Stellen rechnen",
   "sequence": "Folgentabelle",
   "round-line": "Nachbarn und Mitte",
   "round-material": "Bündel vergleichen",
   "pairing": "Paare bilden",
   "pair-grid": "Paare im Zehnerfeld",
   "ten-frame": "Zehner auffüllen",
   "count-up": "Vorwärts ergänzen",
   "columns": "Spalten und Tauschnotizen",
   "part-whole": "Teile und Ganzes legen",
   "array": "Punktefeld",
   "groups": "Gruppen legen",
   "product-grid": "Teilprodukte im Raster",
   "ratio-lines": "Zwei zugeordnete Skalen",
   "area": "Fläche teilen und färben",
   "strips": "Bruchstreifen",
   "set": "Mengenbruch legen",
   "fraction-line": "Bruchzahlengerade",
   "fraction-groups": "An Personen verteilen",
   "coins": "Münzen legen",
   "coin-counts": "Münzanzahlen vergleichen",
   "checkout": "Vom Preis zur Zahlung",
   "tiles": "Musterplättchen",
   "actions": "Bewegungskarten",
   "function-table": "Wertetabelle",
   "number-line": "Gleiche Endpunkte",
   "code-cards": "Variable in Rechenkarten",
   "context-cards": "Zahl und Einheit verbinden",
   "paper": "Auf Papier / mit Material"
  },
  "types": {
   "G3-NUM-READ": {
    "title": "Zahlen lesen",
    "goal": "Zahlen lesen",
    "prompt": "Schreibe „sechshundertsieben“ als Zahl und zeige sie in einer Stellenwerttafel.",
    "hints": [
     "Vergleiche die Stellen. Wie viel ist ein Stück in jeder Spalte wert?",
     "Beim Tauschen muss die Gesamtmenge gleich bleiben. Zehn kleinere Stücke ersetzen ein größeres."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-RENAME": {
    "title": "Zahlen umbenennen",
    "goal": "Zahlen umbenennen",
    "prompt": "Lege 352. Tausche einen Hunderter gegen Zehner und notiere beide Darstellungen.",
    "hints": [
     "Vergleiche die Stellen. Wie viel ist ein Stück in jeder Spalte wert?",
     "Beim Tauschen muss die Gesamtmenge gleich bleiben. Zehn kleinere Stücke ersetzen ein größeres."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-DIGIT": {
    "title": "Ziffer und Stellenwert",
    "goal": "Ziffer und Stellenwert",
    "prompt": "Welche Werte haben die beiden 4 in 404? Zeige den Unterschied.",
    "hints": [
     "Beachte die Spalte der Ziffer, nicht nur ihr Zeichen.",
     "Baue jede der beiden Ziffern mit Stücken ihrer eigenen Größe.",
     "Die Null hält eine Spalte frei. Beim Verschieben um eine Spalte ändert sich der Wert um den Faktor zehn."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-ORDER": {
    "title": "Zahlen ordnen",
    "goal": "Zahlen ordnen",
    "prompt": "Ordne 468, 486 und 406 aufsteigend und absteigend. Welche liegt zwischen den anderen beiden? Welche liegt näher an 500: 468 oder 486?",
    "hints": [
     "Vergleiche erst die höchste unterschiedliche Stelle.",
     "Für Nähe hilft der Abstand zum Bezugspunkt, nicht die Reihenfolge der Ziffern."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-CONSTRAIN": {
    "title": "Zahlen mit Bedingungen",
    "goal": "Zahlen mit Bedingungen",
    "prompt": "Bilde mit 2, 0, 7 und 5 die kleinste vierstellige Zahl. Jede Karte wird einmal benutzt.",
    "hints": [
     "Die erste Stelle einer vierstelligen Zahl darf nicht null sein.",
     "Vergleiche nach jeder Wahl, welche verbleibende Ziffer den kleinsten Stellenwertbeitrag gibt."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-CHANGE": {
    "title": "Stellenweise verändern",
    "goal": "Stellenweise verändern",
    "prompt": "Verändere 674 zu 604 mit genau einer Subtraktion. Welche Menge nimmst du weg?",
    "hints": [
     "Vergleiche die Stellen. Wie viel ist ein Stück in jeder Spalte wert?",
     "Beim Tauschen muss die Gesamtmenge gleich bleiben. Zehn kleinere Stücke ersetzen ein größeres."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-COUNT": {
    "title": "In Schritten zählen",
    "goal": "In Schritten zählen",
    "prompt": "Beginne bei 150 und zähle in 200er-Schritten bis 950.",
    "hints": [
     "Jeder Sprung hat dieselbe Größe. Der Start ist noch kein Sprung.",
     "Prüfe jeden Übergang, auch wenn eine Hunderter- oder Tausendergrenze überschritten wird."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-ROUND": {
    "title": "Runden",
    "goal": "Runden",
    "prompt": "Runde 364 auf Zehner und Hunderter. Zeige beide Nachbarn und den Mittelpunkt.",
    "hints": [
     "Finde zuerst die beiden benachbarten Vielfachen der verlangten Einheit.",
     "Die Mitte hilft beim Vergleichen der beiden Abstände. Bei gleicher Nähe gilt die angegebene Regel."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-PARITY": {
    "title": "Gerade und ungerade",
    "goal": "Gerade und ungerade",
    "prompt": "Ordne 23 Plättchen in Paare. Ist 1423 aus demselben Grund gerade oder ungerade?",
    "hints": [
     "Bilde Paare. Bleibt etwas ohne Partner?",
     "Bei zwei Mengen können zwei einzelne Reste gemeinsam ein neues Paar bilden."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-PARITY-RULE": {
    "title": "Paarregeln erklären",
    "goal": "Paarregeln erklären",
    "prompt": "Ohne auszurechnen: Ist 37+25 gerade? Zeige, warum zwei Reste zusammenpassen. Setze auch die gleichartige Folge 37, 39, … mit zwei Zahlen fort.",
    "hints": [
     "Bilde Paare. Bleibt etwas ohne Partner?",
     "Bei zwei Mengen können zwei einzelne Reste gemeinsam ein neues Paar bilden."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-FACT-EXTEND": {
    "title": "Grundaufgaben erweitern",
    "goal": "Grundaufgaben erweitern",
    "prompt": "Nutze 7+2=9 für 70+20 und 107+2.",
    "hints": [
     "Welche Einheit zählt der kleine Grundfakt?",
     "In der verwandten Rechnung ändern sich manche Stellen, andere bleiben gleich."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-PARTITION": {
    "title": "Durch Zerlegen rechnen",
    "goal": "Durch Zerlegen rechnen",
    "prompt": "Rechne 326+142 durch Zerlegen. Zeige, welche Teile du zusammenfasst.",
    "hints": [
     "Zerlege die Veränderung in selbst gewählte Schritte.",
     "Du kannst über ein günstiges Bündel hinausgehen und passend zurückspringen. Prüfe die Summe deiner Änderungen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-BRIDGE": {
    "title": "Über den Zehner",
    "goal": "Über den Zehner",
    "prompt": "Berechne 46+8 über den nächsten Zehner.",
    "hints": [
     "Wie viele fehlen bis zum nächsten vollen Zehner?",
     "Zerlege die Zahl, die dazukommt: erst der Teil bis zum Zehner, dann der Rest."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-COMPENSATE": {
    "title": "Ausgleichen",
    "goal": "Ausgleichen",
    "prompt": "Rechne 58+29 über 58+30. Was muss danach passieren?",
    "hints": [
     "Zerlege die Veränderung in selbst gewählte Schritte.",
     "Du kannst über ein günstiges Bündel hinausgehen und passend zurückspringen. Prüfe die Summe deiner Änderungen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-REORDER": {
    "title": "Günstig umordnen",
    "goal": "Günstig umordnen",
    "prompt": "Ordne 18+7+2+3 geschickt und erkläre, warum der Wert gleich bleibt.",
    "hints": [
     "Jede Zahlkarte muss genau einmal vorkommen.",
     "Suche zwei günstige Paare. Erkläre, warum Umordnen bei dieser Addition die Menge erhält."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-STRATEGY": {
    "title": "Rechenwege vergleichen",
    "goal": "Rechenwege vergleichen",
    "prompt": "Löse 298+146 auf zwei Wegen. Welcher Weg nutzt die Nähe zu 300?",
    "hints": [
     "Welche Zahl liegt ganz nah an einem vollen Hunderter?",
     "Rechne die Aufgabe auch noch einmal mit Hundertern, Zehnern und Einern. Welcher Weg hat weniger Schritte?"
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-LINE-ADD": {
    "title": "Additionssprünge",
    "goal": "Additionssprünge",
    "prompt": "Rechne 137+26. Zeige deinen Weg.",
    "hints": [
     "Zerlege die Veränderung in selbst gewählte Schritte.",
     "Du kannst über ein günstiges Bündel hinausgehen und passend zurückspringen. Prüfe die Summe deiner Änderungen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-LINE-SUB": {
    "title": "Subtraktionssprünge",
    "goal": "Subtraktionssprünge",
    "prompt": "Zeige 83−27 rückwärts und als Ergänzen von 27 bis 83.",
    "hints": [
     "Zerlege die Veränderung in selbst gewählte Schritte.",
     "Du kannst über ein günstiges Bündel hinausgehen und passend zurückspringen. Prüfe die Summe deiner Änderungen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-COLUMN-ADD": {
    "title": "Schriftlich addieren",
    "goal": "Schriftlich addieren",
    "prompt": "Addiere 268+157. Zeige, wo Überträge entstehen.",
    "hints": [
     "Richte gleiche Einheiten untereinander aus.",
     "Addiere die Mengen derselben Spalte. Kannst du zehn Stücke zu einem Stück der nächsthöheren Stelle bündeln?"
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-COLUMN-SUB": {
    "title": "Schriftlich subtrahieren",
    "goal": "Schriftlich subtrahieren",
    "prompt": "Rechne 604−278 mit einer Stellenwerttafel und erkläre jeden Tausch.",
    "hints": [
     "Richte gleiche Einheiten untereinander aus.",
     "Wenn eine Einheit fehlt, tausche zuerst wertgleich aus der nächsten Spalte. Notiere den Tausch."
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-INVERSE-ADD": {
    "title": "Plus-Minus-Familien",
    "goal": "Plus-Minus-Familien",
    "prompt": "Bilde mit 38, 17 und 55 eine vollständige Plus-Minus-Familie.",
    "hints": [
     "Nutze dieselben drei Zahlen in jeder Gleichung.",
     "Ein Ganzes kann aus seinen Teilen zusammengesetzt oder um einen Teil verkleinert werden."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-INVERSE-MULT": {
    "title": "Mal-Geteilt-Familien",
    "goal": "Mal-Geteilt-Familien",
    "prompt": "Bilde aus 6, 8 und 48 eine Mal-Geteilt-Familie.",
    "hints": [
     "Nutze dieselben drei Zahlen in jeder Gleichung.",
     "Ein Ganzes kann aus seinen Teilen zusammengesetzt oder um einen Teil verkleinert werden."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-FACT-MULT": {
    "title": "Malfakten herleiten",
    "goal": "Malfakten herleiten",
    "prompt": "Zeige 7×5 und den zugehörigen Geteilt-Fakt. Nutze bei Bedarf 7×10.",
    "hints": [
     "Unterscheide die Zahl der Reihen von der Zahl je Reihe.",
     "Dasselbe Feld kann aus zwei Richtungen gelesen werden."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-GROUP-MULT": {
    "title": "Gleiche Gruppen multiplizieren",
    "goal": "Gleiche Gruppen multiplizieren",
    "prompt": "4 Reihen mit je 7 Plättchen: Wie viele sind es? Schreibe zwei passende Malgleichungen.",
    "hints": [
     "Unterscheide die Zahl der Reihen von der Zahl je Reihe.",
     "Dasselbe Feld kann aus zwei Richtungen gelesen werden."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-DIV-SHARE": {
    "title": "Gleich verteilen",
    "goal": "Gleich verteilen",
    "prompt": "Verteile 32 Plättchen gleich auf 4 Schalen. Wie viele liegen in jeder?",
    "hints": [
     "Was ist vorgegeben: Gruppenzahl oder Gruppengröße?",
     "Prüfe die Gesamtmenge und die Gleichheit der Gruppen getrennt."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-DIV-GROUP": {
    "title": "Gleich große Päckchen",
    "goal": "Gleich große Päckchen",
    "prompt": "Packe 42 Karten in Päckchen zu je 6. Wie viele Päckchen entstehen?",
    "hints": [
     "Was ist vorgegeben: Gruppenzahl oder Gruppengröße?",
     "Prüfe die Gesamtmenge und die Gleichheit der Gruppen getrennt."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-DOUBLE-HALVE": {
    "title": "Verdoppeln und halbieren",
    "goal": "Verdoppeln und halbieren",
    "prompt": "Rechne 18×4 durch zweimaliges Verdoppeln und 72÷4 durch zweimaliges Halbieren.",
    "hints": [
     "Verdopple dieselbe Menge nacheinander zweimal.",
     "Beim Rückweg wird jeder Schritt durch Halbieren rückgängig gemacht."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-SPLIT-MULT": {
    "title": "Teilprodukte verbinden",
    "goal": "Teilprodukte verbinden",
    "prompt": "Löse 4×23 mit 4×20 und 4×3. Zeige die Teilprodukte.",
    "hints": [
     "Die beiden Teilbreiten ergeben zusammen die ganze Breite.",
     "Zähle für jedes Teilfeld Reihen mal Spalten. Verbinde danach die Teilprodukte."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-RATIO": {
    "title": "Verhältnisse skalieren",
    "goal": "Verhältnisse skalieren",
    "prompt": "Ein Zeichen steht für 5 Samen. Wie viele Samen zeigen 7 Zeichen? Zeige beide Skalen.",
    "hints": [
     "Ein Zeichen gehört immer zur gleichen Anzahl Samen.",
     "Schreibe passende Wertepaare; die beiden Skalen zählen verschiedene Einheiten."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-WORD-CHANGE": {
    "title": "Veränderung rekonstruieren",
    "goal": "Veränderung rekonstruieren",
    "prompt": "Nach dem Hinzufügen von 125 Karten liegen 480 Karten in einer Kiste. Wie viele lagen vorher darin?",
    "hints": [
     "Markiere die bekannte Menge und die gesuchte Größe.",
     "Zeige, wo der bekannte Teil im Ganzen liegt. Ein Mengenbalken kann die Beziehung zeigen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-WORD-COMBINE": {
    "title": "Teile und Ganzes",
    "goal": "Teile und Ganzes",
    "prompt": "Von 570 gesammelten Deckeln sind 235 blau. Wie viele sind nicht blau?",
    "hints": [
     "Markiere die bekannte Menge und die gesuchte Größe.",
     "Zeige, wo der bekannte Teil im Ganzen liegt. Ein Mengenbalken kann die Beziehung zeigen."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-WORD-COMPARE": {
    "title": "Mengen vergleichen",
    "goal": "Mengen vergleichen",
    "prompt": "Team A sammelt 684 Punkte. Das sind 127 mehr als Team B. Wie viele hat Team B?",
    "hints": [
     "Welches Team hat mehr? Zeichne für jedes Team einen Balken.",
     "Der kürzere Balken ist genau um den Unterschied kürzer."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-MULTISTEP": {
    "title": "Mehrere Schritte planen",
    "goal": "Mehrere Schritte planen",
    "prompt": "Drei Schachteln enthalten je 24 Stifte. Fünf Stifte werden abgegeben. Wie viele bleiben?",
    "hints": [
     "Baue zuerst die gleichen Gruppen und beschrifte die Zwischengröße.",
     "Erst danach wird die angegebene Menge abgegeben. Die Reihenfolge gehört zum Weg."
    ],
    "paper": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-PARTITION": {
    "title": "Ganze gleich teilen",
    "goal": "Ganze gleich teilen",
    "prompt": "Teile ein Rechteck in acht gleich große Teile und färbe drei davon.",
    "hints": [
     "Lege fest, was ein Ganzes ist. Alle Teile müssen gleich groß sein.",
     "Zähle ausgewählte Teile und alle Teile getrennt."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-READ": {
    "title": "Brüche lesen",
    "goal": "Brüche lesen",
    "prompt": "In einer Menge von zehn gleichwertigen Plättchen sind vier markiert. Welcher Bruch ist markiert? Baue eine passende Flächendarstellung.",
    "hints": [
     "Lege fest, was ein Ganzes ist. Alle Teile müssen gleich groß sein.",
     "Zähle ausgewählte Teile und alle Teile getrennt."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-COMPARE": {
    "title": "Brüche vergleichen",
    "goal": "Brüche vergleichen",
    "prompt": "Vergleiche 1/3 und 1/6. Welcher Anteil ist größer?",
    "hints": [
     "Die beiden Ganzen müssen gleich groß sein.",
     "Vergleiche die Länge eines Anteils auf derselben Einheitsstrecke."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-LINE": {
    "title": "Brüche auf der Zahlengeraden",
    "goal": "Brüche auf der Zahlengeraden",
    "prompt": "Zeige 7/4 und schreibe die gemischte Zahl.",
    "hints": [
     "Der Nenner bestimmt die Größe eines Stücks, der Zähler zählt Stücke.",
     "Bündle vollständige Ganze und halte die übrigen Stücke getrennt fest."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-EQUIV": {
    "title": "Gleichwertige Brüche",
    "goal": "Gleichwertige Brüche",
    "prompt": "Zeige, warum 3/5 und 6/10 gleich viel sind.",
    "hints": [
     "Halte die Gesamtlänge beim Weiterteilen gleich.",
     "Teile jedes alte Stück auf dieselbe Weise. Beobachte, was mit der Zahl der markierten Stücke passiert."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-FAIRSHARE": {
    "title": "Ganze und Reste verteilen",
    "goal": "Ganze und Reste verteilen",
    "prompt": "Acht gleich große Papierstreifen werden auf fünf Figuren gleich verteilt. Wie viel erhält jede?",
    "hints": [
     "Alle Personen müssen gleich viel bekommen.",
     "Du darfst verbleibende ganze Streifen in gleich große Stücke teilen. Notiere die Stückgröße."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-SHARE-COMPARE": {
    "title": "Verteilungen vergleichen",
    "goal": "Verteilungen vergleichen",
    "prompt": "Gruppe A teilt 6 Streifen auf 4 Figuren. Wie viele Streifen braucht Gruppe B für 8 Figuren bei gleichem Anteil?",
    "hints": [
     "Vergleiche zunächst die Zahl der Figuren in beiden Gruppen.",
     "Der Anteil je Figur soll gleich bleiben. Verändere die gesamte Streifenmenge passend zur Figurenzahl."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-UNIT-SUM": {
    "title": "Einheitsbrüche addieren",
    "goal": "Einheitsbrüche addieren",
    "prompt": "Lege sechs Fünftel und schreibe die passende wiederholte Addition.",
    "hints": [
     "Der Nenner bestimmt die Größe eines Stücks, der Zähler zählt Stücke.",
     "Bündle vollständige Ganze und halte die übrigen Stücke getrennt fest."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-GROUP-MULT": {
    "title": "Bruchgruppen multiplizieren",
    "goal": "Bruchgruppen multiplizieren",
    "prompt": "Vier Portionen enthalten jeweils 3/4 Becher. Wie viele Becher sind es zusammen?",
    "hints": [
     "Der Nenner bestimmt die Größe eines Stücks, der Zähler zählt Stücke.",
     "Bündle vollständige Ganze und halte die übrigen Stücke getrennt fest."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-FRAC-GROUP-DIV": {
    "title": "Bruchportionen zählen",
    "goal": "Bruchportionen zählen",
    "prompt": "Wie viele Viertelliter-Portionen passen in 2 Liter? Zeige die Portionen.",
    "hints": [
     "Der Nenner bestimmt die Größe eines Stücks, der Zähler zählt Stücke.",
     "Bündle vollständige Ganze und halte die übrigen Stücke getrennt fest."
    ],
    "paper": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-MONEY-COUNT": {
    "title": "Münzen zählen",
    "goal": "Münzen zählen",
    "prompt": "Ein Beispiel-Münzsatz hat Werte 1,2,5,10,20,50 Cent. Zähle 20+20+5+2 Cent.",
    "hints": [
     "Nennwert und Anzahl der Münzen sind verschiedene Dinge.",
     "Prüfe dieselbe Einheit und vergleiche verschiedene Zusammenstellungen. Beim Wechselgeld geht der Weg vom Preis zur Zahlung."
    ],
    "paper": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-MONEY-MAKE": {
    "title": "Geld auf mehrere Arten legen",
    "goal": "Geld auf mehrere Arten legen",
    "prompt": "Bilde 60 Cent mit 10-,20- und 50-Cent-Münzen auf zwei Arten. Welche braucht die wenigsten Münzen?",
    "hints": [
     "Nennwert und Anzahl der Münzen sind verschiedene Dinge.",
     "Prüfe dieselbe Einheit und vergleiche verschiedene Zusammenstellungen. Beim Wechselgeld geht der Weg vom Preis zur Zahlung."
    ],
    "paper": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-MONEY-ROUND": {
    "title": "Geld runden",
    "goal": "Geld runden",
    "prompt": "Im Beispiel wird der Gesamtbetrag auf 5 Cent gerundet. Wie wird 1,87 gerundet?",
    "hints": [
     "Finde zuerst die beiden benachbarten Vielfachen der verlangten Einheit.",
     "Die Mitte hilft beim Vergleichen der beiden Abstände. Bei gleicher Nähe gilt die angegebene Regel."
    ],
    "paper": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-MONEY-CHANGE": {
    "title": "Wechselgeld geben",
    "goal": "Wechselgeld geben",
    "prompt": "Ein Gegenstand kostet 65 Cent. Du gibst 90 Cent. Gib das Wechselgeld auf zwei Arten.",
    "hints": [
     "Nennwert und Anzahl der Münzen sind verschiedene Dinge.",
     "Prüfe dieselbe Einheit und vergleiche verschiedene Zusammenstellungen. Beim Wechselgeld geht der Weg vom Preis zur Zahlung."
    ],
    "paper": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-MONEY-BASKET": {
    "title": "Einkauf und Budget",
    "goal": "Einkauf und Budget",
    "prompt": "Du hast 20 Geldeinheiten. Zwei Artikel kosten 7 und 8. Reicht das Geld und wie viel bleibt?",
    "hints": [
     "Finde zuerst die Kosten aller Artikel zusammen.",
     "Vergleiche die Gesamtkosten mit dem Budget. Kennzeichne Rest und Fehlbetrag passend."
    ],
    "paper": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-CORE": {
    "title": "Musterkern finden",
    "goal": "Musterkern finden",
    "prompt": "Markiere den kleinsten Kern in Kreis–Kreis–Dreieck–Kreis–Kreis–Dreieck.",
    "hints": [
     "Suche eine möglichst kurze Folge, die sich vollständig wiederholt.",
     "Beim Übertragen müssen gleiche Ausgangszeichen gleiche neue Zeichen erhalten."
    ],
    "paper": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-TRANSLATE": {
    "title": "Muster übertragen",
    "goal": "Muster übertragen",
    "prompt": "Zeige das Muster 2, 2, 5, 2, 2, 5 auf andere Art, mit demselben Kern.",
    "hints": [
     "Suche eine möglichst kurze Folge, die sich vollständig wiederholt.",
     "Beim Übertragen müssen gleiche Ausgangszeichen gleiche neue Zeichen erhalten."
    ],
    "paper": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-OPERATE": {
    "title": "Rechenmuster ausführen",
    "goal": "Rechenmuster ausführen",
    "prompt": "Starte bei 4 und wiederhole +5, −2. Schreibe die nächsten sechs Werte.",
    "hints": [
     "Beachte, welche Rechenkarte als Nächstes an der Reihe ist.",
     "Die Operationen wechseln; derselbe Sprung wird nicht immer direkt wiederholt."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-FUNCTION": {
    "title": "Zahlenmaschine",
    "goal": "Zahlenmaschine",
    "prompt": "Eine Maschine macht aus 12 die 19 und aus 20 die 27. Finde eine passende Additionsregel und begründe sie an beiden Paaren. Bestimme danach die Ausgabe zu Eingabe 35 und die Eingabe zu Ausgabe 48.",
    "hints": [
     "Vergleiche bei beiden Paaren Eingabe und Ausgabe. Welche Additionszahl könnte zu beiden passen?",
     "Prüfe deinen Vorschlag zuerst an beiden gegebenen Paaren. Für eine gesuchte Eingabe kannst du deine Additionsregel rückgängig machen."
    ],
    "paper": "Zeichne eine Eingabe-Ausgabe-Tabelle mit den beiden gegebenen Paaren. Notiere eine passende Additionszahl und begründe an beiden Paaren, warum sie passt. Bestimme danach die fehlende Ausgabe und Eingabe mit Vorwärts- und Umkehrrechnung. Besprich deine Begründung mit einer erwachsenen Person.",
    "assessmentBoundary": "Die Additionszahl und deine Rechenwerte werden geprüft. Deine freie Begründung wird gemeinsam besprochen."
   },
   "G3-PAT-GROW": {
    "title": "Wachsende Figuren",
    "goal": "Wachsende Figuren",
    "prompt": "Figur 1 hat 3 Plättchen, jede nächste Figur 3 mehr. Wie viele haben die Figuren 1 bis 4?",
    "hints": [
     "Die Termnummer bezeichnet die Figur, der Termwert ihre Menge.",
     "Baue die nächste Stufe aus der vorherigen und derselben zusätzlichen Gruppe."
    ],
    "paper": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-PREDICT": {
    "routes": {"function-table": "Mit Gruppen und Rest rechnen"},
    "title": "Ferne Position vorhersagen",
    "goal": "Ferne Position vorhersagen",
    "prompt": "Im wiederholten Kern Stern–Kreis–Kreis: Welches Zeichen steht an Position 20? Begründe ohne 20 Zeichen zu zeichnen.",
    "hints": [
     "Bündle vollständige Kerne, statt alle Zeichen zu zeichnen.",
     "Bestimme danach die Position im verbleibenden Kern. Die erste Position heißt 1."
    ],
    "paper": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-PAT-RELATIONS": {
    "title": "Zahlensatzmuster",
    "goal": "Zahlensatzmuster",
    "prompt": "Setze 420+8=428,421+7=428 fort. Was bleibt gleich und was ändert sich?",
    "hints": [
     "Verfolge jede Veränderung auf beiden Seiten des Pluszeichens.",
     "Was passiert mit dem Ganzen, wenn du genau eine Einheit zwischen den Teilen verschiebst?"
    ],
    "paper": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-ALG-UNKNOWN": {
    "title": "Unbekannte Zahl",
    "goal": "Unbekannte Zahl",
    "prompt": "Löse n+36=80. Zeige durch Einsetzen, dass dein Wert passt.",
    "hints": [
     "Das Symbol steht für die gesuchte Teilmenge.",
     "Setze deinen eigenen Wert ein und vergleiche beide Seiten."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-ALG-BALANCE": {
    "title": "Gleichungen ausgleichen",
    "goal": "Gleichungen ausgleichen",
    "prompt": "Ergänze 18+7=20+□ und prüfe 4×6=30−6.",
    "hints": [
     "Das Gleichheitszeichen vergleicht zwei Werte.",
     "Berechne beide Seiten getrennt. Verschiedene Rechnungen können denselben Endwert haben."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-ALG-VARIABLE": {
    "title": "Veränderliche Größen",
    "goal": "Veränderliche Größen",
    "prompt": "Jedes Fahrrad hat 2 Räder. Nutze b für die Zahl der Fahrräder und ergänze die Tabelle für b=2,4,7.",
    "hints": [
     "b darf in jeder Tabellenzeile einen anderen Wert haben.",
     "Die feste Zahl und die Rechenart bleiben für alle Zeilen gleich."
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-NUM-USES": {
    "title": "Zahlen im Alltag",
    "goal": "Zahlen im Alltag",
    "prompt": "Auf einer Modellschachtel steht „24 Stifte“. Was zählt die 24? Nenne eine Frage, bei der dir diese Angabe hilft.",
    "hints": [
     "Was wird gezählt? Verbinde die Zahl mit genau dieser Einheit.",
     "Stelle eine Frage, bei der die Mengenangabe beim Planen oder Vergleichen hilft."
    ],
    "paper": "Suche mit einer erwachsenen Person eine echte Mengenangabe auf einer Schachtel. Lies Zahl und Einheit, stelle eine passende Frage und zeige, wozu die Angabe hilft. Das Modellbeispiel ist keine beobachtete Alltagshandlung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   },
   "G3-OPS-ESTIMATE": {
    "title": "Ergebnisse schätzen",
    "goal": "Ergebnisse schätzen",
    "prompt": "Schätze 426+287, indem du jeden Summanden auf den nächsten Hunderter rundest. Wofür hilft dir die Schätzung?",
    "hints": [
     "Runde jeden Summanden einzeln mit der verlangten Genauigkeit.",
     "Kennzeichne die Rechnung mit gerundeten Zahlen als Schätzung. Wozu ist die Größenordnung nützlich?"
    ],
    "paper": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
    "assessmentBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen."
   }
  },
  "feedback": {
   "nmg-need": "Ergänze die noch leeren Felder oder baue zuerst deine Darstellung.",
   "nmg-invalid": "Diese Eingabe passt hier nicht. Nutze eine ganze Zahl im angegebenen Werkzeugbereich.",
   "nmg-revise": "Prüfe deine Einträge am Auftrag und an deiner Darstellung.",
   "nmg-match": "Diese Antwort und die geprüfte Darstellung passen zusammen.",
   "nmg-discuss": "Deine Bearbeitung ist zum Besprechen bereit. Erkläre, warum dein Weg passt.",
   "nmg-answer": "Trage dein Ergebnis selbst ein; es wird nicht vom Werkzeug übernommen.",
   "nmg-exchange": "Prüfe den Tausch: zehn kleinere Einheiten sind eine größere. Der Gesamtwert bleibt gleich.",
   "nmg-subtract": "Tausche bei Bedarf zuerst. Ziehe in jeder Stelle genau die vorgegebene Menge ab.",
   "nmg-path": "Prüfe Start, Richtung und Summe deiner Sprünge. Ein einzelner Ergebnissprung zeigt die Zerlegung noch nicht.",
   "nmg-bridge": "Dein Weg braucht einen selbst gesetzten Landepunkt auf dem nächsten Zehner.",
   "nmg-fill-up": "Springe zuerst genau bis zum nächsten Hunderter.",
   "nmg-by-place": "Zerlege die zweite Zahl in Hunderter, Zehner und Einer. Jeder Sprung gehört zu einer Stelle.",
   "nmg-compensate": "Zeige den vereinfachten Schritt und danach den passenden Ausgleich in der Gegenrichtung.",
   "nmg-limit": "Für dieses Werkzeug ist die Grenze erreicht. Nimm einen Schritt zurück oder wähle größere sinnvolle Schritte.",
   "nmg-equalGroups": "Verteile die gesamte Menge und prüfe, ob die Gruppen gleich groß sind.",
   "nmg-fraction": "Halte das Ganze gleich. Prüfe Teilgröße, Zahl aller Teile und ausgewählte Teile getrennt.",
   "nmg-coins": "Prüfe Nennwerte und Beträge. Die beiden Darstellungen sollen verschieden sein.",
   "nmg-minimal": "Vergleiche auch die Anzahl der Münzen. Mit diesem Münzsatz ist eine kürzere Darstellung möglich.",
   "nmg-sequence": "Wende dieselbe angegebene Regel an jedem Schritt an.",
   "nmg-method": "Ergänze deine Begründung. Eine passende Endzahl allein prüft den Rechenweg nicht.",
   "nmg-paper": "Besprich deine tatsächliche Zeichnung oder Materialhandlung mit einer erwachsenen Person.",
   "nmg-function-rule-needed": "Trage zuerst deinen Vorschlag für eine passende Additionszahl ein.",
   "nmg-function-rule-revise": "Prüfe beide Paare: Passt dieselbe Additionszahl jeweils von der Eingabe zur Ausgabe?",
   "nmg-function-reason-needed": "Erkläre, warum dein Regelvorschlag zu beiden Paaren passt. Deine Begründung wird gemeinsam besprochen.",
   "nmg-function-values-needed": "Nutze deinen Regelvorschlag für die fehlende Ausgabe und die fehlende Eingabe.",
   "nmg-function-values-revise": "Die Additionszahl passt zu beiden Paaren. Prüfe jetzt deine fehlende Ausgabe und Eingabe mit dieser Regel.",
   "nmg-function-inverse-needed": "Ergänze auch die Vorwärts- und Umkehrrechnung.",
   "nmg-function-inverse-revise": "Die Regel und die Ein- und Ausgaben passen. Prüfe noch deine Vorwärts- und Umkehrrechnung.",
   "nmg-function-discuss": "Die Additionszahl passt zu beiden Paaren, und deine Ein- und Ausgaben stimmen damit überein. Besprich deine Begründung mit einer erwachsenen Person."
  },
  "nmg": {
   "frameShow": "Zehnerfeld als Hilfe zeigen",
   "exampleFirst": "Schau dir zuerst dieses Beispiel an:",
   "exampleTooMuch": "50 ist 1 mehr als 49. Also 1 wieder wegnehmen.",
   "splitFirst": "Ist das noch schwer?",
   "splitPractice": "Erst Zerlegen üben",
   "frameHide": "Zehnerfeld ausblenden",
   "frameState": "{here} liegen da. {wait} kommen noch dazu.",
   "fillUp": "Springe zuerst bis {n}. Rechne dann den Rest dazu.",
   "byPlace": "Zerlege {n} in Hunderter, Zehner und Einer. Springe mit jedem Teil einzeln.",
   "difference": "Unterschied",
   "tapOrder": "Tippe die Zahlen in dieser Reihenfolge an.",
   "answer": "Meine Antwort",
   "check": "Meine Antwort prüfen",
   "undo": "Schritt zurück",
   "reset": "Diesen Weg neu beginnen",
   "add": "Hinzufügen",
   "remove": "Wegnehmen",
   "build": "Darstellung bauen",
   "group": "10 bündeln",
   "split": "1 entbündeln",
   "combine": "Zweite Zahl dazulegen",
   "take": "Einheit abziehen",
   "units": [
    "Hunderter",
    "Zehner",
    "Einer"
   ],
   "place4": [
    "Tausender",
    "Hunderter",
    "Zehner",
    "Einer"
   ],
   "value": "Wert",
   "first": "Erste Darstellung",
   "second": "Zweite Darstellung",
   "number": "Zahl",
   "digit": "Ziffer",
   "position": "Position",
   "choose": "Auswählen",
   "up": "Nach links",
   "down": "Nach rechts",
   "ascending": "Von klein nach groß",
   "nearest": "Näher am Bezugspunkt",
   "distance": "Abstand",
   "lower": "Unterer Nachbar",
   "upper": "Oberer Nachbar",
   "midpoint": "Mitte",
   "rounded": "Gerundeter Wert",
   "precision": "Bündelgröße / Rundungseinheit",
   "rule": "Regel",
   "roundRule": "Bei gleicher Nähe wird aufgerundet.",
   "pair": "Ein Paar bilden",
   "merge": "Die beiden Reste paaren",
   "pairs": "Paare",
   "leftovers": "Ungepaarte Plättchen",
   "odd": "Ungerade",
   "even": "Gerade",
   "classification": "Gerade oder ungerade?",
   "method": "Erkläre deinen Weg",
   "methodBoundary": "Zahl und Darstellung werden geprüft. Deine Erklärung wird gemeinsam besprochen.",
   "jump": "Mein nächster Sprung (auch negativ)",
   "append": "Sprung setzen",
   "start": "Start",
   "ownStart": "Meine Startzahl",
   "jumpLimit": "Bis zu 24 eigene Sprünge. Rücksprünge sind auch zum Ausgleichen möglich.",
   "operation": "Rechenzeichen",
   "operand": "Zahl für diesen Schritt",
   "stepResult": "Mein Zwischenergebnis",
   "addStep": "Rechenschritt anfügen",
   "steps": "Meine Schritte",
   "row": "Reihe",
   "rows": "Anzahl Reihen",
   "columns": "Plättchen je Reihe",
   "splitAt": "Nach wie vielen Spalten teilen?",
   "subtotal": "Teilprodukt / Zwischensumme",
   "total": "Gesamt",
   "factor": "Faktor",
   "equation": "Gleichung",
   "carry": "Übertrag in die nächste Spalte",
   "exchangeCounts": "Meine Mengen nach dem Tausch, vor dem Abziehen",
   "resultDigits": "Ergebnis je Stelle",
   "reserve": "Noch zu verteilen",
   "deal": "Eine Runde verteilen",
   "person": "Person",
   "bowl": "Schale / Päckchen",
   "oneHere": "Ein Stück hierhin",
   "pack": "Ein Päckchen abteilen",
   "size": "Stücke je Päckchen",
   "double": "Verdoppeln",
   "halve": "Halbieren",
   "forward": "Vorwärtskette",
   "backward": "Rückwärtskette",
   "symbols": "Zeichen",
   "seeds": "Samen",
   "convert": "Ein Zeichen in Samen tauschen",
   "whole": "Das Ganze",
   "known": "Bekannter Teil",
   "missing": "Gesuchter Teil",
   "bar": "Mein Mengenbalken",
   "boxes": "Schachteln",
   "giveAway": "Ein Stück abgeben",
   "numerator": "Zähler: ausgewählte Einheiten",
   "denominator": "Nenner: gleich große Teile je Ganzem",
   "shade": "Teil färben oder entfärben",
   "wholeNumber": "Ganze in der gemischten Zahl",
   "remainder": "Restzähler",
   "addPiece": "Ein Bruchstück dazulegen",
   "removePiece": "Ein Bruchstück zurücknehmen",
   "comparison": "Vergleichszeichen",
   "refine": "Jedes Teilstück weiter teilen",
   "refinement": "Teile je bisherigem Teil",
   "partition": "Gleich teilen",
   "unitFraction": "Bruchstück",
   "selection": "Meine Auswahl",
   "portion": "Eine Portion dazulegen",
   "fractionTarget": "Angegebene Brüche",
   "givenCoins": "Gegebene Münzen",
   "coinSet": "Nennwerte dieses Beispiel-Münzsatzes",
   "cent": "Cent",
   "currency": "Geldeinheiten",
   "countCoin": "Münze als gezählt markieren",
   "sortCoins": "Nach Nennwert sortieren",
   "coinCount": "Münzanzahl",
   "fewest": "Welche Darstellung hat die wenigsten Münzen?",
   "price": "Preis",
   "payment": "Gegeben",
   "budget": "Budget",
   "enough": "Reicht das Geld?",
   "yes": "Ja",
   "no": "Nein",
   "cost": "Kosten",
   "left": "Rest oder Fehlbetrag",
   "pay": "Eine Geldeinheit zuordnen",
   "tile": "Plättchen",
   "core": "Länge meines kleinsten Kerns",
   "repeat": "Kern wiederholen",
   "circle": "Kreis",
   "triangle": "Dreieck",
   "star": "Stern",
   "square": "Quadrat",
   "clap": "Klatschen",
   "tap": "Tippen",
   "turn": "Drehen",
   "step": "Schritt",
   "input": "Eingabe",
   "output": "Ausgabe",
   "figure": "Figur",
   "termPosition": "Termnummer",
   "termValue": "Termwert",
   "blocks": "Vollständige Kerngruppen",
   "offset": "Position im Restkern (1, 2, …)",
   "transfer": "Eine Einheit von rechts nach links",
   "record": "Diesen Zustand festhalten",
   "constant": "Was bleibt gleich?",
   "substitute": "Mein eingesetzter Wert für n",
   "equal": "Gleich",
   "unequal": "Ungleich",
   "variable": "Veränderliche Eingabe b",
   "fixedFactor": "Feste Zahl",
   "item": "Gezählte Einheit",
   "purpose": "Wobei hilft diese Angabe?",
   "pencils": "Stifte / einzelne Gegenstände",
   "packages": "Schachteln",
   "days": "Tage",
   "sharing": "Für jede Figur ein Stück planen",
   "temperature": "Die Temperatur ablesen",
   "question": "Meine passende Frage",
   "approximate": "Schätzung",
   "exact": "Exaktes Ergebnis",
   "kind": "Welche Art Ergebnis ist dies?",
   "notes": "Meine Notizen oder Skizzenbeschreibung",
   "paperBoundary": "Zeige Material, Zeichnung und Begründung einer erwachsenen Person. Die reale Tätigkeit wird hier nicht automatisch bewertet.",
   "paperTask": "Bearbeite denselben Auftrag mit denselben Ausgangsdaten.",
   "workedReason": "Die Darstellung zeigt einen möglichen Weg. Andere passende Wege sind möglich.",
   "chosenState": "Darstellung mit Stellenwertmaterial",
   "empty": "Noch keine eigenen Schritte.",
   "roundCoins": "Lege beide Nachbarbeträge in getrennte Schalen.",
   "plot": "Meine Position markieren",
   "explain": "Warum passt das?",
   "descending": "Von groß nach klein",
   "between": "Zwischen den anderen beiden",
   "functionRuleNumber": "Meine passende Additionszahl",
   "functionRuleReason": "Warum passt dein Regelvorschlag zu beiden Paaren?",
   "functionRuleFirst": "Trage zuerst eine passende Additionszahl ein und begründe deinen Vorschlag. Danach kannst du die fehlenden Werte eintragen.",
   "functionRuleBoundary": "Die Additionszahl und deine Rechenwerte werden geprüft. Deine freie Begründung wird gemeinsam besprochen."
  }
 },
 "en": {
  "routes": {
   "material": "Place-value materials",
   "chart": "Place-value chart",
   "digit-cards": "Digit cards",
   "number-cards": "Number cards",
   "positions": "Positions and distances",
   "equations": "Build number sentences",
   "jumps": "My own jumps",
   "fill-up": "First to the next hundred",
   "by-place": "Add by place value",
   "sequence": "Sequence table",
   "round-line": "Neighbors and midpoint",
   "round-material": "Compare bundles",
   "pairing": "Make pairs",
   "pair-grid": "Pairs on ten-frames",
   "ten-frame": "Fill ten-frames",
   "count-up": "Count up",
   "columns": "Columns and exchange notes",
   "part-whole": "Build parts and whole",
   "array": "Dot array",
   "groups": "Build groups",
   "product-grid": "Partial-product grid",
   "ratio-lines": "Two related scales",
   "area": "Partition and shade an area",
   "strips": "Fraction strips",
   "set": "Build a set fraction",
   "fraction-line": "Fraction number line",
   "fraction-groups": "Share among people",
   "coins": "Build with coins",
   "coin-counts": "Compare coin counts",
   "checkout": "From price to payment",
   "tiles": "Pattern tiles",
   "actions": "Action cards",
   "function-table": "Value table",
   "number-line": "Equal endpoints",
   "code-cards": "Variable in operation cards",
   "context-cards": "Connect number and unit",
   "paper": "On paper / with real materials"
  },
  "types": {
   "G3-NUM-READ": {
    "title": "Read numbers",
    "goal": "Read numbers",
    "prompt": "Write “six hundred seven” as a numeral and show it on a place-value chart.",
    "hints": [
     "Compare the places. What is one piece in each column worth?",
     "An exchange must preserve the total. Ten smaller pieces replace one larger piece."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-RENAME": {
    "title": "Rename numbers",
    "goal": "Rename numbers",
    "prompt": "Build 352. Exchange one hundred for tens and record both representations.",
    "hints": [
     "Compare the places. What is one piece in each column worth?",
     "An exchange must preserve the total. Ten smaller pieces replace one larger piece."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-DIGIT": {
    "title": "Digits and place value",
    "goal": "Digits and place value",
    "prompt": "What values do the two 4s have in 404? Show the difference.",
    "hints": [
     "Look at the digit’s column, not just its symbol.",
     "Build each repeated digit with pieces of its own size.",
     "Zero keeps a column empty. Moving one column changes the value by a factor of ten."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-ORDER": {
    "title": "Order numbers",
    "goal": "Order numbers",
    "prompt": "Order 468, 486 and 406 from least to greatest and from greatest to least. Which is between the other two? Which is closer to 500: 468 or 486?",
    "hints": [
     "Compare the highest differing place first.",
     "For closeness, use the distance to the benchmark, not the order of the digits."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-CONSTRAIN": {
    "title": "Build constrained numbers",
    "goal": "Build constrained numbers",
    "prompt": "Use 2, 0, 7 and 5 once each to make the smallest four-digit number.",
    "hints": [
     "The first digit of a four-digit number cannot be zero.",
     "After each choice, compare the remaining digits by their place-value contributions."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-CHANGE": {
    "title": "Change place-value amounts",
    "goal": "Change place-value amounts",
    "prompt": "Change 674 to 604 with one subtraction. What quantity do you remove?",
    "hints": [
     "Compare the places. What is one piece in each column worth?",
     "An exchange must preserve the total. Ten smaller pieces replace one larger piece."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-COUNT": {
    "title": "Count in steps",
    "goal": "Count in steps",
    "prompt": "Start at 150 and count in steps of 200 up to 950.",
    "hints": [
     "Every jump has the same size. The start is not a jump.",
     "Check every transition, including across a hundred or thousand boundary."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-ROUND": {
    "title": "Round numbers",
    "goal": "Round numbers",
    "prompt": "Round 364 to the nearest ten and hundred. Show the neighbors and midpoint for each.",
    "hints": [
     "First find the two neighboring multiples of the requested unit.",
     "The midpoint helps compare the two distances. At a tie, use the stated rule."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-PARITY": {
    "title": "Odd and even",
    "goal": "Odd and even",
    "prompt": "Arrange 23 counters in pairs. Is 1423 odd or even for the same reason?",
    "hints": [
     "Make pairs. Does anything remain without a partner?",
     "With two sets, two single leftovers can form a new pair together."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-PARITY-RULE": {
    "title": "Explain parity rules",
    "goal": "Explain parity rules",
    "prompt": "Without calculating the sum, is 37+25 even? Show how two leftovers fit together. Also extend the same-parity sequence 37, 39, … by two terms.",
    "hints": [
     "Make pairs. Does anything remain without a partner?",
     "With two sets, two single leftovers can form a new pair together."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-FACT-EXTEND": {
    "title": "Extend number facts",
    "goal": "Extend number facts",
    "prompt": "Use 7+2=9 to solve 70+20 and 107+2.",
    "hints": [
     "What unit does the small number fact count?",
     "In the related calculation, some places change and others stay the same."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-PARTITION": {
    "title": "Partition to calculate",
    "goal": "Partition to calculate",
    "prompt": "Calculate 326+142 by partitioning. Show which parts you combine.",
    "hints": [
     "Partition the change into steps you choose.",
     "You can overshoot a friendly bundle and compensate by jumping back. Check the total change."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-BRIDGE": {
    "title": "Bridge a ten",
    "goal": "Bridge a ten",
    "prompt": "Calculate 46+8 by bridging to the next ten.",
    "hints": [
     "How many are missing to the next full ten?",
     "Split the number you are adding: first the part up to the ten, then the rest."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-COMPENSATE": {
    "title": "Compensate",
    "goal": "Compensate",
    "prompt": "Calculate 58+29 using 58+30. What must happen afterwards?",
    "hints": [
     "Partition the change into steps you choose.",
     "You can overshoot a friendly bundle and compensate by jumping back. Check the total change."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-REORDER": {
    "title": "Reorder efficiently",
    "goal": "Reorder efficiently",
    "prompt": "Reorder 18+7+2+3 efficiently and explain why the value stays the same.",
    "hints": [
     "Every number card must occur exactly once.",
     "Find two useful pairs. Explain why reordering this addition preserves the quantity."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-STRATEGY": {
    "title": "Compare strategies",
    "goal": "Compare strategies",
    "prompt": "Solve 298+146 in two ways. Which method uses its closeness to 300?",
    "hints": [
     "Which number is very close to a full hundred?",
     "Also work it out with hundreds, tens and ones. Which way takes fewer steps?"
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-LINE-ADD": {
    "title": "Addition jumps",
    "goal": "Addition jumps",
    "prompt": "Calculate 137+26. Show your way.",
    "hints": [
     "Partition the change into steps you choose.",
     "You can overshoot a friendly bundle and compensate by jumping back. Check the total change."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-LINE-SUB": {
    "title": "Subtraction jumps",
    "goal": "Subtraction jumps",
    "prompt": "Show 83−27 by jumping back and by counting up from 27 to 83.",
    "hints": [
     "Partition the change into steps you choose.",
     "You can overshoot a friendly bundle and compensate by jumping back. Check the total change."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-COLUMN-ADD": {
    "title": "Column addition",
    "goal": "Column addition",
    "prompt": "Add 268+157. Show where regrouping occurs.",
    "hints": [
     "Align equal units in the same columns.",
     "Add the quantities in the same column. Can you exchange ten pieces for one in the next place?"
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-COLUMN-SUB": {
    "title": "Column subtraction",
    "goal": "Column subtraction",
    "prompt": "Calculate 604−278 using a place-value chart and explain each exchange.",
    "hints": [
     "Align equal units in the same columns.",
     "If a unit is missing, exchange from the next column without changing the value. Record the exchange."
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-INVERSE-ADD": {
    "title": "Addition–subtraction families",
    "goal": "Addition–subtraction families",
    "prompt": "Use 38, 17 and 55 to build a complete addition–subtraction fact family.",
    "hints": [
     "Use the same three numbers in every equation.",
     "A whole can be built from its parts or reduced by one part."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-INVERSE-MULT": {
    "title": "Multiplication–division families",
    "goal": "Multiplication–division families",
    "prompt": "Build a multiplication–division family from 6, 8 and 48.",
    "hints": [
     "Use the same three numbers in every equation.",
     "A whole can be built from its parts or reduced by one part."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-FACT-MULT": {
    "title": "Derive multiplication facts",
    "goal": "Derive multiplication facts",
    "prompt": "Show 7×5 and its related division fact. Use 7×10 if helpful.",
    "hints": [
     "Distinguish the number of rows from the number in each row.",
     "The same array can be read in two directions."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-GROUP-MULT": {
    "title": "Multiply equal groups",
    "goal": "Multiply equal groups",
    "prompt": "4 rows of 7 counters: how many are there? Write two matching multiplication equations.",
    "hints": [
     "Distinguish the number of rows from the number in each row.",
     "The same array can be read in two directions."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-DIV-SHARE": {
    "title": "Share equally",
    "goal": "Share equally",
    "prompt": "Share 32 counters equally among 4 bowls. How many are in each?",
    "hints": [
     "What is given: the number of groups or the size of each group?",
     "Check the total and the equality of the groups separately."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-DIV-GROUP": {
    "title": "Make equal-sized packs",
    "goal": "Make equal-sized packs",
    "prompt": "Pack 42 cards into groups of 6. How many packs are made?",
    "hints": [
     "What is given: the number of groups or the size of each group?",
     "Check the total and the equality of the groups separately."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-DOUBLE-HALVE": {
    "title": "Double and halve",
    "goal": "Double and halve",
    "prompt": "Calculate 18×4 by doubling twice and 72÷4 by halving twice.",
    "hints": [
     "Double the quantity twice in succession.",
     "On the way back, undo each step by halving."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-SPLIT-MULT": {
    "title": "Connect partial products",
    "goal": "Connect partial products",
    "prompt": "Solve 4×23 using 4×20 and 4×3. Show the partial products.",
    "hints": [
     "The two partial widths make the whole width.",
     "For each partial array, use rows times columns. Then combine the partial products."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-RATIO": {
    "title": "Scale ratios",
    "goal": "Scale ratios",
    "prompt": "One symbol represents 5 seeds. How many seeds do 7 symbols represent? Show both scales.",
    "hints": [
     "Each symbol always represents the same number of seeds.",
     "Write matching pairs; the two scales count different units."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-WORD-CHANGE": {
    "title": "Reconstruct a change",
    "goal": "Reconstruct a change",
    "prompt": "After 125 cards are added, a box holds 480 cards. How many were there before?",
    "hints": [
     "Identify the known quantity and what is unknown.",
     "Show where the known part lies in the whole. A bar can show the relationship."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-WORD-COMBINE": {
    "title": "Parts and whole",
    "goal": "Parts and whole",
    "prompt": "Of 570 collected lids, 235 are blue. How many are not blue?",
    "hints": [
     "Identify the known quantity and what is unknown.",
     "Show where the known part lies in the whole. A bar can show the relationship."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-WORD-COMPARE": {
    "title": "Compare quantities",
    "goal": "Compare quantities",
    "prompt": "Team A scores 684 points, 127 more than Team B. How many points does Team B score?",
    "hints": [
     "Which team has more? Draw one bar for each team.",
     "The shorter bar is shorter by exactly the difference."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-MULTISTEP": {
    "title": "Plan multiple steps",
    "goal": "Plan multiple steps",
    "prompt": "Three boxes contain 24 pencils each. Five pencils are given away. How many remain?",
    "hints": [
     "Build the equal groups first and name the intermediate quantity.",
     "Only then give away the stated quantity. The order is part of the method."
    ],
    "paper": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-PARTITION": {
    "title": "Partition a whole",
    "goal": "Partition a whole",
    "prompt": "Partition a rectangle into eight equal parts and shade three.",
    "hints": [
     "Decide what counts as one whole. All parts must be equal.",
     "Count selected parts and all parts separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-READ": {
    "title": "Read fractions",
    "goal": "Read fractions",
    "prompt": "Four of ten equal-status counters are marked. What fraction is marked? Build a matching area model.",
    "hints": [
     "Decide what counts as one whole. All parts must be equal.",
     "Count selected parts and all parts separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-COMPARE": {
    "title": "Compare fractions",
    "goal": "Compare fractions",
    "prompt": "Compare 1/3 and 1/6. Which share is larger?",
    "hints": [
     "The two wholes must be equal in size.",
     "Compare each share on the same unit length."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-LINE": {
    "title": "Fractions on a number line",
    "goal": "Fractions on a number line",
    "prompt": "Show 7/4 and write the mixed number.",
    "hints": [
     "The denominator determines piece size; the numerator counts pieces.",
     "Group complete wholes and record the leftover pieces separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-EQUIV": {
    "title": "Equivalent fractions",
    "goal": "Equivalent fractions",
    "prompt": "Show why 3/5 and 6/10 represent the same amount.",
    "hints": [
     "Keep the total length unchanged when subdividing.",
     "Subdivide every old piece in the same way. Observe what happens to the number of shaded pieces."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-FAIRSHARE": {
    "title": "Share wholes and remainders",
    "goal": "Share wholes and remainders",
    "prompt": "Share eight equal paper strips equally among five figures. How much does each receive?",
    "hints": [
     "Each person must receive the same amount.",
     "You may partition remaining whole strips into equal pieces. Record each piece’s size."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-SHARE-COMPARE": {
    "title": "Compare equal shares",
    "goal": "Compare equal shares",
    "prompt": "Group A shares 6 strips among 4 figures. How many strips does group B need for 8 figures to get the same share?",
    "hints": [
     "First compare the numbers of figures in the two groups.",
     "The share per figure must stay the same. Change the total number of strips to match the number of figures."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-UNIT-SUM": {
    "title": "Add unit fractions",
    "goal": "Add unit fractions",
    "prompt": "Build six fifths and write the matching repeated addition.",
    "hints": [
     "The denominator determines piece size; the numerator counts pieces.",
     "Group complete wholes and record the leftover pieces separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-GROUP-MULT": {
    "title": "Multiply fractional groups",
    "goal": "Multiply fractional groups",
    "prompt": "Four portions each contain 3/4 of a cup. How many cups is that altogether?",
    "hints": [
     "The denominator determines piece size; the numerator counts pieces.",
     "Group complete wholes and record the leftover pieces separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-FRAC-GROUP-DIV": {
    "title": "Count fractional portions",
    "goal": "Count fractional portions",
    "prompt": "How many quarter-liter portions fit into 2 liters? Show the portions.",
    "hints": [
     "The denominator determines piece size; the numerator counts pieces.",
     "Group complete wholes and record the leftover pieces separately."
    ],
    "paper": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-MONEY-COUNT": {
    "title": "Count coins",
    "goal": "Count coins",
    "prompt": "A sample coin set has denominations 1, 2, 5, 10, 20, 50 cents. Total 20+20+5+2 cents.",
    "hints": [
     "A denomination and a number of coins are different things.",
     "Keep the unit the same and compare different combinations. For change, count from price to payment."
    ],
    "paper": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-MONEY-MAKE": {
    "title": "Make money in different ways",
    "goal": "Make money in different ways",
    "prompt": "Make 60 cents in two ways using 10-, 20- and 50-cent coins. Which uses the fewest coins?",
    "hints": [
     "A denomination and a number of coins are different things.",
     "Keep the unit the same and compare different combinations. For change, count from price to payment."
    ],
    "paper": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-MONEY-ROUND": {
    "title": "Round cash amounts",
    "goal": "Round cash amounts",
    "prompt": "In this example, the total is rounded to the nearest 5 cents. How is 1.87 rounded?",
    "hints": [
     "First find the two neighboring multiples of the requested unit.",
     "The midpoint helps compare the two distances. At a tie, use the stated rule."
    ],
    "paper": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-MONEY-CHANGE": {
    "title": "Give change",
    "goal": "Give change",
    "prompt": "An item costs 65 cents and you pay 90 cents. Give the change in two ways.",
    "hints": [
     "A denomination and a number of coins are different things.",
     "Keep the unit the same and compare different combinations. For change, count from price to payment."
    ],
    "paper": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-MONEY-BASKET": {
    "title": "Shopping and budget",
    "goal": "Shopping and budget",
    "prompt": "You have 20 currency units. Two items cost 7 and 8. Is that enough and how much remains?",
    "hints": [
     "Find the total cost of all items first.",
     "Compare the cost with the budget. Distinguish money left from a shortfall."
    ],
    "paper": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-CORE": {
    "title": "Find the repeating core",
    "goal": "Find the repeating core",
    "prompt": "Mark the smallest core in circle–circle–triangle–circle–circle–triangle.",
    "hints": [
     "Look for the shortest sequence that repeats completely.",
     "In a translation, equal source symbols must receive equal new symbols."
    ],
    "paper": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-TRANSLATE": {
    "title": "Translate a pattern",
    "goal": "Translate a pattern",
    "prompt": "Show the pattern 2, 2, 5, 2, 2, 5 in another way, with the same core.",
    "hints": [
     "Look for the shortest sequence that repeats completely.",
     "In a translation, equal source symbols must receive equal new symbols."
    ],
    "paper": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-OPERATE": {
    "title": "Follow operation patterns",
    "goal": "Follow operation patterns",
    "prompt": "Start at 4 and repeat +5, −2. Write the next six values.",
    "hints": [
     "Watch which operation card comes next.",
     "The operations alternate; the same jump is not repeated every time."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-FUNCTION": {
    "title": "Function machine",
    "goal": "Function machine",
    "prompt": "A machine maps 12 to 19 and 20 to 27. Find a matching addition rule and explain why it fits both pairs. Then find the output for input 35 and the input for output 48.",
    "hints": [
     "Compare the input and output in both pairs. What addition number could fit both?",
     "Check your proposal against both given pairs first. For a missing input, you can undo your addition rule."
    ],
    "paper": "Draw an input–output table with the two given pairs. Write a matching addition number and explain why it fits both pairs. Then find the missing output and input using the forward and inverse calculations. Discuss your explanation with a grown-up.",
    "assessmentBoundary": "The addition number and your calculation values can be checked. Discuss your written explanation together."
   },
   "G3-PAT-GROW": {
    "title": "Growing figures",
    "goal": "Growing figures",
    "prompt": "Figure 1 has 3 tiles and each next figure has 3 more. How many do figures 1 to 4 have?",
    "hints": [
     "The term position names a figure; the term value counts its elements.",
     "Build the next stage from the previous one and the same added group."
    ],
    "paper": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-PREDICT": {
    "routes": {"function-table": "Use groups and a remainder"},
    "title": "Predict a distant term",
    "goal": "Predict a distant term",
    "prompt": "For the repeating core star–circle–circle, what is at position 20? Justify without drawing 20 symbols.",
    "hints": [
     "Group full cores rather than drawing every symbol.",
     "Then locate the position in the remaining core. The first position is 1."
    ],
    "paper": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-PAT-RELATIONS": {
    "title": "Number-sentence patterns",
    "goal": "Number-sentence patterns",
    "prompt": "Continue 420+8=428, 421+7=428. What stays the same and what changes?",
    "hints": [
     "Track every change on both sides of the plus sign.",
     "What happens to the whole when exactly one unit moves between its parts?"
    ],
    "paper": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-ALG-UNKNOWN": {
    "title": "Unknown quantity",
    "goal": "Unknown quantity",
    "prompt": "Solve n+36=80. Substitute your value to show that it fits.",
    "hints": [
     "The symbol stands for the missing part.",
     "Substitute your own value and compare both sides."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-ALG-BALANCE": {
    "title": "Balance equations",
    "goal": "Balance equations",
    "prompt": "Complete 18+7=20+□ and check 4×6=30−6.",
    "hints": [
     "The equals sign compares two values.",
     "Calculate both sides separately. Different calculations can have the same final value."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-ALG-VARIABLE": {
    "title": "Varying quantities",
    "goal": "Varying quantities",
    "prompt": "Each bicycle has 2 wheels. Use b for the number of bicycles and complete the table for b=2, 4, 7.",
    "hints": [
     "b may take a different value in every table row.",
     "The fixed number and the operation stay the same for all rows."
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-NUM-USES": {
    "title": "Numbers in context",
    "goal": "Numbers in context",
    "prompt": "A model box says “24 pencils”. What does 24 count? Give a question for which that information is useful.",
    "hints": [
     "What is being counted? Connect the number to that unit.",
     "Ask a question where the amount helps with planning or comparing."
    ],
    "paper": "With a grown-up, find a real amount label on a box. Read the number and unit, ask a relevant question and show how the label helps. The model example is not an observed everyday action.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   },
   "G3-OPS-ESTIMATE": {
    "title": "Estimate calculations",
    "goal": "Estimate calculations",
    "prompt": "Estimate 426+287 by rounding each addend to the nearest hundred. How can the estimate help you?",
    "hints": [
     "Round each addend separately to the stated precision.",
     "Label the calculation with rounded values as an estimate. What is the scale useful for?"
    ],
    "paper": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change.",
    "assessmentBoundary": "The number and model can be checked. Discuss your explanation together."
   }
  },
  "feedback": {
   "nmg-need": "Complete the empty fields or build your model first.",
   "nmg-invalid": "This entry does not fit. Use a whole number within the tool’s stated range.",
   "nmg-revise": "Check your entries against the task and your model.",
   "nmg-match": "This answer and the checked model agree.",
   "nmg-discuss": "Your work is ready to discuss. Explain why your method fits.",
   "nmg-answer": "Enter your own result; the tool does not copy it for you.",
   "nmg-exchange": "Check the exchange: ten smaller units make one larger unit. The total stays the same.",
   "nmg-subtract": "Exchange first if needed. Subtract exactly the given quantity in each place.",
   "nmg-path": "Check the start, direction and total of your jumps. A single result jump does not yet show a partition.",
   "nmg-bridge": "Your path needs a landing point you set on the next ten.",
   "nmg-fill-up": "Jump exactly to the next hundred first.",
   "nmg-by-place": "Split the second number into hundreds, tens and ones. Each jump belongs to one place.",
   "nmg-compensate": "Show the friendly-number step, then the matching compensation in the opposite direction.",
   "nmg-limit": "This tool has reached its limit. Undo a step or choose larger useful steps.",
   "nmg-equalGroups": "Share the entire quantity and check whether the groups are equal.",
   "nmg-fraction": "Keep the whole the same. Check the size of a part, all parts and selected parts separately.",
   "nmg-coins": "Check denominations and amounts. The two representations should differ.",
   "nmg-minimal": "Compare the number of coins too. This coin set allows a shorter representation.",
   "nmg-sequence": "Apply the stated rule at every step.",
   "nmg-method": "Add your explanation. A matching final number alone does not assess the method.",
   "nmg-paper": "Discuss your actual drawing or material work with a grown-up.",
   "nmg-function-rule-needed": "First enter your proposed addition number.",
   "nmg-function-rule-revise": "Check both pairs: does the same addition number take each input to its output?",
   "nmg-function-reason-needed": "Explain why your proposed rule fits both pairs. Discuss your explanation together.",
   "nmg-function-values-needed": "Use your proposed rule to find the missing output and input.",
   "nmg-function-values-revise": "The addition number fits both pairs. Now check your missing output and input using that rule.",
   "nmg-function-inverse-needed": "Complete the forward and inverse calculations too.",
   "nmg-function-inverse-revise": "The rule and the inputs and outputs fit. Check your forward and inverse calculations.",
   "nmg-function-discuss": "The addition number fits both pairs, and your inputs and outputs agree with it. Discuss your explanation with a grown-up."
  },
  "nmg": {
   "frameShow": "Show ten-frames as help",
   "exampleFirst": "Look at this example first:",
   "exampleTooMuch": "50 is 1 more than 49. So take 1 away again.",
   "splitFirst": "Is this still hard?",
   "splitPractice": "Practice splitting first",
   "frameHide": "Hide ten-frames",
   "frameState": "{here} are here. {wait} still to add.",
   "fillUp": "Jump to {n} first. Then add the rest.",
   "byPlace": "Split {n} into hundreds, tens and ones. Jump with each part separately.",
   "difference": "Difference",
   "tapOrder": "Tap the numbers in this order.",
   "answer": "My answer",
   "check": "Check my answer",
   "undo": "Undo a step",
   "reset": "Restart this way",
   "add": "Add",
   "remove": "Remove",
   "build": "Build the model",
   "group": "Exchange 10 for 1",
   "split": "Exchange 1 for 10",
   "combine": "Add the second quantity",
   "take": "Subtract one unit",
   "units": [
    "Hundreds",
    "Tens",
    "Ones"
   ],
   "place4": [
    "Thousands",
    "Hundreds",
    "Tens",
    "Ones"
   ],
   "value": "Value",
   "first": "First representation",
   "second": "Second representation",
   "number": "Number",
   "digit": "Digit",
   "position": "Position",
   "choose": "Choose",
   "up": "Move left",
   "down": "Move right",
   "ascending": "Least to greatest",
   "nearest": "Closer to the benchmark",
   "distance": "Distance",
   "lower": "Lower neighbor",
   "upper": "Upper neighbor",
   "midpoint": "Midpoint",
   "rounded": "Rounded value",
   "precision": "Bundle size / rounding unit",
   "rule": "Rule",
   "roundRule": "At a tie, round up.",
   "pair": "Make one pair",
   "merge": "Pair the two leftovers",
   "pairs": "Pairs",
   "leftovers": "Unpaired counters",
   "odd": "Odd",
   "even": "Even",
   "classification": "Odd or even?",
   "method": "Explain your thinking",
   "methodBoundary": "The number and model can be checked. Discuss your explanation together.",
   "jump": "My next jump (negative allowed)",
   "append": "Add my jump",
   "start": "Start",
   "ownStart": "My start number",
   "jumpLimit": "Use up to 24 jumps. Backward jumps can compensate for an overshoot.",
   "operation": "Operation",
   "operand": "Number for this step",
   "stepResult": "My intermediate result",
   "addStep": "Add a calculation step",
   "steps": "My steps",
   "row": "Row",
   "rows": "Number of rows",
   "columns": "Counters per row",
   "splitAt": "Split after how many columns?",
   "subtotal": "Partial product / subtotal",
   "total": "Total",
   "factor": "Factor",
   "equation": "Equation",
   "carry": "Carry into the next column",
   "exchangeCounts": "My quantities after exchanging, before subtracting",
   "resultDigits": "Result in each place",
   "reserve": "Still to share",
   "deal": "Share one round",
   "person": "Person",
   "bowl": "Bowl / pack",
   "oneHere": "Place one piece here",
   "pack": "Make one pack",
   "size": "Pieces per pack",
   "double": "Double",
   "halve": "Halve",
   "forward": "Forward chain",
   "backward": "Backward chain",
   "symbols": "Symbols",
   "seeds": "Seeds",
   "convert": "Exchange one symbol for seeds",
   "whole": "The whole",
   "known": "Known part",
   "missing": "Missing part",
   "bar": "My quantity bar",
   "boxes": "Boxes",
   "giveAway": "Give one piece away",
   "numerator": "Numerator: selected units",
   "denominator": "Denominator: equal parts per whole",
   "shade": "Shade or clear a part",
   "wholeNumber": "Wholes in the mixed number",
   "remainder": "Remaining numerator",
   "addPiece": "Add one fraction piece",
   "removePiece": "Remove one fraction piece",
   "comparison": "Comparison sign",
   "refine": "Subdivide every part",
   "refinement": "New pieces per old part",
   "partition": "Partition equally",
   "unitFraction": "Fraction piece",
   "selection": "My selection",
   "portion": "Add one portion",
   "fractionTarget": "Given fractions",
   "givenCoins": "Given coins",
   "coinSet": "Denominations in this sample coin set",
   "cent": "cents",
   "currency": "currency units",
   "countCoin": "Mark a coin as counted",
   "sortCoins": "Sort by denomination",
   "coinCount": "Number of coins",
   "fewest": "Which representation uses the fewest coins?",
   "price": "Price",
   "payment": "Paid",
   "budget": "Budget",
   "enough": "Is there enough money?",
   "yes": "Yes",
   "no": "No",
   "cost": "Cost",
   "left": "Remainder or shortfall",
   "pay": "Allocate one currency unit",
   "tile": "Tile",
   "core": "Length of my shortest core",
   "repeat": "Repeat my core",
   "circle": "Circle",
   "triangle": "Triangle",
   "star": "Star",
   "square": "Square",
   "clap": "Clap",
   "tap": "Tap",
   "turn": "Turn",
   "step": "Step",
   "input": "Input",
   "output": "Output",
   "figure": "Figure",
   "termPosition": "Term position",
   "termValue": "Term value",
   "blocks": "Complete core groups",
   "offset": "Position in the remaining core (1, 2, …)",
   "transfer": "Move one unit from right to left",
   "record": "Record this state",
   "constant": "What stays the same?",
   "substitute": "My substituted value for n",
   "equal": "Equal",
   "unequal": "Not equal",
   "variable": "Varying input b",
   "fixedFactor": "Fixed number",
   "item": "Counted unit",
   "purpose": "What can this information help with?",
   "pencils": "Pencils / individual objects",
   "packages": "Boxes",
   "days": "Days",
   "sharing": "Plan one item for each figure",
   "temperature": "Read the temperature",
   "question": "My relevant question",
   "approximate": "Estimate",
   "exact": "Exact result",
   "kind": "What kind of result is this?",
   "notes": "My notes or description of my sketch",
   "paperBoundary": "Show your materials, drawing and explanation to a grown-up. Real work is not automatically assessed here.",
   "paperTask": "Work on the same task with the same starting data.",
   "workedReason": "The model shows one possible method. Other suitable methods are possible.",
   "chosenState": "Place-value model",
   "empty": "No steps yet.",
   "roundCoins": "Build both neighboring amounts in separate trays.",
   "plot": "Mark my position",
   "explain": "Why does it fit?",
   "descending": "Greatest to least",
   "between": "Between the other two",
   "functionRuleNumber": "My proposed addition number",
   "functionRuleReason": "Why does your proposed rule fit both pairs?",
   "functionRuleFirst": "First enter a matching addition number and explain your proposal. Then you can enter the missing values.",
   "functionRuleBoundary": "The addition number and your calculation values can be checked. Discuss your written explanation together."
  }
 }
};
