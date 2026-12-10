// Actual PDF exception path with synthetic local data. No rendered DOM, generated
// tasks, downloads, account or permission behavior is replaced by this fixture.
import {readFile} from 'node:fs/promises';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
export const pdfFaultInstrument=raw=>raw.replace(/\}\)\(\);\s*<\/script>/,()=>`const __originalPdf=sheetPdf;let __pdfFaultCalls=0;window.__parentPdfFault={
 set(on){sheetPdf=on?async()=>{__pdfFaultCalls++;throw new Error('synthetic PDF rendering fault');}:__originalPdf;},
 calls:()=>__pdfFaultCalls,
 output:()=>JSON.stringify({sheet:currentSheet,print:document.querySelector('#printArea').innerHTML}),
 async realBytes(){return Array.from(await __originalPdf(currentSheet));}
 };})();</script>`);
export async function parentPdfFaultFixture(t,contextOptions={}){const source=pdfFaultInstrument(await readFile(new URL('../index.html',import.meta.url),'utf8'));return styledFixture(t,{source,contextOptions});}
