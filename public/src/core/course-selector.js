import { applyOfficialUnits } from "../courses/_common/syllabus-units.js";
import { stripUser } from "./user-path.js";
import { applyOverrides } from "./course-overrides.js";
import { CourseRuntime } from "./course-runtime.js";
import { SUBJECTS_CBSE10, SUBJECTS_JEE, SUBJECTS_NEET, SUBJECTS_NFSU, SUBJECTS_NFSU1, SUBJECTS_NFSU3, SUBJECTS_NFSU4, SUBJECTS_NFSU5, SUBJECTS_NFSU6, SUBJECTS_NFSU8, _subjectsFromIds } from "../courses/subjects-bridge.js";
import { AppStateShared, state } from "./app-state.js";
import { showToast } from "../utils/helpers.js";
import { S, pushToFirebase } from "./firebase-sync.js";

export const CourseSelectorShared = {};
// ══════════════════════════════════════════════════════════════
// GLOBAL COURSE SELECTOR — orchestrates switching between courses
// ══════════════════════════════════════════════════════════════
// Phase-1 restructuring: extracted verbatim from the original
// public/js/data/subjects.js.
//
// PHASE-2 WIRING: now loaded from index.html (as /js/core/course-selector.js,
// replacing the old /js/courses/registry.js reference) after
// courses/subjects-bridge.js, which supplies SUBJECTS_JEE, SUBJECTS_NEET,
// SUBJECTS_CBSE10, SUBJECTS_NFSU/1/3 and SUBJECT_BY_ID.
//
// This stays GLOBAL, not duplicated per course: it's the mechanism that
// decides which course is active and touches global app state (state.*,
// Firebase sync, view routing) directly, so it inherently needs knowledge
// of every course, not just one.
//
// CBSE11_STREAMS / CBSE12_STREAMS below are the SLIM (id-only) versions —
// full subject content now lives in courses/CBSE/Class 11|12/Syllabus/*.js.
// The SUBJECTS_CBSE11/12 builders further down were still written for the
// pre-split shape (stream.subjects instead of stream.subjectIds), which
// throws as soon as it runs (`x.id` on undefined mid-filter). PATCHED below
// to resolve subjectIds through subjects-bridge.js's SUBJECT_BY_ID instead.
// ══════════════════════════════════════════════════════════════

const CBSE11_STREAMS = {
  "science_pcm": {
    "label": "🔬 Science — PCM (Physics, Chemistry, Maths)",
    "desc": "Physics · Chemistry · Mathematics + English Core",
    "subjectIds": [
      "c11-phy",
      "c11-chem",
      "c11-math",
      "c11-eng"
    ]
  },
  "science_pcb": {
    "label": "🧬 Science — PCB (Physics, Chemistry, Biology)",
    "desc": "Physics · Chemistry · Biology + English Core",
    "subjectIds": [
      "c11-phy",
      "c11-chem",
      "c11-bio",
      "c11-eng"
    ]
  },
  "science_pcmb": {
    "label": "🔭 Science — PCMB (All four)",
    "desc": "Physics · Chemistry · Maths · Biology + English Core",
    "subjectIds": [
      "c11-phy",
      "c11-chem",
      "c11-math",
      "c11-bio",
      "c11-eng"
    ]
  },
  "commerce": {
    "label": "💼 Commerce",
    "desc": "Accountancy · Business Studies · Economics · Maths + English Core",
    "subjectIds": [
      "c11-acc",
      "c11-bs",
      "c11-eco",
      "c11-math",
      "c11-eng"
    ]
  },
  "arts": {
    "label": "🎨 Arts / Humanities",
    "desc": "History · Political Science · Geography · Psychology · Sociology + English Core",
    "subjectIds": [
      "c11-hist",
      "c11-pol",
      "c11-geo",
      "c11-psyc",
      "c11-socio",
      "c11-eng"
    ]
  }
};
const CBSE12_STREAMS = {
  "science_pcm": {
    "label": "🔬 Science — PCM (Physics, Chemistry, Maths)",
    "desc": "Physics · Chemistry · Mathematics + English Core",
    "subjectIds": [
      "c12-phy",
      "c12-chem",
      "c12-math",
      "c12-eng"
    ]
  },
  "science_pcb": {
    "label": "🧬 Science — PCB (Physics, Chemistry, Biology)",
    "desc": "Physics · Chemistry · Biology + English Core",
    "subjectIds": [
      "c12-phy",
      "c12-chem",
      "c12-bio",
      "c12-eng"
    ]
  },
  "science_pcmb": {
    "label": "🔭 Science — PCMB (All four)",
    "desc": "Physics · Chemistry · Maths · Biology + English Core",
    "subjectIds": [
      "c12-phy",
      "c12-chem",
      "c12-math",
      "c12-bio",
      "c12-eng"
    ]
  },
  "commerce": {
    "label": "💼 Commerce",
    "desc": "Accountancy · Business Studies · Economics · Maths + English Core",
    "subjectIds": [
      "c12-acc",
      "c12-bs",
      "c12-eco",
      "c12-math",
      "c12-eng"
    ]
  },
  "arts": {
    "label": "🎨 Arts / Humanities",
    "desc": "History · Political Science · Geography · Psychology · Sociology + English Core",
    "subjectIds": [
      "c12-hist",
      "c12-pol",
      "c12-geo",
      "c12-psyc",
      "c12-socio",
      "c12-eng"
    ]
  }
};

CourseSelectorShared.cbse11Stream = localStorage.getItem("cbse11Stream") || null;

function getCbse11Subjects(){
  // FIX (was returning raw subjectIds strings, not subject objects — every
  // caller expects objects with .id/.units/etc., e.g. getTotalPct()'s
  // s.units.forEach(...) throws "Cannot read properties of undefined
  // (reading 'forEach')" the instant a stream is selected, since a plain
  // string has no .units. Resolve through subjects-bridge.js's
  // _subjectsFromIds()/SUBJECT_BY_ID, same as the SUBJECTS_CBSE11 fallback
  // below already does.
  if(CourseSelectorShared.cbse11Stream && CBSE11_STREAMS[CourseSelectorShared.cbse11Stream]) return _subjectsFromIds(CBSE11_STREAMS[CourseSelectorShared.cbse11Stream].subjectIds);
  return [];
}

function switchCbse11Stream(streamId){
  CourseSelectorShared.cbse11Stream = streamId;
  localStorage.setItem("cbse11Stream", streamId);
  CourseSelectorShared.activeCourse = 'cbse11';
  localStorage.setItem("activeCourse", "cbse11");
  localStorage.setItem("courseChosen", "1");
  const subs = getCbse11Subjects();
  // FIX: subs is now an array of subject objects (getCbse11Subjects fix
  // above), so activeSubject — which must stay a plain id string, per every
  // s.id===state.activeSubject comparison elsewhere — needs .id here, not
  // the object itself.
  state.activeSubject = subs[0]?.id || "";
  document.getElementById("course-selector-overlay")?.remove();
  showToast("✅ Stream set to " + (CBSE11_STREAMS[streamId]?.label || streamId), "success");
  CourseRuntime.spawnStars();
  if(state.view === 'neetjee') state.view = 'dashboard';
  clearTimeout(S._timer); S._timer=setTimeout(pushToFirebase,1200);
  CourseRuntime.switchView(state.view);
}

CourseSelectorShared.cbse12Stream = localStorage.getItem("cbse12Stream") || null;

function getCbse12Subjects(){
  // FIX — see getCbse11Subjects() above; same bug, same fix.
  if(CourseSelectorShared.cbse12Stream && CBSE12_STREAMS[CourseSelectorShared.cbse12Stream]) return _subjectsFromIds(CBSE12_STREAMS[CourseSelectorShared.cbse12Stream].subjectIds);
  return [];
}

function switchCbse12Stream(streamId){
  CourseSelectorShared.cbse12Stream = streamId;
  localStorage.setItem("cbse12Stream", streamId);
  CourseSelectorShared.activeCourse = 'cbse12';
  localStorage.setItem("activeCourse", "cbse12");
  localStorage.setItem("courseChosen", "1");
  const subs = getCbse12Subjects();
  // FIX — see switchCbse11Stream() above; same reasoning.
  state.activeSubject = subs[0]?.id || "";
  document.getElementById("course-selector-overlay")?.remove();
  showToast("✅ Stream set to " + (CBSE12_STREAMS[streamId]?.label || streamId), "success");
  CourseRuntime.spawnStars();
  if(state.view === 'neetjee') state.view = 'dashboard';
  clearTimeout(S._timer); S._timer=setTimeout(pushToFirebase,1200);
  CourseRuntime.switchView(state.view);
}

function renderCbse12StreamSelector(){
  showCourseSelector('cbse');
}

// ── UNIFIED MULTI-STEP COURSE SELECTOR ──────────────────────────────────────
// Step 1: Pick category  (NFSU / CBSE / Competitive)
// Step 2: Pick sub-item  (degree / class / exam)
// Step 3: Pick final     (semester / stream) — only where applicable
// ─────────────────────────────────────────────────────────────────────────────
const COURSE_TREE = [
  {
    id: 'nfsu_group', icon: '🎓', label: 'NFSU',
    desc: 'National Forensic Sciences University',
    children: [
      {
        id: 'nfsu_llb', icon: '⚖️', label: 'B.Sc. LL.B. (Hons.)',
        desc: 'Integrated Law Programme',
        children: [
          { id: 'nfsu8', icon: '8️⃣', label: 'Semester VIII', desc: '13 subjects · Administrative Law · Police Law · Drafting · Cyber Law · Digital Evidence · Economic Offences · Intl Criminal Law' },
          { id: 'nfsu6', icon: '6️⃣', label: 'Semester VI', desc: 'Property Law · ADR · Taxation · Labour Law II · Machine Learning · Data Modeling' },
          { id: 'nfsu5', icon: '5️⃣', label: 'Semester V', desc: 'Evidence (BSA)' },
          { id: 'nfsu4', icon: '4️⃣', label: 'Semester IV', desc: 'Constitutional Law II · Family Law II · Specific Contract · Python' },
          { id: 'nfsu3', icon: '3️⃣', label: 'Semester III', desc: 'Law of Crimes · Constitutional Law · Contract · Family Law · Web Programming · OS' },
          { id: 'nfsu',  icon: '2️⃣', label: 'Semester II',  desc: 'C++ · RDBMS · Legal Language · Statistics · Law · Jurisprudence' },
          { id: 'nfsu1', icon: '1️⃣', label: 'Semester I',   desc: 'Legal Methods · Tort & Consumer Law · Computer Organization · C Programming · Discrete Maths' },
        ]
      }
    ]
  },
  {
    id: 'cbse_group', icon: '🏫', label: 'CBSE',
    desc: 'Central Board of Secondary Education',
    children: [
      {
        id: 'cbse10', icon: '📚', label: 'Class 10',
        desc: 'Maths · Science · English · Social Science · Hindi',
        leaf: true
      },
      {
        id: 'cbse11_group', icon: '📗', label: 'Class 11',
        desc: 'Science / Commerce / Arts',
        children: Object.entries(CBSE11_STREAMS).map(([id,s])=>({ id, icon:'📘', label:s.label, desc:s.desc, cbse11stream:true }))
      },
      {
        id: 'cbse12_group', icon: '🎓', label: 'Class 12',
        desc: 'Science / Commerce / Arts',
        children: Object.entries(CBSE12_STREAMS).map(([id,s])=>({ id, icon:'📖', label:s.label, desc:s.desc, cbse12stream:true }))
      }
    ]
  },
  { id: 'jee',  icon: '📐', label: 'JEE (Mains & Advanced)', desc: 'Physics · Chemistry · Mathematics', leaf: true },
  { id: 'neet', icon: '🧬', label: 'NEET UG',               desc: 'Physics · Chemistry · Botany · Zoology', leaf: true },
];

// /nfsu = college site; everywhere else = competitive and school exams. The flag survives
// in-app navigation (which changes the path) and resets on the home page.
const _path = stripUser(location.pathname);
if (location.hostname.includes('nfsu') || /^\/(course\/)?nfsu/.test(_path)) sessionStorage.setItem('siteNfsu', '1');
else if (_path === '/' || _path.startsWith('/course/')) sessionStorage.removeItem('siteNfsu');
const IS_NFSU = sessionStorage.getItem('siteNfsu') === '1';
document.documentElement.classList.toggle('site-nfsu', IS_NFSU);
const SITE_TREE = IS_NFSU ? COURSE_TREE.filter(g => g.id === 'nfsu_group')
  : COURSE_TREE.filter(g => g.id !== 'nfsu_group');

function _csOverlayShell(content, breadcrumb){
  return `<div id="course-selector-overlay" class="cs-ov">
    <div class="cs-card">
      <div class="cs-head">
        <div class="cs-ico">${IS_NFSU?"🎓":"🎯"}</div>
        <div class="cs-title">${IS_NFSU?"Select Your Semester":"Select Your Course"}</div>
        <div class="cs-sub">${IS_NFSU?"Choose your semester to see its subjects and track your progress":"Choose your exam to get the right subjects & tracking"}</div>
        ${breadcrumb}
      </div>
      <div class="cs-body">${content}</div>
    </div>
  </div>`;
}

function _csBreadcrumb(steps){
  if(!steps.length || IS_NFSU) return '';
  return `<div class="cs-crumb"><a onclick="showCourseSelector()">Home</a>${steps.map((s,i)=>` › ${s.onclick&&i<steps.length-1?`<a onclick="${s.onclick}">${s.label}</a>`:`<b>${s.label}</b>`}`).join('')}</div>`;
}

function _csBtn(onclick, icon, label, desc, isActive){
  return `<button class="cs-btn${isActive?' active':''}" onclick="${onclick}">
    <span class="cs-ic">${icon}</span>
    <span style="flex:1;min-width:0"><span class="cs-lab">${label}</span><span class="cs-desc">${desc}</span></span>
    ${isActive?`<span class="cs-badge">Active</span>`:`<span class="cs-chev">›</span>`}
  </button>`;
}
const _csBack = (onclick, text) => `<button class="cs-back" onclick="${onclick}">${text}</button>`;

function showCourseSelector(groupId, subId){
  if(IS_NFSU && !groupId) groupId = 'nfsu_group';
  if(IS_NFSU && groupId==='nfsu_group' && !subId){ const g0 = COURSE_TREE.find(g=>g.id==='nfsu_group'); if(g0 && g0.children.length===1 && !g0.children[0].leaf) subId = g0.children[0].id; }
  document.getElementById('course-selector-overlay')?.remove();
  let html='', breadcrumb='';

  if(!groupId){
    // Step 1 — top-level categories
    breadcrumb = '';
    html = SITE_TREE.map(g=>g.leaf
      ? _csBtn(`switchCourse('${g.id}')`, g.icon, g.label, g.desc, CourseSelectorShared.activeCourse===g.id)
      : _csBtn(`showCourseSelector('${g.id}')`, g.icon, g.label, g.desc, false)
    ).join('');
    html += CourseSelectorShared.activeCourse ? _csBack("document.getElementById('course-selector-overlay').remove()", "Cancel") : '';

  } else if(!subId){
    // Step 2 — children of selected group
    const group = COURSE_TREE.find(g=>g.id===groupId);
    if(!group) return showCourseSelector();
    breadcrumb = _csBreadcrumb([{ label: group.label }]);
    html = group.children.map(child=>{
      if(child.leaf){
        const isActive = CourseSelectorShared.activeCourse === child.id;
        return _csBtn(`switchCourse('${child.id}')`, child.icon, child.label, child.desc, isActive);
      }
      return _csBtn(`showCourseSelector('${groupId}','${child.id}')`, child.icon, child.label, child.desc, false);
    }).join('');
    html += IS_NFSU ? (CourseSelectorShared.activeCourse ? _csBack("document.getElementById('course-selector-overlay').remove()", "Cancel") : '') : _csBack("showCourseSelector()", "← Back");

  } else {
    // Step 3 — final options
    const group = COURSE_TREE.find(g=>g.id===groupId);
    const sub = group?.children.find(c=>c.id===subId);
    if(!sub) return showCourseSelector(groupId);
    breadcrumb = _csBreadcrumb([
      { label: group.label, onclick: `showCourseSelector()` },
      { label: sub.label }
    ]);
    html = sub.children.map(item=>{
      const isActive = item.cbse12stream
        ? (CourseSelectorShared.activeCourse==='cbse12' && localStorage.getItem('cbse12Stream')===item.id)
        : item.cbse11stream
        ? (CourseSelectorShared.activeCourse==='cbse11' && localStorage.getItem('cbse11Stream')===item.id)
        : CourseSelectorShared.activeCourse === item.id;
      const action = item.cbse12stream ? `switchCbse12Stream('${item.id}')` : item.cbse11stream ? `switchCbse11Stream('${item.id}')` : `switchCourse('${item.id}')`;
      return _csBtn(action, item.icon, item.label, item.desc, isActive);
    }).join('');
    html += IS_NFSU ? (CourseSelectorShared.activeCourse ? _csBack("document.getElementById('course-selector-overlay').remove()", "Cancel") : '') : _csBack(`showCourseSelector('${groupId}')`, "← Back");
  }

  document.body.insertAdjacentHTML('beforeend', _csOverlayShell(html, breadcrumb));
}

// Single fallback for when no stream is set (all subjects together)
// PATCHED (phase-2 wiring): stream.subjects no longer exists post-split;
// resolve stream.subjectIds through subjects-bridge.js's SUBJECT_BY_ID.
const SUBJECTS_CBSE11 = Object.values(CBSE11_STREAMS).flatMap(s=>_subjectsFromIds(s.subjectIds)).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i);
const SUBJECTS_CBSE12 = Object.values(CBSE12_STREAMS).flatMap(s=>_subjectsFromIds(s.subjectIds)).filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i);

const COURSE_SETS = {
  nfsu:    { label:"🎓 NFSU — B.Sc. LL.B. Sem II", subjects: SUBJECTS_NFSU },
  nfsu1:   { label:"🎓 NFSU — B.Sc. LL.B. Sem I", subjects: SUBJECTS_NFSU1 },
  nfsu8:   { label:"🎓 NFSU — B.Sc. LL.B. Sem VIII", subjects: SUBJECTS_NFSU8 },
  nfsu6:   { label:"🎓 NFSU — B.Sc. LL.B. Sem VI", subjects: SUBJECTS_NFSU6 },
  nfsu5:   { label:"🎓 NFSU — B.Sc. LL.B. Sem V", subjects: SUBJECTS_NFSU5 },
  nfsu4:   { label:"🎓 NFSU — B.Sc. LL.B. Sem IV", subjects: SUBJECTS_NFSU4 },
  nfsu3:   { label:"🎓 NFSU — B.Sc. LL.B. Sem III", subjects: SUBJECTS_NFSU3 },
  jee:     { label:"📐 JEE (Mains & Advanced)", subjects: SUBJECTS_JEE },
  neet:    { label:"🧬 NEET UG", subjects: SUBJECTS_NEET },
  cbse10:  { label:"📚 CBSE — Class 10", subjects: SUBJECTS_CBSE10 },
  cbse11:  { label:"📗 CBSE — Class 11", subjects: SUBJECTS_CBSE11 },
  cbse12:  { label:"🎓 CBSE — Class 12", subjects: SUBJECTS_CBSE12 },
};

const hiddenCourses = applyOverrides(COURSE_TREE, COURSE_SETS, { ...Object.fromEntries(Object.entries(CBSE11_STREAMS).map(([k,v])=>["11"+k,v])), ...Object.fromEntries(Object.entries(CBSE12_STREAMS).map(([k,v])=>["12"+k,v])) });
SITE_TREE.splice(0, SITE_TREE.length, ...COURSE_TREE.filter(g => IS_NFSU ? g.id === 'nfsu_group' : g.id !== 'nfsu_group'));

CourseSelectorShared.activeCourse = localStorage.getItem("activeCourse") || null; // null = not selected yet
if (hiddenCourses.has(CourseSelectorShared.activeCourse)) CourseSelectorShared.activeCourse = null;
if (localStorage.getItem("proCourse")) CourseSelectorShared.activeCourse = localStorage.getItem("proCourse");
if (CourseSelectorShared.activeCourse && CourseSelectorShared.activeCourse.startsWith('nfsu') !== IS_NFSU) {
  CourseSelectorShared.activeCourse = IS_NFSU ? 'nfsu3' : null;
}

function getSubjects(){
  const list = rawSubjects();
  list.forEach(applyOfficialUnits); // same topic list on every screen
  return list;
}

function rawSubjects(){
  if(!CourseSelectorShared.activeCourse || CourseSelectorShared.activeCourse === "nfsu") return SUBJECTS_NFSU;
  if(CourseSelectorShared.activeCourse === "nfsu1") return SUBJECTS_NFSU1;
  if(CourseSelectorShared.activeCourse === "nfsu3") return SUBJECTS_NFSU3;
  if(CourseSelectorShared.activeCourse === "nfsu4") return SUBJECTS_NFSU4;
  if(CourseSelectorShared.activeCourse === "nfsu5") return SUBJECTS_NFSU5;
  if(CourseSelectorShared.activeCourse === "nfsu6") return SUBJECTS_NFSU6;
  if(CourseSelectorShared.activeCourse === "nfsu8") return SUBJECTS_NFSU8;
  if(CourseSelectorShared.activeCourse === "cbse10") return SUBJECTS_CBSE10;
  if(CourseSelectorShared.activeCourse === "cbse11") return getCbse11Subjects().length ? getCbse11Subjects() : SUBJECTS_CBSE11;
  if(CourseSelectorShared.activeCourse === "cbse12") return getCbse12Subjects().length ? getCbse12Subjects() : SUBJECTS_CBSE12;
  return COURSE_SETS[CourseSelectorShared.activeCourse]?.subjects || SUBJECTS_NFSU;
}

function switchCourse(courseId){
  const lock = localStorage.getItem("proCourse");
  if(lock && courseId !== lock){ window.showToast?.("Your Pro plan is for one course. You can't switch while it is active.", "error"); return; }
  CourseSelectorShared.activeCourse = courseId;
  localStorage.setItem("activeCourse", courseId);
  localStorage.setItem("courseChosen", "1");
  // [FIX] Load per-course studyLog and hoursToday for the new course
  try{ state.studyLog = JSON.parse(localStorage.getItem("studyLog_"+courseId)||"null") || {}; }catch(e){ state.studyLog={}; }
  try{ state.hoursToday = parseFloat(localStorage.getItem("hoursToday_"+courseId)||"0")||0; }catch(e){ state.hoursToday=0; }
  // History API: update URL to /course/<id> and update meta tags
  history.pushState({view: 'course:'+courseId}, '', '/course/'+courseId);
  CourseRuntime._updatePageMeta('course:'+courseId);
  // Reset active subject to first subject of new course
  const subs = getSubjects();
  state.activeSubject = subs[0]?.id || "cpp";
  document.getElementById("course-selector-overlay")?.remove();
  // If NFSU/CBSE selected while on neetjee view, go to dashboard
  if((courseId === 'nfsu' || courseId === 'nfsu1' || courseId === 'nfsu3' || courseId === 'nfsu4' || courseId === 'nfsu5' || courseId === 'nfsu6' || courseId === 'nfsu8' || courseId === 'cbse10' || courseId === 'cbse11' || courseId === 'cbse12') && state.view === 'neetjee') state.view = 'dashboard';
  // Reload admin materials for the new course
  if(AppStateShared.db && AppStateShared.currentUser) CourseRuntime.loadAdminMaterials().then(()=>CourseRuntime.render());
  clearTimeout(S._timer); S._timer=setTimeout(pushToFirebase,1200);
  CourseRuntime.switchView(state.view);
  showToast("✅ Course switched to " + COURSE_SETS[courseId]?.label, "success");
  CourseRuntime.spawnStars();
}

function renderCourseSelector(){ showCourseSelector(); } // legacy alias


export { CBSE11_STREAMS, CBSE12_STREAMS, COURSE_SETS, COURSE_TREE, SUBJECTS_CBSE11, SUBJECTS_CBSE12, _csBreadcrumb, _csBtn, _csOverlayShell, getCbse11Subjects, getCbse12Subjects, getSubjects, renderCbse12StreamSelector, renderCourseSelector, showCourseSelector, switchCbse11Stream, switchCbse12Stream, switchCourse };

if (typeof window !== "undefined") {
  Object.assign(window, { CBSE11_STREAMS, CBSE12_STREAMS, COURSE_SETS, COURSE_TREE, SUBJECTS_CBSE11, SUBJECTS_CBSE12, _csBreadcrumb, _csBtn, _csOverlayShell, getCbse11Subjects, getCbse12Subjects, getSubjects, renderCbse12StreamSelector, renderCourseSelector, showCourseSelector, switchCbse11Stream, switchCbse12Stream, switchCourse });
}
