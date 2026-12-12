# Exam Is Near (ArkSetu)

AI-powered study companion PWA for NFSU law, NEET, JEE and CBSE students.
Everything runs on free tiers: **Firebase Spark** (Auth, Firestore, Hosting), **Vercel Hobby** (serverless API), Google Drive links for files, Razorpay for payments.

## How it fits together

```
Browser (Vite-built PWA, dist/)  ──►  Firebase Hosting
   │  Firebase Auth + Firestore (rules enforce who can read/write)
   └─►  Vercel API (api/*.js, Firebase Admin SDK)  ──►  Razorpay, Groq/Gemini, Resend
```

## Folder guide

| Path | What lives there |
|---|---|
| `public/` | Vite root: `index.html` (app), `admin.html`, `finance.html`, `console.html`, landing/legal pages, `sw.js`, `manifest.json` |
| `public/src/config/app-config.js` | The one place for the backend URL and Firebase web config |
| `public/src/core/` | App state, Firebase sync, course runtime |
| `public/src/courses/_common/` | The feature code shared by all four courses (payments, AI assistant, quiz, pomodoro, render-core, ...). **Fix a bug here once.** |
| `public/src/courses/{NFSU,NEET,JEE,CBSE}/` | Only what is really course-specific: syllabus data, subject lists, `index.js`, and NFSU's law-reference UI. `npm run lint` fails if a file is copied into two courses again |
| `public/src/shared/`, `utils/` | Shared helpers, AI client, `sanitize.js` (DOMPurify, bundled), `a11y.js`, `errors.js` |
| `api/` | Vercel functions: 10 in `api/` + 2 crons in `api/cron/` = **12, the Hobby limit**. Adding another needs merging two or upgrading |
| `api/_lib/` | `billing.js` (payments, coupons, refunds), `paymentRules.js` and `quotaRules.js` (pure, unit-tested), `quota.js` |
| `firestore.rules` | Security rules. `DATABASE.md` explains every collection |
| `scripts/seed.js` | Seeds a new Firebase project (config docs, admin roles, exam dates) |
| `scripts/backup.js` | `npm run backup`: dumps Firestore to local JSONL (see the script header for cost and privacy notes) |
| `public/data/*.json` | Curated NFSU case law + definitions, loaded at runtime. Fix a citation: edit the JSON, bump `version`, `npm run deploy` |
| `test/` | `node --test` unit tests: payments, AI quota, mock-test scoring/shuffle, and integrity checks on `public/data/*.json` |
| `docs/history/` | Old audit and migration notes, kept for reference |
| `dist/` | Build output served by Firebase Hosting (rebuilt by `npm run deploy`) |
| `functions/` | Unused Cloud Functions (need Blaze). Never run a plain `firebase deploy` |

## Run locally

```bash
npm install
npm run dev            # Vite dev server
npm test               # unit tests
npm run lint           # ESLint (catches broken references)
npm run build          # writes dist/
npx firebase emulators:start   # optional: Firestore + Auth + Hosting emulators
```

Optional `.env` in the repo root (see `.env.example`): `VITE_API_BASE`, `VITE_FIREBASE_*`, `VITE_SENTRY_DSN`. Defaults already point at production.

## Deploy

1. **API (Vercel):** push to `main`. The Vercel project's **Root Directory must be the repo root** (not a subfolder). `vercel.json` disables the build step; Vercel only serves `api/`.
2. **Site + rules (Firebase):** `npm run deploy` (= `vite build && firebase deploy --only hosting,firestore:rules`).
3. **New Firebase project:** deploy the rules, then `FIREBASE_SERVICE_ACCOUNT=... npm run seed`.

### Vercel environment variables

`CRON_SECRET` (required for the cron endpoints), `FIREBASE_SERVICE_ACCOUNT`, `ALLOWED_ORIGINS`, `RZP_KEY_ID`, `RZP_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `GROQ_API_KEY`, `GEMINI_API_KEY`; optional `RESEND_API_KEY`, `EMAIL_FROM`, `FREE_DAILY_AI_REQUESTS` (30), `PRO_DAILY_AI_REQUESTS` (400), `FREE_MAX_TOKENS`, `PRO_MAX_TOKENS`, `GROQ_MODEL_PRO`, `SUPER_ADMIN_EMAIL`.

Razorpay webhook (`/api/razorpay-webhook`) events to enable: `payment.captured`, `payment.failed`, `refund.processed`.
**`RAZORPAY_WEBHOOK_SECRET` is required.** It must be the same secret you type in Razorpay's webhook settings. Without it the webhook refuses every call (it used to accept anything signed with an empty key, which anyone could forge). Refund events are also re-checked against Razorpay before they change anyone's plan.

## Admin pages

`admin.html` (Control Room): users, coupons, content, study material, exam dates, logs, team access, and **Feedback** (student feedback and question reports from the app; super admin only, delete when handled). `finance.html` and `console.html` are separate pages. All three are `noindex`.

## Per-course link previews

`npm run build` runs `vite build` and then `scripts/prerender-course-pages.js`, which writes `dist/course/<id>/index.html` for every course using the titles and descriptions in `public/src/config/seo-meta.json` (the same table the app uses at runtime). WhatsApp, Telegram and crawlers that do not run JavaScript therefore see each course's own title and description. To add a course, add a `course:<id>` entry to that JSON file.

## Routing and 404s

`firebase.json` lists every app route explicitly (`/dashboard`, `/subjects`, ..., `/course/**`) and there is **no catch-all**, so unknown URLs get a real 404 (`404.html`). **If you add a new view or URL, add its path to `rewrites` in `firebase.json`**, or a hard refresh on it will 404.

## Optional features that need a key

| Feature | What to set | Notes |
|---|---|---|
| Daily study reminder (push) | `VITE_FCM_VAPID_KEY` at build time, `CRON_SECRET` on Vercel | Firebase console, Project settings, Cloud Messaging, Web Push certificates. One push a day around 19:00 IST (Hobby crons cannot run more often) |
| Stricter AI prompts | `DEMOTE_CLIENT_SYSTEM=1` on Vercel | Makes prompts sent by the browser plain context instead of system-level rules. Off by default: test quiz generation (it expects JSON) in a preview deployment first |
| Error tracking | `VITE_SENTRY_DSN` | Free Sentry tier; off when empty |
| Analytics | nothing | Firebase Analytics events: `login`, `view_upgrade`, `purchase`, `mock_start`, `mock_submit`, `reminders_on`. Off on localhost; `localStorage.ein_analytics_off="1"` disables it per browser |

## Payments, in one paragraph

`create-order` builds the Razorpay order and stores `uid`, `plan` and coupon in the order notes. After checkout, `verify-payment` and the webhook both call `processPayment`, which re-reads the order and payment from Razorpay, checks owner, amount, currency and status, then activates Pro in one Firestore transaction keyed on `payments/{paymentId}` (a payment id can only ever activate Pro once). The browser's `plan` is never trusted. Renewals extend from the current expiry; `refund.processed` removes the refunded days. Coupons are redeemed in a transaction with a per-user record.

## Known debt

- NFSU's `topic-reference.js` plugs into the shared `render-core.js` through `AppStateShared.lawRef`; other courses can use the same hook if they ever get a reference panel.
- NFSU reference data is now JSON; other course data is still small and lives in code.
- Study-data sync is last-write-wins per field: if two devices change the same field at nearly the same time, the later push wins (other courses' fields are never deleted any more).
- Backups are manual (`npm run backup`); managed exports need the Blaze plan. Do not run them in public CI.
