// BQ-417-P02-U01. Synthetic development fixture only. Run from repository root.
// node tests/bq-417-p02.mjs [index.html] [before|after] [optional screenshot directory]
import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {moduleEinsetzen} from '../werkzeug/module.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const [file='index.html',stage='after',out]=process.argv.slice(2);
const before=stage==='before';
const users=[{id:'p_demo',user:'demo',kind:'child'},{id:'p_adult',user:'adult',kind:'adult'}];
const accounts={version:2,users,guardians:[{child:'p_demo',adult:'p_adult'}]};
// R07.31 page 2 · nv0 through nv15. [correct, total, last day, school, goal]
const cases=[
  [11,12,'12-04','10-27','held'],[11,14,'12-08','10-27','held'],[12,15,'12-12','10-27','held'],
  [11,12,'09-04','08-19','held'],[9,13,'09-04','08-19','open'],
  [0,0],[2,3,'12-12'],[5,6,'12-12'],[4,5,'12-12','10-27'],[4,6,'12-12','10-27'],
  [5,6,null],[6,6,'12-10','12-12'],[6,6,'11-25','12-12'],[6,6,'11-24','12-12'],
  [6,8,'12-13','10-27','open'],[8,10,'11-28','10-27','reached']
];
function fixture(i){
  const [right,n,date,school,goal]=cases[i],day=date?'2026-'+date:'',schoolDay='2026-'+school;
  const reached=i===3?'2026-08-28':'2026-11-28',held=i===3?day:'2026-12-04',rule='independent-first.v1';
  const tasks=school?[{day:schoolDay,area:'math',title:'Synthetic rating',std:{'M-N1':i===8||i===9?'M':'C','M-N4':'C'},
    quests:['numbers','combos','wordprob'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}]:[{day:'2026-10-27',area:'math',title:'Synthetic rating',std:{'M-N4':'C'},quests:['combos','wordprob']}];
  const rows=Array.from({length:n},(_,j)=>{
    const correct=goal==='held'?j!==5&&(j<12||j>=n-(right-11)):j<right;
    return [goal==='held'&&j<12?(j<6?reached:held):day,2,+correct,correct];
  });
  const answers=rows.map(([,level,ok,independent])=>({ok:!!ok,independent,level}));
  const trace={rule,total:n,complete:true,first:answers.slice(0,6),recent:answers.slice(-6),checks:[],groups:[]};
  if(goal==='held'||goal==='reached')trace.reached={day:reached,kind:'reached'};
  if(goal==='held')Object.assign(trace,{held:{day:held,rule},checks:answers.slice(6,12)});
  const gaps={closed:goal==='held'?{'M-N1':{by:'app',at:held,schoolDay}}:{},hold:{},active:null,
    journey:goal?{'M-N1':{schoolDay,usedAfter:'',quests:{numbers:trace}}}:{}};
  const attempts=rows.map(([day,level,ok],j)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+j,help:false}));
  return {tasks,data:{name:'Mia',locked:[],ev:{numbers:rows},gaps,attempts:i===10?[]:attempts,due:[]}};
}
const html=moduleEinsetzen(fs.readFileSync(file,'utf8')).replace('/*BQ_KONTEN*/null',JSON.stringify(accounts))
  .replace(/\}\)\(\);\s*<\/script>/,()=>`
  window.syntheticP02=({tasks,data},lang)=>{
    adultUser=APP_ACCOUNTS.users[1];viewUser='demo';parentAccess=true;
    SCHOOL_DATA.p_demo={tasks};state.aboutTab='sheets';state.psubj='maths';
    for(const [key,value] of Object.entries({...data,parentLang:lang}))store.set(key,value);
    show('about');renderSheets();bqPresent(document.getElementById('aboutBody'));
    return [1,2,3].map(n=>glanceTitle('Investigator',{secure:6-n,subjects:2,extending:0}));
  };
})();</script>`);
const browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
try{
  const page=await browser.newPage({timezoneId:'UTC'});
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  await page.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'));
  await page.route('**/*',r=>r.request().url().endsWith('bausteine.css')?r.fulfill({path:'styleguide/bausteine.css'}):
    r.request().resourceType()==='document'?r.fulfill({body:html,contentType:'text/html'}):r.abort());
  await page.goto('http://localhost/index.html');
  if(out)fs.mkdirSync(out,{recursive:true});
  for(const width of [390,1024]){
    await page.setViewportSize({width,height:900});
    for(const lang of ['de','en'])for(const theme of ['light','dark']){
      await page.emulateMedia({colorScheme:theme});
      for(const i of lang==='de'&&theme==='light'?cases.keys():[0]){
        const titles=await page.evaluate(([input,lang])=>window.syntheticP02(input,lang),[fixture(i),lang]);
        await page.evaluate(()=>document.fonts.ready);
        const topic=page.locator('#parent-quest-numbers');
        const id=[width,lang,theme,'nv'+i].join('-');
        console.log(stage,id);
        assert.equal(await topic.count(),1);
        const summary=topic.locator(':scope > summary');
        if(await topic.evaluate(e=>e.open))await summary.click();
        if(i===0){
          const words=lang==='de'?['eine sichere Quest',(before?'2':'zwei')+' sichere Quests','drei sichere Quests']:
            ['one more secure quest',(before?'2':'two')+' more secure quests','three more secure quests'];
          words.forEach((v,j)=>assert.ok(titles[j].includes(v),titles[j]));
          const list=page.locator('.pquests');
          for(const font of ['','130%']){
            await list.evaluate((e,value)=>e.style.fontSize=value,font);
            const positions=await list.evaluate(e=>['numbers','combos','wordprob','round','detective'].map(k=>{
              const row=e.querySelector('#parent-quest-'+k+'>summary'),target=row.querySelector('[data-goal-status]');
              return [row.querySelector('.pqn').getBoundingClientRect().x,target?.getBoundingClientRect().x??null,
                target?.dataset.goalStatus??null,target?.getAttribute('aria-label')??null,row.scrollWidth<=row.clientWidth];
            }));
            assert.deepEqual(positions.map(r=>r[2]),['held','open','open',null,null]);
            assert.ok(positions.every(r=>r[4]&&(!r[2]||r[3])));
            assert.equal(new Set(positions.slice(0,3).map(r=>r[1])).size===1,!before);
            if(!before)assert.ok(positions.every(([x,t])=>x===positions[0][0]&&(t===null||t<x)));
            if(out)await list.screenshot({path:out+'/'+id+'-011'+(font?'large':'')+'.png'});
          }
          await list.evaluate(e=>e.style.fontSize='');
        }
        await summary.click();
        const help=topic.locator('.phelpq>summary');
        const style=()=>help.evaluate(e=>[getComputedStyle(e).fontWeight,getComputedStyle(e,'::after').transform]);
        const closed=await style();
        assert.equal(closed[0],before?'800':'550');
        if(!before)assert.match(closed[1],/^matrix\(0\.7071.*, 0\.7071/);
        const card=await topic.evaluate(e=>{
          const mark=e.querySelector('[data-milestone=school] .qh-level');
          return {outline:mark?.classList.contains('bq-rating-outline'),bg:mark&&getComputedStyle(mark).backgroundColor,
            state:e.querySelector('summary [data-goal-status]')?.dataset.goalStatus,
            need:!!e.querySelector('.ptag.need'),history:e.querySelector('.qh-history').innerText,
            percent:e.querySelector('[data-grade-percent]')?.innerText};
        });
        if(cases[i][4]){
          assert.equal(card.state,cases[i][4]);
          assert.equal(card.outline,before);
          assert.equal(card.bg==='rgba(0, 0, 0, 0)',before);
        }else if(cases[i][3])assert.ok(card.outline);
        assert.equal(card.need,before&&[1,4,9,14].includes(i));
        if([1,4,9,14].includes(i))assert.ok(card.history.includes('Consolidating (C)'));
        if(i===10)assert.match(card.history,/Datum .*nicht bekannt/);
        if(i>=11&&i<=13)assert.equal(card.history.includes('Letzter Übungsstand'),i===13);
        assert.equal(/mindestens 80|at least 80/.test(card.history),i===1||before&&i===14);
        if(i===14){assert.equal(card.percent,'75 %');assert.ok(card.history.includes('M 80%'))}
        if(out)await topic.screenshot({path:out+'/'+id+'.png'});
        await help.click();
        assert.ok(await topic.locator('.phelpq-body').isVisible());
        assert.notDeepEqual(await style(),closed);
        await help.click();
        assert.ok(!await topic.locator('.phelpq-body').isVisible());
        assert.deepEqual(await style(),closed);
      }
    }
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close()}
