// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_DIGITAL = {
  "id": "s8-digital",
  "name": "Digital Evidence and Investigation",
  "code": "SL-BSL-S8-HIB-P4",
  "exam": "",
  "color": "#EF476F",
  "icon": "💾",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Yuvraj P. Narvankar, Electronic Evidence in the Courtroom: A Lawyer's Manual",
    "Eoghan Casey, Digital Evidence and Computer Crime",
    "Lucas Mahler, The Digital Forensics Handbook"
  ],
  "cases": [],
  "units": [
    {
      "id": "u1",
      "name": "Introduction",
      "topics": [
        "Nature, scope and concept of digital evidence; types and sources",
        "Digital evidence in oral and documentary form",
        "Relevancy, admissibility and probative value; burden of proof",
        "Judicial approaches; international trends; national and international legal framework"
      ]
    },
    {
      "id": "u2",
      "name": "Legal Aspects of Electronic Evidence",
      "topics": [
        "Components: emails, logs, social media, encrypted data, IoT devices",
        "Admissibility: Section 63 of the Bharatiya Sakshya Adhiniyam, 2023 and its compliances",
        "Section 79A of the IT Act, 2000; certification and technical authenticity",
        "Challenges: tampering, metadata and procedural lapses"
      ]
    },
    {
      "id": "u3",
      "name": "Investigation and Handling of Digital Evidence",
      "topics": [
        "Cyber crimes and digital evidence; non-cyber crimes; duties of the investigating officer",
        "Collection and preservation; chain of custody; CCTV protocols",
        "Lawyer's perspective: cross-examination, questioning experts, producing electronic evidence in court"
      ]
    },
    {
      "id": "u4",
      "name": "Emerging Trends in Digital Evidence Law",
      "topics": [
        "Jurisdictional issues",
        "AI and automation in investigations; blockchain as evidence",
        "Investigation of digital evidence under the new criminal law regime"
      ]
    }
  ]
};

export { SUBJECT_S8_DIGITAL };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_DIGITAL });
}
