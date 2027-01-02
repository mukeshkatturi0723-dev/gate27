export const MARKS_PLAN = [
  { id: 'prob', area: 'Probability & Statistics (3-yr avg: 18.3M)', available: 21, aim: 12, topicId: 'prob-bayes' },
  { id: 'pdsa', area: 'Python, DSA & Algorithms (3-yr avg: 16.0M)', available: 16, aim: 11, topicId: 'py-core' },
  { id: 'aptitude', area: 'General Aptitude (3-yr avg: 15.0M)', available: 15, aim: 12, topicId: 'ga-quant' },
  { id: 'ml', area: 'Machine Learning (3-yr avg: 13.7M)', available: 14, aim: 7, topicId: 'ml-supervised' },
  { id: 'db', area: 'Databases & Warehousing (3-yr avg: 12.0M)', available: 18, aim: 11, topicId: 'db-sql' },
  { id: 'la', area: 'Linear Algebra (3-yr avg: 10.0M)', available: 10, aim: 6, topicId: 'la-matrices' },
  { id: 'ai', area: 'Artificial Intelligence (3-yr avg: 8.0M)', available: 8, aim: 5, topicId: 'ai-search' },
  { id: 'calc', area: 'Calculus & Optimization (3-yr avg: 7.0M)', available: 8, aim: 4, topicId: 'calc-limits' }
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

export interface DailyPlanTask {
  id: string;
  title: string;
  action: 'topic' | 'mock' | 'resource';
  target: string;
  tag: string;
  durationMin: number;
}

export interface DailyStudyDay {
  dayNumber: number;
  iso: string;
  week: number;
  weekLabel: string;
  primarySubject: string;
  focus: string;
  topicId: string;
  mockId?: string;
  milestone?: string;
  tasks: DailyPlanTask[];
}

interface DaySeed {
  week: number;
  weekTitle: string;
  primarySubject: string;
  focus: string;
  topicId: string;
  mockId?: string;
  milestone?: string;
  anchorTopicId: string;
  anchorTitle: string;
  extraTask?: { title: string; action: 'topic' | 'mock' | 'resource'; target: string; tag: string; durationMin: number };
}

const DAY_SEEDS: DaySeed[] = [
  // Week 1: Foundation (Days 1-7: 30 Dec 2026 - 5 Jan 2027)
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'Databases (SQL & ER)',
    focus: 'Databases: ER Model, SQL (GROUP BY, HAVING, NULLs) + Baseline DA Mock 1',
    topicId: 'db-sql', mockId: 'mock1', milestone: '🚀 Start',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude Quant (Percentages & Ratios)',
    extraTask: { title: 'Take Baseline DA Mock 1 (or 15-min Mini Sprint) to find weak areas', action: 'mock', target: 'mock1', tag: 'BASELINE', durationMin: 45 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'Databases (Normalization & B+ Trees)',
    focus: 'Keys, Attribute Closure X+, 2NF/3NF/BCNF & B+ Tree Block Capacity',
    topicId: 'db-norm',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Probability Basics — Conditional & Bayes 10,000-Trick (3 problems)',
    extraTask: { title: 'Review Formula Vault: DBMS Keys, Normal Forms & B+ Tree inequalities', action: 'resource', target: 'formulas', tag: 'FORMULA', durationMin: 20 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'Python Core Tracing',
    focus: 'Python Mutability, List/Dict Aliasing, Slicing, Generators & Closures',
    topicId: 'py-core',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Bayes Theorem & Total Probability (3 problems)',
    extraTask: { title: 'Trace 5 Python output snippets without running code (use Trace Table)', action: 'topic', target: 'py-core', tag: 'TRACING', durationMin: 30 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'Data Warehousing & OLAP',
    focus: 'Star/Snowflake Schema, Fact vs Dimension Tables, OLAP Cuboids & Normalization',
    topicId: 'db-warehouse',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude Spatial & Number Series',
    extraTask: { title: 'Practice Min-Max & Z-Score normalization numericals', action: 'topic', target: 'db-warehouse', tag: 'NAT', durationMin: 25 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'General Aptitude (Quant)',
    focus: 'Lock 11+ Sure Marks: Percentages, Time-Work, Permutations & Spatial Tricks',
    topicId: 'ga-quant',
    anchorTopicId: 'db-sql', anchorTitle: 'Daily Anchor: Revise Day 1 SQL & Joins (1-4-12 Spaced Repetition)',
    extraTask: { title: 'Practice 5 General Aptitude Quant questions with 90-sec timer', action: 'topic', target: 'ga-quant', tag: 'SURE 11+', durationMin: 30 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'GOAPS Check + Python & DB Revision',
    focus: 'Check GOAPS Exam City Allotment + Revise ER/SQL, Normalization & Python',
    topicId: 'py-core', milestone: '📍 City',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Probability Conditional Independence & Tree Method',
    extraTask: { title: 'Verify GOAPS 2027 Portal exam city & CS+DA paper details', action: 'resource', target: 'library', tag: 'OFFICIAL', durationMin: 15 }
  },
  {
    week: 1, weekTitle: 'Week 1 • Foundation',
    primarySubject: 'Week 1 Review + Mock Analysis',
    focus: 'Week 1 Consolidation: Fix Error Log + Re-attempt missed SQL/Python/Prob questions',
    topicId: 'db-sql', mockId: 'mock1',
    anchorTopicId: 'ga-verbal-spatial', anchorTitle: 'Daily Anchor: General Aptitude Verbal & Spatial Reasoning',
    extraTask: { title: 'Complete DA Mock 1 full review & log all mistakes in Error Log', action: 'mock', target: 'mock1', tag: 'REVIEW', durationMin: 45 }
  },

  // Week 2: Core Coding & AI (Days 8-14: 6 - 12 Jan 2027)
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'Linear Data Structures',
    focus: 'Stacks, Queues, Linked Lists, Infix/Postfix & Hash Table Linear Probing',
    topicId: 'dsa-linear',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Bayes Theorem & Random Variables warm-up',
    extraTask: { title: 'Solve Linear Probing collision & Stack permutation problems', action: 'topic', target: 'dsa-linear', tag: 'CORE', durationMin: 35 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'Trees, BST, AVL & Heaps',
    focus: 'Tree Traversals, BST Deletion, AVL Rotations & Min/Max Heapify Complexity',
    topicId: 'dsa-trees',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude — Probability & P&C',
    extraTask: { title: 'Practice Heap build O(n) vs n log n and BST node counting', action: 'topic', target: 'dsa-trees', tag: 'HIGH YIELD', durationMin: 35 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'Sorting & Graph Algorithms',
    focus: 'QuickSort/MergeSort, BFS, DFS, Topological Sort, Dijkstra & Prim/Kruskal MST',
    topicId: 'dsa-sort-graph',
    anchorTopicId: 'prob-rv', anchorTitle: 'Daily Anchor: Expectation E[X] & Variance Var(X) basics',
    extraTask: { title: 'Trace Dijkstra & BFS shortest path on weighted vs unweighted graphs', action: 'topic', target: 'dsa-sort-graph', tag: 'ALGO', durationMin: 40 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'AI Search & Game Playing',
    focus: 'BFS/DFS/UCS/A* (Admissible & Consistent Heuristics), Minimax & Alpha-Beta Pruning',
    topicId: 'ai-search',
    anchorTopicId: 'ga-verbal-spatial', anchorTitle: 'Daily Anchor: Verbal Analogies & Spatial Folding',
    extraTask: { title: 'Solve Alpha-Beta pruning cutoff & A* admissibility problems', action: 'topic', target: 'ai-search', tag: 'EASY-MED', durationMin: 35 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'AI Logic & Bayesian Networks',
    focus: 'Propositional & Predicate Logic (∀/∃), Resolution & Bayesian Network D-Separation',
    topicId: 'ai-logic',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Conditional Probability in Bayesian Networks',
    extraTask: { title: 'Master Collider (v-structure) rule in Bayesian Networks', action: 'topic', target: 'ai-logic', tag: 'TRICKY', durationMin: 30 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'DSA + AI Mixed Practice',
    focus: 'Practice GateOverflow PYQs for DSA, Python & AI Search/Logic',
    topicId: 'dsa-sort-graph', mockId: 'mock2',
    anchorTopicId: 'db-norm', anchorTitle: 'Daily Anchor: Spaced Revision of Normalization & B+ Trees',
    extraTask: { title: 'Attempt DA Mock 2 (or 30-min Coding+AI Sprint)', action: 'mock', target: 'mock2', tag: 'MOCK 2', durationMin: 45 }
  },
  {
    week: 2, weekTitle: 'Week 2 • Core Coding & AI',
    primarySubject: 'Week 2 Consolidation',
    focus: 'Clear Week 2 Error Log + Revise Trees, Graphs, A* & Alpha-Beta formulas',
    topicId: 'ai-search',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: Aptitude Data Interpretation (Charts & Tables)',
    extraTask: { title: 'Review all solved DSA & AI problems marked as difficult', action: 'resource', target: 'formulas', tag: 'REVISION', durationMin: 30 }
  },

  // Week 3: High Weightage Probability & Stats (Days 15-21: 13 - 19 Jan 2027)
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Conditional Probability & Bayes',
    focus: 'Counting, Total Probability, Independence vs Mutually Exclusive, Bayes Theorem',
    topicId: 'prob-bayes',
    anchorTopicId: 'py-core', anchorTitle: 'Daily Anchor: 10-min Python Tracing Revision',
    extraTask: { title: 'Solve 5 Bayes & Conditional Probability NAT questions', action: 'topic', target: 'prob-bayes', tag: '21M TOP', durationMin: 40 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Discrete Random Variables',
    focus: 'PMF, CDF, Expectation, Variance, Bernoulli, Binomial, Geometric & Poisson',
    topicId: 'prob-rv',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: Aptitude Permutations & Probability',
    extraTask: { title: 'Memorize Mean & Variance of all 6 standard distributions', action: 'resource', target: 'formulas', tag: 'FORMULA', durationMin: 25 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Continuous Random Variables',
    focus: 'PDF, Uniform, Exponential (Memoryless!), Normal & Standard Normal Z-table',
    topicId: 'prob-rv',
    anchorTopicId: 'dsa-trees', anchorTitle: 'Daily Anchor: Spaced Revision of BST & Heaps',
    extraTask: { title: 'Solve Exponential memoryless & Normal 68-95-99.7 rule problems', action: 'topic', target: 'prob-rv', tag: 'HIGH YIELD', durationMin: 35 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Statistics & Hypothesis Testing',
    focus: 'Sample Mean/Variance, Central Limit Theorem (CLT), Confidence Intervals, z/t/χ² Tests',
    topicId: 'stats-tests',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Joint PMF/PDF & Covariance check',
    extraTask: { title: 'Practice Type-I / Type-II error, p-value & Chi-square degrees of freedom', action: 'topic', target: 'stats-tests', tag: 'CORE STATS', durationMin: 40 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'General Aptitude (Verbal & Spatial)',
    focus: 'Sentence Completion, Critical Reasoning, Paper Folding & 2D/3D Rotation',
    topicId: 'ga-verbal-spatial',
    anchorTopicId: 'stats-tests', anchorTitle: 'Daily Anchor: 2 Hypothesis Testing numericals',
    extraTask: { title: 'Complete Verbal + Spatial Practice Arena problems', action: 'topic', target: 'ga-verbal-spatial', tag: 'SURE MARKS', durationMin: 30 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Full DA Mock 2 + Analysis',
    focus: 'Take Full DA Mock 2 under strict 180-min / Virtual Calculator conditions',
    topicId: 'prob-rv', mockId: 'mock2',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: Review Aptitude speed (target < 22 min for 15M)',
    extraTask: { title: 'Take DA Mock 2 & log every wrong/guessed question', action: 'mock', target: 'mock2', tag: 'FULL MOCK', durationMin: 90 }
  },
  {
    week: 3, weekTitle: 'Week 3 • Prob & Stats (21M)',
    primarySubject: 'Week 3 Error Log & Prob Revision',
    focus: 'Re-solve every Probability & Statistics mistake from Mock 2',
    topicId: 'stats-tests',
    anchorTopicId: 'db-sql', anchorTitle: 'Daily Anchor: Quick SQL & Relational Algebra refresher',
    extraTask: { title: 'Audit Diagnostic Marks table on Dashboard with Mock 2 scores', action: 'topic', target: 'prob-bayes', tag: 'AUDIT', durationMin: 30 }
  },

  // Week 4: ML & Engineering Maths (Days 22-28: 20 - 26 Jan 2027)
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Supervised Machine Learning',
    focus: 'Linear/Ridge Regression, Gradient Descent, Decision Trees (Entropy/Gini), SVM Margin',
    topicId: 'ml-supervised',
    anchorTopicId: 'prob-rv', anchorTitle: 'Daily Anchor: Normal Distribution & MLE intuition',
    extraTask: { title: 'Practice Confusion Matrix: Precision, Recall, F1 & ROC-AUC numericals', action: 'topic', target: 'ml-supervised', tag: '13M ML', durationMin: 40 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Unsupervised ML & Neural Nets',
    focus: 'k-Means Clustering, Hierarchical Clustering, PCA Explained Variance & Neural Net Params',
    topicId: 'ml-unsupervised',
    anchorTopicId: 'stats-tests', anchorTitle: 'Daily Anchor: Hypothesis Testing & Bias-Variance Tradeoff',
    extraTask: { title: 'Compute PCA variance ratio & Neural Network parameter count problems', action: 'topic', target: 'ml-unsupervised', tag: 'PCA + KMEANS', durationMin: 35 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Linear Algebra (Matrices & Rank)',
    focus: 'Rank, Nullity Theorem, Ax = b Consistency, Linear Independence & Projections',
    topicId: 'la-matrices',
    anchorTopicId: 'ml-supervised', anchorTitle: 'Daily Anchor: Ridge Regression L2 penalty & Overfitting check',
    extraTask: { title: 'Solve Rank-Nullity & Least Squares projection problems', action: 'topic', target: 'la-matrices', tag: '8M LA', durationMin: 35 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Eigenvalues, SVD & Quadratic Forms',
    focus: 'Trace = Σλ, Det = Πλ trick, Cayley-Hamilton, Positive Definiteness & SVD',
    topicId: 'la-eigen',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude Speed Drill (5 questions)',
    extraTask: { title: 'Master Eigenvalue Trace/Det shortcuts without solving cubic polynomials', action: 'topic', target: 'la-eigen', tag: 'SHORTCUT', durationMin: 35 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Calculus & Optimization',
    focus: 'Limits, L’Hôpital Rule, Maxima/Minima on closed [a,b] (check endpoints!), Taylor Series',
    topicId: 'calc-limits',
    anchorTopicId: 'la-eigen', anchorTitle: 'Daily Anchor: Eigenvalues & PCA connection',
    extraTask: { title: 'Solve critical points + boundary endpoint optimization problems', action: 'topic', target: 'calc-limits', tag: '3M EASY', durationMin: 30 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Full DA Mock 3 + Analysis',
    focus: 'Take Full DA Mock 3 — Target 42+ Marks using 3-Pass Method',
    topicId: 'ml-supervised', mockId: 'mock3',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Daily Anchor: Quick Bayes & Distribution formula check',
    extraTask: { title: 'Complete DA Mock 3 & review ML/LA/Calculus mistakes', action: 'mock', target: 'mock3', tag: 'MOCK 3', durationMin: 90 }
  },
  {
    week: 4, weekTitle: 'Week 4 • ML & Maths',
    primarySubject: 'Week 4 Consolidation',
    focus: 'Revise ML, Linear Algebra & Calculus Formula Vault + Clear Error Log',
    topicId: 'la-matrices',
    anchorTopicId: 'ai-logic', anchorTitle: 'Daily Anchor: Spaced Revision of AI Logic & Search',
    extraTask: { title: 'Review all 7 DA subjects in Syllabus Catalog', action: 'resource', target: 'syllabus', tag: 'CHECKLIST', durationMin: 30 }
  },

  // Week 5: CS-Only MUST + DA Revision (Days 29-35: 27 Jan - 2 Feb 2027)
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS Digital Logic',
    focus: '2’s Complement, K-Maps, MUX, Flip-Flops, Counters & IEEE 754 Floating Point',
    topicId: 'cs-digital',
    anchorTopicId: 'db-sql', anchorTitle: 'Daily Anchor: DA Revision — SQL & Normalization (shared with CS!)',
    extraTask: { title: 'Solve K-Map minimization & IEEE 754 representation numericals', action: 'topic', target: 'cs-digital', tag: 'CS EASY', durationMin: 35 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS Operating Systems',
    focus: 'CPU Scheduling, Semaphores, Banker’s Deadlock, Paging, TLB & Page Replacement',
    topicId: 'cs-os',
    anchorTopicId: 'py-core', anchorTitle: 'Daily Anchor: DA Revision — Python & DSA Linear Probing',
    extraTask: { title: 'Calculate Effective Memory Access Time (EMAT) with TLB hit ratio', action: 'topic', target: 'cs-os', tag: 'CS 8.3M', durationMin: 40 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS Computer Networks',
    focus: 'IPv4 CIDR Subnetting, TCP Slow Start, Sliding Window, Go-Back-N & CRC',
    topicId: 'cs-cn',
    anchorTopicId: 'prob-rv', anchorTitle: 'Daily Anchor: DA Revision — Distributions & CLT',
    extraTask: { title: 'Solve CIDR subnet mask & TCP throughput/efficiency numericals', action: 'topic', target: 'cs-cn', tag: 'CS 8M', durationMin: 40 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS C Programming & Algorithms',
    focus: 'C Pointers, Static/Scope, Recursion, Master Theorem, Greedy & DP',
    topicId: 'cs-c-algo',
    anchorTopicId: 'ml-supervised', anchorTitle: 'Daily Anchor: DA Revision — ML Metrics & PCA',
    extraTask: { title: 'Trace C pointer/static variable output questions', action: 'topic', target: 'cs-c-algo', tag: 'CS 10M', durationMin: 35 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS COA, TOC & Compilers',
    focus: 'Pipelining Speedup, Cache Mapping, AMAT, DFA/NFA, CFG & FIRST/FOLLOW',
    topicId: 'cs-coa',
    anchorTopicId: 'la-eigen', anchorTitle: 'Daily Anchor: DA Revision — Eigenvalues & Rank',
    extraTask: { title: 'Practice Cache tag/index/offset bits & Pipeline hazard cycles', action: 'topic', target: 'cs-toc-cd', tag: 'CS CORE', durationMin: 40 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'CS High-Yield + DA Mock 4',
    focus: 'Attempt Mock 4 & calibrate speed for both CS and DA papers',
    topicId: 'cs-os', mockId: 'mock4',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude 15-min speed drill',
    extraTask: { title: 'Take Mock 4 & review every skipped or wrong question', action: 'mock', target: 'mock4', tag: 'MOCK 4', durationMin: 90 }
  },
  {
    week: 5, weekTitle: 'Week 5 • CS MUST + DA Rev',
    primarySubject: 'Week 5 Dual-Paper Revision',
    focus: 'Revise CS Formula Vault + DA High-Yield Formulas (Prob, ML, DB)',
    topicId: 'cs-cn',
    anchorTopicId: 'stats-tests', anchorTitle: 'Daily Anchor: Hypothesis Testing & Confidence Intervals',
    extraTask: { title: 'Check 1-4-12 Spaced Repetition queue and clear all due topics', action: 'resource', target: 'formulas', tag: '1-4-12', durationMin: 35 }
  },

  // Week 6: CS Exam & Weak-Area Fix (Days 36-42: 3 - 9 Feb 2027)
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'Official GATE PYQ Sprint (DA 2024–26)',
    focus: 'Solve Official GATE DA 2024–2026 papers & verify with GateOverflow keys',
    topicId: 'prob-bayes',
    anchorTopicId: 'db-sql', anchorTitle: 'Daily Anchor: SQL & Normal Forms rapid check',
    extraTask: { title: 'Open Official GATE Archive & solve 15 DA PYQs timed', action: 'resource', target: 'library', tag: 'PYQ', durationMin: 60 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'CS Weak-Area & Virtual Calc Drill',
    focus: 'Practice using the GATE Virtual Calculator for log, exp, nCr & matrix ops',
    topicId: 'cs-coa',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: General Aptitude 11+ Marks Lock',
    extraTask: { title: 'Practice 10 NAT numericals using only the built-in Virtual Calculator', action: 'topic', target: 'cs-digital', tag: 'CALC DRILL', durationMin: 40 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'Pre-CS Light Revision',
    focus: 'Light revision of CS Digital, OS, CN, DBMS & Aptitude — no heavy new topics!',
    topicId: 'cs-os',
    anchorTopicId: 'cs-c-algo', anchorTitle: 'Daily Anchor: C Pointers & Recursion quick check',
    extraTask: { title: 'Verify Admit Card, Photo ID & Exam Center details on GOAPS', action: 'resource', target: 'library', tag: 'CHECKLIST', durationMin: 20 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'GATE CS Exam Window (Day 1)',
    focus: 'GATE CS Exam Day! Stay calm, use 3-Pass Method, 0 blind negative-mark guesses.',
    topicId: 'cs-digital', milestone: '🎯 CS Exam',
    anchorTopicId: 'ga-quant', anchorTitle: 'Post-Exam: Relax & hydrate — DA is your primary target in 8 days!',
    extraTask: { title: 'Light walk & rest after CS exam', action: 'resource', target: 'formulas', tag: 'EXAM DAY', durationMin: 20 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'GATE CS Exam Window (Day 2)',
    focus: 'GATE CS Exam Window / Recovery — Shift 100% focus to GATE DA (50+ Target)!',
    topicId: 'prob-rv', milestone: '🎯 CS Exam',
    anchorTopicId: 'ml-supervised', anchorTitle: 'Evening: Lightly review ML & Probability formulas',
    extraTask: { title: 'Review DA Diagnostic Gaps and plan final 7-day push', action: 'topic', target: 'ml-supervised', tag: 'DA FOCUS', durationMin: 30 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'Full DA Mock 5 (Final Dress Rehearsal)',
    focus: 'Take Full DA Mock 5 — Target 50+ Marks with < 3 min per question discipline',
    topicId: 'stats-tests', mockId: 'mock5',
    anchorTopicId: 'ga-verbal-spatial', anchorTitle: 'Daily Anchor: Aptitude accuracy check (target 12/15)',
    extraTask: { title: 'Take Full DA Mock 5 & analyze every single mistake', action: 'mock', target: 'mock5', tag: 'MOCK 5', durationMin: 90 }
  },
  {
    week: 6, weekTitle: 'Week 6 • CS Exam & Peak',
    primarySubject: 'Error Log Elimination Day',
    focus: 'Resolve 100% of open items in your Revision Vault Error Log',
    topicId: 'prob-bayes',
    anchorTopicId: 'la-eigen', anchorTitle: 'Daily Anchor: Linear Algebra & Calculus quick formulas',
    extraTask: { title: 'Clear all unresolved Error Log questions', action: 'topic', target: 'stats-tests', tag: 'ERROR LOG', durationMin: 45 }
  },

  // Week 7: Final Consolidation (Days 43-47: 10 - 14 Feb 2027)
  {
    week: 7, weekTitle: 'Week 7 • Consolidation',
    primarySubject: 'DA Formula Vault: Prob, Stats & ML',
    focus: 'Revise ONLY Probability, Distributions, Hypothesis Tests & ML Formulas (No new topics!)',
    topicId: 'prob-rv',
    anchorTopicId: 'ml-unsupervised', anchorTitle: 'Daily Anchor: PCA, k-Means & Confusion Matrix formulas',
    extraTask: { title: 'Read Formula Vault Prob/Stats/ML section twice', action: 'resource', target: 'formulas', tag: 'NO NEW', durationMin: 45 }
  },
  {
    week: 7, weekTitle: 'Week 7 • Consolidation',
    primarySubject: 'DA Formula Vault: DB, Python & AI',
    focus: 'Revise SQL, Normal Forms, B+ Trees, Python gotchas, A* & Alpha-Beta',
    topicId: 'db-sql',
    anchorTopicId: 'ai-search', anchorTitle: 'Daily Anchor: AI Search & Bayesian Network Collider rule',
    extraTask: { title: 'Quick-check 6-Step Framework & Pattern Trigger Table', action: 'topic', target: 'py-core', tag: 'CONSOLIDATE', durationMin: 40 }
  },
  {
    week: 7, weekTitle: 'Week 7 • Consolidation',
    primarySubject: 'DA Formula Vault: LA, Calc & Aptitude',
    focus: 'Revise Rank/Nullity, Eigenvalue Trace/Det, Maxima/Minima & Aptitude Tricks',
    topicId: 'la-eigen',
    anchorTopicId: 'ga-quant', anchorTitle: 'Daily Anchor: 5 easy General Aptitude confidence problems',
    extraTask: { title: 'Review Linear Algebra & Calculus Formula Vault', action: 'resource', target: 'formulas', tag: 'CONFIDENCE', durationMin: 35 }
  },
  {
    week: 7, weekTitle: 'Week 7 • Consolidation',
    primarySubject: 'Pre-Exam Calm & Sleep',
    focus: 'Zero stress! Pack Admit Card + Original Photo ID, light 20-min formula skim, 8 hrs sleep.',
    topicId: 'ga-quant',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Reminder: Attempt Easy Pass 1 first, never guess blindly on MCQ!',
    extraTask: { title: 'Pack exam kit & sleep early for peak mental sharpness', action: 'resource', target: 'formulas', tag: 'REST', durationMin: 20 }
  },
  {
    week: 7, weekTitle: 'Week 7 • Consolidation',
    primarySubject: 'GATE DA Exam Day!',
    focus: 'GATE DA Final Exam (Primary Target 50+ Marks)! Execute 3-Pass Method — You’ve got this, Mukesh!',
    topicId: 'ga-quant', milestone: '🏆 DA Exam',
    anchorTopicId: 'prob-bayes', anchorTitle: 'Stay calm, trust your 47-day preparation, and check units/rounding on NAT!',
    extraTask: { title: 'Execute 3-Pass Exam Strategy & Virtual Calculator accuracy', action: 'topic', target: 'ga-quant', tag: 'EXAM DAY', durationMin: 180 }
  }
];

function addDaysISO(startISO: string, offset: number): string {
  const d = new Date(`${startISO}T12:00:00`);
  d.setDate(d.getDate() + offset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const DAILY_STUDY_PLAN: DailyStudyDay[] = DAY_SEEDS.map((seed, idx) => {
  const dayNumber = idx + 1;
  const iso = addDaysISO('2026-12-30', idx);
  const dayInWeek = ((idx) % 7) + 1;
  const tasks: DailyPlanTask[] = [
    {
      id: `d${dayNumber}-t1`,
      title: `Primary Focus: ${seed.focus}`,
      action: 'topic',
      target: seed.topicId,
      tag: 'PRIMARY',
      durationMin: 45
    },
    {
      id: `d${dayNumber}-t2`,
      title: seed.anchorTitle,
      action: 'topic',
      target: seed.anchorTopicId,
      tag: 'DAILY ANCHOR',
      durationMin: 25
    }
  ];
  if (seed.extraTask) {
    tasks.push({
      id: `d${dayNumber}-t3`,
      ...seed.extraTask
    });
  }
  return {
    dayNumber,
    iso,
    week: seed.week,
    weekLabel: `${seed.weekTitle} • Day ${dayInWeek}`,
    primarySubject: seed.primarySubject,
    focus: seed.focus,
    topicId: seed.topicId,
    mockId: seed.mockId,
    milestone: seed.milestone,
    tasks
  };
});

export function getDayPlanByNumber(dayNumber: number): DailyStudyDay {
  const clamped = Math.max(1, Math.min(DAILY_STUDY_PLAN.length, dayNumber));
  return DAILY_STUDY_PLAN[clamped - 1];
}

export function getDayPlanByISO(iso: string): DailyStudyDay {
  const found = DAILY_STUDY_PLAN.find(d => d.iso === iso);
  if (found) return found;
  if (iso < DAILY_STUDY_PLAN[0].iso) return DAILY_STUDY_PLAN[0];
  return DAILY_STUDY_PLAN[DAILY_STUDY_PLAN.length - 1];
}
