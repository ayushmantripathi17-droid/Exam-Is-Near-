// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_ADMIN = {
  "id": "s8-admin",
  "name": "Administrative Law",
  "code": "SL-BSL-S8-P2",
  "exam": "",
  "color": "#4361EE",
  "icon": "🏛️",
  "lawRef": true,
  "credits": 4,
  "books": [
    "M. P. Jain and S. N. Jain, Principles of Administrative Law (rev. Amita Dhanda)",
    "I. P. Massey, Administrative Law",
    "S. P. Sathe, Administrative Law"
  ],
  "cases": [
    "Maneka Gandhi v. Union of India (1978)",
    "A. K. Kraipak v. Union of India, AIR 1970 SC 150",
    "In re Delhi Laws Act, AIR 1951 SC 332",
    "Associated Provincial Picture Houses v. Wednesbury Corporation (1947)",
    "Rupa Ashok Hurra v. Ashok Hurra, AIR 2002 SC 1771"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Nature and Scope of Administrative Law",
      "topics": [
        "Definition and scope; Dicey's Rule of Law; separation of powers",
        "Delegated legislation: meaning, growth, conditional legislation, permissible limits of delegation",
        "Judicial, legislative and procedural control; General Clauses Act, 1897, Sections 20-24"
      ]
    },
    {
      "id": "u2",
      "name": "Administrative Discretion and Principles of Natural Justice",
      "topics": [
        "Meaning of discretion; judicial review of its conferment and exercise",
        "Grounds: mala fides, unreasonableness, improper purpose, irrelevant considerations, non-application of mind",
        "Natural justice: rule against bias, fair hearing, notice, cross-examination, legal representation, speaking orders",
        "Effect of non-observance; supply of enquiry report"
      ]
    },
    {
      "id": "u3",
      "name": "Judicial Review",
      "topics": [
        "Review and appeal; Articles 32, 136, 226 and 227",
        "Writs: certiorari, mandamus, prohibition, habeas corpus, quo warranto",
        "Jurisdictional errors; errors of law apparent on the face of the record; no-evidence rule",
        "Ouster clauses; curative petition"
      ]
    },
    {
      "id": "u4",
      "name": "Right to Information, Tribunals and Regulatory Agencies",
      "topics": [
        "Right to Information Act, 2005: scope, obligations, grounds of refusal",
        "Tribunals: Articles 323A and 323B; Administrative Tribunals Act, 1985",
        "Commissions of Inquiry Act, 1952; Central Vigilance Commission",
        "Regulators: SEBI, TRAI, IRDA, Competition Commission; the institution of Ombudsman"
      ]
    }
  ]
};

export { SUBJECT_S8_ADMIN };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_ADMIN });
}
