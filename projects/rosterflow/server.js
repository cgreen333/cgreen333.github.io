import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {DatabaseSync} from 'node:sqlite';
import {DemoProvider,KeycloakProvider} from './providers.js';
import {Workflow} from './workflow.js';
export function makeServer(flow){
  return http.createServer(async(req,res)=>{
    const send=(status,data,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"});res.end(type==='application/json'?JSON.stringify(data):data);};
    try{
      if(!/^(127\.0\.0\.1|localhost):\d+$/.test(req.headers.host||''))return send(403,{error:'Local access only'});
      const url=new URL(req.url,'http://'+req.headers.host);
      if(req.method==='GET'){
        if(url.pathname==='/api/batches')return send(200,{mode:flow.provider.mode,batches:flow.list()});
        const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css'};
        if(files[url.pathname]){const type=url.pathname.endsWith('.js')?'text/javascript':url.pathname.endsWith('.css')?'text/css':'text/html';return send(200,await readFile(new URL('./public/'+files[url.pathname],import.meta.url)),type);}
        return send(404,{error:'Not found'});
      }
      if(req.method!=='POST')return send(405,{error:'Method not allowed'});
      if(req.headers['x-rosterflow']!=='local'||(req.headers.origin&&req.headers.origin!=='http://'+req.headers.host))return send(403,{error:'Use the local application'});
      let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>70000)return send(413,{error:'Upload too large'});}
      const body=JSON.parse(raw);
      if(url.pathname==='/api/preview')return send(200,await flow.preview(body.csv));
      const match=url.pathname.match(/^\/api\/batches\/([a-f0-9-]{36})\/execute$/);
      if(match)return send(200,await flow.execute(match[1],body.confirm));
      return send(404,{error:'Not found'});
    }catch(e){send(400,{error:e instanceof SyntaxError?'Invalid JSON':e.message});}
  });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const mode=process.env.RF_MODE||'demo';if(!['demo','keycloak'].includes(mode))throw Error('RF_MODE must be demo or keycloak');
  const db=new DatabaseSync(process.env.RF_DB||`rosterflow-${mode}.db`);
  const provider=mode==='demo'?new DemoProvider(db):new KeycloakProvider({url:process.env.RF_KEYCLOAK_URL,secret:process.env.RF_CLIENT_SECRET});
  const server=makeServer(new Workflow(db,provider));
  server.listen(3000,'127.0.0.1',()=>console.log(`RosterFlow ${mode} mode: http://127.0.0.1:3000`));
  server.on('error',e=>{console.error(e.message);db.close();process.exitCode=1;});
}
