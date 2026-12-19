import {openFixture,cases} from './f017-fixture.mjs';
import assert from 'node:assert/strict';
const ids=process.argv.slice(2),markers=['M','C','M','M','C','–','–','M','M','C','M'];
for(const id of ids.length?ids:Object.keys(cases)){
 const f=await openFixture({id}),p=f.page;
 try{
  const check=(name,got,wanted=true)=>{try{assert.deepEqual(got,wanted);console.log('PASS',id,name)}catch{console.log('FAIL',id,name,JSON.stringify({got,wanted}));process.exitCode=1}};
  const tile=p.locator('#pWhere [data-psubj=maths]'),q=p.locator('#parent-quest-numbers'),row=q.locator(':scope>summary');
  const actual=[markers[Object.keys(cases).indexOf(id)],'E','RS','C','–'];
  check('counts',await p.locator('button.psubject .bq-muted').allTextContents(),['5 von 10 Quests','3 von 3 Quests','4 von 4 Quests','1 von 1 Quest','0 von 2 Quests'].map(s=>s+' zum Üben freigegeben'));
  check('zero has no empty meter',await p.locator('button[data-psubj=reading] .pdots').count(),0);
  check('arrow at title',await tile.evaluate(t=>{const a=t.querySelector('.pnav-arrow').getBoundingClientRect(),b=t.querySelector('strong').getBoundingClientRect();return Math.abs(a.top+a.height/2-b.top-b.height/2)<1}));
  check('legend',/Grau · Noch keine Einstufung/.test(await p.locator('#pWhere').innerText()));
  check('overview',await tile.locator('.pdots i').allTextContents(),actual);
  check('from school',await tile.locator('.school-base').count(),id==='Z10'?1:0);
  check('E-W1',await p.locator('.psubject[data-psubj=english] .school-base').count(),3);
  const position=await tile.evaluate(e=>{e.scrollIntoView({block:'center'});e.focus({preventScroll:true});return scrollY});
  await p.keyboard.press('Enter');await row.waitFor();
  check('topics',await p.locator('.pquests>h2').allTextContents(),['Themen']);
  check('order',await p.locator('.pquests .pqn').allTextContents(),['Time & Numbers','Rounding Road','Number Combinations','Word Problems','Data Detective']);
  check('row marks',await p.locator('.pquest > summary .bq-quest-mark').allTextContents(),actual);
  check('row source',await row.locator('.bq-quest-mark--outline').count(),id==='Z10'?1:0);
  check('normal type',await row.evaluate(el=>{const t=el.querySelector('.pqn')||el;return getComputedStyle(t).fontWeight==='400'&&getComputedStyle(t).textDecorationLine==='none'&&el.offsetHeight>=44&&el.offsetHeight<=46}));
  await row.focus();const start=await row.evaluate(e=>e.getBoundingClientRect().top);
  for(const [key,state] of [['Enter',true],['Space',false]]){
    await p.keyboard.press(key);
    check(key,await row.evaluate((e,y)=>[e.parentNode.open,document.activeElement===e,Math.abs(y-e.getBoundingClientRect().top)<2],start),[state,true,true]);
  }
  await p.locator('#pBack').click();await tile.waitFor();
  check('restore overview',await tile.evaluate((t,y)=>[document.activeElement===t,Math.abs(scrollY-y)<2],position),[true,true]);
  check('restored markers',await tile.locator('.pdots i').allTextContents(),actual);
  if(id==='Z01'){
   const all=['numbers','round','combos','wordprob','detective','times','fractions','area','elapsed','mass'];
   const rows=Array.from({length:6},()=>['2026-12-12',2,0,false]);
   await f.seed({locked:[],unlocked:all,ev:Object.fromEntries(all.map(k=>[k,rows]))});
   await p.setViewportSize({width:320,height:800});
   await p.addStyleTag({content:':root {font-size:24px!important;--bq-font-size:24px!important}'});
   check('ten RS at 320',await tile.evaluate(t=>{const marks=[...t.querySelectorAll('.pdots i')];return marks.length===10&&marks.every(e=>e.textContent==='RS'&&e.clientWidth>=e.scrollWidth-1)&&t.scrollWidth<=t.clientWidth+1}));
  }
  check('no page errors',f.errors,[]);
 }finally{await f.close()}
}
