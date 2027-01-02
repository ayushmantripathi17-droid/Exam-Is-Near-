import { CourseRuntime } from "../../../core/course-runtime.js";
import { isProUser, openProModal } from "./payments-pro.js";
import { AppStateShared } from "../../../core/app-state.js";
import { AiAssistantViewShared, _aiLoadSessions, _aiPersistCurrentSession, _aiSaveSessions, _aiSessionTitle, _aiSessions, getAIQuickPrompts, getAIWelcomeCards, renderAIMsgBubble } from "./ai-assistant-view.js";
import { showToast, dayKey } from "../../../utils/helpers.js";
import { API_BASE } from "../../../config/app-config.js";
import { CBSE11_STREAMS, CBSE12_STREAMS, CourseSelectorShared, getSubjects } from "../../../core/course-selector.js";
import { getDaysLeft, getExamDate, getSubjectPct, getTotalHours } from "./exam-dates-actions.js";
import { render } from "../ui/render-core.js";
import { friendlyAiError, friendlyNetworkError } from "../../../utils/errors.js";
import { loadAiHistoryCloud, saveAiHistoryCloud } from "../../../shared/cloud-extras.js";

export const AiAssistantSetupShared = {};
// ══════════════════════════════════════════════════════════════
// GEMINI AI STUDY ASSISTANT
// ══════════════════════════════════════════════════════════════
// SECURITY: API key removed from frontend. All AI calls go through
// the Firebase Cloud Function proxy (functions/index.js → groqProxy).
// The key lives only in Firebase Secret Manager.
const GROQ_PROXY_URL = `${API_BASE}/groq-proxy`;
const GROQ_MODEL = "openai/gpt-oss-20b"; // fast/cheap tier — free: 30 RPM, 1K RPD, 200K TPD
AiAssistantSetupShared.aiHistory = [];

// ── Free tier limits ──
const FREE_AI_MSG_LIMIT  = 5;   // AI chat messages per session for free users
const FREE_QUIZ_LIMIT    = 3;   // Quiz attempts per session for free users
// [FIX C3] Daily-reset counters: reset when calendar date changes
const _freeCounterDay = () => dayKey();
function _initDailyCounter(key){
  try{
    const stored = JSON.parse(localStorage.getItem(key)||'null');
    if(stored && stored.day === _freeCounterDay()) return stored.count;
  }catch(e){}
  return 0;
}
function _refundDailyCounter(key){
  const count=Math.max(0,_initDailyCounter(key)-1);
  try{ localStorage.setItem(key, JSON.stringify({day:_freeCounterDay(), count})); }catch(e){}
  return count;
}
function _incDailyCounter(key){
  const day = _freeCounterDay();
  try{
    const stored = JSON.parse(localStorage.getItem(key)||'null');
    const count = (stored && stored.day===day ? stored.count : 0) + 1;
    localStorage.setItem(key, JSON.stringify({day, count}));
    return count;
  }catch(e){ return 1; }
}
let freeAiMsgCount  = _initDailyCounter('ein_free_ai_day');   // resets daily
AiAssistantSetupShared.freeQuizCount = _initDailyCounter('ein_free_quiz_day');  // resets daily

// ── PRO: AI Chat History persistence ──
const AI_HISTORY_KEY = "ein_ai_chat_history";
const AI_HISTORY_MAX = 120; // messages stored for Pro
// Chat history is stored per course so JEE / NEET / NFSU / CBSE chats never mix
function _aiHistKey(){ return AI_HISTORY_KEY + "_" + (CourseSelectorShared.activeCourse || "default"); }
function _aiSyncCourse(){
  const c = CourseSelectorShared.activeCourse || "default";
  if(AiAssistantSetupShared._aiHistCourse !== c){
    if(AiAssistantSetupShared._aiHistCourse !== undefined){ AiAssistantSetupShared.aiHistory = []; AiAssistantViewShared._aiActiveSession = null; }
    AiAssistantSetupShared._aiHistCourse = c;
  }
}

AiAssistantSetupShared._aiSyncCourse = _aiSyncCourse;
async function loadAIChatHistory(){
  _aiSyncCourse();
  try{
    const pro = await isProUser();
    if(!pro) return;
    const saved = localStorage.getItem(_aiHistKey());
    let parsed = null;
    if(saved){
      try{ parsed = JSON.parse(saved); }catch(_){ parsed = null; }
    }
    if(Array.isArray(parsed) && parsed.length > 0){
      AiAssistantSetupShared.aiHistory = parsed;
      renderAIChat();
    } else {
      // Nothing on this device (new phone / cleared storage): restore the cloud copy.
      const cloud = await loadAiHistoryCloud(CourseSelectorShared.activeCourse || "default");
      if(cloud.length > 0 && AiAssistantSetupShared.aiHistory.length === 0){
        AiAssistantSetupShared.aiHistory = cloud;
        try{ localStorage.setItem(_aiHistKey(), JSON.stringify(cloud)); }catch(_){}
        renderAIChat();
      }
    }
  }catch(e){}
}

async function saveAIChatHistory(){
  try{
    const pro = await isProUser();
    if(!pro) return;
    // Keep only last AI_HISTORY_MAX messages to stay within localStorage quota
    const toSave = AiAssistantSetupShared.aiHistory.slice(-AI_HISTORY_MAX);
    localStorage.setItem(_aiHistKey(), JSON.stringify(toSave));
    saveAiHistoryCloud(CourseSelectorShared.activeCourse || "default", toSave);
  }catch(e){}
}

async function askAI(prompt, isJson = false, systemOverride = null, history=[]) {
  try {
    const pro = await isProUser();
    CourseRuntime._proStatusCache = pro;
    const maxTokens = isJson ? 6000 : (pro ? 3000 : 800);
    const sysContent = isJson
      ? "You are an expert JEE/NEET/competitive exam question generator trained on NTA-level content. Respond ONLY with a valid raw JSON array. No markdown, no backticks, no preamble, no explanation. Start your response with [ and end with ]. Each question must be challenging, application-based, and exam-ready — never trivial. Include numerical problems, assertion-reasoning, multi-concept questions, and common exam traps. Always provide a concise explanation field."
      : systemOverride
        ? systemOverride
        : pro
          ? "You are an expert AI study tutor. Give thorough, deeply explained answers with examples, mnemonics, and exam tips. Use **bold** for key terms, bullet points for lists, numbered steps for procedures. End with an encouraging line."
          : "You are a concise study assistant. Answer clearly and briefly.";

    // SECURITY: Request proxied through Cloud Function — key never in client code
    // SECURITY FIX #8: Attach Firebase Auth token so proxy rejects unauthenticated calls
    // FIX: Wait for auth to resolve if currentUser is null (race condition on page load)
    const authHeaders = { "Content-Type": "application/json" };
    let resolvedUser = AppStateShared.currentUser;
    if (!resolvedUser && AppStateShared.auth) {
      try {
        resolvedUser = await new Promise((resolve) => {
          const unsub = AppStateShared.auth.onAuthStateChanged(u => { unsub(); resolve(u); });
          setTimeout(() => resolve(null), 3000); // 3s timeout fallback
        });
      } catch(e) { /* ignore */ }
    }
    if (resolvedUser) {
      try {
        const idToken = await resolvedUser.getIdToken();
        authHeaders["Authorization"] = "Bearer " + idToken;
      } catch(tokenErr) { /* non-fatal — proxy will reject if token required */ }
    }
    const res = await fetch(GROQ_PROXY_URL, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        model: GROQ_MODEL,
        max_tokens: maxTokens,
        messages: [
          { role: "system", content: sysContent },
          ...history,
          { role: "user", content: prompt }
        ],
        temperature: isJson ? 0.1 : (pro ? 0.65 : 0.7)
      })
    });
    if (!res.ok){
      const err = await res.text().catch(()=>"");
      console.warn("[AI] request failed", res.status, err.slice(0,200));
      return "⚠️ " + friendlyAiError(res.status, err);
    }
    const data = await res.json();
    return data.choices[0]?.message?.content || "No response.";
  } catch (e) { console.warn("[AI] network error", e); return "⚠️ " + friendlyNetworkError(); }
}

function setQuickPrompt(index){
  const p = getAIQuickPrompts()[index];
  if(!p) return;
  const input = document.getElementById('ai-input');
  if(!input) return;
  input.value = p.prompt;
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  sendAIMessage();
}

function setWelcomePrompt(index){
  const c = getAIWelcomeCards()[index];
  if(!c) return;
  const input = document.getElementById('ai-input');
  if(!input) return;
  input.value = 'Tell me about ' + c.title;
  sendAIMessage();
}

let _sending=false;
async function sendAIMessage(){
  if(_sending) return;
  _sending=true;
  try{ await _sendAIMessage(); } finally{ _sending=false; }
}

async function _sendAIMessage(){
  const input=document.getElementById("ai-input");
  if(!input) return;
  const msg=input.value.trim();
  if(!msg||CourseRuntime.aiTyping) return;
  if(!AppStateShared.currentUser){ showToast("Sign in first. Your question is kept.","info"); return; }

  // ── PRO GATE: Free users limited to FREE_AI_MSG_LIMIT messages per session ──
  const _proForAI = await isProUser();
  if(!_proForAI){
    if(freeAiMsgCount >= FREE_AI_MSG_LIMIT){
      showToast("⭐ Free limit reached ("+FREE_AI_MSG_LIMIT+" messages). Upgrade to Pro for unlimited AI chat!","alarm");
      openProModal();
      return;
    }
    freeAiMsgCount = _incDailyCounter('ein_free_ai_day');
  }

  input.value="";
  input.style.height="auto";
  // Auto-create session if none active
  if(!AiAssistantViewShared._aiActiveSession){ const id='sess_'+Date.now(); AiAssistantViewShared._aiActiveSession=id; _aiLoadSessions(); _aiSessions.unshift({id,title:'New chat',ts:Date.now(),messages:[]}); _aiSaveSessions(); }
  CourseRuntime.aiTyping=true;
  const history=AiAssistantSetupShared.aiHistory.filter(m=>!String(m.text).startsWith("⚠️")).slice(-6)
    .map(m=>({role:m.role==="user"?"user":"assistant",content:String(m.text).slice(0,2000)}));
  AiAssistantSetupShared.aiHistory.push({role:"user",text:msg,ts:Date.now()});
  AiAssistantSetupShared.aiHistory.push({role:"ai",text:"⏳ Thinking…",ts:Date.now()});
  renderAIChat();
  const box=document.getElementById("ai-chat-box");
  if(box) box.scrollTop=box.scrollHeight;

  // Build rich context-aware prompt
  const ctxEl=document.getElementById("ai-subject-ctx");
  const ctxSub=ctxEl?.value||"all";
  const ctxSubName=ctxSub==="all"?"all subjects":(getSubjects().find(s=>s.id===ctxSub)?.name||ctxSub);
  const subjects=getSubjects().map(s=>s.name).join(", ");
  const subProgress=getSubjects().map(s=>s.name+":"+getSubjectPct(s.id)+"%").join(", ");
  const courseLabel = CourseSelectorShared.activeCourse==='neet'?'NEET UG aspirant':CourseSelectorShared.activeCourse==='jee'?'JEE (Mains & Advanced) aspirant':CourseSelectorShared.activeCourse==='nfsu'?'B.Sc. LL.B. student at NFSU':CourseSelectorShared.activeCourse==='nfsu1'?'B.Sc. LL.B. (Hons.) Sem I student at NFSU':CourseSelectorShared.activeCourse==='nfsu3'?'B.Sc. LL.B. Sem III student at NFSU':CourseSelectorShared.activeCourse==='cbse10'?'CBSE Class 10 student':CourseSelectorShared.activeCourse==='cbse11'?('CBSE Class 11 '+( CBSE11_STREAMS[CourseSelectorShared.cbse11Stream]?.label?.split('—')[1]?.trim()||'student') +' student'):CourseSelectorShared.activeCourse==='cbse12'?('CBSE Class 12 '+( CBSE12_STREAMS[CourseSelectorShared.cbse12Stream]?.label?.split('—')[1]?.trim()||'student') +' student'):'student';
  const courseExtra = CourseSelectorShared.activeCourse==='neet'?' Focus on Biology, Physics, Chemistry NCERT concepts.':CourseSelectorShared.activeCourse==='jee'?' Focus on Maths, Physics, Chemistry problem solving and formulas.':CourseSelectorShared.activeCourse==='nfsu'?' Focus on law, technology, and forensic science subjects.':CourseSelectorShared.activeCourse==='nfsu1'?' Focus on NFSU Sem I subjects: Legal Methods, Law of Tort and Consumer Protection Laws, Law and Literature, Fundamentals of Computer Organization & Embedded Systems, Basic Programming Concepts Using C, and Discrete Mathematics.':CourseSelectorShared.activeCourse==='nfsu3'?' Focus on NFSU Sem III subjects: Law of Crimes I (IPC), Constitutional Law I, Law of Contract I, Family Law I, Web Programming (HTML, JS, PHP, MySQL), and Operating System Concepts (Linux, memory, processes).':CourseSelectorShared.activeCourse==='cbse10'?' Focus on CBSE Class 10 curriculum — Maths, Science, English, Social Science.':CourseSelectorShared.activeCourse==='cbse11'?(' Focus on CBSE Class 11 curriculum for '+(CBSE11_STREAMS[CourseSelectorShared.cbse11Stream]?.desc||'the selected stream')+'. Give NCERT-focused answers.'):CourseSelectorShared.activeCourse==='cbse12'?(' Focus on CBSE Class 12 board exam for '+(CBSE12_STREAMS[CourseSelectorShared.cbse12Stream]?.desc||'the selected stream')+'. Give NCERT-focused answers.'):'';
  const sysPrompt=`You are an expert AI study tutor for a ${courseLabel}. Subjects: ${subjects}. Exams start in ${getDaysLeft(getExamDate(getSubjects()[0]?.id)||'')||'a few'} days. Student progress: ${subProgress}. Hours studied: ${getTotalHours()}h. Current focus: ${ctxSubName}.${courseExtra}\nRules: Be concise yet thorough. Use **bold** for key terms. Use bullet points for lists. Use \`code\` for code snippets. Use numbered steps for procedures. Always end with a 1-line encouragement.`;

  const reply = await askAI(msg, false, sysPrompt, history);
  CourseRuntime.aiTyping=false;
  if(!_proForAI && reply.startsWith("⚠️")) freeAiMsgCount=_refundDailyCounter('ein_free_ai_day'); // a failed reply costs nothing
  AiAssistantSetupShared.aiHistory[AiAssistantSetupShared.aiHistory.length-1]={role:"ai",text:reply};
  AiAssistantSetupShared.aiHistory[AiAssistantSetupShared.aiHistory.length-1].ts = Date.now();
  renderAIChat();
  _aiPersistCurrentSession(); // persist to session store
  saveAIChatHistory(); // PRO: also persist to old key for compatibility
  if(box) box.scrollTop=box.scrollHeight;
}

function renderAIChat(){
  const box=document.getElementById("ai-chat-box");
  if(!box) return;
  if(AiAssistantSetupShared.aiHistory.length===0){render();return;}
  // Append only the last message (for performance)
  const lastMsg = AiAssistantSetupShared.aiHistory[AiAssistantSetupShared.aiHistory.length-1];
  const idx = AiAssistantSetupShared.aiHistory.length-1;
  // Re-render all for simplicity
  box.innerHTML = AiAssistantSetupShared.aiHistory.map((m,i) => renderAIMsgBubble(m,i)).join("");
  // Update send button state
  const btn = document.getElementById("ai-send-btn");
  if(btn) btn.disabled = CourseRuntime.aiTyping;
  // Update status dots (sidebar model dot + any legacy ai-dot)
  document.querySelectorAll(".ai-dot,.ai-model-dot").forEach(d=>{ d.className=(d.classList.contains("ai-model-dot")?"ai-model-dot":"ai-dot")+(CourseRuntime.aiTyping?" thinking":""); });
  const topTitle=document.querySelector(".ai-topbar-title");
  if(topTitle && AiAssistantSetupShared.aiHistory.length>0) topTitle.textContent=_aiSessionTitle(AiAssistantSetupShared.aiHistory);
}

// ── Plain-text maths: AI sometimes returns LaTeX (\frac, \theta…) which the app can't render ──
const _LATEX_SYMS = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',Delta:'Δ',epsilon:'ε',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',omega:'ω',Omega:'Ω',times:'×',cdot:'·',pm:'±',leq:'≤',geq:'≥',le:'≤',ge:'≥',neq:'≠',approx:'≈',infty:'∞',rightarrow:'→',to:'→',degree:'°'};
function _plainMath(s){
  if(typeof s!=='string' || !/[\\$^{}]/.test(s)) return s;
  let t=s;
  for(let i=0;i<4;i++){
    t=t.replace(/\\sqrt\s*\{([^{}]*)\}/g,'√($1)');
    t=t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,(m,a,b)=>'('+a+'/'+b+')');
  }
  t=t.replace(/\\(?:text|mathrm|mathbf|operatorname)\s*\{([^{}]*)\}/g,'$1');
  t=t.replace(/\\left|\\right/g,'');
  t=t.replace(/\\([A-Za-z]+)/g,(m,w,off,str)=>{
    const sym=_LATEX_SYMS[w];
    if(!sym) return w;
    return (off>0 && /[A-Za-z0-9]/.test(str[off-1]) ? ' ' : '')+sym;
  });
  const _sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺'};
  t=t.replace(/\^\{([+-]?\d+)\}|\^([+-]?\d)/g,(m,a,b)=>[...(a||b)].map(c=>_sup[c]).join(''));
  t=t.replace(/\^\{([^{}]*)\}/g,'^($1)');
  t=t.replace(/_\{([^{}]*)\}/g,'_$1');
  t=t.replace(/\\[,;! ]/g,' ').replace(/\$+/g,'');
  return t.replace(/ {2,}/g,' ');
}
function _cleanMathQ(q){
  return {...q, q:_plainMath(q.q), options:q.options.map(_plainMath), explanation:_plainMath(q.explanation)};
}

export { _plainMath };
async function generateQuizFromAI(subject, count, topicNames = []){
  const n = parseInt(count)||15;
  showToast("🧠 Generating "+n+"-question practice…","info");
  const isJEE  = CourseSelectorShared.activeCourse === 'jee';
  const isNEET = CourseSelectorShared.activeCourse === 'neet';
  const isCBSE10  = CourseSelectorShared.activeCourse === 'cbse10';
  const isCBSE12  = CourseSelectorShared.activeCourse === 'cbse12';

  // Exam-level difficulty configuration
  const examCtx = isNEET ? 'NEET UG (NTA)'
    : isJEE   ? 'JEE Mains & Advanced (NTA)'
    : isCBSE10 ? 'CBSE Class 10 board exam'
    : isCBSE12 ? 'CBSE Class 12 board exam'
    : 'university entrance exam';

  // Pick a mix of JEE/NEET specific question types for competitive exams
  const jeeNeetTypes = [
    "numerical/calculation-based (require substituting values and computing)",
    "assertion-reasoning (Statement I & Statement II pattern, NTA format)",
    "application-based (multi-concept, requires analysis not just recall)",
    "exception/odd-one-out (test conceptual clarity)",
    "match the column / statement-based",
    "graph/data interpretation (describe a graph scenario in text)",
    "common exam traps and misconceptions students get wrong",
    "NCERT exemplar difficulty level",
    "previous year JEE/NEET pattern questions",
    "conceptual (why/how — not definition-based)"
  ];
  const cbseTypes = [
    "NCERT textbook application", "value-based", "case study based",
    "graph and diagram interpretation", "assertion-reasoning", "multi-step problems"
  ];
  const types = (isJEE || isNEET)
    ? jeeNeetTypes
    : cbseTypes;

  // Pick 3 random question type flavors to mix in this quiz
  const shuffle = arr => [...arr].sort(()=>Math.random()-0.5);
  const chosenTypes = shuffle(types).slice(0,3).join('; ');

  // Difficulty distribution
  const diffDist = (isJEE||isNEET)
    ? `25% easy (confidence builders), 50% medium (application), 25% hard (advanced multi-step)`
    : `40% easy, 40% medium, 20% hard`;

  const prompt = `Generate exactly ${n} unique, high-quality multiple-choice questions on the topic: "${subject}" for ${examCtx} aspirants.

DIFFICULTY: ${diffDist}
QUESTION TYPES TO INCLUDE: ${chosenTypes}
STYLE RULES:
- Questions must be exam-level: no trivial definitions, no direct NCERT lifts unless twisted with application
- Include numerical problems where relevant (give values in the question, compute answer in options)
- Options must be plausible distractors — avoid obviously wrong choices
- Cover different aspects of the topic — do not repeat similar concepts
- For NEET: prioritise Biology (60%), Physics (20%), Chemistry (20%) weighting if topic spans multiple subjects
- For JEE: include formula derivation, dimensional analysis, and multi-step reasoning
- Each explanation must be ≤ 2 sentences, sharp, pointing out WHY the wrong options fail
${topicNames.length ? `- Set each question's "topic" to exactly one of these syllabus topics, copied as written: ${topicNames.join("; ")}` : `- Tag every question with a specific sub-topic of the chapter in "topic" (2-5 words, e.g. "Rolling on an incline", "Moment of inertia"). Reuse the exact same wording when questions share a sub-topic.`}
- For each option add in "why" the mistake that would lead a student to pick it: "concept", "calculation", "formula" or "misread". Use "" for the correct option.
- Work out each answer carefully BEFORE writing it so the "answer" index is correct. The explanation must be final and clean: no self-corrections, no "let's", no notes to yourself.
- Write ALL maths in plain text with Unicode symbols. NEVER use LaTeX, backslashes or $ signs. Examples: (1/3) tan θ, μ ≥ (2/7) tan θ, √(2gh), v², 3×10⁸ m/s, x₁

OUTPUT FORMAT — ONLY a raw JSON array, nothing else:
[{"q":"question text","options":["A. ...","B. ...","C. ...","D. ..."],"answer":0,"explanation":"Why correct + why distractors fail","difficulty":"easy|medium|hard","topic":"specific sub-topic, 2-5 words","why":["","calculation","concept","formula"]}]
where "answer" is 0-based index of correct option.
Output all ${n} questions. Do not truncate.`;
  const resp = await askAI(prompt, true);
  // Guard: if AI returned an error string, don't try to parse
  if(!resp || typeof resp !== 'string' || resp.startsWith('⚠️') || resp.startsWith('No response')){
    showToast("⚠️ Practice generation failed: " + (resp||"No response"), "alarm");
    return null;
  }
  try{
    // Strip any accidental markdown fences
    const cleaned = resp.replace(/```json|```/gi,'').trim();
    const match = cleaned.match(/\[[\s\S]*\]/);
    if(!match) return null;
    const qs = JSON.parse(match[0]);
    if(!Array.isArray(qs) || qs.length === 0) return null;
    // Validate each question has required fields (explanation & difficulty are optional bonuses)
    const valid = qs.filter(q => q.q && Array.isArray(q.options) && q.options.length >= 2 && typeof q.answer === 'number');
    if(valid.length === 0) return null;
    return valid.map(_cleanMathQ).sort(()=>Math.random()-0.5).slice(0,n);
  }catch(e){
    showToast("⚠️ Could not parse practice response. Try again.", "alarm");
    return null;
  }
}

// ══════════════════════════════════════════════════════════════
// POMODORO TIMER — Enhanced by ArkSetu v2

export { AI_HISTORY_KEY, AI_HISTORY_MAX, FREE_AI_MSG_LIMIT, FREE_QUIZ_LIMIT, GROQ_MODEL, GROQ_PROXY_URL, _freeCounterDay, _incDailyCounter, _initDailyCounter, askAI, freeAiMsgCount, generateQuizFromAI, loadAIChatHistory, renderAIChat, saveAIChatHistory, sendAIMessage, setQuickPrompt, setWelcomePrompt };

if (typeof window !== "undefined") {
  Object.assign(window, { AI_HISTORY_KEY, AI_HISTORY_MAX, FREE_AI_MSG_LIMIT, FREE_QUIZ_LIMIT, GROQ_MODEL, GROQ_PROXY_URL, _freeCounterDay, _incDailyCounter, _initDailyCounter, askAI, freeAiMsgCount, generateQuizFromAI, loadAIChatHistory, renderAIChat, saveAIChatHistory, sendAIMessage, setQuickPrompt, setWelcomePrompt });
}
