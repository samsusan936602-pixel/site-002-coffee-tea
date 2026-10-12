import {headers} from 'next/headers';
import PaymentForm from './PaymentForm';
export const dynamic='force-dynamic';
export default async function CheckoutPage(){const h=await headers();return <PaymentForm nonce={h.get('x-nonce')||''}/>;}
