import { mkdir,readFile,writeFile,rename,open,readdir,appendFile } from 'node:fs/promises';
import { dirname,join } from 'node:path';
import { randomBytes,createHash } from 'node:crypto';
import { publicStatus } from './rules.mjs';
export function dataDir(){if(!process.env.PAYMENT_EVENT_LOG_PATH) throw new Error('Payment storage unavailable');return dirname(process.env.PAYMENT_EVENT_LOG_PATH);}
export async function gateway(name,data={}) {
 const auth={name:process.env.AUTHORIZENET_API_LOGIN_ID,transactionKey:process.env.AUTHORIZENET_TRANSACTION_KEY};
 if(!auth.name||!auth.transactionKey) throw new Error('Payment configuration unavailable');
 const r=await fetch('https://api.authorize.net/xml/v1/request.api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({[name]:{merchantAuthentication:auth,...data}}),signal:AbortSignal.timeout(18000),cache:'no-store'});
 if(!r.ok) throw new Error('Payment service unavailable');
 return JSON.parse((await r.text()).replace(/^\uFEFF/,''));
}
export async function writeOrder(o){const dir=dataDir();await mkdir(dir,{recursive:true,mode:0o700});const p=join(dir,o.id+'.json');const t=p+'.'+randomBytes(4).toString('hex');await writeFile(t,JSON.stringify(o),{mode:0o600});await rename(t,p);}
export async function readOrder(id){if(!/^[a-f0-9]{20}$/.test(id))throw new Error('Order not found');return JSON.parse(await readFile(join(dataDir(),id+'.json'),'utf8'));}
export async function createOrder(data){const token=randomBytes(32).toString('hex');const o={...data,id:randomBytes(10).toString('hex'),tokenHash:createHash('sha256').update(token).digest('hex'),created:Date.now(),status:'ready'};await writeOrder(o);return {order:o,token};}
export function authorized(o,token){return typeof token==='string'&&token.length===64&&createHash('sha256').update(token).digest('hex')===o.tokenHash;}
// Persistent exclusive claim: an uncertain charge must never be retried automatically.
export async function claim(id){const f=await open(join(dataDir(),id+'.charge'),'wx',0o600);await f.close();}
export async function reconcile(o){
 if(!o.transactionId)return o;
 const r=await gateway('getTransactionDetailsRequest',{transId:o.transactionId});const t=r.transaction;
 if(r.messages?.resultCode!=='Ok'||!t)return o;
 if(t.order?.invoiceNumber!==o.id||Math.round(Number(t.authAmount)*100)!==o.total)return o;
 const next=publicStatus(t.transactionStatus);
 if(next!==o.status){o.status=next;o.responseCode=String(t.responseCode||'');o.updated=Date.now();await writeOrder(o);await logEvent({eventType:'transaction.verified',transactionId:o.transactionId,reference:o.id,responseCode:o.responseCode,amount:o.total,status:o.status});}
 return o;
}
export async function logEvent(e){await appendFile(process.env.PAYMENT_EVENT_LOG_PATH,JSON.stringify({receivedAt:new Date().toISOString(),...e})+'\n',{mode:0o600});}
export async function receiveEvent(e){
 const dir=join(dataDir(),'inbox');await mkdir(dir,{recursive:true,mode:0o700});
 const key=createHash('sha256').update(String(e.notificationId||JSON.stringify(e))).digest('hex');
 const safe={receivedAt:new Date().toISOString(),eventType:String(e.eventType||'').slice(0,100),transactionId:String(e.payload?.id||'').replace(/[^0-9]/g,'').slice(0,30)};
 try{await writeFile(join(dir,key+'.json'),JSON.stringify(safe),{flag:'wx',mode:0o600});}catch(err){if(err.code!=='EEXIST')throw err;}
}
export async function worker(){
 const dir=dataDir();await mkdir(dir,{recursive:true,mode:0o700});
 const inbox=join(dir,'inbox');await mkdir(inbox,{recursive:true,mode:0o700});
 for(const f of await readdir(inbox)){
  if(!f.endsWith('.json'))continue;
  try{
   const e=JSON.parse(await readFile(join(inbox,f),'utf8'));
   if(e.transactionId){const r=await gateway('getTransactionDetailsRequest',{transId:e.transactionId});const t=r.transaction;if(!t)continue;
    if(e.eventType==='net.authorize.payment.refund.created'&&t.refTransId){
     const original=await gateway('getTransactionDetailsRequest',{transId:String(t.refTransId)});
     const reference=original.transaction?.order?.invoiceNumber;
     if(/^[a-f0-9]{20}$/.test(reference||'')){
      const order=await readOrder(reference);
      if(order.transactionId===String(t.refTransId)){
       const amount=Math.round(Number(t.settleAmount||t.authAmount)*100);
       const status=publicStatus(t.transactionStatus);
       order.adjustments={...order.adjustments,[e.transactionId]:{amount,status}};
       await writeOrder(order);
       await logEvent({eventType:e.eventType,transactionId:e.transactionId,reference,responseCode:String(t.responseCode||''),amount,status});
       if(process.env.BREVO_API_KEY){const response=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':process.env.BREVO_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({sender:{email:'support@velorahuble.com',name:'VELORA HUB'},to:[{email:process.env.ORDER_NOTIFICATION_EMAIL||'support@velorahuble.com'}],subject:`Order ${reference}: refund update`,textContent:`Transaction: ${e.transactionId}\nStatus: ${status}\nAmount: USD ${(amount/100).toFixed(2)}`}),signal:AbortSignal.timeout(10000)});if(!response.ok)continue;}
      }
     }
     await rename(join(inbox,f),join(inbox,f+'.done'));continue;
    }
    const ref=t.order?.invoiceNumber;
    if(/^[a-f0-9]{20}$/.test(ref||'')){const o=await readOrder(ref);if(Math.round(Number(t.authAmount)*100)===o.total){if(!o.transactionId){o.transactionId=e.transactionId;await writeOrder(o);}await reconcile(o);}}
   }
   await rename(join(inbox,f),join(inbox,f+'.done'));
  }catch{/* Retry durable inbox next cycle; never log raw gateway responses. */}
 }
 let unsettled;
 for(const f of await readdir(dir)){
  if(!/^[a-f0-9]{20}\.json$/.test(f))continue;
  try{let o=await readOrder(f.slice(0,-5));
   if(!o.transactionId&&o.status==='verification_pending'){
    unsettled??=await gateway('getUnsettledTransactionListRequest');
    const match=unsettled.transactions?.find(t=>t.invoiceNumber===o.id&&Math.round(Number(t.settleAmount)*100)===o.total);
    if(match){o.transactionId=String(match.transId);await writeOrder(o);}
   }
   if(o.transactionId&&!['settled','voided','refunded','declined'].includes(o.status))o=await reconcile(o);
   if(o.notified!==o.status&&['capturedPendingSettlement','settled','review','refunded','voided','refund_pending'].includes(o.status)&&process.env.BREVO_API_KEY){
    const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':process.env.BREVO_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({sender:{email:'support@velorahuble.com',name:'VELORA HUB'},to:[{email:process.env.ORDER_NOTIFICATION_EMAIL||'support@velorahuble.com'}],subject:`Order ${o.id}: ${o.status}`,textContent:`Reference: ${o.id}\nStatus: ${o.status}\nUSD ${(o.total/100).toFixed(2)}\n`+o.lines.map(l=>`${l.title} / ${l.variant} x ${l.qty}`).join('\n')}),signal:AbortSignal.timeout(10000)});
    if(r.ok){o.notified=o.status;await writeOrder(o);}
   }
  }catch{/* Retried independently of payment. */}
 }
}
