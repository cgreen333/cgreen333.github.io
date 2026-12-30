import {test} from 'node:test';
import assert from 'node:assert/strict';
import {serviceNowClient} from './servicenow.js';
const id='a'.repeat(32),base={instance:'https://dev123.service-now.com',token:'fake-test-token'};
test('connector limits writes to automation status and uses authenticated REST',async()=>{
 const calls=[];const c=serviceNowClient({...base,fetcher:async(url,options)=>{calls.push({url,...options});return {ok:true,json:async()=>({result:{sys_id:id}})};}});
 await c.read(id);await c.writeStatus(id,'granted');
 assert.equal(calls[0].method,'GET');assert.equal(calls[0].headers.Authorization,'Bearer fake-test-token');
 assert.deepEqual(JSON.parse(calls[1].body),{u_automation_state:'granted'});
 assert.equal(calls[1].redirect,'error');assert.throws(()=>c.writeStatus(id,'administrator'));
});
test('connector fails closed on bad configuration, record IDs, and HTTP errors',async()=>{
 for(const instance of ['http://dev123.service-now.com','https://company.service-now.com','https://dev123.service-now.com.evil.test']) assert.throws(()=>serviceNowClient({...base,instance}));
 const c=serviceNowClient({...base,fetcher:async()=>({ok:false,status:403})});
 await assert.rejects(c.read('bad-id'));await assert.rejects(c.read(id),/HTTP 403/);
});
