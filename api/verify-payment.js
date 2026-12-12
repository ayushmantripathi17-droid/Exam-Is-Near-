// api/verify-payment.js
// Env vars: RZP_KEY_ID, RZP_KEY_SECRET, FIREBASE_SERVICE_ACCOUNT, ALLOWED_ORIGINS
//
// Hardened: who the payment is for, which plan and how much all come from the Razorpay
// ORDER created by create-order.js. The browser's `plan` and `couponCode` are ignored (a plan
// mismatch is only logged as a fraud signal). A payment id can only ever activate Pro once.

const { handleCORS } = require("./_lib/cors");
const { verifyToken } = require("./_lib/auth");
const { logEvent } = require("./_lib/paylog");
const { processPayment, PaymentError } = require("./_lib/billing");
const crypto = require("crypto");

const ORDER_RE = /^order_[A-Za-z0-9]{6,40}$/;
const PAYMENT_RE = /^pay_[A-Za-z0-9]{6,40}$/;

function signatureOk(orderId, paymentId, signature) {
  const expected = crypto.createHmac("sha256", process.env.RZP_KEY_SECRET || "").update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = async (req, res) => {
  if (handleCORS(req, res)) return;
  if (req.method !== "POST") {
    res.status(405).json({ error: { message: "Method not allowed" } });
    return;
  }

  const decoded = await verifyToken(req, res);
  if (!decoded) return;

  const body = req.body && req.body.data ? req.body.data : req.body || {};
  const { orderId, paymentId, signature, plan: clientPlan } = body;

  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string" || !ORDER_RE.test(orderId) || !PAYMENT_RE.test(paymentId)) {
    res.status(400).json({ error: { message: "Missing or invalid fields: orderId, paymentId, signature" } });
    return;
  }

  const ip = req.headers["x-forwarded-for"] || "";
  if (!signatureOk(orderId, paymentId, signature)) {
    await logEvent("fraudAttempts", { reason: "bad payment signature", uid: decoded.uid, orderId, paymentId, ip });
    res.status(400).json({ error: { message: "Payment signature verification failed." } });
    return;
  }

  try {
    const r = await processPayment({ orderId, paymentId, expectedUid: decoded.uid, source: "verify", waitForCapture: true });
    if (clientPlan && clientPlan !== r.plan) {
      await logEvent("fraudAttempts", { reason: "client plan differs from order plan (ignored)", uid: decoded.uid, orderId, paymentId, clientPlan, orderPlan: r.plan, ip });
    }
    res.status(200).json({ result: { success: true, isPro: true, plan: r.plan, expiresAt: r.expiresAt, alreadyProcessed: r.duplicate } });
  } catch (e) {
    if (e instanceof PaymentError) {
      if (e.kind === "FRAUD") await logEvent("fraudAttempts", { reason: e.message, uid: decoded.uid, orderId, paymentId, ip });
      else await logEvent("paymentFailures", { stage: "verify", uid: decoded.uid, orderId, paymentId, error: e.message });
      // 202 = captured soon; the webhook will still activate Pro, the app should poll check-pro-status.
      res.status(e.status).json({ error: { message: e.message }, result: e.kind === "PENDING" ? { success: false, pending: true } : undefined });
      return;
    }
    await logEvent("paymentFailures", { stage: "activation", uid: decoded.uid, orderId, paymentId, error: e.message });
    res.status(500).json({ error: { message: "Could not activate Pro. Your payment is safe; contact support with your payment ID." } });
  }
};
