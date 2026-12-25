// Pure, independently serializable family factory. No DOM, storage or hidden handlers.
export function createNumerikGeldModule(typesSubset){
 const types=new Map(typesSubset.map(t=>[t.id,t]));
 const copy=x=>JSON.parse(JSON.stringify(x));
 const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
 const sum=a=>a.reduce((x,y)=>x+y,0),weights=[100,10,1];
 // Ab 1000 vier Stellen (Tausender zuerst), sonst drei. weightsOf richtet sich nach der Länge der Stellenliste.
 const weightsOf=a=>[1000,100,10,1].slice(4-a.length),chartKeys=n=>n>=1000?['t','h','z','e']:['h','z','e'];
 const digits=n=>n>=1000?[Math.floor(n/1000),Math.floor(n/100)%10,Math.floor(n/10)%10,n%10]:[Math.floor(n/100),Math.floor(n/10)%10,n%10];
 const value=a=>sum(a.map((n,i)=>n*weightsOf(a)[i]));
 const num=x=>typeof x==='string'&&x.trim()===''?NaN:Number(String(x).replace(',','.'));
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const integer=(n,min=0,max=10000)=>Number.isSafeInteger(n)&&n>=min&&n<=max;
 const out=(status,code,evidence='model-and-entered-answer')=>({status,code:'nmg-'+code,evidence});
 const apply=(a,op,b)=>op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:op==='÷'&&b!==0?a/b:NaN;
 const jumpRoute=r=>['jumps','count-up','checkout','fill-up','by-place'].includes(r);
 function assertRoute(t,r){if(!t.routes.includes(r))throw new Error(`Route ${r} is not part of ${t.id}`);}
 function generate(typeId,variant=0){
  const t=types.get(typeId);if(!t)throw new Error(`Unknown Numerik/Geld type: ${typeId}`);
  if(!integer(variant,0,1000000))throw new Error('Variant must be a nonnegative integer');
  const v=variant%t.examples.length,e=t.examples[v];
  return freeze({id:`${typeId}:${variant}`,typeId,variant,goalId:typeId,family:'numerik-geld',solutionMode:t.solutionMode||'worked',modelKind:t.modelKind,seed:copy(e.seed),prompt:copy(e.prompt),paper:{de:e.prompt.de+' '+t.paper.de,en:e.prompt.en+' '+t.paper.en},routes:copy(t.routes),defaultRoute:t.routes[0],exampleIndex:v});
 }
 // „Zeig mir ein Beispiel“: eigenes Hilfebeispiel mit gleicher Stellenzahl, sonst das andere Aufgabenbeispiel.
 function parallel(task){
  const other=generate(task.typeId,task.variant===0?1:0),e=types.get(task.typeId).helpExamples?.[task.exampleIndex];
  if(!e)return other;const t=types.get(task.typeId);
  return freeze({...copy(other),id:task.typeId+':other:'+task.variant,variant:2+task.variant,exampleIndex:null,parallelOf:task.id,seed:copy(e.seed),prompt:copy(e.prompt),paper:{de:e.prompt.de+' '+t.paper.de,en:e.prompt.en+' '+t.paper.en}});
 }
 function jumpConfig(t,r){
  const s=t.seed,k=t.modelKind;
  if(k==='count')return {start:s.start,change:s.step*s.count,answer:s.start+s.step*s.count,axis:s.start>=1000?[Math.floor(s.start/1000)*1000,Math.ceil((s.start+s.step*(s.count+1))/s.step)*s.step]:[0,1100]};
  if(k==='pattern-ops')return {start:s.start,change:sum(Array.from({length:s.count},(_,i)=>s.ops[i%s.ops.length])),answer:0,axis:[0,80]};
  if(k==='place')return {start:0,change:s.number,answer:s.number,axis:[0,1100]};
  if(k==='arithmetic'){
   if(s.mode==='subtract')return r==='count-up'?{start:s.b,change:s.a-s.b,answer:s.a-s.b,axis:[0,Math.ceil(s.a/10)*10+20]}:{start:s.a,change:-s.b,answer:s.a-s.b,axis:[0,Math.ceil(s.a/10)*10+20]};
   if(s.mode==='bridge')return {start:s.a,change:s.b,answer:s.a+s.b,axis:[Math.floor(s.a/10)*10,Math.ceil((s.a+s.b)/10)*10]};
   if(s.mode==='strategy')return {start:s.a,change:s.b,answer:s.a+s.b,axis:[Math.floor(s.a/100)*100,Math.ceil((s.a+s.b)/100)*100]};
   return {start:s.a,change:s.b,answer:s.a+s.b,axis:[0,Math.ceil((s.a+s.b+100)/100)*100]};
  }
  if(k==='array')return {start:0,change:s.a*s.b,answer:s.a*s.b,axis:[0,100]};
  if(k==='distribution')return {start:0,change:s.total,answer:s.total/s.size,axis:[0,100]};
  if(k==='word')return {start:s.whole,change:-s.known,answer:s.whole-s.known,axis:[0,Math.ceil(s.whole/100)*100+100]};
  if(k==='money')return s.mode==='count'?{start:0,change:sum(s.given),answer:sum(s.given),axis:[0,100]}:{start:s.price,change:s.paid-s.price,answer:s.paid-s.price,axis:[0,Math.ceil(s.paid/10)*10+10]};
  throw new Error(`No jump tool for ${t.typeId}`);
 }
 function initial(t,r){
  assertRoute(t,r);const p=t.seed,k=t.modelKind,b={answer:'',notes:'',error:null,history:[],fields:{}};
  const fields=(keys)=>Object.fromEntries(keys.map(x=>[x,'']));
  if(r==='paper')return b;
  if(jumpRoute(r))return {...b,paths:Array.from({length:k==='money'&&p.mode==='change'?2:1},()=>[]),drafts:Array.from({length:k==='money'&&p.mode==='change'?2:1},()=>''),start:String(jumpConfig(t,r).start),fields:k==='pattern-ops'?{}:k==='array'?fields(['reverse']):{},...(p.mode==='bridge'?{frameHelp:t.exampleIndex===0}:{})};
  if(k==='place')return {...b,counts:[p.mode==='rename'||p.mode==='remove'?digits(p.number):digits(p.number).map(()=>0)],removed:digits(p.number).map(()=>0),exchanges:[],fields:fields([...chartKeys(p.number),...chartKeys(p.number).map(x=>x+'2')])};
  if(k==='digit-value')return {...b,counts:[p.digits.map(()=>0),p.digits.map(()=>0)],cardPlaces:['',''],fields:fields(['v0','v1'])};
  if(k==='order')return {...b,order:p.numbers.map((_,i)=>i),direction:'asc',orders:{},fields:fields(['nearest','between','d0','d1','p0','p1','p2'])};
  if(k==='digit-order')return {...b,order:p.digits.map((_,i)=>i),fields:fields(['d0','d1','d2','d3'])};
  if(k==='count'||k==='pattern-ops')return {...b,fields:fields(Array.from({length:p.count},(_,i)=>'v'+i))};
  if(k==='round')return {...b,bundles:p.units.flatMap(()=>[0,0]),trays:p.units.flatMap(()=>[[],[]]),fields:fields(p.units.flatMap((_,i)=>['lo','hi','mid','rounded','dl','dh'].map(x=>x+i)))};
  if(k==='parity')return {...b,paired:p.numbers.map(()=>0),merged:false,fields:fields(['parity','large','seq0','seq1'])};
  if(k==='related')return {...b,counts:[[0,0,0],[0,0,0]],fields:fields(['a0','a1','unit0','unit1'])};
  if(k==='arithmetic'||k==='word'||k==='multistep'){
   const a=k==='arithmetic'?p.a:k==='word'?p.whole:p.groups;
   return {...b,counts:[digits(k==='arithmetic'?p.a:0)],combined:false,exchanges:[],steps:[],chainStart:String(a),stepOp:'+',stepArg:'',stepResult:'',piles:[],removed:0,fields:fields(['missing','role','size'])};
  }
  if(k==='reorder')return {...b,order:p.numbers.map((_,i)=>i),fields:fields(['pair0','pair1'])};
  if(k==='column')return {...b,counts:[digits(p.a)],combined:false,removed:[0,0,0],exchanges:[],fields:fields(['c0','c1','c2','r0','r1','r2','x0','x1','x2'])};
  if(k==='facts'||k==='array'){
   const n=k==='facts'?4:2;return {...b,built:null,partViews:[],currentPart:null,fields:fields(['rows','cols',...Array.from({length:n},(_,i)=>['a','b','c','op'].map(s=>'e'+i+s)).flat()])};
  }
  if(k==='distribution')return {...b,piles:p.mode==='share'?Array(p.groups).fill(0):[],reserve:p.total,built:null,fields:fields(['rows','cols','size'])};
  if(k==='double')return {...b,forward:[p.start],backward:[p.start*4],fields:fields(['f1','f2','b1','b2'])};
  if(k==='product')return {...b,built:null,split:0,fields:fields(['rows','cols','split','p0','p1'])};
  if(k==='ratio')return {...b,converted:0,fields:fields(Array.from({length:p.count},(_,i)=>'v'+(i+1)))};
  if(k==='fraction-build')return {...b,parts:0,rows:1,shaded:[],fields:fields(['parts','rows','n','d'])};
  if(k==='fraction-compare')return {...b,selected:[0,0],parts:[0,0],fields:fields(['aN','aD','bN','bD','compare'])};
  if(k==='fraction-equiv')return {...b,refinement:1,selected:[0,0],parts:[0,0],fields:fields(['refine','compare','aPos','bPos'])};
  if(k==='fraction-count')return {...b,pieces:0,parts:0,fields:fields(['parts','n','d','whole','rest'])};
  if(k==='fraction-share')return {...b,parts:1,reserve:p.total,piles:Array(p.people).fill(0),fields:fields(['parts','whole','rest','d'])};
  if(k==='fraction-scale')return {...b,bTotal:0,fields:fields(['bTotal','aN','aD','bN','bD','factor'])};
  if(k==='money')return {...b,trays:[[],[]],counted:[],sorted:false,fields:fields(['fewest',...p.denoms.flatMap((_,i)=>['c0_'+i,'c1_'+i])])};
  if(k==='basket')return {...b,piles:p.prices.map(()=>0),reserve:p.budget,fields:fields(['total','enough','left'])};
  if(k==='pattern')return {...b,tiles:Array(p.pattern.length).fill(null),core:0,repeated:false,fields:fields(['core'])};
  if(k==='function')return {...b,fields:fields(['rule','out','in','forward','backward'])};
  if(k==='growth')return {...b,figures:Array(p.count).fill(0),fields:fields(Array.from({length:p.count},(_,i)=>'v'+i))};
  if(k==='predict')return {...b,blocks:0,offset:0,fields:fields(['blocks','offset','symbol'])};
  if(k==='relation')return {...b,left:p.a,right:p.b,records:[],fields:fields(['a0','b0','a1','b1','total'])};
  if(k==='unknown')return {...b,bar:0,fields:fields(['n','sum'])};
  if(k==='balance')return {...b,fields:fields(['n','left0','right0','left1','right1','equal'])};
  if(k==='variable')return {...b,fields:fields(['op','factor',...p.inputs.map((_,i)=>'out'+i)])};
  if(k==='context')return {...b,fields:fields(['unit','purpose'])};
  if(k==='estimate')return {...b,counts:[[0,0,0],[0,0,0]],fields:fields(['r0','r1','unit','kind'])};
  throw new Error(`No initial model for ${t.typeId}`);
 }
 function reduce(t,r,previous,a){
  assertRoute(t,r);const s=copy(previous),p=t.seed,k=t.modelKind;
  if(!a||typeof a.type!=='string')return {...s,error:'nmg-invalid'};
  const fail=(code='invalid')=>({...copy(previous),error:'nmg-'+code});
  const remember=()=>{const old=copy(previous);delete old.history;s.history=[...previous.history,old].slice(-80);s.error=null;};
  const idx=(x,len)=>integer(x,0,len-1);
  if(a.type==='reset')return initial(t,r);
  if(a.type==='undo'){if(s.history.length){const h=s.history.pop();return {...h,history:s.history,error:null,...('frameHelp' in s?{frameHelp:s.frameHelp}:{})};}return s;}
  if(a.type==='frame-help'&&'frameHelp' in s){s.frameHelp=!s.frameHelp;s.error=null;return s;}
  if(a.type==='answer'||a.type==='notes'){
   const text=String(a.value??'');if(text.length>(a.type==='notes'?1000:80))return fail('limit');
   if(a.type==='answer'&&text!==''&&!/^[+−-]?\d*(?:[.,]\d*)?$/.test(text))return fail();
   s[a.type]=text;s.error=null;return s;
  }
  if(r==='paper')return fail();
  if(a.type==='field'){
   if(!Object.hasOwn(s.fields,a.key))return fail();const v=String(a.value??'');
   const options=['odd','even','<','>','=','yes','no','approximate','exact','pencils','packages','days','sharing','temperature','true','false','+','−','×','÷','change','combine','compare'];
   if(v!==''&&!/^[+-]?\d{1,6}(?:[.,]\d{0,2})?$/.test(v)&&!options.includes(v))return fail();
   s.fields[a.key]=v;s.error=null;return s;
  }
  if(jumpRoute(r)){
   const board=a.index??0;if(!idx(board,s.paths.length))return fail();
   if(a.type==='start'){
    const v=num(a.value);if(!(k==='arithmetic'&&['add','partition'].includes(p.mode)&&[p.a,p.b].includes(v)))return fail();
    if(s.paths.some(x=>x.length))return fail();s.start=String(v);s.error=null;return s;
   }
   if(a.type==='jump-draft'){const v=String(a.value??'');if(!/^[+−-]?\d{0,5}$/.test(v))return fail();s.drafts[board]=v;s.error=null;return s;}
   if(a.type==='jump'){
    const raw=s.drafts[board].replace('−','-'),n=Number(raw),conf=jumpConfig(t,r),next=num(s.start)+sum(s.paths[board])+n;
    if(!/^[+-]?\d+$/.test(raw)||!integer(n,-1000,1000)||n===0)return fail();
    if(!integer(next,conf.axis[0],conf.axis[1]))return fail();if(s.paths[board].length>=24)return fail('limit');
    remember();s.paths[board].push(n);s.drafts[board]='';return s;
   }
   return fail();
  }
  if(['piece','exchange','combine','take'].includes(a.type)&&s.counts){
   const board=a.board??0,i=a.index;if(!idx(board,s.counts.length))return fail();
   if(a.type==='combine'){
    if(s.combined||!['arithmetic','column'].includes(k)||k==='column'&&p.op==='sub')return fail();
    remember();const extra=digits(p.b);s.counts[0]=s.counts[0].map((n,j)=>n+extra[j]);s.combined=true;return s;
   }
   const c=s.counts[board];if(!idx(i,c.length))return fail();
   if(a.type==='exchange'){
    if(a.direction==='group'){if(i===0||c[i]<10)return fail('exchange');remember();c[i]-=10;c[i-1]++;}
    else if(a.direction==='split'){if(i===c.length-1||c[i]<1||c[i+1]+10>40)return fail('exchange');remember();c[i]--;c[i+1]+=10;}
    else return fail();
    if(s.exchanges)s.exchanges.push({index:i,direction:a.direction});return s;
   }
   if(a.type==='take'){
    if(!['column','place'].includes(k)||c[i]===0)return fail('subtract');
    if(k==='column'&&(p.op!=='sub'||s.removed[i]>=digits(p.b)[i]))return fail('subtract');
    if(k==='place'&&p.mode!=='remove')return fail();
    remember();c[i]--;s.removed[i]++;return s;
   }
   if(![-1,1].includes(a.delta)||c[i]+a.delta<0||c[i]+a.delta>40)return fail();
   if(k==='column'||k==='arithmetic'||k==='place'&&p.mode==='remove')return fail();
   remember();c[i]+=a.delta;return s;
  }
  if(a.type==='card-place'&&k==='digit-value'){
   if(!idx(a.index,2)||!idx(a.place,p.digits.length))return fail();remember();s.cardPlaces[a.index]=a.place;return s;
  }
  if(k==='order'&&a.type==='order-direction'){if(r!=='number-cards'||!['asc','desc'].includes(a.direction))return fail();remember();s.direction=a.direction;return s;}
  if(k==='order'&&a.type==='order-tap'){
   if(r!=='positions'||!['asc','desc'].includes(a.direction)||!idx(a.index,p.numbers.length))return fail();
   remember();const row=s.orders[a.direction]||[];s.orders[a.direction]=row.includes(a.index)?row.filter(i=>i!==a.index):[...row,a.index];return s;
  }
  if(k==='order'&&a.type==='record-order'){if(r!=='number-cards')return fail();remember();s.orders[s.direction]=copy(s.order);return s;}
  if(a.type==='move-card'&&s.order){
   if(!idx(a.index,s.order.length)||![-1,1].includes(a.direction)||!idx(a.index+a.direction,s.order.length))return fail();
   remember();[s.order[a.index],s.order[a.index+a.direction]]=[s.order[a.index+a.direction],s.order[a.index]];return s;
  }
  if(k==='round'){
   if(a.type==='bundle'){
    if(!idx(a.index,s.bundles.length)||![-1,1].includes(a.delta)||!integer(s.bundles[a.index]+a.delta,0,120))return fail();remember();s.bundles[a.index]+=a.delta;return s;
   }
   if(a.type==='coin'){
    if(!idx(a.board,s.trays.length)||!p.denoms?.includes(a.coin)||![-1,1].includes(a.delta))return fail();
    const tray=s.trays[a.board],i=tray.indexOf(a.coin);if(a.delta<0&&i<0||a.delta>0&&tray.length>=60)return fail();remember();a.delta>0?tray.push(a.coin):tray.splice(i,1);return s;
   }
  }
  if(k==='parity'){
   if(a.type==='pair-ten'){if(!idx(a.index,p.numbers.length)||s.paired[a.index]*2+10>p.numbers[a.index])return fail();remember();s.paired[a.index]+=5;return s;}
   if(a.type==='pair'){if(!idx(a.index,p.numbers.length)||s.paired[a.index]*2+2>p.numbers[a.index])return fail();remember();s.paired[a.index]++;return s;}
   if(a.type==='merge'){if(p.numbers.length!==2||s.merged||p.numbers.some((n,i)=>n-s.paired[i]*2!==1))return fail();remember();s.merged=true;return s;}
  }
  if(['arithmetic','word','multistep'].includes(k)&&a.type.startsWith('step-')){
   if(a.type==='step-op'){if(!['+','−','×','÷'].includes(a.value))return fail();s.stepOp=a.value;return s;}
   if(['step-arg','step-result'].includes(a.type)){if(!/^[+-]?\d{0,5}$/.test(String(a.value)))return fail();s[a.type==='step-arg'?'stepArg':'stepResult']=String(a.value);return s;}
   if(a.type==='step-append'){
    const b=num(s.stepArg),result=num(s.stepResult);if(!integer(b,-10000,10000)||!integer(result,-10000,10000)||s.stepOp==='÷'&&b===0)return fail();if(s.steps.length>=12)return fail('limit');
    remember();s.steps.push({op:s.stepOp,arg:b,result});s.stepArg='';s.stepResult='';return s;
   }
  }
  if(k==='facts'&&p.op==='add'&&a.type==='fact-view'){if(r!=='part-whole'||!integer(a.index,0,1))return fail();remember();s.currentPart=a.index;if(!s.partViews.includes(a.index))s.partViews.push(a.index);return s;}
  if(['facts','array','distribution','product'].includes(k)&&a.type==='array-build'){
   const rows=num(s.fields.rows),cols=num(s.fields.cols);if(!integer(rows,1,10)||!integer(cols,1,k==='product'?40:12)||rows*cols>160)return fail();remember();s.built=[rows,cols];return s;
  }
  if(k==='distribution'){
   if(a.type==='deal'){
    if(p.mode!=='share'||s.reserve<s.piles.length)return fail('equalGroups');remember();s.piles=s.piles.map(n=>n+1);s.reserve-=s.piles.length;return s;
   }
   if(a.type==='give'){
    if(p.mode!=='share'||!idx(a.index,s.piles.length)||s.reserve<1)return fail();remember();s.piles[a.index]++;s.reserve--;return s;
   }
   if(a.type==='pack'){
    const size=num(s.fields.size);if(p.mode!=='pack'||!integer(size,1,100)||size>s.reserve||s.piles.length>=20)return fail();remember();s.piles.push(size);s.reserve-=size;return s;
   }
  }
  if(k==='double'&&a.type==='double-step'){
   if(!['forward','backward'].includes(a.chain))return fail();const chain=s[a.chain];if(chain.length>=3)return fail('limit');remember();chain.push(a.chain==='forward'?chain.at(-1)*2:chain.at(-1)/2);return s;
  }
  if(k==='product'&&a.type==='split-array'){
   const n=num(s.fields.split);if(!s.built||!integer(n,1,s.built[1]-1))return fail();remember();s.split=n;return s;
  }
  if(k==='ratio'&&a.type==='convert'){if(s.converted>=p.count)return fail('limit');remember();s.converted++;return s;}
  if(k==='multistep'){
   if(a.type==='new-group'){
    const n=num(s.fields.size);if(!integer(n,1,40)||s.piles.length>=8||s.removed)return fail();remember();s.piles.push(n);return s;
   }
   if(a.type==='give-away'){
    if(!idx(a.index,s.piles.length)||s.piles[a.index]===0)return fail();remember();s.piles[a.index]--;s.removed++;return s;
   }
  }
  if(k==='fraction-build'){
   if(a.type==='partition'){
    const parts=num(s.fields.parts),rows=r==='area'?(num(s.fields.rows)||1):1;
    if(!integer(parts,2,12)||!integer(rows,1,4)||parts%rows!==0)return fail('fraction');remember();s.parts=parts;s.rows=rows;s.shaded=[];return s;
   }
   if(a.type==='shade'){
    if(!idx(a.index,s.parts))return fail();remember();s.shaded.includes(a.index)?s.shaded.splice(s.shaded.indexOf(a.index),1):s.shaded.push(a.index);return s;
   }
  }
  if(k==='fraction-compare'){
   if(a.type==='fraction-build'){
    const i=a.index;if(!idx(i,2))return fail();const n=num(s.fields[i?'bN':'aN']),d=num(s.fields[i?'bD':'aD']);if(!integer(d,2,12)||!integer(n,0,d))return fail('fraction');remember();s.parts[i]=d;s.selected[i]=n;return s;
   }
  }
  if(k==='fraction-equiv'&&a.type==='refine'){
   const n=num(s.fields.refine);if(!integer(n,1,4)||p.d*n>20)return fail('fraction');remember();s.refinement=n;return s;
  }
  if(k==='fraction-count'){
   if(a.type==='partition'){
    const n=num(s.fields.parts);if(!integer(n,2,12))return fail('fraction');remember();s.parts=n;s.pieces=0;return s;
   }
   if(a.type==='fraction-piece'){
    const step=p.mode==='mult'?p.n:1,next=s.pieces+a.delta*step,limit=p.mode==='divide'?p.total*s.parts:p.mode==='position'?2*s.parts:40;if(!s.parts||![-1,1].includes(a.delta)||!integer(next,0,limit))return fail();remember();s.pieces=next;return s;
   }
   if(a.type==='fraction-mark'){
    if(!s.parts||!integer(a.position,0,2*s.parts))return fail();remember();s.pieces=a.position;return s;
   }
  }
  if(k==='fraction-share'){
   if(a.type==='partition'){
    const n=num(s.fields.parts);if(!integer(n,1,10)||n%s.parts!==0)return fail('fraction');const factor=n/s.parts;remember();s.parts=n;s.reserve*=factor;s.piles=s.piles.map(x=>x*factor);return s;
   }
   if(a.type==='deal'){
    if(s.reserve<p.people)return fail('equalGroups');remember();s.piles=s.piles.map(n=>n+1);s.reserve-=p.people;return s;
   }
   if(a.type==='give'){
    if(!idx(a.index,p.people)||s.reserve<1)return fail();remember();s.piles[a.index]++;s.reserve--;return s;
   }
  }
  if(k==='fraction-scale'&&a.type==='build-scale'){
   const n=num(s.fields.bTotal);if(!integer(n,1,40))return fail();remember();s.bTotal=n;return s;
  }
  if(k==='money'){
   if(a.type==='coin'){
    if(!idx(a.board,2)||!p.denoms.includes(a.coin)||![-1,1].includes(a.delta))return fail();const tray=s.trays[a.board],i=tray.indexOf(a.coin);
    if(a.delta<0&&i<0||a.delta>0&&tray.length>=60)return fail();remember();a.delta>0?tray.push(a.coin):tray.splice(i,1);return s;
   }
   if(a.type==='count-coin'){
    if(!p.given||!idx(a.index,p.given.length))return fail();remember();s.counted.includes(a.index)?s.counted.splice(s.counted.indexOf(a.index),1):s.counted.push(a.index);return s;
   }
   if(a.type==='sort-coins'){if(!p.given)return fail();remember();s.sorted=true;return s;}
  }
  if(k==='basket'&&a.type==='pay'){
   if(!idx(a.index,s.piles.length)||s.reserve<1)return fail();remember();s.piles[a.index]++;s.reserve--;return s;
  }
  if(k==='pattern'){
   if(a.type==='tile'){
    if(!idx(a.index,s.tiles.length)||!integer(a.symbol,0,3))return fail();remember();s.tiles[a.index]=a.symbol;return s;
   }
   if(a.type==='repeat-core'){
    const n=num(s.fields.core);if(!integer(n,1,p.pattern.length))return fail();remember();s.core=n;s.repeated=true;return s;
   }
  }
  if(k==='growth'&&a.type==='grow'){
   if(!idx(a.index,s.figures.length)||![-1,1].includes(a.delta)||!integer(s.figures[a.index]+a.delta,0,40))return fail();remember();s.figures[a.index]+=a.delta;return s;
  }
  if(k==='predict'){
   if(a.type==='core-block'){
    if(![-1,1].includes(a.delta)||!integer(s.blocks+a.delta,0,50))return fail();remember();s.blocks+=a.delta;return s;
   }
   if(a.type==='core-offset'){
    if(!integer(a.index,1,p.core.length))return fail();remember();s.offset=a.index;return s;
   }
  }
  if(k==='relation'){
   if(a.type==='transfer'){
    if(s.right<1)return fail();remember();s.left++;s.right--;return s;
   }
   if(a.type==='record'){
    if(s.records.length>=8||s.records.some(x=>eq(x,[s.left,s.right])))return fail();remember();s.records.push([s.left,s.right]);return s;
   }
  }
  if(k==='unknown'&&a.type==='bar'){
   const n=num(s.fields.n);if(!integer(n,0,p.whole))return fail();remember();s.bar=n;return s;
  }
  return fail();
 }
 function expected(t){
  const p=t.seed,k=t.modelKind;
  if(k==='place')return p.mode==='remove'?p.number-p.end:p.number;
  if(k==='order')return [...p.numbers].sort((a,b)=>a-b);
  if(k==='digit-order'){const d=[...p.digits].sort((a,b)=>a-b),i=d.findIndex(x=>x!==0);[d[0],d[i]]=[d[i],d[0]];return Number(d.join(''));}
  if(k==='digit-value')return [0,2].map(i=>p.digits[i]*weightsOf(p.digits)[i]);
  if(k==='related')return [(p.a+p.b)*10,p.offset+p.a+p.b];
  if(k==='count')return p.start+p.step*p.count;
  if(k==='arithmetic')return p.mode==='subtract'?p.a-p.b:p.a+p.b;
  if(k==='reorder')return sum(p.numbers);
  if(k==='column')return p.op==='add'?p.a+p.b:p.a-p.b;
  if(k==='facts')return p.op==='add'?p.a+p.b:p.a*p.b;
  if(k==='array'||k==='product')return p.a*p.b;
  if(k==='distribution')return p.total/(p.mode==='share'?p.groups:p.size);
  if(k==='double')return p.start*4;
  if(k==='ratio')return p.factor*p.count;
  if(k==='word')return p.whole-p.known;
  if(k==='multistep')return p.groups*p.size-p.remove;
  if(k==='fraction-count')return p.mode==='mult'?p.groups*p.n/p.d:p.mode==='divide'?p.total*p.d/p.n:p.n/p.d;
  if(k==='fraction-scale')return p.total*p.other/p.people;
  if(k==='money')return p.mode==='count'?sum(p.given):p.mode==='change'?p.paid-p.price:p.amount;
  if(k==='basket')return p.budget-sum(p.prices);
  if(k==='unknown')return p.whole-p.known;
  if(k==='balance')return p.a+p.b-p.c;
  if(k==='estimate')return sum(p.numbers.map(n=>Math.floor(n/p.unit+.5)*p.unit));
  return null;
 }
 function evaluate(t,r,s){
  assertRoute(t,r);const p=t.seed,k=t.modelKind,f=s.fields,N=key=>num(f[key]),all=keys=>keys.every(x=>f[x]!==''),A=()=>num(s.answer)===expected(t),note=()=>s.notes.trim().length>=3;
  if(r==='paper')return out('discuss','paper','real-work-unassessed');
  if(s.error)return out('revise',s.error.slice(4),'rejected-action');
  const ok=(requiresExplanation=false)=>requiresExplanation?!note()?out('incomplete','method','closed-values-only'):out('discuss','discuss','closed-values-checked-explanation-unassessed'):out('match','match');
  if(jumpRoute(r)){
   const c=jumpConfig(t,r),start=num(s.start),paths=s.paths;
   if(paths.some(x=>!x.length))return out('incomplete','need');
   if(k==='pattern-ops'){
    const wanted=Array.from({length:p.count},(_,i)=>p.ops[i%p.ops.length]);return eq(paths[0],wanted)?ok(true):out('revise','sequence');
   }
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   const target=k==='arithmetic'&&p.mode!=='subtract'?p.a+p.b:start+c.change;
   if(paths.some(path=>start+sum(path)!==target))return out('revise','path');
   if(k==='count'&&(paths[0].length!==p.count||paths[0].some(n=>n!==p.step)))return out('revise','sequence');
   if(k==='distribution'&&(paths[0].length!==expected(t)||paths[0].some(n=>n!==p.size)))return out('revise','equalGroups');
   if(k==='array'&&(paths[0].length!==p.a||paths[0].some(n=>n!==p.b)||N('reverse')!==p.a*p.b))return out('revise','equalGroups');
   if(k==='place'&&paths[0].length<2)return out('revise','path');
   if(k==='arithmetic'){
    const path=paths[0],points=path.reduce((a,n)=>[...a,a.at(-1)+n],[start]);
    if(path.length<2)return out('revise','path');
    if(r==='fill-up'&&!points.slice(1,-1).includes(Math.ceil(p.a/100)*100))return out('revise','fill-up');
    if(r==='by-place'){
     const place=n=>[100,10,1].find(w=>n>0&&n%w===0&&n/w<10),parts=weights.map(w=>sum(path.filter(n=>place(n)===w)));
     if(path.some(n=>!place(n))||!eq(parts,digits(p.b).map((n,i)=>n*weights[i])))return out('revise','by-place');
    }
    if(p.mode==='bridge'&&!points.slice(1,-1).includes(Math.ceil(p.a/10)*10))return out('revise','bridge');
    if(p.mode==='compensate'&&!(path.some(n=>n>p.b)&&path.some(n=>n<0)))return out('revise','compensate');
   }
   if(k==='money'&&p.mode==='count'){
    function consume(path,pool){if(!path.length)return !pool.length;for(let mask=1;mask<(1<<pool.length);mask++){const chosen=pool.filter((_,i)=>mask&(1<<i));if(sum(chosen)===path[0]&&consume(path.slice(1),pool.filter((_,i)=>!(mask&(1<<i)))))return true;}return false;}
    if(paths[0].length<2||!consume(paths[0],p.given))return out('revise','coins');
   }
   if(k==='money'&&p.mode==='change'&&eq([...paths[0]].sort((a,b)=>a-b),[...paths[1]].sort((a,b)=>a-b)))return out('revise','coins');
   return ok(k==='word'||k==='array'||k==='arithmetic'&&['strategy','subtract'].includes(p.mode));
  }
  if(k==='place'){
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   if(r==='material'){
    const target=p.mode==='remove'?p.end:p.number;
    if(value(s.counts[0])!==target)return out('revise','revise');
    if(p.mode==='rename'&&!s.exchanges.some(x=>x.index===0&&x.direction==='split'))return out('revise','exchange');
    if(p.mode==='remove'&&!eq(s.removed,digits(p.number).map((n,i)=>n-digits(p.end)[i])))return out('revise','subtract');
   }else if(r==='chart'){
    const keys=chartKeys(p.number);if(!all(keys))return out('incomplete','need');
    const counts=keys.map(N);if(counts.some(n=>!integer(n,0,40))||value(counts)!==p.number)return out('revise','revise');
    if(p.mode==='rename'){
     const keys2=keys.map(x=>x+'2');if(!all(keys2))return out('incomplete','need');const c2=keys2.map(N);
     if(c2.some(n=>!integer(n,0,40))||value(c2)!==p.number||!eq(c2,counts.map((n,i)=>i===0?n-1:i===1?n+10:n)))return out('revise','exchange');
    }
   }else if(r==='equations'&&p.mode==='remove')return ok(true);
   return ok();
  }
  if(k==='digit-value'){
   if(!all(['v0','v1']))return out('incomplete','need');const want=expected(t);
   if(!eq([N('v0'),N('v1')],want))return out('revise','revise');
   if(r==='material'&&!eq(s.counts.map(value),want)||r==='digit-cards'&&!eq(s.cardPlaces,[0,2]))return out('revise','revise');return ok(true);
  }
  if(k==='order'){
   if(!all(['nearest','d0','d1']))return out('incomplete','need');const ordered=s.order.map(i=>p.numbers[i]);
   if((!s.orders.asc||!s.orders.desc||!eq(s.orders.asc.map(i=>p.numbers[i]),expected(t))||!eq(s.orders.desc.map(i=>p.numbers[i]),[...expected(t)].reverse())))return out('revise','revise');
   if(r==='positions'&&p.numbers.some((n,i)=>N('p'+i)!==n))return out('revise','revise');
   if(N('between')!==expected(t)[1])return out('revise','revise');
   const d=p.numbers.slice(0,2).map(n=>Math.abs(n-p.benchmark));
   return N('nearest')===p.numbers[d[0]<d[1]?0:1]&&N('d0')===d[0]&&N('d1')===d[1]?ok():out('revise','revise');
  }
  if(k==='digit-order'){
   const ds=r==='digit-cards'?s.order.map(i=>p.digits[i]):[0,1,2,3].map(i=>N('d'+i));
   if(ds.some(n=>!Number.isFinite(n)))return out('incomplete','need');
   return Number(ds.join(''))===expected(t)&&eq([...ds].sort(),[...p.digits].sort())?ok(true):out('revise','revise');
  }
  if(k==='count'||k==='pattern-ops'){
   const want=[];let cursor=p.start;for(let i=0;i<p.count;i++){cursor+=k==='count'?p.step:p.ops[i%p.ops.length];want.push(cursor);}
   if(want.some((_,i)=>f['v'+i]===''))return out('incomplete','need');return eq(want,want.map((_,i)=>N('v'+i)))?ok(k==='pattern-ops'):out('revise','sequence');
  }
  if(k==='round'){
   for(let i=0;i<p.units.length;i++){
    const u=p.units[i],lo=Math.floor(p.number/u)*u,hi=lo+u,mid=(lo+hi)/2,round=p.number<mid?lo:hi;
    if(!all(['lo','hi','mid','rounded','dl','dh'].map(x=>x+i)))return out('incomplete','need');
    if(!eq(['lo','hi','mid','rounded','dl','dh'].map(x=>N(x+i)),[lo,hi,mid,round,p.number-lo,hi-p.number]))return out('revise','revise');
    if(r==='round-material'&&(s.bundles[i*2]*u!==lo||s.bundles[i*2+1]*u!==hi))return out('revise','revise');
    if(r==='coins'&&(sum(s.trays[i*2])!==lo||sum(s.trays[i*2+1])!==hi))return out('revise','coins');
   }return ok(true);
  }
  if(k==='parity'){
   if(f.parity==='')return out('incomplete','need');if(p.numbers.some((n,i)=>s.paired[i]!==Math.floor(n/2)))return out('revise','revise');
   const total=sum(p.numbers),want=total%2?'odd':'even';if(f.parity!==want)return out('revise','revise');
   if(p.numbers.length===2&&p.numbers.every(n=>n%2===1)&&!s.merged)return out('revise','revise');
   if(p.large&&f.large!==(p.large%2?'odd':'even'))return out('revise','revise');if(p.numbers.length===2&&(N('seq0')!==p.numbers[0]+4||N('seq1')!==p.numbers[0]+6))return out('revise','sequence');return ok(true);
  }
  if(k==='related'){
   if(!all(['a0','a1','unit0','unit1']))return out('incomplete','need');
   if(!eq([N('a0'),N('a1')],expected(t))||N('unit0')!==10||N('unit1')!==1)return out('revise','revise');
   if(r==='material'&&!eq(s.counts.map(value),expected(t)))return out('revise','revise');return ok();
  }
  if(k==='arithmetic'||k==='word'||k==='multistep'){
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   if(r==='material'||r==='ten-frame'){
    if(!s.combined||value(s.counts[0])!==expected(t))return out('revise','revise');
    if(r==='ten-frame'&&s.counts[0].some(n=>n>=10))return out('revise','exchange');
   }else if(r==='equations'){
    if(!s.steps.length)return out('incomplete','need');let prev=num(s.chainStart);
    for(const step of s.steps){if(apply(prev,step.op,step.arg)!==step.result)return out('revise','revise');prev=step.result;}
    if(prev!==expected(t))return out('revise','revise');
    if(k==='arithmetic'&&['partition','add'].includes(p.mode)&&(s.steps.some(x=>x.op!=='+')||sum(s.steps.map(x=>x.arg))!==p.b))return out('revise','path');
    if(k==='arithmetic'&&s.steps.length<2)return out('revise','path');
    if(k==='arithmetic'&&p.mode==='compensate'&&!(s.steps.some(x=>x.op==='+'&&x.arg>p.b)&&s.steps.some(x=>x.op==='−')))return out('revise','compensate');
    if(k==='multistep'&&!(s.steps.length===2&&s.steps[0].op==='×'&&s.steps[0].arg===p.size&&s.steps[1].op==='−'&&s.steps[1].arg===p.remove))return out('revise','revise');
   }else if(r==='part-whole'){
    if(N('missing')!==expected(t)||f.role!==p.mode)return out('revise','revise');
   }else if(r==='groups'){
    if(s.piles.length!==p.groups||s.removed!==p.remove||sum(s.piles)!==expected(t))return out('revise','revise');
   }
   return ok(k==='word'||k==='multistep'||k==='arithmetic'&&p.mode==='strategy');
  }
  if(k==='reorder'){
   if(s.answer===''||!all(['pair0','pair1']))return out('incomplete','need');
   const ns=s.order.map(i=>p.numbers[i]);if(!A()||N('pair0')!==ns[0]+ns[1]||N('pair1')!==ns[2]+ns[3])return out('revise','revise');return ok(true);
  }
  if(k==='column'){
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   if(r==='material'){
    if(value(s.counts[0])!==expected(t)||s.counts[0].some(n=>n>=10))return out('revise','exchange');
    if(p.op==='add'&&!s.combined||p.op==='sub'&&!eq(s.removed,digits(p.b)))return out('revise','subtract');
   }else{
    if(!all(['r0','r1','r2']))return out('incomplete','need');if(!eq(['r0','r1','r2'].map(N),digits(expected(t))))return out('revise','revise');
    if(p.op==='add'){
     const a=digits(p.a),b=digits(p.b),ones=Math.floor((a[2]+b[2])/10),tens=Math.floor((a[1]+b[1]+ones)/10);
     if(!all(['c0','c1'])||N('c1')!==ones||N('c0')!==tens)return out('revise','exchange');
    }else{
     if(!all(['x0','x1','x2']))return out('incomplete','need');const xs=['x0','x1','x2'].map(N),bs=digits(p.b);
     if(value(xs)!==p.a||xs.some((n,i)=>n<bs[i])||!eq(xs.map((n,i)=>n-bs[i]),digits(expected(t))))return out('revise','exchange');
    }
   }return ok(true);
  }
  if(k==='facts'||k==='array'){
   const n=k==='facts'?4:2;let wanted;
   if(k==='facts'){
    const c=p.op==='add'?p.a+p.b:p.a*p.b,op=p.op==='add'?'+':'×',inv=p.op==='add'?'−':'÷';
    wanted=[[p.a,op,p.b,c],[p.b,op,p.a,c],[c,inv,p.a,p.b],[c,inv,p.b,p.a]];
   }else wanted=p.mode==='fact'?[[p.a,'×',p.b,p.a*p.b],[p.a*p.b,'÷',p.b,p.a]]:[[p.a,'×',p.b,p.a*p.b],[p.b,'×',p.a,p.a*p.b]];
   const entered=Array.from({length:n},(_,i)=>[N('e'+i+'a'),f['e'+i+'op'],N('e'+i+'b'),N('e'+i+'c')]);
   if(entered.some(row=>row.some(x=>x===''||typeof x==='number'&&!Number.isFinite(x))))return out('incomplete','need');
   const remaining=copy(wanted);for(const row of entered){const i=remaining.findIndex(w=>eq(w,row));if(i<0)return out('revise','revise');remaining.splice(i,1);}
   if(r==='array'&&(!s.built||!eq(s.built,[p.a,p.b])&&!eq(s.built,[p.b,p.a])))return out('revise','revise');
   if(r==='part-whole'&&s.partViews.length!==2)return out('incomplete','need');
   return ok(true);
  }
  if(k==='distribution'){
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   if(r==='groups'&&(s.reserve!==0||p.mode==='share'&&s.piles.some(n=>n!==expected(t))||p.mode==='pack'&&(s.piles.length!==expected(t)||s.piles.some(n=>n!==p.size))))return out('revise','equalGroups');
   if(r==='array'&&(!s.built||s.built[0]!==p.groups||s.built[0]*s.built[1]!==p.total))return out('revise','equalGroups');return ok();
  }
  if(k==='double'){
   const want=[p.start*2,p.start*4,p.start*2,p.start];
   if(!all(['f1','f2','b1','b2']))return out('incomplete','need');if(!eq(['f1','f2','b1','b2'].map(N),want))return out('revise','revise');
   if(r==='groups'&&(!eq(s.forward,[p.start,...want.slice(0,2)])||!eq(s.backward,[p.start*4,...want.slice(2)])))return out('revise','revise');return ok(true);
  }
  if(k==='product'){
   if(!all(['rows','cols','split','p0','p1'])||s.answer==='')return out('incomplete','need');
   const split=N('split');if(N('rows')!==p.a||N('cols')!==p.b||!integer(split,1,p.b-1)||N('p0')!==p.a*split||N('p1')!==p.a*(p.b-split)||!A())return out('revise','revise');
   if(r==='array'&&(!eq(s.built,[p.a,p.b])||s.split!==split))return out('revise','revise');return ok(true);
  }
  if(k==='ratio'){
   if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
   if(r==='groups'&&s.converted!==p.count)return out('revise','revise');
   if(r==='ratio-lines'&&Array.from({length:p.count},(_,i)=>i+1).some(i=>N('v'+i)!==i*p.factor))return out('revise','revise');return ok();
  }
  if(k==='fraction-build')return s.parts===p.d&&s.shaded.length===p.n&&N('n')===p.n&&N('d')===p.d?ok(p.mode==='read'):out(s.parts?'revise':'incomplete','fraction');
  if(k==='fraction-compare'){
   if(!all(['aN','aD','bN','bD','compare']))return out('incomplete','need');
   const cmp=p.a[0]/p.a[1]>p.b[0]/p.b[1]?'>':p.a[0]/p.a[1]<p.b[0]/p.b[1]?'<':'=';
   return eq([N('aN'),N('aD')],p.a)&&eq([N('bN'),N('bD')],p.b)&&eq(s.parts,[p.a[1],p.b[1]])&&eq(s.selected,[p.a[0],p.b[0]])&&f.compare===cmp?ok(true):out('revise','fraction');
  }
  if(k==='fraction-equiv'){
   if(f.compare==='')return out('incomplete','need');
   if(f.compare!=='=')return out('revise','fraction');
   if(r==='strips'&&s.refinement!==p.factor||r==='fraction-line'&&(N('aPos')!==p.n||N('bPos')!==p.n*p.factor))return out('revise','fraction');return ok(true);
  }
  if(k==='fraction-count'){
   const count=p.mode==='mult'?p.groups*p.n:p.mode==='divide'?p.total*p.d:p.n;
   if(s.parts!==p.d||s.pieces!==count)return out('revise','fraction');
   if(p.mode==='divide'){if(s.answer==='')return out('incomplete','answer');return A()?ok():out('revise','revise');}
   if(!all(['n','d','whole','rest']))return out('incomplete','need');
   return N('n')===count&&N('d')===p.d&&N('whole')===Math.floor(count/p.d)&&N('rest')===count%p.d?ok(p.mode==='sum'):out('revise','fraction');
  }
  if(k==='fraction-share'){
   if(s.reserve||s.piles.some(n=>n!==p.total*s.parts/p.people))return out('revise','equalGroups');
   if(!all(['whole','rest','d']))return out('incomplete','need');const d=N('d'),amount=N('whole')+N('rest')/d;
   return integer(d,1,20)&&integer(N('rest'),0,d-1)&&amount===p.total/p.people?ok():out('revise','fraction');
  }
  if(k==='fraction-scale'){
   if(!all(['bTotal','aN','aD','bN','bD','factor']))return out('incomplete','need');
   if(['aN','bN'].some(key=>!integer(N(key),0,40))||['aD','bD'].some(key=>!integer(N(key),1,20)))return out('revise','fraction');
   const a=N('aN')/N('aD'),b=N('bN')/N('bD');
   return N('bTotal')===expected(t)&&N('factor')===p.other/p.people&&a===p.total/p.people&&b===a&&(r!=='strips'||s.bTotal===expected(t))?ok(true):out('revise','fraction');
  }
  if(k==='money'){
   if(p.mode==='count'){
    if(s.answer==='')return out('incomplete','answer');if(!A())return out('revise','revise');
    return s.counted.length===p.given.length&&p.denoms.every((d,i)=>N('c0_'+i)===p.given.filter(c=>c===d).length)?ok():out('revise','coins');
   }
   let trays=s.trays;
   if(r==='coin-counts'){
    if(p.denoms.some((_,i)=>!all(['c0_'+i,'c1_'+i])))return out('incomplete','need');
    const ns=[0,1].map(j=>p.denoms.map((_,i)=>N('c'+j+'_'+i)));
    if(ns.flat().some(n=>!integer(n,0,30)))return out('revise','invalid');trays=ns.map(cs=>cs.flatMap((n,i)=>Array(n).fill(p.denoms[i])));
   }
   if(trays.some(x=>sum(x)!==expected(t))||eq([...trays[0]].sort((a,b)=>a-b),[...trays[1]].sort((a,b)=>a-b)))return out('revise','coins');
   if(p.mode==='make'){
    const best=Array(expected(t)+1).fill(Infinity);best[0]=0;for(let a=1;a<=expected(t);a++)for(const d of p.denoms)if(a>=d)best[a]=Math.min(best[a],best[a-d]+1);
    const chosen=N('fewest');if(!integer(chosen,1,2)||trays[chosen-1].length!==best[expected(t)])return out('revise','minimal');
   }
   return ok();
  }
  if(k==='basket'){
   if(!all(['total','enough','left']))return out('incomplete','need');const cost=sum(p.prices),enough=cost<=p.budget;
   if(N('total')!==cost||f.enough!==(enough?'yes':'no')||N('left')!==Math.abs(p.budget-cost))return out('revise','revise');
   if(r==='coins'&&(!eq(s.piles,p.prices)||s.reserve!==p.budget-cost))return out('revise','revise');return ok(true);
  }
  if(k==='pattern'){
   if(p.mode==='core'){
    let n=1;while(n<p.pattern.length&&p.pattern.some((x,i)=>x!==p.pattern[i%n]))n++;
    if(!s.repeated||s.core!==n)return out('revise','sequence');
    if(r==='actions'){if(s.tiles.some(x=>x===null))return out('incomplete','need');for(let i=0;i<s.tiles.length;i++)for(let j=0;j<s.tiles.length;j++)if((p.pattern[i]===p.pattern[j])!==(s.tiles[i]===s.tiles[j]))return out('revise','sequence');}
    return ok(true);
   }
   if(s.tiles.some(x=>x===null))return out('incomplete','need');
   for(let i=0;i<s.tiles.length;i++)for(let j=0;j<s.tiles.length;j++)if((p.pattern[i]===p.pattern[j])!==(s.tiles[i]===s.tiles[j]))return out('revise','sequence');return ok(true);
  }
  if(k==='function'){
   if(f.rule==='')return out('incomplete','function-rule-needed','no-rule-entered');
   if(N('rule')!==p.rule)return out('revise','function-rule-revise','entered-rule-does-not-fit-both-pairs');
   if(!note())return out('incomplete','function-reason-needed','addition-rule-checked-explanation-missing');
   if(!all(['out','in']))return out('incomplete','function-values-needed','addition-rule-checked-application-incomplete');
   if(N('out')!==p.input+p.rule||N('in')!==p.output-p.rule)return out('revise','function-values-revise','addition-rule-checked-application-mismatch');
   if(r==='equations'){
    if(!all(['forward','backward']))return out('incomplete','function-inverse-needed','addition-rule-and-values-checked-inverse-incomplete');
    if(N('forward')!==p.input+p.rule||N('backward')!==p.output-p.rule)return out('revise','function-inverse-revise','addition-rule-and-values-checked-inverse-mismatch');
   }
   return out('discuss','function-discuss','addition-rule-and-values-checked-explanation-unassessed');
  }
  if(k==='growth'){
   const want=Array.from({length:p.count},(_,i)=>(i+1)*p.step);
   return want.every((n,i)=>N('v'+i)===n)&&(r!=='tiles'||eq(s.figures,want))?ok(true):out('revise','sequence');
  }
  if(k==='predict'){
   const blocks=Math.floor(p.position/p.core.length),offset=p.position%p.core.length,symbol=p.core[(p.position-1)%p.core.length];
   if(N('blocks')!==blocks||N('offset')!==(offset||p.core.length)||N('symbol')!==symbol)return out('revise','sequence');
   if(r==='tiles'&&(s.blocks!==blocks||s.offset!==(offset||p.core.length)))return out('revise','sequence');return ok(true);
  }
  if(k==='relation'){
   if(r==='material'){
    if(s.records.length<2||s.records.some(([a,b])=>a+b!==p.a+p.b)||!s.records.some(([a])=>a>=p.a+2))return out('revise','revise');
   }else if(N('a0')!==p.a+2||N('b0')!==p.b-2||N('a1')!==p.a+3||N('b1')!==p.b-3||N('total')!==p.a+p.b)return out('revise','revise');return ok(true);
  }
  if(k==='unknown')return N('n')===expected(t)&&N('sum')===p.whole&&(r!=='part-whole'||s.bar===expected(t))?ok(true):out('revise','revise');
  if(k==='balance')return N('n')===expected(t)&&N('left0')===p.a+p.b&&N('right0')===p.c+expected(t)&&N('left1')===p.factors[0]*p.factors[1]&&N('right1')===p.sub[0]-p.sub[1]&&f.equal===(p.factors[0]*p.factors[1]===p.sub[0]-p.sub[1]?'true':'false')?ok(true):out('revise','revise');
  if(k==='variable')return p.inputs.every((n,i)=>N('out'+i)===n*p.factor)&&(r!=='code-cards'||f.op==='×'&&N('factor')===p.factor)?ok(true):out('revise','revise');
  if(k==='context')return f.unit==='pencils'&&f.purpose==='sharing'&&note()?out('discuss','discuss','context-choice-and-open-question-unassessed'):out('incomplete','need','context-unassessed');
  if(k==='estimate'){
   const rounded=p.numbers.map(n=>Math.floor(n/p.unit+.5)*p.unit);
   if(!eq([N('r0'),N('r1')],rounded)||N('unit')!==p.unit||f.kind!=='approximate'||!A())return out('revise','revise');
   if(r==='material'&&!eq(s.counts.map(value),rounded))return out('revise','revise');return ok(true);
  }
  throw new Error(`No evaluation for ${t.typeId}`);
 }
 function solution(t){
  const p=t.seed,k=t.modelKind,result=expected(t),lines=[],push=(de,en=de)=>lines.push({de,en});
  if(k==='place'){
   const ds=digits(p.number),w=weightsOf(ds),names={de:['Tausender','Hunderter','Zehner','Einer'].slice(4-ds.length),en:['thousands','hundreds','tens','ones'].slice(4-ds.length)},one={Tausender:'thousand',Hunderter:'hundred',Zehner:'ten'};
   if(p.mode==='read'){const parts=ds.map((n,i)=>n*w[i]).join(' + ');push(`${p.number} = ${parts}. Die Null hält eine freie Stelle.`,`${p.number} = ${parts}. Zero keeps an empty place.`);}
   if(p.mode==='rename'){const d=ds.map((n,i)=>i===0?n-1:i===1?n+10:n),label=(xs,lang)=>xs.map((n,i)=>`${n} ${lang==='en'&&n===1?names.en[i].slice(0,-1):names[lang][i]}`).join(' + ');push(`${label(ds,'de')} → ${label(d,'de')}; ein ${names.de[0]} wird zu zehn ${names.de[1]}n. Der Wert bleibt ${p.number}.`,`${label(ds,'en')} → ${label(d,'en')}; one ${one[names.de[0]]} becomes ten ${names.en[1]}. The value stays ${p.number}.`);}
   if(p.mode==='remove'){const at=ds.findIndex((n,i)=>n!==digits(p.end)[i]);push(`${p.number} − ${result} = ${p.end}. Es werden ${result/w[at]} ${names.de[at]} entfernt.`,`${p.number} − ${result} = ${p.end}. Remove ${result/w[at]} ${names.en[at]}.`);}
  }else if(k==='digit-value'){const de=['Tausender','Hunderter','Zehner','Einer'].slice(4-p.digits.length),en=['thousands','hundreds','tens','ones'].slice(4-p.digits.length);push(`${p.digits[0]} ${de[0]} = ${result[0]}; ${p.digits[2]} ${de[2]} = ${result[1]}. Die Größen unterscheiden sich um den Faktor 100.`,`${p.digits[0]} ${en[0]} = ${result[0]}; ${p.digits[2]} ${en[2]} = ${result[1]}. The sizes differ by a factor of 100.`);}
  else if(k==='order'){push(`${result.join(' < ')}; ${[...result].reverse().join(' > ')}.`);push(`${result[1]} liegt zwischen ${result[0]} und ${result[2]}.`,`${result[1]} is between ${result[0]} and ${result[2]}.`);push(`${p.numbers[0]}: ${Math.abs(p.benchmark-p.numbers[0])}; ${p.numbers[1]}: ${Math.abs(p.benchmark-p.numbers[1])}. Der kleinere Abstand liegt näher an ${p.benchmark}.`,`${p.numbers[0]}: ${Math.abs(p.benchmark-p.numbers[0])}; ${p.numbers[1]}: ${Math.abs(p.benchmark-p.numbers[1])}. The smaller distance is closer to ${p.benchmark}.`);}
  else if(k==='digit-order')push(`${result}. Zuerst die kleinste Ziffer außer null; dann die übrigen aufsteigend.`,`${result}. Start with the smallest nonzero digit, then place the others in increasing order.`);
  else if(k==='count'||k==='pattern-ops'){let n=p.start;const ns=[n];for(let i=0;i<p.count;i++){n+=k==='count'?p.step:p.ops[i%p.ops.length];ns.push(n);}push(ns.join(' → '));push('Der Start ist kein zusätzlicher Schritt.','The starting value is not an extra step.');}
  else if(k==='round'){p.units.forEach(u=>{const lo=Math.floor(p.number/u)*u,hi=lo+u;push(`${lo} < ${p.number} < ${hi}; Mitte ${(lo+hi)/2}; Abstände ${p.number-lo} und ${hi-p.number}; gerundet ${Math.floor(p.number/u+.5)*u}.`,`${lo} < ${p.number} < ${hi}; midpoint ${(lo+hi)/2}; distances ${p.number-lo} and ${hi-p.number}; rounded ${Math.floor(p.number/u+.5)*u}.`);});}
  else if(k==='parity'){p.numbers.forEach(n=>push(`${n} = ${Math.floor(n/2)} Paare + ${n%2} Rest.`,`${n} = ${Math.floor(n/2)} pairs + ${n%2} leftover.`));push(p.numbers.length===2?'Zwei einzelne Reste bilden ein weiteres Paar.':'Die Einerstelle bestimmt, ob ein Rest bleibt.',p.numbers.length===2?'Two single leftovers form one more pair.':'The units digit determines whether one is left over.');if(p.numbers.length===2)push(`${p.numbers[0]}, ${p.numbers[0]+2}, ${p.numbers[0]+4}, ${p.numbers[0]+6}: Jeder Zweierschritt erhält die Parität.`,`${p.numbers[0]}, ${p.numbers[0]+2}, ${p.numbers[0]+4}, ${p.numbers[0]+6}: Each step of two preserves parity.`);push(p.numbers.length===2?'Die Summe ist gerade: Die beiden einzelnen Reste bilden ein Paar.':`${p.numbers[0]} und ${p.large} sind ungerade: Die Einerstelle lässt einen Rest.`,p.numbers.length===2?'The sum is even: the two single leftovers form a pair.':`${p.numbers[0]} and ${p.large} are odd: the units leave one unpaired.`);}
  else if(k==='related')push(`${p.a}+${p.b}=${p.a+p.b}; ${p.a*10}+${p.b*10}=${result[0]}; ${p.offset+p.a}+${p.b}=${result[1]}. Die Einheit ist zuerst zehn, dann eins.`,`${p.a}+${p.b}=${p.a+p.b}; ${p.a*10}+${p.b*10}=${result[0]}; ${p.offset+p.a}+${p.b}=${result[1]}. The unit is first ten, then one.`);
  else if(k==='arithmetic'){
   if(p.mode==='subtract')push(`${p.a} − ${Math.floor(p.b/10)*10} − ${p.b%10} = ${result}. Vorwärts von ${p.b} bis ${p.a} ist der Abstand ebenfalls ${result}.`,`${p.a} − ${Math.floor(p.b/10)*10} − ${p.b%10} = ${result}. Counting up from ${p.b} to ${p.a} gives the same distance, ${result}.`);
   else if(p.mode==='strategy'){
    const top=Math.ceil(p.a/100)*100,parts=digits(p.b).map((n,i)=>n*weights[i]).filter(Boolean);
    push(`Erst bis ${top}: ${p.a} + ${top-p.a} + ${p.b-(top-p.a)} = ${result}. Dieser Weg nutzt die Nähe zu ${top}.`,`First to ${top}: ${p.a} + ${top-p.a} + ${p.b-(top-p.a)} = ${result}. This way uses how close ${p.a} is to ${top}.`);
    push(`Nach Stellen: ${p.a} + ${parts.join(' + ')} = ${result}. Dieser Weg passt immer, braucht hier aber mehr Schritte.`,`By place value: ${p.a} + ${parts.join(' + ')} = ${result}. This way always works, but takes more steps here.`);
   }
   else if(p.mode==='compensate'){const friendly=Math.ceil(p.b/10)*10;push(`${p.a} + ${friendly} − ${friendly-p.b} = ${result}. Der letzte Schritt nimmt die zusätzlich addierte Menge zurück.`,`${p.a} + ${friendly} − ${friendly-p.b} = ${result}. The final step removes the extra quantity added.`);}
   else {const path=p.mode==='bridge'?[10-p.a%10,p.b-(10-p.a%10)]:digits(p.b).map((n,i)=>n*weights[i]).filter(Boolean);push(`${p.a} + ${path.join(' + ')} = ${result}. Die Teilschritte ergeben zusammen ${p.b}.`,`${p.a} + ${path.join(' + ')} = ${result}. The partial steps add up to ${p.b}.`);}
  }else if(k==='reorder'){const ns=[p.numbers[0],p.numbers[2],p.numbers[1],p.numbers[3]];push(`(${ns[0]}+${ns[1]})+(${ns[2]}+${ns[3]})=${result}. Jede Karte bleibt genau einmal erhalten.`,`(${ns[0]}+${ns[1]})+(${ns[2]}+${ns[3]})=${result}. Every card is still used exactly once.`);}
  else if(k==='column'){
   let c=digits(p.a),b=digits(p.b);
   if(p.op==='add'){c=c.map((n,i)=>n+b[i]);push(c.join(' H/Z/E '));for(let i=2;i>0;i--)while(c[i]>=10){c[i]-=10;c[i-1]++;push(`${c.join(' / ')}: zehn kleinere Stücke werden ein größeres.`,`${c.join(' / ')}: ten smaller pieces become one larger piece.`);}}
   else{for(let i=2;i>=1;i--){if(c[i]<b[i]){let j=i-1;while(j>0&&c[j]===0)j--;for(;j<i;j++){c[j]--;c[j+1]+=10;push(`${c.join(' / ')}: ein größeres Stück wird zu zehn kleineren.`,`${c.join(' / ')}: one larger piece becomes ten smaller ones.`);}}}push(`${c.join(' / ')} − ${b.join(' / ')} = ${c.map((n,i)=>n-b[i]).join(' / ')}`);}
   push(`Ergebnis ${result}; jeder Tausch erhält den Wert.`,`Result ${result}; every exchange preserves the value.`);
  }else if(k==='facts'){const c=p.op==='add'?p.a+p.b:p.a*p.b,op=p.op==='add'?'+':'×',inv=p.op==='add'?'−':'÷';[[p.a,op,p.b,c],[p.b,op,p.a,c],[c,inv,p.a,p.b],[c,inv,p.b,p.a]].forEach(x=>push(`${x[0]} ${x[1]} ${x[2]} = ${x[3]}`));}
  else if(k==='array')push(`${p.a} × ${p.b} = ${result}; ${p.b} × ${p.a} = ${result}; ${result} ÷ ${p.b} = ${p.a}. Reihen und Spalten lesen dieselbe Menge.`,`${p.a} × ${p.b} = ${result}; ${p.b} × ${p.a} = ${result}; ${result} ÷ ${p.b} = ${p.a}. Rows and columns describe the same quantity.`);
  else if(k==='distribution')push(`${p.total} ÷ ${p.mode==='share'?p.groups:p.size} = ${result}. `+(p.mode==='share'?'Die Gruppenzahl ist gegeben; gesucht ist die Größe je Gruppe.':'Die Gruppengröße ist gegeben; gesucht ist die Anzahl Gruppen.'),`${p.total} ÷ ${p.mode==='share'?p.groups:p.size} = ${result}. `+(p.mode==='share'?'The number of groups is given; find the size of each group.':'The size of each group is given; find the number of groups.'));
  else if(k==='double')push(`${p.start} → ${p.start*2} → ${p.start*4}; ${p.start*4} → ${p.start*2} → ${p.start}. Zweimal verdoppeln entspricht ×4, zweimal halbieren ÷4.`,`${p.start} → ${p.start*2} → ${p.start*4}; ${p.start*4} → ${p.start*2} → ${p.start}. Doubling twice is ×4; halving twice is ÷4.`);
  else if(k==='product')push(`${p.a}×${p.parts[0]} + ${p.a}×${p.parts[1]} = ${p.a*p.parts[0]}+${p.a*p.parts[1]} = ${result}. Die Teilfelder decken das ganze Feld ab.`,`${p.a}×${p.parts[0]} + ${p.a}×${p.parts[1]} = ${p.a*p.parts[0]}+${p.a*p.parts[1]} = ${result}. The partial arrays cover the whole array.`);
  else if(k==='ratio')push(`1:${p.factor}, ${p.count}:${result}. Jede zusätzliche Zeicheneinheit fügt ${p.factor} Samen hinzu.`,`1:${p.factor}, ${p.count}:${result}. Each extra symbol adds ${p.factor} seeds.`);
  else if(k==='word'||k==='unknown')push(`${result} + ${p.known} = ${p.whole}; ${p.whole} − ${p.known} = ${result}. Die gesuchte Menge und der bekannte Teil ergeben zusammen das Ganze.`,`${result} + ${p.known} = ${p.whole}; ${p.whole} − ${p.known} = ${result}. The missing quantity and the known part make the whole.`);
  else if(k==='multistep')push(`${p.groups}×${p.size}=${p.groups*p.size}; ${p.groups*p.size}−${p.remove}=${result}. Erst alle Gruppen, dann die abgegebenen Stücke.`,`${p.groups}×${p.size}=${p.groups*p.size}; ${p.groups*p.size}−${p.remove}=${result}. First combine all groups, then remove the pieces given away.`);
  else if(k==='fraction-build')push(`${p.n}/${p.d}: ${p.d} gleich große Teile bilden das Ganze, ${p.n} sind markiert.`,`${p.n}/${p.d}: ${p.d} equal parts make the whole, ${p.n} are marked.`);
  else if(k==='fraction-compare')push(`${p.a.join('/')} > ${p.b.join('/')}. Bei gleichem Ganzen ist ein Teil größer, wenn in weniger gleiche Teile geteilt wird.`,`${p.a.join('/')} > ${p.b.join('/')}. With the same whole, a part is larger when the whole is divided into fewer equal parts.`);
  else if(k==='fraction-equiv')push(`${p.n}/${p.d} = ${p.n*p.factor}/${p.d*p.factor}. Jedes alte Stück wird in ${p.factor} gleiche Stücke geteilt; die markierte Länge bleibt gleich.`,`${p.n}/${p.d} = ${p.n*p.factor}/${p.d*p.factor}. Divide every old piece into ${p.factor} equal pieces; the shaded length stays the same.`);
  else if(k==='fraction-count'){
   const n=p.mode==='mult'?p.groups*p.n:p.mode==='divide'?p.total*p.d:p.n;
   push(`${n} Stücke der Größe 1/${p.d}: ${n}/${p.d} = ${Math.floor(n/p.d)} + ${n%p.d}/${p.d}.`,`${n} pieces of size 1/${p.d}: ${n}/${p.d} = ${Math.floor(n/p.d)} + ${n%p.d}/${p.d}.`);
   if(p.mode==='sum')push(Array(n).fill('1/'+p.d).join(' + ')+' = '+n+'/'+p.d);
   if(p.mode==='divide')push(`${p.total} ÷ (1/${p.d}) = ${result} Portionen.`,`${p.total} ÷ (1/${p.d}) = ${result} portions.`);
   if(p.mode==='mult')push(`${p.groups} × ${p.n}/${p.d} = ${result}. Jede Portion enthält dieselbe Anzahl Bruchstücke.`,`${p.groups} × ${p.n}/${p.d} = ${result}. Every portion contains the same number of fraction pieces.`);
  }else if(k==='fraction-share')push(`${p.total} ÷ ${p.people} = ${Math.floor(p.total/p.people)} + ${p.total%p.people}/${p.people}. Alle Personen erhalten gleich viel; ihre Anteile ergeben wieder ${p.total} Ganze.`,`${p.total} ÷ ${p.people} = ${Math.floor(p.total/p.people)} + ${p.total%p.people}/${p.people}. Everyone gets the same share; the shares make ${p.total} wholes again.`);
  else if(k==='fraction-scale')push(`${p.other}/${p.people} = ${p.other/p.people}; ${p.total} × ${p.other/p.people} = ${result}. ${p.total}/${p.people} = ${result}/${p.other}.`,` ${p.other}/${p.people} = ${p.other/p.people}; ${p.total} × ${p.other/p.people} = ${result}. ${p.total}/${p.people} = ${result}/${p.other}.`);
  else if(k==='money'){
   if(p.mode==='count')push(`${p.given.join(' + ')} = ${result} Cent.`,` ${p.given.join(' + ')} = ${result} cents.`);
   else if(p.mode==='change')push(`${p.price} + ${result} = ${p.paid}. Zum Beispiel ${p.denoms.includes(20)?'20 + '+(result-20):result} und ${Array(Math.floor(result/10)).fill(10).concat(result%10?[result%10]:[]).join(' + ')} Cent.`,`${p.price} + ${result} = ${p.paid}. For example, ${p.denoms.includes(20)?'20 + '+(result-20):result} and ${Array(Math.floor(result/10)).fill(10).concat(result%10?[result%10]:[]).join(' + ')} cents.`);
   else {const dp=Array(p.amount+1).fill(null);dp[0]=[];for(let n=1;n<=p.amount;n++)for(const d of p.denoms)if(n>=d&&dp[n-d]&&(dp[n]===null||dp[n-d].length+1<dp[n].length))dp[n]=[...dp[n-d],d];push(`${p.amount} = ${dp[p.amount].join(' + ')} Cent mit ${dp[p.amount].length} Münzen. Ein anderes Beispiel ist ${Array(p.amount/p.denoms[0]).fill(p.denoms[0]).join(' + ')}.`,`${p.amount} = ${dp[p.amount].join(' + ')} cents using ${dp[p.amount].length} coins. Another combination is ${Array(p.amount/p.denoms[0]).fill(p.denoms[0]).join(' + ')}.`);}
  }else if(k==='basket')push(`${p.prices.join(' + ')} = ${sum(p.prices)}; ${p.budget} − ${sum(p.prices)} = ${result}. Das Budget reicht, es bleibt der Unterschied.`,`${p.prices.join(' + ')} = ${sum(p.prices)}; ${p.budget} − ${sum(p.prices)} = ${result}. The budget is enough; the difference remains.`);
  else if(k==='pattern'){if(p.mode==='core')push('Die ersten drei Zeichen sind der kleinste Kern. Wiederhole ihn und vergleiche jede Position.','The first three symbols are the shortest core. Repeat it and compare every position.');else{const mapping=new Map([...new Set(p.pattern)].map((x,i)=>[x,['○','△'][i]]));push(`${[...mapping].map(([x,y])=>`${x} → ${y}`).join('; ')}; ${p.pattern.map(x=>mapping.get(x)).join(' ')}. Gleiche Zeichen behalten dieselbe Zuordnung.`,`${[...mapping].map(([x,y])=>`${x} → ${y}`).join('; ')}; ${p.pattern.map(x=>mapping.get(x)).join(' ')}. Equal symbols keep the same mapping.`);}}
  else if(k==='function'){
   for(const [input,output]of p.given)push(`${output} − ${input} = ${output-input}; also ${input} + ${output-input} = ${output}.`,`${output} − ${input} = ${output-input}; so ${input} + ${output-input} = ${output}.`);
   push(`Bei beiden Paaren wird dieselbe Zahl addiert. Eine passende Additionsregel ist +${p.rule}.`,`Both pairs add the same number. One matching addition rule is +${p.rule}.`);
   push(`${p.input} + ${p.rule} = ${p.input+p.rule}. Das ist die fehlende Ausgabe.`,`${p.input} + ${p.rule} = ${p.input+p.rule}. This is the missing output.`);
   push(`${p.output} − ${p.rule} = ${p.output-p.rule}. Die Umkehrung nimmt die addierte Zahl zurück und findet die Eingabe.`,`${p.output} − ${p.rule} = ${p.output-p.rule}. The inverse removes the added number to find the input.`);
   push(`Probe: ${p.output-p.rule} + ${p.rule} = ${p.output}.`,`Check: ${p.output-p.rule} + ${p.rule} = ${p.output}.`);
  }
  else if(k==='growth'){push(Array.from({length:p.count},(_,i)=>`${i+1} → ${(i+1)*p.step}`).join('; '));push(`Jede neue Figur ergänzt ${p.step} Plättchen. Die Position zählt Figuren, der Wert zählt Plättchen.`,`Each new figure adds ${p.step} tiles. Position counts figures; value counts tiles.`);}
  else if(k==='predict'){const index=(p.position-1)%p.core.length,shape=p.core[index];push(`${p.position} = ${Math.floor(p.position/p.core.length)}×${p.core.length}+${p.position%p.core.length}. Das Restglied ist Position ${p.position%p.core.length} im Kern.`,`${p.position} = ${Math.floor(p.position/p.core.length)}×${p.core.length}+${p.position%p.core.length}. Use position ${p.position%p.core.length} in the core.`);push(`Das Zeichen ist ${['Kreis','Dreieck','Stern','Quadrat'][shape]}.`,`The symbol is ${['circle','triangle','star','square'][shape]}.`);}
  else if(k==='relation')push(`${p.a+2}+${p.b-2}=${p.a+p.b}; ${p.a+3}+${p.b-3}=${p.a+p.b}. Ein Teil wächst um eins, der andere sinkt um eins.`,`${p.a+2}+${p.b-2}=${p.a+p.b}; ${p.a+3}+${p.b-3}=${p.a+p.b}. One part increases by one; the other decreases by one.`);
  else if(k==='balance')push(`${p.a}+${p.b}=${p.c}+${result}=${p.a+p.b}; ${p.factors.join('×')}=${p.sub.join('−')}=${p.factors[0]*p.factors[1]}. Verschiedene Terme können denselben Wert haben.`,`${p.a}+${p.b}=${p.c}+${result}=${p.a+p.b}; ${p.factors.join('×')}=${p.sub.join('−')}=${p.factors[0]*p.factors[1]}. Different expressions can have the same value.`);
  else if(k==='variable')push(`Räder = ${p.factor}×b; ${p.inputs.map(n=>`${n} → ${n*p.factor}`).join('; ')}. b verändert sich, ${p.factor} bleibt gleich.`,`Wheels = ${p.factor}×b; ${p.inputs.map(n=>`${n} → ${n*p.factor}`).join('; ')}. b varies; ${p.factor} stays fixed.`);
  else if(k==='context')push(`${p.number} zählt einzelne ${p.item.de}. Eine mögliche Frage: Reicht ein Stück für jede von ${p.number} Figuren? Eigene Fragen werden besprochen.`,`${p.number} counts individual ${p.item.en}. One possible question: is there one for each of ${p.number} figures? Discuss your own questions.`);
  else if(k==='estimate'){const rr=p.numbers.map(n=>Math.floor(n/p.unit+.5)*p.unit);push(`${p.numbers.join(' + ')} ≈ ${rr.join(' + ')} = ${result}. Das ist eine Schätzung der Größenordnung, keine exakte Summe.`,`${p.numbers.join(' + ')} ≈ ${rr.join(' + ')} = ${result}. This estimates the scale; it is not the exact sum.`);}
  let visual=null;
  if(k==='place')visual={kind:'material',boards:p.mode==='read'?[digits(p.number)]:p.mode==='remove'?[digits(p.number),digits(p.end)]:[digits(p.number),digits(p.number).map((n,i)=>i===0?n-1:i===1?n+10:n)]};
  if(k==='digit-value')visual={kind:'material',boards:[0,2].map(at=>p.digits.map((n,i)=>i===at?n:0))};
  if(k==='arithmetic'){
   let path;if(p.mode==='subtract')path=[-Math.floor(p.b/10)*10,-p.b%10];else if(p.mode==='strategy'){const gap=Math.ceil(p.a/100)*100-p.a;path=[gap,p.b-gap];}else if(p.mode==='compensate')path=[Math.ceil(p.b/10)*10,p.b-Math.ceil(p.b/10)*10];else if(p.mode==='bridge')path=[10-p.a%10,p.b-(10-p.a%10)];else path=digits(p.b).map((n,i)=>n*weights[i]).filter(Boolean);
   visual={kind:'jumps',start:p.a,path:path.filter(n=>n!==0),axis:jumpConfig(t,'jumps').axis};
  }
  if(k==='column'){
   let c=digits(p.a);const bs=digits(p.b),boards=[copy(c)];
   if(p.op==='add'){c=c.map((n,i)=>n+bs[i]);boards.push(copy(c));for(let i=2;i>0;i--)while(c[i]>=10){c[i]-=10;c[i-1]++;boards.push(copy(c));}}
   else{for(let i=2;i>=1;i--)if(c[i]<bs[i]){let j=i-1;while(j>0&&c[j]===0)j--;for(;j<i;j++){c[j]--;c[j+1]+=10;boards.push(copy(c));}}c=c.map((n,i)=>n-bs[i]);boards.push(copy(c));}
   visual={kind:'material',boards};
  }
  if(['array','product'].includes(k)||k==='facts'&&p.op==='mult')visual={kind:'array',built:[p.a,p.b],split:p.parts?.[0]||0};
  if(k==='facts'&&p.op==='add')visual={kind:'parts',known:p.a,missing:p.b,whole:p.a+p.b};
  if(k==='word'||k==='unknown')visual={kind:'parts',known:p.known,missing:result,whole:p.whole};
  if(k==='distribution')visual={kind:'groups',piles:Array(p.mode==='share'?p.groups:result).fill(p.mode==='share'?result:p.size)};
  if(k==='fraction-build')visual={kind:'strips',fractions:[[p.n,p.d]]};
  if(k==='fraction-compare')visual={kind:'strips',fractions:[p.a,p.b]};
  if(k==='fraction-equiv')visual={kind:'strips',fractions:[[p.n,p.d],[p.n*p.factor,p.d*p.factor]]};
  if(k==='fraction-count')visual={kind:'strips',fractions:[[p.mode==='mult'?p.n*p.groups:p.mode==='divide'?p.total*p.d:p.n,p.d]]};
  if(k==='fraction-share')visual={kind:'strips',fractions:Array(p.people).fill([p.total,p.people])};
  if(k==='fraction-scale')visual={kind:'strips',fractions:[[p.total,p.people],[result,p.other]]};
  if(k==='pattern')visual={kind:'pattern',core:p.mode==='core'?p.pattern.slice(0,3):null,pattern:p.mode==='core'?p.pattern:p.pattern.map(x=>[...new Set(p.pattern)].indexOf(x))};
  if(k==='growth')visual={kind:'groups',piles:Array.from({length:p.count},(_,i)=>(i+1)*p.step)};
  if(k==='round')visual={kind:'round',fields:Object.fromEntries(p.units.flatMap((u,i)=>{const lo=Math.floor(p.number/u)*u,hi=lo+u;return [['lo'+i,String(lo)],['hi'+i,String(hi)],['mid'+i,String((lo+hi)/2)],['rounded'+i,String(Math.floor(p.number/u+.5)*u)]];}))};
  if(k==='money'){
   let combos;if(p.mode==='count')combos=[p.given];
   else if(p.mode==='change')combos=[[20,result-20],Array(Math.floor(result/10)).fill(10).concat(result%10?[result%10]:[])];
   else {const dp=Array(p.amount+1).fill(null);dp[0]=[];for(let n=1;n<=p.amount;n++)for(const d of p.denoms)if(n>=d&&dp[n-d]&&(dp[n]===null||dp[n-d].length+1<dp[n].length))dp[n]=[...dp[n-d],d];combos=[dp[p.amount],Array(p.amount/p.denoms[0]).fill(p.denoms[0])];}
   visual={kind:'coins',combos};
  }
  return {kind:k,answer:result,lines,visual};
 }
 return {generate,parallel,initial,reduce,evaluate,solution,jumpConfig,value,sum};
}
