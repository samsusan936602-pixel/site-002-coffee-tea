import { NextResponse } from 'next/server';
import { authorized,readOrder } from '@/lib/payments/server.mjs';
import {access} from 'node:fs/promises';
import {join} from 'node:path';
import {dataDir} from '@/lib/payments/server.mjs';
export async function POST(req:Request){try{const b=await req.json();const o=await readOrder(b.id);if(!authorized(o,b.token))throw new Error();let status=o.status;
 if(status==='ready'){try{await access(join(dataDir(),o.id+'.charge'));status='verification_pending';}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}}
 return NextResponse.json({id:o.id,status,responseCode:o.responseCode,updatedAt:o.updated||o.created},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Order status is temporarily unavailable.'},{status:503});}}
