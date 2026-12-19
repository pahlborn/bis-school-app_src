import {appServer,browserStarten,appOeffnen} from './base/tests/app-hilfen.mjs'
import {newEvent,checkEvent} from './base/src/module/ereignisse.mjs'
import {derive} from './base/src/module/ableitung.mjs'
import assert from 'node:assert/strict'
const D='2026-11-19',P='2026-11-18',now=Date.parse('2026-11-20T12:00Z')
const data={asOf:D,tasks:[{day:D,area:'math',title:'Synthetic',std:{'M-N1':'C'},quests:['numbers'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]}
const server=await appServer({anpassen:h=>h.replace('const schoolData = () => {','const schoolData = () => { if(window.school)return window.school;').replace(/\}\)\(\);\s*<\/script>/,`window.lexa=(lang,data,st)=>{window.school=data; for(const key of ['ev','attempts','gaps'])store.set(key,st[key]|| (key==='attempts'?[]:{}));store.set(langKey(),lang); store.set('name','Test'); const root=document.createElement('section');root.className='pquest';root.lang=lang;root.innerHTML=parentQuestProof('numbers',assessQuest('numbers'),parentGoalProof('numbers'))+parentManualHTML('practice-focus');document.body.replaceChildren(root);};})();</script>`)})
const browser=await browserStarten()
try{
console.log(browser.version())
for(const mode of ['zero','one','same','prior','repeat','before','fake','six','held']){
const list=[]
function add(type,payload,at,device='d_test'){
const e=newEvent({type,payload,author:'p_kind',device,at:new Date(at).toISOString()},{rand:n=>new Uint8Array(n).fill(list.length+1)})
assert.deepEqual(checkEvent(e),[]);list.push(e)}
add('school_import',{asOf:D,data},D+'T00:01Z')
const q={world:'numbers',kind:'type',prompt:'Synthetic sheet item',answer:'4',level:2}
add('sheet_created',{sheet:'s1',day:P,no:1,items:[{q}],writing:'en'},P+'T16:00Z')
const result=(day,res,at,device)=>add('sheet_result',{sheet:'s1',index:0,res,day,qid:'sheet-q'},at,device)
if(!['zero','fake','six','held'].includes(mode))result(mode==='before'?P:D,'no',D+'T00:02Z','d_east')
if(['same','prior','repeat','before'].includes(mode))result(mode==='same'||mode==='before'?D:P,mode==='repeat'?'no':'ok',D+'T00:03Z','d_west')
for(let i=0;i<(mode==='six'?6:mode==='held'?12:0);i++)add('answer',{day:D,skill:'numbers',level:2,attempt:1,ok:true,qid:'q'+i,help:false},Date.parse(D+'T00:10Z')+i*1000)
const st=derive(list,{now}); assert.deepEqual(st,derive([...list].reverse(),{now}))
if(mode==='fake')st.gaps.journey={'M-N1':{schoolDay:D,usedAfter:'',quests:{numbers:{rule:'independent-first.v1',total:0,first:[],recent:[],checks:[],groups:[],complete:true}}}}
console.log(mode,st.ev?.numbers,st.gaps.journey?.['M-N1']?.quests.numbers?.total)
for(const lang of ['en','de']){
const {ctx,page,fehler}=await appOeffnen(browser,server.url,{zeit:now,viewport:{width:1280,height:900}})
await page.evaluate(([lang,data,st])=>window.lexa(lang,data,st),[lang,data,st])
const root=page.locator('[data-part=proof]'),stage=root.locator('[data-stage="2"]')
await root.locator('summary').click({timeout:3000})
assert(await stage.isVisible())
console.log(lang,await root.locator('summary').ariaSnapshot(),await stage.innerText(),await stage.ariaSnapshot(),await root.locator('.pjourney-mini > span').nth(1).getAttribute('class'))
if(mode==='prior'||mode==='zero'){await root.screenshot({path:'lexa-'+mode+lang+'.png'});console.log(await root.ariaSnapshot())}
if(mode==='prior'){for(const s of await page.locator('[data-learning-goals] summary').all())await s.click({timeout:3000});console.log(await page.locator('[data-learning-goals]').innerText())}
assert.deepEqual(fehler,[]);await ctx.close()
}
}
}finally{await browser.close();server.close()}
