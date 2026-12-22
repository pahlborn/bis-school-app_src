// R2 Part B, scoped to GEO-NET and CODE-CONCURRENT. Forward unhandled routes to the shared renderer.
export function createR2BAdapters(){
 const NET='G3-GEO-NET',CODE='G3-CODE-CONCURRENT',clone=x=>JSON.parse(JSON.stringify(x));
 const frozen=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(frozen);Object.freeze(x);}return x;};
 const add=a=>a.reduce((s,n)=>s+n,0),integer=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 const result=(status,code,de,en,extra={})=>({status,code:'r2b-'+code,message:{de,en},evidence:'bounded-synthetic-model-only',...extra});
 function candidates(seed,which){
  const sides=seed.widths,rectangles=sides.map(width=>({width,length:seed.length}));
  const tri=(strip,end)=>({strip,end,sides:[...sides]});
  const good={rectangles:clone(rectangles),triangles:[tri(0,'top'),tri(1,'bottom')]};
  const sameEnd={rectangles:clone(rectangles),triangles:[tri(0,'top'),tri(1,'top')]};
  const gap={rectangles:clone(rectangles),triangles:[tri(0,'top'),tri(1,'bottom')]};gap.rectangles[2].width=sides[1];
  const choices=[sameEnd,gap];choices.splice(which,0,good);return choices;
 }
 function netProof(task,choice){
  const c=typeof choice==='number'?task.seed.candidates[choice]:choice,s=task.seed,widths=s.widths,sort=a=>[...a].sort((a,b)=>a-b),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  if(!c||!Array.isArray(c.rectangles)||!Array.isArray(c.triangles))return {valid:false,reasons:['selection'],capPlanes:[]};
  const [a,b,d]=widths,projection=(a*a+d*d-b*b)/(2*a),height2=d*d-projection*projection;
  const triangle=widths.length===3&&a>0&&b>0&&d>0&&a+b>d&&a+d>b&&b+d>a&&height2>0;
  const rectangles=c.rectangles.length===3&&c.rectangles.every(r=>r.length===s.length)&&same(c.rectangles.map(r=>r.width),widths);
  const attachments=c.triangles.length===2&&c.triangles.every(t=>integer(t.strip,0,2)&&['top','bottom'].includes(t.end)&&same(sort(t.sides),sort(widths))&&t.sides.includes(c.rectangles[t.strip]?.width));
  const capPlanes=attachments?c.triangles.map(t=>t.end==='top'?0:s.length):[],opposite=capPlanes.length===2&&new Set(capPlanes).size===2;
  const reasons=[];if(!triangle)reasons.push('triangle');if(!rectangles)reasons.push('side-edges');if(!attachments)reasons.push('attachments');if(attachments&&!opposite)reasons.push('same-end');
  return {valid:triangle&&rectangles&&attachments&&opposite,reasons,triangle:{sides:[...widths],thirdVertex:[projection,Math.sqrt(Math.max(0,height2))]},sidePerimeterRequired:add(widths),sidePerimeterShown:add(c.rectangles.map(r=>r.width)),capPlanes,scope:'Restricted strip nets: three ordered consecutive lateral rectangles with matching triangle edges and one congruent triangular cap on each end plane. Not a general polygon-folding solver.'};
 }
 function codeTrace(programs,mode){
  const a=programs.A,b=programs.B,total=mode==='together'?Math.max(a.length,b.length):a.length+b.length,rows=[[0,0]];
  for(let beat=1;beat<=total;beat++)rows.push(mode==='together'?[add(a.slice(0,beat)),add(b.slice(0,beat))]:[add(a.slice(0,Math.min(beat,a.length))),add(b.slice(0,Math.max(0,beat-a.length)))]);
  return {mode,total,rows};
 }
 function demoPrograms(task,state){
  const n=task.seed.cardsPerStrip,own=state?.programs||{A:[],B:[]},answer={};
  for(const [lane,start]of [['A',2],['B',3]]){
   const avoid=new Set([add(own[lane]),lane==='A'?3:6,lane==='A'?4:6]);let found;
   for(let code=0;code<4**n;code++){let x=code;const row=[];for(let i=0;i<n;i++){row.push((x+start)%4);x=Math.floor(x/4);}if(!avoid.has(add(row))&&new Set(row).size>1&&add(row)>0){found=row;break;}}
   answer[lane]=found||Array(n).fill(start);
  }return answer;
 }
 const checkedPredictionMiss=checked=>checked?.code==='r2b-prediction-A'||checked?.code==='r2b-prediction-B';
 function wrapModel(base){
  function generate(id,v=0){
   const original=base.generate(id,v);if(id!==NET&&id!==CODE)return original;
   const t=clone(original);
   if(id===NET)t.seed.candidates=candidates(t.seed,v%2?2:1);
   else{t.seed.cardsPerStrip=3+v%2;t.routes=['code-build',...t.routes];t.defaultRoute='code-build';}
   return frozen(t);
  }
  function initial(t,r){
   if(t.typeId===NET&&r==='net')return {choice:null,note:'',error:null};
   if(t.typeId===CODE&&r==='code-build')return {programs:{A:[],B:[]},activeLane:'A',slot:null,stage:'build',run:null,completed:{together:null,serial:null},oldPrograms:null,changed:null,prediction:{A:'',B:''},predictionRequired:false,predictionLocked:false,revisionRun:null,attempts:[],error:null};
   return base.initial(t,r);
  }
  function reduce(t,r,old,action){
   if(t.typeId!==NET&&t.typeId!==CODE||t.typeId===NET&&r!=='net'||t.typeId===CODE&&r!=='code-build')return base.reduce(t,r,old,action);
   const s=clone(old),a=action||{},fail=code=>({...s,error:code});s.error=null;
   if(a.type==='reset')return initial(t,r);
   if(t.typeId===NET){if(a.type==='net-choice'&&integer(a.index,0,t.seed.candidates.length-1)){s.choice=a.index;return s;}if(a.type==='note'&&typeof a.value==='string'){s.note=a.value;return s;}return fail('net-invalid');}
   const full=()=>['A','B'].every(k=>s.programs[k].length===t.seed.cardsPerStrip);
   if(a.type==='code-retry'){
    // Archive a completed mismatch before changing the current strips. The
    // original side-by-side runs stay intact, even across multiple attempts.
    if(!s.run?.done||!s.revisionRun?.done||!s.predictionLocked||!checkedPredictionMiss(evaluate(t,r,s)))return old;
    s.attempts.push({programs:clone(s.programs),changed:s.changed,prediction:s.prediction,actual:s.revisionRun.rows.at(-1),mode:s.revisionRun.mode});
    return {...s,stage:'change-again',slot:null,changed:null,oldPrograms:null,run:null,revisionRun:null,
     prediction:{A:'',B:''},predictionRequired:true,predictionLocked:false};
   }
   const changing=s.stage==='compare'||s.stage==='change-again';
   if(a.type==='code-select'){
    if(s.stage!=='build'&&!changing)return fail('prediction-first');if(!['A','B'].includes(a.lane)||!integer(a.index,0,t.seed.cardsPerStrip-1))return fail('card-invalid');
    s.activeLane=a.lane;s.slot=a.index;return s;
   }
   if(a.type==='code-card'){
    if(s.stage!=='build'&&!changing)return fail('prediction-first');if(!integer(a.steps,0,3))return fail('card-invalid');
    const lane=s.activeLane,row=s.programs[lane],i=s.slot===null?row.length:s.slot;if(i>row.length||i>=t.seed.cardsPerStrip)return fail('cards-full');
    if(changing){
     if(i>=row.length||row[i]===a.steps)return fail('change-one');s.oldPrograms=clone(s.programs);s.changed={lane,index:i,before:row[i],after:a.steps};row[i]=a.steps;s.stage='predict';s.predictionRequired=true;s.run=null;s.slot=null;return s;
    }
    if(i===row.length)row.push(a.steps);else row[i]=a.steps;s.slot=null;s.run=null;s.completed={together:null,serial:null};return s;
   }
   if(a.type==='code-remove'){
    if(s.stage!=='build'||!['A','B'].includes(a.lane)||!integer(a.index,0,s.programs[a.lane].length-1))return fail('card-invalid');s.programs[a.lane].splice(a.index,1);s.slot=null;s.run=null;s.completed={together:null,serial:null};return s;
   }
   if(a.type==='code-prediction'){
    if(s.stage!=='predict'||s.predictionLocked||!['A','B'].includes(a.lane)||typeof a.value!=='string')return fail('prediction-first');s.prediction[a.lane]=a.value.slice(0,30);return s;
   }
   if(a.type==='code-lock'){
    if(s.stage!=='predict')return fail('prediction-first');if(!['A','B'].every(k=>/^\d+$/.test(s.prediction[k])&&integer(Number(s.prediction[k]),0,t.seed.cardsPerStrip*3)))return fail('prediction-number');s.predictionLocked=true;s.stage='test';return s;
   }
   if(a.type==='code-start'){
    // A completed prediction remains on screen until the child decides what to do next.
    if(s.revisionRun?.done)return old;
    if(s.stage==='change-again')return fail('change-one');
    if(!['together','serial'].includes(a.mode))return fail('card-invalid');if(!full())return fail('cards-needed');if(s.predictionRequired&&!s.predictionLocked)return fail('prediction-first');
    s.run={mode:a.mode,beat:0,rows:[[0,0]],done:false,revision:s.predictionRequired};return s;
   }
   if(a.type==='code-next'){
    if(!s.run||s.run.done)return fail('run-needed');const trace=codeTrace(s.programs,s.run.mode);s.run.beat++;s.run.rows.push(trace.rows[s.run.beat]);s.run.done=s.run.beat===trace.total;
    if(s.run.done){if(s.predictionRequired)s.revisionRun=clone(s.run);else{s.completed[s.run.mode]=clone(s.run);if(s.completed.together&&s.completed.serial)s.stage='compare';}}return s;
   }
   return fail('card-invalid');
  }
  function evaluate(t,r,s){
   if(t.typeId===NET&&r==='net'){
    if(s.error)return result('revise','net-invalid','Wähle eines der angezeigten Netze.','Choose one of the nets shown.');
    if(s.choice===null)return result('incomplete','net-empty','Wähle zuerst ein Netz.','Choose a net first.');
    const proof=netProof(t,s.choice);if(proof.valid)return result('match','net-match','Dieses Netz passt zum gezeigten Körper.','This net matches the solid shown.',{netProof:proof});
    return proof.reasons.includes('same-end')?result('revise','net-end','Beide Dreiecke landen am selben Ende. Schau auf das andere Ende.','Both triangles land at the same end. Look at the other end.',{netProof:proof}):result('revise','net-edge','Ein Rechteckrand passt nicht zur Dreiecksseite. Vergleiche die Längen.','A rectangle edge does not match the triangle side. Compare the lengths.',{netProof:proof});
   }
   if(t.typeId===CODE&&r==='code-build'){
    if(s.error)return result('revise',s.error,...({
     'cards-needed':['Ergänze die Karten auf beiden Streifen.','Add the cards on both strips.'],'cards-full':['Dieser Streifen ist voll. Wähle eine Karte zum Ändern.','This strip is full. Choose a card to change.'],'change-one':['Wähle für diese Karte einen anderen Befehl.','Choose a different command for this card.'],'prediction-number':['Trage für A und B eine ganze Zahl ein.','Enter a whole number for A and B.'],'prediction-first':['Schreibe zuerst deine Vorhersage zur geänderten Karte auf.','Write your prediction about the changed card first.'],'run-needed':['Starte zuerst einen Lauf.','Start a run first.'],'card-invalid':['Wähle einen Platz und eine der angezeigten Karten.','Choose a place and one of the cards shown.']}[s.error]||['Prüfe deine Eingabe.','Check your entry.']));
    if(!['A','B'].every(k=>s.programs[k].length===t.seed.cardsPerStrip))return result('incomplete','cards-needed','Ergänze die Karten auf beiden Streifen.','Add the cards on both strips.');
    if(!s.completed.together||!s.completed.serial)return result('incomplete','compare-needed','Lass beide zusammen laufen. Lass danach erst A und dann B laufen.','Run both together. Then run all of A before all of B.');
    if(!s.changed)return result('incomplete','change-needed','Ändere jetzt genau eine Karte.','Now change exactly one card.');
    if(!s.predictionLocked)return result('incomplete','prediction-first','Schreibe zuerst deine Vorhersage zur geänderten Karte auf.','Write your prediction about the changed card first.');
    if(!s.revisionRun?.done)return result('incomplete','run-needed','Lass die geänderten Streifen nach deiner Vorhersage ablaufen.','Run the changed strips after saving your prediction.');
    for(const [i,lane]of ['A','B'].entries())if(Number(s.prediction[lane])!==s.revisionRun.rows.at(-1)[i])return result('revise','prediction-'+lane,`Deine Vorhersage für ${lane} passt noch nicht. Vergleiche beide Zahlen. Probiere es mit einer anderen Karte.`,`Your prediction for ${lane} did not match. Compare the two numbers. Try changing a card.`);
    return result('match','prediction-match','Deine Vorhersage passt zu diesem Lauf.','Your prediction matches this run.');
   }
   return base.evaluate(t,r,s);
  }
  function parallel(t,r,state){
   if(t.typeId===NET){const other=clone(t);other.id=t.typeId+':other:'+t.variant;other.variant=10+t.variant;other.seed.length+=2;other.seed.widths=other.seed.widths.map(n=>n*2);other.seed.candidates=candidates(other.seed,0);other.otherExample=true;return frozen(other);}
   if(t.typeId===CODE){const other=clone(t);other.id=t.typeId+':other:'+t.variant;other.variant=10+t.variant;other.seed.rates=[3,1];other.seed.beats=t.seed.beats===3?4:3;other.seed.demoPrograms=demoPrograms(t,state);other.otherExample=true;return frozen(other);}
   return base.parallel?base.parallel(t):base.generate(t.typeId,t.variant===0?1:0);
  }
  function solution(t){if(t.typeId===NET)return {kind:'net-choice',choices:t.seed.candidates.map((c,i)=>({index:i,...netProof(t,c)}))};return base.solution(t);}
  return {...base,generate,initial,reduce,evaluate,parallel,solution,netProof,codeTrace};
 }
 function wrapRenderer(old,M,H,C){
  const de=H.language==='de',e=H.esc,txt=(a,b)=>de?a:b,btn=(r,a,label,attrs='',disabled=false)=>H.button(r,a,label,attrs,disabled);
  const input=(r,type,value,label,extra={})=>`<label class="bq-field"><span>${e(label)}</span><input class="bq-input" data-route="${r}" data-input="${type}" data-extra="${e(JSON.stringify(extra))}" value="${e(value)}" inputmode="numeric" autocomplete="off"></label>`;
  const check=r=>`<button class="bq-button bq-button--primary" data-action="check" data-route="${r}">${e(txt(r==='net'?'Meine Wahl prüfen':'Meine Vorhersage prüfen',r==='net'?'Check my choice':'Check my prediction'))}</button><div id="feedback-${r}" role="status" aria-live="polite"></div>`;
  function legacyPrompt(t){const[a,b]=t.seed.rates,n=t.seed.beats;return txt(`A geht je Takt ${a} ${a===1?'Feld':'Felder'}, B geht ${b} ${b===1?'Feld':'Felder'}. Beide starten bei 0. Sage ihre Positionen nach jedem von ${n} Takten voraus. Vergleiche mit erst A, dann B.`,`A moves ${a} ${a===1?'space':'spaces'} per beat and B moves ${b} ${b===1?'space':'spaces'}. Both start at 0. Predict their positions after each of ${n} beats. Compare with all of A before all of B.`);}
  function prompt(t,r){if(t.typeId===NET)return t.otherExample?txt('Dieses Netz passt zu dem Prisma mit den neuen Maßen.','This net fits the prism with the new measurements.'):txt('Welches Netz passt zu diesem Körper? Wähle ein Netz und prüfe deine Wahl.','Which net matches this solid? Choose a net, then check your choice.');if(t.typeId===CODE)return r==='code-build'?txt(`Lege für A und B je ${t.seed.cardsPerStrip} Karten. Starte beide zusammen. Lass danach erst A und dann B laufen. Ändere eine Karte und sage vor dem Start voraus, was nun passiert.`,`Make a strip of ${t.seed.cardsPerStrip} cards for A and another for B. Run them together. Then run all of A before all of B. Change one card and predict what will happen before you run them again.`):legacyPrompt(t);return old.prompt?.(t);}
  function netSvg(t,c){
   const s=t.seed,L=s.length,a=s.widths[0],b=s.widths[1],d=s.widths[2],vertices=[[0,0],[a,0],[(a*a+d*d-b*b)/(2*a),Math.sqrt(d*d-((a*a+d*d-b*b)/(2*a))**2)]],prefix=[0];for(const rect of c.rectangles)prefix.push(prefix.at(-1)+rect.width);
   const triangles=c.triangles.map((tr,i)=>{const j=tr.strip,A=vertices[j],B=vertices[(j+1)%3],P=vertices[(j+2)%3],u=[(B[0]-A[0])/s.widths[j],(B[1]-A[1])/s.widths[j]],q=(P[0]-A[0])*u[0]+(P[1]-A[1])*u[1],h=Math.abs((P[0]-A[0])*u[1]-(P[1]-A[1])*u[0]),y=tr.end==='top'?0:L;return [[prefix[j],y],[prefix[j]+c.rectangles[j].width,y],[prefix[j]+q,y+(tr.end==='top'?-h:h)]];});
   const top=Math.max(...s.widths),height=L+2*top+2,width=prefix.at(-1)+2,Y=y=>y+top+1;
   const polygon=(points,label)=>`<polygon points="${points.map(([x,y])=>[x+1,Y(y)].join(',')).join(' ')}" fill="#fff4d4" stroke="currentColor" stroke-width=".06"/><text x="${1+add(points.map(p=>p[0]))/points.length}" y="${Y(add(points.map(p=>p[1]))/points.length)+.18}" text-anchor="middle" font-size="${t.otherExample?1.65:.95}" font-weight="700" fill="currentColor">${label}</text>`;
   return `<svg class="r2b-net-picture" viewBox="0 0 ${width} ${height}" role="img" aria-label="${e(txt('Netz mit fünf beschrifteten Flächen','Net with five labeled faces'))}">${c.rectangles.map((r,i)=>polygon([[prefix[i],0],[prefix[i+1],0],[prefix[i+1],L],[prefix[i],L]],'ABC'[i])).join('')}${triangles.map((ps,i)=>polygon(ps,'DE'[i])).join('')}</svg>`;
  }
  function netLegend(t,c){return `<span class="r2b-net-legend">${c.rectangles.map((r,i)=>`${'ABC'[i]}: ${r.width} × ${r.length}`).join(' · ')}<br>${txt('D und E: Dreiecksseiten','D and E: triangle sides')} ${t.seed.widths.join(', ')}</span>`;}
  function given(t,r){if(t.typeId===NET)return `<p>${e(txt('Dreiecksseiten','Triangle sides'))}: <strong>${t.seed.widths.join(', ')}</strong> · ${e(txt('Länge des Körpers','Length of the solid'))}: <strong>${t.seed.length}</strong></p><svg class="r2b-solid" viewBox="0 0 300 210" role="img" aria-label="${e(txt('Gerades Dreiecksprisma','Right triangular prism'))}"><path d="M35 165L105 165L105 65ZM105 165L205 120L205 20L105 65M35 165L135 120L205 120M105 65L205 20L135 120" fill="#fff4d4" stroke="currentColor" stroke-width="2"/><text x="70" y="193" text-anchor="middle">${t.seed.widths[0]}</text><text x="59" y="115" text-anchor="end">${t.seed.widths[2]}</text><text x="114" y="111">${t.seed.widths[1]}</text><text x="175" y="160">${t.seed.length}</text></svg>`;if(t.typeId===CODE&&r==='code-build')return `<p class="bq-muted">${e(txt('A und B starten bei 0. Jede Karte bewegt nur die eigene Figur.','A and B start at 0. Each card moves only its own figure.'))}</p>`;return old.given?.(t)||'';}
  function cardLabel(n){return n===0?txt('Warten','Wait'):`+${n} ${txt(n===1?'Feld':'Felder',n===1?'space':'spaces')}`;}
  function codeRun(s,t){
   if(!s.run)return '';const row=s.run.rows.at(-1),max=t.seed.cardsPerStrip*3,x=n=>32+n/max*390;
   return `<section class="r2b-run"><h4>${e(s.run.revision?txt('Lauf nach der Änderung','Run after the change'):txt('Lauf','Run'))}: ${e(s.run.mode==='together'?txt('Beide im gleichen Takt','Both on the same beat'):txt('Erst A, dann B','All of A, then all of B'))} · ${e(txt('Takt','Beat'))} ${s.run.beat}</h4><svg class="r2b-run-picture" viewBox="0 0 460 130" role="img" aria-label="A ${row[0]}, B ${row[1]}">${[0,1].map((i)=>`<path d="M32 ${35+i*55}H422" stroke="currentColor"/><text x="10" y="${41+i*55}">${i?'B':'A'}</text>${Array.from({length:max+1},(_,n)=>`<path d="M${x(n)} ${30+i*55}v10" stroke="currentColor"/>${n%3===0?`<text x="${x(n)}" y="${60+i*55}" font-size="12" text-anchor="middle">${n}</text>`:''}`).join('')}<circle cx="${x(row[i])}" cy="${35+i*55}" r="8" fill="${i?'#286b92':'#a46b00'}"/>`).join('')}</svg><p>${e(txt('Beobachteter Stand','Observed position'))}: A ${row[0]}, B ${row[1]}</p></section>`;
  }
  function route(t,r,s,checked){
   if(t.typeId===NET&&r==='net')return `<section class="ll2-way bq-stack" data-way="net"><h3>${e(txt('Netze vergleichen','Compare nets'))}</h3><div class="r2b-net-choices">${t.seed.candidates.map((c,i)=>`<button type="button" class="bq-button r2b-net-choice" data-action="model" data-route="net" data-net-choice="${i+1}" data-model="${e(JSON.stringify({type:'net-choice',index:i}))}" aria-pressed="${s.choice===i}"><strong>${e(txt('Netz','Net'))} ${i+1}</strong>${netSvg(t,c)}${netLegend(t,c)}</button>`).join('')}</div>${s.error?`<p role="status">${e(txt('Wähle eines der angezeigten Netze.','Choose one of the nets shown.'))}</p>`:''}${checked?.status==='match'?`<p class="r2b-net-proof">${e(txt('Die drei Rechtecke passen zu den Dreiecksseiten. Je ein Dreieck schließt ein Ende.','The three rectangles match the triangle sides. One triangle closes each end.'))}</p>`:''}${check(r)}</section>`;
   if(t.typeId===NET&&r==='paper')return `<section class="ll2-way bq-stack" data-way="paper"><h3>${e(txt('Mit Papier falten','Fold with paper'))}</h3><p>${e(paper(t))}</p><label class="bq-field">${e(txt('Meine Beobachtung','My observation'))}<textarea class="bq-input" data-route="paper" data-input="note" rows="3">${e(s.note||'')}</textarea></label><p class="bq-muted">${e(txt('Zeige den gefalteten Körper einer erwachsenen Person. Eine Notiz beweist die echte Tätigkeit nicht.','Show the folded solid to a grown-up. A note does not prove the real activity.'))}</p><button class="bq-button bq-button--primary" data-action="check" data-route="paper">${e(txt('Zur Besprechung festhalten','Keep for discussion'))}</button><div id="feedback-paper" role="status" aria-live="polite"></div></section>`;
   if(t.typeId===CODE&&r==='code-build'){
    const again=s.stage==='change-again',editable=again||['build','compare'].includes(s.stage),n=t.seed.cardsPerStrip;
    const strips=['A','B'].map(lane=>`<section class="r2b-strip"><h4>${e(txt('Streifen','Strip'))} ${lane}</h4><div class="r2b-card-slots">${Array.from({length:n},(_,i)=>`<div>${btn(r,{type:'code-select',lane,index:i},`${txt('Platz','Place')} ${i+1}: ${s.programs[lane][i]===undefined?'…':cardLabel(s.programs[lane][i])}`,`data-code-lane="${lane}" data-code-slot="${i}" aria-pressed="${s.activeLane===lane&&s.slot===i}"`,!editable||i>s.programs[lane].length)}${s.stage==='build'&&s.programs[lane][i]!==undefined?btn(r,{type:'code-remove',lane,index:i},txt('Diese Karte entfernen','Remove this card')):''}</div>`).join('')}</div></section>`).join('');
    const palette=editable?`<p>${e(txt('Wähle einen Platz. Wähle dann eine Karte.','Choose a place. Then choose a card.'))}</p><div class="r2b-card-bank">${[0,1,2,3].map(steps=>btn(r,{type:'code-card',steps},cardLabel(steps))).join('')}</div>`:'';
    const prediction=s.changed?`<section class="r2b-prediction"><h4>${e(txt('Meine Vorhersage nach der Änderung','My prediction after the change'))}</h4>${s.predictionLocked?'':`<p>${e(txt('Wo stehen A und B jetzt am Ende? Schreibe beide Zahlen auf.','Where will A and B finish now? Write both numbers.'))}</p>`}${['A','B'].map(lane=>s.predictionLocked?`<p>${lane}: ${e(s.prediction[lane])}</p>`:input(r,'code-prediction',s.prediction[lane],lane,{lane})).join('')}${s.predictionLocked?`<p>${e(txt('Vorhersage festgehalten. Deine Karten und Zahlen bleiben für diesen Lauf gleich.','Prediction saved. Your cards and numbers stay fixed for this run.'))}</p>`:btn(r,{type:'code-lock'},txt('Vorhersage festhalten','Save my prediction'))}</section>`:'';
    const comparison=s.completed.together&&s.completed.serial?`<section class="r2b-comparison"><h4>${e(s.attempts.length?txt('Vergleich mit den ersten Karten','Comparison with the original cards'):s.changed?txt('Vergleich vor der Änderung','Comparison before the change'):txt('Vergleiche, wann sich A und B bewegen.','Compare when A and B move.'))}</h4><p>${e(txt('Beide im gleichen Takt','Both on the same beat'))}: ${s.completed.together.beat} ${e(txt('Takte','beats'))}. ${e(txt('Erst A, dann B','All of A, then all of B'))}: ${s.completed.serial.beat} ${e(txt('Takte','beats'))}.</p><p>${e(txt('Diese beiden Läufe nutzen dieselben Karten. Ihre Endstände sind gleich. Der zeitliche Ablauf ist anders.','These two runs use the same cards. Their final positions match. The timing is different.'))}</p>${s.stage==='compare'?`<p>${e(txt('Ändere jetzt genau eine Karte.','Now change exactly one card.'))}</p>`:''}</section>`:'';
    const help=again?`<p role="status"><strong>${e(txt('Deine Karten bleiben liegen. Ändere jetzt genau eine Karte.','Your cards stay in place. Now change just one card.'))}</strong></p>`:'';
    const controls=again||s.revisionRun?.done?'':`<div class="r2b-card-bank">${btn(r,{type:'code-start',mode:'together'},txt('Beide im gleichen Takt','Both on the same beat'))}${btn(r,{type:'code-start',mode:'serial'},txt('Erst A, dann B','All of A, then all of B'))}${btn(r,{type:'code-next'},txt('Nächster Takt','Next beat'),'',!s.run||s.run.done)}</div>`;
    const retry=checkedPredictionMiss(checked)&&s.run?.done?btn(r,{type:'code-retry'},txt('Neue Vorhersage','New prediction'),'data-code-retry id="new-code-prediction"'):'';
    const history=s.attempts.map(({prediction,actual,changed},i)=>`<section class="r2b-attempt r2b-strip">
     <h4>${e(txt('Versuch','Attempt'))} ${i+1}</h4>
     <p>${changed.lane} · ${e(txt('Platz','Place'))} ${changed.index+1}: ${e(cardLabel(changed.before))} → ${e(cardLabel(changed.after))}</p>
     <p>${e(txt('Meine Vorhersage','My prediction'))}: A ${e(prediction.A)}, B ${e(prediction.B)}</p>
     <p>${e(txt('Am Ende des Laufs','At the end of the run'))}: A ${actual[0]}, B ${actual[1]}</p>
    </section>`).join('');
    const error=s.error?`<p class="r2b-error" role="status">${e(M.evaluate(t,r,s).message[de?'de':'en'])}</p>`:'';
    const startOver=btn(r,{type:'reset'},txt('Alle Karten und Versuche zurücksetzen','Reset all cards and attempts'));
    return `<section class="ll2-way bq-stack" data-way="code-build">
     <h3>${e(txt('Zwei Befehlsstreifen bauen','Build two instruction strips'))}</h3>
     ${help}<div class="r2b-strips">${strips}</div>${palette}${prediction}${controls}${codeRun(s,t)}
     ${error}${again?'':check(r)}${retry}${history}${comparison}<div>${startOver}</div>
    </section>`;
   }
   if(t.typeId===CODE)return `<p>${e(legacyPrompt(t))}</p>${old.route(t,r,s)}`;
   return old.route(t,r,s);
  }
  function hint(t,index,r,state){
   if(t.typeId===NET){const lines=[txt(`Die Dreiecksseiten sind ${t.seed.widths.join(', ')} lang. Welche Kanten der Rechtecke müssen dazu passen?`,`The triangle sides have lengths ${t.seed.widths.join(', ')}. Which edges of the rectangles need to match?`),txt('Klappe die Dreiecke in Gedanken hoch. Schließen sie beide Enden? Liegen beim Falten zwei Flächen übereinander?','Imagine folding up the triangles. Do they close both ends? Do any two faces land on top of each other?')];return `<p>${e(lines[index===1?1:0])}</p>`;}
   if(t.typeId===CODE){const[a,b]=t.seed.rates,lines=r==='code-build'?[txt(`A und B starten bei 0. Du planst je ${t.seed.cardsPerStrip} Karten. Was sagt die erste Karte auf jedem Streifen?`,`A and B start at 0. You plan ${t.seed.cardsPerStrip} cards on each strip. What does the first card on each strip say?`),txt('Beim gemeinsamen Takt führt jede Figur eine Karte aus. Beim zweiten Lauf wartet B, bis A fertig ist. Prüfe danach deine geänderte Karte zuerst im Kopf.','On a shared beat, each figure follows one card. In the other run, B waits until A finishes. Think through your changed card before you test it.')]:[txt(`A geht pro Takt ${a} ${a===1?'Feld':'Felder'}, B geht ${b} ${b===1?'Feld':'Felder'}. Beide starten bei 0. Zeichne erst ihren Stand nach einem Takt.`,`A moves ${a} ${a===1?'space':'spaces'} per beat and B moves ${b} ${b===1?'space':'spaces'}. Both start at 0. Show their positions after one beat first.`),txt('Ergänze den Stand nach jedem Takt. Beim Lauf nacheinander wartet B, bis A fertig ist.','Add the position after each beat. In the sequential run, B waits until A finishes.')];return `<p>${e(lines[index===1?1:0])}</p>`;}
   return old.hint(t,index,r,state);
  }
  function worked(t,r,state){
   if(t.typeId===NET){
    const index=t.seed.candidates.findIndex(c=>netProof(t,c).valid),c=t.seed.candidates[index];
    const answer=t.otherExample?'':`<p>${e(txt(`Netz ${index+1} passt.`,`Net ${index+1} fits.`))}</p>`;
    const why=txt('Die Rechtecke A, B und C passen zu den drei Dreiecksseiten. Die Dreiecke D und E schließen je ein Ende.','Rectangles A, B and C match the three sides of the triangle. Triangles D and E close one end each.');
    return `<div class="r2b-worked">${answer}${netSvg(t,c)}${netLegend(t,c)}<p>${e(why)}</p></div>`;
   }
   if(t.typeId===CODE&&r==='code-build'){
    if(!t.otherExample&&state?.predictionRequired&&!state.revisionRun?.done)
     return `<p>${e(txt('Halte deine Vorhersage fest und lass die geänderten Karten bis zum Ende laufen.','Save your prediction and run the changed cards to the end.'))}</p>`;
    const programs=t.seed.demoPrograms||state?.programs;if(!programs)return `<p>${e(txt('Baue zuerst deine beiden Streifen.','Build your two strips first.'))}</p>`;
    return `<div class="r2b-worked"><p>${e(t.otherExample?txt('Dieses Beispiel zeigt einen getrennten Versuch mit anderen Kartenwerten. Deine Karten bleiben unverändert.','This example shows a separate attempt with different card values. Your own cards stay as they are.'):txt('Deine ausgeführten Karten','Your executed cards'))}</p>${['A','B'].map(lane=>`<p>${lane}: ${programs[lane].map(cardLabel).map(e).join(' → ')}</p>`).join('')}${['together','serial'].map(mode=>{const trace=codeTrace(programs,mode);return `<h4>${e(mode==='together'?txt('Beide im gleichen Takt','Both on the same beat'):txt('Erst A, dann B','All of A, then all of B'))}</h4><table class="r2b-trace"><thead><tr><th>${e(txt('Takt','Beat'))}</th><th>A</th><th>B</th></tr></thead><tbody>${trace.rows.map((row,i)=>`<tr><td>${i}</td><td>${row[0]}</td><td>${row[1]}</td></tr>`).join('')}</tbody></table>`;}).join('')}<p>${e(txt('Die Endstände bleiben gleich. Vergleiche die Zwischenstände und die Taktzahl.','The final positions stay the same. Compare the intermediate positions and number of beats.'))}</p></div>`;
   }return old.worked(t,r,state);
  }
  const paper=(t,...args)=>t.typeId===NET?txt('1. Zeichne die fünf Flächen eines gewählten Netzes ab. 2. Beschrifte passende Kanten mit derselben Länge. 3. Vermute, welche Enden die Dreiecke schließen. 4. Schneide aus und falte an den Rechteckkanten. 5. Vergleiche deine Vermutung mit dem gefalteten Körper.','1. Copy the five faces of a chosen net. 2. Label matching edges with the same length. 3. Predict which ends the triangles will close. 4. Cut it out and fold along the rectangle edges. 5. Compare your prediction with the folded solid.'):old.paper?.(t,...args);
  return {...old,given,prompt,route,hint,worked,paper,hintCount:t=>t.typeId===NET||t.typeId===CODE?2:old.hintCount(t)};
 }
 const copy=(C,language)=>({...C,routes:{...C.routes,net:language==='de'?'Netze vergleichen':'Compare nets','code-build':language==='de'?'Zwei Befehlsstreifen bauen':'Build two instruction strips'}});
 return {wrapModel,wrapRenderer,copy,netProof,codeTrace};
}
export const R2B_STYLE=`
.ll2-way[data-way="code-build"] #feedback-code-build small,.ll2-way[data-way="net"] #feedback-net small{display:block}.r2b-net-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.r2b-net-choice{display:flex;flex-direction:column;justify-content:flex-start;gap:8px;min-width:0;width:100%;padding:10px;white-space:normal}.r2b-net-choice[aria-pressed=true]{outline:3px solid var(--bq-focus,#27638e);outline-offset:1px}.r2b-net-picture{display:block;width:100%;height:auto;max-height:300px;min-height:180px}.r2b-net-legend{display:block;font-size:.8rem;line-height:1.55;text-align:left;overflow-wrap:anywhere}.r2b-solid{display:block;width:min(100%,300px);height:auto;margin:auto}.r2b-strips{display:grid;grid-template-columns:1fr 1fr;gap:12px}.r2b-strip{min-width:0;padding:10px;border:1px solid var(--bq-line);border-radius:12px}.r2b-card-slots{display:grid;gap:8px}.r2b-card-slots>div{display:grid;gap:4px}.r2b-card-slots button{width:100%;min-height:44px;white-space:normal}.r2b-card-slots [aria-pressed=true]{outline:3px solid var(--bq-focus,#27638e)}.r2b-card-bank{display:flex;flex-wrap:wrap;gap:8px}.r2b-prediction,.r2b-comparison,.r2b-run{border:1px solid var(--bq-line);border-radius:12px;padding:12px;min-width:0}.r2b-run-picture{display:block;width:100%;height:auto}.r2b-trace{border-collapse:collapse;width:100%}.r2b-trace th,.r2b-trace td{padding:5px;border-bottom:1px solid var(--bq-line);text-align:left}.r2b-error{color:var(--bq-danger,#943d32)}.r2b-worked{min-width:0}.bqs-g3-links{padding:10px;border-top:1px solid var(--bq-line);display:grid;gap:8px}.bqs-g3-links button{white-space:normal;width:100%}@media(max-width:700px){.r2b-net-choices,.r2b-strips{grid-template-columns:1fr}.r2b-net-picture{max-height:260px;min-height:160px}}
`;
