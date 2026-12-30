import {randomUUID} from 'node:crypto';
import {parseRoster} from './csv.js';
import {managedGroups,owned} from './providers.js';
const snapshot=u=>u?JSON.stringify({id:u.id,enabled:u.enabled,email:u.email,firstName:u.firstName,lastName:u.lastName,attributes:u.attributes,groups:[...u.groups].sort()}):'null';
export function changes(r,u){
  if(u&&!owned(u,r))throw Error('Account exists but is not managed by RosterFlow');
  if(!u)return r.status==='terminated'?[]:['Create account','Assign '+r.department,'Enable account'];
  const target='rf-'+r.department.toLowerCase(),groups=u.groups.filter(g=>managedGroups.includes(g));
  const actions=[];
  if(r.status==='terminated'){if(u.enabled)actions.push('Disable account','End Keycloak sessions');if(groups.length)actions.push('Remove managed groups');return actions;}
  if(u.email!==r.email||u.firstName!==r.first_name||u.lastName!==r.last_name)actions.push('Update profile');
  if(groups.length!==1||groups[0]!==target)actions.push('Reconcile department groups');
  if(!u.enabled)actions.push('Enable account');return actions;
}
export class Workflow {
  constructor(db,provider){this.db=db;this.provider=provider;this.busy=false;
    db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS batches(id TEXT PRIMARY KEY,data TEXT NOT NULL); CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY,batch TEXT,at TEXT,event TEXT);');
  }
  save(b){this.db.prepare('INSERT INTO batches VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').run(b.id,JSON.stringify(b));}
  event(id,event){this.db.prepare('INSERT INTO events(batch,at,event) VALUES(?,?,?)').run(id,new Date().toISOString(),event);}
  get(id){const row=this.db.prepare('SELECT data FROM batches WHERE id=?').get(id);if(!row)throw Error('Batch not found');return {...JSON.parse(row.data),audit:this.db.prepare('SELECT at,event FROM events WHERE batch=? ORDER BY seq').all(id)};}
  list(){return this.db.prepare('SELECT id FROM batches ORDER BY rowid DESC LIMIT 30').all().map(r=>this.get(r.id));}
  async preview(csv){
    const roster=parseRoster(csv),groups=await this.provider.groups();
    if(managedGroups.some(name=>groups.filter(g=>g.name===name).length!==1))throw Error('Create the three unique rf- department groups in your realm first');
    const rows=[];for(const desired of roster){const current=await this.provider.read(desired);rows.push({desired,before:snapshot(current),actions:changes(desired,current),status:'pending',attempts:0});}
    const b={id:randomUUID(),mode:this.provider.mode,created:new Date().toISOString(),status:'preview',rows};this.save(b);this.event(b.id,'Preview created; no identity changes');return this.get(b.id);
  }
  async execute(id,confirm){
    if(confirm!=='APPLY')throw Error('Type APPLY to approve this batch');
    if(this.busy)throw Error('Another batch is executing');this.busy=true;
    try{
      const b=this.get(id);if(b.mode!==this.provider.mode)throw Error('Provider mode changed; create a new preview');
      if(b.status==='complete')return b;
      if(Date.now()-Date.parse(b.created)>3600000)throw Error('Preview expired after one hour; create a new preview');
      this.event(id,'Local operator approved execution / retry');b.status='running';this.save(b);
      const groups=await this.provider.groups();
      if(managedGroups.some(name=>groups.filter(g=>g.name===name).length!==1))throw Error('Managed groups changed; restore them before executing');
      for(const row of b.rows){
        if(row.status==='done')continue;
        try{
          let current=await this.provider.read(row.desired);
          if(row.attempts===0&&snapshot(current)!==row.before)throw Error('Identity changed after preview; create a new preview');
          const remaining=changes(row.desired,current); // Never adopt an unmanaged account, even on retry.
          if(!remaining.length && !(row.desired.status==='terminated'&&row.attempts>0)){row.status='done';delete row.error;this.event(id,row.desired.employee_id+': verified no changes');this.save(b);continue;}
          row.status='running';row.attempts++;this.save(b);
          const r=row.desired;
          if(r.status==='terminated'){
            if(current){await this.provider.update(r,{enabled:false});await this.provider.logout(r);for(const g of groups.filter(g=>managedGroups.includes(g.name)&&current.groups.includes(g.name)))await this.provider.group(r,g,false);}
          }else{
            if(!current){await this.provider.create(r);current=await this.provider.read(r);}
            if(!owned(current,r))throw Error('Could not verify created identity ownership');
            // Remove old department access before granting the new group.
            const target='rf-'+r.department.toLowerCase();
            for(const g of groups.filter(g=>managedGroups.includes(g.name)&&g.name!==target&&current.groups.includes(g.name)))await this.provider.group(r,g,false);
            const g=groups.find(g=>g.name===target);if(!g)throw Error('Target department group missing');
            if(!current.groups.includes(target))await this.provider.group(r,g,true);
            await this.provider.update(r,{firstName:r.first_name,lastName:r.last_name,email:r.email,enabled:true});
          }
          const verified=await this.provider.read(r);
          if(changes(r,verified).length)throw Error('Post-change verification failed');
          row.status='done';delete row.error;this.event(id,r.employee_id+': verified '+(row.actions.join(', ')||'no changes'));
        }catch(e){row.status='failed';row.error=e.message;this.event(id,row.desired.employee_id+': '+e.message);}
        this.save(b);
      }
      b.status=b.rows.every(r=>r.status==='done')?'complete':'needs_review';this.save(b);return this.get(id);
    }finally{this.busy=false;}
  }
}
