import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
const base='/workspace/work/du01/probe/', pin='06bacfa5d22eb7e77a00e426e02053af611d12d8';
const read=fs.readFileSync;
const loaded=new Set();
fs.readFileSync=function(file,...args){
 const path=file instanceof URL?fileURLToPath(file):file;
 if(typeof path==='string'&&path.startsWith(base+'docs/')&&!fs.existsSync(path)){
  const rel=path.slice(base.length);
  const bytes=execFileSync('git',['show',pin+':'+rel],{cwd:base,maxBuffer:16000000});
  if(!loaded.has(rel))console.log('read sparse '+pin+':'+rel,bytes.length);
  loaded.add(rel);
  const enc=typeof args[0]==='string'?args[0]:args[0]?.encoding;
  return enc?bytes.toString(enc):bytes;
 }
 return read.call(fs,file,...args);
};
