import { NextResponse } from 'next/server';
import { createRateLimiter, getClientIp } from '@/lib/rateLimit';
import { enforceLimits } from '@/lib/limits';
const limiter = createRateLimiter({ windowMs: 60_000, max: 60, keyFn: (req)=>getClientIp(req) });
export async function GET(req: Request){
  try{
    await enforceLimits(req,{ maxBodyBytes: 256*1024, maxMs: 5_000 });
    await limiter(req);
    return NextResponse.json({ ok: true });
  }catch(e:any){
    const msg = String(e?.message||'error');
    const status = msg==='rate_limited'?429:(msg==='body_too_large'?413:400);
    return NextResponse.json({ error: msg }, { status });
  }
}
