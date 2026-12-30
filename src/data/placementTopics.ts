import { TopicLesson } from '../types';

export type PlacementRoleTrack = 'AI_ENG' | 'SDE' | 'DATA_AI';

export interface PlacementTopicLesson extends TopicLesson {
  roleTrack: PlacementRoleTrack;
  trackCode: string; // e.g., A0, A1, S0, S1, D0, D1
  level: 'Foundation' | 'Medium' | 'Company-Level';
  sharedGateTopicId?: string; // optional link for cross-mode sync
}

export const MUKESH_PROFILE = {
  name: 'Katturi Mukesh',
  degree: 'B.Tech CSE (AI), 2024–2028',
  cgpa: '8.3 / 10',
  college: "Vignan's Institute of Information Technology (VIIT), Visakhapatnam",
  github: 'https://github.com/mukeshkatturi0723-dev',
  linkedin: 'https://www.linkedin.com/in/mukesh-katturi-043941253',
  portfolio: 'https://portfolio-mukeshkatturi-70.vercel.app/',
  techStack: [
    'Python', 'Java', 'C', 'TypeScript', 'JavaScript', 'SQL',
    'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy', 'TF-IDF',
    'Flask', 'FastAPI', 'Docker', 'MySQL', 'Firebase', 'OCI GenAI', 'Power BI', 'Git'
  ],
  internships: [
    {
      role: 'AI Intern',
      company: 'Codec Technologies',
      period: 'Jul–Aug 2026',
      summary: 'Engineered "Sentix AI" (real-time NLP sentiment platform, Python + REST APIs) & "CineMatch AI" (movie recommendation engine, TF-IDF + TMDB API).'
    },
    {
      role: 'ML Intern',
      company: 'EduSkills Academy',
      period: 'Jun–Aug 2026',
      summary: 'Built e-commerce Customer Sentiment Analysis pipeline (Python + SQL), deployed via Flask, BI dashboards in Power BI.'
    }
  ],
  projects: [
    { title: 'Customer Churn Prediction', stack: 'XGBoost, Random Forest, SMOTE, Streamlit' },
    { title: 'Twitter Sentiment Platform', stack: 'TypeScript frontend + Python NLP backend' },
    { title: 'SmartExit', stack: 'ESP32, RFID RC522, Servo Motor, Firebase, JavaScript' },
    { title: 'Movie Recommendation System', stack: 'Content-based TF-IDF + TMDB API' }
  ],
  certifications: [
    'OCI 2025 Generative AI Professional',
    'TCS GenAI Data Analytics',
    'Deloitte Data Analytics',
    'NPTEL (Java, DBMS, Privacy & Security in Online Social Media)',
    'Cisco (Python Essentials 1 & 2, HTML/CSS/JS)'
  ]
};

export const PLACEMENT_TOPICS: PlacementTopicLesson[] = [
  // ================= TRACK A: AI ENGINEER =================
  {
    id: 'ai-a0-foundation',
    roleTrack: 'AI_ENG',
    trackCode: 'A0',
    level: 'Foundation',
    title: 'A0: Vectors, Cosine Similarity, Python Async & REST APIs',
    chapter: 'Track A • AI Engineer Foundation',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'Foundation',
    marks: 'Foundation • Core AI',
    intuition: 'Every embedding model, recommendation engine (like CineMatch AI), and LLM API is built on two pillars: vector similarity math in Python and clean async REST endpoints.',
    tenglishTip: 'Chudu Mukesh, AI Engineer ante just model.fit() kadu! Embeddings ni vectors ga compare cheyadam (Cosine Similarity) + FastAPI lo async REST endpoints rayadam foundation.',
    diagramSvg: `<svg viewBox="0 0 640 150" width="100%" height="150" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="25" width="130" height="90" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="80" y="65" fill="#f4f4f5" font-size="13" text-anchor="middle">Client / UI</text><text x="80" y="85" fill="#a1a1aa" font-size="11" text-anchor="middle">JSON Request</text><path d="M145 70 L205 70" stroke="#8b5cf6" stroke-width="2" marker-end="url(#arr)"/><rect x="205" y="25" width="160" height="90" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="285" y="60" fill="#f4f4f5" font-size="13" text-anchor="middle">FastAPI (async def)</text><text x="285" y="80" fill="#a1a1aa" font-size="11" text-anchor="middle">Pydantic Validation</text><path d="M365 70 L425 70" stroke="#3b82f6" stroke-width="2"/><rect x="425" y="25" width="195" height="90" rx="8" fill="#18181b" stroke="#10b981"/><text x="522" y="60" fill="#f4f4f5" font-size="13" text-anchor="middle">Vector / LLM Engine</text><text x="522" y="80" fill="#a1a1aa" font-size="11" text-anchor="middle">Cosine(A,B) = A·B / ||A||||B||</text></svg>`,
    concepts: [
      {
        heading: '1. Cosine Similarity vs Euclidean Distance',
        detail: 'Cosine similarity measures the angle between two vectors: cos(θ) = (A · B) / (||A|| ||B||), ranging from -1 to 1. Unlike Euclidean distance, it ignores document length / magnitude—which is why TF-IDF and text embeddings rely on Cosine Similarity.',
        quickCheck: {
          q: 'If vector A = [1, 0] and B = [5, 0], what is their Cosine Similarity?',
          opts: ['0', '0.2', '1.0', '5.0'],
          ans: 'C',
          exp: 'Both vectors point in the exact same direction (0° angle), so cos(0°) = 1.0 regardless of magnitude!'
        }
      },
      {
        heading: '2. Python OOP & async/await for I/O-bound AI Calls',
        detail: 'Calling an LLM API or Vector DB takes 200ms–2000ms of network wait. Synchronous Flask blocks the worker thread; FastAPI with `async def` and `await httpx.AsyncClient()` lets one worker handle hundreds of concurrent requests.'
      },
      {
        heading: '3. REST APIs, Pydantic Schemas & Docker Basics',
        detail: 'Always validate incoming JSON with Pydantic (`BaseModel`) so invalid inputs fail fast with HTTP 422 instead of crashing your ML model. Package with a slim Dockerfile (`python:3.11-slim`) and pin `requirements.txt`.'
      }
    ],
    tricks: [
      'If vectors are already L2-normalized (||A|| = ||B|| = 1), Cosine Similarity simplifies to just a fast dot product `np.dot(A, B)`!',
      'In FastAPI, use `async def` for I/O-bound LLM/DB calls, and regular `def` (or threadpool) for CPU-heavy Scikit-learn inference.'
    ],
    mistakes: [
      'Using `time.sleep()` inside an `async def` endpoint — it freezes the entire event loop! Always use `await asyncio.sleep()`.',
      'Leaving `API_KEY` hardcoded in frontend TypeScript instead of server environment variables.'
    ],
    problems: [
      {
        id: 'pt-a0-1',
        title: 'Cosine Similarity Calculation',
        difficulty: 'Easy',
        type: 'NAT',
        marks: 1,
        q: 'Given A = [3, 4] and B = [4, 3], compute the Cosine Similarity (round to 2 decimal places).',
        ans: '0.96',
        hints: ['Dot product A·B = 3*4 + 4*3 = 24.', '||A|| = sqrt(9+16) = 5, ||B|| = 5.'],
        approach: ['Compute dot product = 24.', 'Compute norms: 5 and 5.', 'Divide 24 / (5 * 5) = 0.96.'],
        solution: 'A·B = 24, ||A|| = 5, ||B|| = 5 → 24 / 25 = 0.96.'
      },
      {
        id: 'pt-a0-2',
        title: 'FastAPI Async vs Blocking',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Why does FastAPI outperform synchronous Flask when serving external LLM API calls?',
        opts: [
          'FastAPI compiles Python to C++ automatically',
          'Non-blocking async/await frees the event loop while waiting on network I/O',
          'Flask cannot return JSON responses',
          'FastAPI skips HTTP headers'
        ],
        ans: 'B',
        hints: ['LLM API calls are I/O-bound (waiting on network).'],
        approach: ['Identify I/O wait vs CPU work.', 'Async event loop multiplexes waiting coroutines.'],
        solution: 'B: async/await prevents threads from idling during external API network wait.'
      },
      {
        id: 'pt-a0-3',
        title: 'HTTP Status for Validation Error',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'When a Pydantic model in FastAPI receives a string where an integer is required, which HTTP status code is returned by default?',
        opts: ['200 OK', '401 Unauthorized', '422 Unprocessable Entity', '500 Internal Server Error'],
        ans: 'C',
        hints: ['It is a 4xx client validation error, not 500.'],
        approach: ['FastAPI uses 422 for schema validation failures.'],
        solution: 'C: 422 Unprocessable Entity.'
      }
    ]
  },
  {
    id: 'ai-a1-ml-nlp',
    roleTrack: 'AI_ENG',
    trackCode: 'A1',
    level: 'Medium',
    sharedGateTopicId: 'ml-supervised',
    title: 'A1: Classical ML, Class Imbalance (SMOTE) & TF-IDF NLP',
    chapter: 'Track A • AI Engineer Core',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'Medium',
    marks: 'High Interview Frequency',
    intuition: 'This is directly tested in your Customer Churn (XGBoost + SMOTE) and CineMatch AI (TF-IDF) projects. Interviewers love asking why you chose SMOTE, Precision-Recall AUC, and XGBoost.',
    tenglishTip: 'Imbalanced dataset lo 95% accuracy trap lo padakudadu! PR-AUC, F1-score, and SMOTE ni train fold lo matrame apply cheyali (data leakage rakunda).',
    diagramSvg: `<svg viewBox="0 0 640 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="30" width="140" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="90" y="60" fill="#f4f4f5" font-size="12" text-anchor="middle">Train/Test Split</text><text x="90" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">Stratified BEFORE SMOTE</text><path d="M160 65 L220 65" stroke="#10b981" stroke-width="2"/><rect x="220" y="30" width="170" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="305" y="60" fill="#f4f4f5" font-size="12" text-anchor="middle">SMOTE on Train Only</text><text x="305" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">Synthetic Minority k-NN</text><path d="M390 65 L450 65" stroke="#8b5cf6" stroke-width="2"/><rect x="450" y="30" width="165" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="532" y="60" fill="#f4f4f5" font-size="12" text-anchor="middle">Eval on Real Test</text><text x="532" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">PR-AUC, F1, Recall</text></svg>`,
    concepts: [
      {
        heading: '1. TF-IDF vs Dense Embeddings',
        detail: 'TF-IDF = TF(t,d) × log(N / DF(t)). Great for exact keyword matching and fast cold-start content filtering (like Movie Recommendation), but cannot capture synonyms ("car" vs "automobile") like dense neural embeddings.',
        quickCheck: {
          q: 'If a word appears in ALL 1,000 documents (DF = 1000), what is log10(N/DF)?',
          opts: ['0', '1', '3', '1000'],
          ans: 'A',
          exp: 'log(1000/1000) = log(1) = 0, so ubiquitous stopwords get zero weight!'
        }
      },
      {
        heading: '2. Handling Class Imbalance: SMOTE & Threshold Tuning',
        detail: 'SMOTE interpolates synthetic minority samples along k-nearest neighbors in feature space. CRITICAL RULE: Apply SMOTE ONLY inside the training fold (using `imblearn.pipeline.Pipeline`), NEVER before `train_test_split`, otherwise test leakage inflates metrics.'
      },
      {
        heading: '3. XGBoost vs Random Forest',
        detail: 'Random Forest = Bagging (parallel independent deep trees, reduces variance). XGBoost = Gradient Boosting (sequential shallow trees fitting residual errors, reduces bias + L1/L2 regularization).'
      }
    ],
    tricks: [
      'When false negatives are costly (e.g., missing a churning customer), optimize Recall and PR-AUC rather than raw accuracy.',
      'Always use `imblearn.pipeline.Pipeline` so SMOTE runs only on `fit_resample` during CV.'
    ],
    mistakes: [
      'Applying SMOTE to the entire dataset before splitting into train/test — huge interview red flag!',
      'Using Accuracy on a 98:2 imbalanced dataset.'
    ],
    problems: [
      {
        id: 'pt-a1-1',
        title: 'Data Leakage with SMOTE',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'Why must SMOTE be applied AFTER train-test split (and inside each CV fold)?',
        opts: [
          'SMOTE crashes if the dataset has > 1000 rows',
          'Applying SMOTE before splitting leaks synthetic patterns from test samples into training',
          'SMOTE only works on test data',
          'Scikit-learn does not allow SMOTE on training data'
        ],
        ans: 'B',
        hints: ['Synthetic points generated from nearest neighbors would blend train & test distributions.'],
        approach: ['Test set must remain untouched real-world distribution.'],
        solution: 'B: Pre-split SMOTE leaks test information into synthetic training points, causing unrealistically high validation scores.'
      },
      {
        id: 'pt-a1-2',
        title: 'Bagging vs Boosting',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Which statement accurately contrasts Random Forest and XGBoost?',
        opts: [
          'Random Forest trains trees sequentially; XGBoost trains trees independently',
          'Random Forest primarily reduces variance via bagging; XGBoost reduces bias by sequentially fitting residuals',
          'XGBoost cannot handle tabular data',
          'Random Forest requires GPU'
        ],
        ans: 'B',
        hints: ['Bagging = parallel averaging; Boosting = sequential residual correction.'],
        approach: ['Recall bias-variance effects of bagging vs boosting.'],
        solution: 'B.'
      }
    ]
  },
  {
    id: 'ai-a2-rag-genai',
    roleTrack: 'AI_ENG',
    trackCode: 'A3',
    level: 'Company-Level',
    title: 'A2–A3: Transformers, RAG Pipelines, Tool Calling & RAGAS Eval',
    chapter: 'Track A • GenAI & LLM Engineering',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'Company-Level',
    marks: 'AI Engineer Core',
    intuition: 'Modern AI Engineer interviews focus heavily on why we scale attention by 1/√d_k, how to build production RAG (chunking, hybrid BM25 + dense search), and how to measure hallucinations.',
    tenglishTip: 'RAG interview lo 3 golden words: Chunking + Hybrid Retrieval (BM25 + Vector) + Evaluation (Faithfulness & Context Recall).',
    diagramSvg: `<svg viewBox="0 0 640 130" width="100%" height="130" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="30" width="120" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="75" y="62" fill="#f4f4f5" font-size="12" text-anchor="middle">Query</text><text x="75" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">Embed + BM25</text><path d="M135 65 L185 65" stroke="#3b82f6" stroke-width="2"/><rect x="185" y="30" width="150" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="260" y="62" fill="#f4f4f5" font-size="12" text-anchor="middle">Hybrid Retrieval</text><text x="260" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">Top-K + Reranker</text><path d="M335 65 L385 65" stroke="#8b5cf6" stroke-width="2"/><rect x="385" y="30" width="235" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="502" y="62" fill="#f4f4f5" font-size="12" text-anchor="middle">Grounded LLM + Citations</text><text x="502" y="78" fill="#a1a1aa" font-size="10" text-anchor="middle">Eval: Faithfulness &amp; Recall</text></svg>`,
    concepts: [
      {
        heading: '1. Scaled Dot-Product Attention',
        detail: 'Attention(Q, K, V) = softmax((QKᵀ) / √d_k) V. Dividing by √d_k keeps dot products from growing too large in high dimensions, preventing softmax from saturating into tiny gradients.',
        quickCheck: {
          q: 'Why do we divide QKᵀ by √d_k in Transformer attention?',
          opts: ['To double the token limit', 'To prevent softmax saturation and vanishing gradients', 'To remove positional encoding', 'To reduce vocabulary size'],
          ans: 'B',
          exp: 'Large dot products push softmax into flat regions with near-zero gradients; √d_k normalizes variance to 1.'
        }
      },
      {
        heading: '2. Fine-tuning vs Prompting vs RAG',
        detail: 'Use Prompting first for fast iteration. Use RAG when knowledge changes frequently or needs verifiable citations. Use Fine-tuning when you need a specific output style, domain tone, or lower latency on a smaller model.'
      },
      {
        heading: '3. RAG Evaluation (RAGAS)',
        detail: 'Measure two halves: Retrieval (Context Precision & Context Recall) and Generation (Faithfulness = is the answer supported by retrieved context?, Answer Relevance).'
      }
    ],
    tricks: [
      'Dense embeddings miss exact product IDs / error codes — always mention Hybrid Search (BM25 + Dense + Reciprocal Rank Fusion).',
      'Use Structured JSON Outputs / Function Calling schemas when connecting LLMs to deterministic backends.'
    ],
    mistakes: [
      'Using huge 2000-token chunks with 0 overlap — dilutes embedding signal and cuts sentences in half.',
      'Claiming RAG eliminates hallucinations completely without citing Faithfulness evals.'
    ],
    problems: [
      {
        id: 'pt-a2-1',
        title: 'Choosing RAG vs Fine-Tuning',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 2,
        q: 'A company has internal HR policies that update every week and requires clickable page citations. Which approach is best?',
        opts: [
          'Pre-train a new 7B LLM from scratch weekly',
          'Retrieval-Augmented Generation (RAG) with metadata citations',
          'Zero-shot prompting without context',
          'K-Means clustering'
        ],
        ans: 'B',
        hints: ['Dynamic knowledge + citations = RAG.'],
        approach: ['RAG updates index in seconds without retraining weights.'],
        solution: 'B: RAG decouples dynamic knowledge from model weights and provides exact source citations.'
      }
    ]
  },

  // ================= TRACK B: SDE =================
  {
    id: 'sde-s0-foundation',
    roleTrack: 'SDE',
    trackCode: 'S0',
    level: 'Foundation',
    sharedGateTopicId: 'py-core',
    title: 'S0: Java & Python Collections, Big-O & Recursion Basics',
    chapter: 'Track B • SDE Foundation',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'Foundation',
    marks: 'OA & Coding Round 1',
    intuition: 'Before solving LeetCode Mediums, you must know the exact O(1) vs O(n) cost of every collection operation in Java (ArrayList, HashMap, ArrayDeque) and Python (list, dict, set, deque).',
    tenglishTip: 'Interview lo `x in my_list` Python lo O(n), kani `x in my_set` O(1)! Idi teliyakapothe TLE (Time Limit Exceeded) vastundi.',
    diagramSvg: `<svg viewBox="0 0 640 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="25" width="180" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="110" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">List / ArrayList</text><text x="110" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Index O(1) | Search O(n)</text><rect x="230" y="25" width="180" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="320" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">HashMap / dict / set</text><text x="320" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Avg Lookup &amp; Insert O(1)</text><rect x="440" y="25" width="180" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="530" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">PriorityQueue / heapq</text><text x="530" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Push/Pop O(log n) | Peek O(1)</text></svg>`,
    concepts: [
      {
        heading: '1. ArrayList / list vs LinkedList / deque',
        detail: 'Dynamic arrays give O(1) random access and amortized O(1) append, but O(n) insert/delete at index 0. Use `collections.deque` (Python) or `ArrayDeque` (Java) for O(1) queue `popleft()`/`poll()`.',
        quickCheck: {
          q: 'What is the time complexity of `list.pop(0)` in Python on a list of size n?',
          opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          ans: 'C',
          exp: 'Removing index 0 shifts all remaining n-1 elements left, taking O(n) time. Use `deque.popleft()` for O(1)!'
        }
      },
      {
        heading: '2. Hashing & Immutability',
        detail: 'In Python, dict keys and set elements must be hashable (int, str, tuple of immutables — NOT list). In Java, custom HashMap keys must override both `equals()` and `hashCode()`.'
      }
    ],
    tricks: [
      'In Java, prefer `ArrayDeque` over `Stack` (which is synchronized/legacy) for stacks and queues.',
      'In Python, string concatenation in a loop `s += ch` is O(n²); collect in a list and `"".join(parts)` in O(n).'
    ],
    mistakes: [
      'Using `list.pop(0)` in BFS instead of `collections.deque` — causes TLE on large graphs.',
      'Comparing Java `Integer` objects with `==` instead of `.equals()` (fails outside -128..127 cache).'
    ],
    problems: [
      {
        id: 'pt-s0-1',
        title: 'Queue Performance in BFS',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Which data structure gives O(1) enqueue at back and O(1) dequeue at front in Python?',
        opts: ['list', 'collections.deque', 'set', 'tuple'],
        ans: 'B',
        hints: ['Doubly-ended queue.'],
        approach: ['list.pop(0) is O(n); deque.popleft() is O(1).'],
        solution: 'B: collections.deque.'
      },
      {
        id: 'pt-s0-2',
        title: 'Java Integer Caching Trap',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 1,
        q: 'In Java: `Integer a = 200, b = 200; System.out.println(a == b);` prints:',
        opts: ['true', 'false', 'Compile error', 'null'],
        ans: 'B',
        hints: ['Java Integer cache only covers -128 to 127.'],
        approach: ['`==` compares object references for values outside [-128, 127].'],
        solution: 'B: false! Always use `a.equals(b)` for wrapper types.'
      }
    ]
  },
  {
    id: 'sde-s1-patterns',
    roleTrack: 'SDE',
    trackCode: 'S1',
    level: 'Medium',
    sharedGateTopicId: 'dsa-sort-graph',
    title: 'S1–S2: Blind-75 Patterns, Binary Search, Graphs & DP',
    chapter: 'Track B • Core DSA Patterns',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'Medium',
    marks: 'Product SDE Rounds',
    intuition: 'Product companies do not expect you to memorize 500 problems — 90% of questions map to 8 core patterns: Two Pointers, Sliding Window, Prefix Sum + Map, Binary Search on Answer, Monotonic Stack, BFS/DFS, Topological Sort, and 1D/2D DP.',
    tenglishTip: 'Subarray sum = K kanipinchindante immediately Prefix Sum + HashMap gurthu ravali! Sorted array or monotonic condition unte Binary Search on Answer.',
    diagramSvg: `<svg viewBox="0 0 640 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="25" width="190" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="110" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">Contiguous Subarray?</text><text x="110" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Sliding Window / Prefix+Map</text><rect x="225" y="25" width="190" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="320" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">Min/Max Feasible Value?</text><text x="320" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Binary Search on Answer</text><rect x="435" y="25" width="190" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="530" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">Dependencies / Order?</text><text x="530" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">Kahn's Topological Sort</text></svg>`,
    concepts: [
      {
        heading: '1. Sliding Window vs Prefix Sum + HashMap',
        detail: 'Use Sliding Window when all numbers are non-negative (expanding increases sum, shrinking decreases sum). When negative numbers exist (e.g., Subarray Sum Equals K), use Prefix Sum + HashMap.',
        quickCheck: {
          q: 'Why does standard Sliding Window fail for "Subarray Sum Equals K" with negative numbers?',
          opts: ['HashMaps cannot store negative keys', 'Shrinking the window does not monotonically decrease the sum', 'Sorting is required', 'Space becomes O(n²)'],
          ans: 'B',
          exp: 'With negatives, shrinking from the left might actually INCREASE the sum, breaking monotonicity.'
        }
      },
      {
        heading: '2. Binary Search on Answer',
        detail: 'If a problem asks "minimum capacity / speed such that we can finish within H hours" and `canFinish(x)` is monotonic (false, false, true, true), binary search the answer space `[low, high]` in O(n log(maxVal)).'
      }
    ],
    tricks: [
      'Always write `mid = low + (high - low) // 2` (or `>>> 1` in Java) to prevent integer overflow.',
      'For 1D DP, first write top-down memoization (`@lru_cache` / `memo[]`), then convert to bottom-up loop.'
    ],
    mistakes: [
      'Infinite loop in binary search when `low = mid` without `mid = (low + high + 1) / 2`.',
      'Forgetting base case `count[0] = 1` in Prefix Sum + HashMap.'
    ],
    problems: [
      {
        id: 'pt-s1-1',
        title: 'Prefix Sum + HashMap Base Case',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 1,
        q: 'When counting subarrays with sum K using a HashMap of prefix sums, what must be initialized in the map before looping?',
        opts: ['map[K] = 1', 'map[0] = 1', 'map[-1] = 0', 'Empty map'],
        ans: 'B',
        hints: ['What if a prefix starting from index 0 itself equals K?'],
        approach: ['prefixSum - K = 0 needs count 1 in map.'],
        solution: 'B: map[0] = 1 accounts for subarrays starting at index 0.'
      }
    ]
  },
  {
    id: 'sde-s3-cs-core',
    roleTrack: 'SDE',
    trackCode: 'S3',
    level: 'Company-Level',
    sharedGateTopicId: 'cs-os',
    title: 'S3–S4: CS Core (OOP, DBMS, OS, CN) & System Design Basics',
    chapter: 'Track B • CS Core & System Design',
    paper: 'CS',
    priority: 'MUST ★★★',
    difficulty: 'Company-Level',
    marks: 'Technical Rounds 1 & 2',
    intuition: 'Product & MNC interviews always test ACID isolation levels, B+ Tree indexes, Processes vs Threads, TCP vs UDP, and basic System Design (Redis LRU cache, Rate Limiting, Load Balancers).',
    tenglishTip: 'System Design lo 4 pillars cheppu: Load Balancer → Stateless API → Redis Cache (Cache-Aside) → Indexed SQL / Read Replicas.',
    diagramSvg: `<svg viewBox="0 0 640 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="30" width="115" height="60" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="72" y="65" fill="#f4f4f5" font-size="11" text-anchor="middle">Load Balancer</text><path d="M130 60 L170 60" stroke="#3b82f6" stroke-width="2"/><rect x="170" y="30" width="130" height="60" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="235" y="65" fill="#f4f4f5" font-size="11" text-anchor="middle">Stateless APIs</text><path d="M300 60 L345 60" stroke="#8b5cf6" stroke-width="2"/><rect x="345" y="30" width="120" height="60" rx="8" fill="#18181b" stroke="#f59e0b"/><text x="405" y="65" fill="#f4f4f5" font-size="11" text-anchor="middle">Redis Cache</text><path d="M465 60 L505 60" stroke="#10b981" stroke-width="2"/><rect x="505" y="30" width="120" height="60" rx="8" fill="#18181b" stroke="#10b981"/><text x="565" y="65" fill="#f4f4f5" font-size="11" text-anchor="middle">Indexed SQL</text></svg>`,
    concepts: [
      {
        heading: '1. OOP: SOLID & Interfaces vs Abstract Classes',
        detail: 'Use Interfaces for capability contracts ("Flyable", "Serializable", multiple inheritance in Java). Use Abstract Classes when sharing common state/fields and partial implementation across tightly related subclasses.',
        quickCheck: {
          q: 'Which SOLID principle states that high-level modules should depend on abstractions rather than concrete implementations?',
          opts: ['Single Responsibility', 'Open/Closed', 'Liskov Substitution', 'Dependency Inversion'],
          ans: 'D',
          exp: 'Dependency Inversion Principle (D in SOLID).'
        }
      },
      {
        heading: '2. Cache-Aside Pattern & Rate Limiting',
        detail: 'In Cache-Aside: App checks Redis first → on Cache Miss, reads DB, writes to Redis with TTL, and returns. Token Bucket rate limiting allows controlled bursts while enforcing average RPS.'
      }
    ],
    tricks: [
      'SQL vs NoSQL answer: Choose SQL (PostgreSQL/MySQL) for ACID transactions & relational joins; NoSQL for massive write throughput or flexible schema.',
      'Mention B+ Tree composite index leftmost-prefix rule `(colA, colB)` in DBMS rounds!'
    ],
    mistakes: [
      'Saying "threads have separate memory" — threads share heap/address space and have separate stacks/registers.'
    ],
    problems: [
      {
        id: 'pt-s3-1',
        title: 'Processes vs Threads',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'Which of the following is NOT shared among threads of the same process?',
        opts: ['Heap memory', 'Global variables', 'Stack and CPU registers', 'Open file descriptors'],
        ans: 'C',
        hints: ['Each thread executes its own function call chain.'],
        approach: ['Threads share code, data/heap, and files; each thread has its own stack & registers.'],
        solution: 'C: Stack and registers are private per thread.'
      }
    ]
  },

  // ================= TRACK C: DATA ANALYTICS WITH AI =================
  {
    id: 'da-d0-sql',
    roleTrack: 'DATA_AI',
    trackCode: 'D0–D1',
    level: 'Foundation',
    sharedGateTopicId: 'db-sql',
    title: 'D0–D1: SQL Foundations, Joins, Window Functions & CTEs',
    chapter: 'Track C • Data Analytics Foundation → Advanced SQL',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'Foundation',
    marks: '#1 Data Analyst Skill',
    intuition: '90% of Data Analytics & AI Analyst technical rounds start with SQL: `WHERE` vs `HAVING`, `LEFT JOIN` pitfalls, and Window Functions (`ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`) inside CTEs.',
    tenglishTip: 'Top-N per group adigithe immediately CTE (`WITH ranked AS (...)`) + `DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC)` rayandi!',
    diagramSvg: `<svg viewBox="0 0 640 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="25" width="140" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="85" y="55" fill="#f4f4f5" font-size="11" text-anchor="middle">FROM / JOIN</text><text x="85" y="73" fill="#a1a1aa" font-size="10" text-anchor="middle">1st Executed</text><path d="M155 60 L185 60" stroke="#3b82f6" stroke-width="2"/><rect x="185" y="25" width="130" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="250" y="55" fill="#f4f4f5" font-size="11" text-anchor="middle">WHERE</text><text x="250" y="73" fill="#a1a1aa" font-size="10" text-anchor="middle">Row Filter</text><path d="M315 60 L345 60" stroke="#8b5cf6" stroke-width="2"/><rect x="345" y="25" width="130" height="70" rx="8" fill="#18181b" stroke="#f59e0b"/><text x="410" y="55" fill="#f4f4f5" font-size="11" text-anchor="middle">GROUP BY/HAVING</text><text x="410" y="73" fill="#a1a1aa" font-size="10" text-anchor="middle">Group Filter</text><path d="M475 60 L505 60" stroke="#10b981" stroke-width="2"/><rect x="505" y="25" width="120" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="565" y="55" fill="#f4f4f5" font-size="11" text-anchor="middle">WINDOW / SELECT</text><text x="565" y="73" fill="#a1a1aa" font-size="10" text-anchor="middle">Rank &amp; Output</text></svg>`,
    concepts: [
      {
        heading: '1. ROW_NUMBER vs RANK vs DENSE_RANK',
        detail: 'For salaries [100, 100, 80]: `ROW_NUMBER` gives 1, 2, 3. `RANK` gives 1, 1, 3 (skips 2). `DENSE_RANK` gives 1, 1, 2 (no gaps). Use `DENSE_RANK` for "2nd highest salary"!',
        quickCheck: {
          q: 'For values [50, 50, 40] sorted DESC, what does DENSE_RANK() assign to 40?',
          opts: ['1', '2', '3', 'NULL'],
          ans: 'B',
          exp: 'DENSE_RANK assigns 1, 1, 2 without skipping rank 2.'
        }
      },
      {
        heading: '2. LEFT JOIN + WHERE Trap',
        detail: 'Putting a filter on the RIGHT table inside `WHERE` (e.g. `WHERE r.status = "PAID"`) converts a `LEFT JOIN` into an `INNER JOIN` because NULL rows fail the equality check! Put right-table conditions in the `ON` clause.'
      }
    ],
    tricks: [
      'Use `COALESCE(col, 0)` to safely replace NULLs before arithmetic.',
      'Use `LAG(revenue) OVER (ORDER BY month)` to compute Month-over-Month (MoM) growth in one query.'
    ],
    mistakes: [
      'Using `WHERE` instead of `HAVING` for aggregate conditions like `COUNT(*) > 5`.',
      'Trying to filter a window function directly in `WHERE` — wrap it in a CTE first!'
    ],
    problems: [
      {
        id: 'pt-d0-1',
        title: 'SQL Execution Order',
        difficulty: 'Easy',
        type: 'MCQ',
        marks: 1,
        q: 'In SQL, why can you NOT write `WHERE ROW_NUMBER() OVER (...) = 1` directly?',
        opts: [
          'ROW_NUMBER only works in Python',
          'WHERE executes BEFORE Window Functions are computed',
          'ROW_NUMBER returns a string',
          'SQL forbids = 1'
        ],
        ans: 'B',
        hints: ['Check SQL logical query execution order.'],
        approach: ['FROM → WHERE → GROUP BY → HAVING → SELECT/WINDOW → ORDER BY.'],
        solution: 'B: Window functions run during SELECT, after WHERE. Wrap in a CTE or subquery first.'
      }
    ]
  },
  {
    id: 'da-d2-bi-ab',
    roleTrack: 'DATA_AI',
    trackCode: 'D2–D4',
    level: 'Medium',
    sharedGateTopicId: 'stats-tests',
    title: 'D2–D4: Pandas, A/B Testing, Power BI DAX & GenAI Analytics',
    chapter: 'Track C • Experimentation, BI & AI Analytics',
    paper: 'DA',
    priority: 'MUST ★★★',
    difficulty: 'Medium',
    marks: 'Analyst + GenAI Case Rounds',
    intuition: 'Data Analysts who understand A/B testing (p-values, Type I/II errors), Power BI Star Schemas + DAX `CALCULATE()`, and LLM Text-to-SQL / automated KPI summaries stand out immediately.',
    tenglishTip: 'Power BI interview lo "Star Schema" + "CALCULATE(SUM(Sales), FILTER(...))" + "p-value < 0.05" ee 3 concepts pakka adugutaru.',
    diagramSvg: `<svg viewBox="0 0 640 120" width="100%" height="120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="25" width="180" height="70" rx="8" fill="#18181b" stroke="#3b82f6"/><text x="110" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">Fact Table (Sales)</text><text x="110" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">FKs + Numeric Metrics</text><path d="M200 60 L245 60" stroke="#8b5cf6" stroke-width="2"/><rect x="245" y="25" width="180" height="70" rx="8" fill="#18181b" stroke="#8b5cf6"/><text x="335" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">Dim Tables (Date/User)</text><text x="335" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">1-to-Many Star Schema</text><path d="M425 60 L465 60" stroke="#10b981" stroke-width="2"/><rect x="465" y="25" width="155" height="70" rx="8" fill="#18181b" stroke="#10b981"/><text x="542" y="55" fill="#f4f4f5" font-size="12" text-anchor="middle">DAX + GenAI Insights</text><text x="542" y="75" fill="#a1a1aa" font-size="10" text-anchor="middle">CALCULATE / Text-to-SQL</text></svg>`,
    concepts: [
      {
        heading: '1. A/B Testing & Hypothesis Pitfalls',
        detail: 'p-value is P(observing data at least this extreme | H₀ is true), NOT P(H₀ is true). Never stop an A/B test early just because p < 0.05 ("peeking problem") — fix sample size beforehand.',
        quickCheck: {
          q: 'If p-value = 0.02 and α = 0.05, what is the decision?',
          opts: ['Accept H₀', 'Reject H₀ (statistically significant)', 'Increase α to 0.10', 'Test is invalid'],
          ans: 'B',
          exp: 'p < α (0.02 < 0.05) → Reject the null hypothesis H₀.'
        }
      },
      {
        heading: '2. Power BI Star Schema & Text-to-SQL Guardrails',
        detail: 'Always model Power BI as a Star Schema (1 Fact table surrounded by Dimension tables with 1:* single-direction filters). For LLM Text-to-SQL, run generated SQL in a READ-ONLY database role with `LIMIT` and schema whitelisting.'
      }
    ],
    tricks: [
      'Use IQR (`Q3 - Q1`) for skewed data outlier detection; Z-score (`|z| > 3`) for roughly normal data.',
      'In Pandas, `df.groupby("city")["rev"].transform("mean")` keeps original row count for feature engineering!'
    ],
    mistakes: [
      'Using bidirectional cross-filtering everywhere in Power BI — causes ambiguous paths and slow DAX.',
      'Executing LLM-generated SQL with write/DROP permissions.'
    ],
    problems: [
      {
        id: 'pt-d2-1',
        title: 'A/B Test Peeking Problem',
        difficulty: 'Medium',
        type: 'MCQ',
        marks: 1,
        q: 'Why is repeatedly checking p-values daily and stopping an A/B test as soon as p < 0.05 dangerous?',
        opts: [
          'It reduces sample size too slowly',
          'It inflates the Type I (false positive) error rate well above 5%',
          'It turns a t-test into a chi-square test',
          'Pandas cannot compute p-values daily'
        ],
        ans: 'B',
        hints: ['Multiple testing increases false positives.'],
        approach: ['Peeking at intermediate results inflates false positive rate α.'],
        solution: 'B: Repeatedly peeking inflates Type I error.'
      }
    ]
  }
];
