// BQ-LL-G3-MOCK-20261216-08 · R03@6b321cdf · Ziel V2; Population aligned to Scout R2 d4929a2.
// …-17: concrete concurrent partner coding; seed binding uses the existing renderer paper hook.
export const DATEN_LOGIK_TYPES = [
  {
    "id": "G3-CODE-TRACE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Coding",
    "title": {
      "de": "Code schrittweise lesen",
      "en": "Trace a program"
    },
    "prompt": {
      "de": "Starte bei {start}. Führe die Rechenkarten in ihrer Reihenfolge aus. Sage vor jedem Schritt den nächsten Wert voraus.",
      "en": "Start at {start}. Follow the calculation cards in order. Predict the next value before each step."
    },
    "interactionRoutes": [
      "code-trace",
      "trace-table"
    ],
    "routes": [
      "code-trace",
      "trace-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Lege dieselben Befehle als Papierkarten. Spiele sie mit einer Figur aus und notiere Zwischenzustände. Vergleiche Planung und Ausführung; der Bildschirm bestätigt keine körperliche Durchführung.",
      "en": "Make paper cards for the same instructions. Act them out with a figure and record intermediate states. Compare the plan with the execution; the screen cannot verify a physical activity."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CODE-CREATE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Coding",
    "title": {
      "de": "Einen Rasterweg programmieren",
      "en": "Program a grid route"
    },
    "prompt": {
      "de": "Starte auf {cell}. Programmiere {directions}. Plane die Befehle und führe sie aus.",
      "en": "Start at {cell}. Program {directions}. Plan the instructions, then run them."
    },
    "interactionRoutes": [
      "code-blocks",
      "grid-route"
    ],
    "routes": [
      "code-blocks",
      "grid-route"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Lege dieselben Befehle als Papierkarten. Spiele sie mit einer Figur aus und notiere Zwischenzustände. Vergleiche Planung und Ausführung; der Bildschirm bestätigt keine körperliche Durchführung.",
      "en": "Make paper cards for the same instructions. Act them out with a figure and record intermediate states. Compare the plan with the execution; the screen cannot verify a physical activity."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CODE-LOOP",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Coding",
    "title": {
      "de": "Eine Schleife bauen",
      "en": "Build a loop"
    },
    "prompt": {
      "de": "Programmiere ein Quadrat mit Seitenlänge {side} Schritte. Baue einen Wiederholungsblock und vergleiche ihn mit einer langen Befehlsliste.",
      "en": "Program a square with sides of {side} steps. Build a repeat block and compare it with a long instruction list."
    },
    "interactionRoutes": [
      "code-blocks",
      "unfold"
    ],
    "routes": [
      "code-blocks",
      "unfold"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Lege dieselben Befehle als Papierkarten. Spiele sie mit einer Figur aus und notiere Zwischenzustände. Vergleiche Planung und Ausführung; der Bildschirm bestätigt keine körperliche Durchführung.",
      "en": "Make paper cards for the same instructions. Act them out with a figure and record intermediate states. Compare the plan with the execution; the screen cannot verify a physical activity."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CODE-CONCURRENT",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Coding",
    "title": {
      "de": "Gleichzeitig oder nacheinander",
      "en": "Together or in sequence"
    },
    "prompt": {
      "de": "A geht je Takt {a} Feld(er), B geht {b}. Beide starten gleichzeitig bei 0. Sage ihre Positionen nach jedem von {beats} gemeinsamen Takten voraus. Vergleiche anschließend mit nacheinander.",
      "en": "A moves {a} cell(s) per beat and B moves {b}. Both start together at 0. Predict both positions after each of {beats} shared beats. Then compare with taking turns."
    },
    "interactionRoutes": [
      "parallel-tracks",
      "beat-table"
    ],
    "routes": [
      "parallel-tracks",
      "beat-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Material: zwei Figuren, zwei Papierstreifen, Stift, zwei Feldreihen mit je einem Startfeld 0 und eine eigene Tabelle „Signal | Position A | Position B“.\n\nAusgangsauftrag: Beide Figuren starten bei 0. A bewegt sich je Signal {a} {unitA} vorwärts, B {b} {unitB}. Es gibt {beats} gemeinsame Signale.\n\n1. Schreiben: Beschriftet einen Streifen mit A und einen mit B. Schreibt selbst auf jeden Streifen {beats} einzelne, nummerierte Bewegungsbefehle. Jeder A-Befehl soll {a} {unitA} vorwärtsführen, jeder B-Befehl {b} {unitB}. Lest beide Folgen gemeinsam.\n\n2. Gemeinsam ausführen: Vereinbart ein gemeinsames Signal. Bei jedem Signal führt jede Figur genau die nächste Anweisung ihres Streifens aus. Notiert nach jedem Signal beide Positionen in eurer Tabelle.\n\n3. Seriell vergleichen: Setzt beide Figuren auf 0 zurück. Führt dieselben Streifen nacheinander aus: zuerst A vollständig, dann B vollständig. Notiert nach jeder Anweisung beide Positionen. Vergleicht mit dem gemeinsamen Ablauf: Wann bewegt sich welche Figur, wann wartet sie?\n\n4. Ändern und vorher vorhersagen: Ändert genau einen Befehl in nur einem Streifen, etwa seine Schrittweite oder Richtung. Markiert alten und neuen Befehl. Notiert VOR dem erneuten Ausführen eure erwartete Wirkung auf beide Folgen.\n\n5. Erneut ausführen und besprechen: Setzt beide Figuren auf 0 zurück und führt die geänderte und die unveränderte Folge wieder mit {beats} gemeinsamen Signalen aus. Notiert die Positionen. Vergleicht eure Vorhersage mit der Beobachtung und erklärt Unterschiede einem Menschen. Bewahrt beide Streifen, Tabellen, Vorhersage und Beobachtung als Besprechungsbelege auf.\n\nBeim gemeinsamen Handeln werden zwei gleichzeitige Folgen sichtbar. Eine Bildschirmnotiz oder Tätigkeitsangabe beweist weder die reale Durchführung noch die Richtigkeit eurer Programme.",
      "en": "Materials: two figures, two paper strips, a pencil, two rows of cells each with a starting cell 0, and your own table headed “Signal | Position A | Position B”.\n\nStarting task: Both figures start at 0. A moves {a} {unitA} forward per signal and B moves {b} {unitB}. There are {beats} shared signals.\n\n1. Write: Label one strip A and the other B. Write {beats} separate, numbered movement instructions on each strip yourselves. Each A instruction should move {a} {unitA} forward; each B instruction should move {b} {unitB}. Read both sequences together.\n\n2. Run together: Agree on a shared signal. On each signal, each figure carries out exactly the next instruction on its strip. Record both positions in your table after every signal.\n\n3. Compare in sequence: Reset both figures to 0. Run the same strips one after the other: all of A first, then all of B. Record both positions after every instruction. Compare with the shared run: When does each figure move, and when does it wait?\n\n4. Change and predict first: Change exactly one instruction on just one strip, such as its distance or direction. Mark the old and new instructions. BEFORE running again, record your predicted effect on both sequences.\n\n5. Run again and discuss: Reset both figures to 0 and run the changed and unchanged sequences again with {beats} shared signals. Record the positions. Compare your prediction with the observation and explain differences to a person. Keep both strips, tables, prediction and observation for discussion.\n\nActing together makes the two concurrent sequences visible. A screen note or activity report cannot verify a real activity or the correctness of your programs."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CODE-ALTER",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Coding",
    "title": {
      "de": "Ein Programm ändern und prüfen",
      "en": "Debug and test a program"
    },
    "prompt": {
      "de": "Das Programm soll ein Quadrat mit Seitenlänge {side} zeichnen. Es wiederholt „vorwärts {side}, rechts drehen“ bislang {repeat}-mal. Notiere zuerst deine Erwartung, teste es und ändere es. Erkläre die Wirkung.",
      "en": "The program should draw a square with sides of {side}. It currently repeats “forward {side}, turn right” {repeat} times. First record your prediction, test it, then change it. Explain the effect."
    },
    "interactionRoutes": [
      "code-blocks",
      "unfold"
    ],
    "routes": [
      "code-blocks",
      "unfold"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Lege dieselben Befehle als Papierkarten. Spiele sie mit einer Figur aus und notiere Zwischenzustände. Vergleiche Planung und Ausführung; der Bildschirm bestätigt keine körperliche Durchführung.",
      "en": "Make paper cards for the same instructions. Act them out with a figure and record intermediate states. Compare the plan with the execution; the screen cannot verify a physical activity."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-MODEL-CYCLE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Modellieren",
    "title": {
      "de": "Eine Leseecke planen und überarbeiten",
      "en": "Plan and revise a reading area"
    },
    "prompt": {
      "de": "Plane eine Leseecke für {people} Papierfiguren. Wähle Maße, lasse einen Zugang frei und prüfe erreichbare Sitzplätze. Halte Fragen, Annahmen, einen Versuch und eine Überarbeitung fest.",
      "en": "Plan a reading area for {people} paper figures. Choose dimensions, leave an entrance and test reachable seats. Record questions, assumptions, a trial and a revision."
    },
    "interactionRoutes": [
      "model-board",
      "real-material"
    ],
    "routes": [
      "model-board",
      "real-material"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Du brauchst kariertes Papier, Lineal, Schere und {people} Papierfiguren. Wähle reale Maße, markiere den Zugang und teste jeden Sitzplatz mit einer Figur. Ändere einen unbrauchbaren Plan und besprecht Fragen, Annahmen, Gefühle und Hilfe. Ein digitaler Erreichbarkeitstest ersetzt keinen realen Versuch.",
      "en": "Use graph paper, a ruler, scissors and {people} paper figures. Choose real dimensions, mark an entrance and test every seat with a figure. Revise an unsuitable plan and discuss questions, assumptions, feelings and support. A digital reachability check cannot replace a real trial."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-DATA-QUESTION",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Eine Datenfrage planen",
      "en": "Plan a data question"
    },
    "prompt": {
      "de": "Du möchtest wissen, welches Spielzeugmaterial im Modellraum am häufigsten vorkommt. Formuliere eine Frage, bestimme den untersuchten Bestand, Datenart, Methode und Kategorien.",
      "en": "You want to know which toy material is most common in a model room. Write a question and define the population, data type, method and categories."
    },
    "interactionRoutes": [
      "data-plan",
      "table-plan"
    ],
    "routes": [
      "data-plan",
      "table-plan"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-DATA-COLLECT",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Beobachtungen einzeln erfassen",
      "en": "Record individual observations"
    },
    "prompt": {
      "de": "Beobachte jeden der zehn Bausteine im Modellbild. Trage seine Farbe einzeln ein und kennzeichne Methode und Quelle. Das Bild ist synthetisch.",
      "en": "Observe each of the ten blocks in the model picture. Record each color and label the method and source. The picture is synthetic."
    },
    "interactionRoutes": [
      "data-collector",
      "real-material"
    ],
    "routes": [
      "data-collector",
      "real-material"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Wähle zehn reale Gegenstände. Bestimme eine beobachtbare Eigenschaft und passende Kategorien. Erfasse jeden Gegenstand einmal, nenne Bestand und Quelle und vergleiche mit dem Modellbild. Freiwillige Befragung und Beobachtung sind unterschiedliche Methoden; die Einträge bestätigen keine stattgefundene Erhebung.",
      "en": "Choose ten real objects. Define an observable attribute and categories. Record each object once and name the population and source. Compare with the model picture. A voluntary interview and an observation are different methods; entries cannot verify a real collection."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-DATA-TALLY",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Daten in Striche und Anzahlen übersetzen",
      "en": "Translate data into tallies and counts"
    },
    "prompt": {
      "de": "Ordne die Modellliste in Kategorien. Setze für jeden Wert genau einen Strich und trage die Häufigkeiten ein.",
      "en": "Organize the model list into categories. Make exactly one tally for each value and record the frequencies."
    },
    "interactionRoutes": [
      "tally-table",
      "data-strips"
    ],
    "routes": [
      "tally-table",
      "data-strips"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-TWOWAY",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Nach zwei Merkmalen ordnen",
      "en": "Sort by two attributes"
    },
    "prompt": {
      "de": "Ordne die Karten nach Farbe rot/blau und Form Kreis/Dreieck. Wie viele Karten sind rot? Erkläre eine Zuordnung.",
      "en": "Sort the cards by red/blue and circle/triangle. How many cards are red? Explain one placement."
    },
    "interactionRoutes": [
      "two-way-table",
      "classification-tree"
    ],
    "routes": [
      "two-way-table",
      "classification-tree"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-VENN",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Mit Schnittmenge und Außenbereich sortieren",
      "en": "Sort with overlap and outside regions"
    },
    "prompt": {
      "de": "Sortiere die Zahlen nach „gerade“ und „Vielfaches von 3“. Nutze auch Schnittmenge und Außenbereich. Wie viele gehören zu beiden? Erkläre eine Zuordnung.",
      "en": "Sort the numbers by “even” and “multiple of 3”, including the overlap and outside. How many belong to both? Explain one placement."
    },
    "interactionRoutes": [
      "venn",
      "two-way-table"
    ],
    "routes": [
      "venn",
      "two-way-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-CARROLL",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Eigenschaften und ihr Gegenteil nutzen",
      "en": "Use properties and their complements"
    },
    "prompt": {
      "de": "Sortiere nach rot/nicht rot und Kreis/kein Kreis. Wie viele Karten sind nicht rot? Erkläre, warum „nicht rot“ mehr als eine Farbe umfassen kann.",
      "en": "Sort by red/not red and circle/not circle. How many cards are not red? Explain why “not red” can include more than one color."
    },
    "interactionRoutes": [
      "carroll",
      "venn"
    ],
    "routes": [
      "carroll",
      "venn"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-TREE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Einen Klassifikationsbaum bauen",
      "en": "Build a classification tree"
    },
    "prompt": {
      "de": "Baue alle Kombinationen aus Form, Farbe und Größe. Ergänze jeden Endpfad nur einmal. Wie viele Kombinationen sind möglich?",
      "en": "Build every combination of shape, color and size. Record each end path once. How many combinations are possible?"
    },
    "interactionRoutes": [
      "classification-tree",
      "combination-table"
    ],
    "routes": [
      "classification-tree",
      "combination-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-GRAPH-READ",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Ein Bilddiagramm und seine Skala lesen",
      "en": "Read a pictograph and its scale"
    },
    "prompt": {
      "de": "Wie viele {plant} zeigt das Diagramm? Nutze die Legende oder Skala. Trage den Wert eines ganzen Bildes und die Pflanzenanzahl getrennt ein.",
      "en": "How many {plant} does the graph show? Use the key or scale. Record the value of a full picture and the plant count separately."
    },
    "interactionRoutes": [
      "pictograph",
      "bar-graph"
    ],
    "routes": [
      "pictograph",
      "bar-graph"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-BAR-BUILD",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Ein Balkendiagramm bauen",
      "en": "Build a bar graph"
    },
    "prompt": {
      "de": "Baue für die Modellwerte {values} ein Balkendiagramm mit Skalenschritt {key}. Ergänze Titel, Achsen und Quelle „Modellwerte“.",
      "en": "Build a bar graph for model values {values} with scale steps of {key}. Add a title, axis labels and the source “model values”."
    },
    "interactionRoutes": [
      "bar-graph",
      "data-strips"
    ],
    "routes": [
      "bar-graph",
      "data-strips"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-PICTO-BUILD",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Ein Bilddiagramm bauen",
      "en": "Build a pictograph"
    },
    "prompt": {
      "de": "Zeige die Modellwerte {values} als Bilddiagramm. Ein ganzes Bild steht für {key}. Setze auch halbe Bilder und ergänze Titel, Kategorien und Quelle.",
      "en": "Show model values {values} as a pictograph. One full picture represents {key}. Use half pictures too and add a title, categories and source."
    },
    "interactionRoutes": [
      "pictograph",
      "data-strips"
    ],
    "routes": [
      "pictograph",
      "data-strips"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-TRANSLATE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Daten zwischen Diagrammen übersetzen",
      "en": "Translate between graphs"
    },
    "prompt": {
      "de": "Die Ausgangsbalken zeigen Modellwerte. Stelle dieselben Werte neu dar: als Balken mit Schritt {barKey} oder als Bilddiagramm mit einem Bild für {key}. Beschrifte dein Diagramm.",
      "en": "The source bars show model values. Rebuild the same values using bars with steps of {barKey} or pictures worth {key}. Label your graph."
    },
    "interactionRoutes": [
      "bar-graph",
      "pictograph"
    ],
    "routes": [
      "bar-graph",
      "pictograph"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-COMPARE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Daten vergleichen und Unterschiede berechnen",
      "en": "Compare data and calculate differences"
    },
    "prompt": {
      "de": "Welche Kategorien haben denselben Wert? Markiere sie. Um wie viel unterscheiden sich {first} und {second}?",
      "en": "Which categories have the same value? Mark them. What is the difference between {first} and {second}?"
    },
    "interactionRoutes": [
      "bar-graph",
      "frequency-table"
    ],
    "routes": [
      "bar-graph",
      "frequency-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-ARGUMENT",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Eine Aussage mit Daten begründen",
      "en": "Support a claim with data"
    },
    "prompt": {
      "de": "In einem Modelltest wurden Weg A und B an unterschiedlich vielen Tagen benutzt. Markiere Belege, entscheide, welchen Weg du zuerst reparieren würdest, und notiere eine fehlende Information.",
      "en": "In a model test, routes A and B were used on different numbers of days. Mark evidence, choose which route you would repair first, and record missing information."
    },
    "interactionRoutes": [
      "evidence-board",
      "bar-graph"
    ],
    "routes": [
      "evidence-board",
      "bar-graph"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Zeichne dieselben Daten auf Papier. Markiere Belege, erkläre deine Entscheidung einem Menschen und sammelt fehlende Informationen. Nutzungstage beweisen weder Ursache noch Schäden.",
      "en": "Draw the same data on paper. Mark evidence, explain your decision to a person and collect missing information. Days of use do not prove a cause or the state of repairs."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-DATA-MEAN",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Den Mittelwert umverteilen",
      "en": "Redistribute to find the mean"
    },
    "prompt": {
      "de": "Verteile die Modellwürfel der Gruppen {values} um, bis alle Gruppen gleich viel haben. Die Gesamtmenge bleibt erhalten. Trage dann den Mittelwert ein.",
      "en": "Redistribute the model cubes from groups {values} until all groups have the same amount. Keep the total unchanged. Then record the mean."
    },
    "interactionRoutes": [
      "statistics-counters",
      "pool"
    ],
    "routes": [
      "statistics-counters",
      "pool"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-MODE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Modalwerte finden",
      "en": "Find the modes"
    },
    "prompt": {
      "de": "Ordne die Modellliste nach Werten, erfasse ihre Häufigkeiten und markiere alle Modalwerte. Erkläre den Unterschied zwischen einem Wert und seiner Häufigkeit.",
      "en": "Sort the model list by value, record frequencies and mark every mode. Explain the difference between a value and its frequency."
    },
    "interactionRoutes": [
      "tally-table",
      "data-strips"
    ],
    "routes": [
      "tally-table",
      "data-strips"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-DATA-POPULATION",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Daten und Logik",
    "title": {
      "de": "Zwei Modellgruppen vergleichen",
      "en": "Compare two model populations"
    },
    "prompt": {
      "de": "Modellfiguren zählen Würfel. Gruppe A hat die Werte {values}. Wie wahrscheinlich hältst du denselben Mittelwert bei Gruppe B? Wie wahrscheinlich dieselben Modalwerte? Halte beide Einschätzungen mit je einem Grund fest, bevor du B ansiehst.",
      "en": "Model figures count cubes. Group A has the values {values}. How likely do you think group B is to have the same mean? What about the same mode or modes? Record both predictions with a reason for each before you see B."
    },
    "interactionRoutes": [
      "statistics-counters",
      "population-table"
    ],
    "routes": [
      "statistics-counters",
      "population-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Verwende zwei getrennte Gruppen oder Zeiträume mit derselben Frage und derselben Einheit. Notiere deine Vorhersage vor der zweiten Erhebung. Erhebe echte Daten freiwillig, kennzeichne Quellen und besprecht Mittelwert/Modalwerte. Die Modellwerte belegen keine echte Befragung.",
      "en": "Use two separate groups or time periods with the same question and unit. Record a prediction before the second collection. Collect real data voluntarily, label the sources and discuss means and modes. The model values do not prove a real survey."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-CHANCE-LIKELIHOOD",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Chancen sprachlich einordnen",
      "en": "Describe likelihood in words"
    },
    "prompt": {
      "de": "Im Modellbeutel liegen {red} rote und {blue} blaue gleichartige Plättchen, keine grünen. Ordne die Chancen für jede Farbe ein. Begründe mit dem Bestand, nicht mit dem nächsten Einzelzug.",
      "en": "The model bag holds {red} red and {blue} blue identical counters and no green ones. Describe each color’s likelihood using the contents, not the next single draw."
    },
    "interactionRoutes": [
      "likelihood-line",
      "chance-experiment"
    ],
    "routes": [
      "likelihood-line",
      "chance-experiment"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CHANCE-COMBINE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Alle Kombinationen bilden",
      "en": "Build every combination"
    },
    "prompt": {
      "de": "Wähle aus drei Flaggenfarben und zwei Zeichen. Baue alle unterschiedlichen Flaggen einmal und prüfe ihre Anzahl. Häufigkeiten einer freien Wahl sind nicht vorgegeben.",
      "en": "Choose from three flag colors and two symbols. Build each different flag once and check the count. No frequencies are given for people’s free choices."
    },
    "interactionRoutes": [
      "outcome-tree",
      "combination-table"
    ],
    "routes": [
      "outcome-tree",
      "combination-table"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CHANCE-SEQUENCE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Geordnete Münzergebnisse erfassen",
      "en": "Record ordered coin outcomes"
    },
    "prompt": {
      "de": "Eine faire Münze wird {tosses}-mal unabhängig geworfen. Baue alle geordneten Ergebnisse und bestimme den Bruch für nur Kopf.",
      "en": "A fair coin is tossed independently {tosses} times. Build every ordered outcome and find the fraction for all heads."
    },
    "interactionRoutes": [
      "outcome-tree",
      "outcome-list"
    ],
    "routes": [
      "outcome-tree",
      "outcome-list"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CHANCE-NOREPLACE",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Ohne Zurücklegen ziehen",
      "en": "Draw without replacement"
    },
    "prompt": {
      "de": "Wähle zwei unterscheidbare Karten ohne Zurücklegen. Sammle alle ungeordneten Paare. Im Baum kannst du zuerst geordnete Ziehungen erfassen und dann Paare zusammenfassen. Wie groß ist die Chance auf zwei {color} Karten?",
      "en": "Choose two distinct cards without replacement. Collect every unordered pair. In the tree, first record ordered draws, then group them into pairs. What is the chance of two {color} cards?"
    },
    "interactionRoutes": [
      "outcome-list",
      "outcome-tree"
    ],
    "routes": [
      "outcome-list",
      "outcome-tree"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CHANCE-DESIGN",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Ein Chancenmodell gestalten",
      "en": "Design a chance model"
    },
    "prompt": {
      "de": "Färbe acht gleich große Felder: {most} am wahrscheinlichsten; {least} unter den möglichen Farben am seltensten; {possible} ist möglich; {impossible} ist unmöglich. Mehrere Lösungen sind möglich.",
      "en": "Color eight equal sectors: {most} most likely; {least} least likely among possible colors; {possible} possible; {impossible} impossible. There is more than one solution."
    },
    "interactionRoutes": [
      "spinner-builder",
      "bag-builder"
    ],
    "routes": [
      "spinner-builder",
      "bag-builder"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  },
  {
    "id": "G3-CHANCE-EXPERIMENT",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Vorhersage und Modellversuch vergleichen",
      "en": "Compare a prediction with model trials"
    },
    "prompt": {
      "de": "Halte eine Vorhersage für Kopf/Zahl bei 20 fairen Münzwürfen fest. Öffne dann schrittweise zwei wiederholbare Modellserien und vergleiche. Für echte Würfe nutze den Materialweg.",
      "en": "Record a prediction for heads/tails in 20 fair coin tosses. Then reveal two reproducible model series step by step and compare them. Use the material route for real tosses."
    },
    "interactionRoutes": [
      "chance-experiment",
      "real-material"
    ],
    "routes": [
      "chance-experiment",
      "real-material"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Du brauchst eine Münze, Papier und Stift. Halte vorab deine Vorhersage fest. Wirf zweimal je 20-mal, erfasse jeden Wurf und vergleiche die Serien. Eigene Einträge sind Berichte über die Durchführung; das Lernlabor 2 prüft keine realen Würfe.",
      "en": "Use a coin, paper and pencil. Record a prediction first. Toss two series of 20, record every toss and compare the series. Your entries report the activity; Lernlabor 2 cannot verify real tosses."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    },
    "solutionLabel": {
      "de": "Beobachtungen und Weg besprechen",
      "en": "Discuss observations and reasoning"
    },
    "solutionTitle": {
      "de": "Anregungen für eure Besprechung",
      "en": "Prompts for your discussion"
    }
  },
  {
    "id": "G3-CHANCE-EXPECTED",
    "family": "daten-logik",
    "subject": "maths",
    "area": "Zufall",
    "title": {
      "de": "Eine erwartete Häufigkeit schätzen",
      "en": "Estimate an expected frequency"
    },
    "prompt": {
      "de": "Drei Farben und zwei Zeichen werden für jede von {people} Modellfiguren unabhängig und gleich wahrscheinlich ausgelost. Wie viele Flaggen in {target} erwartest du ungefähr? Stelle Möglichkeiten und günstigen Fall dar. Eine Erwartung ist keine garantierte Beobachtung.",
      "en": "Three colors and two symbols are chosen independently with equal chance for each of {people} model figures. About how many {target} flags do you expect? Represent the possibilities and the favorable outcome. An expectation is not a guaranteed observation."
    },
    "interactionRoutes": [
      "outcome-tree",
      "expected-groups"
    ],
    "routes": [
      "outcome-tree",
      "expected-groups"
    ],
    "variants": [
      {
        "id": "main"
      },
      {
        "id": "parallel"
      }
    ],
    "paper": {
      "de": "Übertrage dieselben Ausgangsdaten auf Karten und Papier. Ordne bzw. zeichne selbst und notiere deine Begründung. Vergleicht den Papierweg mit deinem gespeicherten digitalen Weg.",
      "en": "Put the same source data on cards and paper. Sort or draw them yourself and record your reasoning. Compare the paper activity with your saved digital work."
    },
    "assessmentBoundary": {
      "de": "Geprüft werden nur die benannten Modellhandlungen und geschlossenen Antworten. Freie Begründungen, Planung, reale Erhebung und SEL werden gemeinsam besprochen, ohne Richtig-/Falschbewertung.",
      "en": "Only the named model actions and closed answers are checked. Open reasoning, planning, real data collection and SEL are discussed without right/wrong grading."
    }
  }
];
