// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_GENDER = {
  "id": "s8-gender",
  "name": "Gender Justice and Feminist Jurisprudence",
  "code": "SL-BSL-S8-EIA-P7",
  "exam": "",
  "color": "#F72585",
  "icon": "⚧️",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Kalpana Kannabiran (ed.), Women and Law: Critical Feminist Perspectives, Sage",
    "Flavia Agnes, Law and Gender Inequality, OUP",
    "Hilaire Barnett, Introduction to Feminist Jurisprudence, Cavendish"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Introduction",
      "topics": [
        "Meaning and theories of gender; sex versus gender; intersectionality",
        "Historical evolution of gender justice in India",
        "Liberal, radical, socialist and post-colonial feminisms; Dalit feminism, queer theory"
      ]
    },
    {
      "id": "u2",
      "name": "Gender and Legal Framework",
      "topics": [
        "Constitutional provisions: Articles 14, 15, 21, 23, 51A(e)",
        "Domestic Violence Act, 2005; Dowry Prohibition Act, 1961; Sexual Harassment of Women at Workplace Act, 2013",
        "Women workers in organised and unorganised sectors; gender-protective labour laws; property rights of women"
      ]
    },
    {
      "id": "u3",
      "name": "Global Perspectives and International Instruments",
      "topics": [
        "UDHR; Convention on the Political Rights of Women, 1954; CEDAW",
        "Declaration on Elimination of Discrimination against Women, 1967; SDGs and gender equality",
        "ILO conventions to protect women; comparative perspectives"
      ]
    },
    {
      "id": "u4",
      "name": "Emerging Issues in Gender Justice",
      "topics": [
        "LGBTQ+ rights and legal recognition",
        "Reproductive rights and access to healthcare",
        "Gender and technology: online harassment, privacy, AI, intersectional approaches"
      ]
    }
  ]
};

export { SUBJECT_S8_GENDER };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_GENDER });
}
