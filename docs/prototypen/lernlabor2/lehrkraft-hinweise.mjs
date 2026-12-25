// Kurzhinweise für Erwachsene je Aufgabenart. Quelleninhalte sind in eigenen Worten wiedergegeben,
// mit Seitenverweis; nichts aus den Büchern wird wörtlich übernommen.
// Platzhalter: {number} sowie {h} {z} {e} (Ziffern von seed.number) und {hv} {zv} (Stellenwerte,
// z. B. 600 und 0) werden zur Laufzeit ersetzt. Ab 1000 kommen {m} und {mv} dazu; Text in [[…]] erscheint nur dann.
export const TEACHER_NOTES = {
 'G3-NUM-READ': {
  de: {
   title: 'Kurz für Erwachsene',
   aboutLabel: 'Worum es geht:',
   about: 'Ein Zahlwort in Ziffern übersetzen und die Zahl nach Stellenwerten zeigen. In {number} stecken [[{m} Tausender, ]]{h} Hunderter, {z} Zehner und {e} Einer. Die Null hält die leere Stelle frei.',
   waysLabel: 'Wege:',
   ways: 'Das Kind wählt einen Weg; alle führen zur selben Zahl. Danach schreibt es die Zahl in Ziffern. Wer mag, zeigt sie noch auf einem zweiten Weg. Dahinter stecken zwei Denkwege: Stellen füllen (Material, Tafel) oder Teile zusammenrechnen (Plusaufgabe). Die Plusaufgabe ist der schwierigste Weg; bei Oxford kommt sie erst zum Schluss. Jeden Weg kann das Kind auch auf Papier oder mit echtem Material gehen. Die Eingaben am Bildschirm prüft die App; was auf Papier entsteht, prüft ein Erwachsener.',
   childLabel: 'Was das Kind tut:',
   child: {
    material: 'Mit Stellenwertmaterial: [[{m} Tausender, ]]{h} Hunderter, {z} Zehner und {e} Einer legen, dann {number} aufschreiben.',
    chart: 'Stellenwerttafel: [[{m} | ]]{h} | {z} | {e} eintragen, dann {number} aufschreiben.',
    expanded: 'Als Plusaufgabe (erweiterte Form): [[{mv} + ]]{hv} + {zv} + {e} aufschreiben, dann zusammenrechnen: {number}. Der Zehner-Teil darf leer bleiben.',
    paperAll: 'Auf Papier, zu jedem Weg: Spalten oder Tafel zeichnen oder die Plusaufgabe aufschreiben, die Zahl darunter schreiben und die leere Stelle erklären.'
   },
   solutionLabel: 'Lösung:',
   solution: '{number} = [[{mv} + ]]{hv} + {zv} + {e}',
   watchLabel: 'Worauf achten:',
   watch: 'Schreibt das Kind [[{m}]]{h}{e} oder [[{m}]]{h}00{e}? Dann ist die Null verloren gegangen, oder das Kind hat [[{m}]]{hv} und {e} aneinandergehängt statt addiert. Die Plusaufgabe macht das sichtbar. Hilft: Stelle für Stelle legen lassen und fragen „Wie viele Zehner hörst du?“',
   watchNote: '(eigene Ergänzung, steht so nicht in den Quellen)',
   sourcesLabel: 'Aus den Quellen:',
   sources: [
    'Ontario Grade 3 (2020), B1.1, „Teacher supports“, S. 74–77 (Teil 1, PDF S. 75–78): Eine Zahl kann als Wort, in Ziffern, in erweiterter Form (z. B. 600 + 30 + 8), auf dem Zahlenstrahl oder mit Stellenwertmaterial dargestellt werden. Eine Rangfolge gibt es nicht. Lesen heißt, die Zahl als Menge zu verstehen. Jede Ziffer hat einen Stellenwert; eine 0 bedeutet „keine“ an dieser Stelle. Wer mit Material baut, soll Zahlwort und Ziffern dazuschreiben, damit die Darstellungen verbunden werden. Ein Beispiel lässt die Zahl danach noch auf eine andere Art darstellen (S. 77).',
    'Oxford PYP 3, Unit 1 Topic 1, S. 2–5 (PDF S. 5–8), in Stufen aufgebaut: Einstieg und geführtes Üben benennen Zahlen um (z. B. 5367 als 53 Hunderter, 6 Zehner, 7 Einer). Beim selbstständigen Üben werden Zahlen in Worte geschrieben, in eine Stellenwerttafel bis zu den Tausendern eingetragen und Material gezählt; geübt wird vor allem die Richtung Zahl → Wort. Erst die schwerste Stufe verlangt die erweiterte Form als Plusaufgabe (S. 5). Die Lösungsseite S. 144 (PDF S. 147) nennt die Zahlen, bei der schwersten Stufe auch die erweiterte Form. Das Lehrerbuch liegt nicht vor.'
   ]
  },
  en: {
   title: 'In short for grown-ups',
   aboutLabel: 'What it is about:',
   about: 'Turn a number word into digits and show the number by place value. {number} has [[{m} thousands, ]]{h} hundreds, {z} tens and {e} ones. The zero keeps the empty place.',
   waysLabel: 'Ways:',
   ways: 'The child picks one way; all lead to the same number. Then the child writes the number in digits. If they like, they show it a second way too. Behind them are two ways of thinking: filling places (materials, chart) or adding parts (addition). The addition is the hardest way; Oxford brings it in last. The child can also do each way on paper or with real materials. The app checks what is entered on screen; an adult checks what is done on paper.',
   childLabel: 'What the child does:',
   child: {
    material: 'With place-value materials: place [[{m} thousands, ]]{h} hundreds, {z} tens and {e} ones, then write {number}.',
    chart: 'Place-value chart: enter [[{m} | ]]{h} | {z} | {e}, then write {number}.',
    expanded: 'As an addition (expanded form): write [[{mv} + ]]{hv} + {zv} + {e}, then add: {number}. The tens part may stay empty.',
    paperAll: 'On paper, for any way: draw the columns or the chart, or write the addition, write the number below and explain the empty place.'
   },
   solutionLabel: 'Answer:',
   solution: '{number} = [[{mv} + ]]{hv} + {zv} + {e}',
   watchLabel: 'Watch for:',
   watch: 'Does the child write [[{m}]]{h}{e} or [[{m}]]{h}00{e}? Then the zero got lost, or the child joined [[{m}]]{hv} and {e} side by side instead of adding them. The addition way makes this visible. Helps: build place by place and ask “How many tens do you hear?”',
   watchNote: '(our own addition, not stated in the sources)',
   sourcesLabel: 'From the sources:',
   sources: [
    'Ontario Grade 3 (2020), B1.1, “Teacher supports”, pp. 74–77 (part 1, PDF pp. 75–78): a number can be shown in words, in digits, in expanded form (e.g. 600 + 30 + 8), on a number line or with base-ten materials. There is no ranking. Reading means understanding the number as a quantity. Each digit has a place value; a 0 means “none” in that place. When building with materials, children should also write the number word and digits so the representations connect. One example then has the number shown again in a different way (p. 77).',
    'Oxford PYP 3, Unit 1 Topic 1, pp. 2–5 (PDF pp. 5–8), built in steps: the opening and guided practice rename numbers (e.g. 5367 as 53 hundreds, 6 tens, 7 ones). Independent practice writes numbers in words, enters them in a place-value chart up to thousands and counts materials; mostly the direction number → word is practised. Only the hardest step asks for the expanded form as an addition (p. 5). The answer page p. 144 (PDF p. 147) lists the numbers and, for the hardest step, the expanded form. The teacher book is not available.'
   ]
  }
 }
};
