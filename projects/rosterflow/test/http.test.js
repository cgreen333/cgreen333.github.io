import {test} from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {DemoProvider,KeycloakProvider,managedGroups} from '../providers.js';
import {Workflow} from '../workflow.js';
import {makeServer} from '../server.js';
const csv='employee_id,first_name,last_name,email,department,status\n1001,Alex,Rivera,alex@example.test,Operations,active';
async function listen(server){await new Promise(r=>server.listen(0,'127.0.0.1',r));return 'http://127.0.0.1:'+server.address().port;}
async function close(s){s.closeAllConnections();await new Promise(r=>s.close(r));}
test('local web app serves UI, rejects cross-origin writes, executes an approved plan',async()=>{const db=new DatabaseSync(':memory:');const server=makeServer(new Workflow(db,new DemoProvider(db))),url=await listen(server);try{let res=await fetch(url);assert.equal(res.status,200);assert.match(await res.text(),/RosterFlow/);res=await fetch(url+'/api/preview',{method:'POST',body:JSON.stringify({csv})});assert.equal(res.status,403);res=await fetch(url+'/api/preview',{method:'POST',headers:{'X-RosterFlow':'local',Origin:'http://evil.test'},body:JSON.stringify({csv})});assert.equal(res.status,403);const options={method:'POST',headers:{'Content-Type':'application/json','X-RosterFlow':'local'}};res=await fetch(url+'/api/preview',{...options,body:JSON.stringify({csv})});const b=await res.json();assert.equal(b.status,'preview');res=await fetch(url+`/api/batches/${b.id}/execute`,{...options,body:JSON.stringify({confirm:'APPLY'})});assert.equal((await res.json()).status,'complete');res=await fetch(url+'/api/batches');assert.equal((await res.json()).batches.length,1);}finally{await close(server);db.close();}});
test('Keycloak adapter completes onboarding and offboarding over a real HTTP test server',async()=>{
 let user=null,logouts=0,tokenCalls=0,unauthorized=false;const groups=managedGroups.map(name=>({id:name,name}));
 const server=http.createServer(async(req,res)=>{const u=new URL(req.url,'http://local');let raw='';for await(const chunk of req)raw+=chunk;const send=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(data?JSON.stringify(data):undefined);};
  if(u.pathname.endsWith('/token')){tokenCalls++;assert.match(raw,/grant_type=client_credentials/);return send(200,{access_token:'test-token',expires_in:60});}
  if(req.headers.authorization!=='Bearer test-token')return send(403,{});
  if(unauthorized){unauthorized=false;return send(401,{});}
  const path=u.pathname.replace('/admin/realms/rosterflow','');
  if(path==='/groups')return send(200,groups);
  if(path==='/users'&&req.method==='GET')return send(200,user?[{id:user.id}]:[]);
  if(path==='/users'&&req.method==='POST'){user={id:'u1',...JSON.parse(raw),groups:[]};return send(201);}
  if(path==='/users/u1'&&req.method==='GET')return send(200,user);
  if(path==='/users/u1'&&req.method==='PUT'){user={...user,...JSON.parse(raw)};return send(204);}
  if(path==='/users/u1/groups')return send(200,user.groups.map(name=>({name})));
  if(path.startsWith('/users/u1/groups/')){const name=path.split('/').at(-1);user.groups=req.method==='PUT'?[...new Set([...user.groups,name])]:user.groups.filter(n=>n!==name);return send(204);}
  if(path==='/users/u1/logout'){logouts++;return send(204);}send(404,{});
 });
 const url=await listen(server),db=new DatabaseSync(':memory:');try{const p=new KeycloakProvider({url,secret:'fake-secret'}),w=new Workflow(db,p);let b=await w.preview(csv);assert.equal((await w.execute(b.id,'APPLY')).status,'complete');assert.equal(user.enabled,true);assert.deepEqual(user.groups,['rf-operations']);b=await w.preview(csv.replace('active','terminated'));assert.equal((await w.execute(b.id,'APPLY')).status,'complete');assert.equal(user.enabled,false);assert.deepEqual(user.groups,[]);assert.equal(logouts,1);assert.equal(tokenCalls,1);unauthorized=true;await assert.rejects(p.groups(),/401/);await p.groups();assert.equal(tokenCalls,2);}finally{await close(server);db.close();}
});
