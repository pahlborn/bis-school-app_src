import {buildSubjectHelpPlan} from './lernlabor-fachhilfen.mjs';
// Parameterized explanations for the independent Lernlabor. No product imports or storage.
// A plan describes one current task, not a replacement task or an assessment event.
const pair=(de,en)=>[de,en];
const plain=s=>String(s||'').replace(/<br\s*\/?\s*>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ');
const numbers=s=>(plain(s).match(/\d[\d,]*/g)||[]).map(s=>Number(s.replaceAll(',','')));
const answer=q=>q.kind==='mc'?plain(q.options[q.answer]):String(q.answer??'');
const step=(title,text,why,visual,reveal=false)=>({title,text,why,visual,reveal});
const plan=(strategy,demand,steps,refs=[])=>({strategy,demand,steps,refs});

function arithmetic(a,b,op,forcedParts){
 if(![a,b].every(Number.isInteger)||a<0||b<0||(op==='−'&&b>a))throw Error('Unsupported arithmetic inputs');
 const result=op==='+'?a+b:a-b,sign=op==='+'?1:-1;
 let hops=[],strategy=pair('Eine Zahl in handliche Teile zerlegen','Split one number into manageable parts');
 const next=Math.ceil(b/10)*10;
 if(forcedParts){
  if(!forcedParts.every(n=>Number.isInteger(n)&&n>=0)||forcedParts.reduce((x,y)=>x+y,0)!==b)throw Error('Invalid explicit decomposition');
  hops=forcedParts.filter(Boolean).map(n=>sign*n);
  strategy=pair('Tausenderanteil und Rest nacheinander verarbeiten','Process the thousands part and the remainder in order');
 }
 else if(op==='+'&&b<10&&a%10>0&&a%10+b>=10){hops=[10-a%10,b-(10-a%10)].filter(Boolean);strategy=pair('Über den nächsten Zehner ergänzen','Bridge through the next ten');}
 else if(b>10&&next-b>0&&next-b<=1&&(op==='+'||a>=next)&&!(op==='−'&&a-b<=20&&b>20)){
  hops=[sign*next,-sign*(next-b)];
  strategy=pair('Mit einer nahen runden Zahl rechnen und ausgleichen','Use a nearby round number and compensate');
 }else if(op==='−'&&a-b<=20&&b>20){
  const middle=Math.min(a,Math.ceil((b+1)/10)*10);hops=[middle-b,a-middle].filter(Boolean);
  return plan(pair('Den Abstand durch Ergänzen finden','Find the difference by adding on'),pair('Subtraktion als fehlenden Abstand verstehen','Understand subtraction as a missing distance'),[
   step(pair('Was suchen wir?','What are we finding?'),pair(`Wir suchen den Abstand von ${b} bis ${a}.`,`We are finding the distance from ${b} to ${a}.`),pair('Beim Ergänzen zählen wir nur, was noch fehlt.','Adding on counts only what is missing.'),{kind:'line',start:b,target:a,hops:[]}),
   ...hops.map((h,i)=>step(pair('Ein überschaubarer Sprung','One manageable jump'),pair(`Von ${b+hops.slice(0,i).reduce((x,y)=>x+y,0)} geht es ${h} weiter.`,`From ${b+hops.slice(0,i).reduce((x,y)=>x+y,0)}, move forward ${h}.`),pair('Die einzelnen Abstände ergeben zusammen den ganzen Abstand.','The smaller distances together make the whole distance.'),{kind:'line',start:b,target:a,hops:hops.slice(0,i+1)})),
   step(pair('Jetzt du','Your turn'),pair(`Die Sprünge sind zusammen ${result}. Prüfe: Welche Zahl ergänzt ${b} bis ${a}?`,`The jumps total ${result}. Check: which amount takes ${b} to ${a}?`),pair('Diese Ergänzung ist das Ergebnis der Subtraktion.','This missing amount is the subtraction result.'),{kind:'line',start:b,target:a,hops},true)
  ]);
 }else{
  hops=String(b).split('').map((d,i,all)=>Number(d)*10**(all.length-i-1)).filter(Boolean).map(n=>sign*n);
 }
 if(!hops.length)hops=[0];
 const compensation=hops.some(h=>h*sign<0);
 return plan(strategy,pair('Eine Addition oder Subtraktion nachvollziehen','Follow an addition or subtraction'),[
  step(pair('Die Startzahl bleibt sichtbar','Keep the starting number visible'),pair(`Wir starten bei ${a}. ${op==='+'?'Wir fügen eine Menge hinzu.':'Wir nehmen eine Menge weg.'}`,`Start at ${a}. ${op==='+'?'We add an amount.':'We take an amount away.'}`),pair('Wir verändern nur den zweiten Teil der Rechnung.','We split only the second number in the calculation.'),{kind:'line',start:a,target:result,hops:[]}),
  step(pair('Den zweiten Teil vorbereiten','Prepare the second number'),compensation?pair(`${b} liegt nahe bei ${next}. Wir rechnen zuerst mit ${next} und gleichen danach um ${next-b} aus.`,`${b} is close to ${next}. First use ${next}, then compensate by ${next-b}.`):pair(`Wir zerlegen ${b} in ${hops.map(Math.abs).join(' und ')}.`, `Split ${b} into ${hops.map(Math.abs).join(' and ')}.`),compensation?pair('Die zusätzliche Menge muss anschließend wieder ausgeglichen werden.','Any extra amount must be compensated afterward.'):pair('Die Teile ergeben zusammen weiterhin die ursprüngliche Menge.','The parts still make the original amount.'),{kind:'parts',whole:b,parts:hops.map(Math.abs),compensation}),
  ...hops.map((h,i)=>step(pair(i&&compensation?'Den zusätzlichen Teil ausgleichen':'Einen Teil rechnen',i&&compensation?'Compensate for the extra part':'Calculate one part'),pair(`${h>=0?'Füge':'Nimm'} ${h>=0?'zu':'von'} ${a+hops.slice(0,i).reduce((x,y)=>x+y,0)} ${Math.abs(h)} ${h>=0?'hinzu':'weg'}.`,`${a+hops.slice(0,i).reduce((x,y)=>x+y,0)}: ${h>=0?`add ${h}`:`take away ${-h}`}.`),i&&compensation?pair(op==='−'?'Wir hatten zu viel weggenommen und geben diesen Teil zurück.':'Wir hatten zu viel hinzugefügt und nehmen diesen Teil zurück.',op==='−'?'We took away too much, so return that extra amount.':'We added too much, so remove the extra amount.'):compensation?pair(`Wir haben zunächst ${next} statt ${b} ${op==='+'?'hinzugefügt':'weggenommen'}. Das ist ${next-b} zu viel.`,`First we ${op==='+'?'added':'removed'} ${next} instead of ${b}. That is ${next-b} too much.`):pair(`Von ${b} sind jetzt ${hops.slice(0,i+1).reduce((sum,n)=>sum+Math.abs(n),0)} ${op==='+'?'hinzugefügt':'weggenommen'}. Es bleiben noch ${b-hops.slice(0,i+1).reduce((sum,n)=>sum+Math.abs(n),0)}.`,`Of ${b},we have ${op==='+'?'added':'removed'} ${hops.slice(0,i+1).reduce((sum,n)=>sum+Math.abs(n),0)}. There are ${b-hops.slice(0,i+1).reduce((sum,n)=>sum+Math.abs(n),0)} left.`),{kind:'line',start:a,target:result,hops:hops.slice(0,i+1)},i===hops.length-1)),
  step(pair('Überprüfe deinen Weg','Check your method'),pair(`Du landest bei ${result}. Gehe die Sprünge rückwärts: Kommst du wieder bei ${a} an?`,`You land at ${result}. Reverse the jumps: do you return to ${a}?`),pair('Die Gegenrichtung macht die Veränderung rückgängig.','The opposite direction undoes the change.'),{kind:'line',start:a,target:result,hops},true)
 ]);
}

function missing(q){
 const c=q.coach;
 if(!c||c.family!=='missing-part')return null;
 const known=c.parts.reduce((a,b)=>a+b,0),unknown=c.total-known;
 if(unknown<0)throw Error('Negative missing part');
 const next=Math.min(c.total,Math.ceil((known+1)/100)*100),hops=[next-known,c.total-next].filter(Boolean);
 return plan(pair('Vom bekannten Teil zum Ganzen ergänzen','Add on from the known part to the whole'),pair('Ganzes, bekannte Teile und fehlenden Teil unterscheiden','Distinguish the whole, known parts, and missing part'),[
  step(pair('Das Ganze finden','Find the whole'),pair(`Das Ganze ist ${c.total}. Davon kennen wir ${c.parts.join(' und ')}.`,`The whole is ${c.total}. The known parts are ${c.parts.join(' and ')}.`),pair('Der fehlende Teil ist im Ganzen enthalten.','The missing part belongs inside the whole.'),{kind:'bar',whole:c.total,known:c.parts,unknown:'?'}),
  step(pair('Die bekannten Teile zusammenfassen','Combine the known parts'),pair(`Die bekannten Teile ergeben ${known}. Wie weit ist es von dort bis ${c.total}?`,`The known parts make ${known}. How far is it from there to ${c.total}?`),pair('Wir zählen von dem weiter, was schon da ist.','Continue from the amount already known.'),{kind:'line',start:known,target:c.total,hops:[]}),
  ...hops.map((h,i)=>step(pair('Zum nächsten überschaubaren Punkt','Reach a manageable point'),pair(`Gehe von ${known+hops.slice(0,i).reduce((a,b)=>a+b,0)} um ${h} weiter.`,`From ${known+hops.slice(0,i).reduce((a,b)=>a+b,0)}, move forward ${h}.`),pair(`Nach diesem Sprung fehlen bis ${c.total} noch ${c.total-known-hops.slice(0,i+1).reduce((sum,n)=>sum+n,0)}.`,`After this jump,${c.total-known-hops.slice(0,i+1).reduce((sum,n)=>sum+n,0)} remain to reach ${c.total}.`),{kind:'line',start:known,target:c.total,hops:hops.slice(0,i+1)},i===hops.length-1)),
  step(pair('Die Ergänzung prüfen','Check the missing amount'),pair(`Es fehlen ${unknown}. Zusammen mit ${known} ergibt das wieder ${c.total}.`,`The missing amount is ${unknown}. Together with ${known}, it makes ${c.total} again.`),pair('Bekannter und fehlender Teil müssen gemeinsam das Ganze ergeben.','The known and missing parts must make the whole.'),{kind:'bar',whole:c.total,known:c.parts,unknown},true)
 ]);
}

function wordParts(q){
 const p=plain(q.prompt),ans=answer(q),ex=plain(q.explain);
 const compound=(ex.match(/\b([a-z]+)\s*\+\s*([a-z]+)\b/i)||[]).slice(1);
 let word=(p.match(/\bin\s+[“‘"']?([a-z]+)[”’"']?/i)||p.match(/\bof\s+[“‘"']?([a-z]+)[”’"']?/i)||[])[1];
 if(!word&&compound.length)word=compound.join('');
 if(!word||!compound.length)return null;
 return plan(pair('Ein Wort in bedeutungsvolle Bausteine zerlegen','Split a word into meaningful parts'),pair('Stamm und hinzugefügten Wortteil unterscheiden','Distinguish a base word from an added part'),[
  step(pair('Das ganze Wort lesen','Read the whole word'),pair(`Lies „${word}“. Wir suchen den Stamm und den hinzugefügten Wortteil.`,`Read “${word}”. Find the base word and the added part.`),pair('Ein Wortteil verändert die Bedeutung oder Verwendung des Stamms.','An added part changes the base word’s meaning or use.'),{kind:'tokens',items:[word]}),
  step(pair('Die Trennstelle suchen','Find the boundary'),pair('Decke den kleinen Teil am Anfang oder Ende ab. Bleibt ein bekanntes Wort übrig?','Cover the small part at the beginning or end. Is a familiar word left?'),pair('Der Stamm ist das Wort, zu dem etwas hinzugefügt wurde.','The base is the word to which a part was added.'),{kind:'tokens',items:compound,focus:0}),
  step(pair('Die Bausteine erklären','Explain the parts'),pair(`Das Wort besteht aus „${compound[0]}“ und „${compound[1]}“. Die Lage des Bausteins hilft dir bei der Frage.`,ex),pair('Verbinde die Lage des Bausteins mit seiner Bedeutung.','Connect the part’s position with its meaning.'),{kind:'tokens',items:compound,focus:1},true),
  step(pair('Zur eigenen Frage zurückkehren','Return to your question'),pair(`Prüfe die Antwort „${ans}“ an diesen Bausteinen.`,`Check the answer “${ans}” against these parts.`),pair('Begründe mit dem Wortbau, statt nur nach dem Klang zu wählen.','Use the word structure rather than choosing only by sound.'),{kind:'tokens',items:[ans]},true)
 ]);
}

const vSource=q=>({kind:'source',html:q.visual||'',label:pair('Ausgangsdarstellung deiner Aufgabe','Your task’s original representation')});
const conclusion=q=>step(pair('Den Lösungsbeleg ansehen','Look at the solution evidence'),pair(`Passende Antwort: „${answer(q)}“. Vergleiche sie mit dem gezeigten Weg.`,`Matching response: “${answer(q)}”. Compare it with the method shown.`),pair('Erkläre, welcher Schritt oder welches Merkmal zu dieser Antwort führt.','Explain which step or feature supports this response.'),{kind:'choices',items:q.kind==='mc'?q.options.map(plain):[answer(q)],focus:q.kind==='mc'?q.answer:0},true);

function concept(q,strategy,demand,actions,visuals=[]){
 return plan(strategy,demand,actions.map((a,i)=>step(a.title||pair(`Schritt ${i+1}`,`Step ${i+1}`),a.text,a.why,visuals[i]||vSource(q),Boolean(a.reveal))).concat([conclusion(q)]));
}

function placePlan(q){
 const p=plain(q.prompt),c=q.coach;
 const change=p.match(/(?:What is\s+)?([\d,]+)\s+(more|less)\s+than\s+([\d,]+)/i);
 if(change)return arithmetic(Number(change[3].replaceAll(',','')),Number(change[1].replaceAll(',','')),change[2]==='more'?'+':'−');
 const pv=c?.family==='place-value';
 let n=pv?c.n:/^\d[\d,]*$/.test(answer(q))?Number(answer(q).replaceAll(',','')):numbers(p)[0];
 if(!Number.isFinite(n))n=numbers(q.explain)[0];
 if(!Number.isInteger(n))throw Error('No number for place-value task');
 const ds=String(n).split('').map(Number),cols=ds.map((_,i)=>10**(ds.length-i-1));
 return plan(pair('Ziffern mit ihrem Stellenwert verbinden','Connect digits to place values'),pair(pv?'Den Wert einer bestimmten Ziffer bestimmen':'Die Zahl aus ihren Stellen aufbauen',pv?'Find the value of a particular digit':'Build the number from its places'),[
  step(pair('Die Spalten unterscheiden','Distinguish the columns'),pair('Jede Spalte hat ihren eigenen Wert: Einer, Zehner, Hunderter und gegebenenfalls Tausender.','Each column has its own value: ones, tens, hundreds, and thousands when needed.'),pair('Dieselbe Ziffer kann je nach Spalte eine andere Menge bedeuten.','The same digit can represent a different amount in each column.'),{kind:'place',digits:ds,values:cols,focus:null,hideNumber:true}),
  ...ds.map((d,i)=>step(pair('Eine Stelle betrachten','Look at one place'),pair(`Hier stehen ${d} Einheiten mit dem Wert ${cols[i]}. Das sind ${d*cols[i]}.`, `This place has ${d} units worth ${cols[i]} each. Together they are ${d*cols[i]}.`),pair(d===0?'Die Null hält die Spalte frei; die anderen Ziffern behalten ihre Plätze.':'Der Spaltenwert gehört zur Ziffer dazu.',d===0?'Zero holds this place; the other digits keep their positions.':'The column value belongs with the digit.'),{kind:'place',digits:ds,values:cols,focus:i,hideNumber:true},pv&&i===c.pos)),
  conclusion(q)
 ]);
}

function comparePlan(q){
 const p=plain(q.prompt),smallest=/smallest|smaller/i.test(p),largest=/largest|bigger|greater/i.test(p),choose=smallest||largest;
 let ns=numbers(p);if(ns.length<2&&q.options)ns=q.options.map(plain).map(s=>Number(s.replaceAll(',',''))).filter(Number.isFinite);
 if(ns.length<2||!ns.every(n=>Number.isInteger(n)&&n>=0)||(!choose&&ns.length!==2))throw Error('Comparison without explicit whole-number candidates or direction');
 const width=Math.max(...ns.map(n=>String(n).length)),rows=ns.map(n=>String(n).padStart(width,'0').split('').map(Number));
 let active=ns.map((_,i)=>i);
 const model=focus=>({kind:'place-compare',rows,focus,...(choose?{active:[...active]}:{})}),steps=[
  step(pair('Die Zahlen ausrichten','Line up the numbers'),pair('Schreibe die Zahlen so untereinander, dass Einer unter Einern und Zehner unter Zehnern stehen. Beginne bei der höchsten Stelle.','Line up the numbers so ones sit under ones and tens under tens. Start at the highest place.'),pair('Nur gleiche Stellenwerte lassen sich direkt vergleichen.','Compare equal place values directly.'),model(null))
 ];
 for(let col=0;col<width;col++){
  const place=10**(width-col-1),before=[...active],digits=before.map(i=>rows[i][col]),same=digits.every(d=>d===digits[0]);
  if(choose){
   const best=smallest?Math.min(...digits):Math.max(...digits);active=before.filter(i=>rows[i][col]===best);
   const remaining=active.map(i=>ns[i]).join(', '),decided=active.length===1;
   steps.push(step(pair(`Die ${place}-Stelle vergleichen`,`Compare the ${place} place`),pair(
    `Vergleiche ${before.map(i=>`${ns[i]}: ${rows[i][col]}`).join('; ')}. ${same?'Die Ziffern sind gleich.':`Für die ${smallest?'kleinste':'größte'} Zahl behalten wir hier die ${smallest?'kleinste':'größte'} Ziffer ${best}.`} Noch möglich: ${remaining}.${decided?' Damit ist die Zahl eindeutig.':col<width-1?' Vergleiche bei diesen Zahlen die nächste Stelle.':' Alle Stellen dieser Zahlen sind gleich.'}`,
    `Compare ${before.map(i=>`${ns[i]}: ${rows[i][col]}`).join('; ')}. ${same?'These digits are equal.':`For the ${smallest?'smallest':'largest'} number, keep the ${smallest?'smallest':'largest'} digit here: ${best}.`} Still possible: ${remaining}.${decided?' This leaves one number.':col<width-1?' Compare the next place of these numbers.':' All their places are equal.'}`),
    pair('Eine höhere Stelle entscheidet zuerst. Sind mehrere Zahlen dort gleich, entscheidet erst ihre nächste verschiedene Stelle.','A higher place decides first. When numbers tie there, their next different place decides.'),model(col),decided||col===width-1));
   if(decided)break;
  }else{
   const relation=rows[0][col]<rows[1][col]?'<':'>',decided=!same;
   steps.push(step(pair(`Die ${place}-Stelle vergleichen`,`Compare the ${place} place`),pair(
    `Bei ${ns[0]} steht hier ${rows[0][col]}, bei ${ns[1]} steht ${rows[1][col]}. ${same?col<width-1?'Die Ziffern sind gleich. Gehe zur nächsten Stelle.':'Alle Stellen sind gleich. Die Zahlen sind gleich.':`${rows[0][col]} ist ${relation==='<'?'kleiner':'größer'} als ${rows[1][col]}. Deshalb gilt ${ns[0]} ${relation} ${ns[1]}.`}`,
    `${ns[0]} has ${rows[0][col]} here; ${ns[1]} has ${rows[1][col]}. ${same?col<width-1?'These digits are equal. Move to the next place.':'All places are equal. The numbers are equal.':`${rows[0][col]} is ${relation==='<'?'smaller':'greater'} than ${rows[1][col]}. So ${ns[0]} ${relation} ${ns[1]}.`}`),
    pair('Erst die höchste verschiedene Stelle entscheidet. Sind alle Stellen gleich, gilt das Gleichheitszeichen.','The highest different place decides. If every place is equal, use the equals sign.'),model(col),decided||col===width-1));
   if(decided)break;
  }
 }
 steps.push(conclusion(q));
 return plan(pair('An der ersten verschiedenen Stelle vergleichen','Compare the first different place'),pair('Zahlen nach ihrem Wert ordnen','Order numbers by value'),steps);
}

function roundPlan(q){
 const p=plain(q.prompt),ns=numbers(p),c=q.coach;
 if(/Which number rounds to/i.test(p)){
  const target=ns[0],unit=/thousand/i.test(p)?1000:/ten\b/i.test(p)?10:100,candidates=q.options.map(o=>Number(plain(o).replaceAll(',','')));
  if(!candidates.every(Number.isInteger))throw Error('Rounding candidates must be explicit numbers');
  return plan(pair('Kandidaten am gefragten Rundungsziel prüfen','Check candidates against the requested rounding target'),pair('Eine passende Ausgangszahl erkennen','Recognize a suitable starting number'),[
   step(pair('Ziel und Ausgangszahlen unterscheiden','Distinguish the target from the starting numbers'),pair(`Gesucht ist eine Zahl, die auf ${target} gerundet wird. Wir prüfen die angebotenen Ausgangszahlen.`,`Find a number that rounds to ${target}. Check the offered starting numbers.`),pair('Die Zielzahl selbst noch einmal zu runden beantwortet diese Frage nicht.','Rounding the target itself does not answer this question.'),{kind:'choices',items:q.options.map(plain)}),
   ...candidates.map(n=>{const lo=Math.floor(n/unit)*unit,hi=lo+unit,mid=(lo+hi)/2,rounded=Math.round(n/unit)*unit;return step(pair('Eine Ausgangszahl prüfen','Check one starting number'),pair(`${n} liegt zwischen ${lo} und ${hi}. Die Mitte ist ${mid}. Beim Runden ergibt sich ${rounded}.`,`${n} lies between ${lo} and ${hi}. The midpoint is ${mid}. It rounds to ${rounded}.`),pair(`Vergleiche dieses Rundungsergebnis mit dem gefragten Ziel ${target}.`,`Compare this rounded result with the requested target ${target}.`),{kind:'round',lo,hi,n,mid},true)}),
   conclusion(q)
  ]);
 }
 const isHalf=/halfway point between|exactly halfway between/i.test(p);
 let n,unit,lo,hi;
 if(isHalf){[lo,hi]=ns;n=(lo+hi)/2;unit=hi-lo;}else{
  n=c?.n??ns[0];unit=c?.step??(/thousand/i.test(p)?1000:/hundred/i.test(p)?100:10);lo=Math.floor(n/unit)*unit;hi=lo+unit;
 }
 if(![n,lo,hi].every(Number.isFinite))throw Error('Rounding without bounds');
 const mid=(lo+hi)/2,benchmark=c?.family==='benchmark'||/Between which two|two benchmark|neighbouring multiple/i.test(p);
 return plan(pair(benchmark?'Die Nachbarwerte finden':isHalf?'Die Mitte als halben Abstand finden':'Nachbarn und Mitte nutzen',benchmark?'Find the neighboring values':isHalf?'Find the midpoint as half the distance':'Use neighbors and the midpoint'),pair('Die Lage einer Zahl verstehen','Understand where a number lies'),[
  step(pair('Die Nachbarn festhalten','Fix the neighboring values'),pair(`Wir betrachten den Abschnitt von ${lo} bis ${hi}.`,`Look at the section from ${lo} to ${hi}.`),pair(`Diese Nachbarn liegen ${unit} auseinander.`,`These neighbors are ${unit} apart.`),{kind:'round',lo,hi,n,mid:null,hideN:isHalf}),
  step(pair('Den Abschnitt halbieren','Halve the section'),pair(`Die Hälfte von ${unit} ist ${unit/2}. Von ${lo} gehen wir diesen halben Abstand weiter.`,`Half of ${unit} is ${unit/2}. Move that half-distance on from ${lo}.`),pair('Die Mitte ist gleich weit von beiden Enden entfernt.','The midpoint is the same distance from both ends.'),{kind:'round',lo,hi,n,mid},isHalf),
  step(pair(benchmark?'Die gesuchte Seite prüfen':'Die Lage beurteilen',benchmark?'Check the requested side':'Judge the position'),pair(benchmark?`Lies, ob der Nachbar unter oder über ${n} gesucht ist.`:`${n} liegt ${n-lo} vom unteren und ${hi-n} vom oberen Ende entfernt.`,benchmark?`Check whether the neighbor below or above ${n} is requested.`:`${n} is ${n-lo} from the lower end and ${hi-n} from the upper end.`),pair(benchmark?'Nachbarn finden und Runden sind unterschiedliche Fragen.':'Zum Runden wählen wir das nähere Ende; genau in der Mitte das höhere.',benchmark?'Finding a neighbor and rounding are different questions.':'For rounding choose the nearer end; exactly halfway choose the higher end.'),{kind:'round',lo,hi,n,mid}),
  conclusion(q)
 ]);
}

function sumChoicePlan(q){
 const p=plain(q.prompt),target=numbers(p)[0];
 const options=q.options?.map(o=>plain(o).split('\n').filter(Boolean).map(line=>line.match(/[\d,]+(?:\s*\+\s*[\d,]+)+/)?.[0]).filter(Boolean).map(line=>numbers(line)));
 if(!options?.some(rows=>rows.length)||!Number.isFinite(target))return null;
 const rows=options[0],needDifferent=/three different|another|different/i.test(p);
 return concept(q,pair(needDifferent?'Summe und Verschiedenheit getrennt prüfen':'Teile zum Ganzen zusammensetzen',needDifferent?'Check the total and distinctness separately':'Combine parts to make the whole'),pair('Eine passende Zerlegung erkennen','Recognize a valid decomposition'),[
  {text:pair(`Gesucht ist die Gesamtmenge ${target}. Jeder Teil muss zu dieser Menge beitragen.`,`The requested whole is ${target}. Every part contributes to that whole.`),why:pair('Eine Zerlegung verändert den Gesamtwert nicht.','Decomposing a number preserves its total value.')},
  {text:pair('Betrachte zunächst nur das erste Antwortangebot. Fasse darin die Teile einer Zeile zusammen.','First look at only the first answer choice. Combine the parts in one row.'),why:pair('Eine Zeile nach der anderen zu prüfen hält die Teilrechnungen überschaubar.','Checking one row at a time keeps the calculations manageable.')},
  {text:pair(needDifferent?'Prüfe danach: Sind die Zerlegungen wirklich verschieden? Dieselbe Zerlegung mehrfach zählt nur einmal.':'Prüfe: Erreichen die Teile genau die gefragte Gesamtmenge?',needDifferent?'Then check: are the decompositions genuinely different? Repeating a decomposition counts only once.':'Check: do the parts make exactly the requested whole?'),why:pair(needDifferent?'Die richtige Summe allein erfüllt die Zusatzforderung noch nicht.':'Zu viel oder zu wenig ist eine andere Gesamtmenge.',needDifferent?'The right sum alone does not meet the extra requirement.':'Too much or too little makes a different whole.')}
 ],[{kind:'tokens',items:[String(target)]},{kind:'sums',rows,target},{kind:'sums',rows,target,distinct:needDifferent}]);
}

function groupsPlan(q,family,models=[]){
 const p=plain(q.prompt),ex=plain(q.explain),isSkip=/skipQ/.test(family)||/^Count in /i.test(p);
 if(isSkip){const ns=numbers(p),gap=ns[0],seq=ns.slice(1),start=seq[0],target=seq.at(-1)+gap;if(!seq.length)throw Error('Skip counting without sequence');return concept(q,pair('Die gleich große Veränderung finden','Find the equal change'),pair('Eine Zahlenfolge fortsetzen','Continue a number sequence'),[
  {text:pair(`Die Folge beginnt mit ${seq.join(', ')}. Wir vergleichen benachbarte Zahlen.`,`The sequence begins ${seq.join(', ')}. Compare neighboring numbers.`),why:pair('Die Regel steckt im Abstand zwischen den Zahlen.','The rule lies in the distance between numbers.')},
  {text:pair(`Jeder Schritt ist ${gap} groß. Wiederhole denselben Schritt nach ${seq.at(-1)}.`,`Every step is ${gap}. Repeat that same step after ${seq.at(-1)}.`),why:pair('Der nächste Abstand bleibt genauso groß.','The next gap stays the same size.')}
 ],[{kind:'line',start,target,hops:Array(seq.length-1).fill(gap)},{kind:'line',start,target,hops:Array(seq.length).fill(gap)}]);}
 const captured=models.find(m=>m.kind==='arraySVG');
 const match=ex.match(/(\d+)\s+(?:groups|rows)\s+(?:of|with)\s+(\d+)/i)||p.match(/(\d+)\s*[×x]\s*(\d+)/i);
 let r,c;
 if(captured){[r,c]=captured.args;}
 else if(match){r=Number(match[1]);c=Number(match[2]);}
 else if(/groupsQ/.test(family)){[r,c]=numbers(p);}
 else throw Error('Equal-group task has no explicit quantities or captured array model');
 if(![r,c].every(n=>Number.isInteger(n)&&n>0&&n<=12))throw Error('Invalid equal groups');
 if(/^\d+$/.test(answer(q))&&Number(answer(q))!==r*c)throw Error('Equal-group quantities do not match the source answer');
 return concept(q,pair('Gleiche Gruppen gemeinsam zählen','Count equal groups together'),pair(/arrayQ/.test(family)?'Ein Punktefeld in eine Malaufgabe übersetzen':'Eine Gesamtmenge aus gleichen Gruppen bestimmen',/arrayQ/.test(family)?'Translate an array into multiplication':'Find a total from equal groups'),[
  {text:pair(`Wir haben ${r} gleich große Gruppen. Betrachte zuerst nur eine Gruppe.`,`There are ${r} equal groups. Look at just one group first.`),why:pair('Gleiche Gruppen haben alle dieselbe Anzahl.','Equal groups all contain the same number.')},
  {text:pair(`Eine Gruppe enthält ${c}. Diese Menge kommt ${r}-mal vor.`,`One group contains ${c}. That amount occurs ${r} times.`),why:pair('Die Gruppenzahl und die Menge je Gruppe haben verschiedene Aufgaben.','The number of groups and the amount in each group play different roles.')},
  {text:pair(`Zähle die Gruppen schrittweise: ${Array.from({length:r},(_,i)=>(i+1)*c).join(', ')}.`,`Count group by group: ${Array.from({length:r},(_,i)=>(i+1)*c).join(', ')}.`),why:pair('Wir zählen dieselbe Menge wiederholt hinzu.','We repeatedly add the same amount.'),reveal:true}
 ],[{kind:'groups',r,c,focus:0},{kind:'groups',r,c,focus:0},{kind:'groups',r,c,focus:null}]);
}

function fractionPlan(q,family){
 const p=plain(q.prompt),ex=plain(q.explain),unit=/unitCompareQ/.test(family),set=/ofSetQ/.test(family),targetPicture=q.helpMode==='choose'||q.helpMode==='build';
 if(unit){const ns=numbers(ex),a=ns[0],b=ns[1];if(!a||!b)throw Error('Unit fractions missing denominators');return concept(q,pair('Gleich große Ganze verschieden aufteilen','Divide equal wholes differently'),pair('Die Größe einzelner Bruchteile vergleichen','Compare the sizes of individual fraction parts'),[
  {text:pair('Beide Streifen sind gleich groß. Wir verändern nur die Anzahl ihrer gleich großen Teile.','Both strips are the same size. Only the number of equal parts changes.'),why:pair('Bruchteile lassen sich hier vergleichen, weil das Ganze gleich bleibt.','These fraction parts can be compared because the whole stays the same.')},
  {text:pair(`Teile einen Streifen in ${a}, den anderen in ${b} gleiche Teile. Betrachte jeweils ein Stück.`,`Divide one strip into ${a} equal parts and the other into ${b}. Look at one piece of each.`),why:pair('Mehr gleich große Teile im selben Ganzen machen jedes einzelne Stück kleiner.','More equal parts in the same whole make each individual piece smaller.')}
 ],[{kind:'fractions',rows:[{n:a,k:0},{n:b,k:0}]},{kind:'fractions',rows:[{n:a,k:1},{n:b,k:1}]}]);}
 if(set){const m=ex.match(/Share (\d+) fairly into (\d+)/i);if(!m)throw Error('Fraction of set without explicit sharing');const total=+m[1],r=+m[2],c=total/r;return concept(q,pair('Eine Menge fair aufteilen','Share a quantity equally'),pair('Einen Bruchteil einer Menge bestimmen','Find a fraction of a set'),[
  {text:pair(`Die ganze Menge besteht aus ${total} Gegenständen.`,`The whole set contains ${total} objects.`),why:pair('Wir behalten alle Gegenstände und verteilen sie neu.','Keep every object and rearrange the set.')},
  {text:pair(`Verteile sie gleichmäßig auf ${r} Gruppen. Zähle dann nur eine Gruppe.`,`Share them equally among ${r} groups. Then count just one group.`),why:pair('Ein Bruchteil ist hier eine der gleich großen Gruppen.','One fraction of this set is one of the equal groups.')}
 ],[{kind:'groups',r:1,c:total,focus:null},{kind:'groups',r,c,focus:0}]);}
 const m=answer(q).match(/(\d+)\/(\d+)/);if(!m)throw Error('No fraction in shaded task');const k=+m[1],n=+m[2];return concept(q,pair('Das Ganze und die gefärbten Teile zählen','Count the whole and the colored parts'),pair('Eine Bruchschreibweise mit einem Bild verbinden','Connect fraction notation with a picture'),[
  {text:pair('Betrachte zuerst den ganzen Streifen. Alle Teile müssen gleich groß sein.','First look at the whole strip. Every part must be the same size.'),why:pair('Die Teilung legt fest, was ein einzelnes Stück bedeutet.','The division determines what one piece represents.')},
  {text:pair(targetPicture?`Der Streifen hat ${n} gleiche Teile. Wir wählen ${k} davon aus.`:`Der Streifen hat ${n} gleiche Teile. Jetzt zählen wir nur die gefärbten Stücke.`,targetPicture?`The strip has ${n} equal parts. Select ${k} of them.`:`The strip has ${n} equal parts. Now count only the colored pieces.`),why:pair('Unten steht die Zahl aller gleichen Teile, oben die Zahl der ausgewählten Teile.','The bottom number counts all equal parts; the top number counts selected parts.'),reveal:targetPicture}
 ],[{kind:'fractions',rows:[{n,k:targetPicture?0:k}]},{kind:'fractions',rows:[{n,k}],counts:true}]);
}

function geometryPlan(q,profile,family){
 const ex=plain(q.explain),ns=numbers(ex);
 if(/areaWhichQ/.test(family))return concept(q,pair('Bedecken und Umranden unterscheiden','Distinguish covering from going around'),pair('Die passende Messgröße erkennen','Recognize the appropriate measure'),[
  {text:pair('Frage dich: Wird die Fläche innen bedeckt oder wird außen am Rand entlanggegangen?','Ask: is the inside being covered, or are we following the outside edge?'),why:pair('Fläche und Umfang beschreiben verschiedene Eigenschaften.','Area and perimeter describe different properties.')},
  {text:pair('Ordne die beschriebene Tätigkeit dem Inneren oder dem Rand zu.','Connect the described activity to the inside or the edge.'),why:pair('Erst die Bedeutung klären, dann eine Rechnung wählen.','Understand the meaning before choosing a calculation.')}
 ],[{kind:'rectangle',w:4,h:3,focus:'inside',schematic:true},{kind:'rectangle',w:4,h:3,focus:'edge',schematic:true}]);
 const area=profile==='area',r=area?(ns[0]||2):(ns[1]||2),c=area?(ns[1]||2):(ns[0]||2);
 if(![r,c].every(n=>n>0&&n<20))throw Error('Invalid rectangle sides');
 return concept(q,pair(area?'Reihen von Einheitsquadraten zählen':'Den Rand Stück für Stück verfolgen',area?'Count rows of unit squares':'Follow the edge one side at a time'),pair(area?'Fläche als Bedeckung verstehen':'Umfang als Randlänge verstehen',area?'Understand area as covering':'Understand perimeter as edge length'),[
  {text:pair(area?'Betrachte die Kästchen im Inneren. Beginne mit einer Reihe.':'Beginne an einer Ecke. Gehe am Rand entlang, bis du wieder dort ankommst.',area?'Look at the squares inside. Start with one row.':'Start at a corner. Follow the edge until you return to it.'),why:pair(area?'Jedes Kästchen ist eine gleich große Flächeneinheit.':'Alle vier Seiten gehören zum Umfang.',area?'Each square is one equal area unit.':'All four sides belong to the perimeter.')},
  {text:pair(area?`Eine Reihe hat ${c} Kästchen. Es gibt ${r} solche Reihen.`:`Zwei Seiten sind ${c} cm lang und zwei ${r} cm.`,area?`One row has ${c} squares. There are ${r} such rows.`:`Two sides are ${c} cm long and two are ${r} cm.`),why:pair(area?'Gleiche Reihen können gemeinsam gezählt werden.':'Gleich lange gegenüberliegende Seiten können wir zusammenfassen.',area?'Equal rows can be counted together.':'Opposite equal sides can be combined.')}
 ],[{kind:'rectangle',w:c,h:r,focus:area?'row':'first-edge'},{kind:'rectangle',w:c,h:r,focus:area?'inside':'edge'}]);
}

function clockPlan(q){
 const ex=plain(q.explain),p=plain(q.prompt),targetPicture=/Which clock/i.test(p)||q.helpMode==='build';
 let m=ex.match(/(\d{1,2}):(\d{2})/),h,minute;
 if(m){h=+m[1];minute=+m[2];}else{m=ex.match(/hour:\s*(\d+).*o.clock/i)||ex.match(/hour:\s*half past\s*(\d+)/i);h=m?+m[1]:Number((ex.match(/short hand.*?(\d+)/i)||[])[1]);minute=/half past|points to the 6/.test(ex)?30:0;}
 if(!Number.isInteger(h)||!Number.isInteger(minute))throw Error('Clock without explicit time in source explanation');
 return concept(q,pair('Die beiden Uhrzeiger verbinden','Connect the two clock hands'),pair(targetPicture?'Eine Zeit in ein Uhrbild übersetzen':'Eine Uhrzeit ablesen',targetPicture?'Translate a time into a clock picture':'Read a clock'),[
  {text:pair(targetPicture?'Lies zuerst die gesuchte Zeit. Wir bauen das Uhrbild schrittweise auf: erst die Minuten, danach die Stunde.':'Suche zuerst den langen Minutenzeiger. Ein ganzer Umlauf sind 60 Minuten.',targetPicture?'Read the requested time first. Build its clock picture in steps: minutes first, then the hour.':'Find the long minute hand first. A full turn represents 60 minutes.'),why:pair('Jeder Abstand zwischen zwei großen Zahlen zählt fünf Minuten. Der lange Zeiger zeigt die Minuten.','Each gap between neighboring clock numbers represents five minutes. The long hand represents minutes.')},
  {text:pair(`Der Minutenzeiger zeigt hier ${minute} Minuten nach der vollen Stunde.`,`Here the minute hand represents ${minute} minutes after the hour.`),why:pair('Zähle die Minuten vom oberen Startpunkt aus.','Count minutes from the starting point at the top.')},
  {text:pair(`Der kurze Zeiger gehört zur Stunde ${h}. Er wandert während der Minuten mit.`,`The short hand belongs to hour ${h}. It moves as the minutes pass.`),why:pair('Zwischen vollen Stunden steht der kurze Zeiger zwischen den Stundenzahlen.','Between whole hours, the short hand sits between hour numbers.'),reveal:true}
 ],[{kind:'clock',h,m:minute,focus:'minute',showHour:!targetPicture,showMinute:!targetPicture},{kind:'clock',h,m:minute,focus:'minute',showHour:!targetPicture,showMinute:true},{kind:'clock',h,m:minute,focus:'hour',showHour:true,showMinute:true}]);
}

const time=n=>`${Math.floor(n/60)%12||12}:${String(n%60).padStart(2,'0')}`;
function elapsedPlan(q){
 const p=plain(q.prompt),times=[...p.matchAll(/(\d{1,2}):(\d{2})/g)].map(m=>Number(m[1])*60+Number(m[2]));
 if(!times.length)throw Error('Elapsed task without time');
 const start=times[0],duration=times.length>1?times[1]-start:Number((p.match(/(\d+) minutes later/)||[])[1]),end=start+duration;
 if(!Number.isFinite(duration)||duration<0)throw Error('Unsupported elapsed duration');
 const boundary=Math.min(end,(Math.floor(start/60)+1)*60),hops=[boundary-start,end-boundary].filter(Boolean);
 return plan(pair('Die Zeitspanne in überschaubare Abschnitte teilen','Split the time into manageable intervals'),pair(times.length>1?'Eine vergangene Zeitdauer finden':'Eine spätere Uhrzeit bestimmen',times.length>1?'Find elapsed time':'Find a later time'),[
  step(pair('Die Startzeit festhalten','Keep the starting time'),pair(`Wir beginnen bei ${time(start)}.`,`Start at ${time(start)}.`),pair('Eine Stunde hat 60 Minuten; nach Minute 59 beginnt die nächste Stunde.','An hour has 60 minutes; after minute 59 the next hour begins.'),{kind:'time-line',start,end,hops:[]}),
  ...hops.map((h,i)=>step(pair('Einen Zeitabschnitt weitergehen','Move on one time interval'),pair(`Von ${time(start+hops.slice(0,i).reduce((a,b)=>a+b,0))} gehen wir ${h} Minuten weiter.`,`From ${time(start+hops.slice(0,i).reduce((a,b)=>a+b,0))}, move on ${h} minutes.`),pair('Merke dir die Dauer des Sprungs und die Uhrzeit, bei der du landest.','Keep track of the jump duration and the time you reach.'),{kind:'time-line',start,end,hops:hops.slice(0,i+1)},i===hops.length-1)),
  conclusion(q)
 ]);
}

function scalePlan(q,profile){
 const ex=plain(q.explain),ans=answer(q),v=numbers(ans)[0],m=ex.match(/From (\d+) to (\d+)/i);
 let lo=m?+m[1]:Math.floor(v/10)*10,hi=m?+m[2]:lo+10,gap=m?(hi-lo)/2:5;
 if(!Number.isFinite(v))return concept(q,pair('Messwerkzeug und Bezugspunkt klären','Clarify the measuring tool and reference point'),pair('Eine Messregel verstehen','Understand a measurement rule'),[
 {text:pair('Für eine Strecke brauchen wir ein Werkzeug mit Längeneinheiten und einen festgelegten Startpunkt.','A distance needs a tool marked in length units and an agreed starting point.'),why:pair('Nur so beziehen sich Messungen auf dieselbe Strecke.','This makes measurements refer to the same distance.')},
 {text:pair('Prüfe, ob die Frage nach dem Werkzeug oder dem Bezugspunkt am Auto fragt.','Check whether the question asks for the tool or the reference point on the car.'),why:pair('Die vereinbarte Messregel muss bei jedem Versuch gleich bleiben.','Use the same agreed measurement rule in every trial.')}
 ],[{kind:'tokens',items:[pair('Werkzeug','Tool'),pair('Startpunkt','Starting point'),pair('Endpunkt','End point')]},vSource(q)]);
 return concept(q,pair('Abstände einer Skala zählen','Count the intervals of a scale'),pair('Eine Markierung mit der richtigen Einheit ablesen','Read a mark with its unit'),[
  {text:pair('Suche zwei beschriftete Nachbarmarken. Zähle die Abstände dazwischen.','Find two neighboring labeled marks. Count the gaps between them.'),why:pair('Drei Striche können zwei Abstände einschließen. Wir zählen die Abstände.','Three marks can enclose two gaps. Count gaps, not marks.')},
  {text:pair(`Hier geht es von ${lo} bis ${hi} in ${(hi-lo)/gap} gleichen Schritten. Jeder Schritt ist ${gap} groß.`,`This section goes from ${lo} to ${hi} in ${(hi-lo)/gap} equal steps. Each step is ${gap}.`),why:pair('Gleich große Abstände stehen für gleich große Wertänderungen.','Equal gaps represent equal changes in value.')},
  {text:pair('Gehe von der beschrifteten Marke bis zum Pfeil und ergänze die Einheit aus der Aufgabe.','Move from the labeled mark to the arrow and include the task’s unit.'),why:pair('Zahl und Einheit gehören zur Messangabe zusammen.','A measurement needs both its value and unit.'),reveal:true}
 ],[vSource(q),{kind:'scale',lo,hi,gap,at:null},{kind:'scale',lo,hi,gap,at:v}]);
}

function parityPlan(q){
 const opts=q.options||[],p=plain(q.prompt),n=numbers(p)[0]??numbers(plain(opts[0]))[0];
 return concept(q,pair('Mit Paaren prüfen','Check by making pairs'),pair('Gerade und ungerade Mengen unterscheiden','Distinguish even and odd quantities'),[
  {text:pair(`Wir untersuchen zuerst ${n}. Betrachte die ${n%10} Einer und ordne sie in Paare.`,`First examine ${n}. Look at its ${n%10} ones and arrange them into pairs.`),why:pair('Bei einer geraden Menge hat jedes Ding einen Partner.','In an even quantity, every object has a partner.')},
  {text:pair('Bleibt genau ein Ding ohne Partner übrig, ist die Menge ungerade. Bei großen Zahlen genügt die Einerstelle.','If one object has no partner, the quantity is odd. For large numbers, look at the ones digit.'),why:pair('Zehner bestehen immer aus vollständigen Paaren; den Rest entscheiden die Einer.','Tens always consist of complete pairs; the ones determine any remainder.')}
 ],[{kind:'pairs',n:Number.isFinite(n)?n%10:7,tens:Number.isFinite(n)?Math.floor(n/10):0},{kind:'tokens',items:opts.length?opts.map(plain):[String(n)]}]);
}

function jumpPlan(q,models){
 const m=models.find(m=>m.kind==='numberLineSVG');if(!m)throw Error('Number-line task without captured source model');
 const [start,hops]=m.args,target=start+hops.reduce((a,b)=>a+b,0);
 return plan(pair('Jeden angegebenen Sprung einzeln verfolgen','Follow each given jump individually'),pair('Richtung und Schrittweite verbinden','Connect direction and step size'),[
  step(pair('Am Start beginnen','Begin at the start'),pair(`Beginne bei ${start}.`,`Begin at ${start}.`),pair('Jeder folgende Sprung beginnt dort, wo der vorige endet.','Each next jump starts where the previous one ends.'),{kind:'line',start,target,hops:[]}),
  ...hops.map((h,i)=>step(pair(`Sprung ${i+1}`,`Jump ${i+1}`),pair(`Gehe ${Math.abs(h)} ${h<0?'zurück':'weiter'}.`,`Move ${Math.abs(h)} ${h<0?'back':'forward'}.`),pair(h<0?'Wegnehmen führt auf dem Zahlenstrahl nach links.':'Hinzufügen führt auf dem Zahlenstrahl nach rechts.',h<0?'Taking away moves left on the number line.':'Adding moves right on the number line.'),{kind:'line',start,target,hops:hops.slice(0,i+1)},i===hops.length-1)),
  conclusion(q)
 ]);
}

function estimatePlan(q,models,family){
 const p=plain(q.prompt),expression=p.match(/\d[\d,]*(?:\s*\+\s*\d[\d,]*)+/),table=models.find(m=>m.kind==='tableHTML');
 let ns=expression?numbers(expression[0]):table?table.args[1].map(row=>numbers(row[1])[0]):[];
 if(ns.length<2)return concept(q,pair('Schätzen und genaues Rechnen unterscheiden','Distinguish estimation from exact calculation'),pair('Den Zweck einer Schätzung verstehen','Understand the purpose of an estimate'),[
  {text:pair('Eine Schätzung ersetzt die Zahlen durch nahe, leichter zu rechnende Werte.','An estimate replaces numbers with nearby values that are easier to calculate.'),why:pair('Sie gibt eine Größenordnung, kein garantiert genaues Ergebnis.','It gives a sense of size, not a guaranteed exact result.')},
  {text:pair('Prüfe, welche Antwort eine ungefähre und welche eine genaue Aussage beschreibt.','Check which response describes an approximate statement and which an exact one.'),why:pair('Eine Schätzung hilft, auffällige Fehler zu entdecken.','An estimate helps detect conspicuous errors.')}
 ],[{kind:'tokens',items:[pair('ungefähr','approximately'),pair('genau','exactly')]},vSource(q)]);
 const stepSize=/nearest ten\b/i.test(p)&&!/hundred/.test(p)?10:100,rounded=ns.map(n=>Math.round(n/stepSize)*stepSize),sum=rounded.reduce((a,b)=>a+b,0),exact=ns.reduce((a,b)=>a+b,0),compare=/tenVsHundred/.test(family);
 const steps=[step(pair('Die geforderte Genauigkeit lesen','Read the requested precision'),pair(`Wir runden hier auf ${stepSize===10?'Zehner':'Hunderter'}.`,`Here we round to the nearest ${stepSize===10?'ten':'hundred'}.`),pair('Die Rundungsstelle bestimmt, wie grob die Schätzung wird.','The rounding place determines how coarse the estimate is.'),{kind:'tokens',items:ns.map(String)})];
 ns.forEach((n,i)=>{const lo=Math.floor(n/stepSize)*stepSize,hi=lo+stepSize;steps.push(step(pair('Eine Zahl annähern','Approximate one number'),pair(`${n} wird durch den nahen Wert ${rounded[i]} ersetzt.`,`${n} is replaced by the nearby value ${rounded[i]}.`),pair('Wir wählen den näheren Nachbarn der verlangten Rundungsstelle.','Choose the nearer neighbor at the requested rounding place.'),{kind:'round',lo,hi,n,mid:(lo+hi)/2}));});
 steps.push(step(pair('Mit den gerundeten Werten rechnen','Calculate with the rounded values'),pair(`Die gerundeten Mengen ergeben zusammen ${sum}.`,`The rounded amounts total ${sum}.`),pair('Dieses Ergebnis gehört zu den vereinfachten Zahlen.','This result belongs to the simplified numbers.'),{kind:'sums',rows:[rounded],target:sum},true));
 if(compare){const ten=ns.map(n=>Math.round(n/10)*10).reduce((a,b)=>a+b,0);steps.push(step(pair('Die Abweichungen vergleichen','Compare the differences'),pair(`Genau sind es ${exact}. Die Zehnerschätzung ${ten} weicht um ${Math.abs(ten-exact)} ab; die Hunderterschätzung ${sum} um ${Math.abs(sum-exact)}.`,`The exact total is ${exact}. The tens estimate ${ten} differs by ${Math.abs(ten-exact)}; the hundreds estimate ${sum} by ${Math.abs(sum-exact)}.`),pair('Für diese Aufgabe ist die Schätzung mit dem kleineren Abstand näher.','For this task, the estimate with the smaller difference is closer.'),{kind:'tokens',items:[String(exact),String(ten),String(sum)]},true));}
 steps.push(conclusion(q));return plan(pair('Zahlen gezielt vereinfachen','Simplify numbers purposefully'),pair(compare?'Die Genauigkeit zweier Schätzungen vergleichen':'Eine Größenordnung bestimmen',compare?'Compare the accuracy of two estimates':'Find an approximate size'),steps);
}

function checkPlan(q){
 const ns=numbers(q.prompt),[start,taken,wrote]=ns;if(![start,taken,wrote].every(Number.isFinite))throw Error('Inverse check missing explicit operands');
 const check=wrote+taken;
 return concept(q,pair('Die Gegenrichtung als Kontrolle nutzen','Use the inverse operation as a check'),pair('Eine Kontrollrechnung auswählen oder beurteilen','Choose or judge a checking calculation'),[
  {text:pair(`Am Anfang waren es ${start}. Weggenommen wurden ${taken}. Das aufgeschriebene Ergebnis ist ${wrote}.`,`The starting amount was ${start}. The amount taken away was ${taken}. The written result is ${wrote}.`),why:pair('Wir halten die drei Rollen auseinander, bevor wir prüfen.','Separate these three roles before checking.')},
  {text:pair(`Lege zum aufgeschriebenen Ergebnis die weggenommene Menge ${taken} wieder dazu.`,`Add the removed amount ${taken} back to the written result.`),why:pair('Hinzufügen macht das Wegnehmen rückgängig.','Adding back undoes taking away.')},
  {text:pair(`Die Kontrolle ergibt ${check}. Vergleiche diesen Wert mit der Startmenge ${start}.`,`The check gives ${check}. Compare it with the starting amount ${start}.`),why:pair('Eine passende Gegenprobe führt genau zur ursprünglichen Menge zurück.','A matching inverse check returns exactly to the original amount.'),reveal:true}
 ],[{kind:'tokens',items:[pair(`Start: ${start}`,`Start: ${start}`),pair(`weg: ${taken}`,`removed: ${taken}`),pair(`notiert: ${wrote}`,`written: ${wrote}`)]},{kind:'sums',rows:[[wrote,taken]],target:start},{kind:'tokens',items:[String(check),String(start)]}]);
}

function storyPlan(q,family,models=[]){
 const p=plain(q.prompt),text=p+' '+plain(q.visual),goalTotal=/findTotalQ|wordprobBaseQ:2/.test(family)||/total number|number is.*all/i.test(p),operation=/operationQ|wordprobBaseQ:3/.test(family)||/Which calculation/i.test(p);
 const first=step(pair('Die Geschichte in Mengen übersetzen','Translate the story into quantities'),pair(goalTotal?'Gesucht ist alles zusammen, nicht nur eine Sorte oder ein Teil.':operation?'Gesucht ist eine passende Rechnung. Prüfe, welche Menge zuerst da war und was sich verändert.':'Prüfe, welche Menge ganz am Anfang vorhanden ist und welcher Teil gesucht wird.',goalTotal?'The question asks for everything together, not one type or part.':operation?'The task asks for a matching calculation. Find the starting amount and what changes.':'Find the starting whole and the part requested.'),pair('Die Bedeutung der Mengen bestimmt den Rechenweg.','The meaning of the quantities determines the calculation.'),vSource(q));
 if(goalTotal||operation)return plan(pair(goalTotal?'Ganzes und Teil unterscheiden':'Veränderungen der Reihe nach darstellen',goalTotal?'Distinguish the whole from a part':'Represent changes in order'),pair(goalTotal?'Die Gesamtmenge in einer Geschichte finden':'Die Rechenart aus der Geschichte begründen',goalTotal?'Find the whole in a story':'Explain the operation from the story'),[
  first,
  step(pair('Die Rollen benennen','Name the roles'),pair(goalTotal?'Ordne jede Zahl zu: alles zusammen oder nur ein Teil davon?':'Beschreibe: Was kommt dazu? Was wird weggegeben? Bei welcher Menge beginnen wir?',goalTotal?'Classify each number: everything together, or just a part?':'Describe what is added, what is given away, and the starting amount.'),pair('Ein einzelnes Schlüsselwort genügt nicht; die Zahl muss zur beschriebenen Handlung passen.','One keyword is not enough; the number must fit the described action.'),{kind:'tokens',items:goalTotal?[pair('das Ganze','the whole'),pair('ein Teil','one part')]:[pair('Startmenge','starting amount'),pair('kommt dazu','is added'),pair('geht weg','is removed')]}),
  conclusion(q)
 ]);
 // The task and its visible story determine the roles. A source explanation may
 // start with an intermediate equation or a reverse check, so it is not a parser input.
 const promptNumbers=numbers(p),storyNumbers=numbers(q.visual);
 let a,b,op,parts;
 if(/subtract4Q/.test(family)){
  if(storyNumbers.length!==2)throw Error('Subtraction story requires explicit whole and removed amount');
  [a,b]=storyNumbers;op='−';parts=[Math.floor(b/1000)*1000,b%1000];
 }
 else if(/wordprobBaseQ:1/.test(family)){
  if(promptNumbers.length!==2)throw Error('Missing-part story requires visible whole and known part');
  const [total,known]=promptNumbers;
  const captured=models.find(m=>m.kind==='partWholeSVG');
  if(captured&&(captured.args[0]!==total||captured.args[3][0]!==known||captured.args[3][1]!=='?'))throw Error('Missing-part story/model roles disagree');
  if(Number(answer(q))!==total-known)throw Error('Missing-part story answer disagrees with its quantities');
  return missing({...q,coach:{family:'missing-part',total,parts:[known]}});
 }
 else if(/wordprobBaseQ:0/.test(family)){
  if(promptNumbers.length!==2)throw Error('Joining story requires two visible amounts');
  [a,b]=promptNumbers;op='+';
 }
 else if(/stickerMissingQ|funnyFaceQ/.test(family)){
  if(promptNumbers.length!==2)throw Error('Remaining-part story requires whole and known part');
  [a,b]=promptNumbers;op='−';
 }
 else if(/:partQ$/.test(family)){
  if(storyNumbers.length!==3)throw Error('Part-total story requires the whole and two visible selected parts');
  a=storyNumbers[1];b=storyNumbers[2];op='+';
 }
 else if(/How can you check|Which calculation checks/i.test(p)&&promptNumbers.length>=3)return checkPlan(q);
 if(op){
  const result=op==='+'?a+b:a-b;
  if(Number(answer(q))!==result)throw Error('Story quantities do not match the source answer');
  const sub=arithmetic(a,b,op,parts);
  return{...sub,demand:pair('Eine Rechengeschichte schrittweise lösen','Solve a mathematical story step by step'),steps:[first,...sub.steps,conclusion(q)]};
 }
 if(q.kind==='type'&&/^\d+$/.test(answer(q)))throw Error('Unrecognized numerical story demand: '+family);
 return concept(q,pair('Gesuchte Menge und bekannte Angaben ordnen','Organize the requested quantity and given facts'),pair('Eine Sachaufgabe verstehen','Understand a word problem'),[
  {text:pair('Sage mit eigenen Worten, welche Menge die Frage sucht. Trenne bekannte Angaben von der gesuchten Menge.','Say in your own words which quantity is requested. Separate given facts from what is unknown.'),why:pair('Erst wenn die Frage klar ist, kann eine passende Rechnung gewählt werden.','Choose a calculation after clarifying what the question asks.')},
  {text:pair('Stelle die Angaben als Ganzes und Teile dar. Prüfe, ob eine Menge dazukommt, weggeht oder verglichen wird.','Represent the facts as a whole and parts. Check whether amounts are added, removed, or compared.'),why:pair('Verschiedene Geschichten können dieselbe mathematische Struktur haben.','Different stories can share the same mathematical structure.')}
 ],[vSource(q),{kind:'tokens',items:[pair('gegeben','given'),pair('gesucht','unknown')]}]);
}

function dataPlan(q,models){
 const p=plain(q.prompt),bar=models.find(m=>m.kind==='barChartSVG'),line=models.find(m=>m.kind==='lineSVG'),table=models.find(m=>m.kind==='tableHTML');
 const raw=bar?.args[0]||line?.args[0];let rows=raw?raw.map(r=>[r.label,String(r.v)]):table?.args[1];const explicit=p.match(/(\d+)\s*cm on (\w+).*?(\d+)\s*cm on (\w+)/i);if(!rows&&explicit)rows=[[explicit[2],explicit[1]+' cm'],[explicit[4],explicit[3]+' cm']];
 const request=/missing|not finished/i.test(p)?'missing':/most friction|more friction/i.test(p)?'friction':/least|coldest/i.test(p)?'min':/most|warmest|tallest/i.test(p)?'max':'read';
 const actions=[
  {text:pair('Lies zuerst, was eine Zeile, ein Balken oder ein Punkt bezeichnet und welche Einheit verwendet wird.','First identify what each row, bar, or point stands for and which unit is used.'),why:pair('Ein Wert ist erst zusammen mit seiner Beschriftung verständlich.','A value becomes meaningful together with its label.')},
  {text:pair(request==='missing'?'Prüfe Titel, Beschriftungen und Zahlenskala einzeln. Was fehlt zum Ablesen?':request==='friction'?'Die Frage verbindet Reibung mit der Rollstrecke. In diesem Aufgabenmodell gehört die stärkere Reibung zur kürzeren Strecke.':request==='max'?'Vergleiche die Werte und suche den größten.':request==='min'?'Vergleiche die Werte und suche den kleinsten.':'Suche genau die in der Frage genannte Kategorie. Verfolge von dort die Zeile oder Höhe bis zum Wert.',request==='missing'?'Check the title, labels, and numbered scale separately. What is missing for reading?':request==='friction'?'This question relates friction to rolling distance. In this task’s model, greater friction corresponds to the shorter distance.':request==='max'?'Compare the values and find the greatest.':request==='min'?'Compare the values and find the smallest.':'Find the category named in the question. Follow its row or height to the value.'),why:pair(request==='friction'?'Der höchste Balken ist hier nicht automatisch die gesuchte Antwort.':'Die genaue Frage bestimmt, welcher Wert gebraucht wird.',request==='friction'?'The tallest bar is not automatically the requested answer here.':'The exact question determines which value is needed.')}
 ];
 return concept(q,pair('Beschriftung, Wert und Frage verbinden','Connect the label, value, and question'),pair('Einen Datenbeleg gezielt lesen','Read a specific piece of data evidence'),actions,[vSource(q),rows?{kind:'data-table',headers:table?.args[0]||[pair('Kategorie','Category'),pair('Wert','Value')],rows}:vSource(q)]);
}

function unitPlan(q,profile){
 const p=plain(q.prompt),ans=answer(q),mass=/\b(?:kg|kilogram|grams?|\bg\b)\b/i.test(p+' '+ans),volume=/\b(?:ml|litre|liter|capacity|holds|bottle|water|fits)\b/i.test(p+' '+ans),reference=/\b(?:kg|kilogram)\b/i.test(p)?1000:/\b(?:ml|millil|\bl\b)\b/i.test(p)?1000:100;
 if(profile==='units')return concept(q,pair('Zuerst die Art der Größe klären','First identify the type of quantity'),pair('Eine sinnvolle Einheit wählen','Choose a meaningful unit'),[
  {text:pair('Geht es um eine Länge, darum wie schwer etwas ist, oder darum wie viel hineinpasst?','Is this about length, how heavy something is, or how much fits inside?'),why:pair('Verschiedene Größen brauchen verschiedene Arten von Einheiten.','Different quantities need different kinds of units.')},
  {text:pair('Ordne zu: cm und m für Länge; g und kg für Masse; ml und l für Fassungsvermögen. Prüfe danach, ob eine kleine oder große Einheit passt.','Match: cm and m for length; g and kg for mass; ml and l for capacity. Then judge whether a small or large unit is suitable.'),why:pair('Die beschriebene Sache liefert die Bedeutung, nicht nur die Zahl.','The described object supplies the meaning, not just the number.')}
 ],[{kind:'tokens',items:[pair('Länge','Length'),pair('Masse','Mass'),pair('Fassungsvermögen','Capacity')]},{kind:'tokens',items:['cm / m','g / kg','ml / l']}]);
 const ns=numbers(p),compare=/compare|longer|longest|shorter/i.test(p),m=p.match(/([\d,]+)\s*(kg|l|m)\s*=/i);
 const quantities=[...p.matchAll(/([\d,]+)\s*(cm|kg|ml|m|g|l)\b/gi)].map(m=>({n:Number(m[1].replaceAll(',','')),unit:m[2].toLowerCase()}));
 const unitFactor={cm:1,m:100,g:1,kg:1000,ml:1,l:1000};
 if(compare&&quantities.length>=2){const small=mass?'g':volume?'ml':'cm',converted=quantities.slice(0,2).map(v=>v.n*unitFactor[v.unit]);return concept(q,pair('Mit derselben Einheit vergleichen','Compare using the same unit'),pair('Zwei Größen vor dem Vergleichen umrechnen','Convert two quantities before comparing'),[
  {text:pair(`Die Angaben sind ${quantities[0].n} ${quantities[0].unit} und ${quantities[1].n} ${quantities[1].unit}. Die geschriebenen Zahlen allein sind noch nicht vergleichbar.`,`The quantities are ${quantities[0].n} ${quantities[0].unit} and ${quantities[1].n} ${quantities[1].unit}. Their written numbers alone cannot yet be compared.`),why:pair('Die Einheiten können verschieden große Schritte beschreiben.','The units may describe different-sized steps.')},
  {text:pair(`In derselben kleinen Einheit lauten die Größen ${converted[0]} ${small} und ${converted[1]} ${small}.`,`In the same smaller unit,the quantities are ${converted[0]} ${small} and ${converted[1]} ${small}.`),why:pair('Beim Umrechnen bleibt die Größe unverändert.','Conversion preserves the quantity.')},
  {text:pair('Vergleiche jetzt die beiden Zahlenwerte. Prüfe, ob nach größer,kleiner oder einem Zeichen gefragt ist.','Now compare the two values. Check whether the task asks for greater,smaller,or a sign.'),why:pair('Die Frage bestimmt,wie du den Vergleich ausdrückst.','The question determines how to express the comparison.'),reveal:true}
 ],[{kind:'tokens',items:quantities.slice(0,2).map(v=>`${v.n} ${v.unit}`)},{kind:'tokens',items:converted.map(n=>`${n} ${small}`)},{kind:'tokens',items:converted.map(n=>`${n} ${small}`)}]);}
 if(quantities.length>=2&&/\+/.test(p)&&mass){const total=quantities.slice(0,2).reduce((n,v)=>n+v.n*unitFactor[v.unit],0);return concept(q,pair('Massen zusammenlegen und die Einheit wechseln','Combine masses and change the unit'),pair('Eine Summe in Kilogramm ausdrücken','Express a sum in kilograms'),[
  {text:pair('Lege die beiden angegebenen Massen gedanklich zusammen. Rechne zunächst in Gramm.','Combine the two supplied masses. Calculate in grams first.'),why:pair('Gleiche Einheiten können direkt addiert werden.','Matching units can be added directly.')},
  {text:pair(`Zusammen sind es ${total} g. Je1000g entsprechen1kg;hier sind das ${total/1000} kg.`,`The total is ${total} g. Each1000g is1kg;here this gives ${total/1000} kg.`),why:pair('Die Masse bleibt beim Einheitenwechsel gleich.','The mass stays the same when the unit changes.'),reveal:true}
 ],[{kind:'tokens',items:quantities.slice(0,2).map(v=>`${v.n} ${v.unit}`)},{kind:'unit',large:'kg',small:'g',factor:1000,n:total/1000}]);}
 if(quantities.length===1&&['cm','g','ml'].includes(quantities[0].unit)&&!/how many (?:g|cm|ml)\b/i.test(p)){const value=quantities[0].n,small=quantities[0].unit,large=small==='cm'?'m':small==='g'?'kg':'l',factor=small==='cm'?100:1000,whole=Math.floor(value/factor),rest=value%factor;return concept(q,pair('Volle große Einheiten und Rest trennen','Separate full larger units from the remainder'),pair('Eine Größe mit zwei Einheiten ausdrücken','Express a quantity with two units'),[
  {text:pair(`Eine Einheit ${large} enthält ${factor} ${small}. Suche solche vollständigen Bündel in ${value} ${small}.`,`One ${large} contains ${factor} ${small}. Look for complete bundles in ${value} ${small}.`),why:pair('Der nicht gebündelte Rest behält die kleine Einheit.','The unbundled remainder keeps the smaller unit.')},
  {text:pair(`Es passen ${whole} volle Einheiten ${large} hinein. Danach bleiben ${rest} ${small}.`,`${whole} complete ${large} units fit. The remainder is ${rest} ${small}.`),why:pair('Voller Anteil und Rest ergeben zusammen wieder die ursprüngliche Größe.','The full units and remainder together make the original quantity.'),reveal:true}
 ],[{kind:'unit',large,small,factor,n:1},{kind:'tokens',items:[`${whole} ${large}`,`${rest} ${small}`]}]);}
 if(m){const n=Number(m[1].replaceAll(',','')),factor=m[2]==='m'?100:1000,units=m[2]==='kg'?['kg','g']:m[2]==='l'?['l','ml']:['m','cm'];return concept(q,pair('Dieselbe Größe in kleineren Einheiten ausdrücken','Express the same quantity in smaller units'),pair('Eine Einheitenbeziehung nutzen','Use a relationship between units'),[
  {text:pair(`Eine Einheit ${units[0]} enthält ${factor} Einheiten ${units[1]}.`,`One ${units[0]} contains ${factor} ${units[1]}.`),why:pair('Die Größe bleibt gleich; nur die Einheit der Beschreibung ändert sich.','The quantity stays the same; only the unit used to describe it changes.')},
  {text:pair(`Bei ${n} ${units[0]} brauchen wir ${n}-mal diese Menge kleiner Einheiten.`,`For ${n} ${units[0]}, use that amount of smaller units ${n} times.`),why:pair('Jede große Einheit wird gleich umgerechnet.','Convert each large unit in the same way.')}
 ],[{kind:'unit',large:units[0],small:units[1],factor,n:1},{kind:'unit',large:units[0],small:units[1],factor,n}]);}
 return concept(q,pair(compare?'Vor dem Vergleichen dieselbe Einheit verwenden':'Große und kleine Einheiten verbinden',compare?'Use the same unit before comparing':'Connect larger and smaller units'),pair('Eine Größenangabe verstehen','Understand a quantity with its unit'),[
  {text:pair(`Nutze die Beziehung: ${mass?'1 kg sind 1000 g':volume?'1 l sind 1000 ml':'1 m sind 100 cm'}.`,`Use the relationship: ${mass?'1 kg is 1000 g':volume?'1 l is 1000 ml':'1 m is 100 cm'}.`),why:pair('Erst gleiche Einheiten machen einen Zahlenvergleich sinnvoll.','A numerical comparison needs matching units.')},
  {text:pair(compare?'Schreibe beide Größen in derselben Einheit. Vergleiche danach ihre Zahlenwerte.':'Trenne vollständige große Einheiten von dem Rest kleiner Einheiten.',compare?'Express both quantities in the same unit. Then compare their values.':'Separate complete larger units from the remaining smaller units.'),why:pair('Eine größere geschriebene Zahl bedeutet bei verschiedenen Einheiten nicht automatisch eine größere Größe.','With different units, a larger written number does not automatically mean a larger quantity.')}
 ],[{kind:'unit',large:mass?'kg':volume?'l':'m',small:mass?'g':volume?'ml':'cm',factor:mass||volume?1000:100,n:1},vSource(q)]);
}

function factMathPlan(q,profile){
 if(profile==='timeunits')return concept(q,pair('Eine bekannte Zeiteinheit als Bezug nutzen','Use a known time unit as a reference'),pair('Zeiteinheiten miteinander verbinden','Connect time units'),[
  {text:pair('Prüfe zuerst, ob die Frage Sekunden, Minuten oder Stunden verlangt. Die Beziehung zwischen diesen Einheiten müssen wir kennen.','First check whether the question asks for seconds, minutes, or hours. We need a known relationship between these units.'),why:pair('Zeiteinheiten werden nicht in Zehnerschritten umgerechnet.','Time units are not converted in groups of ten.')},
  {text:pair('Prüfe, welche Einheit gefragt ist. Für eine halbe oder viertel Stunde teilst du die 60 Minuten entsprechend auf.','Check the requested unit. For half or a quarter of an hour, divide the 60 minutes accordingly.'),why:pair('Die Beziehung hilft erst, wenn klar ist, welche Größe umgerechnet wird.','The relationship helps after identifying which quantity is being converted.')}
 ],[{kind:'tokens',items:['1 min','60 s','1 h','60 min']},{kind:'fractions',rows:[{n:2,k:1},{n:4,k:1}]}]);
 if(profile==='daytime')return concept(q,pair('Die Uhrzeit mit dem Tagesabschnitt verbinden','Connect clock time with the part of the day'),pair('AM und PM im Zusammenhang verwenden','Use AM and PM in context'),[
  {text:pair('Eine 12-Stunden-Uhr zeigt dieselben Zahlen zweimal am Tag. Suche den Tagesabschnitt in der Geschichte.','A 12-hour clock uses the same numbers twice a day. Find the part of the day in the story.'),why:pair('Das Uhrbild allein unterscheidet Vormittag und Abend nicht.','The clock picture alone does not distinguish morning from evening.')},
  {text:pair('AM reicht von Mitternacht bis vor Mittag. PM beginnt mittags und reicht bis vor die nächste Mitternacht.','AM runs from midnight to before noon. PM starts at noon and runs to before the next midnight.'),why:pair('Die Zeitangabe und der Tagesabschnitt müssen zusammenpassen.','The clock time and part of day must agree.')}
 ],[{kind:'tokens',items:[pair('Mitternacht','Midnight'),pair('Mittag','Noon'),pair('Mitternacht','Midnight')]},{kind:'tokens',items:['AM','PM']}]);
 if(profile==='tally'){const n=Number(answer(q));return concept(q,pair('Fünferbündel und einzelne Striche zählen','Count bundles of five and single marks'),pair('Eine Strichliste strukturiert lesen','Read a tally using its structure'),[
  {text:pair('Ein Querstrich über vier Strichen schließt ein Fünferbündel ab.','A crossing line over four marks completes a bundle of five.'),why:pair('Wir können volle Bündel gemeinsam zählen.','Complete bundles can be counted together.')},
  {text:pair('Zähle zuerst die vollen Fünferbündel und füge danach die übrigen einzelnen Striche hinzu.','Count complete groups of five first, then add the remaining single marks.'),why:pair('So wird jeder Strich genau einmal berücksichtigt.','This counts every mark exactly once.')}
 ],[vSource(q),{kind:'tally',n}]);}
 return null;
}

function mathGoalPlan(context){
 const {q,profile,models=[]}=context,family=typeof context.family==='string'?context.family:context.family?.id||'',p=plain(q.prompt);
 if(profile==='units'&&/massRecordQ/.test(family)){const ns=numbers(answer(q)),unit=answer(q).replace(/[\d,\s]/g,'');return concept(q,pair('Zahlenwert und Einheit gemeinsam notieren','Record both value and unit'),pair('Eine abgelesene Masse vollständig angeben','Record a complete mass reading'),[
 {text:pair('Suche in der Ausgangsanzeige zuerst den Zahlenwert und dann das Einheitenzeichen.','Find the value in the source display first,then its unit symbol.'),why:pair('Eine Zahl allein sagt noch nicht,welche Größe gemessen wurde.','A number alone does not identify the measured quantity.')},
 {text:pair(`Der Wert ${ns[0]} gehört zur Einheit ${unit}. Schreibe beides zusammen auf.`,`The value ${ns[0]} belongs to the unit ${unit}. Record both together.`),why:pair('Wert und Einheit bilden gemeinsam die Messangabe.','The value and unit together form the measurement.'),reveal:true}
 ],[vSource(q),{kind:'tokens',items:[String(ns[0]),unit]}]);}
 if(profile==='place'&&/largest|smallest|Which number is.*(?:bigger|smaller)/i.test(p))return comparePlan(q);
 if(profile==='place')return placePlan(q);
 if(profile==='compare')return comparePlan(q);
 if(profile==='round')return roundPlan(q);
 if(profile==='parity')return parityPlan(q);
 if(profile==='clock')return clockPlan(q);
 if(profile==='groups')return groupsPlan(q,family,models);
 if(profile==='fraction')return fractionPlan(q,family);
 if(['area','perimeter'].includes(profile))return geometryPlan(q,profile,family);
 if(profile==='elapsed')return elapsedPlan(q);
 if(['scale','measure'].includes(profile))return scalePlan(q,profile);
 if(profile==='jumps')return jumpPlan(q,models);
 if(profile==='estimate')return estimatePlan(q,models,family);
 if(profile==='story')return storyPlan(q,family,models);
 if(profile==='calculate')return checkPlan(q);
 if(profile==='data')return dataPlan(q,models);
 if(['units','convert'].includes(profile))return unitPlan(q,profile);
 if(['daytime','timeunits','tally'].includes(profile))return factMathPlan(q,profile);
 if(profile==='parts'){
  let m=p.match(/([\d,]+)\s*\+\s*\?\s*=\s*([\d,]+)/)||p.match(/goes with\s+([\d,]+).*make\s+([\d,]+)/i);
  if(m)return missing({...q,coach:{family:'missing-part',parts:[Number(m[1].replaceAll(',',''))],total:Number(m[2].replaceAll(',',''))}});
  return sumChoicePlan(q);
 }
 return null;
}

function rawHelpPlan({q,profile,family,models=[]}){
 const p=plain(q.prompt),m=p.match(/^\s*([\d,]+)\s*([+−-])\s*([\d,]+)\s*=/);
 if(m)return arithmetic(Number(m[1].replaceAll(',','')),Number(m[3].replaceAll(',','')),m[2]==='+'?'+':'−');
 if(q.coach?.family==='missing-part')return missing(q);
 const math=mathGoalPlan({q,profile,family,models});if(math)return math;
 if(profile==='wordparts'&&/base word|Which part.*(?:prefix|suffix)/i.test(p)){const word=wordParts(q);if(word)return word;}
 return buildSubjectHelpPlan({family,q,profile});
}

export function buildHelpPlan(context){return stabilize(rawHelpPlan(context));}
function stabilize(p){
 if(!p)return null;
 const values=[];
 for(const s of p.steps){const v=s.visual;if(v?.kind==='line'){let n=v.start;values.push(n,v.target);for(const h of v.hops){n+=h;values.push(n);}}}
 if(values.length){const range=[Math.min(...values),Math.max(...values)];for(const s of p.steps)if(s.visual?.kind==='line')s.visual.range=range;}
 return p;
}

function curatedPlans(){
 const out={};
 out.calculation=arithmetic(24,18,'+');
 out['place-value']=plan(pair('Zehn Einer gegen einen Zehner tauschen','Exchange ten ones for one ten'),pair('Bei einer Bündelung den Wert erhalten','Preserve value during regrouping'),[
  step(pair('Die vorhandenen Einheiten betrachten','Look at the existing units'),pair('Wir haben 2 Hunderter,3 Zehner und 13 Einer. Die 13 Einer sind noch nicht üblich gebündelt.','There are 2 hundreds,3 tens,and 13 ones. The 13 ones have not yet been conventionally regrouped.'),pair('Zehn Einer können durch genau einen Zehner ersetzt werden.','Ten ones can be replaced by exactly one ten.'),{kind:'place',digits:[2,3,13],values:[100,10,1],focus:2}),
  step(pair('Zehn Einer herausnehmen','Take out ten ones'),pair('Von 13 Einern nehmen wir 10 zum Tauschen. Es bleiben 3 Einer.','From 13 ones,set 10 aside for the exchange.3 ones remain.'),pair('Die zehn herausgenommenen Einer dürfen nicht verschwinden.','The ten ones set aside must not disappear.'),{kind:'tokens',items:[pair('13 Einer','13 ones'),pair('10 zum Tauschen','10 for exchanging'),pair('3 bleiben','3 remain')]}),
  step(pair('Den Zehner hinzufügen','Add the ten'),pair('Aus den 10 Einern wird 1 Zehner. Zu den 3 Zehnern kommt er dazu.','The 10 ones become 1 ten. Add it to the 3 tens.'),pair('Die Menge bleibt gleich, weil 10 Einer und 1 Zehner denselben Wert haben.','The amount stays the same because 10 ones and 1 ten have the same value.'),{kind:'place',digits:[2,4,3],values:[100,10,1],focus:1},true),
  step(pair('Die Zahl prüfen','Check the number'),pair('Jetzt sind es 2 Hunderter,4 Zehner und 3 Einer:243. Prüfe, ob beide Darstellungen denselben Wert haben.','Now there are 2 hundreds,4 tens,and 3 ones:243. Check that both representations have the same value.'),pair('Jede Stelle hat nun weniger als zehn Einheiten.','Each place now has fewer than ten units.'),{kind:'place',digits:[2,4,3],values:[100,10,1],focus:null},true)
 ]);
 out.clock=clockPlan({kind:'type',prompt:'Set the time 3:35.',answer:'3:35',explain:'The time is 3:35.',helpMode:'build'});
 out['word-builder']=plan(pair('Wortbau und Bedeutung gemeinsam verfolgen','Follow word structure and meaning together'),pair('Den Zustand des Nicht-glücklich-Seins benennen','Name the state of not being happy'),[
  step(pair('Beim Grundwort beginnen','Begin with the base'),pair('Das Grundwort ist happy. Es beschreibt: glücklich.','The base word is happy. It describes being happy.'),pair('Die hinzugefügten Teile verändern dieses Grundwort.','The added parts change this base word.'),{kind:'tokens',items:['happy']}),
  step(pair('Die Verneinung ausdrücken','Express the negation'),pair('un- steht vorne und bedeutet hier nicht.','un- comes first and means not here.'),pair('Der Stamm bleibt erkennbar.','The base remains recognizable.'),{kind:'tokens',items:['un-','happy'],focus:0}),
  step(pair('Einen Zustand benennen','Name a state'),pair('-ness macht daraus ein Wort für einen Zustand. Vor -ness wird happy zu happi-.','-ness forms a word naming a state. Before -ness,happy changes to happi-.'),pair('Eine Wortveränderung kann auch eine Schreibänderung erfordern.','Word formation can also require a spelling change.'),{kind:'tokens',items:['un-','happi','-ness'],focus:2},true),
  step(pair('Die Bedeutung zusammensetzen','Combine the meaning'),pair('unhappiness benennt den Zustand,nicht glücklich zu sein. Ordne diese Bedeutung auch im Bedeutungsfeld zu.','unhappiness names the state of not being happy. Also choose this meaning in the meaning field.'),pair('Das passende Wort und die passende Bedeutung gehören zusammen.','The word and its meaning belong together.'),{kind:'tokens',items:['unhappiness',pair('Zustand,nicht glücklich zu sein','state of not being happy')]},true)
 ]);
 const sentences=[pair('Der Spielzeugwagen rollte auf glattem Holz bis zur vierten Markierung.','The toy car rolled to the fourth marker on smooth wood.'),pair('Auf dem rauen Stoff erreichte derselbe Wagen nur die zweite Markierung.','On the rough cloth,the same car reached only the second marker.'),pair('Wir verwendeten denselben Wagen und dieselbe Starthöhe.','We used the same car and the same starting height.'),pair('Der Wagen ist rot.','The car is red.')];
 out.evidence=plan(pair('Die Aussage mit genau passenden Textstellen belegen','Support the claim with exactly relevant text evidence'),pair('Vergleichsdaten von anderen Informationen unterscheiden','Distinguish comparison data from other information'),[
  step(pair('Die Aussage klären','Clarify the claim'),pair('Die erste Aussage vergleicht,nach diesem erfundenen Protokoll,die Strecken auf Holz und Stoff.','The first claim compares the wood and cloth distances in this fictional record.'),pair('Ein Beleg muss genau diesen Vergleich tragen.','Evidence must support that exact comparison.'),{kind:'tokens',items:[pair('Holz: Strecke?','Wood: distance?'),pair('Stoff: Strecke?','Cloth: distance?')]}),
  step(pair('Die beiden Strecken suchen','Find the two distances'),pair('Suche einen Satz zur Strecke auf Holz und einen zur Strecke auf Stoff.','Find one sentence giving the distance on wood and one giving the distance on cloth.'),pair('Ein Vergleich benötigt Angaben zu beiden verglichenen Bedingungen.','A comparison needs information about both conditions.'),{kind:'tokens',items:sentences}),
  step(pair('Passende und zusätzliche Angaben trennen','Separate relevant from extra information'),pair('Die ersten beiden Sätze geben die verglichenen Strecken an. Wagenfarbe und Starthöhe sind keine zusätzlichen Streckenbelege.','The first two sentences give the compared distances. Car color and starting height are not extra distance evidence.'),pair('Aus den protokollierten Strecken allein folgt keine allgemeine Ursache.','The recorded distances alone do not establish a general cause.'),{kind:'tokens',items:sentences.slice(0,2)},true)
 ]);
 out['chart-scale']=plan(pair('Dieselben Daten mit verschiedenen Skalen lesen','Read the same data with different scales'),pair('Datenwert und gezeichnete Höhe unterscheiden','Distinguish data values from drawn heights'),[
  step(pair('Die Daten festhalten','Keep the data fixed'),pair('Die Daten lauten:3 Kreise,5 Dreiecke und 2 Quadrate.','The data are 3 circles,5 triangles,and 2 squares.'),pair('Diese Mengen ändern sich beim Wechsel der Skala nicht.','Changing scale does not change these quantities.'),{kind:'bars',scale:10,data:[3,5,2]}),
  step(pair('Zwei Skalen vergleichen','Compare two scales'),pair('Bei einem höheren oberen Achsenwert werden dieselben Balken niedriger gezeichnet.','With a higher top axis value,the same bars are drawn shorter.'),pair('Lies deshalb immer den Zahlenwert an der Skala mit.','Always read values against the scale.'),{kind:'bar-scales',scales:[5,20],data:[3,5,2]}),
  step(pair('Die unveränderten Aussagen prüfen','Check what stays unchanged'),pair('Dreiecke bleiben am häufigsten. Alle Formen zusammen sind 10. Halte für B zwei verschiedene Skalen fest.','Triangles remain most frequent. All shapes total 10. For B, keep two different scales.'),pair('Kategoriegrößen und Summe hängen von den Daten ab,nicht von der Bildhöhe.','Category counts and their total depend on the data,not the drawn height.'),{kind:'sums',rows:[[3,5,2]],target:10},true)
 ]);
 out['fair-test']=plan(pair('Vorhersage,Bedingung und Modelllauf verbinden','Connect prediction,condition,and model run'),pair('Einen kontrollierten qualitativen Modellvergleich durchführen','Perform a controlled qualitative model comparison'),[
  step(pair('Festes und Veränderbares trennen','Separate fixed from variable'),pair('Wagen und Start bleiben gleich. Nur die Oberfläche wird verändert.','Keep the car and start fixed. Change only the surface.'),pair('Bei mehreren gleichzeitigen Änderungen wäre der Vergleich unklar.','Several simultaneous changes would make the comparison ambiguous.'),{kind:'tokens',items:[pair('gleich: Wagen','fixed:car'),pair('gleich:Start','fixed:start'),pair('veränderbar:Oberfläche','variable:surface')]}),
  step(pair('Vor dem Lauf eine Vermutung wählen','Choose a prediction before the run'),pair('Wähle zunächst eine Oberfläche und sage voraus:weit oder kurz. Starte erst danach den Modelllauf.','Choose a surface and predict:far or short. Start the model only afterward.'),pair('Eine Vorhersage kann sich als unpassend herausstellen und bleibt trotzdem eine erlaubte Vermutung.','A prediction may turn out to disagree and still be a valid hypothesis.'),{kind:'tokens',items:[pair('Vorhersage','Prediction'),pair('Modelllauf','Model run'),pair('Vergleich','Comparison')]}),
  step(pair('Die zweite Bedingung vergleichen','Compare the second condition'),pair('Wiederhole mit der anderen Oberfläche. In diesem synthetischen Modell gilt glatt→weit und rau→kurz. Es sind keine echten Messwerte.','Repeat with the other surface. In this synthetic model,smooth→far and rough→short. These are not real measurements.'),pair('Die Hilfe erklärt die Modellregel; ein echter Versuch kann anders ausfallen.','This help explains the model rule; an actual experiment can differ.'),{kind:'tokens',items:[pair('glatt:weit','smooth:far'),pair('rau:kurz','rough:short')]},true)
 ]);
 return out;
}

function legacyPlan(i,digital){
 const task=digital.legacy.tasks[i],q={kind:'type',prompt:task.title[1]+' '+task.prompt[1],answer:''},base={task:task.title};
 let p;
 if(i===0)p=fractionPlan({...q,answer:'3/4',helpMode:'choose'},'legacy:shadedQ');
 if(i===1)p=arithmetic(24,18,'+');
 if(i===2)p=plan(pair('Ein Ganzes auf dem Zahlenstrahl teilen','Divide one whole on a number line'),pair('Einen Bruch als Position verstehen','Understand a fraction as a position'),[
  step(pair('Das Ganze festhalten','Keep the whole fixed'),pair('Der Abschnitt von 0 bis 1 ist ein Ganzes.','The section from 0 to 1 is one whole.'),pair('Alle Teilstrecken müssen zusammen genau dieses Ganze ergeben.','All the intervals together must make this whole.'),{kind:'fraction-line',n:4,k:null}),
  step(pair('Gleich große Viertel bilden','Make equal quarters'),pair('Teile den Abschnitt in vier gleich große Abstände. Zähle von 0 aus drei davon weiter.','Divide the section into four equal intervals. Count three intervals on from 0.'),pair('Drei Viertel beschreibt drei dieser vier gleichen Teilstrecken.','Three quarters means three of these four equal intervals.'),{kind:'fraction-line',n:4,k:3},true),
  step(pair('Den eigenen Punkt setzen','Place your own point'),pair('Setze deinen Punkt an dieser Stelle. Im Regler sind auch Achtel markiert:sechs Achtel liegen an derselben Stelle.','Place your point here. The slider also marks eighths:six eighths are at the same position.'),pair('Eine feinere Teilung verändert die Lage derselben Zahl nicht.','A finer partition does not change the position of the same number.'),{kind:'fraction-line',n:8,k:6},true)
 ]);
 if(i===3)p=parityPlan({...q,options:['12','7','18','9','4','15'],answer:'gerade:12,18,4;ungerade:7,9,15'});
 if(i===4)p=fractionPlan({...q,answer:'3/8',helpMode:'build'},'legacy:shadedQ');
 if(i===5)p=concept({...q,answer:'3 / 5 / 2'},pair('Jede Kategorie mit ihrer Balkenhöhe verbinden','Connect each category to its bar height'),pair('Vorgegebene Daten in ein Diagramm übertragen','Transfer given data to a chart'),[
  {text:pair('Die Tabelle gibt 3 Kreise,5 Dreiecke und 2 Quadrate vor. Bearbeite zunächst eine Kategorie.','The table gives 3 circles,5 triangles,and 2 squares. Work on one category first.'),why:pair('Jeder Balken gehört zu genau einer beschrifteten Kategorie.','Each bar belongs to one labeled category.')},
  {text:pair('Beginne bei null und baue jeden Balken bis zu seinem Tabellenwert.','Start at zero and build each bar up to its table value.'),why:pair('Gleich große Skalenabstände bedeuten gleich große Mengen.','Equal scale intervals represent equal amounts.')}
 ],[{kind:'data-table',headers:[pair('Form','Shape'),pair('Anzahl','Count')],rows:[[pair('Kreise','Circles'),3],[pair('Dreiecke','Triangles'),5],[pair('Quadrate','Squares'),2]]},{kind:'bars',scale:10,data:[3,5,2]}]);
 if(i===6)p=plan(pair('Eine Figur anhand ihrer Eigenschaften zeichnen','Draw a figure from its properties'),pair('Ein Rechteck zeichnen und seine Ecken zeigen','Draw a rectangle and identify its corners'),[
  step(pair('Die Eigenschaften klären','Clarify the properties'),pair('Ein Rechteck hat vier gerade Seiten und vier rechte Winkel. Gegenüberliegende Seiten sind gleich lang.','A rectangle has four straight sides and four right angles. Opposite sides are equal in length.'),pair('Die Eigenschaften entscheiden über die Figur,nicht eine bestimmte Größe.','Its properties define the figure,not a particular size.'),{kind:'rectangle',w:4,h:3,focus:'edge',schematic:true}),
  step(pair('Zeichnen und prüfen','Draw and check'),pair('Zeichne selbst. Zeige danach die vier Stellen,an denen jeweils zwei Seiten zusammentreffen.','Draw your own figure. Then show the four places where two sides meet.'),pair('Die Skizze wird gemeinsam besprochen;die Hilfe vergibt keine automatische Richtigwertung.','Discuss the sketch together;this help does not award automatic correctness.'),{kind:'tokens',items:[pair('vier Seiten','four sides'),pair('vier rechte Winkel','four right angles'),pair('vier Ecken','four corners')]})
 ]);
 if(i===7)p=plan(pair('Eine echte Länge mit einem festen Startpunkt messen','Measure a real length from a fixed starting point'),pair('Messhandlung,Wert und Einheit erklären','Explain the measurement action,value,and unit'),[
  step(pair('Das Lineal richtig anlegen','Place the ruler correctly'),pair('Lege die Nullmarke des Lineals an den Anfang der kurzen Papierkante.','Place the ruler’s zero mark at the start of the short paper edge.'),pair('Die Papierkante beginnt an null,nicht unbedingt am äußeren Linealrand.','The paper edge starts at zero,not necessarily at the ruler’s physical edge.'),{kind:'tokens',items:[pair('Papieranfang','Start of paper'),'0',pair('Kantenende','End of edge')]}),
  step(pair('Am Ende ablesen','Read at the end'),pair('Halte das Lineal gerade an der Kante. Lies am anderen Ende den Zahlenwert ab und notiere Zentimeter.','Keep the ruler straight along the edge. Read the value at the far end and record centimeters.'),pair('Die Länge hängt von deinem echten Blatt ab.Die Hilfe erfindet keinen Messwert.','The length depends on your real sheet.This help invents no measurement.'),{kind:'tokens',items:[pair('Wert ablesen','Read the value'),'cm',pair('Messweg erklären','Explain the method')]}),
  step(pair('Die Messung besprechen','Discuss the measurement'),pair('Trage deine eigene Messung ein und beschreibe,wo die Null lag und wo du abgelesen hast.','Enter your own measurement and describe where zero was placed and where you read the value.'),pair('Das Ergebnis wird menschlich besprochen und nicht automatisch als richtig markiert.','Discuss the result with a person;it is not automatically marked correct.'),{kind:'tokens',items:[pair('deine Messung','your measurement'),pair('deine Begründung','your explanation')]})
 ]);
 if(i===8)p=roundPlan({...q,answer:'650',coach:{family:'round',n:647,step:10}});
 if(i===9)p=buildSubjectHelpPlan({family:'legacy:fold',profile:'sequence',q:{kind:'order',prompt:task.title[1],items:['Lay a sheet flat on the table.','Fold the sheet in half.','Open the sheet again.','Trace the visible fold line with a pencil.'],correct:[0,1,2,3],explain:'Each action prepares what the next action needs.'}});
 if(!p)throw Error('Missing legacy help '+i);return{...p,...base};
}

export function buildHelpCatalog(stock,alternatives,helpModels={},digital){
 const plans={},pending=[];
 for(const f of stock.families)f.samples.forEach((q,i)=>{const key=`stock/${f.id}/${i}`,binding=alternatives.stock[f.id][i],p=buildHelpPlan({family:f.id,q,profile:binding.profile,models:helpModels[f.id]?.[i]||[]});if(p)plans[key]={...p,task:plain(q.prompt),profile:binding.profile,refs:alternatives.profiles[binding.profile].refs};else pending.push(key);});
 for(const [id,p] of Object.entries(curatedPlans())){const demo=digital?.demos.find(d=>d.id===id);plans[`compare/${id}/0`]={...stabilize(p),task:demo?.task||id,profile:'comparison:'+id,refs:demo?.refs||[]};}
 if(digital)for(let i=0;i<digital.legacy.tasks.length;i++)plans[`legacy/${i}/0`]={...stabilize(legacyPlan(i,digital)),profile:alternatives.ideas[i].profile,refs:alternatives.profiles[alternatives.ideas[i].profile].refs};
 if(pending.length)throw Error('Missing specific Lernlabor help: '+pending.join(', '));
 const expected=stock.families.reduce((n,f)=>n+f.samples.length,0)+7+(digital?digital.legacy.tasks.length:0);
 if(Object.keys(plans).length!==expected)throw Error('Help catalogue coverage mismatch');
 for(const [key,p] of Object.entries(plans))for(const s of p.steps)for(const language of ['de','en']){
  const markup=renderHelpVisual(s.visual,language);
  for(const match of markup.matchAll(/\b(?:fill|stroke)\s*=\s*["'](#[^"']*)["']/g))if(!/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(match[1]))throw Error('Invalid helper SVG color '+key+': '+match[1]);
 }
 return{version:8,plans,pending,inputs:helpModels,coverage:{stock:stock.families.reduce((n,f)=>n+f.samples.length,0),compare:7,legacy:digital?digital.legacy.tasks.length:0}};
}

// Browser-side SVG renderer. Every model uses explicit plan values, never guesses from SVG.
export function renderHelpVisual(v,language){
 const E=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tr=x=>Array.isArray(x)?x[language==='de'?0:1]:x;
 if(!v)return'';
 if(v.kind==='source')return `<figure class="help-source"><figcaption>${E(tr(v.label))}</figcaption>${v.html||''}</figure>`;
 if(v.kind==='choices')return `<div class="help-choice-list">${v.items.map((s,i)=>`<div class="help-choice ${i===v.focus?'focused':''}">${E(s)}</div>`).join('')}</div>`;
 if(v.kind==='unit')return `<p class="muted">${language==='de'?'Gleiche Größe, zwei Beschreibungen':'Same quantity, two descriptions'}</p><div class="help-unit-list">${Array.from({length:Math.min(v.n,10)},()=>`<div class="help-unit"><strong>1 ${E(v.large)}</strong><span>↕</span><strong>${v.factor} ${E(v.small)}</strong></div>`).join('')}${v.n>10?`<p>${v.n} ${language==='de'?'solcher Einheiten':'such units'}</p>`:''}</div>`;
 if(v.kind==='data-table')return `<table class="help-data"><thead><tr>${v.headers.map(h=>`<th>${E(tr(h))}</th>`).join('')}</tr></thead><tbody>${v.rows.map(row=>`<tr>${row.map(cell=>`<td>${E(tr(cell))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 if(v.kind==='bars'||v.kind==='bar-scales'){
  const graph=scale=>{const names=language==='de'?['Kreise','Dreiecke','Quadrate']:['Circles','Triangles','Squares'];return `<svg viewBox="0 0 600 240" role="img" aria-label="${E((language==='de'?'Skala bis ':'Scale to ')+scale)}">${Array.from({length:6},(_,i)=>{const value=scale*i/5,y=190-i*32;return`<line x1="45" y1="${y}" x2="580" y2="${y}" stroke="#c5d2c6"/><text x="35" y="${y+5}" text-anchor="end" font-size="16">${value}</text>`}).join('')}${v.data.map((n,i)=>{const h=160*n/scale,x=95+i*160;return`<rect x="${x}" y="${190-h}" width="100" height="${h}" fill="#84ad78" stroke="#276953"/><text x="${x+50}" y="${180-h}" text-anchor="middle" font-size="20">${n}</text><text x="${x+50}" y="220" text-anchor="middle" font-size="18">${names[i]}</text>`}).join('')}</svg>`;};
  return v.kind==='bars'?graph(v.scale):`<div class="help-two-models">${v.scales.map(scale=>`<div><p>${language==='de'?'Oberer Achsenwert':'Top axis value'}: ${scale}</p>${graph(scale)}</div>`).join('')}</div>`;
 }
 if(v.kind==='fraction-line')return `<svg viewBox="0 0 600 135" role="img" aria-label="${E(language==='de'?'Ein Ganzes in gleiche Teilstrecken teilen':'Divide one whole into equal intervals')}"><line x1="45" y1="65" x2="555" y2="65" stroke="#276953" stroke-width="3"/>${Array.from({length:v.n+1},(_,i)=>`<line x1="${45+510*i/v.n}" y1="55" x2="${45+510*i/v.n}" y2="75" stroke="#276953"/><text x="${45+510*i/v.n}" y="110" text-anchor="middle" font-size="20">${i===0?'0':i===v.n?'1':i+'/'+v.n}</text>`).join('')}${v.k===null?'':`<circle cx="${45+510*v.k/v.n}" cy="65" r="8" fill="#a25b21"/>`}</svg>`;
 if(v.kind==='tally')return `<div class="help-tokens">${Array.from({length:Math.floor(v.n/5)},()=>'<span class="help-token">||||<span class="tally-cross">╱</span></span>').join('')}${v.n%5?`<span class="help-token">${'|'.repeat(v.n%5)}</span>`:''}</div>`;
 if(v.kind==='place'||v.kind==='place-compare'){
  const rows=v.rows||[v.digits],cols=v.values||rows[0].map((_,i)=>10**(rows[0].length-i-1));
  return `<table class="help-place"><thead><tr>${cols.map((n,i)=>`<th class="${v.focus===i?'focused':''}">${n}</th>`).join('')}${v.active?`<th>${language==='de'?'Auswahl':'Candidates'}</th>`:''}</tr></thead><tbody>${rows.map((row,index)=>`<tr>${row.map((d,i)=>`<td class="${v.focus===i?'focused':''}">${d}</td>`).join('')}${v.active?`<td>${v.active.includes(index)?language==='de'?'noch möglich':'still possible':language==='de'?'ausgeschieden':'ruled out'}</td>`:''}</tr>`).join('')}</tbody></table>`;
 }
 if(v.kind==='sums')return `<div class="help-sum-list">${v.rows.map((row,i)=>`<div class="help-choice"><span>${language==='de'?'Zeile':'Row'} ${i+1}</span><div class="help-tokens">${row.map(n=>`<span class="help-token">${n}</span>`).join('<span>+</span>')}</div><p>${language==='de'?'Zusammen':'Total'}: <strong>${row.reduce((a,b)=>a+b,0)}</strong>${v.distinct&&v.rows.slice(0,i).some(r=>r.slice().sort((a,b)=>a-b).join()===row.slice().sort((a,b)=>a-b).join())?` · ${language==='de'?'diese Zerlegung wurde wiederholt':'this decomposition repeats'}`:''}</p></div>`).join('')}</div>`;
 if(v.kind==='groups'){
  const cell=Math.min(30,530/Math.max(1,v.c)),height=v.r*cell+25;
  return `<svg viewBox="0 0 600 ${height}" role="img" aria-label="${E(v.r+' × '+v.c)}">${Array.from({length:v.r},(_,r)=>`<rect x="25" y="${10+r*cell}" width="${v.c*cell+10}" height="${cell}" rx="4" fill="${v.focus===r?'#f8e9bb':'#eef3e8'}" stroke="#829d89"/>${Array.from({length:v.c},(_,c)=>`<circle cx="${30+(c+.5)*cell}" cy="${10+(r+.5)*cell}" r="${Math.min(8,cell*.25)}" fill="#276953"/>`).join('')}`).join('')}</svg>`;
 }
 if(v.kind==='fractions')return `<svg viewBox="0 0 600 ${v.rows.length*75+15}" role="img" aria-label="${E(language==='de'?'Gleich große Ganze mit gleich großen Teilen':'Equal wholes divided into equal parts')}">${v.rows.map((r,j)=>`${Array.from({length:r.n},(_,i)=>`<rect x="${20+560*i/r.n}" y="${10+j*75}" width="${560/r.n}" height="48" fill="${i<r.k?'#84ad78':'#fffefa'}" stroke="#276953"/>`).join('')}${v.counts?`<text x="300" y="${76+j*75}" text-anchor="middle" font-size="20">${r.k} ${language==='de'?'gefärbt von':'colored out of'} ${r.n}</text>`:''}`).join('')}</svg>`;
 if(v.kind==='rectangle'){
  const cell=Math.min(420/v.w,130/v.h),x=70,y=25,w=v.w*cell,h=v.h*cell,fill=v.focus==='inside'||v.focus==='row';
  return `${v.schematic?`<p class="muted">${language==='de'?'Schema zum Unterscheiden, keine Maße der Ausgangsaufgabe':'Schematic distinction, not the original task’s measurements'}</p>`:''}<svg viewBox="0 0 600 220" role="img" aria-label="${E(language==='de'?'Inneres und Rand des Rechtecks':'Inside and edge of a rectangle')}">${fill?Array.from({length:v.h},(_,r)=>Array.from({length:v.w},(_,c)=>`<rect x="${x+c*cell}" y="${y+r*cell}" width="${cell}" height="${cell}" fill="${v.focus==='row'&&r===0?'#f0cd76':'#dcebd4'}" stroke="#829d89"/>`).join('')).join(''):''}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#276953" stroke-width="${v.focus==='edge'?6:2}"/>${v.focus==='first-edge'?`<line x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#a25b21" stroke-width="6"/>`:''}${!v.schematic?`<text x="${x+w/2}" y="${y+h+30}" text-anchor="middle" font-size="22">${v.w}${fill?'':' cm'}</text><text x="${x+w+35}" y="${y+h/2}" text-anchor="middle" font-size="22">${v.h}${fill?'':' cm'}</text>`:''}</svg>`;
 }
 if(v.kind==='clock'){
  const angle=(degree,length)=>({x:150+length*Math.sin(degree*Math.PI/180),y:115-length*Math.cos(degree*Math.PI/180)}),minute=angle(v.m*6,72),hour=angle((v.h%12)*30+v.m*.5,47);
  return `<svg viewBox="0 0 300 235" role="img" aria-label="${E(language==='de'?'Minutenzeiger und Stundenzeiger':'Minute and hour hands')}"><circle cx="150" cy="115" r="96" fill="#fffefa" stroke="#829d89"/>${Array.from({length:12},(_,i)=>{const p=angle((i+1)*30,81);return`<text x="${p.x}" y="${p.y+6}" text-anchor="middle" font-size="18">${i+1}</text>`}).join('')}${v.showMinute===false?'':`<line x1="150" y1="115" x2="${minute.x}" y2="${minute.y}" stroke="${v.focus==='minute'?'#a25b21':'#829d89'}" stroke-width="5"/>`}${v.showHour===false?'':`<line x1="150" y1="115" x2="${hour.x}" y2="${hour.y}" stroke="${v.focus==='hour'?'#a25b21':'#829d89'}" stroke-width="7"/>`}<circle cx="150" cy="115" r="5" fill="#276953"/></svg>`;
 }
 if(v.kind==='round'){
  const x=n=>45+510*(n-v.lo)/(v.hi-v.lo);
  return `<svg viewBox="0 0 600 140" role="img" aria-label="${E(language==='de'?'Nachbarn und Mitte':'Neighbors and midpoint')}"><line x1="45" y1="85" x2="555" y2="85" stroke="#829d89" stroke-width="3"/>${[v.lo,v.hi,...(v.mid===null?[]:[v.mid])].map(n=>`<line x1="${x(n)}" y1="76" x2="${x(n)}" y2="95" stroke="#276953"/><text x="${x(n)}" y="124" text-anchor="middle" font-size="20">${n}</text>`).join('')}${v.hideN?'':`<circle cx="${x(v.n)}" cy="85" r="6" fill="#a25b21"/><text x="${x(v.n)}" y="52" text-anchor="middle" font-size="22">${v.n}</text>`}</svg>`;
 }
 if(v.kind==='scale'){
  const span=v.hi-v.lo,x=n=>50+500*(n-v.lo)/span;
  return `<svg viewBox="0 0 600 140" role="img" aria-label="${E(language==='de'?'Ausschnitt einer gleichmäßigen Skala':'A section of an evenly spaced scale')}"><line x1="50" y1="70" x2="550" y2="70" stroke="#276953" stroke-width="3"/>${Array.from({length:Math.round(span/v.gap)+1},(_,i)=>{const n=v.lo+i*v.gap;return`<line x1="${x(n)}" y1="60" x2="${x(n)}" y2="80" stroke="#276953"/><text x="${x(n)}" y="115" text-anchor="middle" font-size="22">${n}</text>`}).join('')}${v.at!==null?`<path d="M${x(v.at)-8},35 L${x(v.at)},53 L${x(v.at)+8},35" fill="#a25b21"/>`:''}</svg>`;
 }
 if(v.kind==='pairs'&&v.n===0)return `<div class="help-tokens"><span class="help-token">${v.tens??0} ${language==='de'?'Zehner':'tens'}</span><span class="help-token focused">0 ${language==='de'?'Einer':'ones'}</span></div><p>${language==='de'?'Jeder volle Zehner besteht aus fünf vollständigen Paaren. Es gibt keine zusätzlichen Einer und damit keinen ungepaarten Rest.':'Each full ten makes five complete pairs. There are no extra ones and no unpaired remainder.'}</p>`;
 if(v.kind==='pairs')return `<p class="muted">${v.n} ${language==='de'?'Einer, paarweise geordnet':'ones, arranged in pairs'}</p><div class="help-tokens">${Array.from({length:Math.floor(v.n/2)},()=>'<span class="help-token">● ●</span>').join('')}${v.n%2?'<span class="help-token focused">●</span>':''}</div>`;
 if(v.kind==='time-line'){
  const points=[v.start];v.hops.forEach(h=>points.push(points.at(-1)+h));const span=Math.max(1,v.end-v.start),x=n=>40+520*(n-v.start)/span,fmt=n=>`${Math.floor(n/60)%12||12}:${String(n%60).padStart(2,'0')}`;
  return `<svg viewBox="0 0 600 160" role="img" aria-label="${E(language==='de'?'Zeitstrahl in Minuten':'Timeline in minutes')}"><line x1="40" y1="110" x2="560" y2="110" stroke="#829d89" stroke-width="2"/>${points.map((n,i)=>`<circle cx="${x(n)}" cy="110" r="5" fill="#276953"/><text x="${x(n)}" y="145" text-anchor="middle" font-size="22">${fmt(n)}</text>${i?`<path d="M${x(points[i-1])},103 Q${(x(points[i-1])+x(n))/2},${20-i*5} ${x(n)},103" fill="none" stroke="#276953" stroke-width="3"/><text x="${(x(points[i-1])+x(n))/2}" y="${35-i*5}" text-anchor="middle" font-size="20">+${v.hops[i-1]} min</text>`:''}`).join('')}</svg>`;
 }
 if(v.kind==='tokens')return `<div class="help-tokens">${v.items.map((x,i)=>`<span class="help-token ${v.focus===i?'focused':''}">${E(tr(x))}</span>`).join('<span aria-hidden="true"> · </span>')}</div>`;
 if(v.kind==='parts')return `<div class="help-tokens"><span class="help-token">${E(v.whole)}</span><span>${language==='de'?'vorbereitet als':'prepared as'}</span>${v.parts.map((x,i)=>`<span class="help-token">${i&&v.compensation?'− ':''}${E(x)}</span>`).join('')}</div>`;
 if(v.kind==='bar'){const total=v.whole,parts=v.known.concat([typeof v.unknown==='number'?v.unknown:total-v.known.reduce((a,b)=>a+b,0)]);let x=20;return `<svg viewBox="0 0 600 150" role="img" aria-label="${E(language==='de'?'Ganzes und Teile':'Whole and parts')}"><rect x="20" y="10" width="560" height="40" rx="5" fill="#e4eedb" stroke="#276953"/><text x="300" y="38" text-anchor="middle" font-size="24">${total}</text>${parts.map((n,i)=>{const w=560*n/total,s=`<rect x="${x}" y="70" width="${w}" height="50" fill="${i===parts.length-1?'#f8e9bb':'#e4eedb'}" stroke="#276953"/><text x="${x+w/2}" y="103" text-anchor="middle" font-size="22">${i===parts.length-1?E(v.unknown):n}</text>`;x+=w;return s}).join('')}</svg>`;}
 if(v.kind==='line'){
  const points=[v.start];v.hops.forEach(h=>points.push(points.at(-1)+h));const all=points.concat(v.target),lo=v.range?v.range[0]:Math.min(...all),hi=v.range?v.range[1]:Math.max(...all),span=Math.max(1,hi-lo),x=n=>35+530*(n-lo)/span;
  return `<svg viewBox="0 0 600 165" role="img" aria-label="${E(language==='de'?'Zahlenstrahl mit einzelnen Schritten':'Number line with individual steps')}"><line x1="25" y1="110" x2="575" y2="110" stroke="#829d89" stroke-width="2"/>${points.map((n,i)=>`<circle cx="${x(n)}" cy="110" r="5" fill="#276953"/><text x="${x(n)}" y="143" text-anchor="middle" font-size="22">${n}</text>${i?`<path d="M${x(points[i-1])},103 Q${(x(points[i-1])+x(n))/2},${20-i*5} ${x(n)},103" fill="none" stroke="#276953" stroke-width="3"/><text x="${(x(points[i-1])+x(n))/2}" y="${35-i*5}" text-anchor="middle" font-size="20">${v.hops[i-1]>=0?'+':''}${v.hops[i-1]}</text>`:''}`).join('')}</svg>`;
 }
 throw Error('Unknown help visual '+v.kind);
}
