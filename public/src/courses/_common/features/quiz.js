import { planSection } from "./planner.js";
import { questionId } from "../../../shared/question-id.mjs";
import { matchTopic } from "../../../shared/topic-match.mjs";
import { AppStateShared } from "../../../core/app-state.js";
import { CourseRuntime } from "../../../core/course-runtime.js";
import { render } from "../ui/render-core.js";
import { S, _firestoreUpdating, pushToFirebase } from "../../../core/firebase-sync.js";
import { esc, showToast } from "../../../utils/helpers.js";
import { isProUser, openProModal } from "./payments-pro.js";
import { AiAssistantSetupShared, FREE_QUIZ_LIMIT, _incDailyCounter, generateQuizFromAI } from "./ai-assistant-setup.js";
import { CourseSelectorShared, getSubjects } from "../../../core/course-selector.js";
import { spawnStars } from "./clock-alarms-timer.js";
import { MISTAKES, renderFocus, tutorPrompt } from "./focus.js";
import { _plainMath } from "./ai-assistant-setup.js";

// ══════════════════════════════════════════════════════════════
// Display helpers: clean leftover LaTeX and drop duplicated option letters ("A. A. text")
const _fx=s=>_plainMath(typeof s==='string'?s:String(s==null?'':s));
const _fxOpt=o=>_fx(o).replace(/^\s*[A-Da-d][.)]\s+/,'');
let quizState={questions:[],current:0,selected:null,score:0,done:false,generating:false,subSel:'',unitSel:'',countSel:'15',showHistory:false,doneFilter:'All',reviewFilter:'All',reviewId:null,openReviewId:null};
CourseRuntime._proStatusCache = false; // updated by isProUser calls, used in sync renders

// ── PRO: Quiz & Flashcard logs ──
CourseRuntime.quizLog = JSON.parse(localStorage.getItem('ein_quiz_log')||'[]');
CourseRuntime.flashLog = JSON.parse(localStorage.getItem('ein_flash_log')||'[]');
const QUIZ_LOG_MAX  = 100;
const FLASH_LOG_MAX = 100;

function toggleQuizReview(id){
  quizState.openReviewId = (quizState.openReviewId===id ? null : id);
  quizState.reviewFilter = 'All';
  render();
}

function saveQuizLog(){
  localStorage.setItem('ein_quiz_log', JSON.stringify(CourseRuntime.quizLog.slice(0, QUIZ_LOG_MAX)));
  localStorage.setItem('ein_quiz_owner', `${AppStateShared.syncUserId||''}|${CourseSelectorShared.activeCourse}`);
  if(!_firestoreUpdating){ clearTimeout(S._timer); S._timer = setTimeout(pushToFirebase, 1200); }
}
function clearQuizLog(){ if(!confirm('Clear all practice logs?')) return; CourseRuntime.quizLog=[]; localStorage.setItem('ein_quiz_cleared_at', Date.now()); saveQuizLog(); render(); }
function clearFlashLog(){ if(!confirm('Clear flashcard logs?')) return; CourseRuntime.flashLog=[]; saveFlashLog(); render(); }
function saveFlashLog(){
  localStorage.setItem('ein_flash_log', JSON.stringify(CourseRuntime.flashLog.slice(0, FLASH_LOG_MAX)));
  if(!_firestoreUpdating){ clearTimeout(S._timer); S._timer = setTimeout(pushToFirebase, 1200); }
}

// The practice questions are written by the AI on the fly, so a report carries the question text,
// its options and the answer the AI marked correct (there is no fixed question id to look up).
function reportQuizQuestion(){
  const q = quizState.questions[quizState.current];
  if(!q) return;
  const opts = (q.options || []).map((o, i) => String.fromCharCode(65 + i) + ") " + o).join(" | ");
  const ctx = "Question ID: " + questionId(q) + "\n" + String(q.q || "").slice(0, 600) + "\nOptions: " + opts.slice(0, 400) + "\nMarked correct: " + String.fromCharCode(65 + (q.answer || 0));
  if(typeof window.openQuestionReport === "function") window.openQuestionReport("quiz-" + (quizState.current + 1), quizState.subSel || "", ctx);
}

async function startQuiz(unitName, qCount){
  const sub=quizState.subSel||"";
  if(!sub){showToast("⚠️ Please select a subject first","alarm");return;}

  // ── PRO GATE: Free users limited to FREE_QUIZ_LIMIT quiz attempts per session ──
  const _proForQuiz = await isProUser();
  if(!_proForQuiz){
    if(AiAssistantSetupShared.freeQuizCount >= FREE_QUIZ_LIMIT){
      showToast("⭐ Free limit reached ("+FREE_QUIZ_LIMIT+" practice sessions). Upgrade to Pro for unlimited practice!","alarm");
      openProModal();
      return;
    }
    AiAssistantSetupShared.freeQuizCount = _incDailyCounter('ein_free_quiz_day');
  }

  // ── PRO GATE: 50-question practice sets are Pro only ──
  const _proForCount = await isProUser();
  const requestedQ = parseInt(qCount)||15;
  const numQ = _proForCount ? requestedQ : Math.min(requestedQ, 20);
  if(!_proForCount && requestedQ > 20){
    showToast("⭐ 50-question practice sets are Pro only. Generating 20 Qs instead — upgrade to Pro!","alarm");
    openProModal();
  }

  const subName=getSubjects().find(s=>s.id===sub)?.name||sub;
  const chapterCtx = (unitName ? unitName+" ("+subName+")" : subName) + (quizState.focusTopic ? " — focus especially on the sub-topic: "+quizState.focusTopic : "");
  quizState.focusTopic = "";
  quizState.generating=true;
  render();
  let own=[];
  try{
    const {doc,getDoc}=await import("firebase/firestore");
    const d=await getDoc(doc(AppStateShared.db,"app_config",`qb_${CourseSelectorShared.activeCourse}_${sub}`));
    own=(d.data()?.items||[]).filter(x=>!unitName||!x.unit||x.unit===unitName).sort(()=>Math.random()-0.5).slice(0,numQ);
  }catch(_){}
  // Topic names come from the syllabus, so the same topic is always counted together.
  const units=getSubjects().find(s=>s.id===sub)?.units||[];
  const topicNames=units.filter(u=>!unitName||u.name===unitName).flatMap(u=>u.topics||[]).filter(t=>typeof t==="string");
  const extra=own.length<numQ ? await generateQuizFromAI(chapterCtx, numQ-own.length, topicNames.length<=80 ? topicNames : []) : [];
  const questions=own.concat(extra||[]);
  questions.forEach(q=>{ q.topic=matchTopic(q.topic||q.q, topicNames)||q.topic; });
  if(!questions.length){quizState.generating=false;render();return;}
  quizState.questions=questions;
  quizState.reasons={};
  quizState.current=0;
  quizState.selected=null;
  quizState.score=0;
  quizState.done=false;
  quizState.showDoneReview=false;
  quizState.generating=false;
  quizState.userAnswers=[];
  try{ window.trackEvent && window.trackEvent("quiz_start",{questions:numQ}); }catch(_){}
  render();
  showToast("🧠 "+numQ+"-Q practice ready"+(unitName?" · "+unitName:"")+"! Good luck!","success");
}

function selectAnswer(idx){
  if(quizState.selected!==null) return;
  quizState.selected=idx;
  if(!quizState.questions[quizState.current]) return;
  if(idx===quizState.questions[quizState.current].answer) quizState.score++;
  // Track user answer for log review
  if(!quizState.userAnswers) quizState.userAnswers=[];
  quizState.userAnswers[quizState.current]=idx;
  render();
}

function nextQuestion(){
  if(quizState.current<quizState.questions.length-1){
    quizState.current++;
    quizState.selected=null;
    render();
  } else {
    quizState.done=true;
    render();
    if(quizState.score===quizState.questions.length) spawnStars();
    // ── PRO: Save quiz result to log ──
    // Attempts are saved for everyone so questions can be checked; history screens stay Pro.
    isProUser().then(()=>{
      const sub = quizState.subSel||"";
      const subName = getSubjects().find(s=>s.id===sub)?.name||sub;
      CourseRuntime.quizLog.unshift({
        id: Date.now(),
        subject: sub,
        subjectName: subName,
        chapter: quizState.unitSel||"All Chapters",
        score: quizState.score,
        total: quizState.questions.length,
        pct: Math.round(quizState.score/quizState.questions.length*100),
        date: new Date().toISOString(),
        questions: quizState.questions.map((q,i)=>({
          q: q.q,
          options: q.options,
          answer: q.answer,
          userAnswer: (quizState.userAnswers||[])[i]??null,
          correct: (quizState.userAnswers||[])[i]===q.answer,
          difficulty: q.difficulty||null,
          explanation: q.explanation||"",
          topic: q.topic||null,
          mistake: (quizState.userAnswers||[])[i]===q.answer ? null : _reason(q,(quizState.userAnswers||[])[i])
        }))
      });
      saveQuizLog();
      render(); // refresh so the Focus Areas card includes this attempt
    });
  }
}

const _quizReset = (questions) => Object.assign(quizState, { questions, current: 0, selected: null, score: 0, done: false, userAnswers: [], reasons: {}, doneFilter: 'All' });
window.quizQuit = () => {
  if (!quizState.done && quizState.selected !== null && !confirm('Leave this test? Your answers will not be saved.')) return;
  _quizReset([]); render();
};
// Replays the missed questions: nothing new is generated, so it costs no free attempt.
window.quizRetryWrong = () => {
  const wrong = quizState.questions.filter((q, i) => quizState.userAnswers[i] !== q.answer);
  if (wrong.length) { _quizReset(wrong); render(); }
};
window.quizPick = (key, value) => { quizState[key] = value; if (key === 'subSel') quizState.unitSel = ''; if (key === 'tab') quizState.focusKey = ''; render(); if (key === 'focusKey') window.scrollTo(0, 0); };

// The student's own answer wins over the AI's suggestion.
function _reason(q, picked) {
  const r = quizState.reasons?.[q.q] || q.why?.[picked];
  return MISTAKES[r] ? r : null;
}
window.quizReason = (key) => { const q = quizState.questions[quizState.current]; quizState.reasons = { ...quizState.reasons, [q.q]: key }; render(); };
window.quizPractise = (sid, chapter, topic) => {
  Object.assign(quizState, { tab: '', subSel: sid, unitSel: chapter && chapter !== 'All Chapters' ? chapter : '', focusTopic: topic });
  startQuiz(quizState.unitSel || null, 10);
};
// Missed questions from earlier tests can be labelled too.
window.focusTag = (testId, index, key) => {
  const q = CourseRuntime.quizLog.find((e) => e.id === testId)?.questions?.[index];
  if (q) { q.mistake = key; saveQuizLog(); render(); }
};
window.focusAsk = (key) => {
  const text = tutorPrompt(CourseRuntime.quizLog || [], key);
  if (!text) return;
  window.switchView('ai');
  setTimeout(() => { const box = document.getElementById('ai-input'); if (box) { box.value = text; window.sendAIMessage(); } }, 400);
};
const _letter = (i) => String.fromCharCode(65 + i);
const _tone = (p) => (p >= 70 ? '#12a150' : p >= 50 ? 'var(--gold)' : '#e5484d');
const _tabs = (key) => `<div class="pq-seg">${['All', 'Wrong'].map((f) => `<button class="${(quizState[key] || 'All') === f ? 'on' : ''}" onclick="quizPick('${key}','${f}')">${f}</button>`).join('')}</div>`;

function _review(q, i, answer) {
  const right = answer === q.answer;
  return `<section class="pq-card pq-rv" style="--c:${right ? '#12a150' : '#e5484d'}">
    <small>Question ${i + 1} · ${right ? 'Correct' : answer === null || answer === undefined ? 'Skipped' : 'Wrong'} · ID ${questionId(q)}</small>
    <p class="pq-q">${esc(_fx(q.q))}</p>
    ${(q.options || []).map((o, n) => `<div class="pq-opt ${n === q.answer ? 'ok' : n === answer ? 'bad' : ''}"><b>${_letter(n)}</b><span>${esc(_fxOpt(o))}</span></div>`).join('') || '<small>Options were not stored for this test.</small>'}
    ${q.explanation ? `<div class="pq-why">${esc(_fx(q.explanation))}</div>` : ''}
  </section>`;
}

function _question() {
  const n = quizState.current, total = quizState.questions.length, q = quizState.questions[n];
  const answered = quizState.selected !== null;
  return `<div class="pq-top"><button class="pq-link" onclick="quizQuit()">✕ Quit</button><b>${n + 1} / ${total}</b><span>Score ${quizState.score}</span></div>
    <div class="pq-bar"><i style="width:${((n + (answered ? 1 : 0)) / total) * 100}%"></i></div>
    <small>${q.difficulty ? esc(q.difficulty[0].toUpperCase() + q.difficulty.slice(1)) + ' · ' : ''}ID ${questionId(q)}</small>
    <p class="pq-q">${esc(_fx(q.q))}</p>
    ${q.options.map((o, i) => `<button class="pq-opt ${answered ? (i === q.answer ? 'ok' : i === quizState.selected ? 'bad' : '') : ''}" onclick="selectAnswer(${i})" ${answered ? 'disabled' : ''}><b>${_letter(i)}</b><span>${esc(_fxOpt(o))}</span></button>`).join('')}
    ${answered ? `<div class="pq-why"><b>${quizState.selected === q.answer ? 'Correct' : 'Correct answer: ' + _letter(q.answer)}</b>${q.explanation ? '<br>' + esc(_fx(q.explanation)) : ''}</div>
      ${quizState.selected !== q.answer ? `<small>What went wrong?${q.why?.[quizState.selected] && !quizState.reasons?.[q.q] ? ' (suggested; tap to change)' : ''}</small><div class="pq-chips">${Object.entries(MISTAKES).map(([k, v]) => `<button class="${_reason(q, quizState.selected) === k ? 'on' : ''}" onclick="quizReason('${k}')">${v[0]}</button>`).join('')}</div>` : ''}
      <button class="pq-main" onclick="nextQuestion()">${n < total - 1 ? 'Next question' : 'See result'}</button>` : ''}
    <button class="pq-link" onclick="reportQuizQuestion()">Report a mistake in this question</button>`;
}

function _result() {
  const qs = quizState.questions, total = qs.length, pct = Math.round((quizState.score / total) * 100);
  const answers = quizState.userAnswers || [], wrong = total - quizState.score;
  return `<div class="pq-top"><button class="pq-link" onclick="quizQuit()">‹ Practice</button></div>
    <section class="pq-card pq-center"><small>Your score</small><div class="pq-big" style="color:${_tone(pct)}">${quizState.score}/${total}</div><small>${pct}% accuracy</small></section>
    ${wrong ? `<button class="pq-main" onclick="quizRetryWrong()">Retry the ${wrong} I missed</button>` : ''}
    <button class="${wrong ? 'pq-alt' : 'pq-main'}" onclick="startQuiz(quizState.unitSel||null, quizState.countSel||15)">New set</button>
    <div class="pq-head"><h2>Review</h2>${_tabs('doneFilter')}</div>
    ${qs.map((q, i) => (quizState.doneFilter === 'Wrong' && answers[i] === q.answer ? '' : _review(q, i, answers[i]))).join('')}`;
}

function _logReview(entry) {
  const qs = entry.questions || [];
  return `<div class="pq-top"><button class="pq-link" onclick="quizPick('reviewId',null)">‹ Practice</button>${_tabs('reviewFilter')}</div>
    <h2>${esc(entry.subjectName)} · ${esc(entry.chapter)}</h2><small>${new Date(entry.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · ${entry.score}/${entry.total} correct</small>
    ${qs.map((q, i) => (quizState.reviewFilter === 'Wrong' && q.correct ? '' : _review(q, i, q.userAnswer))).join('')}`;
}

function _setup() {
  const subs = getSubjects();
  const units = subs.find((s) => s.id === quizState.subSel)?.units || [];
  const count = quizState.countSel || '15';
  const left = Math.max(0, FREE_QUIZ_LIMIT - AiAssistantSetupShared.freeQuizCount);
  const pro = CourseRuntime._proStatusCache;
  const log = (CourseRuntime.quizLog || []).filter((e) => subs.some((s) => s.id === e.subject)).slice(0, 10);
  const tabs = `<h1>Practice</h1><div class="pq-seg pq-tabs">${[['', 'Practice'], ['focus', 'Focus areas']].map(([v, n]) => `<button class="${(quizState.tab || '') === v ? 'on' : ''}" onclick="quizPick('tab','${v}')">${n}</button>`).join('')}</div>`;
  if (quizState.tab === 'focus') return tabs + (pro
    ? renderFocus((CourseRuntime.quizLog || []).filter((e) => subs.some((s) => s.id === e.subject)), quizState.focusKey, _fx)
    : `<button class="pq-card pq-row" onclick="openProModal()"><span><b>Find your weak topics</b><small>See which topics need work and what kind of mistakes you make</small></span><span>Pro ›</span></button>`);
  return `${tabs}
    <section class="pq-card">
      <label>Subject</label><div class="pq-chips">${subs.map((s) => `<button class="${quizState.subSel === s.id ? 'on' : ''}" onclick="quizPick('subSel','${s.id}')">${esc(s.name)}</button>`).join('')}</div>
      <label for="pq-unit">Unit</label><select id="pq-unit" onchange="quizState.unitSel=this.value" ${quizState.subSel ? '' : 'disabled'}><option value="">All units</option>${units.map((u) => `<option value="${esc(u.name)}" ${quizState.unitSel === u.name || quizState.unitSel === esc(u.name) ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select>
      <label>Questions</label><div class="pq-seg">${['10', '15', '20', '50'].map((n) => `<button class="${count === n ? 'on' : ''}" onclick="quizPick('countSel','${n}')">${n}${n === '50' && !pro ? ' Pro' : ''}</button>`).join('')}</div>
      <button class="pq-main" onclick="startQuiz(quizState.unitSel||null, quizState.countSel||15)" ${quizState.generating || !quizState.subSel ? 'disabled' : ''}>${quizState.generating ? 'Writing your questions…' : quizState.subSel ? 'Start practice' : 'Choose a subject'}</button>
      ${pro ? '' : `<div class="pq-center"><small>${left} free ${left === 1 ? 'attempt' : 'attempts'} left today · </small><button class="pq-link" onclick="openProModal()">Go Pro</button></div>`}
    </section>
    ${planSection('test')}
    ${pro && log.length ? `<div class="pq-head"><h2>Recent tests</h2><button class="pq-link" onclick="clearQuizLog()">Clear</button></div>
      ${log.map((e) => `<button class="pq-card pq-row" ${e.questions?.length ? `onclick="quizPick('reviewId',${e.id})"` : ''}><span><b>${esc(e.subjectName)} · ${esc(e.chapter)}</b><small>${new Date(e.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · ${e.score}/${e.total}</small></span><b style="color:${_tone(e.pct)}">${e.pct}%</b></button>`).join('')}` : ''}`;
}

function renderQuiz(){
  // The flag starts as false after a reload: confirm it, then redraw if it was wrong.
  isProUser().then(p=>{ if(!!p!==!!CourseRuntime._proStatusCache){ CourseRuntime._proStatusCache=!!p; render(); } });
  const entry = quizState.reviewId && CourseRuntime.quizLog.find((e) => e.id === quizState.reviewId);
  const body = entry ? _logReview(entry) : !quizState.questions.length ? _setup() : quizState.done ? _result() : _question();
  return `<style>
body:has(.pq-top) .sof{display:none!important}
.pq{max-width:640px;margin:0 auto;color:var(--text)}.pq button,.pq select{font-family:inherit}.pq h1{font-size:26px;margin:0 0 14px}.pq h2{font-size:15px;margin:0}
.pq small,.pq label{display:block;font-size:12px;color:var(--text-4)}.pq label{margin:14px 0 6px}
.pq-card{display:block;width:100%;box-sizing:border-box;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:16px;margin-bottom:12px;color:var(--text);text-align:left}
.pq-card label:first-child{margin-top:0}
.pq-chips{display:flex;flex-wrap:wrap;gap:8px}.pq-chips button{min-height:40px;padding:0 16px;border-radius:20px;border:1px solid var(--border-2);background:none;color:var(--text);font-weight:600;cursor:pointer}
.pq-chips button.on,.pq-seg button.on{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.pq-seg{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--surface-3)}.pq-seg button{flex:1;min-height:36px;padding:0 14px;border:0;border-radius:9px;background:none;color:var(--text);font-weight:600;cursor:pointer}
.pq select{width:100%;min-height:44px}
.pq-main,.pq-alt{display:block;width:100%;min-height:50px;margin:14px 0 6px;border-radius:14px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);font-weight:700;font-size:15px;cursor:pointer}.pq-alt{background:none;color:var(--text);border-color:var(--border-2)}.pq-main:disabled{opacity:.45}
.pq-link{background:none;border:0;min-height:40px;padding:0 4px;color:var(--gold);font-weight:700;font-size:13px;cursor:pointer}
.pq-top,.pq-head,.pq-row{display:flex;justify-content:space-between;align-items:center;gap:10px}.pq-head{margin:20px 0 10px}.pq-row{cursor:pointer}.pq-row b{display:block;font-size:14px}
.pq-bar{height:5px;border-radius:9px;background:var(--surface-3);margin:4px 0 16px}.pq-bar i{display:block;height:100%;border-radius:9px;background:var(--gold)}
.pq-q{font-size:17px;font-weight:600;line-height:1.55;margin:8px 0 14px}
.pq-opt{display:flex;gap:12px;align-items:center;width:100%;box-sizing:border-box;min-height:52px;text-align:left;padding:10px 14px;margin-bottom:8px;border-radius:14px;border:1.5px solid var(--border-2);background:var(--surface);color:var(--text);font-size:14.5px;cursor:pointer}.pq-opt:disabled{cursor:default;opacity:1}
.pq-opt.ok{border-color:#12a150;background:#12a1501a}.pq-opt.bad{border-color:#e5484d;background:#e5484d1a}
.pq-why{padding:12px 14px;border-radius:12px;background:var(--surface-3);font-size:13.5px;line-height:1.6;margin-top:8px}
.pq-tabs{margin-bottom:14px}.pq-mix{margin-top:12px;font-size:13.5px}.pq-mix .pq-bar{margin:6px 0 0}.pq-tag{font-size:11px;font-weight:700;color:var(--c)}.pq-title{font-size:17px!important;margin:16px 0 4px!important}.pq-list{margin:10px 0 0;padding-left:18px;font-size:14px;line-height:1.65}.pq summary{font-weight:600;font-size:14px;line-height:1.5;cursor:pointer}.pq details .pq-opt{display:block;cursor:default;margin:10px 0 0}.pq details .pq-chips{margin-top:6px}.pq details small{margin-top:8px}.pq-center{text-align:center}.pq-center small{display:inline}.pq-big{font-size:52px;font-weight:800;letter-spacing:-2px}.pq-rv{border-left:4px solid var(--c)}
</style><div class="pq fade-in">${body}</div>`;
}

// ══════════════════════════════════════════════════════════════
// ANALYTICS

export { reportQuizQuestion, FLASH_LOG_MAX, QUIZ_LOG_MAX, nextQuestion, quizState, renderQuiz, saveFlashLog, clearQuizLog, clearFlashLog, saveQuizLog, selectAnswer, startQuiz, toggleQuizReview };

if (typeof window !== "undefined") {
  Object.assign(window, { reportQuizQuestion, FLASH_LOG_MAX, QUIZ_LOG_MAX, nextQuestion, quizState, renderQuiz, saveFlashLog, clearQuizLog, clearFlashLog, saveQuizLog, selectAnswer, startQuiz, toggleQuizReview });
}
