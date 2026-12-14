// Nur die drei HTML-Ansichten bereitstellen. Keine Dateipfade aus Anfragen lesen.
import { createServer } from 'node:http';
import { build } from './bauen.mjs';
const {viewer,pages}=build();
const host='127.0.0.1';
const port=8765;
const responses=new Map([['/',viewer],['/stand-6/',pages[0]],['/stand-7/',pages[1]]]);
const server=createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('X-Frame-Options','SAMEORIGIN');
  if(req.headers.host!==host+':'+port){res.writeHead(403);res.end();return}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return}
  if(!responses.has(req.url)){res.writeHead(404);res.end();return}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
  res.end(req.method==='HEAD'?undefined:responses.get(req.url));
});
server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port 8765 ist bereits belegt.':e.message);process.exitCode=1});
server.listen(port,host,()=>console.log('Big Quest · http://127.0.0.1:8765/ · Beenden mit Strg+C'));
