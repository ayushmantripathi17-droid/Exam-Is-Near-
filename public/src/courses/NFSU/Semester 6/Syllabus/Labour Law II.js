// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_LABOUR2 = {
  "id": "s6-labour2",
  "name": "Labour Law II",
  "code": "SLBSL-S6-P4",
  "exam": "",
  "color": "#F72585",
  "icon": "👷",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Labour Laws covering the four Labour Codes, Commercial Law Publishers, 2020",
    "Taxmann's New Labour and Industrial Laws"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Social Security and Labour Welfare",
      "topics": [
        "Concept of social security; India before and after Independence",
        "Constitution and social security; ILO on social security"
      ]
    },
    {
      "id": "u2",
      "name": "Social Security Legislations",
      "topics": [
        "Code on Social Security, 2020: scope, definitions (gig, platform, home-based workers)",
        "EPF, ESIC, gratuity, maternity benefit, employee compensation",
        "Building and construction workers; unorganised, gig and platform workers; offences and penalties"
      ]
    },
    {
      "id": "u3",
      "name": "Occupational Safety, Health and Working Conditions Code, 2020",
      "topics": [
        "Scope, definitions, registration of establishments, duties of employers and employees",
        "Safety, welfare provisions, hours of work and leave, inspector-cum-facilitators",
        "Contract labour, inter-state migrant workers, factories; offences and penalties",
        "Pension Fund Regulatory and Development Authority Act, 2013; Shops and Establishments"
      ]
    },
    {
      "id": "u4",
      "name": "Legal Protection to Marginalised Groups",
      "topics": [
        "Bonded Labour System (Abolition) Act, 1976",
        "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986",
        "Sexual Harassment of Women at Workplace Act, 2013"
      ]
    }
  ]
};

export { SUBJECT_S6_LABOUR2 };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_LABOUR2 });
}
