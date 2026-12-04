from pathlib import Path
exec(Path(__file__).with_name('browser-regression.py').read_text().split('with sync_playwright() as p:')[0])
from collections import Counter
results={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox'])
 for w,h in [(390,844),(1366,768)]:
  pg=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');pg.set_default_timeout(4000);pg.set_content(embedded,wait_until='load');pg.wait_for_function('document.documentElement.classList.contains("js")')
  # Open optional views and expanded committee for keyboard traversal. Do not open every biography (nested details separately tested).
  pg.evaluate('''()=>{for(const id of ['find-rantau','team-full','weekend-plan','involvement'])document.getElementById(id).open=true;window.scrollTo(0,0);document.activeElement.blur()}''')
  if w==390:pg.locator('#menu-btn').click();pg.locator('#menu-btn').focus();pg.keyboard.press('Escape');assert not pg.locator('#site-nav').evaluate('e=>e.classList.contains("open")');pg.evaluate('document.activeElement.blur();scrollTo(0,0)')
  # sequential Tab traversal with focus visibility below sticky header; keep record of wholly hidden controls
  seen=set();hidden=[];trace=[]
  for _ in range(220):
   pg.keyboard.press('Tab');pg.wait_for_timeout(30)
   d=pg.evaluate('''()=>{let e=document.activeElement,r=e.getBoundingClientRect(),head=document.querySelector('header.site').getBoundingClientRect();return {tag:e.tagName, name:e.getAttribute('aria-label')||e.innerText?.trim().slice(0,55)||e.getAttribute('id')||e.getAttribute('data-chapter')||e.getAttribute('name')||'', key:[...document.querySelectorAll('*')].indexOf(e), top:r.top,bottom:r.bottom,left:r.left,right:r.right,header:head.bottom, exempt:e.closest('header.site')!==null||e.classList.contains('skip'), visible:r.width>0&&r.height>0}}''')
   if d['key'] in seen:break
   seen.add(d['key']);trace.append(d)
   if d['visible'] and not d['exempt'] and d['bottom']<=d['header'] and d['bottom']>0:hidden.append(d)
  cdp=pg.context.new_cdp_session(pg);ax=cdp.send('Accessibility.getFullAXTree')['nodes'];roles={'button','link','checkbox','radio','combobox','spinbutton','textbox','tab','DisclosureTriangle'}
  unnamed=[{'role':n.get('role',{}).get('value'),'id':n.get('backendDOMNodeId')} for n in ax if not n.get('ignored') and n.get('role',{}).get('value') in roles and not n.get('name',{}).get('value')]
  # solid-colour text contrast checks: skip image/gradient background layers and disabled elements; identify issues for manual review.
  contrast=pg.evaluate('''()=>{function rgba(s){return s.match(/[\\d.]+/g)?.map(Number)||[]}function lum(c){return c.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0)}let bad=[],tested=0;for(const e of document.querySelectorAll('body *')){if(!e.getClientRects().length||e.closest('.hero,svg,[aria-hidden=true],:disabled')||!Array.from(e.childNodes).some(n=>n.nodeType===3&&n.textContent.trim()))continue;let cs=getComputedStyle(e);if(cs.visibility!=='visible'||cs.display==='none')continue;let fg=rgba(cs.color),bg=null;for(let k=e;k;k=k.parentElement){let c=getComputedStyle(k);if(c.backgroundImage!=='none'){bg=null;break;}let x=rgba(c.backgroundColor);if(x.length===3||x[3]===1){bg=x;break}if(x[3]>0){bg=null;break}}if(!bg||fg.length<3||fg[3]!==undefined&&fg[3]!==1)continue;let a=lum(fg),z=lum(bg),ratio=(Math.max(a,z)+.05)/(Math.min(a,z)+.05),size=parseFloat(cs.fontSize),bold=Number(cs.fontWeight)>=700;let min=size>=24||size>=18.666&&bold?3:4.5;tested++;if(ratio+0.01<min)bad.push({tag:e.tagName,cl:e.className,text:e.innerText.trim().slice(0,70),ratio:+ratio.toFixed(2),min,fg:cs.color,bg:bg.slice(0,3)});}return {tested,bad}}''')
  results[f'{w}x{h}']={'tab_stops':len(seen),'wholly_hidden_under_header':hidden,'unnamed_accessible_controls':unnamed,'solid_text_contrast':contrast};print(w,len(seen),'hidden',len(hidden),'unnamed',unnamed,'contrast',contrast['tested'],contrast['bad'][:20],flush=True);pg.close()
 b.close()
(root/'qa/accessibility-observations.json').write_text(json.dumps(results,indent=2))
