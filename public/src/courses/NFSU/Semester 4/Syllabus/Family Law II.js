// Source: NFSU School of Law syllabus (Semester IV)
const SUBJECT_S4_FAMILY2 = {
  "id": "s4-family2",
  "name": "Family Law II",
  "code": "SLBSL-S4-P2",
  "exam": "",
  "color": "#F72585",
  "icon": "👪",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Saxena, Poonam Pradhan, Family Law Lectures: Family Law II, Lexis Nexis",
    "Mulla, Principles of Mohammedan Law, Lexis Nexis"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Joint Family and Coparcenary",
      "topics": [
        "Joint Family: concept, essentials and requirements",
        "Coparcenary property: meaning and classification; Mitakshara and Dayabhaga coparcenary; formation and incidents",
        "Karta: position, powers, privileges and obligations",
        "Alienation of property: separate and coparcenary; debts: pious obligation and antecedent debt"
      ]
    },
    {
      "id": "u2",
      "name": "Succession and Inheritance under Personal Laws I",
      "topics": [
        "Historical perspective",
        "Hindu Succession Act, 1956: general principles of inheritance",
        "Devolution of interest in coparcenary property",
        "Succession to property of a Hindu male and a Hindu female dying intestate",
        "Classification of heirs: Shia and Sunni"
      ]
    },
    {
      "id": "u3",
      "name": "Succession and Inheritance under Personal Laws II",
      "topics": [
        "General rules of succession",
        "Disqualifications relating to succession",
        "General rules of exclusion",
        "Law relating to Wills: capacity, subject matter",
        "Law relating to Gifts: meaning and essentials"
      ]
    },
    {
      "id": "u4",
      "name": "Family Courts and Miscellaneous",
      "topics": [
        "Family Courts Act, 1984: constitution, powers and functions",
        "Administration of gender justice through Family Courts",
        "Uniform Civil Code: religious pluralism, impediments to formulation",
        "Family and its changing patterns"
      ]
    }
  ]
};

export { SUBJECT_S4_FAMILY2 };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S4_FAMILY2 });
}
