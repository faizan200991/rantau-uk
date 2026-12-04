from pathlib import Path
from bs4 import BeautifulSoup as B
from playwright.sync_api import sync_playwright
import base64,mimetypes,re,json,io,os,shutil
from PIL import Image
root=Path(__file__).resolve().parents[1];base=root/'dist'
s=B((base/'index.html').read_text(),'html.parser')
def data(path):
 p=base/path.lstrip('/').split('?')[0];return 'data:'+(mimetypes.guess_type(p)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
for l in s.select('link[rel=preload]'):l.decompose()
for l in s.select('link[rel=stylesheet]'):
 st=s.new_tag('style');css=(base/l['href'].lstrip('/')).read_text();st.string=re.sub(r'url\(["\']?(/assets/[^)"\']+)["\']?\)',lambda m:'url("'+data(m[1])+'")',css);l.replace_with(st)
for i in s.select('img[src]'):
 i['src']=data(i['src']);i.attrs.pop('srcset',None);i.attrs.pop('sizes',None);i['loading']='eager'
for sc in s.select('script[src]'):
 code=(base/sc['src'].lstrip('/')).read_text().replace('export {};','');sc.attrs.pop('src');sc.attrs.pop('type',None);sc.string=code
embedded=str(s)
result={'scope':'Production HTML with local images, CSS and scripts embedded in Chromium. HTTP navigation blocked; network delivery, CSP and Lighthouse not measured.','responsive':[],'functional':[],'keyboard':{},'fallback':{},'motion':{},'print':{},'clipboard':{}}
sizes=[(320,568),(390,844),(430,932),(768,1024),(1024,768),(1366,768),(1920,1080),(2560,1440)]
def layout(pg,w):
 d=pg.evaluate('''() => ({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,overflow:[...document.querySelectorAll('main *,header.site *,footer *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).position!=='absolute'&&r.right>innerWidth+2&&!e.closest('.stage')}).slice(0,8).map(e=>e.tagName+'.'+(typeof e.className==='string'?e.className:'')),broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getBoundingClientRect().width>0).length,missingAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)})''');assert d['width']<=w+1 and not d['overflow'] and not d['broken'] and not d['missingAnchors'],(w,d);return d
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or None,args=['--no-sandbox','--disable-dev-shm-usage']);
 def setup(pg):
  pg.set_default_timeout(5000);pg.set_content(embedded,wait_until='load',timeout=12000);pg.wait_for_function('document.documentElement.classList.contains("js")')
 for w,h in sizes:
  pg=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));setup(pg)
  for lang in ['en','ms']:
   pg.locator(f'[data-lang="{lang}"]').click();d=layout(pg,w);result['responsive'].append({'viewport':f'{w}x{h}','lang':lang,**d});print(w,lang,d['height'],flush=True)
  pg.locator('[data-lang="en"]').click();pg.locator('button[data-chapter="wales"]').click();assert pg.locator('#journey-region').input_value()=='wales'
  pg.locator('[data-open-discovery]').click();assert pg.locator('#find-rantau').evaluate('e=>e.open');assert 'Wales' in pg.locator('#journey-region-status').inner_text()
  for k in ['resident','festival','contribute','new']:
   pg.locator(f'input[name="journey-profile"][value="{k}"]').check();assert pg.locator(f'[data-profile="{k}"]').is_visible();assert pg.locator('[data-profile]:visible').count()==1
  pg.locator('#journey-region').select_option('scotland');assert pg.locator('button[data-chapter="scotland"]').get_attribute('aria-pressed')=='true';assert pg.locator('g[data-chapter="scotland"]').get_attribute('aria-pressed')=='true';assert 'Scotland' in pg.locator('#journey-region-link').inner_text()
  pg.locator('[data-profile="new"] a[href="#y2017"]').click();assert pg.locator('#y2017').is_visible()
  for year in [1998,2001,2006,2012,2017,2020,2023,2026]:
   pg.locator(f'.yrs a[href="#y{year}"]').click();assert pg.locator(f'#y{year}').is_visible()
  pg.locator('#team-full>summary').click();assert pg.locator('#team-full .gallery > li:visible').count()==8
  pg.locator('#team-full .gallery summary').first.click();assert pg.locator('#team-full .gallery details').first.evaluate('e=>e.open');pg.locator('[data-team-close]').click();assert not pg.locator('#team-full').evaluate('e=>e.open')
  pg.locator('[data-activity="0-0"]').check();pg.locator('#tab-1').click();pg.locator('[data-activity="1-4"]').check();assert pg.locator('[data-activity="0-0"]').is_checked()
  pg.locator('#ticket-1 + button').click();pg.locator('#ticket-2 + button').click();assert pg.locator('#calc-total').inner_text()=='£42'
  pg.locator('#weekend-plan>summary').click();assert pg.locator('#plan-count').inner_text()=='2';plan=pg.locator('#plan-preview').inner_text();assert '£42' in plan and 'Gates open and Jalan Makan starts serving' in plan and 'Closing lantern walk' in plan
  for lang in ['ms','en']:
   pg.locator(f'[data-lang="{lang}"]').click();layout(pg,w);assert '£42' in pg.locator('#plan-preview').inner_text();assert pg.locator('[data-activity="1-4"]').is_checked();assert ('Anggaran jumlah' if lang=='ms' else 'Estimated total') in pg.locator('#plan-preview').inner_text()
  if w in [390,1366]:
   pg.evaluate("document.querySelector('header.site').style.position='static'")
   for selector,filename in [('#find-rantau','discovery'),('#weekend-plan','plan')]:
    png=pg.locator(selector).screenshot(timeout=10000);Image.open(io.BytesIO(png)).convert('RGB').save(root/f'docs/screenshots/{filename}-{w}.webp','WEBP',quality=86)
   pg.evaluate("document.querySelector('header.site').style.position=''")
  pg.locator('[data-clear-activities]').click();assert pg.locator('#plan-count').inner_text()=='0';pg.locator('[data-ticket-reset]').click();assert '£0' in pg.locator('#plan-preview').inner_text()
  for kind in ['member','volunteer','stall']:
   pg.locator(f'[data-join-choice="{kind}"]').click();form=pg.locator(f'[data-join-panel="{kind}"]');assert form.locator('input[name=name]').get_attribute('readonly') is not None;form.locator('button[type=submit]').click();assert form.locator('.ok').is_visible()
  if pg.locator('#menu-btn').is_visible():
   pg.locator('#menu-btn').click();assert pg.locator('#menu-btn').get_attribute('aria-expanded')=='true';pg.keyboard.press('Escape');assert pg.locator('#menu-btn').get_attribute('aria-expanded')=='false'
  assert not errors,errors;result['functional'].append({'viewport':f'{w}x{h}','passed':True,'all_profiles':True,'region_sync':True,'all_history':True,'committee':True,'both_programme_days_and_estimate':True,'both_languages_expanded':True,'all_demo_forms':True});pg.close();print('functions passed',w,flush=True)
  (root/'qa/competition-enhancement-results.json').write_text(json.dumps(result,indent=2))
 pg=b.new_page(viewport={'width':1366,'height':768},reduced_motion='no-preference');errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));setup(pg)
 pg.keyboard.press('Tab');assert pg.locator('.skip').evaluate('e=>e===document.activeElement');pg.keyboard.press('Enter');assert pg.locator('#main').evaluate('e=>e===document.activeElement');result['keyboard']['skip_link']=True
 pg.locator('#find-rantau>summary').focus();pg.keyboard.press('Enter');assert pg.locator('#find-rantau').evaluate('e=>e.open');pg.locator('input[name="journey-profile"][value="new"]').focus();pg.keyboard.press('ArrowRight');assert pg.locator('[data-profile="resident"]').is_visible();result['keyboard']['native_radio_arrows']=True
 pg.locator('g[data-chapter="wales"]').focus();pg.keyboard.press('Enter');assert pg.locator('#journey-region').input_value()=='wales';result['keyboard']['map_enter']=True
 pg.locator('#tab-0').focus();pg.keyboard.press('ArrowRight');assert pg.locator('#panel-1').is_visible();pg.locator('[data-activity="1-0"]').focus();pg.keyboard.press('Space');assert pg.locator('[data-activity="1-0"]').is_checked();result['keyboard']['programme_arrow_and_space']=True
 pg.locator('#ticket-1 + button').focus();pg.keyboard.press('Enter');assert pg.locator('#calc-total').inner_text()=='£12';result['keyboard']['ticket_enter']=True
 pg.locator('#weekend-plan>summary').focus();pg.keyboard.press('Enter');assert pg.locator('#weekend-plan').evaluate('e=>e.open');pg.evaluate('Object.defineProperty(navigator,"clipboard",{configurable:true,value:undefined})');pg.locator('[data-copy-plan]').focus();pg.keyboard.press('Enter');assert pg.locator('#copy-fallback').is_visible();assert '£12' in pg.locator('#plan-copy-text').input_value();result['clipboard']['manual_fallback']=True
 pg.evaluate('window.copiedText="";Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async t=>{window.copiedText=t}}})');pg.locator('[data-copy-plan]').click();assert '£12' in pg.evaluate('window.copiedText');assert pg.locator('#plan-feedback').inner_text()=='Plan copied.';result['clipboard']['mock_clipboard_path']=True
 pg.evaluate('window.printInvoked=false;window.print=()=>{window.printInvoked=true;}');pg.locator('[data-print-plan]').click();assert pg.evaluate('window.printInvoked');pg.emulate_media(media='print');assert pg.locator('#plan-preview').is_visible() and not pg.locator('#about').is_visible() and not pg.locator('header.site').is_visible();result['print']={'print_call_stub':True,'print_media_isolation':True};pg.emulate_media(media='screen');pg.evaluate('dispatchEvent(new Event("afterprint"))')
 pg.locator('[data-motion-toggle]').click();assert pg.locator('html').evaluate('e=>e.classList.contains("still-mode")');pg.locator('[data-journey="2"]').click();pg.wait_for_timeout(100);assert pg.locator('[data-journey="2"]').get_attribute('aria-pressed')=='true';assert pg.locator('.hero .lon').evaluate('e=>e.style.transform')=='';pg.locator('[data-motion-toggle]').click();assert not pg.locator('html').evaluate('e=>e.classList.contains("still-mode")');pg.locator('[data-journey-auto]').click();pg.evaluate('scrollTo(0,300)');pg.wait_for_timeout(200);assert pg.locator('[data-journey-auto]').get_attribute('aria-pressed')=='true';pg.emulate_media(reduced_motion='reduce');pg.wait_for_timeout(150);assert pg.locator('html').evaluate('e=>e.classList.contains("still-mode")');result['motion']={'manual_still':True,'scene_in_still_mode':True,'auto_resume':True,'system_reduce':True};assert not errors,errors;pg.close()
 ctx=b.new_context(viewport={'width':1366,'height':768},java_script_enabled=False);pg=ctx.new_page();pg.set_content(embedded,wait_until='load');assert pg.locator('#history .item:visible').count()==8;pg.locator('#team-full>summary').click();assert pg.locator('#team-full .gallery>li:visible').count()==8;assert pg.locator('#panel-0').is_visible() and pg.locator('#panel-1').is_visible();pg.locator('#find-rantau>summary').click();assert pg.locator('[data-profile]:visible').count()==4;result['fallback']={'eight_history':True,'eight_committee':True,'both_programmes':True,'four_discovery_paths':True};ctx.close();b.close()
(root/'qa/competition-enhancement-results.json').write_text(json.dumps(result,indent=2));print('PASS',flush=True)
