// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_ECONOFF = {
  "id": "s8-econoff",
  "name": "Economic Offences",
  "code": "SLBBL-S8-EIC-P7",
  "exam": "",
  "color": "#EF476F",
  "icon": "💸",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Shailesh Kumar Singh, White Collar Crimes (2014)",
    "Nuzhat Parveen Khan, Law Relating to Socio-Economic Offence (2018)",
    "M. L. Tannan, Banking Law and Practice in India, Lexis Nexis"
  ],
  "cases": [
    "Harshad Mehta Securities Scam (1992)",
    "2G Spectrum Scam (2011)",
    "Anil Bhavarlal Jain v. State of Maharashtra (2013)",
    "PNB Fraud Case (2018)"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to Economic Offences",
      "topics": [
        "Meaning and evolution; mens rea, nature of liability and sentencing policy",
        "Impact on the economy; types and modus operandi: hawala, counterfeit currency, financial and tax fraud, corruption",
        "Economic offences compared with traditional crimes"
      ]
    },
    {
      "id": "u2",
      "name": "International Scenario",
      "topics": [
        "Transnational economic offences; UN Convention against Transnational Organized Crime, 2000",
        "Role of the IMF, INTERPOL, IBRD and the Financial Action Task Force (FATF)"
      ]
    },
    {
      "id": "u3",
      "name": "Legal and Regulatory Framework in India",
      "topics": [
        "Bharatiya Nyaya Sanhita, 2023; FEMA, 1999; Prevention of Money Laundering Act, 2002",
        "SARFAESI, 2002 and IBC, 2016; Banking Regulation Act, 1949; Negotiable Instruments Act",
        "Fugitive Economic Offenders Act, 2018",
        "Santhanam Committee (1962), Grover Commission (1970), Chakraborty Committee (1971)"
      ]
    },
    {
      "id": "u4",
      "name": "Role of Agencies in India",
      "topics": [
        "Enforcement Directorate, Economic Offences Wing and CID",
        "Fitch, CRISIL and CIBIL",
        "Central Economic Intelligence Bureau (CEIB)"
      ]
    }
  ]
};

export { SUBJECT_S8_ECONOFF };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_ECONOFF });
}
