// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_TRANSPORT = {
  "id": "s8-transport",
  "name": "Law on Transportation",
  "code": "SL-BSL-S8-EIIB-P8",
  "exam": "",
  "color": "#8338EC",
  "icon": "🚚",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Talat Fatima, Transport Law in India, Kluwer",
    "Gargi Rajvanshi, Transportation Law, Lexis Nexis",
    "John Wilson, Carriage of Goods by Sea"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Law relating to Road Transportation",
      "topics": [
        "Motor Vehicles Act, 1988 (transport of goods); Carriage by Road Act, 2007",
        "National Highways Act, 1956; NHAI Act, 1988; TIR Convention, 1975"
      ]
    },
    {
      "id": "u2",
      "name": "Law relating to Air Transportation",
      "topics": [
        "Warsaw Convention, 1929; Hague Protocol, 1955; Montreal Convention, 1999",
        "Airports Authority of India Act, 1994"
      ]
    },
    {
      "id": "u3",
      "name": "Maritime Law and Transportation",
      "topics": [
        "UN Convention on the Law of the Sea, 1982",
        "Carriage of Goods by Sea Act, 1925; Merchant Shipping Act, 1958"
      ]
    },
    {
      "id": "u4",
      "name": "International Maritime Conventions",
      "topics": [
        "Hague-Visby Rules",
        "Hamburg Rules",
        "Rotterdam Rules"
      ]
    }
  ]
};

export { SUBJECT_S8_TRANSPORT };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_TRANSPORT });
}
