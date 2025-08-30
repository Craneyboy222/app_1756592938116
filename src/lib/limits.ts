export interface LimitOptions { maxBodyBytes?: number; maxMs?: number }
export async function enforceLimits(req: Request, opts: LimitOptions){
  if (opts.maxMs){
    const ctrl = new AbortController();
    setTimeout(()=>ctrl.abort(), opts.maxMs);
    (req as any).signal = ctrl.signal;
  }
  if (opts.maxBodyBytes){
    const lenStr = (req.headers as any).get?.('content-length');
    const len = lenStr ? parseInt(String(lenStr),10) : undefined;
    if (typeof len === 'number' && len > opts.maxBodyBytes){
      throw new Error('body_too_large');
    }
  }
}
