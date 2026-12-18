// K01 · synthetic data · Node 22. Invocation: node stand.mjs <#478> <#479> [<joint>]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const roots=process.argv.slice(2).map(p=>resolve(p));
assert.ok([2,3].includes(roots.length));
const sha=v=>createHash('sha256').update(v).digest('hex');
const git=(cwd,...args)=>exec('git',['-C',cwd,...args],{encoding:'utf8',maxBuffer:24e6}).trimEnd();
const pins=['282e0082fd0ab9bcaf782610d32a7aa04af31bcb','4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f'];
const full=roots.length===3;
console.log(full?'joint':'separate',new Date().toISOString(),process.version,'synthetic');
const libs=[];
for(const [i,dir] of roots.entries()){
  const rev=git(dir,'rev-parse','HEAD');
  if(i<2)assert.equal(rev,pins[i]);
  git(dir,'diff','--exit-code','HEAD','--','index.html','src','tests','werkzeug','docs/inhalte','docs/lizenzen');
  console.log(rev,sha(read(dir+'/index.html')));
  libs.push(await import(pathToFileURL(dir+'/tests/app-sandbox.mjs')));
}
const rows=JSON.parse(read(roots[1]+'/tests/fixtures/ueh-r02.json','utf8'));
const [A,B,C]=[rows.find(x=>x.id==='08.1').q,rows.find(x=>x.id==='08.1').q2,rows.find(x=>x.id==='04.1').q];
const people={version:2,users:[{id:'p_a',user:'synthetic-a',kind:'child'},{id:'p_b',user:'synthetic-b',kind:'child'},
  {id:'p_parent',user:'synthetic-p',kind:'adult'},{id:'p_teacher',user:'synthetic-t',kind:'adult',teacher:true}],
  guardians:[{child:'p_a',adult:'p_parent'},{child:'p_b',adult:'p_parent'}]};
const G={id:'g-review',grantee:'p_teacher',by:'p_parent',from:'2026-12-01',until:'2026-12-18',scope:['learning']};
const wrong={id:'s',items:[{q:A,res:'no',rec:{key:'s:0'}}]};
const put=(a,k,data)=>{for(const [name,value] of Object.entries(data))a.setzen('bq2_p_'+k+'__'+name,JSON.stringify(value));};
for(const bauart of ['live','test']){
  const apps=libs.map(({appSandbox,stellbareUhr})=>appSandbox({bauart,seed:477,
    uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z')),anpassen:s=>s.replace('/*BQ_KONTEN*/null',JSON.stringify(people))}));
  const qId=apps[0].holen('qId');
  const due=q=>({id:qId(q),q,box:0,at:'2026-12-22'});
  const attempt=(q,response)=>({day:'2026-12-14',skill:q.world,level:2,qid:qId(q),attempt:1,ok:false,response});
  const first=attempt(A,'89'),other=attempt(B,'1,269'),place=attempt(C,'30'),newer=attempt(A,'87');
  const solution={...first,attempt:0,solutionShown:true,beforeTry:true,response:undefined};
  const sheet={skill:'numbers',day:'2026-12-15',sheet:'s:0',attempt:1,ok:false};
  const known=q=>[{id:'s',items:[{q,res:'no',rec:{key:'s:0',due:qId(q)}}]}];
  const states=[
    ['empty',[],[],[]],['one',[A],[first],['89']],['two',[A,B],[first,other],['89','1,269']],
    ['three',[A,B,C],[first,other,place],['1,269','30']],['no log',[A],[],[]],
    ['mismatch',[A],[other],[]],['no first',[A],[{...first,response:null}],[]],
    ['new solution',[A],[first,solution],[]],['same solution',[A],[first,{...solution,attempt:1,beforeTry:false}],['89']],
    ['shift',[B,C,A],[other,place,first,solution],['1,269','30']],
    ['new answer',[B,C,A],[other,place,first,solution,newer],['30','87']],
    ['solved',[A],[first,{...newer,ok:true,response:'90'}],[]],
    ['same sheet',[A],[first,sheet],[],known(A)],['other sheet',[A,C],[first,sheet],['89'],known(C)],
    ['expired sheet',[A,C],[first,sheet],[]],['unknown sheet',[A,C],[first,sheet],[],[wrong]],
    ['fresh despite old sheet',[A,C],[first,sheet,newer],['87']],
    ['unrelated sheet',[A],[first,{...sheet,skill:'round'}],['89']],
    ['invalid duplicate',[A,A],[first],[]],['stale',[A],[first,...Array(200).fill({attempt:2,skill:'other'})],[]]
  ];
  for(const lang of ['en','de']){
    const de=lang==='de',fmt=x=>de?x.replace(',','.'):x;
    let main=0,denied=0,changes=0,oldBlocks=0;
    for(const a of apps){
      a.setzen('bq2_parentLang',JSON.stringify(lang));
      put(a,'b',{name:'SyntheticB',grants:[G],due:[due(C)],attempts:[place]});
    }
    function check(role,k,n,firsts){
      const allowed=n>=0,result=[];
      for(const [i,a] of apps.entries()){
        const get=a.holen;
        get('parentAccess=true;adultUser=accByRef({id:"p_'+role+'"});state.routeKidId="p_'+k+'";syncViewUser();');
        assert.equal(get('PL()'),lang);
        const snapshot=()=>sha(JSON.stringify([...a.ablage].filter(([key])=>/__(?:ev|due|attempts|events|sheets|stars|gaps)$/.test(key))));
        const before=snapshot(),html=get('parentSubjectHTML')('maths');
        assert.equal(snapshot(),before);
        if(i!==1)assert.equal(get('parentTaskAccess')('p_'+k),allowed);
        const root=a.ctx.document.createElement('section');root.innerHTML=html;
        const card=root.querySelector('[data-parent-quest="numbers"]');
        assert.equal(!!card,allowed);
        if(!allowed){
          assert.doesNotMatch(html,/data-parent-quest|data-ppreview|data-psheetq|data-ueh-example|SyntheticA|data-ueh-first|data-ueh-answer/);
          continue;
        }
        assert.equal(get('viewedKid()'),'synthetic-'+k);
        assert.ok(card.querySelector('[data-ppreview]'));assert.equal(!!card.querySelector('[data-psheetq]'),role==='parent');
        assert.ok(card.querySelector('.qh-history'));
        const help=card.querySelector('.phelpq'),details=card.querySelector('.pbasis');
        assert.ok(help&&details);
        card.open=details.open=help.open=true;
        const count=de?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen':'Reviews · '+n+' review'+(n===1?'':'s')+' open';
        assert.equal(get('assessQuest')('numbers').due,n);
        assert.equal((details.textContent.match(/(?:Reviews|Wiederholungen) · /g)||[]).length,Number(n>0));
        if(n)assert.ok(details.textContent.includes(count));
        if(i!==1){
          assert.equal(card.querySelectorAll('.phead .pqchips,.pqmilestone,.phead .focus,.pstuck').length,0);
          assert.equal(details.querySelectorAll('[data-ueh-example],[data-ueh-first],[data-ueh-answer]').length,0);
          assert.doesNotMatch(details.textContent,/Gesucht war|89|1[.,]269|Example for review|Beispiel zur Wiederholung/);
        }else oldBlocks+=card.querySelectorAll('.pstuck li').length;
        if(i!==0){
          assert.equal(help.querySelector('[data-ueh-status]').textContent,de?'In Entwicklung':'In development');
          assert.deepEqual(card.querySelectorAll('[data-ueh-first] span').map(e=>e.textContent),firsts.map(fmt));
          assert.equal(help.querySelectorAll('aside').length,firsts.length);
          assert.equal(card.querySelectorAll('[data-ueh-example]').length,firsts.length);
          if(!firsts.length)assert.ok(help.querySelector('.phpart.home'));
        }
        const helpHash=sha(help.outerHTML);help.remove();
        result.push({helpHash,bodyHash:sha(card.outerHTML)});
      }
      if(full&&allowed){
        assert.equal(result[2].bodyHash,result[0].bodyHash);
        assert.equal(result[2].helpHash,result[1].helpHash);
      }
    }
    for(const [key,dueList,attempts,firsts,sheets=[]] of states){
      const ev={numbers:Array.from({length:6},(_,i)=>['2026-12-15',2,+(i<4),i<4])};
      for(const a of apps)put(a,'a',{name:'SyntheticA',grants:[G],due:dueList.map(due),attempts,ev,sheets});
      for(const role of ['parent','teacher']){
        try{
          check(role,'a',dueList.length,firsts);main++;
          if(key==='three'){check(role,'b',1,['30']);check(role,'a',3,firsts);changes++;}
        }catch(e){console.error({bauart,lang,key,role});throw e;}
      }
    }
    for(const grant of [null,{...G,scope:['school']},{...G,revokedAt:'2026-12-17'},{...G,until:'2026-12-17'}]){
      for(const a of apps)put(a,'a',{due:[due(A)],attempts:[first],grants:grant?[grant]:[]});
      check('teacher','a',-1,[]);denied++;
    }
    console.log({bauart,lang,main,changes,denied,oldBlocks});
  }
}
console.log('PASS',new Date().toISOString());
