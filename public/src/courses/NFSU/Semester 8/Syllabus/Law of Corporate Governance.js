// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_CORPGOV = {
  "id": "s8-corpgov",
  "name": "Law of Corporate Governance",
  "code": "SL-BSL-S8-HIC-P4",
  "exam": "",
  "color": "#118AB2",
  "icon": "🏢",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Deepankar Sharma, Law of Corporate Governance in India, Central Law Publications",
    "Vinod Kothari and Co., Corporate Governance, Lexis Nexis",
    "ICSI, Corporate Governance from Compliance to Excellence"
  ],
  "cases": [
    "Enron Scam",
    "WorldTel Scam",
    "Harshad Mehta Scam",
    "Satyam Scam",
    "Tata Sons v. Cyrus Mistry"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction",
      "topics": [
        "Concept, history and emergence of corporate governance",
        "Principles and objectives of good governance"
      ]
    },
    {
      "id": "u2",
      "name": "Nature and System of Corporate Governance",
      "topics": [
        "Theories and models; separation of ownership and control; agency cost",
        "Equitable treatment of shareholders",
        "Committees: Cadbury, Blue Ribbon, Kumar Mangalam Birla, Narayana Murthy, Uday Kotak; Clause 49"
      ]
    },
    {
      "id": "u3",
      "name": "Corporate Governance Compliance Requirements",
      "topics": [
        "Structure and composition of the board; functions under the Companies Act, 2013",
        "Non-executive and women directors; role of auditors",
        "Oppression and mismanagement"
      ]
    },
    {
      "id": "u4",
      "name": "Corporate Governance and Securities Markets",
      "topics": [
        "Scams: Enron, WorldTel, Harshad Mehta, Satyam",
        "Insider trading regulations; governance ratings; SEBI (LODR) Regulations, 2015",
        "Corporate social responsibility; whistle-blower protection"
      ]
    }
  ]
};

export { SUBJECT_S8_CORPGOV };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_CORPGOV });
}
