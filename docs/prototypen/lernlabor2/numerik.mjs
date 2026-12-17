// Pure task generation, model transitions and assessment are separate from the shell.
// Reuses the existing V12 exchange reducer through the injected legacy helper.
export function createNumerikModule(legacy){
 const copy=x=>JSON.parse(JSON.stringify(x));
 const value=counts=>counts.reduce((sum,n,i)=>sum+n*[100,10,1][i],0);
 const sum=path=>path.reduce((a,b)=>a+b,0);
 function generate(typeId,variant=0){
  if(typeId==='place-exchange'){
   const counts=variant===0?[2,3,13]:[1,2,11];
   return {id:`${typeId}:${variant}`,typeId,variant,goalId:'place-value-and-regrouping',seed:{counts},routes:['material','table'],defaultRoute:'material'};
  }
  if(typeId==='own-jumps'){
   const [start,change]=variant===0?[24,18]:[16,7];
   return {id:`${typeId}:${variant}`,typeId,variant,goalId:'addition-and-decomposition',seed:{start,change,axis:[0,80]},routes:['jumps','write'],defaultRoute:'jumps'};
  }
  throw new Error(`Unknown numeric task type ${typeId}`);
 }
 function initial(task,route){
  if(!task.routes.includes(route))throw new Error(`Route ${route} does not belong to ${task.id}`);
  if(route==='material')return {model:{counts:copy(task.seed.counts),touched:false,last:null},answer:'',history:[]};
  if(route==='table')return {counts:['','',''],answer:''};
  if(route==='jumps')return {path:[],draft:'',answer:'',error:null};
  return {answer:'',method:''};
 }
 function reduce(task,route,previous,action){
  const state=copy(previous);
  if(action.type==='answer'){state.answer=action.value;return state;}
  if(route==='material'&&action.type==='exchange'){
   const model=legacy.step('place-value',state.model,action.operation,action.index);
   if(JSON.stringify(model.counts)!==JSON.stringify(state.model.counts)){
    state.history.push(copy(state.model));state.model=model;
   }
  }else if(route==='material'&&action.type==='undo'){
   if(state.history.length)state.model=state.history.pop();
  }else if(route==='table'&&action.type==='count')state.counts[action.index]=action.value;
  else if(route==='write'&&action.type==='method')state.method=action.value;
  else if(route==='jumps'){
   if(action.type==='draft'){state.draft=action.value;state.error=null;}
   if(action.type==='append'){
    const raw=state.draft.replace(/−/g,'-'),n=Number(raw),next=task.seed.start+sum(state.path)+n;
    if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(n)||n===0)state.error='jump-number';
    else if(n < -40||n > 40||next < task.seed.axis[0]||next > task.seed.axis[1])state.error='jump-range';
    else if(state.path.length>=12)state.error='jump-limit';
    else {state.path.push(n);state.draft='';state.error=null;}
   }
   if(action.type==='undo'){state.path.pop();state.error=null;}
  }
  return state;
 }
 function evaluate(task,route,state){
  const answer=state.answer.trim();
  if(!/^\d+$/.test(answer))return {status:'incomplete',code:'answer-needed',evidence:'none'};
  const expected=task.typeId==='place-exchange'?value(task.seed.counts):task.seed.start+task.seed.change;
  if(Number(answer)!==expected)return {status:'revise',code:'answer-revise',evidence:'result'};
  if(route==='material'||route==='table'){
   const counts=route==='material'?state.model.counts:state.counts;
   if(counts.some(n=>String(n)===''||!/^\d+$/.test(String(n))))return {status:'incomplete',code:'table-needed',evidence:'result'};
   if(value(counts.map(Number))!==expected)return {status:'revise',code:'table-value',evidence:'result'};
   if(counts.some(n=>Number(n)>=10))return {status:'revise',code:Number(counts[2])>=10?'regroup-ones':Number(counts[1])>=10?'regroup-tens':'regroup-needed',evidence:'result'};
   return {status:'match',code:'place-match',evidence:route==='material'?'exchange-and-result':'table-and-result'};
  }
  if(route==='jumps'){
   if(state.path.length<2)return {status:'revise',code:state.path.length===1&&state.path[0]===18?'two-jumps-18':'two-jumps',evidence:'result'};
   if(sum(state.path)!==task.seed.change)return {status:'revise',code:'jumps-total',evidence:'path-and-result'};
   return {status:'match',code:'jumps-match',evidence:'path-and-result'};
  }
  if(!state.method.trim())return {status:'incomplete',code:'method-needed',evidence:'result'};
  return {status:'discuss',code:'write-discuss',evidence:'result-checked-method-unassessed'};
 }
 function solution(task){
  if(task.typeId==='place-exchange'){
   const counts=copy(task.seed.counts),steps=[];
   for(let index=2;index>0;index--)while(counts[index]>=10){counts[index]-=10;counts[index-1]++;steps.push({index,counts:copy(counts)});}
   return {kind:'exchange',steps,counts,answer:value(counts)};
  }
  const {start,change}=task.seed,path=[];let remaining=change,cursor=start;
  while(remaining>0){const jump=Math.min(remaining,10-cursor%10);path.push(jump);cursor+=jump;remaining-=jump;}
  const extra=Math.ceil(change/10)*10-change;
  return {kind:'jumps',path,points:path.reduce((points,n)=>[...points,points.at(-1)+n],[start]),compensation:extra>0&&extra<=2?[change+extra,-extra]:null,answer:start+change};
 }
 return {generate,initial,reduce,evaluate,solution,value,sum};
}
