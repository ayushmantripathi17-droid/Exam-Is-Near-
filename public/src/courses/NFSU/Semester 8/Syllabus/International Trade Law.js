// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_TRADE = {
  "id": "s8-trade",
  "name": "International Trade Law",
  "code": "SL-BSL-S8-HIIIC-P6",
  "exam": "",
  "color": "#EF476F",
  "icon": "🚢",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Raj Bhala, International Trade Law",
    "Guzman and Pauwelyn, International Trade Law",
    "John H. Jackson, The Jurisprudence of GATT and the WTO"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Foundations of International Trade Law",
      "topics": [
        "Evolution and rationale; MFN, national treatment, reciprocity",
        "WTO: origin, structure and functions; GATT 1994",
        "WTO agreements, FTAs, customs unions and economic communities"
      ]
    },
    {
      "id": "u2",
      "name": "Key WTO Agreements and Trade Disciplines",
      "topics": [
        "GATT: tariff and non-tariff barriers; Articles XX and XXI exceptions",
        "GATS: modes of supply, market access and national treatment",
        "TRIPS and access to medicines; trade remedies: anti-dumping, countervailing duties, safeguards"
      ]
    },
    {
      "id": "u3",
      "name": "Dispute Resolution and Compliance",
      "topics": [
        "WTO dispute settlement: consultations, panel, Appellate Body",
        "Landmark disputes: Shrimp-Turtle, US-Steel, India-Solar Panels",
        "Trade sanctions, countermeasures, Trade Policy Review Mechanism"
      ]
    },
    {
      "id": "u4",
      "name": "Emerging Issues",
      "topics": [
        "Trade and development: special and differential treatment",
        "Trade and sustainability; digital trade and e-commerce",
        "Protectionism, trade wars and WTO reform"
      ]
    }
  ]
};

export { SUBJECT_S8_TRADE };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_TRADE });
}
