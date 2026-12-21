// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_POLICE = {
  "id": "s8-police",
  "name": "Police Law and Administration",
  "code": "SL-BSL-S8-HIIB-PS",
  "exam": "",
  "color": "#06D6A0",
  "icon": "👮",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Prakash Singh, The Struggle for Police Reforms in India, Rupa, 2022",
    "S. R. Myneni, Prison Administration, New Era Law Publication",
    "S. R. Myneni, Penology and Victimology, Allahabad Law Agency"
  ],
  "cases": [
    "Prakash Singh v. Union of India (2006) 8 SCC 1",
    "Vineet Narain v. Union of India, AIR 1998 SC 889",
    "Arnesh Kumar v. State of Bihar (2014)",
    "Lalita Kumari v. Government of U.P. (2013)",
    "Sunil Batra (II) v. Delhi Administration, AIR 1979 SC 1369",
    "Sheela Barse v. State of Maharashtra, AIR 1983 SC 378"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction",
      "topics": [
        "Emergence, history and evolution of police: global and Indian perspectives",
        "Functions and duties of police",
        "Comparative police systems: UK and Scotland Yard, USA (federal and state), France"
      ]
    },
    {
      "id": "u2",
      "name": "The Police Organization in India",
      "topics": [
        "Hierarchy and types of police forces; functions, duties and powers",
        "Challenges: impact of the new criminal laws, law and order, investigation, crime scene management",
        "Human resources and vacancies; modernization; women police",
        "Police Act, 1861 compared with the Model Police Act, 2024 (Mooshahary Committee)"
      ]
    },
    {
      "id": "u3",
      "name": "Police and Prison Administration",
      "topics": [
        "Correctional administration in India; organizational framework of prisons",
        "Prison laws: Prisons Act, Prisoners Act, Transfer of Prisoners Act, Juvenile Justice Act, Criminal Procedure (Identification) Act, 2022, Model Prison Manuals",
        "International perspectives: UN conventions on prisoners' rights, Standard Minimum Rules, CAT"
      ]
    },
    {
      "id": "u4",
      "name": "Prison Reforms in India",
      "topics": [
        "Challenges before the Indian prison system",
        "Committees and reports: Malimath Committee, Law Commission of India",
        "Humanization of prisons"
      ]
    }
  ]
};

export { SUBJECT_S8_POLICE };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_POLICE });
}
