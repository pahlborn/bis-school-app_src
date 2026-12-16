import {resolve,join} from 'node:path';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [root,fixtureFile,output]=process.argv.slice(2).map(p=>resolve(p));
const from=path=>import(pathToFileURL(path));
const {input}=await from(fixtureFile);
const {evidenceFixture}=await from(join(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
const {elternMenueAktion}=await from(join(root,'tests/app-hilfen.mjs'));
mkdirSync(output,{recursive:true});
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const appSignature=()=>Object.fromEntries(['index.html','styleguide/bausteine.css'].map(p=>[p,sha(join(root,p))]));
const meta={started:new Date().toISOString(),node:process.version,script:sha(process.argv[1]),fixture:sha(fixtureFile),
  head:execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),files:appSignature(),records:[]};
const contexts={
  unrelated:{base:'Z09',tasks:[{day:'2026-10-27',area:'math',std:{'M-N3':'RS'},quests:['round'],title:'Other synthetic subject',good:{de:'Andere Quest',en:'Other topic'}}]},
  advice:{base:'Z09',tasks:[{day:'2026-10-27',area:'math',std:{'M-N2':'C'},quests:['numbers'],focusNext:['numbers'],title:'Synthetic advice',next:{de:'Hinweis Ohne Schulnote',en:'Advice without grade'}}]},
  pending:{base:'Z09',tasks:[{day:'2026-10-27',area:'math',std:{},quests:['numbers'],pending:true,title:'Synthetic pending result'}]},
  unnamed:{base:'Z09',change:d=>d.name=''},
  mixed:{base:'Z09',change:d=>{d.ev.numbers[5][1]=3;d.attempts[5].level=3}},
  solution:{base:'Z09',change:d=>{d.ev.numbers[5][1]=1;Object.assign(d.attempts[5],{beforeTry:true,solutionShown:true,attempt:0,help:true})}},
  truncated:{base:'Z09',change:d=>{d.attempts=Array.from({length:200},(_,i)=>({skill:'round',qid:'other-'+i,day:'2026-12-12',level:2,attempt:1,ok:true,help:false}))}},
  day21:{base:'Z01',now:'2026-12-25'},day22:{base:'Z01',now:'2026-12-26'}
};
const save=()=>writeFileSync(join(output,'exceptions.json'),JSON.stringify(meta,null,2)+'\n');
for(const [id,test] of Object.entries(contexts)){
  const cleanup=[];
  try{
    const original=input(test.base),tasks=test.tasks||original.tasks,data=original.data;
    test.change?.(data);
    const {page,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},390,{tasks});
    meta.browser=page.context().browser().version();
    await page.clock.setFixedTime(new Date((test.now||'2026-12-13')+'T12:00:00Z'));
    const card=page.locator('#parent-quest-numbers'),prefix=gapsKey.slice(0,-4);
    await page.evaluate(({data,prefix})=>{
      for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
    },{data,prefix});
    const snapshot=()=>page.evaluate(p=>['ev','attempts','due'].map(k=>localStorage.getItem(p+k)),prefix);
    const before=await snapshot();
    for(const lang of ['de','en']){
      if(lang!=='de')await elternMenueAktion(page,'.phdr [data-plang="en"]');
      await page.locator('[data-psubj=maths]').click();
      await card.locator(':scope > summary').click();
      const result=await card.evaluate(e=>{
        const nodes=s=>[...e.querySelectorAll(s)];
        const closed=e.innerText.trim().replace(/\s+/g,' ');
        const detail=nodes('details[data-part]').map(d=>{
          d.querySelector(':scope > summary').click();const text=d.innerText.trim().replace(/\s+/g,' ');
          d.querySelector(':scope > summary').click();return [d.dataset.part,text];
        });
        return {closed,detail:Object.fromEntries(detail),raw:e.textContent.trim().replace(/\s+/g,' '),
          rows:nodes('[data-milestone]').map(m=>m.dataset.milestone),
          levels:nodes('[data-milestone] .qh-level').map(m=>m.innerText),
          moons:nodes('[data-moon]').map(m=>m.dataset.moon),links:nodes('[data-pevaluation]').length};
      });
      const {closed,detail,raw,rows,levels,moons,links}=result;
      const concerns=[];
      const expect=(condition,note)=>{if(!condition)concerns.push(note)};
      const grade=(a,b)=>a+(lang==='de'?' von ':' of ')+b;
      if(id==='day21'||id==='day22'){
        const old=id==='day22';
        expect(rows.join(',')==='school,reached,held,'+(old?'last':'current'),'Boundary stations');
        expect(moons.join(',')===(old?'moon-star':''),'Boundary moon');
        expect(closed.includes(grade(11,12))&&/92\s*%/.test(closed),'Boundary score');
        expect(levels.at(-1)?.includes('(M)'),'No downgrade');
      }else{
        expect(rows.join(',')==='current','Only own station');
        expect(!moons.length,'No invented break');
        const mixed=['mixed','solution'].includes(id);
        expect(closed.includes(grade(5,mixed?5:6))&&(mixed?/100\s*%/:/83\s*%/).test(closed),'Grade-level subset');
        expect(levels.at(-1)?.includes(mixed?'(C)':'(M)'),'Own rating from original scale');
        if(id!=='advice')expect(!links&&!detail.school,'No unauthorized or missing source');
        if(id==='unrelated')expect(!/Andere Quest|Other topic|Other synthetic subject/.test(raw),'Unrelated feedback');
        if(id==='unnamed')expect(!/Mia|synthetic-proof-kid|Synthetic Child/.test(closed),'Neutral without name');
        if(id==='truncated')expect(!/0×|0\s*times|0-mal/.test(detail.data),'No invented zero for missing individual events');
        if(id==='advice'){
          expect(links===1&&/Hinweis Ohne Schulnote|Advice without grade/.test(raw),'Advice remains accessible');
          const source=card.locator('[data-pevaluation]');
          if(links===1){
            await source.evaluate(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(p.matches('details')&&!p.open)p.querySelector('summary').click()});
            await source.focus();await page.keyboard.press('Enter');
            const evaluation=page.locator('[data-psdetrow]:not([hidden])');
            await evaluation.waitFor();
            expect(/Hinweis Ohne Schulnote|Advice without grade/.test(await evaluation.innerText()),'Advice opens correct source');
            await page.goBack();
            await card.locator('[data-pevaluation]:focus').waitFor();
          }
        }
      }
      expect(JSON.stringify(await snapshot())===JSON.stringify(before),'Answer or practice storage changed');
      assert.deepEqual(errors,[]);
      delete result.raw;
      console.log(id,lang,concerns.length?'FAIL '+concerns.join(', '):'passed',rows.join('/'),moons.join('/'));
      meta.records.push({id,lang,result,concerns});save();
      await page.locator('#pBack').click();
      await page.locator('[data-psubj=maths]').waitFor();
    }
  }finally{while(cleanup.length)await cleanup.pop()()}
}
meta.finished=new Date().toISOString();meta.endFiles=appSignature();
meta.failing=meta.records.filter(r=>r.concerns.length).length;save();
assert.deepEqual(meta.endFiles,meta.files);
assert.equal(meta.failing,0);
