import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:'shell'});
const p=await b.newPage();await p.setViewport({width:1366,height:768});await p.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
const ins=await p.$$('#calc input');
const typeIn=async(i,v)=>{await i.focus();await i.evaluate(e=>e.select());await p.keyboard.type(v);await i.evaluate(e=>e.blur())};
const tot=()=>p.$eval('#calc-total',e=>e.textContent);
const out={};
await typeIn(ins[0],'2');await typeIn(ins[1],'1');await typeIn(ins[2],'1');await typeIn(ins[3],'7');
out.expect58=await tot();
await typeIn(ins[1],'-3');out.minusKey=await ins[1].evaluate(e=>e.value);
await typeIn(ins[1],'2.9');out.decimalKey=await ins[1].evaluate(e=>e.value);
await typeIn(ins[1],'99');out.cap=await ins[1].evaluate(e=>e.value);
await typeIn(ins[1],'');out.emptyBlur=await ins[1].evaluate(e=>e.value);out.totalAfter=await tot();
await ins[1].evaluate(e=>{e.value='-5';e.dispatchEvent(new Event('change'))});out.pastedNeg=await ins[1].evaluate(e=>e.value);
// simulate date after cutoff by overriding Date before load
const p2=await b.newPage();await p2.evaluateOnNewDocument(()=>{const R=Date;const fixed=new R('2027-04-01T10:00:00Z').getTime();globalThis.Date=class extends R{constructor(...a){a.length?super(...a):super(fixed)}static now(){return fixed}}});
await p2.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
out.afterCutoff=await p2.evaluate(()=>({earlyDisabled:document.querySelector('input[data-early]').disabled,closedNote:!document.querySelector('.eb-closed').hidden,openNote:!document.querySelector('.eb-open').hidden}));
// boundary: 31 Mar 23:30 UTC = 00:30 BST on 1 Apr London -> closed
const p3=await b.newPage();await p3.evaluateOnNewDocument(()=>{const R=Date;const fixed=new R('2027-03-31T23:30:00Z').getTime();globalThis.Date=class extends R{constructor(...a){a.length?super(...a):super(fixed)}static now(){return fixed}}});
await p3.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
out.boundary_2330UTC_31Mar=await p3.evaluate(()=>document.querySelector('input[data-early]').disabled?'closed (London is already 1 Apr)':'open');
console.log(JSON.stringify(out,null,1));await b.close();
