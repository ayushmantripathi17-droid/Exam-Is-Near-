// Source: NFSU School of Law syllabus (Semester 5)
const SUBJECT_S5_BSA = {
  "id": "s5-bsa",
  "name": "Bhartiya Sakshya Adhiniyam",
  "code": "SLBSL-S5-P3",
  "exam": "",
  "color": "#EF476F",
  "icon": "⚖️",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Ratan Lal and Dheeraj Lal, The Law of Evidence, Lexis Nexis",
    "Batuk Lal, Law of Evidence, Central Law Agency",
    "Avtar Singh, Principles of the Law of Evidence, Central Law Publications"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction and Relevancy of Facts",
      "topics": [
        "Overview and importance of evidence in legal proceedings",
        "Relevancy of facts (Sections 3-14): motive, preparation, previous or subsequent conduct",
        "Admissions and confessions; statements by persons who cannot be called as witnesses",
        "Opinion and character evidence (Sections 39-50); role of expert opinion"
      ]
    },
    {
      "id": "u2",
      "name": "Modes of Proof",
      "topics": [
        "Facts which need not be proved: judicial notice, admitted facts",
        "Oral evidence; directness requirement",
        "Documentary evidence: primary and secondary, electronic records (Section 63), presumptions",
        "Exclusion of oral by documentary evidence (Sections 94-103)"
      ]
    },
    {
      "id": "u3",
      "name": "Burden of Proof and Estoppel",
      "topics": [
        "Burden of proof (Sections 104-120) and presumptions",
        "Estoppel (Sections 121-123): contexts, rights and limitations"
      ]
    },
    {
      "id": "u4",
      "name": "Witnesses and Examination of Witnesses",
      "topics": [
        "Competency of witnesses; privileged communications (Sections 124-132)",
        "Examination-in-chief, cross-examination, re-examination (Sections 140-168)",
        "Impeaching and corroborating testimony",
        "Improper admission and rejection of evidence (Section 169)"
      ]
    }
  ]
};

export { SUBJECT_S5_BSA };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S5_BSA });
}
