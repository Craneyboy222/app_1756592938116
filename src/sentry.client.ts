export function initSentryClient() {
  try {
    const dsn = process.env.SENTRY_DSN; if (!dsn) return;
    const Sentry = require('@sentry/browser');
    Sentry.init({ dsn });
  } catch {}
}
