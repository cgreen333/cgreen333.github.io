import { AccessFlow } from './engine.js';
let time=Date.now();const f=new AccessFlow(':memory:',()=>time);
const input={id:'DEMO-001',employee:'alex@example.test',hours:1,reason:'Monthly operations analytics review'};
f.request(input);f.request(input);
console.log('1. Duplicate delivery: one pending request.');
try {f.decide(input.id,input.employee,'approve');}catch(e){console.log('2. Self approval blocked:',e.message);}
f.decide(input.id,'morgan@example.test','approve');f.failNext(input.id);
f.tick();console.log('3. Provider unavailable:',f.get(input.id).status);
f.tick();console.log('4. Worker recovery:',f.get(input.id).status);
time+=3600001;f.tick();console.log('5. Temporary access:',f.get(input.id).status);
console.table(f.events(input.id));f.close();
