// Kurzhinweise für Erwachsene je Aufgabenart. Quelleninhalte sind in eigenen Worten wiedergegeben,
// mit Seitenverweis; nichts aus den Büchern wird wörtlich übernommen.
// Platzhalter: {number} sowie {h} {z} {e} (Ziffern von seed.number) werden zur Laufzeit ersetzt.
export const TEACHER_NOTES = {
 'G3-NUM-READ': {
  de: {
   title: 'Kurz für Erwachsene',
   aboutLabel: 'Worum es geht:',
   about: 'Ein Zahlwort in Ziffern übersetzen und die Zahl nach Stellenwerten zeigen. In {number} stecken {h} Hunderter, {z} Zehner und {e} Einer. Die Null hält die leere Stelle frei.',
   childLabel: 'Was das Kind tut:',
   child: {
    material: 'Mit Stellenwertmaterial: {h} Hunderter, {z} Zehner und {e} Einer legen, dann {number} aufschreiben.',
    chart: 'Stellenwerttafel: {h} | {z} | {e} eintragen, dann {number} aufschreiben.',
    paper: 'Auf Papier: Tafel zeichnen, Material einzeichnen, Zahl darunter schreiben und die leere Stelle erklären.'
   },
   solutionLabel: 'Lösung:',
   solution: '{number}',
   watchLabel: 'Worauf achten:',
   watch: 'Schreibt das Kind {h}{e} oder {h}00{e}? Dann ist die Null verloren gegangen oder das Zahlwort wurde Stück für Stück übersetzt. Hilft: Stelle für Stelle legen lassen und fragen „Wie viele Zehner hörst du?“',
   watchNote: '(eigene Ergänzung, steht so nicht in den Quellen)',
   sourcesLabel: 'Aus den Quellen:',
   sources: [
    'Ontario Grade 3 (2020), B1.1, „Teacher supports“, Teil 1, PDF S. 75–76: Lesen heißt, eine Zahl als Menge zu verstehen, egal ob sie als Wort, in Ziffern oder mit Material dasteht. Jede Ziffer hat einen Stellenwert; eine 0 bedeutet „keine“ an dieser Stelle. Wer eine Zahl mit Material legt, soll Zahlwort und Ziffern dazuschreiben, damit die Darstellungen verbunden werden.',
    'Oxford PYP 3, Unit 1 Topic 1, S. 3 (PDF S. 6): ähnliche Übung mit Stellenwerttafel bis zu den Tausendern. Die Lösungsseite S. 144 (PDF S. 147) nennt nur die Zahlen, keine Notiz für Lehrkräfte.'
   ]
  },
  en: {
   title: 'In short for grown-ups',
   aboutLabel: 'What it is about:',
   about: 'Turn a number word into digits and show the number by place value. {number} has {h} hundreds, {z} tens and {e} ones. The zero keeps the empty place.',
   childLabel: 'What the child does:',
   child: {
    material: 'With place-value materials: place {h} hundreds, {z} tens and {e} ones, then write {number}.',
    chart: 'Place-value chart: enter {h} | {z} | {e}, then write {number}.',
    paper: 'On paper: draw the chart, draw the materials, write the number below and explain the empty place.'
   },
   solutionLabel: 'Answer:',
   solution: '{number}',
   watchLabel: 'Watch for:',
   watch: 'Does the child write {h}{e} or {h}00{e}? Then the zero got lost or the number word was translated piece by piece. Helps: build place by place and ask “How many tens do you hear?”',
   watchNote: '(our own addition, not stated in the sources)',
   sourcesLabel: 'From the sources:',
   sources: [
    'Ontario Grade 3 (2020), B1.1, “Teacher supports”, part 1, PDF pp. 75–76: reading a number means understanding it as a quantity, whether shown in words, digits or materials. Each digit has a place value; a 0 means “none” in that place. When building a number with materials, children should also write the number word and digits so the representations connect.',
    'Oxford PYP 3, Unit 1 Topic 1, p. 3 (PDF p. 6): a similar exercise with a place-value chart up to thousands. The answer page p. 144 (PDF p. 147) lists only the numbers, no teacher note.'
   ]
  }
 }
};
