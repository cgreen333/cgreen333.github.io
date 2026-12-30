// One-time bootstrap in a dedicated local development realm. Never run on an employer's server.
import {KeycloakProvider,managedGroups} from './providers.js';
const url='http://127.0.0.1:8080';
if(!process.env.RF_BOOTSTRAP_PASSWORD||!process.env.RF_CLIENT_SECRET)throw Error('Run node configure.js first');
const options={signal:AbortSignal.timeout(10000),redirect:'error'};
const login=await fetch(url+'/realms/master/protocol/openid-connect/token',{...options,method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'password',client_id:'admin-cli',username:'rosterflow-admin',password:process.env.RF_BOOTSTRAP_PASSWORD})});
if(!login.ok)throw Error('Local Keycloak is not ready or bootstrap login failed');
const {access_token}=await login.json();
async function admin(path,method='GET',body){const res=await fetch(url+'/admin'+path,{...options,headers:{Authorization:'Bearer '+access_token,'Content-Type':'application/json'},method,...(body?{body:JSON.stringify(body)}:{})});if(!res.ok)throw Error(`Setup ${method} failed (${res.status}); no automatic reset performed`);return res.status===204||res.status===201?null:res.json();}
const exists=await fetch(url+'/admin/realms/rosterflow',{...options,headers:{Authorization:'Bearer '+access_token}});
if(exists.status===404)await admin('/realms','POST',{realm:'rosterflow',enabled:true,registrationAllowed:false});
else if(!exists.ok)throw Error('Cannot inspect local realm');
const profile=await admin('/realms/rosterflow/users/profile');
await admin('/realms/rosterflow/users/profile','PUT',{...profile,unmanagedAttributePolicy:'ADMIN_EDIT'});
const groups=await admin('/realms/rosterflow/groups?max=1000');
for(const name of managedGroups)if(!groups.some(g=>g.name===name))await admin('/realms/rosterflow/groups','POST',{name});
let clients=await admin('/realms/rosterflow/clients?clientId=rosterflow-worker');
if(!clients.length){await admin('/realms/rosterflow/clients','POST',{clientId:'rosterflow-worker',enabled:true,protocol:'openid-connect',publicClient:false,serviceAccountsEnabled:true,standardFlowEnabled:false,directAccessGrantsEnabled:false,secret:process.env.RF_CLIENT_SECRET});clients=await admin('/realms/rosterflow/clients?clientId=rosterflow-worker');}
const worker=clients[0],account=await admin(`/realms/rosterflow/clients/${worker.id}/service-account-user`);
const [management]=await admin('/realms/rosterflow/clients?clientId=realm-management');
const roles=[];for(const role of ['manage-users','view-users','query-users','query-groups'])roles.push(await admin(`/realms/rosterflow/clients/${management.id}/roles/${role}`));
await admin(`/realms/rosterflow/users/${account.id}/role-mappings/clients/${management.id}`,'POST',roles);
const provider=new KeycloakProvider({url,secret:process.env.RF_CLIENT_SECRET});
await provider.groups();console.log('Local rosterflow realm ready. Set RF_MODE=keycloak in .env, restart npm start.');
