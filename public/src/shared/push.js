// public/src/shared/push.js — opt-in daily study reminder via Firebase Cloud Messaging (free).
// Dormant until VITE_FCM_VAPID_KEY is set at build time. The user must tap "Turn on" (the browser
// only allows the permission prompt after a user gesture). The token is stored in
// fcm_tokens/{uid}; api/cron/send-study-reminders.js sends one push a day. Alarm-clock style
// reminders at arbitrary times are not possible on Vercel Hobby (cron runs once a day).
import { AppStateShared } from "../core/app-state.js";
import { FCM_VAPID_KEY } from "../config/app-config.js";

const KEY = "ein_push_on";

export const pushConfigured = () => !!FCM_VAPID_KEY;

export async function pushSupported() {
  try {
    if (!FCM_VAPID_KEY || !("Notification" in window) || !("serviceWorker" in navigator)) return false;
    const { isSupported } = await import("firebase/messaging");
    return await isSupported();
  } catch (_) {
    return false;
  }
}

export const pushEnabled = () => localStorage.getItem(KEY) === "1" && typeof Notification !== "undefined" && Notification.permission === "granted";

export async function enableStudyReminders() {
  if (!AppStateShared.currentUser || !AppStateShared.db) throw new Error("Please sign in first.");
  if (!(await pushSupported())) throw new Error("This browser can't receive reminders.");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("Notifications are blocked. Allow them in your browser settings to get reminders.");
  const { getApp } = await import("firebase/app");
  const { getMessaging, getToken } = await import("firebase/messaging");
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(getMessaging(getApp()), { vapidKey: FCM_VAPID_KEY, serviceWorkerRegistration: registration });
  if (!token) throw new Error("Couldn't set up reminders. Please try again.");
  const { doc, setDoc } = await import("firebase/firestore");
  await setDoc(doc(AppStateShared.db, "fcm_tokens", AppStateShared.currentUser.uid), { token, updatedAt: Date.now() });
  localStorage.setItem(KEY, "1");
  try {
    window.trackEvent && window.trackEvent("reminders_on");
  } catch (_) {}
}

export async function disableStudyReminders() {
  localStorage.removeItem(KEY);
  try {
    const { getApp } = await import("firebase/app");
    const { getMessaging, deleteToken } = await import("firebase/messaging");
    await deleteToken(getMessaging(getApp()));
  } catch (_) {
    /* token may already be gone */
  }
  try {
    if (AppStateShared.currentUser && AppStateShared.db) {
      const { doc, deleteDoc } = await import("firebase/firestore");
      await deleteDoc(doc(AppStateShared.db, "fcm_tokens", AppStateShared.currentUser.uid));
    }
  } catch (_) {}
}

if (typeof window !== "undefined") Object.assign(window, { enableStudyReminders, disableStudyReminders });
