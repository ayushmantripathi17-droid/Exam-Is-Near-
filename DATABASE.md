# Database reference (Firestore)

Who can read/write each collection. The source of truth is `firestore.rules`; this file explains it.
"Server" means the Vercel `api/` functions using the Firebase Admin SDK (which bypasses rules).
"Admin" is the super-admin email with a **verified** address.

## Money and access (server writes only)

| Collection | Doc id | Key fields | Client read | Client write |
|---|---|---|---|---|
| `proUsers` | uid | `isPro, plan, expiresAt, paymentId, couponCode, trialUsed` | owner, admin | admin |
| `payments` | Razorpay `paymentId` | `uid, plan, orderId, amount, amountPaise, source, refunds, refundStatus` | admin | none |
| `payment_logs` | auto | `uid, plan, orderId, paymentId, amount, status` | admin | none |
| `pendingOrders` | Razorpay `orderId` | `uid, plan, amount, status` | admin | none |
| `paymentFailures` | auto | `stage, uid, orderId, paymentId, error` (also refund reviews) | admin | none |
| `fraudAttempts` | auto | `reason, uid, orderId, paymentId, ip` | admin | none |
| `webhookEvents` | Razorpay event id | `event, paymentId` (idempotency) | admin | none |
| `coupons` | auto | `code, active, discountType, discountValue, usesLeft, expiry, allowedPlans, adminOnly` | admin | admin |
| `coupons/{id}/redemptions` | uid | `uid, plan, at` (one per user) | none | none |
| `usage` | `{uid}_{YYYY-MM-DD}` (India day) | `uid, day, count` (free AI requests) | owner | none |

`payments/{paymentId}` existing means that payment was already turned into Pro. Never delete these:
they are the replay guard and the accounting record.

## User data

| Collection | Path | Client read | Client write |
|---|---|---|---|
| `users` | `users/{uid}`: `displayName, nameSetAt, nameSetManually`; admin-set: `pro, banned, ...` | owner, admin | owner: only the three profile fields |
| `study_tracker` | `study_tracker/{uid}`: progress, logs, per-course `*_<courseId>` fields | owner, admin | owner (validated); pushes use `mergeFields` |
| `user-files` | `user-files/{uid}/files/{id}`: file metadata / Drive links | owner, admin | owner (size/shape checked) |
| `mock_attempts` | auto: `uid, course, testId, score, maxScore, subjectMarks` | owner, admin | owner create only |
| `fcm_tokens` | `fcm_tokens/{uid}`: `token, updatedAt` (daily reminder push token) | owner | owner (shape checked); the cron reads it |
| `feedback`, `question_reports` | auto: `uid, message, category, course, questionId` | admin | signed-in create only |

## Content and config (admin writes)

`app_config` (`maintenance`, `announcement`), `exam_schedule`, `study-materials`, `shared-files`,
`admin-notes`, `youtube-links`, `announcements`, `legal-updates`, `config`, `adminRoles`
(doc id = email with `.` replaced by `_`; fields `email, role, active`), `finance_expenses`,
`free_grants`, `admin_audit`.

## Account deletion (`POST /api/account`)

Deletes: Auth account, `users/{uid}` tree, `user-files/{uid}` tree, `study_tracker`, `proUsers`,
and the user's `usage`, `mock_attempts`, `feedback`, `question_reports`.
Keeps: `payments` / `payment_logs` (tax and accounting records) and coupon redemption markers.

## Free-tier budget (Firebase Spark)

50K reads, 20K writes per day, 1 GiB. Writes that scale with usage: study sync (debounced),
free-user AI counter (capped per user per day), mock attempts. Pro users do not write a usage doc.

## New project checklist

1. `firebase deploy --only firestore:rules`
2. `FIREBASE_SERVICE_ACCOUNT=... node scripts/seed.js`
3. Set the Vercel env vars listed in `.env.example`.

## campus_backup/{uid}

`data` (JSON string of attendance, timetable and grades, without the photo) and `updatedAt`. Read and written by the owner only.
