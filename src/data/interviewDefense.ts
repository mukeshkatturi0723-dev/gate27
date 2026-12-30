export interface DefenseQuestion {
  id: string;
  category: 'Customer Churn' | 'Sentix & Twitter NLP' | 'CineMatch AI' | 'SmartExit IoT' | 'Internships' | 'HR & Behavioral';
  question: string;
  whyAsked: string;
  modelAnswer: string;
}

export const PROJECT_DEFENSE_BANK: DefenseQuestion[] = [
  {
    id: 'def-1',
    category: 'Customer Churn',
    question: 'In Customer Churn Prediction, why did you use SMOTE instead of just `class_weight="balanced"` in XGBoost/Random Forest?',
    whyAsked: 'Tests if you understand class imbalance tradeoffs and data leakage.',
    modelAnswer:
      'Situation/Task: Churn datasets are heavily imbalanced (~15–20% churners), causing models to favor the majority class. Action: I evaluated both `scale_pos_weight`/`class_weight` and SMOTE (applied strictly inside the training fold via a pipeline, never before `train_test_split`). SMOTE helped tree splits discover clearer minority decision boundaries, and I evaluated using Recall and PR-AUC rather than accuracy. Result: Higher churn recall while keeping false alarms manageable in the Streamlit app.'
  },
  {
    id: 'def-2',
    category: 'Customer Churn',
    question: 'Why compare Random Forest and XGBoost? Which won and why?',
    whyAsked: 'Tests bagging vs boosting intuition.',
    modelAnswer:
      'Random Forest averages independent deep trees (low variance), while XGBoost builds shallow trees sequentially to correct residual errors with L1/L2 regularization (low bias). On structured tabular churn features, XGBoost captured non-linear feature interactions better and achieved higher ROC-AUC/PR-AUC after tuning.'
  },
  {
    id: 'def-3',
    category: 'CineMatch AI',
    question: 'How does your Movie Recommendation System (CineMatch AI) handle the cold-start problem for a brand-new user or movie?',
    whyAsked: 'Classic recommender systems question.',
    modelAnswer:
      'Because CineMatch AI uses content-based filtering (TF-IDF on genres, overview, cast, and keywords + Cosine Similarity) rather than pure collaborative filtering, it has zero user cold-start for item-to-item recommendations: as soon as a movie has metadata from the TMDB API, we can vectorize its text and recommend similar titles immediately.'
  },
  {
    id: 'def-4',
    category: 'Sentix & Twitter NLP',
    question: 'In your Twitter Sentiment Platform / Sentix AI, how did you connect the TypeScript frontend with the Python NLP backend, and how do you handle latency?',
    whyAsked: 'Tests full-stack AI engineering.',
    modelAnswer:
      'The TypeScript frontend sends batched/debounced text payloads to the Python REST API (Flask/FastAPI), which runs preprocessing and sentiment inference and returns structured JSON (label + confidence score). For production scale, I would use FastAPI async endpoints, Redis caching for repeated queries, and batch inference.'
  },
  {
    id: 'def-5',
    category: 'SmartExit IoT',
    question: 'In SmartExit (ESP32 + RFID RC522 + Servo + Firebase), what happens if Wi-Fi drops during an RFID scan, and how did you secure Firebase?',
    whyAsked: 'Tests edge-case thinking and security awareness.',
    modelAnswer:
      'For resilience, the ESP32 can cache a local whitelist of valid UIDs in flash/RAM or queue exit events locally until Wi-Fi reconnects, while triggering the servo immediately for authorized tags. On Firebase, I enforce security rules so only authenticated/authorized device tokens can write exit logs rather than leaving the database open.'
  },
  {
    id: 'def-6',
    category: 'Internships',
    question: 'Walk me through your EduSkills Academy ML Internship — how did Python, SQL, Flask, and Power BI fit together?',
    whyAsked: 'Tests end-to-end data-to-deployment workflow.',
    modelAnswer:
      'I extracted and cleaned e-commerce customer review data using SQL queries, built the Python NLP sentiment classification pipeline, exposed predictions via a Flask API, and connected the aggregated sentiment outputs to Power BI dashboards so business stakeholders could track product-level sentiment trends.'
  },
  {
    id: 'def-7',
    category: 'HR & Behavioral',
    question: 'You have skills across AI/ML, SDE, and Data Analytics. Which role do you actually want and why?',
    whyAsked: 'Recruiters want clarity, not a scattered "I will do anything" answer.',
    modelAnswer:
      'My core strength is AI/ML Engineering backed by strong software engineering fundamentals. In my internships at Codec Technologies and EduSkills, I didn’t just train models in notebooks — I shipped REST APIs, TypeScript frontends, SQL pipelines, and BI dashboards. So whether I join as an AI Engineer or SDE, I bring production-ready coding + ML depth.'
  },
  {
    id: 'def-8',
    category: 'HR & Behavioral',
    question: 'Tell me about a time a project or bug did not work as expected and how you fixed it.',
    whyAsked: 'Tests debugging mindset and ownership.',
    modelAnswer:
      'While building Customer Churn Prediction, I initially noticed suspiciously high validation accuracy. On auditing the pipeline, I realized oversampling before splitting was leaking patterns across folds. Moving SMOTE strictly inside the training CV fold gave honest, reproducible PR-AUC metrics and improved real-world generalization.'
  }
];
