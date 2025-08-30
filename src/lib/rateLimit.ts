type KeyFn = (req: Request) => string;
export interface RateLimitOptions { windowMs: number; max: number; keyFn?: KeyFn }
const memory: Map<string,{count:number,resetAt:number}> = new Map();
export function createRateLimiter(opts: RateLimitOptions){
  const keyFn: KeyFn = opts.keyFn || (()=> 'global');
  return async function check(req: Request){
    const key = keyFn(req);
    const now = Date.now();
    const st = memory.get(key) || { count: 0, resetAt: now + opts.windowMs };
    if (now > st.resetAt) { st.count = 0; st.resetAt = now + opts.windowMs; }
    st.count += 1; memory.set(key, st);
    if (st.count > opts.max) { throw new Error('rate_limited'); }
  }
}
export function getClientIp(req: Request){
  // best-effort client IP extraction for Next.js route handlers
  const h = (req as any).headers;
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
}
