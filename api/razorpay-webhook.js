// api/razorpay-webhook.js — rewritten.
// Fixes: (1) the old file assigned module.exports.config and then replaced module.exports,
// so bodyParser:false was lost and the raw body could never be read; (2) no idempotency;
// (3) nothing was logged. Env: RAZORPAY_WEBHOOK_SECRET, FIREBASE_SERVICE_ACCOUNT.
// Dashboard events to enable: payment.captured, payment.failed, refund.processed.
const crypto = require("crypto");
const { processPayment, handleRefundProcessed, verifyRefund, PaymentError, db } = require("./_lib/billing");
const { logEvent } = require("./_lib/paylog");

function getRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (c) => (data += c));
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

const handler = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  // Fail closed. HMAC with an EMPTY key is a valid computation, so without this check anyone could
  // sign a forged event, and genuine Razorpay events (signed with the real secret) would all be rejected.
  if (!process.env.RAZORPAY_WEBHOOK_SECRET) {
    console.error("[webhook] RAZORPAY_WEBHOOK_SECRET is not set; refusing all webhook calls");
    return res.status(500).json({ error: "Webhook not configured" });
  }

  const raw = await getRawBody(req);
  const sig = String(req.headers["x-razorpay-signature"] || "");
  const expected = crypto.createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET).update(raw).digest("hex");
  const ok = sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok) {
    await logEvent("fraudAttempts", { reason: "bad webhook signature", ip: req.headers["x-forwarded-for"] || "" });
    return res.status(400).json({ error: "Invalid webhook signature" });
  }

  const event = JSON.parse(raw);
  const pay = event.payload?.payment?.entity || {};
  const eventId = req.headers["x-razorpay-event-id"] || `${event.event}_${pay.id || Date.now()}`;
  const evRef = db.collection("webhookEvents").doc(eventId);

  try {
    await evRef.create({ event: event.event, paymentId: pay.id || null, orderId: pay.order_id || null, amount: (pay.amount || 0) / 100, at: Date.now() });
  } catch (e) {
    if (e.code === 6) return res.status(200).json({ received: true, duplicate: true }); // already handled
    console.warn("[webhook] event log failed:", e.message);
  }

  try {
    if (event.event === "payment.failed") {
      await logEvent("paymentFailures", {
        stage: "razorpay", uid: pay.notes?.uid || null, orderId: pay.order_id, paymentId: pay.id,
        error: pay.error_description || pay.error_reason || "payment failed",
      });
    } else if (event.event === "payment.captured" && pay.id && pay.order_id) {
      // uid/plan come from the Razorpay order (fetched inside processPayment), not from webhook notes.
      try {
        await processPayment({ orderId: pay.order_id, paymentId: pay.id, source: "webhook" });
      } catch (e) {
        // Not ours / invalid: log and acknowledge so Razorpay stops retrying. Upstream errors rethrow below.
        if (e instanceof PaymentError && e.kind !== "UPSTREAM") {
          await logEvent("paymentFailures", { stage: "webhook-rejected", orderId: pay.order_id, paymentId: pay.id, error: e.message });
        } else throw e;
      }
    } else if (event.event === "refund.processed") {
      const refund = event.payload?.refund?.entity || {};
      if (refund.id && refund.payment_id) {
        try {
          // The amount comes from Razorpay's own record of the refund, not from this request body.
          const { refundPaise } = await verifyRefund({ refundId: refund.id, paymentId: refund.payment_id });
          await handleRefundProcessed({ refundId: refund.id, paymentId: refund.payment_id, refundPaise });
        } catch (e) {
          if (e instanceof PaymentError && e.kind !== "UPSTREAM") {
            await logEvent("fraudAttempts", { reason: "refund event not confirmed by Razorpay: " + e.message, paymentId: refund.payment_id, refundId: refund.id });
          } else throw e;
        }
      }
    }
  } catch (e) {
    console.error("[webhook] processing failed:", e.message);
    await evRef.delete().catch(() => {}); // let Razorpay retry
    return res.status(500).json({ error: "processing failed" });
  }
  res.status(200).json({ received: true });
};

module.exports = handler;
module.exports.config = { api: { bodyParser: false } }; // must come AFTER the export above
