// public/src/shared/account-center.js — one modal for: send feedback / report a question,
// download my data, delete my account. Opened from the nav ("Feedback & Data") or with
// openQuestionReport(questionId, subjectId) from a quiz screen.
// Self-contained (own styles, no per-course copies); all server work is in cloud-extras.js.
import { AppStateShared } from "../core/app-state.js";
import { CourseSelectorShared } from "../core/course-selector.js";
import { showToast } from "../utils/helpers.js";
import { submitNote, exportMyData, deleteMyAccount } from "./cloud-extras.js";
import { pushConfigured, pushSupported, pushEnabled, enableStudyReminders, disableStudyReminders } from "./push.js";

const ID = "ein-account-center";
const css = `
#${ID}{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.72);display:flex;align-items:flex-end;justify-content:center}
#${ID} .ac-box{width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#0d0d12;color:#ede8e0;border:1px solid #1e1e2e;border-radius:18px 18px 0 0;padding:18px 18px 28px;font-family:inherit}
@media(min-width:600px){#${ID}{align-items:center}#${ID} .ac-box{border-radius:18px}}
#${ID} h2{margin:0 0 4px;font-size:18px} #${ID} h3{margin:18px 0 6px;font-size:14px;color:#FFE66D}
#${ID} p{margin:0 0 10px;font-size:13px;color:#9a958c;line-height:1.5}
#${ID} select,#${ID} textarea,#${ID} input{width:100%;box-sizing:border-box;background:#14141d;color:#ede8e0;border:1px solid #2a2a3a;border-radius:10px;padding:10px;font:inherit;font-size:14px;margin-bottom:8px}
#${ID} textarea{min-height:90px;resize:vertical}
#${ID} button{font:inherit;font-weight:700;border:0;border-radius:10px;padding:11px 16px;cursor:pointer}
#${ID} .ac-primary{background:#FFE66D;color:#111} #${ID} .ac-ghost{background:#1e1e2e;color:#ede8e0}
#${ID} .ac-danger{background:#ef4444;color:#fff} #${ID} .ac-row{display:flex;gap:8px;flex-wrap:wrap}
#${ID} details{border:1px solid #2a2a3a;border-radius:10px;padding:10px;margin-top:6px}
#${ID} summary{cursor:pointer;font-weight:700;color:#ef4444}
#${ID} button[disabled]{opacity:.5;cursor:not-allowed}
`;

function ensureStyle() {
  if (document.getElementById(ID + "-css")) return;
  const s = document.createElement("style");
  s.id = ID + "-css";
  s.textContent = css;
  document.head.appendChild(s);
}

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function closeAccountCenter() {
  const el = document.getElementById(ID);
  if (el) el.remove();
  document.removeEventListener("keydown", onKey);
}
function onKey(e) {
  if (e.key === "Escape") closeAccountCenter();
}

// opts: { kind: "feedback" | "question", questionId, subjectId }
export function openAccountCenter(opts = {}) {
  ensureStyle();
  closeAccountCenter();
  const user = AppStateShared.currentUser;
  const course = (CourseSelectorShared && CourseSelectorShared.activeCourse) || "";
  const isQuestion = opts.kind === "question";
  const wrap = document.createElement("div");
  wrap.id = ID;
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  wrap.setAttribute("aria-labelledby", ID + "-title");
  wrap.innerHTML = `
    <div class="ac-box">
      <div class="ac-row" style="justify-content:space-between;align-items:center">
        <h2 id="${ID}-title">${isQuestion ? "Report a question" : "Feedback &amp; your data"}</h2>
        <button class="ac-ghost" data-act="close" aria-label="Close">✕</button>
      </div>
      <h3>${isQuestion ? "What is wrong with this question?" : "Tell us what to improve"}</h3>
      <p>${isQuestion ? "Wrong answer, typo or unclear wording. We review every report." : "Found a bug, have an idea, or spotted a mistake in the content? We read everything."}</p>
      ${isQuestion ? "" : `<select id="${ID}-cat" aria-label="Type of feedback">
        <option value="idea">💡 Idea</option><option value="bug">🐞 Bug</option>
        <option value="content">📚 Content mistake</option><option value="other">💬 Other</option></select>`}
      ${isQuestion && opts.context ? `<div style="background:#14141d;border:1px solid #2a2a3a;border-radius:10px;padding:10px;margin-bottom:8px;font-size:12px;color:#9a958c;white-space:pre-wrap;max-height:140px;overflow:auto">${esc(opts.context)}</div>` : ""}
      <textarea id="${ID}-msg" maxlength="800" placeholder="Write here…" aria-label="Your message"></textarea>
      <div class="ac-row"><button class="ac-primary" data-act="send">Send</button></div>
      ${isQuestion || !pushConfigured() ? "" : `
      <h3>Daily study reminder</h3>
      <p>Get one notification every evening, even when the app is closed.</p>
      <div class="ac-row"><button class="ac-ghost" data-act="push" id="${ID}-push">…</button></div>`}
      ${isQuestion ? "" : `
      <h3>Your data</h3>
      <p>Download everything we store about you (profile, study data, files, payments) as a JSON file.</p>
      <div class="ac-row"><button class="ac-ghost" data-act="export">⬇️ Download my data</button></div>
      <h3>Delete account</h3>
      <details><summary>Delete my account and data</summary>
        <p style="margin-top:8px">This permanently deletes your sign-in, study data, saved file links, mock test history and feedback. Payment records are kept because tax law requires it. This cannot be undone.</p>
        <p>Type your email <b>${esc(user && user.email ? user.email : "")}</b> to confirm. Google will ask you to sign in again.</p>
        <input id="${ID}-email" type="email" autocomplete="off" placeholder="your email" aria-label="Confirm your email"/>
        <div class="ac-row"><button class="ac-danger" data-act="delete" disabled>Delete everything</button></div>
      </details>`}
    </div>`;
  document.body.appendChild(wrap);
  document.addEventListener("keydown", onKey);
  const $ = (sel) => wrap.querySelector(sel);
  setTimeout(() => $("#" + ID + "-msg") && $("#" + ID + "-msg").focus(), 50);
  const pushBtn = $("#" + ID + "-push");
  if (pushBtn) {
    const paint = () => (pushBtn.textContent = pushEnabled() ? "🔕 Turn off reminders" : "🔔 Turn on reminders");
    paint();
    pushSupported().then((ok) => {
      if (!ok) pushBtn.closest(".ac-row").previousElementSibling.textContent = "This browser can't receive reminders.", (pushBtn.hidden = true);
    });
    pushBtn.addEventListener("click", async () => {
      pushBtn.disabled = true;
      try {
        if (pushEnabled()) await disableStudyReminders();
        else await enableStudyReminders();
        showToast(pushEnabled() ? "🔔 Daily reminder is on." : "Reminder turned off.", "success");
      } catch (err) {
        showToast("⚠️ " + (err.message || "Couldn't change reminders."), "alarm");
      }
      paint();
      pushBtn.disabled = false;
    });
  }

  wrap.addEventListener("click", async (e) => {
    if (e.target === wrap) return closeAccountCenter();
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const act = btn.dataset.act;
    if (act === "close") return closeAccountCenter();

    if (act === "send") {
      btn.disabled = true;
      const r = await submitNote(isQuestion ? "question" : "feedback", {
        message: (isQuestion && opts.context ? opts.context.slice(0, 1100) + "\n---\n" : "") + $("#" + ID + "-msg").value,
        category: $("#" + ID + "-cat") ? $("#" + ID + "-cat").value : "question",
        course,
        questionId: opts.questionId,
        subjectId: opts.subjectId,
      });
      btn.disabled = false;
      if (r.ok) {
        showToast("🙏 Thanks! We got it.", "success");
        closeAccountCenter();
      } else showToast("⚠️ " + r.error, "alarm");
    }

    if (act === "export") {
      btn.disabled = true;
      try {
        await exportMyData();
        showToast("✅ Your data file is downloading.", "success");
      } catch (err) {
        showToast("⚠️ " + (err.message || "Couldn't export right now."), "alarm");
      }
      btn.disabled = false;
    }

    if (act === "delete") {
      btn.disabled = true;
      try {
        await deleteMyAccount($("#" + ID + "-email").value.trim());
        alert("Your account and data have been deleted.");
        location.href = "/app";
      } catch (err) {
        const msg = err && err.code === "REAUTH_REQUIRED" ? "Please try again and sign in when Google asks." : err.message || "Couldn't delete right now.";
        showToast("⚠️ " + msg, "alarm");
        btn.disabled = false;
      }
    }
  });

  // The delete button only enables once the typed email matches the account.
  const emailInput = $("#" + ID + "-email");
  if (emailInput) {
    emailInput.addEventListener("input", () => {
      const ok = user && user.email && emailInput.value.trim().toLowerCase() === user.email.toLowerCase();
      wrap.querySelector('[data-act="delete"]').disabled = !ok;
    });
  }
}

export const openQuestionReport = (questionId, subjectId, context) => openAccountCenter({ kind: "question", questionId, subjectId, context });

if (typeof window !== "undefined") Object.assign(window, { openAccountCenter, openQuestionReport, closeAccountCenter });
