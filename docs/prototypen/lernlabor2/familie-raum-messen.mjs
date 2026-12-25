// Pure, independently serializable factories. No clock, browser, storage or network.
// Own illustrative instances, not a generator for every source parameter combination.
export function createRaumMessenModule(typesSubset = []) {
 const clone = x => JSON.parse(JSON.stringify(x));
 const freeze = x => { if (x && typeof x === 'object') { Object.values(x).forEach(freeze); Object.freeze(x); } return x; };
 const allowed = new Set(typesSubset.map(t => typeof t === 'string' ? t : t.id));
 const finite = n => typeof n === 'number' && Number.isFinite(n);
 const integer = (n, a, b) => Number.isInteger(n) && n >= a && n <= b;
 const number = s => /^\d+(?:[.,]\d+)?$/.test(String(s).trim()) ? Number(String(s).replace(',', '.')) : NaN;
 const sum = a => a.reduce((s, n) => s + n, 0);
 const eq = (a,b) => JSON.stringify(a) === JSON.stringify(b);
 const setEqual = (a,b) => a.length === b.length && a.every(v => b.includes(v));
 const mod = (n,m) => ((n % m) + m) % m;
 const cell = (x,y) => y * 8 + x;
 const xy = n => [n % 8, Math.floor(n / 8)];
 const clockText = n => `${Math.floor(mod(n,1440)/60)}:${String(mod(n,60)).padStart(2,'0')}`;
 const parseTime = s => { const p = /^(\d{1,2}):([0-5]\d)$/.exec(String(s).trim()); return p && +p[1] < 24 ? +p[1]*60 + +p[2] : NaN; };
 function generate(typeId, variant=0) {
  if (allowed.size && !allowed.has(typeId)) throw new Error(`Type outside Raum/Messen subset: ${typeId}`);
  if (!Number.isSafeInteger(variant) || variant < 0) throw new Error('Invalid variant');
  const v = variant % 2; let kind, seed, routes;
  switch(typeId) {
   case 'G3-MEASURE-LENGTH-ESTIMATE': kind='estimate'; seed={object:v?'book':'pencil',benchmark:1}; routes=['estimate','paper']; break;
   case 'G3-MEASURE-LENGTH': kind='length'; seed={a:v?3:2,b:v?10:8,max:12,unit:'cm'}; routes=['ruler','distance','paper']; break;
   case 'G3-MEASURE-LENGTH-UNITS': kind='length-units'; seed={cm:v?230:175}; routes=['bundle','dual-scale','paper']; break;
   case 'G3-MEASURE-PERIMETER': kind='perimeter'; seed={w:v?6:7,h:v?3:4,unit:'cm'}; routes=['boundary','unroll','paper']; break;
   case 'G3-MEASURE-PERIMETER-BUILD': kind='perimeter-build'; seed={budget:v?20:16}; routes=['rectangle-grid','length-sticks','paper']; break;
   case 'G3-MEASURE-AREA-COMPARE': kind='area-compare'; seed={source:v?[3,4]:[6,2],target:v?[6,2]:[3,4]}; routes=['rearrange','count-both','paper']; break;
   case 'G3-MEASURE-AREA-TILE': kind='area-tile'; seed={w:v?3:4,h:2}; routes=['tiles','paper']; break;
   case 'G3-MEASURE-AREA-GRID': kind='area-grid'; seed={full:v?6:8,halves:4,unit:'cm²'}; routes=['count-cells','pair-halves','paper']; break;
   case 'G3-MEASURE-AREA-BUILD': kind='area-build'; seed={budget:v?10:12}; routes=['draw-area','area-rectangles','paper']; break;
   case 'G3-MEASURE-VOLUME': kind='volume'; seed={w:v?3:4,h:2,layers:v?2:3,unit:'cm³'}; routes=['layers','layer-groups','paper']; break;
   case 'G3-MEASURE-VOLUME-BUILD': kind='volume-build'; seed={budget:v?12:18}; routes=['build-cubes','box-dimensions','paper']; break;
   case 'G3-MEASURE-CAPACITY': kind='capacity'; seed={modelPortions:v?[3,5]:[4,6],real:true}; routes=['pour-model','paper']; break;
   case 'G3-MEASURE-CAPACITY-METRIC': kind='capacity-metric'; seed={amounts:v?[200,500,800]:[250,400,750],target:1000}; routes=['combine-capacity','capacity-line','paper']; break;
   case 'G3-MEASURE-MASS-BALANCE': kind='balance'; seed={modelUnits:v?7:9}; routes=['balance','paper']; break;
   case 'G3-MEASURE-MASS-METRIC': kind='mass-metric'; seed={grams:v?[500,1000,1500]:[750,1000,1250]}; routes=['mass-order','mass-reference','paper']; break;
   case 'G3-MEASURE-SCALE': kind='scale'; seed={maximum:v?200:100,divisions:4,pointer:v?1:3,unit:'g'}; routes=['scale-line','scale-dial','paper']; break;
   case 'G3-MEASURE-UNIT-INVARIANCE': kind='invariance'; seed={length:v?12:16}; routes=['repeat-unit','paper']; break;
   case 'G3-TIME-HOUR': kind='hour'; seed={time:v?555:270}; routes=['hour-predict','clock-copy','paper']; break;
   case 'G3-TIME-READ': kind='read'; seed={time:v?137:398}; routes=['clock-read','clock-copy','paper']; break;
   case 'G3-TIME-SET': kind='set'; seed={time:v?195:347}; routes=['time-fields','paper']; break;
   case 'G3-TIME-TRANSLATE': kind='translate'; seed={time:v?1095:1180,word:v?'quarter-past-six-evening':'twenty-to-eight-evening'}; routes=['translate-clock','day-line','paper']; break;
   case 'G3-TIME-UNITS': kind='time-units'; seed={hours:1,quarters:v?3:1}; routes=['time-parts','time-jumps','paper']; break;
   case 'G3-TIME-ELAPSED': kind='elapsed'; seed={start:v?650:886,duration:v?25:28}; routes=['time-jumps','elapsed-clock','paper']; break;
   case 'G3-TIME-TIMER': kind='timer'; seed={counters:v?8:10,real:true}; routes=['timer','paper']; break;
   case 'G3-GEO-POLYGON': kind='polygon'; seed={w:v?4:5,h:v?2:3}; routes=['properties','construct-polygon','paper']; break;
   case 'G3-GEO-COMPOSE-2D': kind='compose'; seed={triangle:v?[[0,0],[4,0],[0,2]]:[[0,0],[3,0],[0,2]]}; routes=['compose','paper']; break;
   case 'G3-GEO-SOLID': kind='solid'; seed={view:v?1:0}; routes=['solid-faces','solid-cards','paper']; break;
   case 'G3-GEO-NET': kind='net'; seed={length:v?3:4,widths:[3,4,5]}; routes=['net','paper']; break;
   case 'G3-GEO-STRUCTURE': kind='structure'; seed={pillarHeight:v?4:3}; routes=['structure','paper']; break;
   case 'G3-GEO-CONGRUENCE': kind='congruence'; seed={a:[2,3,v?3:4],b:[2,3,v?6:5]}; routes=['congruence','paper']; break;
   case 'G3-GEO-ANGLE': kind='angle'; seed={degrees:v?270:180}; routes=['angle-benchmark','paper']; break;
   case 'G3-GEO-ANGLE-MATCH': kind='angle-match'; seed={degrees:v?45:60}; routes=['angle-match','paper']; break;
   case 'G3-GEO-SYMMETRY': kind='symmetry'; seed={w:v?4:5,h:v?2:3}; routes=['axes','paper']; break;
   case 'G3-GEO-REFLECT-BUILD': kind='reflect'; seed={cells:v?[cell(0,0),cell(1,2),cell(2,4)]:[cell(0,1),cell(2,2),cell(1,4)],axis:4}; routes=['mirror-grid','mirror-pairs','paper']; break;
   case 'G3-GEO-TRANSFORM-READ': kind='transform-read'; seed={points:[[0,0],[2,0],[2,1],[3,1],[1,3],[-1,1],[0,1]],pivot:[3,3],dx:0,dy:0,turn:v?180:90,flip:false}; routes=['transform','paper']; break;
   case 'G3-GEO-TRANSFORM-BUILD': kind='transform-build'; seed={points:[[0,0],[2,0],[0,1]],pivot:[2,3],dx:v?1:2,dy:0,turn:90,flip:false}; routes=['transform','transform-program','paper']; break;
   case 'G3-GEO-GRID': kind='grid'; seed={train:v?[cell(0,3),cell(1,3),cell(2,3)]:[cell(1,2),cell(2,2),cell(3,2)],tree:v?cell(4,0):cell(4,1)}; routes=['grid-place','cell-references','paper']; break;
   case 'G3-GEO-MAP-READ': kind='map-read'; seed={library:v?[2,2]:[1,1],roadsX:['west','school','river','east'],roadsY:['oak','lake','hill','pine']}; routes=['roads','paper']; break;
   case 'G3-GEO-ROUTE': kind='route'; seed={start:v?[1,0]:[1,1],f1:v?3:2,f2:v?2:3,dir:0}; routes=['navigator','route-program','paper']; break;
   case 'G3-GEO-MAP-CREATE': kind='map-create'; seed={room:v?'art':'play',objects:['door','table','shelf']}; routes=['map-create','paper']; break;
   default: throw new Error(`Unknown Raum/Messen type: ${typeId}`);
  }
  return freeze({id:`${typeId}:${variant}`,typeId,variant,goalId:typeId,kind,seed,routes,defaultRoute:routes[0]});
 }
 function initial(task, route) {
  if(!task.routes.includes(route)) throw new Error(`Unknown route ${route}`);
  let model={}; const s=task.seed;
  switch(task.kind){
   case 'length':model={offset:0,cursor:s.a,path:[]};break;
   case 'length-units':model={metres:0,cm:s.cm};break;
   case 'perimeter':model={sides:[]};break;
   case 'perimeter-build':case 'area-build':model={rects:[[1,1],[1,1]],active:0,boards:[[],[]]};break;
   case 'area-compare':model={cut:false,selected:0,pieces:[{x:0,y:0,turn:0},{x:s.source[0]===6?3:0,y:s.source[0]===6?0:2,turn:0}],marked:[[],[]]};break;
   case 'area-tile':model={unit:'square',cells:Array(s.w*s.h).fill(0),sawGap:false,sawOverlap:false};break;
   case 'area-grid':model={marked:[],pairs:[],pending:null};break;
   case 'volume':model={layer:0,marked:[]};break;
   case 'volume-build':model={layer:0,cubes:[],saved:null,dims:[[1,1,1],[1,1,1]],active:0};break;
   case 'capacity':model={fills:[0,0],fillKind:'level',pours:[]};break;
   case 'capacity-metric':model={selected:[]};break;
   case 'balance':model={zeroed:false,loaded:false,weights:0};break;
   case 'mass-metric':model={order:[],bins:[null,null,null]};break;
   case 'scale':model={marks:[]};break;
   case 'invariance':model={unit:2,covered:0,records:{}};break;
   case 'hour':case 'read':case 'set':case 'translate':model={minutes:0,period:'',dayHour:null,touched:false};break;
   case 'time-units':model={hours:0,quarters:0,path:[],cursor:0};break;
   case 'elapsed':model={minutes:s.start,cursor:s.start,path:[]};break;
   case 'timer':model={running:false,started:null,elapsed:null};break;
   case 'polygon':model={edges:[],angles:[],parallel:[],vertices:[]};break;
   case 'compose':model={selected:0,pieces:[{x:1,y:1,turn:0},{x:5,y:3,turn:0}],saved:[]};break;
   case 'solid':model={view:s.view,selected:0,faces:[[],[]],cards:{}};break;
   case 'net':model={piece:'r3',slots:[null,null,null,null,null],edges:[],fold:0};break;
   case 'structure':model={selected:0,parts:[{x:0,z:0},{x:4,z:0},{x:2,z:0}],moves:0};break;
   case 'congruence':model={turns:[0,0],overlay:false,dimension:null};break;
   case 'angle':model={trace:0};break;
   case 'angle-match':model={degrees:90,turn:0,length:3};break;
   case 'symmetry':model={axes:[],probe:'vertical',tested:[],fold:false};break;
   case 'reflect':model={cells:[],source:0,x:4,y:0};break;
   case 'transform-read':case 'transform-build':model={dx:0,dy:0,turn:0,flip:false,log:[],program:[],pc:0};break;
   case 'grid':model={tool:'train',train:[],tree:null,x:0,y:0};break;
   case 'map-read':model={roads:[],located:false};break;
   case 'route':model={x:s.start[0],y:s.start[1],dir:s.dir,log:[],program:[],pc:0};break;
   case 'map-create':model={tool:'door',objects:{door:null,table:null,shelf:null},path:[]};break;
  }
  return {taskId:task.id,routeId:route,answer:'',note:'',fields:{estimate:'',observed:'',observedB:'',unit:'',major:'',minor:'',gap:'',groups:'',each:'',hour:'',minute:'',hour24:'',jump:'',choice:''},model,history:[],error:null};
 }
 const toggle=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
 const facePiece=(kind,part)=>kind==='r3'||kind==='r4'||kind==='r5'||kind==='tri';
 function transformed(task,pose){
  const a=pose.turn*Math.PI/180,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));
  return task.seed.points.map(([x,y])=>{if(pose.flip)x=-x;return [task.seed.pivot[0]+pose.dx+c*x+s*y,task.seed.pivot[1]+pose.dy-s*x+c*y];});
 }
 function movePose(m,op){
  if(op.type==='slide'&&integer(op.dx,-1,1)&&integer(op.dy,-1,1)&&Math.abs(op.dx)+Math.abs(op.dy)===1){if(Math.abs(m.dx+op.dx)>4||Math.abs(m.dy+op.dy)>4)return false;m.dx+=op.dx;m.dy+=op.dy;}
  else if(op.type==='rotate'&&[90,-90,180].includes(op.degrees))m.turn=mod(m.turn+op.degrees,360);
  else if(op.type==='flip')m.flip=!m.flip;
  else return false;
  m.log.push(clone(op));return true;
 }
 function moveNavigator(m,op){
  if(op.type==='turn'&&[-1,1,2].includes(op.quarters)){m.dir=mod(m.dir+op.quarters,4);m.log.push({type:'turn',quarters:op.quarters});return true;}
  if(op.type==='forward'&&integer(op.steps,1,5)){
   const [dx,dy]=[[0,1],[1,0],[0,-1],[-1,0]][m.dir];
   if(!integer(m.x+dx*op.steps,0,5)||!integer(m.y+dy*op.steps,0,5))return false;
   m.x+=dx*op.steps;m.y+=dy*op.steps;for(let i=0;i<op.steps;i++)m.log.push({type:'forward',steps:1});return true;
  }return false;
 }
 function reduce(task,route,previous,action){
  if(!task.routes.includes(route)||previous.taskId!==task.id||previous.routeId!==route)throw new Error('Mismatched way state');
  const st=clone(previous),m=st.model,s=task.seed,k=task.kind;
  const reject=(code='invalid-action')=>({...clone(previous),error:code});
  if(!action||typeof action.type!=='string')return reject();
  if(action.type==='reset')return initial(task,route);
  if(action.type==='undo'){
   if(!st.history.length)return {...st,error:null};
   const old=st.history.pop();return {...st,model:clone(old.model),history:st.history,error:null};
  }
  if(['answer','note'].includes(action.type)||Object.hasOwn(st.fields,action.type)){
   if(typeof action.value!=='string'||action.value.length>1500)return reject('input-value');
   if(action.type==='answer'||action.type==='note')st[action.type]=action.value;else st.fields[action.type]=action.value;
   st.error=null;return st;
  }
  if(route==='paper'&&action.type!=='choose-unit')return reject();
  let ok=false; const a=action;
  if(a.type==='choose-unit'&&['mm','cm','m','km','g','kg','mL','L','s','min'].includes(a.value)){st.fields.unit=a.value;ok=true;}
  else switch(k){
   case 'estimate':break;
   case 'length':
    if(a.type==='ruler-shift'&&[-1,1].includes(a.delta)&&integer(m.offset+a.delta,0,10)){m.offset+=a.delta;ok=true;}
    if(a.type==='distance-step'&&[-1,1].includes(a.delta)&&integer(m.cursor+a.delta,s.a,s.b+2)){m.cursor+=a.delta;m.path.push(a.delta);ok=true;}break;
   case 'length-units':
    if(a.type==='bundle'&&a.direction===1&&m.cm>=100){m.cm-=100;m.metres++;ok=true;}
    if(a.type==='bundle'&&a.direction===-1&&m.metres>0){m.cm+=100;m.metres--;ok=true;}
    if(a.type==='unit-change'&&['metres','cm'].includes(a.key)&&[-1,1,10,-10].includes(a.delta)&&integer(m[a.key]+a.delta,0,a.key==='cm'?300:3)){m[a.key]+=a.delta;ok=true;}break;
   case 'perimeter':if(a.type==='side'&&integer(a.index,0,3)){m.sides=toggle(m.sides,a.index);ok=true;}break;
   case 'perimeter-build':case 'area-build':
    if(a.type==='active'&&integer(a.index,0,1)){m.active=a.index;ok=true;}
    if(a.type==='rectangle'&&integer(a.axis,0,1)&&[-1,1].includes(a.delta)&&integer(m.rects[m.active][a.axis]+a.delta,1,k==='area-build'?12:8)){m.rects[m.active][a.axis]+=a.delta;ok=true;}
    if(a.type==='rectangle-corner'&&integer(a.x,0,7)&&integer(a.y,0,7)){m.rects[m.active]=[a.x+1,a.y+1];ok=true;}
    if(k==='area-build'&&a.type==='area-cell'&&integer(a.index,0,31)){m.boards[m.active]=toggle(m.boards[m.active],a.index);ok=true;}break;
   case 'area-compare':case 'compose':
    if(a.type==='cut'&&k==='area-compare'){m.cut=true;ok=true;}
    if(a.type==='piece'&&integer(a.index,0,1)){m.selected=a.index;ok=true;}
    if(a.type==='piece-move'&&['x','y'].includes(a.axis)&&[-1,1].includes(a.delta)&&(k==='compose'||m.cut)&&integer(m.pieces[m.selected][a.axis]+a.delta,-2,8)){m.pieces[m.selected][a.axis]+=a.delta;ok=true;}
    if(a.type==='piece-rotate'&&[-90,90].includes(a.degrees)&&(k==='compose'||m.cut)){m.pieces[m.selected].turn=mod(m.pieces[m.selected].turn+a.degrees,360);ok=true;}
    if(k==='area-compare'&&a.type==='count-area'&&integer(a.board,0,1)&&integer(a.index,0,11)){m.marked[a.board]=toggle(m.marked[a.board],a.index);ok=true;}
    if(k==='compose'&&a.type==='save-composition'){
     const p=composition(task,m.pieces);if(!p.valid)return reject('compose-join');
     if(m.saved.length===0&&!p.rectangle)return reject('compose-first');
     if(m.saved.length>=2)return reject('saved-limit');
     m.saved.push({pieces:clone(m.pieces),signature:p.signature,rectangle:p.rectangle});ok=true;
    }break;
   case 'area-tile':
    if(a.type==='tile-unit'&&['square','circle'].includes(a.value)){m.unit=a.value;ok=true;}
    if(a.type==='tile'&&integer(a.index,0,m.cells.length-1)){m.cells[a.index]=(m.cells[a.index]+1)%3;m.sawGap=m.sawGap||m.cells.includes(0);m.sawOverlap=m.sawOverlap||m.cells.includes(2);ok=true;}break;
   case 'area-grid':
    if(a.type==='mark-cell'&&integer(a.index,0,s.full+s.halves-1)){m.marked=toggle(m.marked,a.index);ok=true;}
    if(a.type==='pair-half'&&integer(a.index,0,s.halves-1)&&!m.pairs.flat().includes(a.index)){
     if(m.pending===a.index)m.pending=null;else if(m.pending===null)m.pending=a.index;else{m.pairs.push([m.pending,a.index]);m.pending=null;}ok=true;
    }break;
   case 'volume':
    if(a.type==='layer'&&integer(a.index,0,s.layers-1)){m.layer=a.index;ok=true;}
    if(a.type==='count-cube'&&integer(a.index,0,s.w*s.h-1)){m.marked=toggle(m.marked,m.layer*s.w*s.h+a.index);ok=true;}break;
   case 'volume-build':
    if(a.type==='layer'&&integer(a.index,0,2)){m.layer=a.index;ok=true;}
    if(a.type==='cube'&&integer(a.index,0,17)){m.cubes=toggle(m.cubes,m.layer*18+a.index);ok=true;}
    if(a.type==='save-solid'){if(m.cubes.length!==s.budget||!connected3(m.cubes))return reject('cube-budget');m.saved=clone(m.cubes);ok=true;}
    if(a.type==='active'&&integer(a.index,0,1)){m.active=a.index;ok=true;}
    if(a.type==='box-size'&&integer(a.axis,0,2)&&[-1,1].includes(a.delta)&&integer(m.dims[m.active][a.axis]+a.delta,1,6)){m.dims[m.active][a.axis]+=a.delta;ok=true;}break;
   case 'capacity':
    if(a.type==='fill-kind'&&['level','under','over'].includes(a.value)){m.fillKind=a.value;ok=true;}
    if(a.type==='pour'&&integer(a.index,0,1)&&m.pours.length<30){const amount={level:1,under:.75,over:1.25}[m.fillKind];m.fills[a.index]+=amount;m.pours.push({container:a.index,kind:m.fillKind});ok=true;}break;
   case 'capacity-metric':if(a.type==='container'&&integer(a.index,0,2)){m.selected=toggle(m.selected,a.index);ok=true;}break;
   case 'balance':
    if(a.type==='zero'&&!m.loaded&&m.weights===0){m.zeroed=true;ok=true;}
    if(a.type==='load'){if(!m.zeroed)return reject('zero-first');m.loaded=true;ok=true;}
    if(a.type==='weight'&&[-1,1].includes(a.delta)&&m.loaded&&integer(m.weights+a.delta,0,20)){m.weights+=a.delta;ok=true;}break;
   case 'mass-metric':
    if(a.type==='order-mass'&&integer(a.index,0,2)){m.order=m.order.includes(a.index)?m.order.filter(x=>x!==a.index):[...m.order,a.index];ok=true;}
    if(a.type==='mass-bin'&&integer(a.index,0,2)&&['less','equal','greater'].includes(a.value)){m.bins[a.index]=a.value;ok=true;}break;
   case 'scale':if(a.type==='scale-mark'&&integer(a.index,0,s.divisions)){m.marks=toggle(m.marks,a.index);ok=true;}break;
   case 'invariance':
    if(a.type==='measure-unit'&&[1,2].includes(a.value)){m.unit=a.value;m.covered=0;ok=true;}
    if(a.type==='repeat'&&m.covered+m.unit<=s.length){m.covered+=m.unit;ok=true;}
    if(a.type==='record-units'&&m.covered===s.length){m.records[m.unit]=m.covered/m.unit;ok=true;}break;
   case 'hour':case 'read':case 'set':case 'translate':
    if(a.type==='clock-step'&&[-60,-5,-1,1,5,60].includes(a.minutes)){m.minutes=mod(m.minutes+a.minutes,720);m.touched=true;ok=true;}
    if(a.type==='set-fields'){const h=number(st.fields.hour),n=number(st.fields.minute);if(!integer(h,1,12)||!integer(n,0,59))return reject('clock-fields');m.minutes=(h%12)*60+n;m.touched=true;ok=true;}
    if(a.type==='period'&&['am','pm'].includes(a.value)){m.period=a.value;ok=true;}
    if(a.type==='day-hour'&&integer(a.hour,0,23)){m.dayHour=a.hour;ok=true;}break;
   case 'time-units':case 'elapsed':
    if(k==='time-units'&&a.type==='time-part'&&['hours','quarters'].includes(a.key)&&[-1,1].includes(a.delta)&&integer(m[a.key]+a.delta,0,8)){m[a.key]+=a.delta;ok=true;}
    if(a.type==='time-jump'||a.type==='clock-step'){
     const n=a.type==='clock-step'?a.minutes:number(st.fields.jump);
     if(!integer(n,-60,60)||n===0||m.path.length>=60)return reject('jump-value');
     const current=k==='elapsed'?m.minutes:m.cursor;if(!integer(current+n,0,1439))return reject('jump-range');
     m.path.push(n);m.cursor=current+n;if(k==='elapsed')m.minutes=current+n;st.fields.jump='';ok=true;
    }break;
   case 'timer':
    if(a.type==='timer-start'&&!m.running&&finite(a.at)&&a.at>=0){m.running=true;m.started=a.at;m.elapsed=null;ok=true;}
    if(a.type==='timer-stop'&&m.running&&finite(a.at)&&a.at>=m.started){m.running=false;m.elapsed=a.at-m.started;ok=true;}
    if(a.type==='timer-reset'){m.running=false;m.started=null;m.elapsed=null;ok=true;}break;
   case 'polygon':
    if(a.type==='polygon-edge'&&integer(a.index,0,3)){m.edges=toggle(m.edges,a.index);ok=true;}
    if(a.type==='polygon-angle'&&integer(a.index,0,3)){m.angles=toggle(m.angles,a.index);ok=true;}
    if(a.type==='parallel'&&['0-2','1-3','0-1','1-2','2-3','0-3'].includes(a.value)){m.parallel=toggle(m.parallel,a.value);ok=true;}
    if(a.type==='vertex'&&integer(a.x,0,6)&&integer(a.y,0,6)){const n=cell(a.x,a.y);m.vertices=toggle(m.vertices,n);if(m.vertices.length>4)return reject('four-vertices');ok=true;}break;
   case 'solid':
    if(a.type==='solid-view'){m.view=mod(m.view+1,4);ok=true;}
    if(a.type==='solid-select'&&integer(a.index,0,1)){m.selected=a.index;ok=true;}
    if(a.type==='solid-face'&&integer(a.solid,0,1)&&integer(a.index,0,a.solid===0?4:3)){m.faces[a.solid]=toggle(m.faces[a.solid],a.index);ok=true;}
    if(a.type==='solid-card'&&['two-bases','one-apex','five-faces','four-faces'].includes(a.card)&&integer(a.solid,0,1)){m.cards[a.card]=a.solid;ok=true;}break;
   case 'net':
    if(a.type==='net-piece'&&facePiece(a.value)){m.piece=a.value;ok=true;}
    if(a.type==='net-slot'&&integer(a.index,0,4)){
     const candidate=clone(m.slots);candidate[a.index]=candidate[a.index]===m.piece?null:m.piece;
     if(['r3','r4','r5'].some(x=>candidate.filter(p=>p===x).length>1)||candidate.filter(p=>p==='tri').length>2)return reject('net-inventory');
     m.slots=candidate;m.fold=0;ok=true;
    }
    if(a.type==='fold-edge'&&integer(a.index,0,3)){m.edges=toggle(m.edges,a.index);m.fold=0;ok=true;}
    if(a.type==='fold'){
     if(!eq(m.slots,['r3','r4','r5','tri','tri'])||m.edges.length!==4)return reject('net-arrange');
     if(m.fold>=3)return reject('fold-complete');m.fold++;ok=true;
    }
    if(a.type==='unfold'){m.fold=0;ok=true;}break;
   case 'structure':
    if(a.type==='structure-part'&&integer(a.index,0,2)){m.selected=a.index;ok=true;}
    if(a.type==='structure-move'&&['x','z'].includes(a.axis)&&[-1,1].includes(a.delta)&&integer(m.parts[m.selected][a.axis]+a.delta,0,7)){m.parts[m.selected][a.axis]+=a.delta;m.moves++;ok=true;}break;
   case 'congruence':
    if(a.type==='solid-rotate'&&integer(a.index,0,1)){m.turns[a.index]=mod(m.turns[a.index]+1,3);ok=true;}
    if(a.type==='overlay'){m.overlay=!m.overlay;ok=true;}
    if(a.type==='dimension'&&integer(a.index,0,2)){m.dimension=a.index;ok=true;}break;
   case 'angle':if(a.type==='trace'&&[-90,90].includes(a.degrees)&&integer(m.trace+a.degrees,0,360)){m.trace+=a.degrees;ok=true;}break;
   case 'angle-match':
    if(a.type==='angle-change'&&[-15,15].includes(a.degrees)&&integer(m.degrees+a.degrees,15,330)){m.degrees+=a.degrees;ok=true;}
    if(a.type==='angle-turn'&&[-15,15].includes(a.degrees)){m.turn=mod(m.turn+a.degrees,360);ok=true;}
    if(a.type==='arm-length'&&[-1,1].includes(a.delta)&&integer(m.length+a.delta,1,5)){m.length+=a.delta;ok=true;}break;
   case 'symmetry':
    if(a.type==='axis'&&['vertical','horizontal','diagonal-up','diagonal-down'].includes(a.value)){m.probe=a.value;m.axes=toggle(m.axes,a.value);m.fold=false;ok=true;}
    if(a.type==='test-axis'){m.tested=[...new Set([...m.tested,m.probe])];m.fold=!m.fold;ok=true;}break;
   case 'reflect':
    if(a.type==='mirror-cell'&&integer(a.index,0,47)&&a.index%8>=4){m.cells=toggle(m.cells,a.index);ok=true;}
    if(a.type==='mirror-coordinate'&&['x','y'].includes(a.axis)&&integer(a.value,a.axis==='x'?4:0,a.axis==='x'?7:5)){m[a.axis]=a.value;ok=true;}
    if(a.type==='mirror-place'){m.cells=toggle(m.cells,cell(m.x,m.y));ok=true;}break;
   case 'transform-read':case 'transform-build':
    if(['slide','rotate','flip'].includes(a.type))ok=movePose(m,a);
    if(a.type==='transform-card'&&m.program.length<12){const probe={dx:0,dy:0,turn:0,flip:false,log:[]};if(movePose(probe,a.operation)){m.program.push(clone(a.operation));ok=true;}}
    if(a.type==='transform-run'&&m.pc<m.program.length){ok=movePose(m,m.program[m.pc]);if(ok)m.pc++;}break;
   case 'grid':
    if(a.type==='grid-tool'&&['train','tree'].includes(a.value)){m.tool=a.value;ok=true;}
    if(a.type==='reference'&&['x','y'].includes(a.axis)&&integer(a.value,0,5)){m[a.axis]=a.value;ok=true;}
    if((a.type==='grid-cell'&&integer(a.index,0,47)&&a.index%8<6)||(a.type==='reference-place')){const n=a.type==='reference-place'?cell(m.x,m.y):a.index;if(m.tool==='train')m.train=toggle(m.train,n);else m.tree=m.tree===n?null:n;ok=true;}break;
   case 'map-read':
    if(a.type==='locate-library'){m.located=!m.located;ok=true;}
    if(a.type==='road'&&[...s.roadsX,...s.roadsY].includes(a.value)){m.roads=toggle(m.roads,a.value);ok=true;}break;
   case 'route':
    if(['turn','forward'].includes(a.type))ok=moveNavigator(m,a);
    if(a.type==='route-card'&&m.program.length<12){const probe={x:2,y:2,dir:0,log:[]};if(moveNavigator(probe,a.operation)){m.program.push(clone(a.operation));ok=true;}}
    if(a.type==='route-run'&&m.pc<m.program.length){ok=moveNavigator(m,m.program[m.pc]);if(ok)m.pc++;}break;
   case 'map-create':
    if(a.type==='map-tool'&&['door','table','shelf','path'].includes(a.value)){m.tool=a.value;ok=true;}
    if(a.type==='map-cell'&&integer(a.index,0,47)){
     if(m.tool==='path'){if(m.path.length>=40)return reject('path-limit');m.path.push(a.index);}
     else {if(Object.entries(m.objects).some(([key,n])=>key!==m.tool&&n===a.index))return reject('object-overlap');m.objects[m.tool]=m.objects[m.tool]===a.index?null:a.index;}ok=true;
    }break;
  }
  if(!ok)return reject();
  if(!eq(m,previous.model)){st.history.push({model:clone(previous.model)});if(st.history.length>200)st.history.shift();}st.error=null;return st;
 }
 function connected(a,width=8,height=4){
  if(!a.length)return false;const todo=[a[0]],seen=new Set(todo),has=new Set(a);
  while(todo.length){const n=todo.pop(),x=n%width,y=Math.floor(n/width);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,v=yy*width+xx;if(xx>=0&&xx<width&&yy>=0&&yy<height&&has.has(v)&&!seen.has(v)){seen.add(v);todo.push(v);}}}return seen.size===a.length;
 }
 function connected3(a){
  if(!a.length)return false;const todo=[a[0]],seen=new Set(todo),has=new Set(a);
  while(todo.length){const n=todo.pop(),z=Math.floor(n/18),y=Math.floor(n%18/6),x=n%6;for(const [dx,dy,dz]of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const xx=x+dx,yy=y+dy,zz=z+dz,v=zz*18+yy*6+xx;if(xx>=0&&xx<6&&yy>=0&&yy<3&&zz>=0&&zz<3&&has.has(v)&&!seen.has(v)){seen.add(v);todo.push(v);}}}return seen.size===a.length;
 }
 function gridSignature(a){
  const pts=a.map(xy),forms=[];for(let r=0;r<4;r++)for(const f of [1,-1]){const p=pts.map(([x,y])=>{for(let i=0;i<r;i++)[x,y]=[-y,x];return [x*f,y];}),xmin=Math.min(...p.map(p=>p[0])),ymin=Math.min(...p.map(p=>p[1]));forms.push(p.map(([x,y])=>`${x-xmin},${y-ymin}`).sort().join(';'));}return forms.sort()[0];
 }
 function cubeSignature(a){
  const points=a.map(n=>[n%6,Math.floor(n%18/6),Math.floor(n/18)]),forms=[];
  for(const perm of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
   const inversions=perm.reduce((n,p,i)=>n+perm.slice(i+1).filter(v=>v<p).length,0),parity=inversions%2?-1:1;
   for(const sx of [-1,1])for(const sy of [-1,1])for(const sz of [-1,1])if(parity*sx*sy*sz===1){
    const p=points.map(q=>[q[perm[0]]*sx,q[perm[1]]*sy,q[perm[2]]*sz]),mins=[0,1,2].map(i=>Math.min(...p.map(q=>q[i])));
    forms.push(p.map(q=>q.map((n,i)=>n-mins[i]).join(',')).sort().join(';'));
   }
  }return forms.sort()[0];
 }
 function perimeter(a){const has=new Set(a);return a.reduce((p,n)=>{const[x,y]=xy(n);return p+[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>x+dx<0||x+dx>7||y+dy<0||!has.has(cell(x+dx,y+dy))).length;},0);}
 function piecePoints(task,piece){const points=task.kind==='compose'?task.seed.triangle:[[0,0],[3,0],[3,2],[0,2]],r=piece.turn*Math.PI/180,c=Math.round(Math.cos(r)),s=Math.round(Math.sin(r));return points.map(([x,y])=>[piece.x+c*x-s*y,piece.y+s*x+c*y]);}
 const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
 function hull(pts){const p=[...new Map(pts.map(p=>[p.join(','),p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const lower=[],upper=[];for(const v of p){while(lower.length>=2&&cross(lower.at(-2),lower.at(-1),v)<=0)lower.pop();lower.push(v);}for(const v of [...p].reverse()){while(upper.length>=2&&cross(upper.at(-2),upper.at(-1),v)<=0)upper.pop();upper.push(v);}return lower.slice(0,-1).concat(upper.slice(0,-1));}
 const polygonArea=p=>Math.abs(p.reduce((n,a,i)=>{const b=p[(i+1)%p.length];return n+a[0]*b[1]-a[1]*b[0];},0))/2;
 function composition(task,pieces){
  const [a,b]=pieces.map(p=>piecePoints(task,p)),common=a.filter(p=>b.some(q=>eq(p,q))),h=hull([...a,...b]),area=polygonArea(a)+polygonArea(b);
  const sharedEdge=common.length===2&&a.some((p,i)=>common.every(c=>eq(c,p)||eq(c,a[(i+1)%a.length])))&&b.some((p,i)=>common.every(c=>eq(c,p)||eq(c,b[(i+1)%b.length])));
  const valid=sharedEdge&&Math.abs(polygonArea(h)-area)<.001;
  const rectangle=valid&&h.length===4&&h.every((p,i)=>{const q=h[(i+1)%4],r=h[(i+2)%4];return (q[0]-p[0])*(r[0]-q[0])+(q[1]-p[1])*(r[1]-q[1])===0;});
  const lengths=h.map((p,i)=>{const q=h[(i+1)%h.length];return (p[0]-q[0])**2+(p[1]-q[1])**2;}).sort((a,b)=>a-b);
  return {valid,rectangle,signature:lengths.join(','),hull:h};
 }
 const result=(status,code,evidence)=>({status,code,evidence});
 function evaluate(task,route,st){
  const m=st.model,s=task.seed,k=task.kind,f=st.fields;
  const pending=(code='work-needed')=>result('incomplete',code,'none');
  const revise=(code='model-revise')=>result('revise',code,'attempted-representation');
  const match=()=>result('match','model-match','this-representation-only');
  const discuss=(code='explain-discuss')=>result('discuss',code,'recorded-actions-not-understanding');
  const answer=n=>number(st.answer)===n;
  const explain=()=>st.note.trim()?discuss():pending('explanation-needed');
  if(st.error)return revise(st.error);
  if(route==='paper'){
   if(!st.note.trim())return pending('paper-record');
   if(['estimate','capacity','balance','timer'].includes(k)&&(!f.unit||!Number.isFinite(number(f.observed))))return pending('real-record');
   if(k==='capacity'&&!Number.isFinite(number(f.observedB)))return pending('real-record');
   return discuss('real-discuss');
  }
  switch(k){
   case 'estimate':return !f.unit||!Number.isFinite(number(f.estimate))?pending('estimate-needed'):explain();
   case 'length':if(!st.answer.trim())return pending('answer-needed');if(!answer(s.b-s.a))return revise('length-distance');return (route==='ruler'?m.offset===s.a:m.cursor===s.b&&sum(m.path)===s.b-s.a)?match():revise('align-model');
   case 'length-units':return (route==='bundle'?m.metres===Math.floor(s.cm/100)&&m.cm===s.cm%100:number(f.major)===Math.floor(s.cm/100)&&number(f.minor)===s.cm%100)?match():revise('units-revise');
   case 'perimeter':return m.sides.length===4&&answer(2*(s.w+s.h))?match():revise('boundary-revise');
   case 'perimeter-build':{const[a,b]=m.rects;return a.every(n=>n>0)&&b.every(n=>n>0)&&2*sum(a)===s.budget&&2*sum(b)===s.budget&&!eq([...a].sort(),[...b].sort())?explain():revise('two-shapes');}
   case 'area-compare':if(route==='count-both')return m.marked.every(a=>a.length===12)&&answer(12)?explain():revise('cover-both');else {const p=composition(task,m.pieces),h=p.hull,w=Math.max(...h.map(p=>p[0]))-Math.min(...h.map(p=>p[0])),height=Math.max(...h.map(p=>p[1]))-Math.min(...h.map(p=>p[1]));return m.cut&&p.rectangle&&w===s.target[0]&&height===s.target[1]?explain():revise('arrange-pieces');}
   case 'area-tile':return m.unit==='square'&&m.cells.every(n=>n===1)&&m.sawGap&&m.sawOverlap?explain():revise('tile-cover');
   case 'area-grid':return answer(s.full+s.halves/2)&&(route==='count-cells'?m.marked.length===s.full+s.halves:m.pairs.length===s.halves/2)?match():revise('half-units');
   case 'area-build':if(route==='area-rectangles'){const[a,b]=m.rects;return a[0]*a[1]===s.budget&&b[0]*b[1]===s.budget&&!eq([...a].sort(),[...b].sort())?explain():revise('two-shapes');}return m.boards.every(a=>a.length===s.budget&&connected(a))&&gridSignature(m.boards[0])!==gridSignature(m.boards[1])?explain():revise('two-shapes');
   case 'volume':return answer(s.w*s.h*s.layers)&&(route==='layers'?m.marked.length===s.w*s.h*s.layers:number(f.groups)===s.layers&&number(f.each)===s.w*s.h)?match():revise('all-layers');
   case 'volume-build':if(route==='box-dimensions')return m.dims.every(a=>a.reduce((p,n)=>p*n,1)===s.budget)&&!eq([...m.dims[0]].sort(),[...m.dims[1]].sort())?explain():revise('cube-budget');return m.saved&&m.cubes.length===s.budget&&connected3(m.cubes)&&cubeSignature(m.saved)!==cubeSignature(m.cubes)?explain():revise('cube-budget');
   case 'capacity':return m.pours.length>=2&&m.pours.some(p=>p.kind!=='level')&&st.note.trim()?discuss('model-not-real'):pending('capacity-experiment');
   case 'capacity-metric':return m.selected.length===2&&sum(m.selected.map(i=>s.amounts[i]))===s.target?match():revise('capacity-target');
   case 'balance':return m.zeroed&&m.loaded&&m.weights===s.modelUnits?explain():revise('balance-revise');
   case 'mass-metric':return eq(m.order,[0,1,2])&&(route!=='mass-reference'||eq(m.bins,['less','equal','greater']))?explain():revise('mass-revise');
   case 'scale':return number(f.gap)===s.maximum/s.divisions&&answer(s.maximum/s.divisions*s.pointer)&&m.marks.length>=2?match():revise('scale-gaps');
   case 'invariance':return m.records[1]===s.length&&m.records[2]===s.length/2&&f.choice==='same'?explain():revise('units-same-object');
   case 'hour':if(route==='hour-predict'){const t=parseTime(st.answer);return Number.isFinite(t)&&Math.abs(t-s.time)<=10?explain():revise('clock-revise');}if(!m.touched||Math.abs(m.minutes-s.time)>10)return revise('clock-revise');if(!st.answer.trim())return pending('answer-needed');return Math.abs(mod(parseTime(st.answer),720)-s.time)<=10?explain():revise('time-mismatch');
   case 'read':if(route==='clock-copy'){if(!m.touched||m.minutes!==s.time)return revise('clock-revise');if(!st.answer.trim())return pending('answer-needed');}return mod(parseTime(st.answer),720)===s.time?match():revise(route==='clock-copy'?'time-mismatch':'clock-revise');
   case 'set':return m.touched&&m.minutes===s.time?match():revise('clock-revise');
   case 'translate':return (route==='translate-clock'?m.touched&&m.minutes===s.time%720&&m.period==='pm':m.dayHour!==null&&m.dayHour*60+number(f.minute)===s.time&&integer(number(f.minute),0,59))?explain():revise('time-translate');
   case 'time-units':return answer(s.hours*60+s.quarters*15)&&(route==='time-parts'?m.hours===s.hours&&m.quarters===s.quarters:sum(m.path)===s.hours*60+s.quarters*15&&m.path.length>=2)?match():revise('time-units');
   case 'elapsed':return parseTime(st.answer)===s.start+s.duration&&sum(m.path)===s.duration&&m.path.length>=2?match():revise('elapsed-steps');
   case 'timer':return m.elapsed!==null&&!m.running&&Number.isFinite(number(f.estimate))&&st.note.trim()?discuss('timer-discuss'):pending('timer-record');
   case 'polygon':if(route==='construct-polygon'){const p=m.vertices.map(xy);return p.length===4&&hull(p).length===4&&polygonArea(p)===s.w*s.h&&p.every((a,i)=>{const b=p[(i+1)%4];return a[0]===b[0]||a[1]===b[1];})?explain():revise('polygon-revise');}return m.angles.length===4&&m.edges.length===4&&setEqual(m.parallel,['0-2','1-3'])?explain():revise('polygon-revise');
   case 'compose':return m.saved.length===2&&m.saved[0].rectangle&&m.saved[0].signature!==m.saved[1].signature?explain():revise('compose-two');
   case 'solid':return (route==='solid-faces'?setEqual(m.faces[0],[0,1])&&m.faces[1].includes(0):m.cards['two-bases']===0&&m.cards['one-apex']===1&&m.cards['five-faces']===0&&m.cards['four-faces']===1)?explain():revise('solid-revise');
   case 'net':return eq(m.slots,['r3','r4','r5','tri','tri'])&&m.edges.length===4&&m.fold===3?match():revise('net-arrange');
   case 'structure':return m.moves>=3&&st.note.trim()?discuss('structure-discuss'):pending('structure-record');
   case 'congruence':return m.dimension===2&&f.choice==='no'&&m.overlay&&m.turns.some(n=>n>0)?explain():revise('congruence-revise');
   case 'angle':return m.trace===s.degrees&&f.choice==='greater'?match():revise('angle-arc');
   case 'angle-match':return m.degrees===s.degrees&&m.length!==2&&m.turn!==0?explain():revise('angle-opening');
   case 'symmetry':return setEqual(m.axes,['horizontal','vertical'])&&m.axes.every(x=>m.tested.includes(x))?explain():revise('axes-revise');
   case 'reflect':return setEqual(m.cells,s.cells.map(n=>{const[x,y]=xy(n);return cell(7-x,y);}))?match():revise('mirror-distance');
   case 'transform-read':case 'transform-build':{
    const target=transformed(task,{dx:s.dx,dy:s.dy,turn:s.turn,flip:s.flip});if(!eq(transformed(task,m),target))return revise('transform-revise');
    if(k==='transform-read')return f.choice==='turn'?match():revise('transform-name');
    const firstRotation=m.log.findIndex(a=>a.type==='rotate');return firstRotation>=0&&m.log.slice(firstRotation).every(a=>a.type==='rotate')&&m.log.slice(0,firstRotation).every(a=>a.type==='slide')?explain():revise('transform-order');
   }
   case 'grid':return setEqual(m.train,s.train)&&m.tree===s.tree?match():revise('grid-revise');
   case 'map-read':return m.located&&setEqual(m.roads,[s.roadsX[s.library[0]],s.roadsY[s.library[1]]])?match():revise('map-roads');
   case 'route':{const expected=[...Array(s.f1).fill('F'),'R',...Array(s.f2).fill('F')],observed=m.log.flatMap(a=>a.type==='forward'?['F']:a.quarters===1?['R']:['other']);return eq(observed,expected)&&m.x===s.start[0]+s.f2&&m.y===s.start[1]+s.f1&&m.dir===1?match():revise('route-revise');}
   case 'map-create':{
    if(Object.values(m.objects).some(n=>n===null)||m.path[0]!==m.objects.door||m.path.at(-1)!==m.objects.shelf)return revise('map-path');
    if(m.path.includes(m.objects.table)||m.path.some((n,i)=>i&&sum(xy(n).map((v,j)=>Math.abs(v-xy(m.path[i-1])[j])))!==1))return revise('map-path');
    return explain();
   }
  }return pending();
 }
 function solution(task){
  const s=task.seed;switch(task.kind){
   case 'estimate':case 'capacity':case 'balance':case 'timer':return {kind:'real',answer:null};
   case 'length':return {kind:'length',answer:s.b-s.a,steps:[s.a,s.b]};
   case 'length-units':return {kind:'length-units',answer:[Math.floor(s.cm/100),s.cm%100]};
   case 'perimeter':return {kind:'perimeter',answer:2*(s.w+s.h),steps:[s.w,s.h,s.w,s.h]};
   case 'perimeter-build':return {kind:'rectangles',answer:[[2,s.budget/2-2],[3,s.budget/2-3]]};
   case 'area-compare':return {kind:'area-compare',answer:12,pieces:[{x:0,y:0,turn:0},{x:s.target[0]===6?3:0,y:s.target[0]===6?0:2,turn:0}]};
   case 'area-tile':return {kind:'area-tile',answer:s.w*s.h};
   case 'area-grid':return {kind:'area-grid',answer:s.full+s.halves/2};
   case 'area-build':return {kind:'rectangles',answer:[[1,s.budget],[2,s.budget/2]]};
   case 'volume':return {kind:'volume',answer:s.w*s.h*s.layers};
   case 'volume-build':return {kind:'boxes',answer:s.budget===18?[[3,3,2],[6,3,1]]:[[3,2,2],[6,2,1]]};
   case 'capacity-metric':return {kind:'capacity-metric',answer:s.amounts.filter((_,i)=>i!==1)};
   case 'mass-metric':return {kind:'mass-metric',answer:s.grams};
   case 'scale':return {kind:'scale',answer:s.maximum/s.divisions*s.pointer,gap:s.maximum/s.divisions};
   case 'invariance':return {kind:'invariance',answer:[s.length/2,s.length]};
   case 'hour':case 'read':case 'set':case 'translate':return {kind:'clock',answer:clockText(s.time),minutes:s.time};
   case 'time-units':return {kind:'time-units',answer:s.hours*60+s.quarters*15};
   case 'elapsed':{const first=60-s.start%60;return {kind:'elapsed',answer:clockText(s.start+s.duration),path:first<s.duration?[first,s.duration-first]:[Math.floor(s.duration/2),Math.ceil(s.duration/2)]};}
   case 'polygon':return {kind:'polygon',answer:[['0-2','1-3'],4]};
   case 'compose':{const w=s.triangle[1][0],h=s.triangle[2][1];return {kind:'compose',answer:[[{x:0,y:0,turn:0},{x:w,y:h,turn:180}],[{x:0,y:2,turn:0},{x:w,y:2,turn:180}]]};}
   case 'solid':return {kind:'solid',answer:[[0,1],[0]]};
   case 'net':return {kind:'net',answer:['r3','r4','r5','tri','tri']};
   case 'structure':case 'map-create':return {kind:'open',answer:null};
   case 'congruence':return {kind:'congruence',answer:false,dimension:2};
   case 'angle':return {kind:'angle',answer:'greater',quarters:s.degrees/90};
   case 'angle-match':return {kind:'angle-match',answer:s.degrees};
   case 'symmetry':return {kind:'symmetry',answer:['horizontal','vertical']};
   case 'reflect':return {kind:'reflect',answer:s.cells.map(n=>{const[x,y]=xy(n);return cell(7-x,y);})};
   case 'transform-read':case 'transform-build':return {kind:'transform',answer:transformed(task,{dx:s.dx,dy:s.dy,turn:s.turn,flip:s.flip})};
   case 'grid':return {kind:'grid',answer:{train:s.train,tree:s.tree}};
   case 'map-read':return {kind:'roads',answer:[s.roadsX[s.library[0]],s.roadsY[s.library[1]]]};
   case 'route':return {kind:'route',answer:[s.start[0]+s.f2,s.start[1]+s.f1,1]};
  }
 }
 return {generate,initial,reduce,evaluate,solution,clockText,parseTime,transformed,piecePoints,composition,perimeter,cell,xy};
}
