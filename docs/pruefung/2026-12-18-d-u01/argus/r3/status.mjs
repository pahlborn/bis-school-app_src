import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const app=process.env.APP || '/workspace/work/u01/app';
const out=(o)=>console.log(JSON.stringify(o));
const sum=s=>createHash('sha256').update(s).digest('hex');
const read=f=>readFile(app+'/'+f,'utf8');
const use=f=>import(app+'/tests/'+f+'.mjs');
const {styledFixture}=await use('paket-s-teil3-schritt1-hilfen');
const {register}=await use('paket3-schritt2-hilfen');
const {elternKindWaehlen,elternSeite,elternMenueAktion}=await use('app-hilfen');
const {retainedActualSync:sync}=await use('lieferung6-e1-hilfen');
const candidate=process.env.CANDIDATE||'fe23ed119b64e28dd1de0d4b64cf2fcad849d1bc';
const git=args=>execFileSync('git',args,{cwd:'/workspace/work/du01/app',encoding:'utf8',maxBuffer:24e6});
const html=git(['show',candidate+':index.html']);
assert.equal(sum(html),process.env.HTMLSHA||'9b621a943a497f25955a966be5b02a09a619d15a415689a025b7f0e15f44a6e5');
assert.equal(git(['diff','--name-only','0950d3b49ab1875939fa012a6770863e1f69c7dc',candidate,'--','src','styleguide','werkzeug']), '');
const source=html.replace(/\}\)\(\);\s*<\/script>/,()=>`
 window.__argus={
    refresh:evNeuLaden,status:kontoZeileAuffrischen,header:kontoKopfAuffrischen,redraw:()=>kontoNeuZeichnen(false),
    state:id=>{const a=parentKidAccess(id),q=s=>document.querySelector(s),acc=accByRef({id});
      return {day:dayKey(),role:kontoIch()?.art,teacher:isTeacher(),kUi:KONTO_UI,known:!!acc,access:!!a,grant:!!a?.grant,
        revoked:!!(acc&&kidRead(acc,'grants',[]).find(g=>g.id==='g1')?.revokedAt),
        sameKey:typeof parentUpdateKey==='function'?parentDisplayKey===parentUpdateKey():null,routeKind:state.routeKidId===id,unavailable:state.routeKidUnavailable,
        path:location.hash.split('?')[0],routeExact:location.hash==='#eltern?kind='+id,entries:history.length,
        menu:!!q('#pMenuPopup')&&!q('#pMenuPopup').hidden,
        openable:!!q('#pMenu')?.checkVisibility(),profile:q('#kMeinProfil')?.getAttribute('href')?.split('?')[0],
        focus:document.activeElement?.id,glance:!!q('#pGlance')?.checkVisibility(),cards:q('#aboutBody')?.querySelectorAll('[data-pquest]').length,
        routeWarning:!!q('#pRouteUnavailable')?.checkVisibility(),profilePage:!!q('[data-settings-page]')?.checkVisibility(),dataActions:document.querySelectorAll('#pRestoreFile,[data-kexport],[data-kloesch]').length,
        busy:!!kontoLauf,stand:kontoStatus.stand,err:!!kontoStatus.fehler,last:kontoStatus.letzter,pending:!!kontoStatus.neu
      };
    }
 };
})();</script>`);
const handles=[],t={after:f=>handles.unshift(f),diagnostic:s=>out({diagnostic:String(s).slice(0,100).replace(/https?:\S+/g,'[local]')})};
let f,p,id,phase='source',scenario='setup';
const snap=async label=>{phase=label;const result=await p.evaluate(id=>window.__argus.state(id),id);out({scenario,label,...result});return result;};
const replay=async e=>out({scenario,projected:await p.evaluate(({id,e})=>{
 const k='bq2_'+id+'__events',l=JSON.parse(localStorage.getItem(k)||'[]'),present=l.some(v=>v.id===e.id);
 if(!present)localStorage.setItem(k,JSON.stringify([...l,e]));
 window.__argus.refresh();return {type:e.type,present,found:JSON.parse(localStorage.getItem(k)).some(v=>v.id===e.id)};
},{id,e})});
const home=async()=>{phase='enter-granted-route';await p.evaluate(id=>{location.hash='#eltern?kind='+id;},id);
 await p.waitForFunction(id=>{const x=window.__argus.state(id);return x.routeKind&&x.openable&&x.sameKey!==false&&x.access&&!x.unavailable;},id,{timeout:6000});};
const press=async()=>{
 phase='press';await p.locator('#pMenu').click();const link=p.locator('#kMeinProfil');await link.waitFor();
 const b=await link.boundingBox();await p.mouse.move(b.x+b.width/2,b.y+b.height/2);await p.mouse.down();
 const result=await snap('pressed');assert.ok(result.menu);return result;
};
const release=async before=>{
 phase='release';await p.mouse.up();
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const after=await snap('released');out({scenario,profileChosen:after.path===before.profile,deltaHistory:after.entries-before.entries,closed:!after.menu});
};
async function fresh(){
 scenario+='-fresh';const before=await press();await release(before);
}
try {
 out({utc:new Date().toISOString(),candidate,html:sum(html),probe:sum(source),fixture:execFileSync('git',['rev-parse','HEAD'],{cwd:app,encoding:'utf8'}).trim(),node:process.version});
 phase='fixture';
 f=await styledFixture(t,{source,contextOptions:{viewport:{width:390,height:844},timezoneId:'UTC'}});
 p=f.K.page;p.setDefaultTimeout(9000);out({chromium:p.context().browser().version()});
 phase='pre-sync';await sync(f.page);await sync(p);
 id=await f.page.evaluate(()=>window.__step2.selectedId());assert.ok(id);await snap('child-synced');
 phase='teacher';await p.goto(await f.roleLink('teacher','synthetic-viewer'));await register(p);
 await p.locator('#recGo').click();await p.locator('#welcomeGo').click();await p.locator('#pMenu').waitFor();
 await sync(p);const grantee=await p.evaluate(()=>window.__step2.kontoIch().kennung);assert.ok(grantee);
 const initial=await snap('teacher-baseline');assert.ok(initial.known&&!initial.access&&initial.teacher&&initial.kUi);
 const day=initial.day,at=new Date(day+'T23:59:30Z'),tomorrow=new Date(+at+60000);
 await p.clock.setFixedTime(at);
 phase='grant-by-parent';
 const grant=await f.page.evaluate(({payload,id})=>window.__step2.eventHook('grant_set',payload,id),{payload:{grant:'g1',grantee,scope:['learning'],from:day,until:day},id});
 assert.equal(grant?.type,'grant_set');await replay(grant);
 const projected=await snap('grant-projected');assert.ok(projected.access&&projected.grant);
 await home();scenario='valid';const valid=await press();await release(valid);
 scenario='expiry';await home();phase='first-confirmation';
 await p.waitForFunction(id=>{const x=window.__argus.state(id);return x.last>0&&x.stand==='bestaetigt'&&!x.busy&&!x.pending&&!x.err;},id,{timeout:10000});
 const exp=await press();assert.ok(exp.access&&exp.routeExact&&exp.sameKey!==false);
 await p.clock.setFixedTime(tomorrow);const changed=await snap('expired');assert.ok(!changed.access&&changed.routeExact&&!changed.sameKey);
 await release(exp);await fresh();
 for(const update of ['status','header','redraw','transport']){
   scenario='expired-no-click-'+update;
   await p.clock.setFixedTime(at);await home();
   if(update==='header')await p.locator('#pMenu').click();
   const before=await snap('authorised');assert.ok(before.access&&before.glance&&before.routeExact&&before.sameKey);
   await p.clock.setFixedTime(tomorrow);await snap('expired-before-update');
   if(update==='transport'){
     const s=await sync(p);out({scenario,hasReport:!!s?.bericht,rejections:s?.bericht?.verworfen?.length});
   }else await p.evaluate(k=>window.__argus[k](),update);
   const after=await snap('expired-after-update');out({scenario,keptRoute:after.routeExact,deltaHistory:after.entries-before.entries,denied:!after.access&&after.unavailable&&after.routeWarning&&!after.glance&&!after.menu});
   await fresh();
 }
 scenario='revoke-setup';
 await p.clock.setFixedTime(at);
 await p.evaluate(()=>{location.hash='#eltern';});await p.waitForFunction(id=>{const x=window.__argus.state(id);return !x.routeKind&&x.path==='#eltern'&&x.openable&&x.sameKey!==false;},id,{timeout:6000});
 await home();scenario='revocation';const held=await press();assert.ok(held.access&&held.routeExact&&held.sameKey!==false);
 phase='revoke-by-parent';const revoked=await f.page.evaluate(({payload,id})=>window.__step2.eventHook('grant_revoked',payload,id),{payload:{grant:'g1',grantee},id});
 assert.equal(revoked?.type,'grant_revoked');await replay(revoked);
 const denied=await snap('revoked');assert.ok(!denied.access&&denied.revoked&&denied.routeExact&&!denied.sameKey);
 await release(held);await fresh();
 scenario='post-sync';phase='teacher-sync';const s=await sync(p);out({scenario,hasReport:!!s?.bericht,rejections:s?.bericht?.verworfen?.length});await snap('after-actual-sync');await fresh();
 scenario='fresh-after-reroute';await p.evaluate(()=>{location.hash='#eltern';});await p.waitForFunction(id=>{const x=window.__argus.state(id);return !x.routeKind&&x.path==='#eltern'&&x.openable&&x.sameKey!==false;},id,{timeout:6000});await fresh();
 out({utc:new Date().toISOString(),errors:f.errors.length+f.K.errors.length});
}catch(e){
 out({scenario,phase,failure:e.message.split('\n').slice(0,4).map(x=>x.replace(/https?:\S+/g,'[local]')),location:e.stack.split('\n').filter(x=>x.includes('.mjs:'))});process.exitCode=1;
 if(p&&id)try{await snap('failure-diagnostic');}catch{}
}finally{for(const close of handles)await close();}
