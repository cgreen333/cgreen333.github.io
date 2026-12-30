const headers=['employee_id','first_name','last_name','email','department','status'];
export const departments=['Operations','Engineering','Finance'];
export function parseRoster(text) {
  if(typeof text!=='string'||Buffer.byteLength(text)>64000)throw Error('CSV must be under 64 KB');
  text=text.replace(/^\uFEFF/,'');
  const rows=[];let row=[],field='',quoted=false,closed=false;
  for(let i=0;i<text.length;i++) {
    const c=text[i];
    if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
    if(c==='"'&&!field&&!closed){quoted=true;continue;}
    if(c===','||c==='\n'||c==='\r'){
      row.push(field);field='';closed=false;
      if(c!==','){if(row.some(v=>v.trim()))rows.push(row);row=[];if(c==='\r'&&text[i+1]==='\n')i++;}
    }else{if(closed)throw Error('Unexpected text after quoted CSV field');if(c==='"')throw Error('Unexpected quote');field+=c;}
  }
  if(quoted)throw Error('Unclosed CSV quote');
  row.push(field);if(row.some(v=>v.trim()))rows.push(row);
  if(rows.length<2||rows.length>101)throw Error('Provide a header and 1–100 employees');
  if(JSON.stringify(rows.shift().map(v=>v.trim()))!==JSON.stringify(headers))throw Error('Expected header: '+headers.join(','));
  const seen=new Set(),emails=new Set();
  return rows.map((values,index)=>{
    if(values.length!==headers.length)throw Error(`Row ${index+2}: expected six fields`);
    const r=Object.fromEntries(headers.map((h,i)=>[h,values[i].trim()]));
    if(!/^[A-Za-z0-9_-]{1,40}$/.test(r.employee_id))throw Error('Invalid employee ID');
    if(seen.has(r.employee_id.toLowerCase()))throw Error('Duplicate employee ID');seen.add(r.employee_id.toLowerCase());
    r.employee_id=r.employee_id.toLowerCase();r.email=r.email.toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)||emails.has(r.email))throw Error('Invalid or duplicate email');emails.add(r.email);
    if(!r.first_name||!r.last_name||[r.first_name,r.last_name,r.email].some(v=>v.length>100||/[\x00-\x1f]/.test(v)))throw Error('Invalid name or email');
    if(!departments.includes(r.department))throw Error('Unknown department: '+r.department);
    if(!['active','terminated'].includes(r.status))throw Error('Status must be active or terminated');
    return r;
  });
}
