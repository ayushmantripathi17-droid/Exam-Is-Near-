// Source: NFSU School of Law syllabus (Semester IV)
const SUBJECT_S4_SPECIFIC = {
  "id": "s4-specific",
  "name": "Law of Specific Contract",
  "code": "SLBSL-S4-P4",
  "exam": "",
  "color": "#06D6A0",
  "icon": "📑",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Mulla, The Indian Contract Act, Lexis Nexis",
    "Pollock and Mulla, Partnership and Sale of Goods Act",
    "Avtar Singh, Law of Contract and Specific Relief",
    "S. Krishnamurthi Aiyar, Law Relating to the Negotiable Instruments Act"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Contracts of Indemnity and Guarantee",
      "topics": [
        "Indemnity: meaning, rights of the indemnity holder, commencement of indemnifier's liability",
        "Guarantee: meaning and features; difference from indemnity",
        "Nature and extent of surety's liability; continuing guarantee and its revocation",
        "Rights of surety against principal debtor, creditor and co-surety"
      ]
    },
    {
      "id": "u2",
      "name": "Contracts of Bailment and Pledge",
      "topics": [
        "Bailment: definition, essentials, duties of bailor and bailee",
        "Rights of bailee; general and particular lien; rights and duties of finder of goods",
        "Pledge: definition, distinction from bailment, rights of pledgee",
        "Pledging of goods by non-owners"
      ]
    },
    {
      "id": "u3",
      "name": "Contracts of Agency",
      "topics": [
        "Meaning and essentials of agency",
        "Kinds of agents: auctioneers, brokers, del credere agents",
        "Extent of agent's authority: actual, apparent, in emergency",
        "Duties of agent; termination of agency"
      ]
    },
    {
      "id": "u4",
      "name": "Special Contractual Transactions: Partnership, Negotiable Instruments and Sale of Goods",
      "topics": [
        "Partnership: mutual agency, registration and effect of non-registration, relations of partners, authority, dissolution; LLP Act, 2009",
        "Sale of Goods: essentials, conditions and warranties, caveat emptor and exceptions, unpaid seller's rights",
        "Negotiable Instruments Act, 1881: kinds, parties and liabilities, crossing of cheques",
        "Dishonour of negotiable instruments; dishonour of cheques (criminal liability)"
      ]
    }
  ]
};

export { SUBJECT_S4_SPECIFIC };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S4_SPECIFIC });
}
