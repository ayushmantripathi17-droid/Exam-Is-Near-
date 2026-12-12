// public/src/shared/analytics.js — Firebase Analytics (free) for a handful of events that answer
// "are people signing up, trying the product and upgrading?". Fire-and-forget: it never throws into
// the UI, does nothing on localhost, and can be switched off per browser with
// localStorage.setItem("ein_analytics_off", "1"). No personal data is sent (no names, emails or ids).
let _ready = null;

async function getReady() {
  if (_ready) return _ready;
  try {
    if (location.hostname === "localhost" || localStorage.getItem("ein_analytics_off") === "1") return null;
    const { getApp } = await import("firebase/app");
    const app = getApp(); // throws until Firebase has been initialised; we simply retry on the next event
    const { isSupported, getAnalytics, logEvent } = await import("firebase/analytics");
    if (!(await isSupported())) return null;
    _ready = { analytics: getAnalytics(app), logEvent };
    return _ready;
  } catch (_) {
    return null;
  }
}

export async function trackEvent(name, params = {}) {
  const r = await getReady();
  if (!r) return;
  try {
    r.logEvent(r.analytics, name, params);
  } catch (_) {
    /* analytics must never break the app */
  }
}

if (typeof window !== "undefined") window.trackEvent = trackEvent;
