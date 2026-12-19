import {resolve} from 'node:path';
import assert from 'node:assert/strict';

// F-017 · synthetic scores following the eleven F-018 drill-down states, scores at grade level, oldest first. Same prefix across each transition.
export const cases={
  Z01:'011111111111', Z02:'01111111111100', Z03:'011111111111001',
  Z04:'011111111111', Z05:'0011110011111', Z07:'', Z08:'110', Z09:'111110',
  Z10:'11110', Z11:'111100', Z12:'111110'
};
export function input(id){
  const n=Number(id.slice(1)),pause=n===4||n===5,school=n<=5?'C':n===10||n===11?'M':null;
  const schoolDay=pause?'2026-08-19':'2026-10-27',reached=pause?'2026-08-28':'2026-11-28',confirmed=pause?'2026-09-04':'2026-12-04';
  const good=n<=5?{de:'Mia kann vierstellige Zahlen lesen. Die Lehrkraft empfiehlt, Zahlen wie 4.052 mit einer Stellenwerttafel zu üben.',en:'Mia can read four-digit numbers. The teacher recommends using a place-value chart to practice numbers like 4,052.'}
    :{de:'Mia liest und schreibt vierstellige Zahlen und erklärt, welchen Wert jede Ziffer hat.',en:'Mia reads and writes four-digit numbers and explains what each digit is worth.'};
  const tasks=school?[{day:schoolDay,area:'math',std:{'M-N1':school},title:'Time & Numbers',quests:['numbers'],good}]:[];
  const stamp=i=>n===12?null:n>=7||i>=14?'2026-12-12':i<6?reached:i<12||pause?confirmed:'2026-12-08';
  const rows=[...cases[id]].map((bit,i)=>[stamp(i),2,Number(bit),bit==='1']);
  const attempts=n===12?[]:rows.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false}));
  if(n<=5)for(const flag of ['hintShown','exampleShown'])attempts.splice(1,0,{...attempts[0],attempt:2,[flag]:true});
  const held=n<=4,rule='independent-first.v1';
  const seq=rows.map(([,level,ok,independent])=>({level,ok:!!ok,independent}));
  const trace={rule,total:seq.length,complete:true,first:seq.slice(0,6),recent:seq.slice(-6),checks:held?seq.slice(6,12):[],groups:[],
    ...(held?{reached:{day:reached,kind:'reached'},held:{day:confirmed,rule},later:seq.slice(12)}:{})};
  const gaps={hold:{},active:null,closed:held?{'M-N1':{by:'app',at:confirmed,schoolDay}}:{},
    journey:school==='C'?{'M-N1':{schoolDay,usedAfter:'',quests:{numbers:trace}}}:{}};
  const graded=(bits,level=2)=>[...bits].map(b=>['2026-12-12',level,+b,b==='1']);
  const ev={numbers:rows,round:[...graded('111111'),...graded('1111',3)],combos:graded('110000'),wordprob:graded('11111100'),units:graded('111110')};
  tasks.push({day:'2026-10-27',area:'english',std:{'E-W1':'M'},title:'Writing',quests:['opinion','sentences','examples']},
    {day:'2026-10-27',area:'math',std:{'M-N4':'C'},title:'Word Problems',quests:['wordprob','combos']});
  return {tasks,data:{ev,locked:['library','poetry','times','fractions','area','elapsed','mass'],unlocked:['opinion','sentences','examples','words','anleitung','graphs','units','forces','detective'],name:'Mia',gaps,attempts,due:[]}};
}

export async function openFixture({root=process.cwd(),id='Z01'}={}){
  const {evidenceFixture}=await import(resolve(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
  const {elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
  const cleanup=[],close=async()=>{while(cleanup.length)await cleanup.pop()()};
  try{
    const {tasks,data}=input(id);
    const {page,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks,
      anpassen:html=>html.replace('function assessQuest(k){','window.__f17={renderSheets,assessQuest};function assessQuest(k){')});
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
    const card=page.locator('#parent-quest-numbers'),prefix=gapsKey.slice(0,-4);
    async function seed(patch){
      await page.evaluate(({data,prefix})=>{
        for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
        window.__f17.renderSheets();
      },{data:patch,prefix});
    }
    await seed(data);
    let language='de';
    async function show({lang='de',theme='light',viewport={width:820,height:1100},fontScale=1,view='overview'}={}){
      const code=lang.startsWith('en')?'en':'de';
      await page.setViewportSize(viewport);
      await page.emulateMedia({colorScheme:theme});
      if(language!==code)await elternMenueAktion(page,'.phdr [data-plang="'+code+'"]');
      language=code;
      await page.evaluate(()=>window.__f17.renderSheets());
      if(view==='overview'&&await card.count()){
        await page.locator('#pBack').click();
        await page.locator('#pWhere').waitFor();
      }
      if(view!=='overview'){
        if(!await card.count())await page.locator('[data-psubj=maths]').click();
        if((await card.evaluate(e=>e.open))!==(view==='open'))await card.locator(':scope>summary').click();
      }
      const target=view==='overview'?page.locator('#pWhere'):page.locator('.pquests');
      if(fontScale!==1)await target.evaluate((el,factor)=>{
        const els=[el,...el.querySelectorAll('*')],sizes=els.map(e=>parseFloat(getComputedStyle(e).fontSize));
        els.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*factor+'px','important'));
      },fontScale);
      assert.deepEqual(errors,[]);
      return view==='open'?card:target;
    }
    return {page,show,seed,close,errors,data};
  }catch(e){await close();throw e}
}
