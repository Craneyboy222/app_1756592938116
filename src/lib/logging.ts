export function logWithRequestId(message: string, req?: Request) {
  try {
    const id = (req as any)?.headers?.get?.('x-request-id') || '';
    // eslint-disable-next-line no-console
    console.log(id ? `[RID:${id}] ${message}` : message);
  } catch { /* noop */ }
}
