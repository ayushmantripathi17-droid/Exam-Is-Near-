"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { PLAN_PRICE, PLAN_DURATION_MS, PaymentError, computeNewExpiry, validatePaymentAgainstOrder, addRefund } = require("../api/_lib/paymentRules");

const DAY = 24 * 60 * 60 * 1000;
const mk = (over = {}) => ({
  orderId: "order_A1",
  paymentId: "pay_A1",
  expectedUid: "u1",
  order: { id: "order_A1", amount: 14900, currency: "INR", notes: { app: "exam-is-near", uid: "u1", plan: "monthly", couponCode: "" } },
  payment: { id: "pay_A1", order_id: "order_A1", amount: 14900, currency: "INR", status: "captured" },
  ...over,
});
const fails = (args, status, kind) =>
  assert.throws(() => validatePaymentAgainstOrder(args), (e) => e instanceof PaymentError && e.status === status && (!kind || e.kind === kind));

test("valid monthly payment passes and plan/uid come from the order", () => {
  assert.deepEqual(validatePaymentAgainstOrder(mk()), { uid: "u1", plan: "monthly", couponCode: null, amountPaise: 14900 });
});

test("plan spoofing: monthly order cannot become annual (browser plan is never an input)", () => {
  const r = validatePaymentAgainstOrder(mk());
  assert.equal(r.plan, "monthly");
});

test("someone else's order is rejected", () => fails(mk({ expectedUid: "attacker" }), 403, "FRAUD"));
test("order not created by this app is rejected", () => {
  const a = mk(); a.order.notes.app = "other"; fails(a, 400, "FRAUD");
});
test("unknown plan in order notes is rejected (incl. prototype keys)", () => {
  for (const plan of ["lifetime", "constructor", "__proto__", undefined]) {
    const a = mk(); a.order.notes.plan = plan; fails(a, 400, "FRAUD");
  }
});
test("underpaid order without a coupon is rejected", () => {
  const a = mk(); a.order.amount = 100; a.payment.amount = 100; fails(a, 400, "FRAUD");
});
test("coupon order may be cheaper than list price, never dearer", () => {
  const ok = mk(); ok.order.notes.couponCode = "SAVE"; ok.order.amount = 7450; ok.payment.amount = 7450;
  assert.equal(validatePaymentAgainstOrder(ok).couponCode, "SAVE");
  const bad = mk(); bad.order.notes.couponCode = "SAVE"; bad.order.amount = 20000; bad.payment.amount = 20000; fails(bad, 400, "FRAUD");
});
test("payment for a different order / amount / currency is rejected", () => {
  const a = mk(); a.payment.order_id = "order_B"; fails(a, 400, "FRAUD");
  const b = mk(); b.payment.amount = 100; fails(b, 400, "FRAUD");
  const c = mk(); c.payment.currency = "USD"; fails(c, 400, "FRAUD");
});
test("authorized is PENDING (202), failed/created is rejected", () => {
  const a = mk(); a.payment.status = "authorized"; fails(a, 202, "PENDING");
  const b = mk(); b.payment.status = "failed"; fails(b, 402);
  const c = mk(); c.payment.status = "created"; fails(c, 402);
});
test("webhook path (no expectedUid) takes uid from the order", () => {
  assert.equal(validatePaymentAgainstOrder(mk({ expectedUid: null })).uid, "u1");
});

test("renewal while active extends from current expiry (no lost days)", () => {
  const now = 1_000_000_000_000;
  const prev = { isPro: true, expiresAt: now + 10 * DAY };
  assert.equal(computeNewExpiry(prev, "monthly", now), now + 10 * DAY + PLAN_DURATION_MS.monthly);
});
test("expired / new users start from now", () => {
  const now = 1_000_000_000_000;
  assert.equal(computeNewExpiry({ isPro: true, expiresAt: now - DAY }, "annual", now), now + PLAN_DURATION_MS.annual);
  assert.equal(computeNewExpiry(null, "monthly", now), now + PLAN_DURATION_MS.monthly);
  assert.throws(() => computeNewExpiry(null, "lifetime", now), PaymentError);
});

test("refund accounting is idempotent per refund id and detects a full refund", () => {
  let s = addRefund({}, "rfnd_1", 5000);
  assert.equal(s.totalPaise, 5000);
  s = addRefund(s.refunds, "rfnd_1", 5000);
  assert.equal(s.totalPaise, 5000);
  s = addRefund(s.refunds, "rfnd_2", PLAN_PRICE.monthly - 5000);
  assert.equal(s.totalPaise, PLAN_PRICE.monthly);
});

const { validateRefund } = require("../api/_lib/paymentRules");
const refundOk = { id: "rfnd_1", payment_id: "pay_1", status: "processed", amount: 14900 };

test("a refund confirmed by Razorpay is accepted and its amount comes from Razorpay", () => {
  assert.deepEqual(validateRefund({ refundId: "rfnd_1", paymentId: "pay_1" }, refundOk), { refundPaise: 14900 });
});

test("a forged refund event is rejected: wrong refund, wrong payment, not processed, bad amount", () => {
  const claim = { refundId: "rfnd_1", paymentId: "pay_1" };
  const bad = (fetched, status, kind) =>
    assert.throws(() => validateRefund(claim, fetched), (e) => e instanceof PaymentError && e.status === status && (!kind || e.kind === kind));
  bad(null, 400, "FRAUD");
  bad({ ...refundOk, id: "rfnd_other" }, 400, "FRAUD");
  bad({ ...refundOk, payment_id: "pay_other" }, 400, "FRAUD");
  bad({ ...refundOk, status: "pending" }, 409, "PENDING");
  bad({ ...refundOk, amount: 0 }, 400, "FRAUD");
  bad({ ...refundOk, amount: 1.5 }, 400, "FRAUD");
});
