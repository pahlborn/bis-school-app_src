import {test} from 'node:test';import assert from 'node:assert/strict';
import {syncRejectionDetails} from '../../src/module/ansichtszustand.mjs';
const storage=value=>({getItem:()=>JSON.stringify(value)});
test('saved rejection reader returns actual reason/time and only allowlisted technical fields',()=>{
 const at='2026-12-01T10:00:00.000Z',area='person:p_01ABCDEFGHJKMNPQRSTVWXYZ234';
 const result=syncRejectionDetails(storage([{grund:'entschluesseln',am:at,bereich:area,typ:'person_set',token:'secret',payload:{name:'PRIVATE CHILD'},response:'raw server response'}]),new Set([area]));
 assert.equal(result.length,1);assert.equal(result[0].reason,'entschluesseln');assert.equal(result[0].at,at);assert.equal(result[0].type,'person_set');assert.match(result[0].explanation[0],/could not be decrypted/);assert.doesNotMatch(JSON.stringify(result),/secret|PRIVATE CHILD|raw server response/);
});
test('unknown reasons, malformed storage and injected diagnostic strings stay honest and private',()=>{
 const r=syncRejectionDetails(storage([{grund:'__proto__',am:'not a time',bereich:'PRIVATE CHILD',typ:'secret_token',id:'secret_token',kennung:'token'}]),new Set(['PRIVATE CHILD']));assert.equal(r[0].reason,'unknown');assert.match(r[0].explanation[0],/not recognized/);assert.equal(r[0].at,null);assert.equal(r[0].area,null);assert.equal(r[0].type,null);assert.equal(r[0].id,null);assert.doesNotMatch(JSON.stringify(r),/PRIVATE CHILD|secret_token|__proto__/);
 assert.deepEqual(syncRejectionDetails({getItem:()=>'{broken'}),[]);assert.deepEqual(syncRejectionDetails(storage({grund:'unterschrift'})),[]);
});

test('diagnostic reader fails closed for other accounts and revoked areas',()=>{const log=storage([{grund:'unterschrift',bereich:'person:p_owner',am:'2026-12-01T10:00:00Z'},{grund:'entschluesseln',bereich:'schule:p_other'}]);assert.deepEqual(syncRejectionDetails(log),[]);assert.equal(syncRejectionDetails(log,new Set(['person:p_owner'])).length,1);assert.deepEqual(syncRejectionDetails(log,new Set()),[]);});

test('impossible stored timestamps stay unknown rather than becoming another day',()=>{const r=syncRejectionDetails(storage([{bereich:'person:p_owner',grund:'unterschrift',am:'2026-02-31T10:00:00Z'}]),new Set(['person:p_owner']));assert.equal(r[0].at,null);});
