// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_DMV = {
  "id": "s6-dmv",
  "name": "Data Modeling and Visualization",
  "code": "SLBSL-S6-P6",
  "exam": "",
  "color": "#118AB2",
  "icon": "📊",
  "lawRef": false,
  "credits": 4,
  "books": [
    "Simsion and Witt, Data Modeling Essentials, Elsevier",
    "Wexler et al., The Big Book of Dashboards, Wiley",
    "Ross and Kimball, The Data Warehouse Toolkit, Wiley"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to Data Modeling and Visualization",
      "topics": [
        "Process, development cycle, objects, standards, versioning, migration",
        "Normalization, levels of abstraction, semantic data models"
      ]
    },
    {
      "id": "u2",
      "name": "Advanced Data Modeling Techniques",
      "topics": [
        "Hierarchical, relational, object-oriented and network models",
        "Dimensional modeling for data warehousing; NoSQL; ER diagrams; tools"
      ]
    },
    {
      "id": "u3",
      "name": "Data Visualization and Exploratory Data Analysis",
      "topics": [
        "Principles of effective visualization; visual encodings; data storytelling",
        "Charts, graphs, interactive visualizations; distributions, correlations, trends; data cleaning"
      ]
    },
    {
      "id": "u4",
      "name": "Advanced Visualization and Visual Analytics",
      "topics": [
        "Geospatial, network, time-series and interactive visualizations",
        "Dashboards, user-centred design, communicating insights; ethics of visualization"
      ]
    }
  ]
};

export { SUBJECT_S6_DMV };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_DMV });
}
