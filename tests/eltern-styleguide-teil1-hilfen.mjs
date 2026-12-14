// Isolated synthetic retained product evidence; account credentials stay ephemeral.
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternMenueAktion,browserStarten} from './app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';
import {randomBytes} from 'node:crypto';
const day='2026-11-18';
export async function evidenceFixture(t,width=530,{tasks,anpassen}={}){
 const codes=[randomBytes(8).toString('hex'),randomBytes(8).toString('hex')],password=randomBytes(20).toString('hex');
 const users=[await konto('synthetic-proof-kid','student',codes[0]),await konto('synthetic-proof-pa','parent',codes[1],{kinder:['synthetic-proof-kid']})];
 const school={version:1,kinder:{'synthetic-proof-kid':{asOf:day,tasks:[{day,area:'math',title:'Synthetic learning evidence',std:{'M-N1':'C','M-N3':'C','M-N4':'RS'},quests:['numbers','round','combos','wordprob'],next:{de:'Synthetischer nächster Schritt.',en:'Synthetic next step.'},focusNext:['wordprob'],atlHeading:'Synthetic further assessments',atl:{'Synthetic self-management':'Ind.'}}]}}};
 if(tasks)school.kinder['synthetic-proof-kid']={asOf:tasks[0]?.day||day,tasks};
 const server=await kontenServer({users},{schule:school,anpassen});t.after(()=>server.close());const browser=await browserStarten();t.after(()=>browser.close());
 const f=await oeffnen(browser,server,{viewport:{width,height:1000},hasTouch:true,isMobile:true}),p=f.page;t.after(()=>f.ctx.close());
 await anmelden(p,'student','synthetic-proof-kid',codes[0]);await passwortSetzen(p,password);await p.locator('#home:not([hidden])').waitFor();
 await p.locator('#profileBtn').click();await p.locator('#pfName').fill('Synthetic Child');await p.locator('#pfSave').click();
 const key=server.konten.users.find(x=>x.user==='synthetic-proof-kid').id;
 // Existing test fixture exposes the current child's storage key internally; never print it.
 await p.evaluate(({day,key})=>{
  const answer=(ok,independent)=>({ok,independent,level:2});
  const trace=(kind)=>({rule:'independent-first.v1',total:18,complete:true,first:[1,0,1,0,1,0].map(x=>answer(!!x,!!x)),recent:[1,1,1,1,1,0].map(x=>answer(!!x,!!x)),checks:kind==='waiting'?[]:[true,false,null,true,true,true].map(x=>answer(x===true,x)),groups:kind==='held'?[Array.from({length:6},(_,i)=>answer(i<3,i<3))]:[],...(kind==='waiting'?{}:{reached:{day,kind:'reached'}}),...(kind==='held'?{checks:[true,true,true,true,true,false].map(x=>answer(x,x)),held:{day,rule:'independent-first.v1'},later:[answer(false,false)]}:{})});
  const data={closed:{'M-N3':{at:day,by:'app',schoolDay:day}},hold:{},active:'M-N4',journey:{'M-N1':{schoolDay:day,usedAfter:'',quests:{numbers:trace('waiting')}},'M-N3':{schoolDay:day,quests:{round:trace('held')}},'M-N4':{schoolDay:day,usedAfter:'',quests:{combos:trace('waiting'),wordprob:trace('active')}}}};
  localStorage.setItem('bq2_'+key+'__gaps',JSON.stringify(data));
 },{day,key});
 await p.locator('#adultBtn').click();await anmelden(p,'adult','synthetic-proof-pa',codes[1]);await passwortSetzen(p,password);await p.locator('#pMenu').waitFor();
 await elternMenueAktion(p,'.phdr [data-plang="de"]');return {...f,errors:f.fehler,gapsKey:'bq2_'+key+'__gaps'};
}
