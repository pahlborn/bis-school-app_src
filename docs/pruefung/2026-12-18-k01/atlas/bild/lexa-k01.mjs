// Externe F-019-Textprüfung. Alle Konten, Übungsdaten, Startcodes und Datumsangaben sind synthetisch.
// Aufruf mit zwei sauberen Git-Arbeitsbäumen, optional drittes Argument für Protokoll.
import {resolve} from 'node:path';
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const [base,target,out='vergleich.json']=process.argv.slice(2);
const sha=x=>createHash('sha256').update(readFileSync(x)).digest('hex');
const now=()=>new Date().toISOString();
const report={begin:now(),script:sha(process.argv[1]),node:process.version,synthetic:true,runs:[]};
const pins=[
  ['da1e834205db4a29328c2df27512e5c9053d151f','5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a'],
  ['594d8b75a77bbb8c13b5beb51f081e9bdad9e375','4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2']
];
const squash=x=>x.replace(/\s+/gu,' ').trim();
const fields=['round','combos','wordprob','detective','numbers'];
const expected={
 alpha:['C','C','C','C','–'],
 beta:['M','E','–','C','M']
};
const grade={M:'Meeting expectations (M)',E:'Extending (E)',C:'Consolidating (C)'};
const badge=(person,topic,de)=>{
 const leaf=de?'🍃 sicher':'🍃 secure',apple='🍎 Extending';
 if(person==='alpha')return [apple+(de?' seit 26.11.2026':' since Nov 26, 2026'),leaf+(de?' seit 24.11.2026':' since Nov 24, 2026'),leaf,apple,''][fields.indexOf(topic)];
 return [leaf+(de?' seit 10.12.2026':' since Dec 10, 2026'),apple+(de?' seit 11.12.2026':' since Dec 11, 2026'),'','',leaf+(de?' seit 03.11.2026':' since Nov 3, 2026')][fields.indexOf(topic)];
};
async function run(path,n) {
 const root=resolve(path),git=(...args)=>execFileSync('git',['--no-optional-locks','-C',root,...args],{encoding:'utf8'}).trim();
 const check=()=>{
   const state=[git('rev-parse','HEAD'),sha(resolve(root,'index.html'))];
   assert.deepEqual(state,pins[n]);
   assert.equal(git('status','--porcelain','--untracked-files=no'),'');
   return state;
 };
 const [commit,index]=check();
 const r={begin:now(),commit,index,rows:[],help:[]};report.runs.push(r);
const A=await import(resolve(root,'tests/app-hilfen.mjs')),K=await import(resolve(root,'tests/konten-hilfen.mjs'));
const c={alpha:'AAAA-2345',beta:'BBBB-2345',adult:'CCCC-2345',teach:'DDDD-2345'};
const school={version:1,kinder:{alpha:{asOf:'2026-11-26',tasks:[{day:'2026-11-26',area:'math',title:'Synthetic A',std:{'M-N3':'E'},quests:['round'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]}}};
const users=await Promise.all(Object.entries(c).map(([id,code],i)=>K.konto(id,['student','student','parent','teacher'][i],code,i===2?{kinder:['alpha','beta']}:{})));
const server=await K.kontenServer({users},{schule:school,bauart:'live'});
const id=k=>server.konten.users.find(x=>x.user===k).id;
const M=[1,1,1,1,1,0].map(x=>['2026-12-10',2,x,!!x]);
const E=[...M,...Array(4).fill(['2026-12-11',3,1,true])];
const C=[1,1,1,1,0,0].map(x=>['2026-12-10',2,x,!!x]);
const data={
  alpha:{total:1,attempts:[],ev:{round:C,combos:C,wordprob:C,detective:C},
    treeLedger:{version:1,secure:['round','combos','wordprob','detective'],extending:['round','detective'],secureSince:{round:'2026-11-23',combos:'2026-11-24'},extendingSince:{round:'2026-11-26'}},
    grants:[{id:'synthetic',grantee:id('teach'),scope:['learning'],from:'2026-12-01',until:'2026-12-21',by:id('adult')}]},
  beta:{total:2,attempts:[],ev:{round:M,combos:E,wordprob:C.slice(0,1),detective:C,numbers:M.map(([d,...etc])=>['2026-11-03',...etc])},
    treeLedger:{version:1,secure:['round','combos','numbers'],extending:['combos'],secureSince:{round:'2026-12-10',combos:'2026-12-10',numbers:'2026-11-03'},extendingSince:{combos:'2026-12-11'}}}
};
const browser=await A.browserStarten();
 r.chromium=browser.version();
 try{
  for(const [role,width,theme] of [['adult',320,'dark'],['adult',1280,'light'],['teach',320,'light']]){
   const {ctx,page:p,fehler}=await K.oeffnen(browser,server,{viewport:{width,height:900},locale:'en-US',timezoneId:'UTC',colorScheme:theme,reducedMotion:'reduce'});
   p.setDefaultTimeout(7500);
   try {
    await p.clock.setFixedTime(new Date('2026-12-16T12:00Z'));
    await p.evaluate(rows=>{for(const [id,vals] of rows)for(const[k,v] of Object.entries(vals))localStorage.setItem('bq2_'+id+'__'+k,JSON.stringify(v))},Object.entries(data).map(([k,v])=>[id(k),v]));
    await K.anmelden(p,'adult',role,c[role]);await K.passwortSetzen(p,'Study-Only-Sample-4571');
    await p.locator('#pMenu').waitFor();
    const session=await ctx.newCDPSession(p);
    for(const lang of ['en','de']){
     const de=lang==='de';
     await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
     for(const person of (role==='teach'?['alpha']:['alpha','beta'])){
      const selected=p.locator('[data-selected-child]');
      if((await selected.getAttribute('data-selected-child'))!==person)await A.elternKindWaehlen(p,person);
      await p.locator('[data-selected-child="'+person+'"]').waitFor({state:'attached'});
      await p.locator('[data-psubj=maths]').click();
      const test=async(topic,direct)=>{
       const selector='#parent-quest-'+topic,card=p.locator(selector),summary=card.locator(':scope > summary'),head=card.locator('.phead');
       const info={role,person,width,theme,lang,topic,direct};
       if(direct)await p.goto(server.url+'#eltern/fach/maths/'+topic);
       else {
        assert.equal(await head.isVisible(),false);
        await summary.press('Enter');
       }
       await head.waitFor();
       assert.equal(await selected.getAttribute('data-selected-child'),person);
       assert.equal(await card.getAttribute('lang'),de?'de':'en-US');
       const subtype=await head.locator('.small').innerText(),title=await summary.locator('.pqn').innerText();
       const mark=await summary.locator('.pmark').innerText(),label=await summary.locator('.pmark').getAttribute('aria-label');
       assert.equal(mark,expected[person][fields.indexOf(topic)]);
       assert.equal(label,title+' · '+(grade[mark]?'Big Quest · '+grade[mark]:de?'Noch keine Einstufung':'Not yet rated'));
       const visible=squash(await head.innerText()),history=squash(await card.locator('.qh-history').innerText());
       const aria=await card.ariaSnapshot(),headAria=await head.ariaSnapshot();
       const {root:document}=await session.send('DOM.getDocument');
       const find=async sel=>{
         const {nodeId}=await session.send('DOM.querySelector',{nodeId:document.nodeId,selector:sel});
         return (await session.send('DOM.describeNode',{nodeId})).node.backendNodeId;
       };
       const headerId=await find(selector+' .phead'),summaryId=await find(selector+' > summary');
       const {nodes}=await session.send('Accessibility.getFullAXTree');
       const byId=new Map(nodes.map(node=>[node.nodeId,node]));
       const toggle=nodes.find(node=>node.backendDOMNodeId===summaryId);
       assert.equal(toggle.role.value,'DisclosureTriangle');
       assert.equal(toggle.name.value,label);
       assert.equal(toggle.properties.find(x=>x.name==='expanded')?.value.value,true);
       const visit=node=>[node,...(node.childIds||[]).flatMap(id=>visit(byId.get(id)))];
       const ax=visit(nodes.find(node=>node.backendDOMNodeId===headerId)).filter(x=>!x.ignored && x.role.value!=='InlineTextBox' && x.name?.value).map(x=>[x.role.value,x.name.value]);
       const old=badge(person,topic,de),wanted=n===0?old:'';
       const text=[subtype,wanted].filter(Boolean).join(' ');
       assert.equal(visible,squash(text));
       assert.deepEqual(ax, [subtype,wanted].filter(Boolean).map(t=>['StaticText',t]));
       assert.ok(headAria.includes(subtype));
       if(wanted)assert.ok(headAria.includes(wanted));
       assert.ok(aria.includes(label));
       if(mark!=='–')for(const v of [history,aria])assert.ok(v.includes(grade[mark]));
       if(topic==='round'&&person==='alpha')for(const v of [history,aria]){
        assert.equal(v.toLowerCase().includes(de?'evaluation der schule':'school evaluation'),role==='adult');
        assert.equal(v.includes(grade.E),role==='adult');
        assert.ok(v.includes(de?'10.12.2026':'Dec 10, 2026'));
       }
       const hidden=await head.locator('.pqmilestone,.ptag.focus').evaluateAll(nodes=>nodes.filter(x=>!x.getClientRects().length).map(x=>x.textContent));
       if(n===1){
        assert.equal(await head.locator('.pqmilestone,.pqchips,.ptag.focus').count(),0);
        assert.equal(await head.locator(':scope > *').count(),1);
        assert.doesNotMatch(aria,/🍃|🍎|🆕|🌱|🎯|Extending (since|seit)|secure since|sicher seit/);
       }
       r.rows.push({...info,mark,label,visible,history,ax,hidden,aria});
       await summary.press('Space');assert.equal(await head.isVisible(),false);
      };
      for(const field of (role==='teach'?['round','combos']:fields))await test(field,false);
      await p.locator('#pBack').click();
      await test(person==='alpha'?'round':'combos',true);
      await p.locator('#pBack').click();
     }
     if(role==='adult'&&width===320){
      await A.elternSeite(p,'app');
      for(const faq of ['colors','rewards']){
       const sel='[data-faq="'+faq+'"]';
       await A.detailsOeffnen(p,sel);
       const content=await p.locator(sel).innerText();
       assert.match(content,faq==='colors'?/Extending \(E\)/:/Wissensbaum|knowledge tree/);
       r.help.push({lang,faq,content});
      }
      for(const manual of ['practice-focus','rewards']){
       const link=p.locator('#pLearnMore [data-parent-manual="'+manual+'"]');
       await link.click();
       const chapter=p.locator('[data-manual-chapter="'+manual+'"]');
       const content=await chapter.innerText();
       assert.match(content,manual==='rewards'?/getrennt|separately/:/21/);
       r.help.push({lang,manual,content});
       await p.goBack();await p.locator('#pLearnMore').waitFor();
      }
      await p.locator('#pHelpBack').click();
     }
    }
    assert.deepEqual(fehler,[]);
   }finally{await ctx.close()}
  }
  check();r.end=now();
 }finally{await browser.close();await new Promise(r=>server.close(r))}
}
try{
 await run(base,0);await run(target,1);
 const [a,b]=report.runs;
 assert.equal(a.rows.length,54);assert.equal(b.rows.length,54);
 assert.deepEqual(a.help,b.help);
 for(const [i,old] of a.rows.entries()){
  const {visible,ax,hidden,aria,...rest}=old,tag=badge(old.person,old.topic,old.lang==='de');
  const current=b.rows[i];
  const title=old.lang==='de'?'So können Sie Ihrem Kind helfen':'How you can help your child';
  const status=old.lang==='de'?'In Entwicklung':'In development';
  const expected=(tag?aria.replace(' '+tag,''):aria).replace(title,title+' '+status);
  assert.ok(expected.includes(title+' '+status));
  assert.deepEqual(current,{...rest,visible:tag?visible.replace(' '+tag,''):visible,ax:ax.slice(0,1),hidden:[],aria:expected});
 }
 report.ok=true;
}finally{
 report.end=now();
 writeFileSync(out,JSON.stringify(report,null,1)+'\n');
 console.log(report.end,'rows',report.runs.map(r=>r.rows.length),'ok',!!report.ok);
}
