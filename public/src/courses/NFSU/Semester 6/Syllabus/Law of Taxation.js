// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_TAX = {
  "id": "s6-tax",
  "name": "Law of Taxation",
  "code": "SLBSL-S6-P3",
  "exam": "",
  "color": "#FFD166",
  "icon": "💰",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Vinod Singhania and Kapil Singhania, Direct Tax Law and Practice",
    "V. S. Datey, GST Ready Reckoner",
    "Vivek Laddha and Pooja Patwari, GST, Taxmann"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Basic Concepts of Taxation",
      "topics": [
        "Tax, fee, cess, evasion, avoidance; direct and indirect tax",
        "Constitutional provisions and canons of taxation",
        "Income, assessee, person, previous year, assessment year",
        "Residential status and incidence of tax"
      ]
    },
    {
      "id": "u2",
      "name": "Income from Salary and House Property",
      "topics": [
        "Basis of charge; allowances, perquisites, profits in lieu of salary, deductions",
        "House property: basis of charge, let-out and self-occupied property, Section 24 deduction"
      ]
    },
    {
      "id": "u3",
      "name": "Capital Gains and Income from Other Sources",
      "topics": [
        "Capital assets, transfer, computation, types of capital gain",
        "Profits and gains of business or profession; other sources; taxation of gifts; disallowances"
      ]
    },
    {
      "id": "u4",
      "name": "Goods and Services Tax",
      "topics": [
        "Introduction, benefits, constitutional amendment",
        "Meaning and scope of supply; levy of GST; composite and mixed supply"
      ]
    }
  ]
};

export { SUBJECT_S6_TAX };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_TAX });
}
