// Actual assembled product + existing dynamic synthetic account transport.
import {readFile} from 'node:fs/promises';
import {styledFixture,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion} from './app-hilfen.mjs';
export {expand,elternSeite,elternMenueAktion};
export const part2Raw=await readFile(new URL('../index.html',import.meta.url),'utf8');
export const part2Source=part2Raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__part2={draft:()=>schoolEvaluationDraft,schoolFiltered,schoolData,dayKey,focusManualMode,practiceClosedGoalsHTML,schoolListHTML,schoolEvaluationPayload,remap:evUebRemapCandidates};})();</script>`);
export const part2Fixture=(t,options={})=>styledFixture(t,{...options,source:part2Source});
export const schoolEvents=p=>p.evaluate(()=>Object.keys(localStorage).filter(k=>/^bq2_p_[^_]+__events$/.test(k)).flatMap(k=>JSON.parse(localStorage.getItem(k)||'[]')).filter(e=>e.type==='school_evaluation'));
export const learningState=p=>p.evaluate(()=>JSON.stringify(Object.fromEntries(['attempts','total','gaps','starLedger','sheets','tried'].map(k=>[k,window.__step2.read(k,null)]))));
export async function fillManual(p,{title='Synthetic Part2 evaluation',rating='C',standard='M-N1'}={}){
 const form=p.locator('#pSchoolEvaluation');await form.locator('[name="title"]').fill(title);await form.locator('[name="day"]').fill(new Date().toISOString().slice(0,10));await form.locator('[name="doc-area"]').selectOption('maths');
 for(const [key,value]of[['goal','Synthetic original learning goal.'],['instructions','Synthetic original instructions <literal>.'],['feedback','Synthetic original teacher feedback.']])await form.locator('[name="doc-'+key+'"]').fill(value);
 await form.locator('[data-doc-criterion="0"]').fill('Synthetic original place-value criterion.');await form.locator('[data-doc-rating="0"]').selectOption(rating);await form.locator('[data-doc-standard="0"]').selectOption(standard);
}
export async function sourceStub(p,{fail=false}={}){await p.evaluate(fail=>{
 window.__part2Messages=[];window.__part2SourceFail=fail;window.__part2Hold=null;
 window.bigQuestNativeImport={evaluationProtocol:'consent.v1',label:{en:'From Toddle',de:'Aus Toddle'}};
 window.webkit={messageHandlers:{bigQuestEvaluation:{async postMessage(m){window.__part2Messages.push(m);if(m.action==='prepare'){if(!window.bigQuestEvaluationForm.authorized(m.context,m.evaluation,m.source))throw Error('Synthetic unauthorized send');return{ticket:'synthetic-once'};}if(m.action==='send'){if(window.__part2Hold)await window.__part2Hold;if(window.__part2SourceFail)throw Error('Synthetic unavailable transport');return{title:'Synthetic source evaluation',date:new Date().toISOString().slice(0,10),goal:'Synthetic source goal',instructions:'Synthetic source instructions',feedback:'Synthetic source feedback',criteria:[{criterion:'Synthetic source place-value criterion',rating:'C',standard:'M-N1',evidence:'Synthetic exact source evidence'}]};}}}}};
 },fail);}
export async function seedSchool(p){const day=new Date().toISOString().slice(0,10);await p.evaluate(day=>{window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic Part2 school original',std:{'M-N1':'C','M-N3':'M','M-N4':'RS'},quests:['numbers','round','wordprob'],focusNext:['wordprob'],rubric:[{crit:'Synthetic criterion',teacher:'C',self:'M'}],good:{de:'Synthetische Originalstärke.',en:'Synthetic original strength.'},next:{de:'Synthetischer Originalschritt.',en:'Synthetic original next step.'}},{day,area:'english',title:'Synthetic Part2 English original',std:{'E-W1':'M'},quests:['opinion']}]}});window.__step2.renderSheets();},day);}
export async function seedRemap(p){return p.evaluate(()=>{const target=window.__step2.schoolEvaluationTarget(),payload={child:target.id,evaluation:crypto.randomUUID(),revision:crypto.randomUUID(),title:'Synthetic Part2 remapping',day:new Date().toISOString().slice(0,10),assessment:{area:'math',goal:'Synthetic retained goal',instructions:'Synthetic retained instructions',feedback:'Synthetic retained feedback',criteria:[{criterion:'Rounds to the nearest 10, 100 and 1,000',rating:'C',evidence:'Synthetic original remap evidence',standard:'none'},{criterion:'Synthetic no matching area',rating:'M',evidence:'Synthetic original unmatched evidence',standard:'none'}]}};if(!window.__step2.eventHook('school_evaluation',payload,target.id))throw Error('Synthetic remap event rejected');window.__step2.renderSheets();return{evaluation:payload.evaluation,revision:payload.revision};});}
// Actual immutable Guide in its own document; only the original preset and disclosure controls are used.
export async function part2Guide(t,browser){
 const http=await import('node:http'),path=await import('node:path'),root=new URL('../',import.meta.url).pathname;
 const server=http.createServer(async(req,res)=>{const file=path.resolve(root,'.'+new URL(req.url,'http://127.0.0.1').pathname);if(!file.startsWith(root+'styleguide/')){res.writeHead(404);res.end();return;}try{res.setHeader('content-type',({'.html':'text/html','.js':'text/javascript','.css':'text/css'}[path.extname(file)]||'application/octet-stream'));res.end(await readFile(file));}catch{res.writeHead(404);res.end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(()=>server.close());const base='http://127.0.0.1:'+server.address().port;
 const context=await browser.newContext({viewport:{width:390,height:1100},locale:'de-DE'});t.after(()=>context.close());await context.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort());const p=await context.newPage();await p.goto(base+'/styleguide/index.html#alle');for(const[name,value]of[['preset','peter'],['parentHead','child'],['theme','system'],['device','desktop']])await p.locator('[name="'+name+'"]').evaluate((e,value)=>{e.value=value;e.dispatchEvent(new Event('input',{bubbles:true}));},value);await p.evaluate(()=>document.fonts.ready);
 // Keep the executed Stand 6 scenes, with exactly the Stand 7 arrow rules.
 const arrows=(await readFile(root+'styleguide/stand-7/stand7.css','utf8')).split('\n').filter(line=>line.startsWith('.bq :is(.bq-inline-disclosure,'));
 if(arrows.length!==3)throw Error('Stand 7 disclosure reference changed');
 await p.addStyleTag({content:arrows.join('\n')+'\n.bq .bq-plain-disclosure>summary>span[aria-hidden=true]:last-child{display:none}'});
 return p;
}
