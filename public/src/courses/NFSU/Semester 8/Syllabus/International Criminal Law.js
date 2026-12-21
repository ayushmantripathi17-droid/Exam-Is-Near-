// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_ICL = {
  "id": "s8-icl",
  "name": "International Criminal Law",
  "code": "SL-BSL-S8-HIIIB-P6",
  "exam": "",
  "color": "#FFD166",
  "icon": "🌐",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Manoj Kumar Singh, The International Criminal Court, Lexis Nexis, 2022",
    "Antonio Cassese, International Criminal Law, OUP",
    "Ilias Bantekas, International Criminal Law, Routledge"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to International Criminal Law",
      "topics": [
        "Historical examples: Nuremberg, Tokyo, Iraq, former Yugoslavia, Sierra Leone; foundations and theories",
        "International justice institutions: domestic, international, hybrid, mixed and regional courts",
        "Individual criminal responsibility: leadership accountability, Joint Criminal Enterprise, control theory"
      ]
    },
    {
      "id": "u2",
      "name": "The International Criminal Court (ICC)",
      "topics": [
        "Rome Statute, 1998; jurisdiction, trigger mechanism, complementarity",
        "Genocide, crimes against humanity, war crimes, crimes of aggression",
        "Challenges to the ICC; the ICC and global values: Kenya, Cote d'Ivoire, Sudan, Israel-Hamas, Russia-Ukraine"
      ]
    },
    {
      "id": "u3",
      "name": "Justice Process of the ICC",
      "topics": [
        "Pre-trial stage: detention, interim release, confirmation of charges, standard of proof",
        "Trial and appeal: evidence, judgement, sentence; roles of prosecution, defence, judges, victims and witnesses",
        "Prosecutorial discretion; amnesties and the interests of justice"
      ]
    },
    {
      "id": "u4",
      "name": "Analysis of Justice Institutions",
      "topics": [
        "Landmark judgements: Lubanga, ICTY, Special Court for Sierra Leone, ICTR, Al Mahdi, Katanga, Bemba",
        "Five core dilemmas: independence, impartiality, fairness, effectiveness, retributive and restorative justice"
      ]
    }
  ]
};

export { SUBJECT_S8_ICL };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_ICL });
}
