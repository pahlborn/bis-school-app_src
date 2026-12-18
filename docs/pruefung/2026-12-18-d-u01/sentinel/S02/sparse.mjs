// Feed exactly the missing docs paths from the pinned tree to the normal builder, in memory.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
const base=resolve(process.env.APP),sha=process.env.HEAD_QA,cache=new Map();
if(!/^[a-f0-9]{40}$/.test(sha)||execFileSync('git',['--no-optional-locks','-C',base,'rev-parse','HEAD'],{encoding:'utf8'}).trim()!==sha)throw Error('wrong revision');
const read=fs.readFileSync;
fs.readFileSync=function(file,...args){
 const path=file instanceof URL?fileURLToPath(file):file;
 if(typeof path==='string'&&resolve(path).startsWith(base+'/docs/')){
  const name=resolve(path).slice(base.length+1),key=sha+':'+name;
  if(!cache.has(key))cache.set(key,execFileSync('git',['--no-optional-locks','-C',base,'show',key],{maxBuffer:10e6}));
  const buf=cache.get(key),enc=typeof args[0]==='string'?args[0]:args[0]?.encoding;
  return enc?buf.toString(enc):Buffer.from(buf);
 }
 return read.call(fs,file,...args);
};
process.on('exit',()=>console.log('Pinned build inputs:',[...cache.keys()].length));
