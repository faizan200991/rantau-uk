/** Progressive enhancement only. All content is already present in the static HTML. */
const html = document.documentElement;
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const KEY = 'rantau-lang';
/* ---------- Language: toggles html[lang]; CSS shows the matching spans. No re-render, so form state survives. ---------- */
function applyLang(l) {
    html.lang = l === 'ms' ? 'ms' : 'en-GB';
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    $$('[data-ms-label]').forEach((el) => {
        const attr = el.tagName === 'IMG' ? 'alt' : 'aria-label';
        if (!el.dataset.enLabel)
            el.dataset.enLabel = el.getAttribute(attr) ?? '';
        el.setAttribute(attr, l === 'ms' ? el.dataset.msLabel : el.dataset.enLabel);
    });
    $$('option[data-ms]').forEach((o) => { if (!o.dataset.en)
        o.dataset.en = o.textContent ?? ''; o.textContent = l === 'ms' ? o.dataset.ms : o.dataset.en; });
    const t = document.querySelector('title[data-ms]');
    if (t) {
        if (!t.dataset.en)
            t.dataset.en = document.title;
        document.title = l === 'ms' ? t.dataset.ms : t.dataset.en;
    }
    try {
        localStorage.setItem(KEY, l);
    }
    catch { /* storage may be blocked */ }
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang))); 
applyLang(html.lang.startsWith('ms') ? 'ms' : 'en');
/* ---------- Mobile menu ---------- */
const mb = document.getElementById('menu-btn'), nav = document.getElementById('site-nav');
const closeNav = () => { nav?.classList.remove('open'); mb?.setAttribute('aria-expanded', 'false'); };
mb?.addEventListener('click', () => mb.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
nav?.addEventListener('click', (e) => { if (e.target.closest('a'))
    closeNav(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav?.classList.contains('open')) {
    closeNav();
    mb?.focus();
} });
/* ---------- Tabs (programme) ---------- */
$$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role=tab]', root), panels = $$('[role=tabpanel]', root);
    const sel = (i, focus = false) => {
        tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; });
        panels.forEach((p, j) => { p.hidden = i !== j; });
        if (focus)
            tabs[i].focus();
    };
    tabs.forEach((t, i) => t.addEventListener('click', () => sel(i)));
    root.addEventListener('keydown', (e) => {
        const i = tabs.indexOf(document.activeElement);
        if (i < 0)
            return;
        const map = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
        if (e.key in map) {
            e.preventDefault();
            sel(map[e.key], true);
        }
    });
    sel(0);
});
/* ---------- UK chapter map + list share one selection ---------- */
const status = document.getElementById('chapter-status');
function pick(key) {
    $$('[data-chapter]').forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.chapter === key)));
    const src = document.querySelector(`button[data-chapter="${key}"] .lbl`);
    if (status && src)
        status.innerHTML = src.innerHTML;
    const region = document.getElementById('journey-region');
    if(region){ region.value=key; updateRegionStatus(); }
}
$$('[data-chapter]').forEach((el) => {
    el.addEventListener('click', () => pick(el.dataset.chapter));
    el.addEventListener('keydown', (e) => { if (el.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        pick(el.dataset.chapter);
    } });
});
/* ---------- History exhibition: all stories remain in HTML ---------- */
const historyLinks = $$('.yrs a'), historyItems = $$('#history .tl > li');
let historyIndex = 0;
function selectHistory(index) {
    if (!historyItems.length) return;
    historyIndex = Math.max(0, Math.min(historyItems.length - 1, index));
    historyItems.forEach((item, i) => item.hidden = i !== historyIndex);
    historyLinks.forEach((link, i) => { if (i === historyIndex) link.setAttribute('aria-current','true'); else link.removeAttribute('aria-current'); });
    document.getElementById('history-count').textContent = `${historyIndex + 1} / ${historyItems.length}`;
    $$('[data-history-step]').forEach(b => b.disabled = b.dataset.historyStep === '-1' ? historyIndex === 0 : historyIndex === historyItems.length - 1);
}
function historyFromHash(){const i = historyItems.findIndex(x => '#'+x.id === location.hash); if(i >= 0) selectHistory(i);}
historyLinks.forEach((a,i) => a.addEventListener('click', e => {e.preventDefault(); selectHistory(i); history.replaceState(null,'','#'+historyItems[i].id); }));
$$('[data-history-step]').forEach(b => b.addEventListener('click', () => {selectHistory(historyIndex + Number(b.dataset.historyStep)); history.replaceState(null,'','#'+historyItems[historyIndex].id);}));
selectHistory(0); historyFromHash(); addEventListener('hashchange', historyFromHash);
/* Committee: inline expandable full view, same URL and mandatory section. */
const team = document.getElementById('team-full');
function showTeam(){if(team) team.open=true;}
function teamFromHash(){if(location.hash === '#committee' || location.hash === '#team-full') showTeam();}
teamFromHash(); addEventListener('hashchange', teamFromHash);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return; if(a.hash==='#committee') showTeam(); else if(a.closest('#site-nav,footer') && team) team.open=false;});
document.querySelector('[data-team-close]')?.addEventListener('click',()=>{team.open=false; team.querySelector('summary').focus({preventScroll:true}); document.getElementById('committee').scrollIntoView({block:'start'});});
/* ---------- Demo ticket calculator: integers 0-20, early-bird date-aware in Europe/London ---------- */
const calc = document.querySelector('#calc');
if (calc) {
    const inputs = $$('input[data-price]', calc), out = document.getElementById('calc-total');
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const part = (key) => parts.find(p => p.type === key)?.value ?? '';
    const today = `${part('year')}-${part('month')}-${part('day')}`;
    const open = !calc.dataset.earlyUntil || today <= calc.dataset.earlyUntil;
    calc.querySelector('.eb-open').hidden = !open;
    calc.querySelector('.eb-closed').hidden = open;
    const early = calc.querySelector('input[data-early]');
    if (early && !open) {
        early.value = '0';
        early.disabled = true;
    }
    const clean = (i) => Math.min(20, Math.max(0, Math.floor(Number(i.value) || 0)));
    const update = () => { out.textContent = '£' + inputs.reduce((s, i) => s + clean(i) * Number(i.dataset.price), 0); inputs.forEach(i=>{const n=clean(i); i.parentElement.querySelectorAll('[data-step]').forEach(b=>b.disabled=i.disabled || (b.dataset.step==='-1'?n===0:n===20));}); };
    $$('[data-step]',calc).forEach(b=>b.addEventListener('click',()=>{const i=b.parentElement.querySelector('input'); if(!i.disabled){i.value=String(Math.max(0,Math.min(20,clean(i)+Number(b.dataset.step)))); update();}}));
    calc.querySelector('[data-ticket-reset]')?.addEventListener('click',()=>{inputs.forEach(i=>i.value='0');update();});
    inputs.forEach((i) => {
        i.addEventListener('keydown', (e) => { if (['e', 'E', '+', '-', '.', ','].includes(e.key))
            e.preventDefault(); });
        i.addEventListener('input', update);
        i.addEventListener('change', () => { i.value = String(clean(i)); update(); });
    });
    calc.addEventListener('submit', (e) => e.preventDefault());
    update();
}
/* ---------- Demo forms: nothing is sent or stored ---------- */
$$('.demo-form').forEach((f) => {
    const err = f.querySelector('.err'), ok = f.querySelector('.ok');
    f.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = f.elements.namedItem('name').value.trim();
        const mail = f.elements.namedItem('email').value.trim();
        const valid = name.length > 0 && /^\S+@\S+\.\S+$/.test(mail);
        err.hidden = valid;
        ok.hidden = !valid;
        if (valid)
            f.reset();
    });
    f.addEventListener('input', () => { err.hidden = true; ok.hidden = true; });
    f.querySelector('[data-demo-fields]')?.removeAttribute('disabled');
});
/* Join options use existing independent forms and preserve inputs. */
const joinChoices = $$('[data-join-choice]');
const joinPanels = $$('[data-join-panel]');
function selectJoin(kind) {
    joinChoices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.joinChoice === kind)));
    joinPanels.forEach(p => p.hidden = p.dataset.joinPanel !== kind);
}
joinChoices.forEach(b => b.addEventListener('click', () => selectJoin(b.dataset.joinChoice)));
function followJoinHash() { const id = location.hash.slice(1); const panel = joinPanels.find(p => p.id === id); if (panel) {
    selectJoin(panel.dataset.joinPanel);
    requestAnimationFrame(() => panel.scrollIntoView({ block: 'start' }));
}
else if (id === 'join')
    selectJoin('member'); }
if (joinPanels.length) {
    selectJoin('member');
    followJoinHash();
    addEventListener('hashchange', followJoinHash);
    document.addEventListener('click', e => { const link = e.target.closest('a[href="#volunteer"],a[href="#stalls"],a[href="#join"]'); if (link && link.getAttribute('href') === location.hash)
        followJoinHash(); });
}
html.classList.add('js');
/* ---------- V5: cinematic 2.5D journey, actual CSS 3D perspective, progressive enhancement ---------- */
const hero = document.querySelector('.hero');
const scenes = $$('.hero .layer');
const sceneButtons = $$('[data-journey]');
const autoButton = document.querySelector('[data-journey-auto]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 900px)');
let auto = true, activeScene = -1, manual = 0.5, raf = 0;
let px = 0, py = 0, vx = 0, vy = 0;
const clamp01 = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => { const t = clamp01(n); return t * t * (3 - 2 * t); };
let still = false, autoBeforeStill = true;
const motion = () => wide.matches && !reduced.matches && !still;
const kl = hero?.querySelector('.kl'), lon = hero?.querySelector('.lon'), journey = hero?.querySelector('.journey');
const flight = hero?.querySelector('.wau-flight'), kite = hero?.querySelector('.wau');
const path = hero?.querySelector('.trail-active');
const flightPath = hero?.querySelector('.flight-path');
const glow = hero?.querySelector('.light-sweep');
const atmosphere = hero?.querySelector('.atmosphere');
function updateHero() {
    if (!hero || !kl || !lon || !journey || !flight || !kite || !path || !flightPath || !glow || !atmosphere)
        return;
    if (hero.getBoundingClientRect().bottom < 0 && auto && activeScene !== -1)
        return;
    const p = auto ? (motion() ? clamp01(-hero.getBoundingClientRect().top / (hero.offsetHeight * .62)) : .5) : manual;
    // Preserve the photographic composite as a stable midpoint; a separate moving kite appears only over the skyline scenes.
    const first = 1 - ease(p / .43), last = ease((p - .57) / .43);
    kl.style.opacity = String(first);
    lon.style.opacity = String(last);
    // The underlying midpoint image remains opaque when the two other layers crossfade over it.
    journey.style.opacity = '1';
    kl.style.zIndex = '1';
    lon.style.zIndex = '1';
    journey.style.zIndex = '0';
    if (motion()) {
        vx += (px - vx) * .12;
        vy += (py - vy) * .12;
        kl.style.transform = `translate3d(${vx * 9}px,${p * -24 + vy * 5}px,0) scale(${1.04 + p * .12})`;
        lon.style.transform = `translate3d(${vx * 7}px,${(1 - p) * 24 + vy * 5}px,0) scale(${1.05 + (1 - p) * .09})`;
        journey.style.transform = `translate3d(${vx * 12}px,${(p - .5) * -18 + vy * 7}px,0) scale(1.045)`;
        flight.style.opacity = String(Math.max(first, last) * .98);
        flight.style.transform = `translate3d(${(p - .5) * 90 + vx * 12}px,${(1 - p) * 42 + vy * 8}px,${32 + Math.sin(p * Math.PI) * 72}px)`;
        kite.style.transform = `rotateX(${9 + vy * 10 + Math.sin(p * 6) * 9}deg) rotateY(${-25 + p * 48 + vx * 15}deg) rotateZ(${-13 + p * 25}deg)`;
        path.style.strokeDashoffset = String(1 - p);
        flightPath.style.opacity = String(Math.max(first, last) * .65);
        glow.style.opacity = String(.2 + Math.sin(p * Math.PI) * .45);
        atmosphere.style.opacity = '.8';
        atmosphere.style.transform = `translate3d(${vx * 18 + p * 22}px,${vy * 12 - p * 18}px,0)`;
    }
    else {
        for (const el of [...scenes, flight, kite, atmosphere])
            el.style.transform = '';
        flight.style.opacity = '0';
        flightPath.style.opacity = '0';
        glow.style.opacity = '0';
        atmosphere.style.opacity = '0';
    }
    const next = p < .25 ? 0 : p > .75 ? 2 : 1;
    if (next !== activeScene) {
        activeScene = next;
        sceneButtons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === next)));
    }
    autoButton?.setAttribute('aria-pressed', String(auto && motion()));
    if (motion() && Math.abs(px - vx) + Math.abs(py - vy) > .03)
        schedule();
}
const stillButton = document.querySelector('[data-motion-toggle]');
function syncMotion(){
    html.classList.toggle('still-mode', still || reduced.matches || !wide.matches);
    if(stillButton){
        stillButton.setAttribute('aria-pressed',String(still || reduced.matches || !wide.matches));
        stillButton.disabled = reduced.matches || !wide.matches;
    }
    if(autoButton) autoButton.disabled = !motion();
}
stillButton?.addEventListener('click',()=>{if(!still){autoBeforeStill=auto;still=true;auto=false;manual=activeScene<0?.5:activeScene/2;}else{still=false;auto=autoBeforeStill;}syncMotion();schedule();});
function schedule() { if (!raf)
    raf = requestAnimationFrame(() => { raf = 0; updateHero(); }); }
if (hero) {
    sceneButtons.forEach(b => b.addEventListener('click', () => { auto = false; manual = Number(b.dataset.journey) / 2; schedule(); }));
    autoButton?.addEventListener('click', () => { auto = true; schedule(); });
    hero.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && motion()) {
        const r = hero.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width * 2 - 1;
        py = (e.clientY - r.top) / r.height * 2 - 1;
        schedule();
    } });
    hero.addEventListener('pointerleave', () => { px = py = 0; schedule(); });
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule, { passive: true });
    reduced.addEventListener('change', () => { syncMotion(); schedule(); });
    wide.addEventListener('change', () => { syncMotion(); schedule(); });
    syncMotion();
    // Keep the enhancement functional without GSAP or WebGL; no pinned sections or scroll interception.
    updateHero();
}
/* Current navigation only; no scroll progress decoration. */
const navLinks = $$('#site-nav a');
const navSections = navLinks.map(a => document.getElementById(a.hash.slice(1)));
let navFrame = 0;
function currentNav(){
    navFrame=0;
    const threshold=(document.querySelector('header.site')?.offsetHeight || 60)+Math.min(innerHeight*.2,100);
    let active=0;
    navSections.forEach((section,i)=>{if(section && section.getBoundingClientRect().top<=threshold) active=i;});
    navLinks.forEach((a,i)=>{if(i===active) a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
}
function scheduleNav(){if(!navFrame) navFrame=requestAnimationFrame(currentNav);}
addEventListener('scroll',scheduleNav,{passive:true});addEventListener('resize',scheduleNav,{passive:true});
team?.addEventListener('toggle',scheduleNav);
currentNav();
export {};

// Fictional social placeholders must not navigate to real accounts or jump the page.
$$('[data-demo-social]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

/* Visitor discovery: the chapter map and region selector share one state. */
const discovery = document.getElementById('find-rantau');
const regionSelect = document.getElementById('journey-region');
const regionStatus = document.getElementById('journey-region-status');
const textFor = (el) => (el?.querySelector(html.lang === 'ms' ? '.t-ms' : '.t-en')?.textContent || el?.textContent || '').trim();
function updateRegionStatus(){
    if(!regionSelect || !regionStatus) return;
    const name=regionSelect.selectedOptions[0]?.textContent.trim() || '';
    const link=document.getElementById('journey-region-link'); if(link){link.hidden=!regionSelect.value;link.textContent=html.lang==='ms'?`Lihat ${name} pada peta`:`View ${name} on the map`; }
    regionStatus.textContent = regionSelect.value ? (html.lang==='ms' ? `Wilayah pilihan: ${name}. Pilih pautan di bawah untuk langkah seterusnya.` : `Your selected region: ${name}. Use the recommendations below to take your next step.`) : '';
}
function chooseProfile(){
    const v = document.querySelector('input[name="journey-profile"]:checked')?.value || 'new';
    $$('[data-profile]').forEach(x => x.hidden=x.dataset.profile!==v);
}
$$('input[name="journey-profile"]').forEach(x=>x.addEventListener('change',chooseProfile));
regionSelect?.addEventListener('change',()=>{
    if(regionSelect.value) pick(regionSelect.value);
    else { $$('[data-chapter]').forEach(el=>el.setAttribute('aria-pressed','false')); if(status)status.textContent=''; updateRegionStatus(); }
});
document.querySelector('[data-open-discovery]')?.addEventListener('click',()=>{discovery.open=true;discovery.querySelector('summary').focus();});
chooseProfile();updateRegionStatus();
function openLinkedDetails(){if(location.hash==='#involvement')document.getElementById('involvement').open=true;if(location.hash==='#find-rantau')discovery.open=true;}
addEventListener('hashchange',openLinkedDetails);openLinkedDetails();
// Direct history links open their milestone before native anchor navigation.
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'); if(!a)return;
    const i=historyItems.findIndex(x=>a.hash==='#'+x.id); if(i>=0&&!a.closest('.yrs'))selectHistory(i);
    if(a.hash==='#involvement')document.getElementById('involvement').open=true;
    if(a.hash==='#find-rantau'){discovery.open=true;requestAnimationFrame(()=>discovery.querySelector('summary').focus({preventScroll:true}));}
    if(a.hash==='#map-h'){const k=regionSelect?.value;if(k){const target=document.querySelector(`button[data-chapter="${k}"]`);if(target){e.preventDefault();target.focus();target.scrollIntoView({block:'center'});}}}
});
/* Festival itinerary uses the existing programme and ticket state, not a second price list. */
const plan=document.getElementById('weekend-plan');
const planPreview=document.getElementById('plan-preview');
const planFeedback=document.getElementById('plan-feedback');
const copyFallback=document.getElementById('copy-fallback');
const copyText=document.getElementById('plan-copy-text');
const activities=$$('[data-activity]');
const ticketInputs=$$('#calc input[data-price]');
function makePlan(){
    const ms=html.lang==='ms';
    const lines=[ms?'PELAN FESTIVAL SAYA — DEMO FIKSYEN':'MY FESTIVAL PLAN — FICTIONAL DEMO',document.getElementById('fest-h').textContent.trim(),textFor(document.querySelector('#festival .meta strong'))+(ms?' · Waktu UK (Europe/London)':' · UK time (Europe/London)'),textFor(document.querySelector('#festival .meta>span:last-child')),''];
    let count=0;
    $$('#programme .panel').forEach(panel=>{
        const picked=$$('[data-activity]:checked',panel);
        if(picked.length){lines.push(textFor(panel.querySelector('.daytitle')));picked.forEach(x=>{const li=x.closest('li');lines.push(li.querySelector('time').textContent.trim()+' — '+textFor(li.querySelector('[id^="activity-"]')));count++;});lines.push('');}
    });
    if(!count)lines.push(ms?'Tiada aktiviti dipilih.':'No activities selected.','');
    lines.push(ms?'Anggaran tiket':'Ticket estimate');
    let total=0;let tickets=0;
    ticketInputs.forEach(i=>{const n=i.disabled?0:Math.max(0,Math.min(20,Math.floor(Number(i.value)||0))); if(!n)return; const price=Number(i.dataset.price);tickets+=n;total+=n*price;lines.push(`${n} × ${textFor(document.querySelector(`label[for="${i.id}"]`))} — £${n*price}`);});
    if(!tickets)lines.push(ms?'Tiada tiket dipilih.':'No tickets selected.');
    lines.push((ms?'Anggaran jumlah: ':'Estimated total: ')+`£${total}`,'',ms?'Anggaran sahaja. Tiada tempahan atau bayaran dibuat.':'Estimate only. No booking or payment is made.',ms?'Kuantiti tidak menjamin kemasukan kedua-dua hari.':'Quantities do not automatically cover admission on both days.');
    if(planPreview)planPreview.textContent=lines.join('\n');
    if(copyText)copyText.value=lines.join('\n');
    const countNode=document.getElementById('plan-count');if(countNode)countNode.textContent=String(count);
    document.getElementById('plan-estimate').textContent=`£${total}`;document.getElementById('plan-saved').textContent=String(count);document.getElementById('plan-ticket-count').textContent=String(tickets);
    return lines.join('\n');
}
function refreshPlan(){makePlan();if(planFeedback)planFeedback.textContent='';if(copyFallback)copyFallback.hidden=true;}
activities.forEach(x=>x.addEventListener('change',refreshPlan));
ticketInputs.forEach(x=>{x.addEventListener('input',refreshPlan);x.addEventListener('change',refreshPlan);});
$$('#calc [data-step], #calc [data-ticket-reset]').forEach(b=>b.addEventListener('click',refreshPlan));
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>{updateRegionStatus();refreshPlan();}));
document.querySelector('[data-clear-activities]')?.addEventListener('click',()=>{activities.forEach(x=>x.checked=false);refreshPlan();});
document.querySelector('[data-copy-plan]')?.addEventListener('click',async()=>{
    const text=makePlan();
    try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(text);planFeedback.textContent=html.lang==='ms'?'Pelan disalin.':'Plan copied.';}
    catch{copyFallback.hidden=false;copyText.focus();copyText.select();planFeedback.textContent=html.lang==='ms'?'Salin teks terpilih secara manual.':'Clipboard unavailable. Copy the selected text manually.';}
});
document.querySelector('[data-print-plan]')?.addEventListener('click',()=>{makePlan();html.classList.add('print-plan');window.print();});
addEventListener('afterprint',()=>html.classList.remove('print-plan'));
refreshPlan();
// Keep focused elements below the sticky header, including after mobile-menu reflow.
const sticky=document.querySelector('header.site');
if(sticky){const setHeaderHeight=()=>html.style.setProperty('--sticky-height',sticky.offsetHeight+'px');setHeaderHeight();if('ResizeObserver'in window)new ResizeObserver(setHeaderHeight).observe(sticky);}
document.addEventListener('focusin',e=>{
    const el=e.target;if(!(el instanceof HTMLElement)||el.closest('header.site')||el.classList.contains('skip'))return;
    requestAnimationFrame(()=>{const r=el.getBoundingClientRect(),top=sticky?.getBoundingClientRect().bottom||0;if(r.bottom>0&&r.top<top+4)window.scrollBy({top:r.top-top-12,behavior:'instant'});});
});
