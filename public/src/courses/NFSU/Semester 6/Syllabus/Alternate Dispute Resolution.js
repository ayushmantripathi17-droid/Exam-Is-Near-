// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_ADR = {
  "id": "s6-adr",
  "name": "Alternate Dispute Resolution",
  "code": "SLBSL-S6-P2",
  "exam": "",
  "color": "#06D6A0",
  "icon": "🤝",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Arbitration and Conciliation Act, 1996 (as amended in 2015)",
    "Section 89, Code of Civil Procedure; Legal Services Authorities Act, 1987",
    "P. C. Markanda, Law Relating to Arbitration and Conciliation, Lexis Nexis"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to ADR",
      "topics": [
        "Litigation, arbitration, conciliation, mediation and negotiation compared",
        "Need for alternatives to the formal system; development of mediation in India",
        "Afcons Infrastructure Ltd. v. Cherian Varkey Construction Co. P. Ltd. (2010)",
        "Communication: verbal and non-verbal, one-way and two-way"
      ]
    },
    {
      "id": "u2",
      "name": "Negotiation",
      "topics": [
        "Negotiation styles and strategies; negotiation exercise",
        "Negotiating techniques; eight critical mistakes; being assertive",
        "The art of negotiating; the seven elements of negotiation"
      ]
    },
    {
      "id": "u3",
      "name": "Conciliation and Mediation",
      "topics": [
        "Mediation/conciliation versus other ADR; mediator skills and roles",
        "Stages: opening statements, joint session, caucus, final negotiation",
        "Closure, silence and apology, handling emotions and impasse, drafting the agreement",
        "Ethical dilemmas in mediation; simulation exercises"
      ]
    },
    {
      "id": "u4",
      "name": "Arbitration",
      "topics": [
        "Process of arbitration; difference from other ADR; drafting arbitration clauses",
        "Arbitration and Conciliation Act, 1996 and recent amendments",
        "International rules on ADR; online dispute resolution (ODR)"
      ]
    }
  ]
};

export { SUBJECT_S6_ADR };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_ADR });
}
