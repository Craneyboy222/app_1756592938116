export async function fetchWithRetry(url: string, init: RequestInit = {}, opts: { timeoutMs?: number; retries?: number } = {}) {
  const { timeoutMs = 8000, retries = 2 } = opts;
  for (let i=0;i<=retries;i++) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...init, signal: ctl.signal } as any);
      clearTimeout(t);
      if (!res.ok && i < retries) continue;
      return res;
    } catch (e) {
      clearTimeout(t);
      if (i === retries) throw e;
    }
  }
}
