export const MARKS_PLAN = [
  { id: 'aptitude', area: 'General Aptitude', available: 15, aim: 11, topicId: 'ga-quant' },
  { id: 'prob', area: 'Probability & Statistics', available: 21, aim: 10, topicId: 'prob-bayes' },
  { id: 'db', area: 'Databases & Warehousing', available: 18, aim: 12, topicId: 'db-sql' },
  { id: 'pdsa', area: 'Python, DSA & Algorithms', available: 14, aim: 9, topicId: 'py-core' },
  { id: 'ml', area: 'Machine Learning', available: 13, aim: 5, topicId: 'ml-supervised' },
  { id: 'ai', area: 'Artificial Intelligence', available: 8, aim: 5, topicId: 'ai-search' },
  { id: 'la', area: 'Linear Algebra', available: 8, aim: 4, topicId: 'la-matrices' },
  { id: 'calc', area: 'Calculus & Optimization', available: 3, aim: 1, topicId: 'calc-limits' }
];

export const DAILY_MISSION = [
  { id: 'm1', title: 'Take Baseline DA Mock 1 (or 15-min Mini Sprint) to find weak areas', action: 'mock', target: 'mock1', tag: 'MUST' },
  { id: 'm2', title: 'Databases (18 Marks, Easiest): Practice 5 SQL + Key problems with Hints', action: 'topic', target: 'db-sql', tag: 'EASY ★★★' },
  { id: 'm3', title: 'Python Tracing (14 Marks): Master mutability, slicing & closures', action: 'topic', target: 'py-core', tag: 'EASY ★★★' },
  { id: 'm4', title: 'Probability (21 Marks): Solve 3 Bayes Tree problems daily', action: 'topic', target: 'prob-bayes', tag: 'MUST ★★★' },
  { id: 'm5', title: 'General Aptitude (15 Marks): Lock 11+ sure marks with Quant & Spatial tricks', action: 'topic', target: 'ga-quant', tag: 'SURE 11+' }
];

export const WEEKLY_TIMELINE = [
  { dates: '30 Dec – 5 Jan', phase: 'Week 1 • Foundation', work: 'Databases, Python; Probability basics daily', test: 'DA Mock 1 (Baseline)', topicId: 'db-sql', current: true },
  { dates: '6 – 12 Jan', phase: 'Week 2 • Core Coding', work: 'DSA, Algorithms, AI (BFS/DFS/A*, Minimax, Logic)', test: 'Topic Mini-Mocks + PYQs', topicId: 'dsa-linear' },
  { dates: '13 – 19 Jan', phase: 'Week 3 • High Weightage', work: 'Probability & Statistics (Distributions, CLT, z/t/chi2)', test: 'DA Mock 2', topicId: 'prob-rv' },
  { dates: '20 – 26 Jan', phase: 'Week 4 • ML & Maths', work: 'Machine Learning, Linear Algebra, Calculus', test: 'DA Mock 3', topicId: 'ml-supervised' },
  { dates: '27 Jan – 2 Feb', phase: 'Week 5 • CS-Only MUST', work: 'Digital Logic, Networks, OS, C, TOC + Revise DA', test: 'CS High-Yield Mock + Mock 4', topicId: 'cs-digital' },
  { dates: '3 – 9 Feb', phase: 'Week 6 • Exam Peak', work: 'CS Exam (6-7 Feb), Weak Areas, Error Log', test: 'DA Mock 5 + Official Papers', topicId: 'stats-tests' },
  { dates: '10 – 13 Feb', phase: 'Week 7 • Consolidation', work: 'Formula Vault, Error Log, Sleep (No new topics!)', test: 'GATE DA Exam: 14 Feb 2027', topicId: 'ga-quant' }
];

export const DA_ROADMAP = [
  { rank: 1, subject: 'Databases & Warehousing', marks: '18 Marks', difficulty: 'EASY', must: ['SQL (GROUP BY, HAVING, NULLs)', 'Keys & Normal Forms (2NF/3NF/BCNF)', 'Relational Algebra & Joins'], should: ['B+ Tree Capacity', 'OLAP Cuboids, Min-Max, Z-Score'], topicIds: ['db-sql', 'db-norm', 'db-warehouse'] },
  { rank: 2, subject: 'Python, DSA & Algorithms', marks: '14 Marks', difficulty: 'EASY-MED', must: ['Output tracing (mutability, slicing, closures)', 'Recursion & call counting', 'Sorting & Binary Search, BFS/DFS'], should: ['Trees, BST, Linear Probing', 'Dijkstra Shortest Path'], topicIds: ['py-core', 'dsa-linear', 'dsa-trees', 'dsa-sort-graph'] },
  { rank: 3, subject: 'Artificial Intelligence', marks: '8 Marks', difficulty: 'EASY-MED', must: ['BFS, DFS, UCS, A* (Admissible/Consistent)', 'Minimax & Alpha-Beta Pruning', 'Propositional Logic'], should: ['Predicate Logic (∀/∃)', 'Bayesian Networks (Collider!)'], topicIds: ['ai-search', 'ai-logic'] },
  { rank: 4, subject: 'Machine Learning', marks: '13 Marks', difficulty: 'MEDIUM', must: ['Linear & Ridge Regression, GD', 'Naive Bayes, k-NN, Logistic', 'Precision/Recall/F1, CV, PCA, k-Means'], should: ['SVM Margin (2/||w||)', 'LDA, Neural Net Params'], topicIds: ['ml-supervised', 'ml-unsupervised'] },
  { rank: 5, subject: 'Calculus & Optimization', marks: '3 Marks', difficulty: 'EASY-MED', must: ['Maxima/Minima & Endpoints', 'Standard Limits & L’Hopital'], should: ['Taylor Series'], topicIds: ['calc-limits'] },
  { rank: 6, subject: 'Linear Algebra', marks: '8 Marks', difficulty: 'MEDIUM', must: ['Rank, Nullity, Ax=b', 'Eigenvalues (Trace/Det trick)', 'Projection & Least Squares'], should: ['SVD & Quadratic Forms'], topicIds: ['la-matrices', 'la-eigen'] },
  { rank: 7, subject: 'Probability & Statistics', marks: '21 Marks (Top!)', difficulty: 'TRICKY (Daily)', must: ['Counting, Bayes Theorem', 'Expectation, Variance, Distributions'], should: ['CLT, Confidence Intervals, z/t/χ² tests'], topicIds: ['prob-bayes', 'prob-rv', 'stats-tests'] }
];

export const CS_ROADMAP = [
  { rank: 1, subject: 'Databases (Shared)', marks: '~7.2 avg', difficulty: 'EASY', must: ['SQL, Normal Forms, Keys, Algebra'], should: ['Conflict Serializability'], topicIds: ['db-sql', 'db-norm'] },
  { rank: 2, subject: 'Digital Logic', marks: '~5.1 avg', difficulty: 'EASY', must: ['Boolean Algebra, K-Map, 2’s Complement'], should: ['MUX, Flip-Flops, IEEE 754'], topicIds: ['cs-digital'] },
  { rank: 3, subject: 'C Programming & DS', marks: '~9.7 avg', difficulty: 'MEDIUM', must: ['C Pointers, Static/Scope, Recursion', 'Stacks, Queues, BST, Heaps'], should: ['Graphs (Shared)'], topicIds: ['cs-c-algo', 'dsa-linear', 'dsa-trees'] },
  { rank: 4, subject: 'Computer Networks', marks: '~8.0 avg', difficulty: 'MEDIUM', must: ['IPv4, CIDR, Subnetting', 'TCP Slow Start, Sliding Window'], should: ['HTTP 1.1, CRC, DNS'], topicIds: ['cs-cn'] },
  { rank: 5, subject: 'Operating Systems', marks: '~8.3 avg', difficulty: 'MEDIUM', must: ['CPU Scheduling, Semaphores, Deadlock', 'Paging, TLB, Page Replacement'], should: ['fork(), Threads'], topicIds: ['cs-os'] },
  { rank: 6, subject: 'Algorithms', marks: '~8.1 avg', difficulty: 'TRICKY', must: ['Master Theorem, Sorting, Graphs'], should: ['Greedy, DP, MST'], topicIds: ['cs-c-algo', 'dsa-sort-graph'] },
  { rank: 7, subject: 'COA, TOC & Compilers', marks: '~22.7 avg', difficulty: 'TRICKY', must: ['Pipeline, Cache Mapping, AMAT', 'DFA/NFA, CFG, FIRST/FOLLOW'], should: ['LL(1)/LR, Decidability'], topicIds: ['cs-coa', 'cs-toc-cd'] }
];

export const SC_ADMISSION = {
  qualifying: [
    { paper: 'GATE DA (2026)', gen: '26.4', obc: '23.7', sc: '17.5' },
    { paper: 'GATE CS (2026)', gen: '30.0', obc: '27.0', sc: '20.0' }
  ],
  points: [
    '17.5 (DA) / 20.0 (CS) only makes your score valid. Aim for 50+ marks (~Rank 500–1700) for top NITs & IITs!',
    'GATE 2027 score is valid for 3 years — usable for 2028 M.Tech admissions after your B.Tech.',
    'CCMT (NITs/IIITs): Min 6.0/10 CGPA (55%) for SC. COAP (IITs/IISc): Apply per IIT + register on COAP.',
    'Keep ready NOW: GoI-format SC Certificate (verify spelling vs Class 10), Grade Sheets, Photo ID.'
  ]
};

export const SIX_STEP_FRAMEWORK = [
  { step: '1. Target', desc: 'Underline exact quantity asked, units, rounding, and words like NOT / AT LEAST.' },
  { step: '2. Given', desc: 'Write data as symbols, a table, or a quick diagram before thinking.' },
  { step: '3. Tool', desc: 'Name the exact formula or algorithm linking Given to Target.' },
  { step: '4. Small Case', desc: 'Stuck on n? Plug in n = 1, 2, 3 and spot the pattern.' },
  { step: '5. Solve', desc: 'One step per line. Keep fractions exact until the very last line!' },
  { step: '6. Check', desc: 'Probability in [0,1]? Count is integer? Sanity check extreme cases.' }
];

export const PATTERN_TABLE = [
  { see: "'given that'", think: 'Conditional probability / Bayes (My path / All paths)' },
  { see: "'at least one'", think: 'Complement: 1 - P(none)' },
  { see: "'memoryless' / waiting time", think: 'Exponential (continuous) or Geometric (discrete)' },
  { see: "'maximum keys or pointers'", think: 'B+ tree block-size inequality: nP + (n-1)K <= block' },
  { see: "'which attribute set is a key'", think: 'Attribute Closure X+' },
  { see: "'shortest path, equal weights'", think: 'BFS (Queue, O(V+E))' },
  { see: "'output of code'", think: 'Trace table (variable boxes + pointer arrows)' },
  { see: "'max/min on [a,b]'", think: "Derivative f'=0 AND check endpoints a, b!" }
];
