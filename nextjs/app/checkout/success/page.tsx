import Link from 'next/link';
import { ClearCart } from './ClearCart';
import { getStripe } from '@/lib/stripe';

export const dynamic = 'force-dynamic';

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id: sessionId } = await searchParams;
  if (!sessionId?.startsWith('cs_')) {
    return <CheckoutResult title="We couldn't find that order." message="Please check your confirmation email or contact support." />;
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== 'paid') {
      return <CheckoutResult title="Your payment is still processing." message="We will email you when your order is confirmed." />;
    }

    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <ClearCart />
        <p className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>Order confirmed</p>
        <h1 className="mt-3 text-4xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Thank you for your order.</h1>
        <p className="mt-4 text-sm opacity-70">Your confirmation has been sent to {session.customer_details?.email ?? 'your email address'}.</p>
        <p className="mt-2 text-xs opacity-50">Order reference: {session.id}</p>
        <Link href="/shop" className="mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold" style={{ background: 'var(--primary)', color: 'var(--surface)' }}>Continue shopping</Link>
      </div>
    );
  } catch {
    return <CheckoutResult title="We couldn't confirm that order yet." message="If you completed payment, please contact support with your Stripe confirmation." />;
  }
}

function CheckoutResult({ title, message }: { title: string; message: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>{title}</h1>
      <p className="mt-4 text-sm opacity-70">{message}</p>
      <Link href="/shop" className="mt-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold" style={{ background: 'var(--primary)', color: 'var(--surface)' }}>Back to shop</Link>
    </div>
  );
}
