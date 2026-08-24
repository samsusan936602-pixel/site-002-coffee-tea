import Stripe from 'stripe';

let stripeClient: Stripe | undefined;

export function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error('Stripe is not configured on this server.');
  }

  stripeClient ??= new Stripe(secretKey, {
    apiVersion: '2026-07-29.dahlia',
    typescript: true,
  });

  return stripeClient;
}
