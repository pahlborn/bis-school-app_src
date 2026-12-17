import {resolve} from 'node:path';
import assert from 'node:assert/strict';

export function input(id,name='Mia'){
  const day={A1:'2026-12-10',A2:'2026-11-25',A3:'2026-11-24'}[id],schoolDay='2026-12-12';
  assert.ok(day);
  const rows=Array.from({length:6},()=>[day,2,1,true]);
  const attempts=rows.map((_,i)=>({day,level:2,ok:true,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false}));
  const tasks=[{day:schoolDay,area:'math',title:'Time & Numbers',std:{'M-N1':'C'},quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}];
  return {tasks,data:{name,ev:{numbers:rows},attempts,due:[],gaps:{hold:{},active:'M-N1',closed:{},journey:{}}}};
}

export async function openFixture({root=process.cwd(),id='A1',name='Mia'}){
  const {evidenceFixture}=await import(resolve(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
  const {expand}=await import(resolve(root,'tests/paket-s-teil3-schritt1-hilfen.mjs'));
  const {elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
  const cleanup=[],close=async()=>{while(cleanup.length)await cleanup.pop()()};
  try{
    const {tasks,data}=input(id,name);
    const {page,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks,
      anpassen:html=>html.replace('function assessQuest(k){','window.__renderF018=renderSheets;function assessQuest(k){')});
    await page.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'));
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
