// Build a synthetic WK fixture from the real candidate consent module, never from a browser bridge mock.
import fs from 'node:fs';
const module = fs.readFileSync(new URL('../src/module/evaluation-consent.mjs', import.meta.url), 'utf8').replace(/^export /gm, '');
const output = process.argv[2];
if (!output) throw new Error('Provide the synthetic HTML output path.');
const script = `
const raw='Avery Stone and Jamie Vale\\nMr. Birch and Ms Reed\\nTeacher: Casey North\\nExplain the diagram C';
const profiles=[{name:'Avery',lastName:'Stone'},{name:'Jamie',lastName:'Vale'}];
const catalog=[{code:'SYN-1',subject:'Maths',de:'Synthetisches Kriterium',en:'Synthetic criterion',quest:true}];
const bridge=window.webkit.messageHandlers.bigQuestEvaluation;
let active=true,consent,lastTicket;
const call={async postMessage(body){const value=await bridge.postMessage(body);if(body.action==='prepare')lastTicket=value.ticket;return value;}};
Object.defineProperty(window,'bigQuestEvaluationForm',{value:Object.freeze({authorized:(c,e,s)=>!!consent?.authorized(c,e,s)})});
const context='synthetic-parent-child-context',evaluation='synthetic-evaluation-one';
const assert=(ok,message)=>{if(!ok)throw new Error(message);};
async function rejected(action){let caught=false;try{await action();}catch(e){caught=true;}assert(caught,'A negative native call was accepted');}
function fresh(id=evaluation){active=true;consent=createEvaluationConsent({bridge:call,context,evaluation:id,profiles,catalog,isCurrent:()=>active});document.querySelector('textarea').value=consent.review(raw);}
window.runDenied=async()=>{await rejected(()=>bridge.postMessage({action:'prepare',context,evaluation,source:raw,catalog}));return true;};
window.runProof=async()=>{
 fresh();
 await rejected(()=>bridge.postMessage({source:raw}));
 await rejected(()=>bridge.postMessage({action:'send',context,evaluation,ticket:'missing-permission'}));
 await rejected(()=>bridge.postMessage({action:'prepare',context,evaluation,source:raw,catalog}));
 const text=document.querySelector('textarea');text.value=consent.edit(text.value+'\\nChecked locally.');
 const checked=text.value;
 for(const name of ['Avery','Stone','Jamie','Vale','Birch','Reed','Casey','North'])assert(!checked.includes(name),'Name leaked in review: '+name);
 let result,done;
 document.querySelector('button').onclick=()=>{done=consent.confirm().then(value=>result=value);};
 document.querySelector('button').click();await done;
 assert(result.criteria[0].rating==='C','Original criterion/rating was lost');
 await rejected(()=>consent.confirm());
 await rejected(()=>bridge.postMessage({action:'send',context,evaluation,ticket:lastTicket}));
 fresh('synthetic-evaluation-two');
 await rejected(()=>bridge.postMessage({action:'send',context,evaluation:'synthetic-evaluation-two',ticket:lastTicket}));
 await rejected(()=>bridge.postMessage({action:'prepare',context,evaluation:'synthetic-evaluation-two',source:checked,catalog}));
 let pending=consent.confirm();consent.cancel();await rejected(()=>pending);
 fresh('synthetic-evaluation-three');pending=consent.confirm();active=false;await rejected(()=>pending);
 const frame=document.createElement('iframe');frame.srcdoc='<script>window.webkit.messageHandlers.bigQuestEvaluation.postMessage({action:"prepare",context:"synthetic-parent-child-context",evaluation:"synthetic-evaluation-frame",source:"RAW SUBFRAME",catalog:[{code:"SYN-1",subject:"Maths",de:"Synthetic",en:"Synthetic",quest:true}]}).then(()=>parent.postMessage("BAD-FRAME","*"),()=>parent.postMessage("BLOCKED-FRAME","*"));<'+ '/script>';
 const frameResult=new Promise(resolve=>window.addEventListener('message',e=>{if(e.source===frame.contentWindow)resolve(e.data);},{once:true}));document.body.append(frame);assert(await frameResult==='BLOCKED-FRAME','Subframe escaped policy');
 return {checked,negativeCases:10,synthetic:true};
};
`;
fs.writeFileSync(output, '<!doctype html><meta charset="utf-8"><title>Synthetic native consent proof</title><textarea aria-label="Reviewed synthetic evaluation"></textarea><button>Agree and send to Claude</button><script>'+module+'\n'+script+'</script>');
