import {resolve} from 'node:path';
import assert from 'node:assert/strict';

// F-018 · scores at grade level, oldest first. Same prefix across each transition.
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
  return {tasks,data:{name:'Mia',ev:{numbers:rows},gaps,attempts,due:[]}};
}

export async function openFixture({root=process.cwd(),id}){
  const {evidenceFixture}=await import(resolve(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
  const {expand}=await import(resolve(root,'tests/paket-s-teil3-schritt1-hilfen.mjs'));
  const {elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
  const cleanup=[],close=async()=>{while(cleanup.length)await cleanup.pop()()};
  try{
    const {tasks,data}=input(id);
    const {page,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks,
      anpassen:html=>html.replace('function assessQuest(k){','window.__renderF018=renderSheets;function assessQuest(k){')});
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
    const card=page.locator('#parent-quest-numbers'),prefix=gapsKey.slice(0,-4);
    await page.evaluate(({data,prefix})=>{
      for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
    },{data,prefix});
    await page.locator('[data-psubj=maths]').click();
    let language='de';
    async function show({lang='de',theme='light',viewport={width:820,height:1100},fontScale=1}={}){
      const code=lang.startsWith('en')?'en':'de';
      await page.setViewportSize(viewport);
      await page.emulateMedia({colorScheme:theme});
      if(language!==code)await elternMenueAktion(page,'.phdr [data-plang="'+code+'"]');
      language=code;
      await page.evaluate(()=>window.__renderF018());
      await expand(page,'#parent-quest-numbers');
      await card.evaluate((el,factor)=>{
        for(const d of el.querySelectorAll('details'))d.open=false;
        if(factor!==1){
          const els=[el,...el.querySelectorAll('*')],sizes=els.map(e=>parseFloat(getComputedStyle(e).fontSize));
          els.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*factor+'px','important'));
        }
      },fontScale);
      assert.deepEqual(errors,[]);
      return card;
    }
    return {page,show,close,errors};
  }catch(e){await close();throw e}
}
