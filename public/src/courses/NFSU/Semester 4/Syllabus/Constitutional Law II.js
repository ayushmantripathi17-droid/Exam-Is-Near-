// Source: NFSU School of Law syllabus (Semester IV)
const SUBJECT_S4_CONST2 = {
  "id": "s4-const2",
  "name": "Constitutional Law II",
  "code": "SLBSL-S4-P1",
  "exam": "",
  "color": "#4361EE",
  "icon": "🏛️",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Jain, M. P., Constitutional Law of India, Lexis Nexis",
    "M. P. Singh, V. N. Shukla's The Constitution of India, EBC",
    "The Constitution of India, 1950 (Bare Act)",
    "Basu, D. D., Shorter Constitution of India"
  ],
  "units": [
    {
      "id": "u1",
      "name": "The Union and the State Executives",
      "topics": [
        "The President and the Vice-President",
        "The Governor; Council of Ministers at the Union and the State",
        "Discretionary powers and immunities of the President/Governor",
        "Power of pardon; ordinance-making power of the Governor/President"
      ]
    },
    {
      "id": "u2",
      "name": "Union Parliament and the State Legislature",
      "topics": [
        "Meaning of Bill, Ordinance, Statutes",
        "Composition, sessions and qualifications of members of Parliament and State Legislature",
        "Legislative procedure; different kinds of Bills in detail",
        "Parliamentary privileges"
      ]
    },
    {
      "id": "u3",
      "name": "Judiciary in the Country",
      "topics": [
        "Supreme Court, High Court, District Court",
        "Appointment and removal of judges",
        "Original and appellate jurisdiction of the Supreme Court",
        "Contempt proceedings"
      ]
    },
    {
      "id": "u4",
      "name": "Services under the Union and the State",
      "topics": [
        "Basic Structure Doctrine; Doctrine of Pleasure",
        "Constitutional safeguards for civil servants",
        "Emergency provisions",
        "Amendment of the Constitution"
      ]
    }
  ]
};

export { SUBJECT_S4_CONST2 };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S4_CONST2 });
}
