#!/bin/sh
# R6 · ein geänderter Name im Elternbereich. Gegenproben ausschließlich im Speicher.
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pinU01,invertU01File,invertU01Functions} from './tests/u01-inversen.mjs';
const first='3967a661cf022ccc6b5e02f78a620fac4f1bfd63',r5='d8718d8c601c563aa15064992bf77150c78e9a16',r6='815dbf099fa671000499a7c3abfe55e4af81b9c8';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const get=(rev,path='index.html')=>git('show',rev+':'+path),sha=x=>createHash('sha256').update(x).digest('hex');
const original=get(first),before=get(r5),after=get(r6);
assert.ok(after===readFileSync('index.html','utf8'));
assert.equal(sha(after),'5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a');
assert.equal(git('diff','--name-only',r5,r6,'--','src','werkzeug','styleguide','index.html','package.json','docs/inhalte').trim(),'index.html');
const fn=text=>text.match(/function prepareParentPreviewSurface\([\s\S]*?\n\}/)[0];
const previous=fn(before),active=fn(after);
const attr='aria-label="'+'$'+"{PL()==='de'?'Vorschau beenden':'Exit preview'}"+'"';
assert.equal(previous.replace('aria-label="Back to home"',()=>attr),active);
assert.ok(before.replace(previous,()=>active)===after);
assert.equal(invertU01Functions({prepareParentPreviewSurface:active}).prepareParentPreviewSurface,fn(original));
const oldPin=JSON.parse(get(r5,'tests/fixtures/u01-allowance.json'));
oldPin.files['index.html'].afterSHA256=sha(after);
oldPin.functions.prepareParentPreviewSurface={afterSHA256:sha(active),start:original.indexOf(fn(original)),length:fn(original).length};
assert.deepEqual(oldPin,pinU01);
for(const label of ['Vorschau beenden','Exit preview']){
 const changed=active.replace(label,'Back to home'),file=after.replace(active,()=>changed);
 assert.ok(changed!==active);
 assert.equal(invertU01Functions({prepareParentPreviewSurface:changed}).prepareParentPreviewSurface,changed);
 assert.ok(invertU01File('index.html',file)===file);
}
console.log(r6,sha(after),'ausschließlich aria-label in prepareParentPreviewSurface, alte Prüfliste bis auf Dateihash und zusätzlichen Funktionsschutz gleich, vier Abweichungen erkannt');
JS
