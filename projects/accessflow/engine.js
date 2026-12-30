import { DatabaseSync } from 'node:sqlite';
const directory = { 'alex@example.test': { manager: 'morgan@example.test', department: 'Operations' } };
export class AccessFlow {
  constructor(file = ':memory:', clock = () => Date.now()) {
    this.now = clock;
    this.db = new DatabaseSync(file);
    this.db.exec(`PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;
      CREATE TABLE IF NOT EXISTS requests (
        id TEXT PRIMARY KEY, employee TEXT NOT NULL, app TEXT NOT NULL,
        reason TEXT NOT NULL, hours INTEGER NOT NULL, manager TEXT NOT NULL,
        status TEXT NOT NULL, expires INTEGER, attempts INTEGER NOT NULL DEFAULT 0,
        failures INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS memberships (employee TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES requests(id));
      CREATE TABLE IF NOT EXISTS audit (seq INTEGER PRIMARY KEY, request_id TEXT NOT NULL REFERENCES requests(id), at INTEGER NOT NULL, actor TEXT NOT NULL, event TEXT NOT NULL);
    `);
  }
  transaction(fn) {
    this.db.exec('BEGIN IMMEDIATE');
    try { const r=fn(); this.db.exec('COMMIT'); return r; }
    catch(e) { this.db.exec('ROLLBACK'); throw e; }
  }
  get(id) { const r=this.db.prepare('SELECT * FROM requests WHERE id=?').get(id); if(!r) throw Error('Request not found'); return r; }
  log(id, actor, event) { this.db.prepare('INSERT INTO audit(request_id,at,actor,event) VALUES(?,?,?,?)').run(id,this.now(),actor,event); }
  request({id,employee,app='analytics-viewer',hours=8,reason}) {
    if(typeof id!=='string'||! /^[a-zA-Z0-9_-]{1,80}$/.test(id)) throw Error('Use a 1–80 character request ID: letters, numbers, dash, underscore');
    const person=directory[employee];
    if(!person||person.department!=='Operations'||app!=='analytics-viewer') throw Error('Employee/app is not eligible');
    if(!Number.isInteger(hours)||hours<1||hours>24) throw Error('Duration must be 1–24 whole hours');
    if(typeof reason!=='string'||reason.trim().length<10||reason.length>500) throw Error('Supply a 10–500 character business reason');
    return this.transaction(()=>{
      const old=this.db.prepare('SELECT * FROM requests WHERE id=?').get(id);
      if(old) {
        if(old.employee!==employee||old.app!==app||old.hours!==hours||old.reason!==reason.trim()) throw Error('Request ID already used with different data');
        return old;
      }
      const active=this.db.prepare("SELECT id FROM requests WHERE employee=? AND status IN ('pending','approved','retry','granted','manual_review')").get(employee);
      if(active) throw Error('An unresolved request already exists for this employee');
      this.db.prepare("INSERT INTO requests(id,employee,app,reason,hours,manager,status) VALUES(?,?,?,?,?,?,'pending')").run(id,employee,app,reason.trim(),hours,person.manager);
      this.log(id,employee,'requested'); return this.get(id);
    });
  }
  decide(id,actor,decision) {
    if(!['approve','deny'].includes(decision)) throw Error('Decision must be approve or deny');
    return this.transaction(()=>{
      const r=this.get(id);
      if(actor!==r.manager||actor===r.employee) throw Error('Only the assigned manager can decide');
      if(r.status!=='pending') throw Error('Request is not awaiting approval');
      this.db.prepare('UPDATE requests SET status=? WHERE id=?').run(decision==='approve'?'approved':'denied',id);
      this.log(id,actor,decision); return this.get(id);
    });
  }
  failNext(id,count=1) {
    if(!Number.isInteger(count)||count<0||count>3) throw Error('Failure count must be 0–3');
    this.get(id); this.db.prepare('UPDATE requests SET failures=? WHERE id=?').run(count,id);
  }
  tick() {
    // The simulated provider and workflow share one atomic transaction. Real APIs
    // need reconciliation and idempotent operations across the network boundary.
    return this.transaction(()=>{
      const expired=this.db.prepare("SELECT * FROM requests WHERE status='granted' AND expires<=?").all(this.now());
      for(const r of expired) {
        this.db.prepare('DELETE FROM memberships WHERE employee=? AND request_id=?').run(r.employee,r.id);
        this.db.prepare("UPDATE requests SET status='revoked' WHERE id=?").run(r.id);
        this.log(r.id,'worker','access_expired_and_revoked');
      }
      const pending=this.db.prepare("SELECT * FROM requests WHERE status IN ('approved','retry')").all();
      for(const r of pending) {
        if(r.failures>0) {
          const status=r.attempts+1>=3?'manual_review':'retry';
          this.db.prepare('UPDATE requests SET status=?, attempts=attempts+1, failures=failures-1 WHERE id=?').run(status,r.id);
          this.log(r.id,'worker','simulated_provider_unavailable:'+status); continue;
        }
        this.db.prepare('INSERT INTO memberships(employee,request_id) VALUES(?,?)').run(r.employee,r.id);
        this.db.prepare("UPDATE requests SET status='granted', expires=?, attempts=attempts+1 WHERE id=?").run(this.now()+r.hours*3600000,r.id);
        this.log(r.id,'worker','simulated_access_granted');
      }
      return this.db.prepare('SELECT * FROM requests').all();
    });
  }
  retry(id) {
    return this.transaction(()=>{
      if(this.get(id).status!=='manual_review') throw Error('Request does not require manual recovery');
      this.db.prepare("UPDATE requests SET status='retry',attempts=0 WHERE id=?").run(id);
      this.log(id,'local_operator','manual_retry_authorized');return this.get(id);
    });
  }
  events(id) { this.get(id);return this.db.prepare('SELECT at,actor,event FROM audit WHERE request_id=? ORDER BY seq').all(id); }
  close() {this.db.close();}
}
