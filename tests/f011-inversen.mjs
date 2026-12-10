import {invertTeil1File,invertTeil1Functions} from './eltern-styleguide-teil1-inversen.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const pins=JSON.parse(readFileSync(new URL('./fixtures/f011-allowance.json',import.meta.url),'utf8'));
const sha=source=>createHash('sha256').update(source).digest('hex');
export function invertF011File(path,source){
 source=invertTeil1File(path,source);
 const pin=pins.files[path];if(!pin)return source;
 assert.equal(sha(source),pin.afterSHA256,path+' exact authorized F011 source');
 for(const edit of pin.edits){assert.equal(source.split(edit.after).length,2,path+' one exact F011 edit');source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),pin.beforeSHA256,path+' every other byte unchanged');return source;
}
export function invertF011Functions(actual){
 actual=invertTeil1Functions(actual);
 const prior={...actual};for(const[name,pin]of Object.entries(pins.functions)){assert.equal(actual[name],pin.after,name+' exact F011 function');prior[name]=pin.before;}return prior;
}
