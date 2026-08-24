import type Stripe from 'stripe';
import { siteConfig } from '@/config/site';
import { getStripe } from '@/lib/stripe';

function formatAmount(amount: number | null) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format((amount ?? 0) / 100);
}

export async function sendOrderNotification(session: Stripe.Checkout.Session) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) throw new Error('Brevo is not configured on this server.');

  const lineItems = await getStripe().checkout.sessions.listLineItems(session.id, { limit: 100 });
  const products = lineItems.data.map((line) => `• ${line.description} × ${line.quantity ?? 0} — ${formatAmount(line.amount_total)}`);
  const shipping = session.collected_information?.shipping_details?.address;
  const shippingAddress = shipping
    ? [shipping.line1, shipping.line2, `${shipping.city ?? ''}, ${shipping.state ?? ''} ${shipping.postal_code ?? ''}`.trim(), shipping.country]
      .filter(Boolean)
      .join('\n')
    : 'Collected in Stripe Checkout';

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: { email: siteConfig.email, name: siteConfig.name },
      to: [{ email: process.env.ORDER_NOTIFICATION_EMAIL || siteConfig.email }],
      subject: `Paid order ${session.id}`,
      textContent: [
        `A paid VELORA HUB order is ready for fulfillment.`,
        `Stripe session: ${session.id}`,
        `Customer: ${session.customer_details?.email ?? 'Not provided'}`,
        `Total: ${formatAmount(session.amount_total)}`,
        '',
        'Items:',
        ...products,
        '',
        'Shipping address:',
        shippingAddress,
      ].join('\n'),
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Brevo order notification failed with ${response.status}.`);
  }
}
