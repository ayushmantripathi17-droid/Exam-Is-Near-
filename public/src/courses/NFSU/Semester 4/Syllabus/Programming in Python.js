// Source: NFSU School of Law syllabus (Semester IV)
const SUBJECT_S4_PYTHON = {
  "id": "s4-python",
  "name": "Programming in Python",
  "code": "SLBSL-S4-P5",
  "exam": "",
  "color": "#FFD166",
  "icon": "🐍",
  "lawRef": false,
  "credits": 4,
  "books": [
    "John V. Guttag, Introduction to Computation and Programming Using Python, PHI"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to Python",
      "topics": [
        "Installation, basic elements, variables and data types",
        "Decision making: if, if-else, elif, Boolean expressions",
        "Loops: while, for, nested, infinite; break, continue, pass"
      ]
    },
    {
      "id": "u2",
      "name": "Functions, Structured Types, Mutability and Higher-Order Functions",
      "topics": [
        "Strings and input; functions and scoping; recursion; modules; files",
        "Tuples, lists (mutability, cloning, comprehension), strings",
        "Dictionaries and their built-in methods"
      ]
    },
    {
      "id": "u3",
      "name": "OOP using Python",
      "topics": [
        "Exception handling: try...except, assertions",
        "Abstract data types and classes; inheritance and its types; encapsulation",
        "Generators; search and sorting algorithms"
      ]
    },
    {
      "id": "u4",
      "name": "Dynamic Programming, Text Processing and Plotting using PyLab",
      "topics": [
        "Plotting with PyLab; Fibonacci revisited",
        "Dynamic programming and the 0/1 knapsack problem",
        "Text processing: CSV, JSON and XML"
      ]
    }
  ]
};

export { SUBJECT_S4_PYTHON };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S4_PYTHON });
}
