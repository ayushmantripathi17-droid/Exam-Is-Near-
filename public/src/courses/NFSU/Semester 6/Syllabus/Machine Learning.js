// Source: NFSU School of Law syllabus (Semester 6)
const SUBJECT_S6_ML = {
  "id": "s6-ml",
  "name": "Machine Learning",
  "code": "SLBSL-S6-P5",
  "exam": "",
  "color": "#4361EE",
  "icon": "🤖",
  "lawRef": false,
  "credits": 4,
  "books": [
    "Aurelien Geron, Hands-On Machine Learning with Scikit-Learn, Keras and TensorFlow, O'Reilly",
    "Sebastian Raschka et al., Machine Learning with PyTorch and Scikit-Learn"
  ],
  "units": [
    {
      "id": "u1",
      "name": "Introduction to AI",
      "topics": [
        "History, agents and environment, types of AI; knowledge representation, expert systems",
        "Impact of AI on the legal profession and access to justice; issues and concerns"
      ]
    },
    {
      "id": "u2",
      "name": "Machine Learning",
      "topics": [
        "Supervised, unsupervised and reinforcement learning; the ML process",
        "Overfitting, underfitting, variance, bias",
        "Clustering, classification, regression; confusion matrix, precision, recall, F1",
        "Legal prediction and analytics: case outcome prediction and risk assessment"
      ]
    },
    {
      "id": "u3",
      "name": "Neural Networks and Deep Learning",
      "topics": [
        "Neural network design, perceptrons, activation functions, back propagation",
        "TensorFlow and PyTorch: building and training simple networks, TensorBoard"
      ]
    },
    {
      "id": "u4",
      "name": "NLP and Legal Document Analysis",
      "topics": [
        "Text preprocessing and tokenization, word embeddings",
        "Document summarisation, information extraction, tools for legal document analysis",
        "Capstone mini-project on real-world legal datasets"
      ]
    }
  ]
};

export { SUBJECT_S6_ML };

if (typeof window !== "undefined") {
  Object.assign(window, { SUBJECT_S6_ML });
}
