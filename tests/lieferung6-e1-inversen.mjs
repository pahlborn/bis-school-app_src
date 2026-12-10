// Exact bounded E1 inverse; every other baseline byte remains protected.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {invertF011File,invertF011Functions} from './f011-inversen.mjs';
const pins=JSON.parse(readFileSync(new URL('./fixtures/lieferung6-e1-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertE1File(path,source){source=invertF011File(path,source);const p=pins.files[path];assert.ok(p,path);assert.equal(sha(source),p.afterSHA256,path+' exact authorized E1 bytes');for(const e of p.edits){assert.equal(source.split(e.after).length,2,path+' one exact E1 edit');source=source.replace(e.after,()=>e.before);}assert.equal(sha(source),p.beforeSHA256,path+' every other byte unchanged');return source;}
export function invertE1Functions(actual){actual=invertF011Functions(actual);const prior={...actual};for(const e of pins.files['index.html'].edits.filter(e=>e.name)){assert.equal(actual[e.name],e.after,e.name+' exact E1 function');prior[e.name]=e.before;}return prior;}
