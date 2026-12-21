// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_DRAFT = {
  "id": "s8-drafting",
  "name": "Drafting Pleading and Conveyancing",
  "code": "SL-BSL-S8-P1",
  "exam": "",
  "color": "#8338EC",
  "icon": "✍️",
  "lawRef": true,
  "credits": 4,
  "books": [
    "C. K. Takwani, Mogha's Law of Pleadings in India, EBC",
    "R. N. Chaturvedi, Drafting, Pleading and Conveyancing, Central Law Publications",
    "R. D. Aggarwal, Pleadings and Practice, Eastern Law House"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Fundamentals of Drafting and Pleading",
      "topics": [
        "Principles of drafting: importance, qualities and techniques; structure and language of pleadings",
        "CPC: Order VI (Pleadings), Order VII (Plaint), Order VIII (Written Statement); amendment under Order VI Rule 17",
        "Complaints, affidavits and applications under the CPC"
      ]
    },
    {
      "id": "u2",
      "name": "Civil Pleadings and Contractual Drafting",
      "topics": [
        "Recovery suits, injunctions and specific performance; temporary injunctions (Order XXXIX); execution applications (Order XXI)",
        "NDAs, co-founders agreements, employment contracts, shareholder and subscription agreements, loan agreements, licensing contracts",
        "Drafting addenda and amendments to contracts"
      ]
    },
    {
      "id": "u3",
      "name": "Criminal Pleadings and Specialized Drafting",
      "topics": [
        "Complaints to Magistrates; bail and anticipatory bail applications; compounding of offences",
        "Technology transfer agreements, franchise agreements, intellectual property licensing"
      ]
    },
    {
      "id": "u4",
      "name": "Conveyancing and Negotiation",
      "topics": [
        "Sale deeds, lease deeds, gift deeds, wills and powers of attorney",
        "Registration, stamping and formalities under the Registration Act, 1908",
        "Contract negotiation strategies; client playbooks; managing contract disputes"
      ]
    }
  ]
};

export { SUBJECT_S8_DRAFT };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_DRAFT });
}
