import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
const base=resolve(process.argv[2]||'site');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.txt':'text/plain; charset=utf-8','.json':'application/json; charset=utf-8'};
const portArg=process.argv.indexOf('--port'); const port=Number(portArg>=0?process.argv[portArg+1]:process.env.PORT||4321);
http.createServer((req,res)=>{try{const u=new URL(req.url,'http://localhost');const p=resolve(base,'.'+decodeURIComponent(u.pathname==='/ '||u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(base+sep))throw Error('forbidden');const st=statSync(p);if(!st.isFile())throw Error('not file');res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Content-Length':st.size,'X-Content-Type-Options':'nosniff'});if(req.method==='HEAD'){res.end();return;}createReadStream(p).pipe(res);}catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');}}).listen(port,'127.0.0.1',()=>console.log(`Rantau UK — http://localhost:${port}/`));
