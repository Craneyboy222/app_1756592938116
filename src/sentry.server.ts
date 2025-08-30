export function initSentryServer() {
  try {
    const dsn = process.env.SENTRY_DSN; if (!dsn) return;
    const Sentry = require('@sentry/node');
    Sentry.init({ dsn });
  } catch {}
}
