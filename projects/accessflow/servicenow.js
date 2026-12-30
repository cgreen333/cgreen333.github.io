// Server-side only. The API credential never belongs in a portfolio webpage.
export function serviceNowClient({instance,token,table='u_accessflow_request',fetcher=fetch}) {
  if(!/^https:\/\/dev[0-9]+\.service-now\.com\/?$/.test(instance||'')) throw Error('Use your personal https://devNNNN.service-now.com instance');
  if(!token) throw Error('Set SN_TOKEN locally to a ServiceNow OAuth access token');
  if(!/^u_[a-z0-9_]+$/.test(table)) throw Error('Use a custom sandbox table');
  async function request(method,id,body) {
    if(!/^[a-f0-9]{32}$/.test(id)) throw Error('Expected a 32 character ServiceNow sys_id');
    const response=await fetcher(`${instance.replace(/\/$/,'')}/api/now/table/${table}/${id}`,{
      method,headers:{Authorization:`Bearer ${token}`,Accept:'application/json','Content-Type':'application/json'},
      ...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000),redirect:'error'
    });
    if(!response.ok) throw Error(`ServiceNow request failed (HTTP ${response.status}); no automatic retry`);
    const payload=await response.json();
    if(!payload.result||typeof payload.result!=='object') throw Error('Unexpected ServiceNow response');
    return payload.result;
  }
  return {
    read:id=>request('GET',id),
    writeStatus:(id,state)=>{
      if(!['pending','approved','denied','retry','manual_review','granted','revoked'].includes(state)) throw Error('Unknown workflow status');
      return request('PATCH',id,{u_automation_state:state});
    }
  };
}
