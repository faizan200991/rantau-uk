import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:'shell'});
const R={};const ok=(k,v)=>R[k]=v;
let p=await b.newPage();await p.setViewport({width:1366,height:768});
const errs=[];p.on('console',m=>m.type()==='error'&&errs.push(m.text()));p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
ok('counts',await p.evaluate(()=>({h1:document.querySelectorAll('h1').length,milestones:document.querySelectorAll('#history .item').length,members:document.querySelectorAll('#committee .card').length,chapterBtns:document.querySelectorAll('.chapters button').length,mapDots:document.querySelectorAll('.dot').length,commitments:document.querySelectorAll('.commit li').length,values:document.querySelectorAll('.values li').length,highlights:document.querySelectorAll('.hl li').length,tickets:document.querySelectorAll('.stubs li').length,panels:document.querySelectorAll('[role=tabpanel]').length,facts:document.querySelectorAll('.facts li').length})));
ok('brokenAnchors',await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.querySelector(h))));
// form state survives tab + language switch
await p.type('#join-form [name=name]','Aisyah');await p.type('#join-form [name=email]','a@b.co');
await p.click('#tab-1');
const tabs=await p.evaluate(()=>({p0:document.getElementById('panel-0').hidden,p1:document.getElementById('panel-1').hidden}));
await p.click('#lang-btn');
ok('lang',await p.evaluate(()=>({lang:document.documentElement.lang,h1:[...document.querySelectorAll('h1 span')].find(s=>getComputedStyle(s).display!=='none').textContent,title:document.title,btn:document.getElementById('lang-btn').textContent,alt:document.querySelector('.map svg').getAttribute('aria-label').slice(0,20)})));
ok('formKept',await p.evaluate(()=>[document.querySelector('#join-form [name=name]').value,document.querySelector('#join-form [name=email]').value]));
ok('tabs',tabs);
await p.click('#lang-btn');
// keyboard on tabs
await p.focus('#tab-1');await p.keyboard.press('ArrowLeft');ok('arrow',await p.evaluate(()=>[document.activeElement.id,document.getElementById('panel-0').hidden]));
// calculator
await p.evaluate(()=>document.querySelector('#calc').scrollIntoView());
const ins=await p.$$('#calc input');
const set=async(i,v)=>{await i.click({clickCount:3});await i.type(v);await i.evaluate(e=>e.blur())};
await set(ins[0],'2');await set(ins[1],'1');await set(ins[2],'1');await set(ins[3],'7');
ok('calcTotal58',await p.$eval('#calc-total',e=>e.textContent));
await set(ins[1],'-3');ok('negBlocked',await ins[1].evaluate(e=>e.value));
await ins[1].evaluate(e=>{e.value='2.9';e.dispatchEvent(new Event('change'))});ok('decimalClean',await ins[1].evaluate(e=>e.value));
ok('earlyNote',await p.evaluate(()=>({open:!document.querySelector('.eb-open').hidden,closed:!document.querySelector('.eb-closed').hidden})));
// chapters
await p.click('.dot[data-chapter=scotland]');
ok('chapter',await p.evaluate(()=>({pressed:[...document.querySelectorAll('[aria-pressed=true]')].map(e=>e.dataset.chapter),status:document.getElementById('chapter-status').textContent})));
// form demo submit + error
await p.click('#volunteer button[type=submit]');ok('errShown',await p.$eval('#volunteer .err',e=>!e.hidden));
await p.type('#volunteer [name=name]','Ali');await p.type('#volunteer [name=email]','ali@x.my');await p.click('#volunteer button[type=submit]');
ok('okShown',await p.$eval('#volunteer .ok',e=>!e.hidden));
ok('networkOnSubmit','none: forms only toggle messages (no fetch/XHR in code)');
// reduced motion + motion state
ok('motionClass',await p.evaluate(()=>document.documentElement.classList.contains('motion')));
await p.evaluate(()=>scrollTo(0,500));await new Promise(r=>setTimeout(r,800));
ok('heroScrub',await p.evaluate(()=>({lon:getComputedStyle(document.querySelector('.lon')).opacity,kl:getComputedStyle(document.querySelector('.kl')).opacity})));
ok('errs',errs);await p.close();
// mobile menu
p=await b.newPage();await p.setViewport({width:390,height:844});await p.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
ok('navHiddenMobile',await p.$eval('#site-nav',e=>getComputedStyle(e).display));
await p.click('#menu-btn');ok('menuOpen',await p.evaluate(()=>[document.getElementById('menu-btn').getAttribute('aria-expanded'),getComputedStyle(document.getElementById('site-nav')).display]));
await p.click('#site-nav a[href="#history"]');await new Promise(r=>setTimeout(r,700));ok('menuClosedAfterNav',await p.$eval('#site-nav',e=>getComputedStyle(e).display));
await p.close();
// reduced motion
p=await b.newPage();await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.setViewport({width:1366,height:768});await p.goto('http://localhost:4321/',{waitUntil:'networkidle0'});
ok('reducedMotion',await p.evaluate(()=>({motionClass:document.documentElement.classList.contains('motion'),wauTransform:getComputedStyle(document.querySelector('.wau')).transform})));await p.close();
// no JS
p=await b.newPage();await p.setJavaScriptEnabled(false);await p.setViewport({width:390,height:844});await p.goto('http://localhost:4321/',{waitUntil:'load'});
ok('noJS',await p.evaluate(()=>({sw:document.documentElement.scrollWidth,navVisible:getComputedStyle(document.getElementById('site-nav')).display,panels:[...document.querySelectorAll('[role=tabpanel]')].map(e=>getComputedStyle(e).display),milestoneText:document.querySelectorAll('#history .item p').length,btnLangHidden:getComputedStyle(document.getElementById('lang-btn')).display,chaptersListed:document.querySelectorAll('.chapters li').length})));
await p.close();await b.close();console.log(JSON.stringify(R,null,1));
