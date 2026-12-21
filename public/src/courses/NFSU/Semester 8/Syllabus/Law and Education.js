// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_EDU = {
  "id": "s8-edu",
  "name": "Law and Education",
  "code": "SLBSL-S8-HIIA-P5",
  "exam": "",
  "color": "#06D6A0",
  "icon": "🎓",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Florian Matthey-Prakash, The Right to Education in India, OUP",
    "M. P. Jain, Indian Constitutional Law, Lexis Nexis",
    "Surendra Malik and Sudeep Malik, Supreme Court on Education and Universities, EBC"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Human Right to Education",
      "topics": [
        "Role of education in human development",
        "International law: UDHR, ICESCR 1966, CEDAW, Pune Declaration on Education for Human Rights in Asia, 1999"
      ]
    },
    {
      "id": "u2",
      "name": "Constitutional Protections Relating to Education",
      "topics": [
        "Article 21 and Article 21A; 86th Amendment, 2002; Right to Education Act, 2009: salient features",
        "Articles 15, 29 and 30: backward classes, non-discrimination in admission, minority educational institutions",
        "Articles 41, 45, 46, 51A(k), 350A and the Seventh Schedule entries on education"
      ]
    },
    {
      "id": "u3",
      "name": "Legal and Policy Framework for Education in India",
      "topics": [
        "University Grants Commission Act, 1956; NCTE Act, 1993; Apprentices Act, 1961",
        "Rights of Persons with Disabilities Act, 2016: inclusive education",
        "National Education Policy, 2020: objectives, reforms and impact"
      ]
    },
    {
      "id": "u4",
      "name": "Role of Regulatory Bodies in Education",
      "topics": [
        "UGC, NCTE, NCERT: quality and standards",
        "AICTE, Bar Council of India and the medical commission in professional education"
      ]
    }
  ]
};

export { SUBJECT_S8_EDU };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_EDU });
}
