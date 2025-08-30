// Minimal Stripe wrapper to avoid bundler static resolution issues
export type Stripe = any;
const loadStripe = (): any => {
  try { const req = eval('require'); return req('stripe'); } catch { return null; }
};
export const stripe: any = (() => {
  const StripeLib = loadStripe();
  try { return StripeLib ? new StripeLib(process.env.STRIPE_SECRET_KEY || '') : null; } catch { return null; }
})();
