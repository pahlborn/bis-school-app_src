// BQ-LL2-NACHARBEIT-R2-20261217 V1, Part A. Only the twelve named exemplars.
// This adapter leaves all other family tasks and the BQ mirror on their original path.
export function createAuswahl12Support(){
 const ids=new Set(['G3-TIME-READ','G3-TIME-SET','G3-TIME-TRANSLATE','G3-NUM-READ','G3-OPS-COMPENSATE','G3-OPS-COLUMN-SUB','G3-FRAC-READ','G3-MONEY-CHANGE','G3-MEASURE-SCALE','G3-DATA-GRAPH-READ','G3-DATA-VENN','G3-DATA-POPULATION']);
 const selected=t=>ids.has(typeof t==='string'?t:t.typeId),copy=x=>JSON.parse(JSON.stringify(x));
 const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
 // Zahlen lesen: Papier ist kein eigener Weg, sondern zu jedem Weg möglich (Leitfaden „Wege“, Abschnitt 2).
 const PAPER_READ=n=>{const four=n>=1000;return {
  material:{short:`Zeichne die Teile in ${four?'vier':'drei'} Spalten oder lege echtes Material. Schreib die Zahl darunter.`,shortEn:`Draw the pieces in ${four?'four':'three'} columns or use real materials. Write the number below.`,
   de:[four?'Zeichne vier Spalten: Tausender, Hunderter, Zehner, Einer.':'Zeichne drei Spalten: Hunderter, Zehner, Einer.','Lies das Zahlwort in der Aufgabe.',(four?'Zeichne für jeden Tausender einen Würfel. ':'')+'Zeichne Hunderterflächen, Zehnerstangen und einzelne Einer in die Spalten. Mit echtem Material kannst du die Teile auch legen.','Schreibe die Zahl darunter. Erkläre die leere Stelle.'],
   en:[four?'Draw four columns: thousands, hundreds, tens, ones.':'Draw three columns: hundreds, tens, ones.','Read the number word in the task.',(four?'Draw a cube for each thousand. ':'')+'Draw hundred squares, ten sticks and single ones in the columns. You can also lay out real pieces.','Write the number below. Explain the empty place.']},
  chart:{short:`Zeichne eine Tafel mit ${four?'T, ':''}H, Z und E und schreib die Ziffern hinein.`,shortEn:four?'Draw a chart with Th, H, T and O and write the digits in it.':'Draw a chart with H, T and O and write the digits in it.',
   de:[four?'Zeichne eine Tafel mit vier Spalten: T, H, Z, E.':'Zeichne eine Tafel mit drei Spalten: H, Z, E.','Lies das Zahlwort in der Aufgabe.','Schreibe in jede Spalte eine Ziffer. Eine leere Stelle bekommt eine 0.','Schreibe die Zahl darunter.'],
   en:[four?'Draw a chart with four columns: Th, H, T, O.':'Draw a chart with three columns: H, T, O.','Read the number word in the task.','Write one digit in each column. An empty place gets a 0.','Write the number below.']},
  expanded:{short:'Schreib die Plusaufgabe auf und rechne sie zusammen.',shortEn:'Write the addition and work it out.',
   de:['Lies das Zahlwort in der Aufgabe.','Schreibe jeden Teil mit seinem ganzen Wert auf, zum Beispiel 300 für „dreihundert“. Ein leerer Teil ist 0.','Schreibe + zwischen die Teile und rechne zusammen.','Schreibe die Zahl darunter.'],
   en:['Read the number word in the task.','Write each part with its whole value, for example 300 for “three hundred”. An empty part is 0.','Write + between the parts and add them up.','Write the number below.']}
 };};
 const num=x=>String(x??'').trim()===''?NaN:Number(String(x).replace(',','.').replace('−','-'));
 const sum=a=>a.reduce((x,y)=>x+y,0),digits=n=>n>=1000?[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10]:[Math.floor(n/100),Math.floor(n/10)%10,n%10];
 const clock=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
 const out=(status,de,en)=>({status,code:'auswahl12-'+status,message:{de,en},evidence:'selected-synthetic-exemplar-only'});
 const need=(de='Ergänze deine Einträge oder zeige deinen ersten Schritt.',en='Add your entries or show your first step.')=>out('incomplete',de,en);
 const revise=(de,en)=>out('revise',de,en);
 const word=(n,l)=>{const a=l==='de'?['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun']:['zero','one','two','three','four','five','six','seven','eight','nine'];const m=Math.floor(n/1000),h=Math.floor(n/100)%10;return l==='de'?`${m?(m===1?'ein':a[m])+'tausend':''}${h===1?'ein':a[h]}hundert${a[n%10]}`:`${m?a[m]+' thousand ':''}${a[h]} hundred ${a[n%10]}`;};
 function prompt(t,l){
  const p=t.seed;
  switch(t.typeId){
   case 'G3-NUM-READ':return l==='de'?`Schreibe „${word(p.number,l)}“ als Zahl. Zeige die Zahl mit Material, in der Tafel oder als Plusaufgabe.`:`Write “${word(p.number,l)}” as a number. Show it with materials, on the chart or as an addition.`;
   case 'G3-OPS-COMPENSATE':return l==='de'?`Rechne ${p.a} + ${p.b} über ${p.a} + ${Math.ceil(p.b/10)*10}. Was kommt danach?`:`Work out ${p.a} + ${p.b} using ${p.a} + ${Math.ceil(p.b/10)*10}. What comes next?`;
   case 'G3-OPS-COLUMN-SUB':return l==='de'?`Rechne ${p.a} − ${p.b}. Zeige jeden Tausch in der Tafel oder mit Material.`:`Work out ${p.a} − ${p.b}. Show each trade on the chart or with materials.`;
   case 'G3-FRAC-READ':return l==='de'?`${p.n} von ${p.d} Punkten sind markiert. Welcher Bruch ist das? Zeige ihn auch in einem Rechteck.`:`${p.n} of ${p.d} dots are shaded. What fraction is that? Show it in a rectangle too.`;
   case 'G3-MONEY-CHANGE':return l==='de'?`Etwas kostet ${p.price} Cent. Du gibst ${p.paid} Cent. Lege das Wechselgeld auf zwei Arten.`:`Something costs ${p.price} cents. You pay ${p.paid} cents. Make the change in two ways.`;
   case 'G3-MEASURE-SCALE':return l==='de'?`Lies die Waage ab. Zwischen 0 und ${p.maximum} g liegen ${p.divisions} gleiche Abstände. Was zeigt der Zeiger?`:`Read the scale. There are ${p.divisions} equal gaps from 0 to ${p.maximum} g. What does the pointer show?`;
   case 'G3-TIME-READ':return l==='de'?'Wie spät ist es? Lies die beiden Zeiger ab.':'What time is it? Read both hands.';
   case 'G3-TIME-SET':return l==='de'?`Stelle ${clock(p.time)} Uhr ein. Der kurze Zeiger soll dabei mitlaufen.`:`Set the clock to ${clock(p.time)}. The short hand moves along too.`;
   case 'G3-TIME-TRANSLATE':{
    const h=Math.floor(p.time/60),m=p.time%60,next=(h+1)%12||12,hh=h%12||12;
    const de=m>30?`${60-m} vor ${next}`:`${m===15?'Viertel':m} nach ${hh}`;
    const en=m>30?`${60-m} to ${next}`:`${m===15?'quarter':m} past ${hh}`;
    return l==='de'?`„${de} am ${h>=12?'Abend':'Vormittag'}“. Zeige die Zeit auf der Uhr und schreibe sie mit 24 Stunden.`:`“${en} in the ${h>=12?'evening':'morning'}.” Show the time on the clock and write it in 24-hour time.`;
   }
   case 'G3-DATA-VENN':return l==='de'?`Sortiere ${p.numbers.join(', ')}: Ist die Zahl gerade? Ist sie durch 3 teilbar? Nutze auch die Mitte und den Platz außerhalb. Wie viele Zahlen passen zu beiden?`:`Sort ${p.numbers.join(', ')}: Is the number even? Is it divisible by 3? Use the overlap and the space outside too. How many numbers fit both?`;
   case 'G3-DATA-GRAPH-READ':return l==='de'?'Wie viele Pflanzen zeigt das Diagramm? Schreibe den Wert eines ganzen Bildes oder eines Abstands auf der Skala auf. Schreibe auch die Zahl der Pflanzen auf.':'How many plants does the graph show? Write the value of one whole picture or one gap on the scale. Also write the number of plants.';
   case 'G3-DATA-POPULATION':return l==='de'?`Diese Würfelzahlen sind ausgedacht. Für Gruppe A stehen die Zahlen ${p.a.join(', ')}. Was vermutest du für Gruppe B: Bleiben der Durchschnitt und die häufigsten Zahlen gleich? Schreibe erst deine Vermutungen mit je einem Grund auf.`:`These are made-up numbers of cubes. The numbers for group A are ${p.a.join(', ')}. What do you predict for group B: Will the mean and the most common numbers stay the same? Write both predictions and a reason for each first.`;
  }
 }
 function hints(t,l,route){
  const p=t.seed,de=l==='de',d=digits(p.number||0);
  switch(t.typeId){
   case 'G3-NUM-READ':return de?[`Im Zahlwort stecken ${d[0]} ${d.length===4?'Tausender':'Hunderter'}. Welche Stelle kommt danach?`,'Hörst du Zehner im Zahlwort?']:[`The number word names ${d[0]} ${d.length===4?'thousands':'hundreds'}. Which place comes next?`,'Do you hear any tens in the number word?'];
   case 'G3-OPS-COMPENSATE':{const f=Math.ceil(p.b/10)*10;return de?[`${p.b} ist fast ${f}. Rechne zuerst ${p.a} + ${f}.`,`Du hast mehr als ${p.b} dazugetan. Wie viel musst du wieder wegnehmen?`]:[`${p.b} is close to ${f}. Try ${p.a} + ${f} first.`,`You added more than ${p.b}. How much do you need to take back?`];}
   case 'G3-OPS-COLUMN-SUB':return de?[`Schau auf die Einer. Kannst du von ${p.a%10} Einern ${p.b%10} Einer wegnehmen?`,`Es sind noch keine Zehner zum Tauschen da. Tausche zuerst einen Hunderter in Zehner. Tausche dann einen Zehner in Einer.`]:[`Look at the ones. Can you take ${p.b%10} ones from ${p.a%10} ones?`,`There are no tens to trade yet. Trade one hundred for tens first. Then trade one ten for ones.`];
   case 'G3-FRAC-READ':return de?[route==='area'?`Die ganze Form hat ${p.d} gleich große Teile. Schau auf die markierten Teile.`:`Alle ${p.d} Kreise zusammen sind ein Ganzes. Schau auf die markierten Kreise.`,route==='area'?'Zähle alle Teile und dann die markierten. Welche Anzahl kommt unter den Bruchstrich? Welche darüber?':'Zähle alle Kreise und dann die markierten. Welche Anzahl kommt unter den Bruchstrich? Welche darüber?']:[route==='area'?`The whole shape has ${p.d} equal parts. Look at the marked parts.`:`All ${p.d} circles together make one whole. Look at the marked circles.`,route==='area'?'Count all the parts, then the marked ones. Which count goes below the line? Which goes above?':'Count all the circles, then the marked ones. Which count goes below the line? Which goes above?'];
   case 'G3-MONEY-CHANGE':return de?[`Du gibst ${p.paid} Cent für einen Preis von ${p.price} Cent. Suche den Weg vom Preis zum bezahlten Betrag.`,`Zähle von ${p.price} bis ${p.paid} weiter. Lege die dazugekommenen Cent dann mit anderen Münzen noch einmal.`]:[`You pay ${p.paid} cents for a price of ${p.price} cents. Find the gap from the price to what you paid.`,`Count up from ${p.price} to ${p.paid}. Make the added cents again with different coins.`];
   case 'G3-MEASURE-SCALE':return de?[`Schau auf 0 und ${p.maximum} g. Dazwischen liegen ${p.divisions} gleich große Abstände.`,`Teile ${p.maximum} g durch ${p.divisions}. Zähle dann, wie viele Abstände der Zeiger von 0 entfernt ist.`]:[`Look at 0 and ${p.maximum} g. There are ${p.divisions} equal gaps between them.`,`Divide ${p.maximum} g by ${p.divisions}. Then count the gaps from 0 to the pointer.`];
   case 'G3-TIME-READ':{const h=Math.floor(p.time/60)%12||12,next=h%12+1;return de?[`Der kurze Zeiger steht zwischen ${h} und ${next}. Welche Stunde hat er zuletzt passiert?`,'Zähle vom Strich bei der 12 in Fünferschritten bis zum langen Zeiger. Zähle dann die einzelnen Minutenstriche dazu.']:[`The short hand is between ${h} and ${next}. Which hour has it passed?`,'Follow the long hand from 12 in fives. Then count the extra minute marks.'];}
   case 'G3-TIME-SET':{const m=p.time%60;return de?[`Bei dieser Zeit sind ${m} Minuten nach der vollen Stunde vergangen. Welcher Zeiger zeigt Minuten?`,route==='time-fields'?'Trage die Minuten ein. Zeige deine Eingaben auf der Uhr und prüfe beide Zeiger.':'Ziehe den langen Zeiger in 5-Minuten-Schritten weiter. Nutze für einzelne Minuten die kleinen Striche. Beobachte den kurzen Zeiger.']:[`This time is ${m} minutes after the hour. Which hand shows minutes?`,route==='time-fields'?'Enter the minutes. Show your entries on the clock and check both hands.':'Move the long hand in steps of 5 minutes. Use the small marks for single minutes. Watch the short hand move.'];}
   case 'G3-TIME-TRANSLATE':{const m=p.time%60,n=m>30?60-m:m,deBefore=m>30;return de?[deBefore?`„${n} vor“ heißt: Die nächste Stunde ist noch nicht erreicht. Gehe von ihr ${n} Minuten zurück.`:`„${n} nach“ heißt: Die Stunde hat schon begonnen. Gehe von ihr ${n} Minuten weiter.`,`„${p.time>=720?'Am Abend':'Am Vormittag'}“ ist wichtig. ${p.time>=720?'Zähle bei der Stundenzahl 12 dazu, um die Zeit mit 24 Stunden zu schreiben.':'Nutze bei 24 Stunden dieselbe Stundenzahl.'}`]:[deBefore?`“${n} to” means the next hour has not started yet. Go back ${n} minutes from it.`:`“${n} past” means the hour has started. Move ${n} minutes on from it.`,`“In the ${p.time>=720?'evening':'morning'}” matters. ${p.time>=720?'Add 12 to the hour number to write 24-hour time.':'Use the same hour number in 24-hour time.'}`];}
   case 'G3-DATA-GRAPH-READ':return route==='bar-graph'?(de?['Schau an die Skala: Wie viel zählt ein Abstand?','Gehe vom Balkenende zur Skala hinüber. Zähle die Abstände.']:['Look at the scale: What is the value of one gap?','Follow the end of the bar across to the scale. Count the gaps.']):(de?['Schau in die Legende: Wie viele Pflanzen zeigt ein ganzes Bild?','Zähle die Pflanzen der ganzen Bilder. Nimm dann die Pflanzen des halben Bildes dazu.']:['Look at the key: How many plants does one whole picture show?','Count the plants shown by the whole pictures. Then add the plants shown by the half picture.']);
   case 'G3-DATA-VENN':return de?[`Schau dir zuerst die Karte ${p.numbers[0]} an. Prüfe jede der zwei Regeln für sich.`,`Für „durch 3 teilbar“ kannst du in 3er-Schritten zählen. Passt eine Zahl zu beiden Regeln, zu einer oder zu keiner?`]:[`Look at card ${p.numbers[0]} first. Check each of the two rules on its own.`,`To check “divisible by 3”, count in steps of 3. Does a number fit both rules, one rule, or neither?`];
   case 'G3-DATA-POPULATION':return de?[`Für Gruppe A stehen die Zahlen ${p.a.join(', ')}. Stell dir vor, du verteilst die Würfel gleichmäßig. Wie viele bekäme jede Figur?`,`Welche Zahl kommt bei A am häufigsten vor? Notiere, was du für B erwartest, mit einem Grund. Decke B erst danach auf.`]:[`The numbers for group A are ${p.a.join(', ')}. Imagine sharing the cubes equally. How many would each figure get?`,`Which number appears most often in A? Record what you expect for B, with a reason, before you reveal B.`];
  }
 }
 function paper(t,l,route){
  const p=t.seed,de=l==='de';let lines;
  if(t.typeId==='G3-NUM-READ'&&PAPER_READ(p.number)[route])return PAPER_READ(p.number)[route][de?'de':'en'].map((s,i)=>`${i+1}. ${s}`).join(' ');
  switch(t.typeId){
   case 'G3-NUM-READ':lines=de?['Zeichne drei Spalten: Hunderter, Zehner, Einer.','Lies das Zahlwort in der Aufgabe.','Zeichne Hunderterflächen, Zehnerstangen und einzelne Einer in die Spalten.','Schreibe die Zahl darunter. Erkläre die leere Stelle.']:['Draw three columns: hundreds, tens, ones.','Read the number word in the task.','Draw hundred squares, ten sticks and single ones in the columns.','Write the number below. Explain the empty place.'];break;
   case 'G3-OPS-COMPENSATE':lines=de?[`Zeichne einen Zahlenstrahl mit Start bei ${p.a}.`,`Zeichne einen Sprung für plus ${Math.ceil(p.b/10)*10}.`,'Rechne den Landepunkt selbst aus.','Zeichne den nötigen Sprung zurück.','Schreibe deine Antwort und erkläre den Rücksprung.']: [`Draw a number line starting at ${p.a}.`,`Make a jump for adding ${Math.ceil(p.b/10)*10}.`,'Work out where you land.','Draw the jump back that you need.','Write your answer and explain the jump back.'];break;
   case 'G3-OPS-COLUMN-SUB':lines=de?[`Schreibe ${p.a} − ${p.b} untereinander.`,'Zeichne Hunderterflächen, Zehnerstangen und Einer.','Tausche, bis du die Einer wegnehmen kannst. Zeichne jeden Tausch.','Nimm Einer, Zehner und Hunderter weg.','Schreibe das Ergebnis und prüfe es durch Zusammenzählen.']:[`Write ${p.a} − ${p.b} in columns.`,'Draw hundred squares, ten sticks and ones.','Trade until you can take away the ones. Draw each trade.','Take away ones, tens and hundreds.','Write the answer and check it by adding back.'];break;
   case 'G3-FRAC-READ':lines=de?[`Zeichne ${p.d} Punkte und markiere ${p.n} davon.`,'Zeichne ein Rechteck mit gleich großen Teilen.','Markiere denselben Anteil.','Schreibe den Bruch auf und erkläre die beiden Zahlen.']:[`Draw ${p.d} dots and shade ${p.n}.`,'Draw a rectangle with equal parts.','Shade the same fraction.','Write the fraction and explain both numbers.'];break;
   case 'G3-MONEY-CHANGE':lines=de?[`Schreibe den Preis ${p.price} Cent und den bezahlten Betrag ${p.paid} Cent auf.`,'Zeichne oder lege passende Spielmünzen.','Lege das Wechselgeld auf zwei verschiedene Arten.','Zähle jeweils vom Preis weiter bis zum bezahlten Betrag.']:[`Write the price, ${p.price} cents, and the payment, ${p.paid} cents.`,'Draw or use play coins.','Make the change in two different ways.','Each time, count up from the price to the payment.'];break;
   case 'G3-TIME-READ':case 'G3-TIME-SET':lines=de?['Zeichne eine Uhr mit 12 Stundenzahlen und Minutenstrichen.','Lies oder stelle die Zeit aus der Aufgabe.','Zeichne den kurzen Zeiger zwischen die passenden Stunden.','Zeichne den langen Zeiger und schreibe die Zeit darunter.']:['Draw a clock with 12 hour numbers and minute marks.','Read or set the time in the task.','Draw the short hand between the right hours.','Draw the long hand and write the time below.'];break;
   case 'G3-TIME-TRANSLATE':lines=de?['Lies die Zeitwörter aus der Aufgabe.','Zeichne, was „vor“ oder „nach“ auf der Uhr bedeutet.','Schreibe die Zeit zuerst mit 12 Stunden.','Achte auf Vormittag oder Abend und schreibe sie mit 24 Stunden.']:['Read the time words in the task.','Draw what “to” or “past” means on a clock.','Write the time using 12 hours first.','Check morning or evening and write 24-hour time.'];break;
   case 'G3-MEASURE-SCALE':lines=de?[`Zeichne die Waage von 0 bis ${p.maximum} g mit ${p.divisions} gleichen Abständen.`,'Zeichne den Zeiger aus der Aufgabe ein.','Finde den Wert eines Abstands.','Zähle vom Nullstrich bis zum Zeiger und schreibe die Grammzahl auf.']:[`Draw the scale from 0 to ${p.maximum} g with ${p.divisions} equal gaps.`,'Copy the pointer from the task.','Find the value of one gap.','Count from zero to the pointer and write the grams.'];break;
   case 'G3-DATA-GRAPH-READ':lines=de?['Zeichne das Bilddiagramm aus der Aufgabe ab.',`Schreibe dazu: Ein ganzes Bild steht für ${p.key} Pflanzen.`,'Erkläre den Wert eines halben Bildes.','Zähle die Pflanzen und schreibe deinen Rechenweg auf.']:['Copy the pictograph from the task.',`Write: One whole picture stands for ${p.key} plants.`,'Explain the value of half a picture.','Count the plants and write how you worked it out.'];break;
   case 'G3-DATA-VENN':lines=de?['Zeichne zwei überlappende Kreise.','Beschrifte sie mit „gerade“ und „durch 3 teilbar“.',`Schreibe ${p.numbers.join(', ')} auf kleine Karten.`,'Lege jede Karte an den passenden Platz. Erkläre eine Entscheidung.']:['Draw two overlapping circles.','Label them “even” and “divisible by 3”.',`Write ${p.numbers.join(', ')} on small cards.`,'Put each card in its place. Explain one choice.'];break;
   case 'G3-DATA-POPULATION':lines=de?[`Schreibe Gruppe A auf: ${p.a.join(', ')}.`,'Vermute, ob B denselben Durchschnitt und dieselben häufigsten Zahlen hat. Schreibe je einen Grund.','Decke dann Gruppe B im Labor auf und schreibe die Werte ab.','Zeichne die Würfel und verteile sie in jeder Gruppe gerecht.','Vergleiche mit deinen Vermutungen.']: [`Write group A: ${p.a.join(', ')}.`,'Predict whether B has the same mean and most common numbers. Give a reason for each.','Then reveal group B in the lab and copy the values.','Draw the cubes and share them equally within each group.','Compare with your predictions.'];break;
  }
  return lines.map((s,i)=>`${i+1}. ${s}`).join(' ');
 }
 function parallel(t,originalSeeds=[]){
  const other=copy(t),p=other.seed;
  other.id=t.typeId+':other:'+t.variant;other.variant=2+t.variant;other.exampleIndex=null;other.parallelOf=t.id;
  switch(t.typeId){
   case 'G3-NUM-READ':{const h=Math.floor(p.number/100)%10,m=Math.floor(p.number/1000);p.number=(m?((m+2)%8+1)*1000:0)+((h+2)%8+1)*100+(p.number%10+2)%9+1;}break;
   case 'G3-OPS-COMPENSATE':p.a-=5;p.b+=10;break;
   case 'G3-OPS-COLUMN-SUB':p.a=(Math.floor(p.a/100)+1)*100+(p.a%10===4?2:1);p.b+=t.variant%2?78:67;break;
   case 'G3-FRAC-READ':p.n+=2;break;
   case 'G3-MONEY-CHANGE':p.price-=10;break;
   case 'G3-MEASURE-SCALE':p.maximum+=200;p.pointer=p.pointer===2?1:2;break;
   case 'G3-TIME-READ':case 'G3-TIME-SET':{const hour=(Math.floor(p.time/60)+3)%12,minute=p.time%60;p.time=hour*60+(minute+(minute%5===0?15:35))%60;break;}
   case 'G3-TIME-TRANSLATE':{const minute=p.time%60;p.time=(Math.floor(p.time/60)+1)*60+(minute>30?45:25);p.word='generated-from-time';break;}
   case 'G3-DATA-VENN':{
    const region=n=>(n%2===0?2:0)+(n%3===0?1:0),forbidden=new Set([...p.numbers,...originalSeeds.flatMap(s=>s.numbers||[])]),lower=Math.max(...forbidden)+1;
    // These profiles change every card's region and the overlap count for the two source instances.
    const regions=t.variant%2?[1,2,3,0]:[0,2,3,3],used=new Set();
    p.numbers=regions.map(wanted=>{let n=lower;while(forbidden.has(n)||used.has(n)||region(n)!==wanted)n++;used.add(n);return n;});break;
   }
   case 'G3-DATA-GRAPH-READ':p.pictures+=1;p.key+=4;break;
   case 'G3-DATA-POPULATION':p.a=p.a.map(n=>n+2);p.b=p.b.map(n=>n+2);break;
  }
  other.prompt={de:prompt(other,'de'),en:prompt(other,'en')};other.paper={de:paper(other,'de'),en:paper(other,'en')};
  return freeze(other);
 }
 function wrapModel(M){
  function generate(id,v=0){const t=M.generate(id,v);if(!selected(id))return t;const x=copy(t);if(id==='G3-TIME-SET'){x.routes=['clock-drag',...x.routes];x.defaultRoute='clock-drag';}if(id==='G3-NUM-READ'){x.chooseRoute=true;x.paperInWays=true;}if(id==='G3-NUM-READ'&&!x.routes.includes('expanded')){const i=x.routes.indexOf('paper');x.routes=i<0?[...x.routes,'expanded']:[...x.routes.slice(0,i),'expanded',...x.routes.slice(i)];}if(x.paperInWays)x.routes=x.routes.filter(r=>r!=='paper');x.prompt={de:prompt(x,'de'),en:prompt(x,'en')};x.paper={de:paper(x,'de'),en:paper(x,'en')};return freeze(x);}
  function initial(t,r){const s=M.initial(t,r);if(t.typeId==='G3-NUM-READ'&&r==='expanded')return {...s,fields:Object.fromEntries(digits(t.seed.number).map((_,i)=>['p'+i,'']))};return t.typeId==='G3-OPS-COMPENSATE'&&r==='jumps'?{...s,landings:[[]],landingDrafts:['']}:s;}
  function reduce(t,r,old,a){
   if(!selected(t))return M.reduce(t,r,old,a);
   if(a.type==='reset')return initial(t,r);
   if(t.typeId==='G3-TIME-SET'&&a.type==='clock-drag'){
    if(!Number.isInteger(a.minutes)||a.minutes<0||a.minutes>=720)return {...copy(old),error:'clock-fields'};
    const s=copy(old);s.history.push(copy({model:old.model}));s.model.minutes=a.minutes;s.model.touched=true;s.error=null;return s;
   }
   if(t.typeId==='G3-OPS-COMPENSATE'&&r==='jumps'){
    if(a.type==='jump-draft'||a.type==='jump-landing'){const s=copy(old),key=a.type==='jump-draft'?'drafts':'landingDrafts';s[key][0]=String(a.value??'').slice(0,20);s.error=/^[+−-]?\d*$/.test(s[key][0])?null:'nmg-invalid';return s;}
    if(a.type==='jump'){
     const n=num(old.drafts[0]),end=num(old.landingDrafts[0]);
     if(!Number.isInteger(n)||n===0||Math.abs(n)>1000||!Number.isInteger(end)||end<0||end>10000)return {...copy(old),error:'nmg-invalid'};
     if(old.paths[0].length>=12)return {...copy(old),error:'nmg-limit'};
     const s=copy(old),prior=copy(old);delete prior.history;s.history=[...old.history,prior];s.paths[0].push(n);s.landings[0].push(end);s.drafts[0]='';s.landingDrafts[0]='';s.error=null;return s;
    }
   }
   return M.reduce(t,r,old,a);
  }
  function evaluate(t,r,s){
   if(!selected(t))return M.evaluate(t,r,s);
   const blank=x=>{const y=copy(x);delete y.history;delete y.error;return JSON.stringify(y);};
   if(blank(s)===blank(initial(t,r)))return need();
   if(s.error)return revise('Gib hier eine passende Zahl ein.','Enter a suitable number here.');
   const p=t.seed,f=s.fields||{},n=k=>num(f[k]),wrong=(de,en)=>revise(de,en);
   if(r==='paper')return (s.notes||s.note||'').trim()?out('discuss','Besprecht deinen Weg und deine Zeichnung.','Discuss your work and your drawing.'):need('Ergänze deine Zeichnung oder beschreibe deinen Weg.','Add your drawing or describe your work.');
   switch(t.typeId){
    case 'G3-OPS-COMPENSATE':{
     let prev=p.a;
     if(r==='jumps')for(let i=0;i<s.paths[0].length;i++){const jump=s.paths[0][i],end=s.landings[0][i];if(prev+jump!==end)return wrong(`Schau dir ${prev} ${jump<0?'−':'+'} ${Math.abs(jump)} noch einmal an.`,`Look again at ${prev} ${jump<0?'−':'+'} ${Math.abs(jump)}.`);prev=end;}
     if(r==='equations')for(const step of s.steps){const want=step.op==='+'?prev+step.arg:step.op==='−'?prev-step.arg:step.op==='×'?prev*step.arg:prev/step.arg;if(want!==step.result)return wrong(`Schau dir ${prev} ${step.op} ${step.arg} noch einmal an.`,`Look again at ${prev} ${step.op} ${step.arg}.`);prev=step.result;}
     const steps=r==='jumps'?s.paths[0]:s.steps;
     if(!steps.length)return need('Ergänze deinen ersten Schritt und seinen Landepunkt.','Add your first step and its landing point.');
     if(r==='jumps'&&!(s.paths[0].some(x=>x>p.b)&&s.paths[0].some(x=>x<0)))return wrong('Schau auf den Sprung zum Nachbarzehner und den Rücksprung.','Look at the jump using the nearby ten and the jump back.');
     if(s.answer==='')return need('Ergänze deine Antwort nach den Schritten.','Add your answer after your steps.');
     if(num(s.answer)!==p.a+p.b)return wrong('Vergleiche deine Antwort mit deinem letzten Schritt.','Compare your answer with your last step.');
     if(r==='jumps')return prev===p.a+p.b?out('match','Deine Sprünge und deine Antwort passen zusammen.','Your jumps and answer match.'):wrong('Prüfe, ob deine Sprünge zusammen die Zahl aus der Aufgabe hinzufügen.','Check whether your jumps add the number from the task.');
     break;
    }
    case 'G3-NUM-READ':{
     const ds=digits(p.number),len=ds.length,names=[['Tausender','Hunderter','Zehner','Einer'].slice(4-len),['thousands','hundreds','tens','ones'].slice(4-len)];
     if(r==='expanded'){
      const w=[1000,100,10,1].slice(4-len),parts=ds.map((d,i)=>d*w[i]);
      for(let i=0;i<len;i++){const v=f['p'+i];if(v===''||v===undefined)continue;const x=n('p'+i);if(x===parts[i])continue;
       if(i<len-1&&x===ds[i]&&ds[i]!==0)return wrong(`Wie viel sind ${ds[i]} ${names[0][i]}? Schreibe den ganzen Wert, nicht nur die Ziffer.`,`How much are ${ds[i]} ${names[1][i]}? Write the whole value, not just the digit.`);
       return wrong(`Schau noch einmal auf die ${names[0][i]} im Zahlwort.`,`Look again at the ${names[1][i]} in the number word.`);}
      for(let i=0;i<len;i++)if(ds[i]!==0&&(f['p'+i]===''||f['p'+i]===undefined))return need(`Ergänze den Teil für die ${names[0][i]}.`,`Add the part for the ${names[1][i]}.`);
      if(s.answer==='')return need('Rechne die Teile zusammen und schreibe die Zahl.','Add the parts and write the number.');
      const glued=parts.filter(x=>x!==0).map(String).join('');
      if(s.answer!==''&&String(s.answer).trim()===glued&&num(glued)!==p.number)return wrong(`Du hast die Teile aneinandergehängt. Rechne sie zusammen: ${parts.filter(x=>x!==0).join(' + ')}.`,`You joined the parts side by side. Add them: ${parts.filter(x=>x!==0).join(' + ')}.`);
      if(s.answer!==''&&num(s.answer)!==p.number)return wrong('Rechne deine Teile zusammen und vergleiche mit deiner Zahl.','Add your parts and compare with your number.');
     }
     if(r==='chart')for(const [i,k]of ['t','h','z','e'].slice(4-len).entries())if(f[k]!==''&&n(k)!==ds[i])return wrong(`Schau noch einmal auf die ${names[0][i]} im Zahlwort.`,`Look again at the ${names[1][i]} in the number word.`);
     if(r==='material'&&M.value(s.counts[0])!==p.number)for(let i=0;i<len;i++)if(s.counts[0][i]!==ds[i])return wrong(`Schau noch einmal auf die ${names[0][i]} im Zahlwort.`,`Look again at the ${names[1][i]} in the number word.`);
     if(s.answer!==''&&num(s.answer)!==p.number)return wrong('Vergleiche jede Stelle deiner Zahl mit dem Zahlwort.','Compare each place in your number with the number word.');
     break;
    }
    case 'G3-OPS-COLUMN-SUB':{
     const target=solution(t).visual.boards.at(-2),names=[['Hunderter','Zehner','Einer'],['hundreds','tens','ones']];
     if(r==='columns'){
      for(const [i,k]of ['x0','x1','x2'].entries())if(f[k]!==''&&n(k)!==target[i])return wrong(`Schau auf die ${names[0][i]} nach dem Tausch.`,`Look at the ${names[1][i]} after trading.`);
      for(let i=2;i>=0;i--)if(f['r'+i]!==''&&n('r'+i)!==digits(p.a-p.b)[i])return wrong(`Schau dir die ${names[0][i]} beim Wegnehmen noch einmal an.`,`Look again at taking away the ${names[1][i]}.`);
     }
     if(r==='material')for(let i=2;i>=0;i--)if(s.removed[i]!==digits(p.b)[i])return wrong(`Schau auf die ${names[0][i]}: Hast du die aus dem Auftrag schon weggenommen?`,`Look at the ${names[1][i]}: Have you taken away those in the task?`);
     if(s.answer!==''&&num(s.answer)!==p.a-p.b)return wrong('Vergleiche deine Antwort mit den drei Ergebnisspalten.','Compare your answer with the three answer columns.');
     break;
    }
    case 'G3-FRAC-READ':
     if(f.parts!==''&&n('parts')!==p.d||f.d!==''&&n('d')!==p.d)return wrong(r==='area'?'Zähle alle Teile. Diese Zahl gehört nach unten.':'Zähle alle Punkte. Diese Zahl gehört nach unten.',r==='area'?'Count all the parts. That number goes on the bottom.':'Count all the dots. That number goes on the bottom.');
     if(f.n!==''&&n('n')!==p.n)return wrong(r==='area'?'Zähle die markierten Teile noch einmal.':'Zähle die markierten Punkte noch einmal.',r==='area'?'Count the shaded parts again.':'Count the shaded dots again.');
     break;
    case 'G3-MONEY-CHANGE':{
     if(r==='coins'){for(let i=0;i<2;i++)if(s.trays[i].length&&sum(s.trays[i])!==p.paid-p.price)return wrong(`Zähle die Münzen in deiner ${i?'zweiten':'ersten'} Reihe vom Preis bis zum bezahlten Betrag.`,`Count the coins in your ${i?'second':'first'} row from the price up to the payment.`);}
     else for(let j=0;j<s.paths.length;j++)if(s.paths[j].length&&sum(s.paths[j])!==p.paid-p.price)return wrong(`Prüfe die ${j?'zweite':'erste'} Sprungreihe vom Preis bis zum bezahlten Betrag.`,`Check the ${j?'second':'first'} jump row from the price up to the payment.`);
     break;
    }
    case 'G3-TIME-READ':{
     if(r!=='clock-read'&&s.model.touched){if(Math.floor(s.model.minutes/60)!==Math.floor(p.time/60))return wrong('Prüfe den kurzen Zeiger deiner nachgebauten Uhr.','Check the short hand on your copied clock.');if(s.model.minutes%60!==p.time%60)return wrong('Prüfe den langen Zeiger deiner nachgebauten Uhr.','Check the long hand on your copied clock.');}
     if(s.answer.trim()){const a=M.parseTime(s.answer);if(!Number.isFinite(a))return wrong('Schreibe eine Stunde und zwei Minutenziffern, zum Beispiel 1:05.','Write an hour and two minute digits, such as 1:05.');if(Math.floor(a/60)%12!==Math.floor(p.time/60)%12)return wrong('Schau auf die Stunde, die der kurze Zeiger zuletzt passiert hat.','Look at the hour the short hand has passed.');if(a%60!==p.time%60)return wrong('Zähle beim langen Zeiger erst die Fünferschritte, dann die einzelnen Striche.','For the long hand, count the fives first, then the single marks.');}
     break;
    }
    case 'G3-TIME-SET':{
     if(s.model.touched&&Math.floor(s.model.minutes/60)!==Math.floor(p.time/60))return wrong('Schau auf den kurzen Zeiger. Steht er bei der Stunde aus dem Auftrag?','Look at the short hand. Is it at the hour in the task?');
     if(s.model.touched&&s.model.minutes%60!==p.time%60)return wrong('Schau auf den langen Zeiger. Zähle die Minutenstriche bis zur Zielminute.','Look at the long hand. Count the marks to the target minute.');
     break;
    }
    case 'G3-TIME-TRANSLATE':{
     if(r==='translate-clock'&&s.model.period&&s.model.period!==(p.time>=720?'pm':'am'))return wrong('Achte auf das Wort Abend oder Vormittag im Auftrag.','Check evening or morning in the task.');
     if(r==='day-line'&&s.model.dayHour!==null&&s.model.dayHour!==Math.floor(p.time/60))return wrong('Prüfe die Stunde auf dem 24-Stunden-Band. Achte auf Abend oder Vormittag.','Check the hour on the 24-hour strip. Notice evening or morning.');
     if(r==='translate-clock'&&s.model.touched&&s.model.minutes!==p.time%720||r==='day-line'&&f.minute!==''&&n('minute')!==p.time%60)return wrong('Gehe bei „vor“ von der nächsten Stunde zurück, bei „nach“ von der genannten Stunde weiter.','For “to,” go back from the next hour. For “past,” move on from the named hour.');
     break;
    }
    case 'G3-MEASURE-SCALE':
     if(f.gap!==''&&n('gap')!==p.maximum/p.divisions)return wrong(`Prüfe den Wert eines Abstands: ${p.maximum} g sind auf ${p.divisions} gleiche Abstände verteilt.`,`Check one gap: ${p.maximum} g is split into ${p.divisions} equal gaps.`);
     if(s.answer!==''&&num(s.answer)!==p.maximum/p.divisions*p.pointer)return wrong('Zähle die Abstände von 0 bis zum Zeiger noch einmal.','Count the gaps from 0 to the pointer again.');
     break;
    case 'G3-DATA-GRAPH-READ':
     if(s.keyAnswer!==''&&num(s.keyAnswer)!==(r==='bar-graph'?p.key/2:p.key))return wrong(r==='bar-graph'?'Lies den Wert eines Abstands auf der Balkenskala.':'Lies in der Legende nach, wie viel ein ganzes Bild wert ist.',r==='bar-graph'?'Read the value of one gap on the bar scale.':'Read the key to find the value of a whole picture.');
     if(s.answer!==''&&num(s.answer)!==p.pictures*p.key)return wrong(r==='bar-graph'?'Gehe vom Balkenende zur Skala. Zähle die Abstände.':'Zähle die ganzen Bilder und das halbe Bild getrennt.',r==='bar-graph'?'Move from the end of the bar to the scale. Count the gaps.':'Count the whole pictures and the half picture separately.');
     break;
    case 'G3-DATA-VENN':{
     for(let i=0;i<p.numbers.length;i++)if(s.placements[i]>=0&&s.placements[i]!==((p.numbers[i]%2===0?2:0)+(p.numbers[i]%3===0?1:0)))return wrong(`Prüfe die Karte ${p.numbers[i]}: Passt sie zur ersten Regel, zur zweiten, zu beiden oder zu keiner?`,`Check card ${p.numbers[i]}: Does it fit the first rule, the second, both, or neither?`);
     const result=M.evaluate(t,r,s);
     const message={
      'dlc-sort-needed':{de:'Lege die übrigen Karten ab.',en:'Place the remaining cards.'},
      'dlc-answer-needed':{de:'Trage die Zahl der Karten in der Mitte ein.',en:'Enter the number of cards in the overlap.'},
      'dlc-revise-result':{de:'Zähle die Karten in der Mitte noch einmal.',en:'Count the cards in the overlap again.'},
      'dlc-explain':{de:'Schreibe noch einen Satz zu einer Karte.',en:'Write one sentence about a card.'}
     }[result.code];
     return message?{...result,message}:result;
    }
    case 'G3-DATA-POPULATION':{
     if(!s.revealed)return need('Ergänze beide Vermutungen mit je einem Grund. Decke dann Gruppe B auf.','Add both predictions and a reason for each. Then reveal group B.');
     const target=M.solution(t),tests=[['aMean',target.aMean,'den Durchschnitt von Gruppe A','the mean of group A'],['aModes',target.aModes.join(','),'die häufigsten Zahlen in Gruppe A','the most common numbers in group A'],['bMean',target.bMean,'den Durchschnitt von Gruppe B','the mean of group B'],['bModes',target.bModes.join(','),'die häufigsten Zahlen in Gruppe B','the most common numbers in group B']];
     for(const [k,v,de,en]of tests)if(f[k]!==''&&(k.endsWith('Modes')?JSON.stringify([...new Set(String(f[k]).split(/[;,\s]+/).filter(Boolean).map(Number))].sort((a,b)=>a-b))!==JSON.stringify(String(v).split(',').map(Number).sort((a,b)=>a-b)):n(k)!==v))return wrong(`Schau dir ${de} noch einmal an.`,`Look again at ${en}.`);
     break;
    }
   }
   const result=M.evaluate(t,r,s);
   if(t.typeId==='G3-TIME-SET'&&r==='clock-drag'&&result.status==='match')return {...result,message:{de:'Deine Uhr zeigt die gesuchte Zeit.',en:'Your clock shows the requested time.'}};
   if(['match','discuss'].includes(result.status))return result;
   const specific={
    'G3-NUM-READ':['Prüfe jede Stelle einzeln. Ergänze dann deine Zahl.','Check each place on its own. Then add your number.'],
    'G3-OPS-COLUMN-SUB':['Schau auf die Stelle, an der du noch tauschen oder etwas wegnehmen musst.','Look at the place where you still need to trade or take something away.'],
    'G3-FRAC-READ':['Zeige erst alle gleich großen Teile. Markiere dann den Anteil aus der Aufgabe.','Show all the equal parts first. Then shade the fraction in the task.'],
    'G3-MONEY-CHANGE':['Lege zwei verschiedene Münzreihen für dasselbe Wechselgeld.','Make two different coin rows for the same change.'],
    'G3-TIME-READ':r==='clock-copy'?['Stelle beide Zeiger passend ein. Schreibe dann die Uhrzeit auf.','Set both hands to match. Then write the time.']:['Schreibe die Zeit auf, die du abliest.','Write the time you read.'],
    'G3-TIME-SET':['Ergänze Stunde und Minuten und stelle damit die Uhr ein.','Add the hour and minutes and use them to set the clock.'],
    'G3-TIME-TRANSLATE':['Prüfe die Zeiger und ergänze Vormittag oder Abend.','Check the hands and add morning or evening.'],
    'G3-MEASURE-SCALE':['Markiere zwei Nachbarstriche. Ergänze den Wert eines Abstands und die Grammzahl.','Mark two neighboring lines. Add the value of one gap and the grams.'],
    'G3-DATA-GRAPH-READ':['Ergänze den Wert des Bildes oder Skalenabstands und die Zahl der Pflanzen.','Add the picture or scale-gap value and the number of plants.'],
    'G3-DATA-POPULATION':['Ergänze Durchschnitt und häufigste Zahlen für beide Gruppen. Beschreibe deinen Vergleich.','Add the mean and most common numbers for both groups. Describe your comparison.']
   }[t.typeId];
   return specific?out(result.status,specific[0],specific[1]):result;
  }
  function solution(t){
   const original=M.solution(t);if(!selected(t))return original;
   if(t.typeId==='G3-MONEY-CHANGE'){
    const x=copy(original),amount=t.seed.paid-t.seed.price,denoms=[...t.seed.denoms].sort((a,b)=>b-a);
    const coins=(n,allowed)=>{const row=[];for(const coin of allowed)while(n>=coin){row.push(coin);n-=coin;}if(n!==0)throw new Error('Selected change cannot be made with the supplied coins');return row;};
    const first=coins(amount,denoms),replace=first.find(n=>denoms.some(d=>d<n));
    if(replace===undefined)throw new Error('Selected change needs two different coin rows');
    const second=[...first];second.splice(second.indexOf(replace),1,...coins(replace,denoms.filter(d=>d<replace)));second.sort((a,b)=>b-a);
    const list=(row,l)=>{const names=row.map(n=>l==='de'?`${n} Cent`:`a ${n}-cent coin`);return names.length<2?names[0]:names.slice(0,-1).join(', ')+(l==='de'?' und ':names.length>2?', and ':' and ')+names.at(-1);};
    x.visual={kind:'coins',combos:[first,second]};x.lines=[{de:`Das sind ${amount} Cent Wechselgeld.`,en:`That makes ${amount} cents in change.`},{de:`Erste Münzreihe: ${list(first,'de')}.`,en:`First row of coins: ${list(first,'en')}.`},{de:`Zweite Münzreihe: ${list(second,'de')}.`,en:`Second row of coins: ${list(second,'en')}.`}];return x;
   }

   if(t.typeId==='G3-OPS-COMPENSATE'){const x=copy(original),p=t.seed,r=Math.ceil(p.b/10)*10,extra=r-p.b;x.lines=[{de:`Rechne zuerst ${p.a} + ${r}. Das ergibt ${p.a+r}.`,en:`First work out ${p.a} + ${r}. That makes ${p.a+r}.`},{de:`Du hast ${extra} zu viel dazugetan. Nimm das wieder weg.`,en:`You added ${extra} too much. Take that away.`},{de:`${p.a+r} − ${extra} = ${p.a+p.b}.`,en:`${p.a+r} − ${extra} = ${p.a+p.b}.`}];x.visual.axis=[Math.floor(p.a/10)*10,Math.ceil((p.a+r)/10)*10+10];return x;}
   if(t.typeId==='G3-OPS-COLUMN-SUB'){
    const x=copy(original),c=digits(t.seed.a),b=digits(t.seed.b),lines=[];
    for(let i=2;i>=1;i--)if(c[i]<b[i]){let j=i-1;while(j>0&&c[j]===0)j--;for(;j<i;j++){c[j]--;c[j+1]+=10;lines.push({de:`1 ${j===0?'Hunderter':'Zehner'} wird zu 10 ${j===0?'Zehnern':'Einern'}: ${c[0]} Hunderter, ${c[1]} Zehner, ${c[2]} Einer.`,en:`Trade 1 ${j===0?'hundred':'ten'} for 10 ${j===0?'tens':'ones'}: ${c[0]} hundreds, ${c[1]} tens, ${c[2]} ones.`});}}
    for(let i=2;i>=0;i--)lines.push({de:`Nimm ${b[i]} ${['Hunderter','Zehner','Einer'][i]} weg. Es bleiben ${c[i]-b[i]}.`,en:`Take away ${b[i]} ${['hundreds','tens','ones'][i]}. There are ${c[i]-b[i]} left.`});
    lines.push({de:`Zusammen ergibt das ${t.seed.a-t.seed.b}.`,en:`Together, that makes ${t.seed.a-t.seed.b}.`});x.lines=lines;return x;
   }
   return original;
  }
  return {...M,generate,initial,reduce,evaluate,solution,parallel:t=>selected(t)?parallel(t,[M.generate(t.typeId,0).seed,M.generate(t.typeId,1).seed]):M.parallel?M.parallel(t):M.generate(t.typeId,t.variant===0?1:0)};
 }
 function clockSvg(minutes,drag=false,route='clock-drag',language='de'){
  const pt=(n,r)=>[180+Math.sin(n/60*2*Math.PI)*r,180-Math.cos(n/60*2*Math.PI)*r],hp=pt((minutes%720)/12,65),mp=pt(minutes%60,105),line=(p,w,col)=>`<line x1="180" y1="180" x2="${p[0]}" y2="${p[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<svg class="auswahl12-clock rmm-picture" viewBox="0 0 360 360" role="img" aria-label="${language==='de'?'Zeigeruhr':'Clock'}" ${drag?`data-clock-drag="true" data-route="${route}" data-minutes="${minutes}" style="touch-action:none"`:''}><circle cx="180" cy="180" r="158" fill="#fffdf4" stroke="currentColor" stroke-width="3"/>${Array.from({length:60},(_,i)=>{const p=pt(i,150),q=pt(i,i%5?144:138);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="currentColor" stroke-width="${i%5?1:3}"/>`;}).join('')}${line(hp,9,'currentColor')}${line(mp,5,'#2d6596')}${Array.from({length:12},(_,i)=>{const p=pt((i+1)*5,124);return `<text x="${p[0]}" y="${p[1]+6}" text-anchor="middle" font-size="19" fill="currentColor">${i+1}</text>`;}).join('')}<circle cx="180" cy="180" r="7" fill="currentColor"/>${drag?`<line data-clock-handle="true" x1="180" y1="180" x2="${mp[0]}" y2="${mp[1]}" stroke="transparent" stroke-width="44"/><circle cx="${mp[0]}" cy="${mp[1]}" r="8" fill="#2d6596"/><circle data-clock-handle="true" cx="${mp[0]}" cy="${mp[1]}" r="22" fill="transparent"/>`:''}</svg>`;
 }
 function wrapRenderer(R,M,H,C){
  const l=H.language==='de'?'de':'en',de=l==='de',esc=H.esc,btn=(r,a,label)=>H.button(r,a,label),input=(r,type,value,label)=>`<label class="bq-field nmg-field">${esc(label)}<input class="bq-input" data-route="${r}" data-input="${type}" data-render="true" value="${esc(value)}" inputmode="text" autocomplete="off" id="auswahl12-${r}-${type}"></label>`;
  const check=r=>`<button class="bq-button bq-button--primary" data-action="check" data-route="${r}">${esc(r==='jumps'?C.nmg.check:(de?'Prüfen':'Check'))}</button><div id="feedback-${r}" role="status" aria-live="polite"></div>`;
  const pvAll=de?['Tausender','Hunderter','Zehner','Einer']:['Thousands','Hundreds','Tens','Ones'],pvOneAll=de?pvAll:['thousand','hundred','ten','one'];
  const stepTitle=(n,text)=>`<p class="ll2-step-title"><span aria-hidden="true">${n}</span>${esc(text)}</p>`;
  const pvPiece=(at,len)=>{const i=at-(len-3);if(i<0)return `<svg class="nmg-piece-m" viewBox="0 0 130 130" aria-hidden="true"><g fill="var(--bq-accent-soft,#f7d581)" stroke="currentColor"><path d="M.5 29.5L29.5 .5H129.5L100.5 29.5Z"/><path d="M100.5 29.5L129.5 .5V100.5L100.5 129.5Z"/><rect x=".5" y="29.5" width="100" height="100"/></g><g fill="none" stroke="currentColor" stroke-width=".7">${Array.from({length:9},(_,n)=>`<path d="M${(n+1)*10} 29.5v100M0 ${(n+1)*10+29.5}h100.5l29-29M${(n+1)*10} 29.5l29-29M${100.5+(n+1)*2.9} ${29.5-(n+1)*2.9}v100M${(n+1)*2.9} ${29.5-(n+1)*2.9}h100"/>`).join('')}</g></svg>`;const size=i===0?[100,100]:i===1?[10,100]:[10,10],lines=i===0?Array.from({length:9},(_,n)=>`<path d="M${(n+1)*10} 0v100M0 ${(n+1)*10}h100"/>`).join(''):i===1?Array.from({length:9},(_,n)=>`<path d="M0 ${(n+1)*10}h10"/>`).join(''):'';return `<svg class="nmg-piece-${['h','t','o'][i]}" viewBox="0 0 ${size[0]} ${size[1]}" aria-hidden="true"><rect x=".5" y=".5" width="${size[0]-1}" height="${size[1]-1}" fill="var(--bq-accent-soft,#f7d581)" stroke="currentColor"/><g stroke="currentColor" stroke-width=".7">${lines}</g></svg>`;};
  function numRead(t,r,s){
   const err=s.error?`<p class="nmg-error" role="status">${esc(C.feedback?.[s.error]||C.feedback?.['nmg-invalid']||'')}</p>`:'';
   const len=digits(t.seed.number).length,pvUnits=pvAll.slice(4-len),pvOne=pvOneAll.slice(4-len),four=len===4;
   let work;
   if(r==='material'){const c=s.counts[0];work=stepTitle(1,de?'Lege die Zahl mit Material.':'Build the number with materials.')+`<div class="ll2-pv${four?' ll2-pv--4':''}">${c.map((n,i)=>`<div class="ll2-pv-col"><p class="ll2-pv-head">${esc(pvUnits[i])} <strong>${n}</strong></p>${H.button(r,{type:'piece',board:0,index:i,delta:1},four?'+ 1':'+ 1 '+pvOne[i],four?`aria-label="+ 1 ${esc(pvOne[i])}"`:'')}<div class="ll2-pv-more">${H.button(r,{type:'piece',board:0,index:i,delta:-1},four?'− 1':de?'1 wegnehmen':'take 1 away',n>0?(four?`aria-label="${esc(de?'1 '+pvOne[i]+' wegnehmen':'take away 1 '+pvOne[i])}"`:''):'aria-hidden="true" tabindex="-1" data-placeholder="true"',n===0)}${H.button(r,{type:'exchange',board:0,index:i,direction:'group'},C.nmg.group,i>0&&n>=10?'':'aria-hidden="true" tabindex="-1" data-placeholder="true"',!(i>0&&n>=10))}</div><div class="nmg-pieces ll2-pv-pieces${four?' nmg-pieces--4':''}" role="img" aria-label="${esc(n+' '+pvUnits[i])}">${Array.from({length:n},()=>pvPiece(i,len)).join('')}</div></div>`).join('')}</div>`;}
   else if(r==='expanded')work=stepTitle(1,de?'Zerlege das Zahlwort in Teile.':'Split the number word into parts.')+`<p class="bq-muted ll2-sum-tip">${esc(de?'Schreibe für jeden Teil den ganzen Wert, zum Beispiel 300 für „dreihundert“. Ein leerer Teil ist 0.':'Write the whole value for each part, for example 300 for “three hundred”. An empty part is 0.')}</p><div class="ll2-sum${four?' ll2-sum--4':''}">${pvUnits.map((_,i)=>i).map(i=>`${i?'<span class="ll2-sum-plus" aria-hidden="true">+</span>':''}<label class="ll2-pv-col" for="auswahl12-expanded-p${i}"><span class="ll2-pv-head">${esc(pvUnits[i])}</span><input class="bq-input ll2-pv-digit ll2-sum-part" id="auswahl12-expanded-p${i}" data-route="${r}" data-input="field" data-extra="${esc(JSON.stringify({key:'p'+i}))}" inputmode="numeric" maxlength="4" autocomplete="off" value="${esc(s.fields?.['p'+i]??'')}"></label>`).join('')}</div>`;
   else work=stepTitle(1,de?'Trage die Ziffern in die Tafel ein.':'Write the digits in the chart.')+`<div class="ll2-pv${four?' ll2-pv--4':''}">${['t','h','z','e'].slice(4-len).map((k,i)=>`<label class="ll2-pv-col" for="auswahl12-chart-${k}"><span class="ll2-pv-head">${esc(pvUnits[i])}</span><input class="bq-input ll2-pv-digit" id="auswahl12-chart-${k}" data-route="${r}" data-input="field" data-extra="${esc(JSON.stringify({key:k}))}" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(s.fields?.[k]??'')}"></label>`).join('')}</div>`;
   return `<section class="ll2-way nmg-way bq-stack ll2-steps" data-way="${r}"><h3>${esc(C.routes?.[r]||r)}</h3>${work}${stepTitle(2,de?'Schreibe die Zahl.':'Write the number.')}<label class="nmg-field" for="auswahl12-${r}-answer"><span>${esc(C.nmg.answer)}</span><input class="bq-input" id="auswahl12-${r}-answer" data-route="${r}" data-input="answer" inputmode="decimal" autocomplete="off" value="${esc(s.answer??'')}"></label>${err}${stepTitle(3,de?'Prüfe deine Antwort.':'Check your answer.')}<button class="bq-button bq-button--primary" type="button" data-action="check" data-route="${r}">${esc(C.nmg.check)}</button><div id="feedback-${r}" role="status" aria-live="polite"></div><div class="nmg-row">${s.history?.length?btn(r,{type:'undo'},C.nmg.undo):''}${btn(r,{type:'reset'},C.nmg.reset)}</div><div class="ll2-paper-hint"><p><strong>${esc(de?'Auf Papier:':'On paper:')}</strong> ${esc(PAPER_READ(t.seed.number)[r][de?'short':'shortEn'])}</p><button class="bq-button bq-button--text ll2-text-button" type="button" data-action="paper" id="open-paper-${r}">${esc(C.paper)}</button></div></section>`;
  }
  function route(t,r,s){
   if(!selected(t))return R.route(t,r,s);
   if(t.typeId==='G3-NUM-READ'&&(r==='material'||r==='chart'||r==='expanded'))return numRead(t,r,s);
   if(r==='paper')return `<section class="ll2-way bq-stack" data-way="paper"><h3>${de?'Auf Papier':'On paper'}</h3><p>${esc(paper(t,l))}</p>${input(r,t.family==='numerik-geld'?'notes':'note',s.notes||s.note||'',de?'Mein Weg':'My work')}${check(r)}</section>`;
   if(t.typeId==='G3-OPS-COMPENSATE'&&r==='jumps'){
    const start=t.seed.a,points=[start,...s.landings[0]],goodEnd=t.seed.a+Math.ceil(t.seed.b/10)*10,lo=Math.floor(start/10)*10,hi=Math.ceil(goodEnd/10)*10+10,x=n=>24+(n-lo)/(hi-lo)*432;
    const ticks=[];for(let n=lo;n<=hi;n++){const big=n%5===0;ticks.push(`<path d="M${x(n)} 120v${big?14:7}" stroke="currentColor"/>${big?`<text x="${x(n)}" y="157" font-size="16" text-anchor="middle">${n}</text>`:''}`);}
    const drawing=`<svg class="nmg-line auswahl12-jumps" viewBox="0 0 480 180" role="img" aria-label="${esc(de?'Meine Sprünge':'My jumps')}" data-axis-min="${lo}" data-axis-max="${hi}"><path d="M24 120H456" stroke="currentColor" stroke-width="2"/>${ticks.join('')}${s.paths[0].map((n,i)=>{const a=x(points[i]),b=x(points[i+1]),small=Math.abs(n)<=2,y=small?80:18,mid=(a+b)/2;return `<path d="M${a} 120 Q${mid} ${y} ${b} 120" fill="none" stroke="${small?'#933d35':'#996400'}" stroke-width="3"/><path d="M${b+(n<0?6:-6)} 111L${b} 120L${b+(n<0?9:-9)} 119" fill="none" stroke="${small?'#933d35':'#996400'}" stroke-width="2"/><text x="${mid+(small?24:0)}" y="${small?75:35}" font-size="17" font-weight="700" text-anchor="middle">${n<0?'−':'+'}${Math.abs(n)}</text>`;}).join('')}</svg>`;
    const list=s.paths[0].map((n,i)=>`<li>${points[i]} ${n<0?'−':'+'} ${Math.abs(n)} = ${s.landings[0][i]}</li>`).join('');
    return `<section class="ll2-way nmg-way bq-stack" data-way="jumps"><h3>${de?'Eigene Sprünge':'Your own jumps'}</h3>${drawing}${list?`<ol>${list}</ol>`:`<p>${de?'Noch keine eigenen Schritte.':'No steps yet.'}</p>`}<div class="nmg-grid">${input(r,'jump-draft',s.drafts[0],de?'Mein Sprung (+ oder −)':'My jump (+ or −)')}${input(r,'jump-landing',s.landingDrafts[0],de?'Mein Landepunkt':'My landing point')}</div>${btn(r,{type:'jump',index:0},de?'Schritt ergänzen':'Add step')}${input(r,'answer',s.answer,de?'Meine Antwort':'My answer')}<p role="status" class="nmg-error">${s.error?esc(de?'Gib Sprung und Landepunkt als ganze Zahlen ein.':'Enter a whole number for the jump and landing point.'):''}</p><div class="nmg-row">${btn(r,{type:'undo'},de?'Letzten Schritt entfernen':'Undo last step')}${btn(r,{type:'reset'},C.nmg.reset)}</div>${check(r)}</section>`;
   }
   if(t.typeId==='G3-TIME-SET'&&r==='clock-drag')return `<section class="ll2-way bq-stack" data-way="clock-drag"><h3>${de?'Minutenzeiger ziehen':'Drag the minute hand'}</h3><p>${de?'Ziehe den blauen Griff. Der kurze Zeiger läuft mit. Eine ganze Runde ist eine Stunde.':'Drag the blue handle. The short hand moves too. One full turn is one hour.'}</p>${clockSvg(s.model.minutes,true,r,l)}<div class="rmm-actions">${[-60,-5,-1,1,5,60].map(n=>btn(r,{type:'clock-step',minutes:n},`${n>0?'+':''}${n} min`)).join('')}</div>${check(r)}</section>`;
   let html=R.route(t,r,s);
   if(t.typeId==='G3-DATA-GRAPH-READ')html=html.replaceAll(esc(C.dlc.key),esc(r==='bar-graph'?(de?'Wert eines Abstands auf der Skala':'Value of one gap on the scale'):(de?'Wert eines ganzen Bildes':'Value of one whole picture')));
   if(t.typeId==='G3-TIME-SET')html=html.replace(/<svg class="rmm-picture"[\s\S]*?<\/svg>/,clockSvg(s.model.minutes,false,'clock-drag',l));
   return html;
  }
  function worked(t,activeRoute=t.defaultRoute){
   if(!selected(t))return R.worked(t);
   if(t.typeId==='G3-DATA-GRAPH-READ'){
    const gap=t.seed.key/2,unit=de?(gap===1?'Pflanze':'Pflanzen'):(gap===1?'plant':'plants');
    const picture=R.worked(t).replaceAll(esc(C.dlc.key),esc(de?'Wert eines ganzen Bildes':'Value of one whole picture'));
    return `<p>${activeRoute==='bar-graph'?(de?'Hier siehst du dieselbe Pflanzenzahl als Bilddiagramm.':'Here is the same plant count shown in a pictograph.'):(de?'Diese Lösung zeigt ein Bilddiagramm.':'This solution uses a pictograph.')}</p>${picture}${activeRoute==='bar-graph'?`<p>${esc(de?`Im Balkendiagramm steht ein Abstand auf der Skala für ${gap} ${unit}.`:`In the bar graph, one gap on the scale stands for ${gap} ${unit}.`)}</p>`:''}`;
   }

   if(t.typeId==='G3-DATA-POPULATION'){
    const result=M.solution(t),sets=[['A',t.seed.a,result.aMean,result.aModes],['B',t.seed.b,result.bMean,result.bModes]];
    return `<div class="dlc-worked">${sets.map(([name,values,mean,modes])=>`<section><h4>${de?'Gruppe':'Group'} ${name}</h4><p>${values.join(' + ')} = ${sum(values)}.</p><p>${esc(de?`Verteile ${sum(values)} Würfel gleichmäßig auf ${values.length} Figuren. Jede Figur bekommt ${mean} Würfel. Das ist der Durchschnitt.`:`Share ${sum(values)} cubes equally among ${values.length} figures. Each figure gets ${mean} cubes. That is the mean.`)}</p><p>${esc(de?`Am häufigsten ${modes.length===1?'kommt die Zahl':'kommen die Zahlen'} ${modes.join(' und ')} vor.`:`The most common ${modes.length===1?'number is':'numbers are'} ${modes.join(' and ')}.`)}</p></section>`).join('')}</div>`;
   }

   if(t.typeId==='G3-TIME-SET'||t.typeId==='G3-TIME-TRANSLATE'){
    const time=t.seed.time,h=Math.floor(time/60)%12||12,m=time%60;
    const lines=de?[`Der lange Zeiger zeigt ${m} Minuten.`,`Der kurze Zeiger ist ${m===0?'bei':'nach'} der ${h}.`,...(t.typeId==='G3-TIME-TRANSLATE'?[`Am Abend zählen wir bei der Stunde 12 dazu. Die Zeit heißt ${clock(time)} Uhr.`]:[`Die Zeit heißt ${clock(time)} Uhr.`])]:[`The long hand shows ${m} minutes.`,`The short hand is ${m===0?'at':'past'} ${h}.`,...(t.typeId==='G3-TIME-TRANSLATE'?[`In the evening, add 12 to the hour. The time is ${clock(time)}.`]:[`The time is ${clock(time)}.`])];
    return `<div class="rmm-stack">${clockSvg(time,false,'clock-drag',l)}<ol>${lines.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`;
   }
   return R.worked(t);
  }
  return {...R,prompt:t=>selected(t)?prompt(t,l):R.prompt?.(t),paper:(t,route)=>selected(t)?paper(t,l,route):R.paper?.(t),hint:(t,i,...args)=>selected(t)?`<p>${esc(hints(t,l,args[0])[i===1?1:0])}</p>`:R.hint(t,i,...args),hintCount:t=>selected(t)?2:R.hintCount(t),route,worked};
 }
 const texts=(C,l)=>({...C,routes:{...C.routes,'clock-drag':l==='de'?'Minutenzeiger ziehen':'Drag the minute hand',expanded:l==='de'?'Als Plusaufgabe':'As an addition'}});
 return {selected,wrapModel,wrapRenderer,texts,hints,prompt,paper,parallel};
}
