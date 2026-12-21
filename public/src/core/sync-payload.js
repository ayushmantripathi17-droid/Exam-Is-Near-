// public/src/core/sync-payload.js — pure helpers for the study_tracker cloud push (unit-tested).
//
// Each course keeps its own copy of the course-specific fields under "<field>_<courseId>". A push
// writes ONLY the fields it sends (setDoc with mergeFields), so syncing from one course or device can
// never erase another course's "_<courseId>" copies. The unsuffixed fields are the shared/legacy
// fallback and are last-writer-wins by design.
export const PER_COURSE_FIELDS = [
  "studyLog", "hoursToday", "quizLog", "flashLog", "flashDecks",
  "njMistakes", "njSRSCards", "njDiffMap", "pomSubjectHours",
];

export function addPerCourseKeys(data, course) {
  if (!course) return data;
  for (const f of PER_COURSE_FIELDS) if (data[f] !== undefined) data[`${f}_${course}`] = data[f];
  return data;
}

// Exactly the top-level fields being written (what setDoc's mergeFields should receive).
export const mergeFieldsFor = (data) => Object.keys(data);
