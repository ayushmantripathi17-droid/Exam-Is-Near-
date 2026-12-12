// api/_lib/paymentRules.js
// Pure payment rules. No Firebase / Razorpay imports, so they can be unit tested with
// `node --test` without credentials. billing.js wires these into Firestore.

"use strict";

const PLAN_PRICE = { monthly: 14900, annual: 99900 }; // paise
const PLAN_DURATION_MS = {
  monthly: 32 * 24 * 60 * 60 * 1000,
  annual: 366 * 24 * 60 * 60 * 1000,
};
const APP_TAG = "exam-is-near"; // set in create-order.js notes.app

class PaymentError extends Error {
  // kind: "PENDING" (payment not captured yet), "FRAUD" (log it), "UPSTREAM" (Razorpay down, retryable), "INVALID"
  constructor(status, message, kind = "INVALID") {
    super(message);
    this.name = "PaymentError";
    this.status = status;
    this.kind = kind;
  }
}

// If Pro is still active, extend from the current expiry so an early renewal never loses days.
function computeNewExpiry(prev, plan, now = Date.now()) {
  const duration = PLAN_DURATION_MS[plan];
  if (!duration) throw new PaymentError(400, `Unknown plan '${plan}'.`);
  const stillActive = prev && prev.isPro === true && typeof prev.expiresAt === "number" && prev.expiresAt > now;
  return (stillActive ? prev.expiresAt : now) + duration;
}

// Cross-check a Razorpay order + payment (both fetched server-side from Razorpay).
// Everything that decides WHO gets WHAT comes from the order we created, never from the browser.
function validatePaymentAgainstOrder({ order, payment, orderId, paymentId, expectedUid = null }) {
  if (!order || order.id !== orderId) throw new PaymentError(400, "Order not found.");
  if (!payment || payment.id !== paymentId) throw new PaymentError(400, "Payment not found.");

  const notes = order.notes && typeof order.notes === "object" && !Array.isArray(order.notes) ? order.notes : {};
  if (notes.app !== APP_TAG) throw new PaymentError(400, "This order was not created by Exam Is Near.", "FRAUD");

  const plan = notes.plan;
  if (!Object.prototype.hasOwnProperty.call(PLAN_PRICE, plan)) throw new PaymentError(400, "Order has an invalid plan.", "FRAUD");

  const uid = typeof notes.uid === "string" ? notes.uid : "";
  if (!uid) throw new PaymentError(400, "Order has no owner.", "FRAUD");
  if (expectedUid && uid !== expectedUid) throw new PaymentError(403, "This payment belongs to a different account.", "FRAUD");

  const couponCode = notes.couponCode ? String(notes.couponCode) : null;
  const price = PLAN_PRICE[plan];
  if (order.currency !== "INR") throw new PaymentError(400, "Unexpected currency.", "FRAUD");
  if (!Number.isInteger(order.amount) || order.amount <= 0 || order.amount > price)
    throw new PaymentError(400, "Order amount is not valid for this plan.", "FRAUD");
  if (!couponCode && order.amount !== price) throw new PaymentError(400, "Order amount does not match the plan price.", "FRAUD");

  if (payment.order_id !== orderId) throw new PaymentError(400, "Payment does not belong to this order.", "FRAUD");
  if (payment.currency !== "INR" || payment.amount !== order.amount)
    throw new PaymentError(400, "Paid amount does not match the order.", "FRAUD");

  if (payment.status === "authorized") throw new PaymentError(202, "Payment is still being confirmed.", "PENDING");
  if (payment.status !== "captured") throw new PaymentError(402, `Payment is not completed (status: ${payment.status}).`);

  return { uid, plan, couponCode, amountPaise: order.amount };
}

// Total refunded after adding one refund. `refunds` is a map { refundId: paise }; re-adding the
// same refundId changes nothing, so a retried webhook cannot double count.
function addRefund(refunds, refundId, paise) {
  const next = { ...(refunds || {}) };
  next[refundId] = paise;
  const total = Object.values(next).reduce((a, b) => a + (Number(b) || 0), 0);
  return { refunds: next, totalPaise: total };
}

// A refund event arrives in a webhook body. Before acting on it, compare it with the refund fetched
// from Razorpay itself: same refund, same payment, already processed. Returns the trusted amount.
function validateRefund(claimed, fetched) {
  if (!fetched || fetched.id !== claimed.refundId) throw new PaymentError(400, "Refund not found at Razorpay.", "FRAUD");
  if (fetched.payment_id !== claimed.paymentId) throw new PaymentError(400, "Refund does not belong to this payment.", "FRAUD");
  if (fetched.status !== "processed") throw new PaymentError(409, `Refund is not processed (status: ${fetched.status}).`, "PENDING");
  if (!Number.isInteger(fetched.amount) || fetched.amount <= 0) throw new PaymentError(400, "Refund amount is not valid.", "FRAUD");
  return { refundPaise: fetched.amount };
}

module.exports = { PLAN_PRICE, PLAN_DURATION_MS, APP_TAG, PaymentError, computeNewExpiry, validatePaymentAgainstOrder, addRefund, validateRefund };
