import {departments} from './csv.js';
export const managedGroups=departments.map(d=>'rf-'+d.toLowerCase());
export const username=r=>'employee-'+r.employee_id;
export const owned=(u,r)=>u?.attributes?.managedBy?.[0]==='rosterflow'&&u?.attributes?.employeeId?.[0]===r.employee_id;
export class DemoProvider {
  mode='demo';
  constructor(db){this.db=db;db.exec('CREATE TABLE IF NOT EXISTS demo_users(username TEXT PRIMARY KEY, data TEXT NOT NULL)');}
  async read(r){const row=this.db.prepare('SELECT data FROM demo_users WHERE username=?').get(username(r));return row?JSON.parse(row.data):null;}
  async save(r,u){this.db.prepare('INSERT INTO demo_users VALUES(?,?) ON CONFLICT(username) DO UPDATE SET data=excluded.data').run(username(r),JSON.stringify(u));}
  async groups(){return managedGroups.map(name=>({name,id:name}));}
  async create(r){await this.save(r,{id:username(r),username:username(r),enabled:false,firstName:r.first_name,lastName:r.last_name,email:r.email,attributes:{managedBy:['rosterflow'],employeeId:[r.employee_id]},groups:[]});}
  async update(r,patch){await this.save(r,{...await this.read(r),...patch});}
  async group(r,g,add){const u=await this.read(r);u.groups=add?[...new Set([...u.groups,g.name])]:u.groups.filter(n=>n!==g.name);await this.save(r,u);}
  async logout(){}
}
export class KeycloakProvider {
  mode='keycloak';
  constructor({url='http://127.0.0.1:8080',realm='rosterflow',secret,fetcher=fetch}){
    if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(url)||realm!=='rosterflow'||!secret)throw Error('Keycloak requires a local URL, rosterflow realm, and RF_CLIENT_SECRET');
    Object.assign(this,{url,realm,secret,fetcher});
  }
  async token(){
    if(this.expires>Date.now())return this.access;
    const res=await this.fetcher(`${this.url}/realms/${this.realm}/protocol/openid-connect/token`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'client_credentials',client_id:'rosterflow-worker',client_secret:this.secret}),signal:AbortSignal.timeout(10000),redirect:'error'});
    if(!res.ok)throw Error(`Keycloak authentication failed (${res.status})`);
    const data=await res.json();if(!data.access_token)throw Error('Missing Keycloak access token');this.access=data.access_token;this.expires=Date.now()+Math.max(0,(data.expires_in-15))*1000;return this.access;
  }
  async call(path,method='GET',body){
    const res=await this.fetcher(`${this.url}/admin/realms/${this.realm}${path}`,{method,headers:{Authorization:`Bearer ${await this.token()}`,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000),redirect:'error'});
    if(res.status===401)this.expires=0;
    if(!res.ok)throw Error(`Keycloak ${method} failed (${res.status}). Inspect the local realm and retry.`);
    return res.status===204||res.status===201?null:res.json();
  }
  async groups(){return this.call('/groups?first=0&max=1000');}
  async read(r){
    const users=await this.call('/users?username='+encodeURIComponent(username(r))+'&exact=true');
    if(users.length>1)throw Error('Ambiguous identity');if(!users.length)return null;
    const u=await this.call('/users/'+encodeURIComponent(users[0].id));
    const groups=[];for(let first=0;;first+=100){const page=await this.call(`/users/${encodeURIComponent(u.id)}/groups?first=${first}&max=100`);groups.push(...page.map(g=>g.name));if(page.length<100)break;}
    return {...u,groups};
  }
  async create(r){await this.call('/users','POST',{username:username(r),enabled:false,firstName:r.first_name,lastName:r.last_name,email:r.email,attributes:{managedBy:['rosterflow'],employeeId:[r.employee_id]}});}
  async update(r,patch){const u=await this.read(r);if(!owned(u,r))throw Error('Identity ownership changed');await this.call('/users/'+encodeURIComponent(u.id),'PUT',patch);}
  async group(r,g,add){const u=await this.read(r);if(!owned(u,r))throw Error('Identity ownership changed');await this.call(`/users/${encodeURIComponent(u.id)}/groups/${encodeURIComponent(g.id)}`,add?'PUT':'DELETE');}
  async logout(r){const u=await this.read(r);if(!owned(u,r))throw Error('Identity ownership changed');await this.call(`/users/${encodeURIComponent(u.id)}/logout`,'POST');}
}
