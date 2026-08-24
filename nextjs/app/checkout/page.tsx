'use client';

import { useCallback, useMemo } from 'react';
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { cartTotal, useCart } from '@/lib/store/cart';
import { formatUSD } from '@/lib/format';
import { siteConfig } from '@/config/site';

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

export default function CheckoutPage() {
  const items = useCart((state) => state.items);
  const total = cartTotal(items);
  const cartPayload = useMemo(() => items.map(({ productId, variant, qty }) => ({ productId, variant, qty })), [items]);
  const checkoutKey = JSON.stringify(cartPayload);

  const fetchClientSecret = useCallback(async () => {
    const response = await fetch('/api/checkout/session', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: cartPayload }),
    });
    const payload = await response.json() as { clientSecret?: string; error?: string };
    if (!response.ok || !payload.clientSecret) throw new Error(payload.error || 'Unable to start secure checkout.');
    return payload.clientSecret;
  }, [checkoutKey]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Your cart is empty</h1>
        <p className="mt-3 text-sm opacity-70">Add something you love before checking out.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          {stripePromise ? (
            <EmbeddedCheckoutProvider key={checkoutKey} stripe={stripePromise} options={{ fetchClientSecret }}>
              <EmbeddedCheckout />
            </EmbeddedCheckoutProvider>
          ) : (
            <div className="rounded-xl p-6 text-sm" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
              Secure checkout is temporarily unavailable. Please try again shortly.
            </div>
          )}
        </div>
        <aside className="h-fit rounded-xl p-6" style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}>
          <h2 className="font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="flex gap-3 text-sm">
                <img src={item.image} alt="" className="h-12 w-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-1">{item.title}</div>
                  <div className="text-xs opacity-50">{item.variant} · ×{item.qty}</div>
                </div>
                <span className="font-medium">{formatUSD(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t pt-4 text-sm" style={{ borderColor: 'var(--border)' }}>
            <div className="flex justify-between"><span>Subtotal</span><span>{formatUSD(total)}</span></div>
            <div className="flex justify-between gap-4"><span>Shipping</span><span className="text-right opacity-60">Calculated in checkout</span></div>
            <div className="flex justify-between gap-4"><span>Tax</span><span className="text-right opacity-60">Calculated in checkout</span></div>
            <div className="flex justify-between pt-2 text-base font-semibold" style={{ color: 'var(--primary)' }}><span>Order total</span><span>Calculated by Stripe</span></div>
          </div>
          <p className="mt-4 text-xs leading-relaxed opacity-60">USD only · Ships within the United States · Free standard shipping on orders over {formatUSD(siteConfig.shipping.freeThreshold)}.</p>
        </aside>
      </div>
    </div>
  );
}
