import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {AccessFlow} from './engine.js';
const input={id:'TEST-001',employee:'alex@example.test',hours:1,reason:'Monthly operations analytics review'};
function use(fn){const f=new AccessFlow();try{fn(f);}finally{f.close();}}
test('duplicate delivery is idempotent; conflicting replay fails',()=>use(f=>{f.request(input);f.request(input);assert.equal(f.events(input.id).length,1);assert.throws(()=>f.request({...input,hours:2}));}));
test('policy blocks unsupported apps, unknown employees, invalid duration',()=>use(f=>{for(const change of [{app:'admin'},{employee:'unknown@example.test'},{hours:25},{hours:0},{hours:1.5}])assert.throws(()=>f.request({...input,...change}));}));
test('pending request never provisions and employee cannot approve',()=>use(f=>{f.request(input);f.tick();assert.equal(f.get(input.id).status,'pending');assert.throws(()=>f.decide(input.id,input.employee,'approve'));assert.throws(()=>f.decide(input.id,'stranger@example.test','approve'));}));
test('denied request never provisions',()=>use(f=>{f.request(input);f.decide(input.id,'morgan@example.test','deny');f.tick();assert.equal(f.get(input.id).status,'denied');assert.throws(()=>f.decide(input.id,'morgan@example.test','approve'));}));
test('transient failure recovers without duplicate grants',()=>use(f=>{f.request(input);f.decide(input.id,'morgan@example.test','approve');f.failNext(input.id);f.tick();assert.equal(f.get(input.id).status,'retry');f.tick();f.tick();assert.equal(f.get(input.id).status,'granted');assert.equal(f.events(input.id).filter(e=>e.event==='simulated_access_granted').length,1);}));
test('three failures stop automatic retries and require operator recovery',()=>use(f=>{f.request(input);f.decide(input.id,'morgan@example.test','approve');f.failNext(input.id,3);for(let i=0;i<4;i++)f.tick();assert.equal(f.get(input.id).status,'manual_review');assert.equal(f.get(input.id).attempts,3);f.retry(input.id);f.tick();assert.equal(f.get(input.id).status,'granted');}));
test('expiry revokes once and prevents overlapping grants',()=>{let now=1000;const f=new AccessFlow(':memory:',()=>now);try{f.request(input);f.decide(input.id,'morgan@example.test','approve');f.tick();assert.throws(()=>f.request({...input,id:'SECOND'}));now+=3600001;f.tick();f.tick();assert.equal(f.get(input.id).status,'revoked');assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM memberships').get().n,0);assert.equal(f.events(input.id).filter(e=>e.event.includes('revoked')).length,1);f.request({...input,id:'SECOND'});}finally{f.close();}});
test('state and audit survive process restart',()=>{const dir=mkdtempSync(join(tmpdir(),'accessflow-'));try{let f=new AccessFlow(join(dir,'test.db'));f.request(input);f.decide(input.id,'morgan@example.test','approve');f.close();f=new AccessFlow(join(dir,'test.db'));f.tick();assert.equal(f.get(input.id).status,'granted');assert.equal(f.events(input.id).length,3);f.close();}finally{rmSync(dir,{recursive:true,force:true});}});
