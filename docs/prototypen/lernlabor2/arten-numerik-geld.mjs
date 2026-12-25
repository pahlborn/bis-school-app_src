// Canonical Scout IDs; intentionally bounded, authorized synthetic exemplars.
// Source references and expectedEvidence stay in the owner’s research catalogue.
export const NUMERIK_GELD_TYPES = [
 {
  "id": "G3-NUM-READ",
  "family": "numerik-geld",
  "modelKind": "place",
  "routes": [
   "material",
   "chart",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "read",
     "number": 607
    },
    "prompt": {
     "de": "Schreibe „sechshundertsieben“ als Zahl und zeige sie in einer Stellenwerttafel.",
     "en": "Write “six hundred seven” as a numeral and show it on a place-value chart."
    }
   },
   {
    "seed": {
     "mode": "read",
     "number": 2305
    },
    "prompt": {
     "de": "Schreibe „zweitausenddreihundertfünf“ als Zahl und baue sie mit Material.",
     "en": "Write “two thousand three hundred five” as a numeral and build it with materials."
    }
   }
  ],
  "label": {
   "de": "Zahlen lesen",
   "en": "Read numbers"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-RENAME",
  "helpExamples": [
   {
    "seed": {
     "mode": "rename",
     "number": 241,
     "counts": [
      2,
      4,
      1
     ]
    },
    "prompt": {
     "de": "Lege 241. Tausche einen Hunderter gegen Zehner und notiere beide Darstellungen.",
     "en": "Build 241. Exchange one hundred for tens and record both representations."
    }
   },
   {
    "seed": {
     "mode": "rename",
     "number": 4213,
     "counts": [
      4,
      2,
      1,
      3
     ]
    },
    "prompt": {
     "de": "Lege 4213. Tausche einen Tausender gegen Hunderter und notiere beide Darstellungen.",
     "en": "Build 4213. Exchange one thousand for hundreds and record both representations."
    }
   }
  ],
  "family": "numerik-geld",
  "modelKind": "place",
  "routes": [
   "material",
   "chart",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "rename",
     "number": 352,
     "counts": [
      3,
      5,
      2
     ]
    },
    "prompt": {
     "de": "Lege 352. Tausche einen Hunderter gegen Zehner und notiere beide Darstellungen.",
     "en": "Build 352. Exchange one hundred for tens and record both representations."
    }
   },
   {
    "seed": {
     "mode": "rename",
     "number": 3124,
     "counts": [
      3,
      1,
      2,
      4
     ]
    },
    "prompt": {
     "de": "Lege 3124. Tausche einen Tausender gegen Hunderter und notiere beide Darstellungen.",
     "en": "Build 3124. Exchange one thousand for hundreds and record both representations."
    }
   }
  ],
  "label": {
   "de": "Zahlen umbenennen",
   "en": "Rename numbers"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-DIGIT",
  "helpExamples": [
   {
    "seed": {
     "number": 303,
     "digits": [
      3,
      0,
      3
     ]
    },
    "prompt": {
     "de": "Welche Werte haben die beiden 3 in 303? Zeige den Unterschied.",
     "en": "What values do the two 3s have in 303? Show the difference."
    }
   },
   {
    "seed": {
     "number": 4041,
     "digits": [
      4,
      0,
      4,
      1
     ]
    },
    "prompt": {
     "de": "Welche Werte haben die beiden 4 in 4041? Zeige den Unterschied.",
     "en": "What values do the two 4s have in 4041? Show the difference."
    }
   }
  ],
  "family": "numerik-geld",
  "modelKind": "digit-value",
  "routes": [
   "material",
   "digit-cards",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "number": 404,
     "digits": [
      4,
      0,
      4
     ]
    },
    "prompt": {
     "de": "Welche Werte haben die beiden 4 in 404? Zeige den Unterschied.",
     "en": "What values do the two 4s have in 404? Show the difference."
    }
   },
   {
    "seed": {
     "number": 3032,
     "digits": [
      3,
      0,
      3,
      2
     ]
    },
    "prompt": {
     "de": "Welche Werte haben die beiden 3 in 3032? Zeige den Unterschied.",
     "en": "What values do the two 3s have in 3032? Show the difference."
    }
   }
  ],
  "label": {
   "de": "Ziffer und Stellenwert",
   "en": "Digits and place value"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-ORDER",
  "helpExamples": [
   {
    "seed": {
     "numbers": [
      725,
      752,
      705
     ],
     "benchmark": 800
    },
    "prompt": {
     "de": "Ordne 725, 752 und 705 aufsteigend und absteigend. Welche liegt zwischen den anderen beiden? Welche liegt näher an 800: 725 oder 752?",
     "en": "Order 725, 752 and 705 from least to greatest and from greatest to least. Which is between the other two? Which is closer to 800: 725 or 752?"
    }
   },
   {
    "seed": {
     "numbers": [
      2468,
      2486,
      2406
     ],
     "benchmark": 2500
    },
    "prompt": {
     "de": "Ordne 2468, 2486 und 2406 aufsteigend und absteigend. Welche liegt zwischen den anderen beiden? Welche liegt näher an 2500: 2468 oder 2486?",
     "en": "Order 2468, 2486 and 2406 from least to greatest and from greatest to least. Which is between the other two? Which is closer to 2500: 2468 or 2486?"
    }
   }
  ],
  "family": "numerik-geld",
  "modelKind": "order",
  "routes": [
   "number-cards",
   "positions",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "numbers": [
      468,
      486,
      406
     ],
     "benchmark": 500
    },
    "prompt": {
     "de": "Ordne 468, 486 und 406 aufsteigend und absteigend. Welche liegt zwischen den anderen beiden? Welche liegt näher an 500: 468 oder 486?",
     "en": "Order 468, 486 and 406 from least to greatest and from greatest to least. Which is between the other two? Which is closer to 500: 468 or 486?"
    }
   },
   {
    "seed": {
     "numbers": [
      3725,
      3752,
      3705
     ],
     "benchmark": 3800
    },
    "prompt": {
     "de": "Ordne 3725, 3752 und 3705 aufsteigend und absteigend. Welche liegt zwischen den anderen beiden? Welche liegt näher an 3800: 3725 oder 3752?",
     "en": "Order 3725, 3752 and 3705 from least to greatest and from greatest to least. Which is between the other two? Which is closer to 3800: 3725 or 3752?"
    }
   }
  ],
  "label": {
   "de": "Zahlen ordnen",
   "en": "Order numbers"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-CONSTRAIN",
  "family": "numerik-geld",
  "modelKind": "digit-order",
  "routes": [
   "digit-cards",
   "chart",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "digits": [
      2,
      0,
      7,
      5
     ]
    },
    "prompt": {
     "de": "Bilde mit 2, 0, 7 und 5 die kleinste vierstellige Zahl. Jede Karte wird einmal benutzt.",
     "en": "Use 2, 0, 7 and 5 once each to make the smallest four-digit number."
    }
   },
   {
    "seed": {
     "digits": [
      3,
      0,
      8,
      1
     ]
    },
    "prompt": {
     "de": "Bilde mit 3, 0, 8 und 1 die kleinste vierstellige Zahl. Jede Karte wird einmal benutzt.",
     "en": "Use 3, 0, 8 and 1 once each to make the smallest four-digit number."
    }
   }
  ],
  "label": {
   "de": "Zahlen mit Bedingungen",
   "en": "Build constrained numbers"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-CHANGE",
  "helpExamples": [
   {
    "seed": {
     "mode": "remove",
     "number": 583,
     "end": 503
    },
    "prompt": {
     "de": "Verändere 583 zu 503 mit genau einer Subtraktion. Welche Menge nimmst du weg?",
     "en": "Change 583 to 503 with one subtraction. What quantity do you remove?"
    }
   },
   {
    "seed": {
     "mode": "remove",
     "number": 5672,
     "end": 5072
    },
    "prompt": {
     "de": "Verändere 5672 zu 5072 mit genau einer Subtraktion. Welche Menge nimmst du weg?",
     "en": "Change 5672 to 5072 with one subtraction. What quantity do you remove?"
    }
   }
  ],
  "family": "numerik-geld",
  "modelKind": "place",
  "routes": [
   "material",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "remove",
     "number": 674,
     "end": 604
    },
    "prompt": {
     "de": "Verändere 674 zu 604 mit genau einer Subtraktion. Welche Menge nimmst du weg?",
     "en": "Change 674 to 604 with one subtraction. What quantity do you remove?"
    }
   },
   {
    "seed": {
     "mode": "remove",
     "number": 4583,
     "end": 4083
    },
    "prompt": {
     "de": "Verändere 4583 zu 4083 mit genau einer Subtraktion. Welche Menge nimmst du weg?",
     "en": "Change 4583 to 4083 with one subtraction. What quantity do you remove?"
    }
   }
  ],
  "label": {
   "de": "Stellenweise verändern",
   "en": "Change place-value amounts"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen, Hunderterflächen und für jeden Tausender einen Würfel; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips, hundred-flats and a cube for each thousand; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-COUNT",
  "helpExamples": [
   {
    "seed": {
     "start": 125,
     "step": 200,
     "count": 4
    },
    "prompt": {
     "de": "Beginne bei 125 und zähle in 200er-Schritten bis 925.",
     "en": "Start at 125 and count in steps of 200 up to 925."
    }
   },
   {
    "seed": {
     "start": 4350,
     "step": 200,
     "count": 4
    },
    "prompt": {
     "de": "Beginne bei 4350 und zähle in 200er-Schritten bis 5150.",
     "en": "Start at 4350 and count in steps of 200 up to 5150."
    }
   }
  ],
  "family": "numerik-geld",
  "modelKind": "count",
  "routes": [
   "jumps",
   "sequence",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "start": 150,
     "step": 200,
     "count": 4
    },
    "prompt": {
     "de": "Beginne bei 150 und zähle in 200er-Schritten bis 950.",
     "en": "Start at 150 and count in steps of 200 up to 950."
    }
   },
   {
    "seed": {
     "start": 3250,
     "step": 200,
     "count": 4
    },
    "prompt": {
     "de": "Beginne bei 3250 und zähle in 200er-Schritten bis 4050.",
     "en": "Start at 3250 and count in steps of 200 up to 4050."
    }
   }
  ],
  "label": {
   "de": "In Schritten zählen",
   "en": "Count in steps"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-ROUND",
  "helpExamples": [
   {
    "seed": {
     "number": 627,
     "units": [
      10,
      100
     ]
    },
    "prompt": {
     "de": "Runde 627 auf Zehner und Hunderter. Zeige jeweils beide Nachbarn und die Mitte. Bei gleicher Nähe runde auf.",
     "en": "Round 627 to the nearest ten and hundred. Show each pair of neighbors and its midpoint. At a tie, round up."
    }
   },
   {
    "seed": {
     "number": 2384,
     "units": [
      100,
      1000
     ]
    },
    "prompt": {
     "de": "Runde 2384 auf Hunderter und Tausender. Zeige jeweils beide Nachbarn und die Mitte. Bei gleicher Nähe runde auf.",
     "en": "Round 2384 to the nearest hundred and thousand. Show each pair of neighbors and its midpoint. At a tie, round up."
    }
   }
  ],
  "learningGoal": {
   "de": "Auf Zehner, Hunderter oder Tausender mit Abständen und Mittelpunkt runden.",
   "en": "Round to tens, hundreds or thousands using distances and the midpoint."
  },
  "family": "numerik-geld",
  "modelKind": "round",
  "routes": [
   "round-line",
   "round-material",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "number": 364,
     "units": [
      10,
      100
     ]
    },
    "prompt": {
     "de": "Runde 364 auf Zehner und Hunderter. Zeige beide Nachbarn und den Mittelpunkt.",
     "en": "Round 364 to the nearest ten and hundred. Show the neighbors and midpoint for each."
    }
   },
   {
    "seed": {
     "number": 1627,
     "units": [
      100,
      1000
     ]
    },
    "prompt": {
     "de": "Runde 1627 auf Hunderter und Tausender. Zeige jeweils beide Nachbarn und die Mitte. Bei gleicher Nähe runde auf.",
     "en": "Round 1627 to the nearest hundred and thousand. Show each pair of neighbors and its midpoint. At a tie, round up."
    }
   }
  ],
  "label": {
   "de": "Runden",
   "en": "Round numbers"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-PARITY",
  "family": "numerik-geld",
  "modelKind": "parity",
  "routes": [
   "pairing",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "numbers": [
      23
     ],
     "large": 1423
    },
    "prompt": {
     "de": "Ordne 23 Plättchen in Paare. Ist 1423 aus demselben Grund gerade oder ungerade?",
     "en": "Arrange 23 counters in pairs. Is 1423 odd or even for the same reason?"
    }
   },
   {
    "seed": {
     "numbers": [
      17
     ],
     "large": 1217
    },
    "prompt": {
     "de": "Ordne 17 Plättchen in Paare. Ist 1217 aus demselben Grund gerade oder ungerade?",
     "en": "Arrange 17 counters in pairs. Is 1217 odd or even for the same reason?"
    }
   }
  ],
  "label": {
   "de": "Gerade und ungerade",
   "en": "Odd and even"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-PARITY-RULE",
  "family": "numerik-geld",
  "modelKind": "parity",
  "routes": [
   "pairing",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "numbers": [
      37,
      25
     ]
    },
    "prompt": {
     "de": "Ohne auszurechnen: Ist 37+25 gerade? Zeige, warum zwei Reste zusammenpassen. Setze auch die gleichartige Folge 37, 39, … mit zwei Zahlen fort.",
     "en": "Without calculating the sum, is 37+25 even? Show how two leftovers fit together. Also extend the same-parity sequence 37, 39, … by two terms."
    }
   },
   {
    "seed": {
     "numbers": [
      23,
      15
     ]
    },
    "prompt": {
     "de": "Ohne die Summe auszurechnen: Ist 23+15 gerade? Zeige, wie zwei Reste zusammenpassen. Setze auch die gleichartige Folge 23, 25, … mit zwei Zahlen fort.",
     "en": "Without calculating the sum, is 23+15 even? Show how two leftovers fit together. Also extend the same-parity sequence 23, 25, … by two terms."
    }
   }
  ],
  "label": {
   "de": "Paarregeln erklären",
   "en": "Explain parity rules"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-FACT-EXTEND",
  "family": "numerik-geld",
  "modelKind": "related",
  "routes": [
   "material",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "a": 7,
     "b": 2,
     "offset": 100
    },
    "prompt": {
     "de": "Nutze 7+2=9 für 70+20 und 107+2.",
     "en": "Use 7+2=9 to solve 70+20 and 107+2."
    }
   },
   {
    "seed": {
     "a": 6,
     "b": 3,
     "offset": 200
    },
    "prompt": {
     "de": "Nutze 6+3=9 für 60+30 und 206+3. Benenne die Einheiten.",
     "en": "Use 6+3=9 for 60+30 and 206+3. Name the units."
    }
   }
  ],
  "label": {
   "de": "Grundaufgaben erweitern",
   "en": "Extend number facts"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-PARTITION",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "material",
   "jumps",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "partition",
     "a": 326,
     "b": 142
    },
    "prompt": {
     "de": "Rechne 326+142 durch Zerlegen. Zeige, welche Teile du zusammenfasst.",
     "en": "Calculate 326+142 by partitioning. Show which parts you combine."
    }
   },
   {
    "seed": {
     "mode": "partition",
     "a": 214,
     "b": 153
    },
    "prompt": {
     "de": "Rechne 214+153 durch Zerlegen. Zeige, welche Teile du zusammenfasst.",
     "en": "Calculate 214+153 by partitioning. Show which parts you combine."
    }
   }
  ],
  "label": {
   "de": "Durch Zerlegen rechnen",
   "en": "Partition to calculate"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-BRIDGE",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "jumps",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "bridge",
     "a": 46,
     "b": 8
    },
    "prompt": {
     "de": "Berechne 46+8 über den nächsten Zehner.",
     "en": "Calculate 46+8 by bridging to the next ten."
    }
   },
   {
    "seed": {
     "mode": "bridge",
     "a": 37,
     "b": 6
    },
    "prompt": {
     "de": "Berechne 37+6 über den nächsten Zehner.",
     "en": "Calculate 37+6 by bridging to the next ten."
    }
   }
  ],
  "label": {
   "de": "Über den Zehner",
   "en": "Bridge a ten"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-COMPENSATE",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "jumps",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "compensate",
     "a": 58,
     "b": 29
    },
    "prompt": {
     "de": "Rechne 58+29 über 58+30. Was muss danach passieren?",
     "en": "Calculate 58+29 using 58+30. What must happen afterwards?"
    }
   },
   {
    "seed": {
     "mode": "compensate",
     "a": 47,
     "b": 19
    },
    "prompt": {
     "de": "Rechne 47+19 über 47+20. Was muss danach passieren?",
     "en": "Calculate 47+19 using 47+20. What must happen afterwards?"
    }
   }
  ],
  "label": {
   "de": "Ausgleichen",
   "en": "Compensate"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-REORDER",
  "family": "numerik-geld",
  "modelKind": "reorder",
  "routes": [
   "number-cards",
   "groups",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "numbers": [
      18,
      7,
      2,
      3
     ]
    },
    "prompt": {
     "de": "Ordne 18+7+2+3 geschickt und erkläre, warum der Wert gleich bleibt.",
     "en": "Reorder 18+7+2+3 efficiently and explain why the value stays the same."
    }
   },
   {
    "seed": {
     "numbers": [
      26,
      8,
      4,
      2
     ]
    },
    "prompt": {
     "de": "Ordne 26+8+4+2 geschickt. Fasse günstige Paare zusammen und erkläre, warum der Wert gleich bleibt.",
     "en": "Reorder 26+8+4+2. Make useful pairs and explain why the value stays the same."
    }
   }
  ],
  "label": {
   "de": "Günstig umordnen",
   "en": "Reorder efficiently"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-STRATEGY",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "fill-up",
   "by-place",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "strategy",
     "a": 298,
     "b": 146
    },
    "prompt": {
     "de": "Löse 298+146 auf zwei Wegen. Welcher Weg nutzt die Nähe zu 300?",
     "en": "Solve 298+146 in two ways. Which method uses its closeness to 300?"
    }
   },
   {
    "seed": {
     "mode": "strategy",
     "a": 198,
     "b": 125
    },
    "prompt": {
     "de": "Löse 198+125 auf zwei Wegen. Welcher nutzt die Nähe zu 200?",
     "en": "Solve 198+125 in two ways. Which uses its closeness to 200?"
    }
   }
  ],
  "label": {
   "de": "Rechenwege vergleichen",
   "en": "Compare strategies"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-LINE-ADD",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "jumps",
   "material",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "add",
     "a": 137,
     "b": 26
    },
    "prompt": {
     "de": "Rechne 137+26. Zeige deinen Weg.",
     "en": "Calculate 137+26. Show your way."
    }
   },
   {
    "seed": {
     "mode": "add",
     "a": 126,
     "b": 37
    },
    "prompt": {
     "de": "Rechne 126+37. Zeige deinen Weg.",
     "en": "Calculate 126+37. Show your way."
    }
   }
  ],
  "label": {
   "de": "Additionssprünge",
   "en": "Addition jumps"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-LINE-SUB",
  "family": "numerik-geld",
  "modelKind": "arithmetic",
  "routes": [
   "jumps",
   "count-up",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "subtract",
     "a": 83,
     "b": 27
    },
    "prompt": {
     "de": "Zeige 83−27 rückwärts und als Ergänzen von 27 bis 83.",
     "en": "Show 83−27 by jumping back and by counting up from 27 to 83."
    }
   },
   {
    "seed": {
     "mode": "subtract",
     "a": 72,
     "b": 26
    },
    "prompt": {
     "de": "Zeige 72−26 rückwärts und als Ergänzen von 26 bis 72.",
     "en": "Show 72−26 by jumping back and by counting up from 26 to 72."
    }
   }
  ],
  "label": {
   "de": "Subtraktionssprünge",
   "en": "Subtraction jumps"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-COLUMN-ADD",
  "family": "numerik-geld",
  "modelKind": "column",
  "routes": [
   "material",
   "columns",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "op": "add",
     "a": 268,
     "b": 157
    },
    "prompt": {
     "de": "Addiere 268+157. Zeige, wo Überträge entstehen.",
     "en": "Add 268+157. Show where regrouping occurs."
    }
   },
   {
    "seed": {
     "op": "add",
     "a": 176,
     "b": 248
    },
    "prompt": {
     "de": "Addiere 176+248. Zeige, wo Überträge entstehen.",
     "en": "Add 176+248. Show where regrouping occurs."
    }
   }
  ],
  "label": {
   "de": "Schriftlich addieren",
   "en": "Column addition"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-COLUMN-SUB",
  "family": "numerik-geld",
  "modelKind": "column",
  "routes": [
   "material",
   "columns",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "op": "sub",
     "a": 604,
     "b": 278
    },
    "prompt": {
     "de": "Rechne 604−278 mit einer Stellenwerttafel und erkläre jeden Tausch.",
     "en": "Calculate 604−278 using a place-value chart and explain each exchange."
    }
   },
   {
    "seed": {
     "op": "sub",
     "a": 503,
     "b": 167
    },
    "prompt": {
     "de": "Rechne 503−167 mit der Stellenwerttafel. Zeige jeden Tausch.",
     "en": "Calculate 503−167 using a place-value chart. Show every exchange."
    }
   }
  ],
  "label": {
   "de": "Schriftlich subtrahieren",
   "en": "Column subtraction"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-INVERSE-ADD",
  "family": "numerik-geld",
  "modelKind": "facts",
  "routes": [
   "equations",
   "part-whole",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "op": "add",
     "a": 38,
     "b": 17
    },
    "prompt": {
     "de": "Bilde mit 38, 17 und 55 eine vollständige Plus-Minus-Familie.",
     "en": "Use 38, 17 and 55 to build a complete addition–subtraction fact family."
    }
   },
   {
    "seed": {
     "op": "add",
     "a": 24,
     "b": 18
    },
    "prompt": {
     "de": "Bilde mit 24, 18 und 42 die vollständige Plus-Minus-Familie.",
     "en": "Use 24, 18 and 42 to build the complete addition–subtraction family."
    }
   }
  ],
  "label": {
   "de": "Plus-Minus-Familien",
   "en": "Addition–subtraction families"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-INVERSE-MULT",
  "family": "numerik-geld",
  "modelKind": "facts",
  "routes": [
   "array",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "op": "mult",
     "a": 6,
     "b": 8
    },
    "prompt": {
     "de": "Bilde aus 6, 8 und 48 eine Mal-Geteilt-Familie.",
     "en": "Build a multiplication–division family from 6, 8 and 48."
    }
   },
   {
    "seed": {
     "op": "mult",
     "a": 4,
     "b": 9
    },
    "prompt": {
     "de": "Bilde aus 4, 9 und 36 eine vollständige Mal-Geteilt-Familie.",
     "en": "Build a complete multiplication–division family from 4, 9 and 36."
    }
   }
  ],
  "label": {
   "de": "Mal-Geteilt-Familien",
   "en": "Multiplication–division families"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-FACT-MULT",
  "family": "numerik-geld",
  "modelKind": "array",
  "routes": [
   "array",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "fact",
     "a": 7,
     "b": 5
    },
    "prompt": {
     "de": "Zeige 7×5 und den zugehörigen Geteilt-Fakt. Nutze bei Bedarf 7×10.",
     "en": "Show 7×5 and its related division fact. Use 7×10 if helpful."
    }
   },
   {
    "seed": {
     "mode": "fact",
     "a": 6,
     "b": 5
    },
    "prompt": {
     "de": "Zeige 6×5 und den zugehörigen Geteilt-Fakt. Nutze bei Bedarf 6×10.",
     "en": "Show 6×5 and its related division fact. Use 6×10 if helpful."
    }
   }
  ],
  "label": {
   "de": "Malfakten herleiten",
   "en": "Derive multiplication facts"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-GROUP-MULT",
  "family": "numerik-geld",
  "modelKind": "array",
  "routes": [
   "array",
   "jumps",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "groups",
     "a": 4,
     "b": 7
    },
    "prompt": {
     "de": "4 Reihen mit je 7 Plättchen: Wie viele sind es? Schreibe zwei passende Malgleichungen.",
     "en": "4 rows of 7 counters: how many are there? Write two matching multiplication equations."
    }
   },
   {
    "seed": {
     "mode": "groups",
     "a": 3,
     "b": 8
    },
    "prompt": {
     "de": "3 Reihen mit je 8 Plättchen: Wie viele sind es? Schreibe zwei passende Malgleichungen.",
     "en": "3 rows of 8 counters: how many are there? Write two matching multiplication equations."
    }
   }
  ],
  "label": {
   "de": "Gleiche Gruppen multiplizieren",
   "en": "Multiply equal groups"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-DIV-SHARE",
  "family": "numerik-geld",
  "modelKind": "distribution",
  "routes": [
   "groups",
   "array",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "share",
     "total": 32,
     "groups": 4
    },
    "prompt": {
     "de": "Verteile 32 Plättchen gleich auf 4 Schalen. Wie viele liegen in jeder?",
     "en": "Share 32 counters equally among 4 bowls. How many are in each?"
    }
   },
   {
    "seed": {
     "mode": "share",
     "total": 30,
     "groups": 5
    },
    "prompt": {
     "de": "Verteile 30 Plättchen gleich auf 5 Schalen. Wie viele liegen in jeder?",
     "en": "Share 30 counters equally among 5 bowls. How many are in each?"
    }
   }
  ],
  "label": {
   "de": "Gleich verteilen",
   "en": "Share equally"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-DIV-GROUP",
  "family": "numerik-geld",
  "modelKind": "distribution",
  "routes": [
   "groups",
   "jumps",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "pack",
     "total": 42,
     "size": 6
    },
    "prompt": {
     "de": "Packe 42 Karten in Päckchen zu je 6. Wie viele Päckchen entstehen?",
     "en": "Pack 42 cards into groups of 6. How many packs are made?"
    }
   },
   {
    "seed": {
     "mode": "pack",
     "total": 35,
     "size": 5
    },
    "prompt": {
     "de": "Packe 35 Karten in Päckchen zu je 5. Wie viele entstehen?",
     "en": "Pack 35 cards into packs of 5. How many packs are made?"
    }
   }
  ],
  "label": {
   "de": "Gleich große Päckchen",
   "en": "Make equal-sized packs"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-DOUBLE-HALVE",
  "family": "numerik-geld",
  "modelKind": "double",
  "routes": [
   "groups",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "start": 18
    },
    "prompt": {
     "de": "Rechne 18×4 durch zweimaliges Verdoppeln und 72÷4 durch zweimaliges Halbieren.",
     "en": "Calculate 18×4 by doubling twice and 72÷4 by halving twice."
    }
   },
   {
    "seed": {
     "start": 16
    },
    "prompt": {
     "de": "Rechne 16×4 durch zweimaliges Verdoppeln und 64÷4 durch zweimaliges Halbieren.",
     "en": "Calculate 16×4 by doubling twice and 64÷4 by halving twice."
    }
   }
  ],
  "label": {
   "de": "Verdoppeln und halbieren",
   "en": "Double and halve"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-SPLIT-MULT",
  "family": "numerik-geld",
  "modelKind": "product",
  "routes": [
   "array",
   "product-grid",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "a": 4,
     "b": 23,
     "parts": [
      20,
      3
     ]
    },
    "prompt": {
     "de": "Löse 4×23 mit 4×20 und 4×3. Zeige die Teilprodukte.",
     "en": "Solve 4×23 using 4×20 and 4×3. Show the partial products."
    }
   },
   {
    "seed": {
     "a": 3,
     "b": 24,
     "parts": [
      20,
      4
     ]
    },
    "prompt": {
     "de": "Löse 3×24 mit 3×20 und 3×4. Zeige die Teilprodukte.",
     "en": "Solve 3×24 using 3×20 and 3×4. Show the partial products."
    }
   }
  ],
  "label": {
   "de": "Teilprodukte verbinden",
   "en": "Connect partial products"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-RATIO",
  "family": "numerik-geld",
  "modelKind": "ratio",
  "routes": [
   "ratio-lines",
   "groups",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "factor": 5,
     "count": 7
    },
    "prompt": {
     "de": "Ein Zeichen steht für 5 Samen. Wie viele Samen zeigen 7 Zeichen? Zeige beide Skalen.",
     "en": "One symbol represents 5 seeds. How many seeds do 7 symbols represent? Show both scales."
    }
   },
   {
    "seed": {
     "factor": 5,
     "count": 6
    },
    "prompt": {
     "de": "Ein Zeichen steht für 5 Samen. Wie viele Samen zeigen 6 Zeichen? Zeige beide Skalen.",
     "en": "One symbol represents 5 seeds. How many seeds do 6 symbols represent? Show both scales."
    }
   }
  ],
  "label": {
   "de": "Verhältnisse skalieren",
   "en": "Scale ratios"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-WORD-CHANGE",
  "family": "numerik-geld",
  "modelKind": "word",
  "routes": [
   "part-whole",
   "jumps",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "change",
     "whole": 480,
     "known": 125
    },
    "prompt": {
     "de": "Nach dem Hinzufügen von 125 Karten liegen 480 Karten in einer Kiste. Wie viele lagen vorher darin?",
     "en": "After 125 cards are added, a box holds 480 cards. How many were there before?"
    }
   },
   {
    "seed": {
     "mode": "change",
     "whole": 350,
     "known": 120
    },
    "prompt": {
     "de": "Nach dem Hinzufügen von 120 Karten sind 350 in der Kiste. Wie viele waren vorher darin?",
     "en": "After 120 cards are added, the box holds 350 cards. How many were there before?"
    }
   }
  ],
  "label": {
   "de": "Veränderung rekonstruieren",
   "en": "Reconstruct a change"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-WORD-COMBINE",
  "family": "numerik-geld",
  "modelKind": "word",
  "routes": [
   "part-whole",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "combine",
     "whole": 570,
     "known": 235
    },
    "prompt": {
     "de": "Von 570 gesammelten Deckeln sind 235 blau. Wie viele sind nicht blau?",
     "en": "Of 570 collected lids, 235 are blue. How many are not blue?"
    }
   },
   {
    "seed": {
     "mode": "combine",
     "whole": 460,
     "known": 125
    },
    "prompt": {
     "de": "Von 460 Deckeln sind 125 blau. Wie viele sind nicht blau?",
     "en": "Of 460 lids, 125 are blue. How many are not blue?"
    }
   }
  ],
  "label": {
   "de": "Teile und Ganzes",
   "en": "Parts and whole"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-WORD-COMPARE",
  "family": "numerik-geld",
  "modelKind": "word",
  "routes": [
   "part-whole",
   "jumps",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "compare",
     "whole": 684,
     "known": 127
    },
    "prompt": {
     "de": "Team A sammelt 684 Punkte. Das sind 127 mehr als Team B. Wie viele hat Team B?",
     "en": "Team A scores 684 points, 127 more than Team B. How many points does Team B score?"
    }
   },
   {
    "seed": {
     "mode": "compare",
     "whole": 563,
     "known": 118
    },
    "prompt": {
     "de": "Team A hat 563 Punkte, 118 mehr als Team B. Wie viele hat Team B?",
     "en": "Team A has 563 points, 118 more than team B. How many does team B have?"
    }
   }
  ],
  "label": {
   "de": "Mengen vergleichen",
   "en": "Compare quantities"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-OPS-MULTISTEP",
  "family": "numerik-geld",
  "modelKind": "multistep",
  "routes": [
   "groups",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "groups": 3,
     "size": 24,
     "remove": 5
    },
    "prompt": {
     "de": "Drei Schachteln enthalten je 24 Stifte. Fünf Stifte werden abgegeben. Wie viele bleiben?",
     "en": "Three boxes contain 24 pencils each. Five pencils are given away. How many remain?"
    }
   },
   {
    "seed": {
     "groups": 4,
     "size": 12,
     "remove": 7
    },
    "prompt": {
     "de": "Vier Schachteln enthalten je 12 Stifte. Sieben werden abgegeben. Wie viele bleiben?",
     "en": "Four boxes contain 12 pencils each. Seven are given away. How many remain?"
    }
   }
  ],
  "label": {
   "de": "Mehrere Schritte planen",
   "en": "Plan multiple steps"
  },
  "paper": {
   "de": "Nutze Plättchen, Schalen und kariertes Papier. Baue die angegebenen Mengen, führe die Handlungen selbst aus und beschrifte Gruppen und Zwischengrößen.",
   "en": "Use counters, bowls and squared paper. Build the stated quantities, perform the actions yourself and label groups and intermediate amounts."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-PARTITION",
  "family": "numerik-geld",
  "modelKind": "fraction-build",
  "routes": [
   "area",
   "strips",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "partition",
     "n": 3,
     "d": 8
    },
    "prompt": {
     "de": "Teile ein Rechteck in acht gleich große Teile und färbe drei davon.",
     "en": "Partition a rectangle into eight equal parts and shade three."
    }
   },
   {
    "seed": {
     "mode": "partition",
     "n": 2,
     "d": 5
    },
    "prompt": {
     "de": "Teile ein Rechteck in fünf gleich große Teile und färbe zwei davon.",
     "en": "Partition a rectangle into five equal parts and shade two."
    }
   }
  ],
  "label": {
   "de": "Ganze gleich teilen",
   "en": "Partition a whole"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-READ",
  "family": "numerik-geld",
  "modelKind": "fraction-build",
  "routes": [
   "set",
   "area",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "read",
     "n": 4,
     "d": 10
    },
    "prompt": {
     "de": "In einer Menge von zehn gleichwertigen Plättchen sind vier markiert. Welcher Bruch ist markiert? Baue eine passende Flächendarstellung.",
     "en": "Four of ten equal-status counters are marked. What fraction is marked? Build a matching area model."
    }
   },
   {
    "seed": {
     "mode": "read",
     "n": 3,
     "d": 8
    },
    "prompt": {
     "de": "Drei von acht gleichwertigen Plättchen sind markiert. Welcher Bruch ist markiert? Baue eine Flächendarstellung.",
     "en": "Three of eight equal-status counters are marked. What fraction is marked? Build an area model."
    }
   }
  ],
  "label": {
   "de": "Brüche lesen",
   "en": "Read fractions"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-COMPARE",
  "family": "numerik-geld",
  "modelKind": "fraction-compare",
  "routes": [
   "strips",
   "fraction-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "a": [
      1,
      3
     ],
     "b": [
      1,
      6
     ]
    },
    "prompt": {
     "de": "Vergleiche 1/3 und 1/6. Welcher Anteil ist größer?",
     "en": "Compare 1/3 and 1/6. Which share is larger?"
    }
   },
   {
    "seed": {
     "a": [
      1,
      4
     ],
     "b": [
      1,
      8
     ]
    },
    "prompt": {
     "de": "Vergleiche 1/4 und 1/8. Welcher Anteil ist größer?",
     "en": "Compare 1/4 and 1/8. Which share is larger?"
    }
   }
  ],
  "label": {
   "de": "Brüche vergleichen",
   "en": "Compare fractions"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-LINE",
  "family": "numerik-geld",
  "modelKind": "fraction-count",
  "routes": [
   "fraction-line",
   "strips",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "position",
     "n": 7,
     "d": 4
    },
    "prompt": {
     "de": "Zeige 7/4 und schreibe die gemischte Zahl.",
     "en": "Show 7/4 and write the mixed number."
    }
   },
   {
    "seed": {
     "mode": "position",
     "n": 5,
     "d": 3
    },
    "prompt": {
     "de": "Zeige 5/3 und schreibe die gemischte Zahl.",
     "en": "Show 5/3 and write the mixed number."
    }
   }
  ],
  "label": {
   "de": "Brüche auf der Zahlengeraden",
   "en": "Fractions on a number line"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-EQUIV",
  "family": "numerik-geld",
  "modelKind": "fraction-equiv",
  "routes": [
   "strips",
   "fraction-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "n": 3,
     "d": 5,
     "factor": 2
    },
    "prompt": {
     "de": "Zeige, warum 3/5 und 6/10 gleich viel sind.",
     "en": "Show why 3/5 and 6/10 represent the same amount."
    }
   },
   {
    "seed": {
     "n": 2,
     "d": 3,
     "factor": 2
    },
    "prompt": {
     "de": "Zeige, warum 2/3 und 4/6 gleich viel sind.",
     "en": "Show why 2/3 and 4/6 represent the same amount."
    }
   }
  ],
  "label": {
   "de": "Gleichwertige Brüche",
   "en": "Equivalent fractions"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-FAIRSHARE",
  "family": "numerik-geld",
  "modelKind": "fraction-share",
  "routes": [
   "strips",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "total": 8,
     "people": 5
    },
    "prompt": {
     "de": "Acht gleich große Papierstreifen werden auf fünf Figuren gleich verteilt. Wie viel erhält jede?",
     "en": "Share eight equal paper strips equally among five figures. How much does each receive?"
    }
   },
   {
    "seed": {
     "total": 7,
     "people": 4
    },
    "prompt": {
     "de": "Verteile sieben gleich große Papierstreifen gleich auf vier Figuren. Wie viel erhält jede?",
     "en": "Share seven equal paper strips equally among four figures. How much does each receive?"
    }
   }
  ],
  "label": {
   "de": "Ganze und Reste verteilen",
   "en": "Share wholes and remainders"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-SHARE-COMPARE",
  "family": "numerik-geld",
  "modelKind": "fraction-scale",
  "routes": [
   "strips",
   "ratio-lines",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "total": 6,
     "people": 4,
     "other": 8
    },
    "prompt": {
     "de": "Gruppe A teilt 6 Streifen auf 4 Figuren. Wie viele Streifen braucht Gruppe B für 8 Figuren bei gleichem Anteil?",
     "en": "Group A shares 6 strips among 4 figures. How many strips does group B need for 8 figures to get the same share?"
    }
   },
   {
    "seed": {
     "total": 3,
     "people": 2,
     "other": 6
    },
    "prompt": {
     "de": "Gruppe A teilt 3 Streifen auf 2 Figuren. Wie viele braucht Gruppe B für 6 Figuren bei gleichem Anteil?",
     "en": "Group A shares 3 strips among 2 figures. How many does group B need for 6 figures to get the same share?"
    }
   }
  ],
  "label": {
   "de": "Verteilungen vergleichen",
   "en": "Compare equal shares"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-UNIT-SUM",
  "family": "numerik-geld",
  "modelKind": "fraction-count",
  "routes": [
   "strips",
   "fraction-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "sum",
     "n": 6,
     "d": 5
    },
    "prompt": {
     "de": "Lege sechs Fünftel und schreibe die passende wiederholte Addition.",
     "en": "Build six fifths and write the matching repeated addition."
    }
   },
   {
    "seed": {
     "mode": "sum",
     "n": 5,
     "d": 4
    },
    "prompt": {
     "de": "Lege fünf Viertel. Schreibe die wiederholte Addition und die gemischte Zahl.",
     "en": "Build five fourths. Write the repeated addition and the mixed number."
    }
   }
  ],
  "label": {
   "de": "Einheitsbrüche addieren",
   "en": "Add unit fractions"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-GROUP-MULT",
  "family": "numerik-geld",
  "modelKind": "fraction-count",
  "routes": [
   "strips",
   "fraction-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "mult",
     "groups": 4,
     "n": 3,
     "d": 4
    },
    "prompt": {
     "de": "Vier Portionen enthalten jeweils 3/4 Becher. Wie viele Becher sind es zusammen?",
     "en": "Four portions each contain 3/4 of a cup. How many cups is that altogether?"
    }
   },
   {
    "seed": {
     "mode": "mult",
     "groups": 3,
     "n": 2,
     "d": 3
    },
    "prompt": {
     "de": "Drei Portionen enthalten je 2/3 Becher. Wie viele Becher sind es zusammen?",
     "en": "Three portions each contain 2/3 of a cup. How many cups is that altogether?"
    }
   }
  ],
  "label": {
   "de": "Bruchgruppen multiplizieren",
   "en": "Multiply fractional groups"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-FRAC-GROUP-DIV",
  "family": "numerik-geld",
  "modelKind": "fraction-count",
  "routes": [
   "strips",
   "fraction-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "divide",
     "total": 2,
     "n": 1,
     "d": 4
    },
    "prompt": {
     "de": "Wie viele Viertelliter-Portionen passen in 2 Liter? Zeige die Portionen.",
     "en": "How many quarter-liter portions fit into 2 liters? Show the portions."
    }
   },
   {
    "seed": {
     "mode": "divide",
     "total": 3,
     "n": 1,
     "d": 3
    },
    "prompt": {
     "de": "Wie viele Drittelliter-Portionen passen in 3 Liter? Zeige die Portionen.",
     "en": "How many one-third-liter portions fit into 3 liters? Show the portions."
    }
   }
  ],
  "label": {
   "de": "Bruchportionen zählen",
   "en": "Count fractional portions"
  },
  "paper": {
   "de": "Nutze gleich lange Papierstreifen, Schere und Stifte. Markiere das Ganze, teile gleich groß und beschrifte die Anteile. Für Verteilungen nutze Figurenplätze.",
   "en": "Use equal-length paper strips, scissors and pencils. Mark the whole, partition equally and label the shares. Use figure places for sharing."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-MONEY-COUNT",
  "family": "numerik-geld",
  "modelKind": "money",
  "routes": [
   "coins",
   "jumps",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "count",
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50
     ],
     "given": [
      20,
      20,
      5,
      2
     ],
     "unit": "cent"
    },
    "prompt": {
     "de": "Ein Beispiel-Münzsatz hat Werte 1,2,5,10,20,50 Cent. Zähle 20+20+5+2 Cent.",
     "en": "A sample coin set has denominations 1, 2, 5, 10, 20, 50 cents. Total 20+20+5+2 cents."
    }
   },
   {
    "seed": {
     "mode": "count",
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50
     ],
     "given": [
      20,
      10,
      5,
      2
     ],
     "unit": "cent"
    },
    "prompt": {
     "de": "Ein Beispiel-Münzsatz hat Werte 1,2,5,10,20,50 Cent. Zähle 20+10+5+2 Cent.",
     "en": "A sample coin set has denominations 1, 2, 5, 10, 20, 50 cents. Total 20+10+5+2 cents."
    }
   }
  ],
  "label": {
   "de": "Münzen zählen",
   "en": "Count coins"
  },
  "paper": {
   "de": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
   "en": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-MONEY-MAKE",
  "family": "numerik-geld",
  "modelKind": "money",
  "routes": [
   "coins",
   "coin-counts",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "make",
     "denoms": [
      10,
      20,
      50
     ],
     "amount": 60,
     "unit": "cent"
    },
    "prompt": {
     "de": "Bilde 60 Cent mit 10-,20- und 50-Cent-Münzen auf zwei Arten. Welche braucht die wenigsten Münzen?",
     "en": "Make 60 cents in two ways using 10-, 20- and 50-cent coins. Which uses the fewest coins?"
    }
   },
   {
    "seed": {
     "mode": "make",
     "denoms": [
      5,
      10,
      20
     ],
     "amount": 30,
     "unit": "cent"
    },
    "prompt": {
     "de": "Bilde 30 Cent mit 5-,10- und 20-Cent-Münzen auf zwei Arten. Welche braucht die wenigsten Münzen?",
     "en": "Make 30 cents in two ways using 5-, 10- and 20-cent coins. Which uses the fewest coins?"
    }
   }
  ],
  "label": {
   "de": "Geld auf mehrere Arten legen",
   "en": "Make money in different ways"
  },
  "paper": {
   "de": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
   "en": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-MONEY-ROUND",
  "family": "numerik-geld",
  "modelKind": "round",
  "routes": [
   "round-line",
   "coins",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "number": 187,
     "units": [
      5
     ],
     "money": true,
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50,
      100
     ],
     "unit": "cent"
    },
    "prompt": {
     "de": "Im Beispiel wird der Gesamtbetrag auf 5 Cent gerundet. Wie wird 1,87 gerundet?",
     "en": "In this example, the total is rounded to the nearest 5 cents. How is 1.87 rounded?"
    }
   },
   {
    "seed": {
     "number": 163,
     "units": [
      5
     ],
     "money": true,
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50,
      100
     ],
     "unit": "cent"
    },
    "prompt": {
     "de": "Im Beispiel wird der Gesamtbetrag auf die nächsten 5 Cent gerundet. Wie wird 1,63 gerundet? Bei gleicher Nähe runde auf.",
     "en": "In this example, round the total to the nearest 5 cents. How is 1.63 rounded? At a tie, round up."
    }
   }
  ],
  "label": {
   "de": "Geld runden",
   "en": "Round cash amounts"
  },
  "paper": {
   "de": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
   "en": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-MONEY-CHANGE",
  "family": "numerik-geld",
  "modelKind": "money",
  "routes": [
   "coins",
   "checkout",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "change",
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50
     ],
     "price": 65,
     "paid": 90,
     "unit": "cent"
    },
    "prompt": {
     "de": "Ein Gegenstand kostet 65 Cent. Du gibst 90 Cent. Gib das Wechselgeld auf zwei Arten.",
     "en": "An item costs 65 cents and you pay 90 cents. Give the change in two ways."
    }
   },
   {
    "seed": {
     "mode": "change",
     "denoms": [
      1,
      2,
      5,
      10,
      20,
      50
     ],
     "price": 55,
     "paid": 85,
     "unit": "cent"
    },
    "prompt": {
     "de": "Ein Gegenstand kostet 55 Cent. Du gibst 85 Cent. Gib das Wechselgeld auf zwei Arten.",
     "en": "An item costs 55 cents and you pay 85 cents. Give the change in two ways."
    }
   }
  ],
  "label": {
   "de": "Wechselgeld geben",
   "en": "Give change"
  },
  "paper": {
   "de": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
   "en": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-MONEY-BASKET",
  "family": "numerik-geld",
  "modelKind": "basket",
  "routes": [
   "coins",
   "equations",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "budget": 20,
     "prices": [
      7,
      8
     ]
    },
    "prompt": {
     "de": "Du hast 20 Geldeinheiten. Zwei Artikel kosten 7 und 8. Reicht das Geld und wie viel bleibt?",
     "en": "You have 20 currency units. Two items cost 7 and 8. Is that enough and how much remains?"
    }
   },
   {
    "seed": {
     "budget": 18,
     "prices": [
      6,
      9
     ]
    },
    "prompt": {
     "de": "Du hast 18 Geldeinheiten. Zwei Artikel kosten 6 und 9. Reicht das Geld, und wie viel bleibt?",
     "en": "You have 18 currency units. Two items cost 6 and 9. Is that enough, and how much remains?"
    }
   }
  ],
  "label": {
   "de": "Einkauf und Budget",
   "en": "Shopping and budget"
  },
  "paper": {
   "de": "Schneide Spielmünzen mit genau den hier genannten Nennwerten aus. Lege die Beträge getrennt, zähle nach und zeichne zwei verschiedene Zusammenstellungen.",
   "en": "Cut out play coins with exactly the denominations stated here. Keep amounts separate, count them and draw two different combinations."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-CORE",
  "family": "numerik-geld",
  "modelKind": "pattern",
  "routes": [
   "tiles",
   "actions",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "core",
     "pattern": [
      0,
      0,
      1,
      0,
      0,
      1
     ]
    },
    "prompt": {
     "de": "Markiere den kleinsten Kern in Kreis–Kreis–Dreieck–Kreis–Kreis–Dreieck.",
     "en": "Mark the smallest core in circle–circle–triangle–circle–circle–triangle."
    }
   },
   {
    "seed": {
     "mode": "core",
     "pattern": [
      0,
      1,
      1,
      0,
      1,
      1
     ]
    },
    "prompt": {
     "de": "Markiere den kleinsten Kern in Kreis–Dreieck–Dreieck–Kreis–Dreieck–Dreieck.",
     "en": "Mark the smallest core in circle–triangle–triangle–circle–triangle–triangle."
    }
   }
  ],
  "label": {
   "de": "Musterkern finden",
   "en": "Find the repeating core"
  },
  "paper": {
   "de": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
   "en": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-TRANSLATE",
  "family": "numerik-geld",
  "modelKind": "pattern",
  "routes": [
   "tiles",
   "actions",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "mode": "translate",
     "pattern": [
      2,
      2,
      5,
      2,
      2,
      5
     ]
    },
    "prompt": {
     "de": "Zeige das Muster 2, 2, 5, 2, 2, 5 auf andere Art, mit demselben Kern.",
     "en": "Show the pattern 2, 2, 5, 2, 2, 5 in another way, with the same core."
    }
   },
   {
    "seed": {
     "mode": "translate",
     "pattern": [
      3,
      8,
      8,
      3,
      8,
      8
     ]
    },
    "prompt": {
     "de": "Zeige das Muster 3, 8, 8, 3, 8, 8 auf andere Art, mit demselben Kern.",
     "en": "Show the pattern 3, 8, 8, 3, 8, 8 in another way, with the same core."
    }
   }
  ],
  "label": {
   "de": "Muster übertragen",
   "en": "Translate a pattern"
  },
  "paper": {
   "de": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
   "en": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-OPERATE",
  "family": "numerik-geld",
  "modelKind": "pattern-ops",
  "routes": [
   "jumps",
   "sequence",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "start": 4,
     "ops": [
      5,
      -2
     ],
     "count": 6
    },
    "prompt": {
     "de": "Starte bei 4 und wiederhole +5, −2. Schreibe die nächsten sechs Werte.",
     "en": "Start at 4 and repeat +5, −2. Write the next six values."
    }
   },
   {
    "seed": {
     "start": 6,
     "ops": [
      4,
      -1
     ],
     "count": 6
    },
    "prompt": {
     "de": "Starte bei 6 und wiederhole +4, −1. Schreibe die nächsten sechs Werte.",
     "en": "Start at 6 and repeat +4, −1. Write the next six values."
    }
   }
  ],
  "label": {
   "de": "Rechenmuster ausführen",
   "en": "Follow operation patterns"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-FUNCTION",
  "family": "numerik-geld",
  "modelKind": "function",
  "routes": [
   "function-table",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "rule": 7,
     "given": [
      [
       12,
       19
      ],
      [
       20,
       27
      ]
     ],
     "input": 35,
     "output": 48
    },
    "prompt": {
     "de": "Eine Maschine macht aus 12 die 19 und aus 20 die 27. Finde eine passende Additionsregel und begründe sie an beiden Paaren. Bestimme danach die Ausgabe zu Eingabe 35 und die Eingabe zu Ausgabe 48.",
     "en": "A machine maps 12 to 19 and 20 to 27. Find a matching addition rule and explain why it fits both pairs. Then find the output for input 35 and the input for output 48."
    }
   },
   {
    "seed": {
     "rule": 6,
     "given": [
      [
       10,
       16
      ],
      [
       20,
       26
      ]
     ],
     "input": 32,
     "output": 47
    },
    "prompt": {
     "de": "Eine Maschine macht aus 10 die 16 und aus 20 die 26. Finde eine passende Additionsregel und begründe sie an beiden Paaren. Bestimme danach die Ausgabe zu Eingabe 32 und die Eingabe zu Ausgabe 47.",
     "en": "A machine maps 10 to 16 and 20 to 26. Find a matching addition rule and explain why it fits both pairs. Then find the output for input 32 and the input for output 47."
    }
   }
  ],
  "label": {
   "de": "Zahlenmaschine",
   "en": "Function machine"
  },
  "paper": {
   "de": "Zeichne eine Eingabe-Ausgabe-Tabelle mit den beiden gegebenen Paaren. Notiere eine passende Additionszahl und begründe an beiden Paaren, warum sie passt. Bestimme danach die fehlende Ausgabe und Eingabe mit Vorwärts- und Umkehrrechnung. Besprich deine Begründung mit einer erwachsenen Person.",
   "en": "Draw an input–output table with the two given pairs. Write a matching addition number and explain why it fits both pairs. Then find the missing output and input using the forward and inverse calculations. Discuss your explanation with a grown-up."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-GROW",
  "family": "numerik-geld",
  "modelKind": "growth",
  "routes": [
   "tiles",
   "function-table",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "step": 3,
     "count": 4
    },
    "prompt": {
     "de": "Figur 1 hat 3 Plättchen, jede nächste Figur 3 mehr. Wie viele haben die Figuren 1 bis 4?",
     "en": "Figure 1 has 3 tiles and each next figure has 3 more. How many do figures 1 to 4 have?"
    }
   },
   {
    "seed": {
     "step": 4,
     "count": 4
    },
    "prompt": {
     "de": "Figur 1 hat 4 Plättchen, jede nächste Figur 4 mehr. Wie viele haben die Figuren 1 bis 4?",
     "en": "Figure 1 has 4 tiles and each next figure has 4 more. How many do figures 1 to 4 have?"
    }
   }
  ],
  "label": {
   "de": "Wachsende Figuren",
   "en": "Growing figures"
  },
  "paper": {
   "de": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
   "en": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-PREDICT",
  "family": "numerik-geld",
  "modelKind": "predict",
  "routes": [
   "tiles",
   "function-table",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "core": [
      2,
      0,
      0
     ],
     "position": 20
    },
    "prompt": {
     "de": "Im wiederholten Kern Stern–Kreis–Kreis: Welches Zeichen steht an Position 20? Begründe ohne 20 Zeichen zu zeichnen.",
     "en": "For the repeating core star–circle–circle, what is at position 20? Justify without drawing 20 symbols."
    }
   },
   {
    "seed": {
     "core": [
      2,
      1,
      1
     ],
     "position": 17
    },
    "prompt": {
     "de": "Im Kern Stern–Dreieck–Dreieck: Welches Zeichen steht an Position 17? Begründe, ohne 17 Zeichen zu zeichnen.",
     "en": "For the core star–triangle–triangle, what is at position 17? Justify without drawing 17 symbols."
    }
   }
  ],
  "label": {
   "de": "Ferne Position vorhersagen",
   "en": "Predict a distant term"
  },
  "paper": {
   "de": "Nutze ausgeschnittene Formkarten oder Bewegungen. Lege/zeige die Folge, markiere Kern oder Stufen und notiere die Zuordnung bzw. Regel.",
   "en": "Use cut-out shape cards or actions. Build/perform the sequence, mark its core or stages and record the mapping or rule."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-PAT-RELATIONS",
  "family": "numerik-geld",
  "modelKind": "relation",
  "routes": [
   "equations",
   "material",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "a": 420,
     "b": 8,
     "change": 1
    },
    "prompt": {
     "de": "Setze 420+8=428,421+7=428 fort. Was bleibt gleich und was ändert sich?",
     "en": "Continue 420+8=428, 421+7=428. What stays the same and what changes?"
    }
   },
   {
    "seed": {
     "a": 230,
     "b": 9,
     "change": 1
    },
    "prompt": {
     "de": "Setze 230+9=239,231+8=239 fort. Was bleibt gleich und was ändert sich?",
     "en": "Continue 230+9=239, 231+8=239. What stays the same and what changes?"
    }
   }
  ],
  "label": {
   "de": "Zahlensatzmuster",
   "en": "Number-sentence patterns"
  },
  "paper": {
   "de": "Zeichne eine Stellenwerttafel. Nutze kleine Quadrate als Einer, Zehnerstreifen und Hunderterflächen; notiere jeden wertgleichen Tausch.",
   "en": "Draw a place-value chart. Use unit squares, ten-strips and hundred-flats; record each value-preserving exchange."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-ALG-UNKNOWN",
  "family": "numerik-geld",
  "modelKind": "unknown",
  "routes": [
   "equations",
   "part-whole",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "known": 36,
     "whole": 80
    },
    "prompt": {
     "de": "Löse n+36=80. Zeige durch Einsetzen, dass dein Wert passt.",
     "en": "Solve n+36=80. Substitute your value to show that it fits."
    }
   },
   {
    "seed": {
     "known": 27,
     "whole": 70
    },
    "prompt": {
     "de": "Löse n+27=70. Zeige durch Einsetzen, dass dein Wert passt.",
     "en": "Solve n+27=70. Substitute your value to show that it fits."
    }
   }
  ],
  "label": {
   "de": "Unbekannte Zahl",
   "en": "Unknown quantity"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-ALG-BALANCE",
  "family": "numerik-geld",
  "modelKind": "balance",
  "routes": [
   "equations",
   "number-line",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "a": 18,
     "b": 7,
     "c": 20,
     "factors": [
      4,
      6
     ],
     "sub": [
      30,
      6
     ]
    },
    "prompt": {
     "de": "Ergänze 18+7=20+□ und prüfe 4×6=30−6.",
     "en": "Complete 18+7=20+□ and check 4×6=30−6."
    }
   },
   {
    "seed": {
     "a": 16,
     "b": 8,
     "c": 20,
     "factors": [
      3,
      7
     ],
     "sub": [
      25,
      4
     ]
    },
    "prompt": {
     "de": "Ergänze 16+8=20+□ und prüfe 3×7=25−4.",
     "en": "Complete 16+8=20+□ and check 3×7=25−4."
    }
   }
  ],
  "label": {
   "de": "Gleichungen ausgleichen",
   "en": "Balance equations"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-ALG-VARIABLE",
  "family": "numerik-geld",
  "modelKind": "variable",
  "routes": [
   "function-table",
   "code-cards",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "factor": 2,
     "inputs": [
      2,
      4,
      7
     ]
    },
    "prompt": {
     "de": "Jedes Fahrrad hat 2 Räder. Nutze b für die Zahl der Fahrräder und ergänze die Tabelle für b=2,4,7.",
     "en": "Each bicycle has 2 wheels. Use b for the number of bicycles and complete the table for b=2, 4, 7."
    }
   },
   {
    "seed": {
     "factor": 2,
     "inputs": [
      3,
      5,
      8
     ]
    },
    "prompt": {
     "de": "Jedes Fahrrad hat 2 Räder. Nutze b für die Fahrradzahl und ergänze die Tabelle für b=3,5,8.",
     "en": "Each bicycle has 2 wheels. Use b for the number of bicycles and complete the table for b=3, 5, 8."
    }
   }
  ],
  "label": {
   "de": "Veränderliche Größen",
   "en": "Varying quantities"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 },
 {
  "id": "G3-NUM-USES",
  "family": "numerik-geld",
  "modelKind": "context",
  "routes": [
   "context-cards",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "number": 24,
     "item": {
      "de": "Stifte",
      "en": "pencils"
     }
    },
    "prompt": {
     "de": "Auf einer Modellschachtel steht „24 Stifte“. Was zählt die 24? Nenne eine Frage, bei der dir diese Angabe hilft.",
     "en": "A model box says “24 pencils”. What does 24 count? Give a question for which that information is useful."
    }
   },
   {
    "seed": {
     "number": 18,
     "item": {
      "de": "Perlen",
      "en": "beads"
     }
    },
    "prompt": {
     "de": "Auf einer Modellschachtel steht „18 Perlen“. Was zählt die 18? Nenne eine Frage, bei der die Angabe hilft.",
     "en": "A model box says “18 beads”. What does 18 count? Give a question for which the information is useful."
    }
   }
  ],
  "label": {
   "de": "Zahlen im Alltag",
   "en": "Numbers in context"
  },
  "paper": {
   "de": "Suche mit einer erwachsenen Person eine echte Mengenangabe auf einer Schachtel. Lies Zahl und Einheit, stelle eine passende Frage und zeige, wozu die Angabe hilft. Das Modellbeispiel ist keine beobachtete Alltagshandlung.",
   "en": "With a grown-up, find a real amount label on a box. Read the number and unit, ask a relevant question and show how the label helps. The model example is not an observed everyday action."
  },
  "solutionMode": "discussion"
 },
 {
  "id": "G3-OPS-ESTIMATE",
  "family": "numerik-geld",
  "modelKind": "estimate",
  "routes": [
   "round-line",
   "material",
   "paper"
  ],
  "examples": [
   {
    "seed": {
     "numbers": [
      426,
      287
     ],
     "unit": 100
    },
    "prompt": {
     "de": "Schätze 426+287, indem du jeden Summanden auf den nächsten Hunderter rundest. Wofür hilft dir die Schätzung?",
     "en": "Estimate 426+287 by rounding each addend to the nearest hundred. How can the estimate help you?"
    }
   },
   {
    "seed": {
     "numbers": [
      318,
      476
     ],
     "unit": 100
    },
    "prompt": {
     "de": "Schätze 318+476: Runde jeden Summanden auf den nächsten Hunderter. Wozu hilft die Schätzung?",
     "en": "Estimate 318+476 by rounding each addend to the nearest hundred. How can the estimate help?"
    }
   }
  ],
  "label": {
   "de": "Ergebnisse schätzen",
   "en": "Estimate calculations"
  },
  "paper": {
   "de": "Zeichne eine offene Zahlengerade und eine Rechentabelle. Beschrifte Start, selbst gewählte Schritte und Zwischengrößen; begründe jede Veränderung.",
   "en": "Draw an open number line and a calculation table. Label the start, your own steps and intermediate quantities; explain each change."
  },
  "solutionMode": "worked"
 }
];
