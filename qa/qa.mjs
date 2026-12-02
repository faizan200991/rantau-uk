import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';import fs from 'fs';
const VP=[[320,568],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1920,1080],[2560,1440]];
const b=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:'shell'});
const res=[];fs.mkdirSync('shots',{recursive:true});
for(const [w,h] of VP){
 const p=await b.newPage();await p.setViewport({width:w,height:h,deviceScaleFactor:1});
 const errs=[],bad=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
 p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
 await p.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
 const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const off=[];document.querySelectorAll('body *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1)){const cs=getComputedStyle(e);if(cs.position!=='fixed'&&!e.closest('.stage')&&!e.closest('svg')&&!e.classList.contains('skip'))off.push(e.tagName+'.'+e.className+' '+Math.round(b.left)+'..'+Math.round(b.right))}});
  return{sw:document.documentElement.scrollWidth,cw:W,off:off.slice(0,6),hdr:document.querySelector('header.site').getBoundingClientRect().height,map:document.querySelector('.map svg').getBoundingClientRect().width}});
 res.push({vp:`${w}x${h}`,...r,errs,bad});
 if([320,390,768,1366].includes(w)){await p.screenshot({path:`shots/top-${w}.png`});}
 await p.close();
}
console.log(JSON.stringify(res,null,1));await b.close();
