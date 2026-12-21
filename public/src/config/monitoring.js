// public/src/config/monitoring.js — optional error tracking (Sentry free tier).
// Does nothing unless VITE_SENTRY_DSN is set at build time, and the Sentry code is only
// downloaded in that case (dynamic import), so there is no cost when it is off.
const dsn = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SENTRY_DSN) || "";

export async function initMonitoring() {
  if (!dsn) return;
  try {
    const Sentry = await import("@sentry/browser");
    Sentry.init({
      dsn,
      environment: location.hostname === "localhost" ? "dev" : "production",
      tracesSampleRate: 0, // errors only: keeps the free quota for what matters
      sendDefaultPii: false, // never attach emails / IPs
      ignoreErrors: ["ResizeObserver loop limit exceeded", "Non-Error promise rejection captured"],
    });
  } catch (_) {
    /* monitoring must never break the app */
  }
}
