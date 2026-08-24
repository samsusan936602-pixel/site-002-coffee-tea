import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { siteConfig } from '@/config/site';
import { getAllProducts } from '@/lib/data/products';
import { getStripe } from '@/lib/stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type CartInput = { productId?: unknown; variant?: unknown; qty?: unknown };

function asPositiveQuantity(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 && value <= 20 ? value : null;
}

function shippingOption(displayName: string, amount: number, minimumDays: number, maximumDays: number): Stripe.Checkout.SessionCreateParams.ShippingOption {
  return {
    shipping_rate_data: {
      display_name: displayName,
      type: 'fixed_amount',
      fixed_amount: { amount: Math.round(amount * 100), currency: 'usd' },
      tax_behavior: 'exclusive',
      tax_code: 'txcd_92010001',
      delivery_estimate: {
        minimum: { unit: 'business_day', value: minimumDays },
        maximum: { unit: 'business_day', value: maximumDays },
      },
    },
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { items?: CartInput[] };
    if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100) {
      return NextResponse.json({ error: 'Your cart is empty or invalid.' }, { status: 400 });
    }

    const requestedItems = new Map<string, { productId: string; variant: string; qty: number }>();
    for (const item of body.items) {
      if (typeof item?.productId !== 'string' || typeof item.variant !== 'string') {
        return NextResponse.json({ error: 'Your cart contains an invalid item.' }, { status: 400 });
      }
      const qty = asPositiveQuantity(item.qty);
      if (!qty) return NextResponse.json({ error: 'Your cart contains an invalid quantity.' }, { status: 400 });

      const key = `${item.productId}:${item.variant}`;
      const existing = requestedItems.get(key);
      const combinedQty = (existing?.qty ?? 0) + qty;
      if (combinedQty > 20) return NextResponse.json({ error: 'A maximum of 20 units per item is allowed.' }, { status: 400 });
      requestedItems.set(key, { productId: item.productId, variant: item.variant, qty: combinedQty });
    }

    const products = getAllProducts();
    let subtotal = 0;
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    for (const item of requestedItems.values()) {
      const product = products.find((candidate) => candidate.id === item.productId);
      const variant = product?.variants.find((candidate) => candidate.title === item.variant && candidate.available);
      if (!product || !variant) {
        return NextResponse.json({ error: 'One or more products are no longer available.' }, { status: 409 });
      }

      const unitAmount = Math.round(variant.price * 100);
      subtotal += unitAmount * item.qty;
      lineItems.push({
        quantity: item.qty,
        price_data: {
          currency: 'usd',
          unit_amount: unitAmount,
          tax_behavior: 'exclusive',
          product_data: {
            name: `${product.title} — ${variant.title}`,
            tax_code: 'txcd_99999999',
          },
        },
      });
    }

    const shippingOptions: Stripe.Checkout.SessionCreateParams.ShippingOption[] = [
      shippingOption('Standard shipping', siteConfig.shipping.standardRate, 5, 7),
      shippingOption('Expedited shipping', siteConfig.shipping.expeditedRate, 2, 3),
      shippingOption('Overnight shipping', siteConfig.shipping.overnightRate, 1, 1),
    ];
    if (subtotal >= Math.round(siteConfig.shipping.freeThreshold * 100)) {
      shippingOptions.unshift(shippingOption('Free standard shipping', 0, 5, 7));
    }

    const origin = (process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url).replace(/\/$/, '');
    const orderReference = crypto.randomUUID();
    const session = await getStripe().checkout.sessions.create({
      ui_mode: 'embedded_page',
      mode: 'payment',
      currency: 'usd',
      line_items: lineItems,
      automatic_tax: { enabled: true },
      billing_address_collection: 'auto',
      customer_creation: 'always',
      shipping_address_collection: { allowed_countries: ['US'] },
      shipping_options: shippingOptions,
      redirect_on_completion: 'always',
      return_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      client_reference_id: orderReference,
      metadata: { order_reference: orderReference },
      payment_intent_data: { metadata: { order_reference: orderReference } },
    });

    if (!session.client_secret) throw new Error('Stripe did not return an embedded checkout client secret.');
    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (error) {
    console.error('Unable to create Stripe Checkout Session:', error);
    return NextResponse.json({ error: 'Unable to start secure checkout. Please try again.' }, { status: 500 });
  }
}
