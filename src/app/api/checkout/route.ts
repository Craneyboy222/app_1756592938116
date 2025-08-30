// Idempotency baseline
const _idem = (globalThis as any).__idem || ((globalThis as any).__idem = new Map());
import { stripe as stripeClient } from '@/lib/stripe';
export async function POST(req: Request) {
  try {
    const req: any = arguments[0];
    const key = req?.headers?.get?.('Idempotency-Key');
    if (!key) return new Response(JSON.stringify({ error: 'missing_idempotency_key' }), { status: 400 });
    if (_idem.has(key)) return new Response(JSON.stringify(_idem.get(key)), { status: 200 });
  } catch { /* noop */ }

  const body = await req.json();
  const stripe = stripeClient;
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price_data: { currency: 'gbp', product_data: { name: body?.name || 'AppFlipz App' }, unit_amount: 1000 }, quantity: 1 }],
    success_url: 'http://localhost:3000/success',
    cancel_url: 'http://localhost:3000/cancel'
  });
  return Response.json({ id: session.id, url: session.url });
}