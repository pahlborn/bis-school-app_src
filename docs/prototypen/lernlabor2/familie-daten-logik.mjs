// BQ-LL-G3-MOCK-20261216-08 · pure, serializable model factory.
export function createDatenLogikModule(typesSubset){
 const CONFIG={
 "G3-CODE-TRACE": {
  "kind": "code-trace",
  "routes": [
   "code-trace",
   "trace-table"
  ],
  "seeds": [
   {
    "start": 10,
    "ops": [
     [
      "add",
      4
     ],
     [
      "multiply",
      2
     ],
     [
      "add",
      -3
     ]
    ]
   },
   {
    "start": 8,
    "ops": [
     [
      "add",
      3
     ],
     [
      "multiply",
      3
     ],
     [
      "add",
      -2
     ]
    ]
   }
  ],
  "prompts": [
   "Starte bei {start}. Führe die Rechenkarten in ihrer Reihenfolge aus. Sage vor jedem Schritt den nächsten Wert voraus.",
   "Start at {start}. Follow the calculation cards in order. Predict the next value before each step."
  ]
 },
 "G3-CODE-CREATE": {
  "kind": "code-create",
  "routes": [
   "code-blocks",
   "grid-route"
  ],
  "seeds": [
   {
    "start": [
     1,
     1
    ],
    "moves": [
     "E",
     "E",
     "N"
    ],
    "size": 5
   },
   {
    "start": [
     0,
     1
    ],
    "moves": [
     "E",
     "N",
     "N"
    ],
    "size": 5
   }
  ],
  "prompts": [
   "Starte auf {cell}. Programmiere {directions}. Plane die Befehle und führe sie aus.",
   "Start at {cell}. Program {directions}. Plan the instructions, then run them."
  ]
 },
 "G3-CODE-LOOP": {
  "kind": "code-loop",
  "routes": [
   "code-blocks",
   "unfold"
  ],
  "seeds": [
   {
    "side": 3,
    "start": [
     0,
     0
    ],
    "originalRepeat": 0
   },
   {
    "side": 2,
    "start": [
     0,
     0
    ],
    "originalRepeat": 0
   }
  ],
  "prompts": [
   "Programmiere ein Quadrat mit Seitenlänge {side} Schritte. Baue einen Wiederholungsblock und vergleiche ihn mit einer langen Befehlsliste.",
   "Program a square with sides of {side} steps. Build a repeat block and compare it with a long instruction list."
  ]
 },
 "G3-CODE-CONCURRENT": {
  "kind": "code-concurrent",
  "routes": [
   "parallel-tracks",
   "beat-table"
  ],
  "seeds": [
   {
    "rates": [
     1,
     2
    ],
    "beats": 3
   },
   {
    "rates": [
     2,
     3
    ],
    "beats": 2
   }
  ],
  "prompts": [
   "A geht je Takt {a} Feld(er), B geht {b}. Beide starten gleichzeitig bei 0. Sage ihre Positionen nach jedem von {beats} gemeinsamen Takten voraus. Vergleiche anschließend mit nacheinander.",
   "A moves {a} cell(s) per beat and B moves {b}. Both start together at 0. Predict both positions after each of {beats} shared beats. Then compare with taking turns."
  ]
 },
 "G3-CODE-ALTER": {
  "kind": "code-alter",
  "routes": [
   "code-blocks",
   "unfold"
  ],
  "seeds": [
   {
    "side": 4,
    "start": [
     0,
     0
    ],
    "originalRepeat": 3
   },
   {
    "side": 2,
    "start": [
     0,
     0
    ],
    "originalRepeat": 2
   }
  ],
  "prompts": [
   "Das Programm soll ein Quadrat mit Seitenlänge {side} zeichnen. Es wiederholt „vorwärts {side}, rechts drehen“ bislang {repeat}-mal. Notiere zuerst deine Erwartung, teste es und ändere es. Erkläre die Wirkung.",
   "The program should draw a square with sides of {side}. It currently repeats “forward {side}, turn right” {repeat} times. First record your prediction, test it, then change it. Explain the effect."
  ]
 },
 "G3-MODEL-CYCLE": {
  "kind": "model",
  "routes": [
   "model-board",
   "real-material"
  ],
  "seeds": [
   {
    "people": 6,
    "width": 5,
    "height": 4
   },
   {
    "people": 4,
    "width": 4,
    "height": 4
   }
  ],
  "prompts": [
   "Plane eine Leseecke für {people} Papierfiguren. Wähle Maße, lasse einen Zugang frei und prüfe erreichbare Sitzplätze. Halte Fragen, Annahmen, einen Versuch und eine Überarbeitung fest.",
   "Plan a reading area for {people} paper figures. Choose dimensions, leave an entrance and test reachable seats. Record questions, assumptions, a trial and a revision."
  ]
 },
 "G3-DATA-QUESTION": {
  "kind": "question",
  "routes": [
   "data-plan",
   "table-plan"
  ],
  "seeds": [
   {
    "materials": [
     "wood",
     "plastic",
     "fabric"
    ]
   },
   {
    "materials": [
     "paper",
     "metal",
     "wood"
    ]
   }
  ],
  "prompts": [
   "Du möchtest wissen, welches Spielzeugmaterial im Modellraum am häufigsten vorkommt. Formuliere eine Frage, bestimme den untersuchten Bestand, Datenart, Methode und Kategorien.",
   "You want to know which toy material is most common in a model room. Write a question and define the population, data type, method and categories."
  ]
 },
 "G3-DATA-COLLECT": {
  "kind": "collect",
  "routes": [
   "data-collector",
   "real-material"
  ],
  "seeds": [
   {
    "colors": [
     "red",
     "blue",
     "red",
     "green",
     "blue",
     "red",
     "green",
     "blue",
     "red",
     "green"
    ]
   },
   {
    "colors": [
     "blue",
     "green",
     "blue",
     "red",
     "green",
     "blue",
     "red",
     "green",
     "blue",
     "red"
    ]
   }
  ],
  "prompts": [
   "Beobachte jeden der zehn Bausteine im Modellbild. Trage seine Farbe einzeln ein und kennzeichne Methode und Quelle. Das Bild ist synthetisch.",
   "Observe each of the ten blocks in the model picture. Record each color and label the method and source. The picture is synthetic."
  ]
 },
 "G3-DATA-TALLY": {
  "kind": "tally",
  "routes": [
   "tally-table",
   "data-strips"
  ],
  "seeds": [
   {
    "values": [
     "red",
     "blue",
     "red",
     "green",
     "blue",
     "red"
    ],
    "categories": [
     "red",
     "blue",
     "green"
    ]
   },
   {
    "values": [
     "blue",
     "red",
     "blue",
     "green",
     "blue",
     "red",
     "blue",
     "blue"
    ],
    "categories": [
     "red",
     "blue",
     "green"
    ]
   }
  ],
  "prompts": [
   "Ordne die Modellliste in Kategorien. Setze für jeden Wert genau einen Strich und trage die Häufigkeiten ein.",
   "Organize the model list into categories. Make exactly one tally for each value and record the frequencies."
  ]
 },
 "G3-DATA-TWOWAY": {
  "kind": "sort",
  "routes": [
   "two-way-table",
   "classification-tree"
  ],
  "seeds": [
   {
    "cards": [
     [
      "circle",
      "red"
     ],
     [
      "triangle",
      "red"
     ],
     [
      "circle",
      "blue"
     ],
     [
      "triangle",
      "blue"
     ]
    ],
    "rules": [
     "red",
     "circle"
    ]
   },
   {
    "cards": [
     [
      "triangle",
      "blue"
     ],
     [
      "circle",
      "red"
     ],
     [
      "triangle",
      "red"
     ],
     [
      "circle",
      "blue"
     ],
     [
      "circle",
      "red"
     ]
    ],
    "rules": [
     "red",
     "circle"
    ]
   }
  ],
  "prompts": [
   "Ordne die Karten nach Farbe rot/blau und Form Kreis/Dreieck. Wie viele Karten sind rot? Erkläre eine Zuordnung.",
   "Sort the cards by red/blue and circle/triangle. How many cards are red? Explain one placement."
  ]
 },
 "G3-DATA-VENN": {
  "kind": "sort",
  "routes": [
   "venn",
   "two-way-table"
  ],
  "seeds": [
   {
    "numbers": [
     6,
     9,
     10,
     15
    ],
    "rules": [
     "even",
     "multiple3"
    ]
   },
   {
    "numbers": [
     4,
     6,
     7,
     12
    ],
    "rules": [
     "even",
     "multiple3"
    ]
   }
  ],
  "prompts": [
   "Sortiere die Zahlen nach „gerade“ und „durch 3 teilbar“. Nutze auch Schnittmenge und Außenbereich. Wie viele gehören zu beiden? Erkläre eine Zuordnung.",
   "Sort the numbers by “even” and “divisible by 3”, including the overlap and outside. How many belong to both? Explain one placement."
  ]
 },
 "G3-DATA-CARROLL": {
  "kind": "sort",
  "routes": [
   "carroll",
   "venn"
  ],
  "seeds": [
   {
    "cards": [
     [
      "circle",
      "red"
     ],
     [
      "triangle",
      "red"
     ],
     [
      "circle",
      "blue"
     ],
     [
      "triangle",
      "green"
     ]
    ],
    "rules": [
     "red",
     "circle"
    ]
   },
   {
    "cards": [
     [
      "triangle",
      "red"
     ],
     [
      "circle",
      "green"
     ],
     [
      "triangle",
      "blue"
     ],
     [
      "circle",
      "red"
     ],
     [
      "circle",
      "blue"
     ]
    ],
    "rules": [
     "red",
     "circle"
    ]
   }
  ],
  "prompts": [
   "Sortiere nach rot/nicht rot und Kreis/kein Kreis. Wie viele Karten sind nicht rot? Erkläre, warum „nicht rot“ mehr als eine Farbe umfassen kann.",
   "Sort by red/not red and circle/not circle. How many cards are not red? Explain why “not red” can include more than one color."
  ]
 },
 "G3-DATA-TREE": {
  "kind": "combinations",
  "routes": [
   "classification-tree",
   "combination-table"
  ],
  "seeds": [
   {
    "attributes": [
     [
      "circle",
      "triangle"
     ],
     [
      "red",
      "blue"
     ],
     [
      "small",
      "large"
     ]
    ]
   },
   {
    "attributes": [
     [
      "square",
      "circle"
     ],
     [
      "yellow",
      "green"
     ],
     [
      "small",
      "large"
     ]
    ]
   }
  ],
  "prompts": [
   "Baue alle Kombinationen aus Form, Farbe und Größe. Ergänze jeden Endpfad nur einmal. Wie viele Kombinationen sind möglich?",
   "Build every combination of shape, color and size. Record each end path once. How many combinations are possible?"
  ]
 },
 "G3-DATA-GRAPH-READ": {
  "kind": "read-graph",
  "routes": [
   "pictograph",
   "bar-graph"
  ],
  "seeds": [
   {
    "name": "mint",
    "pictures": 3.5,
    "key": 2
   },
   {
    "name": "basil",
    "pictures": 2.5,
    "key": 4
   }
  ],
  "prompts": [
   "Wie viele {plant} zeigt das Diagramm? Nutze die Legende oder Skala. Trage den Bildwert bzw. den Wert eines Skalenabstands und die Pflanzenanzahl getrennt ein.",
   "How many {plant} does the graph show? Use the key or scale. Record the picture value or one scale interval and the plant count separately."
  ]
 },
 "G3-DATA-BAR-BUILD": {
  "kind": "build-graph",
  "routes": [
   "bar-graph",
   "data-strips"
  ],
  "seeds": [
   {
    "values": [
     5,
     10,
     15
    ],
    "categories": [
     "A",
     "B",
     "C"
    ],
    "key": 5,
    "chart": "bar"
   },
   {
    "values": [
     4,
     8,
     12
    ],
    "categories": [
     "A",
     "B",
     "C"
    ],
    "key": 4,
    "chart": "bar"
   }
  ],
  "prompts": [
   "Baue für die Modellwerte {values} ein Balkendiagramm mit Skalenschritt {key}. Ergänze Titel, Achsen und Quelle „Modellwerte“.",
   "Build a bar graph for model values {values} with scale steps of {key}. Add a title, axis labels and the source “model values”."
  ]
 },
 "G3-DATA-PICTO-BUILD": {
  "kind": "build-graph",
  "routes": [
   "pictograph",
   "data-strips"
  ],
  "seeds": [
   {
    "values": [
     10,
     15,
     5
    ],
    "categories": [
     "A",
     "B",
     "C"
    ],
    "key": 10,
    "chart": "picture"
   },
   {
    "values": [
     8,
     4,
     12
    ],
    "categories": [
     "A",
     "B",
     "C"
    ],
    "key": 8,
    "chart": "picture"
   }
  ],
  "prompts": [
   "Zeige die Modellwerte {values} als Bilddiagramm. Ein ganzes Bild steht für {key}. Setze auch halbe Bilder und ergänze Titel, Kategorien und Quelle.",
   "Show model values {values} as a pictograph. One full picture represents {key}. Use half pictures too and add a title, categories and source."
  ]
 },
 "G3-DATA-TRANSLATE": {
  "kind": "build-graph",
  "routes": [
   "bar-graph",
   "pictograph"
  ],
  "seeds": [
   {
    "values": [
     8,
     4
    ],
    "categories": [
     "A",
     "B"
    ],
    "key": 4,
    "barKey": 2,
    "chart": "translate"
   },
   {
    "values": [
     12,
     6
    ],
    "categories": [
     "A",
     "B"
    ],
    "key": 6,
    "barKey": 3,
    "chart": "translate"
   }
  ],
  "prompts": [
   "Die Ausgangsbalken zeigen Modellwerte. Stelle dieselben Werte neu dar: als Balken mit Schritt {barKey} oder als Bilddiagramm mit einem Bild für {key}. Beschrifte dein Diagramm.",
   "The source bars show model values. Rebuild the same values using bars with steps of {barKey} or pictures worth {key}. Label your graph."
  ]
 },
 "G3-DATA-COMPARE": {
  "kind": "compare",
  "routes": [
   "bar-graph",
   "frequency-table"
  ],
  "seeds": [
   {
    "values": [
     12,
     7,
     12
    ],
    "categories": [
     "A",
     "B",
     "C"
    ]
   },
   {
    "values": [
     9,
     9,
     4
    ],
    "categories": [
     "A",
     "B",
     "C"
    ]
   }
  ],
  "prompts": [
   "Welche Kategorien haben denselben Wert? Markiere sie. Um wie viel unterscheiden sich {first} und {second}?",
   "Which categories have the same value? Mark them. What is the difference between {first} and {second}?"
  ]
 },
 "G3-DATA-ARGUMENT": {
  "kind": "argument",
  "routes": [
   "evidence-board",
   "bar-graph"
  ],
  "seeds": [
   {
    "values": [
     6,
     3
    ],
    "categories": [
     "A",
     "B"
    ]
   },
   {
    "values": [
     4,
     8
    ],
    "categories": [
     "A",
     "B"
    ]
   }
  ],
  "prompts": [
   "In einem Modelltest wurden Weg A und B an unterschiedlich vielen Tagen benutzt. Markiere Belege, entscheide, welchen Weg du zuerst reparieren würdest, und notiere eine fehlende Information.",
   "In a model test, routes A and B were used on different numbers of days. Mark evidence, choose which route you would repair first, and record missing information."
  ]
 },
 "G3-DATA-MEAN": {
  "kind": "mean",
  "routes": [
   "statistics-counters",
   "pool"
  ],
  "seeds": [
   {
    "values": [
     2,
     4,
     9
    ]
   },
   {
    "values": [
     1,
     5,
     6
    ]
   }
  ],
  "prompts": [
   "Verteile die Modellwürfel der Gruppen {values} um, bis alle Gruppen gleich viel haben. Die Gesamtmenge bleibt erhalten. Trage dann den Mittelwert ein.",
   "Redistribute the model cubes from groups {values} until all groups have the same amount. Keep the total unchanged. Then record the mean."
  ]
 },
 "G3-DATA-MODE": {
  "kind": "mode",
  "routes": [
   "tally-table",
   "data-strips"
  ],
  "seeds": [
   {
    "values": [
     1,
     2,
     2,
     4,
     4,
     5
    ],
    "categories": [
     1,
     2,
     4,
     5
    ]
   },
   {
    "values": [
     1,
     1,
     3,
     3,
     3,
     5
    ],
    "categories": [
     1,
     3,
     5
    ]
   }
  ],
  "prompts": [
   "Ordne die Modellliste nach Werten, erfasse ihre Häufigkeiten und markiere alle Modalwerte. Erkläre den Unterschied zwischen einem Wert und seiner Häufigkeit.",
   "Sort the model list by value, record frequencies and mark every mode. Explain the difference between a value and its frequency."
  ]
 },
 "G3-DATA-POPULATION": {
  "kind": "population",
  "routes": [
   "statistics-counters",
   "population-table"
  ],
  "seeds": [
   {
    "a": [
     2,
     2,
     4,
     4
    ],
    "b": [
     1,
     3,
     3,
     5
    ]
   },
   {
    "a": [
     2,
     4,
     4,
     6
    ],
    "b": [
     1,
     1,
     3,
     7
    ]
   }
  ],
  "prompts": [
   "Modellfiguren zählen Würfel. Gruppe A hat die Werte {values}. Wie wahrscheinlich hältst du denselben Mittelwert bei Gruppe B? Wie wahrscheinlich dieselben Modalwerte? Halte beide Einschätzungen mit je einem Grund fest, bevor du B ansiehst.",
   "Model figures count cubes. Group A has the values {values}. How likely do you think group B is to have the same mean? What about the same mode or modes? Record both predictions with a reason for each before you see B."
  ]
 },
 "G3-CHANCE-LIKELIHOOD": {
  "kind": "likelihood",
  "routes": [
   "likelihood-line",
   "chance-experiment"
  ],
  "seeds": [
   {
    "counts": [
     6,
     2,
     0
    ],
    "colors": [
     "red",
     "blue",
     "green"
    ]
   },
   {
    "counts": [
     2,
     6,
     0
    ],
    "colors": [
     "red",
     "blue",
     "green"
    ]
   }
  ],
  "prompts": [
   "Im Modellbeutel liegen {red} rote und {blue} blaue gleichartige Plättchen, keine grünen. Ordne die Chancen für jede Farbe ein. Begründe mit dem Bestand, nicht mit dem nächsten Einzelzug.",
   "The model bag holds {red} red and {blue} blue identical counters and no green ones. Describe each color’s likelihood using the contents, not the next single draw."
  ]
 },
 "G3-CHANCE-COMBINE": {
  "kind": "combinations",
  "routes": [
   "outcome-tree",
   "combination-table"
  ],
  "seeds": [
   {
    "attributes": [
     [
      "red",
      "blue",
      "green"
     ],
     [
      "star",
      "circle"
     ]
    ]
   },
   {
    "attributes": [
     [
      "yellow",
      "green",
      "blue"
     ],
     [
      "triangle",
      "star"
     ]
    ]
   }
  ],
  "prompts": [
   "Wähle aus drei Flaggenfarben und zwei Zeichen. Baue alle unterschiedlichen Flaggen einmal und prüfe ihre Anzahl. Häufigkeiten einer freien Wahl sind nicht vorgegeben.",
   "Choose from three flag colors and two symbols. Build each different flag once and check the count. No frequencies are given for people’s free choices."
  ]
 },
 "G3-CHANCE-SEQUENCE": {
  "kind": "combinations",
  "routes": [
   "outcome-tree",
   "outcome-list"
  ],
  "seeds": [
   {
    "attributes": [
     [
      "heads",
      "tails"
     ],
     [
      "heads",
      "tails"
     ]
    ],
    "tosses": 2
   },
   {
    "attributes": [
     [
      "heads",
      "tails"
     ],
     [
      "heads",
      "tails"
     ],
     [
      "heads",
      "tails"
     ]
    ],
    "tosses": 3
   }
  ],
  "prompts": [
   "Eine faire Münze wird {tosses}-mal unabhängig geworfen. Baue alle geordneten Ergebnisse und bestimme den Bruch für nur Kopf.",
   "A fair coin is tossed independently {tosses} times. Build every ordered outcome and find the fraction for all heads."
  ]
 },
 "G3-CHANCE-NOREPLACE": {
  "kind": "noreplace",
  "routes": [
   "outcome-list",
   "outcome-tree"
  ],
  "seeds": [
   {
    "cards": [
     [
      "R1",
      "red"
     ],
     [
      "R2",
      "red"
     ],
     [
      "B1",
      "blue"
     ],
     [
      "B2",
      "blue"
     ]
    ],
    "target": "red"
   },
   {
    "cards": [
     [
      "R1",
      "red"
     ],
     [
      "B1",
      "blue"
     ],
     [
      "B2",
      "blue"
     ],
     [
      "B3",
      "blue"
     ]
    ],
    "target": "blue"
   }
  ],
  "prompts": [
   "Wähle zwei unterscheidbare Karten ohne Zurücklegen. Sammle alle ungeordneten Paare. Im Baum kannst du zuerst geordnete Ziehungen erfassen und dann Paare zusammenfassen. Wie groß ist die Chance auf zwei {color} Karten?",
   "Choose two distinct cards without replacement. Collect every unordered pair. In the tree, first record ordered draws, then group them into pairs. What is the chance of two {color} cards?"
  ]
 },
 "G3-CHANCE-DESIGN": {
  "kind": "design",
  "routes": [
   "spinner-builder",
   "bag-builder"
  ],
  "seeds": [
   {
    "slots": 8,
    "most": "green",
    "least": "blue",
    "possible": "red",
    "impossible": "yellow"
   },
   {
    "slots": 8,
    "most": "red",
    "least": "green",
    "possible": "blue",
    "impossible": "yellow"
   }
  ],
  "prompts": [
   "Färbe acht gleich große Felder: {most} am wahrscheinlichsten; {least} unter den möglichen Farben am seltensten; {possible} ist möglich; {impossible} ist unmöglich. Mehrere Lösungen sind möglich.",
   "Color eight equal sectors: {most} most likely; {least} least likely among possible colors; {possible} possible; {impossible} impossible. There is more than one solution."
  ]
 },
 "G3-CHANCE-EXPERIMENT": {
  "kind": "experiment",
  "routes": [
   "chance-experiment",
   "real-material"
  ],
  "seeds": [
   {
    "trials": 20,
    "series": [
     [
      1,
      0,
      1,
      1,
      0,
      0,
      1,
      0,
      1,
      0,
      0,
      0,
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0
     ],
     [
      0,
      1,
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      0,
      1,
      0,
      1
     ]
    ]
   },
   {
    "trials": 20,
    "series": [
     [
      0,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      1,
      1
     ],
     [
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0,
      0,
      1,
      0,
      1,
      0
     ]
    ]
   }
  ],
  "prompts": [
   "Halte eine Vorhersage für Kopf/Zahl bei 20 fairen Münzwürfen fest. Öffne dann schrittweise zwei wiederholbare Modellserien und vergleiche. Für echte Würfe nutze den Materialweg.",
   "Record a prediction for heads/tails in 20 fair coin tosses. Then reveal two reproducible model series step by step and compare them. Use the material route for real tosses."
  ]
 },
 "G3-CHANCE-EXPECTED": {
  "kind": "expected",
  "routes": [
   "outcome-tree",
   "expected-groups"
  ],
  "seeds": [
   {
    "attributes": [
     [
      "red",
      "blue",
      "green"
     ],
     [
      "star",
      "circle"
     ]
    ],
    "people": 30,
    "target": [
     "red",
     "star"
    ]
   },
   {
    "attributes": [
     [
      "yellow",
      "blue",
      "green"
     ],
     [
      "star",
      "triangle"
     ]
    ],
    "people": 24,
    "target": [
     "blue",
     "triangle"
    ]
   }
  ],
  "prompts": [
   "Drei Farben und zwei Zeichen werden für jede von {people} Modellfiguren unabhängig und gleich wahrscheinlich ausgelost. Wie viele Flaggen in {target} erwartest du ungefähr? Stelle Möglichkeiten und günstigen Fall dar. Eine Erwartung ist keine garantierte Beobachtung.",
   "Three colors and two symbols are chosen independently with equal chance for each of {people} model figures. About how many {target} flags do you expect? Represent the possibilities and the favorable outcome. An expectation is not a guaranteed observation."
  ]
 }
};
 // All helpers and fixtures live inside this serializable factory.
 const copy=x=>JSON.parse(JSON.stringify(x));
 const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
 const types=new Map(typesSubset.map(t=>[typeof t==='string'?t:t.id,typeof t==='string'?{}:t]));
 const allowed=new Set(types.keys());
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const integer=(x,min=0,max=1000)=>/^-?\d+$/.test(String(x))&&Number.isSafeInteger(Number(x))&&Number(x)>=min&&Number(x)<=max;
 const text=x=>typeof x==='string'&&x.trim().length>0;
 const word={de:{red:'rot',blue:'blau',green:'grün',yellow:'gelb',mint:'Minzpflanzen',basil:'Basilikumpflanzen',E:'rechts',W:'links',N:'oben',S:'unten'},en:{red:'red',blue:'blue',green:'green',yellow:'yellow',mint:'mint plants',basil:'basil plants',E:'right',W:'left',N:'up',S:'down'}};
 const cartesian=attributes=>attributes.reduce((acc,values)=>acc.flatMap(p=>values.map(v=>[...p,v])),[[]]);
 const key=xs=>xs.join('|');
 const trace=seed=>seed.ops.reduce((out,[op,n])=>[...out,op==='add'?out.at(-1)+n:out.at(-1)*n],[seed.start]);
 const sum=xs=>xs.reduce((a,b)=>a+b,0);
 const mean=xs=>sum(xs)/xs.length;
 const frequencies=(values,categories)=>categories.map(c=>values.filter(v=>v===c).length);
 const modes=values=>{const cs=[...new Set(values)],f=frequencies(values,cs),max=Math.max(...f);return cs.filter((_,i)=>f[i]===max);};
 const numberList=x=>String(x).trim().split(/[,;\s]+/).filter(Boolean).map(Number);
 const listMatches=(raw,wanted)=>text(raw)&&numberList(raw).every(Number.isFinite)&&same([...new Set(numberList(raw))].sort((a,b)=>a-b),[...wanted].sort((a,b)=>a-b));
 function prompt(config,seed,lang){
  const w=word[lang],data={...seed,a:seed.rates?.[0],b:seed.rates?.[1],repeat:seed.originalRepeat,cell:seed.start&&Array.isArray(seed.start)?`${String.fromCharCode(65+seed.start[0])}${seed.start[1]+1}`:'',directions:seed.moves?.map(d=>w[d]).join(' → '),plant:w[seed.name],values:(seed.values??seed.a??[]).map((v,i)=>seed.categories?`${seed.categories[i]}=${v}`:v).join(', '),red:seed.counts?.[0],blue:seed.counts?.[1],first:seed.values?.[0]===seed.values?.[1]?'A':'A',second:seed.values?.[0]===seed.values?.[1]?'C':'B',most:w[seed.most],least:w[seed.least],possible:w[seed.possible],impossible:w[seed.impossible],color:w[seed.target],target:Array.isArray(seed.target)?seed.target.map(v=>w[v]??(v==='star'?(lang==='de'?'Stern':'star'):v==='triangle'?(lang==='de'?'Dreieck':'triangle'):v)).join(' + '):''};
  return config.prompts[lang==='de'?0:1].replace(/\{(\w+)\}/g,(_,k)=>String(data[k]??''));
 }
 function generate(typeId,variant=0){
  const c=CONFIG[typeId];if(!c||!allowed.has(typeId))throw new Error(`Unsupported Daten/Logik type: ${typeId}`);
  if(![0,1].includes(variant))throw new Error('This exemplar has only variants 0 and 1.');
  const seed=copy(c.seeds[variant]);
  return freeze({id:`${typeId}:${variant}`,typeId,variant,goalId:typeId,kind:c.kind,seed,routes:copy(c.routes),defaultRoute:c.routes[0],prompt:{de:prompt(c,seed,'de'),en:prompt(c,seed,'en')},synthetic:true,paper:Object.fromEntries(['de','en'].map(language=>[language,String(types.get(typeId).paper?.[language]??'').replace(/\{people\}/g,String(seed.people??''))]))});
 }
 function validRoute(task,route){if(!CONFIG[task.typeId]||!task.routes.includes(route))throw new Error(`Invalid route ${route}`);}
 function initial(task,route){
  validRoute(task,route);const s=task.seed;let state={answer:'',note:'',fields:{},history:[],error:null};
  switch(task.kind){
   case 'code-trace':Object.assign(state,{values:s.ops.map(()=>''),cursor:0,actual:[s.start]});break;
   case 'code-create':Object.assign(state,{program:[],cursor:0,path:[copy(s.start)],executed:false});break;
   case 'code-loop':case 'code-alter':Object.assign(state,{program:task.kind==='code-alter'?(route==='unfold'?Array.from({length:s.originalRepeat},()=>[{op:'F',n:s.side},{op:'R',n:90}]).flat():[{op:'F',n:s.side},{op:'R',n:90}]):[],repeat:task.kind==='code-alter'?String(s.originalRepeat):'',distanceDraft:String(s.side),prediction:'',originalSeen:false,originalPath:[],path:[],runSignature:null});break;
   case 'code-concurrent':Object.assign(state,{table:Array.from({length:s.beats},()=>['','']),tick:0,sequential:0});break;
   case 'model':Object.assign(state,{cells:Array(s.width*s.height).fill('empty'),tool:'seat',fields:{question:'',assumptions:'',scale:'',test:'',revision:'',reflection:''},testResult:null,previousTest:null,revisions:0});break;
   case 'question':Object.assign(state,{fields:{question:'',population:'',method:'',dataType:''},categories:[]});break;
   case 'collect':Object.assign(state,{records:s.colors.map(()=>''),fields:{source:'',method:'',population:'',attribute:''}});break;
   case 'tally':case 'mode':Object.assign(state,{counts:s.categories.map(()=>0),frequencies:s.categories.map(()=>''),placements:s.values.map(()=>-1),selected:null,marked:[]});break;
   case 'sort':Object.assign(state,{placements:(s.cards??s.numbers).map(()=>-1),selected:null});break;
   case 'combinations':Object.assign(state,{draft:s.attributes.map(()=>''),entries:[],marked:[],numerator:'',denominator:''});break;
   case 'read-graph':Object.assign(state,{keyAnswer:'',marker:0});break;
   case 'build-graph':Object.assign(state,{heights:s.values.map(()=>0),units:s.values.map(()=>0),key:'',fields:{title:'',xLabel:'',yLabel:'',source:''}});break;
   case 'compare':Object.assign(state,{marked:[],first:0,second:s.values[0]===s.values[1]?2:1});break;
   case 'argument':Object.assign(state,{marked:[],decision:'',fields:{claim:'',missing:''}});break;
   case 'mean':Object.assign(state,{counts:copy(s.values),pool:0,from:null});break;
   case 'population':Object.assign(state,{prediction:{meanLikelihood:'',modeLikelihood:'',meanReason:'',modeReason:''},meanLikelihoodPredictionRecorded:false,modeLikelihoodPredictionRecorded:false,predictionReasonsRecorded:false,locked:false,revealed:false,aCounts:copy(s.a),bCounts:null,from:null,fromGroup:null,fields:{aMean:'',aModes:'',bMean:'',bModes:'',comparison:''}});break;
   case 'likelihood':Object.assign(state,{placements:[-1,-1,-1],bag:[0,0,0],seen:[]});break;
   case 'noreplace':Object.assign(state,{draft:[-1,-1],entries:[],merged:false,numerator:'',denominator:''});break;
   case 'design':Object.assign(state,{colors:Array(s.slots).fill(''),selectedColor:s.most});break;
   case 'experiment':Object.assign(state,{prediction:{heads:'',tails:'',why:''},locked:false,positions:[0,0],observations:[[],[]],real:[[0,0],[0,0]],series:0});break;
   case 'expected':Object.assign(state,{draft:s.attributes.map(()=>''),entries:[],marked:[],groups:Array(cartesian(s.attributes).length).fill(0),numerator:'',denominator:'',belief:''});break;
   default:throw new Error(`Unsupported kind ${task.kind}`);
  }return state;
 }
 function turtle(program,repeat){
  const path=[[0,0]];let dir=0; // east, south, west, north; positive y is down in the drawing
  for(let r=0;r<repeat;r++)for(const command of program){
   if(command.op==='R')dir=(dir+1)%4;
   else if(command.op==='L')dir=(dir+3)%4;
   else {const d=[[1,0],[0,1],[-1,0],[0,-1]][dir],p=path.at(-1);path.push([p[0]+d[0]*command.n,p[1]+d[1]*command.n]);}
  }return {path,direction:dir};
 }
 const programSignature=s=>JSON.stringify([s.program,s.repeat]);
 function gridStep(p,command,size){const ds={E:[1,0],W:[-1,0],N:[0,1],S:[0,-1]},d=ds[command];if(!d)return null;const q=[p[0]+d[0],p[1]+d[1]];return q.every(v=>v>=0&&v<size)?q:null;}
 function planTest(task,state){
  const {width,height}=task.seed,entry=state.cells.indexOf('entrance'),seats=state.cells.map((c,i)=>c==='seat'?i:-1).filter(i=>i>=0),seen=new Set(entry>=0?[entry]:[]),todo=[...seen];
  while(todo.length){const i=todo.shift(),x=i%width,y=Math.floor(i/width);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,j=ny*width+nx;if(nx<0||nx>=width||ny<0||ny>=height||seen.has(j)||state.cells[j]==='block'||state.cells[j]==='seat')continue;seen.add(j);todo.push(j);}}
  const reachable=seats.filter(i=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const x=i%width+dx,y=Math.floor(i/width)+dy;return x>=0&&x<width&&y>=0&&y<height&&seen.has(y*width+x);}));
  return {entrance:entry,seats:seats.length,reachable:reachable.length,scale:state.fields.scale,cells:copy(state.cells)};
 }
 function reduce(task,route,previous,action){
  validRoute(task,route);if(!action||typeof action.type!=='string')return {...copy(previous),error:'invalid-action'};
  if(action.type==='reset')return initial(task,route);
  if(action.type==='undo'){if(!previous.history.length)return copy(previous);const h=copy(previous.history),last=h.pop();
   if(previous.locked){last.locked=true;last.prediction=copy(previous.prediction);if(task.kind==='population'){last.meanLikelihoodPredictionRecorded=previous.meanLikelihoodPredictionRecorded;last.modeLikelihoodPredictionRecorded=previous.modeLikelihoodPredictionRecorded;last.predictionReasonsRecorded=previous.predictionReasonsRecorded;}if(previous.revealed){last.revealed=true;last.bCounts=last.bCounts??copy(previous.bCounts);}}
   if(previous.originalSeen){last.originalSeen=true;last.prediction=previous.prediction;last.originalPath=copy(previous.originalPath);}
   return {...last,history:h,error:null};}
  const state=copy(previous),s=task.seed;state.error=null;let handled=false;
  const fail=code=>{state.error=code;handled=true;};
  const set=(prop,value)=>{state[prop]=value;handled=true;};
  const raw=()=>typeof action.value==='string'&&action.value.length<=1500;
  const index=(arr,n=action.index)=>Number.isInteger(n)&&n>=0&&n<arr.length;
  const toggle=(arr,value)=>arr.includes(value)?arr.filter(x=>x!==value):[...arr,value];
  if(['answer','note'].includes(action.type)&&raw())set(action.type,action.value);
  else if(action.type==='field'&&Object.hasOwn(state.fields,action.key)&&raw()){if(task.kind==='model'&&action.key==='scale'&&state.fields.scale!==action.value&&state.testResult){state.previousTest=copy(state.testResult);state.testResult=null;state.revisions++;}state.fields[action.key]=action.value;handled=true;}
  else if(['numerator','denominator','keyAnswer','distanceDraft','repeat','prediction','belief','decision'].includes(action.type)&&Object.hasOwn(state,action.type)&&typeof state[action.type]==='string'&&raw()){if(action.type==='prediction'&&state.originalSeen)fail('locked');else set(action.type,action.value);}
  else if(action.type==='prediction-value'&&Object.hasOwn(state.prediction??{},action.key)&&raw()){
   if(state.locked)fail('locked');else {state.prediction[action.key]=action.value;handled=true;}
  }
  else switch(task.kind){
   case 'code-trace':
    if(action.type==='trace-value'&&index(state.values)&&raw()){state.values[action.index]=action.value;handled=true;}
    else if(action.type==='step'){
     if(state.cursor>=s.ops.length)fail('step-limit');
     else if(!integer(state.values[state.cursor],-999,999))fail('prediction-needed');
     else {state.cursor++;state.actual=trace(s).slice(0,state.cursor+1);handled=true;}
    }break;
   case 'code-create':{
    if(action.type==='append'&&['N','S','E','W'].includes(action.command)){
     if(state.program.length>=20)fail('command-limit');else {state.program.push(action.command);state.executed=false;state.cursor=0;state.path=[copy(s.start)];handled=true;}
    }else if(action.type==='move'&&route==='grid-route'&&['N','S','E','W'].includes(action.command)){
     const freshPath=state.program.reduce((ps,c)=>{const q=gridStep(ps.at(-1),c,s.size);return q?[...ps,q]:ps;},[copy(s.start)]);const next=gridStep(freshPath.at(-1),action.command,s.size);if(!next)fail('grid-edge');else if(state.program.length>=20)fail('command-limit');else {state.program.push(action.command);state.path=[...freshPath,next];state.cursor=state.program.length;state.executed=true;handled=true;}
    }else if(action.type==='remove-command'&&index(state.program)){
     state.program.splice(action.index,1);state.cursor=0;state.path=[copy(s.start)];state.executed=false;handled=true;
    }else if(action.type==='move-command'&&index(state.program)&&[-1,1].includes(action.delta)&&index(state.program,action.index+action.delta)){
     [state.program[action.index],state.program[action.index+action.delta]]=[state.program[action.index+action.delta],state.program[action.index]];state.path=[copy(s.start)];state.cursor=0;state.executed=false;handled=true;
    }else if(['run','step'].includes(action.type)){
     if(!state.program.length)fail('need-steps');else {let path=action.type==='run'?[copy(s.start)]:copy(state.path),cursor=action.type==='run'?0:state.cursor,end=action.type==='run'?state.program.length:Math.min(cursor+1,state.program.length);let okay=true;
      for(;cursor<end;cursor++){const q=gridStep(path.at(-1),state.program[cursor],s.size);if(!q){okay=false;break;}path.push(q);}if(!okay)fail('grid-edge');else {state.path=path;state.cursor=cursor;state.executed=cursor===state.program.length;handled=true;}}
    }break;
   }
   case 'code-loop':case 'code-alter':{
    if(action.type==='append'&&['F','R','L'].includes(action.command)){
     if(state.program.length>=24)fail('command-limit');else if(action.command==='F'&&!integer(state.distanceDraft,1,8))fail('input-range');else {state.program.push({op:action.command,n:action.command==='F'?Number(state.distanceDraft):90});state.runSignature=null;state.path=[];handled=true;}
    }else if(action.type==='remove-command'&&index(state.program)){state.program.splice(action.index,1);state.runSignature=null;state.path=[];handled=true;}
    else if(action.type==='move-command'&&index(state.program)&&[-1,1].includes(action.delta)&&index(state.program,action.index+action.delta)){[state.program[action.index],state.program[action.index+action.delta]]=[state.program[action.index+action.delta],state.program[action.index]];state.runSignature=null;state.path=[];handled=true;}
    else if(action.type==='run-original'&&task.kind==='code-alter'){
     if(!text(state.prediction))fail('prediction-needed');else {state.originalPath=turtle([{op:'F',n:s.side},{op:'R',n:90}],s.originalRepeat).path;state.originalSeen=true;handled=true;}
    }else if(action.type==='run'){
     if(task.kind==='code-alter'&&(!text(state.prediction)||!state.originalSeen))fail('prediction-needed');
     else if(!state.program.length)fail('need-steps');else if(route!=='unfold'&&!integer(state.repeat,1,8))fail('input-range');
     else {const run=turtle(state.program,route==='unfold'?1:Number(state.repeat));state.path=run.path;state.direction=run.direction;state.runSignature=programSignature(state);handled=true;}
    }break;
   }
   case 'code-concurrent':
    if(action.type==='beat-value'&&index(state.table)&&[0,1].includes(action.track)&&raw()){state.table[action.index][action.track]=action.value;handled=true;}
    else if(action.type==='tick'){
     if(state.tick>=s.beats)fail('step-limit');else if(!state.table[state.tick].every(v=>integer(v,0,100)))fail('prediction-needed');else {state.tick++;handled=true;}
    }else if(action.type==='serial-tick'){if(state.sequential>=s.beats*2)fail('step-limit');else {state.sequential++;handled=true;}}break;
   case 'model':
    if(action.type==='tool'&&['seat','block','entrance','empty'].includes(action.value))set('tool',action.value);
    else if(action.type==='cell'&&index(state.cells)){
     if(state.tool==='entrance'&&!(action.index%s.width===0||action.index%s.width===s.width-1||action.index<s.width||action.index>=s.width*(s.height-1)))fail('entrance-edge');
     else {if(state.testResult&&state.cells[action.index]!==state.tool){state.previousTest=copy(state.testResult);state.testResult=null;state.revisions++;}if(state.tool==='entrance')state.cells=state.cells.map(c=>c==='entrance'?'empty':c);state.cells[action.index]=state.tool;handled=true;}
    }else if(action.type==='test-plan'){
     if(!integer(state.fields.scale,1,100))fail('scale-needed');else {state.testResult=planTest(task,state);handled=true;}
    }break;
   case 'question':
    if(action.type==='category'&&s.materials.includes(action.value))set('categories',toggle(state.categories,action.value));break;
   case 'collect':
    if(action.type==='record'&&index(state.records)&&raw()){if(route!=='real-material'&&!['red','blue','green',''].includes(action.value))fail('invalid-action');else {state.records[action.index]=action.value;handled=true;}}break;
   case 'tally':case 'mode':
    if(action.type==='count'&&index(state.counts)&&[-1,1].includes(action.delta)){
     const next=state.counts[action.index]+action.delta;if(next<0||next>30)fail('input-range');else {state.counts[action.index]=next;handled=true;}
    }else if(action.type==='frequency'&&index(state.frequencies)&&raw()){state.frequencies[action.index]=action.value;handled=true;}
    else if(action.type==='select-card'&&index(state.placements))set('selected',action.index);
    else if(action.type==='place'&&index(state.placements,state.selected)&&index(s.categories,action.region)){state.placements[state.selected]=action.region;state.selected=null;handled=true;}
    else if(action.type==='mark'&&index(s.categories,action.index))set('marked',toggle(state.marked,action.index));break;
   case 'sort':
    if(action.type==='select-card'&&index(state.placements))set('selected',action.index);
    else if(action.type==='place'&&index(state.placements,state.selected)&&Number.isInteger(action.region)&&action.region>=0&&action.region<4){state.placements[state.selected]=action.region;state.selected=null;handled=true;}break;
   case 'combinations':case 'expected':
    if(action.type==='choose'&&index(s.attributes)&&s.attributes[action.index].includes(action.value)){state.draft[action.index]=action.value;handled=true;}
    else if(action.type==='add-outcome'){
     if(state.draft.some((v,i)=>!s.attributes[i].includes(v)))fail('choose-all');else if(state.entries.includes(key(state.draft)))fail('duplicate');else {state.entries.push(key(state.draft));state.draft=s.attributes.map(()=>'');handled=true;}
    }else if(action.type==='table-outcome'&&typeof action.key==='string'&&cartesian(s.attributes).some(v=>key(v)===action.key))set('entries',toggle(state.entries,action.key));
    else if(action.type==='remove-outcome'&&state.entries.includes(action.key)){state.entries=state.entries.filter(v=>v!==action.key);state.marked=state.marked.filter(v=>v!==action.key);handled=true;}
    else if(action.type==='mark-outcome'&&state.entries.includes(action.key))set('marked',toggle(state.marked,action.key));
    else if(task.kind==='expected'&&action.type==='group'&&index(state.groups)&&[-1,1].includes(action.delta)){
     const n=state.groups[action.index]+action.delta;if(n<0||sum(state.groups)+action.delta>s.people)fail('input-range');else {state.groups[action.index]=n;handled=true;}
    }break;
   case 'read-graph':if(action.type==='marker'&&integer(action.value,0,20))set('marker',Number(action.value));break;
   case 'build-graph':
    if(action.type==='apply-labels'){handled=true;}
    else if(action.type==='key'&&raw())set('key',action.value);
    else if(action.type==='height'&&index(state.heights)&&[-1,1].includes(action.delta)){
     const n=state.heights[action.index]+action.delta;if(n<0||n>30)fail('input-range');else {state.heights[action.index]=n;handled=true;}
    }else if(action.type==='unit'&&index(state.units)&&[-1,1,5,10].includes(action.delta)){
     const n=state.units[action.index]+action.delta;if(n<0||n>60)fail('input-range');else {state.units[action.index]=n;handled=true;}
    }break;
   case 'compare':case 'argument':if(action.type==='mark'&&index(s.values))set('marked',toggle(state.marked,action.index));break;
   case 'mean':
    if(action.type==='from'&&index(state.counts))set('from',action.index);
    else if(action.type==='to'&&index(state.counts)&&index(state.counts,state.from)){
     if(action.index===state.from||state.counts[state.from]<1)fail('input-range');else {state.counts[state.from]--;state.counts[action.index]++;handled=true;}
    }else if(action.type==='take'&&index(state.counts)){
     if(state.counts[action.index]<1)fail('input-range');else {state.counts[action.index]--;state.pool++;handled=true;}
    }else if(action.type==='give'&&index(state.counts)){
     if(state.pool<1)fail('input-range');else {state.pool--;state.counts[action.index]++;handled=true;}
    }break;
   case 'population':
    if(action.type==='lock-prediction'){
     if(!['impossible','unlikely','unknown','likely','certain'].includes(state.prediction.meanLikelihood)||!['impossible','unlikely','unknown','likely','certain'].includes(state.prediction.modeLikelihood)||!text(state.prediction.meanReason)||!text(state.prediction.modeReason))fail('prediction-needed');else {state.meanLikelihoodPredictionRecorded=true;state.modeLikelihoodPredictionRecorded=true;state.predictionReasonsRecorded=true;set('locked',true);}
    }else if(action.type==='reveal'){
     if(!state.locked||!state.meanLikelihoodPredictionRecorded||!state.modeLikelihoodPredictionRecorded||!state.predictionReasonsRecorded)fail('prediction-needed');else {state.revealed=true;state.bCounts=copy(s.b);handled=true;}
    }else if(action.type==='population-from'&&['a','b'].includes(action.group)&&Array.isArray(state[action.group+'Counts'])&&index(state[action.group+'Counts'])){state.from=action.index;state.fromGroup=action.group;handled=true;}
    else if(action.type==='population-to'&&['a','b'].includes(action.group)&&action.group===state.fromGroup&&Array.isArray(state[action.group+'Counts'])&&index(state[action.group+'Counts'])&&index(state[action.group+'Counts'],state.from)){
     const cs=state[action.group+'Counts'];if(action.index===state.from||cs[state.from]<1)fail('input-range');else {cs[state.from]--;cs[action.index]++;handled=true;}
    }break;
   case 'likelihood':
    if(action.type==='likelihood'&&index(state.placements)&&integer(action.value,0,4)){state.placements[action.index]=Number(action.value);handled=true;}
    else if(action.type==='bag'&&index(state.bag)&&[-1,1].includes(action.delta)){
     const n=state.bag[action.index]+action.delta;if(n<0||sum(state.bag)+action.delta>12)fail('input-range');else {state.bag[action.index]=n;state.seen=[];handled=true;}
    }else if(action.type==='draw'){
     if(!same(state.bag,s.counts))fail('bag-needed');else if(state.seen.length>=16)fail('step-limit');else {const bag=state.bag.flatMap((n,i)=>Array(n).fill(i)),offset=[2,0,5,7,1,4,6,3,0,5,2,7,1,6,4,3][state.seen.length];state.seen.push(bag[offset%bag.length]);handled=true;}
    }break;
   case 'noreplace':
    if(action.type==='choose-card'&&[0,1].includes(action.slot)&&index(s.cards,action.index)){
     if(state.draft[1-action.slot]===action.index)fail('without-replacement');else {state.draft[action.slot]=action.index;handled=true;}
    }else if(action.type==='add-pair'){
     if(state.draft.some(i=>!index(s.cards,i)))fail('choose-all');else {const pair=route==='outcome-tree'?state.draft:[...state.draft].sort((a,b)=>a-b),k=pair.join('|');if(state.entries.includes(k))fail('duplicate');else {state.entries.push(k);state.draft=[-1,-1];state.merged=false;handled=true;}}
    }else if(action.type==='remove-outcome'&&state.entries.includes(action.key)){state.entries=state.entries.filter(k=>k!==action.key);state.merged=false;handled=true;}
    else if(action.type==='merge-pairs'&&route==='outcome-tree')set('merged',true);break;
   case 'design':
    if(action.type==='color'&&['red','blue','green','yellow'].includes(action.value))set('selectedColor',action.value);
    else if(action.type==='sector'&&index(state.colors)){state.colors[action.index]=state.selectedColor;handled=true;}break;
   case 'experiment':
    if(action.type==='lock-prediction'){
     if(!integer(state.prediction.heads,0,s.trials)||!integer(state.prediction.tails,0,s.trials)||Number(state.prediction.heads)+Number(state.prediction.tails)!==s.trials||!text(state.prediction.why))fail('prediction-needed');else set('locked',true);
    }else if(action.type==='trial'&&route==='chance-experiment'){
     if(!state.locked)fail('prediction-needed');else if(state.positions[state.series]>=s.trials)fail('step-limit');else {state.observations[state.series].push(s.series[state.series][state.positions[state.series]]);state.positions[state.series]++;handled=true;}
    }else if(action.type==='next-series'){
     if((route==='chance-experiment'?state.positions[0]:sum(state.real[0]))!==s.trials)fail('trials-needed');else if(state.series===1)fail('step-limit');else set('series',1);
    }else if(action.type==='real-trial'&&route==='real-material'&&[0,1].includes(action.index)){
     if(!state.locked)fail('prediction-needed');else if(sum(state.real[state.series])>=s.trials)fail('step-limit');else {state.real[state.series][action.index]++;handled=true;}
    }break;
  }
  if(!handled)state.error='invalid-action';
  if(!state.error&& !same({...state,history:[]},{...previous,history:[]})){
   const before=copy(previous);delete before.history;state.history=[...previous.history,before].slice(-80);
  }
  return state;
 }
 function result(status,code,evidence='closed-response'){return {status,code:'dlc-'+code,evidence};}
 const need=(code='answer-needed')=>result('incomplete',code,'none');
 const revise=(code='revise-result')=>result('revise',code);
 const discuss=()=>result('discuss','discuss','closed-parts-checked-open-explanation-unassessed');
 const closed=()=>result('match','closed-match','named-model-and-closed-response-only');
 function evaluate(task,route,state){
  validRoute(task,route);const s=task.seed;if(state.error)return revise(state.error);
  const numeric=(raw,wanted)=>integer(raw,-999,999)&&Number(raw)===wanted;
  switch(task.kind){
   case 'code-trace':
    if(state.values.some(v=>!integer(v,-999,999)))return need('trace-needed');
    if(!same(state.values.map(Number),trace(s).slice(1)))return revise('trace-revise');
    if(route==='code-trace'&&state.cursor!==s.ops.length)return need('run-first');
    return text(state.note)?discuss():need('explain');
   case 'code-create':{
    if(!state.executed||state.cursor!==state.program.length)return need('run-first');
    const target=s.moves.reduce((p,c)=>gridStep(p,c,s.size),s.start),counts=x=>['N','S','E','W'].map(c=>x.filter(v=>v===c).length);
    if(!same(state.path.at(-1),target)||!same(counts(state.program),counts(s.moves)))return revise('program-revise');return closed();
   }
   case 'code-loop':case 'code-alter':{
    if(state.runSignature!==programSignature(state)||!state.path.length)return need('run-first');
    const p=state.path,sideLengths=p.slice(1).map((q,i)=>Math.abs(q[0]-p[i][0])+Math.abs(q[1]-p[i][1]));
    if(p.length!==5||!same(p[0],p.at(-1))||!sideLengths.every(n=>n===s.side)||state.direction!==0||new Set(p.slice(0,-1).map(key)).size!==4)return revise('program-revise');
    if(route!=='unfold'&&(!integer(state.repeat,2,8)||Number(state.repeat)===1))return revise('loop-needed');
    if(task.kind==='code-alter'&&(!state.originalSeen||!text(state.prediction)))return need('prediction-needed');
    return text(state.note)?discuss():need('explain');
   }
   case 'code-concurrent':
    if(state.table.some(row=>row.some(v=>!integer(v,0,100))))return need('trace-needed');
    if(state.table.some((row,i)=>row.some((v,j)=>Number(v)!==s.rates[j]*(i+1))))return revise('trace-revise');
    if(route==='parallel-tracks'&&state.tick!==s.beats)return need('run-first');
    if(state.sequential!==s.beats*2)return need('serial-needed');return text(state.note)?discuss():need('explain');
   case 'model':
    if(route==='real-material')return ['question','assumptions','scale','test','revision'].every(k=>text(state.fields[k]))?result('discuss','real-discuss','reported-real-activity-unverified'):need('model-needed');
    if(!state.testResult||!state.previousTest||state.revisions<1||!['question','assumptions','scale','test','revision'].every(k=>text(state.fields[k])))return need('model-needed');
    return result('discuss','model-discuss','plan-model-checks-not-real-usability-or-sel');
   case 'question':
    if(!['question','population','method','dataType'].every(k=>text(state.fields[k]))||!state.categories.length)return need('plan-needed');
    if(state.fields.method!=='observation'||state.fields.dataType!=='qualitative')return revise('method-revise');
    if(s.materials.some(v=>!state.categories.includes(v)))return revise('categories-revise');return discuss();
   case 'collect':
    if(state.records.some(v=>!text(v))||!text(state.fields.source)||!text(state.fields.method)||!text(state.fields.population))return need('records-needed');
    if(route==='real-material')return result('discuss','real-discuss','reported-real-observations-unverified');
    if(!same(state.records,s.colors))return revise('records-revise');
    if(state.fields.method!=='observation'||state.fields.source!=='model')return revise('source-revise');return discuss();
   case 'tally':case 'mode':{
    const f=frequencies(s.values,s.categories),counts=route==='data-strips'?s.categories.map((_,i)=>state.placements.filter(v=>v===i).length):state.counts;
    if(route==='data-strips'&&state.placements.some(v=>v<0))return need('sort-needed');
    if(route==='data-strips'&&state.placements.some((v,i)=>s.categories[v]!==s.values[i]))return revise('sort-revise');
    if(!same(counts,f))return revise('tally-revise');
    if(state.frequencies.some(v=>!integer(v,0,100)))return need('frequency-needed');
    if(!same(state.frequencies.map(Number),f))return revise('tally-revise');
    if(task.kind==='mode'){const wanted=modes(s.values).map(v=>s.categories.indexOf(v));if(!same([...state.marked].sort(),wanted.sort()))return revise('mode-revise');return text(state.note)?discuss():need('explain');}return closed();
   }
   case 'sort':{
    if(state.placements.some(v=>v<0))return need('sort-needed');
    const expected=(s.numbers??s.cards).map(c=>{const a=s.numbers?c%2===0:c[1]==='red',b=s.numbers?c%3===0:c[0]==='circle';return (a?2:0)+(b?1:0);});
    if(!same(state.placements,expected))return revise('sort-revise');
    const wanted=task.typeId==='G3-DATA-VENN'?expected.filter(v=>v===3).length:task.typeId==='G3-DATA-CARROLL'?expected.filter(v=>v<2).length:expected.filter(v=>v>=2).length;
    if(!integer(state.answer,0,100))return need();if(!numeric(state.answer,wanted))return revise();return text(state.note)?discuss():need('explain');
   }
   case 'combinations':{
    const outcomes=cartesian(s.attributes).map(key);if(outcomes.some(v=>!state.entries.includes(v))||state.entries.length!==outcomes.length)return revise('combination-revise');
    if(!integer(state.answer,0,100))return need();if(!numeric(state.answer,outcomes.length))return revise();
    if(task.typeId==='G3-CHANCE-SEQUENCE'){
     if(!numeric(state.numerator,1)||!numeric(state.denominator,outcomes.length))return revise('fraction-revise');
     if(!same(state.marked,[key(s.attributes.map(()=> 'heads'))]))return revise('event-revise');
    }return closed();
   }
   case 'read-graph':
    if(!integer(state.keyAnswer,1,100)||!integer(state.answer,0,100))return need();
    if(!numeric(state.keyAnswer,route==='bar-graph'?s.key/2:s.key))return revise('key-revise');if(!numeric(state.answer,s.key*s.pictures))return revise('read-revise');return closed();
   case 'build-graph':{
    if(!integer(state.key,1,20))return need('scale-needed');const wantedKey=route==='bar-graph'&&s.chart==='translate'?s.barKey:s.key;
    if(Number(state.key)!==wantedKey)return revise('key-revise');
    const values=route==='data-strips'?state.units:state.heights.map(n=>n*Number(state.key)/(route==='pictograph'?2:1));
    if(!same(values,s.values))return revise('graph-revise');
    if(!['title','xLabel','yLabel','source'].every(k=>text(state.fields[k])))return need('graph-labels');return result('discuss','graph-discuss','values-and-scale-checked-label-meaning-unassessed');
   }
   case 'compare':{
    const equal=s.values.map((v,i)=>s.values.filter(n=>n===v).length>1?i:-1).filter(i=>i>=0);
    if(!same([...state.marked].sort(),equal))return revise('equal-revise');
    if(!integer(state.answer,0,100))return need();return numeric(state.answer,Math.abs(s.values[state.first]-s.values[state.second]))?closed():revise();
   }
   case 'argument':return state.marked.length&&text(state.decision)&&text(state.fields.claim)&&text(state.fields.missing)?result('discuss','argument-discuss','selected-model-evidence-and-unassessed-claim'):need('argument-needed');
   case 'mean':
    if(!integer(state.answer,0,100))return need();
    if(state.pool||!state.counts.every(n=>n===mean(s.values))||!numeric(state.answer,mean(s.values)))return revise('mean-revise');return closed();
   case 'population':
    if(!state.locked||!state.revealed)return need('prediction-needed');
    if(!numeric(state.fields.aMean,mean(s.a))||!numeric(state.fields.bMean,mean(s.b))||!listMatches(state.fields.aModes,modes(s.a))||!listMatches(state.fields.bModes,modes(s.b)))return revise('population-revise');
    if(route==='statistics-counters'&&(!state.aCounts.every(n=>n===mean(s.a))||!state.bCounts.every(n=>n===mean(s.b))))return revise('mean-revise');
    return text(state.fields.comparison)?result('discuss','population-discuss','model-statistics-checked-prediction-and-reasoning-unassessed'):need('explain');
   case 'likelihood':{
    const total=sum(s.counts),positions=s.counts.map(n=>n===0?0:n===total?4:n*2===total?2:n*2<total?1:3);
    if(!same(state.placements,positions))return revise('likelihood-revise');
    if(route==='chance-experiment'&&(!same(state.bag,s.counts)||state.seen.length<1))return need('bag-needed');return text(state.note)?discuss():need('explain');
   }
   case 'noreplace':{
    const unordered=s.cards.flatMap((_,i)=>s.cards.slice(i+1).map((_,j)=>`${i}|${i+j+1}`)),wanted=route==='outcome-tree'?s.cards.flatMap((_,i)=>s.cards.flatMap((__,j)=>i===j?[]:[`${i}|${j}`])):unordered;
    if(wanted.some(k=>!state.entries.includes(k))||state.entries.length!==wanted.length)return revise('pairs-revise');
    if(route==='outcome-tree'&&!state.merged)return need('merge-needed');
    const favorable=unordered.filter(k=>k.split('|').every(i=>s.cards[Number(i)][1]===s.target)).length;
    if(!numeric(state.answer,unordered.length)||!numeric(state.numerator,favorable)||!numeric(state.denominator,unordered.length))return revise('fraction-revise');return closed();
   }
   case 'design':{
    if(state.colors.some(v=>!v))return need('design-needed');const n=c=>state.colors.filter(v=>v===c).length;
    return n(s.impossible)===0&&n(s.least)>0&&n(s.possible)>n(s.least)&&n(s.most)>n(s.possible)?closed():revise('design-revise');
   }
   case 'experiment':
    if(!state.locked)return need('prediction-needed');
    if(route==='real-material'){if(state.real.some(xs=>sum(xs)!==s.trials))return need('trials-needed');}
    else if(state.positions.some(n=>n!==s.trials))return need('trials-needed');
    return text(state.note)?result('discuss',route==='real-material'?'real-discuss':'experiment-discuss',route==='real-material'?'reported-real-tosses-unverified':'deterministic-model-series-not-live-experiment'):need('explain');
   case 'expected':{
    const outcomes=cartesian(s.attributes).map(key),wanted=key(s.target),full=route==='expected-groups'?state.groups.every(n=>n===s.people/outcomes.length):state.entries.length===outcomes.length&&outcomes.every(k=>state.entries.includes(k));
    if(!full)return revise(route==='expected-groups'?'groups-revise':'combination-revise');
    if(!same(state.marked,[wanted]))return revise('event-revise');
    if(!numeric(state.numerator,1)||!numeric(state.denominator,outcomes.length)||!numeric(state.answer,s.people/outcomes.length)||state.belief!=='estimate')return revise('expectation-revise');
    return text(state.note)?discuss():need('explain');
   }
  }return need();
 }
 function solution(task){
  const s=task.seed;switch(task.kind){
   case 'code-trace':return {kind:task.kind,trace:trace(s)};
   case 'code-create':return {kind:task.kind,program:s.moves,path:s.moves.reduce((ps,c)=>[...ps,gridStep(ps.at(-1),c,s.size)],[s.start])};
   case 'code-loop':case 'code-alter':return {kind:task.kind,program:[{op:'F',n:s.side},{op:'R',n:90}],repeat:4,...turtle([{op:'F',n:s.side},{op:'R',n:90}],4),original:task.kind==='code-alter'?turtle([{op:'F',n:s.side},{op:'R',n:90}],s.originalRepeat):null};
   case 'code-concurrent':return {kind:task.kind,table:Array.from({length:s.beats},(_,i)=>s.rates.map(n=>n*(i+1))),sharedBeats:s.beats,sequentialBeats:s.beats*2};
   case 'model':case 'question':case 'collect':case 'argument':case 'experiment':return {kind:task.kind,open:true};
   case 'tally':case 'mode':return {kind:task.kind,counts:frequencies(s.values,s.categories),modes:task.kind==='mode'?modes(s.values):[]};
   case 'sort':return {kind:task.kind,placements:(s.numbers??s.cards).map(c=>(s.numbers?c%2===0:c[1]==='red')*2+(s.numbers?c%3===0:c[0]==='circle'))};
   case 'combinations':return {kind:task.kind,outcomes:cartesian(s.attributes),numerator:task.typeId==='G3-CHANCE-SEQUENCE'?1:null,denominator:cartesian(s.attributes).length};
   case 'read-graph':return {kind:task.kind,key:s.key,answer:s.key*s.pictures};
   case 'build-graph':return {kind:task.kind,values:s.values,key:s.key,barKey:s.barKey??s.key,pictureHalves:s.values.map(n=>n/s.key*2)};
   case 'compare':return {kind:task.kind,equal:s.categories.filter((_,i)=>s.values.filter(n=>n===s.values[i]).length>1),difference:Math.abs(s.values[0]-s.values[s.values[0]===s.values[1]?2:1])};
   case 'mean':return {kind:task.kind,total:sum(s.values),mean:mean(s.values),groups:s.values.map(()=>mean(s.values))};
   case 'population':return {kind:task.kind,aMean:mean(s.a),bMean:mean(s.b),aModes:modes(s.a),bModes:modes(s.b)};
   case 'likelihood':return {kind:task.kind,positions:s.counts.map(n=>n===0?0:n*2===sum(s.counts)?2:n*2<sum(s.counts)?1:3)};
   case 'noreplace':{const pairs=s.cards.flatMap((c,i)=>s.cards.slice(i+1).map(d=>[c[0],d[0]]));return {kind:task.kind,pairs,numerator:s.cards.filter(c=>c[1]===s.target).length*(s.cards.filter(c=>c[1]===s.target).length-1)/2,denominator:pairs.length};}
   case 'design':return {kind:task.kind,colors:[...Array(5).fill(s.most),...Array(2).fill(s.possible),s.least]};
   case 'expected':return {kind:task.kind,outcomes:cartesian(s.attributes),target:s.target,numerator:1,denominator:cartesian(s.attributes).length,expected:s.people/cartesian(s.attributes).length};
  }
 }
 return {generate,initial,reduce,evaluate,solution};
}
