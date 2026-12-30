// api/activate-trial.js — ported from exports.activateTrial
const { handleCORS } = require("./_lib/cors");
const { verifyToken } = require("./_lib/auth");
const { db, redeemCoupon, validateCoupon, getUserMeta } = require("./_lib/billing");

const TRIAL_MS = 7 * 24 * 60 * 60 * 1000;

module.exports = async (req, res) => {
  if (handleCORS(req, res)) return;
  if (req.method !== "POST") {
    res.status(405).json({ error: { message: "Method not allowed" } });
    return;
  }

  const decoded = await verifyToken(req, res);
  if (!decoded) return;

  const body = req.body && req.body.data ? req.body.data : req.body || {};
  const { couponCode, plan, validateOnly } = body;
  const isCouponGrant = !!couponCode;

  // MODE: validateOnly — dry-run coupon check, no writes
  if (validateOnly === true) {
    if (!couponCode) {
      res.status(400).json({ result: { success: false, message: "No coupon code provided." } });
      return;
    }
    try {
      const proSnap = await db.collection("proUsers").doc(decoded.uid).get();
      if (proSnap.exists) {
        const d = proSnap.data();
        if (d.isPro === true && d.expiresAt > Date.now()) {
          res.status(200).json({
            result: { success: false, alreadyPro: true, message: "You already have an active Pro subscription." },
          });
          return;
        }
      }
    } catch (_) {
      /* non-fatal */
    }

    try {
      const couponResult = await validateCoupon(couponCode, plan || "monthly", decoded.uid);
      res.status(200).json({
        result: {
          success: true,
          validateOnly: true,
          discount: couponResult.discountValue,
          discountType: couponResult.discountType,
          isFree: couponResult.isFree,
          couponId: couponResult.couponId,
          plan: plan || "monthly",
        },
      });
    } catch (e) {
      res.status(200).json({ result: { success: false, message: e.message } });
    }
    return;
  }

  // MODE: real activation
  try {
    const { displayName, email } = await getUserMeta(decoded.uid, decoded.email);

    // ── Coupon path: 100%-off coupons only. Atomic redeem + grant (see redeemCoupon). ──
    if (isCouponGrant) {
      const grantedPlan = ["monthly", "annual"].includes(plan) ? plan : "monthly";
      let couponResult;
      try {
        couponResult = await validateCoupon(couponCode, grantedPlan, decoded.uid);
      } catch (e) {
        res.status(400).json({ error: { message: e.message } });
        return;
      }
      if (!couponResult.isFree) {
        res.status(400).json({ error: { message: "This coupon is not 100% off. Payment required." } });
        return;
      }
      const snap = await db.collection("proUsers").doc(decoded.uid).get();
      const cur = snap.exists ? snap.data() : {};
      if (cur.isPro === true && cur.expiresAt > Date.now()) {
        res.status(200).json({ result: { success: false, message: "You already have an active Pro subscription." } });
        return;
      }
      try {
        const { expiresAt } = await redeemCoupon({
          couponRef: couponResult.couponRef, uid: decoded.uid, plan: grantedPlan, strict: true,
          grant: { plan: grantedPlan, couponCode, displayName, email },
        });
        res.status(200).json({ result: { success: true, isPro: true, plan: grantedPlan, planType: grantedPlan, expiresAt } });
      } catch (e) {
        res.status(400).json({ error: { message: e.message } });
      }
      return;
    }

    // ── Free-trial path: one per account, checked and written in a single transaction. ──
    const ref = db.collection("proUsers").doc(decoded.uid);
    const outcome = await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      const data = snap.exists ? snap.data() : {};
      const now = Date.now();
      if (data.isPro === true && data.expiresAt > now) return { blocked: "You already have an active Pro subscription." };
      if (data.trialUsed === true) return { blocked: "Free trial already used on this account." };
      const expiresAt = now + TRIAL_MS;
      tx.set(
        ref,
        {
          isPro: true, plan: "trial", planType: "trial", trialUsed: true, couponCode: null,
          displayName, email, amountPaid: 0, orderId: null, paymentId: null,
          activatedAt: now, expiresAt, updatedAt: now,
        },
        { merge: true }
      );
      return { expiresAt };
    });
    if (outcome.blocked) {
      res.status(200).json({ result: { success: false, message: outcome.blocked } });
      return;
    }
    res.status(200).json({ result: { success: true, isPro: true, plan: "trial", planType: "trial", expiresAt: outcome.expiresAt } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: { message: "Request failed. Please try again." } });
  }
};
