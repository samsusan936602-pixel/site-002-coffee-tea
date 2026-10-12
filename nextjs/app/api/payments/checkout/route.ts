import { NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/data/products';
import { quote,address } from '@/lib/payments/rules.mjs';
import { createOrder } from '@/lib/payments/server.mjs';
export const runtime='nodejs';
export async function POST(req:Request){
 if(!['https://velorahuble.com','https://scan.velorahuble.com','http://localhost:3100'].includes(req.headers.get('origin')||''))return NextResponse.json({error:'Please reload checkout.'},{status:403});
 try{
 const raw=await req.text();if(raw.length>24000)return NextResponse.json({error:'Request too large.'},{status:413});
 const b=JSON.parse(raw);const q=quote(b.items,getAllProducts(),b.method);
 if(typeof b.email!=='string'||b.email.length>254||!/^\S+@\S+\.\S+$/.test(b.email))throw new Error('Enter a valid email address.');
 const billing=address(b.billing),shipping=address(b.shipping,true);
 const {order,token}=await createOrder({...q,email:b.email,billing,shippingAddress:shipping});
 return NextResponse.json({id:order.id,token,...q,expiresAt:order.created+900000,clientKey:process.env.AUTHORIZENET_PUBLIC_CLIENT_KEY,apiLoginID:process.env.AUTHORIZENET_API_LOGIN_ID},{headers:{'Cache-Control':'no-store'}});
 }catch(e){const msg=e instanceof Error?e.message:'';return NextResponse.json({error:/^(Your cart|Please check|Choose|Use a |Enter a |Please complete|Shipping is|Please contact)/.test(msg)?msg:'Unable to prepare checkout. Please try again.'},{status:400});}
}
