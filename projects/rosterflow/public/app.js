const $=id=>document.getElementById(id);
const header='employee_id,first_name,last_name,email,department,status\n';
const onboarding=header+'1001,Alex,Rivera,alex@example.test,Operations,active\n1002,Morgan,Lee,morgan@example.test,Engineering,active\n1003,Jordan,Patel,jordan@example.test,Finance,active\n';
const moved=onboarding.replace('Operations,active','Operations,terminated').replace('Engineering,active','Operations,active');
$('csv').value=onboarding;let selected=null,busy=false;
function invalidate(){selected=null;$('review').hidden=true;}
$('csv').addEventListener('input',invalidate);
async function api(path,body){const res=await fetch(path,body?{method:'POST',headers:{'Content-Type':'application/json','X-RosterFlow':'local'},body:JSON.stringify(body)}:{});const data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');return data;}
function message(text){$('status').textContent=text;}
function render(b){selected=b;$('review').hidden=false;$('batch-state').textContent=b.status.replaceAll('_',' ');$('summary').textContent=`${b.rows.length} employees · ${b.rows.filter(r=>r.actions.length).length} with proposed changes · ${b.rows.filter(r=>r.status==='done').length} verified`;
 $('rows').replaceChildren();for(const row of b.rows){const tr=document.createElement('tr');for(const text of [row.desired.first_name+' '+row.desired.last_name+' / '+row.desired.employee_id,row.desired.department,row.actions.join(' · ')||'No changes',row.status+(row.error?' — '+row.error:'')]){const td=document.createElement('td');td.textContent=text;tr.append(td);}$('rows').append(tr);}
 $('audit').replaceChildren();for(const event of b.audit){const li=document.createElement('li');li.textContent=new Date(event.at).toLocaleTimeString()+' · '+event.event;$('audit').append(li);}
 $('approval').hidden=b.status==='complete';$('confirm').value='';$('execute').textContent=b.status==='needs_review'?'Approve retry':'Approve & execute';
}
async function history(){const data=await api('/api/batches');$('mode').textContent=data.mode==='demo'?'DEMO · simulated identity':'KEYCLOAK · local identity';$('history').replaceChildren();for(const batch of data.batches){const button=document.createElement('button');button.className='history secondary';button.textContent=`${new Date(batch.created).toLocaleString()} · ${batch.mode} · ${batch.status} · ${batch.rows.length} employees`;button.onclick=()=>{render(batch);$('review').scrollIntoView({behavior:'smooth',block:'start'});};$('history').append(button);}if(!data.batches.length)$('history').textContent='Your first preview will appear here.';}
async function run(fn){if(busy)return;busy=true;$('preview').disabled=true;$('execute').disabled=true;try{await fn();}catch(e){message(e.message);$('status').focus();}finally{busy=false;$('preview').disabled=false;$('execute').disabled=false;}}
$('sample').onclick=()=>{invalidate();$('csv').value=onboarding;message('Onboarding sample loaded. Preview before executing.');};
$('changes').onclick=()=>{invalidate();$('csv').value=moved;message('Transfer/departure sample loaded. Run onboarding first for a complete walkthrough.');};
$('upload').onchange=()=>run(async()=>{const file=$('upload').files[0];if(file){if(file.size>64000)throw Error('CSV must be under 64 KB');invalidate();$('csv').value=await file.text();message('CSV loaded. No changes have been applied.');}});
$('preview').onclick=()=>run(async()=>{render(await api('/api/preview',{csv:$('csv').value}));await history();message('Preview ready. Review the changes before approving.');$('review').scrollIntoView({behavior:'smooth',block:'start'});});
$('execute').onclick=()=>run(async()=>{if(!selected)throw Error('Preview a roster first');const b=await api(`/api/batches/${selected.id}/execute`,{confirm:$('confirm').value});render(b);await history();message(b.status==='complete'?'Batch verified successfully.':'Some employees need review. Inspect the result and audit before retrying.');});
history().catch(e=>message(e.message));
