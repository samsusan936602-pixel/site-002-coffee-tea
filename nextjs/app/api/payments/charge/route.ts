import { NextResponse } from 'next/server';
import { authorized,readOrder,claim,writeOrder,gateway,reconcile } from '@/lib/payments/server.mjs';
export const runtime='nodejs';
export async function POST(req:Request){
 if(!['https://velorahuble.com','https://scan.velorahuble.com','http://localhost:3100'].includes(req.headers.get('origin')||''))return NextResponse.json({error:'Please reload checkout.'},{status:403});
 let o;
 let claimed=false;
 try{
 const raw=await req.text();if(raw.length>6000)throw new Error();const b=JSON.parse(raw);
 if(Object.keys(b).some(k=>!['id','token','opaqueData'].includes(k)))throw new Error();
 const candidate=await readOrder(b.id);if(!authorized(candidate,b.token))throw new Error();o=candidate;
 if(o.status!=='ready')return NextResponse.json({status:o.status,id:o.id},{headers:{'Cache-Control':'no-store'}});
 if(Date.now()>o.created+900000)return NextResponse.json({error:'Your payment session expired. Please start checkout again.'},{status:409});
 if(b.opaqueData?.dataDescriptor!=='COMMON.ACCEPT.INAPP.PAYMENT'||typeof b.opaqueData?.dataValue!=='string'||b.opaqueData.dataValue.length>4096)throw new Error();
 try{await claim(o.id);}catch(e){if((e as NodeJS.ErrnoException).code==='EEXIST')return NextResponse.json({status:'verification_pending',id:o.id});throw e;}
 claimed=true;
 o.status='verification_pending';await writeOrder(o);
 const r=await gateway('createTransactionRequest',{refId:o.id,transactionRequest:{transactionType:'authCaptureTransaction',amount:(o.total/100).toFixed(2),payment:{opaqueData:{dataDescriptor:b.opaqueData.dataDescriptor,dataValue:b.opaqueData.dataValue}},order:{invoiceNumber:o.id},lineItems:{lineItem:o.lines.map((l:{productId:string,title:string,qty:number,unit:number})=>({itemId:l.productId.slice(0,31),name:l.title.slice(0,31),quantity:l.qty,unitPrice:(l.unit/100).toFixed(2)}))},tax:{amount:'0.00',name:'Sales tax'},shipping:{amount:(o.shipping/100).toFixed(2),name:'Shipping'},customer:{email:o.email},billTo:o.billing,shipTo:o.shippingAddress,transactionSettings:{setting:[{settingName:'duplicateWindow',settingValue:'900'}]}}});
 const t=r.transactionResponse;const code=String(t?.responseCode||'');o.responseCode=code;
 if(t?.transId&&t.transId!=='0')o.transactionId=String(t.transId);
 o.status=code==='2'?'declined':code==='4'?'review':code==='3'&&!o.transactionId?'error':'verification_pending';await writeOrder(o);
 if(code==='1'&&o.transactionId){try{o=await reconcile(o);}catch{}}
 return NextResponse.json({id:o.id,status:o.status,responseCode:code},{headers:{'Cache-Control':'no-store'}});
 }catch{return NextResponse.json(claimed?{id:o.id,status:'verification_pending',message:'Your payment confirmation is being checked. Please do not submit another payment.'}:{error:'We could not process the payment. Please start checkout again.'},{status:claimed?202:400});}
}
