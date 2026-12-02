import chromium from '@sparticuz/chromium';import lighthouse from 'lighthouse';import * as cl from 'chrome-launcher';import fs from 'fs';
const path=await chromium.executablePath();
const chrome=await cl.launch({chromePath:path,chromeFlags:['--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--single-process','--no-zygote']});
const out={};
for(const mode of ['mobile','desktop']){
 const cfg=mode==='desktop'?{extends:'lighthouse:default',settings:{formFactor:'desktop',screenEmulation:{mobile:false,width:1350,height:940,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1}}}:undefined;
 const r=await lighthouse('http://localhost:4321/',{port:chrome.port,output:'json',logLevel:'error'},cfg);
 const c=r.lhr.categories,a=r.lhr.audits;
 out[mode]={performance:Math.round(c.performance.score*100),accessibility:Math.round(c.accessibility.score*100),'best-practices':Math.round(c['best-practices'].score*100),seo:Math.round(c.seo.score*100),
  FCP:a['first-contentful-paint'].displayValue,LCP:a['largest-contentful-paint'].displayValue,TBT:a['total-blocking-time'].displayValue,CLS:a['cumulative-layout-shift'].displayValue,SI:a['speed-index'].displayValue,
  failed:Object.values(a).filter(x=>x.score!==null&&x.score<1&&x.scoreDisplayMode!=='informative'&&x.scoreDisplayMode!=='notApplicable'&&x.scoreDisplayMode!=='manual').map(x=>x.id+' ('+x.score+')')};
}
await chrome.kill();console.log(JSON.stringify(out,null,1));
