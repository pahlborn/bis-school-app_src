// Argus · F-020 Z01. Local read-only review using the repository's VM, synthetic data only.
// Run from a temporary directory with Node >=22, git and tar. Argument: repository with both commits.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,mkdtempSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const base='a124646f0365ec9583cce97c939cec94d606fab6',head='6df312dbe9647e3386e82bf0e23d77c9850cd862';
const git=(...args)=>execFileSync('git',['-C',resolve(process.argv[2]),...args],{maxBuffer:32e6});
const sha=v=>createHash('sha256').update(v).digest('hex');
const paths=['index.html','werkzeug/module.mjs','werkzeug/adventgeschichte.mjs','tests/app-sandbox.mjs','src/module','docs/inhalte/advent-nussknacker-2026','docs/inhalte/words-trivia-365.json','docs/inhalte/explain-it-daily-365.json','docs/lizenzen/advent-nussknacker.json'];
const pair=[];
console.log('F-020 Z01 · synthetic · Node',process.version,'start',new Date().toISOString());
const tests='1d6e8d1cd86393c96db6659285ec4aa88d8963bf';
assert.equal(String(git('diff','--name-only',base,head)).trim(),'index.html');
assert.deepEqual(String(git('diff','--name-only',head,tests)).trim().split('\n'),[
  'tests/fixtures/u01-allowance.json','tests/module/eltern-styleguide-teil1-guard.test.mjs',
  'tests/sohelfen.test.mjs','tests/stand7-c.test.mjs'
]);
console.log('test-only delta',tests);
for(const [rev,digest] of [[base,'482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'],[head,'fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8']]){
  const dir=mkdtempSync(resolve('f020-review-'));
  execFileSync('tar',['-xf','-','-C',dir],{input:git('archive',rev,...paths)});
  assert.equal(sha(readFileSync(dir+'/index.html')),digest);
  pair.push(await import(pathToFileURL(dir+'/tests/app-sandbox.mjs')));
  console.log(rev,digest);
}
const catalog={version:2,users:[{id:'p_a',user:'synthetic-a',kind:'child'},{id:'p_b',user:'synthetic-b',kind:'child'},
  {id:'p_owner',user:'synthetic-p',kind:'adult'},{id:'p_grant',user:'synthetic-t',kind:'adult',teacher:true}],
  guardians:[{child:'p_a',adult:'p_owner'},{child:'p_b',adult:'p_owner'}]};
const grant={id:'g-review',grantee:'p_grant',by:'p_owner',from:'2026-12-01',until:'2026-12-18',scope:['learning']};
const cases=[
  ['none',0,0],['empty-log',1,0],['missing-response',1,0],['other-id',1,0],['second-try',1,0],
  ['exact',1,1],['pair',2,2],['many',4,2],['partial',4,1],['history-200',1,0],['usage',2,2]
];
const oldBlock=/<h3>(?:Beispiel zur Wiederholung|Example for review)<\/h3><ul class="pstuck">[\s\S]*?<\/ul>/g;
const forbidden=/pstuck|Beispiel zur Wiederholung|Example for review|8[.,]?15[0246]|8[.,]?1(?:49|5[135])|Which number is (?:<b>)?odd|SYNTHQ|SYNTHFIRST|SYNTHRIGHT/;
function input(qId,world,key,n,offset=0){
  const day='2026-11-15',ev={},attempts=[],due=[{q:{world:'other'},id:'foreign'}];
  for(let i=0;i<n;i++){
    const num=8150+i*2+offset,fmt=n=>n.toLocaleString('en-US');
    const q={world,kind:'mc',answer:1,...(world==='numbers'?
      {prompt:'Which number is <b>odd</b>?',options:[fmt(num),fmt(num-1)]}:
      {prompt:'SYNTHQ'+num,options:['SYNTHFIRST'+num,'SYNTHRIGHT'+num]})};
    const id=qId(q);
    due.push({id,q,box:i%3,at:i%2?'2026-12-11':'2026-12-20'});
    const row={skill:world,day,level:2,qid:id,attempt:1,ok:false,response:q.options[0],help:false};
    if(key==='missing-response')delete row.response;
    if(key==='other-id')row.qid='other';
    if(key==='second-try')row.attempt=2;
    if(key!=='empty-log'&&!(key==='partial'&&i>0))attempts.push(row);
  }
  if(key==='usage')for(const flag of ['hintShown','exampleShown','solutionShown'])
    attempts.push({day,skill:world,attempt:0,help:true,[flag]:true});
  if(key==='history-200'){
    attempts.length=0;
    for(let i=0;i<200;i++)attempts.push({day,skill:'other',attempt:1,ok:false,help:false});
    ev[world]=Array.from({length:6},()=>[day,2,1,true]);
  }
  return {attempts,ev,due};
}
function write(app,k,data){
  for(const [name,value] of Object.entries(data))app.setzen('bq2_p_'+k+'__'+name,JSON.stringify(value));
}
function render(app,lang,subject,world,role,child,active=true){
  app.setzen('bq2_parentLang',JSON.stringify(lang));
  app.holen('parentAccess=true;adultUser=accByRef({id:"p_'+role+'"});state.routeKidId="p_'+child+'";syncViewUser();');
  assert.equal(app.holen('PL()'),lang);
  const state=()=>JSON.stringify([...app.ablage].filter(([key])=>/__(?:ev|due|attempts|events|sheets)$/.test(key)));
  const before=state(),txt=app.holen('parentSubjectHTML')(subject);
  assert.equal(state(),before);
  assert.equal(app.holen('parentTaskAccess')('p_'+child),active);
  const node=app.ctx.document.createElement('div');node.innerHTML=txt;
  const card=node.querySelector('[data-parent-quest="'+world+'"]');
  assert.equal(!!card,active);
  if(!active){assert.doesNotMatch(txt,/data-parent-quest|data-ppreview|data-psheetq|pstuck|SYNTH/);return txt;}
  assert.equal(app.holen('viewedKid()'),'synthetic-'+child);
  assert.ok(card.querySelector('[data-ppreview]'));
  assert.equal(!!card.querySelector('[data-psheetq]'),role==='owner');
  assert.equal(card.querySelectorAll('.phead .pqchips,.pqmilestone,.phead .focus').length,0);
  assert.ok(card.querySelector('.qh-history'));
  const detail=card.querySelector('.pbasis');
  return {txt,detail:detail?.innerHTML||'',old:detail?.querySelectorAll('.pstuck li').length||0,
          due:app.holen('assessQuest')(world).due};
}
function compare([before,after],lang,n,examples){
  const line=lang==='de'?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen':'Reviews · '+n+' review'+(n===1?'':'s')+' open';
  assert.equal(before.old,examples);
  assert.equal(after.old,0);
  assert.equal(before.due,n);assert.equal(after.due,n);
  assert.equal((after.detail.match(/(?:Reviews|Wiederholungen) · /g)||[]).length,Number(n>0));
  if(n)assert.ok(after.detail.includes(line),line);
  assert.equal(after.txt.match(forbidden)?.[0],undefined);
  assert.equal(sha(before.txt.replace(oldBlock,'')),sha(after.txt));
}
for(const bauart of ['live','test']){
  const apps=pair.map(({appSandbox,stellbareUhr})=>appSandbox({bauart,seed:477,
    uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z')),anpassen:s=>s.replace('/*BQ_KONTEN*/null',JSON.stringify(catalog))}));
  const qId=apps[0].holen('qId');
  for(const lang of ['en','de']){
    let rows=0,positive=0,removed=0,denied=0,switches=0;
    for(const [subject,world] of [['maths','numbers'],['science','forces'],['deutsch','anleitung']]){
      for(const app of apps)write(app,'b',{...input(qId,world,'pair',2,16),grants:[grant]});
      for(const [key,n,examples] of cases){
        const data=input(qId,world,key,n);
        for(const app of apps)write(app,'a',{...data,grants:[grant]});
        for(const role of ['owner','grant']){
          const run=k=>apps.map(a=>render(a,lang,subject,world,role,k));
          compare(run('a'),lang,n,examples);rows++;positive+=+(examples>0);removed+=examples;
          if(key==='exact'){compare(run('b'),lang,2,2);compare(run('a'),lang,1,1);switches++;}
        }
      }
      for(const g of [{...grant,scope:['school']},{...grant,revokedAt:'2026-12-17'},{...grant,until:'2026-12-17'},null]){
        for(const a of apps)write(a,'a',{grants:g?[g]:[]});
        const [old,now]=apps.map(a=>render(a,lang,subject,world,'grant','a',false));
        assert.equal(sha(old),sha(now));denied++;
      }
    }
    console.log(JSON.stringify({bauart,lang,rows,positive,removed,switches,denied}));
  }
}
console.log('PASS',new Date().toISOString());
