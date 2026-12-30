export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  daysRange: string;
  startDay: number;
  endDay: number;
  summary: string;
  lessons: {
    id: string;
    title: string;
    durationMin: number;
    category: 'Python' | 'Maths & Stats' | 'ML' | 'Deep Learning' | 'GenAI' | 'Production' | 'Project';
    objectives: string[];
    resourceUrl: string;
    resourceLabel: string;
  }[];
  milestoneProject: string;
}

export const PLACEMENT_ROADMAP: RoadmapPhase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Phase 1 — Python & Programming Foundations',
    daysRange: 'Days 1–30',
    startDay: 1,
    endDay: 30,
    summary: 'Core Python syntax, data structures, OOP, exceptions, modules, debugging, Git/GitHub, and foundational problem solving.',
    milestoneProject: 'CLI Task & Expense Tracker with file persistence and unit tests',
    lessons: [
      {
        id: 'p1-syntax',
        title: 'Python Syntax, Variables, Conditions & Loops',
        durationMin: 45,
        category: 'Python',
        objectives: ['Master dynamic typing, control flow, comprehensions, and input/output'],
        resourceUrl: 'https://docs.python.org/3/tutorial/controlflow.html',
        resourceLabel: 'Official Python Tutorial'
      },
      {
        id: 'p1-ds',
        title: 'Functions, Lists, Tuples, Sets, Dicts & Strings',
        durationMin: 45,
        category: 'Python',
        objectives: ['Understand mutability, hashing, slicing, and string manipulation'],
        resourceUrl: 'https://docs.python.org/3/tutorial/datastructures.html',
        resourceLabel: 'Python Data Structures Docs'
      },
      {
        id: 'p1-oop',
        title: 'File Handling, OOP, Exceptions, Modules & Debugging',
        durationMin: 45,
        category: 'Python',
        objectives: ['Build classes, inheritance, custom exceptions, and virtual environments'],
        resourceUrl: 'https://docs.python.org/3/tutorial/classes.html',
        resourceLabel: 'Python OOP Docs'
      },
      {
        id: 'p1-git',
        title: 'Git, GitHub Workflows & Basic Problem Solving',
        durationMin: 40,
        category: 'Python',
        objectives: ['Branching, pull requests, clean commits, and README hygiene'],
        resourceUrl: 'https://git-scm.com/doc',
        resourceLabel: 'Git Official Documentation'
      }
    ]
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Phase 2 — Mathematics, Statistics & Data Analysis',
    daysRange: 'Days 31–50',
    startDay: 31,
    endDay: 50,
    summary: 'Linear algebra, probability, distributions, hypothesis testing, calculus basics, NumPy, Pandas, and Exploratory Data Analysis.',
    milestoneProject: 'Real-world Exploratory Data Analysis (EDA) notebook with reproducible insights',
    lessons: [
      {
        id: 'p2-la-calc',
        title: 'Linear Algebra & Calculus Basics for ML',
        durationMin: 45,
        category: 'Maths & Stats',
        objectives: ['Vectors, matrices, eigenvalues, gradients, and chain rule'],
        resourceUrl: 'https://www.khanacademy.org/math/linear-algebra',
        resourceLabel: 'Khan Academy Linear Algebra'
      },
      {
        id: 'p2-prob-stats',
        title: 'Probability, Distributions & Hypothesis Testing',
        durationMin: 45,
        category: 'Maths & Stats',
        objectives: ['Bayes theorem, Normal/Binomial/Poisson, p-values, z/t tests'],
        resourceUrl: 'https://www.kaggle.com/learn',
        resourceLabel: 'Kaggle Learn'
      },
      {
        id: 'p2-numpy-pandas',
        title: 'NumPy, Pandas, Data Cleaning & Visualization',
        durationMin: 45,
        category: 'Maths & Stats',
        objectives: ['Vectorized operations, groupby, missing data handling, Matplotlib/Seaborn'],
        resourceUrl: 'https://pandas.pydata.org/docs/getting_started/index.html',
        resourceLabel: 'Pandas Official Getting Started'
      }
    ]
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Phase 3 — Machine Learning',
    daysRange: 'Days 51–85',
    startDay: 51,
    endDay: 85,
    summary: 'Supervised & unsupervised learning, feature engineering, cross-validation, hyperparameter tuning, and Scikit-learn.',
    milestoneProject: 'End-to-end Machine Learning Prediction System with scikit-learn pipelines',
    lessons: [
      {
        id: 'p3-supervised',
        title: 'Regression, Classification, Trees, Random Forests, SVM & k-NN',
        durationMin: 45,
        category: 'ML',
        objectives: ['Bias-variance tradeoff, regularization, decision boundaries, kernel trick'],
        resourceUrl: 'https://scikit-learn.org/stable/supervised_learning.html',
        resourceLabel: 'Scikit-learn Supervised Learning'
      },
      {
        id: 'p3-unsupervised',
        title: 'Clustering, PCA & Dimensionality Reduction',
        durationMin: 40,
        category: 'ML',
        objectives: ['K-Means, hierarchical clustering, explained variance in PCA'],
        resourceUrl: 'https://scikit-learn.org/stable/unsupervised_learning.html',
        resourceLabel: 'Scikit-learn Unsupervised Learning'
      },
      {
        id: 'p3-eval',
        title: 'Feature Engineering, Model Evaluation, CV & Tuning',
        durationMin: 45,
        category: 'ML',
        objectives: ['Stratified K-Fold, ROC-AUC, F1, GridSearchCV, leakage prevention'],
        resourceUrl: 'https://developers.google.com/machine-learning/crash-course',
        resourceLabel: 'Google ML Crash Course'
      }
    ]
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'Phase 4 — Deep Learning',
    daysRange: 'Days 86–110',
    startDay: 86,
    endDay: 110,
    summary: 'Neural networks, forward/backpropagation, activations, optimizers, CNNs, RNNs, Transformers intro, and PyTorch.',
    milestoneProject: 'Image Classification or Sequence Model in PyTorch with evaluation metrics',
    lessons: [
      {
        id: 'p4-nn',
        title: 'Neural Networks, Backprop, Activations, Losses & Optimizers',
        durationMin: 45,
        category: 'Deep Learning',
        objectives: ['Autograd, ReLU/GELU, Cross-Entropy, SGD/AdamW, batch norm, dropout'],
        resourceUrl: 'https://pytorch.org/tutorials/beginner/basics/intro.html',
        resourceLabel: 'PyTorch Official Basics'
      },
      {
        id: 'p4-cnn-rnn',
        title: 'CNNs, RNN Fundamentals & Transformers Introduction',
        durationMin: 45,
        category: 'Deep Learning',
        objectives: ['Convolution arithmetic, transfer learning, attention mechanism'],
        resourceUrl: 'https://huggingface.co/learn/nlp-course/chapter1/1',
        resourceLabel: 'Hugging Face Course'
      }
    ]
  },
  {
    id: 'phase-5',
    phaseNumber: 5,
    title: 'Phase 5 — Generative AI & LLM Engineering',
    daysRange: 'Days 111–135',
    startDay: 111,
    endDay: 135,
    summary: 'LLMs, tokenization, embeddings, vector DBs, RAG, prompt engineering, RAG evaluation, tool calling, and AI agents.',
    milestoneProject: 'Document-based RAG Assistant + Agentic AI Assistant with real tools',
    lessons: [
      {
        id: 'p5-rag',
        title: 'LLMs, Tokenization, Embeddings, Vector DBs & RAG',
        durationMin: 45,
        category: 'GenAI',
        objectives: ['Chunking strategies, cosine similarity, hybrid search, citation grounding'],
        resourceUrl: 'https://ai.google.dev/gemini-api/docs',
        resourceLabel: 'Google Gemini API Docs'
      },
      {
        id: 'p5-agents',
        title: 'Prompt Engineering, Tool Calling, AI Agents & Evaluation',
        durationMin: 45,
        category: 'GenAI',
        objectives: ['Structured outputs, function calling, RAGAS-style evaluation, safety'],
        resourceUrl: 'https://ai.google.dev/gemini-api/docs/function-calling',
        resourceLabel: 'Function Calling Docs'
      }
    ]
  },
  {
    id: 'phase-6',
    phaseNumber: 6,
    title: 'Phase 6 — Production Engineering & Career Readiness',
    daysRange: 'Days 136–180',
    startDay: 136,
    endDay: 180,
    summary: 'FastAPI, REST APIs, SQL/PostgreSQL, Docker, GitHub Actions, cloud deployment, MLflow, system design, testing & interviews.',
    milestoneProject: 'Full production deployment of 3–4 portfolio projects with CI/CD & tests',
    lessons: [
      {
        id: 'p6-backend',
        title: 'FastAPI, REST APIs, SQL & PostgreSQL',
        durationMin: 45,
        category: 'Production',
        objectives: ['Pydantic validation, async endpoints, indexing, migrations'],
        resourceUrl: 'https://fastapi.tiangolo.com/tutorial/',
        resourceLabel: 'FastAPI Official Tutorial'
      },
      {
        id: 'p6-devops',
        title: 'Docker, GitHub Actions, Cloud Deployment & MLflow',
        durationMin: 45,
        category: 'Production',
        objectives: ['Multi-stage Dockerfiles, CI test pipelines, experiment tracking, monitoring'],
        resourceUrl: 'https://docs.docker.com/get-started/',
        resourceLabel: 'Docker Get Started'
      },
      {
        id: 'p6-sysdesign',
        title: 'System Design, Testing, Resume & Interview Prep',
        durationMin: 45,
        category: 'Production',
        objectives: ['Caching, rate limiting, pytest, STAR behavioral answers'],
        resourceUrl: 'https://github.com/donnemartin/system-design-primer',
        resourceLabel: 'System Design Primer'
      }
    ]
  }
];

export interface DailyEngineBlock {
  id: string;
  label: string;
  defaultMinutes: number;
  category: 'Concept' | 'Worked Examples' | 'Coding' | 'DSA / Maths' | 'Quiz' | 'Revision';
  targetRoute: 'place-roadmap' | 'place-aiml' | 'place-projects' | 'place-dsa' | 'place-prep';
}

export const DAILY_ENGINE_TEMPLATE: DailyEngineBlock[] = [
  { id: 'eng-concept', label: 'Concept Learning', defaultMinutes: 45, category: 'Concept', targetRoute: 'place-roadmap' },
  { id: 'eng-examples', label: 'Worked Examples & Notes', defaultMinutes: 35, category: 'Worked Examples', targetRoute: 'place-aiml' },
  { id: 'eng-coding', label: 'Practical Coding / Project Build', defaultMinutes: 40, category: 'Coding', targetRoute: 'place-projects' },
  { id: 'eng-dsa', label: 'DSA or Mathematics Practice', defaultMinutes: 30, category: 'DSA / Maths', targetRoute: 'place-dsa' },
  { id: 'eng-quiz', label: 'Timed Quiz / Interview Check', defaultMinutes: 20, category: 'Quiz', targetRoute: 'place-prep' },
  { id: 'eng-rev', label: 'Spaced Revision & Error Review', defaultMinutes: 10, category: 'Revision', targetRoute: 'place-dsa' }
];

export interface DSAProblemItem {
  id: string;
  topic: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  pattern: string;
  hint: string;
  editorial: string;
  complexity: string;
  practiceUrl: string;
}

export const DSA_TOPICS = [
  'Arrays', 'Strings', 'Hashing', 'Linked Lists', 'Stacks', 'Queues',
  'Binary Search', 'Sorting', 'Recursion', 'Backtracking', 'Trees', 'BST',
  'Heaps', 'Graphs', 'Greedy', 'Dynamic Programming', 'Sliding Window', 'Two Pointers'
];

export const DSA_PROBLEMS: DSAProblemItem[] = [
  {
    id: 'dsa-1',
    topic: 'Arrays',
    title: 'Two Sum',
    difficulty: 'Easy',
    pattern: 'Hash Map Complement Lookup',
    hint: 'Store value -> index in a hash map while scanning left to right.',
    editorial: 'For each x, check if (target - x) already exists in the map. Single pass O(n) time, O(n) space.',
    complexity: 'Time O(n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/two-sum/'
  },
  {
    id: 'dsa-2',
    topic: 'Sliding Window',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    pattern: 'Variable Sliding Window + Last-Seen Map',
    hint: 'Move left pointer to max(left, lastSeen[ch] + 1) when a duplicate enters.',
    editorial: 'Maintain a window [left, right] with unique characters using a character-to-index map.',
    complexity: 'Time O(n) | Space O(min(n, charset))',
    practiceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'
  },
  {
    id: 'dsa-3',
    topic: 'Two Pointers',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    pattern: 'Opposite-Ends Greedy Two Pointers',
    hint: 'Always move the pointer at the shorter height inward.',
    editorial: 'Width shrinks each step, so only increasing the limiting shorter height can improve area.',
    complexity: 'Time O(n) | Space O(1)',
    practiceUrl: 'https://leetcode.com/problems/container-with-most-water/'
  },
  {
    id: 'dsa-4',
    topic: 'Binary Search',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    pattern: 'Modified Binary Search (Sorted Half Check)',
    hint: 'At least one half [low..mid] or [mid..high] is always sorted.',
    editorial: 'Determine which half is sorted, check if target lies inside it, and discard the other half.',
    complexity: 'Time O(log n) | Space O(1)',
    practiceUrl: 'https://leetcode.com/problems/search-in-rotated-sorted-array/'
  },
  {
    id: 'dsa-5',
    topic: 'Stacks',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    pattern: 'LIFO Bracket Matching',
    hint: 'Push opening brackets; on closing bracket verify top matches.',
    editorial: 'Use a stack and a closing->opening map. Valid iff no mismatch and stack is empty at end.',
    complexity: 'Time O(n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/valid-parentheses/'
  },
  {
    id: 'dsa-6',
    topic: 'Linked Lists',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    pattern: 'Iterative 3-Pointer Reversal',
    hint: 'Track prev, curr, and nextTemp before rewiring curr.next = prev.',
    editorial: 'Advance prev and curr until curr is null; return prev as new head.',
    complexity: 'Time O(n) | Space O(1)',
    practiceUrl: 'https://leetcode.com/problems/reverse-linked-list/'
  },
  {
    id: 'dsa-7',
    topic: 'Trees',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    pattern: 'BFS Queue Level Snapshot',
    hint: 'Capture queue.size() at the start of each level.',
    editorial: 'Pop exactly levelSize nodes per iteration and enqueue their non-null children.',
    complexity: 'Time O(n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/binary-tree-level-order-traversal/'
  },
  {
    id: 'dsa-8',
    topic: 'Heaps',
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    pattern: 'Frequency Map + Min-Heap / Bucket Sort',
    hint: 'Maintain a min-heap of size k keyed by frequency.',
    editorial: 'Count frequencies in O(n), then keep top k elements in heap O(n log k) or bucket array O(n).',
    complexity: 'Time O(n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/top-k-frequent-elements/'
  },
  {
    id: 'dsa-9',
    topic: 'Graphs',
    title: 'Number of Islands',
    difficulty: 'Medium',
    pattern: 'Grid DFS / BFS Flood Fill',
    hint: 'When you see a "1", increment count and sink all connected "1"s.',
    editorial: 'Traverse 4-directionally from each unvisited land cell and mark visited.',
    complexity: 'Time O(R*C) | Space O(R*C)',
    practiceUrl: 'https://leetcode.com/problems/number-of-islands/'
  },
  {
    id: 'dsa-10',
    topic: 'Dynamic Programming',
    title: 'Longest Increasing Subsequence',
    difficulty: 'Medium',
    pattern: '1D DP / Patience Sorting Binary Search',
    hint: 'Maintain tails[] where tails[i] is the smallest ending value of an IS of length i+1.',
    editorial: 'Binary search replacement position in tails[] gives O(n log n) time.',
    complexity: 'Time O(n log n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/longest-increasing-subsequence/'
  },
  {
    id: 'dsa-11',
    topic: 'Backtracking',
    title: 'Subsets & Permutations',
    difficulty: 'Medium',
    pattern: 'Include / Exclude Decision Tree',
    hint: 'Pop the last choice after recursive exploration (backtrack).',
    editorial: 'DFS over index for subsets (2^n) or used[] boolean array for permutations (n!).',
    complexity: 'Time O(n * 2^n) | Space O(n)',
    practiceUrl: 'https://leetcode.com/problems/subsets/'
  },
  {
    id: 'dsa-12',
    topic: 'Graphs',
    title: 'Course Schedule (Cycle Detection)',
    difficulty: 'Medium',
    pattern: "Kahn's Topological Sort (In-Degree BFS)",
    hint: 'Start BFS from nodes with in-degree 0; if visited count == numCourses, no cycle.',
    editorial: 'Build adjacency list + in-degree array, process zero-indegree queue.',
    complexity: 'Time O(V + E) | Space O(V + E)',
    practiceUrl: 'https://leetcode.com/problems/course-schedule/'
  }
];

export interface ProjectTemplate {
  id: string;
  title: string;
  problemStatement: string;
  useCase: string;
  techStack: string[];
  architecture: string;
  tasks: { id: string; label: string }[];
  readmeChecklist: string[];
  testChecklist: string[];
  interviewPitch: string;
}

export const PORTFOLIO_PROJECTS: ProjectTemplate[] = [
  {
    id: 'proj-ml-pred',
    title: 'Production ML Prediction System',
    problemStatement: 'Deliver reliable, reproducible tabular predictions behind a low-latency REST API instead of static notebooks.',
    useCase: 'Customer churn / credit risk / demand forecasting with calibrated probabilities and feature validation.',
    techStack: ['Python', 'Scikit-learn', 'FastAPI', 'Pydantic', 'Docker', 'MLflow', 'Pytest'],
    architecture: 'Data Ingestion -> Preprocessing Pipeline (ColumnTransformer) -> Model Registry (MLflow) -> FastAPI /predict -> Docker Container + CI Tests.',
    tasks: [
      { id: 't1', label: 'Clean dataset & build leakage-free sklearn Pipeline' },
      { id: 't2', label: 'Log experiments & metrics honestly in MLflow' },
      { id: 't3', label: 'Wrap inference in FastAPI with Pydantic input schema' },
      { id: 't4', label: 'Add unit & API integration tests with pytest' },
      { id: 't5', label: 'Containerize with Dockerfile and deploy publicly' }
    ],
    readmeChecklist: [
      'Problem & dataset summary with honest train/val/test split metrics',
      'Architecture diagram & API curl example',
      'Local setup & Docker run instructions'
    ],
    testChecklist: [
      'Schema validation rejects malformed payloads (422)',
      'Model loads cleanly and returns deterministic output on fixture'
    ],
    interviewPitch: 'Explain why you chose your baseline, how you prevented data leakage, and how you monitor inference latency.'
  },
  {
    id: 'proj-rag',
    title: 'Document-Based RAG Assistant',
    problemStatement: 'Enable accurate Q&A over private PDFs and technical docs with verifiable source citations and minimal hallucination.',
    useCase: 'Academic notes / engineering runbook assistant that cites exact page and chunk sources.',
    techStack: ['Python', 'Embeddings', 'Vector Store (FAISS/Chroma/pgvector)', 'FastAPI', 'React'],
    architecture: 'PDF Parser -> Recursive Chunker -> Embedding Model -> Vector Index -> Top-K Retrieval + Rerank -> Grounded LLM Prompt -> Cited Response.',
    tasks: [
      { id: 't1', label: 'Implement document ingestion & overlap chunking' },
      { id: 't2', label: 'Generate embeddings & index in vector store' },
      { id: 't3', label: 'Build retrieval + citation-grounded prompt pipeline' },
      { id: 't4', label: 'Create evaluation set (faithfulness & answer relevance)' },
      { id: 't5', label: 'Deploy UI with source citation viewer' }
    ],
    readmeChecklist: [
      'Chunking & retrieval design rationale',
      'Evaluation benchmark table on 20+ test queries',
      'Environment variable template (.env.example, no secrets)'
    ],
    testChecklist: [
      'Retriever returns relevant chunk for known query',
      'Out-of-scope query triggers honest "not found in documents" fallback'
    ],
    interviewPitch: 'Discuss chunk size tradeoffs, top-k vs hybrid search, and how you evaluated hallucination rate.'
  },
  {
    id: 'proj-agent',
    title: 'Agentic AI Assistant with Real Tools',
    problemStatement: 'Automate multi-step developer or research workflows safely using structured tool calling and guardrails.',
    useCase: 'Codebase analyzer / SQL query assistant / automated study planner using deterministic tool schemas.',
    techStack: ['Python / TypeScript', 'Gemini Function Calling', 'FastAPI', 'PostgreSQL', 'Docker'],
    architecture: 'User Goal -> Planner Loop -> Structured Tool Schema Validation -> Sandboxed Tool Execution -> Observation -> Final Verified Summary.',
    tasks: [
      { id: 't1', label: 'Define typed tool schemas with strict parameter validation' },
      { id: 't2', label: 'Implement max-step loop guard & error recovery' },
      { id: 't3', label: 'Add execution trace logging for observability' },
      { id: 't4', label: 'Write deterministic mock-tool tests for agent loop' },
      { id: 't5', label: 'Deploy with rate limiting & clear documentation' }
    ],
    readmeChecklist: [
      'Tool schema definitions & safety guardrails',
      'Sample execution trace',
      'Cost/latency considerations'
    ],
    testChecklist: [
      'Invalid tool arguments are caught before execution',
      'Loop terminates gracefully at max iterations'
    ],
    interviewPitch: 'Highlight how you handle tool errors, prevent infinite loops, and separate model reasoning from deterministic execution.'
  }
];

export interface CertificationCatalogItem {
  id: string;
  provider: string;
  course: string;
  type: 'Free Course Certificate' | 'Paid Course Certificate' | 'Professional Certification' | 'Free Learning Track';
  cost: string;
  duration: string;
  prerequisites: string;
  url: string;
  note: string;
}

export const CERTIFICATION_CATALOG: CertificationCatalogItem[] = [
  {
    id: 'cert-cs50p',
    provider: 'HarvardX / CS50',
    course: "CS50's Introduction to Programming with Python",
    type: 'Free Course Certificate',
    cost: 'Free (CS50 certificate via OpenCourseWare; edX verified optional)',
    duration: '9–10 weeks',
    prerequisites: 'None',
    url: 'https://cs50.harvard.edu/python/',
    note: 'Strong Python fundamentals with practical problem sets.'
  },
  {
    id: 'cert-kaggle',
    provider: 'Kaggle',
    course: 'Kaggle Learn (Python, Pandas, Intro to ML, Intermediate ML)',
    type: 'Free Course Certificate',
    cost: 'Free',
    duration: '4–6 hours per track',
    prerequisites: 'Basic programming',
    url: 'https://www.kaggle.com/learn',
    note: 'Fast hands-on micro-courses; pair with real projects.'
  },
  {
    id: 'cert-google-ml',
    provider: 'Google',
    course: 'Machine Learning Crash Course (MLCC)',
    type: 'Free Learning Track',
    cost: 'Free',
    duration: '~15 hours',
    prerequisites: 'Basic Python & algebra',
    url: 'https://developers.google.com/machine-learning/crash-course',
    note: 'Industry-standard intuition for gradient descent, generalization, and fairness.'
  },
  {
    id: 'cert-dlai-mls',
    provider: 'DeepLearning.AI & Stanford',
    course: 'Machine Learning Specialization',
    type: 'Paid Course Certificate',
    cost: 'Coursera subscription / Financial Aid available',
    duration: '~2–3 months',
    prerequisites: 'Basic Python & high-school math',
    url: 'https://www.coursera.org/specializations/machine-learning-introduction',
    note: 'Taught by Andrew Ng; audit free or apply for financial aid.'
  },
  {
    id: 'cert-pytorch',
    provider: 'PyTorch / Linux Foundation',
    course: 'PyTorch Official Tutorials',
    type: 'Free Learning Track',
    cost: 'Free',
    duration: 'Self-paced',
    prerequisites: 'Python & NumPy',
    url: 'https://pytorch.org/tutorials/',
    note: 'Essential for Deep Learning & GenAI engineering.'
  },
  {
    id: 'cert-hf',
    provider: 'Hugging Face',
    course: 'Hugging Face NLP / LLM & Agents Courses',
    type: 'Free Course Certificate',
    cost: 'Free',
    duration: 'Self-paced',
    prerequisites: 'Python & basic ML',
    url: 'https://huggingface.co/learn',
    note: 'Practical Transformers, fine-tuning, and agent workflows.'
  }
];

export const INTERNSHIP_BOARDS = [
  { name: 'Greenhouse Public Job Boards', url: 'https://boards.greenhouse.io', note: 'Official company ATS boards (no scraping needed).' },
  { name: 'Lever Public Postings', url: 'https://jobs.lever.co', note: 'Official startup & tech company ATS boards.' },
  { name: 'Remotive API (Remote Tech)', url: 'https://remotive.com/api/remote-jobs', note: 'Public JSON API for remote software & AI roles.' },
  { name: 'Adzuna Developer API', url: 'https://developer.adzuna.com/', note: 'Official jobs API with India support (requires free API key).' },
  { name: 'Google Careers (Students)', url: 'https://www.google.com/about/careers/applications/students/', note: 'Official Google SWE & AI internship portal.' },
  { name: 'Microsoft Careers (University)', url: 'https://careers.microsoft.com/v2/global/en/students', note: 'Official Microsoft internship & university hiring.' },
  { name: 'Amazon Jobs (University)', url: 'https://www.amazon.jobs/en/teams/internships-for-students', note: 'Official Amazon SDE & ML internships.' }
];

export interface PrepTopic {
  id: string;
  category: 'Core CS' | 'Coding & SQL' | 'AI/ML & Math' | 'Aptitude & HR';
  title: string;
  keyPoints: string[];
  sampleQuestions: { q: string; opts: string[]; ans: string; exp: string }[];
}

export const PLACEMENT_PREP_TOPICS: PrepTopic[] = [
  {
    id: 'prep-oop-dbms',
    category: 'Core CS',
    title: 'OOP, DBMS, OS & Computer Networks',
    keyPoints: [
      'Polymorphism (compile-time vs runtime), SOLID principles, abstraction vs encapsulation.',
      'ACID properties, Indexing (B+ Trees), Normalization (3NF/BCNF), Joins.',
      'Processes vs Threads, Deadlock 4 conditions, Virtual Memory & Paging.',
      'TCP 3-way handshake, HTTP/HTTPS, DNS, REST idempotency.'
    ],
    sampleQuestions: [
      {
        q: 'Which HTTP methods are idempotent according to RFC 9110?',
        opts: ['GET, PUT, DELETE', 'POST, PUT, PATCH', 'GET, POST, DELETE', 'POST, PATCH'],
        ans: 'A',
        exp: 'GET, PUT, and DELETE are idempotent; POST is not idempotent.'
      },
      {
        q: 'Which normal form eliminates transitive dependencies of non-prime attributes on candidate keys?',
        opts: ['1NF', '2NF', '3NF', '4NF'],
        ans: 'C',
        exp: '3NF removes transitive functional dependencies of non-prime attributes.'
      }
    ]
  },
  {
    id: 'prep-aiml',
    category: 'AI/ML & Math',
    title: 'AI/ML Interviews & ML System Design',
    keyPoints: [
      'Bias-Variance tradeoff, L1 vs L2 regularization, Precision-Recall vs ROC-AUC.',
      'Why Transformers use scaled dot-product attention (1/sqrt(d_k)) to prevent vanishing softmax gradients.',
      'ML System Design: clarify metrics (online vs offline), data pipeline, feature store, serving latency, drift monitoring.'
    ],
    sampleQuestions: [
      {
        q: 'For an imbalanced fraud detection dataset (0.5% positive), which metric is most informative?',
        opts: ['Raw Accuracy', 'Precision-Recall AUC / F1', 'Mean Squared Error', 'R-squared'],
        ans: 'B',
        exp: 'Raw accuracy is misleading on imbalanced classes; PR-AUC and F1 focus on the minority positive class.'
      }
    ]
  },
  {
    id: 'prep-aptitude-hr',
    category: 'Aptitude & HR',
    title: 'Aptitude, Logical Reasoning & Behavioral (STAR)',
    keyPoints: [
      'Use STAR (Situation, Task, Action, Result) with real, honest metrics from your projects.',
      'Prepare stories for: a tough bug you debugged, a disagreement in a team, and a project tradeoff.'
    ],
    sampleQuestions: [
      {
        q: 'In the STAR behavioral framework, which part should take the largest share of your answer?',
        opts: ['Situation', 'Task', 'Action (your specific engineering decisions)', 'Background company history'],
        ans: 'C',
        exp: 'Interviewers evaluate your personal engineering Actions and measurable Results.'
      }
    ]
  }
];
