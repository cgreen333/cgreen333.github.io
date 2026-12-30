import { AccessFlow } from './engine.js';
// Local operator interface: actor is a demonstration persona, not authentication.
const flow=new AccessFlow(process.env.ACCESSFLOW_DB||'accessflow.db');
const [command,id,...args]=process.argv.slice(2);
try {
  let result;
  switch(command) {
    case 'request': result=flow.request({id,employee:'alex@example.test',hours:Number(args[0]||8),reason:args[1]||'Need analytics reports for operations review'});break;
    case 'approve': case 'deny': result=flow.decide(id,args[0]||'morgan@example.test',command);break;
    case 'tick': result=flow.tick();break;
    case 'show': result={request:flow.get(id),audit:flow.events(id)};break;
    case 'fail-next': flow.failNext(id,Number(args[0]||1));result=flow.get(id);break;
    case 'retry': result=flow.retry(id);break;
    default: throw Error('Commands: request ID [hours] ["reason"], approve ID [persona], deny ID [persona], tick, show ID, fail-next ID [count], retry ID');
  }
  console.log(JSON.stringify(result,null,2));
} catch(e) {console.error(e.message);process.exitCode=1;} finally {flow.close();}
