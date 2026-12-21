// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_CORPFIN = {
  "id": "s8-corpfin",
  "name": "Law on Corporate and Project Finance",
  "code": "SL-BSL-S8-EIIC-P8",
  "exam": "",
  "color": "#FFD166",
  "icon": "🏦",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Brealey, Myers and Allen, Principles of Corporate Finance, McGraw Hill",
    "Yescombe and Farquharson, Public-Private Partnerships for Infrastructure",
    "Piyush Joshi, Law Relating to Infrastructure Projects"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Introduction",
      "topics": [
        "Scope of corporate finance; investment, financing and dividend decisions",
        "Legal framework; sources: equity, debt and hybrid instruments",
        "Financial markets and institutions"
      ]
    },
    {
      "id": "u2",
      "name": "Equity and Debt Financing",
      "topics": [
        "Nature and kinds of shares; public issue and prospectus; SEBI guidelines",
        "Transfer, transmission, surrender and forfeiture; buy-back; shares at premium and discount; differential voting rights",
        "Financial reporting, statutory audit, remedies for financial fraud; due diligence under Sections 42 and 62",
        "Debentures and bonds; SARFAESI Act and RDDBFI Act"
      ]
    },
    {
      "id": "u3",
      "name": "Project Finance",
      "topics": [
        "Infrastructure finance: sources, modes and instruments",
        "Sectoral regulators; RBI, SEBI and Companies Act on project finance structures",
        "PPP models, concession agreements, PPP Appraisal Committee, 2006"
      ]
    },
    {
      "id": "u4",
      "name": "Emerging Trends in Corporate Finance and Law",
      "topics": [
        "Start-ups and venture capital; Start-up India; SAFE instruments",
        "ESG financing, green bonds and sustainable finance",
        "Fintech, cryptocurrencies, blockchain; RBI and SEBI digital finance rules; FDI laws"
      ]
    }
  ]
};

export { SUBJECT_S8_CORPFIN };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_CORPFIN });
}
