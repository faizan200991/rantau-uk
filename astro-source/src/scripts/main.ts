export {};
/** Progressive enhancement only. All content is already present in the static HTML. */
const html = document.documentElement;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const KEY = 'rantau-lang';

/* ---------- Language: toggles html[lang]; CSS shows the matching spans. No re-render, so form state survives. ---------- */
function applyLang(l: 'en' | 'ms') {
  html.lang = l === 'ms' ? 'ms' : 'en-GB';
  const btn = document.getElementById('lang-btn');
  if (btn) { btn.textContent = l === 'ms' ? 'EN' : 'BM'; btn.setAttribute('aria-label', l === 'ms' ? 'EN: switch to English' : 'BM: tukar ke Bahasa Melayu'); }
  $$('[data-ms-label]').forEach((el) => {
    const attr = el.tagName === 'IMG' ? 'alt' : 'aria-label';
    if (!el.dataset.enLabel) el.dataset.enLabel = el.getAttribute(attr) ?? '';
    el.setAttribute(attr, l === 'ms' ? el.dataset.msLabel! : el.dataset.enLabel);
  });
  $$('option[data-ms]').forEach((o) => { if (!o.dataset.en) o.dataset.en = o.textContent ?? ''; o.textContent = l === 'ms' ? o.dataset.ms! : o.dataset.en!; });
  const t = document.querySelector<HTMLElement>('title[data-ms]');
  if (t) { if (!t.dataset.en) t.dataset.en = document.title; document.title = l === 'ms' ? t.dataset.ms! : t.dataset.en; }
  try { localStorage.setItem(KEY, l); } catch { /* storage may be blocked */ }
}
document.getElementById('lang-btn')?.addEventListener('click', () => applyLang(html.lang.startsWith('ms') ? 'en' : 'ms'));
applyLang(html.lang.startsWith('ms') ? 'ms' : 'en');

/* ---------- Mobile menu ---------- */
const mb = document.getElementById('menu-btn'), nav = document.getElementById('site-nav');
const closeNav = () => { nav?.classList.remove('open'); mb?.setAttribute('aria-expanded', 'false'); };
mb?.addEventListener('click', () => mb.setAttribute('aria-expanded', String(nav!.classList.toggle('open'))));
nav?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) closeNav(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav?.classList.contains('open')) { closeNav(); mb?.focus(); } });

/* ---------- Tabs (programme) ---------- */
$$('[data-tabs]').forEach((root) => {
  const tabs = $$('[role=tab]', root), panels = $$('[role=tabpanel]', root);
  const sel = (i: number, focus = false) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = i !== j; });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => sel(i)));
  root.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement as HTMLElement); if (i < 0) return;
    const map: Record<string, number> = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (e.key in map) { e.preventDefault(); sel(map[e.key], true); }
  });
  sel(0);
});

/* ---------- UK chapter map + list share one selection ---------- */
const status = document.getElementById('chapter-status');
function pick(key: string) {
  $$('[data-chapter]').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.chapter === key)));
  const src = document.querySelector<HTMLElement>(`button[data-chapter="${key}"] .lbl`);
  if (status && src) status.innerHTML = src.innerHTML;
}
$$('[data-chapter]').forEach((el) => {
  el.addEventListener('click', () => pick(el.dataset.chapter!));
  el.addEventListener('keydown', (e) => { if (el.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(el.dataset.chapter!); } });
});

/* ---------- History year nav highlight ---------- */
const links = $$<HTMLAnchorElement>('.yrs a');
if (links.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', String(a.hash === '#' + en.target.id))); }), { rootMargin: '-35% 0px -55% 0px' });
  links.forEach((a) => { const t = document.querySelector(a.hash); if (t) io.observe(t); });
}

/* ---------- Demo ticket calculator: integers 0-20, early-bird date-aware in Europe/London ---------- */
const calc = document.querySelector<HTMLFormElement>('#calc');
if (calc) {
  const inputs = $$<HTMLInputElement>('input[data-price]', calc), out = document.getElementById('calc-total')!;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const part = (key: string) => parts.find(p => p.type === key)?.value ?? '';
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  const open = !calc.dataset.earlyUntil || today <= calc.dataset.earlyUntil;
  calc.querySelector<HTMLElement>('.eb-open')!.hidden = !open;
  calc.querySelector<HTMLElement>('.eb-closed')!.hidden = open;
  const early = calc.querySelector<HTMLInputElement>('input[data-early]');
  if (early && !open) { early.value = '0'; early.disabled = true; }
  const clean = (i: HTMLInputElement) => Math.min(20, Math.max(0, Math.floor(Number(i.value) || 0)));
  const update = () => { out.textContent = '£' + inputs.reduce((s, i) => s + clean(i) * Number(i.dataset.price), 0); };
  inputs.forEach((i) => {
    i.addEventListener('keydown', (e) => { if (['e', 'E', '+', '-', '.', ','].includes(e.key)) e.preventDefault(); });
    i.addEventListener('input', update);
    i.addEventListener('change', () => { i.value = String(clean(i)); update(); });
  });
  calc.addEventListener('submit', (e) => e.preventDefault());
  update();
}

/* ---------- Demo forms: nothing is sent or stored ---------- */
$$<HTMLFormElement>('.demo-form').forEach((f) => {
  const err = f.querySelector<HTMLElement>('.err')!, ok = f.querySelector<HTMLElement>('.ok')!;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (f.elements.namedItem('name') as HTMLInputElement).value.trim();
    const mail = (f.elements.namedItem('email') as HTMLInputElement).value.trim();
    const valid = name.length > 0 && /^\S+@\S+\.\S+$/.test(mail);
    err.hidden = valid; ok.hidden = !valid;
    if (valid) f.reset();
  });
  f.addEventListener('input', () => { err.hidden = true; ok.hidden = true; });
  f.querySelector<HTMLFieldSetElement>('[data-demo-fields]')?.removeAttribute('disabled');
});

/* Join options use existing independent forms and preserve inputs. */
const joinChoices = $$<HTMLButtonElement>('[data-join-choice]');
const joinPanels = $$('[data-join-panel]');
function selectJoin(kind: string) {
  joinChoices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.joinChoice === kind)));
  joinPanels.forEach(p => p.hidden = p.dataset.joinPanel !== kind);
}
joinChoices.forEach(b => b.addEventListener('click', () => selectJoin(b.dataset.joinChoice!)));
function followJoinHash() { const id = location.hash.slice(1); const panel = joinPanels.find(p => p.id === id); if(panel) { selectJoin(panel.dataset.joinPanel!); requestAnimationFrame(() => panel.scrollIntoView({block:'start'})); } else if(id === 'join') selectJoin('member'); }
if(joinPanels.length) { selectJoin('member'); followJoinHash(); addEventListener('hashchange', followJoinHash); document.addEventListener('click', e => {const link = (e.target as Element).closest('a[href="#volunteer"],a[href="#stalls"],a[href="#join"]'); if(link && link.getAttribute('href')===location.hash) followJoinHash();}); }
html.classList.add('js');

/* ---------- V5: cinematic 2.5D journey, actual CSS 3D perspective, progressive enhancement ---------- */
const hero = document.querySelector<HTMLElement>('.hero');
const scenes = $$<HTMLElement>('.hero .layer');
const sceneButtons = $$<HTMLButtonElement>('[data-journey]');
const autoButton = document.querySelector<HTMLButtonElement>('[data-journey-auto]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 900px)');
let auto = true, activeScene = -1, manual = 0.5, raf = 0;
let px = 0, py = 0, vx = 0, vy = 0;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const ease = (n: number) => { const t = clamp01(n); return t*t*(3-2*t); };
const motion = () => wide.matches && !reduced.matches;
const kl = hero?.querySelector<HTMLElement>('.kl'), lon = hero?.querySelector<HTMLElement>('.lon'), journey = hero?.querySelector<HTMLElement>('.journey');
const flight = hero?.querySelector<HTMLElement>('.wau-flight'), kite = hero?.querySelector<HTMLElement>('.wau');
const path = hero?.querySelector<SVGPathElement>('.trail-active');
const flightPath = hero?.querySelector<HTMLElement>('.flight-path');
const glow = hero?.querySelector<HTMLElement>('.light-sweep');
const atmosphere = hero?.querySelector<HTMLElement>('.atmosphere');
function updateHero() {
  if (!hero || !kl || !lon || !journey || !flight || !kite || !path || !flightPath || !glow || !atmosphere) return;
  if (hero.getBoundingClientRect().bottom < 0 && auto && activeScene!==-1) return;
  const p = auto ? (motion() ? clamp01(-hero.getBoundingClientRect().top / (hero.offsetHeight * .62)) : .5) : manual;
  // Preserve the photographic composite as a stable midpoint; a separate moving kite appears only over the skyline scenes.
  const first = 1-ease(p/.43), last = ease((p-.57)/.43);
  kl.style.opacity=String(first); lon.style.opacity=String(last);
  // The underlying midpoint image remains opaque when the two other layers crossfade over it.
  journey.style.opacity='1';
  kl.style.zIndex='1'; lon.style.zIndex='1'; journey.style.zIndex='0';
  if (motion()) {
    vx += (px-vx)*.12; vy += (py-vy)*.12;
    kl.style.transform=`translate3d(${vx*9}px,${p*-24+vy*5}px,0) scale(${1.04+p*.12})`;
    lon.style.transform=`translate3d(${vx*7}px,${(1-p)*24+vy*5}px,0) scale(${1.05+(1-p)*.09})`;
    journey.style.transform=`translate3d(${vx*12}px,${(p-.5)*-18+vy*7}px,0) scale(1.045)`;
    flight.style.opacity=String(Math.max(first,last)*.98);
    flight.style.transform=`translate3d(${(p-.5)*90+vx*12}px,${(1-p)*42+vy*8}px,${32+Math.sin(p*Math.PI)*72}px)`;
    kite.style.transform=`rotateX(${9+vy*10+Math.sin(p*6)*9}deg) rotateY(${-25+p*48+vx*15}deg) rotateZ(${-13+p*25}deg)`;
    path.style.strokeDashoffset=String(1-p); flightPath.style.opacity=String(Math.max(first,last)*.65);
    glow.style.opacity=String(.2+Math.sin(p*Math.PI)*.45); atmosphere.style.opacity='.8';
    atmosphere.style.transform=`translate3d(${vx*18+p*22}px,${vy*12-p*18}px,0)`;
  } else {
    for(const el of [...scenes, flight, kite, atmosphere]) el.style.transform='';
    flight.style.opacity='0'; flightPath.style.opacity='0'; glow.style.opacity='0'; atmosphere.style.opacity='0';
  }
  const next = p<.25?0:p>.75?2:1;
  if(next!==activeScene){activeScene=next;sceneButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===next)));}
  autoButton?.setAttribute('aria-pressed',String(auto));
  if(motion() && Math.abs(px-vx)+Math.abs(py-vy)>.03) schedule();
}
function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;updateHero();});}
if(hero){
  sceneButtons.forEach(b=>b.addEventListener('click',()=>{auto=false;manual=Number(b.dataset.journey)/2;schedule();}));
  autoButton?.addEventListener('click',()=>{auto=true;schedule();});
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&motion()){const r=hero.getBoundingClientRect();px=(e.clientX-r.left)/r.width*2-1;py=(e.clientY-r.top)/r.height*2-1;schedule();}});
  hero.addEventListener('pointerleave',()=>{px=py=0;schedule();});
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
  reduced.addEventListener('change',schedule);wide.addEventListener('change',schedule);
  // Keep the enhancement functional without GSAP or WebGL; no pinned sections or scroll interception.
  updateHero();
}
/* Page progress and current navigation: native, small, no dependency on animation libraries. */
const line=document.getElementById('string-line'), progressKite=document.getElementById('string-kite');
let progressFrame=0;
function updateProgress(){progressFrame=0;const p=clamp01(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));if(line)line.style.transform=`scaleX(${p})`;if(progressKite)progressKite.style.transform=`translateX(${p*Math.max(0,document.documentElement.clientWidth-18)}px)`;}
addEventListener('scroll',()=>{if(!progressFrame)progressFrame=requestAnimationFrame(updateProgress);},{passive:true});updateProgress();
const navLinks=$$<HTMLAnchorElement>('#site-nav a');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)navLinks.forEach(a=>a.hash==='#'+entry.target.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));},{rootMargin:'-15% 0px -65% 0px'});navLinks.forEach(a=>{const section=document.getElementById(a.hash.slice(1));if(section)observer.observe(section);});}
