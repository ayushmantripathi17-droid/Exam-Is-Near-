// Source: NFSU School of Law syllabus (Semester VIII)
const SUBJECT_S8_CYBER = {
  "id": "s8-cyber",
  "name": "Cyber Law and Cyber Security (Elective)",
  "code": "SL-BSL-S8-EIIA-P8",
  "exam": "",
  "color": "#118AB2",
  "icon": "🔐",
  "lawRef": true,
  "credits": 4,
  "books": [
    "Aparna Viswanathan, Cyber Law: Indian and International Perspectives, Lexis Nexis",
    "Vakul Sharma and Seema Sharma, Information Technology Law and Practice",
    "Nandan Kamath, Law Relating to Computers, Internet and E-Commerce"
  ],
  "cases": [
    "Justice K. S. Puttaswamy v. Union of India (2017) 10 SCC 1",
    "State of Tamil Nadu v. Suhas Katti (2004)",
    "Avnish Bajaj v. State (2005)",
    "Satyam Infoway v. Sifynet Solutions (2004)",
    "Zippo Manufacturing v. Zippo Dot Com, 952 F.Supp. 1119"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to Cyberspace",
      "topics": [
        "Need and scope of cyber law; growing concerns in cyberspace",
        "Essential definitions under the IT Act; theories of jurisdiction in cyberspace",
        "Legal recognition of electronic records; asymmetric cryptosystem; electronic and digital signatures; public key infrastructure",
        "Regulation of certifying authorities; validity of digital contracts",
        "CERT-In and NCIIPC (Sections 70A and 70B); Indian Cyber Crime Coordination Centre (I4C)"
      ]
    },
    {
      "id": "u2",
      "name": "Civil and Criminal Liability under the IT Act, 2000",
      "topics": [
        "Cyber torts and contraventions; adjudication officer and Appellate Tribunal",
        "Introduction to cybercrimes; cybercrime versus conventional crime; classification",
        "Cybercrimes under the IT Act and their prosecution"
      ]
    },
    {
      "id": "u3",
      "name": "Data Protection in Cyberspace and Contemporary Issues",
      "topics": [
        "Interception and monitoring of electronic communication",
        "Privacy in cyberspace: international and national perspectives; digital data protection",
        "Content liability; IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021",
        "Domain name disputes, copyright infringement, cyber espionage, cryptocurrency"
      ]
    },
    {
      "id": "u4",
      "name": "Cyber Security",
      "topics": [
        "Definition and technological concepts of cyber security",
        "Legal responsibilities of organizations; cyber risk management framework",
        "Emerging technologies and threats; incident response and planning"
      ]
    }
  ]
};

export { SUBJECT_S8_CYBER };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S8_CYBER });
}
