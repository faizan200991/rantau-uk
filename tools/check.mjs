import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
// Controlled static HTML reader: sufficient for our explicit, balanced markup; not a general HTML validator.
const html=readFileSync('site/index.html','utf8');
const original=readFileSync('content.json');
const brief=JSON.parse(original);
const pkg=JSON.parse(readFileSync('package.json','utf8'));
assert.equal(createHash('sha256').update(original).digest('hex'),'b764e94d56e85457f4fcf57e004cf085c3039fc49a584467a9d10828aee888b3','Official JSON v2.1 changed');
assert(original.equals(readFileSync('astro-source/src/content/content.json')));
assert.equal(brief._version,'2.1 — 26 Nov 2026');
assert.equal(Object.keys(pkg.dependencies||{}).length,0);assert.equal(Object.keys(pkg.devDependencies||{}).length,0);
const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(m,k)=>k[0]==='#'?String.fromCodePoint(k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1))):entities[k]??m);
const root={tag:'root',a:{},children:[]}, stack=[root];
const voids=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
for(const t of html.matchAll(/<!--[\s\S]*?-->|<![^>]*>|<\/?[\w:-]+(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>|[^<]+/g)){
 const v=t[0];if(v.startsWith('<!'))continue;
 if(v.startsWith('</')){const name=v.match(/^<\/([\w:-]+)/)[1].toLowerCase();if(stack.at(-1).tag===name)stack.pop();else throw Error('Unbalanced HTML closing tag: '+name);continue;}
 if(v.startsWith('<')){const m=v.match(/^<([\w:-]+)([\s\S]*?)\/?\s*>$/);if(!m)continue;const a={};for(const x of m[2].matchAll(/([^\s=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/g))a[x[1]]=decode(x[2]??x[3]??x[4]??'');const node={tag:m[1].toLowerCase(),a,children:[]};stack.at(-1).children.push(node);if(!voids.has(node.tag)&&!v.endsWith('/>'))stack.push(node);}
 else stack.at(-1).children.push(decode(v));
}
assert.equal(stack.length,1,'Unbalanced HTML');
const nodes=(n,p)=>n.children.flatMap(x=>typeof x==='string'?[]:[...(p(x)?[x]:[]),...nodes(x,p)]);
const cls=(n,c)=>(n.a.class||'').split(/\s+/).includes(c);
const byId=id=>{const n=nodes(root,x=>x.a.id===id);assert.equal(n.length,1,`Missing/duplicate ID ${id}`);return n[0];};
const byClass=(n,c)=>{const x=nodes(n,y=>cls(y,c));assert(x.length,`Missing ${c}`);return x[0];};
const norm=s=>String(s).replace(/\s+/g,' ').trim();
function text(n){if(typeof n==='string')return n;if(cls(n,'t-ms')||['script','style'].includes(n.tag))return '';return n.children.map(text).join(' ');}
let checked=0;
function has(n,v,path){assert(norm(text(n)).includes(norm(v)),`Missing official field ${path}: ${v}`);checked++;}
function eq(a,b,path){assert.equal(String(a),String(b),path);checked++;}
function rows(n,items,keys,path){const li=n.children.filter(x=>typeof x!=='string'&&x.tag==='li');assert.equal(li.length,items.length,path+' count');items.forEach((x,i)=>keys.forEach(k=>has(li[i],x[k],`${path}[${i}].${k}`)));return li;}
const a=brief.about,h=brief.history,v=brief.vision_mission,c=brief.committee,e=brief.flagship_event,o=brief.optional_extras;
const about=byId('about'),hero=byId('top'),hist=byId('history'),vision=byId('vision'),team=byId('committee'),festival=byId('festival'),footer=nodes(root,n=>n.tag==='footer')[0];
for(const k of ['name','full_name','full_name_malay','based_in','name_meaning','summary','description'])has(about,a[k],'about.'+k);
has(hero,a.tagline,'about.tagline');has(hero,a.founded,'about.founded');rows(byClass(about,'facts'),a.key_facts,['value','label'],'about.key_facts');
const chapterButtons=nodes(about,n=>n.tag==='button'&&'data-chapter'in n.a);eq(chapterButtons.length,a.chapters.length,'chapter count');a.chapters.forEach((x,i)=>has(chapterButtons[i],x,'about.chapters.'+i));
function cta(n,x,path){const candidates=nodes(n,y=>y.tag==='a'&&y.a.href===x.href);assert(candidates.some(y=>norm(text(y)).includes(norm(x.label))),path);byId(x.href.slice(1));checked++;}
cta(hero,a.hero_cta_primary,'about.hero_cta_primary');cta(hero,a.hero_cta_secondary,'about.hero_cta_secondary');
has(hist,h.intro,'history.intro');eq(nodes(hist,n=>cls(n,'item')).length,h.milestones.length,'milestones count');h.milestones.forEach(m=>{const n=byId('y'+m.year);for(const k of ['year','title','body'])has(n,m[k],`history.${m.year}.${k}`);});
for(const k of ['vision','mission'])has(vision,v[k],'vision_mission.'+k);rows(byClass(vision,'commit'),v.commitments,['title','body'],'commitments');rows(byClass(vision,'values'),v.values,['name','meaning'],'values');
has(team,c.term,'committee.term');has(team,c.intro,'committee.intro');rows(byClass(byId('team-full'),'gallery'),c.members,['name','role','hometown','uk_base','bio','quote'],'committee.members');
for(const k of ['name','edition','tagline','hours','venue','description'])has(festival,e[k],'flagship_event.'+k);
const dates=nodes(festival,n=>'data-start'in n.a)[0];has(dates,e.dates.display,'event.dates.display');for(const k of ['start','end','timezone'])eq(dates.a['data-'+k],e.dates[k],'event.dates.'+k);
rows(byClass(festival,'nums'),e.last_year,['value','label'],'event.last_year');rows(byId('festival-highlights'),e.highlights,['title','body'],'event.highlights');
e.programme.forEach((day,i)=>{const panel=byId('panel-'+i);has(panel,day.day,'programme.day');const ul=nodes(panel,n=>n.tag==='ul')[0];const li=rows(ul,day.items,['time','title'],'programme.'+i);li.forEach((row,j)=>eq(nodes(row,n=>n.tag==='time')[0].a.datetime,`${e.dates[i?'end':'start']}T${day.items[j].time}:00+01:00`,'programme datetime'));});
rows(byClass(festival,'stubs'),e.tickets,['type','price'],'event.tickets');e.tickets.forEach((x,i)=>{const price=x.price==='Free'?0:Number(x.price.slice(1));eq(byId('ticket-'+i).a['data-price'],price,'calculator price '+i);const label=nodes(festival,n=>n.tag==='label'&&n.a.for==='ticket-'+i)[0];has(label,x.type,'calculator label '+i);});eq(byId('calc').a['data-early-until'],'2027-03-31','early-bird date');e.ctas.forEach((x,i)=>cta(festival,x,'festival.ctas.'+i));
rows(nodes(byId('involvement'),n=>n.tag==='ul')[0],o.get_involved,['title','body'],'optional involvement');const quotes=nodes(byId('join'),n=>n.tag==='figure');eq(quotes.length,o.testimonials.length,'testimonials count');o.testimonials.forEach((x,i)=>['quote','name','context'].forEach(k=>has(quotes[i],x[k],'testimonial.'+i+'.'+k)));
for(const k of ['email','festival_email','helpline','address'])has(footer,brief.contact[k],'contact.'+k);const socials=nodes(footer,n=>'data-demo-social'in n.a);eq(socials.length,4,'social count');Object.entries(brief.contact.social).filter(([k])=>!k.startsWith('_')).forEach(([k,x],i)=>{has(socials[i],x,'contact.social.'+k);eq(socials[i].a.href,'#','social href');});has(footer,brief.footer.text,'footer.text');
const ids=nodes(root,n=>'id'in n.a).map(n=>n.a.id);eq(new Set(ids).size,ids.length,'unique IDs');eq(nodes(root,n=>n.tag==='h1').length,1,'single H1');has(root,'Demo content — fictional organisation','fictional notice');
const inputs=nodes(root,n=>n.tag==='input'&&['name','email'].includes(n.a.name));eq(inputs.length,6,'sample input count');inputs.forEach(n=>assert('readonly'in n.a&&n.a.value, 'sample details must be fixed'));
for(const n of nodes(root,n=>n.tag==='a'&&n.a.href?.startsWith('#')&&n.a.href!=='#'))byId(n.a.href.slice(1));
for(const m of html.matchAll(/(?:src|href)="(\/[^"#?]+)(?:[?#][^"]*)?"/g))assert(existsSync(join('site',m[1])),`Missing ${m[1]}`);
for(const m of html.matchAll(/\/assets\/[\w.-]+/g))assert(existsSync(join('site',m[0])),`Missing ${m[0]}`);
for(const m of readFileSync('site/styles.css','utf8').matchAll(/url\(['"]?(\/assets\/[^'"\s)]+)/g))assert(existsSync(join('site',m[1])),`Missing CSS asset ${m[1]}`);
console.log(`Content consistency passed: ${checked} field/structure assertions; all display content, both programme days, ticket amounts, social placeholders, and original JSON. Image prompts, branding suggestions and administrative metadata are not display fields.`);
