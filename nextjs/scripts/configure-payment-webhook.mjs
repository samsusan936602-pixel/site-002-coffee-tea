const base='https://api.authorize.net/rest/v1';
const headers={Authorization:'Basic '+Buffer.from(process.env.AUTHORIZENET_API_LOGIN_ID+':'+process.env.AUTHORIZENET_TRANSACTION_KEY).toString('base64'),'Content-Type':'application/json'};
const url='https://velorahuble.com/api/payments/webhook';
const events=['net.authorize.payment.authcapture.created','net.authorize.payment.void.created','net.authorize.payment.refund.created','net.authorize.payment.fraud.held','net.authorize.payment.fraud.approved','net.authorize.payment.fraud.declined'];
const list=await fetch(base+'/webhooks',{headers});if(!list.ok)throw new Error('Webhook listing failed');
const data=await list.json();const existing=(Array.isArray(data)?data:data.webhooks||[]).filter(x=>x.url===url);
const body={url,name:'VELORA order notifications',eventTypes:events,status:'active'};
const r=await fetch(base+'/webhooks'+(existing[0]?'/'+existing[0].webhookId:''),{method:existing[0]?'PUT':'POST',headers,body:JSON.stringify(body)});
if(!r.ok)throw new Error('Webhook configuration failed: '+r.status);
for(const duplicate of existing.slice(1)){await fetch(base+'/webhooks/'+duplicate.webhookId,{method:'PUT',headers,body:JSON.stringify({status:'inactive'})});}
console.log('Payment webhook active; six transaction events configured.');
