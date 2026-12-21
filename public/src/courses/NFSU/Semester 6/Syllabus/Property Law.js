// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_PROPERTY = {
  "id": "s6-property",
  "name": "Property Law",
  "code": "SLBSL-S6-P1",
  "exam": "",
  "color": "#8338EC",
  "icon": "🏠",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Mulla, The Transfer of Property Act, Lexis Nexis",
    "V. P. Sarathi, Law of Transfer of Property, EBC",
    "Poonam Pradhan Saxena, Property Law, Lexis Nexis"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Concepts and Transfer of Property by Act of Parties (Sections 1 to 9)",
      "topics": [
        "Meaning and kinds of property; role of property rights; doctrine of notice",
        "Meaning of transfer; properties which may be transferred; essentials of a valid transfer",
        "Operation and method of transfer; effect of non-payment of stamp duty and non-registration"
      ]
    },
    {
      "id": "u2",
      "name": "Conditions and Restrictions on Transfer",
      "topics": [
        "Restraints on enjoyment; defeating insolvency or assignability",
        "Transfers to unborn persons; rule against perpetuity and accumulation of income",
        "Vested and contingent interests; conditions precedent and subsequent; doctrine of election and apportionment"
      ]
    },
    {
      "id": "u3",
      "name": "General Principles of Transfer of Immovable Property (Sections 38 to 53A)",
      "topics": [
        "Doctrine of holding out; feeding the grant by estoppel",
        "Doctrine of priority; lis pendens",
        "Fraudulent transfer; doctrine of part performance"
      ]
    },
    {
      "id": "u4",
      "name": "Transactions under the Transfer of Property Act, 1882",
      "topics": [
        "Sales and exchanges (Sections 54-57, 118-121)",
        "Mortgages (Sections 58-98): types, rights and liabilities, marshalling",
        "Leases (Sections 105-117): essentials, rights and liabilities, forfeiture",
        "Gifts (Sections 122-129) and actionable claims (Sections 130-137)",
        "Easements Act, 1882 and licences"
      ]
    }
  ]
};

export { SUBJECT_S6_PROPERTY };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_PROPERTY });
}
