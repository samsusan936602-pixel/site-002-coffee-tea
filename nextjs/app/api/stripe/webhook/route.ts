import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { sendOrderNotification } from '@/lib/order-notifications';
import { markStripeEventProcessed, stripeEventWasProcessed } from '@/lib/stripe-events';
import { getStripe } from '@/lib/stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: 'Missing webhook signature or configuration.' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  if (session.payment_status !== 'paid') return NextResponse.json({ received: true });

  try {
    if (await stripeEventWasProcessed(event.id)) return NextResponse.json({ received: true, duplicate: true });
    await sendOrderNotification(session);
    await markStripeEventProcessed(event.id);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error(`Unable to process Stripe event ${event.id}:`, error);
    return NextResponse.json({ error: 'Unable to process order notification.' }, { status: 500 });
  }
}
