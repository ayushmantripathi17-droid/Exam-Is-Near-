// public/src/config/app-config.js — the ONE place for the backend URL and the Firebase web config.
// Override per environment with Vite variables in a root-level .env (see .env.example):
//   VITE_API_BASE, VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, ...
// The Firebase web config is public by design (it identifies the project; Firestore rules and
// Auth protect the data), so keeping the defaults here is fine.
const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

export const API_BASE = String(env.VITE_API_BASE || "https://exam-is-near.vercel.app/api").replace(/\/+$/, "");

export const FIREBASE_CONFIG = {
  apiKey: env.VITE_FIREBASE_API_KEY || "AIzaSyAzd_5MxraedOo_3OuczMdNOvtOk-JRQBo",
  // The NFSU site signs in on its own address, so the sign-in page can read the browser storage it needs.
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || (location.hostname.includes("nfsu") ? location.host : "exam-is-near.web.app"),
  projectId: env.VITE_FIREBASE_PROJECT_ID || "exam-is-near",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || "exam-is-near.firebasestorage.app",
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || "568104262716",
  appId: env.VITE_FIREBASE_APP_ID || "1:568104262716:web:5cfb621349b5e234be7739",
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID || "G-11ZEWC8D9Q",
};

// Web-push key pair (Firebase console -> Project settings -> Cloud Messaging -> Web Push certificates).
// Empty = the "daily study reminder" switch stays hidden. Public by design (it is the public half).
export const FCM_VAPID_KEY = env.VITE_FCM_VAPID_KEY || "";

// The admin / finance / console pages have always used the firebaseapp.com auth domain.
export const ADMIN_FIREBASE_CONFIG = (() => {
  const { measurementId, ...rest } = FIREBASE_CONFIG;
  return { ...rest, authDomain: env.VITE_ADMIN_AUTH_DOMAIN || "exam-is-near.firebaseapp.com" };
})();
