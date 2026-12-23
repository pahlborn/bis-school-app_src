// Welche Regel gilt, wenn eine Aufgabe mehrere Wege hat (docs/konzept/lernlabor2-wege-entscheidungen.md, Abschnitt 4).
// Nur die Zeile über den Wegknöpfen hängt davon ab. Kein Weg wird gesperrt.
export const WEGE_REGELN={
 // Lernfolge: links anfangen, danach nach rechts weitergehen.
 folge:['G3-OPS-FACT-EXTEND','G3-OPS-PARTITION','G3-OPS-LINE-ADD','G3-OPS-LINE-SUB','G3-OPS-COLUMN-ADD','G3-OPS-COLUMN-SUB','G3-OPS-FACT-MULT','G3-OPS-DOUBLE-HALVE','G3-OPS-SPLIT-MULT','G3-OPS-COMPENSATE','G3-PAT-PREDICT','G3-MEASURE-VOLUME','G3-TIME-HOUR','G3-DATA-MEAN','G3-CHANCE-LIKELIHOOD'],
 // Vergleichen: Der Unterschied zwischen den Wegen ist der Lerninhalt.
 vergleich:['G3-NUM-RENAME','G3-OPS-STRATEGY','G3-OPS-REORDER','G3-FRAC-EQUIV','G3-PAT-TRANSLATE','G3-CODE-LOOP','G3-MEASURE-UNIT-INVARIANCE','G3-TIME-TRANSLATE','G3-DATA-VENN','G3-DATA-CARROLL','G3-DATA-TRANSLATE'],
 // Schritte: Der zweite Weg baut auf dem ersten auf.
 schritte:['G3-MEASURE-LENGTH-ESTIMATE','G3-MEASURE-CAPACITY','G3-MEASURE-SCALE','G3-GEO-NET','G3-CODE-CONCURRENT','G3-DATA-BAR-BUILD','G3-DATA-PICTO-BUILD']
};
