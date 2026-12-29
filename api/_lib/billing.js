// api/_lib/billing.js
// Ported as-is from functions/index.js: plan pricing, coupon validation
// (percent/flat/expiry/usage-limit/plan-restriction/adminOnly), and the
// single activateProInDB() writer shared by the free-coupon path and the
// paid-payment path so proUsers/{uid} stays consistent either way.

const admin = require("./firebaseAdmin");
const Razorpay = require("razorpay");
const { sendWelcome } = require("./welcome");
const { logEvent } = require("./paylog");
const {
  PLAN_PRICE,
  PLAN_DURATION_MS,
  PaymentError,
  computeNewExpiry,
  validatePaymentAgainstOrder,
  addRefund,
  validateRefund,
} = require("./paymentRules");
const db = admin.firestore();

async function getUserMeta(uid, fallbackEmail) {
  try {
    const rec = await admin.auth().getUser(uid);
    return { displayName: rec.displayName || "", email: rec.email || fallbackEmail || "" };
  } catch (e) {
    return { displayName: "", email: fallbackEmail || "" };
  }
}

// Coupon Firestore fields expected (collection "coupons"):
//   code, active, discount, discountType ("percent"|"flat"), discountValue,
//   expiry ("YYYY-MM-DD"), usesLeft, allowedPlans[], adminOnly
async function validateCoupon(code, requestedPlan, uid = null) {
  if (!code || typeof code !== "string") throw new Error("No coupon code provided.");
  const clean = code.trim().toUpperCase();

  const snap = await db.collection("coupons").where("code", "==", clean).get();
  if (snap.empty) throw new Error("Invalid coupon code.");

  const activeDocs = snap.docs.filter((d) => d.data().active === true);
  if (!activeDocs.length) throw new Error("This coupon is inactive or has expired.");

  const doc = activeDocs[0];
  const data = doc.data();

  if (data.expiry) {
    const exp = new Date(data.expiry);
    exp.setHours(23, 59, 59, 999);
    if (Date.now() > exp.getTime()) throw new Error("This coupon has expired.");
  }

  if (data.adminOnly !== true) {
    if (typeof data.usesLeft === "number" && data.usesLeft <= 0)
      throw new Error("This coupon has reached its usage limit.");
  }

  if (Array.isArray(data.allowedPlans) && data.allowedPlans.length > 0) {
    if (requestedPlan && !data.allowedPlans.includes(requestedPlan))
      throw new Error(`This coupon is only valid for: ${data.allowedPlans.join(", ")} plan.`);
  }

  // One redemption per user (admin-only coupons are exempt, as they were before).
  if (uid && data.adminOnly !== true) {
    const used = await doc.ref.collection("redemptions").doc(uid).get();
    if (used.exists) throw new Error("You have already used this coupon.");
  }

  const discountType = data.discountType === "flat" ? "flat" : "percent";
  const discountValue =
    typeof data.discountValue === "number"
      ? data.discountValue
      : typeof data.discount === "number"
      ? data.discount
      : 0;

  return {
    discountType,
    discountValue,
    isFree: discountType === "percent" && discountValue >= 100,
    adminOnly: data.adminOnly === true,
    couponId: doc.id,
    couponRef: doc.ref,
    allowedPlans: data.allowedPlans || null,
  };
}

function computeFinalAmount(basePaise, couponResult) {
  if (!couponResult) return basePaise;
  if (couponResult.discountType === "flat") {
    return Math.max(0, basePaise - couponResult.discountValue * 100);
  }
  return Math.max(0, Math.round(basePaise * (1 - couponResult.discountValue / 100)));
}

// Atomic coupon redemption. Re-checks every limit INSIDE the transaction, so two simultaneous
// requests cannot both use the last redemption, and one user cannot redeem twice.
//   strict: true  -> reject (throw) if the coupon is no longer valid  (free-coupon activation)
//   strict: false -> record the use but never reject (money was already taken; honour the payment)
//   grant: { plan } -> also grant Pro in the same transaction (free coupons)
async function redeemCoupon({ couponRef, uid, plan, strict = true, grant = null }) {
  const now = Date.now();
  const proRef = db.collection("proUsers").doc(uid);
  const out = await db.runTransaction(async (tx) => {
    const redRef = couponRef.collection("redemptions").doc(uid);
    const [cSnap, rSnap, pSnap] = await Promise.all([tx.get(couponRef), tx.get(redRef), grant ? tx.get(proRef) : Promise.resolve(null)]);
    if (!cSnap.exists) throw new Error("Invalid coupon code.");
    const c = cSnap.data();
    const adminOnly = c.adminOnly === true;

    if (strict) {
      if (c.active !== true) throw new Error("This coupon is inactive or has expired.");
      if (c.expiry) {
        const exp = new Date(c.expiry);
        exp.setHours(23, 59, 59, 999);
        if (now > exp.getTime()) throw new Error("This coupon has expired.");
      }
      if (!adminOnly && typeof c.usesLeft === "number" && c.usesLeft <= 0) throw new Error("This coupon has reached its usage limit.");
      if (Array.isArray(c.allowedPlans) && c.allowedPlans.length && !c.allowedPlans.includes(plan))
        throw new Error(`This coupon is only valid for: ${c.allowedPlans.join(", ")} plan.`);
      if (!adminOnly && rSnap.exists) throw new Error("You have already used this coupon.");
    }

    let expiresAt = null;
    let wasActive = false;
    if (grant) {
      const prev = pSnap.exists ? pSnap.data() : null;
      wasActive = !!(prev && prev.isPro === true && prev.expiresAt > now);
      expiresAt = computeNewExpiry(prev, grant.plan, now);
      tx.set(
        proRef,
        {
          isPro: true, plan: grant.plan, planType: grant.plan, amountPaid: 0,
          couponCode: grant.couponCode || null, orderId: null, paymentId: null,
          displayName: grant.displayName || "", email: grant.email || "",
          activatedAt: now, expiresAt, updatedAt: now,
        },
        { merge: true }
      );
    }

    if (!adminOnly) {
      const update = { lastUsedBy: uid, lastUsedAt: now, lastUsedPlan: plan };
      if (typeof c.usesLeft === "number") {
        update.usesLeft = Math.max(0, c.usesLeft - 1);
        update.active = update.usesLeft > 0;
      }
      tx.update(couponRef, update);
      tx.set(redRef, { uid, plan, at: now });
    }
    return { expiresAt, wasActive };
  });
  return out;
}

// Back-compat wrapper (post-payment, best effort). Prefer redeemCoupon.
async function consumeCoupon(couponRef, uid, plan, adminOnly = false) {
  if (adminOnly) return;
  try {
    await redeemCoupon({ couponRef, uid, plan, strict: false });
  } catch (e) {
    console.warn("[consumeCoupon] failed:", e.message);
  }
}

async function activateProInDB(uid, { plan, amountPaidRupees, couponCode, orderId, paymentId, displayName, email }) {
  const now = Date.now();
  const prev = (await db.collection("proUsers").doc(uid).get()).data();
  const wasActive = prev?.isPro === true && prev.expiresAt > now;
  const expiresAt = computeNewExpiry(prev, plan, now);
  await db.collection("proUsers").doc(uid).set(
    {
      isPro: true,
      plan,
      planType: plan,
      courseLock: true,
      amountPaid: amountPaidRupees,
      couponCode: couponCode || null,
      orderId: orderId || null,
      paymentId: paymentId || null,
      displayName: displayName || "",
      email: email || "",
      activatedAt: now,
      expiresAt,
      updatedAt: now,
    },
    { merge: true }
  );
  if (!wasActive) await sendWelcome({ email: email || prev?.email, displayName, plan, expiresAt });
  return expiresAt;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function razorpayClient() {
  if (!process.env.RZP_KEY_ID || !process.env.RZP_KEY_SECRET) throw new PaymentError(500, "Payment gateway not configured.");
  return new Razorpay({ key_id: process.env.RZP_KEY_ID, key_secret: process.env.RZP_KEY_SECRET });
}

// Fetch order + payment from Razorpay (the source of truth) and validate them.
async function fetchAndValidate({ orderId, paymentId, expectedUid }) {
  const rzp = razorpayClient();
  let order, payment;
  try {
    [order, payment] = await Promise.all([rzp.orders.fetch(orderId), rzp.payments.fetch(paymentId)]);
  } catch (e) {
    const code = e && (e.statusCode || (e.error && e.error.statusCode));
    if (code === 400 || code === 404) throw new PaymentError(400, "Payment or order not found at Razorpay.", "FRAUD");
    throw new PaymentError(502, "Could not reach Razorpay to verify the payment.", "UPSTREAM");
  }
  return validatePaymentAgainstOrder({ order, payment, orderId, paymentId, expectedUid });
}

// THE one place a paid payment turns into Pro. Used by verify-payment and the webhook.
// - plan/uid/amount come from the Razorpay order, never from the browser
// - payments/{paymentId} existing means "already processed": replays do nothing
// - the check and both writes happen in one transaction, so verify + webhook cannot double extend
async function processPayment({ orderId, paymentId, expectedUid = null, source, waitForCapture = false }) {
  let v;
  for (let attempt = 0; ; attempt++) {
    try {
      v = await fetchAndValidate({ orderId, paymentId, expectedUid });
      break;
    } catch (e) {
      // Right after checkout a payment can be "authorized" for a moment before it is captured.
      if (e.kind === "PENDING" && waitForCapture && attempt < 4) {
        await sleep(1500);
        continue;
      }
      throw e;
    }
  }

  const { uid, plan, couponCode, amountPaise } = v;
  const payRef = db.collection("payments").doc(paymentId);
  const proRef = db.collection("proUsers").doc(uid);
  const now = Date.now();

  const outcome = await db.runTransaction(async (tx) => {
    const [paySnap, proSnap] = await Promise.all([tx.get(payRef), tx.get(proRef)]);
    const prev = proSnap.exists ? proSnap.data() : null;
    if (paySnap.exists) {
      return { duplicate: true, expiresAt: prev && typeof prev.expiresAt === "number" ? prev.expiresAt : 0, wasActive: true };
    }
    const wasActive = !!(prev && prev.isPro === true && prev.expiresAt > now);
    const expiresAt = computeNewExpiry(prev, plan, now);
    tx.set(payRef, {
      uid, plan, orderId, paymentId, source,
      amount: Math.round(amountPaise / 100), amountPaise,
      couponCode, status: "captured", at: now,
    });
    tx.set(
      proRef,
      {
        isPro: true, plan, planType: plan, courseLock: true,
        amountPaid: Math.round(amountPaise / 100),
        couponCode, orderId, paymentId,
        activatedAt: now, expiresAt, updatedAt: now,
      },
      { merge: true }
    );
    return { duplicate: false, expiresAt, wasActive, prev };
  });

  if (!outcome.duplicate) {
    // Side effects run once, after the transaction. None of them may fail the payment.
    const { displayName, email } = await getUserMeta(uid, "");
    try {
      await db.collection("proUsers").doc(uid).set({ displayName, email }, { merge: true });
    } catch (_) {}
    if (!outcome.wasActive) await sendWelcome({ email, displayName, plan, expiresAt: outcome.expiresAt });
    if (couponCode) {
      try {
        const cr = await validateCoupon(couponCode, plan); // no uid: the user's own redemption record is written next
        await redeemCoupon({ couponRef: cr.couponRef, uid, plan, strict: false });
      } catch (e) {
        console.warn("[processPayment] coupon consume skipped:", e.message);
      }
    }
    await logEvent("payment_logs", { uid, plan, orderId, paymentId, amount: Math.round(amountPaise / 100), couponCode, source, status: "captured" });
    await logEvent("pendingOrders", { status: "paid" }, orderId);
  }
  return { uid, plan, expiresAt: outcome.expiresAt, duplicate: outcome.duplicate };
}

// Never trust the refund amount in a webhook body: re-read the refund from Razorpay and use ITS numbers.
async function verifyRefund({ refundId, paymentId }) {
  const rzp = razorpayClient();
  let fetched;
  try {
    fetched = await rzp.refunds.fetch(refundId);
  } catch (e) {
    const code = e && (e.statusCode || (e.error && e.error.statusCode));
    if (code === 400 || code === 404) throw new PaymentError(400, "Refund not found at Razorpay.", "FRAUD");
    throw new PaymentError(502, "Could not reach Razorpay to verify the refund.", "UPSTREAM");
  }
  return validateRefund({ refundId, paymentId }, fetched);
}

// refund.processed webhook. Full refund: take the refunded plan's days back off the expiry
// (revoking Pro if nothing is left). Partial refund: leave Pro alone and flag for review.
async function handleRefundProcessed({ refundId, paymentId, refundPaise }) {
  const payRef = db.collection("payments").doc(paymentId);
  const result = await db.runTransaction(async (tx) => {
    const paySnap = await tx.get(payRef);
    if (!paySnap.exists) return { status: "unknown-payment" }; // e.g. auto-refund of an uncaptured payment
    const pay = paySnap.data();
    const proRef = db.collection("proUsers").doc(pay.uid);
    const proSnap = await tx.get(proRef);

    const { refunds, totalPaise } = addRefund(pay.refunds, refundId, refundPaise);
    const paidPaise = pay.amountPaise || Math.round((pay.amount || 0) * 100);
    const full = paidPaise > 0 && totalPaise >= paidPaise;
    const alreadyRevoked = pay.refundRevoked === true;

    tx.set(payRef, { refunds, refundedPaise: totalPaise, refundStatus: full ? "full" : "partial", refundedAt: Date.now() }, { merge: true });

    if (!full) return { status: "partial", uid: pay.uid, totalPaise, paidPaise };
    if (alreadyRevoked || !proSnap.exists) return { status: "full-noop", uid: pay.uid };

    const prev = proSnap.data();
    const newExpiry = (prev.expiresAt || 0) - (PLAN_DURATION_MS[pay.plan] || 0);
    const update = { expiresAt: newExpiry, updatedAt: Date.now(), lastRefundPaymentId: paymentId };
    if (newExpiry <= Date.now()) update.isPro = false;
    tx.set(proRef, update, { merge: true });
    tx.set(payRef, { refundRevoked: true }, { merge: true });
    return { status: "full-revoked", uid: pay.uid, newExpiry, stillPro: newExpiry > Date.now() };
  });

  if (result.status === "partial")
    await logEvent("paymentFailures", { stage: "refund-review", uid: result.uid, paymentId, refundId, error: `Partial refund ${result.totalPaise}/${result.paidPaise} paise. Pro unchanged; review manually.` });
  else if (result.status === "full-revoked")
    await logEvent("paymentFailures", { stage: "refund-revoked", uid: result.uid, paymentId, refundId, error: result.stillPro ? "Full refund: refunded days removed, Pro still active from earlier payments." : "Full refund: Pro revoked." });
  else if (result.status === "unknown-payment")
    await logEvent("paymentFailures", { stage: "refund-unknown", paymentId, refundId, error: "Refund for a payment we never activated (likely an auto-refund). No action." });
  return result;
}

function rzpErrMsg(e) {
  if (e && e.error) {
    const inner = e.error;
    return inner.description || inner.reason || inner.field || JSON.stringify(inner);
  }
  return e.message || String(e);
}

module.exports = {
  db,
  PLAN_PRICE,
  PLAN_DURATION_MS,
  getUserMeta,
  validateCoupon,
  computeFinalAmount,
  consumeCoupon,
  redeemCoupon,
  activateProInDB,
  processPayment,
  handleRefundProcessed,
  verifyRefund,
  PaymentError,
  rzpErrMsg,
};
