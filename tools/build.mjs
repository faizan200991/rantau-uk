import './check.mjs';
import { cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
rmSync('dist',{recursive:true,force:true});cpSync('site','dist',{recursive:true});
const raw=process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
if(raw){try {const u=new URL(raw);if(['http:','https:'].includes(u.protocol)){const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');const root=esc(new URL('/',u).href);const image=esc(new URL('/assets/hero-journey.webp',u).href);let h=readFileSync('dist/index.html','utf8');h=h.replace('</head>',`<link rel="canonical" href="${root}"><meta property="og:url" content="${root}"><meta property="og:image" content="${image}"><meta name="twitter:image" content="${image}"></head>`);writeFileSync('dist/index.html',h);}}catch{console.warn('Invalid SITE_URL; canonical metadata skipped.');}}
console.log('Static production website generated in dist/. No package downloads or framework build required.');
