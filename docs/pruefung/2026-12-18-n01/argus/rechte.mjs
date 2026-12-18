// Argus N01 R01. Synthetische Vorher-Nachher-Prüfung mit K01-Kontrollen.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const roots=process.argv.slice(2).map(p=>resolve(p));
assert.ok([2,3].includes(roots.length));
const sha=v=>createHash('sha256').update(v).digest('hex');
assert.equal(roots.length,2);
const pins=['4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2','b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'];
console.log(new Date().toISOString(),process.version,'synthetic');
const libs=[];
for(const [i,dir] of roots.entries()){
  assert.equal(sha(read(dir+'/index.html')),pins[i]);console.log(pins[i]);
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
    let main=0,denied=0,changes=0,refs=0;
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
         assert.equal(get('parentTaskAccess')('p_'+k),allowed);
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
        {
          assert.equal(card.querySelectorAll('.phead .pqchips,.pqmilestone,.phead .focus,.pstuck').length,0);
          assert.equal(details.querySelectorAll('[data-ueh-example],[data-ueh-first],[data-ueh-answer]').length,0);
          assert.doesNotMatch(details.textContent,/Gesucht war|89|1[.,]269|Example for review|Beispiel zur Wiederholung/);
        }
        {
          assert.equal(help.querySelector('[data-ueh-status]').textContent,de?'In Entwicklung':'In development');
          assert.deepEqual(card.querySelectorAll('[data-ueh-first] span').map(e=>e.textContent),firsts.map(fmt));
          assert.equal(help.querySelectorAll('aside').length,firsts.length);
          assert.equal(card.querySelectorAll('[data-ueh-example]').length,firsts.length);
          if(!firsts.length)assert.ok(help.querySelector('.phpart.home'));
        }
        if(i===1)for(const e of help.querySelectorAll('[data-ueh-place]'))e.removeAttribute('data-ueh-place'); const helpHash=sha(help.outerHTML);help.remove();
        result.push({helpHash,bodyHash:sha(card.outerHTML)});
      }
      if(allowed){
        assert.equal(result[1].bodyHash,result[0].bodyHash);
        assert.equal(result[0].helpHash,result[1].helpHash);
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
    for(const role of ['parent','teacher']){
      const app=apps[1],g=app.holen;
      for(const [k,name] of [['a','Alpha <i> & X'],['b','Beta'],['a',''],['a','  '],['b','Beta']]){
        put(app,k,{name,grants:[G],due:[due(A)],attempts:[first]});
        g('parentAccess=true;adultUser=accByRef({id:"p_'+role+'"});state.routeKidId="p_'+k+'";syncViewUser();');
        assert.equal(g('parentTaskAccess')('p_'+k),true);
        assert.equal(g('playerName')(),name.trim());
        const title=de?'So können Sie '+(name.trim()||'Ihrem Kind')+' helfen':'How you can help '+(name.trim()||'your child');
        const section=app.ctx.document.createElement('section');
        section.innerHTML=g('parentSubjectHTML')('maths');
        assert.equal(section.querySelector('[data-parent-quest="numbers"] .phelpq summary span span').textContent,title);
        g('openHelp')('guidance');
        const help=app.$('#helpText').innerHTML;
        g('closeHelp')();
        for(const html of [help,g('supportGuideHTML')(),g('parentHelpBody')()]){
          assert.ok(!html.includes('<i> & X'));
          section.innerHTML=html;
          assert.ok(section.textContent.includes(title),role+' '+k+' '+lang+' '+title);
          assert.doesNotMatch(section.textContent,/💡 (So helfen Sie|How you can help)/);
        }
        refs++;
      }
    }
    console.log({bauart,lang,main,changes,denied,refs});
  }
}
console.log('PASS',new Date().toISOString());
