// D-06 · PI 07 · isolate the real decision and catalogue functions, no production data.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
function section(start,end){
 const i=html.indexOf('function '+start+'('),j=html.indexOf('function '+end+'(',i);
 assert.ok(i>=0&&j>i);
 return html.slice(i,j);
}
const source=section('d06Cause','d06Choices')+section('issueSummary','d06Issues');
function setup({grants=[],entry={},access=false}={}){
 const student={id:'a',role:'student',name:'Mia Muster'};
 const ctx={state:{routeKidId:'a'},adultUser:{user:'parent'},parentEntry:entry,
   accByRef:q=>q.id?student:{id:'p'},parentKidAccess:()=>access,
   kontoIch:()=>({art:'parent',kennung:'k'}),KONTO_UI:true,
   dayKey:()=>'2026-12-18',kidRead:(a,k)=>k==='grants'?grants:a[k],
   germanPossessive:n=>n==='Mia',esc:s=>s};
 return runInNewContext(source+';({cause:d06Cause,info:d06Info,first:d06FirstName,summary:issueSummary})',ctx);
}
test('D06: reliable cause, unknown if ambiguous or unrelated',()=>{
 const grant={id:'g123',grantee:'p'};
 const cause=g=>setup({grants:[{...grant,...g}]}).cause({});
 assert.equal(cause({until:'2026-12-17'}),'BQ-2003');
 assert.equal(cause({revokedAt:'2020-02-29T10:00:00Z'}),'BQ-2003');
 for(const g of [{until:'2026-12-18'},{until:'2024-99-99'},{revokedAt:'false'},
   {revokedAt:'2999-01-01T10:00:00Z'},{until:'2024-01-01',id:' '},{until:'2024-01-01',grantee:'q'}]){
   assert.equal(cause(g),'BQ-2007');
 }
 assert.equal(setup().cause({invalid:true}),'BQ-2002');
 assert.equal(setup().cause({preview:true}),'BQ-2006');
 assert.equal(setup({entry:{removedChild:'a',removedBy:'k'}}).cause({}),'BQ-2005');
 for(const entry of [{},{removedChild:'b',removedBy:'k'},{removedChild:'a',removedBy:'x'}])
   assert.equal(setup({entry}).cause({}),'BQ-2007');
});
test('D06: only authorized first names and localized messages',()=>{
 const c={id:'a',acc:{id:'a',name:'Mia Muster'}};
 assert.equal(setup().first(c),'');
 const {first,info,summary}=setup({access:true});
 assert.equal(first(c),'Mia');
 assert.equal(first({...c,id:'b'}),'');
 assert.match(info('BQ-2004',true,first(c)).message,/von Mia/);
 for(const de of [true,false])for(let n=2;n<=7;n++){
   const id='BQ-200'+n, item=info(id,de);
   assert.ok(item.title&&item.message);
   assert.equal(item.parts.length,3);
   assert.ok(item.parts.every(s=>s.trim().length>0&&!s.includes('Mia')));
   assert.ok(summary(id,item.title).includes(id+' · '+item.title));
   assert.notEqual(item.title,info(id,!de).title);
 }
});
