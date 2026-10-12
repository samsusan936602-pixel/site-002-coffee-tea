import { NextResponse } from 'next/server';
import { verifySignature } from '@/lib/payments/rules.mjs';
import { receiveEvent } from '@/lib/payments/server.mjs';
export const runtime='nodejs';
export async function POST(req:Request){const raw=Buffer.from(await req.arrayBuffer());if(raw.length>64000)return new Response(null,{status:413});if(!verifySignature(raw,req.headers.get('x-anet-signature'),process.env.AUTHORIZENET_WEBHOOK_SIGNATURE_KEY))return NextResponse.json({error:'Unauthorized'},{status:401});try{await receiveEvent(JSON.parse(raw.toString('utf8')));return NextResponse.json({received:true});}catch{return NextResponse.json({error:'Please retry'},{status:503});}}
